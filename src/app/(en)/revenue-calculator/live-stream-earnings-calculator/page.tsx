import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { LiveStreamEarningsCalculator } from "./live-stream-earnings-calculator";

const tool = getTool("/revenue-calculator/live-stream-earnings-calculator");

const EARNINGS_HELP = "https://support.google.com/youtube/answer/72902";
const SUPERS_HELP = "https://support.google.com/youtube/answer/7288782";
const SUPERS_ELIGIBILITY_HELP = "https://support.google.com/youtube/answer/9277801";
const SUPERS_BUY_HELP = "https://support.google.com/youtube/answer/9178363";
const MEMBERS_HELP = "https://support.google.com/youtube/answer/7636690";
const MEMBERS_REVENUE_HELP = "https://support.google.com/youtube/answer/7491256";
const MEMBERS_PRICING_HELP = "https://support.google.com/youtube/answer/10119895";
const FAN_FUNDING_HELP = "https://support.google.com/youtube/answer/13195878";
const LIVE_ADS_HELP = "https://support.google.com/youtube/answer/7385599";
const YPP_HELP = "https://support.google.com/youtube/answer/72851";

export const metadata = pageMetadata({
  title: "YouTube Live Stream Earnings Calculator: Ads and Super Chat",
  description:
    "Estimate monthly YouTube live stream earnings from ads, Super Chat, Super Stickers and channel memberships, with YouTube's share off each line. Free.",
  path: tool.path,
});

/** What the calculator shows under "Live ads" for 100,000 monthly live views, first audience group, per niche. Recomputed from src/lib/revenue-data.ts on November 30, 2026. */
const AD_ROWS: [string, string, string][] = [
  ["Finance & investing", "$15 to $40", "$248 to $660"],
  ["Business & marketing", "$10 to $25", "$165 to $413"],
  ["Tech & software", "$8 to $20", "$132 to $330"],
  ["Education & how-to", "$6 to $15", "$99 to $248"],
  ["Health & fitness", "$5 to $12", "$83 to $198"],
  ["Beauty & fashion", "$4 to $10", "$66 to $165"],
  ["Travel & outdoors", "$4 to $10", "$66 to $165"],
  ["Food & cooking", "$3 to $8", "$50 to $132"],
  ["Gaming", "$2 to $6", "$33 to $99"],
  ["Entertainment & vlogs", "$2 to $5", "$33 to $83"],
  ["Music", "$1 to $4", "$17 to $66"],
  ["Other / mixed", "$2 to $8", "$33 to $132"],
];

/** The three income lines: what you type, what is fixed, and where the fixed part comes from. */
const SOURCE_ROWS: [string, string, string][] = [
  ["Live ads", "Monthly live views, niche, main audience", "An estimate. The CPM table, the 60% and the half rate for live are our assumptions. Only the 55% share is YouTube's."],
  ["Super Chat and Super Stickers", "What viewers paid in the month, in dollars", "Your number times 70%, the share YouTube publishes."],
  ["Channel memberships", "Number of members and the monthly price", "Members times price times 70%, the share YouTube publishes."],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      dataBadge="Math shown, assumptions labelled"
      heading="YouTube Live Stream Earnings Calculator"
      highlight="Live Stream Earnings Calculator"
      intro="Estimate what a month of YouTube live streams pays from ads, Super Chat, Super Stickers and channel memberships. YouTube's share is taken off each line, so you see what reaches you."
      updated="December 1, 2026"
      afterTool={
        <p>
          A live stream earns in three ways at once, and they behave differently. Ad money can only be estimated from views. Super Chat and
          membership money is simple arithmetic once you know what viewers paid, because YouTube publishes the share it keeps. This
          calculator keeps the three apart, shows each one after YouTube&apos;s share, and adds them into one monthly range.
        </p>
      }
      howTo={[
        <>
          <strong>Enter your live views.</strong> Type the views your streams get in a month, then pick your niche and where most of your
          viewers live. This sets the ad estimate.
        </>,
        <>
          <strong>Add what viewers pay.</strong> Enter the month&apos;s Super Chat and Super Sticker purchases in dollars, your number of
          channel members and the monthly price they pay.
        </>,
        <>
          <strong>Read the three lines.</strong> Live ads is a range. Super Chat and Memberships are single amounts, each your 70%. The big
          figure on top is the three added together.
        </>,
      ]}
      howToTip="The result updates as you type, so there is no button to press. Use plain numbers such as 50,000 or 4.99. Shortcuts like 50k show an error instead of a guess."
      resultSection={{
        eyebrow: "Worked example",
        title: "The numbers the calculator opens with",
        content: (
          <>
            <p>
              When the page loads, the fields hold a sample channel: 50,000 monthly live views, Gaming, an audience in the US, UK, Canada and
              Australia, $200 of Super Chat and Stickers, and 50 members paying $4.99. These are placeholders to show the layout, not typical
              figures. Here is how each line is worked out, so you can check it with a pocket calculator.
            </p>
            <ul>
              <li>
                <strong>Live ads: $17 to $50.</strong> 50,000 views ÷ 1,000 = 50. Then 50 × 0.6 (views that show an ad) × 0.55 (your share
                of ad revenue) × 1 (audience) × 0.5 (live rate) = 8.25. Our Gaming CPM range is $2 to $6, so 8.25 × 2 = $16.50 and 8.25 × 6
                = $49.50. The display rounds to whole dollars.
              </li>
              <li>
                <strong>Super Chat (your 70%): $140.</strong> $200 × 0.7.
              </li>
              <li>
                <strong>Memberships (your 70%): $175.</strong> 50 × $4.99 = $249.50, and $249.50 × 0.7 = $174.65.
              </li>
              <li>
                <strong>Estimated monthly live stream earnings: $331 to $364.</strong> The low end is $16.50 + $140 + $174.65. The high end
                is $49.50 + $140 + $174.65.
              </li>
            </ul>
            <p>
              Notice how narrow the total range is. Only the ad line is uncertain, and in this example it is the smallest of the three. The
              viewer payments add up to about $315 and do not move. Change the sample numbers to your own and the balance may look very
              different.
            </p>
          </>
        ),
      }}
      meaningHeading="How the estimate is worked out"
      meaning={
        <>
          <p>The three lines are not equally certain. This table shows what you supply and what the tool fixes for you.</p>
          <table>
            <thead>
              <tr>
                <th scope="col">Line</th>
                <th scope="col">What you enter</th>
                <th scope="col">How firm the result is</th>
              </tr>
            </thead>
            <tbody>
              {SOURCE_ROWS.map(([line, input, firm]) => (
                <tr key={line}>
                  <th scope="row" className="font-normal">
                    {line}
                  </th>
                  <td>{input}</td>
                  <td>{firm}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>The ad formula, and which parts are assumptions</h3>
          <p>
            <code>live ads = views ÷ 1,000 × 60% × 55% × niche CPM × audience multiplier × 50%</code>
          </p>
          <ul>
            <li>
              <strong>55% is YouTube&apos;s number.</strong> Its{" "}
              <a href={EARNINGS_HELP} target="_blank" rel="noopener noreferrer">
                partner earnings overview
              </a>{" "}
              says partners are paid 55% of net revenue from ads on their public videos&apos; watch pages.
            </li>
            <li>
              <strong>60% is our assumption</strong> for the share of views that show an ad. YouTube says ad slots on live streams
              &quot;are not guaranteed to serve ads&quot; and gives no percentage.
            </li>
            <li>
              <strong>The niche CPM range is our table,</strong> the same one behind the{" "}
              <Link href="/revenue-calculator">main revenue calculator</Link>. It is a set of broad estimates, not YouTube data. The full
              table is on our <Link href="/methodology">methodology page</Link>.
            </li>
            <li>
              <strong>The audience multiplier is ours too:</strong> 1 for the US, UK, Canada and Australia, 0.7 for Western Europe, Japan
              and Korea, 0.35 for Eastern Europe, Latin America and Southeast Asia, and 0.15 for South Asia, Africa and elsewhere.
            </li>
            <li>
              <strong>50% is our live discount.</strong> We halve the long-form CPM for live streams as a cautious assumption. YouTube does
              not publish a CPM for live streams, so treat this as the weakest number on the page.
            </li>
          </ul>
          <p>
            Multiply the fixed parts together and you get 0.165. So for an audience in the first group, the tool pays out 16.5% of the niche
            CPM for every 1,000 live views. This is what that looks like for 100,000 live views in a month. Set the other three fields to 0
            and you will see the same figures.
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">Niche</th>
                <th scope="col">Our long-form CPM range</th>
                <th scope="col">Live ads line for 100,000 views</th>
              </tr>
            </thead>
            <tbody>
              {AD_ROWS.map(([niche, cpm, ads]) => (
                <tr key={niche}>
                  <th scope="row" className="font-normal">
                    {niche}
                  </th>
                  <td className="tabular-nums">{cpm}</td>
                  <td className="tabular-nums">{ads}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            These are this tool&apos;s outputs, not a promise and not an average of real channels. Your own revenue per 1,000 live views is
            in YouTube Studio, and it beats any estimate.
          </p>

          <h3>Super Chat, Super Stickers and memberships</h3>
          <p>
            Here the tool does one thing: it multiplies by 0.7. YouTube states that it pays 70% of net revenue from channel memberships,
            Super Chat, Super Stickers and Super Thanks. Enter what viewers paid, not an amount that has already had YouTube&apos;s share
            removed, or the 30% comes off twice.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "The fine print",
          title: "What comes off before your 70%",
          content: (
            <>
              <p>
                &quot;You keep 70%&quot; is true, but it is 70% of a smaller number than the one your viewer saw at checkout. YouTube&apos;s{" "}
                <a href={SUPERS_HELP} target="_blank" rel="noopener noreferrer">
                  Super Chat help page
                </a>{" "}
                says the 70% &quot;is calculated after local sales tax and App Store fees on iOS are deducted&quot;. For memberships, its{" "}
                <a href={MEMBERS_REVENUE_HELP} target="_blank" rel="noopener noreferrer">
                  memberships help page
                </a>{" "}
                says creators get 70% &quot;after applicable taxes and fees are deducted&quot;.
              </p>
              <ul>
                <li>
                  <strong>Sales tax.</strong> If a viewer&apos;s payment includes local sales tax, that part is removed first. The rate
                  depends on where the viewer lives.
                </li>
                <li>
                  <strong>App Store fees on iOS.</strong> YouTube names these for Super Chat and Stickers: a purchase made in the iPhone or
                  iPad app has the App Store fee removed first. The help pages do not say how large that fee is, so we do not put a
                  number on it.
                </li>
                <li>
                  <strong>Card fees.</strong> Both pages say transaction costs, including credit card fees, are currently covered by YouTube.
                </li>
                <li>
                  <strong>Refunds.</strong> When YouTube refunds a member, your share of that payment is taken back out of your balance.
                </li>
                <li>
                  <strong>Networks.</strong> If your channel is in a multi-channel network, the network may take a further share.
                </li>
                <li>
                  <strong>Tax on your income.</strong> Google withholds US tax on earnings from viewers in the US, and you may owe income tax
                  where you live. The calculator shows amounts before any of this.
                </li>
              </ul>
              <p>
                The calculator has no fields for sales tax or app fees. If many of your supporters pay from an iPhone, or live where sales
                tax is added, expect a little less than the Super Chat and Memberships lines show. To be exact, type in the amount left after
                those deductions.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Your real numbers",
          title: "Where to find the figures to type in",
          content: (
            <>
              <p>The estimate is only as good as what you enter. All of it is in YouTube Studio.</p>
              <ul>
                <li>
                  <strong>Monthly live views.</strong> Use views, not concurrent viewers. Peak or average concurrent viewers measure how many
                  people watched at the same moment, and this tool does not convert them. Add up the views of the streams you ran in the
                  month from YouTube Analytics.
                </li>
                <li>
                  <strong>Super Chat and Super Stickers.</strong> In Studio, open Earn and then the Supers tab. YouTube says it lists every
                  purchase from the past 30 days.
                </li>
                <li>
                  <strong>Members and price.</strong> Your memberships page in Studio shows active members. If you run more than one level,
                  use the average price. Example: 30 members at $4.99 and 20 at $9.99 pay $349.50 in total, which is $6.99 each across 50
                  members. Enter 50 and 6.99 and the Memberships line shows $245.
                </li>
                <li>
                  <strong>Your real ad revenue from streams.</strong> YouTube&apos;s{" "}
                  <a href={LIVE_ADS_HELP} target="_blank" rel="noopener noreferrer">
                    live monetization page
                  </a>{" "}
                  says Analytics breaks out ad revenue from live streams and replays when you select the Live filter. Compare that with our
                  Live ads line to see how far the estimate is from your channel.
                </li>
              </ul>
              <p>
                The price field accepts any amount, but YouTube only lets you charge set prices. In the US they run from $0.99 to $499.99 a
                month, across up to six levels, according to its{" "}
                <a href={MEMBERS_PRICING_HELP} target="_blank" rel="noopener noreferrer">
                  pricing list
                </a>
                .
              </p>
            </>
          ),
        },
        {
          eyebrow: "Eligibility",
          title: "Who can earn from live streams",
          content: (
            <>
              <p>
                None of the three lines pays anything until the features are switched on for your channel. These are YouTube&apos;s rules as
                published on December 1, 2026.
              </p>
              <ul>
                <li>
                  <strong>Ads.</strong> Your channel must be in the{" "}
                  <a href={YPP_HELP} target="_blank" rel="noopener noreferrer">
                    YouTube Partner Program
                  </a>
                  . One route in is 1,000 subscribers with 4,000 qualified watch hours in the last 12 months. The other is 1,000 subscribers
                  with 10 million qualified Shorts views in the last 90 days. From February 1, 2027, new applicants need 8,000 hours or
                  20 million Shorts views instead.
                </li>
                <li>
                  <strong>Super Chat, Super Stickers and memberships.</strong> YouTube&apos;s{" "}
                  <a href={FAN_FUNDING_HELP} target="_blank" rel="noopener noreferrer">
                    fan funding rules
                  </a>{" "}
                  ask that the channel is in the Partner Program, that you are at least 18, and that you live where the feature is offered.
                  You also accept a separate set of terms called the Commerce Product Module.
                </li>
                <li>
                  <strong>Streams where Super Chat is off.</strong> It is{" "}
                  <a href={SUPERS_ELIGIBILITY_HELP} target="_blank" rel="noopener noreferrer">
                    not available
                  </a>{" "}
                  on streams that are age-restricted, unlisted, private or made for kids, on streams with a YouTube Giving fundraiser, or
                  when live chat is turned off.
                </li>
                <li>
                  <strong>Memberships.</strong> The{" "}
                  <a href={MEMBERS_HELP} target="_blank" rel="noopener noreferrer">
                    extra conditions
                  </a>{" "}
                  are that the channel is not set as made for kids and does not have a significant number of ineligible videos, such as
                  videos made for kids or videos with music claims.
                </li>
              </ul>
              <p>
                Not in the Partner Program yet? Live watch time can help you get there. Hours from public streams count toward the 4,000,
                but YouTube excludes streams that are unlisted, deleted or not saved as a video afterwards. Our{" "}
                <Link href="/watch-time-calculator">watch time calculator</Link> shows how far you have to go, and the{" "}
                <Link href="/monetization-checker">monetization checker</Link> compares a channel with the public requirements.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Live ads",
          title: "How ads run on a live stream",
          content: (
            <>
              <p>
                The ad line is the least predictable, partly because you control some of it. YouTube&apos;s{" "}
                <a href={LIVE_ADS_HELP} target="_blank" rel="noopener noreferrer">
                  live monetization page
                </a>{" "}
                describes the settings:
              </p>
              <ul>
                <li>Pre-roll and display ads turn on by themselves when monetization is on for the stream.</li>
                <li>
                  Mid-roll ads can be automatic (with a low, medium or high frequency), scheduled every 6, 12, 18, 24 or 30 minutes, or
                  placed by hand. If you choose manual and never insert a break, no mid-rolls run.
                </li>
                <li>
                  In automatic mode, YouTube pauses mid-rolls for viewers who have just sent a Super Chat or Sticker and limits them for your
                  members.
                </li>
                <li>If the stream is embedded on another site and set to start by itself, ads are turned off.</li>
              </ul>
              <p>
                YouTube also reports that creators who chose automatic mid-rolls saw, on average, over 20% more in-stream ad revenue per
                hour. That is YouTube&apos;s own comparison from January 2024, not ours. The calculator has no setting for ad frequency, so
                two channels with the same views can land on different sides of the range.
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
                <strong>How much your viewers will send.</strong> There is no reliable way to predict Super Chat from views or subscribers,
                so the tool does not try. You type the amount. For a new channel, test a few of your own scenarios instead of trusting a
                rule of thumb.
              </li>
              <li>
                <strong>Your real ad rate.</strong> The Live ads line is built on our assumptions, and the 50% live rate is the roughest of
                them.
              </li>
              <li>
                <strong>Other income.</strong> Sponsorships, Super Thanks, gifts, merchandise and YouTube Premium revenue are left out. For
                brand deals, see the{" "}
                <Link href="/revenue-calculator/sponsorship-rate-calculator">sponsorship rate calculator</Link>. Shorts are paid from a
                separate revenue pool; the <Link href="/revenue-calculator/shorts-revenue-calculator">YouTube Shorts revenue calculator</Link>{" "}
                covers those.
              </li>
              <li>
                <strong>Other currencies.</strong> Everything is in US dollars. Convert your figures first.
              </li>
              <li>
                <strong>Any channel&apos;s actual earnings.</strong> The tool reads nothing from YouTube. It does not look up a channel, and
                it cannot see anyone&apos;s revenue, including yours.
              </li>
              <li>
                <strong>Take-home pay.</strong> Sales tax, iOS fees, refunds, network shares and income tax are not subtracted.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "How much do YouTube streamers make?",
          a: "There is no single figure, and YouTube does not publish one. A streamer's income is ads plus whatever viewers choose to pay through Super Chat, Super Stickers and memberships, and that second part varies widely between channels with the same views. Enter your own numbers above to see what your streams add up to under this tool's assumptions.",
        },
        {
          q: "What percentage does YouTube take from Super Chat?",
          a: "YouTube keeps 30% and pays the creator 70%. The 70% is worked out after local sales tax and App Store fees on iOS are removed, so it can be less than 70% of what the viewer paid. YouTube's Super Chat help page has the wording.",
          link: { text: "YouTube's Super Chat help page", href: SUPERS_HELP },
        },
        {
          q: "How much do I get from a $10 Super Chat?",
          a: "Up to $7. If the $10 included sales tax, or the viewer paid in the iPhone or iPad app, those amounts come off first and you get 70% of the rest. YouTube currently covers credit card fees.",
        },
        {
          q: "Do live stream ads pay less than ads on normal videos?",
          a: "YouTube does not publish separate ad rates for live streams, so nobody outside your own Analytics can say for certain. This calculator assumes half our long-form rate to stay cautious. To see your real figure, open YouTube Analytics and select the Live filter on your revenue.",
        },
        {
          q: "Should I enter concurrent viewers or views?",
          a: "Views. The first field is the total number of views your live streams collect in a month. Concurrent viewers measure how many people watched at the same time, and the tool does not convert one into the other.",
        },
        {
          q: "Can I use it for a single stream instead of a month?",
          a: "Yes for ads and Super Chat: enter that stream's views and the Super Chat it took. Memberships are billed monthly, so set members to 0 for a single stream or you will count a whole month of membership income against one broadcast.",
        },
        {
          q: "Do I need to be monetized to get Super Chat?",
          a: "Yes. YouTube's fan funding rules require the channel to be in the YouTube Partner Program, the creator to be at least 18, and the creator to live in a country where the feature is available.",
          link: { text: "YouTube's fan funding rules", href: FAN_FUNDING_HELP },
        },
        {
          q: "Is there a limit on how much a viewer can spend on Super Chat?",
          a: "Yes. YouTube says limits vary by country, but in general a viewer can spend up to $500 a day and $2,000 a week across Super Chat, Super Stickers, Super Thanks and Jewels combined. Purchases under $5 are not shown in the ticker at the top of the chat.",
          link: { text: "YouTube says limits vary by country", href: SUPERS_BUY_HELP },
        },
        {
          q: "Does live stream watch time count toward the 4,000 hours?",
          a: "Yes, when the stream is public and stays on your channel as a video. YouTube does not count watch hours from streams that are unlisted, deleted or not converted to a video on demand.",
          link: { text: "YouTube does not count watch hours", href: YPP_HELP },
        },
        {
          q: "Is the calculator free, and do you store what I type?",
          a: "It is free with no signup. The sums run in your browser as you type. The calculator does not send your numbers to a server or look anything up on YouTube.",
        },
      ]}
      related={[
        "/revenue-calculator",
        "/revenue-calculator/rpm-cpm-calculator",
        "/watch-time-calculator",
        "/revenue-calculator/sponsorship-rate-calculator",
        "/revenue-calculator/shorts-revenue-calculator",
        "/revenue-calculator/channel-earnings-estimator",
        "/monetization-checker",
        "/channel-analyzer",
      ]}
    >
      <LiveStreamEarningsCalculator />
    </ToolPage>
  );
}
