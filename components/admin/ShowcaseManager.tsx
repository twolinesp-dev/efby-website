'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Sparkles,
  Save,
  Check,
  AlertCircle,
  Upload,
  RotateCcw,
  ExternalLink,
  Image as ImageIcon,
  Wand2,
} from 'lucide-react';
import { Article, Collection, HomepageShowcase, ShowcaseCard } from '@/lib/types';
import { DEFAULT_HOMEPAGE_SHOWCASE } from '@/lib/showcase-defaults';
import { formatArticleNumber } from '@/lib/article-utils';

interface ShowcaseManagerProps {
  initialShowcase: HomepageShowcase;
  articles: Article[];
  collections: Collection[];
}

type SlotKey = keyof HomepageShowcase;

export default function ShowcaseManager({
  initialShowcase,
  articles,
  collections,
}: ShowcaseManagerProps) {
  const [showcase, setShowcase] = useState<HomepageShowcase>(initialShowcase);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [uploadingSlot, setUploadingSlot] = useState<SlotKey | null>(null);

  const updateSlot = (slot: SlotKey, field: keyof ShowcaseCard, value: string) => {
    setShowcase((prev) => ({
      ...prev,
      [slot]: {
        ...prev[slot],
        [field]: value,
      },
    }));
  };

  const handleQuickFillFromArticle = (slot: SlotKey, articleId: string) => {
    const art = articles.find((a) => a.id === articleId);
    if (!art) return;

    const col = collections.find((c) => c.id === art.primary_collection_id);
    const collectionName = col?.name || art.collection_name || 'Collection';
    const collectionSlug = col?.slug || art.collection_slug || '';

    setShowcase((prev) => {
      const current = prev[slot];
      const cleanNum = formatArticleNumber(art.article_number);
      const next: ShowcaseCard = {
        ...current,
        article_badge: cleanNum ? `ARTICLE NO. ${cleanNum}` : '',
        title: art.model_name || cleanNum || 'EFBY Bag',
        description: art.short_description || current.description,
        image: art.main_image || current.image,
        primary_cta_href: `/articles/${art.slug}`,
        secondary_cta_href: collectionSlug ? `/collections/${collectionSlug}` : '/collections',
        secondary_cta_label:
          slot === 'flagship'
            ? `View All ${collectionName} →`
            : `Explore ${collectionName} →`,
      };
      return { ...prev, [slot]: next };
    });
  };

  const handleImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    slot: SlotKey
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploadingSlot(slot);
    setErrorMessage('');
    const formData = new FormData();
    formData.append('file', file);

    try {
      const res = await fetch('/api/upload', { method: 'POST', body: formData });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      const uploadedUrl = data.url || (data.urls && data.urls[0]);
      if (uploadedUrl) {
        updateSlot(slot, 'image', uploadedUrl);
      }
    } catch (err: any) {
      setErrorMessage(`Image upload failed: ${err.message}`);
    } finally {
      setUploadingSlot(null);
      e.target.value = '';
    }
  };

  const handleResetDefaults = () => {
    setShowcase(DEFAULT_HOMEPAGE_SHOWCASE);
    setSuccess(false);
    setErrorMessage('');
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);
    setErrorMessage('');

    try {
      const res = await fetch('/api/showcase', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(showcase),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to save homepage showcase.');
      }
      if (data.showcase) {
        setShowcase(data.showcase);
      }
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3500);
    } catch (err: any) {
      setErrorMessage(err.message || 'Failed to save homepage showcase.');
    } finally {
      setSaving(false);
    }
  };

  const renderSlotEditor = (
    slot: SlotKey,
    heading: string,
    subheading: string,
    isFlagship = false
  ) => {
    const card = showcase[slot];
    const isUploading = uploadingSlot === slot;

    return (
      <div className="bg-[#FFFDF9] border border-[#E5DED5] rounded-2xl p-6 space-y-5 shadow-sm">
        {/* Card Header + Quick Fill */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#E5DED5] pb-4">
          <div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#D9383A]">
              {isFlagship ? 'Left Featured Card (7 Columns)' : slot === 'secondary_top' ? 'Top Right Card' : 'Bottom Right Card'}
            </span>
            <h3 className="text-lg font-serif font-bold text-[#1C1512] mt-0.5">
              {heading}
            </h3>
            <p className="text-xs text-[#5E524B]">{subheading}</p>
          </div>

          <div className="flex items-center gap-2">
            <Wand2 size={14} className="text-[#C5A880] flex-shrink-0" />
            <select
              value=""
              onChange={(e) => handleQuickFillFromArticle(slot, e.target.value)}
              className="px-3 py-2 rounded-lg border border-[#E5DED5] bg-[#FAF7F2] text-xs font-semibold text-[#1C1512] outline-none focus:border-[#1C1512]"
            >
              <option value="">Quick-fill from existing article...</option>
              {articles.map((art) => {
                const cleanNum = formatArticleNumber(art.article_number);
                return (
                  <option key={art.id} value={art.id}>
                    {cleanNum ? `${cleanNum} — ` : ''}{art.model_name || 'Unnamed Model'}
                  </option>
                );
              })}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Image Preview & Upload (4 Cols) */}
          <div className="lg:col-span-4 space-y-3">
            <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1C1512]">
              Card Image
            </label>
            <div className="relative h-48 w-full rounded-xl border border-[#E5DED5] bg-[#FAF7F2] overflow-hidden flex items-center justify-center">
              {card.image ? (
                <img
                  src={card.image}
                  alt={card.title || 'Showcase preview'}
                  className={`w-full h-full ${isFlagship ? 'object-cover' : 'object-contain p-3'}`}
                />
              ) : (
                <ImageIcon size={32} className="text-[#C5A880]" />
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
                  onChange={(e) => handleImageUpload(e, slot)}
                  className="hidden"
                />
              </label>
            </div>

            <div>
              <label className="block text-[10px] font-bold uppercase tracking-wider text-[#8C827A] mb-1">
                Or Image URL
              </label>
              <input
                type="text"
                value={card.image}
                onChange={(e) => updateSlot(slot, 'image', e.target.value)}
                placeholder="/uploads/..."
                className="w-full px-3 py-2 rounded-lg border border-[#E5DED5] bg-[#FAF7F2] text-xs text-[#1C1512] outline-none focus:border-[#1C1512]"
              />
            </div>
          </div>

          {/* Text & Links Fields (8 Cols) */}
          <div className="lg:col-span-8 space-y-4">
            <div className={`grid grid-cols-1 ${isFlagship ? 'sm:grid-cols-3' : 'sm:grid-cols-1'} gap-3`}>
              <div>
                <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1C1512] mb-1">
                  Article Tag Badge
                </label>
                <input
                  type="text"
                  value={card.article_badge}
                  onChange={(e) => updateSlot(slot, 'article_badge', e.target.value)}
                  placeholder="ARTICLE NO. EF-HB-001"
                  className="w-full px-3 py-2 rounded-lg border border-[#E5DED5] bg-[#FAF7F2] text-xs font-mono text-[#1C1512] outline-none focus:border-[#1C1512]"
                />
              </div>

              {isFlagship && (
                <>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1C1512] mb-1">
                      Highlight Pill (Red)
                    </label>
                    <input
                      type="text"
                      value={card.tag_badge || ''}
                      onChange={(e) => updateSlot(slot, 'tag_badge', e.target.value)}
                      placeholder="Atelier Flagship"
                      className="w-full px-3 py-2 rounded-lg border border-[#E5DED5] bg-[#FAF7F2] text-xs text-[#1C1512] outline-none focus:border-[#1C1512]"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1C1512] mb-1">
                      Edition Eyebrow (Gold)
                    </label>
                    <input
                      type="text"
                      value={card.edition_label || ''}
                      onChange={(e) => updateSlot(slot, 'edition_label', e.target.value)}
                      placeholder="Haute Maroquinerie Edition"
                      className="w-full px-3 py-2 rounded-lg border border-[#E5DED5] bg-[#FAF7F2] text-xs text-[#1C1512] outline-none focus:border-[#1C1512]"
                    />
                  </div>
                </>
              )}
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1C1512] mb-1">
                Product Title
              </label>
              <input
                type="text"
                required
                value={card.title}
                onChange={(e) => updateSlot(slot, 'title', e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#E5DED5] bg-[#FAF7F2] text-sm font-semibold text-[#1C1512] outline-none focus:border-[#1C1512]"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-[#1C1512] mb-1">
                Short Description
              </label>
              <textarea
                rows={2}
                required
                value={card.description}
                onChange={(e) => updateSlot(slot, 'description', e.target.value)}
                className="w-full px-3 py-2 rounded-lg border border-[#E5DED5] bg-[#FAF7F2] text-xs text-[#1C1512] outline-none leading-relaxed resize-none focus:border-[#1C1512]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#5E524B] mb-1">
                  Primary Button Label
                </label>
                <input
                  type="text"
                  value={card.primary_cta_label}
                  onChange={(e) => updateSlot(slot, 'primary_cta_label', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E5DED5] bg-[#FAF7F2] text-xs text-[#1C1512] outline-none focus:border-[#1C1512]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#5E524B] mb-1">
                  Primary Button Link
                </label>
                <input
                  type="text"
                  value={card.primary_cta_href}
                  onChange={(e) => updateSlot(slot, 'primary_cta_href', e.target.value)}
                  placeholder="/articles/ef-hb-001"
                  className="w-full px-3 py-2 rounded-lg border border-[#E5DED5] bg-[#FAF7F2] text-xs font-mono text-[#1C1512] outline-none focus:border-[#1C1512]"
                />
              </div>

              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#5E524B] mb-1">
                  Secondary Link Label
                </label>
                <input
                  type="text"
                  value={card.secondary_cta_label}
                  onChange={(e) => updateSlot(slot, 'secondary_cta_label', e.target.value)}
                  className="w-full px-3 py-2 rounded-lg border border-[#E5DED5] bg-[#FAF7F2] text-xs text-[#1C1512] outline-none focus:border-[#1C1512]"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold uppercase tracking-wider text-[#5E524B] mb-1">
                  Secondary Link URL
                </label>
                <input
                  type="text"
                  value={card.secondary_cta_href}
                  onChange={(e) => updateSlot(slot, 'secondary_cta_href', e.target.value)}
                  placeholder="/collections/handbags"
                  className="w-full px-3 py-2 rounded-lg border border-[#E5DED5] bg-[#FAF7F2] text-xs font-mono text-[#1C1512] outline-none focus:border-[#1C1512]"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Header Bar */}
      <div className="bg-[#FFFDF9] border border-[#E5DED5] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C5A880] flex items-center gap-1.5">
            <Sparkles size={13} />
            <span>Homepage Visual Magazine Grid</span>
          </span>
          <h2 className="text-xl font-serif font-bold text-[#1C1512] mt-0.5">
            Signature Atelier Showcase
          </h2>
          <p className="text-xs text-[#5E524B]">
            Customize the 3 featured hero showcase cards displayed directly on the homepage.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <Link
            href="/"
            target="_blank"
            className="px-3.5 py-2 rounded-lg border border-[#E5DED5] text-[#1C1512] hover:bg-[#EFE9E1] text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5"
          >
            <span>Preview Home</span>
            <ExternalLink size={13} />
          </Link>
          <button
            type="button"
            onClick={handleResetDefaults}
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
            <span>{saving ? 'Saving...' : 'Save Showcase'}</span>
          </button>
        </div>
      </div>

      {success && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2">
          <Check size={16} />
          <span>Homepage Showcase updated successfully. Changes are live on the homepage.</span>
        </div>
      )}

      {errorMessage && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-800 rounded-xl text-xs flex items-center gap-2">
          <AlertCircle size={16} />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* 3 Editable Showcase Cards */}
      {renderSlotEditor(
        'flagship',
        'Flagship Masterpiece Card',
        'Large dark editorial card on the left side of the homepage showcase.',
        true
      )}

      {renderSlotEditor(
        'secondary_top',
        'Top Secondary Highlight Card',
        'Upper white spotlight card on the right side of the homepage showcase.',
        false
      )}

      {renderSlotEditor(
        'secondary_bottom',
        'Bottom Secondary Highlight Card',
        'Lower white spotlight card on the right side of the homepage showcase.',
        false
      )}
    </form>
  );
}
