"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Language } from "@/data/translations";
import { playTick } from "@/lib/sound";
import { SwapText } from "./Swap";

interface ScrollMinimapProps {
  lang: Language;
  soundEnabled: boolean;
}

const WAYPOINTS = [
  { id: "top", num: "01", label: { ru: "Главная", ro: "Acasă" } },
  { id: "work", num: "02", label: { ru: "Работы", ro: "Lucrări" } },
  { id: "pricing", num: "03", label: { ru: "Цены", ro: "Prețuri" } },
] as const;

const EASE = [0.4, 0, 0.2, 1] as const;

export function ScrollMinimap({ lang, soundEnabled }: ScrollMinimapProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const updateActive = () => {
      const scrollY = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;

      if (scrollY < 160) {
        setActiveIndex(0);
        return;
      }
      if (docHeight > 0 && scrollY > docHeight - 140) {
        setActiveIndex(2);
        return;
      }

      const pricingEl = document.getElementById("pricing");
      const workEl = document.getElementById("work");
      const triggerY = window.innerHeight * 0.42;

      if (pricingEl && pricingEl.getBoundingClientRect().top <= triggerY) {
        setActiveIndex(2);
      } else if (workEl && workEl.getBoundingClientRect().top <= triggerY) {
        setActiveIndex(1);
      } else {
        setActiveIndex(0);
      }
    };

    updateActive();
    window.addEventListener("scroll", updateActive, { passive: true });
    window.addEventListener("resize", updateActive, { passive: true });
    return () => {
      window.removeEventListener("scroll", updateActive);
      window.removeEventListener("resize", updateActive);
    };
  }, []);

  const jumpTo = (idx: number) => {
    const wp = WAYPOINTS[idx];
    playTick(soundEnabled);
    setActiveIndex(idx);
    if (wp.id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const el = document.getElementById(wp.id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const activeWp = WAYPOINTS[activeIndex];

  return (
    <>
      {/* True 4-layer progressive blur so the bottom edge is completely invisible */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-30 h-36"
      >
        <div
          className="absolute inset-0 backdrop-blur-[1.5px]"
          style={{
            maskImage:
              "linear-gradient(to bottom, black 0%, black 55%, transparent 100%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, black 55%, transparent 100%)",
          }}
        />
        <div
          className="absolute inset-0 backdrop-blur-[3.5px]"
          style={{
            maskImage:
              "linear-gradient(to bottom, black 0%, black 35%, transparent 82%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, black 35%, transparent 82%)",
          }}
        />
        <div
          className="absolute inset-0 backdrop-blur-[7px]"
          style={{
            maskImage:
              "linear-gradient(to bottom, black 0%, black 18%, transparent 62%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, black 18%, transparent 62%)",
          }}
        />
        <div
          className="absolute inset-0 backdrop-blur-[12px]"
          style={{
            maskImage:
              "linear-gradient(to bottom, black 0%, transparent 42%)",
            WebkitMaskImage:
              "linear-gradient(to bottom, black 0%, transparent 42%)",
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/70 via-[#050505]/20 to-transparent" />
      </div>

      {/* Original vertical-ticks ruler design with calm key-point animations + section label */}
      <motion.nav
        aria-label="Page sections"
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.75, ease: EASE, delay: 0.28 }}
        className="sticky top-3 z-40 mx-auto mb-5 flex w-fit items-center gap-3.5 rounded-full border border-white/[0.08] bg-[#0E0E10]/55 px-4 py-2 backdrop-blur-md"
      >
        {/* Vertical ticks ruler with 3 clickable key waypoints */}
        <div className="flex items-center gap-[8px]">
          {WAYPOINTS.map((wp, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div key={wp.id} className="flex items-center gap-[8px]">
                <button
                  type="button"
                  onClick={() => jumpTo(idx)}
                  aria-current={isActive ? "true" : undefined}
                  aria-label={wp.label[lang]}
                  title={wp.label[lang]}
                  className="group relative flex h-[22px] w-[24px] cursor-pointer items-center justify-center focus:outline-none"
                >
                  {/* Gliding outlined tracker frame over the active key tick */}
                  {isActive && (
                    <motion.span
                      layoutId="rulerWaypointFrame"
                      transition={{
                        type: "spring",
                        stiffness: 280,
                        damping: 30,
                        mass: 0.7,
                      }}
                      className="pointer-events-none absolute inset-0 rounded-[5px] border border-white/55 bg-white/[0.07] shadow-[0_0_12px_rgba(255,255,255,0.14)]"
                    />
                  )}

                  {/* Key vertical tick: grows & glows when active, sleeps when inactive */}
                  <motion.span
                    animate={{
                      height: isActive ? 14 : 9,
                      opacity: isActive ? 1 : 0.35,
                    }}
                    whileHover={{ height: 13, opacity: 0.85 }}
                    transition={{ duration: 0.4, ease: EASE }}
                    className={`relative z-10 block w-[1.5px] rounded-full ${
                      isActive
                        ? "bg-white shadow-[0_0_8px_rgba(255,255,255,0.55)]"
                        : "bg-white/80"
                    }`}
                  />
                </button>

                {/* Sleeping minor ticks between key waypoints */}
                {idx < WAYPOINTS.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none flex items-center gap-[7px]"
                  >
                    {[0, 1, 2].map((sub) => {
                      const nearActive =
                        (idx === activeIndex && sub === 0) ||
                        (idx + 1 === activeIndex && sub === 2);
                      return (
                        <motion.span
                          key={sub}
                          animate={{
                            height: nearActive ? 9 : 6,
                            opacity: nearActive ? 0.28 : 0.14,
                          }}
                          transition={{ duration: 0.45, ease: EASE }}
                          className="block w-px rounded-full bg-white"
                        />
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Hairline divider */}
        <span aria-hidden="true" className="h-3.5 w-px bg-white/[0.1]" />

        {/* Smoothly animated section label */}
        <SwapText
          swapKey={`${activeWp.id}-${lang}`}
          className="font-mono text-[11px] font-medium tracking-[0.04em] text-[#EDEDED]/90"
        >
          <span className="mr-1.5 text-[#71717A]">{activeWp.num}</span>
          {activeWp.label[lang]}
        </SwapText>
      </motion.nav>
    </>
  );
}
