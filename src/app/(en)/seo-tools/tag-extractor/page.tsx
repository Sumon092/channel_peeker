import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { TagExtractor } from "./tag-extractor";

const tool = getTool("/seo-tools/tag-extractor");

const TAGS_HELP = "https://support.google.com/youtube/answer/146402";
const HASHTAG_HELP = "https://support.google.com/youtube/answer/6390658";
const API_TAGS = "https://developers.google.com/youtube/v3/docs/videos#snippet.tags";

const linkClass = "font-medium text-accent-strong underline";

/** The 27 tags of "Never Gonna Give You Up", as listed in the video's public metadata on December 1, 2026. */
const RICK_TAGS =
  "rick astley, Never Gonna Give You Up, nggyu, never gonna give you up lyrics, rick rolled, Rick Roll, rick astley official, rickrolled, Fortnite song, Fortnite event, Fortnite dance, fortnite never gonna give you up, rick roll, rickrolling, rick rolling, never gonna give you up, 80s music, rick astley new, animated video, rickroll, meme songs, never gonna give u up lyrics, Rick Astley 2022, never gonna let you down, animated, rick rolls 2022, never gonna give you up karaoke";

/** Tags and hashtags compared. Each row rests on the YouTube Help and API pages linked in the copy. */
const COMPARE_ROWS: [string, string, string][] = [
  ["Where the uploader types it", "A separate tags field in YouTube Studio", "In the title or the description, after a # sign"],
  ["Seen by viewers", "Not on the watch page", "Yes, as clickable links"],
  ["Can contain spaces", "Yes", "No, words are joined together"],
  ["Limit", "500 characters for the whole list", "Over 60 and YouTube ignores all of them"],
  ["What YouTube says it does", "Helps mainly with misspellings", "Links to a page of videos with the same hashtag"],
];

export const metadata = pageMetadata({
  title: "YouTube Tag Extractor: View Any Video's Tags and Hashtags",
  description:
    "Paste a YouTube link to see the hidden tags and the hashtags of any public video or Short, then copy them in one click. Free, no signup, no extension.",
  path: tool.path,
});

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="YouTube Tag Extractor"
      intro="See the tags any YouTube video was published with, plus the hashtags in its title and description. Paste a video, Shorts or live stream link and copy what you need."
      updated="December 1, 2026"
      afterTool={
        <p>
          Tags are keywords an uploader types into a separate field when publishing. You won&apos;t see them anywhere on the watch page,
          but YouTube includes them in each video&apos;s public data. This tool asks YouTube&apos;s official Data API for that data and
          shows the tags in the spelling and capitals the uploader used, next to every hashtag it finds in the title and description.
        </p>
      }
      howTo={[
        <>
          <strong>Copy the video link.</strong> A watch link, a youtu.be link, a Shorts, live or embed link, or just the 11-character video
          ID. A link that also carries a playlist works too; the tool reads the video.
        </>,
        <>
          <strong>Paste it and press Extract tags.</strong> You get the video&apos;s thumbnail, title and channel, then its tags with a
          count, then its hashtags if it has any.
        </>,
        <>
          <strong>Copy the results.</strong> Copy all tags gives you the list separated by commas, ready for a notes file or a spreadsheet.
          Copy hashtags gives you the hashtags separated by spaces.
        </>,
        <>
          <strong>Write your own set.</strong> Keep only the words that describe your video, then check your title with the{" "}
          <Link href="/seo-tools/title-checker" className={linkClass}>
            Title Checker
          </Link>
          .
        </>,
      ]}
      howToTip="In the YouTube app, tap Share under the video, then Copy link, and paste it here. Shorts work the same way."
      resultSection={{
        eyebrow: "A worked example",
        title: "What a result looks like",
        content: (
          <>
            <p>
              Press the example under the tool and it loads Rick Astley&apos;s &quot;Never Gonna Give You Up&quot;. When we checked the
              video&apos;s public metadata on December 1, 2026, this is what it held:
            </p>
            <ul>
              <li>
                <strong>Tags (27):</strong> {RICK_TAGS}.
              </li>
              <li>
                <strong>Hashtags (5):</strong> #RickAstleyNever, #RickAstley, #NeverGonnaGiveYouUp, #WheneverYouNeedSomebody and
                #OfficialMusicVideo. The first one sits near the top of the description, the other four on its last line.
              </li>
            </ul>
            <p>A few things are worth noticing in that list, because you&apos;ll see them on many videos:</p>
            <ul>
              <li>
                <strong>Near duplicates are kept.</strong> &quot;Rick Roll&quot; and &quot;rick roll&quot; are both there. The tool
                doesn&apos;t merge, sort or tidy anything, so you see the list as YouTube returns it.
              </li>
              <li>
                <strong>Misspellings are deliberate.</strong> &quot;never gonna give u up lyrics&quot; and &quot;nggyu&quot; cover the ways
                people really type the song&apos;s name. That&apos;s the one use YouTube itself recommends tags for.
              </li>
              <li>
                <strong>Old tags stay until someone removes them.</strong> &quot;Rick Astley 2022&quot; and the Fortnite tags point to a
                moment in time. Tags can be edited after upload, so what you see is the current list, not necessarily the one the video
                was published with.
              </li>
              <li>
                <strong>The list is almost full.</strong> Counted the way YouTube&apos;s API documentation describes (commas count, and a tag
                with a space counts as if it had quotation marks around it), these 27 tags use 495 of the 500 characters allowed.
              </li>
            </ul>
          </>
        ),
      }}
      meaningHeading="What tags and hashtags are, and how much they matter"
      meaning={
        <>
          <p>
            <strong>Tags</strong> are optional keywords stored with a video. YouTube&apos;s{" "}
            <a href={TAGS_HELP} target="_blank" rel="noopener noreferrer" className={linkClass}>
              help page on tags
            </a>{" "}
            is direct about their weight: &quot;Tags can be useful if the content of your video is commonly misspelled. Otherwise, tags play a
            minimal role in your video&apos;s discovery.&quot; The same page says: &quot;Your video’s title, thumbnail, and description are
            more important pieces of metadata for your video’s discovery.&quot;
          </p>
          <p>
            So an extractor is a research tool, not a ranking shortcut. What a tag list does show you is how another creator describes the
            same topic: the phrases they expect people to search, the spellings they cover and the names they attach. Use that to choose the
            words in your own title and description, the fields YouTube calls more important.
          </p>
          <p>
            <strong>Hashtags</strong> work differently. They live in the title and description, viewers can see and click them, and each
            one links to a page of other videos using the same hashtag. YouTube&apos;s{" "}
            <a href={HASHTAG_HELP} target="_blank" rel="noopener noreferrer" className={linkClass}>
              hashtag help page
            </a>{" "}
            says that of the hashtags in a description, &quot;up to three hashtags that are considered most engaging will appear by your
            video title&quot;. It doesn&apos;t say they are simply the first three, so the order in this tool&apos;s list doesn&apos;t tell
            you which ones YouTube shows there.
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">
                  <span className="sr-only">Compared</span>
                </th>
                <th scope="col">Tags</th>
                <th scope="col">Hashtags</th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map(([row, tags, hashtags]) => (
                <tr key={row}>
                  <th scope="row" className="font-normal">
                    {row}
                  </th>
                  <td>{tags}</td>
                  <td>{hashtags}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>How the 500-character limit is counted</h3>
          <p>
            YouTube&apos;s{" "}
            <a href={API_TAGS} target="_blank" rel="noopener noreferrer" className={linkClass}>
              API documentation
            </a>{" "}
            says the tag list &quot;has a maximum length of 500 characters&quot;, and it explains two rules that make the count larger than
            it looks. The commas between tags count. And a tag that contains a space is treated as if it were wrapped in quotation marks, so
            those two marks count as well. In YouTube&apos;s own example, Foo-Baz is seven characters but Foo Baz is nine. That&apos;s why
            a list of short phrases fills up sooner than you&apos;d expect.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Without a tool",
          title: "How to see a video's tags on YouTube itself",
          content: (
            <>
              <p>
                <strong>For your own videos,</strong> YouTube Studio shows them. The tags help page says to sign in to Studio, choose Content
                in the left menu, select the video and click Show more. The tags field is there, and you can edit it. YouTube also says you
                can edit tags in the YouTube app on your phone.
              </p>
              <p>
                <strong>For someone else&apos;s video,</strong> there&apos;s no button for it. On a computer you can open the video, press
                Ctrl+U (Cmd+Option+U on a Mac) to view the page source, and search for <code>keywords</code>. When we tried it on December 1,
                2026, the source of &quot;Never Gonna Give You Up&quot; held the same 27 tags, separated by commas. It works, but the page
                source is very long, it doesn&apos;t work in the mobile app, and YouTube doesn&apos;t document it, so it could change at any
                time. This tool reads the tags from YouTube&apos;s documented API instead.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Using what you find",
          title: "How to use another video's tags without wasting your time",
          content: (
            <ul>
              <li>
                <strong>Compare several videos, not one.</strong> Check three or four videos on your topic. A phrase that appears on most of
                them is a phrase creators in that niche agree people search for. A phrase on one video may only be that channel&apos;s habit.
              </li>
              <li>
                <strong>Drop other people&apos;s names.</strong> Channel names, series names and the creator&apos;s own name describe their
                video, not yours. Putting them on your video doesn&apos;t make it theirs.
              </li>
              <li>
                <strong>Keep the misspellings that apply to you.</strong> If your topic has a name people often get wrong, that&apos;s the
                case YouTube says tags help with.
              </li>
              <li>
                <strong>Move the best phrases into your title and description.</strong> Those are the fields YouTube calls more important.
                Our{" "}
                <Link href="/keyword-tools/keyword-research" className={linkClass}>
                  Keyword Research
                </Link>{" "}
                tool shows what people type into YouTube search around a phrase.
              </li>
              <li>
                <strong>Don&apos;t paste tags into your description.</strong> The tags help page warns: &quot;Adding excessive tags to your
                video description is against our policies on spam, deceptive practices, and scams.&quot; Tags belong in the tags field.
              </li>
              <li>
                <strong>Watch the hashtag count.</strong> YouTube&apos;s hashtag page says: &quot;If a video or playlist has more than 60
                hashtags, we&apos;ll ignore each hashtag on that content.&quot; It also warns against hashtags that aren&apos;t directly
                related to the video.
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
                <strong>Whether the tags helped the video.</strong> A popular video with many tags doesn&apos;t show that the tags made it
                popular. Nobody outside YouTube can measure that.
              </li>
              <li>
                <strong>Which hashtags appear by the title.</strong> YouTube picks up to three it considers most engaging. The tool lists
                every hashtag in the order it appears.
              </li>
              <li>
                <strong>How many people search for a tag.</strong> The tool shows no search volume, competition score or character count.
              </li>
              <li>
                <strong>Private and deleted videos.</strong> YouTube returns nothing for them, and the tool tells you it couldn&apos;t find
                the video. Unlisted videos work if you have the link.
              </li>
              <li>
                <strong>Older versions of the list.</strong> YouTube doesn&apos;t publish a history of tag changes, so you only see the
                current tags.
              </li>
              <li>
                <strong>Edits made in the last few hours.</strong> We keep a result for 2 hours if the video is less than a week old and 12
                hours if it&apos;s older, so a brand-new tag edit can take that long to show here.
              </li>
              <li>
                <strong>A channel&apos;s own keywords.</strong> Those are set for the whole channel, not per video. Use the{" "}
                <Link href="/seo-tools/channel-tag-extractor" className={linkClass}>
                  Channel Tag Extractor
                </Link>{" "}
                for them.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "How do I see the tags on a YouTube video?",
          a: "Paste the video's link into the tool above and press Extract tags. You get every tag the video has, with a count and a button to copy them all. YouTube doesn't show tags on the watch page, so for someone else's video you need a tool like this or the page source.",
        },
        {
          q: "Where does this tool get the tags from?",
          a: "From YouTube's official Data API, which returns a video's tags as part of its public data. Nothing is scraped, and you don't need to install an extension or sign in.",
          link: { text: "official Data API", href: API_TAGS },
        },
        {
          q: "Why does the result say a video has no tags?",
          a: "Because the uploader didn't add any. Tags are optional, and since YouTube describes their part in discovery as minimal, plenty of channels leave the field empty. An empty result doesn't mean the link was wrong.",
        },
        {
          q: "Do tags still matter for YouTube SEO?",
          a: "Very little, by YouTube's own account. Its help page says tags can be useful if your video's content is commonly misspelled, and otherwise play a minimal role in discovery. It calls the title, thumbnail and description more important.",
          link: { text: "Its help page", href: TAGS_HELP },
        },
        {
          q: "Is it worth copying another channel's tags?",
          a: "Not as a whole list. Their tags describe their video, and YouTube gives tags little weight anyway. Learn the phrases from them, then write tags, a title and a description that fit your own video.",
        },
        {
          q: "What's the difference between tags and hashtags?",
          a: "Tags go in a separate field and viewers don't see them on the watch page. Hashtags are typed into the title or description with a # sign, viewers can click them, and each links to a page of videos using the same hashtag. The tool shows both, in separate lists.",
        },
        {
          q: "How does the tool find hashtags?",
          a: "It scans the title, then the description, for a # followed by 2 to 100 letters, digits or underscores, in any alphabet. Each hashtag is listed once, in the order it first appears. Because it reads the text as written, a # inside a link in the description can show up too.",
        },
        {
          q: "Is there a limit on how many tags a video can have?",
          a: "There's no fixed number. YouTube's API documentation sets a limit of 500 characters for the whole list, counting the commas between tags and two extra characters for every tag that contains a space.",
          link: { text: "YouTube's API documentation", href: API_TAGS },
        },
        {
          q: "Does it work for Shorts and live streams?",
          a: "Yes. Paste a Shorts link, a live stream link or an embed link and the tool reads the video's tags and hashtags the same way.",
        },
        {
          q: "Can I extract the tags of a private or unlisted video?",
          a: "Unlisted videos work if you have the link. Private and deleted videos don't, because YouTube returns no data for them. You'll see a message that the video couldn't be found.",
        },
        {
          q: "Can I extract tags from a whole channel or playlist?",
          a: "No. Tags belong to a single video, so the tool asks for a video link and turns away channel links. A playlist link works only if it also points to one video. For the keywords a channel sets for itself, use the Channel Tag Extractor.",
          link: { text: "Channel Tag Extractor", href: "/seo-tools/channel-tag-extractor" },
        },
        {
          q: "How do I make tags for my own video?",
          a: "Start from the phrases you found here, then try our Tag Generator. It writes AI suggestions for a tag list under the 500-character limit, which you should edit so every tag fits your video.",
          link: { text: "Tag Generator", href: "/seo-tools/tag-generator" },
        },
        {
          q: "Is it free? Is there a limit?",
          a: "It's free and needs no account. To keep it fast for everyone, each visitor gets 30 tool runs an hour, shared across all our tools.",
        },
      ]}
      related={["/seo-tools/channel-tag-extractor", "/seo-tools/tag-generator", "/seo-tools/hashtag-generator"]}
    >
      <TagExtractor />
    </ToolPage>
  );
}
