import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { VideoAnalyzer } from "./video-analyzer";

const tool = getTool("/video-analyzer");

const API_VIDEOS = "https://developers.google.com/youtube/v3/docs/videos#statistics";
const API_HISTORY = "https://developers.google.com/youtube/v3/revision_history";
const API_SUBS = "https://developers.google.com/youtube/v3/docs/channels#statistics.subscriberCount";
const HELP_COUNTING = "https://support.google.com/youtube/answer/2991785";
const HELP_TAGS = "https://support.google.com/youtube/answer/146402";
const HELP_REACH = "https://support.google.com/youtube/answer/9314355";
const HELP_RETENTION = "https://support.google.com/youtube/answer/9314415";
const HELP_SHORTS = "https://support.google.com/youtube/answer/15424877";

export const metadata = pageMetadata({
  title: "YouTube Video Analyzer: Stats for Any Public Video",
  description:
    "Paste any YouTube video link to see its views, likes, comments, length, tag count and captions, with the channel's subscribers. Free, no signup.",
  path: tool.path,
});

/** Every tile on the result card and the YouTube Data API field it is read from. */
const TILE_ROWS: [string, string, string][] = [
  ["Views", "statistics.viewCount", "Public view count, shortened to one decimal (1.8B, 45.2K)."],
  ["Likes", "statistics.likeCount", "Public like count, shortened the same way. Reads Hidden when YouTube returns no figure."],
  ["Comments", "statistics.commentCount", "Number of comments on the video. Reads Hidden when YouTube returns no figure."],
  ["Length", "contentDetails.duration", "Running time as minutes:seconds, or hours:minutes:seconds."],
  ["Tags", "snippet.tags", "How many tags the uploader added. A count only, not the tags themselves."],
  ["Captions", "contentDetails.caption", "Yes or No, exactly as YouTube reports it."],
];

/** What the owner sees in YouTube Studio that no public tool can read. */
const PRIVATE_ROWS: [string, string][] = [
  ["Watch time and average view duration", "How long people watched, in total and per view."],
  ["Audience retention", "The graph of where viewers stayed, skipped or left."],
  ["Impressions and click-through rate", "How often the thumbnail was shown and how often that led to a view."],
  ["Traffic sources and audience details", "Where viewers came from, and their age, country and device."],
  ["Revenue, RPM and CPM", "What the video earned."],
  ["Dislikes", "Private since December 13, 2021. Only the owner gets the number."],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="YouTube Video Analyzer"
      intro="Paste a link to any public YouTube video or Short and see its views, likes, comments, length, tag count and caption status on one card, next to the channel that posted it."
      updated="December 1, 2026"
      quickAnswer={{
        question: "How do I check the stats of any YouTube video?",
        answer: (
          <p>
            Paste a watch, Shorts or youtu.be link into the Video Analyzer. It returns exact views, likes and comments, the publish time,
            length, whether it is a Short, and the uploading channel&apos;s public stats beside it — all from the official YouTube Data
            API, with the fetch time shown on the report.
          </p>
        ),
      }}
      afterTool={
        <p>
          This is a YouTube video stats checker for videos you don&apos;t own. It reads the same public figures YouTube shows on the watch
          page, plus two you can&apos;t see there: how many tags the uploader added and whether YouTube reports captions. It can&apos;t show
          watch time, retention, click-through rate or revenue. Those belong to the channel owner, and we explain below where they live.
        </p>
      }
      howTo={[
        <>
          <strong>Paste the video.</strong> A watch link, a youtu.be link, a Shorts link, a live or embed link, or the 11-character video
          ID. Channel and playlist links won&apos;t work here, because the tool looks at one video at a time.
        </>,
        <>
          <strong>Press Analyze.</strong> We ask the official YouTube Data API for that video and for the channel it belongs to. Nothing is
          scraped and you don&apos;t sign in.
        </>,
        <>
          <strong>Read the card.</strong> The top shows the thumbnail, title, publish date, channel name and subscriber count. Below it are
          six tiles: Views, Likes, Comments, Length, Tags and Captions.
        </>,
        <>
          <strong>Go deeper if you need to.</strong> Click the thumbnail to open the video on YouTube. For the channel behind it, use the{" "}
          <Link href="/channel-analyzer" className="font-medium text-accent-strong underline">
            Channel Analyzer
          </Link>
          . To see the actual tags, use the{" "}
          <Link href="/seo-tools/tag-extractor" className="font-medium text-accent-strong underline">
            Tag Extractor
          </Link>
          .
        </>,
      ]}
      howToTip="Want to see a result first? Press the example under the box. It runs a sample video and shows you the full card."
      resultSection={{
        eyebrow: "A worked example",
        title: "What the card shows for a real video",
        content: (
          <>
            <p>
              The sample link under the box is Rick Astley&apos;s &quot;Never Gonna Give You Up&quot;. On November 30, 2026, YouTube listed
              1,842,457,001 views and 19,524,552 likes for it. With those figures the card reads like this:
            </p>
            <ul>
              <li>
                <strong>Title and thumbnail:</strong> the video&apos;s current title, with its length (3:33) printed on the thumbnail.
              </li>
              <li>
                <strong>Published:</strong> Oct 25, 2009 in most of the world, or Oct 24 on the west coast of North America. The date is shown in your own time zone.
              </li>
              <li>
                <strong>Channel:</strong> Rick Astley, ≈ 4.6M subscribers. The ≈ sign is there because YouTube rounds public subscriber
                counts.
              </li>
              <li>
                <strong>Views:</strong> 1.8B.
              </li>
              <li>
                <strong>Likes:</strong> 19.5M.
              </li>
              <li>
                <strong>Comments:</strong> 2.4M.
              </li>
              <li>
                <strong>Length:</strong> 3:33.
              </li>
              <li>
                <strong>Tags:</strong> 27 when we counted them.
              </li>
              <li>
                <strong>Captions:</strong> Yes or No.
              </li>
              <li>
                <strong>Fetched time:</strong> the bottom corner shows when we last read the numbers from YouTube.
              </li>
            </ul>
            <p>
              Your numbers will be higher, because the video keeps collecting views. Run the same check on &quot;Me at the zoo&quot;, the
              first video on YouTube, and you get a very different picture: 19 seconds long, 3 tags, about 449.8M views and 20.2M likes.
            </p>
          </>
        ),
      }}
      meaningHeading="What each number means"
      meaning={
        <>
          <p>
            Every tile is a public field from YouTube&apos;s{" "}
            <a href={API_VIDEOS} target="_blank" rel="noopener noreferrer">
              videos API
            </a>
            . We don&apos;t adjust, estimate or blend them with other sources.
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">Tile</th>
                <th scope="col">YouTube field</th>
                <th scope="col">What you see</th>
              </tr>
            </thead>
            <tbody>
              {TILE_ROWS.map(([tile, field, note]) => (
                <tr key={tile}>
                  <th scope="row" className="font-normal">
                    {tile}
                  </th>
                  <td>
                    <code>{field}</code>
                  </td>
                  <td>{note}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>Views</h3>
          <p>
            A public view is not the same as someone watching the video through. YouTube&apos;s{" "}
            <a href={HELP_COUNTING} target="_blank" rel="noopener noreferrer">
              help page on engagement metrics
            </a>{" "}
            says &quot;Views are counted the moment a video starts to play across all formats&quot;, and that covers Shorts, long videos
            and live streams. The API documentation adds that autoplay counts too. Since November 2026, the public count also includes
            co-views, YouTube&apos;s estimate of people watching together on a TV screen. So a view tells you a playback started. It says nothing about how long it lasted.
          </p>
          <p>
            The tile is shortened to one decimal, so 1,842,457,001 becomes 1.8B. When you need the exact figure, click the thumbnail and
            open the description on YouTube.
          </p>

          <h3>Likes and comments</h3>
          <p>
            Likes is the number of people who pressed the like button. Comments is the number of comments on the video. If either tile
            reads <strong>Hidden</strong>, YouTube returned no public figure for it, so we show nothing instead of guessing. There is no
            dislike tile, because the dislike count is no longer public.
          </p>

          <h3>Tags</h3>
          <p>
            Tags are keywords the uploader types in when publishing. They aren&apos;t printed anywhere on the watch page, which is why a
            tool is the easy way to learn that a video has 27 of them, or none. Don&apos;t read much into the count. YouTube&apos;s own{" "}
            <a href={HELP_TAGS} target="_blank" rel="noopener noreferrer">
              guidance on tags
            </a>{" "}
            says they &quot;play a minimal role in your video&apos;s discovery&quot; and are mostly useful when a topic is often
            misspelled. Zero tags is not a fault.
          </p>

          <h3>Captions</h3>
          <p>
            This tile repeats one yes or no field from YouTube, described only as whether &quot;captions are available for the
            video&quot;. The documentation doesn&apos;t say whether automatic captions count, and it doesn&apos;t list languages. Treat
            Yes as a sign the uploader probably added a caption track. To be sure, open the video and press the CC button.
          </p>

          <h3>Subscribers</h3>
          <p>
            YouTube rounds public subscriber counts down to{" "}
            <a href={API_SUBS} target="_blank" rel="noopener noreferrer">
              three significant figures
            </a>{" "}
            once a channel passes 1,000, so 123,456 is reported as 123,000. If the channel has hidden its count, the card says
            &quot;Hidden by creator&quot;.
          </p>

          <h3>Like rate, comment rate and the channel comparison</h3>
          <p>
            The tool is built to add three figures that we calculate ourselves, marked with an asterisk or the words
            &quot;channelpeeker estimate&quot;, because they are our sums and not YouTube&apos;s numbers. They are switched off for now,
            so every card shows only YouTube&apos;s figures. You can work out the first two yourself in a few seconds.
          </p>
          <ul>
            <li>
              <strong>Like rate</strong> = likes ÷ views × 100, to two decimals. For the example above: 19,524,552 ÷ 1,842,457,001 × 100 =
              1.06%.
            </li>
            <li>
              <strong>Comment rate</strong> = comments ÷ views × 100, to two decimals.
            </li>
            <li>
              <strong>× the channel&apos;s typical views</strong> = this video&apos;s views ÷ the median views of the channel&apos;s
              newest public uploads of the same format (up to 50 are checked). Videos of 3 minutes or less are grouped together as
              short-form and everything longer as long-form, because length is the only public signal for telling them apart.
            </li>
          </ul>
          <p>
            The full definitions are on our{" "}
            <Link href="/methodology">methodology page</Link>.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Know the limits",
          title: "What no public video analyzer can show you",
          content: (
            <>
              <p>
                The numbers that explain <em>why</em> a video did well are private. YouTube shows them only to the channel owner, in
                YouTube Studio. That is true for every outside tool, whatever its page claims.
              </p>
              <table>
                <thead>
                  <tr>
                    <th scope="col">Private to the owner</th>
                    <th scope="col">What it is</th>
                  </tr>
                </thead>
                <tbody>
                  {PRIVATE_ROWS.map(([metric, what]) => (
                    <tr key={metric}>
                      <th scope="row" className="font-normal">
                        {metric}
                      </th>
                      <td>{what}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>
                If it&apos;s your own video, open YouTube Studio, choose Content, pick the video and select Analytics. The{" "}
                <a href={HELP_REACH} target="_blank" rel="noopener noreferrer">
                  Reach tab
                </a>{" "}
                has impressions and click-through rate, and the{" "}
                <a href={HELP_RETENTION} target="_blank" rel="noopener noreferrer">
                  audience retention report
                </a>{" "}
                shows where viewers dropped off. On dislikes, YouTube&apos;s API documentation states the count is returned &quot;only if
                the API request was authenticated by the video owner&quot;. A site that shows a dislike number for someone else&apos;s
                video is estimating it.
              </p>
              <p>This tool has limits of its own too:</p>
              <ul>
                <li>
                  <strong>One video at a time.</strong> There is no bulk mode, no export and no history chart. You see today&apos;s
                  totals, not how they grew.
                </li>
                <li>
                  <strong>No earnings figure.</strong> Public views are not the views a creator is paid for. YouTube bases earnings on
                  what it calls engaged views, which only the owner can see.
                </li>
                <li>
                  <strong>No tag list, description or transcript.</strong> The card counts tags and reports captions. It doesn&apos;t
                  print them.
                </li>
                <li>
                  <strong>No private or deleted videos.</strong> YouTube returns nothing for them.
                </li>
                <li>
                  <strong>Not live to the second.</strong> We keep a result for up to 2 hours if the video is under a week old, and up to
                  12 hours if it&apos;s older. The fetched time on the card tells you how fresh it is.
                </li>
              </ul>
            </>
          ),
        },
        {
          eyebrow: "Without a tool",
          title: "How to check a video's stats on YouTube itself",
          content: (
            <>
              <p>You can read most of these numbers straight from the watch page.</p>
              <ul>
                <li>
                  <strong>Views and date:</strong> click the description under the title. The short form (&quot;1.8B views&quot;) expands
                  to the full number and the publish date.
                </li>
                <li>
                  <strong>Likes:</strong> the number on the like button, shown in short form.
                </li>
                <li>
                  <strong>Comments:</strong> the total is printed above the comment section.
                </li>
                <li>
                  <strong>Length:</strong> in the player controls, beside the current time.
                </li>
                <li>
                  <strong>Captions:</strong> look for the CC button in the player.
                </li>
                <li>
                  <strong>Tags:</strong> not shown on the page. On a computer you can view the page source and search for{" "}
                  <code>keywords</code>, but it&apos;s slow and awkward to read.
                </li>
              </ul>
              <p>
                The analyzer saves you those clicks, adds the tag count, and puts the channel&apos;s subscriber count beside the video so
                you can judge its size at a glance.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Reading the numbers",
          title: "How to judge a video fairly",
          content: (
            <>
              <p>
                There is no like rate that is &quot;good&quot; for every video, and we won&apos;t invent one. Our two examples show why.
                &quot;Never Gonna Give You Up&quot; works out at 1.06% (19,524,552 likes on 1,842,457,001 views). &quot;Me at the
                zoo&quot; works out at 4.48% (20,157,575 likes on 449,808,882 views). Both are among the best-known videos on the site.
              </p>
              <ul>
                <li>
                  <strong>Compare inside one channel.</strong> A video with 40,000 views is a hit for a channel that usually gets 5,000
                  and a miss for one that usually gets 500,000. The{" "}
                  <Link href="/outlier-finder" className="font-medium text-accent-strong underline">
                    Outlier Finder
                  </Link>{" "}
                  lists the most viewed of a channel&apos;s newest 50 uploads, so you can set a video against its own channel.
                </li>
                <li>
                  <strong>Compare like with like.</strong> Shorts and long videos are found and watched in different ways. Since October
                  15, 2024, YouTube has treated square or vertical uploads of{" "}
                  <a href={HELP_SHORTS} target="_blank" rel="noopener noreferrer">
                    up to three minutes
                  </a>{" "}
                  as Shorts, so check the Length tile before you set two videos side by side.
                </li>
                <li>
                  <strong>Mind the age.</strong> Views, likes and comments are lifetime totals. A video from 2015 has had years to collect
                  them, so check the publish date first.
                </li>
                <li>
                  <strong>Use one formula.</strong> Some calculators add likes and comments together, and some divide by subscribers
                  instead of views. A rate from another site may not match one you work out here.
                </li>
                <li>
                  <strong>Give new videos time.</strong> YouTube says it may &quot;temporarily slow down, freeze, or change&quot; a count
                  while it checks that views and likes are genuine, and that numbers can take time to appear in the first hours after
                  publishing.
                </li>
              </ul>
            </>
          ),
        },
      ]}
      faq={[
        {
          q: "What does the YouTube Video Analyzer show?",
          a: "For one video: title, thumbnail, publish date, views, likes, comments, length, the number of tags and whether YouTube reports captions. For its channel: name and subscriber count. All of it is public data from the official YouTube Data API.",
        },
        {
          q: "Can I analyze a video that isn't mine?",
          a: "Yes. That is what the tool is for. It only reads public figures, so you don't need access to the channel and the owner isn't notified.",
        },
        {
          q: "Can it show watch time, retention, CTR or impressions?",
          a: "No, and no outside tool can. YouTube shows those only to the video's owner in YouTube Studio. If the video is yours, open it in Studio and select Analytics.",
          link: { text: "YouTube Studio", href: HELP_REACH },
        },
        {
          q: "Can it show how much money a video made?",
          a: "No. Revenue is private to the owner. A public view count is also not the figure creators are paid on. For a rough range based on views and niche, try our Revenue Calculator, and treat the answer as an estimate.",
          link: { text: "Revenue Calculator", href: "/revenue-calculator" },
        },
        {
          q: "Can I see a video's dislikes?",
          a: "No. YouTube made the dislike count private on December 13, 2021, and its API now returns it only to the video's owner. Sites that show dislikes for other people's videos are estimating.",
          link: { text: "made the dislike count private", href: API_HISTORY },
        },
        {
          q: "Why does the tool say Hidden for likes or comments?",
          a: "Because YouTube returned no public figure for that video. We show Hidden instead of zero so you don't mistake a missing number for a real one.",
        },
        {
          q: "Are the numbers exact and up to date?",
          a: "They are YouTube's own figures, shortened to one decimal on the card (1.8B, 45.2K). We keep a result for up to 2 hours for videos under a week old and up to 12 hours for older ones. The fetched time on the card shows when we last asked YouTube.",
        },
        {
          q: "Why is the view count different from what I see in YouTube Studio?",
          a: "Studio's realtime figures are estimates, and YouTube says they might not match the number on the watch page. YouTube also keeps checking that views are genuine and can slow, freeze or adjust a public count while it does. Add our cache of up to 12 hours and small gaps are normal.",
          link: { text: "can slow, freeze or adjust a public count", href: HELP_COUNTING },
        },
        {
          q: "What counts as a view on YouTube?",
          a: "YouTube counts a public view the moment a video starts to play, for long videos, Shorts and live streams alike, autoplay included. Since November 2026, the public count also includes co-views, an estimate of people watching together on a TV screen.",
          link: { text: "the moment a video starts to play", href: HELP_COUNTING },
        },
        {
          q: "How do I work out a video's like rate or engagement rate?",
          a: "Divide likes by views and multiply by 100. For comments, divide comments by views and multiply by 100. Some sites add likes and comments together or divide by subscribers, so only compare rates made with the same formula.",
        },
        {
          q: "What is a good like rate?",
          a: "There isn't one number that fits every video. It changes with the topic, the audience, the format and the video's age. Compare a video with other videos from the same channel and of the same format instead of a fixed target.",
        },
        {
          q: "Does it work for Shorts and live streams?",
          a: "Yes. Paste a Shorts link or a live link and you get the same card. The tool doesn't label a video as a Short, so check the Length tile.",
        },
        {
          q: "Can I check a private, unlisted or deleted video?",
          a: "Private and deleted videos can't be read, because YouTube returns no data for them. An unlisted video can be read by anyone who has its link.",
        },
        {
          q: "Is it free? Is there a limit?",
          a: "It's free and needs no account or browser extension. Each visitor can run 30 lookups an hour across our tools, which keeps us inside YouTube's API quota.",
        },
      ]}
      related={["/channel-analyzer", "/outlier-finder", "/seo-tools/tag-extractor", "/video-upload-date-checker"]}
    >
      <VideoAnalyzer />
    </ToolPage>
  );
}
