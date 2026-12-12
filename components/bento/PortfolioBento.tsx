"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  GripHorizontal,
  Layers,
  Maximize2,
  Minimize2,
  RotateCcw,
  Ungroup,
} from "lucide-react";
import { buildTelegramUrl } from "@/data/config";
import { Language, translations } from "@/data/translations";
import { playConfirm, playTick } from "@/lib/sound";
import { BentoCard, bentoContainerVariants } from "./BentoCard";
import { HeroCard } from "./HeroCard";
import { MetaControlsCard } from "./MetaControlsCard";
import { ProjectCard } from "./ProjectCard";
import { PricingCard } from "./PricingCard";
import { ProcessCard } from "./ProcessCard";
import { ScrollMinimap } from "./ScrollMinimap";
import { CommandPalette } from "./CommandPalette";
import { CustomCursor } from "./CustomCursor";
import { SmoothScroll } from "./SmoothScroll";
import { SwapText } from "./Swap";

type CardId =
  | "hero"
  | "meta"
  | "aura-nails"
  | "roast-and-go"
  | "luxe-gift-box"
  | "pricing"
  | "process";

type SpanSize = 1 | 2 | 3 | 4;

interface BentoGroup {
  groupId: string;
  cards: CardId[];
  activeCard: CardId;
  span: SpanSize;
}

const DEFAULT_SPANS: Record<CardId, SpanSize> = {
  hero: 3,
  meta: 1,
  "aura-nails": 2,
  "roast-and-go": 2,
  "luxe-gift-box": 4,
  pricing: 2,
  process: 2,
};

const CARD_LABELS: Record<CardId, { ru: string; ro: string }> = {
  hero: { ru: "Главная", ro: "Acasă" },
  meta: { ru: "Контакты", ro: "Contact" },
  "aura-nails": { ru: "Aura Nails", ro: "Aura Nails" },
  "roast-and-go": { ru: "Roast & Go", ro: "Roast & Go" },
  "luxe-gift-box": { ru: "Luxe Box", ro: "Luxe Box" },
  pricing: { ru: "Цены", ro: "Prețuri" },
  process: { ru: "Процесс", ro: "Proces" },
};

const INITIAL_GROUPS: BentoGroup[] = [
  { groupId: "g-hero", cards: ["hero"], activeCard: "hero", span: 3 },
  { groupId: "g-meta", cards: ["meta"], activeCard: "meta", span: 1 },
  {
    groupId: "g-aura",
    cards: ["aura-nails"],
    activeCard: "aura-nails",
    span: 2,
  },
  {
    groupId: "g-roast",
    cards: ["roast-and-go"],
    activeCard: "roast-and-go",
    span: 2,
  },
  {
    groupId: "g-luxe",
    cards: ["luxe-gift-box"],
    activeCard: "luxe-gift-box",
    span: 4,
  },
  { groupId: "g-pricing", cards: ["pricing"], activeCard: "pricing", span: 2 },
  { groupId: "g-process", cards: ["process"], activeCard: "process", span: 2 },
];

const SPAN_CLASS: Record<SpanSize, string> = {
  1: "lg:col-span-1",
  2: "lg:col-span-2",
  3: "lg:col-span-3",
  4: "lg:col-span-4",
};

/** Automatically balances row spans in the 4-column desktop grid so there are no awkward gaps. */
function autoBalanceSpans(groups: BentoGroup[]): BentoGroup[] {
  const result = groups.map((g) => ({ ...g }));
  let rowSum = 0;

  for (let i = 0; i < result.length; i++) {
    const curr = result[i];
    if (rowSum + curr.span > 4) {
      // Expand previous item to finish the previous row cleanly
      if (i > 0 && rowSum < 4) {
        const deficit = 4 - rowSum;
        const prevSpan = Math.min(4, result[i - 1].span + deficit) as SpanSize;
        result[i - 1] = { ...result[i - 1], span: prevSpan };
      }
      rowSum = curr.span;
    } else {
      rowSum += curr.span;
    }

    if (rowSum === 4) {
      rowSum = 0;
    }
  }

  // If the very last row has a single orphan item, stretch it nicely to fill
  if (rowSum > 0 && rowSum < 4 && result.length > 0) {
    const lastIdx = result.length - 1;
    const deficit = 4 - rowSum;
    const nextSpan = Math.min(4, result[lastIdx].span + deficit) as SpanSize;
    result[lastIdx] = { ...result[lastIdx], span: nextSpan };
  }

  return result;
}

export function PortfolioBento() {
  const [lang, setLang] = useState<Language>("ru");
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [commandOpen, setCommandOpen] = useState(false);

  // Desktop-only interactive Bento state
  const [isDesktop, setIsDesktop] = useState(false);
  const [groups, setGroups] = useState<BentoGroup[]>(INITIAL_GROUPS);
  const [draggingId, setDraggingId] = useState<string | null>(null);
  const [dropTarget, setDropTarget] = useState<{
    groupId: string;
    mode: "merge" | "before" | "after";
  } | null>(null);

  const t = translations[lang];
  const [case1, case2, case3] = t.cases.items;

  const isModified =
    groups.length !== INITIAL_GROUPS.length ||
    groups.some(
      (g, i) =>
        g.groupId !== INITIAL_GROUPS[i]?.groupId ||
        g.cards.length !== 1 ||
        g.span !== INITIAL_GROUPS[i]?.span
    );

  // Track desktop viewport (lg: >= 1024px)
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const sync = () => setIsDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  // Global Cmd+K / Ctrl+K listener
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => {
          playTick(soundEnabled);
          return !prev;
        });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [soundEnabled]);

  const handleDragStart = (
    e: React.DragEvent<HTMLDivElement>,
    groupId: string
  ) => {
    if (!isDesktop) return;
    setDraggingId(groupId);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", groupId);
    playTick(soundEnabled);
  };

  const handleDragOver = (
    e: React.DragEvent<HTMLDivElement>,
    targetGroupId: string
  ) => {
    if (!isDesktop || !draggingId || draggingId === targetGroupId) return;
    e.preventDefault();
    e.dataTransfer.dropEffect = "move";

    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / rect.width;
    const mode: "before" | "merge" | "after" =
      relX < 0.26 ? "before" : relX > 0.74 ? "after" : "merge";

    if (
      dropTarget?.groupId !== targetGroupId ||
      dropTarget?.mode !== mode
    ) {
      setDropTarget({ groupId: targetGroupId, mode });
    }
  };

  const handleDrop = (
    e: React.DragEvent<HTMLDivElement>,
    targetGroupId: string
  ) => {
    e.preventDefault();
    if (!isDesktop || !draggingId || draggingId === targetGroupId) {
      setDraggingId(null);
      setDropTarget(null);
      return;
    }

    const mode = dropTarget?.mode ?? "merge";

    setGroups((prev) => {
      const sourceIdx = prev.findIndex((g) => g.groupId === draggingId);
      const targetIdx = prev.findIndex((g) => g.groupId === targetGroupId);
      if (sourceIdx === -1 || targetIdx === -1) return prev;

      const source = prev[sourceIdx];
      const target = prev[targetIdx];

      if (mode === "merge") {
        const mergedCards = [...target.cards, ...source.cards];
        const mergedSpan = Math.min(
          4,
          Math.max(target.span, source.span, 2)
        ) as SpanSize;
        const next = prev
          .filter((g) => g.groupId !== draggingId)
          .map((g) =>
            g.groupId === targetGroupId
              ? {
                  ...g,
                  cards: mergedCards,
                  activeCard: source.activeCard,
                  span: mergedSpan,
                }
              : g
          );
        return autoBalanceSpans(next);
      }

      // Reorder before / after
      const withoutSource = prev.filter((g) => g.groupId !== draggingId);
      const newTargetIdx = withoutSource.findIndex(
        (g) => g.groupId === targetGroupId
      );
      const insertAt = mode === "before" ? newTargetIdx : newTargetIdx + 1;
      withoutSource.splice(insertAt, 0, source);
      return autoBalanceSpans(withoutSource);
    });

    playConfirm(soundEnabled);
    setDraggingId(null);
    setDropTarget(null);
  };

  const handleDragEnd = () => {
    setDraggingId(null);
    setDropTarget(null);
  };

  const handleUnmerge = (groupId: string) => {
    playTick(soundEnabled);
    setGroups((prev) => {
      const idx = prev.findIndex((g) => g.groupId === groupId);
      if (idx === -1) return prev;
      const target = prev[idx];
      if (target.cards.length <= 1) return prev;

      const splitGroups: BentoGroup[] = target.cards.map((cardId) => ({
        groupId: `g-${cardId}-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        cards: [cardId],
        activeCard: cardId,
        span: DEFAULT_SPANS[cardId],
      }));

      const next = [...prev];
      next.splice(idx, 1, ...splitGroups);
      return autoBalanceSpans(next);
    });
  };

  const handleCycleSpan = (groupId: string) => {
    playTick(soundEnabled);
    setGroups((prev) => {
      const next = prev.map((g) => {
        if (g.groupId !== groupId) return g;
        const nextSpan: SpanSize = g.span >= 4 ? 2 : g.span === 1 ? 2 : 4;
        return { ...g, span: nextSpan };
      });
      return autoBalanceSpans(next);
    });
  };

  const handleResetLayout = () => {
    playConfirm(soundEnabled);
    setGroups(INITIAL_GROUPS);
  };

  const renderCardContent = (cardId: CardId, span: SpanSize) => {
    const projectLayout = span >= 3 ? "horizontal" : "vertical";
    switch (cardId) {
      case "hero":
        return (
          <HeroCard
            hero={t.hero}
            lang={lang}
            soundEnabled={soundEnabled}
            embedded
          />
        );
      case "meta":
        return (
          <MetaControlsCard
            lang={lang}
            setLang={setLang}
            meta={t.meta}
            soundEnabled={soundEnabled}
            setSoundEnabled={setSoundEnabled}
            onOpenCommand={() => setCommandOpen(true)}
            embedded
          />
        );
      case "aura-nails":
        return (
          <ProjectCard
            project={case1}
            openLabel={t.cases.openLabel}
            lang={lang}
            layout={projectLayout}
            embedded
          />
        );
      case "roast-and-go":
        return (
          <ProjectCard
            project={case2}
            openLabel={t.cases.openLabel}
            lang={lang}
            layout={projectLayout}
            embedded
          />
        );
      case "luxe-gift-box":
        return (
          <ProjectCard
            project={case3}
            openLabel={t.cases.openLabel}
            lang={lang}
            layout={projectLayout}
            embedded
          />
        );
      case "pricing":
        return <PricingCard pricing={t.pricing} lang={lang} embedded />;
      case "process":
        return <ProcessCard process={t.process} lang={lang} embedded />;
    }
  };

  const getGroupAnchorId = (cards: CardId[]): string | undefined => {
    if (cards.includes("aura-nails")) return "work";
    if (cards.includes("pricing")) return "pricing";
    return undefined;
  };

  return (
    <div className="relative min-h-screen overflow-x-clip bg-[#050505] text-[#EDEDED]">
      <SmoothScroll />
      <CustomCursor />

      {/* Subtle monochrome film grain overlay */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 opacity-[0.028] mix-blend-overlay"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Choreographed top light (no SSR flash) */}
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
            animate={{
              opacity: [0.04, 0.068, 0.04],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="h-full w-full rounded-full bg-white opacity-[0.04] blur-[150px]"
          />
        </motion.div>
      </div>

      <div className="relative z-10 mx-auto max-w-5xl px-4 py-6 sm:py-10">
        <ScrollMinimap lang={lang} soundEnabled={soundEnabled} />

        {/* Desktop-only subtle Bento Playground Reset Pill (appears when user rearranges/merges) */}
        <AnimatePresence>
          {isDesktop && isModified && (
            <motion.div
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25 }}
              className="mb-4 hidden justify-center lg:flex"
            >
              <button
                type="button"
                onClick={handleResetLayout}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.12] bg-[#0E0E10]/90 px-3.5 py-1.5 font-mono text-[11px] text-[#EDEDED] backdrop-blur-md transition-colors hover:border-white/[0.25] hover:bg-white/[0.06]"
              >
                <RotateCcw strokeWidth={1.5} className="h-3 w-3 text-[#71717A]" />
                <span>
                  {lang === "ru" ? "Сбросить сетку" : "Resetează grila"}
                </span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.main
          variants={bentoContainerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 gap-3.5 lg:grid-cols-4"
        >
          {groups.map((group) => {
            const isMerged = group.cards.length > 1;
            const isDraggingThis = draggingId === group.groupId;
            const targetState =
              dropTarget?.groupId === group.groupId ? dropTarget.mode : null;

            return (
              <motion.div
                key={group.groupId}
                layout
                transition={{
                  layout: { type: "spring", stiffness: 280, damping: 30 },
                }}
                className={`group/slot relative scroll-mt-20 ${SPAN_CLASS[group.span]}`}
                id={getGroupAnchorId(group.cards)}
              >
                <div
                  draggable={isDesktop}
                  onDragStart={(e) => handleDragStart(e, group.groupId)}
                  onDragOver={(e) => handleDragOver(e, group.groupId)}
                  onDragLeave={() => {
                    if (dropTarget?.groupId === group.groupId) {
                      setDropTarget(null);
                    }
                  }}
                  onDrop={(e) => handleDrop(e, group.groupId)}
                  onDragEnd={handleDragEnd}
                  className={`relative h-full transition-opacity duration-200 ${
                    isDraggingThis ? "opacity-40" : "opacity-100"
                  }`}
                >
                  {/* Desktop-only subtle floating drag & resize toolbar on hover */}
                  <div className="pointer-events-auto absolute top-2.5 left-1/2 z-30 hidden -translate-x-1/2 items-center gap-1 rounded-full border border-white/[0.1] bg-[#0E0E10]/85 px-2 py-1 opacity-0 shadow-lg backdrop-blur-md transition-opacity duration-200 group-hover/slot:opacity-100 lg:flex">
                    <span
                      title={
                        lang === "ru"
                          ? "Перетащите на край (поменять) или в центр (объединить)"
                          : "Trage pe margine (mută) sau în centru (combină)"
                      }
                      className="inline-flex items-center px-1 text-[#71717A]"
                    >
                      <GripHorizontal strokeWidth={1.5} className="h-3.5 w-3.5" />
                    </span>

                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        handleCycleSpan(group.groupId);
                      }}
                      title={
                        lang === "ru" ? "Изменить ширину" : "Schimbă lățimea"
                      }
                      className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[#71717A] transition-colors hover:bg-white/[0.08] hover:text-white"
                    >
                      {group.span >= 4 ? (
                        <Minimize2 strokeWidth={1.5} className="h-3 w-3" />
                      ) : (
                        <Maximize2 strokeWidth={1.5} className="h-3 w-3" />
                      )}
                    </button>

                    {isMerged && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleUnmerge(group.groupId);
                        }}
                        title={
                          lang === "ru" ? "Разъединить" : "Separă cardurile"
                        }
                        className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[#71717A] transition-colors hover:bg-white/[0.08] hover:text-white"
                      >
                        <Ungroup strokeWidth={1.5} className="h-3 w-3" />
                      </button>
                    )}
                  </div>

                  {/* Drop zone indicators (Desktop only) */}
                  {targetState === "before" && (
                    <div className="pointer-events-none absolute inset-y-3 -left-2 z-40 w-1 rounded-full bg-white shadow-[0_0_16px_rgba(255,255,255,0.9)]" />
                  )}
                  {targetState === "after" && (
                    <div className="pointer-events-none absolute inset-y-3 -right-2 z-40 w-1 rounded-full bg-white shadow-[0_0_16px_rgba(255,255,255,0.9)]" />
                  )}
                  {targetState === "merge" && (
                    <div className="pointer-events-none absolute inset-0 z-40 flex items-center justify-center rounded-3xl border border-dashed border-white/50 bg-[#050505]/65 backdrop-blur-[3px]">
                      <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-[#0E0E10] px-4 py-2 font-mono text-[12px] font-medium text-white shadow-2xl">
                        <Layers strokeWidth={1.5} className="h-3.5 w-3.5" />
                        {lang === "ru" ? "Объединить" : "Combină"}
                      </span>
                    </div>
                  )}

                  <BentoCard className="h-full">
                    <div className="flex h-full flex-col">
                      {/* Merged group segmented switcher bar */}
                      {isMerged && (
                        <div className="flex items-center justify-between gap-2 border-b border-white/[0.07] bg-white/[0.02] px-4 py-2.5">
                          <div className="flex flex-wrap items-center gap-1">
                            {group.cards.map((cid) => {
                              const active = group.activeCard === cid;
                              return (
                                <button
                                  key={cid}
                                  type="button"
                                  onClick={() => {
                                    playTick(soundEnabled);
                                    setGroups((prev) =>
                                      prev.map((g) =>
                                        g.groupId === group.groupId
                                          ? { ...g, activeCard: cid }
                                          : g
                                      )
                                    );
                                  }}
                                  className={`relative z-10 rounded-lg px-2.5 py-1 font-mono text-[11px] font-medium transition-colors ${
                                    active
                                      ? "text-[#050505]"
                                      : "text-[#71717A] hover:text-[#EDEDED]"
                                  }`}
                                >
                                  {active && (
                                    <motion.span
                                      layoutId={`mergedTab-${group.groupId}`}
                                      transition={{
                                        type: "spring",
                                        stiffness: 420,
                                        damping: 32,
                                      }}
                                      className="absolute inset-0 -z-10 rounded-lg bg-white"
                                    />
                                  )}
                                  {CARD_LABELS[cid][lang]}
                                </button>
                              );
                            })}
                          </div>

                          <button
                            type="button"
                            onClick={() => handleUnmerge(group.groupId)}
                            title={
                              lang === "ru" ? "Разъединить" : "Separă cardurile"
                            }
                            className="inline-flex items-center gap-1 rounded-lg border border-white/[0.08] px-2 py-1 font-mono text-[10.5px] text-[#71717A] transition-colors hover:border-white/[0.2] hover:text-[#EDEDED]"
                          >
                            <Ungroup strokeWidth={1.5} className="h-3 w-3" />
                            <span className="hidden sm:inline">
                              {lang === "ru" ? "Разъединить" : "Separă"}
                            </span>
                          </button>
                        </div>
                      )}

                      {/* Active card content */}
                      <div className="flex-1">
                        <AnimatePresence mode="wait" initial={false}>
                          <motion.div
                            key={group.activeCard}
                            initial={{ opacity: 0, filter: "blur(3px)" }}
                            animate={{ opacity: 1, filter: "blur(0px)" }}
                            exit={{ opacity: 0, filter: "blur(3px)" }}
                            transition={{
                              duration: 0.28,
                              ease: [0.4, 0, 0.2, 1],
                            }}
                            className="h-full"
                          >
                            {renderCardContent(group.activeCard, group.span)}
                          </motion.div>
                        </AnimatePresence>
                      </div>
                    </div>
                  </BentoCard>
                </div>
              </motion.div>
            );
          })}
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

      {/* Command Palette (Cmd+K / Ctrl+K) */}
      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        lang={lang}
        setLang={setLang}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
      />
    </div>
  );
}
