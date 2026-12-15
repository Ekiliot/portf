"use client";

import React, { MouseEvent } from "react";
import { motion, useMotionTemplate, useMotionValue } from "framer-motion";

export const bentoContainerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.085,
      delayChildren: 0.34,
    },
  },
};

export const bentoItemVariants = {
  hidden: { opacity: 0, y: 12, filter: "blur(5px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: {
      duration: 0.8,
      ease: [0.4, 0, 0.2, 1] as const,
    },
  },
};

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  id?: string;
}

export function BentoCard({ children, className = "", id }: BentoCardProps) {
  const mouseX = useMotionValue(-400);
  const mouseY = useMotionValue(-400);

  function handleMouseMove(e: MouseEvent<HTMLDivElement>) {
    if (
      typeof window !== "undefined" &&
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches
    ) {
      return;
    }
    const { left, top } = e.currentTarget.getBoundingClientRect();
    mouseX.set(e.clientX - left);
    mouseY.set(e.clientY - top);
  }

  function handleMouseLeave() {
    mouseX.set(-400);
    mouseY.set(-400);
  }

  const surfaceSpotlight = useMotionTemplate`radial-gradient(420px circle at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.05), transparent 72%)`;
  const borderSpotlight = useMotionTemplate`radial-gradient(280px circle at ${mouseX}px ${mouseY}px, rgba(255, 255, 255, 0.34), transparent 70%)`;

  return (
    <motion.div
      id={id}
      variants={bentoItemVariants}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`group/bento relative overflow-hidden rounded-3xl border border-white/[0.08] bg-[#0E0E10] transition-colors duration-300 hover:border-white/[0.15] ${className}`}
    >
      {/* 1px Cursor-tracking glass border spotlight */}
      <motion.div
        aria-hidden="true"
        style={{
          background: borderSpotlight,
          mask: "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          maskComposite: "exclude",
          WebkitMaskComposite: "xor",
        }}
        className="pointer-events-none absolute -inset-px hidden rounded-3xl p-px opacity-0 transition-opacity duration-300 group-hover/bento:opacity-100 [@media(hover:hover)]:block"
      />

      {/* Subtle top edge sheen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/[0.14] to-transparent"
      />

      {/* Surface spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: surfaceSpotlight }}
        className="pointer-events-none absolute inset-0 hidden opacity-0 transition-opacity duration-300 group-hover/bento:opacity-100 [@media(hover:hover)]:block"
      />

      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}
