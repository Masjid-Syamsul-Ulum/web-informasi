import type { Icon } from "@/components/icons";

type IconButtonProps = {
  label: string;
  icon: Icon;
  href?: string;
  iconClassName?: string;
} & Omit<React.ComponentProps<"button">, "children">;

/**
 * Tombol yang seluruhnya berupa jendela MSU, untuk ikon tanpa tulisan: menu, media sosial, panah geser.
 * `label` wajib karena dibaca pembaca layar dan muncul sebagai keterangan.
 */
export function IconButton({ label, icon: ActionIcon, href, iconClassName = "", className = "", ...props }: IconButtonProps) {
  const content = (
    <span aria-hidden className="lamp-window">
      <ActionIcon className={iconClassName} />
    </span>
  );
  const classes = `icon-btn ${className}`;

  if (href) {
    return (
      <a href={href} aria-label={label} title={label} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button type="button" aria-label={label} className={classes} {...props}>
      {content}
    </button>
  );
}
