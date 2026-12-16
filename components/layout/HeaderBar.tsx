"use client";

import { usePathname } from "next/navigation";

// Hanya beranda yang diawali foto penuh, jadi hanya di sana header mulai transparan (lihat globals.css).
export function HeaderBar({ children }: { children: React.ReactNode }) {
  const overPhoto = usePathname() === "/";

  return (
    <div data-over-photo={overPhoto || undefined} className="header-bar relative mx-auto flex h-16 max-w-[60rem] items-center justify-between pr-2 pl-6">
      <span aria-hidden className="header-surface absolute inset-0 -z-10 rounded-full bg-brand-950/90 ring-1 ring-white/10 backdrop-blur-xl" />
      {children}
    </div>
  );
}
