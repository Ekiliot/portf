"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Language, PortfolioCase, ProjectMockupId } from "@/data/translations";
import { BentoCard } from "./BentoCard";
import { ProjectMockup } from "./ProjectMockups";
import { SwapBlock, SwapText } from "./Swap";

interface ProjectCardProps {
  project: PortfolioCase;
  openLabel: string;
  detailsLabel: string;
  lang: Language;
  layout?: "vertical" | "horizontal";
  id?: string;
  onOpen: () => void;
}

const STAGE_THEMES: Record<
  ProjectMockupId,
  { bg: string; glow: string; border: string }
> = {
  // Quiet dusty blush / warm powder matching Aura Nails (#D6B2A0)
  "aura-nails": {
    bg: "bg-[radial-gradient(ellipse_at_50%_100%,rgba(214,178,160,0.17)_0%,rgba(214,178,160,0.055)_52%,rgba(214,178,160,0.015)_100%)]",
    glow: "bg-[#D6B2A0]/[0.18]",
    border: "border-[#D6B2A0]/[0.14]",
  },
  // Quiet warm caramel / terracotta matching Roast & Go (#C86D3B)
  "roast-and-go": {
    bg: "bg-[radial-gradient(ellipse_at_50%_100%,rgba(200,109,59,0.17)_0%,rgba(200,109,59,0.055)_52%,rgba(200,109,59,0.015)_100%)]",
    glow: "bg-[#C86D3B]/[0.18]",
    border: "border-[#C86D3B]/[0.14]",
  },
  // Quiet muted champagne gold matching Luxe Gift Box (#E5C185)
  "luxe-gift-box": {
    bg: "bg-[radial-gradient(ellipse_at_50%_100%,rgba(229,193,133,0.16)_0%,rgba(229,193,133,0.05)_52%,rgba(229,193,133,0.015)_100%)]",
    glow: "bg-[#E5C185]/[0.16]",
    border: "border-[#E5C185]/[0.14]",
  },
};

export function ProjectCard({
  project,
  openLabel,
  detailsLabel,
  lang,
  layout = "vertical",
  id,
  onOpen,
}: ProjectCardProps) {
  const isHorizontal = layout === "horizontal";
  const stageRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion();
  const theme = STAGE_THEMES[project.id];

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });
  const rawParallaxY = useTransform(scrollYProgress, [0, 1], [14, -14]);
  const parallaxY = useSpring(rawParallaxY, {
    stiffness: 160,
    damping: 28,
    mass: 0.5,
  });

  return (
    <BentoCard
      id={id}
      className={`${
        isHorizontal ? "lg:col-span-4" : "lg:col-span-2"
      } scroll-mt-20`}
    >
      <motion.div
        role="button"
        data-haptic=""
        tabIndex={0}
        onClick={onOpen}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            onOpen();
          }
        }}
        aria-label={`${project.title} — ${openLabel}`}
        whileTap={{ scale: 0.985 }}
        transition={{ duration: 0.18, ease: [0.4, 0, 0.2, 1] }}
        className={`group/card relative flex h-full cursor-pointer flex-col justify-between focus:outline-none focus-visible:ring-1 focus-visible:ring-white/30 ${
          isHorizontal ? "lg:grid lg:grid-cols-12 lg:items-stretch" : ""
        }`}
      >
        {/* Text & Meta */}
        <div
          className={`flex flex-col justify-between p-5 sm:p-6 ${
            isHorizontal ? "lg:col-span-6 lg:h-full lg:p-8" : "pb-4 sm:pb-5"
          }`}
        >
          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2
                  className={`font-semibold tracking-[-0.025em] text-[#EDEDED] ${
                    isHorizontal
                      ? "text-[21px] sm:text-[24px]"
                      : "text-[19px] sm:text-[20px]"
                  }`}
                >
                  {project.title}
                </h2>
                <SwapBlock swapKey={`${project.id}-${lang}`} className="mt-1">
                  <p className="text-[14px] text-[#A1A1AA]">
                    {project.subtitle}
                  </p>
                </SwapBlock>
              </div>

              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] text-[#A1A1AA] transition-all duration-300 group-hover/card:border-white/[0.22] group-hover/card:bg-white/[0.07] group-hover/card:text-[#EDEDED]">
                <ArrowUpRight
                  strokeWidth={1.5}
                  className="h-4 w-4 transition-transform duration-300 ease-out group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5"
                />
              </span>
            </div>

            <SwapBlock swapKey={`${project.id}-${lang}`} className="mt-3">
              <p className="text-[14px] leading-relaxed text-[#A1A1AA] sm:text-[14.5px]">
                {project.description}
              </p>
            </SwapBlock>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-1.5 pt-1">
            {project.tags.map((tag, tagIndex) => (
              <span
                key={tagIndex}
                className="whitespace-nowrap rounded-md border border-white/[0.08] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-[#A1A1AA] transition-colors duration-300 group-hover/card:border-white/[0.14] group-hover/card:text-[#EDEDED]/90"
              >
                <SwapText swapKey={`${lang}-${tag}`}>{tag}</SwapText>
              </span>
            ))}
          </div>
        </div>

        {/* Interactive Mockup Preview Stage with individual quiet brand tint */}
        <div
          ref={stageRef}
          className={`relative overflow-hidden border-t px-4 pt-5 ${theme.border} ${theme.bg} ${
            isHorizontal
              ? "lg:col-span-6 lg:border-t-0 lg:border-l lg:px-6 lg:pt-7"
              : "mt-auto"
          }`}
        >
          {/* Quiet brand-tinted studio backlight behind the phone frame */}
          <div
            aria-hidden="true"
            className={`pointer-events-none absolute top-10 left-1/2 h-44 w-56 -translate-x-1/2 rounded-full blur-3xl ${theme.glow}`}
          />

          <div className="transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover/card:-translate-y-2 group-hover/card:scale-[1.015]">
            <motion.div
              style={prefersReducedMotion ? undefined : { y: parallaxY }}
              className="will-change-transform"
            >
              <ProjectMockup
                id={project.id}
                size={isHorizontal ? "featured" : "compact"}
              />
            </motion.div>
          </div>

          {/* Recessed craft pill footer: always visible so action is obvious without hover */}
          <div className="pointer-events-none absolute inset-x-0 bottom-3.5 flex justify-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] bg-[#0E0E10]/85 px-3.5 py-1.5 font-mono text-[11px] text-[#EDEDED]/95 shadow-lg backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover/card:border-white/[0.24] group-hover/card:bg-[#141417]/95 group-hover/card:text-white">
              <span>
                <SwapText swapKey={`details-${lang}`}>{detailsLabel}</SwapText>
              </span>
              <ArrowUpRight strokeWidth={1.5} className="h-3 w-3" />
            </span>
          </div>
        </div>
      </motion.div>
    </BentoCard>
  );
}
