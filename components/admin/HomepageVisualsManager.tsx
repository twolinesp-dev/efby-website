'use client';

import React, { useState } from 'react';
import { Sparkles, Factory, Layers } from 'lucide-react';
import {
  Article,
  Collection,
  HomepageShowcase,
  BrandStoryConfig,
  FloatingBackgroundConfig,
} from '@/lib/types';
import ShowcaseManager from './ShowcaseManager';
import BrandStoryEditor from './BrandStoryEditor';
import FloatingBackgroundEditor from './FloatingBackgroundEditor';

interface HomepageVisualsManagerProps {
  initialShowcase: HomepageShowcase;
  initialBrandStory: BrandStoryConfig;
  initialFloatingBackground: FloatingBackgroundConfig;
  articles: Article[];
  collections: Collection[];
}

export default function HomepageVisualsManager({
  initialShowcase,
  initialBrandStory,
  initialFloatingBackground,
  articles,
  collections,
}: HomepageVisualsManagerProps) {
  const [activeTab, setActiveTab] = useState<'showcase' | 'brand_story' | 'floating_bg'>('showcase');

  return (
    <div className="space-y-6">
      {/* Sub-Section Tab Switcher */}
      <div className="bg-[#FFFDF9] border border-[#E5DED5] rounded-2xl p-2 flex flex-wrap gap-2 shadow-sm">
        <button
          type="button"
          onClick={() => setActiveTab('showcase')}
          className={`flex-1 min-w-[180px] px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 ${
            activeTab === 'showcase'
              ? 'bg-[#1C1512] text-white shadow-sm'
              : 'text-[#5E524B] hover:bg-[#EFE9E1] hover:text-[#1C1512]'
          }`}
        >
          <Sparkles size={15} className={activeTab === 'showcase' ? 'text-[#C5A880]' : 'text-[#D9383A]'} />
          <span>1. Atelier Showcase (3 Cards)</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('brand_story')}
          className={`flex-1 min-w-[200px] px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 ${
            activeTab === 'brand_story'
              ? 'bg-[#1C1512] text-white shadow-sm'
              : 'text-[#5E524B] hover:bg-[#EFE9E1] hover:text-[#1C1512]'
          }`}
        >
          <Factory size={15} className="text-[#C5A880]" />
          <span>2. Manufacturer Standards</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('floating_bg')}
          className={`flex-1 min-w-[200px] px-4 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 ${
            activeTab === 'floating_bg'
              ? 'bg-[#1C1512] text-white shadow-sm'
              : 'text-[#5E524B] hover:bg-[#EFE9E1] hover:text-[#1C1512]'
          }`}
        >
          <Layers size={15} className="text-[#D9383A]" />
          <span>3. Floating Background</span>
        </button>
      </div>

      {activeTab === 'showcase' && (
        <ShowcaseManager
          initialShowcase={initialShowcase}
          articles={articles}
          collections={collections}
        />
      )}

      {activeTab === 'brand_story' && (
        <BrandStoryEditor initialConfig={initialBrandStory} />
      )}

      {activeTab === 'floating_bg' && (
        <FloatingBackgroundEditor initialConfig={initialFloatingBackground} />
      )}
    </div>
  );
}
