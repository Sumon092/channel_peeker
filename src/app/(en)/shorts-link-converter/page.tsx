import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { ShortsLinkConverter } from "./shorts-link-converter";

const tool = getTool("/shorts-link-converter");

const THREE_MIN_HELP = "https://support.google.com/youtube/answer/15424877";
const SHORTS_VIEWS_HELP = "https://support.google.com/youtube/answer/10059070";

export const metadata = pageMetadata({
  title: "YouTube Shorts Link Converter: Open Shorts as Normal Video",
  description:
    "Paste a YouTube Shorts link and get the normal watch URL, the Shorts URL and the youtu.be link. Open any Short in the regular player. Free, runs in your browser.",
  path: tool.path,
});

/** What each link form did in desktop Chrome, signed out, on November 30, 2026. YouTube does not document these rules. */
const TEST_ROWS: [string, string, string][] = [
  ["youtube.com/shorts/ID", "A Short", "Opened in the Shorts player."],
  ["youtube.com/watch?v=ID", "A Short", "Opened in the regular player and stayed there."],
  ["youtu.be/ID", "A Short", "Forwarded to the watch?v= address, so it opened in the regular player."],
  ["youtube.com/shorts/ID", "A long, horizontal video", "Forwarded to the watch?v= address. The Shorts player was not used."],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      dataBadge="Runs in your browser"
      heading="YouTube Shorts Link Converter"
      intro="Paste a YouTube Shorts link and get the normal watch URL for the same video, so you can open the Short in the regular player. You also get the Shorts URL and the short youtu.be link, each with a Copy button."
      updated="November 30, 2026"
      afterTool={
        <p>
          A Short and a normal video are stored the same way on YouTube: each has one 11-character video ID. The only thing that differs
          is the address around that ID. This tool reads the ID from the link you paste and writes it into the three common address forms.
          It never contacts YouTube, so it works instantly and has no usage limit.
        </p>
      }
      howTo={[
        <>
          <strong>Paste a link.</strong> A Shorts link is the usual case, but a watch link, a youtu.be link, a live or embed link, or a
          bare 11-character video ID works too.
        </>,
        <>
          <strong>Read the three links.</strong> They appear as you type. There is no button to press.
        </>,
        <>
          <strong>Copy the one you need.</strong> Use the watch URL to open the Short in the regular player. Paste it into your
          browser&apos;s address bar and press Enter.
        </>,
      ]}
      howToTip="On your phone, open the Short in the YouTube app, tap Share, then Copy link, and paste it here."
      resultSection={{
        eyebrow: "A worked example",
        title: "What you get back",
        content: (
          <>
            <p>
              Paste <code>https://youtube.com/shorts/dQw4w9WgXcQ?si=example</code> into the box. The tool finds the video ID,{" "}
              <code>dQw4w9WgXcQ</code>, and shows three rows:
            </p>
            <ul>
              <li>
                <strong>Watch URL (normal player):</strong> <code>https://www.youtube.com/watch?v=dQw4w9WgXcQ</code>
              </li>
              <li>
                <strong>Shorts URL (Shorts player):</strong> <code>https://www.youtube.com/shorts/dQw4w9WgXcQ</code>
              </li>
              <li>
                <strong>Short share link:</strong> <code>https://youtu.be/dQw4w9WgXcQ</code>
              </li>
            </ul>
            <p>
              Two things to notice. First, the <code>?si=example</code> part is gone. The tool keeps the video ID and drops everything
              else, so the links come out clean. Second, you get all three rows whatever you paste. Paste the watch URL and you get the
              same three back, which is how you go from a normal link to a Shorts link.
            </p>
            <p>
              This example ID belongs to a long, horizontal music video, not a Short. That is on purpose: open its Shorts URL and you can
              see for yourself what YouTube does with a video that is not a Short (see the table below).
            </p>
          </>
        ),
      }}
      meaningHeading="What each link does when you open it"
      meaning={
        <>
          <p>
            Changing the address does not change the video. It only asks YouTube for a different page around it. We opened each link form
            in Chrome on a computer, signed out, on November 30, 2026. This is what happened:
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">Link form</th>
                <th scope="col">The video was</th>
                <th scope="col">What YouTube did</th>
              </tr>
            </thead>
            <tbody>
              {TEST_ROWS.map(([form, kind, result]) => (
                <tr key={form + kind}>
                  <th scope="row" className="font-normal">
                    <code>{form}</code>
                  </th>
                  <td>{kind}</td>
                  <td>{result}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            YouTube does not publish these rules in its help pages, so treat the table as what we saw, not as a promise. YouTube can change
            how links are handled at any time, and the mobile app may behave differently from a desktop browser.
          </p>

          <h3>What you gain in the regular player</h3>
          <p>
            The watch URL shows a Short on the same page as any long video. In our test that page had the progress bar you can drag to any
            point and the settings menu, where playback speed and quality live. The description and comments sit under the video, and you
            are not moved on to another Short by scrolling. The Shorts player is built for swiping through a feed, and its controls change
            often, so we don&apos;t list here what it has or lacks.
          </p>

          <h3>A Shorts link does not make a video a Short</h3>
          <p>
            YouTube decides what counts as a Short from the video itself. Its{" "}
            <a href={THREE_MIN_HELP} target="_blank" rel="noopener noreferrer">
              help page on three-minute Shorts
            </a>{" "}
            says videos uploaded on or after October 15, 2024 &quot;with a square or vertical aspect ratio up to three minutes in
            length&quot; are categorized as Shorts. Older uploads keep the category they had. So the Shorts URL in the result only opens
            the Shorts player when YouTube already treats that video as a Short.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Without a tool",
          title: "How to open a Short as a normal video by hand",
          content: (
            <>
              <p>On a computer you can do the same thing in the address bar:</p>
              <ol>
                <li>Open the Short. The address looks like youtube.com/shorts/ followed by 11 characters.</li>
                <li>
                  Click the address bar and replace <code>shorts/</code> with <code>watch?v=</code>.
                </li>
                <li>
                  Delete anything after the 11 characters, such as <code>?si=...</code>, then press Enter.
                </li>
              </ol>
              <p>
                Step 3 is where hand edits usually go wrong. A watch address already contains a question mark, so a leftover{" "}
                <code>?si=</code> or <code>?feature=share</code> on the end gives you a link with two question marks. The tool avoids that
                by rebuilding the link from the ID alone.
              </p>
              <p>
                The YouTube app has no address bar to edit. Copy the Short&apos;s link from the Share menu, convert it here, and open the
                watch URL in your phone&apos;s browser. If your phone hands the link to the YouTube app instead, the app chooses the
                player, and YouTube does not document how it chooses.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Know the limits",
          title: "What this tool can't do",
          content: (
            <ul>
              <li>
                <strong>Check the video.</strong> It only rewrites text. It does not ask YouTube whether the video exists, is public, or
                is a Short. Any 11-character ID gets three links, even a made-up one. To look a video up, use the{" "}
                <Link href="/video-analyzer" className="font-medium text-accent-strong underline">
                  Video Analyzer
                </Link>
                .
              </li>
              <li>
                <strong>Keep a start time or playlist.</strong> A <code>t=</code> or <code>list=</code> in your link is dropped with the
                rest. To make a link that starts at a set second, use the{" "}
                <Link href="/timestamp-link-generator" className="font-medium text-accent-strong underline">
                  Timestamp Link Generator
                </Link>
                .
              </li>
              <li>
                <strong>Convert several links at once,</strong> or find a link inside a sentence. Paste one link on its own.
              </li>
              <li>
                <strong>Read channel or playlist links.</strong> A link to a channel&apos;s Shorts tab is not a link to one video.
              </li>
              <li>
                <strong>Change the video.</strong> It does not download anything, turn a long video into a Short, or stop YouTube from
                treating your upload as a Short.
              </li>
              <li>
                <strong>Open the link for you.</strong> You copy it and open it yourself.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "How do I open a YouTube Short as a normal video?",
          a: "Paste the Shorts link into the tool above and copy the row labelled Watch URL. Open that address in your browser. By hand, replace shorts/ with watch?v= in the address bar and remove anything after the 11-character ID.",
        },
        {
          q: "Is the converted link the same video?",
          a: "Yes. All three links carry the same 11-character video ID, so they point to one video with one title, one comment section and one set of stats. Only the page around it differs.",
        },
        {
          q: "Does watching a Short in the normal player count as a view?",
          a: "YouTube does not say. Its help page explains that a Shorts view is counted each time a Short starts to play or replay, but it does not cover a Short opened through a watch URL. We would rather not guess.",
          link: { text: "Its help page", href: SHORTS_VIEWS_HELP },
        },
        {
          q: "Can I turn a normal video link into a Shorts link?",
          a: "You can build one: paste the watch link and copy the Shorts URL row. It only opens the Shorts player if YouTube already treats the video as a Short. When we opened a Shorts URL for a long horizontal video, YouTube sent us to the normal watch page.",
        },
        {
          q: "What makes a video a Short?",
          a: "YouTube's help page says videos uploaded on or after October 15, 2024 with a square or vertical aspect ratio, up to three minutes long, are categorized as Shorts. The link you share has no effect on that.",
          link: { text: "YouTube's help page", href: THREE_MIN_HELP },
        },
        {
          q: "Which links can I paste?",
          a: "Shorts, watch, youtu.be, live, embed and mobile (m.youtube.com) links, YouTube Music links, and a bare 11-character video ID. Channel and playlist links are not accepted because they do not point to a single video.",
        },
        {
          q: "Why does the tool say it couldn't recognize my link?",
          a: "The link is usually cut short, so the ID is not 11 characters, or there is extra text around it. Copy the link again from YouTube's Share menu and paste only the link. Links from other sites get a message saying the link isn't from YouTube.",
        },
        {
          q: "What happened to the ?si= part of my link?",
          a: "It was removed. The tool keeps only the video ID, so tracking codes, start times and playlist IDs are all left out. To remove tracking codes but keep the start time and playlist, use the YouTube URL Cleaner.",
          link: { text: "YouTube URL Cleaner", href: "/url-cleaner" },
        },
        {
          q: "Does the youtu.be link open the Shorts player?",
          a: "Not in our test. On November 30, 2026, in desktop Chrome, a youtu.be link for a Short forwarded to the watch?v= address and played in the regular player. YouTube does not document this, so it may change.",
        },
        {
          q: "Will the watch URL open the normal player on my phone?",
          a: "In a mobile browser it loads the watch page. If your phone opens YouTube links in the YouTube app, the app decides which player to show. YouTube does not document that choice, and this tool cannot control it.",
        },
        {
          q: "Is my link sent anywhere?",
          a: "No. The tool is a few lines of code running in your browser. It reads the ID from the text you paste and builds the links on your device. Nothing is sent to us or to YouTube.",
        },
        {
          q: "Is it free? Is there a limit?",
          a: "It is free, needs no account and has no limit, because it never calls YouTube.",
        },
      ]}
      related={["/timestamp-link-generator", "/url-cleaner", "/video-id-extractor"]}
    >
      <ShortsLinkConverter />
    </ToolPage>
  );
}
