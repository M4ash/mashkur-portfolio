import { skillGroups } from "@/data/profile";

export const chipTones = [
  "bg-ocean/10 text-ocean ring-ocean/20",
  "bg-rose/10 text-rose ring-rose/20",
  "bg-sky/10 text-sky ring-sky/20",
  "bg-clay/10 text-clay ring-clay/20",
  "bg-moss/10 text-moss ring-moss/20",
  "bg-gold/10 text-gold ring-gold/20",
];

export function SkillCloud() {
  return (
    <div className="grid gap-5 md:grid-cols-2">
      {skillGroups.map((group, groupIndex) => {
        const tone = chipTones[groupIndex % chipTones.length];
        return (
          <article key={group.label} className="card">
            <h3 className="flex items-center gap-3 text-lg font-semibold text-ink">
              <span className={`h-2.5 w-2.5 rounded-full ring-4 ${tone}`} aria-hidden="true" />
              {group.label}
            </h3>
            <div className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span key={skill} className={`rounded-full px-3 py-1 text-sm font-medium ring-1 ring-inset ${tone}`}>
                  {skill}
                </span>
              ))}
            </div>
          </article>
        );
      })}
    </div>
  );
}
