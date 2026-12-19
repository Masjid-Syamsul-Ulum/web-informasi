"use client";

import { ReactLenis } from "lenis/react";

export function SmoothScroll() {
  return <ReactLenis root options={{ lerp: 0.07, wheelMultiplier: 0.8 }} />;
}
