import { Container } from "./Container";
import { Pattern } from "./Pattern";

type SectionProps = {
  children: React.ReactNode;
  tone?: "cream" | "white" | "night" | "green";
  pattern?: "star" | "roster";
  fade?: "none" | "bottom" | "right" | "center";
  id?: string;
};

const tones = {
  cream: { bg: "bg-cream", pattern: "text-brand-900/[0.06]" },
  white: { bg: "bg-white", pattern: "text-brand-900/[0.05]" },
  night: { bg: "bg-night text-white", pattern: "text-white/[0.05]" },
  green: { bg: "bg-brand-900 text-white", pattern: "text-white/[0.07]" },
};

/**
 * Section tanpa foto. `cream` untuk membaca (siang), `night` untuk suasana malam.
 * Pindah dari night ke cream atau sebaliknya selalu lewat `Sky`, supaya tidak ada potongan keras.
 * `white`, `green`, dan `pattern` hanya dipakai halaman Tentang versi lama.
 */
export function Section({ children, tone = "cream", pattern, fade = "none", id }: SectionProps) {
  const dark = tone === "night" || tone === "green";

  return (
    <section id={id} data-dark={dark || undefined} className={`relative overflow-x-clip py-20 sm:py-28 ${tones[tone].bg}`}>
      {pattern && <Pattern variant={pattern} fade={fade} className={tones[tone].pattern} />}
      <Container className="relative">{children}</Container>
    </section>
  );
}
