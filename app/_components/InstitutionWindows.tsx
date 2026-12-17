"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { MsuWindow } from "@/components/ui/MsuWindow";
import { TextLink } from "@/components/ui/TextLink";
import type { AutonomousBody } from "@/content/types";

// Lampu berjalan dari jendela ke jendela, lalu mengikuti kursor, sentuhan, atau fokus keyboard.
export function InstitutionWindows({ bodies, link }: { bodies: AutonomousBody[]; link: { label: string; href: string } }) {
  const ref = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(3);
  // Belum diketahui sampai JavaScript jalan. Selama itu lampunya tetap menyala
  const [inView, setInView] = useState<boolean>();
  const [touched, setTouched] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.3) setInView(true);
        else if (!entry.isIntersecting) setInView(false);
      },
      { threshold: [0, 0.3] },
    );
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
      <div ref={ref} data-floor={bodies[active].description ? 1 : 2} className="facade" style={{ "--lamp": inView === false ? -4 : active } as React.CSSProperties}>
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
                  data-size={large ? "large" : "small"}
                  className="window"
                >
                  <MsuWindow size={large ? "large" : "small"}>
                    <Image src={body.logo.src} alt="" width={body.logo.width} height={body.logo.height} sizes="(min-width: 48rem) 160px, 16vw" className="window-logo" />
                  </MsuWindow>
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
