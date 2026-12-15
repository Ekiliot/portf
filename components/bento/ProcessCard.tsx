"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { buildTelegramUrl } from "@/data/config";
import { Language, PortfolioTranslations } from "@/data/translations";
import { playTick } from "@/lib/sound";
import { BentoCard } from "./BentoCard";
import { SwapBlock, SwapText } from "./Swap";

interface ProcessCardProps {
  process: PortfolioTranslations["process"];
  lang: Language;
  soundEnabled: boolean;
}

export function ProcessCard({
  process,
  lang,
  soundEnabled,
}: ProcessCardProps) {
  const [hoveredNum, setHoveredNum] = useState<string | null>(null);

  return (
    <BentoCard className="p-5 sm:p-7 lg:col-span-2">
      <div className="flex h-full flex-col">
        <SwapBlock swapKey={lang}>
          <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-[#EDEDED]">
            {process.title}
          </h2>
          <p className="mt-1 text-[13.5px] text-[#A1A1AA]">{process.subtitle}</p>
        </SwapBlock>

        <SwapText
          swapKey={`steps-label-${lang}`}
          className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#71717A]"
        >
          {process.stepsLabel}
        </SwapText>

        <ol
          onMouseLeave={() => setHoveredNum(null)}
          className="mt-2 space-y-2"
        >
          {process.steps.map((step) => {
            const isHovered = hoveredNum === step.num;
            return (
              <li
                key={step.num}
                onMouseEnter={() => setHoveredNum(step.num)}
                className="group/step relative rounded-2xl border border-white/[0.07] bg-white/[0.02] px-3.5 py-3 transition-colors duration-300 hover:border-white/[0.16]"
              >
                {isHovered && (
                  <motion.span
                    layoutId="processRowHover"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 34,
                    }}
                    className="pointer-events-none absolute inset-0 rounded-2xl bg-white/[0.03]"
                  />
                )}

                <div className="relative z-10 flex items-start gap-3">
                  <span
                    className={`mt-0.5 flex h-6 w-7 shrink-0 items-center justify-center rounded-lg border font-mono text-[11px] font-medium transition-colors duration-300 ${
                      isHovered
                        ? "border-white/30 bg-white text-[#050505]"
                        : "border-white/[0.08] bg-white/[0.03] text-[#A1A1AA]"
                    }`}
                  >
                    {step.num}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <SwapText
                        swapKey={`step-title-${step.num}-${lang}`}
                        className="text-[13.5px] font-medium text-[#EDEDED] sm:text-[14px]"
                      >
                        {step.title}
                      </SwapText>

                      <span className="shrink-0 rounded-full border border-white/[0.08] bg-[#050505]/70 px-2 py-0.5 font-mono text-[10.5px] text-[#A1A1AA]">
                        <SwapText swapKey={`step-badge-${step.num}-${lang}`}>
                          {step.badge}
                        </SwapText>
                      </span>
                    </div>

                    <SwapBlock
                      swapKey={`step-detail-${step.num}-${lang}`}
                      className="mt-1"
                    >
                      <p className="text-[13px] leading-relaxed text-[#A1A1AA]">
                        {step.detail}
                      </p>
                    </SwapBlock>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>

        {/* Symmetrical bottom bar matching PricingCard's dashed footer */}
        <div className="mt-5 border-t border-dashed border-white/[0.1] pt-4 lg:mt-auto">
          <div className="flex items-end justify-between gap-3">
            <SwapText
              swapKey={`risk-label-${lang}`}
              className="pb-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#71717A]"
            >
              {process.riskFreeLabel}
            </SwapText>
            <div className="flex items-baseline gap-1.5 font-mono text-[24px] font-medium leading-none tracking-[-0.03em] text-[#EDEDED]">
              <span>0</span>
              <span className="text-[13px] font-normal tracking-normal text-[#71717A]">
                MDL
              </span>
            </div>
          </div>

          <motion.a
            href={buildTelegramUrl(process.conceptMessage)}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playTick(soundEnabled)}
            whileTap={{ scale: 0.98 }}
            className="group mt-4 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl border border-white/[0.12] bg-white/[0.04] px-5 text-[14px] font-medium text-[#EDEDED] transition-colors hover:border-white/[0.24] hover:bg-white/[0.08]"
          >
            <SwapText swapKey={`concept-cta-${lang}`}>
              {process.conceptCta}
            </SwapText>
            <ArrowUpRight
              strokeWidth={1.5}
              className="h-4 w-4 text-[#A1A1AA] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-white"
            />
          </motion.a>
        </div>
      </div>
    </BentoCard>
  );
}
