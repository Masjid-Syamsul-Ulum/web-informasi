"use client";

import { useRef } from "react";
import { IconArrowRight } from "@/components/icons";
import { IconButton } from "./IconButton";

/**
 * Deret yang digeser ke samping sampai ke tepi layar, dengan tombol panah untuk mouse.
 * Pakai untuk: orang, kabar, atau program yang lebih dari empat. Lebar item diatur di itemnya, misalnya `w-64`.
 */
export function Rail({ label, children }: { label: string; children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const slide = (direction: 1 | -1) => ref.current?.scrollBy({ left: direction * ref.current.clientWidth * 0.6, behavior: "smooth" });

  return (
    <div>
      <div ref={ref} role="region" aria-label={label} tabIndex={0} className="rail focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-gold-400">
        {children}
      </div>
      <div className="mt-8 flex gap-3 max-sm:hidden">
        <IconButton label="Geser ke kiri" icon={IconArrowRight} iconClassName="rotate-180" onClick={() => slide(-1)} />
        <IconButton label="Geser ke kanan" icon={IconArrowRight} onClick={() => slide(1)} />
      </div>
    </div>
  );
}
