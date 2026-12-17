type SectionHeadingProps = {
  title: string;
  titleLight?: string;
  description?: string;
  level?: 1 | 2;
  size?: "md" | "lg";
  align?: "left" | "center";
};

/**
 * Judul tebal + tipis. Dua bagian itu satu kalimat, total paling banyak enam kata.
 * `lg` untuk judul halaman dan section utama (paling banyak satu per layar), `md` untuk sisanya.
 * `description` satu kalimat, paling banyak 25 kata.
 */
export function SectionHeading({ title, titleLight, description, level = 2, size = "md", align = "left" }: SectionHeadingProps) {
  const Heading = level === 1 ? "h1" : "h2";

  return (
    <div className={align === "center" ? "mx-auto text-center" : ""}>
      <Heading
        className={`text-brand-900 on-dark:text-white ${size === "lg" ? "display" : "text-4xl leading-[1.05] font-extrabold tracking-[-0.04em] text-balance sm:text-6xl"}`}
      >
        {title}
        {titleLight && <span className="block font-extralight">{titleLight}</span>}
      </Heading>
      {description && (
        <p className={`mt-5 max-w-[34rem] text-lg leading-relaxed text-pretty text-ink/75 on-dark:text-white/80 ${align === "center" ? "mx-auto" : ""}`}>
          {description}
        </p>
      )}
    </div>
  );
}
