import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { COUNTRY_TIERS, CREATOR_SHARE_LONG, DEFAULT_MONETIZED_SHARE, NICHES } from "@/lib/revenue-data";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { RevenueCalculator } from "./revenue-calculator";

const tool = getTool("/revenue-calculator");

const EARNINGS_HELP = "https://support.google.com/youtube/answer/72902";
const RPM_HELP = "https://support.google.com/youtube/answer/9314357";
const SHORTS_HELP = "https://support.google.com/youtube/answer/12504220";

export const metadata = pageMetadata({
  title: "YouTube Revenue Calculator: Estimate Ad Earnings by Views",
  description:
    "Estimate YouTube ad earnings from monthly views, niche and audience country. See a low to high range, the full formula and every assumption. Free, no signup.",
  path: tool.path,
});

/** What the calculator pays out per 1,000 total views at its default settings: CPM × 60% monetized × 55% creator share. */
const PER_1000 = DEFAULT_MONETIZED_SHARE * CREATOR_SHARE_LONG;
const usd2 = (n: number) => `$${n.toFixed(2)}`;
const usd0 = (n: number) => `$${Math.round(n).toLocaleString("en-US")}`;

/** The default niche, used to show the same 100,000 views in each audience group. */
const MIXED = NICHES.find((n) => n.id === "other")!;

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      dataBadge="Math shown, assumptions labelled"
      heading="YouTube Revenue Calculator"
      intro="Estimate what a channel earns from ads on long-form videos. Enter monthly views, pick a niche and an audience, and get a low to high range with every step of the math shown."
      updated="December 1, 2026"
      afterTool={
        <p>
          Nobody outside a channel can see what it really earns. YouTube shows that only to the owner. So this calculator doesn&apos;t
          pretend to know. It takes the one fixed rule YouTube publishes (creators keep 55% of the ad revenue on their long videos), adds
          a set of assumptions you can read and change, and gives you a range instead of one confident number.
        </p>
      }
      howTo={[
        <>
          <strong>Enter monthly long-form views.</strong> Type the full number, like 100,000. Leave Shorts views out. They&apos;re paid
          in a different way and have{" "}
          <Link href="/revenue-calculator/shorts-revenue-calculator" className="font-medium text-accent-strong underline">
            their own calculator
          </Link>
          .
        </>,
        <>
          <strong>Pick the niche.</strong> There are 12 to choose from. Each one shows the advertiser CPM range the calculator assumes for
          it. If the channel covers several topics, leave it on &quot;Other / mixed&quot;.
        </>,
        <>
          <strong>Pick the main audience.</strong> Choose the group of countries where most viewers live. The first group is counted at
          the full rate and the other three are scaled down.
        </>,
        <>
          <strong>Adjust monetized views if you know better.</strong> It starts at 60%. That&apos;s the share of views assumed to show at
          least one ad. Then read the monthly range and the yearly range, which is the monthly one times 12.
        </>,
      ]}
      howToTip="Write views as digits. Commas and spaces are fine, but 100k is read as 100 and 1.5 million as 1, so type 100,000 or 1,500,000."
      resultSection={{
        eyebrow: "A worked example",
        title: "What you'll see, with the sums you can check",
        content: (
          <>
            <p>
              When the page opens, the calculator is already filled in: 100,000 monthly views, &quot;Other / mixed&quot; (an assumed CPM of
              $2 to $8), an audience in the US, UK, Canada or Australia, and 60% monetized views. It shows:
            </p>
            <ul>
              <li>
                <strong>Estimated monthly ad earnings:</strong> $66 to $264.
              </li>
              <li>
                <strong>Estimated yearly ad earnings:</strong> $792 to $3.2K.
              </li>
            </ul>
            <p>Here is where those numbers come from:</p>
            <ol>
              <li>100,000 views ÷ 1,000 = 100 blocks of a thousand views.</li>
              <li>100 × 60% monetized = 60 blocks that showed ads.</li>
              <li>60 × 55% creator share = 33.</li>
              <li>33 × 1 (the audience multiplier for this group) = 33.</li>
              <li>33 × $2 = $66 at the low end, and 33 × $8 = $264 at the high end.</li>
              <li>Times 12 for the year: $792 and $3,168, which the result shortens to $3.2K.</li>
            </ol>
            <p>
              Now change three things: 250,000 views, &quot;Tech &amp; software&quot; ($8 to $20) and &quot;Western Europe, Japan,
              Korea&quot;. The sum becomes 250 × 0.6 × 0.55 × 0.7 = 57.75. Times $8 is $462, and times $20 is $1,155. The result reads $462
              to $1.2K a month and $5.5K to $13.9K a year.
            </p>
            <p>
              Amounts under $10 are shown with cents, amounts under $1,000 as whole dollars, and anything larger is shortened to one
              decimal, like $3.2K. Everything is in US dollars.
            </p>
          </>
        ),
      }}
      meaningHeading="How the estimate is calculated"
      meaning={
        <>
          <p>The whole calculation is one line:</p>
          <p>
            <code>earnings = views ÷ 1,000 × monetized share × 55% × audience multiplier × CPM</code>
          </p>
          <p>
            It runs twice, once with the low end of the niche&apos;s CPM range and once with the high end. Only one part of it is a
            fact from YouTube. The rest are this tool&apos;s assumptions, and it&apos;s worth knowing which is which.
          </p>
          <ul>
            <li>
              <strong>55% is YouTube&apos;s rule.</strong> YouTube&apos;s{" "}
              <a href={EARNINGS_HELP} target="_blank" rel="noopener noreferrer">
                partner earnings overview
              </a>{" "}
              says it pays partners &quot;55% of net revenues from ads displayed or streamed on their public videos&quot; on the watch
              page. YouTube keeps the other 45%.
            </li>
            <li>
              <strong>The monetized share is an assumption.</strong> Not every view shows an ad, so the calculator starts at 60% and lets
              you set anything from 1 to 100. Your real figure is in YouTube Studio (see below).
            </li>
            <li>
              <strong>The CPM ranges are our estimates.</strong> Here CPM means what advertisers pay per 1,000 views that carried an ad, which YouTube calls playback-based CPM. YouTube
              doesn&apos;t publish CPMs by topic, and no outside source can measure them reliably. The ranges below are broad working
              numbers that we review every quarter (last reviewed November 2026). They are not YouTube data.
            </li>
            <li>
              <strong>The audience multipliers are our estimates too.</strong> They scale the CPM range down for regions where advertisers
              usually spend less.
            </li>
          </ul>

          <h3>The CPM range assumed for each niche</h3>
          <table>
            <caption className="caption-bottom pt-2 text-left text-sm text-muted">
              Estimates use the default settings: 60% monetized views and the US, UK, Canada, Australia audience group.
            </caption>
            <thead>
              <tr>
                <th scope="col">Niche</th>
                <th scope="col">Assumed CPM</th>
                <th scope="col">Estimate per 1,000 views</th>
                <th scope="col">Estimate per 100,000 views</th>
              </tr>
            </thead>
            <tbody>
              {NICHES.map((n) => (
                <tr key={n.id}>
                  <th scope="row" className="font-normal">
                    {n.name}
                  </th>
                  <td className="tabular-nums">
                    ${n.cpmLow} to ${n.cpmHigh}
                  </td>
                  <td className="tabular-nums">
                    {usd2(n.cpmLow * PER_1000)} to {usd2(n.cpmHigh * PER_1000)}
                  </td>
                  <td className="tabular-nums">
                    {usd0(n.cpmLow * PER_1000 * 100)} to {usd0(n.cpmHigh * PER_1000 * 100)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            The third column is each CPM multiplied by 0.33, because 60% × 55% = 33%. So with these settings, about a third of what
            advertisers pay per thousand ad views reaches the creator per thousand total views.
          </p>

          <h3>The audience multipliers</h3>
          <table>
            <caption className="caption-bottom pt-2 text-left text-sm text-muted">
              The last column is 100,000 views in the mixed niche at 60% monetized.
            </caption>
            <thead>
              <tr>
                <th scope="col">Main audience</th>
                <th scope="col">Multiplier</th>
                <th scope="col">Monthly estimate</th>
              </tr>
            </thead>
            <tbody>
              {COUNTRY_TIERS.map((t) => (
                <tr key={t.id}>
                  <th scope="row" className="font-normal">
                    {t.name}
                  </th>
                  <td className="tabular-nums">× {t.multiplier}</td>
                  <td className="tabular-nums">
                    {usd0(MIXED.cpmLow * PER_1000 * 100 * t.multiplier)} to {usd0(MIXED.cpmHigh * PER_1000 * 100 * t.multiplier)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            You pick one group, so a channel with viewers spread across the world will land somewhere between two rows. The same tables
            are on our <Link href="/methodology">methodology page</Link>.
          </p>

          <h3>Why a range and not one number</h3>
          <p>
            Because ad prices move. YouTube&apos;s{" "}
            <a href={RPM_HELP} target="_blank" rel="noopener noreferrer">
              help page on ad revenue
            </a>{" "}
            names three reasons a channel&apos;s CPM changes: the time of year (many advertisers bid higher just before holidays), a
            shift in where viewers are, and a change in the mix of ad formats. A single dollar figure hides all of that. A range is less
            satisfying, but it&apos;s closer to the truth.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "The two terms",
          title: "CPM and RPM: what YouTube means by each",
          content: (
            <>
              <p>
                These two get mixed up all the time, and mixing them up is the fastest way to get a wrong estimate. YouTube&apos;s{" "}
                <a href={RPM_HELP} target="_blank" rel="noopener noreferrer">
                  own definitions
                </a>{" "}
                are:
              </p>
              <table>
                <thead>
                  <tr>
                    <td />
                    <th scope="col">CPM</th>
                    <th scope="col">RPM</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">What it measures</th>
                    <td>What advertisers pay for 1,000 ad impressions</td>
                    <td>What you earned per 1,000 video views</td>
                  </tr>
                  <tr>
                    <th scope="row">Which views count</th>
                    <td>Only views where ads were shown</td>
                    <td>All views, including ones with no ad</td>
                  </tr>
                  <tr>
                    <th scope="row">YouTube&apos;s share</th>
                    <td>Not taken out yet</td>
                    <td>Already taken out</td>
                  </tr>
                  <tr>
                    <th scope="row">What money is in it</th>
                    <td>Ads and YouTube Premium</td>
                    <td>Ads, Premium, memberships, Super Chat and Super Stickers</td>
                  </tr>
                </tbody>
              </table>
              <p>
                That&apos;s why RPM is always the smaller number. YouTube gives the two reasons itself: RPM is worked out after its revenue
                share, and it counts every view, not only the monetized ones.
              </p>
              <p>
                This calculator starts from CPM and does both of those steps for you. If you multiply a CPM by your views and stop
                there, you&apos;ll overestimate by a wide margin. If you take an RPM and then remove 45% again, you&apos;ll underestimate,
                because RPM is already after the split.
              </p>
              <p>
                One more thing to keep straight. The &quot;Estimate per 1,000 views&quot; column above is ads only. The RPM in your
                YouTube Studio also includes Premium, memberships and Supers, so it can be higher than an ads-only figure for the same
                channel. To convert a CPM or RPM of your own, use the{" "}
                <Link href="/revenue-calculator/rpm-cpm-calculator">RPM and CPM calculator</Link>.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Your own channel",
          title: "Make the estimate fit your channel",
          content: (
            <>
              <p>
                If the channel is yours and it&apos;s already earning, you don&apos;t need our assumptions for the monetized share.
                YouTube Studio has the real one. Open Analytics, then the Revenue tab.
              </p>
              <ul>
                <li>
                  <strong>Find your monetized share.</strong> Divide estimated monetized playbacks by views. YouTube&apos;s own example: a
                  video viewed 10 times with ads on 8 of those views has 8 estimated monetized playbacks, which is 80%. Type your
                  percentage into the &quot;Monetized views&quot; box as a whole number.
                </li>
                <li>
                  <strong>Check which niche range fits.</strong> Studio shows a playback-based CPM, which is the cost per 1,000 playbacks
                  where an ad was displayed. It&apos;s the closest match to the CPM this calculator uses. If yours sits outside the range
                  of the niche you picked, choose the niche whose range contains it.
                </li>
                <li>
                  <strong>Compare like with like.</strong> The calculator estimates ad revenue. In Studio, that&apos;s &quot;estimated ad
                  revenue&quot;, not &quot;estimated revenue&quot;, which also adds memberships, Premium and Super Chat.
                </li>
              </ul>
              <p>
                Here&apos;s how much the share matters. Take 100,000 views in &quot;Education &amp; how-to&quot; ($6 to $15) with the first
                audience group. At the default 60%, the estimate is $198 to $495. If Studio says 45,000 of those views were monetized, set
                the box to 45 and the estimate drops to $149 to $371.
              </p>
              <h3>Working backward from an income goal</h3>
              <p>
                The calculator goes from views to money, but you can turn it around by hand. Divide your goal by the &quot;per 1,000
                views&quot; figure for your niche, then multiply by 1,000. For $1,000 a month in the mixed niche at default settings,
                that&apos;s $1,000 ÷ $2.64 × 1,000 at the high end and $1,000 ÷ $0.66 × 1,000 at the low end: roughly 379,000 to 1,515,000
                views a month. Enter either number to check it. It&apos;s a wide gap, and that&apos;s the honest answer for a channel
                with no revenue history.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Other income",
          title: "What this calculator leaves out, and where to estimate it",
          content: (
            <>
              <p>This page covers one income source: ads on long-form videos. The rest work differently, so each has its own tool.</p>
              <ul>
                <li>
                  <strong>Shorts.</strong> Shorts feed ads pay into one pool that is shared out by views, and creators keep 45% of their
                  allocation, as YouTube&apos;s{" "}
                  <a href={SHORTS_HELP} target="_blank" rel="noopener noreferrer">
                    Shorts monetization policies
                  </a>{" "}
                  explain. From February 1, 2027, a channel also needs 10 million qualified Shorts views in the last 90 days to earn
                  from the pool each month. Use the <Link href="/revenue-calculator/shorts-revenue-calculator">Shorts revenue calculator</Link>.
                </li>
                <li>
                  <strong>Live streams.</strong> Ads, Super Chat and memberships together. YouTube pays 70% of net revenue from
                  memberships and Supers. Use the{" "}
                  <Link href="/revenue-calculator/live-stream-earnings-calculator">live stream earnings calculator</Link>.
                </li>
                <li>
                  <strong>Sponsorships.</strong> Brand deals are paid by the sponsor, not by YouTube, and never appear in Studio revenue.
                  Use the <Link href="/revenue-calculator/sponsorship-rate-calculator">sponsorship rate calculator</Link>.
                </li>
                <li>
                  <strong>A real channel&apos;s recent views.</strong> If you don&apos;t know a channel&apos;s monthly views, the{" "}
                  <Link href="/revenue-calculator/channel-earnings-estimator">channel earnings estimator</Link> reads them from its last
                  30 days of uploads and applies the same formula.
                </li>
                <li>
                  <strong>YouTube Premium.</strong> A Premium member doesn&apos;t see ads, and creators get a share of the subscription
                  fee. We don&apos;t estimate it.
                </li>
              </ul>
              <p>
                And none of it applies until a channel is in the YouTube Partner Program. The{" "}
                <Link href="/monetization-checker">monetization checker</Link> lists the current requirements and the ones that start on
                February 1, 2027.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Know the limits",
          title: "What this calculator can't tell you",
          content: (
            <ul>
              <li>
                <strong>What any channel was actually paid.</strong> Revenue is private. The result is a model built on assumptions, and
                the real figure can fall outside the range.
              </li>
              <li>
                <strong>Whether the channel earns at all.</strong> The sums assume the channel is in the Partner Program with ads switched
                on. For a channel that isn&apos;t, the answer is $0, whatever the views.
              </li>
              <li>
                <strong>Your take-home pay.</strong> The estimate is before tax. Google withholds US tax on earnings from viewers in the
                US, and your own country may tax the income too.
              </li>
              <li>
                <strong>Videos with few or no ads.</strong> YouTube says a view may carry no ad when the video isn&apos;t
                advertiser-friendly or ads are turned off for it. Lowering the monetized share is the only way to reflect that here.
              </li>
              <li>
                <strong>A mixed audience or a mixed channel.</strong> You can pick one niche and one audience group. You can&apos;t type
                in your own CPM, split views across countries, or change the currency.
              </li>
              <li>
                <strong>Next month.</strong> Entering this month&apos;s views tells you about this month. The yearly figure is simply 12
                identical months, with no growth, decline or seasonal swing built in.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "How much does YouTube pay per 1,000 views?",
          a: "There is no fixed rate. YouTube pays creators 55% of the ad revenue their long videos bring in, and that revenue depends on what advertisers bid and how many views show an ad. With this calculator's assumptions for a mixed channel (a $2 to $8 CPM, 60% of views monetized, a US, UK, Canadian or Australian audience) the estimate is $0.66 to $2.64 per 1,000 views.",
        },
        {
          q: "How much is 1 million YouTube views worth?",
          a: "It depends on the niche and audience you choose. With the default settings, 1,000,000 monthly views gives an estimate of $660 to $2,640, which the result shows as $660 to $2.6K. The same views in the finance niche give $4,950 to $13,200 (shown as $5K to $13.2K). With the music niche and the lowest audience multiplier, it's $50 to $198. These are this tool's assumptions, not YouTube figures.",
        },
        {
          q: "Is this the same number I'll see in YouTube Studio?",
          a: "No. Studio shows what you actually earned. This is an estimate from general assumptions, and it covers ads only. Studio's estimated revenue also includes YouTube Premium, memberships and Supers. If you have Studio access, trust Studio.",
        },
        {
          q: "What is the difference between CPM and RPM?",
          a: "CPM is what advertisers pay per 1,000 ad impressions, before YouTube takes its share, and it only counts views that showed ads. RPM is what you earned per 1,000 views of any kind, after YouTube's share. RPM is the lower of the two. YouTube defines both on its ad revenue analytics page.",
          link: { text: "ad revenue analytics page", href: RPM_HELP },
        },
        {
          q: "What percentage of ad revenue does YouTube take?",
          a: "For ads on long-form videos, YouTube keeps 45% and pays the creator 55% of net ad revenue. For Shorts, creators keep 45% of the revenue allocated to them from the Shorts Creator Pool. Both rates are in YouTube's partner earnings overview.",
          link: { text: "partner earnings overview", href: EARNINGS_HELP },
        },
        {
          q: "What does \"monetized views\" mean, and why is it 60%?",
          a: "It's the share of views that showed at least one ad. YouTube says not every view has one: the video may not be advertiser-friendly, ads may be off, no ad may be available for that viewer, or the viewer may have Premium. 60% is this tool's starting assumption, not a YouTube figure. You can set it anywhere from 1 to 100.",
        },
        {
          q: "Where do the CPM ranges come from?",
          a: "They are our own estimates of broad ranges for each niche, reviewed every quarter and published in full on the methodology page. YouTube doesn't publish CPMs by niche or by country, so no calculator has official numbers for this, whatever it claims.",
          link: { text: "methodology page", href: "/methodology" },
        },
        {
          q: "Does it include Shorts, memberships or sponsorships?",
          a: "No. It estimates ad revenue on long-form videos only. Shorts, live streams and sponsorships each have their own calculator, linked in the section on what this calculator leaves out. YouTube Premium revenue isn't estimated.",
        },
        {
          q: "Why doesn't the calculator ask for subscribers?",
          a: "Because the formula doesn't use them. Ad revenue comes from ads shown on views, so two channels with the same views, niche and audience get the same estimate whether they have 10,000 subscribers or 10 million. Subscribers matter for getting into the Partner Program, not for the sum.",
        },
        {
          q: "How many views do I need before YouTube pays me?",
          a: "There's no view count that switches payment on. A channel has to join the YouTube Partner Program first, which today takes 1,000 subscribers plus 4,000 qualified watch hours in the last 12 months or 10 million qualified Shorts views in the last 90 days. From February 1, 2027, new applicants need 8,000 hours or 20 million Shorts views instead. Our monetization checker has the details.",
          link: { text: "monetization checker", href: "/monetization-checker" },
        },
        {
          q: "When does YouTube pay out?",
          a: "YouTube says finalized earnings for a month are added to your AdSense for YouTube balance between the 7th and 12th of the following month. You're paid once the balance reaches your local payment threshold and there are no holds on the account.",
          link: { text: "YouTube says", href: EARNINGS_HELP },
        },
        {
          q: "Can I use it for someone else's channel?",
          a: "Yes, if you know or can guess its monthly long-form views. If you don't, the channel earnings estimator reads a channel's recent public views for you. Either way it's an outside estimate that assumes the channel is monetized.",
          link: { text: "channel earnings estimator", href: "/revenue-calculator/channel-earnings-estimator" },
        },
        {
          q: "Is it free, and is anything I type saved?",
          a: "It's free with no account. The sums run in your browser as you type. Nothing you enter is sent to our server or stored.",
        },
      ]}
      related={["/revenue-calculator/channel-earnings-estimator", "/revenue-calculator/shorts-revenue-calculator", "/revenue-calculator/rpm-cpm-calculator"]}
    >
      <RevenueCalculator />
    </ToolPage>
  );
}
