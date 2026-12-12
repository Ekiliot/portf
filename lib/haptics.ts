/**
 * Native-feeling tactile feedback for touch devices.
 * - Android / Chromium: Vibration API (short, crisp pulses).
 * - iOS 18+ Safari: toggling a hidden `<input type="checkbox" switch>` triggers the system haptic tick.
 * Desktop (fine pointer) is ignored entirely.
 */

export type HapticKind = "light" | "medium" | "success";

const PATTERNS: Record<HapticKind, number | number[]> = {
  light: 8,
  medium: 14,
  success: [10, 45, 16],
};

let iosLabel: HTMLLabelElement | null = null;

function isTouchDevice(): boolean {
  if (typeof window === "undefined") return false;
  return window.matchMedia?.("(pointer: coarse)").matches ?? false;
}

function iosTick() {
  if (typeof document === "undefined") return;
  if (!iosLabel) {
    const label = document.createElement("label");
    label.setAttribute("aria-hidden", "true");
    label.style.cssText =
      "position:fixed;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none;left:-9999px;top:0;";
    const input = document.createElement("input");
    input.type = "checkbox";
    input.setAttribute("switch", "");
    input.tabIndex = -1;
    label.appendChild(input);
    document.body.appendChild(label);
    iosLabel = label;
  }
  iosLabel.click();
}

export function haptic(kind: HapticKind = "light") {
  if (!isTouchDevice()) return;
  try {
    if (typeof navigator !== "undefined" && "vibrate" in navigator) {
      navigator.vibrate(PATTERNS[kind]);
      return;
    }
    iosTick();
    if (kind === "success") {
      setTimeout(iosTick, 70);
    }
  } catch {
    // Haptics are a progressive enhancement — never break interactions
  }
}
