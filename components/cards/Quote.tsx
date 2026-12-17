import { Amiri } from "next/font/google";

const amiri = Amiri({ weight: ["400", "700"], subsets: ["arabic"] });

/**
 * Ayat atau hadis, sendirian di satu section yang lapang. Paling banyak satu per halaman.
 * Teks Arab dan sumbernya wajib dicek ke mushaf atau kitab hadis, jangan ditulis dari ingatan AI.
 */
export function Quote({ arabic, translation, source }: { arabic: string; translation: string; source: string }) {
  return (
    <figure className="mx-auto max-w-5xl text-center">
      <blockquote>
        <p lang="ar" dir="rtl" className={`${amiri.className} text-4xl leading-[1.9] text-balance text-brand-900 on-dark:text-sunlight sm:text-6xl sm:leading-[1.8]`}>
          {arabic}
        </p>
        <p className="mx-auto mt-8 max-w-2xl text-xl leading-relaxed font-light text-pretty sm:text-2xl">&ldquo;{translation}&rdquo;</p>
      </blockquote>
      <figcaption className="mt-5 text-ink/65 on-dark:text-white/65">{source}</figcaption>
    </figure>
  );
}
