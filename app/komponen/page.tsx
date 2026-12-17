import type { Metadata } from "next";
import Image from "next/image";
import { DonationCard } from "@/components/cards/DonationCard";
import { EventRow } from "@/components/cards/EventRow";
import { NewsCard } from "@/components/cards/NewsCard";
import { PersonCard } from "@/components/cards/PersonCard";
import { Quote } from "@/components/cards/Quote";
import { IconDonation, IconInstagram, IconKey, IconLocation, IconWhatsapp } from "@/components/icons";
import { BuildingLine } from "@/components/ui/BuildingLine";
import { Button } from "@/components/ui/Button";
import { HoverList } from "@/components/ui/HoverList";
import { IconButton } from "@/components/ui/IconButton";
import { PhotoSection } from "@/components/ui/PhotoSection";
import { Rail } from "@/components/ui/Rail";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Sky } from "@/components/ui/Sky";
import { Steps } from "@/components/ui/Steps";
import { TextLink } from "@/components/ui/TextLink";
import { Timeline } from "@/components/ui/Timeline";
import { WindowGallery } from "@/components/ui/WindowGallery";
import { Demo, Reference } from "./_components/Demo";
import { iconList, interfaceIcons } from "./_components/icon-list";
import { chairmen, events, photos, timeline } from "./_components/samples";

// Katalog komponen. Halaman ini sendiri disusun mengikuti DESIGN.md, jadi boleh ditiru strukturnya.
export const metadata: Metadata = {
  title: "Komponen",
  robots: { index: false, follow: false },
};

const index = [
  { label: "PhotoSection", note: "Membuka halaman", href: "#photosection" },
  { label: "Timeline", note: "Sejarah, perjalanan", href: "#timeline" },
  { label: "WindowGallery", note: "Dokumentasi foto", href: "#windowgallery" },
  { label: "Rail", note: "Orang, deret panjang", href: "#rail" },
  { label: "EventRow", note: "Agenda dan kajian", href: "#eventrow" },
  { label: "NewsCard", note: "Kabar", href: "#newscard" },
  { label: "HoverList", note: "Layanan, ruang, program", href: "#hoverlist" },
  { label: "DonationCard", note: "Infak", href: "#donationcard" },
  { label: "Quote", note: "Ayat dan hadis", href: "#quote" },
];

const colors = [
  { name: "night", className: "bg-night", use: "Latar malam" },
  { name: "cream", className: "bg-cream", use: "Latar siang, untuk membaca" },
  { name: "brand-900", className: "bg-brand-900", use: "Judul dan tombol di latar krem" },
  { name: "gold-400", className: "bg-gold-400", use: "Cahaya dan satu aksi utama" },
  { name: "dusk", className: "bg-dusk", use: "Bayangan di atas foto" },
  { name: "brand-700", className: "bg-brand-700", use: "Keterangan di latar krem" },
];

export default function ComponentsPage() {
  return (
    <>
      <PhotoSection hero id="photosection" focus="50% 60%" image={{ src: "/images/home/plaza.jpg", alt: "Plaza Masjid Syamsul ‘Ulum di bawah kanopi lengkung" }}>
        <SectionHeading level={1} size="lg" title="Komponen" titleLight="web MSU." description="Contoh hidup setiap komponen dan kapan memakainya. Aturan lengkapnya ada di DESIGN.md." />
      </PhotoSection>

      <Sky to="cream">
        <BuildingLine className="max-w-2xl translate-y-px text-brand-900/70" />
      </Sky>

      <Section>
        <SectionHeading size="lg" title="Susunan" titleLight="satu halaman." />
        <div className="mt-16">
          <Steps
            steps={[
              { title: "Buka dengan foto", description: "PhotoSection hero: satu foto asli, satu judul, satu kalimat." },
              { title: "Sambungkan dengan langit", description: "Sky to=\"cream\" membawa halaman dari malam ke siang." },
              { title: "Sampaikan isinya", description: "Dua sampai empat Section krem, masing-masing satu komponen utama." },
              { title: "Tutup di malam hari", description: "Sky to=\"night\", lalu ajakan. Footer menyambung sendiri." },
            ]}
          />
        </div>
        <div className="mt-32 grid gap-12 lg:grid-cols-2 lg:items-end">
          <SectionHeading title="Pilih menurut" titleLight="isi yang dibawa." description="Mulai dari apa yang ingin disampaikan, baru pilih komponennya. Jangan memakai komponen yang sama dua kali di satu halaman." />
          <div className="text-brand-900">
            <HoverList items={index} />
          </div>
        </div>
      </Section>

      <Section>
        <Demo
          name="Timeline"
          use="untuk cerita berurutan waktu."
          rule="Ringkasannya langsung terbaca, naskah panjang dibuka lewat Baca lengkap. Tiga sampai enam tahun."
          code={`<Timeline items={[
  { year: "1994", date: "28 September 1994",
    title: "Pemancangan tiang pertama",
    summary: "…", detail: [paragraf] },
]} />`}
        >
          <Timeline items={timeline} />
        </Demo>

        <Demo
          name="WindowGallery"
          use="untuk dokumentasi foto."
          rule="Jendela MSU yang dipilih melebar. Tiga sampai enam foto yang tajam dengan keterangan pendek."
          code={`<WindowGallery
  label="Suasana masjid"
  photos={[{ src, alt, caption }]}
/>`}
        >
          <WindowGallery label="Suasana Masjid Syamsul ‘Ulum" photos={photos} />
        </Demo>

        <Demo
          name="Rail"
          use="untuk deret lebih dari empat."
          rule="Berisi PersonCard, NewsCard, atau item lain. Geser dengan jari, trackpad, atau tombol panah."
          code={`<Rail label="Ketua DKM dari masa ke masa">
  {people.map((p) => <PersonCard key={p.role} {...p} />)}
</Rail>`}
        >
          <Rail label="Ketua DKM dari masa ke masa">
            {chairmen.map((person) => (
              <PersonCard key={person.role} {...person} />
            ))}
          </Rail>
        </Demo>

        <Demo
          name="EventRow"
          use="untuk agenda dan kajian."
          rule="Baris besar tanpa kotak. Paling banyak lima baris, agenda terdekat di atas. Contoh ini hanya peraga."
          code={`<EventRow title="Kajian sore Plaza MSU"
  date="2026-12-21" time="16.30 WIB"
  location="Plaza MSU" href="/kabar/…" />`}
        >
          {events.map((event) => (
            <EventRow key={event.title} {...event} />
          ))}
        </Demo>

        <Demo
          name="NewsCard"
          use="untuk kabar."
          rule="Satu kabar utama di atas, sisanya tiga kolom atau di dalam Rail. Fotonya bersih, tanpa label di atasnya."
          code={`<NewsCard featured title category
  date="2026-09-04" image={{ src, alt }}
  excerpt href />`}
        >
          <NewsCard
            featured
            category="Pengumuman"
            title="Ketua DKM Syamsul ‘Ulum masa khidmat 2026-2029"
            excerpt="Selamat menjalankan amanah kepengurusan."
            date="2026-09-03"
            image={{ src: "/images/msu-building.jpg", alt: "Gedung Masjid Syamsul ‘Ulum di antara pepohonan" }}
            href="#newscard"
          />
          <div className="mt-20 grid gap-x-8 gap-y-14 md:grid-cols-3">
            <NewsCard category="Fasilitas" title="Dispenser air minum tersedia di Masjid Syamsul ‘Ulum TULT" date="2026-09-04" image={{ src: "/images/home/hall.jpg", alt: "Ruang utama masjid" }} href="#newscard" />
            <NewsCard category="Rekrutmen" title="Open recruitment Badan Mentoring generasi 15" date="2026-09-09" image={{ src: "/images/home/saf.jpg", alt: "Jamaah dalam satu saf" }} href="#newscard" />
            <NewsCard category="Kegiatan" title="Islamic Festival 2026: Beyond the Classroom" date="2026-09-18" image={{ src: "/images/home/plaza.jpg", alt: "Plaza masjid" }} href="#newscard" />
          </div>
        </Demo>

        <Demo
          name="Button"
          use="jendela yang menyala."
          rule="Saat disentuh, lampu di jendelanya menyala, cahayanya tumpah, dan hurufnya menebal. Satu aksi utama per layar, label paling banyak tiga kata."
          code={`<Button href icon={IconKey}>Pinjam ruang</Button>
<Button href variant="outline">Lihat struktur</Button>
<TextLink href arrow>Baca sejarah lengkap</TextLink>`}
        >
          <div className="flex flex-wrap items-center gap-4">
            <Button href="#button" icon={IconKey}>
              Pinjam ruang
            </Button>
            <Button href="#button" variant="outline">
              Lihat struktur
            </Button>
            <Button href="#button" variant="gold" icon={IconDonation}>
              Infak
            </Button>
            <Button disabled>Belum dibuka</Button>
            <span className="ml-4">
              <TextLink href="#button" arrow>
                Baca sejarah lengkap
              </TextLink>
            </span>
          </div>
          <div data-dark className="relative isolate mt-10 flex flex-wrap items-center gap-4 overflow-hidden rounded-card bg-night px-7 py-16 text-white sm:px-12 sm:py-24">
            <Image src="/images/home/dusk.jpg" alt="" fill sizes="100vw" className="-z-10 object-cover object-[50%_72%] opacity-70" />
            <Button href="#button" variant="gold" icon={IconDonation}>
              Infak
            </Button>
            <Button href="#button" variant="ghost" icon={IconLocation}>
              Rute ke masjid
            </Button>
            <Button href="#button" variant="light">
              Lihat pengurus
            </Button>
            <span className="flex gap-3 sm:ml-4">
              <IconButton label="Instagram" icon={IconInstagram} href="#button" />
              <IconButton label="WhatsApp" icon={IconWhatsapp} href="#button" />
            </span>
          </div>
        </Demo>
      </Section>

      <Sky to="night" />

      <Section tone="night">
        <Demo
          name="HoverList"
          use="untuk daftar nama."
          rule="Nama pendek yang menebal saat disentuh. Baris tanpa href tampil redup, misalnya layanan yang segera hadir."
          code={`<HoverList items={[
  { label: "Peminjaman ruang", href: url },
  { label: "PRADA", note: "Segera hadir" },
]} />`}
        >
          <div className="max-w-3xl">
            <HoverList
              items={[
                { label: "Peminjaman ruang", note: "syamsululum.site", href: "https://syamsululum.site" },
                { label: "PRADA", note: "Segera hadir" },
                { label: "Manajemen kader", note: "Segera hadir" },
              ]}
            />
          </div>
        </Demo>

        <Demo
          name="DonationCard"
          use="untuk program infak."
          rule="Cahaya di jendela naik setinggi dana yang terkumpul. Angkanya harus data asli. Contoh ini hanya peraga."
          code={`<DonationCard title description
  collected={32450000} target={50000000}
  href="/infak/…" />`}
        >
          <div className="grid gap-16 lg:grid-cols-2">
            <DonationCard title="Operasional masjid" description="Listrik, air, dan kebersihan untuk jamaah setiap hari." collected={32450000} target={50000000} href="#donationcard" />
            <DonationCard title="Takjil Senin dan Kamis" description="Hidangan berbuka bagi jamaah yang berpuasa sunnah." collected={4200000} target={15000000} href="#donationcard" />
          </div>
        </Demo>

        <Demo
          name="Quote"
          use="untuk ayat dan hadis."
          rule="Sendirian di section yang lapang, paling banyak satu per halaman. Teks Arabnya wajib dicek ke sumber."
          code={`<Quote arabic="…" translation="…"
  source="HR. Bukhari dan Muslim" />`}
        >
          <Quote
            arabic="صَلاَةُ الْجَمَاعَةِ أَفْضَلُ مِنْ صَلاَةِ الْفَذِّ بِسَبْعٍ وَعِشْرِينَ دَرَجَةً"
            translation="Shalat berjamaah itu lebih utama daripada shalat sendirian dengan 27 derajat."
            source="HR. Bukhari dan Muslim"
          />
        </Demo>
      </Section>

      <Section tone="night" id="ikon">
        <SectionHeading size="lg" title="Ikon" titleLight="dan geraknya." description="Bidang tebal bertemu garis tipis, dan emas selalu berarti cahaya. Geraknya mengikuti arti ikonnya." />
        <ul className="mt-20 grid grid-cols-2 gap-x-6 gap-y-14 sm:grid-cols-3 lg:grid-cols-4 lg:gap-y-20">
          {iconList.map(({ name, use, motion, Icon }) => (
            <li key={name} data-icon-host>
              <Icon className="size-16 sm:size-20" />
              <p className="mt-7 text-lg font-bold tracking-tight">{use}</p>
              <p className="mt-1 text-white/70">{motion}</p>
              <p className="mt-2 font-mono text-sm text-gold-400">{name}</p>
            </li>
          ))}
        </ul>
        <ul className="mt-24 flex flex-wrap gap-10">
          {interfaceIcons.map((Icon, i) => (
            <li key={i} data-icon-host className="p-2">
              <Icon className="size-8" />
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="night">
        <SectionHeading size="lg" title="Bahan" titleLight="dasar." />
        <div className="mt-20">
          <Reference title="Warna">
            <ul className="grid grid-cols-2 gap-x-6 gap-y-10 sm:grid-cols-3 lg:grid-cols-6">
              {colors.map((color) => (
                <li key={color.name}>
                  <span className="shape-window block bg-white/25 p-px">
                    <span className={`shape-window block aspect-[3/4] ${color.className}`} />
                  </span>
                  <p className="mt-4 font-bold">{color.name}</p>
                  <p className="text-white/70">{color.use}</p>
                </li>
              ))}
            </ul>
          </Reference>
          <Reference title="Huruf">
            <p className="display">
              Tebal <span>bertemu tipis.</span>
            </p>
            <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-white/80">
              Plus Jakarta Sans. Judul besar 800 dan 200, judul biasa sama tetapi lebih kecil, teks isi 18 px. Pasangan bobot itu juga dipakai sebagai interaksi.
            </p>
          </Reference>
        </div>
      </Section>
    </>
  );
}
