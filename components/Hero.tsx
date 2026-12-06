import { Rich } from "@/components/Rich";
import { profile } from "@/data/profile";

export function Hero() {
  return (
    <section id="about" className="py-12 motion-safe:animate-fade-up md:py-16">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_320px] lg:gap-16">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-ocean/20 bg-ocean/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-ocean">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-moss opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-moss" />
            </span>
            {profile.openTo}
          </p>
          <h1 className="mt-5 max-w-4xl text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl">
            <span className="text-gradient">{profile.name}</span>
          </h1>
          <p className="mt-5 max-w-2xl text-xl font-medium leading-8 text-ink/80">
            {profile.title}
          </p>
          <div className="mt-6 space-y-4 text-base leading-8 text-ink/65 md:text-lg">
            {profile.summary.map((paragraph) => (
              <p key={paragraph}><Rich text={paragraph} /></p>
            ))}
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href={profile.cv} download className="btn-primary">
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M12 4v11m0 0-4-4m4 4 4-4M5 20h14" />
              </svg>
              Download CV
            </a>
            {profile.links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="btn-outline"
                {...(link.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <aside className="relative mx-auto w-full max-w-[300px] lg:max-w-none">
          <div className="bg-brand absolute -inset-3 rounded-[2rem] opacity-10 blur-2xl" aria-hidden="true" />
          <div className="relative rounded-3xl border border-ink/10 bg-surface p-4 shadow-card-hover">
            <div className="rounded-2xl bg-ink/10 p-px">
              <div className="aspect-[4/5] overflow-hidden rounded-[13px] bg-mist">
                <img
                  src={profile.photo}
                  alt={`Portrait of ${profile.name}`}
                  className="h-full w-full object-cover object-top transition duration-700 hover:scale-105"
                />
              </div>
            </div>
            <div className="mt-4 px-1">
              <span className="inline-flex rounded-full bg-moss/10 px-3 py-1 text-xs font-semibold text-moss ring-1 ring-inset ring-moss/25">
                {profile.currentRole}
              </span>
              <p className="mt-3 font-semibold text-ink">{profile.name}</p>
              <p className="text-sm text-ink/60">{profile.location}</p>
            </div>
          </div>
        </aside>
      </div>
    </section>
  );
}
