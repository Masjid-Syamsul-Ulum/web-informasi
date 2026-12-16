// Logo resmi sebagai mask, jadi warnanya mengikuti text-* pada className.
export function Logo({ className = "" }: { className?: string }) {
  return (
    <span
      aria-hidden
      className={`block aspect-[1778/1087] bg-current mask-[url(/images/logo-syamsul-ulum.svg)] mask-contain mask-center mask-no-repeat ${className}`}
    />
  );
}
