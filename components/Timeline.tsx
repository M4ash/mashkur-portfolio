import { Rich } from "@/components/Rich";

type TimelineDetail = string | {
  label: string;
  text: string;
};

type TimelineItem = {
  role?: string;
  degree?: string;
  organization?: string;
  institution?: string;
  url?: string;
  period: string;
  location?: string;
  result?: string;
  details?: TimelineDetail[] | string;
};

export function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <div className="relative space-y-4 before:absolute before:bottom-6 before:left-[7px] before:top-6 before:w-px before:bg-gradient-to-b before:from-ocean/50 before:via-clay/40 before:to-rose/30">
      {items.map((item) => (
        <article key={`${item.role ?? item.degree}-${item.period}`} className="group relative pl-8">
          <span className="bg-brand absolute left-0 top-6 h-[15px] w-[15px] rounded-full ring-4 ring-paper transition duration-300 group-hover:scale-125" aria-hidden="true" />
          <div className="card grid gap-3 md:grid-cols-[130px_1fr] md:gap-6">
            <div className="text-sm font-semibold text-clay">
              <p>{item.period}</p>
              {item.location ? <p className="mt-1 font-medium text-ink/50">{item.location}</p> : null}
            </div>
            <div>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
              <h3 className="text-xl font-semibold tracking-tight text-ink transition duration-300 group-hover:text-ocean">
                {item.role ?? item.degree}
              </h3>
              {item.result ? (
                <p className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-full bg-gold/10 px-3 py-1 text-xs font-semibold text-gold ring-1 ring-inset ring-gold/30">
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true">
                    <path d="m12 3 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9L12 3Z" />
                  </svg>
                  Result: {item.result}
                </p>
              ) : null}
            </div>
            <p className="mt-1 text-xs font-semibold uppercase tracking-[0.08em] text-ocean">
              {item.url ? (
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-ocean/30 underline-offset-2 transition hover:decoration-ocean"
                >
                  {item.organization ?? item.institution}
                </a>
              ) : (
                item.organization ?? item.institution
              )}
            </p>
            {Array.isArray(item.details) ? (
              <ul className="mt-3 list-disc space-y-1.5 pl-5 leading-7 text-ink/72 marker:text-clay">
                {item.details.map((detail) => (
                  <li key={typeof detail === "string" ? detail : `${detail.label}-${detail.text}`}>
                    {typeof detail === "string" ? (
                      <Rich text={detail} />
                    ) : (
                      <>
                        <span className="font-semibold text-ink">{detail.label}:</span>{" "}
                        <Rich text={detail.text} />
                      </>
                    )}
                  </li>
                ))}
              </ul>
            ) : item.details ? (
              <p className="mt-4 leading-7 text-ink/72"><Rich text={item.details} /></p>
            ) : null}
            </div>
          </div>
        </article>
      ))}
    </div>
  );
}
