type SectionProps = {
  eyebrow?: string;
  title: string;
  children: React.ReactNode;
  id?: string;
};

export function Section({ eyebrow, title, children, id }: SectionProps) {
  return (
    <section id={id} className="scroll-mt-20 py-10 motion-safe:animate-fade-up md:py-12">
      <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[200px_minmax(0,1fr)] lg:gap-10">
        <div className="lg:sticky lg:top-24 lg:self-start">
          {eyebrow ? (
            <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.24em] text-clay">
              <span className="bg-brand h-1.5 w-6 rounded-full" aria-hidden="true" />
              {eyebrow}
            </p>
          ) : null}
          <h2 className="mt-3 text-2xl font-bold tracking-tight text-ink md:text-3xl">
            {title}
          </h2>
        </div>
        <div className="min-w-0">{children}</div>
      </div>
    </section>
  );
}
