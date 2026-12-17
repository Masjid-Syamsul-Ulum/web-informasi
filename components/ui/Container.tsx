/** Lebar isi yang sama untuk semua section, sejajar dengan header dan beranda. */
export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[108rem] px-5 sm:px-12 ${className}`}>{children}</div>;
}
