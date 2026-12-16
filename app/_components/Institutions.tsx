import { autonomousBodies } from "@/content/about";
import { institutions } from "@/content/home";
import { InstitutionWindows } from "./InstitutionWindows";

export function Institutions() {
  const bodies = institutions.order.map((name) => autonomousBodies.find((body) => body.shortName === name)!);

  return (
    <section data-tone="green" className="relative overflow-hidden bg-night pt-28 pb-16 text-white">
      <div className="mx-auto max-w-[108rem] px-5 sm:px-12">
        <h2 className="display relative z-1 max-sm:mb-5">
          {institutions.title} <span>{institutions.titleLight}</span>
        </h2>
        <InstitutionWindows bodies={bodies} link={institutions.link} />
      </div>
    </section>
  );
}
