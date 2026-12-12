"use client";

import { ReactNode, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

const EASE = [0.4, 0, 0.2, 1] as const;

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
 * smoothly animates the container size without ever clipping margins or descenders.
 */
function Swap({ swapKey, children, className = "", axis }: InternalSwapProps) {
  const measureRef = useRef<HTMLDivElement | HTMLSpanElement | null>(null);
  const [size, setSize] = useState<number | null>(null);
  const isWidth = axis === "width";

  useEffect(() => {
    const el = measureRef.current;
    if (!el) return;

    const readSize = () => {
      const rect = el.getBoundingClientRect();
      const next = Math.ceil(isWidth ? rect.width : rect.height);
      if (next > 0) setSize(next);
    };

    const raf = requestAnimationFrame(readSize);
    const observer = new ResizeObserver(readSize);
    observer.observe(el);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, [isWidth, swapKey]);

  const Outer = (isWidth ? motion.span : motion.div) as typeof motion.div;
  const Inner = (isWidth ? motion.span : motion.div) as typeof motion.div;
  const Measure = (isWidth ? "span" : "div") as "div";

  return (
    <Outer
      initial={false}
      animate={
        size === null
          ? undefined
          : isWidth
            ? { width: size }
            : { height: size }
      }
      transition={{ duration: 0.5, ease: EASE }}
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
