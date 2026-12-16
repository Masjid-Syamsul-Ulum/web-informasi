import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { hero } from "@/content/home";
import { PrayerLine } from "./PrayerLine";
import { WaterRipple } from "./WaterRipple";

export function Hero() {
  return (
    <section data-hero className="relative isolate flex min-h-svh flex-col justify-end overflow-hidden bg-night text-white">
      <div className="hero-drift absolute inset-0 -z-10">
        <div className="hero-photo absolute inset-0">
          <Image src={hero.image.src} alt={hero.image.alt} fill preload sizes="(max-aspect-ratio: 4/3) 60vh, 100vw" className="object-cover object-[50%_44%]" />
          <WaterRipple focusX={0.5} focusY={0.44} />
        </div>
      </div>
      <div className="absolute inset-0 -z-10 bg-linear-to-b from-night/75 to-transparent to-28%" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-[46%] bg-linear-to-t from-night from-4% via-night/60 via-45% to-transparent" />

      <div className="mx-auto w-full max-w-[108rem] px-5 pb-7 sm:px-12">
        <div className="@container overflow-y-clip">
          <h1 aria-label={`Masjid ${hero.name.join(" ")}`} className="hero-wordmark">
            {hero.name[0]} <span>{hero.name[1]}</span>
          </h1>
        </div>
        <div className="hero-settle my-8 flex flex-wrap items-center justify-between gap-5">
          <p className="text-base sm:text-lg">
            <strong className="font-bold">{hero.meaning}</strong> <span className="text-white/75">{hero.place}</span>
          </p>
          <Button href={hero.route.href} variant="ghost">
            {hero.route.label}
          </Button>
        </div>
        <PrayerLine />
      </div>
    </section>
  );
}
