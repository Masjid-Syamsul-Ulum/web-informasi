import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { advisoryBoards, divisions, structureInfo } from "@/content/about";
import { OrgChart } from "./_components/OrgChart";

export const metadata: Metadata = {
  title: "Struktur Kepengurusan",
  description:
    "Struktur Kepengurusan Dewan Kemakmuran Masjid (DKM) Syamsul 'Ulum Telkom University Bandung Periode 2026–2029.",
};

export default function StructurePage() {
  return (
    <>
      <Section tone="green" pattern="star" fade="center">
        <div className="max-w-3xl">
          <SectionHeading
            level={1}
            title="Struktur Kepengurusan"
            titleLight={`DKM ${structureInfo.period}.`}
            description={structureInfo.title}
          />
          <div className="mt-8 flex flex-wrap gap-3">
            <Button href="/tentang" variant="light">
              Profil &amp; Visi Misi
            </Button>
            <Button href="/tentang/sejarah" variant="gold">
              Sejarah Masjid
            </Button>
          </div>
        </div>
      </Section>

      <Section tone="cream" pattern="roster" fade="right">
        <SectionHeading
          title="Bagan Organisasi"
          titleLight="DKM Syamsul 'Ulum."
          description="Klik Dewan Pembina, Dewan Pengawas, Ketua DKM, divisi, atau salah satu unit di bawah untuk melihat rincian pengurusnya."
        />

        <div className="mt-12">
          <OrgChart
            period={structureInfo.period}
            decreeNumber={structureInfo.decreeNumber}
            decreeDate={structureInfo.decreeDate}
            decreeLocation={structureInfo.decreeLocation}
            executiveChair={structureInfo.executiveChair}
            advisoryBoards={advisoryBoards}
            divisions={divisions}
          />
        </div>

        <p className="mt-10 text-center text-xs leading-relaxed text-ink/65">
          <span className="font-semibold text-brand-900">{structureInfo.decreeTitle}</span>{" "}
          · Nomor: <span className="tabular-nums">{structureInfo.decreeNumber}</span> ·
          Ditetapkan di {structureInfo.decreeLocation}, {structureInfo.decreeDate}
        </p>

        <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-8">
          <TextLink href="/tentang">Kembali ke Profil Masjid</TextLink>
          <Button href="/tentang/sejarah">Baca Sejarah Masjid</Button>
        </div>
      </Section>
    </>
  );
}
