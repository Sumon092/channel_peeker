import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { OutlierFinder } from "./outlier-finder";

const tool = getTool("/outlier-finder");

const SHORTS_HELP = "https://support.google.com/youtube/answer/15424877";
const VIEWS_HELP = "https://support.google.com/youtube/answer/2991785";
const STUDIO_HELP = "https://support.google.com/youtube/answer/2673341";
const API_LIST = "https://developers.google.com/youtube/v3/docs/playlistItems/list";

export const metadata = pageMetadata({
  title: "YouTube Outlier Finder: A Channel's Top Recent Videos",
  description:
    "See the 10 most viewed of any YouTube channel's newest 50 uploads, and learn to score them by hand against the channel's median. Free.",
  path: tool.path,
});

/**
 * Made-up sample channel for the worked example: 7 long videos (median 12,000, the 4th of 7) and 4 Shorts
 * (median 40,000, halfway between 30,000 and 50,000). Rows are the first five the tool would list, most viewed first.
 */
const EXAMPLE_ROWS: [string, string, string, string, string][] = [
  ["1", "Short A", "400,000", "40,000", "10"],
  ["2", "Long video A", "126,000", "12,000", "10.5"],
  ["3", "Short B", "50,000", "40,000", "1.25"],
  ["4", "Long video B", "31,000", "12,000", "2.6"],
  ["5", "Short C", "30,000", "40,000", "0.75"],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="YouTube Outlier Finder"
      intro="Paste a channel to see the 10 most viewed videos among its newest 50 uploads, with YouTube's own view counts. This page then shows you how to score that shortlist against the channel's usual views to find its real outliers."
      updated="December 1, 2026"
      afterTool={
        <p>
          A big view count says little on its own. 40,000 views is a quiet week for one channel and a record for another. An outlier video
          is one that did far better than the same channel&apos;s normal. The tool gives you the shortlist: the recent uploads with the
          most views. It does not score them for you at present, so the steps below show how to do that sum yourself in a few minutes.
        </p>
      }
      howTo={[
        <>
          <strong>Paste a channel.</strong> An @handle, a channel link, a channel ID (it starts with UC) or a link to any video from the
          channel all work. With a video link, the tool looks up the channel that posted it.
        </>,
        <>
          <strong>Press Find outliers.</strong> The tool reads the channel&apos;s newest 50 public uploads and their current view counts.
          You see the channel&apos;s name, handle and subscriber count, then a list of up to 10 videos.
        </>,
        <>
          <strong>Read the list.</strong> It holds the 10 most viewed of those 50 uploads, highest first. Each row has the thumbnail, the
          video&apos;s length, its title, its view count and its publish date. Videos of 3 minutes or less carry a &quot;Short&quot; label.
        </>,
        <>
          <strong>Score the ones that interest you.</strong> Click a thumbnail to open the video on YouTube, then follow{" "}
          <a href="#score" className="font-medium text-accent-strong underline">
            the sum below
          </a>{" "}
          to check whether it is a true outlier or just a normal result for that channel.
        </>,
      ]}
      howToTip="Old /c/ custom links can't be looked up. If you have one, paste the channel's @handle or a link to one of its videos instead."
      resultSection={{
        eyebrow: "The result",
        title: "What the list is, and what it is not",
        content: (
          <>
            <p>
              The list is a ranking by raw views. The video at the top is the most viewed of the channel&apos;s newest 50 public uploads. The
              10th row is the 10th most viewed. The other 40 are not shown.
            </p>
            <ul>
              <li>
                <strong>The sample.</strong> The newest 50 public uploads. Fifty is the most YouTube&apos;s{" "}
                <a href={API_LIST} target="_blank" rel="noopener noreferrer">
                  API
                </a>{" "}
                returns in one request, and the tool reads one. Long videos, Shorts and streams all count toward the 50. If the channel has
                fewer public uploads, all of them are used.
              </li>
              <li>
                <strong>What is left out.</strong> Private, scheduled and deleted videos, and any video with no public view count.
              </li>
              <li>
                <strong>One mixed list.</strong> Shorts and long videos are ranked together. On a channel where one format gets far more
                views, that format can fill most of the 10 rows.
              </li>
              <li>
                <strong>The views.</strong> Each count is the video&apos;s public lifetime total at the time of the check, shown in short
                form. The time of the check is printed under the list.
              </li>
              <li>
                <strong>The note in the result.</strong> It says outlier multipliers aren&apos;t enabled yet. That is the same for every
                visitor. See the section on{" "}
                <a href="#multipliers" className="font-medium text-accent-strong underline">
                  automatic multipliers
                </a>
                .
              </li>
            </ul>
            <p>
              A most-viewed list is a good place to start, but it is not yet a list of outliers. It favors videos that have been up
              longer and the format that draws more views. The sum in the next section corrects for the second of those, and reading the
              dates corrects for the first.
            </p>
          </>
        ),
      }}
      meaningId="score"
      meaningHeading="How to score the list yourself"
      meaning={
        <>
          <p>
            The usual outlier sum is short: <strong>a video&apos;s views ÷ the median views of the channel&apos;s recent videos of the same
            format</strong>. A result of 5 means the video got five times what is normal for that channel. You need one number the tool does
            not show: the median.
          </p>
          <ol>
            <li>
              Open the channel on YouTube and go to its list of videos. Stay within one format: long videos or Shorts, not both.
            </li>
            <li>Write down the view counts of the most recent uploads. Twenty is enough to start.</li>
            <li>
              Sort the numbers from low to high and take the middle one. With an even count, add the two middle numbers and halve the total.
              That is the median.
            </li>
            <li>Divide the views of each video in the tool&apos;s list by the median for its format.</li>
          </ol>
          <p>
            Do not take the median of the 10 listed videos. They are the channel&apos;s best recent results, so their middle value is far
            above what the channel normally gets.
          </p>

          <h3>A worked example</h3>
          <p>
            These numbers are invented so you can redo the sums. Say a channel&apos;s recent uploads are 7 long videos and 4 Shorts.
          </p>
          <ul>
            <li>
              <strong>Long videos, sorted by views:</strong> 8,000, 9,500, 10,000, 12,000, 14,000, 31,000 and 126,000. The middle one (the
              4th of 7) is 12,000. That is the long-form median.
            </li>
            <li>
              <strong>Shorts, sorted by views:</strong> 20,000, 30,000, 50,000 and 400,000. With an even count the median is halfway between
              the two middle ones: (30,000 + 50,000) ÷ 2 = 40,000.
            </li>
          </ul>
          <p>The tool would list these videos by views. Here are its first five rows, with the sum added by hand:</p>
          <table>
            <thead>
              <tr>
                <th scope="col">Row in the list</th>
                <th scope="col">Video</th>
                <th scope="col">Views</th>
                <th scope="col">Median of its format</th>
                <th scope="col">Views ÷ median</th>
              </tr>
            </thead>
            <tbody>
              {EXAMPLE_ROWS.map(([row, video, views, med, score]) => (
                <tr key={row}>
                  <td className="tabular-nums">{row}</td>
                  <th scope="row" className="font-normal">
                    {video}
                  </th>
                  <td className="tabular-nums">{views}</td>
                  <td className="tabular-nums">{med}</td>
                  <td className="tabular-nums">{score}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            The order by views and the order by score are not the same. Short B is third in the list with 50,000 views, yet it scores 1.25:
            an ordinary Short for this channel. Long video B sits below it with 31,000 views and scores 2.6, because long videos here
            normally get 12,000. Short C is in the top five by views and is below the channel&apos;s normal.
          </p>

          <h3>Why the median and not the average</h3>
          <p>
            The plain average of the seven long videos is 210,500 ÷ 7, about 30,071, because the 126,000 hit pulls it up. Against that
            average the hit would score only 4.2, and Long video B would score 1.0 and look ordinary. The median is not moved by the very
            video you are trying to detect.
          </p>

          <h3>What counts as an outlier</h3>
          <p>
            YouTube publishes no outlier score and no threshold. Any cut-off is a choice. We treat 2 or more as worth a look, 5 or more as
            strong and 10 or more as rare. Use the same line for every channel you compare, and say which one you used.
          </p>

          <h3>Keep Shorts and long videos apart</h3>
          <p>
            The two formats often sit at very different view levels on one channel, so a single median would describe neither. The
            &quot;Short&quot; label in the list helps you sort the rows, with one caution: the tool labels by length alone. YouTube&apos;s{" "}
            <a href={SHORTS_HELP} target="_blank" rel="noopener noreferrer">
              help page on three-minute Shorts
            </a>{" "}
            says a video uploaded on or after October 15, 2024 counts as a Short when it is square or vertical and up to three minutes long.
            The public data we read does not give a video&apos;s shape, so anything of 180 seconds or less gets the label here. A widescreen
            clip of two minutes is labeled &quot;Short&quot; in the list even though YouTube treats it as a long video. Open the video if
            you are unsure.
          </p>

          <h3>Mind the dates</h3>
          <p>
            A video posted yesterday has had little time to collect views. It will rarely reach the list, and if you include several fresh
            uploads in your median they pull it down and make older videos look stronger. Leave out the last few days when you write down
            the counts. The opposite also applies: for a channel that posts once a month, 50 uploads reach back about four years, and the
            oldest videos have had all that time to gather views. Each row shows the publish date so you can judge.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Our estimates",
          title: "Automatic multipliers are switched off for now",
          id: "multipliers",
          content: (
            <>
              <p>
                The tool is built to do the sum above for you: divide each video&apos;s views by the median of the same format among the
                newest 50 uploads, show the result as a figure such as 5×, and let you filter the list at 2×, 5× and 10×. Those figures are
                channelpeeker estimates, not YouTube data.
              </p>
              <p>
                <strong>They are not shown at present, to anyone.</strong> Until they are switched on, every result is the plain
                most-viewed list described on this page, with YouTube&apos;s own view counts and nothing calculated by us. Our{" "}
                <Link href="/methodology" className="font-medium text-accent-strong underline">
                  methodology page
                </Link>{" "}
                explains how we keep YouTube&apos;s figures and our estimates apart.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Reading an outlier",
          title: "What an outlier does and doesn't tell you",
          content: (
            <>
              <p>
                An outlier holds the channel and its audience steady and changes one thing: the video. That makes it a useful clue. It is
                still only a clue, because a view count can&apos;t say why people watched.
              </p>
              <ul>
                <li>
                  <strong>Look at what differs.</strong> Put the outlier next to three ordinary uploads from the same months. Is the topic
                  new for the channel? Is the title built differently? Is the thumbnail a different style? You can pull the images with the{" "}
                  <Link href="/thumbnail-tools/thumbnail-downloader" className="font-medium text-accent-strong underline">
                    thumbnail downloader
                  </Link>{" "}
                  to compare them side by side.
                </li>
                <li>
                  <strong>Rule out outside causes.</strong> A news event, a collaboration with a larger creator or a mention elsewhere can
                  lift one video without the idea being repeatable. The tool can&apos;t see any of that.
                </li>
                <li>
                  <strong>Check the age.</strong> An outlier from three years ago shows what worked then. A recent one says more about
                  what viewers want now.
                </li>
                <li>
                  <strong>Look for the same idea twice.</strong> One video at 5 times the median on one channel may be luck. Run a few
                  channels in the same niche. If the same kind of video stands out on several of them, the signal is stronger.
                </li>
              </ul>
              <p>
                For the wider picture of a channel (upload pace, totals and its top videos), use the{" "}
                <Link href="/channel-analyzer" className="font-medium text-accent-strong underline">
                  channel analyzer
                </Link>
                .
              </p>
            </>
          ),
        },
        {
          eyebrow: "Common mistakes",
          title: "Four ways to misread an outlier score",
          content: (
            <ul>
              <li>
                <strong>Comparing scores across channels.</strong> 5 on a channel whose views swing wildly is less unusual than 5 on a
                channel that is very steady. A score describes one channel only.
              </li>
              <li>
                <strong>Trusting a median built from very few videos.</strong> With just two Shorts, the median is the halfway point between
                them and the scores mean little.
              </li>
              <li>
                <strong>Assuming scores from different tools match.</strong> Some tools divide by the average, some by the median. Some
                read 15 uploads, some 100. Some leave out videos from the last few days. The same video can score differently in each, so
                always check how a score is built.
              </li>
              <li>
                <strong>Treating views as fixed.</strong> YouTube&apos;s{" "}
                <a href={VIEWS_HELP} target="_blank" rel="noopener noreferrer">
                  help page on how metrics are counted
                </a>{" "}
                says counts can be slowed, frozen or adjusted while views are checked. A score can shift a little from one day to the next.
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
                <strong>Score the videos for you.</strong> At present it shows no multipliers, no median and no threshold filter.
              </li>
              <li>
                <strong>Show more than 10 videos,</strong> or look past the newest 50 uploads. An older hit won&apos;t appear, however large
                it was.
              </li>
              <li>
                <strong>Filter by format or date, or export the list.</strong>
              </li>
              <li>
                <strong>Search all of YouTube by topic or keyword.</strong> It checks one channel at a time.
              </li>
              <li>
                <strong>Show speed.</strong> There are no views per hour or per day, because YouTube publishes only the running total.
              </li>
              <li>
                <strong>Explain the cause.</strong> Click-through rate, watch time and traffic sources are private to the channel owner.
                For your own channel, YouTube Studio has more: its{" "}
                <a href={STUDIO_HELP} target="_blank" rel="noopener noreferrer">
                  dashboard help page
                </a>{" "}
                describes a &quot;Latest content performance&quot; card with ranking data.
              </li>
              <li>
                <strong>Show live numbers.</strong> View counts are stored for up to 2 hours for videos less than a week old and up to 12
                hours for older ones. A brand-new upload can take up to 2 hours to join the sample.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "What is an outlier video on YouTube?",
          a: "A video that got far more views than the same channel usually gets. It is measured as a ratio, not a total. A video with 30,000 views can be an outlier on a channel that normally gets 10,000, while 2 million views can be ordinary on a channel that normally gets 2 million.",
        },
        {
          q: "What does this tool show right now?",
          a: "The 10 most viewed videos among a channel's newest 50 public uploads, highest first, with each video's thumbnail, length, title, view count and publish date. Videos of 3 minutes or less are labeled Short. The figures are YouTube's own. Nothing is scored.",
        },
        {
          q: "Why are there no multipliers in my result?",
          a: "They are currently switched off for everyone, not just for you. The multiplier is our own estimate, not YouTube data, and it is not shown at present. The result carries a note saying so. Until that changes, you can work out the same figure by hand with the steps on this page.",
        },
        {
          q: "How do I calculate an outlier score myself?",
          a: "Divide the video's views by the median views of the channel's recent videos of the same format. To get the median, write down the recent view counts from the channel's page on YouTube, sort them and take the middle one. A video with 60,000 views on a channel whose long videos have a median of 12,000 scores 5.",
        },
        {
          q: "Why the median and not the average?",
          a: "Because the average is pulled up by the very hit you are looking for. In the example on this page, one 126,000-view video lifts the average of seven videos to about 30,071, while the median stays at 12,000. Against the average the hit scores 4.2. Against the median it scores 10.5, and a second, smaller outlier stays visible.",
        },
        {
          q: "Is there an official YouTube threshold for an outlier?",
          a: "No. YouTube publishes no outlier score and no thresholds. We treat 2 times the median as worth a look, 5 as strong and 10 as rare. Those are our own round numbers, and other tools use other cut-offs.",
        },
        {
          q: "Is the top video in the list always an outlier?",
          a: "No. The list is ranked by raw views, so the top row is simply the most viewed recent upload. On a steady channel it may be only a little above normal. Score it against the median before you call it an outlier.",
        },
        {
          q: "How many videos does the tool read?",
          a: "The channel's newest 50 public uploads, with Shorts, long videos and streams all counted in that 50. Private, scheduled and deleted videos are skipped. The 10 with the most views are listed. If a channel has fewer than 10 public uploads, you see all of them.",
        },
        {
          q: "How does the tool decide what is a Short?",
          a: "By length only. Anything of 180 seconds or less gets the Short label, because the public data does not give a video's shape. YouTube's own rule also asks for a square or vertical shape, so a short widescreen clip can be labeled Short here by mistake.",
          link: { text: "YouTube's own rule", href: SHORTS_HELP },
        },
        {
          q: "Why is the list mostly Shorts (or mostly long videos)?",
          a: "Shorts and long videos are ranked together by views. If one format gets far more views on that channel, it takes most of the 10 rows. That is one reason to score each format against its own median.",
        },
        {
          q: "Can I find outliers for a whole niche or keyword?",
          a: "Not in one search. This tool checks one channel at a time. To study a niche, run several of its channels and note which kinds of video stand out on more than one of them. The channel comparison tool puts up to four channels side by side.",
          link: { text: "channel comparison tool", href: "/channel-comparison" },
        },
        {
          q: "Where does the data come from?",
          a: "From the official YouTube Data API: the channel's upload list and each video's public view count, length, title and publish date. Everything in the result is YouTube's own figure.",
        },
        {
          q: "Is it free? Is there a limit?",
          a: "It's free and you don't need an account. To keep the tools fast for everyone, each visitor can run 30 lookups an hour across our tools.",
        },
      ]}
      related={["/channel-analyzer", "/channel-comparison", "/thumbnail-tools/thumbnail-downloader"]}
    >
      <OutlierFinder />
    </ToolPage>
  );
}
