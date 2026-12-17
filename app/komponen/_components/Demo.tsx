import { SectionHeading } from "@/components/ui/SectionHeading";

type DemoProps = {
  name: string;
  use: string;
  rule: string;
  code: string;
  children: React.ReactNode;
};

// Satu komponen di katalog: nama, kapan dipakai, cara menulisnya, lalu contoh hidupnya.
export function Demo({ name, use, rule, code, children }: DemoProps) {
  return (
    <article id={name.toLowerCase()} className="scroll-mt-28 not-first:pt-28 sm:not-first:pt-36">
      <div className="mb-14 grid gap-x-16 gap-y-8 lg:grid-cols-2 lg:items-end">
        <SectionHeading title={name} titleLight={use} description={rule} />
        <pre className="overflow-x-auto border-l-2 border-gold-400 py-1 pl-6 font-mono text-sm leading-relaxed text-brand-900 on-dark:text-white/85">{code}</pre>
      </div>
      {children}
    </article>
  );
}

export function Reference({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="not-first:mt-20">
      <h3 className="mb-8 text-2xl font-bold tracking-tight">{title}</h3>
      {children}
    </div>
  );
}

