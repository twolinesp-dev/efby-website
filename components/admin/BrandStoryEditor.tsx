'use client';

import React, { useState } from 'react';
import {
  Factory,
  Save,
  Check,
  AlertCircle,
  Upload,
  RotateCcw,
  Image as ImageIcon,
} from 'lucide-react';
import { BrandStoryConfig } from '@/lib/types';
import { DEFAULT_BRAND_STORY } from '@/lib/showcase-defaults';

interface BrandStoryEditorProps {
  initialConfig: BrandStoryConfig;
}

export default function BrandStoryEditor({ initialConfig }: BrandStoryEditorProps) {
  const [config, setConfig] = useState<BrandStoryConfig>(initialConfig);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [uploadingField, setUploadingField] = useState<'image_left' | 'image_right' | null>(null);

  const handleUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    field: 'image_left' | 'image_right'
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingField(field);
    setErrorMessage('');
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      const url = data.url || (data.urls && data.urls[0]);
      if (url) {
        setConfig((prev) => ({ ...prev, [field]: url }));
      }
    } catch (err: any) {
      setErrorMessage(`Image upload failed: ${err.message}`);
    } finally {
      setUploadingField(null);
      e.target.value = '';
    }
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);
    setErrorMessage('');

    try {
      const res = await fetch('/api/brand-story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save Manufacturer Standards section.');
      if (data.brandStory) setConfig(data.brandStory);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3500);
    } catch (err: any) {
      setErrorMessage(err.message || 'Save failed.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Header Bar */}
      <div className="bg-[#FFFDF9] border border-[#E5DED5] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C5A880] flex items-center gap-1.5">
            <Factory size={13} />
            <span>Dark Editorial Banner (Homepage Section 5)</span>
          </span>
          <h3 className="text-xl font-serif font-bold text-[#1C1512] mt-0.5">
            Direct Manufacturer Standards
          </h3>
          <p className="text-xs text-[#5E524B]">
            Edit the heading, story text, guarantee highlights, and both side-by-side images.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setConfig(DEFAULT_BRAND_STORY);
              setSuccess(false);
              setErrorMessage('');
            }}
            className="px-3.5 py-2 rounded-lg border border-[#E5DED5] text-[#5E524B] hover:text-[#1C1512] hover:bg-[#EFE9E1] text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5"
          >
            <RotateCcw size={13} />
            <span>Reset Defaults</span>
          </button>
          <button
            type="submit"
            disabled={saving}
            className="px-5 py-2.5 rounded-lg bg-[#1C1512] hover:bg-[#D9383A] text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-2 shadow-md disabled:opacity-50"
          >
            <Save size={15} />
            <span>{saving ? 'Saving...' : 'Save Banner'}</span>
          </button>
        </div>
      </div>

      {success && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2">
          <Check size={16} />
          <span>Manufacturer Standards banner updated successfully.</span>
        </div>
      )}

      {errorMessage && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-800 rounded-xl text-xs flex items-center gap-2">
          <AlertCircle size={16} />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left: Copy & Highlights (7 cols) */}
        <div className="lg:col-span-7 bg-[#FFFDF9] border border-[#E5DED5] rounded-2xl p-6 space-y-5 shadow-sm">
          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1C1512] mb-1">
              Eyebrow Badge
            </label>
            <input
              type="text"
              value={config.badge}
              onChange={(e) => setConfig({ ...config, badge: e.target.value })}
              placeholder="Direct Manufacturer Standards"
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DED5] bg-[#FAF7F2] text-xs font-semibold text-[#1C1512] outline-none focus:border-[#1C1512]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1C1512] mb-1">
              Main Heading
            </label>
            <input
              type="text"
              required
              value={config.heading}
              onChange={(e) => setConfig({ ...config, heading: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DED5] bg-[#FAF7F2] text-sm font-serif font-bold text-[#1C1512] outline-none focus:border-[#1C1512]"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1C1512] mb-1">
              Story Paragraph
            </label>
            <textarea
              rows={4}
              required
              value={config.description}
              onChange={(e) => setConfig({ ...config, description: e.target.value })}
              className="w-full px-3.5 py-2.5 rounded-lg border border-[#E5DED5] bg-[#FAF7F2] text-xs text-[#1C1512] outline-none leading-relaxed resize-none focus:border-[#1C1512]"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-[#E5DED5]">
            <div className="space-y-2 p-3.5 rounded-xl bg-[#FAF7F2] border-l-2 border-[#D9383A]">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[#D9383A]">
                Highlight 1 Title
              </label>
              <input
                type="text"
                value={config.highlight_1_title}
                onChange={(e) => setConfig({ ...config, highlight_1_title: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-[#E5DED5] bg-[#FFFDF9] text-xs font-bold text-[#1C1512] outline-none focus:border-[#1C1512]"
              />
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[#5E524B]">
                Highlight 1 Text
              </label>
              <textarea
                rows={3}
                value={config.highlight_1_description}
                onChange={(e) => setConfig({ ...config, highlight_1_description: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-[#E5DED5] bg-[#FFFDF9] text-xs text-[#1C1512] outline-none resize-none focus:border-[#1C1512]"
              />
            </div>

            <div className="space-y-2 p-3.5 rounded-xl bg-[#FAF7F2] border-l-2 border-[#C5A880]">
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[#C5A880]">
                Highlight 2 Title
              </label>
              <input
                type="text"
                value={config.highlight_2_title}
                onChange={(e) => setConfig({ ...config, highlight_2_title: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-[#E5DED5] bg-[#FFFDF9] text-xs font-bold text-[#1C1512] outline-none focus:border-[#1C1512]"
              />
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[#5E524B]">
                Highlight 2 Text
              </label>
              <textarea
                rows={3}
                value={config.highlight_2_description}
                onChange={(e) => setConfig({ ...config, highlight_2_description: e.target.value })}
                className="w-full px-3 py-2 rounded-lg border border-[#E5DED5] bg-[#FFFDF9] text-xs text-[#1C1512] outline-none resize-none focus:border-[#1C1512]"
              />
            </div>
          </div>
        </div>

        {/* Right: Two Side-by-Side Images (5 cols) */}
        <div className="lg:col-span-5 bg-[#FFFDF9] border border-[#E5DED5] rounded-2xl p-6 space-y-6 shadow-sm">
          {(['image_left', 'image_right'] as const).map((field, idx) => {
            const altField = field === 'image_left' ? 'image_left_alt' : 'image_right_alt';
            const isUploading = uploadingField === field;
            return (
              <div key={field} className="space-y-3 pb-5 border-b border-[#E5DED5] last:border-b-0 last:pb-0">
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1C1512]">
                  {idx === 0 ? 'Left Portrait Image' : 'Right Portrait Image (Offset)'}
                </label>
                <div className="relative h-44 w-full rounded-xl border border-[#E5DED5] bg-[#1C1512] overflow-hidden flex items-center justify-center">
                  {config[field] ? (
                    <img
                      src={config[field]}
                      alt={config[altField]}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <ImageIcon size={28} className="text-[#C5A880]" />
                  )}
                </div>
                <div className="flex items-center gap-2">
                  <label className="flex-1 cursor-pointer px-3 py-2 rounded-lg border border-[#1C1512] text-[#1C1512] hover:bg-[#1C1512] hover:text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1.5">
                    <Upload size={14} />
                    <span>{isUploading ? 'Uploading...' : 'Upload Image'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={isUploading}
                      onChange={(e) => handleUpload(e, field)}
                      className="hidden"
                    />
                  </label>
                </div>
                <input
                  type="text"
                  value={config[field]}
                  onChange={(e) => setConfig({ ...config, [field]: e.target.value })}
                  placeholder="/uploads/..."
                  className="w-full px-3 py-2 rounded-lg border border-[#E5DED5] bg-[#FAF7F2] text-xs text-[#1C1512] outline-none focus:border-[#1C1512]"
                />
                <input
                  type="text"
                  value={config[altField]}
                  onChange={(e) => setConfig({ ...config, [altField]: e.target.value })}
                  placeholder="Image alt text"
                  className="w-full px-3 py-1.5 rounded-lg border border-[#E5DED5] bg-[#FAF7F2] text-[11px] text-[#5E524B] outline-none focus:border-[#1C1512]"
                />
              </div>
            );
          })}
        </div>
      </div>
    </form>
  );
}
