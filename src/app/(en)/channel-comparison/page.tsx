import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { ChannelComparison } from "./channel-comparison";

const tool = getTool("/channel-comparison");

const CHANNEL_DOCS = "https://developers.google.com/youtube/v3/docs/channels#statistics";
const REVISION_HISTORY = "https://developers.google.com/youtube/v3/revision_history";
const SUBSCRIBER_HELP = "https://support.google.com/youtube/answer/6051134";

export const metadata = pageMetadata({
  title: "YouTube Channel Comparison: Compare 2 to 4 Channels",
  description:
    "Compare 2 to 4 YouTube channels side by side: subscribers, total views, video count, creation date and country. Official YouTube data, free, no signup.",
  path: tool.path,
});

/** The five rows of the comparison table, as the widget renders them. */
const ROWS: [string, string, string][] = [
  ["Subscribers", "Shortened, with a ≈ sign from 1,000 up (≈ 2.4M). Exact below 1,000. \"Hidden by creator\" if the count is hidden.", "Yes"],
  ["Total views", "Shortened to one decimal (310M, 1.2B).", "Yes"],
  ["Videos", "The full number of public videos (1,240).", "No"],
  ["Created", "Month and year (Mar 2012), or \"Creation date not public\".", "No"],
  ["Country", "The two-letter code the owner chose (US, GB, IN), or a dash if none is set.", "No"],
];

/** Sums you can do yourself from the example table. Made-up figures, checked by hand. */
const RATIO_ROWS: [string, string, string, string][] = [
  ["Views per video", "Total views ÷ videos", "250,000", "about 1,184,000"],
  ["Views per subscriber", "Total views ÷ subscribers", "about 129", "about 409"],
  ["Subscribers per month", "Subscribers ÷ months since creation", "about 13,600 (176 months)", "about 16,900 (65 months)"],
];

/** YouTube's own examples of how a real count is shortened in public. Source: YouTube Data API revision history, September 10, 2019. */
const ROUNDING_ROWS: [string, string, string][] = [
  ["1,234", "1230", "1.23K"],
  ["12,345", "12300", "12.3K"],
  ["123,456", "123000", "123K"],
  ["1,234,567", "1230000", "1.23M"],
  ["12,345,678", "12300000", "12.3M"],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="YouTube Channel Comparison"
      intro="Put 2 to 4 YouTube channels next to each other and compare their subscribers, total views, video count, creation date and country. Paste a @handle or channel link for each one to get started."
      updated="December 1, 2026"
      afterTool={
        <p>
          This is a plain comparison of the public numbers YouTube publishes for every channel. Each channel gets a column, each number
          gets a row, and the leader on subscribers and on total views is marked. There are no scores, grades or earnings guesses here.
          Further down you&apos;ll find three simple sums that turn these totals into a fairer comparison, and a list of the things no
          outside tool can see.
        </p>
      }
      howTo={[
        <>
          <strong>Enter two channels.</strong> Each box takes a @handle, a channel link, a channel ID (the code that starts with UC) or a
          link to any video from the channel.
        </>,
        <>
          <strong>Add more if you need them.</strong> Press &quot;Add channel&quot; for a third and a fourth box. Four is the most you
          can compare at once. &quot;Remove&quot; takes the last box away again.
        </>,
        <>
          <strong>Press Compare.</strong> The tool asks YouTube&apos;s official Data API for each channel&apos;s public figures and lines
          them up in one table, in the order you entered them.
        </>,
        <>
          <strong>Read across each row.</strong> The top figure for subscribers and for total views is shown in bold colour. Check the
          &quot;Created&quot; row before you decide what the gap means.
        </>,
      ]}
      howToTip="Don't know a channel's handle? Open any of its videos on YouTube, copy the link, and paste that instead. The tool finds the channel from the video."
      resultSection={{
        eyebrow: "The comparison table",
        title: "What you'll see, with a worked example",
        content: (
          <>
            <p>The table has one column per channel, headed by its picture, name and @handle, and five rows:</p>
            <table>
              <thead>
                <tr>
                  <th scope="col">Row</th>
                  <th scope="col">How it&apos;s shown</th>
                  <th scope="col">Leader marked?</th>
                </tr>
              </thead>
              <tbody>
                {ROWS.map(([row, shown, marked]) => (
                  <tr key={row}>
                    <th scope="row" className="font-normal">
                      {row}
                    </th>
                    <td>{shown}</td>
                    <td>{marked}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              Under the table is the time the figures were fetched. On a phone the table is wider than the screen, so swipe sideways to
              see every column.
            </p>
            <p>
              Here is an example with made-up figures, so the arithmetic is easy to follow. Say you compare two channels on November 30,
              2026 and the table reads:
            </p>
            <ul>
              <li>
                <strong>Channel A:</strong> ≈ 2.4M subscribers, 310M total views, 1,240 videos, created Mar 2012, country US.
              </li>
              <li>
                <strong>Channel B:</strong> ≈ 1.1M subscribers, 450M total views, 380 videos, created Jun 2021, country GB.
              </li>
            </ul>
            <p>
              Channel A is marked on subscribers and Channel B on total views. That is all the tool decides for you. Three sums on a
              calculator tell you more:
            </p>
            <table>
              <thead>
                <tr>
                  <th scope="col">Figure</th>
                  <th scope="col">How to work it out</th>
                  <th scope="col">Channel A</th>
                  <th scope="col">Channel B</th>
                </tr>
              </thead>
              <tbody>
                {RATIO_ROWS.map(([figure, how, a, b]) => (
                  <tr key={figure}>
                    <th scope="row" className="font-normal">
                      {figure}
                    </th>
                    <td>{how}</td>
                    <td className="tabular-nums">{a}</td>
                    <td className="tabular-nums">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              So the channel with fewer than half the subscribers gets more views from each video, more views for each subscriber, and
              has added subscribers faster over its life. The tool doesn&apos;t do these sums for you, and because the table shortens
              big numbers, your answers will be close rather than exact. For one channel at a time, the{" "}
              <Link href="/channel-age-checker" className="font-medium text-accent-strong underline">
                Channel Age Checker
              </Link>{" "}
              works out subscribers per month and average views per video from the full figures.
            </p>
          </>
        ),
      }}
      meaningHeading="What each number means"
      meaning={
        <>
          <p>
            Every figure comes from the channel record in YouTube&apos;s Data API. The definitions below are from YouTube&apos;s own{" "}
            <a href={CHANNEL_DOCS} target="_blank" rel="noopener noreferrer">
              API documentation
            </a>
            .
          </p>
          <h3>Subscribers</h3>
          <p>
            The public subscriber count. YouTube doesn&apos;t publish the exact figure for channels with more than 1,000 subscribers. Its
            documentation says the value &quot;is rounded down to three significant figures&quot;, and that only the owner can see the
            exact count, in YouTube Studio. These are YouTube&apos;s own examples from its{" "}
            <a href={REVISION_HISTORY} target="_blank" rel="noopener noreferrer">
              API revision history
            </a>
            :
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">Real count</th>
                <th scope="col">What the API returns</th>
                <th scope="col">What YouTube displays</th>
              </tr>
            </thead>
            <tbody>
              {ROUNDING_ROWS.map(([real, api, shown]) => (
                <tr key={real}>
                  <th scope="row" className="font-normal tabular-nums">
                    {real}
                  </th>
                  <td className="tabular-nums">{api}</td>
                  <td className="tabular-nums">{shown}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            That is why the table puts a ≈ sign in front of any count of 1,000 or more. Our table then shortens the figure once more, to
            one decimal, so ≈ 1.2M can stand for anything from roughly 1.15 to 1.25 million. The leader is picked from the figure the API
            returned, before that last shortening. Two channels can both read ≈ 1.2M with only one of them marked. When that happens,
            treat them as level: the real gap is too small to matter.
          </p>
          <p>
            A creator can also hide the count altogether. The table then says &quot;Hidden by creator&quot; and leaves that channel out
            when it picks the subscriber leader.
          </p>
          <h3>Total views</h3>
          <p>
            Views of all the channel&apos;s videos added together, over its whole life. YouTube&apos;s documentation says this covers
            every format (long-form videos, live streams and Shorts) and that a view is counted &quot;the moment a video begins to
            play&quot;, autoplay included. Since November 2026 it also includes co-views, YouTube&apos;s estimate of people watching
            together on a TV screen. Two things follow. A channel that posts a lot of Shorts can pile up a very large total quickly.
            And an old channel has had more years to collect views. The total is exact, but the table shortens it for display.
          </p>
          <h3>Videos</h3>
          <p>
            The number of public videos on the channel right now. Private, unlisted and deleted videos aren&apos;t counted. This row
            never gets a leader mark, because more videos isn&apos;t better or worse by itself.
          </p>
          <h3>Created</h3>
          <p>
            The month and year the channel was created, read in UTC. A channel may have sat empty for years before its first upload, so
            this is the date the account was opened, not the date it started posting. YouTube returns a placeholder date for a small
            number of channels. For those the table says &quot;Creation date not public&quot;.
          </p>
          <h3>Country</h3>
          <p>
            The country the owner picked in the channel&apos;s settings. It isn&apos;t where the viewers are, and many channels leave it
            blank.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Fair comparisons",
          title: "How to compare two channels fairly",
          content: (
            <>
              <p>All five rows are lifetime totals or fixed facts. None of them tells you how a channel is doing this month. Keep these in mind:</p>
              <ul>
                <li>
                  <strong>Check the age first.</strong> A channel from 2012 has had a long head start on one from 2021. Divide by months
                  or years, as in the example above, before you call one of them bigger.
                </li>
                <li>
                  <strong>Compare like with like.</strong> A Shorts channel and a channel of 40-minute documentaries count views in the
                  same total, but those views are not the same amount of watching. The table can&apos;t separate them.
                </li>
                <li>
                  <strong>Don&apos;t read much into small subscriber gaps.</strong> With rounded counts, 1.23M against 1.24M could be a
                  difference of one person or nearly twenty thousand.
                </li>
                <li>
                  <strong>Treat views per video as a rough guide.</strong> It is an average over the channel&apos;s whole life. One video
                  with a huge audience pulls it up, and it says nothing about how the latest uploads are doing.
                </li>
                <li>
                  <strong>Look at recent work next.</strong> The{" "}
                  <Link href="/channel-analyzer" className="font-medium text-accent-strong underline">
                    Channel Analyzer
                  </Link>{" "}
                  reads one channel&apos;s newest 50 uploads and shows how many it posted in the last 90 days, a views per upload chart
                  and its most viewed recent videos. Run it on each channel you compared.
                </li>
              </ul>
            </>
          ),
        },
        {
          eyebrow: "Without a tool",
          title: "How to compare channels on YouTube itself",
          content: (
            <>
              <p>
                You can collect the same numbers by hand. Open a channel&apos;s page on YouTube. The subscriber count and the number of
                videos are shown next to the channel name. Click the short description under the name to open the channel&apos;s About
                panel, which lists the date it joined, its total views and its country if one is set. YouTube changes this layout from
                time to time and doesn&apos;t document it, so the labels may differ from what you see today.
              </p>
              <p>
                Do that for each channel, type the figures into a spreadsheet, and you have the same table. The tool saves you the
                clicking, and it helps when all you have is a video link.
              </p>
              <p>
                If one of the channels is yours, YouTube Studio shows your exact subscriber count. YouTube&apos;s{" "}
                <a href={SUBSCRIBER_HELP} target="_blank" rel="noopener noreferrer">
                  help page on subscriber counts
                </a>{" "}
                explains how often the public, shortened figure updates at each channel size. Use the public figure for both channels
                when you compare, so they are measured the same way.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Know the limits",
          title: "What this comparison can't tell you",
          content: (
            <ul>
              <li>
                <strong>Watch time, audience retention and click-through rate.</strong> These are private. Only a channel&apos;s owner
                can see them, in YouTube Studio.
              </li>
              <li>
                <strong>Real revenue.</strong> Nobody outside a channel can see what it earns. Any earnings figure for someone
                else&apos;s channel is an estimate, on any site.
              </li>
              <li>
                <strong>Subscriber or view history.</strong> YouTube&apos;s API gives one current figure per channel, with no past
                values, and we don&apos;t keep an archive. You can&apos;t see growth charts or gains over the last 30 days here.
              </li>
              <li>
                <strong>Exact subscriber counts.</strong> YouTube rounds them for everyone except the owner.
              </li>
              <li>
                <strong>Who the audience is.</strong> Age, gender and viewer location are private. The Country row is the owner&apos;s
                setting, nothing more.
              </li>
              <li>
                <strong>Recent performance.</strong> The table has no per-video data: no average views of recent uploads, no upload
                frequency, no engagement rate.
              </li>
              <li>
                <strong>Up-to-the-minute numbers.</strong> We keep a channel&apos;s figures for up to 6 hours before asking YouTube
                again. The time under the table shows how old they are.
              </li>
              <li>
                <strong>More than four channels, or a saved report.</strong> There is no export, no share link and no history of past
                comparisons.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "How many YouTube channels can I compare at once?",
          a: "Between 2 and 4. The tool starts with two boxes, and the Add channel button gives you a third and a fourth.",
        },
        {
          q: "What can I paste into the boxes?",
          a: "A @handle (with or without the @), a youtube.com/@handle link, a youtube.com/channel/UC... link, a bare channel ID, an old youtube.com/user/ link, or a link to any video, Short or live stream from the channel. Old /c/ custom links, playlist links and channel names with spaces don't work.",
        },
        {
          q: "Why do subscriber counts have a ≈ sign?",
          a: "Because YouTube rounds them. For channels with more than 1,000 subscribers, the public count is rounded down to three significant figures, so 123,456 is reported as 123,000. Only the owner sees the exact number. See YouTube's API revision history for its own examples.",
          link: { text: "YouTube's API revision history", href: REVISION_HISTORY },
        },
        {
          q: "How does the tool pick the leader in a row?",
          a: "It marks the highest figure in the Subscribers row and in the Total views row. If two channels are exactly level, both are marked. Videos, Created and Country are never marked. A channel that hides its subscriber count is skipped for the subscriber leader.",
        },
        {
          q: "Does it show views per video or an engagement rate?",
          a: "No. The table shows five public figures and nothing calculated from them. The worked example above shows how to get views per video, views per subscriber and subscribers per month with a calculator.",
        },
        {
          q: "Can I compare subscriber growth over time?",
          a: "No. YouTube's API gives only today's figure, and we don't store past values. Sites that show growth charts build them by recording the public count day after day.",
        },
        {
          q: "Which number matters most?",
          a: "It depends on your question. Subscribers show the size of the following. Total views show lifetime reach, and favour older channels and Shorts channels. Video count shows output. For how a channel is doing now, none of the three is enough, so check its recent videos in the Channel Analyzer.",
          link: { text: "Channel Analyzer", href: "/channel-analyzer" },
        },
        {
          q: "Can I compare a small channel with a very large one?",
          a: "Yes, any public channels can go side by side. The totals will be far apart, so the sums per video, per subscriber and per month are the more useful comparison.",
        },
        {
          q: "Why does it say \"Hidden by creator\"?",
          a: "The channel's owner has chosen not to show the subscriber count in public. YouTube then gives no figure to anyone else, so there is nothing to compare in that row for that channel.",
        },
        {
          q: "Why is the Country row empty, or the creation date missing?",
          a: "Country is an optional setting and many owners never fill it in. A missing creation date means YouTube returned a placeholder instead of a real date for that channel.",
        },
        {
          q: "I got an error instead of a table. What went wrong?",
          a: "If any one channel can't be found, the whole comparison stops and the message names the problem. Check the spelling of the handle, or paste a link to one of the channel's videos. You'll also see an error if the links you entered all point to the same channel.",
        },
        {
          q: "How fresh are the numbers?",
          a: "Up to 6 hours old. We keep each channel's figures for that long to stay within YouTube's API limits. The time shown under the table is when the oldest of the figures was fetched.",
        },
        {
          q: "Can it compare earnings?",
          a: "No. Real revenue is private. For a labelled estimate shown as a range, use the Channel Earnings Estimator on one channel at a time.",
          link: { text: "Channel Earnings Estimator", href: "/revenue-calculator/channel-earnings-estimator" },
        },
        {
          q: "Is it free? Is there a limit?",
          a: "It's free and you don't need an account. Each visitor can run 30 lookups an hour across our tools, and one comparison counts as one lookup.",
        },
      ]}
      related={["/channel-analyzer", "/channel-age-checker", "/monetization-checker"]}
    >
      <ChannelComparison />
    </ToolPage>
  );
}
