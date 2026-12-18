"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { LiquidGlass } from "@creativoma/liquid-glass";
import { buildTelegramUrl, SITE_CONFIG } from "@/data/config";
import { Language } from "@/data/translations";
import { playConfirm, playTick } from "@/lib/sound";
import { SwapText } from "./Swap";

interface MobileDockProps {
  lang: Language;
  telegramIntro: string;
  soundEnabled: boolean;
  onToast: (message: string, accent?: "green" | "neutral") => void;
}

export function MobileDock({
  lang,
  telegramIntro,
  soundEnabled,
  onToast,
}: MobileDockProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 260);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard
        .writeText(`@${SITE_CONFIG.telegramUsername}`)
        .catch(() => {});
    }
    playConfirm(soundEnabled);
    onToast(
      lang === "ru"
        ? `@${SITE_CONFIG.telegramUsername} скопирован`
        : `@${SITE_CONFIG.telegramUsername} copiat`,
      "green"
    );
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 24, opacity: 0, filter: "blur(6px)" }}
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={{ y: 20, opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.42, ease: [0.4, 0, 0.2, 1] }}
          className="pointer-events-none fixed inset-x-0 bottom-4 z-40 flex justify-center px-4 lg:hidden"
        >
          <LiquidGlass
            refraction={1}
            backdropBlur={16}
            tintColor="linear-gradient(180deg, rgba(26, 26, 30, 0.62) 0%, rgba(10, 10, 12, 0.78) 100%)"
            className="pointer-events-auto rounded-full border border-white/[0.28]"
            style={{
              backdropFilter: "blur(20px) saturate(210%) brightness(1.06)",
              WebkitBackdropFilter: "blur(20px) saturate(210%) brightness(1.06)",
              boxShadow:
                "inset 0 1.5px 1px rgba(255,255,255,0.46), inset 0 -1px 1px rgba(255,255,255,0.16), inset 0 12px 20px -12px rgba(255,255,255,0.2), 0 20px 50px -12px rgba(0,0,0,0.95)",
            }}
            contentClassName="relative flex items-center gap-2 p-1.5 pl-3.5"
          >
            {/* Specular liquid glass top highlight */}
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-4 top-[1px] h-[1px] rounded-full bg-gradient-to-r from-transparent via-white/80 to-transparent"
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-1 top-0 h-1/2 rounded-t-full bg-gradient-to-b from-white/[0.15] to-transparent"
            />
            <button
              type="button"
              onClick={handleCopy}
              className="relative z-10 inline-flex cursor-pointer items-center gap-2 py-1 pr-1.5 font-mono text-[11.5px] text-white active:scale-[0.97]"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#22C55E] opacity-50 motion-reduce:hidden" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
              </span>
              <span className="drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)]">@{SITE_CONFIG.telegramUsername}</span>
            </button>

            <a
              href={buildTelegramUrl(telegramIntro)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => playTick(soundEnabled)}
              className="relative z-10 inline-flex min-h-[36px] items-center gap-1.5 whitespace-nowrap rounded-full bg-white px-4 text-[12.5px] font-medium text-[#050505] shadow-[0_2px_10px_rgba(0,0,0,0.35)] transition-transform active:scale-[0.96]"
            >
              <SwapText swapKey={`dock-${lang}`}>
                {lang === "ru" ? "Написать" : "Scrie"}
              </SwapText>
              <ArrowUpRight strokeWidth={1.75} className="h-3.5 w-3.5" />
            </a>
          </LiquidGlass>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
