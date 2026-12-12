import { type PostBlock } from "@/lib/posts";

function headingId(text: string) {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

export function PostBody({ blocks }: { blocks: PostBlock[] }) {
  return (
    <div className="mt-2">
      {blocks.map((block, index) => {
        if (block.type === "h2") {
          return (
            <h2
              key={index}
              id={headingId(block.text)}
              className="mt-12 scroll-mt-24 font-serif text-3xl leading-tight tracking-tight md:text-[34px]"
            >
              {block.text}
            </h2>
          );
        }

        if (block.type === "ul") {
          return (
            <ul
              key={index}
              className="mt-5 list-disc space-y-2 pl-5 text-[17px] leading-8 text-foreground/90 marker:text-clay"
            >
              {block.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          );
        }

        if (block.type === "quote") {
          return (
            <blockquote
              key={index}
              className="mt-8 border-l-2 border-clay pl-5 md:pl-6"
            >
              <p className="font-serif text-2xl leading-snug italic md:text-[28px]">
                {block.text}
              </p>
              {block.cite ? (
                <footer className="mt-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {block.cite}
                </footer>
              ) : null}
            </blockquote>
          );
        }

        if (block.type === "code") {
          return (
            <div key={index} className="mt-6">
              {block.lang ? (
                <p className="mb-2 font-mono text-[10px] uppercase tracking-[0.14em] text-muted-foreground">
                  {block.lang}
                </p>
              ) : null}
              <pre className="overflow-x-auto rounded-sm bg-ink p-4 font-mono text-[13px] leading-6 text-paper/90">
                <code>{block.text}</code>
              </pre>
            </div>
          );
        }

        return (
          <p
            key={index}
            className="mt-5 text-[17px] leading-8 text-foreground/90"
          >
            {block.text}
          </p>
        );
      })}
    </div>
  );
}
