"use client";

import { MouseEvent, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Check, Copy } from "lucide-react";
import { buildTelegramUrl, SITE_CONFIG } from "@/data/config";
import { Language, PortfolioTranslations } from "@/data/translations";
import { playConfirm, playTick } from "@/lib/sound";
import { BentoCard } from "./BentoCard";
import { SwapBlock, SwapText } from "./Swap";

interface HeroCardProps {
  hero: PortfolioTranslations["hero"];
  lang: Language;
  soundEnabled: boolean;
  onToast?: (message: string, accent?: "green" | "neutral") => void;
}

export function HeroCard({
  hero,
  lang,
  soundEnabled,
  onToast,
}: HeroCardProps) {
  const [copied, setCopied] = useState(false);
  const prefersReducedMotion = useReducedMotion();

  // Subtle magnetic pull on the primary CTA
  const magX = useMotionValue(0);
  const magY = useMotionValue(0);
  const springX = useSpring(magX, { stiffness: 260, damping: 20 });
  const springY = useSpring(magY, { stiffness: 260, damping: 20 });

  const handleMagneticMove = (e: MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.14;
    const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.18;
    magX.set(Math.max(-5, Math.min(5, dx)));
    magY.set(Math.max(-4, Math.min(4, dy)));
  };

  const handleMagneticLeave = () => {
    magX.set(0);
    magY.set(0);
  };

  const handleCopyHandle = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard
        .writeText(`@${SITE_CONFIG.telegramUsername}`)
        .catch(() => {});
    }
    playConfirm(soundEnabled);
    setCopied(true);
    onToast?.(
      lang === "ru"
        ? `@${SITE_CONFIG.telegramUsername} скопирован`
        : `@${SITE_CONFIG.telegramUsername} copiat`,
      "green"
    );
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <BentoCard className="p-5 sm:p-8 lg:col-span-3">
      <div className="flex h-full flex-col justify-between gap-6 sm:gap-7">
        {/* Top bar: slot-machine copyable handle + availability status */}
        <div className="flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={handleCopyHandle}
            title={`@${SITE_CONFIG.telegramUsername}`}
            className="group/handle inline-flex min-w-0 cursor-pointer items-center gap-2 rounded-xl border border-transparent py-1 pr-2 pl-0.5 transition-colors hover:border-white/[0.08] hover:bg-white/[0.03] active:scale-[0.98] sm:gap-2.5 sm:pr-2.5 sm:pl-1"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-white/[0.1] bg-white/[0.04]">
              <svg
                viewBox="0 0 20 20"
                fill="none"
                aria-hidden="true"
                className="h-3.5 w-3.5"
              >
                <rect x="2" y="2" width="7" height="7" rx="1.5" fill="#EDEDED" />
                <rect
                  x="11"
                  y="2"
                  width="7"
                  height="7"
                  rx="1.5"
                  fill="#EDEDED"
                  fillOpacity="0.28"
                />
                <rect
                  x="2"
                  y="11"
                  width="7"
                  height="7"
                  rx="1.5"
                  fill="#EDEDED"
                  fillOpacity="0.28"
                />
                <rect
                  x="11"
                  y="11"
                  width="7"
                  height="7"
                  rx="1.5"
                  fill="#EDEDED"
                />
              </svg>
            </span>

            {/* Vertical slot-machine text swap */}
            <span className="relative flex h-5 items-center overflow-hidden font-mono text-[13px] font-medium tracking-[-0.01em]">
              <motion.span
                animate={{ y: copied ? -22 : 0, opacity: copied ? 0 : 1 }}
                transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                className="inline-flex items-center gap-1.5 whitespace-nowrap text-[#EDEDED]"
              >
                {SITE_CONFIG.brandName}
                <Copy
                  strokeWidth={1.5}
                  className="h-3 w-3 text-[#71717A] opacity-0 transition-opacity duration-200 group-hover/handle:opacity-100"
                />
              </motion.span>
              <motion.span
                initial={false}
                animate={{ y: copied ? 0 : 22, opacity: copied ? 1 : 0 }}
                transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
                className="absolute inset-0 inline-flex items-center gap-1 whitespace-nowrap text-[#22C55E]"
              >
                <Check strokeWidth={2} className="h-3.5 w-3.5" />
                {hero.copied}
              </motion.span>
            </span>
          </button>

          <div className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full border border-white/[0.08] bg-white/[0.03] px-2.5 py-1.5 sm:gap-2 sm:px-3">
            <span className="relative flex h-2 w-2 shrink-0">
              {!prefersReducedMotion && (
                <motion.span
                  animate={{ scale: [1, 2.1], opacity: [0.65, 0] }}
                  transition={{
                    duration: 2.6,
                    repeat: Infinity,
                    ease: "easeOut",
                  }}
                  className="absolute inline-flex h-full w-full rounded-full bg-[#22C55E]"
                />
              )}
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
            </span>
            <span className="inline-flex sm:hidden">
              <SwapText
                swapKey={`short-${lang}`}
                className="font-mono text-[11px] text-[#EDEDED]/90"
              >
                {hero.statusShort}
              </SwapText>
            </span>
            <span className="hidden sm:inline-flex">
              <SwapText
                swapKey={`full-${lang}`}
                className="font-mono text-[11.5px] text-[#EDEDED]/90"
              >
                {hero.status}
              </SwapText>
            </span>
          </div>
        </div>

        {/* Kinetic masked headline reveal */}
        <SwapBlock swapKey={lang}>
          <div className="overflow-hidden">
            <motion.h1
              initial={{ y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{
                duration: 0.8,
                ease: [0.4, 0, 0.2, 1],
              }}
              className="max-w-2xl text-balance text-[31px] font-semibold leading-[1.06] tracking-[-0.038em] text-[#EDEDED] sm:text-[38px] sm:leading-[1.08] sm:tracking-[-0.036em] lg:text-[44px]"
            >
              {hero.title}
            </motion.h1>
          </div>
          <motion.p
            initial={{ y: 8, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{
              duration: 0.75,
              delay: 0.12,
              ease: [0.4, 0, 0.2, 1],
            }}
            className="mt-3.5 max-w-lg text-[15px] leading-relaxed text-[#A1A1AA] sm:mt-4 sm:text-[16px]"
          >
            {hero.subtitle}
          </motion.p>
        </SwapBlock>

        {/* Actions: full-width thumb-friendly stack on mobile, inline row on sm+ */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
          <motion.a
            href={buildTelegramUrl(hero.telegramIntro)}
            target="_blank"
            rel="noopener noreferrer"
            style={{ x: springX, y: springY }}
            onMouseMove={handleMagneticMove}
            onMouseLeave={handleMagneticLeave}
            onClick={() => playTick(soundEnabled)}
            whileTap={{ scale: 0.98 }}
            className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-2xl bg-white px-5 text-[14px] font-medium text-[#050505] transition-colors hover:bg-[#EDEDED] active:scale-[0.98] sm:min-h-[46px] sm:w-auto sm:rounded-xl"
          >
            <SwapText swapKey={lang}>{hero.primaryCta}</SwapText>
            <ArrowUpRight
              strokeWidth={1.5}
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </motion.a>

          <motion.button
            type="button"
            onClick={() => {
              playTick(soundEnabled);
              document
                .getElementById("work")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 420, damping: 26 }}
            className="group relative inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-2xl border border-white/[0.1] bg-white/[0.02] px-5 text-[14px] font-medium text-[#EDEDED] transition-colors hover:border-white/[0.2] hover:bg-white/[0.05] active:scale-[0.98] sm:w-auto sm:rounded-xl"
          >
            <SwapText swapKey={lang}>{hero.secondaryCta}</SwapText>
            <ArrowDownRight
              strokeWidth={1.5}
              className="h-4 w-4 text-[#71717A] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:text-[#EDEDED]"
            />
          </motion.button>
        </div>
      </div>
    </BentoCard>
  );
}
