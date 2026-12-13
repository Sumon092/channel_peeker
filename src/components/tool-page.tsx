import { ArrowRight, Check, ChevronDown } from "lucide-react";
import Link from "next/link";
import { isValidElement, type ReactElement, type ReactNode } from "react";
import type { Locale, ToolPageLabels } from "@/lib/i18n";
import { hubName, toolName } from "@/lib/catalog";
import { TOOL_QUICK_ANSWERS } from "@/lib/quick-answers";
import { absoluteUrl, site } from "@/lib/site";
import { GENERAL_FAQ_ANCHOR } from "@/lib/general-faq";
import { getToolDepth } from "@/lib/tool-depth";
import { getToolQueryFit } from "@/lib/tool-query-fit";
import { getHub, getTool, type Tool } from "@/lib/tools";
import { chromeFor, WIDGET_STRINGS } from "@/locales/widgets";
import { Breadcrumbs, type Crumb } from "./breadcrumbs";
import { DepthPackSections, DepthSectionView } from "./depth-sections";
import { I18nProvider } from "./i18n-provider";
import { JsonLd } from "./json-ld";
import { SectionHeading } from "./section-heading";
import { ToolGrid } from "./tool-card";

/** Flatten rich how-to steps into plain text for HowTo JSON-LD (AI/AEO). */
function nodeText(node: ReactNode): string {
  if (node == null || typeof node === "boolean") return "";
  if (typeof node === "string" || typeof node === "number") return String(node);
  if (Array.isArray(node)) return node.map(nodeText).join("");
  if (isValidElement(node)) return nodeText((node as ReactElement<{ children?: ReactNode }>).props.children);
  return "";
}

export interface Faq {
  q: string;
  a: string;
  /** Turns the first occurrence of `text` in the answer into a link (http(s) links open in a new tab). Schema keeps the plain text. */
  link?: { text: string; href: string };
}

export function FaqAnswer({ a, link }: Faq) {
  const i = link ? a.indexOf(link.text) : -1;
  if (!link || i < 0) return <>{a}</>;
  return (
    <>
      {a.slice(0, i)}
      {/^https?:\/\//.test(link.href) ? (
        <a href={link.href} target="_blank" rel="noopener noreferrer" className="font-medium text-accent-strong underline">
          {link.text}
          {/* External FAQ links exist only on English pages. */}
          <span className="sr-only"> (opens in new tab)</span>
        </a>
      ) : (
        <Link href={link.href} className="font-medium text-accent-strong underline">
          {link.text}
        </Link>
      )}
      {a.slice(i + link.text.length)}
    </>
  );
}

interface ExtraSection {
  eyebrow: string;
  title: string;
  content: ReactNode;
  /** Anchor id, e.g. for a FAQ answer that links to the section. */
  id?: string;
}

interface ToolPageProps {
  tool: Tool;
  /** H1 text; should contain the page's primary keyword. */
  heading: string;
  /** Part of the heading to show in the accent color. Defaults to the tool name. */
  highlight?: string;
  intro: string;
  /** The interactive widget. Keep it a small client component. */
  children: ReactNode;
  /** Steps; plain strings or rich text (e.g. with links). */
  howTo: ReactNode[];
  /** One-line tip under the how-to steps. */
  howToTip?: string;
  meaning: ReactNode;
  /** Overrides the "What the results mean" H2. */
  meaningHeading?: string;
  /** Anchor id for the "what the results mean" section (e.g. for in-widget links). */
  meaningId?: string;
  /** Prose shown just below the widget, before the how-to. */
  afterTool?: ReactNode;
  /**
   * Answer-first block AIs can quote. Place the primary question people ask and a
   * 1–3 sentence factual answer (same pattern that earns citations on age/analyzer).
   */
  quickAnswer?: { question: string; answer: ReactNode };
  /** Prose section(s) between the how-to and "what the results mean". */
  resultSection?: ExtraSection | ExtraSection[];
  /** Extra prose section(s) between "what the results mean" and the FAQ. */
  extraSection?: ExtraSection | ExtraSection[];
  faq: Faq[];
  related: string[];
  updated: string;
  /** Third trust badge. Override for tools that don't read the YouTube Data API. */
  dataBadge?: string;
  /** Localized chrome: language code, translated labels and the page's own path. */
  i18n?: { lang: Locale; labels: ToolPageLabels; path: string };
}

function Highlighted({ text, part }: { text: string; part: string }) {
  const i = text.indexOf(part);
  if (!part || i < 0) return <>{text}</>;
  return (
    <>
      {text.slice(0, i)}
      <span className="text-accent">{part}</span>
      {text.slice(i + part.length)}
    </>
  );
}

/**
 * Shared layout for every tool page (plan section 9.2): H1 and the tool above the fold,
 * then how-to, what the results mean, FAQ, related tools and schema.
 */
export function ToolPage({ tool, heading, highlight, intro, children, howTo, howToTip, meaning, meaningHeading, meaningId, afterTool, quickAnswer, resultSection, extraSection, faq, related, updated, dataBadge = "Official YouTube data", i18n }: ToolPageProps) {
  const hub = getHub(tool.hub);
  const L = i18n?.labels;
  const pagePath = i18n?.path ?? tool.path;
  const locale = i18n?.lang;
  const name = toolName(tool, locale);
  const crumbs: Crumb[] = [{ name: L?.breadcrumbTools ?? "Tools", path: "/tools" }];
  if (hub.path && hub.path !== tool.path) crumbs.push({ name: hubName(tool.hub, locale), path: hub.path });
  crumbs.push({ name, path: pagePath });

  const relatedTools = related.map(getTool);
  const howToSteps = howTo.map((step, i) => ({
    "@type": "HowToStep" as const,
    position: i + 1,
    name: `${L?.stepWord ?? "Step"} ${i + 1}`,
    text: nodeText(step).replace(/\s+/g, " ").trim(),
  })).filter((s) => s.text);

  // English pages fall back to the shared registry; localized pages only show an explicit prop
  // so we never leak English "Quick answer" chrome into translated layouts.
  const registryQa = !i18n ? TOOL_QUICK_ANSWERS[tool.path] : undefined;
  const resolvedQuickAnswer =
    quickAnswer ??
    (registryQa ? { question: registryQa.question, answer: <p>{registryQa.answer}</p> } : undefined);

  // English-only depth + query-fit packs (GEO). Localized pages keep explicit props only.
  const depthPack = !i18n ? getToolDepth(tool.path) : undefined;
  const queryFit = !i18n ? getToolQueryFit(tool.path) : undefined;
  const faqSeen = new Set(faq.map((f) => f.q.trim().toLowerCase()));
  const mergeDepthFaqs = (items: { q: string; a: string; link?: Faq["link"] }[] | undefined): Faq[] =>
    (items ?? [])
      .filter((f) => {
        const key = f.q.trim().toLowerCase();
        if (faqSeen.has(key)) return false;
        faqSeen.add(key);
        return true;
      })
      .map((f) => ({ q: f.q, a: f.a, link: f.link }));
  const mergedFaq: Faq[] = [...faq, ...mergeDepthFaqs(depthPack?.faqs), ...mergeDepthFaqs(queryFit?.faqs)];

  return (
    <div>
      <section className="hero-surface border-b border-border">
        <div className="mx-auto max-w-4xl px-4 pb-16 pt-8 sm:px-6">
          <div className="flex justify-center">
            <Breadcrumbs items={crumbs} homeLabel={chromeFor(locale).home} />
          </div>
          <div className="mt-10 text-center">
            <p className="inline-flex items-center gap-2 rounded-full bg-surface-2 px-3 py-1.5 text-sm font-medium">
              <span className="h-2 w-2 rounded-full bg-accent" /> {L?.freeBadge ?? "Free tool · No signup"}
            </p>
            <h1 className="mt-5 text-4xl font-black leading-[1.08] tracking-[-0.03em] sm:text-[3.4rem]">
              <Highlighted text={heading} part={highlight ?? tool.name} />
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-lg leading-relaxed text-muted">{intro}</p>
          </div>

          <div className="mt-10">
            {i18n ? (
              <I18nProvider lang={i18n.lang} strings={WIDGET_STRINGS[i18n.lang]}>
                {children}
              </I18nProvider>
            ) : (
              children
            )}
          </div>

          <ul className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-muted">
            {[...(L?.badges ?? ["100% free", "No signup"]), dataBadge].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check className="h-4 w-4 text-good" aria-hidden="true" /> {t}
              </li>
            ))}
          </ul>

          {afterTool && <div className="prose-cp mx-auto mt-10 max-w-2xl text-lg">{afterTool}</div>}

          {resolvedQuickAnswer && (
            <aside className="mx-auto mt-10 max-w-2xl rounded-2xl border border-border bg-surface-2/80 px-5 py-4 text-left sm:px-6">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent-strong">Quick answer</p>
              <p className="mt-2 font-semibold text-text">{resolvedQuickAnswer.question}</p>
              <div className="prose-cp mt-2 text-base leading-relaxed text-muted">{resolvedQuickAnswer.answer}</div>
            </aside>
          )}
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
        <SectionHeading eyebrow={L?.stepByStep ?? "Step by step"} title={L?.howToHeading(name) ?? `How to use the ${tool.name}`} align="center" />
        <ol className={`mt-12 grid gap-5 ${howTo.length >= 4 ? "md:grid-cols-4" : "md:grid-cols-3"}`}>
          {howTo.map((step, i) => (
            <li key={i} className="rounded-2xl border border-border bg-surface p-6">
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-accent-strong">{`${L?.stepWord ?? "Step"} 0${i + 1}`}</p>
              <p className="mt-3 leading-relaxed">{step}</p>
            </li>
          ))}
        </ol>
        {howToTip && (
          <p className="mx-auto mt-8 max-w-3xl text-center leading-relaxed text-muted">
            <strong className="text-text">{L?.tipLabel ?? "Tip:"}</strong> {howToTip}
          </p>
        )}
      </section>

      {(resultSection ? [resultSection].flat() : []).map((x) => (
        <section key={x.title} id={x.id} className="mx-auto max-w-3xl scroll-mt-20 px-4 pb-20 sm:px-6">
          <SectionHeading eyebrow={x.eyebrow} title={x.title} />
          <div className="prose-cp mt-6">{x.content}</div>
        </section>
      ))}

      <section id={meaningId} className="scroll-mt-20 border-y border-border bg-surface-2/50">
        <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
          <SectionHeading eyebrow={L?.meaningEyebrow ?? "Understand your results"} title={meaningHeading ?? L?.meaningHeading ?? "What the results mean"} />
          <div className="prose-cp mt-6">{meaning}</div>
        </div>
      </section>

      {(extraSection ? [extraSection].flat() : []).map((x) => (
        <section key={x.title} id={x.id} className="mx-auto max-w-3xl scroll-mt-20 px-4 pt-20 sm:px-6">
          <SectionHeading eyebrow={x.eyebrow} title={x.title} />
          <div className="prose-cp mt-6">{x.content}</div>
        </section>
      ))}

      {depthPack ? <DepthPackSections pack={depthPack} /> : null}
      {queryFit?.sections.map((s) => (
        <DepthSectionView key={`qf-${s.title}`} section={s} />
      ))}

      {depthPack && depthPack.docs.length > 0 ? (
        <section className="mx-auto max-w-3xl scroll-mt-20 px-4 pb-12 sm:px-6">
          <SectionHeading eyebrow="Sources" title="Official docs" />
          <ul className="prose-cp mt-6 list-disc pl-5">
            {depthPack.docs.map((d) => (
              <li key={d.href}>
                <a href={d.href} target="_blank" rel="noopener noreferrer" className="font-medium text-accent-strong underline">
                  {d.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      ) : null}

      <section className="mx-auto max-w-3xl px-4 py-20 sm:px-6">
        <SectionHeading eyebrow={L?.faqEyebrow ?? "FAQ"} title={L?.faqHeading ?? "Frequently asked questions"} align="center" />
        <div className="mt-10 divide-y divide-border rounded-2xl border border-border bg-surface">
          {mergedFaq.map((item) => (
            <details key={item.q} className="group">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-medium [&::-webkit-details-marker]:hidden">
                {item.q}
                <ChevronDown className="h-5 w-5 shrink-0 text-muted transition group-open:rotate-180" aria-hidden="true" />
              </summary>
              <p className="-mt-1 px-6 pb-5 leading-relaxed text-muted">
                <FaqAnswer {...item} />
              </p>
            </details>
          ))}
        </div>
        {!i18n && (
          <p className="mt-6 text-center text-sm text-muted">
            Questions about every tool, such as cost, sign-in, privacy, usage limits and accuracy, are answered in the{" "}
            <Link href={`/tools#${GENERAL_FAQ_ANCHOR}`} className="font-medium text-accent-strong underline">
              general FAQ
            </Link>
            .
          </p>
        )}
        <p className="mt-8 text-center text-xs text-muted">
          {L ? L.lastUpdated(updated) : `Last updated ${updated} · Reviewed by the channelpeeker team`} ·{" "}
          <Link href="/methodology" className="underline">
            {L?.methodologyLink ?? "How we calculate"}
          </Link>
        </p>
      </section>

      {relatedTools.length > 0 && (
        <section className="border-t border-border bg-surface-2/50">
          <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading eyebrow={L?.keepGoing ?? "Keep going"} title={L?.relatedHeading ?? "Related tools"} />
              <Link href={hub.path ?? "/tools"} className="-my-2.5 inline-flex items-center gap-1 py-2.5 text-sm font-medium text-accent-strong hover:underline">
                {L ? L.allTools : `All ${hub.path ? hub.name.toLowerCase() : "tools"}`} <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
            <div className="mt-10">
              <ToolGrid tools={relatedTools} locale={locale} />
            </div>
          </div>
        </section>
      )}

      <JsonLd
        data={[
          {
            "@context": "https://schema.org",
            "@type": "WebApplication",
            name: i18n ? name : /youtube/i.test(tool.name) ? tool.name : `${tool.name} for YouTube`,
            url: absoluteUrl(pagePath),
            description: i18n ? intro : tool.summary,
            applicationCategory: "MultimediaApplication",
            operatingSystem: "Any",
            offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
            publisher: { "@type": "Organization", name: site.name, url: site.url },
          },
          ...(howToSteps.length
            ? [
                {
                  "@context": "https://schema.org",
                  "@type": "HowTo",
                  name: L?.howToHeading(name) ?? `How to use the ${tool.name}`,
                  description: intro,
                  step: howToSteps,
                },
              ]
            : []),
          {
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: mergedFaq.map((f) => ({
              "@type": "Question",
              name: f.q,
              acceptedAnswer: { "@type": "Answer", text: f.a },
            })),
          },
        ]}
      />
    </div>
  );
}
