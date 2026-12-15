"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { SITE_CONFIG } from "@/data/config";

const ROLL_EASE = [0.4, 0, 0.2, 1] as const;

interface TimeParts {
  h: string;
  m: string;
  s: string;
  cs: string; // centiseconds (00-99) for crisp chronometer feel
}

function getChisinauParts(date: Date): TimeParts {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: SITE_CONFIG.timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).formatToParts(date);

  const get = (type: string) =>
    parts.find((p) => p.type === type)?.value ?? "00";

  const cs = String(Math.floor(date.getMilliseconds() / 10)).padStart(2, "0");

  return {
    h: get("hour"),
    m: get("minute"),
    s: get("second"),
    cs,
  };
}

function RollingDigit({ value }: { value: string }) {
  return (
    <span className="relative inline-flex h-[1.2em] w-[0.64em] items-center justify-center overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={value}
          initial={{ y: "80%", opacity: 0, filter: "blur(2px)" }}
          animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
          exit={{ y: "-80%", opacity: 0, filter: "blur(2px)" }}
          transition={{ duration: 0.34, ease: ROLL_EASE }}
          className="inline-block"
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

export function LiveClock() {
  const [time, setTime] = useState<TimeParts | null>(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) {
      const update = () => setTime(getChisinauParts(new Date()));
      const initial = setTimeout(update, 0);
      const interval = setInterval(update, 1000);
      return () => {
        clearTimeout(initial);
        clearInterval(interval);
      };
    }

    let rafId = 0;
    let lastUpdate = 0;

    const tick = (now: number) => {
      // ~30fps update for buttery smooth centiseconds without burning CPU
      if (now - lastUpdate >= 33) {
        lastUpdate = now;
        setTime(getChisinauParts(new Date()));
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [prefersReducedMotion]);

  const h = time?.h ?? "--";
  const m = time?.m ?? "--";
  const s = time?.s ?? "--";
  const cs = time?.cs ?? "00";

  return (
    <div
      aria-label={time ? `${h}:${m}:${s}` : "Local time"}
      className="mt-2 flex items-baseline whitespace-nowrap font-mono text-[15px] font-medium leading-none tracking-[-0.02em] tabular-nums text-[#EDEDED] sm:text-[18px] lg:text-[20px]"
    >
      <RollingDigit value={h[0]} />
      <RollingDigit value={h[1]} />
      <span className="mx-[1px] text-[#71717A]/70">:</span>
      <RollingDigit value={m[0]} />
      <RollingDigit value={m[1]} />
      <span className="mx-[1px] text-[#71717A]/70">:</span>
      <RollingDigit value={s[0]} />
      <RollingDigit value={s[1]} />
      {!prefersReducedMotion && (
        <span className="ml-0.5 text-[10px] font-normal tracking-normal text-[#71717A] sm:ml-1 sm:text-[11px] lg:text-[12px]">
          .{cs}
        </span>
      )}
    </div>
  );
}
