import { ChevronRight } from "lucide-react";
import Link from "next/link";
import { absoluteUrl } from "@/lib/site";
import { JsonLd } from "./json-ld";

export interface Crumb {
  name: string;
  path: string;
}

export function Breadcrumbs({ items, tone = "light", homeLabel = "Home" }: { items: Crumb[]; tone?: "light" | "dark"; homeLabel?: string }) {
  const all = [{ name: homeLabel, path: "/" }, ...items];
  const [base, hover, current] =
    tone === "dark" ? ["text-ink-muted", "hover:text-white", "text-white"] : ["text-muted", "hover:text-text", "text-text"];
  return (
    <>
      <nav aria-label="Breadcrumb" className={`min-w-0 max-w-full text-sm ${base}`}>
        {/* One line, so the row never wraps when the web font swaps in (layout shift). Only the current page, which repeats the H1, shortens. */}
        <ol className="-my-2.5 flex items-center gap-1 overflow-hidden whitespace-nowrap py-2.5">
          {all.map((c, i) => (
            <li key={c.path} className={`flex items-center gap-1 ${i === all.length - 1 ? "min-w-0" : "shrink-0"}`}>
              {i > 0 && <ChevronRight className="h-3.5 w-3.5 shrink-0 opacity-60" aria-hidden="true" />}
              {i === all.length - 1 ? (
                <span aria-current="page" title={c.name} className={`truncate font-medium ${current}`}>
                  {c.name}
                </span>
              ) : (
                <Link href={c.path} title={c.name} className={`-my-2.5 truncate py-2.5 ${hover}`}>
                  {c.name}
                </Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: all.map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.name,
            item: absoluteUrl(c.path),
          })),
        }}
      />
    </>
  );
}
