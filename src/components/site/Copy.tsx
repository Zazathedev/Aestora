import type { Block } from "@/data/content";

export function Copy({ blocks }: { blocks: Block[] }) {
  return (
    <div className="prose-brand max-w-2xl text-base text-ink">
      {blocks.map((block, index) => {
        if (block.type === "h") {
          return (
            <h2 key={index} className="font-serif text-section text-deep">
              {block.text}
            </h2>
          );
        }
        if (block.type === "note") {
          return (
            <p key={index} className="mt-6 border-l-2 border-cedar bg-beige px-5 py-4 text-sm text-deep">
              {block.text}
            </p>
          );
        }
        if (block.type === "ul") {
          return (
            <ul key={index}>
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }
        return (
          <p key={index} className="text-ink/90">
            {block.text}
          </p>
        );
      })}
    </div>
  );
}

export function PageHero({ eyebrow, title, lede }: { eyebrow: string; title: string; lede: string }) {
  return (
    <header className="bg-ivory">
      <div className="wrap py-16 lg:py-24">
        <p className="eyebrow">{eyebrow}</p>
        <h1 className="mt-4 max-w-3xl font-serif text-title text-deep">{title}</h1>
        <p className="mt-5 max-w-xl text-lg text-ink">{lede}</p>
      </div>
    </header>
  );
}
