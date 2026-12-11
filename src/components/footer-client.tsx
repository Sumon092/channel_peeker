"use client";

import Link from "next/link";
import { site } from "@/lib/site";
import type { ChromeStrings } from "@/lib/widget-i18n";
import { Logo } from "./logo";

/** Footer markup; labels arrive already localized from SiteFooter. */
export function FooterClient({ hubLinks, year, c }: { hubLinks: { href: string; label: string }[]; year: number; c: ChromeStrings }) {

  const company = [
    { href: "/about", label: c.about },
    { href: "/contact", label: c.contact },
    { href: "/methodology", label: c.methodology },
    { href: "/changelog", label: c.changelog },
  ];

  const legal = [
    { href: "/privacy-policy", label: c.privacy },
    { href: "/terms", label: c.terms },
    { href: "/cookie-policy", label: c.cookies },
    { href: "/data-policy", label: c.dataPolicy },
  ];

  return (
    <footer className="mt-auto bg-ink text-sm text-ink-text">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
        <div>
          <Logo className="text-lg" gid="cp-gf" />
          <p className="mt-4 max-w-xs leading-relaxed text-ink-muted">{c.tagline}</p>
        </div>
        <FooterList title={c.footerTools} items={[{ href: "/tools", label: c.allTools }, ...hubLinks]} />
        <FooterList title={c.footerCompany} items={company} />
        <FooterList title={c.footerLegal} items={legal} />
      </div>
      {/* "Featured on" row: room for up to 3 launch-directory badges. Keep each embed exactly as the
          directory gives it (they verify the link, image URL and attributes); size only via CSS here. */}
      <div className="border-t border-ink-border">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-x-6 gap-y-3 px-4 py-6">
          <h2 className="text-xs font-semibold uppercase tracking-wide text-ink-muted">{c.footerFeatured}</h2>
          {/* Badges come in different sizes: one shared height (40px), width follows each aspect ratio. */}
          <ul className="flex flex-wrap items-center gap-4 [&_a]:flex [&_img]:h-10 [&_img]:w-auto">
            <li>
              <a href="https://smollaunch.com" target="_blank" rel="noopener">
                {/* eslint-disable-next-line @next/next/no-img-element -- third-party badge must stay a plain <img> */}
                <img src="https://smollaunch.com/badges/featured-dark.svg" alt="ChannelPeeker — Featured on Smol Launch" loading="lazy" width="250" height="60" />
              </a>
            </li>
            <li>
              <a href="https://twelve.tools" target="_blank" rel="noopener">
                {/* eslint-disable-next-line @next/next/no-img-element -- third-party badge must stay a plain <img> */}
                <img src="https://twelve.tools/badge2-dark.svg" alt="Featured on Twelve Tools" width="148" height="40" loading="lazy" />
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-ink-border">
        <p className="mx-auto max-w-7xl px-4 py-6 text-xs leading-relaxed text-ink-muted">
          {c.disclaimer} {c.trademark} © {year} {site.name}.
        </p>
      </div>
    </footer>
  );
}

function FooterList({ title, items }: { title: string; items: { href: string; label: string }[] }) {
  return (
    <div>
      <h2 className="font-semibold text-white">{title}</h2>
      <ul className="mt-4 space-y-1">
        {items.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="inline-flex min-h-6 items-center text-ink-muted hover:text-white">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
