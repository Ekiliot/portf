"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Language, PortfolioTranslations } from "@/data/translations";
import { BentoCard } from "./BentoCard";
import { SwapBlock } from "./Swap";

interface ProcessCardProps {
  process: PortfolioTranslations["process"];
  lang: Language;
  embedded?: boolean;
}

export function ProcessCard({
  process,
  lang,
  embedded = false,
}: ProcessCardProps) {
  const [hoveredNum, setHoveredNum] = useState<string | null>(null);

  const content = (
    <div className="flex h-full flex-col justify-between p-6 sm:p-7">
        <SwapBlock swapKey={lang}>
          <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-[#EDEDED]">
            {process.title}
          </h2>
          <p className="mt-1 text-[13px] text-[#71717A]">{process.subtitle}</p>
        </SwapBlock>

        <ol
          onMouseLeave={() => setHoveredNum(null)}
          className="mt-5 space-y-1"
        >
          {process.steps.map((step) => {
            const isHovered = hoveredNum === step.num;
            return (
              <li
                key={step.num}
                onMouseEnter={() => setHoveredNum(step.num)}
                className="relative flex items-baseline gap-4 rounded-xl px-2.5 py-2.5 transition-colors"
              >
                {isHovered && (
                  <motion.span
                    layoutId="processRowHover"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                    }}
                    className="pointer-events-none absolute inset-0 rounded-xl bg-white/[0.035]"
                  />
                )}
                <span className="relative z-10 shrink-0 font-mono text-[12px] font-medium text-[#71717A] transition-colors">
                  {step.num}
                </span>
                <SwapBlock
                  swapKey={`${step.num}-${lang}`}
                  className="relative z-10 min-w-0 flex-1"
                >
                  <p className="text-[14px] font-medium text-[#EDEDED]">
                    {step.title}
                  </p>
                  <p className="mt-0.5 text-[12.5px] leading-relaxed text-[#71717A]">
                    {step.detail}
                  </p>
                </SwapBlock>
              </li>
            );
          })}
        </ol>
      </div>
  );

  if (embedded) return content;
  return <BentoCard className="lg:col-span-2">{content}</BentoCard>;
}
