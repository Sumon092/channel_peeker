import Link from "next/link";
import { KeywordTool } from "@/components/ui/keyword-tool";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";

const tool = getTool("/keyword-tools/related-keywords");

const PREDICTIONS_HELP = "https://support.google.com/youtube/answer/9872296";
const SEARCH_HELP = "https://support.google.com/youtube/answer/16090438";
const TAGS_HELP = "https://support.google.com/youtube/answer/146402";
const TRENDS_HELP = "https://support.google.com/youtube/answer/11962757";

export const metadata = pageMetadata({
  title: "YouTube Related Keywords Finder: Free Suggestion Tool",
  description:
    "Find YouTube related keywords for any topic: suggestions for your phrase, its parent topic and its vs comparisons. Free, no signup, no made-up volumes.",
  path: tool.path,
});

/** The lookups the tool runs in "related" mode, in the order their phrases appear in the list (see expandKeyword in src/lib/youtube/suggest.ts). */
const LOOKUP_ROWS: [string, string, string, string][] = [
  ["1. Your phrase", "video editing software", "Always", "Longer versions of the phrase you typed."],
  ["2. The parent topic", "video editing", "Only when you type two or more words", "Sibling topics: other things people search around the broader subject."],
  ["3. The comparison", "video editing software vs", "Always", "Comparison searches, when YouTube has any for that phrase."],
];

/** How the three suggestion tools differ. All three read the same suggestion source and show a plain list. */
const TOOL_ROWS: [string, string, string][] = [
  ["Related Keywords (this page)", "Your phrase, its parent topic and its vs form", "Seeing the topics next to yours: siblings and comparisons"],
  ["Keyword Research", "Your phrase, your phrase plus each letter from a to j, and five question openers", "A wide list of variations on one exact phrase"],
  ["Long-tail Finder", "Your phrase plus each letter from a to z, keeping only phrases of four words or more", "Specific, longer phrases on one exact topic"],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      dataBadge="YouTube search suggestions"
      heading="YouTube Related Keywords Finder"
      intro="Type a topic and see the search phrases YouTube suggests around it: longer versions of your phrase, searches on the broader topic it belongs to, and vs comparisons."
      updated="December 1, 2026"
      afterTool={
        <p>
          Most keyword tools dig deeper into the exact phrase you typed. This one looks sideways. It asks YouTube&apos;s search suggestions
          about your phrase, about the broader topic it sits inside, and about what people compare it with. You get one plain list of
          phrases to copy. There are no scores and no search volume numbers, because YouTube doesn&apos;t publish any.
        </p>
      }
      howTo={[
        <>
          <strong>Type a topic.</strong> Use 3 to 80 characters. Two or three words work best, such as &quot;video editing software&quot;,
          because the tool can then also look up the broader topic.
        </>,
        <>
          <strong>Press Find keywords.</strong> The tool runs up to three suggestion lookups: your phrase, your phrase without its last
          word, and your phrase followed by &quot;vs&quot;.
        </>,
        <>
          <strong>Read the list in order.</strong> Phrases from the first lookup come first, then the broader topic, then the comparisons.
          Duplicates and the phrase you typed are removed.
        </>,
        <>
          <strong>Copy what fits.</strong> Copy all puts every phrase on your clipboard, one per line. Keep the ones that match videos you
          could really make.
        </>,
      ]}
      howToTip="If the list is short, try the topic one level up. A single word gets two lookups, not three, because it has no broader parent phrase to check."
      resultSection={{
        eyebrow: "A worked example",
        title: "What you get for \"video editing software\"",
        content: (
          <>
            <p>
              For the seed &quot;video editing software&quot; the tool makes the three lookups below. You can repeat each one yourself in
              YouTube&apos;s search bar.
            </p>
            <table>
              <thead>
                <tr>
                  <th scope="col">Lookup</th>
                  <th scope="col">What is sent</th>
                  <th scope="col">When it runs</th>
                  <th scope="col">What it tends to return</th>
                </tr>
              </thead>
              <tbody>
                {LOOKUP_ROWS.map(([lookup, sent, when, returns]) => (
                  <tr key={lookup}>
                    <th scope="row" className="font-normal">
                      {lookup}
                    </th>
                    <td>
                      <code>{sent}</code>
                    </td>
                    <td>{when}</td>
                    <td>{returns}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              We sent those same three searches to YouTube&apos;s suggestion service on December 1, 2026. Here is some of what came back:
            </p>
            <ul>
              <li>
                <strong>Your phrase:</strong> &quot;video editing software for pc&quot;, &quot;video editing software for beginners&quot;,
                &quot;video editing software free&quot; and &quot;video editing software for mac&quot;.
              </li>
              <li>
                <strong>The parent topic:</strong> &quot;video editing app&quot;, &quot;video editing course&quot;, &quot;video editing
                tutorial&quot; and &quot;video editing with ai&quot;. None of these contain the word &quot;software&quot;. This is the
                sideways step the other keyword tools don&apos;t take.
              </li>
              <li>
                <strong>The comparison:</strong> only two phrases, and both were about a product whose name starts with &quot;vs&quot;.
                YouTube treats &quot;vs&quot; as typed letters, so on a long seed it can match a brand name. A shorter seed did better:
                &quot;sourdough vs&quot; returned &quot;sourdough vs yeast&quot;, &quot;sourdough vs regular bread&quot; and
                &quot;sourdough vs whole wheat&quot;.
              </li>
            </ul>
            <p>
              Each lookup returned 10 phrases or fewer, so expect up to about 30 phrases from a seed of two or more words, and fewer once duplicates are removed. Your list can differ from ours.
              Suggestions change over time, and they vary by place and language.
            </p>
            <p>
              Above the list you&apos;ll see a count, such as &quot;21 phrases for video editing software&quot;, and the Copy all button.
              The phrases are shown as they came from YouTube. The list has no group labels, so use the order to tell the three lookups
              apart.
            </p>
          </>
        ),
      }}
      meaningHeading="Where the related terms come from and what they mean"
      meaning={
        <>
          <p>
            Every phrase is a <strong>YouTube search prediction</strong>: the kind of suggestion that drops down under the search bar while
            you type. We read them from the public suggestion service behind that dropdown, with the language set to English. Nothing is
            written by AI and we don&apos;t add phrases of our own.
          </p>
          <p>
            YouTube&apos;s help page on{" "}
            <a href={PREDICTIONS_HELP} target="_blank" rel="noopener noreferrer">
              search predictions
            </a>{" "}
            says they come from &quot;possible search terms related to what you&apos;re looking for and what other people have already
            searched for&quot;, and that YouTube makes them &quot;based on factors like popularity or similarity&quot;. So a phrase in your
            list is one YouTube is willing to suggest for that topic. That&apos;s a useful sign that people look for it.
          </p>
          <h3>What a phrase in the list does not tell you</h3>
          <ul>
            <li>
              <strong>How many people search it.</strong> YouTube doesn&apos;t publish search volumes, and the suggestion service
              doesn&apos;t include any. We won&apos;t show a number we would have to make up.
            </li>
            <li>
              <strong>How it ranks against the others.</strong> We keep the order YouTube returned inside each lookup. YouTube doesn&apos;t
              say what that order means, so don&apos;t read the first phrase as the most searched.
            </li>
            <li>
              <strong>How hard it is to rank for.</strong> A suggestion says nothing about the videos already there. Open the phrase on
              YouTube, or check it in the{" "}
              <Link href="/keyword-tools/keyword-difficulty" className="font-medium text-accent-strong underline">
                Keyword Difficulty tool
              </Link>
              , which lists the videos YouTube returns for a phrase and the size of the channels behind them.
            </li>
            <li>
              <strong>What you would see in your own search bar.</strong> YouTube says predictions can draw on your past searches and
              watched videos, and on trending searches &quot;in your area&quot;. Our lookups come from our server, with no account and no
              history, so the list can differ from your dropdown.
            </li>
          </ul>
          <h3>How this differs from our other keyword tools</h3>
          <p>All three read the same source and show the same kind of list. They differ in what they ask.</p>
          <table>
            <thead>
              <tr>
                <th scope="col">Tool</th>
                <th scope="col">What it looks up</th>
                <th scope="col">Use it for</th>
              </tr>
            </thead>
            <tbody>
              {TOOL_ROWS.map(([name, lookups, use]) => (
                <tr key={name}>
                  <th scope="row" className="font-normal">
                    {name}
                  </th>
                  <td>{lookups}</td>
                  <td>{use}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            A good routine is to start here to map the topics around your idea, then take the one you like into{" "}
            <Link href="/keyword-tools/keyword-research" className="font-medium text-accent-strong underline">
              Keyword Research
            </Link>{" "}
            or the{" "}
            <Link href="/keyword-tools/long-tail-finder" className="font-medium text-accent-strong underline">
              Long-tail Finder
            </Link>{" "}
            to go deeper.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Put the list to work",
          title: "How to use related keywords",
          content: (
            <>
              <ul>
                <li>
                  <strong>Plan a series.</strong> The parent topic phrases show the neighbouring subjects viewers look for. If you made a
                  video on editing software, &quot;video editing course&quot; and &quot;video editing tutorial&quot; are natural next
                  videos for the same audience.
                </li>
                <li>
                  <strong>Find comparison videos.</strong> A &quot;vs&quot; phrase names both sides for you, so the video idea is already
                  clear.
                </li>
                <li>
                  <strong>Write titles and descriptions in viewers&apos; words.</strong> YouTube&apos;s page on{" "}
                  <a href={SEARCH_HELP} target="_blank" rel="noopener noreferrer">
                    how search works
                  </a>{" "}
                  says relevance looks at &quot;how well the title, tags, description, and video content match your search query&quot;. It
                  also weighs engagement and quality, so the wording helps only when the video delivers what the phrase asks for.
                </li>
                <li>
                  <strong>Go easy on tags.</strong> YouTube&apos;s{" "}
                  <a href={TAGS_HELP} target="_blank" rel="noopener noreferrer">
                    help page on tags
                  </a>{" "}
                  says they &quot;play a minimal role in your video&apos;s discovery&quot; and are mainly useful for commonly misspelled
                  words. Don&apos;t paste the whole list into the tags box or the description.
                </li>
                <li>
                  <strong>Name playlists.</strong> A parent topic phrase is often a good name for a playlist that groups several of your
                  videos.
                </li>
              </ul>
              <p>One video per phrase is rarely needed. Group phrases that ask for the same thing and answer them in one video.</p>
            </>
          ),
        },
        {
          eyebrow: "Without a tool",
          title: "How to find related keywords on YouTube itself",
          content: (
            <>
              <ol>
                <li>Open YouTube and type your phrase in the search bar. Don&apos;t press Enter. Note the predictions that drop down.</li>
                <li>Delete the last word and note the new predictions. These are the sibling topics.</li>
                <li>Type the phrase again, add a space and &quot;vs&quot;, and note the comparisons.</li>
              </ol>
              <p>
                That is what this tool does for you, with the three lists merged and the duplicates removed. Doing it by hand has one catch.
                YouTube says you may see personalized predictions &quot;whether you&apos;re signed in or signed out&quot;, so your own
                viewing habits can colour the list.
              </p>
              <p>
                If you have a channel, YouTube Studio also shows what your audience and viewers across YouTube search for. YouTube&apos;s{" "}
                <a href={TRENDS_HELP} target="_blank" rel="noopener noreferrer">
                  help page for the Trends tab
                </a>{" "}
                describes an audience interest level that runs from very low to very high. That is the closest thing to demand data YouTube
                gives creators, and it comes from YouTube itself. YouTube is rolling out a new Studio layout, so the tab may sit in a
                different place for you.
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
                <strong>No search volume, trend, competition or score.</strong> You get phrases only.
              </li>
              <li>
                <strong>No country or language setting.</strong> Lookups ask for English suggestions and can&apos;t be pointed at one
                country.
              </li>
              <li>
                <strong>No meaning-based matching.</strong> The tool doesn&apos;t know that two words mean the same thing. It only finds
                phrases YouTube suggests for the text it sends, so synonyms that share no words with your seed won&apos;t appear.
              </li>
              <li>
                <strong>A short list.</strong> Three lookups give a few dozen phrases at most, not hundreds.
              </li>
              <li>
                <strong>No filters or file export.</strong> You can copy the full list, but you can&apos;t sort it, filter it or download
                a spreadsheet.
              </li>
              <li>
                <strong>Not always up to the minute.</strong> We keep each lookup for up to 24 hours, so a phrase that started trending
                this morning may be missing.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "What are related keywords on YouTube?",
          a: "They are search phrases that sit close to your topic: longer versions of it, neighbouring subjects under the same broader topic, and comparisons. This tool finds them by asking YouTube's search suggestions about your phrase, its parent topic and its vs form.",
        },
        {
          q: "Where do the related keywords come from?",
          a: "From YouTube's search predictions, the suggestions that drop down under the search bar as you type. We read them from the public suggestion service and show them as they are. Nothing is generated by AI.",
          link: { text: "YouTube's search predictions", href: PREDICTIONS_HELP },
        },
        {
          q: "Does this tool show YouTube search volume?",
          a: "No. YouTube doesn't publish search volumes, so there is no official number to show. Volume figures on other sites are estimates, often based on Google web searches. We show the phrases only.",
        },
        {
          q: "What order are the phrases in?",
          a: "Suggestions for your exact phrase come first, then suggestions for the phrase without its last word, then the vs comparisons. Inside each group we keep the order YouTube returned. YouTube doesn't explain that order, so it isn't a ranking by search volume.",
        },
        {
          q: "How is this different from the Keyword Research tool?",
          a: "Keyword Research stays on your exact phrase and extends it with letters and question openers, which gives a longer list. This tool makes fewer lookups but steps back to the broader topic and checks comparisons, so you see neighbouring subjects.",
          link: { text: "Keyword Research", href: "/keyword-tools/keyword-research" },
        },
        {
          q: "Why did I get only a few phrases, or none?",
          a: "YouTube returned few predictions for that text. Its help page says a term may get none when it isn't popular, is too new, or breaks its autocomplete policies. A single word also gets two lookups, not three. Try a broader or more common wording.",
          link: { text: "Its help page", href: PREDICTIONS_HELP },
        },
        {
          q: "Why are some phrases not about my topic?",
          a: "The broader lookup drops your last word, so \"vegan protein powder\" also brings in suggestions for \"vegan protein\". And the comparison lookup can match a name that starts with the letters vs. Skip the ones that don't fit.",
        },
        {
          q: "Why is the list different from what I see in YouTube's search bar?",
          a: "YouTube says predictions can reflect your own past searches and watched videos, and searches trending in your area. Our lookups carry no account or history and come from our server, and we may show a result saved up to 24 hours ago.",
        },
        {
          q: "Can I get related keywords for one country or in another language?",
          a: "No. There is no country or language setting. Every lookup asks for suggestions with the language set to English, and you can't pin the results to one country.",
        },
        {
          q: "Should I use these phrases as tags?",
          a: "A few accurate ones are fine, but don't expect much. YouTube says tags play a minimal role in your video's discovery. The title, thumbnail and description matter more, so use a related phrase there when it truly describes the video.",
          link: { text: "tags play a minimal role in your video's discovery", href: TAGS_HELP },
        },
        {
          q: "Can I export the list?",
          a: "Use Copy all. It copies every phrase, one per line, ready to paste into a spreadsheet or a notes app. There is no CSV download.",
        },
        {
          q: "Is it free? Is there a limit?",
          a: "It's free and needs no account. Each visitor can do 30 tool runs an hour, shared across our tools, which keeps them fast for everyone. One run makes all of its lookups at once.",
        },
      ]}
      related={["/keyword-tools/keyword-research", "/keyword-tools/long-tail-finder", "/keyword-tools/keyword-difficulty"]}
    >
      <KeywordTool mode="related" placeholder="e.g. video editing" emptyNote="No related terms found. Try a broader topic." />
    </ToolPage>
  );
}
