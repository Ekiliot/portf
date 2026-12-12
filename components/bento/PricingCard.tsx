"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { buildTelegramUrl } from "@/data/config";
import { Language, PortfolioTranslations } from "@/data/translations";
import { BentoCard } from "./BentoCard";
import { SwapBlock, SwapText } from "./Swap";

interface PricingCardProps {
  pricing: PortfolioTranslations["pricing"];
  lang: Language;
}

export function PricingCard({ pricing, lang }: PricingCardProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <BentoCard id="pricing" className="scroll-mt-20 p-6 sm:p-7 lg:col-span-2">
      <div className="flex h-full flex-col justify-between">
        <SwapBlock swapKey={lang}>
          <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-[#EDEDED]">
            {pricing.title}
          </h2>
          <p className="mt-1 text-[13px] text-[#71717A]">{pricing.hint}</p>
        </SwapBlock>

        <div
          onMouseLeave={() => setHoveredId(null)}
          className="mt-5 space-y-2 sm:mt-6 sm:space-y-1"
        >
          {pricing.items.map((tier) => {
            const isHovered = hoveredId === tier.id;
            return (
              <a
                key={tier.id}
                href={buildTelegramUrl(tier.telegramText)}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setHoveredId(tier.id)}
                className="group/row relative flex min-h-[50px] items-center gap-2 rounded-2xl border border-white/[0.06] bg-white/[0.025] px-3.5 py-2.5 transition-all duration-150 active:scale-[0.985] active:bg-white/[0.06] sm:min-h-[46px] sm:gap-2.5 sm:rounded-xl sm:border-transparent sm:bg-transparent sm:px-2.5 sm:py-2"
              >
                {isHovered && (
                  <motion.span
                    layoutId="pricingRowHover"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                    }}
                    className="pointer-events-none absolute inset-0 hidden rounded-xl bg-white/[0.045] sm:block"
                  />
                )}

                <SwapText
                  swapKey={`${tier.id}-${lang}`}
                  className="relative z-10 text-[13px] font-medium text-[#EDEDED] transition-colors group-hover/row:text-white sm:text-[14px]"
                >
                  {tier.name}
                </SwapText>

                {/* Dotted leader line (rauno.me signature) */}
                <span
                  aria-hidden="true"
                  className="relative z-10 min-w-[8px] flex-1 border-b border-dotted border-white/[0.12] transition-colors duration-200 group-hover/row:border-white/[0.3] sm:min-w-[10px] sm:border-white/[0.14]"
                />

                <SwapText
                  swapKey={`${tier.id}-price-${lang}`}
                  className="relative z-10 shrink-0 font-mono text-[12px] font-medium text-[#EDEDED]/90 sm:text-[13px]"
                >
                  {tier.price}
                </SwapText>

                <ArrowUpRight
                  strokeWidth={1.5}
                  className="relative z-10 h-3.5 w-3.5 shrink-0 text-[#71717A] transition-all duration-200 group-hover/row:translate-x-0.5 group-hover/row:-translate-y-0.5 group-hover/row:text-white"
                />
              </a>
            );
          })}
        </div>
      </div>
    </BentoCard>
  );
}
