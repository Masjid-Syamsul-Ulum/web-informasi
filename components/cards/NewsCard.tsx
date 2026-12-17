import Image from "next/image";
import Link from "next/link";
import type { ImageAsset } from "@/content/types";

type NewsCardProps = {
  title: string;
  category: string;
  date: string;
  image: ImageAsset;
  href: string;
  excerpt?: string;
  featured?: boolean;
};

const dateFormat = new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" });

/**
 * Kabar dengan foto tanpa tempelan apa pun di atasnya. Kategori dan tanggal ada di bawah foto.
 * Satu `featured` di atas, lalu sisanya dalam grid tiga kolom atau `Rail`.
 */
export function NewsCard({ title, excerpt, category, date, image, href, featured = false }: NewsCardProps) {
  return (
    <Link
      href={href}
      className={`group/news grid gap-6 rounded-card focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-gold-400 ${featured ? "md:grid-cols-[1.6fr_1fr] md:items-end md:gap-12" : "content-start"}`}
    >
      <div className={`relative overflow-hidden rounded-card bg-brand-100 ${featured ? "aspect-[16/10]" : "aspect-[4/3]"}`}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={featured ? "(min-width: 768px) 62vw, 100vw" : "(min-width: 768px) 33vw, 100vw"}
          className="object-cover transition-transform duration-900 ease-[cubic-bezier(.16,1,.3,1)] motion-safe:group-hover/news:scale-105"
        />
      </div>
      <div>
        <p className="text-sm text-ink/65 on-dark:text-white/65">
          {category}, {dateFormat.format(new Date(date))}
        </p>
        <h3
          className={`mt-2 tracking-tight text-balance text-brand-900 on-dark:text-white ${featured ? "text-3xl leading-[1.1] font-extrabold sm:text-5xl" : "text-xl leading-snug font-bold"}`}
        >
          <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_2px] bg-left-bottom bg-no-repeat transition-[background-size] duration-500 ease-out group-hover/news:bg-[length:100%_2px]">
            {title}
          </span>
        </h3>
        {excerpt && <p className="mt-4 text-lg leading-relaxed text-ink/75 on-dark:text-white/80">{excerpt}</p>}
      </div>
    </Link>
  );
}
