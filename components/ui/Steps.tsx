/**
 * Alur berurutan, misalnya peminjaman ruang atau pendaftaran. Tiga sampai lima langkah.
 * `title` berupa kata kerja pendek ("Isi formulir"), `description` satu kalimat.
 */
export function Steps({ steps }: { steps: { title: string; description: string }[] }) {
  return (
    <ol className="grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-[repeat(auto-fit,minmax(12rem,1fr))]">
      {steps.map((step, i) => (
        <li key={step.title} className="max-sm:grid max-sm:grid-cols-[4rem_1fr] max-sm:gap-4">
          <span className="block text-7xl leading-none font-extralight tracking-[-0.06em] text-brand-900 tabular-nums on-dark:text-gold-400 sm:text-8xl">{i + 1}</span>
          <div className="sm:mt-6">
            <p className="text-xl font-bold tracking-tight text-brand-900 on-dark:text-white">{step.title}</p>
            <p className="mt-1.5 max-w-xs leading-relaxed text-ink/75 on-dark:text-white/75">{step.description}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
