import type { Metadata } from "next";
import Image from "next/image";
import { IconCalendar, IconLocation, IconStar } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { InfoRow } from "@/components/ui/InfoRow";
import { Pill } from "@/components/ui/Pill";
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
            <Pill icon={IconStar} tone="dark">
              {structureInfo.period}
            </Pill>
            <div className="mt-6">
              <SectionHeading
                level={1}
                title="Struktur Kepengurusan"
                titleLight="DKM Syamsul 'Ulum."
                description={structureInfo.title}
              />
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/tentang" variant="light">
                Profil &amp; Visi Misi
              </Button>
              <Button href="/tentang/sejarah" variant="gold">
                Sejarah Masjid
              </Button>
            </div>
          </div>

          <div className="rounded-card bg-white/10 p-6 ring-1 ring-white/15 backdrop-blur-xs">
            <p className="text-xs font-semibold uppercase tracking-wider text-gold-400">
              Dasar Penetapan
            </p>
            <p className="mt-2 text-lg font-bold text-white">{structureInfo.decreeTitle}</p>
            <p className="mt-3 font-mono text-sm text-gold-400">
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

        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          {advisoryBoards.map((board) => (
            <Card key={board.title} tone="cream">
              <div className="flex items-center justify-between gap-4 border-b border-ink/10 pb-4">
                <h2 className="text-2xl font-extrabold text-brand-900">{board.title}</h2>
                <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-900">
                  {board.members.length + 2} Pengurus
                </span>
              </div>

              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <div className="flex items-center gap-4 rounded-2xl bg-white p-4">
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
                <div className="flex items-center gap-4 rounded-2xl bg-white p-4">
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
                <p className="text-xs font-semibold uppercase tracking-wider text-ink/55">
                  Anggota {board.title}
                </p>
                <ol className="mt-3 grid gap-2 text-sm text-ink/85 sm:grid-cols-2">
                  {board.members.map((member, i) => (
                    <li key={member} className="flex items-baseline gap-2">
                      <span className="font-mono text-xs font-semibold text-brand-700">
                        {i + 1}.
                      </span>
                      <span>{member}</span>
                    </li>
                  ))}
                </ol>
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
                  <Pill icon={IconStar} tone="dark">
                    Pengurus Harian
                  </Pill>
                  <p className="mt-4 text-sm text-white/75">{structureInfo.executiveChair.role}</p>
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

        <div className="mt-8 space-y-8">
          {divisions.map((division, divIdx) => (
            <Card key={division.name} tone="white">
              <div className="flex flex-col justify-between gap-4 border-b border-ink/10 pb-5 md:flex-row md:items-center">
                <div className="flex items-start gap-4">
                  <span className="shape-window grid h-14 w-12 shrink-0 place-items-end justify-center bg-brand-900 pb-2 text-base font-extrabold text-gold-400">
                    {divIdx + 1}
                  </span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-brand-700">
                      Divisi Pengurus Harian
                    </p>
                    <h3 className="text-xl font-extrabold text-brand-900 sm:text-2xl">
                      {division.name}
                    </h3>
                  </div>
                </div>
                <div className="flex items-center gap-3.5 rounded-2xl bg-cream px-4 py-3">
                  <div className="relative size-14 shrink-0 overflow-hidden rounded-xl bg-brand-100">
                    <Image
                      src={division.chairPhoto.src}
                      alt={division.chairPhoto.alt}
                      fill
                      sizes="56px"
                      className="object-cover object-top"
                    />
                  </div>
                  <div>
                    <p className="text-xs text-ink/60">Ketua Divisi</p>
                    <p className="font-bold text-brand-900">{division.chair}</p>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {division.units.map((unit) => (
                  <div
                    key={unit.name}
                    className="flex flex-col justify-between rounded-3xl bg-cream p-5 ring-1 ring-ink/[0.05]"
                  >
                    <div>
                      <h4 className="font-bold text-brand-900">{unit.name}</h4>

                      {unit.note && (
                        <p className="mt-3 inline-flex rounded-full bg-white px-3 py-1 text-xs font-semibold text-brand-900">
                          {unit.note}
                        </p>
                      )}

                      {unit.chair && (
                        <div className="mt-3 space-y-1.5 text-sm">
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
                        <div className="mt-4 border-t border-ink/10 pt-3">
                          <p className="text-xs font-semibold text-ink/55">
                            Anggota ({unit.members.length})
                          </p>
                          <ol className="mt-2 space-y-1 text-sm text-ink/80">
                            {unit.members.map((member, mIdx) => (
                              <li key={member} className="flex items-baseline gap-2">
                                <span className="font-mono text-xs text-brand-700">
                                  {mIdx + 1}.
                                </span>
                                <span>{member}</span>
                              </li>
                            ))}
                          </ol>
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-brand-900/10 pt-8">
          <TextLink href="/tentang">Kembali ke Profil Masjid</TextLink>
          <Button href="/tentang/sejarah">Baca Sejarah Masjid</Button>
        </div>
      </Section>
    </>
  );
}
