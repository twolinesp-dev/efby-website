'use client';

import React, { useEffect, useState } from 'react';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { motion, useScroll, useTransform } from 'framer-motion';
import { FloatingBagItem, FloatingBackgroundConfig } from '@/lib/types';
import { DEFAULT_FLOATING_BACKGROUND } from '@/lib/showcase-defaults';

interface LiveBackgroundBagsProps {
  initialConfig?: FloatingBackgroundConfig;
}

function buildMarqueeList(items: FloatingBagItem[]): FloatingBagItem[] {
  if (!items || items.length === 0) return [];
  const repeated: FloatingBagItem[] = [];
  while (repeated.length < 14) {
    repeated.push(...items);
  }
  return repeated;
}

export default function LiveBackgroundBags({ initialConfig }: LiveBackgroundBagsProps) {
  const pathname = usePathname();
  const [mounted, setMounted] = useState(false);
  const config = initialConfig || DEFAULT_FLOATING_BACKGROUND;
  const { scrollY } = useScroll();

  // Scroll parallax transforms
  const yTop = useTransform(scrollY, [0, 2000], [0, -160]);
  const yBottom = useTransform(scrollY, [0, 2000], [0, -280]);
  const yFloating1 = useTransform(scrollY, [0, 2000], [0, -220]);
  const yFloating2 = useTransform(scrollY, [0, 2000], [0, -320]);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted || pathname?.startsWith('/admin') || !config.enabled) return null;

  const baseOpacity = Math.max(0, Math.min(100, config.opacity ?? 22)) / 100;
  const topItems = buildMarqueeList(config.top_stream);
  const bottomItems = buildMarqueeList(config.bottom_stream);
  const nodes = config.floating_nodes || DEFAULT_FLOATING_BACKGROUND.floating_nodes;

  return (
    <div 
      aria-hidden="true" 
      className="fixed inset-0 pointer-events-none z-0 overflow-hidden select-none"
    >
      {/* Luxury Ambient Radial Depth Glows */}
      <div className="absolute top-1/4 -left-32 w-[600px] h-[600px] bg-[#C5A880]/15 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/3 -right-32 w-[700px] h-[700px] bg-[#D9383A]/8 rounded-full blur-[160px] pointer-events-none" />

      {/* STREAM 1: Upper Diagonal Marquee (Drifting Left) */}
      {topItems.length > 0 && (
        <motion.div 
          style={{ y: yTop, opacity: Math.max(0.02, baseOpacity - 0.02) }} 
          className="absolute top-[14%] -left-10 w-[240%] -rotate-2 transition-opacity duration-700"
        >
          <div className="flex items-center gap-16 sm:gap-24 animate-bg-drift-left">
            {topItems.map((item, idx) => (
              <div key={`st-${idx}`} className="flex items-center gap-5 flex-shrink-0">
                <div className="relative w-28 h-36 sm:w-36 sm:h-48 drop-shadow-sm filter contrast-[0.95] brightness-[1.02]">
                  <Image
                    src={item.src}
                    alt={item.title || 'Live Bag Model'}
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 120px, 160px"
                  />
                </div>
                {item.title && (
                  <span className="hidden sm:inline font-serif uppercase tracking-[0.25em] text-[10px] text-[#1C1512]/40 font-bold whitespace-nowrap">
                    {item.title}
                  </span>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* STREAM 2: Lower Diagonal Marquee (Drifting Right) */}
      {bottomItems.length > 0 && (
        <motion.div 
          style={{ y: yBottom, opacity: baseOpacity }} 
          className="absolute top-[54%] -left-20 w-[240%] rotate-2 transition-opacity duration-700"
        >
          <div className="flex items-center gap-16 sm:gap-24 animate-bg-drift-right">
            {bottomItems.map((item, idx) => (
              <div key={`sb-${idx}`} className="flex items-center gap-5 flex-shrink-0">
                <div className="relative w-28 h-36 sm:w-40 sm:h-52 drop-shadow-sm filter contrast-[0.95] brightness-[1.02]">
                  <Image
                    src={item.src}
                    alt={item.title || 'Live Bag Model'}
                    fill
                    className="object-contain"
                    sizes="(max-width: 768px) 120px, 180px"
                  />
                </div>
                {item.title && (
                  <span className="hidden sm:inline font-serif uppercase tracking-[0.25em] text-[10px] text-[#1C1512]/40 font-bold whitespace-nowrap">
                    {item.title}
                  </span>
                )}
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* INDEPENDENT FLOATING HERO NODES */}
      {nodes.top_right && (
        <motion.div 
          style={{ y: yFloating1, opacity: baseOpacity }} 
          className="absolute top-[18%] right-[4%] sm:right-[6%] w-32 h-44 sm:w-48 sm:h-64 animate-bg-float-slow"
        >
          <div className="relative w-full h-full filter contrast-[0.95]">
            <Image
              src={nodes.top_right}
              alt="Floating Bag"
              fill
              className="object-contain drop-shadow-lg"
              sizes="(max-width: 768px) 140px, 200px"
            />
          </div>
        </motion.div>
      )}

      {nodes.center_left && (
        <motion.div 
          style={{ y: yFloating2, opacity: baseOpacity }} 
          className="absolute top-[36%] left-[2%] sm:left-[4%] w-28 h-40 sm:w-44 sm:h-60 animate-bg-float-reverse"
        >
          <div className="relative w-full h-full filter contrast-[0.95]">
            <Image
              src={nodes.center_left}
              alt="Floating Bag"
              fill
              className="object-contain drop-shadow-lg"
              sizes="(max-width: 768px) 120px, 180px"
            />
          </div>
        </motion.div>
      )}

      {nodes.bottom_right && (
        <motion.div 
          style={{ y: yFloating1, opacity: baseOpacity }} 
          className="absolute bottom-[14%] right-[6%] w-32 h-44 sm:w-48 sm:h-64 animate-bg-float-slow"
        >
          <div className="relative w-full h-full filter contrast-[0.95]">
            <Image
              src={nodes.bottom_right}
              alt="Floating Bag"
              fill
              className="object-contain drop-shadow-lg"
              sizes="(max-width: 768px) 140px, 200px"
            />
          </div>
        </motion.div>
      )}

      {nodes.bottom_left && (
        <motion.div 
          style={{ y: yFloating2, opacity: baseOpacity }} 
          className="absolute bottom-[8%] left-[5%] w-36 h-48 sm:w-52 sm:h-68 animate-bg-float-reverse"
        >
          <div className="relative w-full h-full filter contrast-[0.95]">
            <Image
              src={nodes.bottom_left}
              alt="Floating Bag"
              fill
              className="object-contain drop-shadow-lg"
              sizes="(max-width: 768px) 150px, 220px"
            />
          </div>
        </motion.div>
      )}
    </div>
  );
}
