import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { hreflangFor } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { VideoUploadDateChecker } from "./video-upload-date-checker";

const tool = getTool("/video-upload-date-checker");

const API_DOCS = "https://developers.google.com/youtube/v3/docs/videos#snippet.publishedAt";
const DATE_HELP = "https://support.google.com/youtube/answer/1270709";

export const metadata = pageMetadata({
  title: "YouTube Upload Date Checker: Exact Date and Time",
  description:
    "See the exact date and time any YouTube video was published, to the second, in any time zone. Works for Shorts, live streams and Premieres. Free, no signup.",
  path: tool.path,
  languages: hreflangFor("/video-upload-date-checker"),
});

/** One moment (the publish time of "Never Gonna Give You Up") as it reads around the world. Checked against Intl on November 30, 2026. */
const ZONE_ROWS: [string, string, string, string][] = [
  ["Los Angeles", "UTC-07:00", "Saturday, October 24, 2009", "11:57:33 PM"],
  ["New York", "UTC-04:00", "Sunday, October 25, 2009", "2:57:33 AM"],
  ["São Paulo", "UTC-02:00", "Sunday, October 25, 2009", "4:57:33 AM"],
  ["UTC and London", "UTC+00:00", "Sunday, October 25, 2009", "6:57:33 AM"],
  ["Berlin", "UTC+01:00", "Sunday, October 25, 2009", "7:57:33 AM"],
  ["Delhi", "UTC+05:30", "Sunday, October 25, 2009", "12:27:33 PM"],
  ["Tokyo", "UTC+09:00", "Sunday, October 25, 2009", "3:57:33 PM"],
  ["Sydney", "UTC+11:00", "Sunday, October 25, 2009", "5:57:33 PM"],
];

/** What the publish date means for each way of posting. Rows 1 to 5 follow YouTube's API documentation; rows 6 and 7 are what we measured. */
const DATE_ROWS: [string, string][] = [
  ["Uploaded and made public straight away", "The moment it was uploaded, which is also when it went public."],
  ["Uploaded as private, made public later", "The moment it was made public. The earlier upload isn't shown to anyone but the owner."],
  ["Scheduled", "The moment it went public. A scheduled video is private until then, so the rule above applies."],
  ["Uploaded as unlisted", "The moment it was uploaded."],
  ["Uploaded as members-only", "The moment it was uploaded."],
  ["Premiere", "The moment the Premiere started playing, in every Premiere we checked. YouTube's documentation doesn't spell this out."],
  ["Live stream", "The moment the stream's page was published, which can be hours before it went live. The tool shows the real start separately."],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="YouTube Video Upload Date Checker"
      intro="See the exact date and time any YouTube video was published, down to the second, in your time zone or any other. Paste a video, Shorts or live stream link to get started."
      updated="November 30, 2026"
      quickAnswer={{
        question: "How do I find the exact upload date of a YouTube video?",
        answer: (
          <p>
            Paste any public video link into the tool above. It returns the exact publish date and time from YouTube&apos;s official API,
            the video&apos;s age, and both your local time and UTC so citations stay unambiguous. YouTube&apos;s own UI often shows only the
            day once you expand the description.
          </p>
        ),
      }}
      afterTool={
        <p>
          YouTube tells you a video is &quot;2 years ago&quot;, or gives you a date with no time. And the date it shows is worked out in
          Pacific Time, so for much of the world it can be a day off. This tool reads the exact publish time YouTube stores and shows it in
          your own time zone, with the weekday, the video&apos;s age, and the real start time if it was a live stream or Premiere.
        </p>
      }
      howTo={[
        <>
          <strong>Paste the video.</strong> A normal watch link, a youtu.be link, a Shorts link, a live stream link, an embed link or the
          11-character video ID. All of them work.
        </>,
        <>
          <strong>Read the date and time.</strong> You get the weekday, date and time to the second in your own time zone. Use the menu
          under the result to switch to UTC or any other time zone.
        </>,
        <>
          <strong>Use the result.</strong> Copy it as a sentence, as an ISO 8601 date or as a Unix timestamp, send someone a link to the
          result, or check{" "}
          <Link href="/channel-age-checker" className="font-medium text-accent-strong underline">
            how old the channel is
          </Link>
          .
        </>,
      ]}
      howToTip="On your phone, open the video in the YouTube app, tap Share, then Copy link, and paste it here. It works the same way for Shorts."
      resultSection={{
        eyebrow: "The result card",
        title: "What you'll see in the result",
        content: (
          <>
            <p>
              Here&apos;s what the result showed when we checked Rick Astley&apos;s &quot;Never Gonna Give You Up&quot; on November 30,
              2026, with the time zone set to UTC:
            </p>
            <ul>
              <li>
                <strong>Video:</strong> thumbnail, title and channel name.
              </li>
              <li>
                <strong>Published on:</strong> Sunday, October 25, 2009, at 6:57:33 AM. The weekday always matches the time zone you&apos;ve
                picked.
              </li>
              <li>
                <strong>Age:</strong> &quot;17 years, 1 month, 5 days ago&quot;, plus the total in days (6,245 days). A video less than a
                day old shows hours and minutes instead.
              </li>
              <li>
                <strong>Time zone menu:</strong> starts on your own time zone. Switch to UTC or any of about 400 others. Each one lists the
                offset it had on the day the video was published, so summer time is handled for you.
              </li>
              <li>
                <strong>In UTC:</strong> October 25, 2009, 6:57:33 AM UTC. This line never changes, so two people in different countries can
                compare it.
              </li>
              <li>
                <strong>Date on YouTube&apos;s watch page (Pacific Time):</strong> October 24, 2009. This is the date you&apos;ll see on
                YouTube itself. Here it&apos;s a day earlier than the UTC date.
              </li>
              <li>
                <strong>ISO 8601:</strong> 2009-10-25T06:57:33Z, with a Copy button. Pick a time zone and you also get the same moment with
                that zone&apos;s offset, like 2009-10-24T23:57:33-07:00.
              </li>
              <li>
                <strong>Unix timestamp:</strong> 1256453853, with a Copy button.
              </li>
              <li>
                <strong>Recording date:</strong> shown only when the uploader filled it in. Most don&apos;t. &quot;Me at the zoo&quot;, the
                first video on YouTube, has one: April 23, 2005.
              </li>
              <li>
                <strong>Video ID:</strong> dQw4w9WgXcQ, with a Copy button.
              </li>
              <li>
                <strong>Channel:</strong> Rick Astley, with a link that checks when the channel was created.
              </li>
              <li>
                <strong>Live stream and Premiere times:</strong> shown only for those videos. You get the scheduled start, the time it
                really went live, the time it ended and how long it was on air.
              </li>
              <li>
                <strong>Labels:</strong> &quot;Live now&quot;, &quot;Upcoming&quot;, &quot;Live stream or Premiere&quot; and
                &quot;Unlisted&quot; appear next to the title when they apply.
              </li>
              <li>
                <strong>Copy result:</strong> copies one sentence with the title, channel, date, time, age and video link.
              </li>
              <li>
                <strong>Copy link:</strong> copies a share link (channelpeeker.com/video-upload-date-checker?v=dQw4w9WgXcQ) that opens the
                tool and runs the same check.
              </li>
              <li>
                <strong>Open on YouTube:</strong> opens the video in a new tab.
              </li>
            </ul>
          </>
        ),
      }}
      meaning={
        <>
          <p>
            The date in the result is the video&apos;s <strong>publish time</strong>: the moment it became available to viewers. Most people
            call it the upload date, and for most videos the two are the same moment. They differ when a creator uploads a video first and
            releases it later. YouTube&apos;s own{" "}
            <a href={API_DOCS} target="_blank" rel="noopener noreferrer">
              API documentation
            </a>{" "}
            puts it this way: the time &quot;might be different than the time that the video was uploaded&quot;.
          </p>
          <p>What the date means depends on how the video was posted:</p>
          <table>
            <thead>
              <tr>
                <th scope="col">How the video was posted</th>
                <th scope="col">What the date shows</th>
              </tr>
            </thead>
            <tbody>
              {DATE_ROWS.map(([how, what]) => (
                <tr key={how}>
                  <th scope="row" className="font-normal">
                    {how}
                  </th>
                  <td>{what}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>Why the date on YouTube can be a day different</h3>
          <p>
            YouTube works out the date under a video in Pacific Time, the time zone of its head office in California. Its{" "}
            <a href={DATE_HELP} target="_blank" rel="noopener noreferrer">
              help page on scheduling
            </a>{" "}
            says the watch page date &quot;is based on Pacific Standard Time&quot;. Pacific Time is 7 or 8 hours behind UTC, so a video
            published in the early hours of the morning in Europe, Africa or Asia often carries the previous day&apos;s date on YouTube.
          </p>
          <p>
            &quot;Never Gonna Give You Up&quot; is a good example. It was published at 06:57:33 UTC on October 25, 2009. In California it
            was still 11:57 PM on October 24, and October 24 is the date YouTube shows. Neither date is wrong. They&apos;re the same moment
            read on two clocks. That&apos;s why the result gives you both, and why the UTC line is the one to quote when the exact day
            matters.
          </p>

          <h3>Live streams and Premieres</h3>
          <p>
            A live stream has more than one time, and they can be far apart. When we checked Lofi Girl&apos;s long-running radio stream, its
            page was published at 12:12:29 UTC on July 12, 2022, but the stream went live at 15:59:30 UTC, 3 hours and 47 minutes later. If
            you want to know when a stream really started, read &quot;Went live&quot;, not &quot;Published on&quot;.
          </p>
          <p>
            Premieres behaved differently in every one we checked. Taylor Swift&apos;s &quot;Anti-Hero&quot; was scheduled for 12:00:00 UTC
            on October 21, 2022. It started at 12:00:06, and its publish time is that same second. The API doesn&apos;t say whether a video
            was a stream or a Premiere, so the result labels both as &quot;Live stream or Premiere&quot; and shows you the times.
          </p>

          <h3>What nobody outside the channel can see</h3>
          <p>
            If a video sat as a private draft for a week before release, only the release time is public. YouTube keeps details about the
            uploaded file for the video&apos;s owner alone. So no public tool, this one included, can tell you when the file was really
            uploaded, when it was filmed (unless the uploader entered a recording date), or what the video looked like before an edit. Be
            wary of any site that claims it can.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Without a tool",
          title: "How to find a video's upload date on YouTube itself",
          content: (
            <>
              <p>You can get the date on YouTube directly. The time takes more work.</p>
              <ul>
                <li>
                  <strong>On a computer:</strong> open the video and click the description box under the title. The short &quot;2 years
                  ago&quot; turns into a full date, like &quot;Oct 24, 2009&quot;.
                </li>
                <li>
                  <strong>In the mobile app:</strong> tap the title or the description under the video to open it. The date is at the top.
                </li>
                <li>
                  <strong>In search results and on channel pages:</strong> you only get the age, such as &quot;3 weeks ago&quot;.
                </li>
              </ul>
              <p>
                To get the exact time without a tool, open the video on a computer, press Ctrl+U (Cmd+Option+U on a Mac) to view the page
                source, and search for <code>datePublished</code>. When we did this, the value was{" "}
                <code>2009-10-24T23:57:33-07:00</code>. That&apos;s the time in Pacific Time, and the -07:00 at the end is its offset from
                UTC. Add 7 hours and you get the UTC time. It works, but it&apos;s fiddly, it doesn&apos;t work in the mobile app, and you
                have to do the time zone sums yourself.
              </p>
              <p>
                Looking for videos from a certain period instead? YouTube&apos;s search filters can narrow results to videos uploaded today,
                this week, this month or this year.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Time zones",
          title: "One upload, many local times",
          content: (
            <>
              <p>
                A video is published at one moment, but that moment has a different date and time on every clock. This is the publish time
                of &quot;Never Gonna Give You Up&quot; in eight places:
              </p>
              <table>
                <thead>
                  <tr>
                    <th scope="col">Place</th>
                    <th scope="col">Offset that day</th>
                    <th scope="col">Date</th>
                    <th scope="col">Time</th>
                  </tr>
                </thead>
                <tbody>
                  {ZONE_ROWS.map(([place, offset, date, time]) => (
                    <tr key={place}>
                      <th scope="row" className="font-normal">
                        {place}
                      </th>
                      <td className="tabular-nums">{offset}</td>
                      <td>{date}</td>
                      <td className="tabular-nums">{time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>Three formats in the result exist to avoid this confusion:</p>
              <ul>
                <li>
                  <strong>UTC</strong> is the world&apos;s reference clock. It has no summer time and reads the same everywhere. Quote it
                  when you&apos;re comparing notes with someone in another country.
                </li>
                <li>
                  <strong>ISO 8601</strong> is the standard way to write a date and time for computers: year, month, day, a T, then the
                  time. A Z at the end means UTC. It sorts correctly in a spreadsheet and can&apos;t be misread as day/month or month/day.
                </li>
                <li>
                  <strong>A Unix timestamp</strong> is the number of seconds since midnight UTC on January 1, 1970. Developers use it
                  because taking one timestamp away from another gives the exact gap between two videos in seconds.
                </li>
              </ul>
            </>
          ),
        },
        {
          eyebrow: "Common reasons",
          title: "Why people check a video's exact upload time",
          content: (
            <ul>
              <li>
                <strong>Checking whether footage is old.</strong> Clips of past events are often reposted as if they were new. If a video
                said to show yesterday&apos;s news was published three years ago, you have your answer.
              </li>
              <li>
                <strong>Working out who posted first.</strong> When two channels post the same clip, idea or song, the publish times show
                which went public first. Keep in mind an earlier date doesn&apos;t prove who made it. A re-upload can be older than the
                original if the original was taken down and posted again.
              </li>
              <li>
                <strong>Citing a video.</strong> Academic styles such as APA and MLA ask for the date a video was posted. Use the date in
                the result, and say which time zone you used if the day could be disputed.
              </li>
              <li>
                <strong>Studying a competitor&apos;s schedule.</strong> Check a few of a channel&apos;s recent videos and you&apos;ll see
                the weekday and hour they usually publish. Set the time zone to where their audience is.
              </li>
              <li>
                <strong>Copyright and reuse questions.</strong> A publish time is a public record of when a video was available on YouTube.
                It can support a claim, but it isn&apos;t proof of ownership on its own.
              </li>
              <li>
                <strong>Settling an argument.</strong> Which came out first, the song or the cover? The trailer or the leak? Two checks and
                you know, to the second.
              </li>
            </ul>
          ),
        },
        {
          eyebrow: "Know the limits",
          title: "What this tool can't tell you",
          content: (
            <ul>
              <li>
                <strong>Private and deleted videos.</strong> YouTube returns nothing for them, so neither can we. Unlisted videos work if
                you have the link.
              </li>
              <li>
                <strong>The moment the file was uploaded,</strong> when that differs from the publish time. Only the channel owner can see
                it.
              </li>
              <li>
                <strong>Whether a video was edited or re-uploaded.</strong> YouTube doesn&apos;t publish a history of changes.
              </li>
              <li>
                <strong>The best time for you to post.</strong> That depends on your own viewers. YouTube Studio shows when they&apos;re
                online, in the Audience tab of your analytics.
              </li>
              <li>
                <strong>Brand-new changes.</strong> We keep a result for up to 2 hours, or 10 minutes while a stream is live or upcoming. A
                publish time doesn&apos;t change, but a stream&apos;s end time can take a little while to appear.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "How do I see the exact time a YouTube video was uploaded?",
          a: "Paste the video's link into the tool above. You'll get the date and the time to the second, in your own time zone and in UTC. YouTube itself only shows the date, and only after you open the description.",
        },
        {
          q: "Is this the upload time or the publish time?",
          a: "It's the publish time: the moment the video became available to viewers. For most videos that's also when it was uploaded. For a video that was uploaded as private or scheduled and released later, it's the release time. YouTube's API documentation says the same.",
          link: { text: "YouTube's API documentation", href: API_DOCS },
        },
        {
          q: "Why does YouTube show a different date than this tool?",
          a: "YouTube works out the date under a video in Pacific Time. If you live ahead of California, a video published early in your morning can show the previous day's date on YouTube. The result shows both the date on YouTube's watch page and the date in your time zone, so you can see the difference.",
          link: { text: "works out the date under a video in Pacific Time", href: DATE_HELP },
        },
        {
          q: "What time zone is the result in?",
          a: "Your own, taken from your device. The menu under the result switches it to UTC or any other time zone, and the UTC time is always listed as well.",
        },
        {
          q: "Why does my friend see a different time for the same video?",
          a: "Because each of you sees it in your own time zone. Compare the UTC line, the ISO 8601 date or the Unix timestamp instead. Those are the same for everyone.",
        },
        {
          q: "Does it work for YouTube Shorts?",
          a: "Yes. Paste the Shorts link and you get the same exact date and time. In the Shorts player, tap Share, then Copy link.",
        },
        {
          q: "Does it work for live streams and Premieres?",
          a: "Yes. For those you also get the scheduled start, the time it really went live, the time it ended and how long it was on air. For a live stream, the publish time is when the stream's page went public, which can be hours before the stream began.",
        },
        {
          q: "Can I check a private, unlisted or deleted video?",
          a: "Unlisted videos work if you have the link, and the result marks them as Unlisted. Private and deleted videos don't, because YouTube shares no data about them.",
        },
        {
          q: "How accurate is the date?",
          a: "It's the publish time YouTube has on record, read through its official API and shown to the second. It isn't an estimate. We don't round it or change it.",
        },
        {
          q: "Can I see the exact upload time without a tool?",
          a: 'Yes, on a computer. Open the video, view the page source and search for datePublished. The value is the publish time in Pacific Time. See "How to find a video\'s upload date on YouTube itself" above for the steps.',
        },
        {
          q: "How do I find the upload date on my phone?",
          a: "In the YouTube app, tap the title or description under the video and the date appears at the top. For the exact time, tap Share, then Copy link, and paste the link into this tool in your browser.",
        },
        {
          q: "Can I find out when the channel was created?",
          a: "Yes. Use the Check channel age link in the result, or open the Channel Age Checker and paste the channel there.",
          link: { text: "Channel Age Checker", href: "/channel-age-checker" },
        },
        {
          q: "What was the first video uploaded to YouTube?",
          a: '"Me at the zoo", posted by YouTube co-founder Jawed Karim. It was published at 8:31:52 PM Pacific Time on April 23, 2005, which was already April 24 in UTC. Press "The first YouTube video" under the tool to check it yourself.',
        },
        {
          q: "Why isn't the tool showing a result?",
          a: "Usually the link isn't for a single video. Channel links and playlist links won't work here, so paste a link to one video, Short or stream. If the link is right and you still get nothing, the video is private, deleted or blocked from public data.",
        },
        {
          q: "Is it free? Is there a limit?",
          a: "It's free and you don't need an account. To keep the tool fast for everyone, each visitor can run 30 lookups an hour across our tools.",
        },
      ]}
      related={["/channel-age-checker", "/video-analyzer", "/region-restriction-checker"]}
    >
      <VideoUploadDateChecker />
    </ToolPage>
  );
}
