import Link from "next/link";
import { KeywordTool } from "@/components/ui/keyword-tool";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";

const tool = getTool("/keyword-tools/long-tail-finder");

const PREDICTIONS_HELP = "https://support.google.com/youtube/answer/9872296";
const SEARCH_HELP = "https://support.google.com/youtube/answer/16090438";
const TRENDS_HELP = "https://support.google.com/youtube/answer/11962757";
const TAGS_HELP = "https://support.google.com/youtube/answer/146402";
const TITLE_HELP = "https://support.google.com/youtube/answer/12340300";

/** Phrases from our own run of the seed "sourdough" on December 1, 2026, grouped by what the searcher seems to want. */
const PATTERN_ROWS: [string, string, string][] = [
  ["A problem", "sourdough too much water", "Someone is stuck right now. A short video that fixes this one thing fits the search."],
  ["A comparison", "sourdough vs yeast bread", "The viewer is choosing between two things. Cover both sides and give a verdict."],
  ["A limit on tools", "sourdough without dutch oven", "They want the result without the usual equipment. Show that exact method."],
  ["An exact dish", "sourdough jalapeno cheddar bread", "They already know what they want to make. A recipe with that name in the title matches."],
  ["A creator's name", "sourdough zack d films", "They are looking for one channel's video. This is not an opening for you."],
  ["Another language", "sourdough kya hota hai", "A Hindi question written in Latin letters. Only useful if you make videos in that language."],
];

export const metadata = pageMetadata({
  title: "YouTube Long Tail Keyword Finder: Free, No Signup",
  description:
    "Type a topic and get the YouTube search suggestions that are four words or longer, gathered from 27 lookups. Free, no signup, no made-up search volumes.",
  path: tool.path,
});

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      dataBadge="YouTube search suggestions"
      heading="YouTube Long Tail Keyword Finder"
      highlight="Long Tail Keyword Finder"
      intro="Type a topic and get the longer phrases YouTube suggests for it: every search suggestion of four words or more, collected from your topic plus each letter from A to Z."
      updated="December 1, 2026"
      afterTool={
        <p>
          When you type in YouTube&apos;s search bar, it shows a short list of suggestions. This tool asks for those suggestions 27 times (your
          topic alone, then your topic followed by a, b, c and so on to z), removes repeats, and keeps only the phrases with four or more
          words. You get a plain list to copy. There are no search volumes or scores next to the phrases, because YouTube doesn&apos;t
          publish search volumes and we don&apos;t guess them.
        </p>
      }
      howTo={[
        <>
          <strong>Type a seed keyword.</strong> One to three words work best, such as &quot;sourdough&quot; or &quot;sourdough
          bread&quot;. It needs at least 3 characters and can be up to 80.
        </>,
        <>
          <strong>Press Find keywords.</strong> The tool collects YouTube&apos;s suggestions for your seed and for your seed plus each
          letter of the alphabet, then drops every phrase shorter than four words.
        </>,
        <>
          <strong>Read the list.</strong> The number at the top is how many phrases passed the filter. Copy all puts the whole list on
          your clipboard, one phrase per line.
        </>,
        <>
          <strong>Check before you film.</strong> Search the phrase on YouTube and look at what already ranks, or compare the channels
          with the{" "}
          <Link href="/keyword-tools/keyword-difficulty" className="font-medium text-accent-strong underline">
            Keyword Difficulty
          </Link>{" "}
          tool.
        </>,
      ]}
      howToTip="If a one-word seed returns only a few phrases, add a word. Suggestions for a two-word seed are longer to begin with, so more of them reach four words."
      resultSection={{
        eyebrow: "A worked example",
        title: "What a search for \"sourdough\" returned",
        content: (
          <>
            <p>
              We ran the same 27 lookups the tool makes for the seed <strong>sourdough</strong> on December 1, 2026. Suggestions change
              over time and by region, so your list will not match ours exactly, but the shape will be similar.
            </p>
            <ul>
              <li>
                <strong>What came back:</strong> 26 of the 27 lookups returned 10 suggestions each. &quot;sourdough x&quot; returned 2.
              </li>
              <li>
                <strong>After removing repeats:</strong> 243 different phrases. Most were short, like &quot;sourdough pizza&quot; and
                &quot;sourdough bread recipe&quot;.
              </li>
              <li>
                <strong>After the four-word filter:</strong> 44 phrases. Those 44 are what the tool shows.
              </li>
            </ul>
            <p>The phrases that passed fall into a few groups, and they are not equally useful:</p>
            <table>
              <thead>
                <tr>
                  <th scope="col">What the searcher wants</th>
                  <th scope="col">Phrase from our run</th>
                  <th scope="col">How to read it</th>
                </tr>
              </thead>
              <tbody>
                {PATTERN_ROWS.map(([kind, phrase, note]) => (
                  <tr key={phrase}>
                    <th scope="row" className="font-normal">
                      {kind}
                    </th>
                    <td>{phrase}</td>
                    <td>{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              Then we changed the seed to <strong>sourdough bread</strong>. The lookups returned about the same number of different
              phrases (249), but 118 of them had four or more words. A longer seed gives you a longer list, on a narrower topic.
            </p>
            <p>
              Two more things you will notice. Phrases don&apos;t always start with your seed: &quot;quick sourdough discard recipes&quot;
              came from the &quot;sourdough q&quot; lookup. And the order is the order of the lookups: suggestions for the bare seed
              first, then a to z. It is not a ranking by popularity.
            </p>
          </>
        ),
      }}
      meaningHeading="What the list tells you, and what it doesn't"
      meaning={
        <>
          <p>
            Every phrase in the list is a <strong>search prediction</strong> from YouTube, the same kind you see under the search bar.
            YouTube&apos;s{" "}
            <a href={PREDICTIONS_HELP} target="_blank" rel="noopener noreferrer">
              help page on predictions
            </a>{" "}
            says they &quot;come from possible search terms related to what you&apos;re looking for and what other people have already
            searched for&quot;, and that YouTube makes them &quot;based on factors like popularity or similarity&quot;. So a phrase in the
            list is a sign that people search this way. It is not a count of how many do.
          </p>

          <h3>How the tool decides a phrase is long tail</h3>
          <p>
            By one rule only: the phrase has four or more words, counted by the spaces between them. Numbers and short words count, so
            &quot;sourdough a to z&quot; passes. The tool does not measure demand or competition.
          </p>
          <p>
            That matters, because &quot;long tail&quot; really describes demand, not length. It means the huge number of specific
            searches that are each made less often than a broad term like &quot;sourdough&quot;. Longer phrases are usually more
            specific, which is why word count is a fair shortcut. It is still a shortcut. A four-word phrase can be very popular and
            crowded with big channels, and a rare two-word phrase is long tail too, but this filter will not show it. For shorter
            phrases, use{" "}
            <Link href="/keyword-tools/keyword-research">Keyword Research</Link>, which keeps suggestions of every length.
          </p>

          <h3>What you see in the result</h3>
          <ul>
            <li>
              <strong>The count and your seed:</strong> for example &quot;44 phrases for sourdough&quot;.
            </li>
            <li>
              <strong>The phrases:</strong> one tag per phrase, written the way YouTube returned it.
            </li>
            <li>
              <strong>Copy all:</strong> copies every phrase, one per line, ready to paste into a spreadsheet or notes.
            </li>
          </ul>
          <p>
            That is everything. There are no columns for volume, competition or trend, and no hidden paid version that adds them. If a
            site shows an exact monthly search number for a YouTube phrase, it is an estimate or a figure borrowed from Google web
            search, because YouTube does not publish those numbers.
          </p>

          <h3>Why a specific phrase can suit a small channel</h3>
          <p>
            YouTube explains{" "}
            <a href={SEARCH_HELP} target="_blank" rel="noopener noreferrer">
              how its search works
            </a>{" "}
            in terms of relevance, engagement and quality. For relevance it looks at &quot;how well the title, tags, description, and
            video content match your search query&quot;. A video made to answer one exact question can match that question closely. That
            is the honest case for specific phrases. It is not a promise: YouTube also weighs watch time and signals of channel
            expertise, and no tool can tell you where a video will rank.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Without a tool",
          title: "How to find long tail keywords on YouTube yourself",
          content: (
            <>
              <p>You can do by hand what this tool does. It is slower, but it helps to know the method.</p>
              <ol>
                <li>
                  Open YouTube in a private or incognito window. YouTube says you may see personalized predictions whether you&apos;re
                  signed in or signed out, based on your search and watch history, so a window with no history keeps most of your own
                  habits out of the list.
                </li>
                <li>Type your topic, then a space, then the letter a. Write down the suggestions with four or more words.</li>
                <li>Replace the a with b, and keep going to z.</li>
                <li>
                  Try question words in front of the topic as well, such as &quot;how to&quot; or &quot;why&quot;. This tool does not do
                  that step, but{" "}
                  <Link href="/keyword-tools/keyword-research">Keyword Research</Link> does.
                </li>
              </ol>
              <p>
                If you have a channel, YouTube Studio gives you one thing no outside tool can. Its trends and research pages let you{" "}
                <a href={TRENDS_HELP} target="_blank" rel="noopener noreferrer">
                  explore what viewers are searching for
                </a>
                , and may show an interest level for a search that &quot;ranges from very low to very high&quot;. That is the closest
                thing to official search demand you will get. YouTube notes that some of these insights are limited to certain
                countries, languages and devices, and the Studio layout was being updated during 2026, so the menus may look different
                for you.
              </p>
            </>
          ),
        },
        {
          eyebrow: "From phrase to video",
          title: "How to pick phrases and use them",
          content: (
            <>
              <ul>
                <li>
                  <strong>Pick phrases you can fully answer.</strong> A good phrase names a problem, a comparison or a limit, as in the
                  table above. If you can&apos;t answer it better than a general video would, skip it.
                </li>
                <li>
                  <strong>Skip names and other languages.</strong> A phrase with a creator&apos;s or brand&apos;s name is a search for
                  them. A phrase in a language you don&apos;t film in is not for you.
                </li>
                <li>
                  <strong>Look at the results first.</strong> Search the phrase on YouTube. If the top videos already answer it exactly
                  and come from large channels, move to the next phrase. If they only touch on it, that is a gap.
                </li>
                <li>
                  <strong>One phrase, one video.</strong> Several phrases often ask the same thing in different words
                  (&quot;sourdough bread no oven&quot;, &quot;sourdough bread on stove&quot;). Treat them as one topic, not several
                  videos.
                </li>
                <li>
                  <strong>Put the phrase where it reads naturally.</strong> YouTube&apos;s{" "}
                  <a href={TITLE_HELP} target="_blank" rel="noopener noreferrer">
                    title tips
                  </a>{" "}
                  say to be accurate and to &quot;put the most important words near the beginning&quot;. Use the phrase, or a natural
                  version of it, in the title and say what the video covers in the description. Our{" "}
                  <Link href="/seo-tools/title-generator">Title Generator</Link> can help with wording, and the{" "}
                  <Link href="/seo-tools/description-generator">YouTube description generator</Link> drafts a description around the
                  phrase.
                </li>
                <li>
                  <strong>Don&apos;t paste the list into your tags.</strong> YouTube says{" "}
                  <a href={TAGS_HELP} target="_blank" rel="noopener noreferrer">
                    tags
                  </a>{" "}
                  &quot;play a minimal role in your video&apos;s discovery&quot;, and that adding excessive tags to a description is
                  against its spam policies.
                </li>
                <li>
                  <strong>Make the video match the phrase.</strong> If the title promises &quot;without dutch oven&quot;, the video has to
                  show that. YouTube warns that when a title is not accurate, &quot;viewers may stop watching, which can impact
                  discoverability&quot;.
                </li>
              </ul>
            </>
          ),
        },
        {
          eyebrow: "Know the limits",
          title: "What this tool can't tell you",
          content: (
            <ul>
              <li>
                <strong>How many people search a phrase.</strong> There is no volume here, exact or estimated. Two phrases side by side
                in the list can have very different demand.
              </li>
              <li>
                <strong>How hard a phrase is.</strong> The list says nothing about the videos that already rank.
              </li>
              <li>
                <strong>Suggestions for one country or language.</strong> The tool has no country or language setting. It asks for
                suggestions with the interface language set to English and lets YouTube choose the region, so phrases from other
                countries can be mixed in, as &quot;sourdough kya hota hai&quot; was in our run.
              </li>
              <li>
                <strong>Everything people search.</strong> Each lookup returns at most about ten suggestions, so 27 lookups can never
                show more than about 270 phrases before the filter. Phrases that only appear after a second word, a number or a question
                word are missed.
              </li>
              <li>
                <strong>Phrases YouTube holds back.</strong> YouTube says a term may get no predictions when it &quot;isn&apos;t
                popular&quot;, is &quot;too new&quot;, or breaks its policies. A topic that started trending this week may not appear
                yet.
              </li>
              <li>
                <strong>Languages written without spaces.</strong> Words are counted by spaces, so phrases in Japanese, Chinese or Thai
                will rarely pass the four-word filter.
              </li>
              <li>
                <strong>Changes from the last few hours.</strong> We keep each lookup for up to 24 hours, so the same seed gives the same
                list during that time.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "What is a long tail keyword on YouTube?",
          a: "It is a specific search phrase that fewer people type than a broad term. \"Sourdough\" is broad. \"Sourdough without dutch oven\" is long tail. The name comes from demand, not length, but longer phrases are usually more specific, so this tool uses length as its test.",
        },
        {
          q: "How does this tool decide what counts as long tail?",
          a: "It keeps every suggestion that has four or more words, counted by spaces, and drops the rest. It does not look at search demand or competition, so treat the list as candidates to check, not as a ranking.",
        },
        {
          q: "Where do the phrases come from?",
          a: "From YouTube's search predictions, the suggestions that appear as you type in the search bar. We request them for your seed and for your seed followed by each letter from a to z. Nothing is written by AI.",
          link: { text: "YouTube's search predictions", href: PREDICTIONS_HELP },
        },
        {
          q: "Does it show search volume?",
          a: "No. YouTube does not publish search volume for phrases, and we don't invent numbers. Exact monthly figures on other sites are estimates or come from Google web search. Read How we calculate for the way our tools handle data.",
          link: { text: "How we calculate", href: "/methodology" },
        },
        {
          q: "Does a suggestion mean a lot of people search for it?",
          a: "It means YouTube thinks the phrase is a likely search, based on what others have searched and on factors like popularity or similarity. It does not tell you how many people search it, and one suggestion can be far more popular than the next.",
        },
        {
          q: "Are long tail keywords easier to rank for?",
          a: "Often there are fewer videos made for one exact phrase, and a video that answers it directly matches the search well. But nothing is guaranteed. YouTube says its search also weighs engagement, such as watch time for that search, and quality signals about the channel.",
          link: { text: "YouTube says its search", href: SEARCH_HELP },
        },
        {
          q: "Why did I get so few phrases, or none?",
          a: "Short, broad seeds mostly return two and three word suggestions, and those are filtered out. Add a word to the seed (\"sourdough bread\" gave us 118 phrases where \"sourdough\" gave 44), check the spelling, or try a more common name for the topic.",
        },
        {
          q: "Why are some phrases in another language or about another country?",
          a: "The tool doesn't set a country, so YouTube picks the region for the suggestions, and popular searches from other places can appear. Ignore the ones that don't fit your audience.",
        },
        {
          q: "Why do I see creator or channel names in the list?",
          a: "People often search a topic together with the name of a creator they already watch, and YouTube suggests those searches too. They show who is known for the topic, but they are not phrases to build your own video around.",
        },
        {
          q: "Is the list sorted by popularity?",
          a: "No. Phrases appear in the order the lookups ran: suggestions for the seed alone, then for the seed plus a, plus b, and so on. Within one lookup they keep the order YouTube returned.",
        },
        {
          q: "Can I enter a four-word phrase as the seed?",
          a: "Yes, up to 80 characters. Then nearly every suggestion already has four or more words, so the filter removes little and the tool works as a plain suggestion finder for that phrase. Very long seeds often get few suggestions.",
        },
        {
          q: "What is the difference between this and the Keyword Research tool?",
          a: "Keyword Research keeps suggestions of every length and adds question forms such as \"how to\". This tool checks more letters (all 26) and shows only phrases of four or more words.",
          link: { text: "Keyword Research", href: "/keyword-tools/keyword-research" },
        },
        {
          q: "Should I use these phrases as tags?",
          a: "You can add one or two that describe the video, but don't expect much. YouTube's help page on tags says they matter little for discovery, and that the title, thumbnail and description do more.",
          link: { text: "YouTube's help page on tags", href: TAGS_HELP },
        },
        {
          q: "Is it free? Is there a limit?",
          a: "It is free and needs no account. To keep the tools fast for everyone, each visitor can do 30 tool runs an hour, shared across our tools. One run makes all 27 lookups. Your seed is sent to our server and to YouTube's suggestion service, and to no AI service.",
        },
      ]}
      related={[
        "/keyword-tools/keyword-research",
        "/keyword-tools/related-keywords",
        "/keyword-tools/keyword-difficulty",
        "/seo-tools/title-generator",
        "/seo-tools/description-generator",
        "/seo-tools/tag-generator",
        "/seo-tools/hashtag-generator",
        "/seo-tools/video-seo-score",
      ]}
    >
      <KeywordTool mode="longtail" placeholder="e.g. sourdough" emptyNote="No 4+ word phrases found. Try a broader or different seed." />
    </ToolPage>
  );
}
