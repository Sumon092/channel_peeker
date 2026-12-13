import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { KeywordDifficulty } from "./keyword-difficulty";

const tool = getTool("/keyword-tools/keyword-difficulty");

const SEARCH_HELP = "https://support.google.com/youtube/answer/16090438";
const SEARCH_API_DOCS = "https://developers.google.com/youtube/v3/docs/search/list";
const CHANNEL_API_DOCS = "https://developers.google.com/youtube/v3/docs/channels#statistics.subscriberCount";
const QUOTA_DOCS = "https://developers.google.com/youtube/v3/determine_quota_cost";

const LINK = "font-medium text-accent-strong underline";

export const metadata = pageMetadata({
  title: "YouTube Keyword Difficulty Checker: See Who Ranks Now",
  description:
    "Check YouTube keyword competition: see the videos ranking for a keyword now and the subscriber count of each channel. Free, official YouTube data.",
  path: tool.path,
});

/** Made-up sample list used for the worked example. Not real channels and not a real search. */
const SAMPLE_ROWS: [number, string][] = [
  [1, "≈ 2.4M"],
  [2, "≈ 310K"],
  [3, "≈ 18.5K"],
  [4, "≈ 1.1M"],
  [5, "640"],
  [6, "≈ 87K"],
  [7, "Hidden by creator"],
  [8, "≈ 140K"],
  [9, "≈ 5.2K"],
  [10, "≈ 46K"],
];

/** Score labels used by the optional estimate (see difficultyFromSubs in the API route). */
const LABEL_ROWS: [string, string][] = [
  ["5 to 34", "Easier"],
  ["35 to 54", "Moderate"],
  ["55 to 74", "Hard"],
  ["75 to 95", "Very hard"],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="YouTube Keyword Difficulty Checker"
      intro="Type a keyword and see which videos YouTube returns for it right now, and how many subscribers each of those channels has. That list is the plainest way to judge how much competition a keyword has."
      updated="December 1, 2026"
      afterTool={
        <p>
          YouTube does not publish a difficulty figure for any keyword, and it does not publish monthly search counts either. So this
          checker does not hand you a number from YouTube, because there isn&apos;t one. It shows you the evidence instead: up to 10 videos
          that YouTube&apos;s own search returns for your phrase, in order, with the size of the channel behind each. Any reading you take
          from it is a view of the current top results, not a measurement by YouTube.
        </p>
      }
      howTo={[
        <>
          <strong>Type the keyword.</strong> Write the phrase the way a viewer would search it, such as &quot;home espresso setup&quot;.
          It needs at least 3 characters and can be up to 80. Capital letters make no difference.
        </>,
        <>
          <strong>Press Check difficulty.</strong> The tool asks YouTube for the most relevant videos for that phrase, then looks up the
          public subscriber count of every channel in the list.
        </>,
        <>
          <strong>Read the list from top to bottom.</strong> Each row has the position, the video title (it opens on YouTube in a new
          tab), the channel name and the channel&apos;s subscribers. Note how many rows belong to channels of your size or smaller.
        </>,
        <>
          <strong>Compare a narrower phrase.</strong> If every row is far bigger than you, try a longer, more specific version of the
          keyword. The{" "}
          <Link href="/keyword-tools/long-tail-finder" className={LINK}>
            Long-tail Finder
          </Link>{" "}
          and{" "}
          <Link href="/keyword-tools/keyword-research" className={LINK}>
            Keyword Research
          </Link>{" "}
          tools give you phrases to test.
        </>,
      ]}
      howToTip="Check one phrase at a time and write down the result. Small wording changes, such as adding 'for beginners', can return a very different list."
      resultSection={{
        eyebrow: "The result card",
        title: "What you'll see, with a worked example",
        content: (
          <>
            <p>The result card has four parts:</p>
            <ul>
              <li>
                <strong>&quot;Who ranks for&quot; and your keyword</strong>, so you can tell which phrase the list belongs to.
              </li>
              <li>
                <strong>A short note</strong> saying the difficulty score is not enabled. More on that further down. The list is the
                result.
              </li>
              <li>
                <strong>A numbered list of up to 10 videos.</strong> Each row shows the video title, the channel name and the
                channel&apos;s subscriber count. Counts of 1,000 or more are shown shortened with an &quot;≈&quot; sign, such as ≈ 87K.
                Smaller counts are shown in full. If a channel hides its count, the row says &quot;Hidden by creator&quot;.
              </li>
              <li>
                <strong>When the data was fetched</strong>, with a reminder that the ranking can be up to 7 days old.
              </li>
            </ul>
            <p>
              The tool does not add the list up for you, so here is a way to do it yourself in a minute. The numbers below are a made-up
              sample, not a real search. Swap in the figures from your own result.
            </p>
            <table>
              <thead>
                <tr>
                  <th scope="col">Position</th>
                  <th scope="col">Subscribers shown</th>
                </tr>
              </thead>
              <tbody>
                {SAMPLE_ROWS.map(([pos, subs]) => (
                  <tr key={pos}>
                    <th scope="row" className="font-normal">
                      {pos}
                    </th>
                    <td>{subs}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <ol>
              <li>
                <strong>Set aside hidden counts.</strong> Row 7 has no number, so nine rows are left.
              </li>
              <li>
                <strong>Sort the rest from smallest to largest:</strong> 640, 5.2K, 18.5K, 46K, 87K, 140K, 310K, 1.1M, 2.4M.
              </li>
              <li>
                <strong>Take the middle one.</strong> With nine numbers it is the fifth: 87K. That is the median, the size of the typical
                channel in this list. With an even count, take the two middle numbers and average them.
              </li>
              <li>
                <strong>Count the rows at your size or below.</strong> If your channel has 20,000 subscribers, three rows here (640, 5.2K
                and 18.5K) are smaller than you, and they sit at positions 5, 9 and 3.
              </li>
            </ol>
            <p>
              The reading for this sample: the typical ranking channel is about four times your size, but a channel smaller than yours
              holds position 3. So YouTube is returning channels like yours for this phrase today. If the smallest channel in the list
              were 50 times your size, a narrower phrase would be the better bet.
            </p>
          </>
        ),
      }}
      meaningHeading="What the list tells you, and what it doesn't"
      meaning={
        <>
          <p>
            A keyword is hard when the videos already holding the top places are hard to displace. Channel size is the one public signal
            of that which you can read at a glance, so it is what this checker shows. Treat it as a clue and not as a rule.
          </p>
          <p>
            YouTube&apos;s help page on{" "}
            <a href={SEARCH_HELP} target="_blank" rel="noopener noreferrer">
              how search works
            </a>{" "}
            says its ranking system &quot;prioritizes three key elements&quot;: relevance, engagement and quality. It describes relevance
            as how well the title, tags, description and video content match the search, and gives a video&apos;s watch time for a search
            as an example of engagement. Subscriber count is not named there. The page does say the quality element looks for signals of
            which channels show expertise, authoritativeness and trustworthiness on a topic.
          </p>
          <p>So read the list like this:</p>
          <ul>
            <li>
              <strong>Small channels in the list</strong> show that YouTube is willing to return a small channel&apos;s video for this
              phrase today. It does not promise your video will join them.
            </li>
            <li>
              <strong>Only very large channels</strong> means every video you would be up against comes from a channel with a big
              audience. Try a more specific phrase and compare the two lists.
            </li>
            <li>
              <strong>The same channel in several rows</strong> means one creator covers the topic with more than one video. Watch those
              videos before you plan yours.
            </li>
            <li>
              <strong>Titles that don&apos;t really match your phrase</strong> can mean few videos answer it directly. Open two or three
              and check.
            </li>
          </ul>

          <h3>Where the data comes from</h3>
          <p>
            The list comes from the search method of YouTube&apos;s official Data API. The tool asks for videos only, up to 10 of them,
            in the API&apos;s default order, which the{" "}
            <a href={SEARCH_API_DOCS} target="_blank" rel="noopener noreferrer">
              documentation
            </a>{" "}
            describes as sorted by &quot;relevance to the search query&quot;. It does not send a country, a language or a signed-in
            account, and it does not filter out Shorts or live streams. Subscriber counts come from the channels method of the same API.
            YouTube&apos;s{" "}
            <a href={CHANNEL_API_DOCS} target="_blank" rel="noopener noreferrer">
              channel documentation
            </a>{" "}
            says the public count is &quot;rounded down to three significant figures&quot;, so 87,449 subscribers is reported as 87,400.
          </p>

          <h3>Why your own search can look different</h3>
          <p>
            Search the same phrase on YouTube and you may see another order. The same help page explains that results can take your
            search and watch history into account, so they &quot;might differ from another user&apos;s search results for the same
            query&quot;. The list here carries no history at all. It may also be up to 7 days old, because each keyword&apos;s ranking is
            saved for a week before it is fetched again. Subscriber counts are refreshed more often, about every 6 hours.
          </p>

          <h3>What this tool can&apos;t tell you</h3>
          <ul>
            <li>How many people search for the keyword. YouTube does not publish that, and the search API returns no such figure.</li>
            <li>
              The views, likes, length or upload date of the ranking videos. Open a row and paste its link into the{" "}
              <Link href="/video-analyzer">Video Analyzer</Link> for those, or into the{" "}
              <Link href="/seo-tools/tag-extractor">YouTube tag extractor</Link> to see the tags it uses.
            </li>
            <li>The ranking in one country or language, or the ranking you would see while signed in.</li>
            <li>Anything past the first 10 results, or how positions change over time.</li>
            <li>Whether your video will rank. Nothing outside YouTube can know that.</li>
          </ul>
        </>
      }
      extraSection={[
        {
          eyebrow: "The score",
          title: "If you see a difficulty score",
          content: (
            <>
              <p>
                The tool can also show a single number from 5 to 95, but that part is switched off at the moment, so you will normally see
                only the list. If it is switched on when you visit, it appears at the top right of the result and is labelled
                &quot;channelpeeker estimate&quot;. It is our own sum, not a figure from YouTube, and it uses nothing but the subscriber
                counts in the list.
              </p>
              <p>
                It takes the median of the visible subscriber counts, one per row, and applies this formula: 18 × log10(median) minus 45,
                rounded to a whole number and kept between 5 and 95. For the sample above the median is 87,000. Its log10 is 4.94, times
                18 is 88.9, minus 45 is 43.9, so the score would be 44.
              </p>
              <table>
                <thead>
                  <tr>
                    <th scope="col">Score</th>
                    <th scope="col">Label</th>
                  </tr>
                </thead>
                <tbody>
                  {LABEL_ROWS.map(([range, label]) => (
                    <tr key={range}>
                      <th scope="row" className="font-normal">
                        {range}
                      </th>
                      <td>{label}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>
                The score ignores views, engagement and how well the videos match the phrase, so the list underneath always tells you
                more. Our <Link href="/methodology">methodology page</Link> explains how we separate YouTube&apos;s data from our own
                estimates.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Without a tool",
          title: "How to check keyword competition on YouTube itself",
          content: (
            <>
              <p>You can do the same check by hand. It takes longer, but it shows you what a viewer sees.</p>
              <ol>
                <li>
                  Open a private or incognito browser window and go to YouTube without signing in, so your own search and watch history
                  is not used.
                </li>
                <li>Search for your keyword, typed the way a viewer would type it.</li>
                <li>Go down the first 10 videos, skipping ads.</li>
                <li>Open each channel and note the subscriber count shown under its name.</li>
                <li>Sort the counts, find the middle one, and count how many channels are your size or smaller, as in the example above.</li>
              </ol>
              <p>
                While you are there, look at what a subscriber count can&apos;t show: how old the ranking videos are, how many views they
                have, and whether any of them answers the search well.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Limits",
          title: "Why checks are limited and results are a week old",
          content: (
            <>
              <p>
                Searches are the scarcest thing YouTube&apos;s API offers. Google&apos;s{" "}
                <a href={QUOTA_DOCS} target="_blank" rel="noopener noreferrer">
                  quota page
                </a>{" "}
                gives a project a default of 100 search calls a day, kept in a separate allowance from other requests, and says daily
                quotas reset at midnight Pacific Time. To stretch that, the tool saves each keyword&apos;s ranking for 7 days. A keyword
                somebody has checked this week loads from the saved copy and uses none of the allowance.
              </p>
              <p>
                When the day&apos;s allowance is used up, new keywords show a message that the data limit has been reached. Keywords
                already saved keep working, and fresh checks start again after midnight Pacific Time. There is also a general limit of 30
                tool runs an hour per visitor.
              </p>
            </>
          ),
        },
      ]}
      faq={[
        {
          q: "What is YouTube keyword difficulty?",
          a: "It is an estimate of how hard it would be to get a video shown near the top of YouTube search for a phrase. YouTube does not publish such a figure. Every difficulty number you see on any website is that site's own calculation.",
        },
        {
          q: "Does this checker give a difficulty score?",
          a: "Normally no. It shows the videos YouTube returns for the keyword and each channel's subscriber count, and you judge from that list. A score from 5 to 95 exists in the tool but is switched off for now. The page explains how it is worked out in case it is on when you visit.",
        },
        {
          q: "Does it show search volume?",
          a: "No. YouTube does not publish how many times a phrase is searched, so any exact monthly figure on another site is an estimate. To see which phrases viewers type, use our Keyword Research tool, which reads YouTube's search suggestions.",
          link: { text: "Keyword Research tool", href: "/keyword-tools/keyword-research" },
        },
        {
          q: "How do I know if a keyword is too competitive for my channel?",
          a: "Compare the list with your own channel. Count how many of the ranking channels are your size or smaller and note their positions. If there are none and the smallest is many times bigger than you, pick a more specific phrase and check again.",
        },
        {
          q: "Does a bigger channel always rank above a smaller one?",
          a: "No. YouTube says its search system prioritizes relevance, engagement and quality, and subscriber count is not named among them. Channel size is a clue about the competition, not a ranking rule.",
          link: { text: "relevance, engagement and quality", href: SEARCH_HELP },
        },
        {
          q: "Why is the list different from what I see on YouTube?",
          a: "Three reasons. YouTube can adjust your results using your search and watch history, and this tool has none. The tool does not set a country or language. And the saved ranking can be up to 7 days old.",
        },
        {
          q: "How fresh is the data?",
          a: "The ranking for each keyword is saved for 7 days, so it can be up to a week old. Subscriber counts are refreshed about every 6 hours. The time the data was fetched is printed under the list.",
        },
        {
          q: "Why does it say the data limit has been reached?",
          a: "YouTube's API allows only a small number of searches a day, and the site has used that day's allowance. Keywords checked in the last 7 days still load. New keywords work again after midnight Pacific Time.",
        },
        {
          q: "Why does a channel show Hidden by creator?",
          a: "The channel owner has chosen not to show the subscriber count publicly, so YouTube does not share it. Leave that row out when you work out the typical channel size.",
        },
        {
          q: "Are the subscriber numbers exact?",
          a: "Not above 1,000. YouTube rounds public subscriber counts down to three significant figures, and the tool then shortens them, for example to ≈ 87.4K. Counts under 1,000 are shown as YouTube reports them.",
          link: { text: "three significant figures", href: CHANNEL_API_DOCS },
        },
        {
          q: "Can I check results for one country or only Shorts?",
          a: "No. The tool sends only the keyword, with no country or language, and it does not separate Shorts, live streams and normal videos.",
        },
        {
          q: "What should I do when every result is a huge channel?",
          a: "Make the phrase more specific. Add who it is for, a model name, a year or a problem, then check again. Our Long-tail Finder suggests longer phrases to test.",
          link: { text: "Long-tail Finder", href: "/keyword-tools/long-tail-finder" },
        },
        {
          q: "Is it free, and is my keyword sent to AI?",
          a: "It is free and needs no account. Your keyword is sent to YouTube's Data API to run the search. It is not sent to an AI service.",
        },
      ]}
      related={[
        "/keyword-tools/keyword-research",
        "/keyword-tools/long-tail-finder",
        "/keyword-tools/related-keywords",
        "/video-analyzer",
        "/channel-comparison",
        "/seo-tools/tag-extractor",
        "/seo-tools/title-generator",
        "/outlier-finder",
      ]}
    >
      <KeywordDifficulty />
    </ToolPage>
  );
}
