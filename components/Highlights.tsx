import { highlights } from "@/data/profile";

const tones = ["text-ocean", "text-clay", "text-sky", "text-moss", "text-rose"];

export function Highlights() {
  return (
    <section aria-label="Key highlights" className="pb-6 motion-safe:animate-fade-up">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        {highlights.map((item, index) => (
          <div key={item.label} className="card px-4 py-3 last:col-span-2 sm:last:col-span-1">
            <p className={`text-2xl font-bold leading-tight tracking-tight ${tones[index % tones.length]}`}>{item.value}</p>
            <p className="mt-0.5 text-sm font-semibold leading-snug text-ink">{item.label}</p>
            <p className="text-xs leading-snug text-ink/55">{item.detail}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
