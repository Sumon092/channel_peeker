import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { DescriptionGenerator } from "./description-generator";

const tool = getTool("/seo-tools/description-generator");

const DESC_TIPS = "https://support.google.com/youtube/answer/12948449";
const CHAPTERS_HELP = "https://support.google.com/youtube/answer/9884579";
const HASHTAGS_HELP = "https://support.google.com/youtube/answer/6390658";
const SPAM_POLICY = "https://support.google.com/youtube/answer/2801973";

const LINK_CLASS = "font-medium text-accent-strong underline";

export const metadata = pageMetadata({
  title: "YouTube Description Generator: Free AI Draft Writer",
  description:
    "Turn a video topic into a YouTube description draft: a hook, a detail paragraph, chapter lines, link slots and 3 hashtags. Free, 10 AI runs a day.",
  path: tool.path,
});

/** The five parts the prompt in src/app/api/tools/generate/description asks the model for, in order. */
const PART_ROWS: [string, string, string][] = [
  ["1. Hook", "Two sentences on the payoff a viewer can expect", "Add your own angle or result. These lines are what people read first."],
  ["2. Detail paragraph", "A short paragraph with more detail and keywords placed naturally", "Check every claim against your video. Cut anything you don't cover."],
  ["3. Chapters", "A line reading Chapters:, then 4 to 6 lines such as 0:00 Intro, with placeholder times", "Replace every time and label with the real ones from your edit."],
  ["4. Links line", "[LINK] markers for your socials and resources", "Paste real URLs, or delete the line."],
  ["5. Hashtags", "3 relevant hashtags on the last line", "Keep only the ones that match the video."],
];

const SAMPLE = `Cook five days of lunches on a student budget in one afternoon. You'll get a shopping list, a cooking order and storage tips that keep food fresh until Friday.

This meal prep plan uses cheap staples like rice, lentils and frozen vegetables, and shows how to batch cook them into three different meals so lunch doesn't get boring.

Chapters:
0:00 Intro
1:00 Shopping list
3:00 Batch cooking
6:00 Storing meals
8:00 Final tips

Recipes and shopping list: [LINK] | Instagram: [LINK]

#mealprep #studentcooking #budgetmeals`;

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      dataBadge="Free AI · 10 runs a day"
      heading="YouTube Description Generator"
      intro="Type what your video is about and get a first draft of its description, laid out in the order viewers read it: a short hook, a detail paragraph, a chapters block, a line for your links and three hashtags. It's an AI draft for you to edit, not a finished description."
      updated="December 1, 2026"
      afterTool={
        <p>
          The generator sends your topic to Google&apos;s Gemini model with fixed instructions and shows the plain text it writes, with a
          character count and a Copy button. The AI only sees the few words you typed. It hasn&apos;t watched your video, so it can&apos;t
          know your chapter times, your links or exactly what you say. Treat every line as a suggestion, check it for accuracy, and fill in
          the parts only you know before you paste it into YouTube Studio.
        </p>
      }
      howTo={[
        <>
          <strong>Describe the video in one line.</strong> Use 3 to 200 characters. Say who it&apos;s for and what they get, for example
          &quot;budget meal prep for one week, for students&quot;. A specific line gives the AI more to work with than a single word.
        </>,
        <>
          <strong>Generate and read the draft.</strong> It arrives as plain text, with no bold or bullets, plus a character count so you
          can see how much of YouTube&apos;s 5,000 characters it uses. Each run is written fresh, so a second run gives different wording.
        </>,
        <>
          <strong>Edit it into your own description.</strong> Rewrite the hook in your voice, replace the placeholder chapter times and the
          [LINK] markers, and remove anything that isn&apos;t in the video. Then copy it into the Description box in YouTube Studio.
        </>,
      ]}
      howToTip="Each run uses one of your 10 free AI generations for the day, so write a clear topic line before you press the button."
      resultSection={{
        eyebrow: "What you get",
        title: "What the AI is asked to write",
        content: (
          <>
            <p>
              Every request carries the same instructions. The model is told to write one description in five parts, in plain text with no
              markdown. This is the structure, and what each part needs from you afterwards:
            </p>
            <table>
              <thead>
                <tr>
                  <th scope="col">Part</th>
                  <th scope="col">What the model is asked for</th>
                  <th scope="col">What you still do</th>
                </tr>
              </thead>
              <tbody>
                {PART_ROWS.map(([part, asked, you]) => (
                  <tr key={part}>
                    <th scope="row" className="font-normal">
                      {part}
                    </th>
                    <td>{asked}</td>
                    <td>{you}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              The instructions don&apos;t set a word count, so the length changes from run to run. Anything past 5,000 characters is cut off
              before you see it, though a draft in this shape is usually much shorter than that.
            </p>
            <h3>An illustration of the shape</h3>
            <p>
              We wrote the sample below by hand to show the layout. It was not produced by the tool, and your draft will use different words.
              The topic was &quot;budget meal prep for one week, for students&quot;.
            </p>
            <pre className="whitespace-pre-wrap rounded-xl bg-surface-2 p-4 font-sans text-sm leading-relaxed">{SAMPLE}</pre>
            <p>
              Even a tidy draft like this needs work: the times are guesses, &quot;fresh until Friday&quot; is a claim you would have to
              stand behind, and both links are empty.
            </p>
          </>
        ),
      }}
      meaningHeading="Why the draft is laid out this way"
      meaning={
        <>
          <p>
            YouTube&apos;s own{" "}
            <a href={DESC_TIPS} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
              tips for video descriptions
            </a>{" "}
            split a description into two parts: what viewers see before they press &quot;Show more&quot; on a computer or &quot;more&quot; on
            a phone, and what they see after. YouTube suggests using the first few lines to describe the video, because people read them
            first. So the draft opens with a two sentence hook about the payoff, and leaves links and hashtags for the end.
            YouTube doesn&apos;t publish a fixed number of characters shown before &quot;more&quot;. Instead, the same page tells you to
            check how your description looks in search, on the watch page and on phones.
          </p>
          <p>
            That help page also says descriptions tell both the algorithm and viewers what a video is about, that search terms are matched
            with the text in the description, and that each video should have its own unique description. It suggests choosing one or two
            main words for the video and featuring them in both the title and the description. The detail paragraph is where those words go,
            in normal sentences. Search results depend on far more than a description, so no generator, this one included, can promise
            better rankings or more views.
          </p>
          <h3>Chapters</h3>
          <p>
            YouTube&apos;s{" "}
            <a href={CHAPTERS_HELP} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
              help page on video chapters
            </a>{" "}
            says you add chapters by listing timestamps and titles in the description. Your list has to begin at 00:00, run in time order with
            three or more entries, and give every chapter 10 seconds or more. The draft writes its first line
            as 0:00 and gives 4 to 6 lines, but the times are made up. Publish them unchanged and the chapter markers will point at the wrong
            moments. YouTube can also create automatic chapters for some videos, and chapters you write yourself take their place.
          </p>
          <h3>Hashtags</h3>
          <p>
            According to YouTube&apos;s{" "}
            <a href={HASHTAGS_HELP} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
              hashtag help page
            </a>
            , out of all the hashtags in a description, up to three that are considered most engaging show by the video title, and each
            hashtag links to a page of other videos that use it. Go past 60 hashtags on one video and YouTube disregards the lot.
            The draft ends with exactly three. For more ideas, try the{" "}
            <Link href="/seo-tools/hashtag-generator" className={LINK_CLASS}>
              Hashtag Generator
            </Link>
            .
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Before you publish",
          title: "A checklist for editing the AI draft",
          content: (
            <ul>
              <li>
                <strong>Facts.</strong> The model may describe steps, products or results that aren&apos;t in your video. Delete or correct
                every sentence you can&apos;t back up.
              </li>
              <li>
                <strong>Hook.</strong> Make the first sentence specific to this video. A generic opening could describe anyone&apos;s video.
              </li>
              <li>
                <strong>Chapter times.</strong> Scrub through your edit and note the real start of each section. If you have a timestamped
                transcript, the{" "}
                <Link href="/transcript-tools/timestamp-generator" className={LINK_CLASS}>
                  Timestamp Generator
                </Link>{" "}
                suggests chapter lines from it.
              </li>
              <li>
                <strong>Links.</strong> Replace each [LINK] marker with a full URL, or remove the line. Label sponsored or affiliate links
                as your agreements and local rules require.
              </li>
              <li>
                <strong>Hashtags.</strong> Keep only ones that describe the video. YouTube&apos;s hashtag rules say unrelated hashtags may get
                a video removed.
              </li>
              <li>
                <strong>Length.</strong> Watch the character count once you add your own links and credits, so the total stays within
                5,000.
              </li>
              <li>
                <strong>Preview.</strong> After saving, open the video on a computer and on a phone, and check that the lines before
                &quot;more&quot; read the way you want.
              </li>
            </ul>
          ),
        },
        {
          eyebrow: "Stay within the rules",
          title: "Mistakes that can get a description in trouble",
          content: (
            <>
              <p>
                A description is metadata, and YouTube&apos;s policies apply to it. Its{" "}
                <a href={SPAM_POLICY} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
                  spam policy
                </a>{" "}
                names malicious clickbait: titles, thumbnails or descriptions that trick people into clicking on a video that doesn&apos;t
                deliver what was promised. The hashtag help page adds that stuffing a description with ordinary descriptive tags or
                repetitive sentences isn&apos;t allowed. In practice:
              </p>
              <ul>
                <li>Don&apos;t paste a long list of keywords at the bottom. Write sentences instead.</li>
                <li>Don&apos;t promise anything the video doesn&apos;t contain, even if the AI suggested it.</li>
                <li>
                  Don&apos;t reuse one description on every upload. A shared closing block of links is fine, but the opening should be about
                  this video.
                </li>
                <li>Don&apos;t add hashtags for trending topics that have nothing to do with your video.</li>
              </ul>
              <p>
                YouTube also lets you fill in a default description that adds channel information to every new upload. That&apos;s a handy
                place for the links you always include, so the generated part can stay focused on the video.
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
                <strong>Watch your video.</strong> There&apos;s no link, file or transcript input. The AI writes from your topic line only.
              </li>
              <li>
                <strong>Know your real chapters or links.</strong> Times and links are always placeholders.
              </li>
              <li>
                <strong>Take style settings.</strong> There are no options for tone, length, keywords or language, and the instructions to
                the model are written in English.
              </li>
              <li>
                <strong>Research keywords.</strong> It doesn&apos;t look up any search data. For that, use{" "}
                <Link href="/keyword-tools/keyword-research" className={LINK_CLASS}>
                  Keyword Research
                </Link>
                .
              </li>
              <li>
                <strong>Guarantee accuracy or results.</strong> AI text can be wrong or vague, and a description alone doesn&apos;t decide
                how a video performs.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "Is this YouTube description generator free?",
          a: "Yes, and you don't need an account. Each visitor gets 10 AI generations a day, shared across all of our AI tools: titles, hashtags, tags, descriptions, chapters and summaries. The count resets at midnight UTC.",
        },
        {
          q: "Does a failed run use up a generation?",
          a: "A topic shorter than 3 characters is turned away before anything is counted. Once a request is accepted it counts, even if the AI service then fails or sends back nothing usable.",
        },
        {
          q: "Can I publish the draft as it is?",
          a: "No. The chapter times and [LINK] markers are placeholders, and the AI may describe things that aren't in your video. Edit it, check it for accuracy and make it sound like you first.",
        },
        {
          q: "Will this description help my video rank?",
          a: "We can't promise that. YouTube says descriptions help it and viewers understand what a video is about, and that search terms are matched with description text. Where a video appears depends on much more than that.",
          link: { text: "YouTube says", href: DESC_TIPS },
        },
        {
          q: "How long can a YouTube description be?",
          a: "YouTube's help page says the description allows a maximum of 5000 characters. The tool shows the draft's character count and never returns more than 5,000.",
          link: { text: "YouTube's help page", href: DESC_TIPS },
        },
        {
          q: "How many characters show before \"more\"?",
          a: "YouTube doesn't publish a fixed number. Put the most important information in the first few lines, then check how it looks on a computer and a phone after saving.",
        },
        {
          q: "How do I turn the chapters block into real chapters?",
          a: "Replace the placeholder times with real ones and save. YouTube's rules: the list begins at 00:00, has three or more times in order, and no chapter is shorter than 10 seconds.",
          link: { text: "YouTube's rules", href: CHAPTERS_HELP },
        },
        {
          q: "Why does it add exactly three hashtags?",
          a: "Because YouTube displays a maximum of three description hashtags beside the video title. You can add more, but over 60 on one video makes YouTube ignore all of them.",
          link: { text: "YouTube displays a maximum of three description hashtags", href: HASHTAGS_HELP },
        },
        {
          q: "Can I generate a description from a video link or transcript?",
          a: "Not with this tool, which only takes a short topic. If you have a timestamped transcript, the Timestamp Generator can suggest chapter lines from it for you to paste into your description.",
          link: { text: "Timestamp Generator", href: "/transcript-tools/timestamp-generator" },
        },
        {
          q: "Can I use it for a channel description or a Short?",
          a: "It's built for one video's description, so the output always has chapters and link slots. For a Short you would probably trim it to the hook and a hashtag or two. It isn't designed for a channel's About text.",
        },
        {
          q: "Does it write in other languages?",
          a: "There's no language setting, and the instructions sent to the AI are in English. Review the draft closely if you need another language.",
        },
        {
          q: "What happens to the topic I type?",
          a: "It's sent to Google's Gemini API, which writes the draft. Don't put anything private in it.",
        },
        {
          q: "What should I pair the description with?",
          a: "A title and tags that match it. The Title Generator suggests titles, and once the video is live, the Video SEO Score checks its title, description, chapters, tags and more.",
          link: { text: "Title Generator", href: "/seo-tools/title-generator" },
        },
      ]}
      related={["/seo-tools/title-generator", "/seo-tools/hashtag-generator", "/seo-tools/tag-generator", "/seo-tools/video-seo-score"]}
    >
      <DescriptionGenerator />
    </ToolPage>
  );
}
