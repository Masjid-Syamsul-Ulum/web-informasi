import { BuildingLine } from "@/components/ui/BuildingLine";
import { TextLink } from "@/components/ui/TextLink";
import { origin } from "@/content/home";

// Badan gedung di balik ilustrasi garis (koordinat msu-building-line.svg), supaya matahari terbit dari belakangnya
const SILHOUETTE =
  "M1316 140L1826 443L1796 492L2279 639H2555V716H2582L2632 760L2582 783H2555V1298L2620 1333V1370H2460V1394H172V1370H12V1333L77 1298V783H50L0 760L50 716H77V639H353L836 492L806 443Z";

// Letak enam tiang depan gedung, dengan urutan berdirinya
const PILLARS = [
  { x: 440, i: 2 },
  { x: 755, i: 1 },
  { x: 1111, i: 0 },
  { x: 1469, i: 0 },
  { x: 1826, i: 1 },
  { x: 2141, i: 2 },
];

// Pembungkus luar adalah penutup yang bergeser, isinya bergeser berlawanan sehingga gedungnya tampak diam (lihat home.css).
function Building({ className }: { className: string }) {
  return (
    <div className={`origin-cover ${className}`}>
      <div>
        <svg viewBox="0 0 2632 1394" className="origin-art">
          <path d={SILHOUETTE} fill="var(--wall)" />
        </svg>
        <BuildingLine />
      </div>
    </div>
  );
}

// Fajar 1993 sampai 1996: langit, matahari, gedung, dan angka tahun digerakkan oleh guliran halaman (lihat home.css).
export function Origin() {
  return (
    <section data-scene className="origin">
      <span id="sejarah" className="scene-anchor" />
      <div className="origin-stage">
        <h2 className="sr-only">{origin.title}</h2>
        <div aria-hidden className="origin-sky" />
        <div aria-hidden className="origin-horizon">
          <div className="origin-sun" />
        </div>
        <p aria-hidden className="origin-year">
          {origin.decade}
          <span className="origin-digit">
            <span>
              {origin.steps.map((step) => (
                <span key={step.digit}>{step.digit}</span>
              ))}
            </span>
          </span>
        </p>
        <div aria-hidden className="origin-building">
          <svg viewBox="0 0 2632 1394" className="origin-art">
            <path d="M12 1333L77 1298H2555L2620 1333V1394H12Z" className="fill-brand-950" />
            <g className="origin-room">
              <path d="M1116 1298V1112L1316 1030L1516 1112V1298Z" className="fill-brand-950" />
              <path d="M1276 1298V1178H1356V1298Z" className="fill-gold-400" />
            </g>
            <g className="origin-pillars fill-gold-400">
              {PILLARS.map((pillar) => (
                <rect key={pillar.x} x={pillar.x} y="755" width="52" height="543" style={{ "--i": pillar.i } as React.CSSProperties} />
              ))}
            </g>
          </svg>
          <Building className="origin-dusk text-gold-400 [--wall:var(--color-brand-950)]" />
          <Building className="origin-day text-brand-900 [--wall:var(--color-cream)]" />
        </div>
        <ol className="origin-steps">
          {origin.steps.map((step, i) => (
            <li key={step.digit} style={{ "--i": i } as React.CSSProperties}>
              <span className="origin-step-year">
                {origin.decade}
                {step.digit}
              </span>{" "}
              {step.text}
              {i === origin.steps.length - 1 && (
                <div>
                  <TextLink href={origin.link.href} arrow>
                    {origin.link.label}
                  </TextLink>
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
