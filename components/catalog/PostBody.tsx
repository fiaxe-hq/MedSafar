import type { ReactNode } from "react";
import { SquareIcon } from "@phosphor-icons/react/dist/ssr/Square";
import Link from "@/components/ui/Link";
import { Figure } from "@/components/ui/Pending";

/**
 * Turns [words](/page) into a link (only pages of this site and https addresses),
 * [3] into a small number that jumps to source 3 under the article, and
 * **words** into bold.
 */
function rich(text: string): ReactNode[] {
  return text
    .split(/(\[[^\]]+\]\((?:\/|https:\/\/)[^)\s]*\)|\s?\[\d+\](?!\()|\*\*[^*]+\*\*)/g)
    .map((part, i) => {
      const bold = /^\*\*([^*]+)\*\*$/.exec(part);
      if (bold) {
        return (
          <strong key={i} className="font-semibold text-ink">
            {bold[1]}
          </strong>
        );
      }
      const cite = /^\s?\[(\d+)\]$/.exec(part);
      if (cite) {
        return (
          <sup key={i} className="ms-0.5 text-[0.65em] leading-none">
            <a
              href={`#source-${cite[1]}`}
              aria-label={`Source ${cite[1]}`}
              className="text-ink-3 transition-colors hover:text-accent hover:underline"
            >
              [{cite[1]}]
            </a>
          </sup>
        );
      }
      const link = /^\[([^\]]+)\]\(([^)]+)\)$/.exec(part);
      if (!link) return part;
      const style = "text-accent underline underline-offset-4 transition-colors hover:text-accent-hover";
      return link[2].startsWith("/") ? (
        <Link key={i} href={link[2]} className={style}>
          {link[1]}
        </Link>
      ) : (
        <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer" className={style}>
          {link[1]}
        </a>
      );
    });
}

/** The cells of a "| a | b |" line. */
const cells = (line: string) =>
  line
    .replace(/^\||\|\s*$/g, "")
    .split("|")
    .map((cell) => cell.trim());

/** An address for a heading, such as "which-hospitals-offer-knee-replacement". */
function anchor(heading: string, n: number): string {
  const slug = heading
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  // Other scripts leave nothing behind, so those headings are numbered.
  return slug.length > 3 ? slug : `part-${n + 1}`;
}

/** The main headings of a post, in order, for its list of contents. */
export function postHeadings(body: string[]): { id: string; text: string }[] {
  return body
    .filter((block) => block.startsWith("## "))
    .map((block, n) => ({ id: anchor(block.slice(3), n), text: block.slice(3) }));
}

/** Whole minutes to read a post, at 200 words a minute. */
export function readingMinutes(body: string[]): number {
  return Math.max(1, Math.round(body.join(" ").split(/\s+/).length / 200));
}

/** First line is the header. On a phone, a table of three or more columns
 *  becomes a list of rows, so nothing has to be scrolled sideways. */
function Table({ lines }: { lines: string[] }) {
  const [head, ...rows] = lines.map(cells);
  const wide = head.length > 2;
  return (
    <div className="overflow-x-auto rounded-lg border border-hairline">
      <table className={`w-full border-collapse text-start text-base ${wide ? "max-sm:block" : ""}`}>
        <thead className={wide ? "max-sm:sr-only" : ""}>
          <tr className="bg-accent-quiet">
            {head.map((cell, i) => (
              <th key={i} scope="col" className="px-4 py-3 text-start align-top text-sm font-semibold text-ink sm:px-5">
                {rich(cell)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className={wide ? "max-sm:block" : ""}>
          {rows.map((row, i) => (
            <tr key={i} className={`border-t border-hairline ${wide ? "max-sm:block max-sm:px-4 max-sm:py-4 max-sm:first:border-t-0" : ""}`}>
              {row.map((cell, j) =>
                j === 0 ? (
                  <th
                    key={j}
                    scope="row"
                    className={`px-4 py-3.5 text-start align-top font-semibold text-ink sm:px-5 ${wide ? "max-sm:block max-sm:p-0" : ""}`}
                  >
                    {rich(cell)}
                  </th>
                ) : (
                  <td
                    key={j}
                    className={`px-4 py-3.5 align-top text-ink-2 tabular-nums sm:px-5 ${wide ? "max-sm:mt-1 max-sm:block max-sm:p-0" : ""}`}
                  >
                    {rich(cell)}
                  </td>
                ),
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/**
 * The text of a blog post. Each entry is a paragraph, unless it starts with:
 *   "## " or "### "       a heading, or a smaller one
 *   "> "                  a note that stands out
 *   "![what it shows](/photos/x.jpg)"  a photo
 * or every line of it starts with:
 *   "- "                  a list
 *   "- [ ] "              a checklist, for things to ask or to send
 *   "| "                  a table; the first line is its header
 *   "= label | value"     the key facts, at the top of a post
 * No scroll effects here: text that fades in is harder to read.
 */
export function PostBody({ body }: { body: string[] }) {
  const headings = postHeadings(body);
  let h2 = 0;

  return body.map((block, i) => {
    if (block.startsWith("## ")) {
      return (
        <h2
          key={i}
          id={headings[h2++].id}
          className="scroll-mt-28 pt-8 text-2xl font-semibold tracking-[-0.02em] text-balance text-ink first:pt-0 sm:pt-10"
        >
          {block.slice(3)}
        </h2>
      );
    }
    if (block.startsWith("### ")) {
      return (
        <h3 key={i} className="pt-2 text-xl font-semibold tracking-[-0.015em] text-ink">
          {block.slice(4)}
        </h3>
      );
    }
    if (block.startsWith("> ")) {
      return (
        <p key={i} className="rounded-lg bg-accent-soft px-5 py-4 text-base text-ink sm:px-6 sm:py-5">
          {rich(block.slice(2))}
        </p>
      );
    }
    const photo = /^!\[([^\]]*)\]\((\/[^)\s]+)\)$/.exec(block);
    if (photo) {
      return (
        <Figure
          key={i}
          picture={{ src: photo[2], alt: photo[1], pending: false }}
          ratio="aspect-[16/9]"
          className="relative"
          sizes="(min-width: 1024px) 44rem, 100vw"
        />
      );
    }

    const lines = block.split("\n");
    const every = (start: string) => lines.every((line) => line.startsWith(start));
    if (every("= ")) {
      return (
        <dl key={i} className="border-y border-line">
          {lines.map((line, j) => {
            const [label, value = ""] = cells(line.slice(2));
            return (
              <div
                key={j}
                className="grid gap-0.5 border-b border-hairline py-3.5 last:border-b-0 sm:grid-cols-[12rem_1fr] sm:gap-6"
              >
                <dt className="text-base text-ink-3">{label}</dt>
                <dd className="text-base font-medium text-ink">{rich(value)}</dd>
              </div>
            );
          })}
        </dl>
      );
    }
    if (every("|")) return <Table key={i} lines={lines} />;
    if (every("- [ ] ")) {
      return (
        <ul key={i} className="space-y-3 text-lg text-ink-2">
          {lines.map((line, j) => (
            <li key={j} className="flex items-start gap-3">
              <SquareIcon size={20} className="mt-[0.3rem] shrink-0 text-accent" aria-hidden />
              <span className="min-w-0">{rich(line.slice(6))}</span>
            </li>
          ))}
        </ul>
      );
    }
    if (every("- ")) {
      return (
        <ul key={i} className="list-disc space-y-2 ps-6 text-lg text-ink-2 marker:text-accent">
          {lines.map((line, j) => (
            <li key={j}>{rich(line.slice(2))}</li>
          ))}
        </ul>
      );
    }
    return (
      <p key={i} className="text-lg text-ink-2">
        {rich(block)}
      </p>
    );
  });
}
