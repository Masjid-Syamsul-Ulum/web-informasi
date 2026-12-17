import Image from "next/image";
import type { TimelineItem } from "@/content/types";

/**
 * Cerita berurutan waktu. Matahari turun di garis mengikuti guliran dan tahun menyala saat dilewati.
 * Pakai untuk: sejarah, perjalanan program. Tiga sampai enam tahun, satu item per tahun. Kejadian di tahun yang sama digabung.
 * `summary` satu atau dua kalimat, diringkas dari naskah tanpa menambah fakta.
 * Naskah panjang masuk `detail`, yang dibuka lewat "Baca lengkap" dan tetap terbaca mesin pencari.
 */
export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <div className="timeline">
      <div aria-hidden className="timeline-line">
        <div className="timeline-sun" />
      </div>
      <ol>
        {items.map((item) => (
          <li key={item.title} className="timeline-item grid gap-x-12 gap-y-6 py-14 lg:min-h-[72svh] lg:grid-cols-[1.15fr_1fr] lg:items-center">
            <p className="timeline-year text-brand-900 on-dark:text-white">{item.year}</p>
            <div className="max-w-xl">
              <h3 className="text-2xl leading-tight font-extrabold tracking-tight text-balance text-brand-900 on-dark:text-white sm:text-3xl">{item.title}</h3>
              {item.date && <p className="mt-2 text-brand-700 on-dark:text-gold-400">{item.date}</p>}
              <p className="mt-4 text-lg leading-relaxed text-ink/75 on-dark:text-white/80">{item.summary}</p>
              {item.image && (
                <div className="relative mt-7 aspect-[16/10] overflow-hidden rounded-card">
                  <Image src={item.image.src} alt={item.image.alt} fill sizes="(min-width: 1024px) 36rem, 100vw" className="object-cover" />
                </div>
              )}
              {item.detail && (
                <details className="group/detail mt-6">
                  <summary className="w-fit cursor-pointer list-none [&::-webkit-details-marker]:hidden rounded-sm font-semibold text-brand-900 underline decoration-1 underline-offset-4 on-dark:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400">
                    <span className="group-open/detail:hidden">Baca lengkap</span>
                    <span className="hidden group-open/detail:inline">Tutup</span>
                  </summary>
                  <div className="mt-5 space-y-4 leading-relaxed text-ink/75 on-dark:text-white/80">
                    {item.detail.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </details>
              )}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
