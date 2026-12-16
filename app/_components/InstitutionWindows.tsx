"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { TextLink } from "@/components/ui/TextLink";
import type { AutonomousBody } from "@/content/types";

// Bingkai jendela gedung MSU: yang besar lebar dan kakinya memanjang, yang kecil ramping
function WindowFrame({ large }: { large: boolean }) {
  return large ? (
    <svg aria-hidden viewBox="0 0 200 340" className="window-frame">
      <path className="lattice" strokeWidth="4" d="M29 138H171M100 34V138M29 96V258M171 96V258" />
      <path className="lattice" strokeWidth="2.5" d="M64 64V138M136 64V138M44 88H156M29 113H171" />
      <path className="moulding" strokeWidth="4" d="M25 261H175" />
      <path className="moulding" strokeWidth="6" d="M22 90V338M178 90V338" />
      <path className="moulding" strokeWidth="10" d="M12 97L100 20L188 97" />
    </svg>
  ) : (
    <svg aria-hidden viewBox="0 0 100 226" className="window-frame">
      <path className="lattice" strokeWidth="2.5" d="M17 92H83M50 26V92M18 62V196M82 62V196M18 72H82" />
      <path className="moulding" strokeWidth="3" d="M14 198H86" />
      <path className="moulding" strokeWidth="4" d="M13 55V224M87 55V224" />
      <path className="moulding" strokeWidth="7" d="M6 59L50 15L94 59" />
    </svg>
  );
}

// Lampu berjalan dari jendela ke jendela, lalu mengikuti kursor, sentuhan, atau fokus keyboard.
export function InstitutionWindows({ bodies, link }: { bodies: AutonomousBody[]; link: { label: string; href: string } }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(3);
  const [inView, setInView] = useState(false);
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0.3 });
    observer.observe(ref.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!inView || touched || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = setInterval(() => setActive((i) => (i + 1) % bodies.length), 3200);
    return () => clearInterval(timer);
  }, [inView, touched, bodies.length]);

  const select = (index: number) => {
    setTouched(true);
    setActive(index);
  };

  return (
    <>
      <div ref={ref} data-floor={bodies[active].description ? 1 : 2} className="facade" style={{ "--lamp": inView ? active : -4 } as React.CSSProperties}>
        <div aria-hidden className="facade-wall" />
        <ul className="facade-windows">
          {bodies.map((body, i) => {
            const large = Boolean(body.description);
            return (
              <li key={body.shortName} data-large={large || undefined} style={{ "--i": i } as React.CSSProperties}>
                <button
                  type="button"
                  aria-pressed={i === active}
                  aria-label={body.name}
                  onPointerEnter={() => select(i)}
                  onFocus={() => select(i)}
                  onClick={() => select(i)}
                  className="window"
                >
                  <span aria-hidden className="window-glass">
                    <Image src={body.logo.src} alt="" width={body.logo.width} height={body.logo.height} sizes="160px" className="window-logo" />
                  </span>
                  <WindowFrame large={large} />
                </button>
              </li>
            );
          })}
        </ul>
        <div aria-hidden className="facade-roof">
          <svg viewBox="0 0 1600 220" preserveAspectRatio="none" fill="currentColor">
            <path d="M0 0H1600V212Q800 -104 0 212Z" />
          </svg>
          <span />
        </div>
      </div>
      <div className="mt-8 flex flex-wrap items-baseline justify-between gap-x-10 gap-y-5">
        <p aria-live={touched ? "polite" : "off"} className="min-h-[3em] text-xl tracking-tight sm:min-h-0 sm:text-3xl">
          <span key={active} className="caption-in inline-block">
            <strong className="font-extrabold">{bodies[active].shortName}</strong> <span className="font-light text-white/70">{bodies[active].summary}</span>
          </span>
        </p>
        <TextLink href={link.href} arrow>{link.label}</TextLink>
      </div>
    </>
  );
}
