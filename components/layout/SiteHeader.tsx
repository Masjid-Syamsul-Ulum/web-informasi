import Link from "next/link";
import type { NavItem } from "@/content/types";
import { Button } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { HeaderBar } from "./HeaderBar";
import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";

type SiteHeaderProps = {
  siteName: string;
  items: NavItem[];
};

// Di atas foto hero, header melebar dan transparan. Begitu digulir, ia merapat menjadi bidang hijau (lihat globals.css).
export function SiteHeader({ siteName, items }: SiteHeaderProps) {
  const links = items.filter((item) => !item.highlight);
  const highlight = items.find((item) => item.highlight);

  return (
    <header className="fixed inset-x-0 top-0 z-40 px-3 pt-3 text-white sm:px-6 sm:pt-4">
      <HeaderBar>
        <Link href="/" aria-label={siteName} className="rounded-lg transition-opacity hover:opacity-75 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400">
          <Logo className="h-10" />
        </Link>
        <nav aria-label="Menu utama" className="absolute left-1/2 hidden -translate-x-1/2 md:block">
          <NavLinks items={links} />
        </nav>
        {highlight && (
          <Button href={highlight.href} variant="gold" className="max-md:hidden">
            {highlight.label}
          </Button>
        )}
        <MobileNav siteName={siteName} items={items} />
      </HeaderBar>
    </header>
  );
}
