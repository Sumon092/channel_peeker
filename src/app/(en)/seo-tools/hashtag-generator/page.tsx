import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { HashtagGenerator } from "./hashtag-generator";

const tool = getTool("/seo-tools/hashtag-generator");

const HASHTAG_HELP = "https://support.google.com/youtube/answer/6390658";
const SHORTS_HELP = "https://support.google.com/youtube/answer/15424877";

const linkClass = "font-medium text-accent-strong underline";

/** YouTube's hashtag rules. Every row rests on the hashtag help page (answer 6390658), checked on December 1, 2026. */
const RULE_ROWS: [string, string][] = [
  ["Where you can add them", "In the title or the description of a video, including when you record a Short."],
  ["Which ones show by the title", "Up to three from the description, the ones YouTube considers most engaging. The rest stay in the description."],
  ["What a click does", "Hashtags in the title and description link to a results page of other videos with the same hashtag."],
  ["Spaces", "Not allowed. Join the words together, like #TwoWords or #twowords."],
  ["More than 60 on one video", "YouTube ignores every hashtag on it, and over-tagging can get the video removed from your uploads or from search."],
  ["Unrelated hashtags", "Not allowed. Misleading or unrelated hashtags can get the video removed."],
  ["Harassment, hate, sexual content", "Not allowed. Hashtags must meet the Community Guidelines, and these can lead to removal."],
  ["Profanity", "Can lead to an age restriction or removal."],
  ["Plain keyword lists", "Ordinary descriptive tags or repeated sentences in the description are still prohibited."],
];

export const metadata = pageMetadata({
  title: "YouTube Hashtag Generator: AI Ideas for Videos and Shorts",
  description:
    "Describe your video and get up to 15 AI hashtag ideas, cleaned to YouTube's format. See which ones YouTube shows by the title. Free, 10 a day.",
  path: tool.path,
});

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      dataBadge="Free AI · 10 runs a day"
      heading="YouTube Hashtag Generator"
      intro="Describe your video in a few words and get up to 15 hashtag ideas for a video or a Short, already joined into single words with a # in front. They are AI suggestions: keep the ones that fit and delete the rest."
      updated="December 1, 2026"
      afterTool={
        <p>
          The tool sends your topic to Google&apos;s Gemini model with one instruction: suggest 15 hashtags, 3 broad and the rest specific
          to the topic, with multi-word hashtags written in CamelCase. Our server then cleans what comes back so every hashtag is in a form
          YouTube accepts. Nothing here looks at your video, a trend chart or search data, so read every suggestion before you paste it.
        </p>
      }
      howTo={[
        <>
          <strong>Describe the video.</strong> Type what it&apos;s about in 3 to 200 characters. &quot;Beginner sourdough starter, day one
          to seven&quot; gives the model more to work with than &quot;bread&quot;.
        </>,
        <>
          <strong>Press Generate hashtags.</strong> You get a list of up to 15, a count, and a Copy all button that copies them separated by
          spaces.
        </>,
        <>
          <strong>Cut the list down.</strong> Delete anything that doesn&apos;t describe this exact video. YouTube&apos;s rules forbid
          unrelated hashtags, and a handful of accurate ones is plenty.
        </>,
        <>
          <strong>Paste them into YouTube.</strong> Put the ones you keep in the description, for example on its last line. Write the rest
          of the description with the{" "}
          <Link href="/seo-tools/description-generator" className={linkClass}>
            Description Generator
          </Link>
          .
        </>,
      ]}
      howToTip="Each press of the button uses one of your 10 free AI generations for the day, even if you run the same topic again. A second run usually gives a different list, because the model is set to vary its answers."
      resultSection={{
        eyebrow: "The result",
        title: "What you get, and what the tool fixes for you",
        content: (
          <>
            <p>
              The result is a plain list of hashtags with a count at the top. There are no scores, search volumes or popularity numbers,
              because the tool has none to show. Before the list reaches you, the server does five things to the model&apos;s answer:
            </p>
            <ul>
              <li>
                <strong>Strips everything but letters, digits and underscores,</strong> in any alphabet, then puts a single # in front. If
                the model wrote &quot;#Home Studio Setup!&quot;, you&apos;d see #HomeStudioSetup.
              </li>
              <li>
                <strong>Removes duplicates</strong> regardless of capitals, so #HomeStudio and #homestudio never both appear.
              </li>
              <li>
                <strong>Drops scraps,</strong> such as a lone # with one letter after it.
              </li>
              <li>
                <strong>Caps each hashtag at 60 characters,</strong> counting the #.
              </li>
              <li>
                <strong>Stops at 15.</strong> If the model returned fewer usable hashtags, you get fewer, and the count tells you. If it
                returned none, you see an error and can try again.
              </li>
            </ul>
            <p>
              The model is asked for 3 broad hashtags and 12 specific ones, but the list isn&apos;t sorted or labelled that way. Decide
              which are broad yourself: a broad one names the category (cooking, gaming, fitness), a specific one names your angle.
            </p>
            <p>
              <strong>Illustration only, not output from the tool:</strong> for a video on a first sourdough starter, a trimmed set at the
              end of the description might read <code>#Sourdough #SourdoughStarter #BakingForBeginners</code>. One broad term, two that
              describe the video, nothing that doesn&apos;t.
            </p>
          </>
        ),
      }}
      meaningHeading="How YouTube treats the hashtags you add"
      meaning={
        <>
          <p>
            YouTube&apos;s{" "}
            <a href={HASHTAG_HELP} target="_blank" rel="noopener noreferrer" className={linkClass}>
              hashtag help page
            </a>{" "}
            describes hashtags as a way to connect your content with other videos that share the same hashtag, and to let viewers find
            related content through search. You can type them into the title or the description. Each one becomes a link to a results page
            of videos using it.
          </p>
          <p>
            The hashtags above the title are not simply the first three you type. The help page says that of the hashtags in the
            description, &quot;up to three hashtags that are considered most engaging will appear by your video title&quot;. YouTube
            chooses them, and it doesn&apos;t explain how. Your order doesn&apos;t decide it, and neither can this tool. What you control is
            the pool YouTube picks from, which is why every hashtag you keep should be accurate.
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">Rule</th>
                <th scope="col">What YouTube says</th>
              </tr>
            </thead>
            <tbody>
              {RULE_ROWS.map(([rule, what]) => (
                <tr key={rule}>
                  <th scope="row" className="font-normal">
                    {rule}
                  </th>
                  <td>{what}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            The hard limit is 60. In YouTube&apos;s words: &quot;If a video or playlist has more than 60 hashtags, we&apos;ll ignore each
            hashtag on that content.&quot; You may read a lower number elsewhere as the point where hashtags stop working. YouTube&apos;s
            own page names 60. Well below it, the same page still warns that the more tags you add, the less relevant they become for people
            searching.
          </p>
          <p>
            YouTube also says hashtags that break its policies won&apos;t show below your video and may be removed, so a policy problem can
            cost you more than the hashtag itself.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "YouTube Shorts",
          title: "Hashtags for Shorts",
          content: (
            <>
              <p>
                Shorts follow the same hashtag rules as other videos. The help page mentions one extra: when you add text to a Short and
                start typing a hashtag, YouTube suggests some, based on signals such as your past uploads and, in some countries, the text
                you entered. Hashtags you&apos;ve used before carry a clock icon.
              </p>
              <p>
                You don&apos;t need a hashtag to make a video a Short. YouTube&apos;s{" "}
                <a href={SHORTS_HELP} target="_blank" rel="noopener noreferrer" className={linkClass}>
                  Shorts help page
                </a>{" "}
                says videos uploaded on or after October 15, 2024 &quot;with a square or vertical aspect ratio up to three minutes in length&quot;
                are categorized as Shorts. Neither that page nor the hashtag page says that adding #Shorts changes how a Short is shown.
                The generator doesn&apos;t know whether your video is a Short, so if you want #Shorts in your set, add it yourself.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Without a tool",
          title: "Checking hashtags on YouTube itself",
          content: (
            <ul>
              <li>
                <strong>Use YouTube&apos;s own suggestions.</strong> The help page says that when you type # in the title or description and
                start a keyword, YouTube suggests popular hashtags based on what you typed. That is a free check on any idea from this tool.
              </li>
              <li>
                <strong>Open the results page.</strong> A hashtag in a title or description links to a page of other videos using it. Look
                at what&apos;s there before you add it. If those videos are about something else, the hashtag puts yours in the wrong
                company.
              </li>
              <li>
                <strong>See what others in your niche use.</strong> Our{" "}
                <Link href="/seo-tools/tag-extractor" className={linkClass}>
                  Tag Extractor
                </Link>{" "}
                lists every hashtag in a public video&apos;s title and description, next to its tags.
              </li>
            </ul>
          ),
        },
        {
          eyebrow: "Common mistakes",
          title: "Mistakes that waste hashtags",
          content: (
            <ul>
              <li>
                <strong>Pasting all 15.</strong> The list is a menu, not a finished set. The generator asks for 15 to give you choices.
              </li>
              <li>
                <strong>Keeping a hashtag because it sounds popular.</strong> If it doesn&apos;t describe your video, YouTube counts it as
                misleading, and the video can be removed.
              </li>
              <li>
                <strong>Typing a hashtag with spaces.</strong> YouTube says hashtags contain no spaces, so #home studio isn&apos;t one
                hashtag. The tool joins words for you, but check any you add by hand.
              </li>
              <li>
                <strong>Filling the description with plain keywords.</strong> YouTube prohibits lists of ordinary descriptive tags and
                repeated sentences in the description. Keywords without a # belong in the separate tags field.
              </li>
              <li>
                <strong>Reusing one block on every upload.</strong> A fixed list soon stops matching what each video is about.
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
                <strong>Watch or read your video.</strong> It sees only the words you type. It has no link field.
              </li>
              <li>
                <strong>Tell you what&apos;s trending or how often a hashtag is searched.</strong> It uses no YouTube data at all.
              </li>
              <li>
                <strong>Predict views or reach.</strong> YouTube doesn&apos;t publish how much hashtags count, and we make no claim that
                these will bring you viewers.
              </li>
              <li>
                <strong>Pick the three shown by your title.</strong> YouTube does that.
              </li>
              <li>
                <strong>Check a hashtag against YouTube&apos;s policies.</strong> AI text can be wrong, dated or off topic. You decide what
                goes on the video.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "How many hashtags should I use on YouTube?",
          a: "YouTube sets no ideal number. Its hard limit is 60: above that, every hashtag on the video is ignored. It also warns that the more you add, the less relevant they become, and only up to three appear by the title. A few accurate ones is a sensible place to start.",
          link: { text: "Its hard limit is 60", href: HASHTAG_HELP },
        },
        {
          q: "Which hashtags appear above the video title?",
          a: "Up to three from the description, the ones YouTube considers most engaging. YouTube doesn't say they are the first three, and it doesn't explain how it chooses.",
          link: { text: "the ones YouTube considers most engaging", href: HASHTAG_HELP },
        },
        {
          q: "Should hashtags go in the title or the description?",
          a: "YouTube allows both, and both become links. The three shown above the title are picked from the description, so that is where the hashtags you most want seen should go. A hashtag in the title also becomes part of the title people read.",
        },
        {
          q: "Do hashtags get more views?",
          a: "YouTube says hashtags connect your video with others using the same hashtag and help viewers find related content through search. It doesn't publish how much they affect views, and this tool can't promise any effect.",
        },
        {
          q: "How does this generator make its hashtags?",
          a: "Your topic goes to Google's Gemini model, which is asked for 15 hashtags: 3 broad and the rest specific, in CamelCase. Our server removes spaces and symbols, duplicates and scraps, caps each at 60 characters and keeps at most 15.",
        },
        {
          q: "Why did I get fewer than 15 hashtags?",
          a: "The model sometimes returns duplicates or unusable entries, and the tool removes them rather than padding the list. The count above the list shows how many are left.",
        },
        {
          q: "Why do I get a different list each time?",
          a: "The model is set to vary its answers, so the same topic usually gives a new mix. Each run counts toward your 10 a day.",
        },
        {
          q: "Does it work for YouTube Shorts?",
          a: "Yes. Describe the Short the same way. Hashtags follow the same rules on Shorts, and YouTube's Shorts help page doesn't ask for #Shorts for a video to count as a Short. Add it yourself if you want it.",
          link: { text: "YouTube's Shorts help page", href: SHORTS_HELP },
        },
        {
          q: "What's the difference between hashtags and tags?",
          a: "Hashtags start with #, go in the title or description and are clickable. Tags go in a separate field in YouTube Studio and viewers don't see them. The Tag Extractor page compares the two side by side.",
          link: { text: "Tag Extractor", href: "/seo-tools/tag-extractor" },
        },
        {
          q: "Can I get hashtags in other languages?",
          a: "The tool keeps letters from any alphabet when it cleans the list, but it has no language setting. The model decides the language from your topic, so check the result.",
        },
        {
          q: "Is it free, and what is the limit?",
          a: "Yes, with no account. Each visitor gets 10 AI generations a day, shared across all our AI tools and counted per UTC day. A run that fails at the AI service still counts. After the tenth, you'll see a message asking you to try again later.",
        },
        {
          q: "What happens to the topic I type?",
          a: "It's sent to Google's Gemini API to write the suggestions. We don't store it.",
        },
      ]}
      related={["/seo-tools/tag-extractor", "/seo-tools/description-generator", "/seo-tools/tag-generator"]}
    >
      <HashtagGenerator />
    </ToolPage>
  );
}
