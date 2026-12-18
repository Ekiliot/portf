"use client";

import React, { useEffect, useId, useRef, useState } from "react";

interface LiquidGlassProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  /** Additional classes for the inner content container */
  contentClassName?: string;
  /**
   * "pill" — capsule HUD (Dynamic Island, Mobile Dock) with clear 5px crystal rim + smoked core
   * "panel" — larger floating dialog (Command Palette) with deeper smoked core
   */
  variant?: "pill" | "panel";
  /** Slightly denser smoked core & brighter rim when displaying an active toast */
  elevated?: boolean;
}

interface LensMap {
  width: number;
  height: number;
  href: string;
  scale: number;
}

/**
 * Generates a convex Snell's-law curved-bezel displacement map for desktop Chromium SVG refraction.
 * Pixels near the rounded rim bend inward along the capsule normal; the center remains undistorted.
 */
function buildConvexLensMap(
  width: number,
  height: number,
  radius: number,
  bezelWidth: number
): LensMap | null {
  if (width < 8 || height < 8 || typeof document === "undefined") return null;

  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  const halfW = width / 2;
  const halfH = height / 2;
  const r = Math.min(radius, halfW, halfH);
  const bezel = Math.min(bezelWidth, halfW * 0.85, halfH * 0.85);
  const maxShift = bezel * 0.95;

  const img = ctx.createImageData(width, height);
  const data = img.data;

  for (let y = 0; y < height; y++) {
    const dy = y + 0.5 - halfH;
    const ay = Math.abs(dy) - (halfH - r);

    for (let x = 0; x < width; x++) {
      const dx = x + 0.5 - halfW;
      const ax = Math.abs(dx) - (halfW - r);

      // Signed distance to rounded-rect boundary (negative inside, 0 at rim)
      const outsideX = Math.max(ax, 0);
      const outsideY = Math.max(ay, 0);
      const outsideDist = Math.hypot(outsideX, outsideY);
      const insideDist = Math.min(Math.max(ax, ay), 0);
      const sdf = outsideDist + insideDist - r;

      let nx = 0;
      let ny = 0;
      let strength = 0;

      if (sdf <= 0 && sdf > -bezel) {
        // Normalized rim progression: 0 at inner bezel boundary -> 1 at outer glass edge
        const t = 1 + sdf / bezel;
        // Convex lens profile (steep optical curve near outer rim)
        const profile = Math.pow(t, 2.15);
        strength = profile * maxShift;

        if (ax > 0 && ay > 0 && outsideDist > 0.0001) {
          nx = Math.sign(dx) * (ax / outsideDist);
          ny = Math.sign(dy) * (ay / outsideDist);
        } else if (ax > ay) {
          nx = Math.sign(dx);
          ny = 0;
        } else {
          nx = 0;
          ny = Math.sign(dy);
        }
      }

      const idx = (y * width + x) * 4;
      // Encode displacement into R (X) and G (Y) around neutral 128
      data[idx] = Math.max(
        0,
        Math.min(255, Math.round(128 - (nx * strength / maxShift) * 127))
      );
      data[idx + 1] = Math.max(
        0,
        Math.min(255, Math.round(128 - (ny * strength / maxShift) * 127))
      );
      data[idx + 2] = 128;
      data[idx + 3] = 255;
    }
  }

  ctx.putImageData(img, 0, 0);
  return {
    width,
    height,
    href: canvas.toDataURL(),
    scale: Math.round(maxShift * 2.1),
  };
}

/**
 * Custom Smoked Liquid Glass tailored for Dark Obsidian (#050505) Rauno × Bento UI.
 *
 * Why it works on BOTH Android/iOS smartphones and Desktop:
 * 1. Outer 4.5px Clear Crystal Rim (`blur(5px) saturate(240%) brightness(1.18)`): lets colors,
 *    card borders, and mockups passing behind the pill visibly bloom & bend around the bevel.
 * 2. Feathered Smoked Obsidian Core: keeps white text 100% readable even directly over pure #FFFFFF.
 * 3. Scroll- & Pointer-Reactive Conic Fresnel Rim: dual-lobe specular reflection smoothly glides
 *    around the capsule edge as you scroll on mobile or move the cursor on desktop.
 * 4. Progressive Desktop Chromium SVG Snell's-law + Chromatic Dispersion lens on a separate layer
 *    (never pollutes mobile `backdrop-filter`).
 */
export function LiquidGlass({
  children,
  className = "",
  contentClassName = "",
  variant = "pill",
  elevated = false,
  style,
  ...rest
}: LiquidGlassProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const rawId = useId();
  const filterId = `smoked-lg-${rawId.replace(/[^a-zA-Z0-9_-]/g, "")}`;

  const [desktopRefraction, setDesktopRefraction] = useState(false);
  const [lens, setLens] = useState<LensMap | null>(null);

  // Detect desktop fine-pointer Chromium only (mobile keeps pure GPU CSS backdrop-filter)
  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const ua = window.navigator.userAgent;
    const isDesktopChromium =
      finePointer &&
      /Chrom(e|ium)\//.test(ua) &&
      !/iPad|iPhone|iPod|Android/i.test(ua);

    setDesktopRefraction(!reduced && isDesktopChromium);
  }, []);

  // Build & update optical displacement map on resize (desktop Chromium only)
  useEffect(() => {
    const el = rootRef.current;
    if (!desktopRefraction || !el || typeof ResizeObserver === "undefined") {
      setLens(null);
      return;
    }

    const updateMap = () => {
      const w = el.offsetWidth;
      const h = el.offsetHeight;
      if (!w || !h) return;
      const computedRadius =
        parseFloat(window.getComputedStyle(el).borderTopLeftRadius) ||
        (variant === "pill" ? h / 2 : 18);
      const bezel = variant === "pill" ? 13 : 16;
      setLens(buildConvexLensMap(w, h, computedRadius, bezel));
    };

    updateMap();
    const ro = new ResizeObserver(updateMap);
    ro.observe(el);
    return () => ro.disconnect();
  }, [desktopRefraction, variant]);

  // Smooth scroll- & pointer-reactive Fresnel specular angle (zero React re-renders)
  useEffect(() => {
    const el = rootRef.current;
    if (!el || typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let targetAngle = 132;
    let currentAngle = 132;
    let targetSheenX = 50;
    let currentSheenX = 50;
    let rafId: number | null = null;
    let pointerActive = false;
    let lastScrollY = window.scrollY;

    const tick = () => {
      const diffA = targetAngle - currentAngle;
      const diffX = targetSheenX - currentSheenX;

      if (Math.abs(diffA) > 0.08 || Math.abs(diffX) > 0.08) {
        currentAngle += diffA * 0.14;
        currentSheenX += diffX * 0.14;
        el.style.setProperty("--lg-angle", `${currentAngle.toFixed(1)}deg`);
        el.style.setProperty("--lg-sheen-x", `${currentSheenX.toFixed(1)}%`);
        rafId = window.requestAnimationFrame(tick);
      } else {
        currentAngle = targetAngle;
        currentSheenX = targetSheenX;
        el.style.setProperty("--lg-angle", `${currentAngle.toFixed(1)}deg`);
        el.style.setProperty("--lg-sheen-x", `${currentSheenX.toFixed(1)}%`);
        rafId = null;
      }
    };

    const schedule = () => {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const onScroll = () => {
      if (pointerActive) return;
      const y = window.scrollY;
      const delta = Math.max(-45, Math.min(45, y - lastScrollY));
      lastScrollY = y;
      // Gentle continuous rotation as page scrolls + subtle velocity tilt
      targetAngle = 128 + ((y * 0.16) % 360) + delta * 0.35;
      targetSheenX = 50 + Math.sin(y * 0.008) * 26;
      schedule();
    };

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dist = Math.hypot(e.clientX - cx, e.clientY - cy);

      if (dist < Math.max(rect.width, 260)) {
        pointerActive = true;
        const rad = Math.atan2(e.clientY - cy, e.clientX - cx);
        targetAngle = (rad * 180) / Math.PI + 90;
        const relX = ((e.clientX - rect.left) / Math.max(rect.width, 1)) * 100;
        targetSheenX = Math.max(12, Math.min(88, relX));
        schedule();
      } else if (pointerActive) {
        pointerActive = false;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointermove", onPointerMove);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const isPill = variant === "pill";

  return (
    <div
      ref={rootRef}
      className={`relative isolate overflow-hidden ${className}`}
      style={{
        ["--lg-angle" as string]: "132deg",
        ["--lg-sheen-x" as string]: "50%",
        boxShadow: isPill
          ? elevated
            ? "0 18px 44px -10px rgba(0, 0, 0, 0.9), 0 4px 14px -2px rgba(0, 0, 0, 0.65)"
            : "0 14px 36px -10px rgba(0, 0, 0, 0.85), 0 3px 10px -2px rgba(0, 0, 0, 0.55)"
          : "0 32px 90px -20px rgba(0, 0, 0, 0.95), 0 8px 24px -6px rgba(0, 0, 0, 0.7)",
        ...style,
      }}
      {...rest}
    >
      {/* Progressive Desktop Chromium SVG convex refraction + R/G/B micro-dispersion */}
      {desktopRefraction && lens && (
        <svg
          aria-hidden="true"
          focusable="false"
          className="pointer-events-none absolute h-0 w-0"
        >
          <filter
            id={filterId}
            x="0"
            y="0"
            width={lens.width}
            height={lens.height}
            filterUnits="userSpaceOnUse"
            colorInterpolationFilters="sRGB"
          >
            <feImage
              href={lens.href}
              x="0"
              y="0"
              width={lens.width}
              height={lens.height}
              preserveAspectRatio="none"
              result="lensMap"
            />
            {/* Red channel refraction */}
            <feDisplacementMap
              in="SourceGraphic"
              in2="lensMap"
              scale={lens.scale * 1.06}
              xChannelSelector="R"
              yChannelSelector="G"
              result="dispR"
            />
            <feColorMatrix
              in="dispR"
              type="matrix"
              values="1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0"
              result="rOut"
            />
            {/* Green channel refraction */}
            <feDisplacementMap
              in="SourceGraphic"
              in2="lensMap"
              scale={lens.scale}
              xChannelSelector="R"
              yChannelSelector="G"
              result="dispG"
            />
            <feColorMatrix
              in="dispG"
              type="matrix"
              values="0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0"
              result="gOut"
            />
            {/* Blue channel refraction */}
            <feDisplacementMap
              in="SourceGraphic"
              in2="lensMap"
              scale={lens.scale * 0.94}
              xChannelSelector="R"
              yChannelSelector="G"
              result="dispB"
            />
            <feColorMatrix
              in="dispB"
              type="matrix"
              values="0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0"
              result="bOut"
            />
            <feBlend in="rOut" in2="gOut" mode="screen" result="rgOut" />
            <feBlend in="rgOut" in2="bOut" mode="screen" />
          </filter>
        </svg>
      )}

      {/* Layer 1: Universal Clear Crystal Rim Backdrop (100% GPU-safe on Android, iOS, Desktop) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          backdropFilter: isPill
            ? "blur(6px) saturate(235%) brightness(1.16)"
            : "blur(14px) saturate(200%) brightness(1.08)",
          WebkitBackdropFilter: isPill
            ? "blur(6px) saturate(235%) brightness(1.16)"
            : "blur(14px) saturate(200%) brightness(1.08)",
          background: isPill
            ? "linear-gradient(180deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.03) 45%, rgba(255,255,255,0.07) 100%)"
            : "rgba(255,255,255,0.04)",
        }}
      />

      {/* Layer 1b: Desktop Chromium True Optical Bezel Refraction Overlay */}
      {desktopRefraction && lens && (
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{
            backdropFilter: `url(#${filterId}) saturate(210%)`,
            WebkitBackdropFilter: `url(#${filterId}) saturate(210%)`,
          }}
        />
      )}

      {/* Layer 2: Feathered Smoked Obsidian Core — leaves outer ~3.5px crystal rim clear while guaranteeing white-on-white text contrast */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute"
        style={{
          inset: isPill ? "3.5px" : "2.5px",
          borderRadius: isPill ? "9999px" : "13.5px",
          backdropFilter: "blur(16px) saturate(185%)",
          WebkitBackdropFilter: "blur(16px) saturate(185%)",
          background: isPill
            ? elevated
              ? "linear-gradient(180deg, rgba(16, 16, 20, 0.80) 0%, rgba(8, 8, 11, 0.88) 100%)"
              : "linear-gradient(180deg, rgba(15, 15, 19, 0.72) 0%, rgba(8, 8, 11, 0.82) 100%)"
            : "linear-gradient(180deg, rgba(16, 16, 20, 0.84) 0%, rgba(9, 9, 12, 0.91) 100%)",
          boxShadow: isPill
            ? "0 0 6px 2px rgba(8, 8, 11, 0.45), inset 0 1px 0.5px rgba(255, 255, 255, 0.12)"
            : "0 0 8px 2px rgba(8, 8, 11, 0.5), inset 0 1px 0.5px rgba(255, 255, 255, 0.1)",
        }}
      />

      {/* Layer 3: Inner 3D Meniscus Volume & Curved Top Liquid Sheen */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          background: isPill
            ? "radial-gradient(85% 90% at var(--lg-sheen-x, 50%) -10%, rgba(255, 255, 255, 0.22) 0%, rgba(255, 255, 255, 0.05) 45%, transparent 75%)"
            : "radial-gradient(90% 55% at var(--lg-sheen-x, 50%) -15%, rgba(255, 255, 255, 0.14) 0%, transparent 70%)",
          boxShadow: isPill
            ? "inset 0 1.5px 1px rgba(255, 255, 255, 0.38), inset 0 -1.5px 1.5px rgba(255, 255, 255, 0.16), inset 0 -3px 6px rgba(0, 0, 0, 0.45)"
            : "inset 0 1px 1px rgba(255, 255, 255, 0.32), inset 0 -1px 1px rgba(255, 255, 255, 0.1)",
        }}
      />

      {/* Layer 4: Dual-Lobe Conic Fresnel Specular Rim (rotates smoothly on scroll & pointer move) */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit]"
        style={{
          padding: isPill ? "1.2px" : "1px",
          background: elevated
            ? "conic-gradient(from var(--lg-angle, 132deg) at 50% 50%, rgba(255,255,255,0.82) 0deg, rgba(255,255,255,0.16) 58deg, rgba(255,255,255,0.06) 118deg, rgba(255,255,255,0.52) 180deg, rgba(255,255,255,0.14) 238deg, rgba(255,255,255,0.06) 302deg, rgba(255,255,255,0.82) 360deg)"
            : "conic-gradient(from var(--lg-angle, 132deg) at 50% 50%, rgba(255,255,255,0.68) 0deg, rgba(255,255,255,0.14) 55deg, rgba(255,255,255,0.05) 118deg, rgba(255,255,255,0.42) 180deg, rgba(255,255,255,0.12) 238deg, rgba(255,255,255,0.05) 302deg, rgba(255,255,255,0.68) 360deg)",
          mask: "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          maskComposite: "exclude",
          WebkitMask:
            "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
          WebkitMaskComposite: "xor",
        }}
      />

      {/* Layer 5: Interactive Content */}
      <div className={`relative z-10 ${contentClassName}`}>{children}</div>
    </div>
  );
}
