import Link from "next/link";
import type { NavItem } from "@/content/types";
import { IconDonation } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";

type SiteHeaderProps = {
  siteName: string;
  items: NavItem[];
};

// Di halaman yang dibuka dengan foto penuh (data-hero), header melebar dan transparan. Begitu digulir, ia merapat menjadi bidang hijau (lihat globals.css).
export function SiteHeader({ siteName, items }: SiteHeaderProps) {
  const links = items.filter((item) => !item.highlight);
  const highlight = items.find((item) => item.highlight);

  return (
    <header data-dark className="fixed inset-x-0 top-0 z-40 px-3 pt-3 text-white sm:px-6 sm:pt-4">
      <div className="header-bar relative mx-auto flex h-16 max-w-[60rem] items-center justify-between pr-2 pl-6">
        <span aria-hidden className="header-surface absolute inset-0 -z-10 rounded-bar bg-brand-950/90 ring-1 ring-white/10 backdrop-blur-xl" />
        <Link href="/" aria-label={siteName} className="rounded-lg transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400">
          <Logo className="h-10" />
        </Link>
        <nav aria-label="Menu utama" className="absolute left-1/2 hidden -translate-x-1/2 md:block">
          <NavLinks items={links} />
        </nav>
        {highlight && (
          <Button href={highlight.href} variant="gold" size="sm" icon={IconDonation} className="max-md:hidden">
            {highlight.label}
          </Button>
        )}
        <MobileNav siteName={siteName} items={items} />
      </div>
    </header>
  );
}
