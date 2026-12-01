import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { TagGenerator } from "./tag-generator";

const tool = getTool("/seo-tools/tag-generator");

const TAGS_HELP = "https://support.google.com/youtube/answer/146402";
const API_TAGS = "https://developers.google.com/youtube/v3/docs/videos#snippet.tags";
const SPAM_POLICY = "https://support.google.com/youtube/answer/2801973";

const linkClass = "font-medium text-accent-strong underline";

/** What the server does to the model's answer before you see it. Each row matches src/app/api/tools/generate/tags/route.ts. */
const CLEANUP_ROWS: [string, string][] = [
  ["Capital letters", "Every tag is changed to lowercase."],
  ["A # at the start", "Removed, so a hashtag becomes a plain tag."],
  ["Spaces at either end", "Trimmed."],
  ["A tag over 60 characters", "Cut at 60 characters, even in the middle of a word."],
  ["The same tag twice", "Only the first one is kept."],
  ["A list that reaches 500", "No more tags are added once the next one would take the list past 500 by YouTube's counting rule."],
];

/** A hand-written illustration (not tool output) for counting characters. Numbers checked with String.length. */
const COUNT_ROWS: [string, string][] = [
  ["Letters and spaces only", "108"],
  ["Plus 6 commas between the 7 tags", "114"],
  ["Plus 2 quotation marks for each of the 4 tags with a space", "122"],
];

export const metadata = pageMetadata({
  title: "YouTube Tag Generator: Free AI Tag Ideas You Can Edit",
  description:
    "Describe your video and get about 25 AI tag suggestions, lowercase, without duplicates and counted against YouTube's 500-character limit. Free, no signup.",
  path: tool.path,
});

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      dataBadge="Free AI · 10 runs a day"
      heading="YouTube Tag Generator"
      intro="Type what your video is about and get a starter list of YouTube tags written by AI: your topic phrase first, then narrower variations, then a few broad terms. Edit it, then paste it into YouTube Studio."
      updated="December 1, 2026"
      afterTool={
        <p>
          The tags come from an AI model (Google&apos;s Gemini), not from YouTube search data. The tool sends your topic with a short set of
          instructions, tidies the answer and counts the characters. Treat the list as suggestions to edit: the AI only knows the words you
          typed, so it can&apos;t check what is really in your video. YouTube itself says tags play a minimal role in discovery, so a few
          minutes on this is enough.
        </p>
      }
      howTo={[
        <>
          <strong>Describe the video in a few words.</strong> Between 3 and 200 characters. A specific phrase such as &quot;sourdough bread
          for beginners&quot; works better than one word, because the first tag is built from it.
        </>,
        <>
          <strong>Press Generate tags.</strong> After a few seconds you see how many tags you got, how many of the 500 characters they use,
          and each tag on its own.
        </>,
        <>
          <strong>Edit the list.</strong> Delete anything your video doesn&apos;t cover, add names the AI couldn&apos;t know, and check the
          count (see the illustration below).
        </>,
        <>
          <strong>Copy and paste.</strong> Copy all tags puts the list on your clipboard separated by commas, ready for the tags field in
          YouTube Studio.
        </>,
      ]}
      howToTip="Each press uses one of your 10 free AI generations for the day, so finish typing the topic before you press. Pressing again with the same topic gives a different list, because the model is set to vary its wording."
      resultSection={{
        eyebrow: "An illustration",
        title: "Counting the characters the way YouTube does",
        content: (
          <>
            <p>
              Above the tags, the result shows how many of 500 characters the list uses. It counts the way YouTube does: the letters, the
              spaces and the commas between tags, plus one more thing from YouTube&apos;s{" "}
              <a href={API_TAGS} target="_blank" rel="noopener noreferrer" className={linkClass}>
                API documentation
              </a>{" "}
              : &quot;If a tag contains a space, the API server handles the tag value as though it were wrapped in quotation marks, and the
              quotation marks count toward the character limit.&quot;
            </p>
            <p>
              To show how that adds up, here is a short list we wrote by hand for this page. It is an illustration, not something the tool
              produced: <em>sourdough bread for beginners, easy sourdough recipe, sourdough starter, how to make sourdough, sourdough, baking,
              bread</em>.
            </p>
            <table>
              <thead>
                <tr>
                  <th scope="col">What is counted</th>
                  <th scope="col">Running total</th>
                </tr>
              </thead>
              <tbody>
                {COUNT_ROWS.map(([what, total]) => (
                  <tr key={what}>
                    <th scope="row" className="font-normal">
                      {what}
                    </th>
                    <td>{total}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              The tool shows 122 for this list, the same number YouTube would count. Tags with spaces cost 2 extra each, which is why a list
              of multi-word tags fills the 500 faster than its letters suggest. The tool stops adding tags before the list would pass 500.
            </p>
          </>
        ),
      }}
      meaningHeading="Where the tags come from, and how much tags matter"
      meaning={
        <>
          <p>
            <strong>Only AI writes the list.</strong> The tool doesn&apos;t look at YouTube search suggestions, other videos or view counts.
            It asks the model for 25 tags in a fixed order: the exact topic phrase first, then specific long-tail variations, then a few
            broader category terms. It also asks for lowercase tags of 1 to 4 words, with no hashtags and no duplicates. A model doesn&apos;t
            always follow instructions to the letter, so the server then tidies the answer:
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">If the AI returns</th>
                <th scope="col">What the tool does</th>
              </tr>
            </thead>
            <tbody>
              {CLEANUP_ROWS.map(([input, action]) => (
                <tr key={input}>
                  <th scope="row" className="font-normal">
                    {input}
                  </th>
                  <td>{action}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            Because of those steps you can end up with fewer than 25 tags. If nothing usable comes back, you get an error asking you to try
            again.
          </p>
          <p>
            <strong>How much tags count.</strong> YouTube&apos;s{" "}
            <a href={TAGS_HELP} target="_blank" rel="noopener noreferrer" className={linkClass}>
              help page on tags
            </a>{" "}
            puts it plainly: &quot;Tags can be useful if the content of your video is commonly misspelled. Otherwise, tags play a minimal role
            in your video&apos;s discovery.&quot; The same page calls the title, thumbnail and description more important. Nothing on this page
            or in the tool can promise that a tag will help a video rank. An accurate tag list takes little time; the hours belong to your
            title, thumbnail and the video itself.
          </p>
          <p>
            For more on the 500-character limit and on how tags differ from hashtags, see our{" "}
            <Link href="/seo-tools/tag-extractor" className={linkClass}>
              Tag Extractor
            </Link>
            , which also shows you the tags any public video already uses.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Before you paste",
          title: "How to edit an AI tag list",
          content: (
            <ul>
              <li>
                <strong>Delete what the video doesn&apos;t deliver.</strong> The AI fills a list from your topic, so some tags may promise
                something you never show. YouTube&apos;s{" "}
                <a href={SPAM_POLICY} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  spam policy
                </a>{" "}
                says: &quot;We do not allow content, metadata, or behavior designed to take advantage of the YouTube community, including
                spamming users or manipulating the platform in ways that mislead them.&quot; Tags are metadata.
              </li>
              <li>
                <strong>Add the misspellings yourself.</strong> That is the one use YouTube names for tags, and the prompt doesn&apos;t ask the
                AI for misspellings. If people often get a name in your video wrong, type the common wrong spellings in.
              </li>
              <li>
                <strong>Add details only you know.</strong> A product model, a guest&apos;s name, a place, a game version. The AI only saw your
                short topic.
              </li>
              <li>
                <strong>Fix capitals where you want them.</strong> Everything comes back in lowercase. YouTube doesn&apos;t document whether
                case changes anything, so this is about how the tags read to you.
              </li>
              <li>
                <strong>Cut near duplicates.</strong> &quot;sourdough recipe&quot; and &quot;sourdough recipes&quot; are different strings,
                so the tool keeps both. Keep one if you need room.
              </li>
              <li>
                <strong>Compare with real videos.</strong> Run the{" "}
                <Link href="/seo-tools/tag-extractor" className={linkClass}>
                  Tag Extractor
                </Link>{" "}
                on a few videos about the same topic, and check what people type into YouTube search with{" "}
                <Link href="/keyword-tools/keyword-research" className={linkClass}>
                  Keyword Research
                </Link>
                . The AI guesses phrases; those tools show phrases people actually use.
              </li>
            </ul>
          ),
        },
        {
          eyebrow: "On YouTube",
          title: "Where to paste the tags in YouTube Studio",
          content: (
            <>
              <p>
                YouTube&apos;s tags help page gives these steps. <strong>For a new video:</strong> sign in to YouTube Studio, click Create,
                then Upload video, choose the file, and in the Details section click More options to add your tags. <strong>For a video
                you&apos;ve already uploaded:</strong> choose Content in the left menu, select the video, click Show more and add the tags
                there. The same page says you can also edit tags in the YouTube mobile app.
              </p>
              <p>
                Paste the tags into that tags field, not into your description. The help page warns that adding excessive tags to the
                description is against YouTube&apos;s policies.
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
                <strong>Tell you how many people search for a tag.</strong> There is no search volume, competition score or ranking for any
                tag. The order is the one the AI was asked for, not a score.
              </li>
              <li>
                <strong>Watch or read your video.</strong> It takes a topic, not a link, so it can&apos;t see your title, description or
                content.
              </li>
              <li>
                <strong>Choose a language or style.</strong> There are no settings for language, tone or number of tags.
              </li>
              <li>
                <strong>Add tags to YouTube for you.</strong> It doesn&apos;t connect to your channel. You copy and paste.
              </li>
              <li>
                <strong>Make a video rank.</strong> No tag list can promise that, and YouTube says tags play a minimal role in discovery.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "How does this YouTube tag generator work?",
          a: "It sends your topic to Google's Gemini AI model and asks for 25 tags: the exact topic phrase, then specific variations, then broader terms. The tool then lowercases them, removes duplicates and # signs, and stops adding tags before the letters and commas pass 500 characters.",
        },
        {
          q: "Does it use YouTube search data?",
          a: "No. The list is written by AI from the words you type. It doesn't read YouTube search suggestions or other videos. To see what people type into YouTube search, use our Keyword Research tool.",
          link: { text: "Keyword Research", href: "/keyword-tools/keyword-research" },
        },
        {
          q: "Will these tags help my video rank?",
          a: "We can't promise that, and nobody outside YouTube can. YouTube's help page says tags can be useful if your video's content is commonly misspelled, and otherwise play a minimal role in discovery. Your title, thumbnail and description matter more.",
          link: { text: "YouTube's help page", href: TAGS_HELP },
        },
        {
          q: "How many tags does it give me?",
          a: "It asks the AI for 25. You can get fewer if the AI repeats itself or returns fewer, or if the list reaches 500 characters first.",
        },
        {
          q: "What is the YouTube tag character limit?",
          a: "YouTube's API documentation sets a maximum of 500 characters for the whole tag list. Commas between tags count, and a tag with a space counts two extra characters for quotation marks. It sets no separate limit on the number of tags.",
          link: { text: "YouTube's API documentation", href: API_TAGS },
        },
        {
          q: "Does the tool count characters the same way YouTube does?",
          a: "Yes. It counts letters, spaces and the commas between tags, plus the two quotation marks YouTube counts for each tag that contains a space. If you edit the list before pasting, recount with the same rule or let YouTube Studio tell you.",
        },
        {
          q: "How many free generations do I get?",
          a: "10 AI generations a day per visitor, counted by IP address and shared with our other AI tools such as the Title Generator and Description Generator. The count resets at midnight UTC. Every press counts, even if the AI then fails to answer.",
        },
        {
          q: "Do I need an account? Is my topic saved?",
          a: "No account is needed. Your topic is sent to Google's Gemini API to write the tags; the tool doesn't save it.",
        },
        {
          q: "Why are all the tags in lowercase?",
          a: "The AI is asked for lowercase tags and the tool lowercases anything it returns. YouTube doesn't document whether capital letters make a difference, so change them if you prefer how they read.",
        },
        {
          q: "Does the order of tags matter?",
          a: "YouTube's help pages don't say that order matters. The tool puts your exact topic phrase first so the most accurate description sits at the top, which also makes the list easier to edit.",
        },
        {
          q: "Can I generate tags from a video link?",
          a: "No, it takes a short topic. To see the tags an existing video already uses, paste its link into our Tag Extractor.",
          link: { text: "Tag Extractor", href: "/seo-tools/tag-extractor" },
        },
        {
          q: "Are tags the same as hashtags?",
          a: "No. Tags go in a separate field that viewers don't see on the watch page. Hashtags go in the title or description with a # sign and can be clicked. This tool strips # signs; for hashtags, use the Hashtag Generator.",
          link: { text: "Hashtag Generator", href: "/seo-tools/hashtag-generator" },
        },
      ]}
      related={["/seo-tools/tag-extractor", "/seo-tools/title-generator", "/keyword-tools/keyword-research"]}
    >
      <TagGenerator />
    </ToolPage>
  );
}
