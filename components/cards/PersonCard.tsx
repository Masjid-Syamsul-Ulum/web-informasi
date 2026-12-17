import Image from "next/image";
import type { ImageAsset } from "@/content/types";

/**
 * Potret orang di dalam jendela MSU. Foto berwarna penuh saat disentuh.
 * Pakai di dalam `Rail` (beri lebar lewat pembungkusnya) untuk pengurus, ketua dari masa ke masa, atau pengajar.
 */
export function PersonCard({ name, role, photo }: { name: string; role: string; photo: ImageAsset }) {
  return (
    <figure className="group/person w-60 sm:w-72">
      <div className="shape-window relative aspect-[3/4] overflow-hidden bg-linear-to-b from-gold-400/70 to-brand-700">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="18rem"
          className="object-cover object-top grayscale-[0.85] transition-[filter,scale] duration-700 ease-out group-hover/person:grayscale-0 motion-safe:group-hover/person:scale-[1.04]"
        />
      </div>
      <figcaption className="mt-5">
        <p className="text-lg leading-snug font-bold text-balance text-brand-900 on-dark:text-white">{name}</p>
        <p className="mt-1 text-ink/65 on-dark:text-white/65">{role}</p>
      </figcaption>
    </figure>
  );
}
