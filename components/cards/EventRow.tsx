import Link from "next/link";
import { IconArrowRight } from "@/components/icons";

type EventRowProps = {
  title: string;
  date: string;
  time: string;
  location: string;
  speaker?: string;
  href: string;
};

const format = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat("id-ID", { ...options, timeZone: "Asia/Jakarta" });
const day = format({ day: "numeric" });
const month = format({ month: "long" });
const weekday = format({ weekday: "long" });

/**
 * Satu agenda sebagai baris besar: tanggal, judul, jam, tempat. Susun beberapa baris langsung bertumpuk, tanpa card.
 * `date` berupa ISO (2026-11-20). Tampilkan paling banyak lima, sisanya di halaman Kabar atau Program.
 */
export function EventRow({ title, date, time, location, speaker, href }: EventRowProps) {
  const d = new Date(date);

  return (
    <Link
      href={href}
      className="event-row grid grid-cols-[5.5rem_1fr] items-center gap-x-5 gap-y-1 py-7 text-brand-900 on-dark:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400 sm:grid-cols-[11rem_1fr_auto] sm:gap-x-10"
    >
      <span className="day text-6xl leading-none tracking-[-0.06em] tabular-nums sm:text-8xl">{day.format(d)}</span>
      <span>
        <span className="block text-sm text-ink/65 on-dark:text-white/65 sm:text-base">
          {weekday.format(d)}, {day.format(d)} {month.format(d)}, {time}
        </span>
        <span className="mt-1 block text-2xl leading-tight font-bold tracking-tight text-balance sm:text-3xl">{title}</span>
        <span className="mt-1 block text-ink/75 on-dark:text-white/75">{[location, speaker].filter(Boolean).join(", bersama ")}</span>
      </span>
      <IconArrowRight className="mr-2 size-7 max-sm:hidden" />
    </Link>
  );
}
