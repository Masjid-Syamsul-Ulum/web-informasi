import { IconInstagram, IconWhatsapp } from "@/components/icons";
import type { AppLink, NavItem, SiteInfo } from "@/content/types";
import { BuildingLine } from "@/components/ui/BuildingLine";
import { Logo } from "@/components/ui/Logo";
import { TextLink } from "@/components/ui/TextLink";
import { WindowRow } from "@/components/ui/WindowRow";

type SiteFooterProps = {
  site: SiteInfo;
  navigation: NavItem[];
  apps: AppLink[];
};

const contactIcons = {
  instagram: IconInstagram,
  whatsapp: IconWhatsapp,
};

// Malam di MSU: garis gedung diterangi cahaya dari belakang. Di beranda menyambung dengan foto penutup.
export function SiteFooter({ site, navigation, apps }: SiteFooterProps) {
  return (
    <footer data-tone="green" className="relative text-white">
      <WindowRow className="absolute -top-6 text-night" />
      <div className="relative isolate overflow-hidden bg-night">
        <div aria-hidden className="absolute bottom-0 left-1/2 -z-10 h-[34rem] w-[min(100%,80rem)] -translate-x-1/2 bg-[radial-gradient(50%_100%_at_50%_100%,var(--color-gold-400),transparent)] opacity-25" />
        <div className="mx-auto grid max-w-[108rem] gap-x-10 gap-y-12 px-5 pt-20 sm:grid-cols-2 sm:px-12 lg:grid-cols-[1fr_minmax(0,40rem)_1fr] lg:pt-28">
          <div className="lg:pb-16">
            <Logo className="h-20" />
            <address className="mt-7 max-w-xs text-sm leading-relaxed text-white/65 not-italic">{site.address}</address>
          </div>

          <div className="flex flex-col gap-8 sm:items-end lg:order-last lg:pb-16">
            <ul className="flex flex-col gap-2.5 sm:items-end">
              {navigation.map((item) => (
                <li key={item.href}>
                  <TextLink href={item.href}>{item.label}</TextLink>
                </li>
              ))}
              {apps.map((app) => (
                <li key={app.url}>
                  <TextLink href={app.url}>{app.name}</TextLink>
                </li>
              ))}
            </ul>
            <ul className="flex gap-3">
              {site.contacts.map((contact) => {
                const Icon = contactIcons[contact.type];
                return (
                  <li key={contact.href}>
                    <a
                      href={contact.href}
                      aria-label={contact.label}
                      title={contact.label}
                      className="grid size-12 place-items-center rounded-full bg-white/10 transition-[background-color,color,translate] duration-300 ease-out hover:-translate-y-1 hover:bg-gold-400 hover:text-brand-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold-400"
                    >
                      <Icon className="size-5" />
                    </a>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="self-end sm:col-span-2 lg:col-span-1">
            <BuildingLine className="text-gold-400/55" />
          </div>
        </div>
      </div>
    </footer>
  );
}
