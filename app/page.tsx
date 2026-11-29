import Image from "next/image";
import { ServiceCard } from "@/components/cards/ServiceCard";
import {
  IconCalendar,
  IconCommunity,
  IconKey,
  IconLocation,
} from "@/components/icons";
import { ArchFrame } from "@/components/ui/ArchFrame";
import { ArchRings } from "@/components/ui/ArchRings";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { InfoRow } from "@/components/ui/InfoRow";
import { LogoStrip } from "@/components/ui/LogoStrip";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TextLink } from "@/components/ui/TextLink";
import {
  advisoryBoards,
  autonomousBodies,
  divisions,
  historyMilestones,
  profileContent,
  structureInfo,
  visionMissionContent,
  wajihahLogos,
} from "@/content/about";
import { apps } from "@/content/apps";
import { site } from "@/content/site";

export default function HomePage() {
  const featuredBodies = autonomousBodies.filter((b) => b.description);
  const compactBodies = autonomousBodies.filter((b) => !b.description);

  return (
    <>
      <Section tone="green" pattern="star" fade="center">
        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <SectionHeading
              level={1}
              title={site.tagline.title}
              titleLight={site.tagline.titleLight}
              description={profileContent.lead}
            />
            <div className="mt-10 flex flex-wrap gap-3">
              <Button href="/tentang/sejarah" variant="gold">
                Sejarah Masjid
              </Button>
              <Button href="/tentang/struktur" variant="light">
                Struktur Kepengurusan
              </Button>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-md">
            <ArchRings className="absolute -top-16 -left-24 h-[calc(100%+6rem)] w-[calc(100%+12rem)] text-gold-400/40" />
            <ArchFrame shape="window" accent className="aspect-[4/5]">
              <Image
                src="/images/msu-building.jpg"
                alt="Gedung Masjid Syamsul Ulum Telkom University"
                fill
                priority
                sizes="(min-width: 1024px) 28rem, 90vw"
                className="object-cover object-[62%_50%]"
              />
            </ArchFrame>
            <div className="absolute -bottom-6 left-0 flex items-center gap-4 rounded-3xl bg-white py-3 pr-6 pl-3 text-ink shadow-xl shadow-brand-950/20 sm:-left-10">
              <span className="shape-window grid h-14 w-12 place-items-end justify-center bg-brand-900 pb-2.5 text-white">
                <IconLocation className="size-5" />
              </span>
              <div>
                <p className="text-xs text-ink/60">Lokasi Masjid</p>
                <p className="text-base font-extrabold text-brand-900">
                  Gate 4 <span className="font-light text-brand-700">Telkom University</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            title="Berdiri sejak 1994"
            titleLight="pusat peradaban kampus."
            description={visionMissionContent.vision}
          />
          <TextLink href="/tentang/sejarah">Baca sejarah lengkap</TextLink>
        </div>

        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          <div className="relative min-h-96 overflow-hidden rounded-card">
            <Image
              src="/images/msu-facade.jpg"
              alt="Fasad Masjid Syamsul Ulum Telkom University"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-linear-to-t from-brand-950/95 via-brand-950/35 to-transparent" />
            <div className="absolute inset-x-0 bottom-0 p-8 text-white">
              <p className="text-sm font-semibold text-gold-400">1993 – 1996</p>
              <p className="mt-2 max-w-lg text-2xl leading-snug font-extrabold tracking-tight sm:text-3xl">
                Dari Musholla Ashabul Kahfi hingga Masjid Syamsul &apos;Ulum.
              </p>
              <p className="mt-3 max-w-[60ch] text-sm leading-relaxed text-white/85">
                {historyMilestones[3].paragraphs[1]}
              </p>
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {profileContent.highlights.map((item, idx) => (
              <Card
                key={item.label}
                tone={idx === 0 ? "gold" : idx === 1 ? "cream" : "mint"}
                pattern={idx === 2 ? "arches" : undefined}
                fade={idx === 2 ? "bottom" : undefined}
                className={`flex flex-col justify-between ${idx === 2 ? "sm:col-span-2" : ""}`}
              >
                <p className="text-4xl font-extrabold tracking-[-0.04em] tabular-nums text-brand-950 sm:text-5xl">
                  {item.value}
                </p>
                <div className="mt-6">
                  <p className="font-bold text-brand-900">{item.label}</p>
                  <p className="mt-1 text-sm leading-relaxed text-ink/75">{item.detail}</p>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </Section>

      <Section tone="cream" pattern="roster" fade="right">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            title="Struktur Kepengurusan"
            titleLight={`DKM ${structureInfo.period}.`}
            description={`${structureInfo.decreeTitle} Nomor: ${structureInfo.decreeNumber}, ditetapkan di ${structureInfo.decreeLocation} pada ${structureInfo.decreeDate}.`}
          />
          <Button href="/tentang/struktur" variant="outline" className="self-start lg:self-auto">
            Lihat struktur lengkap
          </Button>
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          <Card tone="green" pattern="star" className="flex flex-col justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wider text-gold-400 uppercase">
                Pengurus Harian
              </p>
              <div className="mt-5 flex items-center gap-4">
                <div className="relative size-20 shrink-0 overflow-hidden rounded-2xl bg-white/10 ring-2 ring-gold-400/60">
                  <Image
                    src={structureInfo.executiveChair.photo.src}
                    alt={structureInfo.executiveChair.photo.alt}
                    fill
                    sizes="80px"
                    className="object-cover object-top"
                  />
                </div>
                <div>
                  <p className="text-xs text-white/75">{structureInfo.executiveChair.role}</p>
                  <p className="mt-1 text-xl font-extrabold leading-snug tracking-tight text-white">
                    {structureInfo.executiveChair.name}
                  </p>
                </div>
              </div>
            </div>
            <div className="mt-8 flex flex-col gap-2 border-t border-white/15 pt-5 text-sm">
              <InfoRow icon={IconCalendar}>{structureInfo.period}</InfoRow>
              <InfoRow icon={IconLocation}>SK No. {structureInfo.decreeNumber}</InfoRow>
            </div>
          </Card>

          {advisoryBoards.map((board) => (
            <Card key={board.title} tone="white" className="flex flex-col justify-between">
              <div>
                <p className="text-sm font-semibold text-brand-700">{board.title}</p>
                <div className="mt-5 divide-y divide-ink/10">
                  <div className="flex items-center gap-3.5 pb-4">
                    <div className="relative size-14 shrink-0 overflow-hidden rounded-2xl bg-brand-100">
                      <Image
                        src={board.chairPhoto.src}
                        alt={board.chairPhoto.alt}
                        fill
                        sizes="56px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-ink/60">Ketua {board.title}</p>
                      <p className="text-base font-bold leading-snug text-brand-900">
                        {board.chair}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3.5 pt-4">
                    <div className="relative size-14 shrink-0 overflow-hidden rounded-2xl bg-brand-100">
                      <Image
                        src={board.secretaryPhoto.src}
                        alt={board.secretaryPhoto.alt}
                        fill
                        sizes="56px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs text-ink/60">Sekretaris {board.title}</p>
                      <p className="text-sm font-semibold leading-snug text-ink">
                        {board.secretary}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
              <p className="mt-6 border-t border-ink/10 pt-4 text-sm text-ink/65">
                Beserta {board.members.length} anggota {board.title}
              </p>
            </Card>
          ))}
        </div>

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {divisions.map((division) => (
            <Card key={division.name} tone="white" className="flex flex-col justify-between p-6">
              <div>
                <p className="text-xs font-semibold tabular-nums text-brand-700">
                  {division.units.length} Unit
                </p>
                <p className="mt-1 font-bold leading-snug text-brand-900">{division.name}</p>
              </div>
              <div className="mt-5 flex items-center gap-3 border-t border-ink/10 pt-4">
                <div className="relative size-11 shrink-0 overflow-hidden rounded-xl bg-brand-100">
                  <Image
                    src={division.chairPhoto.src}
                    alt={division.chairPhoto.alt}
                    fill
                    sizes="44px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[11px] text-ink/60">Ketua Divisi</p>
                  <p className="text-xs font-semibold leading-snug text-ink">{division.chair}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="mint" pattern="arches" fade="bottom">
        <div className="grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
          <div>
            <SectionHeading
              title="Kemudahan beraktivitas"
              titleLight="di Masjid Syamsul 'Ulum."
              description="Semua urusan peminjaman fasilitas dan perizinan di Masjid Syamsul 'Ulum dapat diajukan secara online."
            />
          </div>
          <div className="grid gap-4">
            {apps.map((app) => (
              <ServiceCard
                key={app.name}
                icon={IconKey}
                name={app.name}
                description={app.description}
                url={app.url}
              />
            ))}
          </div>
        </div>
      </Section>

      <Section tone="white">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            title="Badan Semi Otonom"
            titleLight="di lingkungan kampus."
            description="Dalam menjalankan pembinaan dan pelayanan umat, Masjid Syamsul 'Ulum membina berbagai badan semi otonom yang aktif di lingkungan Telkom University."
          />
          <IconCommunity className="hidden size-12 text-brand-900 lg:block" />
        </div>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {featuredBodies.map((body) => (
            <Card key={body.name} tone="cream" className="flex flex-col justify-between p-7">
              <div>
                {body.logo && (
                  <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-white p-2.5 ring-1 ring-ink/[0.06]">
                    <Image
                      src={body.logo.src}
                      alt={body.logo.alt}
                      width={body.logo.width}
                      height={body.logo.height}
                      className="max-h-9 w-auto object-contain"
                    />
                  </div>
                )}
                <p className="text-lg font-bold leading-snug text-brand-900">{body.name}</p>
                <p className="mt-2.5 text-sm leading-relaxed text-ink/75">{body.description}</p>
              </div>
            </Card>
          ))}
        </div>

        <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {compactBodies.map((body) => (
            <li
              key={body.name}
              className="flex items-center gap-4 rounded-3xl bg-cream/70 px-5 py-4 ring-1 ring-ink/[0.06]"
            >
              {body.logo && (
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-white p-2 ring-1 ring-ink/[0.06]">
                  <Image
                    src={body.logo.src}
                    alt={body.logo.alt}
                    width={body.logo.width}
                    height={body.logo.height}
                    className="max-h-8 w-auto object-contain"
                  />
                </div>
              )}
              <p className="text-sm font-bold leading-snug text-brand-900">{body.name}</p>
            </li>
          ))}
        </ul>

        <div className="mt-16 border-t border-ink/10 pt-12">
          <LogoStrip logos={wajihahLogos} />
        </div>
      </Section>
    </>
  );
}
