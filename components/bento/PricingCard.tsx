"use client";

import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Check } from "lucide-react";
import { buildTelegramUrl } from "@/data/config";
import { Language, PortfolioTranslations } from "@/data/translations";
import { playTick } from "@/lib/sound";
import { BentoCard } from "./BentoCard";
import { SwapBlock, SwapText } from "./Swap";

const EASE = [0.4, 0, 0.2, 1] as const;

interface PricingCardProps {
  pricing: PortfolioTranslations["pricing"];
  lang: Language;
  soundEnabled: boolean;
}

function formatMdl(value: number) {
  return value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, "\u2009");
}

/** Single odometer digit that rolls up when the total grows and down when it shrinks. */
function RollDigit({ value, direction }: { value: string; direction: 1 | -1 }) {
  return (
    <span className="relative inline-flex h-[1.15em] w-[0.62em] items-center justify-center overflow-hidden">
      <AnimatePresence mode="popLayout" initial={false} custom={direction}>
        <motion.span
          key={value}
          custom={direction}
          variants={{
            enter: (d: number) => ({ y: d > 0 ? "85%" : "-85%", opacity: 0, filter: "blur(2px)" }),
            center: { y: "0%", opacity: 1, filter: "blur(0px)" },
            exit: (d: number) => ({ y: d > 0 ? "-85%" : "85%", opacity: 0, filter: "blur(2px)" }),
          }}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.42, ease: EASE }}
          className="inline-block"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function AnimatedTotal({ value, direction }: { value: number; direction: 1 | -1 }) {
  const chars = formatMdl(value).split("");
  return (
    <span className="inline-flex items-baseline tabular-nums">
      {chars.map((ch, i) => {
        // Key from the right so units stay in place when the number gains a digit
        const keyFromRight = chars.length - i;
        return /\d/.test(ch) ? (
          <RollDigit key={`d-${keyFromRight}`} value={ch} direction={direction} />
        ) : (
          <span key={`s-${keyFromRight}`} className="inline-block w-[0.28em]" />
        );
      })}
    </span>
  );
}

export function PricingCard({ pricing, lang, soundEnabled }: PricingCardProps) {
  const [tierId, setTierId] = useState(pricing.items[0].id);
  const [selectedByTier, setSelectedByTier] = useState<
    Record<string, string[]>
  >({});
  const [direction, setDirection] = useState<1 | -1>(1);

  const tier = pricing.items.find((t) => t.id === tierId) ?? pricing.items[0];
  const addonIds = selectedByTier[tier.id] ?? [];
  const selectedAddons = tier.addons.filter((a) => addonIds.includes(a.id));
  const total =
    tier.amount + selectedAddons.reduce((sum, a) => sum + a.amount, 0);

  const telegramHref = useMemo(() => {
    const lines = [
      pricing.messageIntro,
      `• ${tier.name}`,
      ...selectedAddons.map((a) => `• ${a.name}`),
      `${pricing.messageEstimate} ${formatMdl(total).replace(/\u2009/g, " ")} MDL`,
    ];
    return buildTelegramUrl(lines.join("\n"));
  }, [pricing, tier, selectedAddons, total]);

  const selectTier = (id: string) => {
    if (id === tierId) return;
    const next = pricing.items.find((t) => t.id === id);
    if (next) {
      const nextAddonIds = selectedByTier[next.id] ?? [];
      const nextTotal =
        next.amount +
        next.addons
          .filter((a) => nextAddonIds.includes(a.id))
          .reduce((sum, a) => sum + a.amount, 0);
      setDirection(nextTotal >= total ? 1 : -1);
    }
    playTick(soundEnabled);
    setTierId(id);
  };

  const toggleAddon = (id: string) => {
    const isOn = addonIds.includes(id);
    setDirection(isOn ? -1 : 1);
    playTick(soundEnabled);
    setSelectedByTier((prev) => {
      const current = prev[tier.id] ?? [];
      return {
        ...prev,
        [tier.id]: isOn ? current.filter((x) => x !== id) : [...current, id],
      };
    });
  };

  return (
    <BentoCard id="pricing" className="scroll-mt-20 p-5 sm:p-7 lg:col-span-2">
      <div className="flex h-full flex-col">
        <SwapBlock swapKey={lang}>
          <h2 className="text-[18px] font-semibold tracking-[-0.02em] text-[#EDEDED]">
            {pricing.title}
          </h2>
          <p className="mt-1 text-[13.5px] text-[#A1A1AA]">{pricing.hint}</p>
        </SwapBlock>

        {/* Base format: segmented control with gliding white pill */}
        <SwapText
          swapKey={`base-${lang}`}
          className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#71717A]"
        >
          {pricing.baseLabel}
        </SwapText>
        <div
          role="radiogroup"
          aria-label={pricing.baseLabel}
          className="mt-2 grid grid-cols-3 gap-1 rounded-2xl border border-white/[0.08] bg-[#050505] p-1"
        >
          {pricing.items.map((item) => {
            const active = item.id === tierId;
            return (
              <motion.button
                key={item.id}
                type="button"
                role="radio"
                aria-checked={active}
                whileTap={{ scale: 0.96 }}
                onClick={() => selectTier(item.id)}
                className={`relative z-10 flex min-h-[52px] cursor-pointer flex-col items-center justify-center rounded-xl px-1 transition-colors duration-300 ${
                  active ? "text-[#050505]" : "text-[#A1A1AA] hover:text-[#EDEDED]"
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="pricingTierPill"
                    transition={{ type: "spring", stiffness: 380, damping: 34 }}
                    className="absolute inset-0 -z-10 rounded-xl bg-white shadow-[0_6px_20px_-8px_rgba(255,255,255,0.35)]"
                  />
                )}
                <SwapText
                  swapKey={`${item.id}-${lang}`}
                  className="text-[13px] font-medium"
                >
                  {item.short}
                </SwapText>
                <span
                  className={`mt-0.5 font-mono text-[10.5px] transition-colors duration-300 ${
                    active ? "text-[#050505]/60" : "text-[#71717A]"
                  }`}
                >
                  {formatMdl(item.amount)}
                </span>
              </motion.button>
            );
          })}
        </div>

        {/* Add-ons: dynamic per-tier tactile toggle chips with smooth blur-morph transition */}
        <SwapText
          swapKey={`addons-${lang}`}
          className="mt-5 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#71717A]"
        >
          {pricing.addonsLabel}
        </SwapText>
        <div className="relative mt-2 min-h-[128px]">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.div
              key={tier.id}
              initial={{ opacity: 0, filter: "blur(4px)", y: 5 }}
              animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
              exit={{ opacity: 0, filter: "blur(4px)", y: -5 }}
              transition={{ duration: 0.34, ease: EASE }}
              className="grid grid-cols-2 gap-2"
            >
              {tier.addons.map((addon) => {
                const on = addonIds.includes(addon.id);
                return (
                  <motion.button
                    key={addon.id}
                    type="button"
                    role="switch"
                    aria-checked={on}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => toggleAddon(addon.id)}
                    className={`group/chip relative flex min-h-[60px] cursor-pointer flex-col justify-between rounded-2xl border p-3 text-left transition-colors duration-300 ${
                      on
                        ? "border-white/[0.28] bg-white/[0.07]"
                        : "border-white/[0.07] bg-white/[0.02] hover:border-white/[0.16]"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-2">
                      <SwapBlock
                        swapKey={`${tier.id}-${addon.id}-${lang}`}
                        className="min-w-0 flex-1"
                      >
                        <span
                          className={`block text-[12.5px] font-medium leading-snug transition-colors duration-300 ${
                            on ? "text-white" : "text-[#A1A1AA]"
                          }`}
                        >
                          {addon.name}
                        </span>
                      </SwapBlock>
                      <span
                        className={`mt-px flex h-4 w-4 shrink-0 items-center justify-center rounded-[5px] border transition-all duration-300 ${
                          on
                            ? "border-white bg-white text-[#050505]"
                            : "border-white/[0.2] bg-transparent text-transparent"
                        }`}
                      >
                        <motion.span
                          initial={false}
                          animate={{ scale: on ? 1 : 0.4, opacity: on ? 1 : 0 }}
                          transition={{ duration: 0.25, ease: EASE }}
                          className="flex"
                        >
                          <Check strokeWidth={3} className="h-2.5 w-2.5" />
                        </motion.span>
                      </span>
                    </div>
                    <span
                      className={`mt-1.5 font-mono text-[11px] transition-colors duration-300 ${
                        on ? "text-[#EDEDED]/85" : "text-[#71717A]"
                      }`}
                    >
                      +{formatMdl(addon.amount)} MDL
                    </span>
                  </motion.button>
                );
              })}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Total + CTA */}
        <div className="mt-5 border-t border-dashed border-white/[0.1] pt-4 lg:mt-auto">
          <div className="flex items-end justify-between gap-3">
            <SwapText
              swapKey={`total-${lang}`}
              className="pb-1 font-mono text-[10.5px] uppercase tracking-[0.12em] text-[#71717A]"
            >
              {pricing.totalLabel}
            </SwapText>
            <div className="flex items-baseline gap-1.5 font-mono text-[28px] font-medium leading-none tracking-[-0.03em] text-[#EDEDED]">
              <span className="text-[16px] text-[#71717A]">≈</span>
              <AnimatedTotal value={total} direction={direction} />
              <span className="text-[13px] font-normal tracking-normal text-[#71717A]">
                MDL
              </span>
            </div>
          </div>

          <motion.a
            href={telegramHref}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => playTick(soundEnabled)}
            whileTap={{ scale: 0.98 }}
            className="group mt-4 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-white px-5 text-[14px] font-medium text-[#050505] transition-colors hover:bg-[#EDEDED]"
          >
            <SwapText swapKey={`send-${lang}`}>{pricing.sendCta}</SwapText>
            <ArrowUpRight
              strokeWidth={1.5}
              className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </motion.a>
        </div>
      </div>
    </BentoCard>
  );
}
