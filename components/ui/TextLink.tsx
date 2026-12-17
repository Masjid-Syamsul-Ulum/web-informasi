import Link from "next/link";
import { IconArrowRight } from "@/components/icons";

type TextLinkProps = {
  href: string;
  children: React.ReactNode;
  arrow?: boolean;
};

/** Tautan teks. Pakai `arrow` kalau berdiri sendiri, tanpa `arrow` kalau di dalam kalimat. */
export function TextLink({ href, children, arrow = false }: TextLinkProps) {
  return (
    <Link
      href={href}
      className="group/link inline-flex items-center gap-2 rounded-sm font-semibold text-brand-900 on-dark:font-medium on-dark:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-gold-400"
    >
      <span className="bg-[linear-gradient(currentColor,currentColor)] bg-[length:0%_1.5px] bg-left-bottom bg-no-repeat pb-0.5 transition-[background-size] duration-300 ease-out group-hover/link:bg-[length:100%_1.5px]">{children}</span>
      {arrow && <IconArrowRight className="size-4 text-brand-700 on-dark:text-gold-400" />}
    </Link>
  );
}
