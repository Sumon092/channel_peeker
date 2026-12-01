import Link from "next/link";
import { KeywordTool } from "@/components/ui/keyword-tool";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";

const tool = getTool("/keyword-tools/keyword-research");

const PREDICTIONS_HELP = "https://support.google.com/youtube/answer/9872296";
const SEARCH_HELP = "https://support.google.com/youtube/answer/16090438";
const TAGS_HELP = "https://support.google.com/youtube/answer/146402";
const TRENDS_HELP = "https://support.google.com/youtube/answer/11962757";
const RESEARCH_HELP = "https://support.google.com/youtube/answer/17232321";

export const metadata = pageMetadata({
  title: "YouTube Keyword Research Tool: Free Keyword Generator",
  description:
    "Turn one seed keyword into a list of real YouTube search suggestions, with A to J and question variations. Free, no signup, no invented search volumes.",
  path: tool.path,
});

/** The 16 lookups one run makes, with the new phrases each added for "home espresso" on December 1, 2026 (same lookups, same order as the tool). */
const LOOKUP_ROWS: [string, string, string][] = [
  ["Your keyword on its own", "home espresso", "9"],
  ["Your keyword plus each letter from a to j (10 lookups)", "home espresso a, home espresso b, and so on", "56"],
  ["how to + your keyword", "how to home espresso", "10"],
  ["why + your keyword", "why home espresso", "0"],
  ["what is + your keyword", "what is home espresso", "1"],
  ["can you + your keyword", "can you home espresso", "0"],
  ["is it + your keyword", "is it home espresso", "0"],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      dataBadge="YouTube search suggestions"
      heading="YouTube Keyword Research Tool"
      intro="Type one seed keyword and get a list of phrases from YouTube's own search suggestions: the base suggestions, letter variations from A to J and question forms. Copy the whole list with one click."
      updated="December 1, 2026"
      afterTool={
        <p>
          When you type in YouTube&apos;s search box, it offers ways to finish your search. Those suggestions are the closest thing to a
          public record of how viewers phrase what they want. Collecting them by hand means typing your topic again and again with a
          different letter each time. This tool does that for you: 16 lookups for one keyword, merged into one list with the duplicates
          removed. It shows phrases only. There are no search volume numbers, because YouTube doesn&apos;t publish any.
        </p>
      }
      howTo={[
        <>
          <strong>Type a seed keyword.</strong> Use the plain topic of your video in two or three words, such as &quot;home espresso&quot;.
          It needs at least 3 characters and can be up to 80.
        </>,
        <>
          <strong>Press Find keywords.</strong> The tool asks YouTube&apos;s suggestion service for your keyword on its own, with each
          letter from a to j after it, and with five question openers in front of it.
        </>,
        <>
          <strong>Copy and shortlist.</strong> Copy all puts every phrase on your clipboard, one per line. Paste the list into a sheet or a
          note and keep the phrases that match a video you can make well.
        </>,
      ]}
      howToTip="Got few results? Shorten the seed to its two or three core words. Then run your best finds again as new seeds to go deeper."
      resultSection={{
        eyebrow: "A real run",
        title: "What one search gives you",
        content: (
          <>
            <p>
              We ran the same 16 lookups for &quot;home espresso&quot; on December 1, 2026 and got 76 different phrases. This is where they
              came from:
            </p>
            <table>
              <thead>
                <tr>
                  <th scope="col">Lookup</th>
                  <th scope="col">What is sent for this seed</th>
                  <th scope="col">New phrases</th>
                </tr>
              </thead>
              <tbody>
                {LOOKUP_ROWS.map(([lookup, sent, added]) => (
                  <tr key={lookup}>
                    <th scope="row" className="font-normal">
                      {lookup}
                    </th>
                    <td>{sent}</td>
                    <td className="tabular-nums">{added}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>A few things in that run are worth knowing before you read your own list:</p>
            <ul>
              <li>
                <strong>The count changes with the topic.</strong> Above the list you see the number of phrases found for your seed. In our
                run the letter b brought back 10 new phrases and the letter j brought back none. Three of the five question openers found
                nothing at all, because &quot;why home espresso&quot; isn&apos;t how anyone would phrase a search.
              </li>
              <li>
                <strong>Phrases don&apos;t always start with your seed.</strong> YouTube rearranges and extends it. Our list included
                &quot;espresso at home without machine&quot;, &quot;best home espresso grinder&quot; and &quot;how to steam milk with home
                espresso machine&quot;.
              </li>
              <li>
                <strong>Expect some noise.</strong> We also got brand names, a creator&apos;s name, phrases with a year in them and a few
                in other languages. The tool doesn&apos;t filter these out. It shows what YouTube returned.
              </li>
              <li>
                <strong>The order is not a ranking.</strong> Phrases appear in the order they were collected: the plain seed first, then
                the letters a to j, then the questions. A phrase near the top is not searched more than one near the bottom.
              </li>
            </ul>
            <p>
              Suggestions change over time, so your list for the same seed may differ from ours. We also save each lookup for up to 24
              hours, so running the same seed twice in a day normally gives the same list.
            </p>
          </>
        ),
      }}
      meaningHeading="What a suggestion tells you, and what it doesn't"
      meaning={
        <>
          <p>
            Every phrase in the list is a <strong>YouTube search prediction</strong>. YouTube&apos;s{" "}
            <a href={PREDICTIONS_HELP} target="_blank" rel="noopener noreferrer">
              help page on predictions
            </a>{" "}
            says they come from possible search terms related to what you&apos;re typing and from &quot;what other people have already
            searched for&quot;, and that they are chosen &quot;based on factors like popularity or similarity&quot;.
          </p>
          <p>That gives you two honest readings of the list:</p>
          <ul>
            <li>
              <strong>The wording is real.</strong> These are phrases YouTube itself offers to viewers. That is useful when you write a
              title or the opening lines of a description.
            </li>
            <li>
              <strong>There is some interest, but nobody outside YouTube knows how much.</strong> The same help page lists &quot;The search
              term isn&apos;t popular&quot; and &quot;The search term is too new&quot; among the reasons a term gets no predictions. So a
              phrase that does appear has cleared some bar. YouTube doesn&apos;t say where that bar is, and a prediction can also be picked
              for similarity.
            </li>
          </ul>

          <h3>Why there are no search volume numbers</h3>
          <p>
            YouTube has no public keyword planner and doesn&apos;t publish search counts for keywords. A tool that shows a monthly number
            next to a YouTube keyword is showing something else, such as Google web search volume used as a stand-in, or its own estimate.
            Those numbers can still help you compare two phrases, but they are not YouTube&apos;s figures. We would rather show you nothing
            than a number we can&apos;t stand behind. This tool has no difficulty or competition score either.
          </p>

          <h3>Where the suggestions come from</h3>
          <p>
            Our server asks the public suggestion service behind YouTube&apos;s search box, set to English. It is not the YouTube Data API,
            and Google doesn&apos;t document it for developers, so its behaviour can change without notice. The lookups are made by our
            server and not by your browser. That means your YouTube account, search history and watch history play no part. YouTube says
            its own search box may show you personalized predictions, so the dropdown you see there can differ from this list.
          </p>
          <p>Nothing you type is sent to an AI model, and you don&apos;t need an account.</p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Without a tool",
          title: "How to do YouTube keyword research on YouTube itself",
          content: (
            <>
              <p>You can get the same kind of ideas for free inside YouTube. It only takes longer.</p>
              <ul>
                <li>
                  <strong>Use the search box.</strong> Type your topic and read the predictions. Then add a space and one letter, and read
                  them again. Repeat for more letters, and try a question opener such as &quot;how to&quot; in front. This is what the
                  tool automates.
                </li>
                <li>
                  <strong>Allow for personalization.</strong> YouTube says you may see personalized predictions whether you&apos;re signed
                  in or signed out. To switch them off, it tells you to turn off and delete your search history and watch history.
                  Trending searches for your area can still appear.
                </li>
                <li>
                  <strong>Check YouTube Studio if you have a channel.</strong> YouTube&apos;s{" "}
                  <a href={TRENDS_HELP} target="_blank" rel="noopener noreferrer">
                    Trends tab
                  </a>{" "}
                  shows top searches based on your own audience over the last 28 days. It can also show an audience interest level that
                  &quot;ranges from very low to very high&quot;. The newer{" "}
                  <a href={RESEARCH_HELP} target="_blank" rel="noopener noreferrer">
                    Research page
                  </a>{" "}
                  under Insights shows high-performing videos for a topic you enter. YouTube has been rolling out an updated Studio since
                  July 2026, so the menus on your screen may differ.
                </li>
              </ul>
              <p>
                Studio is where YouTube shares a demand signal of its own, and it gives a level, not a count. Use it together with a
                suggestion list: the list gives you wording, Studio tells you what your own viewers look for.
              </p>
            </>
          ),
        },
        {
          eyebrow: "From list to video",
          title: "How to pick keywords from the list and where to use them",
          content: (
            <>
              <p>A list of 70 phrases is raw material. Three checks turn it into a short plan.</p>
              <ul>
                <li>
                  <strong>Can you make that exact video?</strong> Drop the brand names, creator names and off-topic phrases first. Keep
                  the ones where you could answer the search fully.
                </li>
                <li>
                  <strong>Is the phrase specific?</strong> &quot;Home espresso&quot; could mean anything. &quot;How to clean home espresso
                  machine&quot; tells you what the viewer wants and what the video must show. For only the longer phrases, use the{" "}
                  <Link href="/keyword-tools/long-tail-finder">Long-tail Finder</Link>. For terms around your topic, use{" "}
                  <Link href="/keyword-tools/related-keywords">Related Keywords</Link>.
                </li>
                <li>
                  <strong>Who already ranks for it?</strong> Search the phrase on YouTube, or run it through the{" "}
                  <Link href="/keyword-tools/keyword-difficulty">Keyword Difficulty</Link> tool, and look at the videos on top. If you
                  can&apos;t see how your video would serve that search better, pick a narrower phrase.
                </li>
              </ul>
              <p>
                Then use the phrase where YouTube says it looks. Its page on{" "}
                <a href={SEARCH_HELP} target="_blank" rel="noopener noreferrer">
                  how search works
                </a>{" "}
                names relevance, engagement and quality as the three key elements. For relevance it looks at &quot;how well the title,
                tags, description, and video content match your search query&quot;. So say the phrase naturally in the title, in the
                description and in the video itself.
              </p>
              <p>
                Don&apos;t spend long on tags. YouTube&apos;s{" "}
                <a href={TAGS_HELP} target="_blank" rel="noopener noreferrer">
                  help page on tags
                </a>{" "}
                calls the title, thumbnail and description &quot;more important pieces of metadata&quot; and says tags &quot;play a minimal
                role in your video&apos;s discovery&quot;, unless your topic is commonly misspelled. And a keyword only gets you
                considered. For engagement, YouTube looks at things like the watch time a video gets for a particular search, so the video
                has to deliver what the phrase promises.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Limits",
          title: "What this tool can't do",
          content: (
            <ul>
              <li>
                <strong>No search volume, trend, CPC or difficulty score.</strong> You get phrases and a count of how many were found.
              </li>
              <li>
                <strong>English setting only.</strong> You can&apos;t choose a country or a language. You can type a seed in another
                language, but local phrases may be missing.
              </li>
              <li>
                <strong>Ten letters, five questions.</strong> This page runs the letters a to j and the openers how to, why, what is, can
                you and is it. It doesn&apos;t try digits or the letters k to z. The Long-tail Finder runs all 26 letters.
              </li>
              <li>
                <strong>No filters or file export.</strong> You can&apos;t sort the list or download a CSV. Copy all gives you plain text
                that pastes into any spreadsheet, one phrase per row.
              </li>
              <li>
                <strong>No bulk mode.</strong> One seed per search, with a shared limit of 30 tool runs per hour.
              </li>
              <li>
                <strong>It can&apos;t promise a ranking.</strong> A suggested phrase is a search YouTube expects people to make. Using it
                doesn&apos;t mean your video will show up for it.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "Where do the keywords come from?",
          a: "From YouTube's search predictions, the suggestions that appear as you type in YouTube's search box. The tool looks up your seed on its own, with each letter from a to j after it, and with five question openers in front, then merges the results and removes duplicates.",
        },
        {
          q: "Does this tool show YouTube search volume?",
          a: "No. YouTube doesn't publish search volume for keywords, so there is no official number to show. Tools that display monthly volumes for YouTube keywords use other data, such as Google web search volume, or their own estimates. This tool shows the suggested phrases and nothing else.",
        },
        {
          q: "Is there an official YouTube keyword tool?",
          a: "Not a public one with search counts. Creators can open the Trends tab in YouTube Studio to see top searches based on their audience, with an interest level from very low to very high. It needs a channel and shows levels, not numbers.",
          link: { text: "Trends tab in YouTube Studio", href: TRENDS_HELP },
        },
        {
          q: "Does a suggestion mean lots of people search for that phrase?",
          a: "It means YouTube considers it a likely search. YouTube says predictions are based on factors like popularity or similarity, and that unpopular or very new terms may get no predictions. It doesn't say how many searches a phrase needs, so treat a suggestion as a sign of interest, not a measurement.",
          link: { text: "YouTube says", href: PREDICTIONS_HELP },
        },
        {
          q: "Why did I get only a few phrases, or none?",
          a: "Long or unusual seeds have few predictions. Shorten the seed to its two or three core words and try again. Question lookups often come back empty too, because a phrase like 'why home espresso' isn't a natural search.",
        },
        {
          q: "Why is my list different from what I see on YouTube?",
          a: "YouTube can personalize the predictions in its search box using your search and watch history, and it adds trending searches for your area. This tool's lookups come from our server with the English setting and no account, and each lookup is saved for up to 24 hours.",
        },
        {
          q: "Is the list sorted by popularity?",
          a: "No. Phrases are listed in the order they were collected: suggestions for the plain seed, then for the letters a to j, then for the question openers. Position in the list says nothing about how often a phrase is searched.",
        },
        {
          q: "Where should I put a keyword in my video?",
          a: "In the title and the description, worded naturally, and in what you say in the video. YouTube says its search system looks at how well the title, tags, description and video content match the search query.",
          link: { text: "YouTube says", href: SEARCH_HELP },
        },
        {
          q: "Should I paste these phrases into my tags?",
          a: "A few relevant ones are fine, but don't expect much. YouTube's help page on tags says they do little for a video's discovery and are mostly useful when your topic is commonly misspelled. It also says adding excessive tags to the description is against its spam policies.",
          link: { text: "YouTube's help page on tags", href: TAGS_HELP },
        },
        {
          q: "Are YouTube keywords the same as Google keywords?",
          a: "Not always. This tool reads YouTube's predictions, not Google web search's. When we looked up 'home espresso' in both on December 1, 2026, each returned 10 suggestions and only three were the same. If you also want your videos found through Google, research both.",
        },
        {
          q: "Does it work for Shorts?",
          a: "Yes, as a source of ideas. The tool doesn't separate Shorts from long videos, so the phrases can be used for either. For search terms specific to Shorts, the Trends tab in YouTube Studio has its own card.",
        },
        {
          q: "Is the tool free, and is there a limit?",
          a: "It is free and needs no account. To keep it available for everyone there is a limit of 30 tool runs per hour per visitor, shared with our other tools. If you hit it, wait a little and try again.",
        },
      ]}
      related={["/keyword-tools/long-tail-finder", "/keyword-tools/keyword-difficulty", "/keyword-tools/related-keywords", "/seo-tools/title-generator"]}
    >
      <KeywordTool mode="research" placeholder="e.g. home espresso" emptyNote="No suggestions found. Try a broader seed keyword." />
    </ToolPage>
  );
}
