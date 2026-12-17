import { IconDonation } from "@/components/icons";
import { Button } from "@/components/ui/Button";
import { MsuWindow } from "@/components/ui/MsuWindow";

type DonationCardProps = {
  title: string;
  description: string;
  collected: number;
  target: number;
  href: string;
};

const rupiah = new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", maximumFractionDigits: 0 });

/**
 * Program infak. Cahaya mengisi jendela setinggi dana yang terkumpul, jadi progres terlihat tanpa membaca angka.
 * Paling bagus di `Section tone="night"`. Angkanya harus data asli dari LAZISSU.
 */
export function DonationCard({ title, description, collected, target, href }: DonationCardProps) {
  const fill = Math.min(1, collected / target);

  return (
    <article className="grid grid-cols-[7.5rem_1fr] items-center gap-7 sm:grid-cols-[13rem_1fr] sm:gap-12">
      <div data-size="large" data-fill className="window cursor-default">
        <MsuWindow>
          <span className="window-fill" style={{ "--fill": fill } as React.CSSProperties} />
        </MsuWindow>
      </div>
      <div>
        <h3 className="text-2xl leading-tight font-extrabold tracking-tight text-balance text-brand-900 on-dark:text-white sm:text-4xl">{title}</h3>
        <p className="mt-3 max-w-md text-ink/75 on-dark:text-white/75 sm:text-lg">{description}</p>
        <p className="mt-6 text-ink/65 on-dark:text-white/65">
          <span className="block text-2xl font-bold tracking-tight text-brand-900 tabular-nums on-dark:text-gold-400 sm:text-3xl">{rupiah.format(collected)}</span>
          terkumpul dari {rupiah.format(target)}
        </p>
        <Button href={href} variant="gold" icon={IconDonation} className="mt-7">
          Infak
        </Button>
      </div>
    </article>
  );
}
