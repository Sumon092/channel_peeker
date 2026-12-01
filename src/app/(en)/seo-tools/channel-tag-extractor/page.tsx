import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { ChannelTagExtractor } from "./channel-tag-extractor";

const tool = getTool("/seo-tools/channel-tag-extractor");

const API_DOCS = "https://developers.google.com/youtube/v3/docs/channels";
const SETTINGS_HELP = "https://support.google.com/youtube/answer/2976814";
const TAGS_HELP = "https://support.google.com/youtube/answer/146402";

export const metadata = pageMetadata({
  title: "YouTube Channel Tag Extractor: See Channel Keywords",
  description:
    "See the channel keywords any YouTube channel has set, read from the official YouTube API. Paste a @handle, channel link or video link. Free, no signup.",
  path: tool.path,
});

/** What each kind of input does. Matches parseYouTubeInput(input, "channel") and getChannel(). */
const INPUT_ROWS: [string, string][] = [
  ["@handle, with or without the @", "Works. Example: @veritasium or veritasium."],
  ["Handle link (youtube.com/@name)", "Works."],
  ["Channel ID (starts with UC) or a /channel/ link", "Works."],
  ["Old /user/ link", "Works."],
  ["Link to any video, Short or live stream", "Works. We look up the video and read the keywords of the channel that posted it."],
  ["Old /c/ link or youtube.com/name link", "Doesn't work. The YouTube API has no way to look these up, so paste the @handle or a video link."],
  ["Playlist link", "Doesn't work. Paste a video from the playlist instead."],
  ["A bare 11-character video ID", "Read as a handle, not a video. Paste the full video link instead."],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="YouTube Channel Tag Extractor"
      intro="See the channel keywords any YouTube channel has set for itself. Paste a @handle, a channel link or a link to one of its videos, and get the full list, ready to copy."
      updated="December 1, 2026"
      afterTool={
        <p>
          Every YouTube channel has a keywords field in its settings. The owner can fill it with words and phrases about the channel, or
          leave it blank. People call these channel tags or channel keywords. They describe the whole channel, not one video, and you
          won&apos;t see them on the channel page. This tool reads that field through YouTube&apos;s official Data API and shows each
          keyword on its own.
        </p>
      }
      howTo={[
        <>
          <strong>Paste the channel.</strong> A @handle, a channel link, a channel ID or a link to any video from the channel all work. Or
          press one of the example buttons.
        </>,
        <>
          <strong>Press Extract tags.</strong> We find the channel, then read its keywords field from the YouTube Data API.
        </>,
        <>
          <strong>Read and copy.</strong> Each keyword appears as its own chip, with the total count next to the channel name. Copy all
          tags puts the whole list on your clipboard, separated by commas.
        </>,
      ]}
      howToTip="Only know a video from the channel? Paste the video link. The tool works out which channel posted it."
      resultSection={{
        eyebrow: "A worked example",
        title: "What a result looks like",
        content: (
          <>
            <p>On December 1, 2026, the keywords field of Veritasium, the science channel, held this exact text:</p>
            <p>
              <code>
                &quot;science videos&quot; science &quot;science education&quot; &quot;science literacy&quot; veritasium misconceptions
                physics education astronomy chemistry biology teaching learning math &quot;united states&quot; finance
              </code>
            </p>
            <p>The tool turns that into 16 separate channel tags:</p>
            <ul>
              <li>
                <strong>Phrases in quotes stay together.</strong> &quot;science videos&quot;, &quot;science education&quot;, &quot;science
                literacy&quot; and &quot;united states&quot; each count as one tag.
              </li>
              <li>
                <strong>Everything else splits at the spaces.</strong> physics, chemistry, biology and the rest each become their own tag.
              </li>
              <li>
                <strong>Nothing is added, removed or reordered.</strong> You see the keywords in the order they are stored, with the same
                capital letters.
              </li>
            </ul>
            <p>
              The result card also shows the channel&apos;s picture, name and @handle, plus the time the data was fetched. Press the
              @veritasium example button to see the list as it stands today. The owner can change it at any time, so it may not match the
              one above.
            </p>
            <p>
              A second example shows why the quotes matter. On the same day, Marques Brownlee&apos;s channel (@mkbhd) had{" "}
              <code>MKBHD MarquesBrownlee Marques Brownlee</code> in its keywords field. With no quotes around his full name, it reads as 4
              tags: MKBHD, MarquesBrownlee, Marques and Brownlee. Written as <code>&quot;Marques Brownlee&quot;</code>, the name would have
              been one tag.
            </p>
          </>
        ),
      }}
      meaningHeading="What channel tags are, and what they aren't"
      meaning={
        <>
          <p>
            Channel tags live in one setting. In YouTube Studio it sits under Settings, then Channel, then Basic info, and{" "}
            <a href={SETTINGS_HELP} target="_blank" rel="noopener noreferrer">
              YouTube Help
            </a>{" "}
            describes it in a single line: it lets you add keywords related to your channel. Whatever the owner types is saved as one piece
            of text.
          </p>
          <p>
            YouTube&apos;s{" "}
            <a href={API_DOCS} target="_blank" rel="noopener noreferrer">
              API documentation
            </a>{" "}
            adds the details. The value is &quot;a space-separated list of strings&quot;. It can be cut short if it goes over 500
            characters or contains unescaped quotation marks, and the 500 characters are a limit on all the keywords together, not on each
            one. In the data we&apos;ve seen, multi-word phrases are wrapped in double quotes, as in the examples above.
          </p>

          <h3>Channel tags versus video tags</h3>
          <table>
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">Property</span>
                </th>
                <th scope="col">Channel tags</th>
                <th scope="col">Video tags</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" className="font-normal">
                  What they describe
                </th>
                <td>The whole channel</td>
                <td>One video</td>
              </tr>
              <tr>
                <th scope="row" className="font-normal">
                  Where the owner sets them
                </th>
                <td>Studio channel settings, once</td>
                <td>Each video&apos;s details</td>
              </tr>
              <tr>
                <th scope="row" className="font-normal">
                  Where the API keeps them
                </th>
                <td>brandingSettings.channel.keywords on the channel</td>
                <td>snippet.tags on each video</td>
              </tr>
              <tr>
                <th scope="row" className="font-normal">
                  Tool to read them
                </th>
                <td>This one</td>
                <td>
                  <Link href="/seo-tools/tag-extractor" className="font-medium text-accent-strong underline">
                    Tag Extractor
                  </Link>
                </td>
              </tr>
            </tbody>
          </table>
          <p>
            This tool reads only the channel&apos;s own keywords field. It doesn&apos;t collect tags from the channel&apos;s videos. To see
            those, paste a video into the Tag Extractor.
          </p>

          <h3>Do channel tags help a channel rank?</h3>
          <p>
            YouTube doesn&apos;t say. Its help pages explain how to set channel keywords but not how, or how much, search and
            recommendations use them. Any page that gives them a precise weight is guessing. YouTube is clearer about video tags: its{" "}
            <a href={TAGS_HELP} target="_blank" rel="noopener noreferrer">
              help page on tags
            </a>{" "}
            says a video&apos;s title, thumbnail and description matter more for discovery, and that tags play a minimal role, mostly
            helping when a topic is often misspelled. That statement is about video tags, so don&apos;t read it as a rule for channel
            keywords either. The safe view: keep the field accurate, and put your real effort into titles, thumbnails and descriptions.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Inputs",
          title: "What you can paste",
          content: (
            <>
              <p>The tool checks the input in your browser first and tells you straight away if it can&apos;t use it.</p>
              <table>
                <thead>
                  <tr>
                    <th scope="col">You paste</th>
                    <th scope="col">What happens</th>
                  </tr>
                </thead>
                <tbody>
                  {INPUT_ROWS.map(([input, result]) => (
                    <tr key={input}>
                      <th scope="row" className="font-normal">
                        {input}
                      </th>
                      <td>{result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>
                Need the channel ID itself? The{" "}
                <Link href="/channel-id-finder" className="font-medium text-accent-strong underline">
                  Channel ID Finder
                </Link>{" "}
                turns a handle or video link into one.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Without a tool",
          title: "How to find a channel's keywords on YouTube itself",
          content: (
            <>
              <p>
                YouTube doesn&apos;t show channel keywords on the page, but they are in the page&apos;s source code. This is what worked
                when we checked on December 1, 2026. YouTube doesn&apos;t document it, so it may change.
              </p>
              <ul>
                <li>Open the channel&apos;s main page on a computer.</li>
                <li>Press Ctrl+U (Cmd+Option+U on a Mac) to view the page source.</li>
                <li>
                  Search for <code>&quot;keywords&quot;:</code> with the quote marks. The text after it is the full keywords field, with a
                  backslash in front of each quote mark.
                </li>
              </ul>
              <p>
                You may also find a <code>meta name=&quot;keywords&quot;</code> line near the top. For Veritasium, that line stopped at 160
                characters and ended in three dots, so don&apos;t rely on it for long lists. The method doesn&apos;t work in the mobile app,
                and you have to split the phrases yourself.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Using what you find",
          title: "How to use another channel's keywords for your own",
          content: (
            <>
              <p>Looking at what similar channels wrote is a quick way to see how a niche describes itself. Some care is needed:</p>
              <ul>
                <li>
                  <strong>Look at several channels, not one.</strong> Words that show up on three or four channels in your niche tell you
                  more than one channel&apos;s list.
                </li>
                <li>
                  <strong>Drop names.</strong> A creator&apos;s name, handle or show title describes their channel, not yours. In the
                  Veritasium list, &quot;veritasium&quot; is the one word nobody else should copy.
                </li>
                <li>
                  <strong>Only keep what&apos;s true.</strong> If you never make videos about finance, leave &quot;finance&quot; out,
                  however popular it is.
                </li>
                <li>
                  <strong>Quote your phrases.</strong> As the MKBHD example shows, a name or phrase without quotes is stored as separate
                  words.
                </li>
                <li>
                  <strong>Stay under 500 characters in total.</strong> That is the limit in YouTube&apos;s API documentation. This tool
                  doesn&apos;t count characters for you, but the{" "}
                  <Link href="/seo-tools/tag-generator" className="font-medium text-accent-strong underline">
                    Tag Generator
                  </Link>{" "}
                  keeps a list under 500 characters.
                </li>
              </ul>
              <p>
                To add keywords to your own channel, sign in to YouTube Studio, choose Settings from the left menu, then Channel, fill in
                Keywords under Basic info and click Save. These steps come from YouTube&apos;s help page on channel settings.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Know the limits",
          title: "What this tool can't tell you",
          content: (
            <ul>
              <li>
                <strong>Video tags.</strong> It reads the channel&apos;s keywords field only. Use the Tag Extractor for the tags on a video.
              </li>
              <li>
                <strong>Whether the keywords work.</strong> It shows what the owner wrote, not search volume, rankings or traffic.
              </li>
              <li>
                <strong>Past versions.</strong> YouTube only returns the current value, so there&apos;s no history of changes.
              </li>
              <li>
                <strong>Text YouTube cut off.</strong> If the stored value was trimmed for going over 500 characters or for stray quote
                marks, the tool shows what&apos;s left.
              </li>
              <li>
                <strong>Brand-new edits.</strong> We keep a channel&apos;s keywords for up to 12 hours, so a change the owner just made may
                take that long to show.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "How do I see another channel's tags?",
          a: "Paste its @handle, channel link or a link to one of its videos into the tool above and press Extract tags. You'll see every keyword the owner saved in the channel's settings, split into separate tags.",
        },
        {
          q: "Are channel tags and channel keywords the same thing?",
          a: "Yes. YouTube Studio and the YouTube API call the setting keywords. Many creators and tools call the same field channel tags.",
        },
        {
          q: "Does this tool show the tags from the channel's videos?",
          a: "No. It reads only the channel's own keywords field. Video tags are set on each video separately. Paste a video link into the Tag Extractor to see those.",
          link: { text: "Tag Extractor", href: "/seo-tools/tag-extractor" },
        },
        {
          q: "Why does a channel show no tags?",
          a: "Its keywords field is empty: the owner never filled it in, or cleared it. The tool shows a message saying the channel hasn't set any channel keywords. It doesn't mean the lookup failed.",
        },
        {
          q: "Do channel keywords help my channel rank?",
          a: "YouTube doesn't say how much, or how, it uses them. Its help pages only explain how to set them. Keep yours accurate, but don't expect them to make up for weak titles, thumbnails or descriptions.",
        },
        {
          q: "How many channel keywords can I add?",
          a: "YouTube's API documentation gives a limit of 500 characters for all keywords combined, not a number of keywords. Text over the limit can be cut off.",
          link: { text: "YouTube's API documentation", href: API_DOCS },
        },
        {
          q: "Where do I set the keywords for my channel?",
          a: "In YouTube Studio, choose Settings from the left menu, then Channel. The Keywords box is under Basic info. Click Save when you're done.",
          link: { text: "choose Settings from the left menu, then Channel", href: SETTINGS_HELP },
        },
        {
          q: "Why did a two-word name turn into two tags?",
          a: "The field is a list separated by spaces. A phrase is kept together only when it's wrapped in double quotes. Without them, each word is a separate keyword, which is exactly how the tool shows it.",
        },
        {
          q: "Can I paste a video link instead of the channel?",
          a: "Yes. Paste a link to any video, Short or live stream and the tool reads the keywords of the channel that posted it. A bare 11-character video ID won't work here, so use the full link.",
        },
        {
          q: "Why won't my /c/ link work?",
          a: "The YouTube API has no way to look up old /c/ custom URLs or youtube.com/name links. Paste the channel's @handle or a link to one of its videos instead.",
        },
        {
          q: "How current is the list?",
          a: "We keep a channel's keywords for up to 12 hours, then read them from YouTube again. If the owner edited them in the last few hours, you may still see the earlier list.",
        },
        {
          q: "Can I copy the keywords?",
          a: "Yes. Copy all tags puts the full list on your clipboard, with a comma and a space between each tag.",
        },
        {
          q: "Is it free? Is there a limit?",
          a: "It's free and you don't need an account. Each visitor can make 30 tool runs an hour, shared across all our tools.",
        },
      ]}
      related={["/seo-tools/tag-extractor", "/seo-tools/tag-generator", "/channel-analyzer"]}
    >
      <ChannelTagExtractor />
    </ToolPage>
  );
}
