"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconClose, IconMenu } from "@/components/icons";
import { BuildingLine } from "@/components/ui/BuildingLine";
import { Logo } from "@/components/ui/Logo";
import type { NavItem } from "@/content/types";

const roundButton =
  "grid size-12 place-items-center rounded-full bg-white/10 text-white ring-1 ring-inset ring-white/25 backdrop-blur-md transition-[scale] active:scale-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400";

export function MobileNav({ siteName, items }: { siteName: string; items: NavItem[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const close = () => ref.current?.close();

  return (
    <div className="md:hidden">
      <button type="button" aria-haspopup="dialog" aria-label="Buka menu" onClick={() => ref.current?.showModal()} className={roundButton}>
        <IconMenu className="size-5" />
      </button>
      <dialog ref={ref} aria-label="Menu utama" className="menu m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-night px-5 pt-5 text-white">
        <div className="flex items-center justify-between">
          <Link href="/" aria-label={siteName} onClick={close}>
            <Logo className="h-10" />
          </Link>
          <button type="button" aria-label="Tutup menu" onClick={close} className={roundButton}>
            <IconClose className="size-5" />
          </button>
        </div>
        <ul className="mt-12 flex flex-col gap-2">
          {items.map((item, i) => (
            <li key={item.href} style={{ "--i": i } as React.CSSProperties}>
              <Link
                href={item.href}
                aria-current={pathname === item.href ? "page" : undefined}
                onClick={close}
                className={`block py-1.5 text-[2.75rem] leading-none font-extralight tracking-[-0.04em] aria-[current=page]:font-extrabold ${item.highlight ? "text-gold-400" : ""}`}
              >
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
        <div className="absolute inset-x-5 bottom-0">
          <BuildingLine className="text-gold-400/25" />
        </div>
      </dialog>
    </div>
  );
}
