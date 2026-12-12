/**
 * Cross-platform tactile haptics for mobile web:
 * 1. Android / Chromium: `navigator.vibrate()` with 22ms+ pulses (above actuator spin-up latency).
 * 2. iOS 18+ WebKit (Safari / Chrome / Telegram on iPhone): Apple blocks synthetic `.click()` haptics,
 *    so we mount a transparent `<label>` + `<input type="checkbox" switch>` overlay directly inside
 *    buttons and `[data-haptic]` targets so real finger taps (`isTrusted === true`) fire the Taptic Engine.
 */

export type HapticKind = "light" | "medium" | "success";

const PATTERNS: Record<HapticKind, number | number[]> = {
  light: 22,
  medium: 32,
  success: [20, 50, 28],
};

function isIOSWebKit(): boolean {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return false;
  }
  const ua = navigator.userAgent || "";
  const iOS =
    /iPad|iPhone|iPod/.test(ua) ||
    (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  const touchWithoutVibrate =
    navigator.maxTouchPoints > 0 && !("vibrate" in navigator);
  return iOS || touchWithoutVibrate;
}

export function haptic(kind: HapticKind = "light") {
  if (typeof navigator === "undefined") return;
  try {
    if (typeof navigator.vibrate === "function") {
      navigator.vibrate(PATTERNS[kind]);
    }
  } catch {
    // Progressive enhancement — never break UI interactions
  }
}

const HAPTIC_SELECTOR = "button, [data-haptic]";

function attachIOSSwitchOverlay(el: HTMLElement) {
  if (el.querySelector(":scope > [data-haptic-trigger]")) return;
  if (el.tagName === "A") return; // Never place label inside <a href> so link navigation isn't hijacked

  const label = document.createElement("label");
  label.setAttribute("data-haptic-trigger", "");
  label.setAttribute("aria-hidden", "true");
  Object.assign(label.style, {
    position: "absolute",
    inset: "0",
    zIndex: "30",
    cursor: "inherit",
    touchAction: "manipulation",
  });
  label.style.setProperty("-webkit-tap-highlight-color", "transparent");

  const input = document.createElement("input");
  input.type = "checkbox";
  input.setAttribute("switch", "");
  input.tabIndex = -1;
  Object.assign(input.style, {
    position: "absolute",
    width: "1px",
    height: "1px",
    margin: "0",
    opacity: "0",
    pointerEvents: "none",
    visibility: "hidden",
  });

  // Prevent the label's synthetic activation click on <input> from bubbling to React's onClick twice
  input.addEventListener("click", (e) => {
    e.stopPropagation();
  });

  label.appendChild(input);

  if (window.getComputedStyle(el).position === "static") {
    el.style.position = "relative";
  }

  el.insertAdjacentElement("beforeend", label);
}

/**
 * Automatically wires trusted iOS 18+ Taptic Engine overlays onto all `<button>` and `[data-haptic]`
 * elements (including modals/sheets mounted later). No-op on desktop and Android.
 */
export function initIOSHaptics(): () => void {
  if (!isIOSWebKit() || typeof document === "undefined") {
    return () => {};
  }

  const scan = (root: ParentNode = document) => {
    root.querySelectorAll<HTMLElement>(HAPTIC_SELECTOR).forEach((el) => {
      attachIOSSwitchOverlay(el);
    });
  };

  scan();

  const observer = new MutationObserver((mutations) => {
    for (const m of mutations) {
      m.addedNodes.forEach((node) => {
        if (!(node instanceof HTMLElement)) return;
        if (node.matches(HAPTIC_SELECTOR)) {
          attachIOSSwitchOverlay(node);
        }
        scan(node);
      });
    }
  });

  observer.observe(document.body, { childList: true, subtree: true });

  return () => observer.disconnect();
}
