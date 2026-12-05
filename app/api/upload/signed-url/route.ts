import { NextResponse } from 'next/server';
import path from 'path';
import crypto from 'crypto';
import { isAuthenticatedAdmin } from '@/lib/auth';
import { supabaseAdmin, isSupabaseConfigured } from '@/lib/supabase';
import {
  ensureMediaBucketExists,
  MEDIA_BUCKET_NAME,
  validateMediaFileMeta,
} from '@/lib/storage';

export async function POST(request: Request) {
  try {
    const isAuth = await isAuthenticatedAdmin();
    if (!isAuth) {
      return NextResponse.json({ error: 'Unauthorized.' }, { status: 401 });
    }

    if (!isSupabaseConfigured || !supabaseAdmin) {
      return NextResponse.json(
        { error: 'Direct signed uploads require Supabase Storage configuration.' },
        { status: 400 }
      );
    }

    const { fileName, contentType, size } = await request.json();
    if (!fileName || !contentType) {
      return NextResponse.json({ error: 'fileName and contentType are required.' }, { status: 400 });
    }

    const validationError = validateMediaFileMeta(fileName, contentType, Number(size || 0));
    if (validationError) {
      return NextResponse.json({ error: validationError }, { status: 400 });
    }

    await ensureMediaBucketExists();

    const ext = path.extname(fileName).toLowerCase() || (contentType.startsWith('video/') ? '.mp4' : '.jpg');
    const cleanName = `${Date.now()}-${crypto.randomUUID().slice(0, 8)}${ext}`;

    const { data, error } = await supabaseAdmin.storage
      .from(MEDIA_BUCKET_NAME)
      .createSignedUploadUrl(cleanName);

    if (error || !data) {
      return NextResponse.json(
        { error: error?.message || 'Failed to create signed upload URL.' },
        { status: 500 }
      );
    }

    const { data: publicData } = supabaseAdmin.storage
      .from(MEDIA_BUCKET_NAME)
      .getPublicUrl(cleanName);

    return NextResponse.json({
      signedUrl: data.signedUrl,
      token: data.token,
      path: data.path,
      publicUrl: publicData.publicUrl,
    });
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
