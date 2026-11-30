import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { TimestampLinkGenerator } from "./timestamp-link-generator";

const tool = getTool("/timestamp-link-generator");

const SHARE_HELP = "https://support.google.com/youtube/answer/57741";
const PLAYER_PARAMS = "https://developers.google.com/youtube/player_parameters#start";
const CLIPS_HELP = "https://support.google.com/youtube/answer/10332730";

export const metadata = pageMetadata({
  title: "YouTube Timestamp Link Generator: Link to an Exact Time",
  description:
    "Make a YouTube link with a start time. Paste a video, set hours, minutes and seconds, then copy the short or full link. Free, built in your browser.",
  path: tool.path,
});

/** Start times and the number of seconds the tool writes into the link (hours x 3600 + minutes x 60 + seconds). */
const SECONDS_ROWS: [string, string, string][] = [
  ["0:45", "45", "?t=45"],
  ["2:30", "150", "?t=150"],
  ["10:00", "600", "?t=600"],
  ["1:00:00", "3600", "?t=3600"],
  ["1:02:03", "3723", "?t=3723"],
  ["2:15:30", "8130", "?t=8130"],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      dataBadge="Runs in your browser"
      heading="YouTube Timestamp Link Generator"
      intro="Make a YouTube link with a start time, so the video opens at the moment you want to show. Paste a video, enter the start time and copy the link."
      updated="November 30, 2026"
      afterTool={
        <p>
          Telling someone to &quot;skip to 12:40&quot; is easy to get wrong. A timestamp link carries the start time inside the link
          itself. This tool turns your hours, minutes and seconds into the number of seconds YouTube reads, and gives you the link in two
          forms: a short youtu.be link and a full watch link. Nothing is looked up, so it works in an instant.
        </p>
      }
      howTo={[
        <>
          <strong>Paste the video.</strong> A watch link, a youtu.be link, a Shorts, live or embed link, or the 11-character video ID.
          Channel and playlist links won&apos;t work, because the tool needs one single video.
        </>,
        <>
          <strong>Set the start time.</strong> Fill in the Hours, Minutes and Seconds boxes. An empty box counts as zero. The tool opens
          with 1 minute 30 seconds filled in, so change it to your own time.
        </>,
        <>
          <strong>Copy a link.</strong> Both links appear as soon as the video is recognised, and they change as you type. Press Copy next
          to the short link or the full link.
        </>,
        <>
          <strong>Test it once.</strong> Open the link in a new tab before you send it, and check the video starts where you meant it to.
        </>,
      ]}
      howToTip="To find the time, pause the video on the moment you want and read the clock at the left of the player bar. 12:40 means 0 hours, 12 minutes, 40 seconds."
      resultSection={{
        eyebrow: "A worked example",
        title: "What you get for a start time of 2:30",
        content: (
          <>
            <p>
              Paste <code>https://www.youtube.com/watch?v=dQw4w9WgXcQ</code> (Rick Astley&apos;s &quot;Never Gonna Give You Up&quot;), then
              set Hours to 0, Minutes to 2 and Seconds to 30. The tool shows two lines:
            </p>
            <ul>
              <li>
                <strong>Short link:</strong> <code>https://youtu.be/dQw4w9WgXcQ?t=150</code>
              </li>
              <li>
                <strong>Full link:</strong> <code>https://www.youtube.com/watch?v=dQw4w9WgXcQ&amp;t=150s</code>
              </li>
            </ul>
            <p>
              The 150 is the start time in seconds: 2 minutes is 120 seconds, plus 30. Each line has its own Copy button. Both links point
              to the same video and the same moment, so pick whichever suits the place you&apos;re posting it.
            </p>
          </>
        ),
      }}
      meaningHeading="How a YouTube timestamp link works"
      meaning={
        <>
          <p>
            A timestamp link is a normal video link with one extra part on the end: <code>t=</code> and a number. The number is how many
            seconds into the video playback should begin. The video itself isn&apos;t cut or changed. Whoever opens the link can still drag
            the progress bar back to the start.
          </p>
          <p>The tool does the sum for you: hours times 3,600, plus minutes times 60, plus seconds.</p>
          <table>
            <thead>
              <tr>
                <th scope="col">Start time</th>
                <th scope="col">Seconds</th>
                <th scope="col">End of the short link</th>
              </tr>
            </thead>
            <tbody>
              {SECONDS_ROWS.map(([time, secs, tail]) => (
                <tr key={time}>
                  <th scope="row" className="font-normal tabular-nums">
                    {time}
                  </th>
                  <td className="tabular-nums">{secs}</td>
                  <td>
                    <code>{tail}</code>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>Why one link uses ? and the other uses &amp;</h3>
          <p>
            In any web address, the first extra setting is joined on with a question mark and every later one with an ampersand. The short
            link has nothing else after the video ID, so the time starts with <code>?t=</code>. The full link already has{" "}
            <code>?v=</code> for the video ID, so the time follows as <code>&amp;t=</code>. If you ever edit a link by hand and it stops
            working, check this first.
          </p>

          <h3>What YouTube documents, and what it doesn&apos;t</h3>
          <p>
            YouTube&apos;s Help Center{" "}
            <a href={SHARE_HELP} target="_blank" rel="noopener noreferrer">
              describes the Start at option
            </a>{" "}
            in the Share box, but it has no page that explains the <code>t</code> part of a link or lists the forms it accepts. That is why
            this tool sticks to plain seconds, the same style YouTube&apos;s own Share box writes. It is also why we suggest testing a link
            before you rely on it.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Without a tool",
          title: "How to get a link with a start time on YouTube itself",
          content: (
            <>
              <p>On a computer, YouTube can make the link for you while you watch:</p>
              <ol>
                <li>Open the video on youtube.com and click Share under the player.</li>
                <li>Tick the Start at box.</li>
                <li>Type the time. YouTube&apos;s example is &quot;2:30&quot; for 2 minutes and 30 seconds.</li>
                <li>Click Copy.</li>
              </ol>
              <p>
                These steps come from{" "}
                <a href={SHARE_HELP} target="_blank" rel="noopener noreferrer">
                  YouTube&apos;s help page on sharing
                </a>
                , which lists Start at in its instructions for computers. If the Share menu in your phone&apos;s app gives you no start time
                option, tap Copy link, paste the link into this tool and set the time here.
              </p>
              <p>
                You can also write the link by hand. Work out the seconds, then add <code>?t=150</code> to a youtu.be link or{" "}
                <code>&amp;t=150s</code> to a watch link. The tool saves you the sum and the ? or &amp; question.
              </p>
              <p>
                This page is the quicker route when you already know the time and don&apos;t want to open the video, when you only have a
                video ID, or when you need several links for one video.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Related jobs",
          title: "Start times in embeds, end times and chapters",
          content: (
            <>
              <p>A timestamp link is one of a few things people often mix up. Here is which one you need.</p>
              <ul>
                <li>
                  <strong>A video on your own website that starts part-way in.</strong> Embedded players don&apos;t use <code>t</code>.
                  They use a setting called <code>start</code>, also in whole seconds. Google&apos;s{" "}
                  <a href={PLAYER_PARAMS} target="_blank" rel="noopener noreferrer">
                    player documentation
                  </a>{" "}
                  notes that the player looks for the closest keyframe, so playback may begin just before the time you asked for,
                  &quot;usually no more than around two seconds&quot;. Our{" "}
                  <Link href="/embed-code-generator" className="font-medium text-accent-strong underline">
                    Embed Code Generator
                  </Link>{" "}
                  writes that code for you.
                </li>
                <li>
                  <strong>A link that also stops at a set time.</strong> A normal YouTube link has no documented way to do this. The
                  embedded player has an <code>end</code> setting, but that only works in an embed. For sharing a short passage, YouTube
                  offers{" "}
                  <a href={CLIPS_HELP} target="_blank" rel="noopener noreferrer">
                    Clips
                  </a>
                  : a clip is 5 to 60 seconds long and gets its own link. You need to be signed in, and the channel can turn clipping off.
                </li>
                <li>
                  <strong>Clickable times in your own video&apos;s description.</strong> Those are chapters, and they follow different
                  rules. The{" "}
                  <Link href="/transcript-tools/timestamp-generator" className="font-medium text-accent-strong underline">
                    Timestamp Generator
                  </Link>{" "}
                  drafts a chapter list from a transcript.
                </li>
              </ul>
            </>
          ),
        },
        {
          eyebrow: "Know the limits",
          title: "What this tool doesn't do",
          content: (
            <ul>
              <li>
                <strong>It doesn&apos;t check the video.</strong> The link is built from the video ID alone. The tool never contacts
                YouTube, so it can&apos;t tell you whether the video exists, is private, or is long enough for your start time. A start
                time of 45:00 on a 10-minute video still produces a link, and YouTube doesn&apos;t document what the player does with it.
              </li>
              <li>
                <strong>It ignores a time that&apos;s already in the link you paste.</strong> Only the three time boxes count. If you paste
                a link ending in <code>t=90</code>, set the boxes to the time you want anyway.
              </li>
              <li>
                <strong>It drops everything except the video.</strong> A playlist part (<code>list=</code>) and sharing extras such as{" "}
                <code>si=</code> are left out, so the new link opens the video on its own, not inside the playlist.
              </li>
              <li>
                <strong>It can&apos;t find the moment for you.</strong> You need to know the time. If you&apos;re hunting for where
                something was said, a{" "}
                <Link href="/transcript-tools/transcript-extractor" className="font-medium text-accent-strong underline">
                  transcript with times
                </Link>{" "}
                is the fastest way to find it.
              </li>
              <li>
                <strong>It can&apos;t promise frame-exact playback.</strong> Players start from a nearby point in the video file, so a
                second or two of difference is normal. If a line of speech matters, start two or three seconds early.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "How do I link to an exact moment in a YouTube video?",
          a: "Paste the video into the tool above, fill in the three time boxes and copy one of the two links. Or do it by hand: add ?t= and the time in seconds to a youtu.be link, or &t= and the seconds to a watch link.",
        },
        {
          q: "What is the t= at the end of a YouTube link?",
          a: "It's the start time, counted in seconds from the beginning of the video. t=150 means start 150 seconds in, which is 2 minutes 30 seconds.",
        },
        {
          q: "Is there a difference between the short link and the full link?",
          a: "Only the shape. Both carry the same video ID and the same start time. The short one uses youtu.be and ?t=, the full one uses youtube.com/watch and &t=. Use the short link where space is tight.",
        },
        {
          q: "Can I do this on YouTube without a tool?",
          a: "Yes, on a computer. Click Share under the video, tick Start at, type the time and click Copy. YouTube's help page on sharing lists the steps. This tool is for when you already know the time, only have a video ID, or want both link formats.",
          link: { text: "YouTube's help page on sharing", href: SHARE_HELP },
        },
        {
          q: "How do I make a timestamp link on my phone?",
          a: "In the YouTube app, tap Share, then Copy link. Open this page in your browser, paste the link, enter the time and copy the result. If your app's Share menu offers its own start time option, that works too.",
        },
        {
          q: "Will the link work in the YouTube app and on TVs?",
          a: "YouTube doesn't publish a list of where start times are honoured, so we can't promise it for every app and device. The links use the same format YouTube's own Share box produces. Open the link on the kind of device your viewers use to be sure.",
        },
        {
          q: "Can I make a timestamp link for a YouTube Short?",
          a: "You can paste a Shorts link. The tool reads the video ID and builds a youtu.be link and a normal watch link with your start time. YouTube doesn't document how Shorts handle a start time, so test the link first.",
        },
        {
          q: "Can I add an end time to the link as well?",
          a: "Not on a normal link. YouTube documents an end setting for embedded players only. To share a short passage with a start and an end, make a Clip on YouTube, which can be 5 to 60 seconds long.",
          link: { text: "make a Clip on YouTube", href: CLIPS_HELP },
        },
        {
          q: "Why does my link start at the beginning?",
          a: "Check three things. The time boxes may all be zero. If you edited the link by hand, the time may be joined with the wrong symbol: ? on a youtu.be link, & on a watch link. Or the app or site where you posted the link may have removed the end of it, so compare what was posted with what you copied.",
        },
        {
          q: "Is this the same as adding timestamps or chapters to my video?",
          a: "No. Chapters are a list of times you write in your own video's description. A timestamp link is a link to one moment of any video that you send to someone else. For chapters, try the Timestamp Generator.",
          link: { text: "Timestamp Generator", href: "/transcript-tools/timestamp-generator" },
        },
        {
          q: "Is it free, and do you see the links I make?",
          a: "It's free and needs no account. The links are put together in your browser from what you type. The video link and the time are not sent to our servers.",
        },
      ]}
      related={["/embed-code-generator", "/url-cleaner", "/shorts-link-converter"]}
    >
      <TimestampLinkGenerator />
    </ToolPage>
  );
}
