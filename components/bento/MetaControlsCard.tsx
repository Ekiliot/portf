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
  embedded?: boolean;
}

export function MetaControlsCard({
  lang,
  setLang,
  meta,
  soundEnabled,
  setSoundEnabled,
  onOpenCommand,
  embedded = false,
}: MetaControlsCardProps) {
  const content = (
    <div className="flex h-full flex-col justify-between gap-5 p-5 sm:p-6">
        {/* Language segmented control + quiet utility icons (⌘K & Sound) */}
        <div>
          <div className="flex items-center justify-between gap-2">
            <SwapText
              swapKey={lang}
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]"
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
                className="inline-flex h-6 cursor-pointer items-center gap-0.5 rounded-md border border-white/[0.08] bg-white/[0.02] px-1.5 font-mono text-[10px] text-[#71717A] transition-colors hover:border-white/[0.18] hover:text-[#EDEDED]"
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
                  className={`relative z-10 min-h-[38px] cursor-pointer rounded-lg font-mono text-[12px] font-medium uppercase tracking-[0.08em] transition-colors ${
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
        <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] p-3.5">
          <div className="flex items-center justify-between gap-2 text-[12px] text-[#71717A]">
            <span className="inline-flex items-center gap-1.5 whitespace-nowrap font-medium text-[#EDEDED]">
              <MapPin strokeWidth={1.5} className="h-3.5 w-3.5 text-[#71717A]" />
              {SITE_CONFIG.city}
            </span>
            <Clock
              strokeWidth={1.5}
              className="h-3.5 w-3.5 shrink-0 text-[#71717A]/70"
            />
          </div>
          <LiveClock />
        </div>

        {/* Compact social contact links */}
        <div>
          <SwapText
            swapKey={lang}
            className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#71717A]"
          >
            {meta.contactsLabel}
          </SwapText>
          <div className="mt-2.5 grid grid-cols-3 gap-2">
            <motion.a
              href={buildTelegramUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Telegram"
              onClick={() => playTick(soundEnabled)}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 360, damping: 24 }}
              className="flex min-h-[44px] items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.02] text-[#EDEDED] transition-colors hover:border-white/[0.2] hover:bg-white/[0.06]"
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
              className="flex min-h-[44px] items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.02] text-[#EDEDED] transition-colors hover:border-white/[0.2] hover:bg-white/[0.06]"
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
              className="flex min-h-[44px] items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.02] text-[#EDEDED] transition-colors hover:border-white/[0.2] hover:bg-white/[0.06]"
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
  );

  if (embedded) return content;
  return <BentoCard className="lg:col-span-1">{content}</BentoCard>;
}
