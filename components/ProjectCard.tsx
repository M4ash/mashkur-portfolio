import { chipTones } from "@/components/SkillCloud";

type ProjectCardProps = {
  name: string;
  description: string;
  points: string[];
  stack: string[];
  href?: string;
  hrefLabel?: string;
};

export function ProjectCard({ name, description, points, stack, href, hrefLabel }: ProjectCardProps) {
  return (
    <article className="card flex flex-col">
      <h3 className="text-xl font-semibold tracking-tight text-ink">{name}</h3>
      <p className="mt-3 leading-7 text-ink/72">{description}</p>
      <ul className="mt-5 space-y-2 text-sm leading-6 text-ink/70">
        {points.map((point) => (
          <li key={point} className="flex gap-2">
            <span className="bg-brand mt-2 h-1.5 w-1.5 shrink-0 rounded-full" aria-hidden="true" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
      <div className="mt-auto flex flex-wrap gap-2 pt-5">
        {stack.map((item, index) => (
          <span key={item} className={`rounded-full px-3 py-1 text-xs font-medium ring-1 ring-inset ${chipTones[index % chipTones.length]}`}>
            {item}
          </span>
        ))}
      </div>
      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-1.5 self-start text-sm font-semibold text-ocean underline decoration-ocean/30 underline-offset-2 transition hover:decoration-ocean"
        >
          {hrefLabel ?? "View on GitHub"}
          <span aria-hidden="true">↗</span>
        </a>
      ) : null}
    </article>
  );
}
