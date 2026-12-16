"use client";

import { useEffect } from "react";

// Adegan beranda baru terlihat di titik gulir tertentu. Saat tautan di dalamnya mendapat fokus lewat keyboard,
// halaman dibawa ke titik itu supaya yang difokuskan benar-benar terlihat.
export function SceneFocus() {
  useEffect(() => {
    const onFocus = ({ target }: FocusEvent) => {
      if (!(target instanceof HTMLElement) || !target.matches(":focus-visible")) return;
      target.closest("[data-scene]")?.querySelector(".scene-anchor")?.scrollIntoView({ behavior: "instant" });
    };
    document.addEventListener("focusin", onFocus);
    return () => document.removeEventListener("focusin", onFocus);
  }, []);

  return null;
}
