import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { TitleChecker } from "./title-checker";

const tool = getTool("/seo-tools/title-checker");

const EDIT_HELP = "https://support.google.com/youtube/answer/57404";
const API_TITLE = "https://developers.google.com/youtube/v3/docs/videos#snippet.title";
const TITLE_TIPS = "https://support.google.com/youtube/answer/12340300";
const AB_TEST = "https://support.google.com/youtube/answer/16391400";
const SPAM_POLICY = "https://support.google.com/youtube/answer/2801973";
const HASHTAGS = "https://support.google.com/youtube/answer/6390658";

export const metadata = pageMetadata({
  title: "YouTube Title Checker: Length and Truncation Preview",
  description:
    "Count your YouTube title against the 100 character limit, preview where it may be cut in search and on mobile, and spot all caps. Free, in your browser.",
  path: tool.path,
});

/** The four checks, exactly as the widget runs them. */
const CHECK_ROWS: [string, string, string][] = [
  ["Length limit", "100 characters or fewer", "YouTube Help"],
  ["Desktop search preview", "70 characters or fewer", "This tool's assumption"],
  ["Compact mobile card preview", "40 characters or fewer", "This tool's assumption"],
  ["All caps", "Not flagged unless the title has a letter from A to Z and no lowercase letters", "Based on YouTube's title tips"],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      dataBadge="Runs in your browser"
      heading="YouTube Title Checker"
      intro="Type or paste a video title to see its character count against YouTube's 100 character limit, a preview of where it may be cut off in desktop search and on a small mobile card, and a warning if it's written in all caps."
      updated="December 1, 2026"
      afterTool={
        <p>
          The check runs as you type, inside your browser. Your title isn&apos;t sent to us or to YouTube, nothing is saved, and there&apos;s
          no limit on how many versions you try. The two previews use fixed cut-offs that we chose. YouTube doesn&apos;t publish where it cuts
          titles, so treat them as a guide to which words are at risk, not as an exact copy of YouTube.
        </p>
      }
      howTo={[
        <>
          <strong>Paste or type your title.</strong> The counter in the corner shows how many characters you&apos;ve used out of 100. It turns
          amber past 70 and red past 100.
        </>,
        <>
          <strong>Read the four checks.</strong> A green tick means the title passes, an amber warning means it doesn&apos;t. They update with
          every key you press.
        </>,
        <>
          <strong>Look at the two previews.</strong> They show what&apos;s left after the cut, so you can see whether the words that explain
          your video are still there.
        </>,
        <>
          <strong>Edit and repeat.</strong> Move the important words forward and the extras back, then compare. Stuck for wording? Try the{" "}
          <Link href="/seo-tools/title-generator" className="font-medium text-accent-strong underline">
            AI title generator
          </Link>{" "}
          for ideas, then check them here.
        </>,
      ]}
      howToTip="Comparing a few options? Keep them in a note, paste each one in turn and write down which words survive the 40 character preview."
      resultSection={{
        eyebrow: "Worked example",
        title: "One title, checked and fixed",
        content: (
          <>
            <p>Say you&apos;re posting episode 12 of a baking series. Your first draft is this 76 character title:</p>
            <p>
              <strong>Episode 12: My Weekend Sourdough Routine and How I Finally Got an Open Crumb</strong>
            </p>
            <ul>
              <li>
                <strong>Counter:</strong> 76/100, shown in amber because it&apos;s over 70.
              </li>
              <li>
                <strong>Checks:</strong> it&apos;s within the 100 character limit and the case is mixed, so those two pass. The desktop and mobile
                checks both warn that the title runs past the cut-off.
              </li>
              <li>
                <strong>Desktop preview:</strong> &quot;Episode 12: My Weekend Sourdough Routine and How I Finally Got an Open…&quot;. The last word,
                &quot;Crumb&quot;, is gone.
              </li>
              <li>
                <strong>Mobile preview:</strong> &quot;Episode 12: My Weekend Sourdough Routine…&quot;. The result the video delivers isn&apos;t
                visible at all.
              </li>
            </ul>
            <p>
              Now move the result to the front and the episode number to the end, as YouTube&apos;s own title tips suggest:{" "}
              <strong>Open Crumb Sourdough at Home: My Weekend Routine (Episode 12)</strong>. That&apos;s 61 characters. The desktop check now
              passes and the whole title shows in that preview. The mobile preview still cuts it, but what&apos;s left reads &quot;Open Crumb
              Sourdough at Home: My Weekend…&quot;, which still tells a viewer what the video is about. Only the episode number and part of the
              second half are lost.
            </p>
            <p>
              You can type both titles into the tool above and get the same results. Whether the shorter version gets more clicks is something
              only your own analytics can show.
            </p>
          </>
        ),
      }}
      meaningHeading="What each check means"
      meaning={
        <>
          <p>
            The tool runs four checks. Only the first one is a YouTube rule. The two cut-offs are numbers we picked for the previews, and the
            all caps check follows YouTube&apos;s advice rather than a rule.
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">Check</th>
                <th scope="col">Passes when</th>
                <th scope="col">Where the number comes from</th>
              </tr>
            </thead>
            <tbody>
              {CHECK_ROWS.map(([check, passes, source]) => (
                <tr key={check}>
                  <th scope="row" className="font-normal">
                    {check}
                  </th>
                  <td>{passes}</td>
                  <td>{source}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>The 100 character limit</h3>
          <p>
            YouTube&apos;s help page on{" "}
            <a href={EDIT_HELP} target="_blank" rel="noopener noreferrer">
              editing video settings
            </a>{" "}
            says video titles have a character limit of 100 characters and can&apos;t include invalid characters. The{" "}
            <a href={API_TITLE} target="_blank" rel="noopener noreferrer">
              YouTube Data API reference
            </a>{" "}
            names those characters: a title may use any valid UTF-8 character except &lt; and &gt;. This tool counts length but doesn&apos;t
            check for those two symbols, so leave them out yourself.
          </p>

          <h3>The desktop and mobile previews</h3>
          <p>
            YouTube&apos;s{" "}
            <a href={TITLE_TIPS} target="_blank" rel="noopener noreferrer">
              thumbnail and title tips
            </a>{" "}
            say viewers may only see part of your title, but YouTube doesn&apos;t say how many characters that is in search, on the home page
            or in the app. So this tool makes an assumption: 70 characters for a desktop search result and 40 for a compact mobile card. When a
            title is longer, the preview keeps that many characters, drops any space at the end and adds an ellipsis (…). The cut can land in
            the middle of a word.
          </p>
          <p>
            A real screen won&apos;t match exactly. On screen, wide letters such as W and M take more room than narrow ones such as i and l, so
            two titles with the same count can fill different widths. Screen size and layout change it too. Use the previews to see which end of
            your title is at risk, then put the words that matter at the other end.
          </p>

          <h3>The all caps check</h3>
          <p>
            A title is flagged when it contains at least one letter from A to Z and has no lowercase letters, such as &quot;BEST BUDGET MIC
            2026&quot;. One or two capitalised words in a normal title pass. YouTube&apos;s tips ask you to limit ALL CAPS and emoji and use them
            carefully for emphasis. The check only looks at the letters A to Z, so a title written entirely in capital Cyrillic or Greek
            letters isn&apos;t flagged, and a title that is all lowercase passes too.
          </p>

          <h3>How characters are counted</h3>
          <p>
            Every character counts, including spaces, punctuation, the # of a hashtag, and any spaces at the start or end. Most letters,
            numbers and symbols count as 1. Many emoji count as 2 here, and a flag emoji counts as 4, because the tool counts the way web
            browsers store text. YouTube doesn&apos;t document how it counts emoji, so if your title is close to 100 and contains emoji, check
            the count in YouTube Studio before you publish.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "From YouTube",
          title: "What YouTube itself says about titles",
          content: (
            <>
              <p>
                YouTube&apos;s Help Center has a short list of title tips and a few rules. Here they are in brief, with links so you can read
                them in full:
              </p>
              <ul>
                <li>
                  <strong>Be accurate.</strong> The{" "}
                  <a href={TITLE_TIPS} target="_blank" rel="noopener noreferrer">
                    title tips
                  </a>{" "}
                  warn that if a title doesn&apos;t match the video, viewers may stop watching, and YouTube says that can affect discoverability.
                </li>
                <li>
                  <strong>Keep it short, important words first.</strong> The same page suggests putting episode numbers and branding at the
                  end.
                </li>
                <li>
                  <strong>Go easy on capitals and emoji.</strong> Use them for emphasis, not for the whole title.
                </li>
                <li>
                  <strong>Pick a type.</strong> YouTube describes searchable titles, which spell out what the video covers, and intriguing
                  titles, which spark curiosity in viewers who weren&apos;t looking for the topic. Which one fits depends on where you expect
                  people to find the video.
                </li>
                <li>
                  <strong>Don&apos;t mislead.</strong> The{" "}
                  <a href={SPAM_POLICY} target="_blank" rel="noopener noreferrer">
                    spam and deceptive practices policy
                  </a>{" "}
                  bans titles that trick people into clicking on a video that doesn&apos;t deliver what was promised. Its example is a title
                  offering a full sports match when the video shows only a clip.
                </li>
                <li>
                  <strong>Hashtags are allowed.</strong> According to YouTube&apos;s{" "}
                  <a href={HASHTAGS} target="_blank" rel="noopener noreferrer">
                    hashtag help page
                  </a>
                  , hashtags in a title link to a page of other videos with the same hashtag. They count toward your 100 characters like any
                  other text.
                </li>
              </ul>
            </>
          ),
        },
        {
          eyebrow: "In YouTube Studio",
          title: "Test a title after you publish",
          content: (
            <>
              <p>A checker can only look at the words. To see how viewers react, YouTube offers two things in Studio.</p>
              <ul>
                <li>
                  <strong>A/B testing.</strong> YouTube&apos;s{" "}
                  <a href={AB_TEST} target="_blank" rel="noopener noreferrer">
                    A/B test help page
                  </a>{" "}
                  says you can test up to 3 titles, thumbnails or combinations. When the test ends, the version with the highest watch time is
                  shown to all viewers, and a test should finish within two weeks. It works on computers only, needs advanced features turned
                  on, and isn&apos;t available for Shorts, scheduled live streams, Premieres that haven&apos;t ended yet, or videos that are
                  private, made for kids or for mature audiences.
                </li>
                <li>
                  <strong>Analytics.</strong> YouTube&apos;s title tips suggest looking at click-through rate on Home and Suggested in the first
                  24 hours for general viewers, and in the Subscriptions feed for subscribers.
                </li>
              </ul>
              <p>
                A sensible routine: use this page to catch length problems before you upload, then let the A/B test or your analytics tell you
                which wording works for your audience.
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
                <strong>Whether a title will get views or rank.</strong> It doesn&apos;t score titles, look at search demand or compare you with
                other videos. Passing every check only means the title fits and isn&apos;t in all caps.
              </li>
              <li>
                <strong>The exact cut-off on any device.</strong> The 70 and 40 character previews are our assumptions, not YouTube figures.
              </li>
              <li>
                <strong>Banned symbols.</strong> It doesn&apos;t warn about &lt; or &gt;, which YouTube doesn&apos;t accept in titles.
              </li>
              <li>
                <strong>Keywords, emoji use or spelling.</strong> There&apos;s no keyword field, no emoji count and no grammar check. To see the
                words other creators use for a topic, look up a video with the{" "}
                <Link href="/seo-tools/tag-extractor" className="font-medium text-accent-strong underline">
                  Tag Extractor
                </Link>{" "}
                or explore search terms with{" "}
                <Link href="/keyword-tools/keyword-research" className="font-medium text-accent-strong underline">
                  Keyword Research
                </Link>
                .
              </li>
              <li>
                <strong>How the title looks with your thumbnail.</strong> The previews use a grey box. For a mockup with your own image, use
                the{" "}
                <Link href="/thumbnail-tools/thumbnail-tester" className="font-medium text-accent-strong underline">
                  Thumbnail Tester
                </Link>
                .
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "How long can a YouTube title be?",
          a: "100 characters. YouTube Help says video titles have a character limit of 100 characters and can't include invalid characters. The counter above shows how many you've used.",
          link: { text: "YouTube Help", href: EDIT_HELP },
        },
        {
          q: "How many characters of a title show before it's cut off?",
          a: "YouTube doesn't publish a number. It only says viewers may only see part of your title. This tool previews a cut at 70 characters for desktop search and 40 for a compact mobile card, but those are our assumptions, and real screens vary.",
        },
        {
          q: "What's the best length for a YouTube title?",
          a: "YouTube doesn't give one. Its advice is to keep titles short and put the most important words near the beginning. In practice, make sure the first 40 characters or so still make sense on their own, and use the rest for detail you can afford to lose.",
          link: { text: "Its advice", href: TITLE_TIPS },
        },
        {
          q: "Which characters can't I use in a YouTube title?",
          a: "The YouTube Data API reference says a title may contain any valid UTF-8 character except < and >. This tool doesn't check for those two, so remove them yourself.",
          link: { text: "YouTube Data API reference", href: API_TITLE },
        },
        {
          q: "Do emoji count as more than one character?",
          a: "In this tool, many emoji count as 2 and flag emoji as 4, because it counts the way browsers store text. YouTube doesn't document how it counts them, so if you're near 100 with emoji in the title, check the count in YouTube Studio.",
        },
        {
          q: "Do spaces and punctuation count?",
          a: "Yes. Every space, comma, bracket and # counts as a character, including spaces at the start or end of the title.",
        },
        {
          q: "Why does the tool flag my title as all caps?",
          a: "It flags a title that has at least one letter from A to Z and no lowercase letters. YouTube's title tips say to limit ALL CAPS and use capitals for emphasis. Write the title normally and capitalise one word if you want to stress it.",
        },
        {
          q: "Is the same limit used for Shorts?",
          a: "YouTube Help gives one title limit for videos, 100 characters, and doesn't list a separate one for Shorts. This tool has no Shorts preview; its two previews are a desktop search result and a compact mobile card.",
        },
        {
          q: "Can I put hashtags in a title?",
          a: "Yes. YouTube's hashtag help page says hashtags in a title or description link to a page of other videos using the same hashtag. Each one counts toward the 100 characters.",
          link: { text: "hashtag help page", href: HASHTAGS },
        },
        {
          q: "Will a shorter title rank higher or get more clicks?",
          a: "YouTube doesn't say that length affects ranking, and this tool can't predict clicks. YouTube Studio's A/B test can compare up to 3 titles on a real video and keeps the one with the highest watch time.",
          link: { text: "A/B test", href: AB_TEST },
        },
        {
          q: "Can I check a title that's already on YouTube?",
          a: "Yes. Copy the title from the video page and paste it in. To see a published video's tags and title keywords as well, use the Tag Extractor.",
          link: { text: "Tag Extractor", href: "/seo-tools/tag-extractor" },
        },
        {
          q: "Is my title stored or sent anywhere?",
          a: "No. The checks run in your browser. What you type isn't sent to our server or to YouTube, and it's gone when you leave the page.",
        },
        {
          q: "Is it free? Is there a limit?",
          a: "It's free, needs no account, and lets you check as many titles as you like, because the checks don't use our server.",
        },
      ]}
      related={["/seo-tools/title-generator", "/thumbnail-tools/thumbnail-tester", "/keyword-tools/keyword-research"]}
    >
      <TitleChecker />
    </ToolPage>
  );
}
