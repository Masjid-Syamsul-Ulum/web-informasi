import type { Metadata } from "next";
import Image from "next/image";
import { IconCalendar, IconCommunity, IconMosque, IconStar } from "@/components/icons";
import { ArchFrame } from "@/components/ui/ArchFrame";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { LogoStrip } from "@/components/ui/LogoStrip";
import { Pill } from "@/components/ui/Pill";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import {
  autonomousBodies,
  profileContent,
  structureInfo,
  visionMissionContent,
  wajihahLogos,
} from "@/content/about";

export const metadata: Metadata = {
  title: "Tentang",
  description:
    "Profil, visi, misi, fungsi, nilai-nilai, dan badan semi otonom Masjid Syamsul 'Ulum Telkom University Bandung.",
};

export default function AboutPage() {
  return (
    <>
      <Section tone="green" pattern="star" fade="center">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <Pill icon={IconMosque} tone="dark">
              Profil Masjid
            </Pill>
            <div className="mt-6">
              <SectionHeading
                level={1}
                title="Masjid Syamsul 'Ulum"
                titleLight="Telkom University."
                description={profileContent.lead}
              />
            </div>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-white/80">
              {profileContent.capacitySummary}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/tentang/sejarah" variant="gold">
                Sejarah Masjid
              </Button>
              <Button href="/tentang/struktur" variant="light">
                Struktur Kepengurusan
              </Button>
            </div>
          </div>

          <div className="mx-auto w-full max-w-md">
            <ArchFrame shape="dome" accent className="aspect-[4/5]">
              <Image
                src="/images/msu-facade.jpg"
                alt="Fasad Masjid Syamsul Ulum Telkom University"
                fill
                priority
                sizes="(min-width: 1024px) 26rem, 90vw"
                className="object-cover"
              />
            </ArchFrame>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <SectionHeading
          title="Visi, Misi"
          titleLight="dan Fungsi."
          description={visionMissionContent.source}
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <Card tone="green" pattern="star" className="lg:col-span-5">
            <Pill icon={IconStar} tone="dark">
              Visi
            </Pill>
            <p className="mt-6 text-2xl leading-snug font-bold text-white">
              {visionMissionContent.vision}
            </p>
            <p className="mt-8 border-t border-white/15 pt-6 text-sm leading-relaxed text-white/75">
              {profileContent.commitment}
            </p>
          </Card>

          <Card tone="cream" className="lg:col-span-7">
            <p className="text-lg font-extrabold text-brand-900">Misi</p>
            <ol className="mt-4 space-y-4">
              {visionMissionContent.missions.map((mission, idx) => (
                <li key={mission} className="flex gap-4">
                  <span className="shape-window grid h-9 w-8 shrink-0 place-items-end justify-center bg-brand-900 pb-1 text-xs font-bold text-gold-400">
                    {idx + 1}
                  </span>
                  <p className="text-ink/80">{mission}</p>
                </li>
              ))}
            </ol>
          </Card>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          <Card tone="mint" pattern="arches" fade="bottom">
            <p className="text-lg font-extrabold text-brand-900">
              Fungsi DKM Syamsul &apos;Ulum
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {visionMissionContent.functions.map((fn) => (
                <li
                  key={fn}
                  className="rounded-2xl bg-white/80 px-4 py-3 text-sm font-semibold text-brand-900 ring-1 ring-brand-900/10"
                >
                  {fn}
                </li>
              ))}
            </ul>
          </Card>

          <Card tone="white">
            <p className="text-lg font-extrabold text-brand-900">
              Nilai-Nilai Masjid Syamsul &apos;Ulum
            </p>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {profileContent.values.map((val) => (
                <li
                  key={val}
                  className="rounded-2xl bg-cream px-4 py-3 text-sm font-medium text-ink"
                >
                  {val}
                </li>
              ))}
            </ul>
          </Card>
        </div>
      </Section>

      <Section tone="cream" pattern="roster" fade="right">
        <SectionHeading
          title="Kenali Lebih Dalam"
          titleLight="Sejarah & Kepengurusan."
          description="Baca perjalanan berdirinya Masjid Syamsul 'Ulum dan susunan lengkap pengurus DKM Periode 2026–2029 di halaman terpisah."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          <Card tone="white" className="flex flex-col justify-between">
            <div>
              <Pill icon={IconCalendar}>1993 – 1996</Pill>
              <h2 className="mt-6 text-2xl font-extrabold text-brand-900">
                Sejarah Masjid Syamsul &apos;Ulum
              </h2>
              <p className="mt-3 text-ink/75">
                Dari Musholla Ashabul Kahfi (1993), Panitia Pembangunan Masjid, pemancangan tiang pertama (1994), peresmian (1996), hingga daftar Ketua DKM dari masa ke masa.
              </p>
            </div>
            <div className="mt-8">
              <Button href="/tentang/sejarah">Buka halaman Sejarah</Button>
            </div>
          </Card>

          <Card tone="green" pattern="star" className="flex flex-col justify-between">
            <div>
              <Pill icon={IconStar} tone="dark">
                {structureInfo.period}
              </Pill>
              <h2 className="mt-6 text-2xl font-extrabold text-white">
                Struktur Kepengurusan DKM
              </h2>
              <p className="mt-3 text-white/80">
                Susunan Dewan Pembina, Dewan Pengawas, Ketua DKM, serta 5 divisi dan seluruh unit pelaksana berdasarkan SK Nomor {structureInfo.decreeNumber}.
              </p>
            </div>
            <div className="mt-8">
              <Button href="/tentang/struktur" variant="gold">
                Buka halaman Struktur
              </Button>
            </div>
          </Card>
        </div>
      </Section>

      <Section tone="white">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            title="Badan Semi Otonom"
            titleLight="Masjid Syamsul 'Ulum."
            description="Keberadaan unit-unit ini memperluas jangkauan pembinaan, mulai dari mahasiswa hingga masyarakat sekitar kampus."
          />
          <IconCommunity className="hidden size-12 text-brand-900 lg:block" />
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {autonomousBodies.map((body) => (
            <Card key={body.name} tone="cream" className="flex flex-col justify-between p-6">
              <div>
                {body.logo && (
                  <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-white p-2.5 ring-1 ring-ink/[0.06]">
                    <Image
                      src={body.logo.src}
                      alt={body.logo.alt}
                      width={body.logo.width}
                      height={body.logo.height}
                      className="max-h-9 w-auto object-contain"
                    />
                  </div>
                )}
                <h3 className="text-lg font-bold text-brand-900">{body.name}</h3>
                {body.description && (
                  <p className="mt-3 text-sm leading-relaxed text-ink/75">
                    {body.description}
                  </p>
                )}
              </div>
            </Card>
          ))}
        </div>

        <div className="mt-16 border-t border-ink/10 pt-12">
          <LogoStrip logos={wajihahLogos} />
        </div>
      </Section>
    </>
  );
}
