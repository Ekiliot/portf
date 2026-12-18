"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Copy,
  Globe,
  Layers,
  Search,
  Send,
  Volume2,
  VolumeX,
} from "lucide-react";
import { LiquidGlass } from "@creativoma/liquid-glass";
import { buildTelegramUrl, SITE_CONFIG } from "@/data/config";
import { Language } from "@/data/translations";
import { playConfirm, playTick } from "@/lib/sound";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  lang: Language;
  setLang: (lang: Language) => void;
  soundEnabled: boolean;
  setSoundEnabled: (v: boolean) => void;
  onToast?: (message: string, accent?: "green" | "neutral") => void;
}

interface CommandAction {
  id: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  run: () => void;
}

export function CommandPalette({
  open,
  onClose,
  lang,
  setLang,
  soundEnabled,
  setSoundEnabled,
  onToast,
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const actions = useMemo<CommandAction[]>(() => {
    const isRu = lang === "ru";
    return [
      {
        id: "telegram",
        label: isRu ? "Написать в Telegram" : "Scrie pe Telegram",
        hint: `@${SITE_CONFIG.telegramUsername}`,
        icon: <Send strokeWidth={1.5} className="h-4 w-4" />,
        run: () => {
          window.open(buildTelegramUrl(), "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "work",
        label: isRu ? "Перейти к проектам" : "Vezi lucrările",
        hint: "#work",
        icon: <Layers strokeWidth={1.5} className="h-4 w-4" />,
        run: () => {
          document.getElementById("work")?.scrollIntoView({ behavior: "smooth" });
        },
      },
      {
        id: "aura",
        label: "Aura Nails Chișinău",
        hint: "Live ↗",
        icon: <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />,
        run: () => {
          window.open(SITE_CONFIG.projects.auraNails, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "roast",
        label: "Roast & Go",
        hint: "Live ↗",
        icon: <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />,
        run: () => {
          window.open(SITE_CONFIG.projects.roastAndGo, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "luxe",
        label: "Luxe Gift Box",
        hint: "Live ↗",
        icon: <ArrowUpRight strokeWidth={1.5} className="h-4 w-4" />,
        run: () => {
          window.open(SITE_CONFIG.projects.luxeGiftBox, "_blank", "noopener,noreferrer");
        },
      },
      {
        id: "copy",
        label: isRu ? "Скопировать @ekiliot" : "Copiază @ekiliot",
        hint: "Clipboard",
        icon: <Copy strokeWidth={1.5} className="h-4 w-4" />,
        run: () => {
          navigator.clipboard?.writeText(`@${SITE_CONFIG.telegramUsername}`).catch(() => {});
          onToast?.(
            isRu
              ? `@${SITE_CONFIG.telegramUsername} скопирован`
              : `@${SITE_CONFIG.telegramUsername} copiat`,
            "green"
          );
        },
      },
      {
        id: "lang",
        label: isRu ? "Переключить язык на RO" : "Schimbă limba în RU",
        hint: isRu ? "RU → RO" : "RO → RU",
        icon: <Globe strokeWidth={1.5} className="h-4 w-4" />,
        run: () => {
          setLang(isRu ? "ro" : "ru");
        },
      },
      {
        id: "sound",
        label: isRu
          ? soundEnabled
            ? "Выключить микро-звуки"
            : "Включить микро-звуки"
          : soundEnabled
            ? "Dezactivează micro-sunetele"
            : "Activează micro-sunetele",
        hint: soundEnabled ? "ON" : "OFF",
        icon: soundEnabled ? (
          <Volume2 strokeWidth={1.5} className="h-4 w-4" />
        ) : (
          <VolumeX strokeWidth={1.5} className="h-4 w-4" />
        ),
        run: () => {
          setSoundEnabled(!soundEnabled);
        },
      },
    ];
  }, [lang, setLang, soundEnabled, setSoundEnabled, onToast]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (a) =>
        a.label.toLowerCase().includes(q) || a.hint.toLowerCase().includes(q)
    );
  }, [actions, query]);

  const safeIndex =
    filtered.length > 0 ? Math.min(activeIndex, filtered.length - 1) : 0;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowDown") {
        e.preventDefault();
        setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
        playTick(soundEnabled);
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        setActiveIndex((i) =>
          filtered.length ? (i - 1 + filtered.length) % filtered.length : 0
        );
        playTick(soundEnabled);
      } else if (e.key === "Enter" && filtered[safeIndex]) {
        e.preventDefault();
        playConfirm(soundEnabled);
        filtered[safeIndex].run();
        onClose();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose, filtered, safeIndex, soundEnabled]);

  const handleClose = () => {
    setQuery("");
    setActiveIndex(0);
    onClose();
  };

  if (typeof document === "undefined") return null;

  return createPortal(
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-label="Command menu"
          className="fixed inset-0 z-[80] flex items-start justify-center bg-black/70 px-4 pt-[14vh] backdrop-blur-sm"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -6 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md"
          >
            <LiquidGlass
              refraction={0.85}
              backdropBlur={16}
              tintColor="linear-gradient(180deg, rgba(24, 24, 28, 0.78) 0%, rgba(10, 10, 12, 0.88) 100%)"
              className="w-full rounded-2xl border border-white/[0.24]"
              style={{
                backdropFilter: "blur(20px) saturate(190%)",
                WebkitBackdropFilter: "blur(20px) saturate(190%)",
                boxShadow:
                  "inset 0 1.5px 1px rgba(255,255,255,0.4), inset 0 -1px 1px rgba(255,255,255,0.1), 0 32px 90px -20px rgba(0,0,0,0.95)",
              }}
            >
            {/* Search input */}
            <div className="flex items-center gap-3 border-b border-white/[0.08] px-4 py-3.5">
              <Search strokeWidth={1.5} className="h-4 w-4 text-[#71717A]" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setActiveIndex(0);
                }}
                placeholder={
                  lang === "ru" ? "Поиск команды..." : "Caută o comandă..."
                }
                className="w-full bg-transparent text-[14px] text-[#EDEDED] placeholder:text-[#71717A] focus:outline-none"
              />
              <kbd className="rounded-md border border-white/[0.1] bg-white/[0.04] px-1.5 py-0.5 font-mono text-[10px] text-[#71717A]">
                ESC
              </kbd>
            </div>

            {/* Command list */}
            <div className="max-h-[300px] overflow-y-auto p-1.5">
              {filtered.length > 0 ? (
                filtered.map((item, idx) => {
                  const isActive = idx === safeIndex;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => {
                        playConfirm(soundEnabled);
                        item.run();
                        handleClose();
                      }}
                      className={`flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-2.5 text-left transition-colors ${
                        isActive
                          ? "bg-white/[0.08] text-white"
                          : "text-[#A1A1AA] hover:text-[#EDEDED]"
                      }`}
                    >
                      <span className="flex items-center gap-2.5 text-[13.5px] font-medium">
                        <span className="text-[#71717A]">{item.icon}</span>
                        {item.label}
                      </span>
                      <span className="font-mono text-[11px] text-[#71717A]">
                        {item.hint}
                      </span>
                    </button>
                  );
                })
              ) : (
                <p className="py-8 text-center font-mono text-[12px] text-[#71717A]">
                  {lang === "ru" ? "Ничего не найдено" : "Niciun rezultat"}
                </p>
              )}
            </div>
            </LiquidGlass>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
