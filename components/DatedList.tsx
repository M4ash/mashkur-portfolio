import { Rich } from "@/components/Rich";
import type { DatedItem } from "@/data/profile";

// CV-style list: date on the left, entry on the right.
export function DatedList({ items }: { items: DatedItem[] }) {
  return (
    <div className="card p-0">
      <ol className="divide-y divide-ink/10">
        {items.map((item) => (
          <li
            key={`${item.date}-${item.text}`}
            className="group grid gap-1 px-6 py-4 transition duration-200 hover:bg-mist/60 md:grid-cols-[190px_1fr] md:gap-6"
          >
            <p className="flex items-start gap-2 text-sm font-semibold text-clay">
              <span className="bg-brand mt-1.5 h-2 w-2 shrink-0 rounded-full transition duration-200 group-hover:scale-125" aria-hidden="true" />
              {item.date}
            </p>
            <p className="leading-7 text-ink/72">
              <Rich text={item.text} />
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
