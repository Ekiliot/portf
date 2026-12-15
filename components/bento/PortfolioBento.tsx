"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { motion, MotionConfig, useReducedMotion } from "framer-motion";
import { buildTelegramUrl } from "@/data/config";
import { Language, translations } from "@/data/translations";
import { initIOSHaptics } from "@/lib/haptics";
import { playTick } from "@/lib/sound";
import { bentoContainerVariants } from "./BentoCard";
import { HeroCard } from "./HeroCard";
import { MetaControlsCard } from "./MetaControlsCard";
import { ProjectCard } from "./ProjectCard";
import { PricingCard } from "./PricingCard";
import { ProcessCard } from "./ProcessCard";
import { IslandToast, ScrollMinimap } from "./ScrollMinimap";
import { CommandPalette } from "./CommandPalette";
import { CustomCursor } from "./CustomCursor";
import { CaseSheet } from "./CaseSheet";
import { MobileDock } from "./MobileDock";
import { SmoothScroll } from "./SmoothScroll";
import { SwapText } from "./Swap";

export function PortfolioBento() {
  const [lang, setLang] = useState<Language>("ru");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [commandOpen, setCommandOpen] = useState(false);
  const [openCaseIndex, setOpenCaseIndex] = useState<number | null>(null);
  const closeCase = useCallback(() => setOpenCaseIndex(null), []);
  const prefersReducedMotion = useReducedMotion();
  const [toast, setToast] = useState<IslandToast | null>(null);
  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const triggerToast = useCallback(
    (message: string, accent: "green" | "neutral" = "neutral") => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
      setToast({ id: Date.now(), message, accent });
      toastTimerRef.current = setTimeout(() => {
        setToast(null);
        toastTimerRef.current = null;
      }, 1700);
    },
    []
  );

  useEffect(() => {
    const cleanupHaptics = initIOSHaptics();
    return () => {
      cleanupHaptics();
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleLangChange = useCallback(
    (nextLang: Language) => {
      if (nextLang === lang) return;
      setLang(nextLang);
      triggerToast(
        nextLang === "ru" ? "Язык: Русский" : "Limbă: Română",
        "neutral"
      );
    },
    [lang, triggerToast]
  );

  const handleSoundChange = useCallback(
    (next: boolean) => {
      setSoundEnabled(next);
      triggerToast(
        lang === "ru"
          ? next
            ? "Звук вкл"
            : "Звук выкл"
          : next
            ? "Sunet pornit"
            : "Sunet oprit",
        "neutral"
      );
    },
    [lang, triggerToast]
  );

  const t = translations[lang];
  const [case1, case2, case3] = t.cases.items;

  // Global Cmd+K / Ctrl+K listener (uses e.code so it works on RU, RO, and EN layouts)
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const isK =
        e.code === "KeyK" ||
        e.key.toLowerCase() === "k" ||
        e.key.toLowerCase() === "л";
      if ((e.metaKey || e.ctrlKey) && isK) {
        e.preventDefault();
        e.stopPropagation();
        setCommandOpen((prev) => {
          playTick(soundEnabled);
          return !prev;
        });
      }
    };
    window.addEventListener("keydown", onKeyDown, { capture: true });
    return () =>
      window.removeEventListener("keydown", onKeyDown, { capture: true });
  }, [soundEnabled]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen overflow-x-clip bg-[#050505] text-[#EDEDED]">
      <SmoothScroll />
      <CustomCursor />
      {/* Subtle monochrome film grain overlay (removes flat digital plastic feel) */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 opacity-[0.028] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Calm, choreographed top light: starts from 0 (no SSR white flash), blooms softly, then breathes */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.1, ease: [0.4, 0, 0.2, 1] }}
          className="absolute -top-48 left-1/2 h-[540px] w-[780px] -translate-x-1/2"
        >
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    opacity: [0.04, 0.068, 0.04],
                    scale: [1, 1.05, 1],
                  }
            }
            transition={
              prefersReducedMotion
                ? undefined
                : {
                    duration: 12,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }
            }
            className="h-full w-full rounded-full bg-white opacity-[0.045] blur-[150px]"
          />
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 pt-5 pb-24 sm:pt-10 lg:pb-10">
        <ScrollMinimap lang={lang} soundEnabled={soundEnabled} toast={toast} />

        <motion.main
          variants={bentoContainerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-3.5 lg:grid-cols-4"
        >
          {/* Row 1: Hero (3 cols) + Language / Clock / Contacts / ⌘K (1 col) */}
          <HeroCard
            hero={t.hero}
            lang={lang}
            soundEnabled={soundEnabled}
            onToast={triggerToast}
          />
          <MetaControlsCard
            lang={lang}
            setLang={handleLangChange}
            meta={t.meta}
            soundEnabled={soundEnabled}
            setSoundEnabled={handleSoundChange}
            onOpenCommand={() => setCommandOpen(true)}
          />

          {/* Mobile-only section heading for vertical cases column */}
          <div className="mt-1 flex items-center gap-2 px-1 lg:hidden">
            <span className="font-mono text-[11px] text-[#71717A]">02</span>
            <SwapText
              swapKey={`cases-label-${lang}`}
              className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA]"
            >
              {t.cases.sectionLabel}
            </SwapText>
          </div>

          {/* Row 2 & 3: Aura Nails featured full-width on top, Roast & Go + Luxe Gift Box side-by-side below (single column on mobile) */}
          <ProjectCard
            id="work"
            project={case1}
            openLabel={t.cases.openLabel}
            detailsLabel={t.cases.detailsLabel}
            lang={lang}
            layout="horizontal"
            onOpen={() => {
              playTick(soundEnabled);
              setOpenCaseIndex(0);
            }}
          />
          <ProjectCard
            project={case2}
            openLabel={t.cases.openLabel}
            detailsLabel={t.cases.detailsLabel}
            lang={lang}
            layout="vertical"
            onOpen={() => {
              playTick(soundEnabled);
              setOpenCaseIndex(1);
            }}
          />
          <ProjectCard
            project={case3}
            openLabel={t.cases.openLabel}
            detailsLabel={t.cases.detailsLabel}
            lang={lang}
            layout="vertical"
            onOpen={() => {
              playTick(soundEnabled);
              setOpenCaseIndex(2);
            }}
          />

          {/* Row 4: Pricing (2 cols) + Process (2 cols) */}
          <PricingCard
            pricing={t.pricing}
            lang={lang}
            soundEnabled={soundEnabled}
          />
          <ProcessCard
            process={t.process}
            lang={lang}
            soundEnabled={soundEnabled}
          />
        </motion.main>

        {/* Minimal single-line footer */}
        <footer className="mt-8 flex flex-col items-center justify-between gap-2 border-t border-white/[0.06] pt-6 text-[12.5px] text-[#71717A] sm:flex-row">
          <SwapText
            swapKey={`copy-${lang}`}
            className="font-mono text-[12px]"
          >
            © 2026 {t.footer.copyright}
          </SwapText>
          <a
            href={buildTelegramUrl(t.footer.freeConceptMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="text-[#A1A1AA] transition-colors hover:text-[#EDEDED]"
          >
            <SwapText swapKey={`cta-${lang}`}>
              {t.footer.freeConceptCta}
            </SwapText>
          </a>
        </footer>
      </div>

      {/* Case details: bottom sheet on mobile, centered card on desktop */}
      <CaseSheet
        project={openCaseIndex !== null ? t.cases.items[openCaseIndex] : null}
        index={openCaseIndex ?? 0}
        sheet={t.cases.sheet}
        lang={lang}
        soundEnabled={soundEnabled}
        onClose={closeCase}
      />

      {/* Floating thumb-friendly bottom glass dock on mobile (< lg) */}
      <MobileDock
        lang={lang}
        telegramIntro={t.hero.telegramIntro}
        soundEnabled={soundEnabled}
        onToast={triggerToast}
      />

      {/* Linear / Vercel style Command Palette (Cmd+K / Ctrl+K) */}
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        lang={lang}
        setLang={handleLangChange}
        soundEnabled={soundEnabled}
        setSoundEnabled={handleSoundChange}
        onToast={triggerToast}
      />
      </div>
    </MotionConfig>
  );
}
