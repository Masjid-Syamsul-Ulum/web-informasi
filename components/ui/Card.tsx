import { Pattern } from "./Pattern";

type CardProps = {
  children: React.ReactNode;
  tone?: "white" | "cream" | "green";
  pattern?: "star" | "roster";
  fade?: "none" | "bottom" | "right" | "center";
  className?: string;
};

const tones = {
  white: { bg: "bg-white text-ink ring-1 ring-ink/[0.06]", pattern: "text-brand-900/[0.05]" },
  cream: { bg: "bg-cream text-ink", pattern: "text-brand-900/[0.06]" },
  green: { bg: "bg-brand-900 text-white", pattern: "text-white/[0.08]" },
};

/**
 * @deprecated Gaya lama, dipertahankan untuk halaman Tentang yang belum dipoles.
 * Di halaman baru, susun isi langsung di atas Section tanpa kotak.
 */
export function Card({ children, tone = "white", pattern, fade = "none", className = "" }: CardProps) {
  return (
    <div
      data-dark={tone === "green" || undefined}
      data-light={tone !== "green" || undefined}
      className={`relative overflow-hidden rounded-card p-7 sm:p-8 ${tones[tone].bg} ${className}`}
    >
      {pattern && <Pattern variant={pattern} fade={fade} className={tones[tone].pattern} />}
      <div className="relative h-full">{children}</div>
    </div>
  );
}
