"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { NavItem } from "@/content/types";

// Cahaya kecil di bawah menu: diam di halaman aktif, lalu meluncur ke menu yang disentuh kursor.
export function NavLinks({ items }: { items: NavItem[] }) {
  const pathname = usePathname();

  return (
    <ul className="nav-glow flex items-center">
      {items.map((item) => {
        const active = item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
        return (
          <li key={item.href}>
            <Link
              href={item.href}
              aria-current={active ? "page" : undefined}
              className="block rounded-full px-4 py-2.5 text-[15px] font-medium text-white/85 transition-colors duration-300 hover:text-white focus-visible:outline-2 focus-visible:outline-gold-400 aria-[current=page]:text-white"
            >
              {item.label}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}
