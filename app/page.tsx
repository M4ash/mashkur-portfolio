import { DatedList } from "@/components/DatedList";
import { Hero } from "@/components/Hero";
import { Highlights } from "@/components/Highlights";
import { Nav } from "@/components/Nav";
import { ProjectCard } from "@/components/ProjectCard";
import { Section } from "@/components/Section";
import { SkillCloud } from "@/components/SkillCloud";
import { Timeline } from "@/components/Timeline";
import {
  certifications,
  cocurricular,
  conferences,
  education,
  experience,
  profile,
  projects,
  publications,
  references,
} from "@/data/profile";

const personalInfo = [
  { label: "Name", value: profile.name },
  { label: "Location", value: profile.location },
  { label: "Email", value: profile.email, href: `mailto:${profile.email}` },
  { label: "Alternate email", value: profile.altEmail, href: `mailto:${profile.altEmail}` },
  { label: "Phone / WhatsApp", value: profile.phoneDisplay, href: `tel:${profile.phone}` },
  { label: "Phone (Bangladesh)", value: profile.altPhoneDisplay, href: `tel:${profile.altPhone}` },
  { label: "LinkedIn", value: "linkedin.com/in/syed-mashkur-billah", href: profile.linkedin },
  { label: "GitHub", value: "github.com/M4ash", href: profile.github },
  { label: "Google Scholar", value: "Syed Mashkur Billah", href: profile.scholar },
  { label: "ResearchGate", value: "Syed Mashkur", href: profile.researchgate },
  { label: "Nationality", value: profile.nationality },
];

const linkClass = "text-ocean underline decoration-ocean/30 underline-offset-2 transition hover:decoration-ocean";

export default function Home() {
  return (
    <>
      <Nav />
      <main className="mx-auto max-w-6xl px-5 md:px-8">
        <Hero />
        <Highlights />

        {/* 1. Personal information */}
        <Section id="personal" eyebrow="Profile" title="Personal information">
          <div className="card">
            <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">
              {personalInfo.map((row) => (
                <div key={row.label} className="border-b border-ink/10 pb-3 last:border-0 sm:[&:nth-last-child(2)]:border-0">
                  <dt className="text-xs font-semibold uppercase tracking-[0.14em] text-ink/50">{row.label}</dt>
                  <dd className="mt-1 font-medium text-ink">
                    {row.href ? (
                      <a
                        href={row.href}
                        className={`break-all ${linkClass}`}
                        {...(row.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      >
                        {row.value}
                      </a>
                    ) : (
                      row.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        {/* 2. Education */}
        <Section id="education" eyebrow="Education" title="Education and training">
          <Timeline items={education} />
        </Section>

        {/* 3. Work experience */}
        <Section id="experience" eyebrow="Work" title="Work experience">
          <Timeline items={experience} />
        </Section>

        {/* 4. Publications */}
        <Section id="publications" eyebrow="Research" title="Publications">
          <Timeline items={publications} />
        </Section>

        {/* 5. Conferences & seminars */}
        <Section id="conferences" eyebrow="Events" title="Conferences & seminars">
          <DatedList items={conferences} />
        </Section>

        {/* 6. Projects */}
        <Section id="projects" eyebrow="Projects" title="Projects">
          <div className="grid gap-5 lg:grid-cols-2">
            {projects.map((project) => (
              <ProjectCard key={project.name} {...project} />
            ))}
          </div>
        </Section>

        {/* 7. Skills */}
        <Section id="expertise" eyebrow="Skills" title="Skills and expertise">
          <SkillCloud />
        </Section>

        {/* 8. Certifications */}
        <Section id="certifications" eyebrow="Certifications" title="Certifications & awards">
          <DatedList items={certifications} />
        </Section>

        {/* 9. Co-curricular */}
        <Section id="cocurricular" eyebrow="Beyond class" title="Co-curricular activities">
          <DatedList items={cocurricular} />
        </Section>

        {/* 10. Recommendations */}
        <Section id="references" eyebrow="References" title="Recommendations">
          <div className="grid gap-5 md:grid-cols-2">
            {references.map((ref) => (
              <article key={ref.name} className="card">
                <h3 className="text-lg font-semibold text-ink">{ref.name}</h3>
                <p className="mt-1 text-sm font-semibold text-clay">{ref.title}</p>
                <p className="text-sm text-ink/65">{ref.organization}</p>
                <dl className="mt-4 space-y-1.5 text-sm">
                  <div className="flex gap-2">
                    <dt className="w-12 shrink-0 text-ink/50">E-mail</dt>
                    <dd className="break-all">
                      <a href={`mailto:${ref.email}`} className={linkClass}>
                        {ref.email}
                      </a>
                    </dd>
                  </div>
                  <div className="flex gap-2">
                    <dt className="w-12 shrink-0 text-ink/50">Profile</dt>
                    <dd className="break-all">
                      <a href={ref.link} target="_blank" rel="noopener noreferrer" className={linkClass}>
                        {ref.linkLabel}
                      </a>
                    </dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </Section>

        <Section id="contact" eyebrow="Contact" title="Let's build trustworthy AI systems together">
          <div className="bg-brand relative overflow-hidden rounded-3xl p-8 text-white shadow-card-hover md:p-10">
            <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
            <div className="absolute -bottom-20 left-1/3 h-48 w-48 rounded-full bg-amber-300/25 blur-3xl" aria-hidden="true" />
            <div className="relative grid gap-8 md:grid-cols-[1fr_280px] md:items-center">
              <div>
                <p className="max-w-2xl text-xl leading-8 text-white/90">
                  Open to doctoral research positions and collaborations in AI systems, RAG and software
                  architecture, as well as AI, data and software engineering roles.
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${profile.email}`}
                    className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-ocean shadow-lg transition duration-300 hover:-translate-y-0.5 dark:text-[rgb(54_79_199)]"
                  >
                    Send email
                  </a>
                  <a
                    href={profile.cv}
                    download
                    className="rounded-full border border-white/40 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white/10"
                  >
                    Download CV
                  </a>
                  <a
                    href={profile.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-full border border-white/40 px-5 py-3 text-sm font-semibold text-white transition duration-300 hover:-translate-y-0.5 hover:bg-white/10"
                  >
                    LinkedIn
                  </a>
                </div>
              </div>
              <address className="not-italic rounded-2xl bg-white/15 p-6 text-sm leading-7 text-white/90 backdrop-blur">
                <p className="font-semibold text-white">{profile.name}</p>
                <p>{profile.location}</p>
                <p className="break-all">{profile.email}</p>
                <p>{profile.phoneDisplay}</p>
                <p>{profile.altPhoneDisplay}</p>
              </address>
            </div>
          </div>
        </Section>
      </main>
      <footer className="relative border-t border-ink/10 px-5 py-8 md:px-8">
        <div className="bg-brand absolute inset-x-0 top-0 h-px opacity-60" aria-hidden="true" />
        <div className="mx-auto flex max-w-6xl flex-col gap-3 text-sm text-ink/60 md:flex-row md:items-center md:justify-between">
          <p>© 2026 {profile.name}</p>
          <p>AI systems, RAG architectures and data-driven software.</p>
        </div>
      </footer>
    </>
  );
}
