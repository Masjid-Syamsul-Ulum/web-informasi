import Link from "next/link";
import { IconArrowRight, type Icon } from "@/components/icons";

type ButtonProps = Omit<React.ComponentProps<"button">, "children"> & {
  children: string;
  variant?: "gold" | "primary" | "ghost" | "outline" | "light";
  size?: "md" | "sm";
  href?: string;
  icon?: Icon;
};

/**
 * Aksi utama, dengan jendela MSU di ujungnya. Saat disentuh, lampu jendela menyala dan cahayanya tumpah ke tombol.
 * Di latar gelap: `gold` (satu per layar) dan `ghost`. Di latar krem: `primary` dan `outline`.
 * `icon` mengisi jendelanya kalau ada yang artinya pas (IconLocation, IconDonation, IconKey). Tanpa `icon`, isinya panah.
 * Label paling banyak tiga kata, kalau tidak, tombolnya meluber di HP. Contoh: "Pinjam ruang", "Lihat pengurus".
 */
export function Button({ variant = "primary", size = "md", href, icon: ActionIcon = IconArrowRight, className = "", children, ...props }: ButtonProps) {
  const classes = `btn btn-${variant} ${size === "sm" ? "btn-sm" : ""} ${className}`;

  const content = (
    <>
      <span className="btn-label" data-label={children}>
        {children}
      </span>
      <span aria-hidden className="lamp-window">
        <ActionIcon />
      </span>
    </>
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {content}
      </Link>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
