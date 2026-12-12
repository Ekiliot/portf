"use client";

import React, { useRef, useState } from "react";
import { motion } from "framer-motion";
import { Language } from "@/data/translations";
import { playTick } from "@/lib/sound";
import { SwapText } from "./Swap";

interface MobileCasesShowcaseProps {
  sectionLabel: string;
  count: number;
  lang: Language;
  soundEnabled: boolean;
  children: React.ReactNode;
}

export function MobileCasesShowcase({
  sectionLabel,
  count,
  lang,
  soundEnabled,
  children,
}: MobileCasesShowcaseProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const handleScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const firstChild = el.firstElementChild as HTMLElement | null;
    if (!firstChild) return;
    const step = firstChild.offsetWidth + 12; // card width + gap-3
    if (step <= 0) return;
    const idx = Math.round(el.scrollLeft / step);
    const clamped = Math.max(0, Math.min(count - 1, idx));
    if (clamped !== activeSlide) {
      setActiveSlide(clamped);
    }
  };

  const scrollToSlide = (idx: number) => {
    const el = trackRef.current;
    if (!el) return;
    const target = el.children[idx] as HTMLElement | undefined;
    if (!target) return;
    playTick(soundEnabled);
    setActiveSlide(idx);
    el.scrollTo({
      left: target.offsetLeft - 16,
      behavior: "smooth",
    });
  };

  return (
    <div className="lg:contents">
      {/* Mobile-only editorial showcase header with live 01/03 counter + tappable dots */}
      <div className="mt-1 flex items-center justify-between px-1 lg:hidden">
        <div className="flex items-center gap-2">
          <span className="font-mono text-[11px] text-[#71717A]">02</span>
          <SwapText
            swapKey={`cases-label-${lang}`}
            className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]"
          >
            {sectionLabel}
          </SwapText>
        </div>

        <div className="flex items-center gap-2.5">
          <div className="flex items-center gap-1.5" role="tablist" aria-label="Cases">
            {Array.from({ length: count }).map((_, idx) => {
              const active = idx === activeSlide;
              return (
                <button
                  key={idx}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Case ${idx + 1}`}
                  onClick={() => scrollToSlide(idx)}
                  className="flex h-5 cursor-pointer items-center justify-center px-0.5 focus:outline-none"
                >
                  <motion.span
                    animate={{
                      width: active ? 18 : 5,
                      opacity: active ? 1 : 0.3,
                    }}
                    transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                    className="block h-[4px] rounded-full bg-white"
                  />
                </button>
              );
            })}
          </div>
          <span className="font-mono text-[11px] tabular-nums text-[#71717A]">
            0{activeSlide + 1} / 0{count}
          </span>
        </div>
      </div>

      {/* Horizontal snap-carousel on mobile (< lg), transparent grid passthrough on desktop (lg:contents) */}
      <div
        ref={trackRef}
        onScroll={handleScroll}
        className="-mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:contents"
      >
        {children}
      </div>
    </div>
  );
}
