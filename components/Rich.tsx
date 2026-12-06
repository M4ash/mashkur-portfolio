// Renders text with **double-asterisk** segments emphasised as key points
// and [label](url) segments as external links.
export function Rich({ text }: { text: string }) {
  return (
    <>
      {text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, index) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          return (
            <strong key={index} className="hl">
              {part.slice(2, -2)}
            </strong>
          );
        }
        const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
        if (link) {
          return (
            <a
              key={index}
              href={link[2]}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-ocean underline decoration-ocean/30 underline-offset-2 transition hover:decoration-ocean"
            >
              {link[1]}
            </a>
          );
        }
        return part;
      })}
    </>
  );
}
