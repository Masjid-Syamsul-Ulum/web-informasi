import Link from "next/link";
import { IconArrowUpRight } from "@/components/icons";

type ButtonProps = React.ComponentProps<"button"> & {
  variant?: "primary" | "gold" | "outline" | "light" | "ghost";
  href?: string;
  arrow?: boolean;
};

// --sheen: warna cahaya yang menyapu tombol saat hover
const variants = {
  primary: "bg-brand-900 text-white [--sheen:var(--color-gold-400)]",
  gold: "bg-gold-400 text-brand-950 [--sheen:var(--color-white)]",
  light: "bg-white text-brand-900 [--sheen:var(--color-gold-400)]",
  outline: "text-brand-900 ring-1 ring-inset ring-brand-900/25 hover:ring-brand-900/60 [--sheen:var(--color-gold-400)]",
  ghost: "bg-white/10 text-white ring-1 ring-inset ring-white/30 backdrop-blur-md hover:ring-white/70 [--sheen:var(--color-white)]",
};

export function Button({ variant = "primary", href, arrow = true, className = "", children, ...props }: ButtonProps) {
  const classes = `btn group/btn relative inline-flex h-12 items-center justify-center gap-2.5 overflow-hidden rounded-full px-6 font-semibold whitespace-nowrap transition-[scale,box-shadow] duration-300 ease-out active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-gold-400 ${variants[variant]} ${className}`;

  const content = (
    <>
      <span className="relative">{children}</span>
      {arrow && (
        <span aria-hidden className="relative size-4 overflow-hidden">
          <IconArrowUpRight className="size-4 transition-transform duration-400 ease-out motion-safe:group-hover/btn:translate-x-4 motion-safe:group-hover/btn:-translate-y-4" />
          <IconArrowUpRight className="absolute inset-0 size-4 -translate-x-4 translate-y-4 transition-transform duration-400 ease-out motion-safe:group-hover/btn:translate-0 motion-reduce:hidden" />
        </span>
      )}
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
