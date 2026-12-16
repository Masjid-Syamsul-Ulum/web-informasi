import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { rooms } from "@/content/home";

// Masuk lewat jendela tengah gedung di adegan sejarah, lalu ruang utama memenuhi layar.
export function Rooms() {
  return (
    <section data-tone="green" data-scene className="scene rooms">
      <span id="ruang" className="scene-anchor" />
      <div className="scene-stage rooms-stage">
        <div className="rooms-photo absolute inset-0">
          <Image src={rooms.image.src} alt={rooms.image.alt} fill sizes="(max-aspect-ratio: 1) 70vh, 100vw" className="object-cover" />
        </div>
        <div className="absolute inset-0 bg-linear-to-t from-dusk/95 via-dusk/45 via-35% to-transparent to-62%" />
        <div className="scene-copy absolute inset-x-0 bottom-[calc(100lvh-100svh)] mx-auto flex max-w-[108rem] flex-wrap items-end justify-between gap-10 px-5 pb-14 sm:px-12">
          <div>
            <h2 className="display">
              {rooms.title} <span className="block">{rooms.titleLight}</span>
            </h2>
            <Button href={rooms.cta.href} variant="gold" className="mt-8">
              {rooms.cta.label}
            </Button>
          </div>
          <ul className="rooms-list">
            {rooms.list.map((room) => (
              <li key={room.name}>
                <a href={rooms.cta.href}>
                  {room.name} <small>{room.capacity} orang</small>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
