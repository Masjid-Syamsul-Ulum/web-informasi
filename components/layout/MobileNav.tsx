"use client";

import { useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IconClose, IconMenu } from "@/components/icons";
import { BuildingLine } from "@/components/ui/BuildingLine";
import { IconButton } from "@/components/ui/IconButton";
import { Logo } from "@/components/ui/Logo";
import type { NavItem } from "@/content/types";

export function MobileNav({ siteName, items }: { siteName: string; items: NavItem[] }) {
  const ref = useRef<HTMLDialogElement>(null);
  const pathname = usePathname();
  const close = () => ref.current?.close();

  return (
    <div className="md:hidden">
      <IconButton label="Buka menu" icon={IconMenu} aria-haspopup="dialog" onClick={() => ref.current?.showModal()} />
      <dialog ref={ref} data-dark aria-label="Menu utama" className="menu m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-night px-5 pt-5 text-white">
        <div className="flex items-center justify-between">
          <Link href="/" aria-label={siteName} onClick={close}>
            <Logo className="h-10" />
          </Link>
          <IconButton label="Tutup menu" icon={IconClose} iconClassName="scale-85" onClick={close} />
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
