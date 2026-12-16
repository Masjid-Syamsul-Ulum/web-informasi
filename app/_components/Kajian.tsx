import Image from "next/image";
import { TextLink } from "@/components/ui/TextLink";
import { kajian } from "@/content/home";

// Jam kajian jatuh sebagai cahaya matahari di lantai plaza, lalu bergeser saat hari makin sore.
export function Kajian() {
  return (
    <section data-tone="green" data-scene className="scene kajian">
      <span id="kajian" className="scene-anchor" />
      <div className="scene-stage scene-dissolve">
        <div className="absolute inset-0">
          <Image src={kajian.image.src} alt={kajian.image.alt} fill sizes="(max-aspect-ratio: 1) 70vh, 100vw" className="object-cover" />
        </div>
        <div aria-hidden className="kajian-dusk absolute inset-0" />
        <p className="kajian-time">{kajian.time}</p>
        <div className="kajian-shade absolute inset-0" />
        <div className="scene-copy absolute inset-x-0 top-0 mx-auto max-w-[108rem] px-5 pt-32 sm:px-12 sm:pt-36">
          <h2 className="display">
            {kajian.title} <span className="block">{kajian.titleLight}</span>
          </h2>
          <p className="mt-6 max-w-xs text-lg text-white/85">{kajian.description}</p>
          <p className="mt-6">
            <TextLink href={kajian.link.href} arrow>{kajian.link.label}</TextLink>
          </p>
        </div>
      </div>
    </section>
  );
}
