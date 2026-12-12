"use client";

import {
  ReactNode,
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
} from "react";
import { animate, AnimatePresence, motion, useMotionValue } from "framer-motion";

const EASE = [0.4, 0, 0.2, 1] as const;

const useIsomorphicLayoutEffect =
  typeof window !== "undefined" ? useLayoutEffect : useEffect;

interface SwapProps {
  /** Change this value (e.g. the language) to trigger a smooth swap. */
  swapKey: string;
  children: ReactNode;
  className?: string;
}

interface InternalSwapProps extends SwapProps {
  axis: "width" | "height";
}

/**
 * Cross-fades its content (with a soft blur) whenever `swapKey` changes and
 * smoothly animates the container size from frame 0 via MotionValue (zero jump on first switch).
 */
function Swap({ swapKey, children, className = "", axis }: InternalSwapProps) {
  const measureRef = useRef<HTMLDivElement | HTMLSpanElement | null>(null);
  const sizeMV = useMotionValue<number | "auto">("auto");
  const animRef = useRef<ReturnType<typeof animate> | null>(null);
  const prevKeyRef = useRef<string>(swapKey);
  const hasMeasuredRef = useRef(false);
  const isWidth = axis === "width";

  const getMeasuredSize = useCallback(() => {
    const el = measureRef.current;
    if (!el) return 0;
    const rect = el.getBoundingClientRect();
    return Math.ceil(isWidth ? rect.width : rect.height);
  }, [isWidth]);

  // Measure synchronously before paint so the very first swap starts from exact pixels on frame 0
  useIsomorphicLayoutEffect(() => {
    const next = getMeasuredSize();
    if (next <= 0) return;

    const keyChanged = prevKeyRef.current !== swapKey;
    prevKeyRef.current = swapKey;

    if (!hasMeasuredRef.current || !keyChanged) {
      hasMeasuredRef.current = true;
      animRef.current?.stop();
      animRef.current = null;
      sizeMV.jump(next);
      return;
    }

    const current = sizeMV.get();
    if (typeof current !== "number") {
      sizeMV.jump(next);
      return;
    }

    animRef.current?.stop();
    animRef.current = null;

    if (current !== next) {
      animRef.current = animate(sizeMV, next, {
        duration: 0.48,
        ease: EASE,
        onComplete: () => {
          animRef.current = null;
        },
      });
    }
  }, [swapKey, getMeasuredSize, sizeMV]);

  // Keep locked pixel size in sync on viewport resize or late font load
  useEffect(() => {
    const el = measureRef.current;
    if (!el) return;

    const observer = new ResizeObserver(() => {
      const next = getMeasuredSize();
      if (next <= 0) return;
      if (!hasMeasuredRef.current) {
        hasMeasuredRef.current = true;
        sizeMV.jump(next);
        return;
      }
      if (!animRef.current) {
        sizeMV.jump(next);
      }
    });

    observer.observe(el);
    return () => {
      observer.disconnect();
      animRef.current?.stop();
      animRef.current = null;
    };
  }, [getMeasuredSize, sizeMV]);

  const Outer = (isWidth ? motion.span : motion.div) as typeof motion.div;
  const Inner = (isWidth ? motion.span : motion.div) as typeof motion.div;
  const Measure = (isWidth ? "span" : "div") as "div";

  return (
    <Outer
      style={isWidth ? { width: sizeMV } : { height: sizeMV }}
      className={`${
        isWidth
          ? "inline-block -my-[0.2em] overflow-hidden py-[0.2em] align-middle"
          : "overflow-hidden"
      } ${className}`}
    >
      <Measure
        ref={measureRef as React.RefObject<HTMLDivElement>}
        className={
          isWidth
            ? "relative inline-block whitespace-nowrap"
            : "relative flow-root pb-0.5"
        }
      >
        <AnimatePresence mode="popLayout" initial={false}>
          <Inner
            key={swapKey}
            initial={{ opacity: 0, filter: "blur(4px)", y: isWidth ? 0 : 3 }}
            animate={{ opacity: 1, filter: "blur(0px)", y: 0 }}
            exit={{ opacity: 0, filter: "blur(4px)", y: isWidth ? 0 : -3 }}
            transition={{ duration: 0.4, ease: EASE }}
            className={isWidth ? "inline-block whitespace-nowrap" : "flow-root"}
          >
            {children}
          </Inner>
        </AnimatePresence>
      </Measure>
    </Outer>
  );
}

/** Inline text that animates its width when the content changes. */
export function SwapText(props: SwapProps) {
  return <Swap {...props} axis="width" />;
}

/** Block content that animates its height when the content changes. */
export function SwapBlock(props: SwapProps) {
  return <Swap {...props} axis="height" />;
}
