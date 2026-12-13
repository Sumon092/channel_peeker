import Link from "next/link";
import type { ReactNode } from "react";
import type { DepthSection, DepthTable, ToolDepthPack } from "@/lib/tool-depth";
import { SectionHeading } from "./section-heading";

function richLine(text: string): ReactNode {
  const parts: ReactNode[] = [];
  const re = /\*\*(.+?)\*\*|\[(.+?)\]\((.+?)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    if (m[1] !== undefined) parts.push(<strong key={key++}>{m[1]}</strong>);
    else {
      const href = m[3];
      const label = m[2];
      parts.push(
        /^https?:\/\//.test(href) ? (
          <a key={key++} href={href} target="_blank" rel="noopener noreferrer" className="font-medium text-accent-strong underline">
            {label}
          </a>
        ) : (
          <Link key={key++} href={href} className="font-medium text-accent-strong underline">
            {label}
          </Link>
        ),
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts.length ? <>{parts}</> : text;
}

function TableView({ table }: { table: DepthTable }) {
  return (
    <table>
      {table.caption ? <caption className="caption-bottom pt-2 text-left text-sm text-muted">{table.caption}</caption> : null}
      <thead>
        <tr>
          {table.head.map((h) => (
            <th key={h} scope="col">
              {h}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {table.rows.map((row) => (
          <tr key={row.join("|")}>
            {row.map((cell, i) => (
              <td key={`${i}-${cell}`}>{cell}</td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function DepthSectionView({ section }: { section: DepthSection }) {
  return (
    <section className="mx-auto max-w-3xl scroll-mt-20 px-4 pb-20 sm:px-6">
      <SectionHeading eyebrow={section.eyebrow} title={section.title} />
      <div className="prose-cp mt-6">
        {section.paragraphs.map((p) => (
          <p key={p.slice(0, 48)}>{richLine(p)}</p>
        ))}
        {section.bullets && section.bullets.length > 0 ? (
          <ul>
            {section.bullets.map((b) => (
              <li key={b.slice(0, 48)}>{richLine(b)}</li>
            ))}
          </ul>
        ) : null}
        {section.tables?.map((t) => (
          <TableView key={t.caption ?? t.head.join("-")} table={t} />
        ))}
      </div>
    </section>
  );
}

/** English-only depth pack body (worked example + extra sections). */
export function DepthPackSections({ pack }: { pack: ToolDepthPack }) {
  return (
    <>
      <DepthSectionView section={pack.resultExample} />
      {pack.extraSections.map((s) => (
        <DepthSectionView key={s.title} section={s} />
      ))}
    </>
  );
}
