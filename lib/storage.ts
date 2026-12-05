import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { supabaseAdmin, isSupabaseConfigured } from './supabase';

export const ALLOWED_IMAGE_MIME_TYPES = [
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
  'image/svg+xml',
];

export const ALLOWED_VIDEO_MIME_TYPES = [
  'video/mp4',
  'video/webm',
  'video/quicktime',
  'video/ogg',
];

export const ALLOWED_MEDIA_MIME_TYPES = [
  ...ALLOWED_IMAGE_MIME_TYPES,
  ...ALLOWED_VIDEO_MIME_TYPES,
];

const MAX_IMAGE_SIZE_BYTES = 15 * 1024 * 1024; // 15MB
const MAX_VIDEO_SIZE_BYTES = 100 * 1024 * 1024; // 100MB
export const MEDIA_BUCKET_NAME = 'efby-catalog';

export async function ensureMediaBucketExists() {
  if (!supabaseAdmin) return;
  const { data: buckets } = await supabaseAdmin.storage.listBuckets();
  if (!buckets?.some((b) => b.name === MEDIA_BUCKET_NAME)) {
    await supabaseAdmin.storage.createBucket(MEDIA_BUCKET_NAME, { public: true });
  }
}

function inferExtension(fileName: string, mimeType: string): string {
  const ext = path.extname(fileName).toLowerCase();
  if (ext) return ext;
  const map: Record<string, string> = {
    'image/jpeg': '.jpg',
    'image/png': '.png',
    'image/webp': '.webp',
    'image/avif': '.avif',
    'image/svg+xml': '.svg',
    'video/mp4': '.mp4',
    'video/webm': '.webm',
    'video/quicktime': '.mov',
    'video/ogg': '.ogv',
  };
  return map[mimeType] || '.bin';
}

export function validateMediaFileMeta(fileName: string, mimeType: string, sizeBytes: number): string | null {
  if (!ALLOWED_MEDIA_MIME_TYPES.includes(mimeType)) {
    return 'Invalid file format. Upload JPG, PNG, WEBP, AVIF images or MP4, WEBM, MOV videos.';
  }
  const isVideo = ALLOWED_VIDEO_MIME_TYPES.includes(mimeType);
  const limit = isVideo ? MAX_VIDEO_SIZE_BYTES : MAX_IMAGE_SIZE_BYTES;
  if (sizeBytes > limit) {
    return `File size exceeds maximum limit (${isVideo ? '100MB for videos' : '15MB for images'}).`;
  }
  return null;
}

export async function saveUploadedFile(file: File): Promise<{ success: boolean; url?: string; error?: string }> {
  const validationError = validateMediaFileMeta(file.name, file.type, file.size);
  if (validationError) {
    return { success: false, error: validationError };
  }

  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  const ext = inferExtension(file.name, file.type);
  const cleanName = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}${ext}`;

  // Upload to Supabase Storage if configured
  if (isSupabaseConfigured && supabaseAdmin) {
    try {
      let { error } = await supabaseAdmin.storage
        .from(MEDIA_BUCKET_NAME)
        .upload(cleanName, buffer, {
          contentType: file.type,
          upsert: true,
        });

      if (error && error.message?.toLowerCase().includes('bucket')) {
        await ensureMediaBucketExists();
        const retry = await supabaseAdmin.storage
          .from(MEDIA_BUCKET_NAME)
          .upload(cleanName, buffer, {
            contentType: file.type,
            upsert: true,
          });
        error = retry.error;
      }

      if (!error) {
        const { data: publicData } = supabaseAdmin.storage
          .from(MEDIA_BUCKET_NAME)
          .getPublicUrl(cleanName);
        return { success: true, url: publicData.publicUrl };
      }

      if (process.env.VERCEL) {
        return { success: false, error: `Supabase storage upload failed: ${error.message}` };
      }
      console.warn('Supabase storage upload failed, falling back to local persistent storage:', error.message);
    } catch (err: any) {
      if (process.env.VERCEL) {
        return { success: false, error: `Supabase storage error: ${err.message}` };
      }
      console.warn('Supabase storage error, using local storage fallback:', err.message);
    }
  } else if (process.env.VERCEL) {
    return {
      success: false,
      error: 'Media upload requires Supabase Storage on Vercel. Configure Supabase environment variables.',
    };
  }

  // Persistent Local Storage Fallback (/public/uploads) for local dev
  try {
    const uploadDir = path.join(process.cwd(), 'public', 'uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    const targetPath = path.join(uploadDir, cleanName);
    fs.writeFileSync(targetPath, buffer);
    return { success: true, url: `/uploads/${cleanName}` };
  } catch (err: any) {
    return { success: false, error: `Upload error: ${err.message}` };
  }
}
