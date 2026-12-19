import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { apps } from "@/content/apps";
import { navigation } from "@/content/navigation";
import { site } from "@/content/site";
import { SmoothScroll } from "./_components/SmoothScroll";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    template: `%s | ${site.name}`,
    default: site.name,
  },
  description: site.description,
  openGraph: { siteName: site.name, locale: "id_ID", type: "website" },
  twitter: { card: "summary_large_image" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className={`${jakarta.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-cream font-sans text-ink">
        <SmoothScroll />
        <SiteHeader siteName={site.name} items={navigation} />
        <main className="flex-1 [&>section:first-child:not([data-hero])]:pt-36 sm:[&>section:first-child:not([data-hero])]:pt-44">{children}</main>
        <SiteFooter site={site} navigation={navigation} apps={apps} />
      </body>
    </html>
  );
}
