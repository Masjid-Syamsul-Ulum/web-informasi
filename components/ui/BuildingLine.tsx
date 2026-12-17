/** Garis gedung MSU. Warna mengikuti `text-*`. Pakai sebagai siluet di cakrawala `Sky` atau di bagian bawah section malam. */
export function BuildingLine({ className = "" }: { className?: string }) {
  return <div aria-hidden className={`mask-building aspect-[2632/1394] w-full bg-current ${className}`} />;
}
