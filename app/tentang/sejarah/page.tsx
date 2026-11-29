import type { Metadata } from "next";
import Image from "next/image";
import { IconCalendar, IconMosque } from "@/components/icons";
import { ArchFrame } from "@/components/ui/ArchFrame";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Pill } from "@/components/ui/Pill";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import { historyGallery, historyMilestones, pastChairmen } from "@/content/about";

export const metadata: Metadata = {
  title: "Sejarah",
  description:
    "Sejarah Masjid Syamsul 'Ulum Telkom University sejak 1993 hingga peresmian dan daftar Ketua DKM dari masa ke masa.",
};

export default function HistoryPage() {
  return (
    <>
      <Section tone="green" pattern="star" fade="center">
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <Pill icon={IconCalendar} tone="dark">
              Sejarah Masjid
            </Pill>
            <div className="mt-6">
              <SectionHeading
                level={1}
                title="Sejarah Masjid"
                titleLight="Syamsul 'Ulum Telkom University."
                description="Perjalanan berdirinya Masjid Syamsul 'Ulum dari Musholla Ashabul Kahfi pada tahun 1993 hingga diresmikan pada tahun 1996."
              />
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button href="/tentang" variant="light">
                Profil &amp; Visi Misi
              </Button>
              <Button href="/tentang/struktur" variant="gold">
                Struktur Kepengurusan
              </Button>
            </div>
          </div>

          <div className="mx-auto w-full max-w-md">
            <ArchFrame shape="window" accent className="aspect-[4/5]">
              <Image
                src="/images/msu-building.jpg"
                alt="Gedung Masjid Syamsul Ulum Telkom University"
                fill
                priority
                sizes="(min-width: 1024px) 26rem, 90vw"
                className="object-cover object-[62%_50%]"
              />
            </ArchFrame>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <SectionHeading
          title="Perjalanan Pendirian"
          titleLight="1993 – 1996."
          description="Empat tonggak sejarah pembangunan Masjid Syamsul 'Ulum di kampus Dayeuhkolot, Kabupaten Bandung."
        />

        <ol className="mt-14 space-y-8">
          {historyMilestones.map((milestone, idx) => (
            <li key={milestone.title}>
              <Card tone={idx % 2 === 0 ? "cream" : "white"} className="p-7 sm:p-10">
                <div className="grid gap-6 lg:grid-cols-[14rem_1fr] lg:items-start">
                  <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                    <span className="shape-window grid h-16 w-14 shrink-0 place-items-end justify-center bg-brand-900 pb-2.5 text-xl font-extrabold text-gold-400">
                      {idx + 1}
                    </span>
                    <div>
                      <span className="inline-flex rounded-full bg-brand-100 px-3.5 py-1 text-xs font-bold text-brand-900">
                        {milestone.period}
                      </span>
                    </div>
                  </div>

                  <div>
                    <h2 className="text-2xl font-extrabold tracking-tight text-brand-900 sm:text-3xl">
                      {milestone.title}
                    </h2>
                    <div className="mt-5 space-y-4 text-lg leading-relaxed text-ink/80">
                      {milestone.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </li>
          ))}
        </ol>

        <div className="mt-16">
          <h2 className="text-2xl font-extrabold tracking-tight text-brand-900">
            Dokumentasi <span className="font-light text-brand-700">Masjid Syamsul &apos;Ulum</span>
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-6">
            {historyGallery.map((photo, idx) => (
              <div
                key={photo.src}
                className={`relative overflow-hidden rounded-card bg-cream ${
                  idx < 2 ? "aspect-[16/9] lg:col-span-3" : "aspect-[16/9] lg:col-span-2"
                }`}
              >
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  sizes={idx < 2 ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
                  className="object-cover"
                />
              </div>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="cream" pattern="roster" fade="right">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            title="Ketua DKM Syamsul Ulum"
            titleLight="dari Masa ke Masa."
            description="Estafet kepemimpinan Dewan Kemakmuran Masjid Syamsul 'Ulum Telkom University sejak periode 2002 hingga sekarang."
          />
          <IconMosque className="hidden size-12 text-brand-900 lg:block" />
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {pastChairmen.map((chair, idx) => {
            const isCurrent = idx === pastChairmen.length - 1;
            return (
              <Card
                key={chair.period}
                tone={isCurrent ? "green" : "white"}
                pattern={isCurrent ? "star" : undefined}
                className="flex flex-col justify-between p-5"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl bg-brand-100">
                  <Image
                    src={chair.photo.src}
                    alt={chair.photo.alt}
                    fill
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 90vw"
                    className="object-cover object-top"
                  />
                </div>
                <div className="mt-4">
                  <p
                    className={`text-xs font-semibold ${
                      isCurrent ? "text-gold-400" : "text-brand-700"
                    }`}
                  >
                    {chair.period}
                  </p>
                  <p
                    className={`mt-1.5 text-base font-bold leading-snug ${
                      isCurrent ? "text-white" : "text-brand-900"
                    }`}
                  >
                    {chair.name}
                  </p>
                </div>
              </Card>
            );
          })}
        </div>

        <div className="mt-14 flex flex-wrap items-center justify-between gap-4 border-t border-ink/10 pt-8">
          <TextLink href="/tentang">Kembali ke Profil Masjid</TextLink>
          <Button href="/tentang/struktur">Lihat Struktur Kepengurusan 2026–2029</Button>
        </div>
      </Section>
    </>
  );
}
