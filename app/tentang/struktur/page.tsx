import type { Metadata } from "next";
import Image from "next/image";
import { IconCalendar, IconLocation } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { InfoRow } from "@/components/ui/InfoRow";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { advisoryBoards, divisions, structureInfo } from "@/content/about";

export const metadata: Metadata = {
  title: "Struktur Kepengurusan",
  description:
    "Struktur Kepengurusan Dewan Kemakmuran Masjid (DKM) Syamsul 'Ulum Telkom University Bandung Periode 2026–2029.",
};

export default function StructurePage() {
  return (
    <>
      <Section tone="green" pattern="star" fade="center">
        <div className="grid items-end gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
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

          <div className="rounded-card bg-white/10 p-6 ring-1 ring-white/15">
            <p className="text-xs font-semibold tracking-wider text-gold-400 uppercase">
              Dasar Penetapan
            </p>
            <p className="mt-2 text-lg font-bold text-white">{structureInfo.decreeTitle}</p>
            <p className="mt-3 font-mono text-sm tabular-nums text-gold-400">
              NOMOR: {structureInfo.decreeNumber}
            </p>
            <div className="mt-5 flex flex-col gap-2 border-t border-white/15 pt-4 text-sm text-white/85">
              <InfoRow icon={IconLocation}>Ditetapkan di: {structureInfo.decreeLocation}</InfoRow>
              <InfoRow icon={IconCalendar}>Pada tanggal: {structureInfo.decreeDate}</InfoRow>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <SectionHeading
          title="Dewan Pembina"
          titleLight="dan Dewan Pengawas."
          description="Susunan Dewan Pembina dan Dewan Pengawas DKM Syamsul 'Ulum Periode 2026–2029."
        />

        <div className="mt-12 grid gap-8 lg:grid-cols-2">
          {advisoryBoards.map((board) => (
            <Card key={board.title} tone="cream" className="flex flex-col justify-between">
              <div>
                <div className="flex items-baseline justify-between gap-4 border-b border-ink/10 pb-4">
                  <h2 className="text-2xl font-extrabold text-brand-900">{board.title}</h2>
                  <span className="text-xs font-semibold tabular-nums text-brand-700">
                    {board.members.length + 2} Pengurus
                  </span>
                </div>

                <div className="mt-5 grid gap-5 border-b border-ink/10 pb-6 sm:grid-cols-2">
                  <div className="flex items-center gap-3.5">
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl bg-brand-100">
                      <Image
                        src={board.chairPhoto.src}
                        alt={board.chairPhoto.alt}
                        fill
                        sizes="64px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-brand-700">Ketua {board.title}</p>
                      <p className="mt-0.5 text-sm font-bold leading-snug text-brand-900">
                        {board.chair}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3.5">
                    <div className="relative size-16 shrink-0 overflow-hidden rounded-2xl bg-brand-100">
                      <Image
                        src={board.secretaryPhoto.src}
                        alt={board.secretaryPhoto.alt}
                        fill
                        sizes="64px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-brand-700">
                        Sekretaris {board.title}
                      </p>
                      <p className="mt-0.5 text-sm font-bold leading-snug text-brand-900">
                        {board.secretary}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <p className="text-xs font-semibold tracking-wider text-ink/55 uppercase">
                    Anggota {board.title}
                  </p>
                  <ol className="mt-3 grid gap-2 text-sm text-ink/85 sm:grid-cols-2">
                    {board.members.map((member, i) => (
                      <li key={member} className="flex items-baseline gap-2">
                        <span className="font-mono text-xs font-semibold tabular-nums text-brand-700">
                          {i + 1}.
                        </span>
                        <span>{member}</span>
                      </li>
                    ))}
                  </ol>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="mint" pattern="arches" fade="bottom">
        <SectionHeading
          title="Pengurus Harian"
          titleLight="dan Divisi."
          description="Ketua DKM Syamsul Ulum beserta lima divisi dan seluruh unit pelaksana."
        />

        <div className="mt-10">
          <Card tone="green" pattern="star">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-center">
              <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
                <div className="relative size-28 shrink-0 overflow-hidden rounded-3xl bg-white/10 ring-2 ring-gold-400/60">
                  <Image
                    src={structureInfo.executiveChair.photo.src}
                    alt={structureInfo.executiveChair.photo.alt}
                    fill
                    sizes="112px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold tracking-wider text-gold-400 uppercase">
                    Pengurus Harian
                  </p>
                  <p className="mt-2 text-sm text-white/75">{structureInfo.executiveChair.role}</p>
                  <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                    {structureInfo.executiveChair.name}
                  </h2>
                </div>
              </div>
              <div className="flex flex-col gap-2 text-sm">
                <InfoRow icon={IconCalendar}>{structureInfo.period}</InfoRow>
                <InfoRow icon={IconLocation}>
                  {structureInfo.decreeLocation}, {structureInfo.decreeDate}
                </InfoRow>
              </div>
            </div>
          </Card>
        </div>

        <div className="mt-16 space-y-16">
          {divisions.map((division, divIdx) => (
            <div key={division.name} className="border-t border-brand-900/15 pt-10">
              <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
                <div className="flex items-start gap-4">
                  <span className="shape-window grid h-14 w-12 shrink-0 place-items-end justify-center bg-brand-900 pb-2 text-base font-extrabold tabular-nums text-gold-400">
                    {divIdx + 1}
                  </span>
                  <div>
                    <p className="text-xs font-semibold tracking-wider text-brand-700 uppercase">
                      Divisi Pengurus Harian · {division.units.length} Unit
                    </p>
                    <h3 className="mt-0.5 text-2xl font-extrabold tracking-tight text-brand-900 sm:text-3xl">
                      {division.name}
                    </h3>
                  </div>
                </div>
                <div className="flex items-center gap-3.5">
                  <div className="relative size-14 shrink-0 overflow-hidden rounded-2xl bg-white ring-1 ring-brand-900/10">
                    <Image
                      src={division.chairPhoto.src}
                      alt={division.chairPhoto.alt}
                      fill
                      sizes="56px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="text-xs text-brand-900/65">Ketua Divisi</p>
                    <p className="font-bold text-brand-900">{division.chair}</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
                {division.units.map((unit) => (
                  <Card key={unit.name} tone="white" className="flex flex-col justify-between p-6">
                    <div>
                      <h4 className="text-lg font-bold leading-snug text-brand-900">
                        {unit.name}
                      </h4>

                      {unit.note && (
                        <p className="mt-3 inline-flex rounded-full bg-cream px-3 py-1 text-xs font-semibold text-brand-900">
                          {unit.note}
                        </p>
                      )}

                      {unit.chair && (
                        <div className="mt-4 space-y-1.5 text-sm">
                          <p>
                            <span className="font-semibold text-brand-700">Ketua: </span>
                            <span className="font-medium text-ink">{unit.chair}</span>
                          </p>
                          {unit.viceChairs &&
                            unit.viceChairs.map((vc, vcIdx) => (
                              <p key={vc}>
                                <span className="font-semibold text-brand-700">
                                  {unit.viceChairs && unit.viceChairs.length > 1
                                    ? `Wakil ${vcIdx + 1}: `
                                    : "Wakil: "}
                                </span>
                                <span className="font-medium text-ink">{vc}</span>
                              </p>
                            ))}
                          {unit.secretary && (
                            <p>
                              <span className="font-semibold text-brand-700">
                                Sekretaris:{" "}
                              </span>
                              <span className="font-medium text-ink">{unit.secretary}</span>
                            </p>
                          )}
                        </div>
                      )}

                      {unit.members && unit.members.length > 0 && (
                        <div className="mt-4 border-t border-ink/10 pt-3.5">
                          <p className="text-xs font-semibold tabular-nums text-ink/55">
                            Anggota ({unit.members.length})
                          </p>
                          <ol className="mt-2 space-y-1 text-sm text-ink/80">
                            {unit.members.map((member, mIdx) => (
                              <li key={member} className="flex items-baseline gap-2">
                                <span className="font-mono text-xs tabular-nums text-brand-700">
                                  {mIdx + 1}.
                                </span>
                                <span>{member}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-4 border-t border-brand-900/15 pt-8">
          <TextLink href="/tentang">Kembali ke Profil Masjid</TextLink>
          <Button href="/tentang/sejarah">Baca Sejarah Masjid</Button>
        </div>
      </Section>
    </>
  );
}
