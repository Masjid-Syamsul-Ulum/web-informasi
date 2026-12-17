import Image from "next/image";
import type { ImageAsset } from "@/content/types";
import { Container } from "./Container";

type PhotoSectionProps = {
  image: ImageAsset;
  children: React.ReactNode;
  hero?: boolean;
  text?: "bottom" | "left";
  focus?: string;
  id?: string;
};

// Bayangan hanya di sisi yang ada teksnya, supaya foto tetap terlihat
const shades = {
  bottom: "bg-linear-to-t from-night via-dusk/40 via-38% to-transparent to-72%",
  left: "bg-linear-to-r from-dusk/90 via-dusk/45 via-35% to-transparent to-65%",
};

/**
 * Foto asli MSU memenuhi layar, dengan teks di atasnya.
 * Pakai untuk: pembuka halaman (`hero`, header otomatis transparan) dan momen utama di tengah halaman.
 * Isinya satu `SectionHeading size="lg"`, lalu paling banyak satu tombol atau satu kalimat.
 * Tepinya selalu larut ke `night`. Sesudahnya `Section tone="night"` atau `<Sky to="cream" />`,
 * dan kalau dipakai di tengah halaman, sebelumnya `<Sky to="night" />`. Satu `hero` dan satu lagi di tengah masih boleh.
 * `focus` mengatur bagian foto yang dipertahankan saat terpotong, misalnya "50% 30%".
 */
export function PhotoSection({ image, children, hero = false, text = "bottom", focus = "50% 50%", id }: PhotoSectionProps) {
  return (
    <section
      id={id}
      data-dark
      data-hero={hero || undefined}
      className={`relative isolate flex overflow-hidden bg-night text-white ${hero ? "min-h-[88svh]" : "min-h-svh"} ${text === "bottom" ? "items-end pt-40 pb-20" : "items-center py-36"}`}
    >
      <div className="photo-drift absolute inset-0 -z-10">
        <Image src={image.src} alt={image.alt} fill preload={hero} sizes="(max-aspect-ratio: 1) 70vh, 100vw" className="object-cover" style={{ objectPosition: focus }} />
      </div>
      <div className={`absolute inset-x-0 top-0 -z-10 h-1/3 bg-linear-to-b to-transparent ${hero ? "from-night/75" : "from-night"}`} />
      <div className={`absolute inset-0 -z-10 ${shades[text]}`} />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/4 bg-linear-to-t from-night to-transparent" />
      <Container>{children}</Container>
    </section>
  );
}
