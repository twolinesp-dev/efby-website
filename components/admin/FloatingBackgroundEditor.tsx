'use client';

import React, { useState } from 'react';
import {
  Layers,
  Save,
  Check,
  AlertCircle,
  Upload,
  RotateCcw,
  Plus,
  Trash2,
  Eye,
  EyeOff,
} from 'lucide-react';
import { FloatingBagItem, FloatingBackgroundConfig } from '@/lib/types';
import { DEFAULT_FLOATING_BACKGROUND } from '@/lib/showcase-defaults';

interface FloatingBackgroundEditorProps {
  initialConfig: FloatingBackgroundConfig;
}

type NodeKey = keyof FloatingBackgroundConfig['floating_nodes'];

export default function FloatingBackgroundEditor({
  initialConfig,
}: FloatingBackgroundEditorProps) {
  const [config, setConfig] = useState<FloatingBackgroundConfig>(initialConfig);
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);

  const uploadSingleFile = async (file: File): Promise<string | null> => {
    const formData = new FormData();
    formData.append('file', file);
    const res = await fetch('/api/upload', { method: 'POST', body: formData });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || 'Upload failed');
    return data.url || (data.urls && data.urls[0]) || null;
  };

  const handleStreamImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    stream: 'top_stream' | 'bottom_stream',
    index: number
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const key = `${stream}-${index}`;
    setUploadingKey(key);
    setErrorMessage('');
    try {
      const url = await uploadSingleFile(file);
      if (url) {
        updateStreamItem(stream, index, 'src', url);
      }
    } catch (err: any) {
      setErrorMessage(`Upload failed: ${err.message}`);
    } finally {
      setUploadingKey(null);
      e.target.value = '';
    }
  };

  const handleNodeImageUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
    nodeKey: NodeKey
  ) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const key = `node-${nodeKey}`;
    setUploadingKey(key);
    setErrorMessage('');
    try {
      const url = await uploadSingleFile(file);
      if (url) {
        setConfig((prev) => ({
          ...prev,
          floating_nodes: { ...prev.floating_nodes, [nodeKey]: url },
        }));
      }
    } catch (err: any) {
      setErrorMessage(`Upload failed: ${err.message}`);
    } finally {
      setUploadingKey(null);
      e.target.value = '';
    }
  };

  const updateStreamItem = (
    stream: 'top_stream' | 'bottom_stream',
    index: number,
    field: keyof FloatingBagItem,
    value: string
  ) => {
    setConfig((prev) => {
      const nextList = [...prev[stream]];
      nextList[index] = { ...nextList[index], [field]: value };
      return { ...prev, [stream]: nextList };
    });
  };

  const addStreamItem = (stream: 'top_stream' | 'bottom_stream') => {
    setConfig((prev) => ({
      ...prev,
      [stream]: [
        ...prev[stream],
        { src: '/images/floating-bags/bag-handbag.webp', title: 'EFBY Bag' },
      ],
    }));
  };

  const removeStreamItem = (stream: 'top_stream' | 'bottom_stream', index: number) => {
    setConfig((prev) => ({
      ...prev,
      [stream]: prev[stream].filter((_, i) => i !== index),
    }));
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess(false);
    setErrorMessage('');

    try {
      const res = await fetch('/api/floating-background', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(config),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to save floating background.');
      if (data.floatingBackground) setConfig(data.floatingBackground);
      setSuccess(true);
      setTimeout(() => setSuccess(false), 3500);
    } catch (err: any) {
      setErrorMessage(err.message || 'Save failed.');
    } finally {
      setSaving(false);
    }
  };

  const nodeLabels: { key: NodeKey; label: string }[] = [
    { key: 'top_right', label: 'Top Right Floating Bag' },
    { key: 'center_left', label: 'Center Left Floating Bag' },
    { key: 'bottom_right', label: 'Bottom Right Floating Bag' },
    { key: 'bottom_left', label: 'Bottom Left Floating Bag' },
  ];

  const renderStreamEditor = (
    stream: 'top_stream' | 'bottom_stream',
    heading: string,
    subtitle: string
  ) => (
    <div className="bg-[#FFFDF9] border border-[#E5DED5] rounded-2xl p-6 space-y-4 shadow-sm">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E5DED5] pb-4">
        <div>
          <h4 className="text-base font-serif font-bold text-[#1C1512]">{heading}</h4>
          <p className="text-xs text-[#5E524B]">{subtitle}</p>
        </div>
        <button
          type="button"
          onClick={() => addStreamItem(stream)}
          className="px-3.5 py-2 rounded-lg bg-[#1C1512] hover:bg-[#D9383A] text-white text-xs font-bold uppercase tracking-wider transition-colors flex items-center gap-1.5 self-start sm:self-auto"
        >
          <Plus size={14} />
          <span>Add Bag</span>
        </button>
      </div>

      {config[stream].length === 0 ? (
        <p className="text-xs text-[#8C827A] py-4 text-center">
          No items in this stream. Click &ldquo;Add Bag&rdquo; to add floating bag images.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {config[stream].map((item, idx) => {
            const isUploading = uploadingKey === `${stream}-${idx}`;
            return (
              <div
                key={`${stream}-${idx}`}
                className="flex items-start gap-3 p-3.5 rounded-xl border border-[#E5DED5] bg-[#FAF7F2]"
              >
                <div className="w-16 h-20 rounded-lg border border-[#E5DED5] bg-white overflow-hidden flex-shrink-0 flex items-center justify-center p-1">
                  {item.src ? (
                    <img
                      src={item.src}
                      alt={item.title || 'Bag'}
                      className="w-full h-full object-contain"
                    />
                  ) : null}
                </div>

                <div className="flex-1 min-w-0 space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <input
                      type="text"
                      value={item.title}
                      onChange={(e) => updateStreamItem(stream, idx, 'title', e.target.value)}
                      placeholder="Label (e.g. Luxury Handbag)"
                      className="w-full px-2.5 py-1.5 rounded border border-[#E5DED5] bg-white text-xs font-semibold text-[#1C1512] outline-none focus:border-[#1C1512]"
                    />
                    <button
                      type="button"
                      onClick={() => removeStreamItem(stream, idx)}
                      title="Remove item"
                      className="p-1.5 rounded text-[#8C827A] hover:text-[#D9383A] hover:bg-red-50 transition-colors flex-shrink-0"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={item.src}
                      onChange={(e) => updateStreamItem(stream, idx, 'src', e.target.value)}
                      placeholder="/images/floating-bags/..."
                      className="flex-1 min-w-0 px-2.5 py-1.5 rounded border border-[#E5DED5] bg-white text-[11px] font-mono text-[#5E524B] outline-none focus:border-[#1C1512]"
                    />
                    <label className="cursor-pointer px-2.5 py-1.5 rounded border border-[#1C1512] text-[#1C1512] hover:bg-[#1C1512] hover:text-white text-[10px] font-bold uppercase tracking-wider transition-colors flex items-center gap-1 flex-shrink-0">
                      <Upload size={12} />
                      <span>{isUploading ? '...' : 'Upload'}</span>
                      <input
                        type="file"
                        accept="image/*"
                        disabled={isUploading}
                        onChange={(e) => handleStreamImageUpload(e, stream, idx)}
                        className="hidden"
                      />
                    </label>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Header Bar */}
      <div className="bg-[#FFFDF9] border border-[#E5DED5] rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div>
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#C5A880] flex items-center gap-1.5">
            <Layers size={13} />
            <span>Global Parallax Canvas</span>
          </span>
          <h3 className="text-xl font-serif font-bold text-[#1C1512] mt-0.5">
            Floating Background Bags
          </h3>
          <p className="text-xs text-[#5E524B]">
            Control visibility, opacity, drifting bag rows, and corner floating bags behind your website.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => {
              setConfig(DEFAULT_FLOATING_BACKGROUND);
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
            <span>{saving ? 'Saving...' : 'Save Background'}</span>
          </button>
        </div>
      </div>

      {success && (
        <div className="p-4 bg-emerald-50 border border-emerald-200 text-emerald-800 rounded-xl text-xs flex items-center gap-2">
          <Check size={16} />
          <span>Floating background settings saved and live across the website.</span>
        </div>
      )}

      {errorMessage && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-800 rounded-xl text-xs flex items-center gap-2">
          <AlertCircle size={16} />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Visibility & Opacity Controls */}
      <div className="bg-[#FFFDF9] border border-[#E5DED5] rounded-2xl p-6 grid grid-cols-1 md:grid-cols-2 gap-6 shadow-sm">
        <div className="flex items-center justify-between p-4 rounded-xl bg-[#FAF7F2] border border-[#E5DED5]">
          <div className="space-y-0.5">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1C1512] flex items-center gap-1.5">
              {config.enabled ? (
                <Eye size={15} className="text-emerald-700" />
              ) : (
                <EyeOff size={15} className="text-[#8C827A]" />
              )}
              <span>Enable Floating Background</span>
            </span>
            <p className="text-[11px] text-[#5E524B]">
              Toggle the animated drifting & floating bag layer on public pages.
            </p>
          </div>
          <input
            type="checkbox"
            checked={config.enabled}
            onChange={(e) => setConfig({ ...config, enabled: e.target.checked })}
            className="w-5 h-5 accent-[#1C1512] rounded cursor-pointer"
          />
        </div>

        <div className="p-4 rounded-xl bg-[#FAF7F2] border border-[#E5DED5] space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold uppercase tracking-wider text-[#1C1512]">
              Background Opacity
            </span>
            <span className="text-xs font-mono font-bold text-[#D9383A]">
              {config.opacity}%
            </span>
          </div>
          <input
            type="range"
            min={5}
            max={60}
            step={1}
            value={config.opacity}
            onChange={(e) => setConfig({ ...config, opacity: Number(e.target.value) })}
            className="w-full accent-[#1C1512] cursor-pointer"
          />
          <p className="text-[10px] text-[#8C827A]">
            Recommended: 15%–25% for subtle watermark depth behind content.
          </p>
        </div>
      </div>

      {/* 4 Corner Floating Bags */}
      <div className="bg-[#FFFDF9] border border-[#E5DED5] rounded-2xl p-6 space-y-4 shadow-sm">
        <div>
          <h4 className="text-base font-serif font-bold text-[#1C1512]">
            4 Independent Floating Corner Bags
          </h4>
          <p className="text-xs text-[#5E524B]">
            Large softly bobbing bag silhouettes anchored around the viewport edges (leave blank to hide a corner).
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {nodeLabels.map(({ key, label }) => {
            const isUploading = uploadingKey === `node-${key}`;
            const val = config.floating_nodes[key] || '';
            return (
              <div
                key={key}
                className="p-3.5 rounded-xl border border-[#E5DED5] bg-[#FAF7F2] space-y-3"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#1C1512] block">
                  {label}
                </span>
                <div className="h-28 w-full rounded-lg border border-[#E5DED5] bg-white flex items-center justify-center p-2 overflow-hidden">
                  {val ? (
                    <img src={val} alt={label} className="w-full h-full object-contain" />
                  ) : (
                    <span className="text-[10px] text-[#8C827A]">Hidden</span>
                  )}
                </div>
                <div className="flex items-center gap-1.5">
                  <label className="flex-1 cursor-pointer px-2.5 py-1.5 rounded border border-[#1C1512] text-[#1C1512] hover:bg-[#1C1512] hover:text-white text-[10px] font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-1">
                    <Upload size={12} />
                    <span>{isUploading ? 'Uploading...' : 'Upload'}</span>
                    <input
                      type="file"
                      accept="image/*"
                      disabled={isUploading}
                      onChange={(e) => handleNodeImageUpload(e, key)}
                      className="hidden"
                    />
                  </label>
                  {val && (
                    <button
                      type="button"
                      onClick={() =>
                        setConfig((prev) => ({
                          ...prev,
                          floating_nodes: { ...prev.floating_nodes, [key]: '' },
                        }))
                      }
                      title="Clear corner image"
                      className="p-1.5 rounded border border-[#E5DED5] text-[#8C827A] hover:text-[#D9383A] hover:bg-red-50"
                    >
                      <Trash2 size={12} />
                    </button>
                  )}
                </div>
                <input
                  type="text"
                  value={val}
                  onChange={(e) =>
                    setConfig((prev) => ({
                      ...prev,
                      floating_nodes: { ...prev.floating_nodes, [key]: e.target.value },
                    }))
                  }
                  placeholder="/images/floating-bags/..."
                  className="w-full px-2.5 py-1.5 rounded border border-[#E5DED5] bg-white text-[11px] font-mono text-[#5E524B] outline-none focus:border-[#1C1512]"
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Top & Bottom Marquee Streams */}
      {renderStreamEditor(
        'top_stream',
        'Upper Drifting Row (Top Marquee)',
        'Bags gently drifting left across the upper background.'
      )}

      {renderStreamEditor(
        'bottom_stream',
        'Lower Drifting Row (Bottom Marquee)',
        'Bags gently drifting right across the lower background.'
      )}
    </form>
  );
}
