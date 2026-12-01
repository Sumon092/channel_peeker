import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { VideoSeoScore } from "./video-seo-score";

const tool = getTool("/seo-tools/video-seo-score");

const SEARCH_HELP = "https://support.google.com/youtube/answer/16090438";
const TAGS_HELP = "https://support.google.com/youtube/answer/146402";
const HASHTAG_HELP = "https://support.google.com/youtube/answer/6390658";
const CHAPTERS_HELP = "https://support.google.com/youtube/answer/9884579";
const LANGUAGE_HELP = "https://support.google.com/youtube/answer/6304325";
const CAPTIONS_HELP = "https://support.google.com/youtube/answer/2734796";
const API_DOCS = "https://developers.google.com/youtube/v3/docs/videos";

/** The nine checks, exactly as scored in src/app/api/tools/video-seo/route.ts. */
const CHECK_ROWS: [string, string, string, string][] = [
  ["Title length", "The title is 70 characters or fewer", "20", "10 if longer"],
  ["Natural casing", "The title is not written entirely in capital letters", "5", "1 if all caps"],
  ["Description depth", "The description is at least 200 characters", "15", "7 if 1 to 199 characters, 0 if empty"],
  ["Chapters / timestamps", "A time such as 0:00 or 12:45 appears anywhere in the description", "10", "3"],
  ["Links in description", "The description contains text starting with http:// or https://", "5", "2"],
  ["Tags", "At least one tag, and the tags joined with commas come to 500 characters or fewer", "10", "4 if no tags, 5 if over 500"],
  ["Hashtags", "1 to 15 hashtags across the title and description", "10", "5 if none, 2 if more than 15"],
  ["Captions", "YouTube's API reports that captions are available", "15", "5"],
  ["Language set", "The video has a spoken language or a title and description language set", "10", "4"],
];

export const metadata = pageMetadata({
  title: "YouTube Video SEO Score: Free Metadata Checker",
  description:
    "Score any YouTube video's title, description, chapters, tags, hashtags, captions and language out of 100, with the exact rules and a fix for every warning.",
  path: tool.path,
});

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="YouTube Video SEO Score"
      intro="Paste a link to any public or unlisted YouTube video and get a score out of 100 for its metadata: title, description, chapters, links, tags, hashtags, captions and language. Every check shows its points and what to change."
      updated="December 1, 2026"
      afterTool={
        <p>
          The score is our own checklist, not a number YouTube uses. YouTube doesn&apos;t publish a video SEO score, and no outside tool can
          see how YouTube ranks a video. What this tool does is read the metadata YouTube makes public, run nine fixed checks on it and add up
          the points. Every rule is listed below, so you can work out any score by hand and see exactly why a point was lost.
        </p>
      }
      howTo={[
        <>
          <strong>Paste the video.</strong> A watch link, a youtu.be link, a Shorts link, a live link, an embed link or the 11-character
          video ID. Channel and playlist links won&apos;t work here, because the tool scores one video at a time.
        </>,
        <>
          <strong>Read the score.</strong> You get the total out of 100 and nine rows, each with a green tick or an amber warning, its points
          (for example 7/15) and a one-line reason. Only an empty description gets a red cross.
        </>,
        <>
          <strong>Fix the rows that lost the most points.</strong> The title, the description and captions carry 50 of the 100 points
          between them. Edit the video in YouTube Studio, then check again later (see the FAQ on why changes take a while to show).
        </>,
      ]}
      howToTip="Checking a competitor? Score three or four of the videos that rank for your topic. The pattern across them tells you more than any single number."
      resultSection={{
        eyebrow: "Worked example",
        title: "One video, scored by hand",
        content: (
          <>
            <p>Here&apos;s a made-up gardening video, so you can follow the arithmetic without opening anything. Its metadata:</p>
            <ul>
              <li>
                <strong>Title:</strong> &quot;How to Repot a Snake Plant Without Killing It&quot;. That&apos;s 45 characters, in mixed case.
              </li>
              <li>
                <strong>Description:</strong> &quot;Snake plant roots too tight? I show the soil mix, the pot size and the one mistake that rots
                the roots. Written guide: https://example.com/repot #houseplants #snakeplant&quot;. That&apos;s 169 characters, with one
                link, two hashtags and no timestamps.
              </li>
              <li>
                <strong>Tags:</strong> eight tags (snake plant, repot snake plant, snake plant care, sansevieria, houseplants, repotting, plant
                care, indoor plants). By YouTube&apos;s counting rule they come to 115 characters: 105 for the letters and commas, plus 2 for
                each of the 5 tags with a space.
              </li>
              <li>
                <strong>Captions:</strong> none. <strong>Language:</strong> set to English.
              </li>
            </ul>
            <p>The rows come out like this:</p>
            <ul>
              <li>Title length: 45 is 70 or fewer, so 20 of 20.</li>
              <li>Natural casing: not all caps, so 5 of 5.</li>
              <li>Description depth: 169 is between 1 and 199, so 7 of 15.</li>
              <li>Chapters / timestamps: no time in the description, so 3 of 10.</li>
              <li>Links: one https:// link, so 5 of 5.</li>
              <li>Tags: eight tags, 115 characters, so 10 of 10.</li>
              <li>Hashtags: two, so 10 of 10.</li>
              <li>Captions: none reported, so 5 of 15.</li>
              <li>Language: set, so 10 of 10.</li>
            </ul>
            <p>
              Total: <strong>75 out of 100</strong>, shown in amber. Now add three chapter lines to the description (00:00 Signs it needs a new
              pot, 01:10 Mixing the soil, 03:25 Repotting step by step). The description grows to 252 characters, so one edit earns two rows:
              description depth goes from 7 to 15 and timestamps from 3 to 10. The score becomes <strong>90</strong>. Add captions and that row
              goes from 5 to 15, for a full <strong>100</strong>.
            </p>
            <p>That&apos;s the whole method. A real video gives you the same breakdown, with its own numbers in each row.</p>
          </>
        ),
      }}
      meaningHeading="How the score is worked out"
      meaning={
        <>
          <p>
            There are nine checks, worth 100 points in total. Each one either passes and earns its full points, or earns a smaller fixed
            amount. The score is the points added up. Nothing is weighted by views, likes, the channel&apos;s size or the video&apos;s age, so
            a video with ten views and one with ten million are judged by the same rules.
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">Check</th>
                <th scope="col">Passes when</th>
                <th scope="col">Pass</th>
                <th scope="col">Otherwise</th>
              </tr>
            </thead>
            <tbody>
              {CHECK_ROWS.map(([check, rule, pass, otherwise]) => (
                <tr key={check}>
                  <th scope="row" className="font-normal">
                    {check}
                  </th>
                  <td>{rule}</td>
                  <td className="tabular-nums">{pass}</td>
                  <td>{otherwise}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            The color of the total is our own banding too: green from 80, amber from 55 to 79 and red below 55. Because every check keeps a
            few points even when it fails (except an empty description), the lowest score the rules allow is 31, not 0.
          </p>

          <h3>Which limits are YouTube&apos;s and which are ours</h3>
          <ul>
            <li>
              <strong>YouTube&apos;s:</strong> the{" "}
              <a href={API_DOCS} target="_blank" rel="noopener noreferrer">
                API documentation
              </a>{" "}
              sets a 500-character limit for tags. YouTube&apos;s{" "}
              <a href={HASHTAG_HELP} target="_blank" rel="noopener noreferrer">
                hashtag policy
              </a>{" "}
              says: &quot;If a video or playlist has more than 60 hashtags, we&apos;ll ignore each hashtag on that content.&quot;
            </li>
            <li>
              <strong>Ours:</strong> the 70-character title cut-off, the 200-character description target, the 15-hashtag warning and the
              all-caps rule. YouTube doesn&apos;t publish a number for any of these. The 70 is our assumption for where a long title may get
              cut off in search results; YouTube doesn&apos;t document a cut-off. We warn from 16 hashtags, well before YouTube&apos;s 60, to
              keep you clear of the over-tagging rule.
            </li>
          </ul>

          <h3>Does any of this affect ranking?</h3>
          <p>
            Partly, and YouTube says less than most SEO pages claim. Its page on{" "}
            <a href={SEARCH_HELP} target="_blank" rel="noopener noreferrer">
              how YouTube search works
            </a>{" "}
            names three elements (relevance, engagement and quality) and says: &quot;To estimate relevance we look into many factors, such as
            how well the title, tags, description, and video content match your search query.&quot; So the words in your title and description
            count. But this tool doesn&apos;t judge relevance. It doesn&apos;t know which search you want to appear for, and it can&apos;t
            watch the video.
          </p>
          <p>
            On tags, YouTube&apos;s{" "}
            <a href={TAGS_HELP} target="_blank" rel="noopener noreferrer">
              help page
            </a>{" "}
            is direct: &quot;Tags can be useful if the content of your video is commonly misspelled. Otherwise, tags play a minimal role in your
            video&apos;s discovery.&quot; The same page says the title, thumbnail and description matter more. On language, YouTube says the
            setting is &quot;used to help viewers find videos in their language&quot; (
            <a href={LANGUAGE_HELP} target="_blank" rel="noopener noreferrer">
              source
            </a>
            ). YouTube doesn&apos;t say that captions, chapters, links, casing or the number of hashtags change where a video ranks, so we
            don&apos;t claim they do. Those checks are here because they make a video easier to read, follow and share.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Read the rows closely",
          title: "What each check really looks for",
          content: (
            <ul>
              <li>
                <strong>Title length and casing.</strong> Characters are counted the way a browser counts them, so some emoji count as two. A
                title fails the casing check only if it has at least one Latin capital letter and no lower-case letters. Titles in scripts
                without capitals, such as Japanese or Hindi, always pass.
              </li>
              <li>
                <strong>Chapters / timestamps.</strong> This passes if a time in the form 0:00 or 12:45 appears at the start of the
                description or after a space or line break. It doesn&apos;t test YouTube&apos;s own chapter rules, which say the first
                timestamp should be 00:00, there should be at least three in ascending order, and each chapter must be at least 10 seconds
                long (
                <a href={CHAPTERS_HELP} target="_blank" rel="noopener noreferrer">
                  YouTube Help
                </a>
                ). A line like &quot;doors open at 7:30&quot; also passes. Read a tick here as &quot;timestamps found&quot;, then look at the
                video&apos;s progress bar for real chapters.
              </li>
              <li>
                <strong>Links.</strong> Only text beginning with http:// or https:// counts, so a bare example.com does not. YouTube&apos;s API
                documentation notes that links in a description become clickable only when the channel meets certain requirements, such as
                verification or Advanced Features. The tool can&apos;t tell whether your links are clickable.
              </li>
              <li>
                <strong>Tags.</strong> We count tags the way YouTube&apos;s API documentation describes: commas between tags count, and a tag
                with a space is treated as if wrapped in quotation marks, which add 2. We read the tags as YouTube returns them, so the count
                reflects the video as it is now. You can see any video&apos;s tags with the{" "}
                <Link href="/seo-tools/tag-extractor" className="font-medium text-accent-strong underline">
                  Tag Extractor
                </Link>
                .
              </li>
              <li>
                <strong>Hashtags.</strong> A # followed by at least two letters, digits or underscores, in the title or description. Repeats
                count each time, #1 doesn&apos;t count, and a # inside a web address can be counted by mistake.
              </li>
              <li>
                <strong>Captions.</strong> This reads the caption flag in YouTube&apos;s API, which the documentation describes only as
                whether captions are available. It doesn&apos;t say whether automatic captions count, so a video with only automatic captions
                may get the warning.
              </li>
              <li>
                <strong>Language.</strong> Passes if the video has either a spoken language or a title and description language set. The row
                shows the code YouTube returns, such as en or en-US.
              </li>
            </ul>
          ),
        },
        {
          eyebrow: "On YouTube itself",
          title: "How to fix each warning in YouTube Studio",
          content: (
            <>
              <p>You can only edit videos on your own channel. These are the steps YouTube&apos;s help pages give:</p>
              <ul>
                <li>
                  <strong>Description, timestamps, links and hashtags:</strong> sign in to Studio, open Content, click the video and edit the
                  description. Chapters go there as a list of timestamps and titles (
                  <a href={CHAPTERS_HELP} target="_blank" rel="noopener noreferrer">
                    steps
                  </a>
                  ). To check a new title&apos;s length before you save it, paste it into the{" "}
                  <Link href="/seo-tools/title-checker" className="font-medium text-accent-strong underline">
                    Title Checker
                  </Link>
                  .
                </li>
                <li>
                  <strong>Tags:</strong> open the video from Content, click Show more and add them (
                  <a href={TAGS_HELP} target="_blank" rel="noopener noreferrer">
                    steps
                  </a>
                  ).
                </li>
                <li>
                  <strong>Captions:</strong> open Subtitles in Studio, pick the video, add a language, then upload a file, use auto-sync or
                  type them in (
                  <a href={CAPTIONS_HELP} target="_blank" rel="noopener noreferrer">
                    steps
                  </a>
                  ). YouTube notes that automatic captions are made in the video&apos;s default language only.
                </li>
                <li>
                  <strong>Language:</strong> open the video from Content, click Show more and choose it under &quot;Language and captions
                  certification&quot; (
                  <a href={LANGUAGE_HELP} target="_blank" rel="noopener noreferrer">
                    steps
                  </a>
                  ).
                </li>
              </ul>
            </>
          ),
        },
        {
          eyebrow: "Know the limits",
          title: "What this score can't tell you",
          content: (
            <ul>
              <li>
                <strong>Whether your words match what people search for.</strong> There&apos;s no keyword box and no relevance check.
              </li>
              <li>
                <strong>Anything about the thumbnail or the video itself.</strong> It doesn&apos;t look at images, audio, the transcript or
                the video&apos;s category.
              </li>
              <li>
                <strong>How the video is performing.</strong> Views, likes, watch time and click-through rate play no part in the score.
              </li>
              <li>
                <strong>Drafts.</strong> It needs a video YouTube returns through its API. Public and unlisted videos work; private, deleted
                and unpublished ones don&apos;t.
              </li>
              <li>
                <strong>Where the video ranks.</strong> The tool doesn&apos;t run searches, and a 100 doesn&apos;t mean a video will rank or
                get more views.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "What does the YouTube video SEO score measure?",
          a: "How complete a video's public metadata is, using nine fixed checks: title length, title casing, description length, timestamps, links, tags, hashtags, captions and the language setting. It doesn't measure views, engagement or where the video ranks.",
        },
        {
          q: "How is the score calculated?",
          a: 'Each of the nine checks earns its full points when it passes and a smaller fixed amount when it doesn\'t. The points add up to the score, out of 100. The title (20), description (15) and captions (15) are worth the most. The full table is under "How the score is worked out" above.',
        },
        {
          q: "Will a higher score help my video rank?",
          a: "Not on its own. YouTube says it judges search relevance partly by how well the title, tags, description and video content match the search, but this tool doesn't check relevance to any search. It checks that the basic fields are filled in. YouTube doesn't say that captions, chapters or hashtag count affect ranking.",
          link: { text: "YouTube says", href: SEARCH_HELP },
        },
        {
          q: "What's a good score?",
          a: "The tool shows 80 and above in green, 55 to 79 in amber and below 55 in red. Those bands are ours, not YouTube's. Rather than chase 100, look at which rows lost points and decide whether each fix makes sense for that video.",
        },
        {
          q: "Can I check someone else's video?",
          a: "Yes. Any public video works, and so does an unlisted one if you have its link. Private and deleted videos return an error, because YouTube shares no data about them.",
        },
        {
          q: "Does it work for Shorts and live streams?",
          a: "Yes. Paste the Shorts link or the live link and the same nine checks run. The rules don't change by format, so a Short with a one-line description loses points here like any other video.",
        },
        {
          q: "I fixed my video, so why is the score the same?",
          a: "We keep each video's data for a while to save YouTube API quota: 2 hours for videos less than 7 days old, 12 hours for older ones. Check again after that and your changes will show.",
        },
        {
          q: "Why does it say no captions when my video has automatic captions?",
          a: "The tool reads YouTube's caption flag, which its API documentation describes only as whether captions are available. It doesn't say whether automatic captions count, so a video with only automatic captions may show the warning.",
        },
        {
          q: "Why did chapters pass when my video has no chapters?",
          a: "The check passes when any time like 0:00 or 7:30 appears in the description. It doesn't test YouTube's chapter rules: a first timestamp of 00:00, at least three timestamps in ascending order, and chapters of at least 10 seconds.",
          link: { text: "YouTube's chapter rules", href: CHAPTERS_HELP },
        },
        {
          q: "How do you count tag characters?",
          a: "The same way YouTube's API documentation describes: the letters and spaces of every tag, one comma between each pair, and 2 more for each tag that contains a space, because YouTube counts quotation marks around it.",
          link: { text: "counts quotation marks", href: API_DOCS },
        },
        {
          q: "Why does it warn at 16 hashtags when YouTube's limit is 60?",
          a: "YouTube ignores every hashtag on a video that has more than 60. Our warning from 16 is a stricter rule of our own, because YouTube's policy also warns that the more tags you add, the less relevant they become.",
          link: { text: "YouTube ignores every hashtag", href: HASHTAG_HELP },
        },
        {
          q: "Can I score a video before I publish it?",
          a: "Only once YouTube returns it through its API. Private videos and drafts don't work. An unlisted video does, so you can upload as unlisted, score it, fix the metadata and then publish.",
        },
        {
          q: "Where does the data come from?",
          a: "From YouTube's official Data API: the public title, description, tags, caption flag and language fields of the video. We don't need access to your account and we don't see Studio-only data.",
        },
        {
          q: "Is it free? Is there a limit?",
          a: "It's free and you don't need an account. Each visitor can make 30 tool runs an hour, shared across all the tools on the site, and each score you check counts as one.",
        },
      ]}
      related={["/seo-tools/tag-extractor", "/seo-tools/title-checker", "/transcript-tools/timestamp-generator"]}
    >
      <VideoSeoScore />
    </ToolPage>
  );
}
