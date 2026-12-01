import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { VideoIdExtractor } from "./video-id-extractor";

const tool = getTool("/video-id-extractor");

const VIDEO_DOCS = "https://developers.google.com/youtube/v3/docs/videos#id";
const VIDEOS_LIST_DOCS = "https://developers.google.com/youtube/v3/docs/videos/list";
const PLAYER_DOCS = "https://developers.google.com/youtube/player_parameters";
const REPLACE_HELP = "https://support.google.com/youtube/answer/55770";
const SHARE_HELP = "https://support.google.com/youtube/answer/57741";
const DEBUG_HELP = "https://support.google.com/youtube/answer/7519898";

export const metadata = pageMetadata({
  title: "YouTube Video ID Extractor: Find the ID in Any Link",
  description:
    "Paste any YouTube link and get its 11-character video ID. Works with watch, youtu.be, Shorts, live and embed links. Runs in your browser, no signup.",
  path: tool.path,
});

/** Every row was checked against the parser the widget uses. Each one returns dQw4w9WgXcQ. */
const LINK_ROWS: [string, string, string][] = [
  ["Watch page", "youtube.com/watch?v=dQw4w9WgXcQ", "After v=, up to the next &"],
  ["Short share link", "youtu.be/dQw4w9WgXcQ?si=AbCdEf123", "After the slash, up to the ?"],
  ["Shorts", "youtube.com/shorts/dQw4w9WgXcQ", "After /shorts/"],
  ["Live", "youtube.com/live/dQw4w9WgXcQ", "After /live/"],
  ["Embed", "youtube.com/embed/dQw4w9WgXcQ?start=43", "After /embed/, up to the ?"],
  ["Privacy mode embed", "youtube-nocookie.com/embed/dQw4w9WgXcQ", "After /embed/"],
  ["Old player link", "youtube.com/v/dQw4w9WgXcQ", "After /v/"],
  ["Mobile site", "m.youtube.com/watch?v=dQw4w9WgXcQ&t=43s", "After v=, up to the next &"],
  ["YouTube Music", "music.youtube.com/watch?v=dQw4w9WgXcQ", "After v="],
  ["Video inside a mix or playlist", "youtube.com/watch?v=dQw4w9WgXcQ&list=RDdQw4w9WgXcQ", "After v=. The list= part is a playlist ID, not the video"],
];

/** Where the ID goes once you have it. The embed and API rows follow YouTube's developer documentation. */
const USE_ROWS: [string, string][] = [
  ["Watch link", "https://www.youtube.com/watch?v=VIDEO_ID"],
  ["Short link", "https://youtu.be/VIDEO_ID"],
  ["Embed player address", "https://www.youtube.com/embed/VIDEO_ID"],
  ["Embed that loops one video", "https://www.youtube.com/embed/VIDEO_ID?playlist=VIDEO_ID&loop=1"],
  ["YouTube Data API request", "videos.list with id=VIDEO_ID (several IDs separated by commas)"],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      dataBadge="Runs in your browser"
      heading="YouTube Video ID Extractor"
      intro="Paste any YouTube video link and get the 11-character video ID on its own, ready to copy. It works with watch, youtu.be, Shorts, live and embed links, with or without extra parameters."
      updated="December 1, 2026"
      afterTool={
        <p>
          A YouTube link often carries more than the video: a timestamp, a playlist, a tracking code. An API call, an embed code or a
          spreadsheet column needs only the ID. This tool reads the link as you type and shows the ID without sending the link anywhere. It
          reads the text of the link and nothing else, so it also works for private, unlisted and deleted videos.
        </p>
      }
      howTo={[
        <>
          <strong>Paste one video link.</strong> Any of the common shapes works: a watch page, a youtu.be link, a Shorts link, a live
          link or an embed address. The <code>https://</code> at the front is optional.
        </>,
        <>
          <strong>Read the ID.</strong> It appears under the box as soon as the link is recognized. There is no button to press and
          nothing to wait for.
        </>,
        <>
          <strong>Press Copy ID.</strong> The ID goes to your clipboard exactly as written, with capital and small letters kept as they
          are.
        </>,
        <>
          <strong>Use it.</strong> Drop it into an API request, a plugin setting or a spreadsheet, or pass the video to the{" "}
          <Link href="/embed-code-generator" className="font-medium text-accent-strong underline">
            embed code generator
          </Link>
          .
        </>,
      ]}
      howToTip="On your phone, open the video in the YouTube app, tap Share, then Copy link, and paste that link here. It works the same way for Shorts."
      resultSection={{
        eyebrow: "A worked example",
        title: "One video, ten link shapes, one ID",
        content: (
          <>
            <p>
              Paste <code>https://youtu.be/dQw4w9WgXcQ?si=AbCdEf123&amp;t=43</code> into the box. The result reads{" "}
              <code>dQw4w9WgXcQ</code>. The <code>si=</code> code and the <code>t=43</code> start time are dropped, because they are not
              part of the ID.
            </p>
            <p>
              Every link in this table points at that same video, and each one gives the same result in the tool. The last column tells
              you where to look if you want to find the ID by eye.
            </p>
            <table>
              <thead>
                <tr>
                  <th scope="col">Link type</th>
                  <th scope="col">Example you can paste</th>
                  <th scope="col">Where the ID sits</th>
                </tr>
              </thead>
              <tbody>
                {LINK_ROWS.map(([type, example, where]) => (
                  <tr key={type}>
                    <th scope="row" className="font-normal">
                      {type}
                    </th>
                    <td>
                      <code className="break-all">{example}</code>
                    </td>
                    <td>{where}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              You can also paste a bare 11-character ID. The tool hands it back unchanged, which is a quick way to confirm that a string
              has the right length and uses only allowed characters.
            </p>
          </>
        ),
      }}
      meaningHeading="What a YouTube video ID is"
      meaning={
        <>
          <p>
            The video ID is the short code YouTube uses to tell one video from every other. YouTube&apos;s{" "}
            <a href={VIDEO_DOCS} target="_blank" rel="noopener noreferrer">
              API documentation
            </a>{" "}
            describes it in one line: &quot;The ID that YouTube uses to uniquely identify the video.&quot; The IDs you meet on YouTube
            today are <strong>11 characters</strong> long and use capital letters, small letters, digits, the hyphen (<code>-</code>) and
            the underscore (<code>_</code>). That is the pattern this tool looks for.
          </p>
          <p>Four things are worth knowing before you use one:</p>
          <ul>
            <li>
              <strong>Capitals matter.</strong> <code>dQw4w9WgXcQ</code> and <code>dqw4w9wgxcq</code> are different strings. Copy the ID
              instead of retyping it, and never run it through a lowercase function.
            </li>
            <li>
              <strong>Hyphens and underscores belong to it.</strong> An ID can start or end with either one. Some apps drop a trailing
              hyphen when they turn text into a link, which breaks the link.
            </li>
            <li>
              <strong>Shorts and live streams use the same kind of ID.</strong> Only the link around it differs. To switch between the
              two link styles, use the{" "}
              <Link href="/shorts-link-converter" className="font-medium text-accent-strong underline">
                Shorts link converter
              </Link>
              .
            </li>
            <li>
              <strong>The ID stays when the video is edited, and a new upload gets a new one.</strong> YouTube&apos;s{" "}
              <a href={REPLACE_HELP} target="_blank" rel="noopener noreferrer">
                help page on replacing videos
              </a>{" "}
              says you can&apos;t swap the file, because &quot;any new video upload will get a new URL&quot;. You can change the title,
              description or thumbnail of an existing video and its link keeps working.
            </li>
          </ul>

          <h3>Video ID, playlist ID and channel ID are different things</h3>
          <p>
            A single link can hold more than one ID. In <code>watch?v=dQw4w9WgXcQ&amp;list=RDdQw4w9WgXcQ</code>, the part after{" "}
            <code>v=</code> is the video and the part after <code>list=</code> is a playlist. This tool returns the video ID only. For
            the others, use the{" "}
            <Link href="/playlist-id-finder" className="font-medium text-accent-strong underline">
              playlist ID finder
            </Link>{" "}
            or the{" "}
            <Link href="/channel-id-finder" className="font-medium text-accent-strong underline">
              channel ID finder
            </Link>
            . A channel ID is easy to tell apart: it is 24 characters long and starts with <code>UC</code>.
          </p>

          <h3>What the tool does not check</h3>
          <p>
            The result tells you what the link says, not whether the video is there. The tool never contacts YouTube, so a link to a
            deleted video still gives an ID, and so does a link with a typo in it, as long as 11 valid characters remain. To confirm that
            a video exists and see its details, open it in the{" "}
            <Link href="/video-analyzer" className="font-medium text-accent-strong underline">
              video analyzer
            </Link>
            .
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Without a tool",
          title: "How to find a video ID on YouTube itself",
          content: (
            <>
              <ul>
                <li>
                  <strong>From the address bar.</strong> Open the video on a computer and look at the address. The ID is the 11
                  characters after <code>v=</code>. Stop at the first <code>&amp;</code> if there is one.
                </li>
                <li>
                  <strong>From the Share button.</strong> Click Share under the video, then Copy.{" "}
                  <a href={SHARE_HELP} target="_blank" rel="noopener noreferrer">
                    YouTube&apos;s sharing instructions
                  </a>{" "}
                  also describe a &quot;Start at&quot; box, which adds a start time to the link. In a youtu.be link the ID comes right
                  after the slash and ends at the question mark.
                </li>
                <li>
                  <strong>From the player.</strong> On a computer, right-click the video and choose Stats for nerds. YouTube&apos;s{" "}
                  <a href={DEBUG_HELP} target="_blank" rel="noopener noreferrer">
                    help page on debug info
                  </a>{" "}
                  lists the video ID among the details it shows. This is handy for an embedded player on another site, where you
                  can&apos;t see the video&apos;s address.
                </li>
                <li>
                  <strong>From an embed code.</strong> Find the <code>src</code> address inside the code. The ID follows{" "}
                  <code>/embed/</code>.
                </li>
              </ul>
              <p>
                Doing it by eye is fine for one link. It goes wrong when a link has several parameters, when the ID starts or ends with
                a hyphen, or when you select one character too few. That is what the tool is for.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Putting it to work",
          title: "Where the video ID goes",
          content: (
            <>
              <p>
                Once you have the ID you can build any link to the video yourself. Replace <code>VIDEO_ID</code> in these patterns:
              </p>
              <table>
                <thead>
                  <tr>
                    <th scope="col">What you want</th>
                    <th scope="col">Pattern</th>
                  </tr>
                </thead>
                <tbody>
                  {USE_ROWS.map(([what, pattern]) => (
                    <tr key={what}>
                      <th scope="row" className="font-normal">
                        {what}
                      </th>
                      <td>
                        <code className="break-all">{pattern}</code>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <ul>
                <li>
                  <strong>Embeds.</strong> YouTube&apos;s{" "}
                  <a href={PLAYER_DOCS} target="_blank" rel="noopener noreferrer">
                    player parameter reference
                  </a>{" "}
                  gives the embed address in the form shown above. The same page explains the loop pattern: to repeat a single video,
                  set <code>loop</code> to 1 and set <code>playlist</code> to the same video ID. The <code>playlist</code> parameter
                  can also take several video IDs separated by commas, to queue more videos after the first.
                </li>
                <li>
                  <strong>The YouTube Data API.</strong> The{" "}
                  <a href={VIDEOS_LIST_DOCS} target="_blank" rel="noopener noreferrer">
                    videos.list method
                  </a>{" "}
                  takes an <code>id</code> parameter holding one video ID or a comma-separated list of them. It wants the ID, not the
                  full link.
                </li>
                <li>
                  <strong>Site builders and plugins.</strong> Many video blocks, course platforms and theme settings have a field
                  labelled &quot;YouTube video ID&quot;. Pasting a whole link into that field is a common reason a video fails to show.
                </li>
                <li>
                  <strong>Spreadsheets and databases.</strong> One video can be linked in many ways, so links make poor keys. The ID is
                  the same in all of them, which makes it the right value for matching rows and removing duplicates.
                </li>
                <li>
                  <strong>Thumbnails.</strong> The address of a video&apos;s thumbnail image contains its ID. The{" "}
                  <Link href="/thumbnail-tools/thumbnail-downloader" className="font-medium text-accent-strong underline">
                    thumbnail downloader
                  </Link>{" "}
                  lists every available size for you.
                </li>
              </ul>
            </>
          ),
        },
        {
          eyebrow: "Common mistakes",
          title: "Mistakes that break a video ID",
          content: (
            <ul>
              <li>
                <strong>Copying too much.</strong> <code>dQw4w9WgXcQ&amp;t=43s</code> is not an ID. Everything from the first{" "}
                <code>&amp;</code> or <code>?</code> onward belongs to the link.
              </li>
              <li>
                <strong>Taking the wrong ID.</strong> In a playlist link, the long value after <code>list=</code> is the playlist. The
                video is the value after <code>v=</code>.
              </li>
              <li>
                <strong>Changing the case.</strong> Sorting tools, form fields and some scripts convert text to lower case. A lowercased
                ID is no longer the same ID.
              </li>
              <li>
                <strong>Letting a spreadsheet read it as a formula.</strong> An ID that starts with a hyphen can be treated as a
                calculation and shown as an error. Format the column as plain text before you paste.
              </li>
              <li>
                <strong>Mixing up look-alike characters.</strong> Capital I, small l and the digit 1 are hard to tell apart in many
                fonts, and so are capital O and zero. This is the main reason to copy an ID instead of typing it.
              </li>
            </ul>
          ),
        },
        {
          eyebrow: "Know the limits",
          title: "What this tool can't do",
          content: (
            <ul>
              <li>
                <strong>Several links at once.</strong> It reads one link at a time. Paste two links together and you get an error, not
                two IDs.
              </li>
              <li>
                <strong>Text around the link.</strong> Paste the link alone. A whole message, or a full iframe embed code, is not
                recognized. From an embed code, paste only the <code>src</code> address.
              </li>
              <li>
                <strong>Links that are not YouTube pages.</strong> Shortened links from other services, search engine redirect links
                and thumbnail image addresses are rejected with a note that the link isn&apos;t from YouTube. Open the link first, then
                copy the address YouTube shows.
              </li>
              <li>
                <strong>Playlist and channel links.</strong> A link with no video in it gives an error, usually &quot;Paste a link to
                a single video.&quot;, instead of an ID.
              </li>
              <li>
                <strong>Proof that the video exists.</strong> The ID is read from the text you paste. Nothing is looked up, so the tool
                can&apos;t tell you the title, the owner or whether the video is still online.
              </li>
              <li>
                <strong>Finding a video you have no link for.</strong> You need the link, or at least the ID, to start with.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "What is a YouTube video ID?",
          a: "It's the code YouTube uses to identify one specific video. On YouTube today it is 11 characters long, made of letters, digits, hyphens and underscores, for example dQw4w9WgXcQ. It appears in every link to the video.",
        },
        {
          q: "Where is the video ID in a YouTube link?",
          a: "In a watch link it is the value after v=, up to the next & sign. In a youtu.be link it comes right after the slash and ends at the question mark. In Shorts, live and embed links it follows /shorts/, /live/ or /embed/.",
        },
        {
          q: "Which link formats does this extractor accept?",
          a: "Watch links, youtu.be links, and /shorts/, /live/, /embed/ and /v/ links on youtube.com, including the mobile site, YouTube Music and youtube-nocookie.com embeds. Extra parameters such as timestamps, playlists and si= codes are ignored. A bare 11-character ID is accepted too.",
        },
        {
          q: "Are YouTube video IDs always 11 characters?",
          a: "Every video ID you'll find on YouTube today is 11 characters, and that is the length this tool looks for. YouTube's API documentation describes the ID only as the value that uniquely identifies the video and doesn't promise a length, so if you write code, avoid assuming it can never change.",
          link: { text: "YouTube's API documentation", href: VIDEO_DOCS },
        },
        {
          q: "Is a YouTube video ID case sensitive?",
          a: "Yes. Capital and small letters are different characters in an ID, so dQw4w9WgXcQ and dqw4w9wgxcq are not the same. Copy the ID with the Copy ID button instead of retyping it.",
        },
        {
          q: "Does a video's ID change if I edit the video?",
          a: "No. Changing the title, description or thumbnail keeps the same link. YouTube's help page says you can't replace a video's file, because any new upload gets a new URL. So a re-upload always has a different ID from the original.",
          link: { text: "YouTube's help page", href: REPLACE_HELP },
        },
        {
          q: "Do Shorts have a different kind of ID?",
          a: "No. A Short has the same kind of 11-character ID as any other video. Only the link looks different, with /shorts/ in front of the ID. Paste a Shorts link here and you get the ID in the same way.",
        },
        {
          q: "Can I get the ID of a private, unlisted or deleted video?",
          a: "Yes, if you have its link. The tool reads the ID from the link text and never asks YouTube about the video. For the same reason, it can't tell you whether the video still exists.",
        },
        {
          q: "Can I extract IDs from many links at once?",
          a: "Not with this tool. It handles one link at a time. For a whole playlist, the YouTube Data API can list the video IDs of its items.",
        },
        {
          q: "What's the difference between a video ID and a channel ID?",
          a: "A video ID points to one video and is 11 characters long. A channel ID points to a whole channel, is 24 characters long and starts with UC. To get one from a handle or link, use the channel ID finder.",
          link: { text: "channel ID finder", href: "/channel-id-finder" },
        },
        {
          q: "Why does the tool say my link isn't from YouTube?",
          a: "It accepts youtube.com, youtu.be and youtube-nocookie.com addresses. Shortened links from other services, redirect links copied from a search page and thumbnail image addresses are not recognized. Open the video on YouTube and copy the address from there.",
        },
        {
          q: "Is my link sent to a server?",
          a: "No. The ID is worked out by code running in your browser. The link you paste is not uploaded, and no YouTube account or API key is involved.",
        },
      ]}
      related={["/playlist-id-finder", "/channel-id-finder", "/url-cleaner", "/embed-code-generator"]}
    >
      <VideoIdExtractor />
    </ToolPage>
  );
}
