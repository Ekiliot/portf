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
  embedded?: boolean;
}

export function PricingCard({
  pricing,
  lang,
  embedded = false,
}: PricingCardProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const content = (
    <div className="flex h-full flex-col justify-between p-6 sm:p-7">
        <SwapBlock swapKey={lang}>
          <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-[#EDEDED]">
            {pricing.title}
          </h2>
          <p className="mt-1 text-[13px] text-[#71717A]">{pricing.hint}</p>
        </SwapBlock>

        <div
          onMouseLeave={() => setHoveredId(null)}
          className="mt-6 space-y-1"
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
                className="group/row relative flex min-h-[46px] items-center gap-2.5 rounded-xl px-2.5 py-2 transition-transform duration-150 active:scale-[0.99]"
              >
                {isHovered && (
                  <motion.span
                    layoutId="pricingRowHover"
                    transition={{
                      type: "spring",
                      stiffness: 380,
                      damping: 32,
                    }}
                    className="pointer-events-none absolute inset-0 rounded-xl bg-white/[0.045]"
                  />
                )}

                <SwapText
                  swapKey={`${tier.id}-${lang}`}
                  className="relative z-10 text-[13.5px] font-medium text-[#EDEDED] transition-colors group-hover/row:text-white sm:text-[14px]"
                >
                  {tier.name}
                </SwapText>

                {/* Dotted leader line (rauno.me signature) */}
                <span
                  aria-hidden="true"
                  className="relative z-10 min-w-[10px] flex-1 border-b border-dotted border-white/[0.14] transition-colors duration-200 group-hover/row:border-white/[0.3]"
                />

                <SwapText
                  swapKey={`${tier.id}-price-${lang}`}
                  className="relative z-10 shrink-0 font-mono text-[12.5px] font-medium text-[#EDEDED]/90 sm:text-[13px]"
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
  );

  if (embedded) return content;

  return (
    <BentoCard id="pricing" className="scroll-mt-20 lg:col-span-2">
      {content}
    </BentoCard>
  );
}
