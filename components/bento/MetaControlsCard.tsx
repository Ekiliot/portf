"use client";

import { motion } from "framer-motion";
import {
  Clock,
  Command,
  MapPin,
  MessageCircle,
  Send,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  buildTelegramUrl,
  buildWhatsAppUrl,
  SITE_CONFIG,
} from "@/data/config";
import { Language, PortfolioTranslations } from "@/data/translations";
import { playTick } from "@/lib/sound";
import { BentoCard } from "./BentoCard";
import { LiveClock } from "./LiveClock";
import { SwapText } from "./Swap";

interface MetaControlsCardProps {
  lang: Language;
  setLang: (lang: Language) => void;
  meta: PortfolioTranslations["meta"];
  soundEnabled: boolean;
  setSoundEnabled: (v: boolean) => void;
  onOpenCommand: () => void;
}

export function MetaControlsCard({
  lang,
  setLang,
  meta,
  soundEnabled,
  setSoundEnabled,
  onOpenCommand,
}: MetaControlsCardProps) {
  return (
    <BentoCard className="p-4 sm:p-6 lg:col-span-1">
      <div className="grid h-full grid-cols-2 gap-3 lg:flex lg:flex-col lg:justify-between lg:gap-5">
        {/* Language segmented control + quiet utility icons (⌘K & Sound) */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0">
          <div className="flex items-center justify-between gap-2">
            <SwapText
              swapKey={lang}
              className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#71717A] sm:text-[11px]"
            >
              {meta.languageLabel}
            </SwapText>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => {
                  const next = !soundEnabled;
                  setSoundEnabled(next);
                  if (next) playTick(true);
                }}
                aria-label="Toggle sound"
                title={soundEnabled ? "Sound ON" : "Sound OFF"}
                className="flex h-6 w-6 cursor-pointer items-center justify-center rounded-md border border-white/[0.08] bg-white/[0.02] text-[#71717A] transition-colors hover:border-white/[0.18] hover:text-[#EDEDED]"
              >
                {soundEnabled ? (
                  <Volume2 strokeWidth={1.5} className="h-3 w-3" />
                ) : (
                  <VolumeX strokeWidth={1.5} className="h-3 w-3" />
                )}
              </button>

              <button
                type="button"
                onClick={() => {
                  playTick(soundEnabled);
                  onOpenCommand();
                }}
                aria-label="Command menu (Cmd+K)"
                title="⌘K"
                className="hidden h-6 cursor-pointer items-center gap-0.5 rounded-md border border-white/[0.08] bg-white/[0.02] px-1.5 font-mono text-[10px] text-[#71717A] transition-colors hover:border-white/[0.18] hover:text-[#EDEDED] sm:inline-flex"
              >
                <Command strokeWidth={1.5} className="h-2.5 w-2.5" />
                <span>K</span>
              </button>
            </div>
          </div>

          <div
            role="group"
            aria-label="Language switcher"
            className="mt-2.5 grid grid-cols-2 rounded-xl border border-white/[0.08] bg-[#050505] p-1"
          >
            {(["ru", "ro"] as const).map((code) => {
              const active = lang === code;
              return (
                <motion.button
                  key={code}
                  type="button"
                  whileTap={{ scale: 0.96 }}
                  onClick={() => {
                    if (lang !== code) playTick(soundEnabled);
                    setLang(code);
                  }}
                  className={`relative z-10 min-h-[34px] cursor-pointer rounded-lg font-mono text-[11.5px] font-medium uppercase tracking-[0.08em] transition-colors lg:min-h-[38px] lg:text-[12px] ${
                    active ? "text-[#050505]" : "text-[#71717A] hover:text-[#EDEDED]"
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="portfolioLangPill"
                      transition={{
                        type: "spring",
                        stiffness: 420,
                        damping: 32,
                      }}
                      className="absolute inset-0 -z-10 rounded-lg bg-white"
                    />
                  )}
                  {code}
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Location + Live Clock */}
        <div className="flex flex-col justify-between rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3 lg:p-3.5">
          <div className="flex items-center justify-between gap-1.5 text-[11.5px] text-[#71717A] sm:text-[12px]">
            <span className="inline-flex items-center gap-1 whitespace-nowrap font-medium text-[#EDEDED] sm:gap-1.5">
              <MapPin strokeWidth={1.5} className="h-3 w-3 shrink-0 text-[#71717A] sm:h-3.5 sm:w-3.5" />
              {SITE_CONFIG.city}
            </span>
            <Clock
              strokeWidth={1.5}
              className="hidden h-3.5 w-3.5 shrink-0 text-[#71717A]/70 sm:block"
            />
          </div>
          <LiveClock />
        </div>

        {/* Compact social contact links */}
        <div className="col-span-2 flex items-center justify-between gap-3 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-2.5 lg:block lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0">
          <SwapText
            swapKey={lang}
            className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#71717A] sm:text-[11px]"
          >
            {meta.contactsLabel}
          </SwapText>
          <div className="grid grid-cols-3 gap-2 lg:mt-2.5">
            <motion.a
              href={buildTelegramUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              onClick={() => playTick(soundEnabled)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              className="flex min-h-[38px] min-w-[44px] items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-[#EDEDED] transition-colors hover:border-white/[0.2] hover:bg-white/[0.06] lg:min-h-[44px] lg:bg-white/[0.02]"
            >
              <Send strokeWidth={1.5} className="h-4 w-4" />
            </motion.a>

            <motion.a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              onClick={() => playTick(soundEnabled)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              className="flex min-h-[38px] min-w-[44px] items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-[#EDEDED] transition-colors hover:border-white/[0.2] hover:bg-white/[0.06] lg:min-h-[44px] lg:bg-white/[0.02]"
            >
              <MessageCircle strokeWidth={1.5} className="h-4 w-4" />
            </motion.a>

            <motion.a
              href={SITE_CONFIG.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              onClick={() => playTick(soundEnabled)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              className="flex min-h-[38px] min-w-[44px] items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-[#EDEDED] transition-colors hover:border-white/[0.2] hover:bg-white/[0.06] lg:min-h-[44px] lg:bg-white/[0.02]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
                className="h-4 w-4"
              >
                <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
              </svg>
            </motion.a>
          </div>
        </div>
      </div>
    </BentoCard>
  );
}
