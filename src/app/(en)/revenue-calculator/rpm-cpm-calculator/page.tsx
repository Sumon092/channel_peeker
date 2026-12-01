import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { RpmCpmCalculator } from "./rpm-cpm-calculator";

const tool = getTool("/revenue-calculator/rpm-cpm-calculator");

const AD_REVENUE_HELP = "https://support.google.com/youtube/answer/9314357";
const EARNINGS_HELP = "https://support.google.com/youtube/answer/72902";
const SHORTS_HELP = "https://support.google.com/youtube/answer/12504220";

export const metadata = pageMetadata({
  title: "YouTube RPM Calculator: Convert CPM to RPM and Back",
  description:
    "Turn a YouTube CPM into ad RPM, or an RPM back into CPM, using the 55% creator share and your monetized views. See ad earnings for any view count. Free.",
  path: tool.path,
});

/** Pure arithmetic from the widget's formula at a $10.00 CPM: RPM = 10 × share × 0.55. */
const SHARE_ROWS: [string, string, string][] = [
  ["30%", "$1.65", "$165.00"],
  ["40%", "$2.20", "$220.00"],
  ["50%", "$2.75", "$275.00"],
  ["60%", "$3.30", "$330.00"],
  ["70%", "$3.85", "$385.00"],
  ["80%", "$4.40", "$440.00"],
  ["100%", "$5.50", "$550.00"],
];

/** Wording follows YouTube Help, "Understand ad revenue analytics". */
const METRIC_ROWS: [string, string, string][] = [
  ["RPM", "Your total revenue per 1,000 views, after YouTube's revenue share.", "All views, with or without ads."],
  ["CPM", "What an advertiser pays for 1,000 ad impressions, before YouTube's revenue share.", "Each ad shown. One view can hold more than one."],
  ["Playback-based CPM", "What an advertiser pays for 1,000 video playbacks where an ad is displayed, before revenue share.", "Each view that showed one or more ads."],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      dataBadge="Math shown, nothing invented"
      heading="YouTube RPM & CPM Calculator"
      intro="Turn a CPM into the ad RPM you'd keep, or turn an RPM back into the CPM behind it. Enter your own numbers and see the ad earnings for any view count."
      updated="December 1, 2026"
      afterTool={
        <p>
          YouTube Studio shows you a CPM and an RPM, and the gap between them confuses almost everyone. Two things sit between the two
          numbers: the views that never showed an ad, and YouTube&apos;s share of the ad money. This calculator applies both, in either
          direction, and shows the formula so you can check it.
        </p>
      }
      howTo={[
        <>
          <strong>Pick what you know.</strong> Choose &quot;Ad CPM (what advertisers pay)&quot; to work out RPM, or &quot;RPM (what you
          earn)&quot; to work back to CPM. Type the dollar figure in the first box. It starts at 4.00.
        </>,
        <>
          <strong>Set your monetized views.</strong> This is the percentage of your views that showed at least one ad. The box starts at
          60, which is this tool&apos;s starting assumption and not a YouTube figure. Use your own number if you have it.
        </>,
        <>
          <strong>Add a view count if you like.</strong> Type the views for a month, or for any period or single video. Leave it empty and
          the result is shown per 100,000 views.
        </>,
        <>
          <strong>Read the three results.</strong> Ad CPM, your RPM from ads only, and ad earnings for those views. They update as you
          type, so there&apos;s no button to press.
        </>,
      ]}
      howToTip="In CPM mode, enter the playback-based CPM from YouTube Studio, not the plain CPM. The calculator's CPM is per 1,000 views that showed an ad, which is what playback-based CPM measures."
      resultSection={{
        eyebrow: "Worked examples",
        title: "Three examples you can redo yourself",
        content: (
          <>
            <p>These are plain sums. Type the same inputs into the calculator and you&apos;ll get the same results.</p>
            <h3>1. The numbers the calculator opens with</h3>
            <p>
              CPM mode, 4.00, 60% monetized, no views. The RPM is 4.00 × 0.60 × 0.55 = <strong>$1.32</strong>. With the views box empty,
              the third card reads &quot;Ad earnings per 100K views&quot;: 100 × $1.32 = <strong>$132.00</strong>.
            </p>
            <h3>2. From CPM to earnings</h3>
            <p>
              CPM mode, 8.00, 50% monetized, 250,000 views. The RPM is 8.00 × 0.50 × 0.55 = <strong>$2.20</strong>. Ad earnings are 250 ×
              $2.20 = <strong>$550.00</strong>.
            </p>
            <h3>3. From RPM back to CPM</h3>
            <p>
              RPM mode, 3.30, 60% monetized, 100,000 views. The CPM is 3.30 ÷ (0.60 × 0.55) = 3.30 ÷ 0.33 = <strong>$10.00</strong>. Ad
              earnings are 100 × $3.30 = <strong>$330.00</strong>.
            </p>
            <h3>Checking it against YouTube&apos;s own example</h3>
            <p>
              YouTube&apos;s{" "}
              <a href={AD_REVENUE_HELP} target="_blank" rel="noopener noreferrer">
                help page on ad revenue analytics
              </a>{" "}
              describes a video viewed 5,000 times, where 1,500 views showed ads and the advertiser paid $7 in total. It gives the
              playback-based CPM as $4.67. Here, 1,500 out of 5,000 is 30% monetized. Enter 4.67, 30 and 5000 in CPM mode and you get an RPM
              of $0.77 and ad earnings of $3.85. That matches a direct check: 55% of $7 is $3.85.
            </p>
          </>
        ),
      }}
      meaningHeading="RPM vs CPM on YouTube: what each number means"
      meaning={
        <>
          <p>
            CPM is the advertiser&apos;s side of the deal. RPM is yours. YouTube&apos;s{" "}
            <a href={AD_REVENUE_HELP} target="_blank" rel="noopener noreferrer">
              help page
            </a>{" "}
            puts it in two sentences: &quot;CPM is the cost per 1000 ad impressions before YouTube revenue share. RPM is your total revenue
            (after YouTube&apos;s revenue share) per 1000 views.&quot; YouTube Analytics shows three related figures:
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">Metric</th>
                <th scope="col">What it is</th>
                <th scope="col">What it counts</th>
              </tr>
            </thead>
            <tbody>
              {METRIC_ROWS.map(([metric, what, counts]) => (
                <tr key={metric}>
                  <th scope="row">{metric}</th>
                  <td>{what}</td>
                  <td>{counts}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>Why RPM is lower than CPM</h3>
          <p>
            YouTube gives two reasons. RPM &quot;is calculated after YouTube&apos;s revenue share&quot;, and it &quot;includes all views,
            including ones that weren&apos;t monetized&quot;. A view can go without an ad because the video isn&apos;t advertiser-friendly,
            ads are turned off, no ad was available for that viewer, or the viewer has a Premium subscription, among other reasons YouTube
            lists.
          </p>

          <h3>The formula this calculator uses</h3>
          <p>
            <code>RPM from ads = CPM × monetized views % × 0.55</code>
          </p>
          <p>
            <code>CPM = RPM ÷ (monetized views % × 0.55)</code>
          </p>
          <p>
            <code>Ad earnings = views ÷ 1,000 × RPM</code>
          </p>
          <p>
            The 0.55 is the long-form revenue share. YouTube&apos;s{" "}
            <a href={EARNINGS_HELP} target="_blank" rel="noopener noreferrer">
              partner earnings overview
            </a>{" "}
            says creators who accept the Watch Page Monetization Module are paid &quot;55% of net revenues from ads displayed or streamed on
            their public videos&quot;. It is fixed in the calculator. The monetized views figure is yours to set.
          </p>

          <h3>Reading the three result cards</h3>
          <ul>
            <li>
              <strong>Ad CPM:</strong> what advertisers pay per 1,000 monetized views, before YouTube&apos;s share. In CPM mode it repeats
              your input. In RPM mode it&apos;s the answer.
            </li>
            <li>
              <strong>Your RPM (ads only):</strong> what reaches you per 1,000 total views from watch page ads. It leaves out memberships,
              Super Chat, Super Stickers and Premium, which the RPM in YouTube Studio includes.
            </li>
            <li>
              <strong>Ad earnings:</strong> your view count divided by 1,000, times the RPM. With no view count it&apos;s worked out for
              100,000 views.
            </li>
          </ul>
        </>
      }
      extraSection={[
        {
          eyebrow: "Your real numbers",
          title: "Where to find the inputs in YouTube Studio",
          content: (
            <>
              <p>
                Only the channel owner can see these figures. Sign in to YouTube Studio, select Analytics in the left menu, then Revenue at
                the top.
              </p>
              <ul>
                <li>
                  <strong>Playback-based CPM:</strong> use this one for the CPM box. YouTube notes it is &quot;often higher than your
                  CPM&quot;, because a single playback can carry several ads.
                </li>
                <li>
                  <strong>Monetized views %:</strong> YouTube Analytics has a metric called estimated monetized playbacks. Divide it by
                  your views for the same period and multiply by 100. For example, 42,000 monetized playbacks out of 70,000 views is 60%.
                </li>
                <li>
                  <strong>RPM:</strong> the RPM in Studio covers every revenue source. For a clean conversion, work out an ads-only RPM
                  first: estimated ad revenue ÷ views × 1,000. YouTube lists estimated ad revenue in the revenue sources report.
                </li>
              </ul>
              <p>
                No channel yet, or checking someone else&apos;s? Then every input is a guess, and so is the result. Try a low and a high
                figure to see the range. The{" "}
                <Link href="/revenue-calculator" className="font-medium text-accent-strong underline">
                  Revenue Calculator
                </Link>{" "}
                is the better starting point for that, and our{" "}
                <Link href="/methodology" className="font-medium text-accent-strong underline">
                  methodology page
                </Link>{" "}
                lists the assumptions behind it.
              </p>
            </>
          ),
        },
        {
          eyebrow: "The biggest lever",
          title: "How monetized views change your RPM",
          content: (
            <>
              <p>
                The same CPM gives very different RPMs depending on how many views carried an ad. This table holds the CPM at $10.00 and
                changes only the monetized share. It is arithmetic from the formula above, not data about real channels.
              </p>
              <table>
                <thead>
                  <tr>
                    <th scope="col">Monetized views</th>
                    <th scope="col">RPM from ads</th>
                    <th scope="col">Ad earnings per 100,000 views</th>
                  </tr>
                </thead>
                <tbody>
                  {SHARE_ROWS.map(([share, rpm, earnings]) => (
                    <tr key={share}>
                      <th scope="row" className="font-normal tabular-nums">
                        {share}
                      </th>
                      <td className="tabular-nums">{rpm}</td>
                      <td className="tabular-nums">{earnings}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>
                Two things follow. First, RPM from ads can never be more than 55% of the playback-based CPM, and it only gets there if
                every single view shows an ad. Second, your RPM can fall while your CPM stays the same. YouTube says as much: &quot;your RPM
                may go down when there&apos;s an increase in unmonetized views, even if your revenue was the same&quot;.
              </p>
              <p>
                CPM itself moves too. YouTube names three normal causes: the time of year (many advertisers bid higher just before
                holidays), a shift in where your viewers are, and a change in the mix of ad formats.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Common mistakes",
          title: "Four ways people get the conversion wrong",
          content: (
            <ul>
              <li>
                <strong>Multiplying CPM by total views.</strong> YouTube warns that &quot;your revenue will not be equal to your CPM times
                your views&quot;, because CPM is what advertisers pay and not every view has an ad.
              </li>
              <li>
                <strong>Taking 45% off an RPM.</strong> RPM is already what&apos;s left after YouTube&apos;s share. Taking the share off
                again counts it twice.
              </li>
              <li>
                <strong>Mixing up CPM and playback-based CPM.</strong> Plain CPM is per ad impression. If you enter it here, the RPM will
                come out lower than your real ad RPM whenever some views showed more than one ad.
              </li>
              <li>
                <strong>Expecting the result to equal the RPM in Studio.</strong> Studio&apos;s RPM adds channel memberships, Super Chat,
                Super Stickers and YouTube Premium revenue, so it should be at or above the ads-only figure shown here.
              </li>
            </ul>
          ),
        },
        {
          eyebrow: "Know the limits",
          title: "What this calculator can't do",
          content: (
            <ul>
              <li>
                <strong>Look up a channel.</strong> It doesn&apos;t connect to YouTube. CPM and RPM are private, so no outside tool can read
                them. It works only on what you type.
              </li>
              <li>
                <strong>Suggest a CPM for your niche or country.</strong> YouTube doesn&apos;t publish CPM or RPM by topic or by country, so
                we don&apos;t present any here as fact.
              </li>
              <li>
                <strong>Handle Shorts.</strong> The share is fixed at 55%. Shorts are paid from a pooled fund, and creators keep 45% of what
                they&apos;re allocated, as YouTube&apos;s{" "}
                <a href={SHORTS_HELP} target="_blank" rel="noopener noreferrer">
                  Shorts monetization policies
                </a>{" "}
                explain. Use the{" "}
                <Link href="/revenue-calculator/shorts-revenue-calculator" className="font-medium text-accent-strong underline">
                  Shorts Revenue Calculator
                </Link>{" "}
                for those.
              </li>
              <li>
                <strong>Count other income.</strong> Memberships, Supers, Premium, sponsorships and merchandise are left out. So are taxes
                and any later adjustments YouTube makes to estimated revenue.
              </li>
              <li>
                <strong>Read shorthand.</strong> Type views as a full number, like 250000 or 250,000. Shorthand is misread: 250k
                counts as 250 and 1.5m as 1. If the monetized views box is left empty it&apos;s treated as 1%, and anything above 100 is treated
                as 100.
              </li>
              <li>
                <strong>Convert currency.</strong> Results carry a dollar sign. The sums work the same in any currency, as long as every
                figure you enter is in the same one.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "What is the difference between RPM and CPM on YouTube?",
          a: "CPM is what advertisers pay for 1,000 ad impressions, before YouTube takes its share. RPM is your total revenue per 1,000 views, after that share, counting every view whether it showed an ad or not. CPM tells you what your audience is worth to advertisers. RPM tells you what you were paid.",
          link: { text: "your total revenue per 1,000 views", href: AD_REVENUE_HELP },
        },
        {
          q: "How do I calculate YouTube RPM?",
          a: "From your own earnings: revenue ÷ views × 1,000. If a period brought $180 from 60,000 views, the RPM is $3.00. From a CPM, which is what this calculator does: CPM × monetized views % × 0.55.",
        },
        {
          q: "How do I convert RPM to CPM?",
          a: "Divide the ads-only RPM by the monetized views share and by 0.55. A $3.30 RPM with 60% monetized views is 3.30 ÷ 0.33 = $10.00. Select the RPM option in the calculator and it does this for you.",
        },
        {
          q: "Why is my RPM so much lower than my CPM?",
          a: "YouTube gives two reasons. RPM is calculated after YouTube's revenue share, and it includes all views, including the ones with no ad. A $10.00 CPM with 60% monetized views becomes a $3.30 ad RPM.",
          link: { text: "YouTube gives two reasons", href: AD_REVENUE_HELP },
        },
        {
          q: "What is playback-based CPM?",
          a: "It's what an advertiser pays for 1,000 video playbacks where an ad is displayed. Plain CPM is per 1,000 ad impressions, and one playback can contain more than one ad, so playback-based CPM is often the higher of the two. It's the right figure to enter in this calculator.",
        },
        {
          q: "What percentage of ad revenue does YouTube take?",
          a: "On long-form videos YouTube pays creators 55% of net ad revenue and keeps the rest. On Shorts, creators keep 45% of the revenue allocated to them from the Creator Pool. Fan funding such as memberships and Super Chat pays 70%. All three rates come from YouTube's partner earnings overview.",
          link: { text: "YouTube's partner earnings overview", href: EARNINGS_HELP },
        },
        {
          q: "What should I put for monetized views?",
          a: "Your own figure if you have one: estimated monetized playbacks divided by views, times 100. The 60 the box starts with is this tool's assumption. YouTube doesn't publish a typical value, and it differs from channel to channel.",
        },
        {
          q: "What is a good RPM or CPM on YouTube?",
          a: "There's no official benchmark. YouTube doesn't publish averages by niche or country, and the figures you see quoted online are estimates from individual creators or companies. The useful comparison is your own RPM against your own earlier months.",
        },
        {
          q: "Why doesn't the result match the RPM in YouTube Studio?",
          a: "Studio's RPM includes ads, channel memberships, YouTube Premium, Super Chat and Super Stickers. This calculator covers ads only. The result will also differ if you entered plain CPM instead of playback-based CPM, if your views include Shorts, or if your monetized views figure is a guess.",
        },
        {
          q: "Does this work for YouTube Shorts?",
          a: "No. It uses the 55% long-form share. Shorts ad revenue is pooled and shared out by views, and creators keep 45% of their allocation, so a CPM conversion doesn't apply. Use the Shorts Revenue Calculator instead.",
          link: { text: "Shorts Revenue Calculator", href: "/revenue-calculator/shorts-revenue-calculator" },
        },
        {
          q: "How can I raise my RPM?",
          a: "YouTube's own advice is to turn on monetization for all videos, turn on mid-roll ads, and add features such as memberships and Super Chat. More views with ads and more revenue sources both lift RPM. None of it guarantees a particular income.",
          link: { text: "YouTube's own advice", href: AD_REVENUE_HELP },
        },
        {
          q: "Can I see another channel's CPM or RPM?",
          a: "No. Both are private and visible only to the channel owner in YouTube Studio. Any site that shows them for someone else's channel is estimating.",
        },
        {
          q: "Is this an earnings estimate for my channel?",
          a: "No. It's arithmetic on the numbers you enter, so it's exactly as good as those numbers. It isn't a promise of income. YouTube itself says there are no guarantees about how much, or whether, you'll be paid.",
          link: { text: "there are no guarantees", href: EARNINGS_HELP },
        },
        {
          q: "Is it free? Are my numbers stored?",
          a: "It's free and needs no account. The sums run in your browser, and the figures you type aren't sent to us or saved.",
        },
      ]}
      related={["/revenue-calculator", "/revenue-calculator/shorts-revenue-calculator", "/revenue-calculator/channel-earnings-estimator"]}
    >
      <RpmCpmCalculator />
    </ToolPage>
  );
}
