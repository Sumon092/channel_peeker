import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { UrlCleaner } from "./url-cleaner";

const tool = getTool("/url-cleaner");

const SHARE_HELP = "https://support.google.com/youtube/answer/57741";
const PLAYER_PARAMS = "https://developers.google.com/youtube/player_parameters";
const CHANNEL_URLS = "https://support.google.com/youtube/answer/6180214";

export const metadata = pageMetadata({
  title: "YouTube URL Cleaner: Remove si and Tracking From Links",
  description:
    "Strip si=, pp= and feature= from any YouTube link in one paste. The video, playlist and start time are kept. Runs in your browser, free, no signup.",
  path: tool.path,
});

/** The worked example. Output checked against the widget's own clean() logic on November 30, 2026. */
const EXAMPLE_IN = "https://youtu.be/dQw4w9WgXcQ?si=AbC123xyz&t=43";
const EXAMPLE_FULL = "https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=43";
const EXAMPLE_SHORT = "https://youtu.be/dQw4w9WgXcQ?t=43";

/** What the cleaner does with each part of the query string. Mirrors KEEP in url-cleaner.tsx. */
const PARAM_ROWS: [string, string, string][] = [
  ["v", "Kept", "The video ID. This is the only part a video link needs."],
  ["list", "Kept", "The playlist the video is playing in. Dropped only if the value doesn't look like a playlist ID."],
  ["t", "Kept", "The start time. The value is copied over unchanged."],
  ["start", "Turned into t", "The start time used by embed links, in seconds."],
  ["si", "Removed", "Added to links copied from the Share button. YouTube doesn't document it."],
  ["feature, pp, ab_channel", "Removed", "Extras that YouTube doesn't document. The video opens without them."],
  ["index", "Removed", "The position in the playlist. The link still opens the same video in the same playlist."],
  ["utm_source, fbclid and anything else", "Removed", "Campaign and click tags added by other sites and apps."],
];

/** Link shapes the parser accepts and what comes back. VIDEO_ID and PLAYLIST_ID are stand-ins for real IDs. */
const SHAPE_ROWS: [string, string][] = [
  ["youtu.be/VIDEO_ID?si=...", "youtube.com/watch?v=VIDEO_ID, plus the youtu.be short link"],
  ["youtube.com/watch?v=VIDEO_ID&list=PLAYLIST_ID&index=4", "youtube.com/watch?v=VIDEO_ID&list=PLAYLIST_ID. The short link has the video only."],
  ["youtube.com/shorts/VIDEO_ID?feature=share", "youtube.com/watch?v=VIDEO_ID. The Short becomes a normal watch link."],
  ["youtube.com/live/VIDEO_ID?si=...", "youtube.com/watch?v=VIDEO_ID"],
  ["youtube.com/embed/VIDEO_ID?start=90&rel=0", "youtube.com/watch?v=VIDEO_ID&t=90"],
  ["music.youtube.com/watch?v=VIDEO_ID&si=...", "youtube.com/watch?v=VIDEO_ID. It opens on YouTube, not YouTube Music."],
  ["youtube.com/playlist?list=PLAYLIST_ID&si=...", "youtube.com/playlist?list=PLAYLIST_ID"],
  ["youtube.com/@handle/videos?si=...", "youtube.com/@handle. The tab is dropped too."],
  ["youtube.com/channel/UC...?si=...", "youtube.com/channel/UC..."],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      dataBadge="Runs in your browser"
      heading="YouTube URL Cleaner"
      intro="Paste a YouTube link and get it back without si= and the other extras. The video, the playlist and the start time stay. Everything else goes."
      updated="November 30, 2026"
      afterTool={
        <p>
          Copy a link with YouTube&apos;s Share button and it comes with <code>?si=</code> and a string of letters on the end. Links picked
          up elsewhere can carry <code>feature=</code>, <code>pp=</code> or a campaign tag from another site. None of that is needed to
          open the video. This tool rebuilds the link from the parts that matter and shows you exactly what it took out.
        </p>
      }
      howTo={[
        <>
          <strong>Paste the link.</strong> A video, Short, live stream, embed, playlist or channel link from youtube.com or youtu.be. It has
          to be a link. A bare video ID or @handle on its own does nothing here.
        </>,
        <>
          <strong>Read the result.</strong> It appears as you type, with no button to press. You get a clean full link, and for videos a
          clean youtu.be short link as well.
        </>,
        <>
          <strong>Check what was removed.</strong> The line under the links names every parameter that was dropped, or tells you the link
          was already clean.
        </>,
        <>
          <strong>Copy the one you want.</strong> Each link has its own Copy button. Need a different start time? Use the{" "}
          <Link href="/timestamp-link-generator" className="font-medium text-accent-strong underline">
            Timestamp Link Generator
          </Link>
          .
        </>,
      ]}
      howToTip="On a phone, use Share and then Copy link in the YouTube app, and paste the result here. That copied link is the kind that carries si=."
      resultSection={{
        eyebrow: "A worked example",
        title: "What you'll see in the result",
        content: (
          <>
            <p>
              Paste this link, a share link for Rick Astley&apos;s &quot;Never Gonna Give You Up&quot; that starts 43 seconds in. The{" "}
              <code>si</code> value is made up, so you can try it yourself:
            </p>
            <p>
              <code className="break-all">{EXAMPLE_IN}</code>
            </p>
            <p>The tool shows three things:</p>
            <ul>
              <li>
                <strong>Clean link:</strong> <code className="break-all">{EXAMPLE_FULL}</code>
              </li>
              <li>
                <strong>Clean short link:</strong> <code className="break-all">{EXAMPLE_SHORT}</code>
              </li>
              <li>
                <strong>Removed:</strong> <code>si=</code>
              </li>
            </ul>
            <p>
              Both links open the same video at the same second. The full link is the address YouTube itself treats as the video&apos;s main
              one. The short link is easier to fit in a message or a slide. Pick either.
            </p>
            <p>
              Paste a link that has nothing extra on it and the last line tells you it was already clean. Paste something that isn&apos;t a
              YouTube link and you get a short error instead of a result.
            </p>
          </>
        ),
      }}
      meaningHeading="What the cleaner keeps and what it removes"
      meaning={
        <>
          <p>
            The tool doesn&apos;t work from a list of known trackers. It does the opposite: it keeps a short list of parts that decide what
            plays, and drops every other parameter, whatever it is called. So a new extra that YouTube adds next month is removed too.
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">Parameter</th>
                <th scope="col">What happens</th>
                <th scope="col">Notes</th>
              </tr>
            </thead>
            <tbody>
              {PARAM_ROWS.map(([param, action, note]) => (
                <tr key={param}>
                  <th scope="row" className="font-mono font-normal">
                    {param}
                  </th>
                  <td>{action}</td>
                  <td>{note}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>What si= actually is</h3>
          <p>
            Here we have to be honest: nobody outside YouTube knows for sure. We could not find <code>si</code> explained anywhere in YouTube
            Help or in its developer documentation. What you can see for yourself is this. It shows up on links copied from the Share
            button. Its value is a string of letters and digits. And the link opens the same video with or without it.
          </p>
          <p>
            Many pages state as fact that <code>si</code> identifies your account, or say exactly what <code>pp</code> or{" "}
            <code>ab_channel</code> record. Those are guesses. A value attached to a link you copied could be used to connect that link to
            the moment it was shared, and that is reason enough for many people to remove it. But we won&apos;t tell you what YouTube does
            with it, because YouTube hasn&apos;t said.
          </p>

          <h3>Full link or short link</h3>
          <p>
            They go to the same place. YouTube&apos;s own watch page names the <code>youtube.com/watch?v=</code> address as its canonical
            link and the <code>youtu.be</code> address as its short link. You can check this in the page source of any video. One
            difference in this tool: the short link carries the video and the start time only. If the playlist matters, copy the full link.
          </p>

          <h3>Start times</h3>
          <p>
            A start time is part of what you meant to share, so it is kept. YouTube&apos;s{" "}
            <a href={SHARE_HELP} target="_blank" rel="noopener noreferrer">
              help page on sharing
            </a>{" "}
            describes the &quot;Start at&quot; box, which adds the time to the link before you copy it. Embed links use <code>start=</code>{" "}
            instead, which YouTube&apos;s{" "}
            <a href={PLAYER_PARAMS} target="_blank" rel="noopener noreferrer">
              player parameter list
            </a>{" "}
            defines as a number of seconds from the beginning of the video. The cleaner rewrites it as <code>t=</code> so it works in a
            watch link.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Supported links",
          title: "Every kind of YouTube link it can clean",
          content: (
            <>
              <p>
                Whatever shape goes in, a standard link comes out. That is useful by itself: mobile links, embed links and YouTube Music
                links all turn into the same plain address.
              </p>
              <table>
                <thead>
                  <tr>
                    <th scope="col">You paste</th>
                    <th scope="col">You get</th>
                  </tr>
                </thead>
                <tbody>
                  {SHAPE_ROWS.map(([input, output]) => (
                    <tr key={input}>
                      <th scope="row" className="break-all font-mono text-sm font-normal">
                        {input}
                      </th>
                      <td className="break-words">{output}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>
                In the table, VIDEO_ID stands for a real 11-character video ID and PLAYLIST_ID for a real playlist ID. Links with or without{" "}
                <code>https://</code> and <code>www.</code> work, and so do <code>m.youtube.com</code> links from a phone browser.
              </p>
              <p>
                Want to keep a Short as a Shorts link? The{" "}
                <Link href="/shorts-link-converter" className="font-medium text-accent-strong underline">
                  Shorts Link Converter
                </Link>{" "}
                switches between the two forms.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Without a tool",
          title: "How to remove si from a YouTube link by hand",
          content: (
            <>
              <p>For one link, you can do it yourself. A link&apos;s extras all sit after the question mark.</p>
              <ul>
                <li>
                  <strong>A short link with only si.</strong> Delete the question mark and everything after it.{" "}
                  <code>youtu.be/dQw4w9WgXcQ?si=AbC123xyz</code> becomes <code>youtu.be/dQw4w9WgXcQ</code>.
                </li>
                <li>
                  <strong>A short link with a start time.</strong> Don&apos;t delete everything, or the time goes too. Remove only the{" "}
                  <code>si</code> part and make sure the first thing after the video ID begins with a question mark:{" "}
                  <code>youtu.be/dQw4w9WgXcQ?t=43</code>.
                </li>
                <li>
                  <strong>A watch link.</strong> Keep <code>watch?v=</code> and the 11 characters after it. Keep <code>list=</code> and{" "}
                  <code>t=</code> if you want the playlist and the start time. Delete the other pieces, each of which begins with an{" "}
                  <code>&amp;</code>.
                </li>
              </ul>
              <p>
                The usual mistakes are cutting off the start time along with <code>si</code>, and leaving a stray <code>&amp;</code> or{" "}
                <code>?</code> at the end. The tool avoids both because it builds a new link instead of trimming the old one.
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
                <strong>It doesn&apos;t make you anonymous.</strong> It removes values from the link and nothing more. YouTube still knows
                who is watching when a signed-in person opens the clean link.
              </li>
              <li>
                <strong>It doesn&apos;t check the video.</strong> No request is sent to YouTube, so a link to a deleted or private video
                gets cleaned like any other. To look a video up, use the{" "}
                <Link href="/video-analyzer" className="font-medium text-accent-strong underline">
                  Video Analyzer
                </Link>
                .
              </li>
              <li>
                <strong>One link at a time.</strong> There is no bulk mode and no file export.
              </li>
              <li>
                <strong>Some link types aren&apos;t recognized.</strong> Old <code>/c/</code> and <code>/user/</code> channel links, clip
                links, post links, search result links and <code>youtube.com/redirect</code> links from video descriptions all return an
                error. YouTube lists the{" "}
                <a href={CHANNEL_URLS} target="_blank" rel="noopener noreferrer">
                  channel URL types
                </a>{" "}
                on its help site. This tool handles the handle and channel ID forms.
              </li>
              <li>
                <strong>A start time written after a # is lost.</strong> Only <code>t=</code> and <code>start=</code> in the normal part
                of the link are read.
              </li>
              <li>
                <strong>YouTube links only.</strong> Links from other sites are rejected, even when they carry the same kind of tags.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "What is si in a YouTube link?",
          a: "It's a parameter that appears on links copied from YouTube's Share button, followed by a string of letters and digits. YouTube hasn't published what it is for. The link opens the same video without it, which is why it's safe to remove.",
        },
        {
          q: "How do I remove si from a YouTube link?",
          a: "Paste the link into the tool above and copy the clean version. By hand, delete ?si= and the value after it. If the link also has a start time, keep the t= part and make sure it follows a question mark.",
        },
        {
          q: "Will the clean link still work?",
          a: "Yes. The clean link is built from the video ID, which is the only thing a video link needs. A playlist and a start time are carried over when the original had them.",
        },
        {
          q: "Does the cleaner keep my timestamp?",
          a: "Yes. A t= value is copied to both the full link and the short link exactly as it was written. A start= value from an embed link is turned into t=.",
        },
        {
          q: "Does it keep the playlist?",
          a: "The full clean link keeps list= so the video still opens inside its playlist. The playlist position (index=) is removed, and the youtu.be short link has the video only.",
        },
        {
          q: "Does it work with YouTube Shorts links?",
          a: "Yes, with one thing to know: the result is a normal watch link, not a Shorts link. It plays the same video in the standard player. Use the Shorts Link Converter if you need the Shorts form.",
          link: { text: "Shorts Link Converter", href: "/shorts-link-converter" },
        },
        {
          q: "Is a youtu.be link the same as a youtube.com link?",
          a: "Yes. The youtu.be address belongs to YouTube, and its watch pages list it as the short link for the video. Both forms open the same video.",
        },
        {
          q: "Does removing si stop YouTube from tracking me?",
          a: "No. It only takes that value out of the link you share. YouTube can still see who watches a video when they are signed in. Treat this as tidying a link, not as a privacy shield.",
        },
        {
          q: "Does removing si affect the creator?",
          a: "The video and the view are the same either way. YouTube doesn't say what si feeds into, so we can't tell you whether the visit is labelled differently in the creator's analytics.",
        },
        {
          q: "Can I clean several links at once?",
          a: "No. The tool takes one link at a time. Paste the next link over the first and the result updates straight away.",
        },
        {
          q: "Why does it say it couldn't recognize my link?",
          a: "The link isn't a type the tool reads. That covers links from other sites, old /c/ and /user/ channel links, clips, posts, search pages and youtube.com/redirect links. Paste a video, Short, live, embed, playlist, @handle or channel ID link.",
        },
        {
          q: "Do you store the links I paste?",
          a: "No. The cleaning is done by code running in your browser. What you paste isn't sent to our servers or to YouTube.",
        },
      ]}
      related={["/video-id-extractor", "/timestamp-link-generator", "/shorts-link-converter"]}
    >
      <UrlCleaner />
    </ToolPage>
  );
}
