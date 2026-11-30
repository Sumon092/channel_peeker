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
  title: "YouTube Outlier Finder: Spot a Channel's Breakout Videos",
  description:
    "Find the outlier videos on any YouTube channel. Each video's views are set against the channel's median, with Shorts scored apart. Free, no signup.",
  path: tool.path,
});

/** Made-up sample channel for the worked example. Long-form median 12,000 (4th of 7), Shorts median 40,000 (mean of 30,000 and 50,000). */
const EXAMPLE_ROWS: [string, string, string, string, string][] = [
  ["Long video A", "126,000", "12,000", "10.5×", "2×+, 5×+ and 10×+"],
  ["Short A", "400,000", "40,000", "10×", "2×+, 5×+ and 10×+"],
  ["Long video B", "31,000", "12,000", "2.6×", "2×+ only"],
  ["Short B", "50,000", "40,000", "1.25×", "Not listed"],
  ["Long video C", "14,000", "12,000", "1.2×", "Not listed"],
];

/** How the code sorts each upload into a group. Mirrors src/app/api/tools/outliers/route.ts. */
const GROUP_ROWS: [string, string][] = [
  ["3 minutes (180 seconds) or shorter", "Short. Compared with the median of the channel's other Shorts in the sample."],
  ["Longer than 3 minutes", "Long-form. Compared with the median of the other long videos in the sample."],
  ["Finished live stream or Premiere", "Grouped by its length like any other video, so almost always long-form."],
  ["Stream that is live now or still scheduled", "It has no length yet, so it is grouped with long-form."],
  ["Private, scheduled or deleted video", "Left out. YouTube does not share it."],
  ["Video with no public view count", "Left out of the list and of the median."],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="YouTube Outlier Finder"
      intro="Paste a channel and see which of its newest 50 uploads did far better than that channel's usual views. Each outlier video gets a plain multiplier, such as 5×, and the sum behind it is explained on this page."
      updated="November 30, 2026"
      afterTool={
        <p>
          A big view count says little on its own. 40,000 views is a quiet week for one channel and a record for another. An outlier is
          measured against the channel&apos;s own normal: this tool divides each video&apos;s views by the median views of the same
          channel&apos;s recent uploads, and it scores Shorts and long videos separately so one format can&apos;t drown out the other.
        </p>
      }
      howTo={[
        <>
          <strong>Paste a channel.</strong> An @handle, a channel link, a channel ID (it starts with UC) or a link to any video from the
          channel all work. With a video link, the tool looks up the channel that posted it.
        </>,
        <>
          <strong>Press Find outliers.</strong> The tool reads the channel&apos;s newest 50 public uploads and their current view counts.
          You see the channel name, its subscriber count and a list of videos.
        </>,
        <>
          <strong>Pick a threshold.</strong> The list starts at 2×+. Switch to 5×+ or 10×+ to keep only the bigger outliers. The strongest
          one is always at the top.
        </>,
        <>
          <strong>Open the outliers.</strong> Click a thumbnail to watch the video on YouTube. Compare its title, thumbnail and topic with
          the channel&apos;s ordinary uploads, or run the channel through the{" "}
          <Link href="/channel-analyzer" className="font-medium text-accent-strong underline">
            channel analyzer
          </Link>{" "}
          for the wider picture.
        </>,
      ]}
      howToTip="Old /c/ custom links can't be looked up. If you have one, paste the channel's @handle or a link to one of its videos instead."
      resultSection={{
        eyebrow: "Worked example",
        title: "One made-up channel, scored by hand",
        content: (
          <>
            <p>
              The numbers below are invented so you can redo the sums. Say a channel&apos;s sample holds 7 long videos and 4 Shorts.
            </p>
            <ul>
              <li>
                <strong>Long videos, sorted by views:</strong> 8,000, 9,500, 10,000, 12,000, 14,000, 31,000 and 126,000. The middle one (the
                4th of 7) is 12,000. That is the long-form median.
              </li>
              <li>
                <strong>Shorts, sorted by views:</strong> 20,000, 30,000, 50,000 and 400,000. With an even count there is no single middle
                video, so the median is halfway between the two middle ones: (30,000 + 50,000) ÷ 2 = 40,000.
              </li>
            </ul>
            <p>Each video is then divided by the median of its own group and rounded to one decimal place:</p>
            <table>
              <thead>
                <tr>
                  <th scope="col">Video</th>
                  <th scope="col">Views</th>
                  <th scope="col">Median of its group</th>
                  <th scope="col">Multiplier</th>
                  <th scope="col">Listed at</th>
                </tr>
              </thead>
              <tbody>
                {EXAMPLE_ROWS.map(([video, views, med, mult, listed]) => (
                  <tr key={video}>
                    <th scope="row" className="font-normal">
                      {video}
                    </th>
                    <td className="tabular-nums">{views}</td>
                    <td className="tabular-nums">{med}</td>
                    <td className="tabular-nums">{mult}</td>
                    <td>{listed}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>Two things stand out.</p>
            <p>
              First, Short B has more views than Long video B (50,000 against 31,000), yet only the long video is an outlier. It beat what
              long videos normally do on this channel. The Short did roughly what Shorts normally do.
            </p>
            <p>
              Second, the median matters. The plain average of the seven long videos is 210,500 ÷ 7, about 30,071, because the 126,000 hit
              pulls it up. Against that average, the hit would score only 4.2× and Long video B would score 1.0× and vanish from the list.
              The median is not moved by the very video you are trying to detect.
            </p>
          </>
        ),
      }}
      meaningHeading="How the outlier multiplier is worked out"
      meaning={
        <>
          <p>
            The formula is short: <strong>multiplier = a video&apos;s views ÷ the median views of the same format in the sample</strong>.
            Everything else is detail about what goes into that sum.
          </p>
          <ul>
            <li>
              <strong>The sample.</strong> The channel&apos;s newest 50 public uploads, newest first. Fifty is the most YouTube&apos;s{" "}
              <a href={API_LIST} target="_blank" rel="noopener noreferrer">
                API
              </a>{" "}
              returns in one request, and the tool reads one. Older videos are not looked at.
            </li>
            <li>
              <strong>The baseline.</strong> The median, not the average. Half the videos in the group got more views than the median and
              half got less.
            </li>
            <li>
              <strong>Two groups.</strong> Shorts get their own median and long videos get theirs. The two formats often sit at very
              different view levels on one channel, so a shared median would describe neither.
            </li>
            <li>
              <strong>The views.</strong> Each video&apos;s public view count at the time of the check. It is a lifetime total, not views in
              the first day or week.
            </li>
            <li>
              <strong>The filter.</strong> 2×+, 5×+ and 10×+ are simple cut-offs on the rounded multiplier. They are our own choices, not
              YouTube benchmarks. Nothing below 2× is listed.
            </li>
          </ul>
          <p>How each upload is grouped:</p>
          <table>
            <thead>
              <tr>
                <th scope="col">Upload</th>
                <th scope="col">How it is treated</th>
              </tr>
            </thead>
            <tbody>
              {GROUP_ROWS.map(([upload, treated]) => (
                <tr key={upload}>
                  <th scope="row" className="font-normal">
                    {upload}
                  </th>
                  <td>{treated}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>Shorts are sorted by length alone</h3>
          <p>
            YouTube&apos;s{" "}
            <a href={SHORTS_HELP} target="_blank" rel="noopener noreferrer">
              help page on three-minute Shorts
            </a>{" "}
            says a video uploaded on or after October 15, 2024 counts as a Short when it is square or vertical and up to three minutes long.
            The public data we read has no field that says &quot;this is a Short&quot;, and it does not give the video&apos;s shape. So the
            tool uses length only: 180 seconds or less is treated as a Short. That means a widescreen clip of two minutes is grouped with
            the Shorts here, and so is a vertical video of that length posted before October 2024, even though YouTube treats both as
            long-form. Rows the tool treats as Shorts carry a &quot;Short&quot; label, so you can spot a wrong call.
          </p>

          <h3>New videos are not handled specially</h3>
          <p>
            A video posted yesterday is in the sample like any other. It has had little time to collect views, so its multiplier is low
            for now, and it sits in the median too. On a channel that posts daily this hardly matters. On a channel with only a few uploads
            in a group, several fresh videos can pull the median down and make the older ones look stronger. Each row shows the publish
            date, so check it before you draw a conclusion, and run the channel again in a week or two.
          </p>
          <p>
            The opposite also applies. For a channel that posts once a month, 50 uploads reach back about four years, and the oldest videos
            have had all that time to gather views.
          </p>

          <h3>If you see no × figures</h3>
          <p>
            The multiplier is a channelpeeker estimate, not a YouTube figure. When estimates are switched off, the result carries a note
            saying multipliers aren&apos;t enabled yet. In that case you get the 10 most viewed videos out of the newest 50, with
            YouTube&apos;s own view counts, and no threshold buttons. You can still do the sum yourself with the steps further down this
            page. Our <Link href="/methodology">methodology page</Link> explains how we separate YouTube&apos;s data from our estimates.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Reading the list",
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
                  <strong>Look for the same idea twice.</strong> One 5× video on one channel may be luck. Run a few channels in the same
                  niche. If the same kind of video is an outlier on several of them, the signal is stronger.
                </li>
              </ul>
            </>
          ),
        },
        {
          eyebrow: "Without a tool",
          title: "How to find a channel's outliers by hand",
          content: (
            <>
              <p>You can do the same sum yourself with a channel page and a calculator.</p>
              <ol>
                <li>Open the channel on YouTube and go to its list of videos. Stay within one format: long videos or Shorts, not both.</li>
                <li>Write down the view counts of the most recent uploads. Twenty is enough to start.</li>
                <li>
                  Sort the numbers from low to high and take the middle one. With an even count, take the two middle numbers, add them and
                  halve the total. That is the median.
                </li>
                <li>Divide each video&apos;s views by the median. Anything at 2 or above is an outlier by this tool&apos;s rule.</li>
              </ol>
              <p>
                It works, with two drawbacks. YouTube shortens the counts it shows on a channel page (for example &quot;12K views&quot;), so
                your result is rougher than one made from exact counts. And it takes a while for 50 videos.
              </p>
              <p>
                Simply looking for a channel&apos;s most viewed videos is not the same thing. That ranks by raw views, which favors old
                videos and, on many channels, one format. An outlier is about the ratio to normal, not the total.
              </p>
              <p>
                For your own channel, YouTube Studio has its own view of this. Its{" "}
                <a href={STUDIO_HELP} target="_blank" rel="noopener noreferrer">
                  dashboard help page
                </a>{" "}
                describes a &quot;Latest content performance&quot; card with ranking data. That view is only open to the channel&apos;s
                owner, which is why outside tools work from public view counts.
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
                <strong>Comparing multipliers across channels.</strong> 5× on a channel whose views swing wildly is less unusual than 5× on
                a channel that is very steady. The multiplier describes one channel only.
              </li>
              <li>
                <strong>Trusting a median built from very few videos.</strong> If the sample holds just two Shorts, the Shorts median is
                the halfway point between them and the multipliers mean little. With one video in a group, that video is the median and
                scores exactly 1×.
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
                says counts can be slowed, frozen or adjusted while views are checked. A multiplier can shift a little between two runs.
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
                <strong>Search all of YouTube by topic or keyword.</strong> It checks one channel at a time.
              </li>
              <li>
                <strong>Look past the newest 50 uploads.</strong> An older hit won&apos;t appear, however large it was.
              </li>
              <li>
                <strong>Show speed.</strong> There are no views per hour or per day, because YouTube publishes only the running total.
              </li>
              <li>
                <strong>Explain the cause.</strong> Click-through rate, watch time and traffic sources are private to the channel owner.
              </li>
              <li>
                <strong>Show the median itself, filter by format or date, or export the list.</strong> You can estimate the median by
                dividing a listed video&apos;s views by its multiplier.
              </li>
              <li>
                <strong>Show live numbers.</strong> View counts are stored for up to 2 hours for videos less than a week old and up to 12
                hours for older ones. A brand-new upload can take up to 2 hours to join the sample. The time of the check is printed under
                the result.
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
          q: "How is the outlier score calculated here?",
          a: "The video's views are divided by the median views of the same format (Shorts or long-form) among the channel's newest 50 public uploads. The result is rounded to one decimal place. A video with 60,000 views on a channel whose long-form median is 12,000 scores 5×.",
        },
        {
          q: "Why the median and not the average?",
          a: "Because the average is pulled up by the very hit you are looking for. In the example on this page, one 126,000-view video lifts the average of seven videos to about 30,071, while the median stays at 12,000. Against the average the hit scores 4.2×. Against the median it scores 10.5×, and a second, smaller outlier stays visible.",
        },
        {
          q: "Is 2×, 5× or 10× an official YouTube threshold?",
          a: "No. YouTube publishes no outlier score and no thresholds. The three cut-offs are our own round numbers for sorting the list. Other tools use other cut-offs.",
        },
        {
          q: "How many videos does the tool analyze?",
          a: "The channel's newest 50 public uploads, with Shorts, long videos and streams all counted in that 50. Private, scheduled and deleted videos are skipped. If a channel has fewer than 50 public uploads, all of them are used.",
        },
        {
          q: "How does the tool decide what is a Short?",
          a: "By length only. Anything of 180 seconds or less is treated as a Short, because the public data has no Short label and no video shape. YouTube's own rule also asks for a square or vertical shape, so a short widescreen clip can be grouped with the Shorts here. Each row treated as a Short is labeled.",
          link: { text: "YouTube's own rule", href: SHORTS_HELP },
        },
        {
          q: "Are videos from the last few days treated differently?",
          a: "No. They are scored and counted in the median like every other video. Their multipliers are low while views are still arriving, so check the publish date on each row and run the channel again later.",
        },
        {
          q: "Why does the list say no video beats the median?",
          a: "No video in the sample reached the threshold you picked. Try 2×+. If that is empty too, the channel's views are steady from video to video, which is useful to know in itself.",
        },
        {
          q: "Why are there no multipliers in my result?",
          a: "The multiplier is our own estimate and can be switched off. When it is, the result shows a note and lists the 10 most viewed of the newest 50 uploads with YouTube's own view counts. A format whose median is zero also gets no multiplier.",
        },
        {
          q: "Can I find outliers for a whole niche or keyword?",
          a: "Not in one search. This tool checks one channel at a time. To study a niche, run several of its channels and note which kinds of video are outliers on more than one of them. The channel comparison tool puts up to four channels side by side.",
          link: { text: "channel comparison tool", href: "/channel-comparison" },
        },
        {
          q: "Does a high multiplier mean I should copy that video?",
          a: "No. It means the video is worth studying. Work out what set it apart (topic, title, thumbnail or timing) and whether that would suit your own audience. Copying a title or thumbnail outright rarely transfers, and a view count can't tell you why people watched.",
        },
        {
          q: "Where does the data come from?",
          a: "From the official YouTube Data API: the channel's upload list and each video's public view count, length, title and publish date. The multiplier is a channelpeeker estimate worked out from those figures. It is not provided or approved by YouTube.",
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
