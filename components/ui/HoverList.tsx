import Link from "next/link";

type HoverListProps = {
  items: { label: string; note?: string; href?: string }[];
};

/**
 * Daftar nama besar. Yang disentuh menebal, yang lain meredup.
 * Pakai untuk: ruang, layanan, program, divisi. Maksimal sekitar 8 baris, satu nama pendek per baris.
 * Tanpa href, baris tampil redup dan tidak bisa diklik. Pakai itu hanya untuk yang belum tersedia, dengan note "Segera hadir".
 */
export function HoverList({ items }: HoverListProps) {
  return (
    <ul className="hover-list">
      {items.map(({ label, note, href }) => {
        const content = (
          <>
            {label} {note && <small>{note}</small>}
          </>
        );
        return <li key={label}>{href ? <Link href={href}>{content}</Link> : <span>{content}</span>}</li>;
      })}
    </ul>
  );
}
