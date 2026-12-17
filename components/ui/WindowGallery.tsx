import Image from "next/image";
import { useId } from "react";
import type { GalleryPhoto } from "@/content/types";

/**
 * Galeri foto di deretan jendela MSU. Jendela yang disentuh, dipilih, atau difokus melebar dan menyala.
 * Pakai untuk: dokumentasi dan suasana tempat. Tiga sampai enam foto yang tajam, masing-masing dengan `caption` pendek.
 */
export function WindowGallery({ label, photos }: { label: string; photos: GalleryPhoto[] }) {
  const name = useId();

  return (
    <fieldset className="window-gallery">
      <legend className="sr-only">{label}</legend>
      {photos.map((photo, i) => (
        <label key={photo.src}>
          <input type="radio" name={name} defaultChecked={i === 0} aria-label={photo.caption} />
          <span className="pane block">
            <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 768px) 55vw, 70vw" className="object-cover" />
          </span>
          <span aria-hidden className="caption block font-medium text-balance">
            {photo.caption}
          </span>
        </label>
      ))}
    </fieldset>
  );
}
