import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { SponsorshipRateCalculator } from "./sponsorship-rate-calculator";

const tool = getTool("/revenue-calculator/sponsorship-rate-calculator");

const BRANDED_POLICY = "https://support.google.com/youtube/answer/17596007";
const EMBEDDED_ADS_HELP = "https://support.google.com/youtube/answer/3364658";
const AD_REVENUE_HELP = "https://support.google.com/youtube/answer/9314357";
const FTC_GUIDE = "https://www.ftc.gov/business-guidance/resources/disclosures-101-social-media-influencers";

/** Pure arithmetic from the widget's formula: views ÷ 1,000 × $20 and × $50; mention = low × 0.4 and high × 0.5. */
const RATE_ROWS: [string, string, string][] = [
  ["1,000", "$20 to $50", "$8 to $25"],
  ["5,000", "$100 to $250", "$40 to $125"],
  ["10,000", "$200 to $500", "$80 to $250"],
  ["25,000", "$500 to $1,250", "$200 to $625"],
  ["50,000", "$1,000 to $2,500", "$400 to $1,250"],
  ["100,000", "$2,000 to $5,000", "$800 to $2,500"],
  ["250,000", "$5,000 to $12,500", "$2,000 to $6,250"],
  ["1,000,000", "$20,000 to $50,000", "$8,000 to $25,000"],
];

/** Deal terms the calculator has no input for. No price is suggested for any of them. */
const LEFT_OUT_ROWS: [string, string][] = [
  ["Your niche", "The same $20 to $50 is used for every topic. A sponsor whose product fits your viewers closely may value the slot differently from one that doesn't."],
  ["Where your viewers live", "There is no country setting. A brand that only sells in one country cares about the views from that country, not the total."],
  ["Exclusivity", "If the brand asks you not to work with its rivals for a period, that costs you other deals. The calculator doesn't price it."],
  ["Usage rights", "Letting the brand run your clip in its own ads is a separate permission from posting a video on your channel. It isn't in the range."],
  ["A whole video about the product", "Both cards price a segment inside a normal video. A full sponsored video is more work and isn't covered."],
  ["Shorts and live streams", "The $20 to $50 figure is this tool's assumption for long-form videos only."],
  ["Production costs, agency or manager fees, tax", "The range is a gross fee. What you keep depends on your own costs."],
];

export const metadata = pageMetadata({
  title: "YouTube Sponsorship Rate Calculator: What to Charge",
  description:
    "Work out a starting price for a YouTube sponsorship from your average views. See the formula, worked examples and YouTube's paid promotion rules. Free.",
  path: tool.path,
});

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      dataBadge="Math shown, assumptions labelled"
      heading="YouTube Sponsorship Rate Calculator"
      intro="Type the views a normal video of yours gets in its first 30 days. You get a starting price range for a sponsored segment and for a short mention, with the sum shown."
      updated="December 1, 2026"
      afterTool={
        <p>
          Nobody publishes an official price list for YouTube sponsorships. YouTube doesn&apos;t set the fee and doesn&apos;t take part in
          it: you and the brand agree a number. This calculator gives you a place to start. It multiplies your expected views by a fixed
          rate per 1,000 views, which is our own stated assumption and not market data, and it shows the sum so you can change it to suit
          your channel.
        </p>
      }
      howTo={[
        <>
          <strong>Enter your views per video.</strong> Use the views a typical long-form video of yours has 30 days after it goes live.
          The box starts at 25,000. Commas and spaces are fine.
        </>,
        <>
          <strong>Read the first card.</strong> &quot;Dedicated integration&quot; is the range for a 60 to 90 second sponsored segment
          inside one of your normal videos.
        </>,
        <>
          <strong>Read the second card.</strong> &quot;Short mention&quot; is the range for a brief spot of about 30 seconds.
        </>,
        <>
          <strong>Adjust it for the real deal.</strong> The range knows nothing about your niche, your viewers or what the brand is asking
          for. Use it as a first figure, then change it once you&apos;ve seen the brief.
        </>,
      ]}
      howToTip="Type whole numbers only. The box reads digits up to the first letter or decimal point, so 25k is read as 25 and 1.5m as 1. Write 25000 or 25,000 instead."
      resultSection={{
        eyebrow: "Worked examples",
        title: "Three examples you can redo yourself",
        content: (
          <>
            <p>These are plain sums. Type the same views into the calculator and you&apos;ll see the same results.</p>
            <h3>1. The number the calculator opens with</h3>
            <p>
              25,000 views is 25 thousands. The integration range is 25 × $20 = <strong>$500</strong> to 25 × $50 ={" "}
              <strong>$1,250</strong>. The card shortens amounts of $1,000 or more to one decimal, so it reads $500 to $1.3K. The mention
              range is $500 × 0.4 = <strong>$200</strong> to $1,250 × 0.5 = <strong>$625</strong>.
            </p>
            <h3>2. A smaller channel</h3>
            <p>
              8,000 views is 8 thousands. Integration: 8 × $20 = <strong>$160</strong> to 8 × $50 = <strong>$400</strong>. Mention: $160 ×
              0.4 = <strong>$64</strong> to $400 × 0.5 = <strong>$200</strong>.
            </p>
            <h3>3. Checking an offer you&apos;ve been sent</h3>
            <p>
              You can run the sum backwards. Say a brand offers $300 for an integration and your videos get about 12,000 views in 30 days.
              $300 ÷ 12 = <strong>$25 per 1,000 views</strong>. Enter 12000 and the integration card shows $240 to $600, so the offer sits
              near the lower end of this tool&apos;s range. Whether that is fair for your channel is your call. The sum only tells you
              where the offer falls.
            </p>
            <h3>The same sum at other view counts</h3>
            <table>
              <thead>
                <tr>
                  <th scope="col">Views in the first 30 days</th>
                  <th scope="col">Dedicated integration</th>
                  <th scope="col">Short mention</th>
                </tr>
              </thead>
              <tbody>
                {RATE_ROWS.map(([views, integration, mention]) => (
                  <tr key={views}>
                    <th scope="row" className="font-normal tabular-nums">
                      {views}
                    </th>
                    <td className="tabular-nums">{integration}</td>
                    <td className="tabular-nums">{mention}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              Every row is the formula applied to a view count. It is not a record of what brands have paid, and it is not a promise that
              a channel of that size will be offered these amounts, or any deal at all.
            </p>
          </>
        ),
      }}
      meaningHeading="How the sponsorship rate is worked out"
      meaning={
        <>
          <p>The calculator has one input and two fixed rates. This is all of it:</p>
          <p>
            <code>Dedicated integration = views ÷ 1,000 × $20 (low) and × $50 (high)</code>
          </p>
          <p>
            <code>Short mention = integration low × 0.4, integration high × 0.5</code>
          </p>
          <p>
            That makes a mention $8 to $25 per 1,000 views. There is no niche menu, no country setting and no subscriber box. The same two
            rates are applied to every channel.
          </p>

          <h3>Where the $20 to $50 comes from</h3>
          <p>
            It is our planning assumption, listed on our{" "}
            <Link href="/methodology" className="font-medium text-accent-strong underline">
              methodology page
            </Link>{" "}
            with the other figures our revenue tools use. It is not a YouTube number, and it doesn&apos;t come from a survey or a database
            of deals. Sponsorship fees are agreed in private, so no public source can confirm an average. Treat the range as a starting
            point you can defend with a simple sum, and replace it with your own figures as soon as you have real offers to go on.
          </p>

          <h3>How the cards round the result</h3>
          <ul>
            <li>
              <strong>Under $10:</strong> shown with cents, like $8.00.
            </li>
            <li>
              <strong>$10 to $999:</strong> rounded to the nearest dollar. A mention high of $62.50 shows as $63.
            </li>
            <li>
              <strong>$1,000 and over:</strong> shortened to one decimal with a K or M. $1,250 shows as $1.3K and $3,750 as $3.8K. Do the
              sum by hand if you need the exact figure for a quote.
            </li>
          </ul>
          <p>
            The cards only appear for a whole number above zero. There is no upper limit. Nothing you type is sent anywhere: the sum runs
            in your browser and no channel is looked up.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "The input",
          title: "Which view number to enter",
          content: (
            <>
              <p>
                The label says &quot;Average views per video (first 30 days)&quot;. Two details matter here: which videos you count, and
                how you average them.
              </p>
              <ul>
                <li>
                  <strong>Count recent, normal videos.</strong> Take your last several long-form uploads that are at least 30 days old.
                  Leave out Shorts and live streams, because they collect views in a different way.
                </li>
                <li>
                  <strong>Use views at 30 days, not lifetime views.</strong> The calculator&apos;s rate is meant for the views a new
                  video collects in its first month. An old video that has been collecting views for three years overstates what a new one will do.
                </li>
                <li>
                  <strong>Prefer the middle value to the mean.</strong> Line the videos up by views and take the one in the middle. One
                  hit can pull a plain average far above what you normally get.
                </li>
              </ul>
              <p>
                Here is why the middle value matters. Five videos got 6,000, 7,500, 8,000, 9,500 and 64,000 views. The mean is 95,000 ÷ 5
                = 19,000, and the calculator turns that into $380 to $950. The middle value is 8,000, which gives $160 to $400. Four of the
                five videos got well under the 19,000 views the higher quote assumes.
              </p>
              <p>
                Your own per-video view counts are in YouTube Studio. For a quick outside view, our{" "}
                <Link href="/channel-analyzer" className="font-medium text-accent-strong underline">
                  Channel Analyzer
                </Link>{" "}
                shows a channel&apos;s recent uploads and their views, so you can pick the middle value yourself. Those are views to date,
                not views at day 30, so they run a little high for older uploads.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Know the limits",
          title: "What the range leaves out",
          content: (
            <>
              <p>
                A real quote depends on what the brand wants from you. None of the terms below is an input, so none of them moves the
                result. We don&apos;t suggest a percentage for any of them, because we have no source that would stand behind one.
              </p>
              <table>
                <thead>
                  <tr>
                    <th scope="col">Not in the sum</th>
                    <th scope="col">Why it matters</th>
                  </tr>
                </thead>
                <tbody>
                  {LEFT_OUT_ROWS.map(([term, why]) => (
                    <tr key={term}>
                      <th scope="row">{term}</th>
                      <td>{why}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>
                The calculator also can&apos;t tell you whether a brand will want to sponsor you, what a sponsor has paid another channel,
                or what your contract should say. Ask for the full brief before you name a final price: the length of the segment, where it
                sits in the video, any approval rounds, and what the brand may do with the footage afterwards.
              </p>
            </>
          ),
        },
        {
          eyebrow: "YouTube's rules",
          title: "You have to tell YouTube and your viewers",
          content: (
            <>
              <p>
                Pricing is up to you. Disclosure is not. YouTube&apos;s{" "}
                <a href={BRANDED_POLICY} target="_blank" rel="noopener noreferrer">
                  Branded Content Policies
                </a>{" "}
                say: &quot;If your video contains branded content, you must let us know using the paid promotion declaration in
                Studio.&quot; Here is what that page sets out:
              </p>
              <ul>
                <li>
                  <strong>Free products count.</strong> YouTube defines branded content as content influenced by a brand partner in
                  exchange for something of value, and names &quot;payment, free products, or sponsorships&quot;.
                </li>
                <li>
                  <strong>Where the setting is.</strong> On a computer, open the video in YouTube Studio, click Show More at the bottom of
                  the details page, and tick the box that begins &quot;My video contains paid promotion&quot;.
                </li>
                <li>
                  <strong>What ticking it does.</strong> A disclosure appears at the start of the video. Ads can still run, though YouTube
                  says it &quot;may try to avoid showing an ad that competes with your brand partner&quot;. The video is removed from the
                  YouTube Kids app.
                </li>
                <li>
                  <strong>What happens if you don&apos;t.</strong> YouTube says it may remove the content, and that its systems may add
                  the label for you if they detect branded content you didn&apos;t declare.
                </li>
                <li>
                  <strong>Some products are off limits.</strong> The policy lists categories that can&apos;t be promoted at all, and
                  others, such as alcohol, gambling and financial services, that come with extra conditions. Check the list before you
                  accept a deal.
                </li>
                <li>
                  <strong>No ready-made ad breaks.</strong> You can talk about a sponsor in your own content, but YouTube&apos;s{" "}
                  <a href={EMBEDDED_ADS_HELP} target="_blank" rel="noopener noreferrer">
                    rule on embedded sponsorships
                  </a>{" "}
                  doesn&apos;t let you insert an advertiser&apos;s own video ad where YouTube offers a comparable ad format.
                </li>
              </ul>
              <p>
                The YouTube label may not be all that&apos;s required of you. The same policy says you are &quot;ultimately responsible
                for ensuring your disclosure is clear and prominent&quot;, and that the law differs from country to country. In the United
                States, the Federal Trade Commission&apos;s{" "}
                <a href={FTC_GUIDE} target="_blank" rel="noopener noreferrer">
                  Disclosures 101 for Social Media Influencers
                </a>{" "}
                warns: &quot;Don&apos;t assume that a platform&apos;s disclosure tool is good enough&quot;. This page isn&apos;t legal
                advice. Read your own regulator&apos;s guidance, or ask a lawyer, before you publish.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Two kinds of income",
          title: "Sponsorship money is separate from ad revenue",
          content: (
            <>
              <p>
                A sponsor pays you directly, under whatever terms you agree. YouTube isn&apos;t a party to the deal, and the fee
                doesn&apos;t show up in your YouTube earnings. YouTube&apos;s{" "}
                <a href={AD_REVENUE_HELP} target="_blank" rel="noopener noreferrer">
                  help page on ad revenue analytics
                </a>{" "}
                lists revenue from brand deals and sponsorships among the things RPM does not include.
              </p>
              <p>
                The two can be earned on the same video. The Branded Content Policies say a video with branded content &quot;may be
                eligible to earn ad revenue&quot; if you&apos;re in the YouTube Partner Program and the video follows the
                advertiser-friendly guidelines. So a sponsored video can bring a sponsor fee and ad income.
              </p>
              <p>
                To estimate the ad side, use the{" "}
                <Link href="/revenue-calculator" className="font-medium text-accent-strong underline">
                  YouTube revenue calculator
                </Link>
                . To see how a CPM turns into the RPM you keep, use the{" "}
                <Link href="/revenue-calculator/rpm-cpm-calculator" className="font-medium text-accent-strong underline">
                  RPM and CPM calculator
                </Link>
                . Keep in mind the &quot;per 1,000 views&quot; rate on this page is a different thing from the ad CPM in YouTube Studio.
                One is a price you set with a brand. The other is what advertisers pay YouTube for ad impressions.
              </p>
            </>
          ),
        },
      ]}
      faq={[
        {
          q: "How much should I charge for a YouTube sponsorship?",
          a: "There is no official rate. This calculator's starting point is $20 to $50 for every 1,000 views a normal video of yours gets in its first 30 days, for a 60 to 90 second segment. At 25,000 views that is $500 to $1,250. The rate is our stated assumption, not a market average, so adjust it for your niche, your viewers and what the brand asks for.",
        },
        {
          q: "Is $20 to $50 per 1,000 views an industry average?",
          a: "No. It is the assumption this tool uses, published on our methodology page. Sponsorship fees are agreed in private between creators and brands, and we know of no public source that could confirm an average. Use the range as a first figure and correct it with your own offers.",
          link: { text: "methodology page", href: "/methodology" },
        },
        {
          q: "Should I price a sponsorship on subscribers or views?",
          a: "Views. The sponsor's message reaches the people who watch that video, and your subscriber count doesn't tell a brand how many that will be. The calculator has no subscriber field for that reason, and no niche or country setting either: the same two rates apply to every channel.",
        },
        {
          q: "Which views should I enter?",
          a: "The views a typical long-form video of yours has 30 days after publishing. Take several recent videos, leave out Shorts and live streams, and use the middle value so one viral video doesn't inflate the figure.",
        },
        {
          q: "How do a dedicated integration and a short mention differ?",
          a: "In this calculator, a dedicated integration is a 60 to 90 second sponsored segment inside one of your normal videos. A short mention is a spot of about 30 seconds. The mention is priced at 40% to 50% of the integration range. Neither is a whole video about the product.",
        },
        {
          q: "Why does the result say $1.3K when the sum is $1,250?",
          a: "The cards shorten any amount of $1,000 or more to one decimal place, so $1,250 is displayed as $1.3K. The exact figure is your views divided by 1,000, times 20 and times 50.",
        },
        {
          q: "Does it work for sponsored Shorts or a full sponsored video?",
          a: "No. It prices a segment or a mention inside a long-form video. It has no setting for Shorts, live streams or a video made entirely for a brand, so don't read its range as a price for those.",
        },
        {
          q: "Do I have to disclose a sponsorship on YouTube?",
          a: "Yes. YouTube's Branded Content Policies require you to declare branded content with the paid promotion setting in YouTube Studio, and YouTube then shows a disclosure at the start of the video. That covers deals paid in free products as well as money. Laws in your country may ask for more than that label.",
          link: { text: "YouTube's Branded Content Policies", href: BRANDED_POLICY },
        },
        {
          q: "Can a sponsored video still earn ad revenue?",
          a: "It can. YouTube says videos with branded content may be eligible to earn ad revenue if you are in the YouTube Partner Program and the content follows the advertiser-friendly guidelines. YouTube may swap out an ad that conflicts with your sponsor.",
          link: { text: "may be eligible to earn ad revenue", href: BRANDED_POLICY },
        },
        {
          q: "Does YouTube take a cut of my sponsorship?",
          a: "A deal you arrange yourself is between you and the brand, and the fee doesn't pass through your YouTube earnings. YouTube's help page on ad revenue lists brand deals and sponsorships among the income that RPM leaves out.",
          link: { text: "help page on ad revenue", href: AD_REVENUE_HELP },
        },
        {
          q: "Is the calculator free, and is my number stored?",
          a: "It is free and needs no account. The sum runs in your browser. The view count you type isn't sent to us, and the tool doesn't look up any channel.",
        },
      ]}
      related={["/revenue-calculator", "/revenue-calculator/rpm-cpm-calculator", "/channel-analyzer"]}
    >
      <SponsorshipRateCalculator />
    </ToolPage>
  );
}
