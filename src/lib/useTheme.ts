"use client";

import { useCallback, useEffect, useState } from "react";
import { applyTheme, clearStoredTheme, getStoredTheme, getSystemTheme, storeTheme, type Theme } from "./theme";

export type ThemePref = Theme | "system";

/** The theme choice set from the settings menu: an explicit light/dark, or
 * "system", which follows the device and keeps following it live. */
export function useTheme() {
  const [pref, setPrefState] = useState<ThemePref | null>(null);

  useEffect(() => {
    let stored: Theme | null = null;
    try {
      stored = getStoredTheme();
    } catch {}
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setPrefState(stored ?? "system");
  }, []);

  useEffect(() => {
    if (pref !== "system") return;
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => applyTheme(getSystemTheme());
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [pref]);

  const setPref = useCallback((next: ThemePref) => {
    setPrefState(next);
    try {
      if (next === "system") clearStoredTheme();
      else storeTheme(next);
    } catch {}
    applyTheme(next === "system" ? getSystemTheme() : next);
  }, []);

  return { pref, setPref };
}
