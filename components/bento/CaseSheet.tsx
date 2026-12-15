"use client";

import { useEffect } from "react";
import { createPortal } from "react-dom";
import {
  AnimatePresence,
  motion,
  PanInfo,
  useDragControls,
} from "framer-motion";
import { ArrowUpRight, X } from "lucide-react";
import { buildTelegramUrl } from "@/data/config";
import {
  Language,
  PortfolioCase,
  PortfolioTranslations,
} from "@/data/translations";
import { haptic } from "@/lib/haptics";
import { setScrollLocked } from "@/lib/lenis";
import { playTick } from "@/lib/sound";
import { ProjectMockup } from "./ProjectMockups";
import { SwapBlock, SwapText } from "./Swap";

const EASE = [0.4, 0, 0.2, 1] as const;

interface CaseSheetProps {
  project: PortfolioCase | null;
  index: number;
  sheet: PortfolioTranslations["cases"]["sheet"];
  lang: Language;
  soundEnabled: boolean;
  onClose: () => void;
}

export function CaseSheet({
  project,
  index,
  sheet,
  lang,
  soundEnabled,
  onClose,
}: CaseSheetProps) {
  const dragControls = useDragControls();
  const open = project !== null;

  // Lock Lenis + page scroll while the sheet is open
  useEffect(() => {
    if (!open) return;
    setScrollLocked(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      setScrollLocked(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  const handleDragEnd = (_: unknown, info: PanInfo) => {
    if (info.offset.y > 110 || info.velocity.y > 650) {
      haptic("light");
      onClose();
    }
  };

  if (typeof document === "undefined") return null;

  const isDesktop =
    typeof window !== "undefined" &&
    window.matchMedia("(min-width: 1024px)").matches;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key="case-sheet-root"
          className="fixed inset-0 z-[75] flex items-end justify-center lg:items-center lg:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={project.title}
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE }}
            onClick={onClose}
            className="absolute inset-0 bg-black/65 backdrop-blur-[6px]"
          />

          {/* Panel: bottom sheet on mobile, centered card on desktop */}
          <motion.div
            initial={isDesktop ? { opacity: 0, y: 24, scale: 0.97 } : { y: "100%" }}
            animate={isDesktop ? { opacity: 1, y: 0, scale: 1 } : { y: 0 }}
            exit={isDesktop ? { opacity: 0, y: 16, scale: 0.98 } : { y: "100%" }}
            transition={
              isDesktop
                ? { duration: 0.42, ease: EASE }
                : { type: "spring", stiffness: 340, damping: 36, mass: 0.9 }
            }
            drag={isDesktop ? false : "y"}
            dragListener={false}
            dragControls={dragControls}
            dragConstraints={{ top: 0, bottom: 0 }}
            dragElastic={{ top: 0, bottom: 0.65 }}
            onDragEnd={handleDragEnd}
            className="relative flex max-h-[90dvh] w-full flex-col overflow-hidden rounded-t-[28px] border border-b-0 border-white/[0.1] bg-[#0E0E10] shadow-[0_-30px_80px_-20px_rgba(0,0,0,0.9)] lg:max-h-[86vh] lg:max-w-4xl lg:rounded-[28px] lg:border-b"
          >
            {/* Top sheen */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.18] to-transparent"
            />

            {/* Drag handle + header (drag zone on mobile) */}
            <div
              onPointerDown={(e) => {
                if (!isDesktop) dragControls.start(e);
              }}
              className="shrink-0 touch-none px-5 pt-3 pb-4 sm:px-7 lg:pt-6"
            >
              <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-white/[0.18] lg:hidden" />
              <div className="flex items-start justify-between gap-4">
                <div className="min-w-0">
                  <span className="font-mono text-[11px] text-[#71717A]">
                    0{index + 1} / 03
                  </span>
                  <h2 className="mt-1 text-[22px] font-semibold tracking-[-0.025em] text-[#EDEDED] sm:text-[26px]">
                    {project.title}
                  </h2>
                  <SwapBlock swapKey={`sheet-sub-${lang}`} className="mt-0.5">
                    <p className="text-[14px] text-[#A1A1AA]">
                      {project.subtitle}
                    </p>
                  </SwapBlock>
                </div>
                <motion.button
                  type="button"
                  onClick={() => {
                    playTick(soundEnabled);
                    onClose();
                  }}
                  whileTap={{ scale: 0.92 }}
                  aria-label={sheet.close}
                  className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] text-[#A1A1AA] transition-colors hover:border-white/[0.2] hover:text-white"
                >
                  <X strokeWidth={1.5} className="h-4 w-4" />
                </motion.button>
              </div>
            </div>

            {/* Scrollable body */}
            <div
              data-lenis-prevent
              className="min-h-0 flex-1 overflow-y-auto overscroll-contain border-t border-white/[0.06] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
            >
              <div className="grid gap-6 px-5 py-5 sm:px-7 lg:grid-cols-[268px_1fr] lg:items-center lg:gap-8 lg:py-7">
                {/* Full-proportion standalone iPhone preview (desktop only — mobile already sees it in the card) */}
                <div className="relative hidden lg:flex lg:items-center lg:justify-center">
                  <div
                    aria-hidden="true"
                    className={`pointer-events-none absolute top-1/2 left-1/2 h-64 w-56 -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl ${
                      project.id === "aura-nails"
                        ? "bg-[#D6B2A0]/[0.16]"
                        : project.id === "roast-and-go"
                          ? "bg-[#C86D3B]/[0.16]"
                          : "bg-[#E5C185]/[0.15]"
                    }`}
                  />
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: EASE, delay: 0.1 }}
                  >
                    <ProjectMockup id={project.id} size="sheet" />
                  </motion.div>
                </div>

                <div className="min-w-0">
                  {/* Task */}
                  <SwapText
                    swapKey={`task-l-${lang}`}
                    className="font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#71717A]"
                  >
                    {sheet.task}
                  </SwapText>
                  <SwapBlock swapKey={`task-${lang}`} className="mt-2">
                    <p className="text-[15px] leading-relaxed text-[#EDEDED]/90">
                      {project.details.task}
                    </p>
                  </SwapBlock>

                  {/* Features */}
                  <SwapText
                    swapKey={`feat-l-${lang}`}
                    className="mt-6 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#71717A]"
                  >
                    {sheet.features}
                  </SwapText>
                  <ol className="mt-2 divide-y divide-white/[0.06] rounded-2xl border border-white/[0.06] bg-white/[0.02]">
                    {project.details.features.map((feature, i) => (
                      <motion.li
                        key={i}
                        initial={{ opacity: 0, y: 8, filter: "blur(3px)" }}
                        animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                        transition={{
                          duration: 0.5,
                          ease: EASE,
                          delay: 0.18 + i * 0.06,
                        }}
                        className="flex items-baseline gap-3.5 px-3.5 py-3"
                      >
                        <span className="shrink-0 font-mono text-[11px] text-[#71717A]">
                          0{i + 1}
                        </span>
                        <SwapBlock
                          swapKey={`f-${i}-${lang}`}
                          className="min-w-0 flex-1"
                        >
                          <span className="block text-[13.5px] leading-snug text-[#EDEDED]/90">
                            {feature}
                          </span>
                        </SwapBlock>
                      </motion.li>
                    ))}
                  </ol>

                  {/* Meta: timeline + stack */}
                  <div className="mt-4 grid grid-cols-[auto_1fr] gap-2">
                    <div className="rounded-2xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-3">
                      <SwapText
                        swapKey={`tl-l-${lang}`}
                        className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#71717A]"
                      >
                        {sheet.timeline}
                      </SwapText>
                      <div className="mt-1 font-mono text-[15px] font-medium text-[#EDEDED]">
                        <SwapText swapKey={`tl-${lang}`}>
                          {project.details.timeline}
                        </SwapText>
                      </div>
                    </div>
                    <div className="min-w-0 rounded-2xl border border-white/[0.06] bg-white/[0.02] px-3.5 py-3">
                      <SwapText
                        swapKey={`st-l-${lang}`}
                        className="font-mono text-[10px] uppercase tracking-[0.12em] text-[#71717A]"
                      >
                        {sheet.stack}
                      </SwapText>
                      <div className="mt-1.5 flex flex-wrap gap-1">
                        {project.details.stack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-white/[0.08] bg-white/[0.03] px-1.5 py-0.5 font-mono text-[10.5px] text-[#A1A1AA]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky actions */}
            <div className="shrink-0 border-t border-white/[0.06] bg-[#0E0E10]/95 px-5 pt-3 pb-[max(env(safe-area-inset-bottom),14px)] backdrop-blur-xl sm:px-7 lg:pb-5">
              <div className="grid grid-cols-2 gap-2.5">
                <motion.a
                  href={project.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playTick(soundEnabled)}
                  whileTap={{ scale: 0.97 }}
                  className="group inline-flex min-h-[48px] items-center justify-center gap-1.5 whitespace-nowrap rounded-2xl bg-white px-4 text-[14px] font-medium text-[#050505] transition-colors hover:bg-[#EDEDED]"
                >
                  <SwapText swapKey={`open-${lang}`}>{sheet.openSite}</SwapText>
                  <ArrowUpRight
                    strokeWidth={1.5}
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </motion.a>
                <motion.a
                  href={buildTelegramUrl(
                    sheet.wantSameMessage.replace("{title}", project.title)
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => playTick(soundEnabled)}
                  whileTap={{ scale: 0.97 }}
                  className="inline-flex min-h-[48px] items-center justify-center whitespace-nowrap rounded-2xl border border-white/[0.12] bg-white/[0.03] px-4 text-[14px] font-medium text-[#EDEDED] transition-colors hover:border-white/[0.22] hover:bg-white/[0.06]"
                >
                  <SwapText swapKey={`same-${lang}`}>{sheet.wantSame}</SwapText>
                </motion.a>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
