import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { COUNTRY_TIERS, NICHES, nicheRpm } from "@/lib/revenue-data";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { ChannelEarningsEstimator } from "./channel-earnings-estimator";

const tool = getTool("/revenue-calculator/channel-earnings-estimator");

const EARNINGS_HELP = "https://support.google.com/youtube/answer/72902";
const RPM_HELP = "https://support.google.com/youtube/answer/9314357";
const YPP_HELP = "https://support.google.com/youtube/answer/72851";
const SHORTS_HELP = "https://support.google.com/youtube/answer/12504220";
const VIEWS_HELP = "https://support.google.com/youtube/answer/2991785";

const LINK = "font-medium text-accent-strong underline";
const usd = (n: number) => `$${n.toFixed(2)}`;

export const metadata = pageMetadata({
  title: "YouTube Channel Earnings Estimator: Monthly Ad Range",
  description:
    "Estimate a YouTube channel's monthly ad earnings from the views on its last 30 days of uploads. Long-form and Shorts shown apart, with the formula. Free.",
  path: tool.path,
});

/** What the result is built from: the first three rows are public YouTube data, the rest are this tool's assumptions. */
const INPUT_ROWS: [string, string, string][] = [
  ["Videos published in the last 30 days", "YouTube (public)", "Taken from the channel's 50 newest public uploads."],
  ["View count of each of those videos", "YouTube (public)", "The total each video had when last fetched, the same counter shown under the video."],
  ["Length of each video", "YouTube (public)", "3 minutes or less is counted as a Short, anything longer as long-form."],
  ["Niche and main audience", "You choose", "The tool does not detect either one."],
  ["Share of views that show an ad", "Our assumption", "60% for long-form. YouTube publishes no such figure for a channel."],
  ["Advertiser rate per 1,000 views", "Our assumption", "A low and a high rate per niche, listed further down this page."],
  ["Creator share of ad revenue", "YouTube's published rate", "55% for long-form watch page ads."],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="YouTube Channel Earnings Estimator"
      intro="Paste a channel and get a rough monthly ad earnings range, worked out from the public views on the videos it published in the last 30 days. Long-form and Shorts are estimated separately, and every assumption is shown."
      updated="December 1, 2026"
      afterTool={
        <p>
          Nobody outside a channel can see what it earns. YouTube shows revenue only to the owner, in YouTube Studio. What is public is
          how many views each video has, so this estimator starts there: it adds up the views on a channel&apos;s recent uploads and
          applies a stated rate range to them. The result is a rough range under this tool&apos;s assumptions. It is not the
          channel&apos;s income.
        </p>
      }
      howTo={[
        <>
          <strong>Paste the channel.</strong> An @handle, a channel link, a channel ID (the one starting with UC) or a link to any of
          the channel&apos;s videos. Old custom links that contain /c/ can&apos;t be looked up, so use the @handle for those.
        </>,
        <>
          <strong>Check the view totals.</strong> The result shows how many videos the channel published in the last 30 days and the
          views on them, split into long-form and Shorts. These are YouTube&apos;s numbers, not estimates.
        </>,
        <>
          <strong>Pick the niche and the main audience.</strong> The tool can&apos;t detect either, so it starts on &quot;Other /
          mixed&quot; and &quot;US, UK, Canada, Australia&quot;. Change both to fit the channel and the ranges update at once.
        </>,
        <>
          <strong>Read the two ranges.</strong> One is for long-form ad earnings, one is for Shorts. If you don&apos;t know whether the
          channel earns from ads at all, run it through the{" "}
          <Link href="/monetization-checker" className={LINK}>
            Monetization Checker
          </Link>{" "}
          first.
        </>,
      ]}
      howToTip="If this is your own channel, skip the estimate. YouTube Studio shows your real revenue under Analytics, then Revenue."
      resultSection={{
        eyebrow: "A worked example",
        title: "How the estimate is calculated, with numbers you can redo",
        content: (
          <>
            <p>The long-form range comes from one line of arithmetic:</p>
            <p>
              <strong>
                long-form views ÷ 1,000 × 60% (views assumed to show an ad) × 55% (creator share) × audience multiplier × niche rate
              </strong>
            </p>
            <p>
              The niche rate is a low and a high figure, which is why you get a range. Shorts use a simpler line:{" "}
              <strong>Shorts views ÷ 1,000 × audience multiplier × $0.04 to $0.15</strong>.
            </p>
            <p>
              Take a sample channel (made-up numbers) whose uploads from the last 30 days have 1,200,000 long-form views and 3,000,000
              Shorts views. With the starting choices, &quot;Other / mixed&quot; ($2 to $8) and a multiplier of 1:
            </p>
            <ul>
              <li>
                <strong>Long-form:</strong> 1,200,000 ÷ 1,000 = 1,200. Then 1,200 × 0.60 × 0.55 = 396. Low end: 396 × $2 = $792. High
                end: 396 × $8 = $3,168. The card shows $792 to $3.2K.
              </li>
              <li>
                <strong>Shorts:</strong> 3,000,000 ÷ 1,000 = 3,000. Low end: 3,000 × $0.04 = $120. High end: 3,000 × $0.15 = $450.
              </li>
            </ul>
            <p>
              Now switch the niche to &quot;Tech &amp; software&quot; ($8 to $20) and the audience to &quot;Western Europe, Japan,
              Korea&quot; (multiplier 0.7). Long-form becomes 396 × 0.7 = 277.2, so $2,218 to $5,544, shown as $2.2K to $5.5K. Shorts
              become 3,000 × 0.7 = 2,100, so $84 to $315. The niche does not change the Shorts range, only the audience does.
            </p>
            <p>
              Same channel, same views, and the long-form answer moved from $792 at the lowest to $5,544 at the highest. That spread is
              the honest picture: the two menus are guesses about things only the owner knows. The two ranges are shown side by side and
              are not added together.
            </p>
          </>
        ),
      }}
      meaningHeading="What the estimator reads from YouTube, and what it assumes"
      meaning={
        <>
          <p>
            Only part of the result is data. The rest is assumption, and it helps to know which is which before you quote a number.
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">Input</th>
                <th scope="col">Where it comes from</th>
                <th scope="col">Detail</th>
              </tr>
            </thead>
            <tbody>
              {INPUT_ROWS.map(([input, source, detail]) => (
                <tr key={input}>
                  <th scope="row" className="font-normal">
                    {input}
                  </th>
                  <td>{source}</td>
                  <td>{detail}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>Which views are counted</h3>
          <p>
            The tool looks at the channel&apos;s 50 newest public uploads, keeps the ones published in the last 30 days, and adds up the
            views each has collected so far. That is not the same as &quot;views the channel got in the last 30 days&quot;, a figure
            YouTube shares only with the owner. Two things follow:
          </p>
          <ul>
            <li>
              <strong>Older videos are left out.</strong> A channel with a large back catalogue that still gets watched earns from those
              views too. They are not in this estimate, so the range can sit well below reality for that kind of channel.
            </li>
            <li>
              <strong>New uploads are only part way through their run.</strong> A video from yesterday has one day of views, a video
              from four weeks ago has four weeks.
            </li>
          </ul>
          <p>
            A channel that published more than 50 videos in 30 days is counted on its newest 50 only. Private and scheduled videos are
            never seen, and a video with a hidden view count is skipped.
          </p>

          <h3>Public views are not paid views</h3>
          <p>
            The public counter and the payment system count differently. YouTube&apos;s{" "}
            <a href={VIEWS_HELP} target="_blank" rel="noopener noreferrer">
              page on engagement metrics
            </a>{" "}
            says public views are counted &quot;the moment a video starts to play&quot;, while Partner Program earnings are &quot;based
            on &apos;engaged views&apos;&quot;. Since November 2026 the public count also includes YouTube&apos;s estimate of people
            watching together on one TV. And not every view carries an ad. YouTube&apos;s{" "}
            <a href={RPM_HELP} target="_blank" rel="noopener noreferrer">
              ad revenue analytics page
            </a>{" "}
            lists the reasons: the video isn&apos;t advertiser-friendly, ads are turned off, no ad matched that viewer, or the viewer has
            Premium. The 60% in the formula is our stand-in for all of that. The real share for any one channel is private.
          </p>

          <h3>The rates behind the range</h3>
          <p>
            YouTube publishes the revenue share, not the rates. Its{" "}
            <a href={EARNINGS_HELP} target="_blank" rel="noopener noreferrer">
              partner earnings overview
            </a>{" "}
            says a creator receives 55% of net revenue from ads on the watch page, and 45% of the revenue allocated to them from the
            Shorts Creator Pool. What advertisers pay differs by channel and YouTube publishes no rate card by topic or country.
          </p>
          <p>
            So the rates below are ours. They are broad assumptions, last reviewed in November 2026, and they are not measured from the
            channel you looked up or supplied by YouTube. The right-hand column is the advertiser rate after the 60% and 55% steps, which
            is what the tool pays out per 1,000 long-form views when the multiplier is 1.
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">Niche in the menu</th>
                <th scope="col">Advertiser rate assumed, per 1,000 ad views</th>
                <th scope="col">Estimate per 1,000 long-form views</th>
              </tr>
            </thead>
            <tbody>
              {NICHES.map((n) => {
                const r = nicheRpm(n);
                return (
                  <tr key={n.id}>
                    <th scope="row" className="font-normal">
                      {n.name}
                    </th>
                    <td>
                      ${n.cpmLow} to ${n.cpmHigh}
                    </td>
                    <td>
                      {usd(r.low)} to {usd(r.high)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
          <p>The audience menu multiplies the whole range:</p>
          <ul>
            {COUNTRY_TIERS.map((t) => (
              <li key={t.id}>
                {t.name}: × {t.multiplier}
              </li>
            ))}
          </ul>
          <p>
            The same tables are on our{" "}
            <Link href="/methodology" className={LINK}>
              methodology page
            </Link>
            . If you know a channel&apos;s real rate, use the{" "}
            <Link href="/revenue-calculator/rpm-cpm-calculator" className={LINK}>
              RPM &amp; CPM Calculator
            </Link>{" "}
            with that figure and ignore ours.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Limits",
          title: "What this estimate leaves out",
          content: (
            <>
              <p>The two ranges cover ad earnings on recent uploads and nothing else. Not included:</p>
              <ul>
                <li>
                  <strong>Sponsorships and brand deals.</strong> These are paid to the creator directly and leave no public trace. The{" "}
                  <Link href="/revenue-calculator/sponsorship-rate-calculator" className={LINK}>
                    Sponsorship Rate Calculator
                  </Link>{" "}
                  gives a separate rough figure.
                </li>
                <li>
                  <strong>Channel memberships, Super Chat, Super Stickers and Super Thanks.</strong> YouTube pays creators 70% of net
                  revenue from these, but how much viewers spend is private. For streams, see the{" "}
                  <Link href="/revenue-calculator/live-stream-earnings-calculator" className={LINK}>
                    Live Stream Earnings Calculator
                  </Link>
                  .
                </li>
                <li>
                  <strong>Merchandise, affiliate links, courses and anything sold off YouTube.</strong>
                </li>
                <li>
                  <strong>YouTube Premium revenue.</strong> It is not modelled separately.
                </li>
                <li>
                  <strong>Taxes, network cuts and costs.</strong> The range is before all of them. YouTube states that tax withholding
                  can reduce finalized earnings, and that the withheld amount is visible only in the creator&apos;s AdSense for YouTube
                  account.
                </li>
              </ul>
              <p>The tool also can&apos;t tell you:</p>
              <ul>
                <li>
                  <strong>Whether the channel is monetized.</strong> The estimate assumes it is. To join the{" "}
                  <a href={YPP_HELP} target="_blank" rel="noopener noreferrer">
                    YouTube Partner Program
                  </a>
                  , YouTube asks for 1,000 subscribers and one of two things: 4,000 qualified watch hours in the last 12 months, or 10 million
                  qualified Shorts views in the last 90 days (8,000 hours or 20 million Shorts views for new applicants from February 1, 2027).
                  The channel must then pass a review. A channel outside the program earns no ad
                  revenue, whatever its views.
                </li>
                <li>
                  <strong>Whether its Shorts earn anything.</strong> YouTube&apos;s{" "}
                  <a href={SHORTS_HELP} target="_blank" rel="noopener noreferrer">
                    Shorts monetization policies
                  </a>{" "}
                  say that from February 1, 2027 a channel needs at least 10 million qualified Shorts views in the last 90 days to
                  receive Shorts ad revenue for a month. The tool does not check this.
                </li>
                <li>
                  <strong>Which videos have ads switched off or limited.</strong>
                </li>
                <li>
                  <strong>Where the viewers really are.</strong> The audience menu is your guess, not a reading.
                </li>
              </ul>
              <p>
                One more quirk: format is judged by length alone. A regular video of three minutes or less lands in the Shorts total, and
                a live stream replay counts as long-form.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Without a tool",
          title: "How to estimate a channel's earnings by hand",
          content: (
            <>
              <p>You can redo the whole estimate with YouTube and a calculator.</p>
              <ul>
                <li>
                  <strong>Collect the views.</strong> Open the channel, go to the Videos tab and stay on the Latest sort. Note the view
                  count of every video published in the last 30 days and add them up. Do the same on the Shorts tab, kept as a separate
                  total. YouTube rounds these counts on the channel page (for example &quot;1.2M views&quot;), so your sum will be a
                  little off the tool&apos;s.
                </li>
                <li>
                  <strong>Apply the formula.</strong> Divide the long-form total by 1,000, multiply by 0.60, then by 0.55, then by the
                  low and high rate you want to assume. Divide the Shorts total by 1,000 and multiply by $0.04 and $0.15.
                </li>
                <li>
                  <strong>For your own channel, read the real number.</strong> Sign in to YouTube Studio, open Analytics and select the
                  Revenue tab. YouTube notes that monthly estimated revenue there can fluctuate, and that finalized earnings appear only
                  in your AdSense for YouTube account.
                </li>
              </ul>
              <p>
                If you would sooner type in a view count than look a channel up, the{" "}
                <Link href="/revenue-calculator" className={LINK}>
                  Revenue Calculator
                </Link>{" "}
                takes any number of views, and the{" "}
                <Link href="/revenue-calculator/shorts-revenue-calculator" className={LINK}>
                  Shorts Revenue Calculator
                </Link>{" "}
                covers Shorts alone.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Reading it well",
          title: "Common mistakes when reading a channel estimate",
          content: (
            <ul>
              <li>
                <strong>Quoting it as income.</strong> Say &quot;an estimated $792 to $3.2K a month in ad earnings, on these
                assumptions&quot;, never &quot;this channel makes $3,000 a month&quot;.
              </li>
              <li>
                <strong>Leaving the menus on their starting values.</strong> The default niche is the broad &quot;Other / mixed&quot;
                band. A wrong niche or audience moves the result more than anything else.
              </li>
              <li>
                <strong>Multiplying by 12.</strong> One 30-day window can hold a single hit video or a quiet month. A yearly figure
                built on it inherits that luck.
              </li>
              <li>
                <strong>Judging a library channel by its recent uploads.</strong> A channel that posts rarely but is watched daily will
                look far smaller here than it is.
              </li>
              <li>
                <strong>Comparing two channels on different settings.</strong> Use the same niche and audience for both, or the
                comparison is about your menu choices.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "How much does a YouTube channel make?",
          a: "There is no single answer, and no public figure for any one channel. Ad earnings depend on how many views show an ad, what advertisers pay for that audience, and YouTube's revenue share. This tool turns a channel's recent public views into a low and a high monthly figure using stated assumptions, so you get a rough range, not a salary.",
        },
        {
          q: "Can I see how much money a YouTube channel really earns?",
          a: "No. Revenue is private. Only the channel owner sees it, in YouTube Studio under Analytics and Revenue, and finalized earnings appear only in their AdSense for YouTube account. Any outside figure, this one included, is an estimate.",
          link: { text: "YouTube Studio", href: EARNINGS_HELP },
        },
        {
          q: "How accurate is this YouTube channel earnings estimator?",
          a: "The view totals are YouTube's own public counts, though cached figures can be a few hours old. The money range is only as good as the assumptions: the niche and audience you pick, a 60% share of views with ads, and our rate table. Real earnings can fall outside the range in either direction, and can be zero if the channel isn't monetized.",
        },
        {
          q: "Which views does the estimate use?",
          a: "The views on videos the channel published in the last 30 days, read from its 50 newest public uploads. It does not use lifetime views, and it does not include views that older videos picked up this month, because YouTube doesn't publish a channel's views per month.",
        },
        {
          q: "Does the tool know whether the channel is monetized?",
          a: "No. YouTube doesn't make that public, so the estimate assumes the channel is in the Partner Program and running ads. The Monetization Checker shows which public requirements a channel meets.",
          link: { text: "Monetization Checker", href: "/monetization-checker" },
        },
        {
          q: "Does the estimate include sponsorships, memberships, Super Chat or merchandise?",
          a: "No. It covers ad earnings on long-form videos and Shorts only. Brand deals, memberships, Super Chat, Super Thanks, merchandise and affiliate income are all left out, and for many channels they are a large part of the total. The Sponsorship Rate Calculator gives a separate rough figure for one sponsored video.",
          link: { text: "Sponsorship Rate Calculator", href: "/revenue-calculator/sponsorship-rate-calculator" },
        },
        {
          q: "Is the range before or after tax?",
          a: "Before. It is an estimate of the creator's share of ad revenue, in US dollars, with no tax, network cut or production cost taken off. YouTube may withhold tax on earnings, and creators may also owe tax where they live.",
        },
        {
          q: "Why are Shorts estimated separately?",
          a: "Because they are paid differently. Long-form ads pay the creator 55% of the revenue from ads on that video. Shorts ad revenue is pooled, shared out by each creator's share of views, and the creator keeps 45% of their allocation. The tool uses a flat $0.04 to $0.15 per 1,000 Shorts views, adjusted for audience only.",
          link: { text: "Shorts ad revenue is pooled", href: SHORTS_HELP },
        },
        {
          q: "How much does YouTube pay per 1,000 views?",
          a: "YouTube publishes no fixed rate. It defines RPM as how much a creator earned per 1,000 video views, counting all views, including those with no ad, after its revenue share. Each channel's RPM is private and visible only in its own analytics, so this tool shows a low and a high assumption per niche.",
          link: { text: "defines RPM", href: RPM_HELP },
        },
        {
          q: "Do subscribers change the estimate?",
          a: "No. The subscriber count is shown so you can confirm you have the right channel, and YouTube rounds it. The estimate uses views only. Subscribers don't generate ad revenue by themselves.",
        },
        {
          q: "Why does it say there are no uploads in the last 30 days?",
          a: "The channel has published nothing public in that window, so there are no recent views to price. It may still earn from older videos, but those views aren't public per month and the tool won't guess them.",
        },
        {
          q: "Why is my result different from another earnings estimator?",
          a: "Different inputs and different rates. Many estimators use lifetime views, a daily average or one rate for every channel, and some show a figure before YouTube's share. This one uses views on the last 30 days of uploads, takes off the share of views without ads and YouTube's cut, and prices Shorts apart. None of them can see real revenue.",
        },
        {
          q: "How fresh is the data, and is there a limit?",
          a: "Each result shows when it was fetched. Channel details are stored for up to 6 hours and video view counts for 2 to 12 hours, so a repeat lookup can return the same figures. The tool is free with no account, and allows 30 lookups an hour across our tools.",
        },
      ]}
      related={[
        "/revenue-calculator",
        "/monetization-checker",
        "/revenue-calculator/sponsorship-rate-calculator",
        "/revenue-calculator/shorts-revenue-calculator",
        "/revenue-calculator/rpm-cpm-calculator",
        "/channel-analyzer",
      ]}
    >
      <ChannelEarningsEstimator />
    </ToolPage>
  );
}
