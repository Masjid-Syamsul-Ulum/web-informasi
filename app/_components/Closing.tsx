import Image from "next/image";
import { IconDonation, IconLocation } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { closing, hero } from "@/content/home";

// Huruf judul merapat satu per satu, seperti saf sebelum sholat dimulai.
function Letters({ text, from }: { text: string; from: number }) {
  return Array.from(text, (letter, i) => (
    <span key={i} style={{ "--i": from + i } as React.CSSProperties}>
      {letter}
    </span>
  ));
}

export function Closing() {
  return (
    <section data-dark data-scene className="scene closing">
      <span id="lokasi" className="scene-anchor" />
      <div className="scene-stage scene-dissolve">
        <div className="absolute inset-0">
          <Image src={closing.image.src} alt={closing.image.alt} fill sizes="(max-aspect-ratio: 1) 70vh, 100vw" className="object-cover object-[70%_40%]" />
        </div>
        <div className="absolute inset-0 bg-linear-to-t from-night via-dusk/45 via-45% to-transparent to-80%" />
        <div className="scene-copy absolute inset-x-0 bottom-[calc(100lvh-100svh)] mx-auto max-w-[108rem] px-5 pb-16 sm:px-12">
          <h2 aria-label={`${closing.title} ${closing.titleLight}`} className="closing-title">
            <strong aria-hidden>
              <Letters text={closing.title} from={0} />
            </strong>{" "}
            <span aria-hidden>
              <Letters text={closing.titleLight} from={closing.title.length + 1} />
            </span>
          </h2>
          <div className="mt-8 flex flex-wrap items-center justify-between gap-6">
            <p className="text-lg text-white/80">{closing.description}</p>
            <div className="flex flex-wrap gap-3">
              <Button href={hero.route.href} variant="ghost" icon={IconLocation}>
                {hero.route.label}
              </Button>
              <Button href={closing.infak.href} variant="gold" icon={IconDonation}>
                {closing.infak.label}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
