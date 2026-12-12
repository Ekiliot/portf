"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Language, PortfolioCase } from "@/data/translations";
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

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start end", "end start"],
  });
  const rawParallaxY = useTransform(scrollYProgress, [0, 1], [16, -16]);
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
      } w-[85vw] max-w-[336px] shrink-0 snap-center scroll-mt-20 lg:w-auto lg:max-w-none lg:shrink`}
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
          isHorizontal ? "lg:grid lg:grid-cols-12 lg:items-end" : ""
        }`}
      >
        {/* Text & Meta */}
        <div
          className={`flex flex-col justify-between p-5 sm:p-6 ${
            isHorizontal ? "lg:col-span-6 lg:h-full lg:p-7" : "pb-4 sm:pb-5"
          }`}
        >
          <div>
            <div className="flex items-start justify-between gap-3">
              <div className="min-w-0">
                <h2 className="text-[19px] font-semibold tracking-[-0.02em] text-[#EDEDED]">
                  {project.title}
                </h2>
                <SwapBlock swapKey={`${project.id}-${lang}`} className="mt-0.5">
                  <p className="text-[13.5px] text-[#71717A]">
                    {project.subtitle}
                  </p>
                </SwapBlock>
              </div>

              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.08] bg-white/[0.02] text-[#71717A] transition-all duration-300 group-hover/card:border-white/[0.2] group-hover/card:bg-white/[0.06] group-hover/card:text-[#EDEDED]">
                <ArrowUpRight
                  strokeWidth={1.5}
                  className="h-4 w-4 transition-transform duration-300 ease-out group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5"
                />
              </span>
            </div>

            <SwapBlock swapKey={`${project.id}-${lang}`} className="mt-3">
              <p className="text-[13.5px] leading-relaxed text-[#71717A]">
                {project.description}
              </p>
            </SwapBlock>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-1.5">
            {project.tags.map((tag, tagIndex) => (
              <span
                key={tagIndex}
                className="whitespace-nowrap rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-[#A1A1AA] transition-colors duration-300 group-hover/card:border-white/[0.12] group-hover/card:text-[#EDEDED]/85"
              >
                <SwapText swapKey={`${lang}-${tag}`}>{tag}</SwapText>
              </span>
            ))}
          </div>
        </div>

        {/* Interactive Mockup Preview Stage */}
        <div
          ref={stageRef}
          className={`relative overflow-hidden px-5 pt-4 ${
            isHorizontal
              ? "mt-auto border-t border-white/[0.05] bg-gradient-to-b from-white/[0.02] to-transparent lg:col-span-6 lg:mt-0 lg:border-t-0 lg:bg-none lg:px-7 lg:pt-7"
              : "mt-auto border-t border-white/[0.05] bg-gradient-to-b from-white/[0.02] to-transparent"
          }`}
        >
          {/* Subtle sculptural studio backlight behind the phone frame */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-10 left-1/2 h-40 w-48 -translate-x-1/2 rounded-full bg-white/[0.045] blur-2xl"
          />

          <div className="transition-transform duration-500 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover/card:-translate-y-2.5 group-hover/card:scale-[1.015]">
            <motion.div style={{ y: parallaxY }} className="will-change-transform">
              <ProjectMockup id={project.id} />
            </motion.div>
          </div>

          {/* Recessed craft pill footer: always visible on touch/mobile, hover-revealed on desktop */}
          <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.14] bg-[#0E0E10]/85 px-3 py-1 font-mono text-[10.5px] text-[#EDEDED]/95 shadow-lg backdrop-blur-md transition-all duration-300 ease-[cubic-bezier(0.2,0.8,0.2,1)] lg:translate-y-2 lg:border-white/[0.12] lg:opacity-0 lg:group-hover/card:translate-y-0 lg:group-hover/card:opacity-100">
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
