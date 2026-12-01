import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { ShortsRevenueCalculator } from "./shorts-revenue-calculator";

const tool = getTool("/revenue-calculator/shorts-revenue-calculator");

const SHORTS_HELP = "https://support.google.com/youtube/answer/12504220";
const SHORTS_VIEWS_HELP = "https://support.google.com/youtube/answer/10059070";
const RPM_HELP = "https://support.google.com/youtube/answer/9314357";
const YPP_HELP = "https://support.google.com/youtube/answer/72851";
const YPP_CHANGES = "https://support.google.com/youtube/answer/12843009";

export const metadata = pageMetadata({
  title: "YouTube Shorts Revenue Calculator: Estimate Shorts Pay",
  description:
    "Estimate monthly YouTube Shorts earnings from your views and audience region. See the formula, the rates we assume and how YouTube splits Shorts ad money.",
  path: tool.path,
});

/** The four audience options in the widget and the factor each applies (COUNTRY_TIERS in src/lib/revenue-data.ts). */
const AUDIENCE_ROWS: [string, string, string][] = [
  ["US, UK, Canada, Australia", "1", "$0.04 to $0.15"],
  ["Western Europe, Japan, Korea", "0.7", "$0.028 to $0.105"],
  ["Eastern Europe, Latin America, SE Asia", "0.35", "$0.014 to $0.0525"],
  ["South Asia, Africa, other", "0.15", "$0.006 to $0.0225"],
];

/** What the widget prints for round view counts. Computed with the widget's own formula and rounding on November 30, 2026. */
const SAMPLE_ROWS: [string, string, string, string, string][] = [
  ["100,000", "$4.00 to $15", "$2.80 to $11", "$1.40 to $5.25", "$0.60 to $2.25"],
  ["500,000", "$20 to $75", "$14 to $53", "$7.00 to $26", "$3.00 to $11"],
  ["1,000,000", "$40 to $150", "$28 to $105", "$14 to $53", "$6.00 to $23"],
  ["5,000,000", "$200 to $750", "$140 to $525", "$70 to $263", "$30 to $113"],
  ["10,000,000", "$400 to $1.5K", "$280 to $1.1K", "$140 to $525", "$60 to $225"],
  ["100,000,000", "$4K to $15K", "$2.8K to $10.5K", "$1.4K to $5.3K", "$600 to $2.3K"],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      dataBadge="Math shown, assumptions labelled"
      heading="YouTube Shorts Revenue Calculator"
      intro="Type your monthly Shorts views, pick where your viewers live, and get a low and a high estimate of what the Shorts ad pool could pay you that month. Every number behind the estimate is listed on this page."
      updated="December 1, 2026"
      afterTool={
        <p>
          This is a planning tool, not a statement of earnings. YouTube does not publish a pay rate for Shorts, so the calculator uses a
          rate range that we chose and show openly below. It runs in your browser, looks up no channel and stores nothing. If your channel
          already earns from Shorts, the figure in YouTube Studio is the real one.
        </p>
      }
      howTo={[
        <>
          <strong>Enter your monthly Shorts views.</strong> The box starts at 1,000,000. Type whole numbers, with or without commas. If you
          have Studio access, use a month of <em>engaged views</em>, because that is the count YouTube pays on.
        </>,
        <>
          <strong>Pick your main audience.</strong> There are four groups of countries. Choose the one where most of your Shorts viewers
          are. The first group gives the highest estimate and the last gives the lowest.
        </>,
        <>
          <strong>Read the range.</strong> The result updates as you type. The left figure is the cautious end and the right figure is the
          hopeful end. Plan around the left one.
        </>,
      ]}
      howToTip="Write 2500000 or 2,500,000. Shorthand such as 2.5m or 10k is not understood: the tool reads only the digits before the first letter or full stop, so 2.5m becomes 2."
      resultSection={{
        eyebrow: "Worked example",
        title: "One estimate, step by step",
        content: (
          <>
            <p>
              Say your Shorts got 2,500,000 views last month and most viewers are in Germany and France. Enter 2,500,000 and choose
              &quot;Western Europe, Japan, Korea&quot;. The tool shows <strong>$70 to $263</strong>. Here is the same sum by hand:
            </p>
            <ol>
              <li>2,500,000 views divided by 1,000 is 2,500.</li>
              <li>2,500 times the audience factor of 0.7 is 1,750.</li>
              <li>1,750 times the low rate of $0.04 is $70.</li>
              <li>1,750 times the high rate of $0.15 is $262.50, which the tool rounds to $263.</li>
            </ol>
            <p>
              Switch the audience to &quot;US, UK, Canada, Australia&quot; and the same views read $100 to $375. Switch to &quot;South Asia,
              Africa, other&quot; and they read $15 to $56. Nothing else goes into the result: no niche, no channel size, no video length.
            </p>
            <p>
              On rounding: amounts under $10 show cents, amounts from $10 to $999 show whole dollars, and anything from $1,000 up is
              shortened, so $1,500 appears as $1.5K.
            </p>
          </>
        ),
      }}
      meaningHeading="What the estimate means, and the rates behind it"
      meaning={
        <>
          <p>The whole calculator is one line of arithmetic:</p>
          <p>
            <strong>Estimate = monthly views ÷ 1,000 × audience factor × rate</strong>
          </p>
          <p>
            It runs twice, once with a rate of <strong>$0.04</strong> and once with <strong>$0.15</strong> per 1,000 views. Those two rates
            are this tool&apos;s assumption. They are not YouTube figures, and YouTube has never published a typical Shorts rate. We treat
            them as what lands in the creator&apos;s account, after YouTube&apos;s share, so do not take another 45% off the result. The
            same numbers appear on our <Link href="/methodology">methodology page</Link>.
          </p>
          <p>The audience menu multiplies both rates by a fixed factor, also our assumption:</p>
          <table>
            <thead>
              <tr>
                <th scope="col">Main audience</th>
                <th scope="col">Factor</th>
                <th scope="col">Rate per 1,000 views after the factor</th>
              </tr>
            </thead>
            <tbody>
              {AUDIENCE_ROWS.map(([name, factor, rate]) => (
                <tr key={name}>
                  <th scope="row" className="font-normal">
                    {name}
                  </th>
                  <td className="tabular-nums">{factor}</td>
                  <td className="tabular-nums">{rate}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>These are the results the tool prints for some round view counts:</p>
          <table>
            <thead>
              <tr>
                <th scope="col">Monthly views</th>
                <th scope="col">US, UK, Canada, Australia</th>
                <th scope="col">Western Europe, Japan, Korea</th>
                <th scope="col">Eastern Europe, Latin America, SE Asia</th>
                <th scope="col">South Asia, Africa, other</th>
              </tr>
            </thead>
            <tbody>
              {SAMPLE_ROWS.map(([views, a, b, c, d]) => (
                <tr key={views}>
                  <th scope="row" className="font-normal tabular-nums">
                    {views}
                  </th>
                  <td className="tabular-nums">{a}</td>
                  <td className="tabular-nums">{b}</td>
                  <td className="tabular-nums">{c}</td>
                  <td className="tabular-nums">{d}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            Read the range as &quot;somewhere around here if our rates fit your channel&quot;. The gap between the two ends is almost
            fourfold on purpose. A single figure would look more precise than anyone outside your Studio account can be.
          </p>

          <h3>Which view count to enter</h3>
          <p>
            YouTube keeps two counts for a Short. Since March 31, 2025 the public number goes up every time a Short starts to play or
            replays, however briefly.{" "}
            <a href={SHORTS_VIEWS_HELP} target="_blank" rel="noopener noreferrer">
              YouTube&apos;s Shorts help page
            </a>{" "}
            says the older, stricter count lives on in YouTube Analytics under the name &quot;Engaged views&quot;, and that revenue sharing
            is based on it. YouTube also works out{" "}
            <a href={RPM_HELP} target="_blank" rel="noopener noreferrer">
              RPM for Shorts
            </a>{" "}
            against engaged views. So engaged views is the better number to type in. If you only have a public count, for example when
            sizing up another channel, expect the true result to sit lower, since the public count includes every play and replay.
          </p>

          <h3>Viewers in more than one region</h3>
          <p>
            The menu takes one choice. If your audience is split, run the tool once per region and add the results. With 1,000,000 views,
            600,000 of them from the first group and 400,000 from the last, you get $24 to $90 plus $2.40 to $9.00, so about $26 to $99 in
            total. YouTube Analytics lists your top countries.
          </p>

          <h3>Using your own rate</h3>
          <p>
            Already paid for Shorts? Then you can beat our assumption. Take one month of Shorts revenue from Studio, divide it by that
            month&apos;s engaged views and multiply by 1,000. That is your own rate per 1,000. Multiply it by the views you expect, divided
            by 1,000. The{" "}
            <Link href="/revenue-calculator/rpm-cpm-calculator">RPM and CPM calculator</Link> does this sum if you choose RPM and enter a
            view count (ignore its CPM box, which assumes the long video split).
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "The Creator Pool",
          title: "How YouTube shares Shorts ad revenue",
          content: (
            <>
              <p>
                A long video earns from the ads shown on it. A Short does not. Ads play between Shorts in the feed, so no ad belongs to any
                one Short, and YouTube shares the money out afterwards. Its{" "}
                <a href={SHORTS_HELP} target="_blank" rel="noopener noreferrer">
                  Shorts monetization policies
                </a>{" "}
                describe four steps, summed up here in our words:
              </p>
              <ol>
                <li>
                  <strong>Add it up.</strong> Each month, the money from ads that ran between Shorts in the feed goes into one total.
                </li>
                <li>
                  <strong>Set music money aside.</strong> A Short with no music sends all the revenue linked to its views into the Creator
                  Pool. With one music track, half goes to the pool and half pays for the music licence. With two tracks, a third goes to
                  the pool.
                </li>
                <li>
                  <strong>Divide the pool by views.</strong> Each monetizing creator is assigned a part of the pool equal to their part of
                  the engaged Shorts views, worked out country by country. Hold 5% of the eligible views and you are assigned 5% of the
                  pool.
                </li>
                <li>
                  <strong>Take the creator share.</strong> You keep 45% of what you were assigned. That rate is the same with or without
                  music.
                </li>
              </ol>
              <p>
                YouTube gives an example it labels hypothetical. In one country, feed ads bring in $100,000 in a month across 100 million engaged views of
                Shorts. Music takes $10,000, so the pool is $90,000. A creator with 1 million of those views is assigned 1%, which is $900,
                and keeps 45% of it: $405. Do not read that as a pay rate. The inputs are invented to show the method, and it works out far
                above the rates this tool assumes.
              </p>
              <p>Two points are often explained wrongly elsewhere:</p>
              <ul>
                <li>
                  <strong>Adding music does not cut your own share.</strong> YouTube says a creator&apos;s allocation &quot;is not affected
                  by your use of a music track&quot;. Music shrinks the pool for everyone, wherever it is used. That is why this tool has
                  no music setting.
                </li>
                <li>
                  <strong>Music is not paid out of YouTube&apos;s 55%.</strong> Licensing comes off before the pool is formed. The 45% is
                  applied to what is left.
                </li>
              </ul>
              <p>
                Because step 3 runs per country, where your viewers are changes the result. YouTube publishes no country rates, so our four
                audience factors are a rough stand-in.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Eligibility",
          title: "Who gets paid for Shorts, and what changes in 2027",
          content: (
            <>
              <p>The calculator works for any number you type. Real payment needs all of the following:</p>
              <ul>
                <li>
                  <strong>Membership of the YouTube Partner Program with ad revenue sharing.</strong> The{" "}
                  <a href={YPP_HELP} target="_blank" rel="noopener noreferrer">
                    current thresholds
                  </a>{" "}
                  are 1,000 subscribers plus either 10 million qualified Shorts views in the last 90 days or 4,000 qualified watch hours on
                  long videos in the last 12 months. Time spent watching Shorts in the feed does not count toward the 4,000 hours.
                </li>
                <li>
                  <strong>The Shorts Monetization Module, accepted in YouTube Studio.</strong> Sharing starts on the day you accept. Views
                  from before that day earn nothing.
                </li>
                <li>
                  <strong>Eligible views.</strong> YouTube leaves out views of non-original Shorts (unedited clips from films or TV,
                  reuploads of other creators&apos; videos), fake views, and views of Shorts that break the advertiser-friendly guidelines.
                  A Short longer than one minute that contains claimed content is blocked.
                </li>
              </ul>
              <p>
                The lower tier of the program (500 subscribers and 3 public uploads in the last 90 days, plus 3 million qualified Shorts views in 90 days or 3,000 watch hours)
                opens fan funding and shopping features, not a share of Shorts ad revenue.
              </p>
              <p>
                <strong>From February 1, 2027,</strong> YouTube&apos;s{" "}
                <a href={YPP_CHANGES} target="_blank" rel="noopener noreferrer">
                  Partner Program update
                </a>{" "}
                adds a monthly test. To earn from the Creator Pool in a given month, a channel needs at least 10 million qualified Shorts
                views in the last 90 days, counted over the 90 days up to the 15th of the previous month. Falling short does not
                remove you from the program or touch long video earnings, but the pool pays you nothing for that month. New applicants will
                need 20 million qualified Shorts views in 90 days, or 8,000 watch hours, with the same 1,000 subscribers. The tool does not
                check any of this. If you average under about 3.3 million qualified Shorts views a month, treat its result as zero from that date.
              </p>
              <p>
                Want to see how close a channel is? The <Link href="/monetization-checker">monetization checker</Link> compares its public
                numbers with these requirements.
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
                <strong>Your real rate.</strong> It depends on the size of the pool and on everyone else&apos;s views that month. Both
                change, and neither is public.
              </li>
              <li>
                <strong>Anything about a specific channel.</strong> The tool reads no channel data. To start from a channel&apos;s recent
                public views, use the <Link href="/revenue-calculator/channel-earnings-estimator">channel earnings estimator</Link>.
              </li>
              <li>
                <strong>Niche or season.</strong> There is no topic menu and no month setting. We found no reliable public data on how
                Shorts rates differ by topic, so we did not guess.
              </li>
              <li>
                <strong>Other Shorts income.</strong> YouTube Premium also pays Shorts creators 45% of the subscription revenue allocated
                to them. From February 1, 2027, ads targeted at five or fewer channels pay a direct 45% share as well. Neither is modelled
                separately, and Super Thanks, memberships, shopping, brand deals and affiliate links are left out entirely. For brand
                deals, see the <Link href="/revenue-calculator/sponsorship-rate-calculator">sponsorship rate calculator</Link>.
              </li>
              <li>
                <strong>What reaches your bank.</strong> The result is in US dollars before tax. Payout thresholds and timing follow
                AdSense for YouTube.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "How much do YouTube Shorts pay per 1,000 views?",
          a: "YouTube publishes no rate, because Shorts are paid from a monthly pool and not per view. This calculator assumes $0.04 to $0.15 per 1,000 views for an audience in the US, UK, Canada or Australia, and less for other regions. That range is our assumption. If you are already paid for Shorts, your own rate is in YouTube Studio.",
        },
        {
          q: "How much do 1 million Shorts views pay?",
          a: "With this tool's rates, 1,000,000 monthly views give $40 to $150 for the first audience group, $28 to $105 for the second, $14 to $53 for the third and $6.00 to $23 for the last. These are estimates from assumed rates, not a promise of income.",
        },
        {
          q: "How many views does it take to earn $1,000 a month from Shorts?",
          a: "Divide 1,000 by the rate and multiply by 1,000. With this tool's rates and an audience in the first group, that is about 6.7 million monthly views at the high rate and 25 million at the low rate. Enter 25,000,000 and the range starts at $1K. For the last audience group the same goal needs roughly 44 million to 167 million views.",
        },
        {
          q: "Should I enter views or engaged views?",
          a: "Engaged views, if you can see them. YouTube bases Shorts revenue sharing on engaged views, which it describes as how many viewers chose to keep watching. The public view count includes every play and replay, so it runs higher and will overstate the estimate.",
          link: { text: "bases Shorts revenue sharing on engaged views", href: SHORTS_VIEWS_HELP },
        },
        {
          q: "Does the result already include the 45% creator share?",
          a: "Yes. We treat the assumed rates as the amount a creator receives per 1,000 views, after YouTube keeps its part. Do not multiply the result by 0.45.",
        },
        {
          q: "Why do Shorts pay less per view than long videos?",
          a: "The two are paid differently. On long videos, ads are tied to the video and YouTube pays 55% of that ad revenue. Shorts ads run between videos in the feed, the revenue is pooled, music licensing is taken out first, and creators keep 45% of their part of the pool. How large the gap is for your channel only shows in your own Studio numbers.",
        },
        {
          q: "Does using music lower my Shorts earnings?",
          a: "Not your own share. YouTube states that your allocation from the Creator Pool is not affected by your use of a music track, and the 45% rate is the same either way. Music lowers the total pool that all creators share, so it has a small effect on everyone.",
          link: { text: "YouTube states", href: SHORTS_HELP },
        },
        {
          q: "Do I earn from Shorts views I got before joining the Partner Program?",
          a: "No. Revenue sharing applies only to eligible views from the day you accept the Shorts Monetization Module. Earlier views still count toward the eligibility threshold, but they are not paid.",
        },
        {
          q: "Is the estimate accurate?",
          a: "It is exact arithmetic on assumed rates. The sum is always right. Whether the rates fit your channel is something only your YouTube Studio data can confirm. Treat the result as a rough planning range and prefer the low end.",
        },
        {
          q: "Why did the result disappear?",
          a: "The box needs a whole number above zero. An empty box, a zero or text that starts with a letter hides the result. Full stops are not read as thousands separators, so 1.000.000 is read as 1. Use 1000000 or 1,000,000.",
        },
        {
          q: "Can I enter daily views or views for one Short?",
          a: "The label says monthly, but the sum is the same for any count. Enter one Short's views and you get an estimate for those views. For daily views, multiply by 30 first.",
        },
        {
          q: "Is it free? Do I need an account?",
          a: "It is free, with no signup and no limit. The calculation happens in your browser and the numbers you type are not sent anywhere.",
        },
      ]}
      related={["/revenue-calculator", "/revenue-calculator/channel-earnings-estimator", "/monetization-checker"]}
    >
      <ShortsRevenueCalculator />
    </ToolPage>
  );
}
