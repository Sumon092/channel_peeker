import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { hreflangFor } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { ChannelAnalyzer } from "./channel-analyzer";

const tool = getTool("/channel-analyzer");

const CHANNEL_DOCS = "https://developers.google.com/youtube/v3/docs/channels#statistics.subscriberCount";
const VIDEO_DOCS = "https://developers.google.com/youtube/v3/docs/videos#statistics.viewCount";
const SUBS_HELP = "https://support.google.com/youtube/answer/6051134";
const SHORTS_HELP = "https://support.google.com/youtube/answer/15424877";
const ANALYTICS_API = "https://developers.google.com/youtube/analytics";

export const metadata = pageMetadata({
  title: "YouTube Channel Analyzer: Free Channel Stats Checker",
  description:
    "Check any YouTube channel: subscribers, total views, video count, uploads in the last 90 days, views per upload and top recent videos. Free, no signup.",
  path: tool.path,
  languages: hreflangFor("/channel-analyzer"),
});

/** Every figure in the report, where it comes from and how exact it is. Mirrors channel-analyzer.tsx and src/lib/analyzer.ts. */
const FIGURE_ROWS: [string, string, string][] = [
  ["Subscribers", "YouTube", "Rounded by YouTube above 1,000, so we mark it with ≈. Shows \"Hidden by creator\" when the channel hides it."],
  ["Total views", "YouTube", "Lifetime views of all the channel's videos. Exact in YouTube's data, shortened on screen (4.9B, 312.4K)."],
  ["Videos", "YouTube", "The number of public videos on the channel, in full."],
  ["Uploads (90 days)", "Counted by us", "How many of the newest 50 public uploads were published in the last 90 days. It can't go above 50."],
  ["Views per upload chart", "YouTube", "One point per video for the newest 50 public uploads, oldest on the left. A dot marks the highest one."],
  ["Top recent videos", "YouTube", "The 5 most viewed of those 50 uploads, with length, view count and a Short label where it applies."],
  ["Joined year and country", "YouTube", "The year the channel was created (in UTC) and the country the owner chose, if any."],
];

/** Report card bands, copied from buildGrade() in src/lib/analyzer.ts. Each part is worth 25 points. */
const GRADE_ROWS: [string, string, string][] = [
  ["Activity", "Public uploads in the last 90 days", "12 or more: 25. 6 to 11: 18. 3 to 5: 12. 1 or 2: 6. None: 0."],
  ["Engagement", "Median like rate (likes ÷ views)", "6% or more: 25. 4%: 20. 2.5%: 15. 1.5%: 10. 0.5%: 5. Below that: 2."],
  [
    "Reach",
    "Median long-form views ÷ subscribers",
    "100% or more: 25. 50%: 20. 20%: 15. 8%: 10. 2%: 5. Below that: 2.",
  ],
  [
    "Consistency",
    "How much long-form view counts vary (standard deviation ÷ average)",
    "0.6 or less: 25. Up to 1: 18. Up to 1.5: 12. Up to 2.5: 6. Above that: 2.",
  ],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="YouTube Channel Analyzer"
      intro="Paste any public channel to see its subscribers, total views, video count, how often it has posted lately and which of its newest 50 uploads got the most views."
      updated="December 1, 2026"
      afterTool={
        <p>
          A channel&apos;s lifetime totals say how big it is. They don&apos;t say how it is doing now. This YouTube channel analyzer puts
          the totals next to the last 50 public uploads, so you can see whether a channel is still posting and what its recent videos
          really get. Every number is public data from YouTube&apos;s official API, and each report says when it was fetched.
        </p>
      }
      quickAnswer={{
        question: "How do I analyze any YouTube channel for free?",
        answer: (
          <p>
            Paste an @handle, channel link or any video from the channel into the Channel Analyzer. You get subscribers, total views,
            video count, uploads in the last 90 days, a views-per-upload chart for the newest 50 public uploads, and the five most viewed
            of those — all from the official YouTube Data API, with the fetch time on the report.
          </p>
        ),
      }}
      howTo={[
        <>
          <strong>Paste the channel.</strong> An @handle, a channel link, a channel ID that starts with UC, or a link to any video or
          Short from the channel. With a video link, we look up the channel that posted it.
        </>,
        <>
          <strong>Press Analyze.</strong> We read the channel&apos;s public totals and its newest 50 public uploads. Private, scheduled
          and deleted videos are not included.
        </>,
        <>
          <strong>Read the report.</strong> Four totals at the top, then a views per upload chart, then the five most viewed recent
          videos. Each video opens on YouTube.
        </>,
        <>
          <strong>Share it.</strong> Press Copy share link. Anyone who opens the link gets a fresh report for the same channel.
        </>,
      ]}
      howToTip="Old custom links (youtube.com/c/name) and plain channel names can't be looked up. If that's all you have, open any video from the channel and paste that link instead."
      resultSection={{
        eyebrow: "The report",
        title: "What you'll see in the report",
        content: (
          <>
            <p>
              Press the <strong>@mkbhd</strong> example under the box to load a real report. The numbers change every day, so we
              won&apos;t quote them here, but the layout is always the same: the channel&apos;s picture, name and @handle, four totals, a
              chart, a list of top videos, and a last line that says when the data was fetched. Here is every figure, where it comes from
              and how exact it is:
            </p>
            <table>
              <thead>
                <tr>
                  <th scope="col">Figure</th>
                  <th scope="col">Source</th>
                  <th scope="col">What to know</th>
                </tr>
              </thead>
              <tbody>
                {FIGURE_ROWS.map(([figure, source, note]) => (
                  <tr key={figure}>
                    <th scope="row" className="font-normal">
                      {figure}
                    </th>
                    <td>{source}</td>
                    <td>{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              The chart shows the shape only. It has no scale, so use the top videos list for real numbers. It appears when at least 3
              uploads have a public view count. In the list, videos of three minutes or less are tagged &quot;Short&quot;, and each
              thumbnail opens the video on YouTube.
            </p>
          </>
        ),
      }}
      meaningHeading="How to read a channel's stats"
      meaning={
        <>
          <h3>Why the subscriber count has a ≈ sign</h3>
          <p>
            YouTube does not publish exact subscriber counts for other people&apos;s channels. Its{" "}
            <a href={CHANNEL_DOCS} target="_blank" rel="noopener noreferrer">
              API documentation
            </a>{" "}
            says the value &quot;is rounded down to three significant figures&quot;. YouTube&apos;s{" "}
            <a href={SUBS_HELP} target="_blank" rel="noopener noreferrer">
              help page on subscriber counts
            </a>{" "}
            gives the examples: 1,234 subscribers is shown as 1.23K, 123,456 as 123K and 12,345,678 as 12.3M. So a channel shown at 123K
            has somewhere between 123,000 and 123,999 subscribers, and the public figure only moves when it gains another 1,000. Every
            outside tool gets the same rounded number. Only the owner sees the exact count, in YouTube Studio.
          </p>

          <h3>Total views and the 50 upload window</h3>
          <p>
            Total views covers the channel&apos;s whole life. The chart and the top videos cover only its newest 50 public uploads. For a
            channel that posts once a week, 50 uploads is about a year. For a channel that posts daily, it is less than two months. Keep
            that in mind when you compare two channels.
          </p>
          <p>
            A channel with huge total views and low recent views earned most of its audience in the past. A channel where recent uploads
            sit well above its lifetime average (total views divided by videos, which you can work out from the two tiles) is doing better now than its history suggests.
          </p>

          <h3>What a view is</h3>
          <p>
            YouTube&apos;s{" "}
            <a href={VIDEO_DOCS} target="_blank" rel="noopener noreferrer">
              API documentation
            </a>{" "}
            says a view is counted &quot;the moment a video begins to play&quot;, for long videos, live streams and Shorts alike, and that
            this includes autoplay. Since November 2026 the count also includes co-views, YouTube&apos;s estimate of people watching
            together on a TV screen. A view is not a person who watched to the end. Shorts and long videos are watched in very different
            ways, so compare a video&apos;s views with others of the same format.
          </p>

          <h3>Reading the chart</h3>
          <ul>
            <li>
              <strong>A mostly flat line</strong> means the channel gets similar views on each upload. That is the number to expect from
              its next video.
            </li>
            <li>
              <strong>One tall spike</strong> is a breakout video. The dot marks it, and it will be first in the top videos list. Don&apos;t
              treat it as typical.
            </li>
            <li>
              <strong>A low right-hand end</strong> is normal. The newest videos have had less time to collect views, so the last few
              points often sit lower.
            </li>
          </ul>

          <h3>Uploads in the last 90 days</h3>
          <p>
            This is the quickest check of whether a channel is active. Zero means nothing public has gone up in three months. Because we
            read 50 uploads, the figure stops at 50. If a channel shows exactly 50, it posted at least that many.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Our estimates",
          title: "How the estimates and the report card are worked out",
          id: "estimates",
          content: (
            <>
              <p>
                The tool is built to add extra figures that we calculate from the same 50 uploads, marked with an asterisk as
                channelpeeker estimates, not YouTube data. They are switched off for now. While they are off, the last line of the
                report reads &quot;Showing YouTube&apos;s own figures for the newest public uploads&quot; and you see only YouTube&apos;s
                numbers. When they are on, this is the exact maths:
              </p>
              <ul>
                <li>
                  <strong>Median views (long-form) and median views (Shorts):</strong> the middle view count of each group. Half the
                  videos got more, half got less. We use the median because one viral video can drag an average far above what is
                  typical. Videos of 180 seconds or less count as Shorts.
                </li>
                <li>
                  <strong>Median like rate:</strong> for each video, likes ÷ views × 100. We take the middle value across all videos that
                  show both numbers. It needs at least 3 such videos.
                </li>
                <li>
                  <strong>Median comment rate:</strong> the same sum with comments in place of likes.
                </li>
                <li>
                  <strong>The × figure next to a top video:</strong> that video&apos;s views divided by the median for its own format. 4.2×
                  means it got 4.2 times the channel&apos;s typical views.
                </li>
              </ul>
              <p>
                The <strong>channel report card</strong> adds up four parts, each worth 25 points. Each figure in the table is a minimum, so
                &quot;4%: 20&quot; means a like rate of 4% or more scores 20. These bands are our own choices. They
                are not YouTube benchmarks, and a low score does not mean YouTube treats the channel badly.
              </p>
              <table>
                <thead>
                  <tr>
                    <th scope="col">Part</th>
                    <th scope="col">What we measure</th>
                    <th scope="col">Points</th>
                  </tr>
                </thead>
                <tbody>
                  {GRADE_ROWS.map(([part, measure, points]) => (
                    <tr key={part}>
                      <th scope="row" className="font-normal">
                        {part}
                      </th>
                      <td>{measure}</td>
                      <td>{points}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>
                The score is the points earned divided by the points available, times 100. 85 or more is an A, 70 a B, 55 a C, 40 a D and
                anything lower an F. A part that can&apos;t be measured is left out instead of scored as zero. Reach needs a visible
                subscriber count, Consistency needs at least 5 long videos, and Engagement needs public like counts.
              </p>
              <p>
                A made-up example you can check with a calculator: a channel with 9 uploads in 90 days scores 18 for Activity. A 3.1% like
                rate scores 15. A median of 40,000 views on 200,000 subscribers is 20%, which scores 15. A variation of 0.8 scores 18. That
                is 66 out of 100, a C. If the same channel hid its subscriber count, Reach would drop out and the score would be 51 out of
                75, which is 68, still a C.
              </p>
              <p>
                The definitions are also on our <Link href="/methodology">methodology page</Link>.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Know the limits",
          title: "What no outside channel analyzer can show you",
          content: (
            <>
              <p>
                YouTube keeps detailed analytics for the channel owner. Its{" "}
                <a href={ANALYTICS_API} target="_blank" rel="noopener noreferrer">
                  Analytics API
                </a>{" "}
                is built for channel owners to pull reports on their own channel, and it needs the owner to sign in and grant access. A
                public tool like this one never has that access, so it can&apos;t show:
              </p>
              <ul>
                <li>
                  <strong>Watch time and average view duration.</strong> Public data has view counts only.
                </li>
                <li>
                  <strong>Audience retention.</strong> Where viewers stop watching is visible only in YouTube Studio.
                </li>
                <li>
                  <strong>Impressions and click-through rate.</strong> Nobody outside the channel knows how often a thumbnail was shown.
                </li>
                <li>
                  <strong>Traffic sources and audience details.</strong> Age, country and how viewers found a video are private.
                </li>
                <li>
                  <strong>Real revenue.</strong> Any earnings figure for someone else&apos;s channel is an estimate. Ours is in the{" "}
                  <Link href="/revenue-calculator/channel-earnings-estimator">channel earnings estimator</Link>, shown as a range.
                </li>
                <li>
                  <strong>Dislikes.</strong> YouTube made dislike counts private in December 2021.
                </li>
                <li>
                  <strong>Subscriber history.</strong> The API gives today&apos;s rounded count and nothing about the past. Sites with
                  growth charts built them by saving the public count every day. We don&apos;t keep that history, so this tool has no
                  growth chart.
                </li>
              </ul>
              <p>This tool has some limits of its own, too:</p>
              <ul>
                <li>
                  <strong>It reads 50 uploads, not the whole channel.</strong> The most viewed video of all time may not be in the list.
                </li>
                <li>
                  <strong>The Short label is based on length alone.</strong> YouTube{" "}
                  <a href={SHORTS_HELP} target="_blank" rel="noopener noreferrer">
                    treats a video as a Short
                  </a>{" "}
                  when it is square or vertical and up to three minutes long. The shape of a video isn&apos;t in the public data we read,
                  so a normal widescreen video under three minutes also gets the label here.
                </li>
                <li>
                  <strong>Data can be a few hours old.</strong> We keep channel totals for up to 6 hours and video figures for 2 to 12
                  hours, so we stay inside YouTube&apos;s API quota.
                </li>
                <li>
                  <strong>No export.</strong> There is no CSV or spreadsheet download. The share link is the way to pass a report on.
                </li>
              </ul>
            </>
          ),
        },
        {
          eyebrow: "Without a tool",
          title: "How to check a channel's stats on YouTube itself",
          content: (
            <>
              <p>You can find the basic totals on YouTube. The recent picture takes longer.</p>
              <ul>
                <li>
                  <strong>Subscribers and video count:</strong> open the channel. Both are under its name, next to the @handle.
                </li>
                <li>
                  <strong>Total views, join date and country:</strong> click the short description under the channel name to open the
                  &quot;About&quot; panel.
                </li>
                <li>
                  <strong>Most viewed videos:</strong> open the Videos tab and choose Popular. This sorts the whole channel, not only
                  recent uploads, so it answers a different question from our top videos list.
                </li>
                <li>
                  <strong>Recent views:</strong> on the Videos tab, with Latest selected, each video shows a rounded view count and an
                  age like &quot;3 weeks ago&quot;. To get what this tool shows, you would note down 50 of them and repeat it for Shorts
                  and live streams, which sit on their own tabs.
                </li>
              </ul>
              <p>
                If the channel is yours, use YouTube Studio instead. Its Analytics section has your exact subscriber count, watch time,
                retention and revenue, which no public tool can match. This analyzer is for channels you don&apos;t own.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Common uses",
          title: "What people use a channel stats check for",
          content: (
            <ul>
              <li>
                <strong>Vetting a creator before a sponsorship.</strong> Subscriber count alone can mislead. Look at what the last 50
                uploads really got, and at whether the top videos are Shorts or long videos, since a brand mention works very differently
                in each.
              </li>
              <li>
                <strong>Studying a competitor.</strong> The top recent videos show which topics are working for them now. For a deeper
                look, the <Link href="/outlier-finder">outlier finder</Link> lists the 10 most viewed of its newest 50 uploads and shows
                how to score them against the channel&apos;s usual views.
              </li>
              <li>
                <strong>Checking whether a channel is still active.</strong> Uploads in the last 90 days answers it in one number.
              </li>
              <li>
                <strong>Comparing channels.</strong> Run each one here, or put up to four side by side in the{" "}
                <Link href="/channel-comparison">channel comparison</Link> tool.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "How can I see the stats of any YouTube channel?",
          a: "Paste the channel's @handle, its link or a link to one of its videos into the box above and press Analyze. You get subscribers, total views, video count, uploads in the last 90 days, a views per upload chart and the five most viewed recent videos.",
        },
        {
          q: "Can I analyze a channel I don't own?",
          a: "Yes. Any public channel works, and the owner isn't told. The tool reads only data that YouTube already makes public.",
        },
        {
          q: "Why isn't the subscriber count exact?",
          a: "YouTube rounds public subscriber counts down to three significant figures once a channel passes 1,000, so 123,456 is published as 123K. Every third-party tool receives the same rounded value. Only the channel owner sees the exact count in YouTube Studio.",
          link: { text: "rounds public subscriber counts down to three significant figures", href: SUBS_HELP },
        },
        {
          q: "Why does it say \"Hidden by creator\" for subscribers?",
          a: "The channel has chosen not to show its subscriber count publicly, so YouTube doesn't share it. The other totals still work.",
        },
        {
          q: "How many videos does the analysis cover?",
          a: "The newest 50 public uploads, including Shorts and live streams. The three totals at the top (subscribers, total views, videos) cover the whole channel.",
        },
        {
          q: "Can I see a channel's watch time, CTR or retention?",
          a: "No. YouTube shares those only with the channel owner, in YouTube Studio. A site that shows them for someone else's channel is guessing.",
        },
        {
          q: "Does it show how much money a channel makes?",
          a: "Not on this page. Real revenue is private. For a labeled estimate shown as a range, use the channel earnings estimator.",
          link: { text: "channel earnings estimator", href: "/revenue-calculator/channel-earnings-estimator" },
        },
        {
          q: "Can I see subscriber growth over time?",
          a: "No. YouTube's public data gives only the current rounded count, and we don't store a daily history, so there is no growth chart here.",
        },
        {
          q: "Why is a normal video tagged as a Short?",
          a: "We tag any video of three minutes or less as a Short, because length is the only signal in the public data we read. YouTube also requires a Short to be square or vertical, which we can't check. A short widescreen video can be tagged by mistake.",
        },
        {
          q: "Are the numbers live?",
          a: "They are recent, not live. We keep channel totals for up to 6 hours and video figures for 2 to 12 hours. The last line of every report shows when its data was fetched from YouTube.",
        },
        {
          q: "Why does YouTube show a different number than this tool?",
          a: "Usually timing or rounding. Our copy can be a few hours old, YouTube's own pages round view counts on channel pages, and subscriber counts are rounded everywhere. Small gaps are normal.",
        },
        {
          q: "Why can't the tool find the channel?",
          a: "Old custom links like youtube.com/c/name can't be looked up, and neither can plain channel names with spaces. Paste the @handle, a youtube.com/channel/UC link, or a link to any video from the channel. Playlist links don't work.",
        },
        {
          q: "How does the share link work?",
          a: "After a lookup, the page address gains a ?q= part with the channel you entered, and Copy share link copies it. Opening the link runs the lookup again, so the other person gets the latest report, not a frozen copy.",
        },
        {
          q: "Is the channel analyzer free? Is there a limit?",
          a: "It's free and needs no account or extension. To keep it fast for everyone, each visitor can run 30 lookups an hour across our tools.",
        },
      ]}
      related={["/outlier-finder", "/channel-comparison", "/monetization-checker", "/channel-age-checker", "/video-analyzer"]}
    >
      <ChannelAnalyzer />
    </ToolPage>
  );
}
