import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { TitleGenerator } from "./title-generator";

const tool = getTool("/seo-tools/title-generator");

const EDIT_HELP = "https://support.google.com/youtube/answer/57404";
const TITLE_TIPS = "https://support.google.com/youtube/answer/12340300";
const SPAM_POLICY = "https://support.google.com/youtube/answer/2801973";

export const metadata = pageMetadata({
  title: "YouTube Title Generator: Free AI Video Title Ideas",
  description:
    "Describe your video and get about 8 AI title ideas in five styles, each with a character count. Free, no signup, 10 AI generations a day.",
  path: tool.path,
});

/** The five styles the prompt asks the model to mix. The sample titles are our own illustration, not tool output. */
const STYLE_ROWS: [string, string, string][] = [
  ["How-to", "Says what the viewer will learn to do.", "How to Set Up a Budget Home Studio for Beginners"],
  ["Listicle", "Leads with a number of items or steps.", "7 Budget Home Studio Essentials for Beginners"],
  ["Question", "Asks the question the video answers.", "Can You Build a Good Home Studio on a Small Budget?"],
  ["Curiosity", "Hints at something without giving it away.", "The Cheap Home Studio Fix I Wish I Had Known Sooner"],
  ["Bold claim", "States a firm point of view.", "You Don't Need Expensive Gear to Start a Home Studio"],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      dataBadge="Free AI · 10 runs a day"
      heading="YouTube Title Generator"
      intro="Describe your video in a few words and get a list of title ideas written by AI, usually 8, in a mix of how-to, listicle, question, curiosity and bold-claim styles. Each one shows its character count so you can see at a glance which ones run long."
      updated="December 1, 2026"
      afterTool={
        <p>
          The titles come from Google&apos;s Gemini model. They are suggestions for you to edit and check, not finished titles, and nothing
          here can tell you whether a title will rank, get clicks or bring views. Each press of the button uses one of your 10 free AI
          generations for the day. Your topic is sent to Google&apos;s Gemini API to write the titles, and we don&apos;t save it.
        </p>
      }
      howTo={[
        <>
          <strong>Describe the video, not just the keyword.</strong> Write what happens or what the viewer gets, in 3 to 200 characters. A
          line like &quot;fixing a dripping kitchen tap without a plumber&quot; gives the AI more to work with than &quot;tap repair&quot;.
        </>,
        <>
          <strong>Press Generate titles.</strong> After a few seconds you get a list, usually 8 titles. A title over 70 characters is shown in
          amber as a warning that it may be cut short in desktop search.
        </>,
        <>
          <strong>Shortlist two or three.</strong> Cross out any title that promises something your video doesn&apos;t show. Then pick the ones
          that describe the video best.
        </>,
        <>
          <strong>Rewrite and check.</strong> Put the result in your own words, copy it, and paste it into the{" "}
          <Link href="/seo-tools/title-checker" className="font-medium text-accent-strong underline">
            Title Checker
          </Link>{" "}
          to preview where it may be cut off before you publish.
        </>,
      ]}
      howToTip="Not happy with the list? Change the description rather than pressing the button again with the same words. A new angle in the topic gives you new titles, and you only have 10 runs a day."
      resultSection={{
        eyebrow: "What you get",
        title: "The five title styles, with examples",
        content: (
          <>
            <p>
              The AI is asked to mix five styles, so a typical list has a little of each. The table shows what each style does. The example
              titles were written by us for the topic &quot;budget home studio setup for beginners&quot; to show the shape of each style. They are
              an illustration, not output copied from the tool, and a real run gives different wording every time.
            </p>
            <table>
              <thead>
                <tr>
                  <th scope="col">Style</th>
                  <th scope="col">What it does</th>
                  <th scope="col">Illustration (written by us)</th>
                </tr>
              </thead>
              <tbody>
                {STYLE_ROWS.map(([style, does, sample]) => (
                  <tr key={style}>
                    <th scope="row" className="font-normal">
                      {style}
                    </th>
                    <td>{does}</td>
                    <td>{sample}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              Each of those examples is between 45 and 52 characters. Notice the listicle: the number 7 is only honest if the video really
              covers seven items. The AI doesn&apos;t know what is in your video, so a number, a result or a claim in a generated title is
              something you have to check against the footage yourself.
            </p>
          </>
        ),
      }}
      meaningHeading="What the AI is asked to write"
      meaning={
        <>
          <p>
            Nothing is hidden: these are the instructions the tool sends along with your topic. They ask for 8 distinct title options in a
            mix of curiosity, how-to, listicle, bold-claim and question styles, and set these rules:
          </p>
          <ul>
            <li>under 70 characters each,</li>
            <li>no clickbait the video can&apos;t deliver,</li>
            <li>no ALL CAPS,</li>
            <li>the key words at the front,</li>
            <li>no emoji and no numbering.</li>
          </ul>
          <p>
            These are instructions, and AI models don&apos;t always follow them. That is why every title shows its own character count. You
            may get a title over 70 characters, a few more or fewer than 8 (the page shows at most 10), or two that are close to each other.
            Any title longer than 100 characters is cut to 100 before you see it, which can stop it mid-word.
          </p>
          <h3>Where the numbers come from</h3>
          <p>
            The 100 character figure is YouTube&apos;s own. Its help page on{" "}
            <a href={EDIT_HELP} target="_blank" rel="noopener noreferrer">
              editing video settings
            </a>{" "}
            says video titles have a character limit of 100 characters and can&apos;t include invalid characters. The 70 character figure is
            not a YouTube rule. YouTube&apos;s{" "}
            <a href={TITLE_TIPS} target="_blank" rel="noopener noreferrer">
              title tips
            </a>{" "}
            only say that viewers may see part of a title and suggest keeping it short with the most important words near the start. We use
            70 as a rough guide for desktop search, the same assumption as our{" "}
            <Link href="/seo-tools/title-checker" className="font-medium text-accent-strong underline">
              Title Checker
            </Link>
            , which explains the cut-offs and shows a mobile preview too.
          </p>
          <h3>Why each run is different</h3>
          <p>
            The model is set to give varied answers, so the same topic produces a new list each time. Results are not saved or cached. If
            you like a title, copy it before you run the tool again.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Choosing",
          title: "How to turn a list of ideas into one title",
          content: (
            <>
              <p>A list of AI titles is raw material. A short routine helps you get from eight options to one you trust:</p>
              <ol>
                <li>
                  <strong>Check every promise.</strong> Read each title and ask whether the video shows exactly that. YouTube&apos;s{" "}
                  <a href={SPAM_POLICY} target="_blank" rel="noopener noreferrer">
                    spam and deceptive practices policy
                  </a>{" "}
                  bans titles that trick people into clicking on a video that doesn&apos;t deliver what was promised. The AI is told to avoid
                  that, but it has never seen your video.
                </li>
                <li>
                  <strong>Decide who the video is for.</strong> YouTube&apos;s title tips describe searchable titles, which say clearly what to
                  expect, and intriguing titles, which spark curiosity. How-to and question titles lean searchable. Curiosity and bold-claim
                  titles lean intriguing. Pick the style that fits where you expect people to find the video.
                </li>
                <li>
                  <strong>Mix the best parts.</strong> The strongest final title is often the subject from one suggestion and the angle from
                  another.
                </li>
                <li>
                  <strong>Add what only you know.</strong> A real number from your test, the model name of the product, your result. The AI
                  can&apos;t supply these, and they make a title specific to your video.
                </li>
                <li>
                  <strong>Read it next to your thumbnail.</strong> The two are seen together, so they should agree. You can mock them up in
                  the{" "}
                  <Link href="/thumbnail-tools/thumbnail-tester" className="font-medium text-accent-strong underline">
                    Thumbnail Tester
                  </Link>
                  .
                </li>
              </ol>
            </>
          ),
        },
        {
          eyebrow: "Know the limits",
          title: "What this tool can't do",
          content: (
            <ul>
              <li>
                <strong>Predict performance.</strong> It doesn&apos;t score titles, look up search volume or compare them with other videos. A
                title that looks good here may still get few clicks.
              </li>
              <li>
                <strong>Know your video.</strong> It only reads the topic you type. It doesn&apos;t watch the video, read a transcript or check
                facts, so claims and numbers in the titles may be wrong.
              </li>
              <li>
                <strong>Take a keyword, tone or language setting.</strong> There is one box for the topic and nothing else. The instructions
                are written in English and don&apos;t ask for any other language, so if you need titles in another language, check carefully
                what comes back.
              </li>
              <li>
                <strong>Remember past results.</strong> Nothing is stored. Leave or refresh the page and the list is gone.
              </li>
              <li>
                <strong>Test titles on real viewers.</strong> For that, YouTube offers A/B testing in Studio. The{" "}
                <Link href="/seo-tools/title-checker" className="font-medium text-accent-strong underline">
                  Title Checker
                </Link>{" "}
                page explains how it works and who can use it.
              </li>
            </ul>
          ),
        },
        {
          eyebrow: "Free use",
          title: "How the daily limit works",
          content: (
            <>
              <p>
                You can run the AI 10 times a day for free, with no account. The count is kept per visitor (by IP address), and it is shared
                by every AI tool on this site: this title generator, the{" "}
                <Link href="/seo-tools/description-generator" className="font-medium text-accent-strong underline">
                  Description Generator
                </Link>
                ,{" "}
                <Link href="/seo-tools/tag-generator" className="font-medium text-accent-strong underline">
                  Tag Generator
                </Link>
                ,{" "}
                <Link href="/seo-tools/hashtag-generator" className="font-medium text-accent-strong underline">
                  Hashtag Generator
                </Link>
                , the timestamp generator and the transcript summarizer. Three title runs and two description runs leave you five.
              </p>
              <p>
                The day starts at midnight UTC, so the count resets then, not 24 hours after your first run. A run counts once your topic is
                accepted, even if the AI then fails to answer. A topic shorter than 3 characters is stopped before it is sent and doesn&apos;t
                count. When you have used all 10, the tool tells you that you&apos;ve reached the free limit.
              </p>
            </>
          ),
        },
      ]}
      faq={[
        {
          q: "Is this YouTube title generator free?",
          a: "Yes. It's free with no account. You get 10 AI generations a day, shared with the other AI tools on this site.",
        },
        {
          q: "How many titles do I get per run?",
          a: "The AI is asked for 8, and that is what you'll usually see. Because it's an AI answer, a run can return a few more or fewer; the page shows at most 10.",
        },
        {
          q: "Which AI writes the titles?",
          a: "Google's Gemini model. Your topic is sent to Google's Gemini API along with our instructions, and we don't save it.",
        },
        {
          q: "Will these titles help my video rank or go viral?",
          a: "Nobody can promise that, and this tool doesn't try. It writes suggestions from your topic only. It doesn't look at search data or your audience. Whether a title works is something your own analytics will show after you publish.",
        },
        {
          q: "Can I use the titles exactly as generated?",
          a: "You can, but check them first. Make sure each claim, number and promise matches your video, then rewrite it in your channel's voice. Treat the list as drafts.",
        },
        {
          q: "How long can a YouTube title be?",
          a: "YouTube Help says video titles have a character limit of 100 characters. The generator aims well below that, at under 70.",
          link: { text: "YouTube Help", href: EDIT_HELP },
        },
        {
          q: "Why is one of my titles shown in amber?",
          a: "It's longer than 70 characters, so it may be cut short in desktop search. 70 is our rough guide, not a YouTube rule. Paste the title into the Title Checker to see where it may be cut.",
          link: { text: "Title Checker", href: "/seo-tools/title-checker" },
        },
        {
          q: "Why do I get different titles for the same topic?",
          a: "The model is set to vary its answers, and results aren't cached, so each run writes a fresh list. Copy any title you like before running again, because each run also uses one of your 10 daily generations.",
        },
        {
          q: "What should I type in the box?",
          a: "A short description of the video: the subject, who it's for and what the viewer gets, in 3 to 200 characters. A specific line gives more specific titles than a single keyword.",
        },
        {
          q: "Can it write titles in other languages?",
          a: "There's no language setting, and our instructions to the AI are in English. If you type a topic in another language, check the results carefully, since the tool doesn't control which language comes back.",
        },
        {
          q: "Does it write titles for Shorts?",
          a: "It writes titles from any topic you describe, Shorts included, but it has no Shorts mode. YouTube Help gives one title limit for videos, 100 characters.",
        },
        {
          q: "What happens when I hit the daily limit?",
          a: "The tool shows a message that you've reached the free limit. The count resets at midnight UTC. Tools on this site that don't use AI still work.",
        },
        {
          q: "Why was my topic declined?",
          a: "Google's AI has a safety filter. If it declines a topic, the tool asks you to rephrase it. If the AI service is busy or slow, you'll see a message asking you to try again.",
        },
      ]}
      related={["/seo-tools/title-checker", "/seo-tools/description-generator", "/seo-tools/tag-generator"]}
    >
      <TitleGenerator />
    </ToolPage>
  );
}
