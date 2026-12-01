import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { ThumbnailTester } from "./thumbnail-tester";

const tool = getTool("/thumbnail-tools/thumbnail-tester");

const THUMB_HELP = "https://support.google.com/youtube/answer/72431";
const TEST_HELP = "https://support.google.com/youtube/answer/13861714";

const linkCls = "font-medium text-accent-strong underline";

export const metadata = pageMetadata({
  title: "YouTube Thumbnail Tester: Preview Feed, Search, Mobile",
  description:
    "Free YouTube thumbnail preview: see your image with your title in home feed, search, sidebar and mobile mockups. It never leaves your browser.",
  path: tool.path,
});

/** Thumbnail widths as coded in thumbnail-tester.tsx (Tailwind classes, CSS pixels). */
const MOCKUP_ROWS: [string, string, string][] = [
  ["Home feed (desktop)", "Up to 384 px", "Round avatar, title on up to 2 lines, then channel, 12K views and 3 hours ago on one line"],
  ["Search result", "160 px, or 192 px on screens 640 px and wider", "Title to the right of the image, then views and age, then channel"],
  ["Suggested sidebar", "128 px", "Smaller title on up to 2 lines, channel, 12K views"],
  ["Mobile feed", "Up to 280 px", "Round avatar, title on up to 2 lines, channel and 12K views"],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      dataBadge="Runs in your browser"
      heading="YouTube Thumbnail Tester"
      intro="Upload a thumbnail, type your title and channel name, and see it in four YouTube style mockups: home feed, search result, suggested sidebar and mobile feed. The image stays on your device."
      updated="December 1, 2026"
      afterTool={
        <p>
          A thumbnail that looks great in your editor can turn into a blur once it shrinks next to a title. This tester puts your image and
          your words into four mock layouts at once, so you can check readability before you upload. It doesn&apos;t send the image anywhere
          and it doesn&apos;t predict clicks. It just shows you the picture small, the way you would otherwise only see it after publishing.
        </p>
      }
      howTo={[
        <>
          <strong>Choose your thumbnail.</strong> Click the upload box and pick an image file. The mockups appear as soon as it loads. Use
          &quot;Swap thumbnail&quot; to try another version without losing your text.
        </>,
        <>
          <strong>Type your title and channel name.</strong> Enter the title word for word as it will go live. The title box takes up to 100
          characters and the channel box up to 50.
        </>,
        <>
          <strong>Look at the smallest mockup first.</strong> The sidebar card shows the image at 128 pixels wide. If you can&apos;t read the
          text or tell what the subject is there, fix that before anything else.
        </>,
        <>
          <strong>Check the title against the image.</strong> Read each card as a viewer would. The image and the title should add to each
          other, not say the same thing twice.
        </>,
      ]}
      howToTip="To see the dark version, switch your device or browser to dark mode and reload. The mockups follow that setting."
      resultSection={{
        eyebrow: "Example",
        title: "What you'll see after you upload",
        content: (
          <>
            <p>
              Try it with any 1920×1080 image and the title &quot;I tested 5 cheap microphones&quot;. Leave the channel box as it is.
              Four cards appear, two per row on a wide screen and one per row on a phone:
            </p>
            <ul>
              <li>
                <strong>Home feed (desktop):</strong> the image fills the card, up to 384 pixels wide, with a grey circle for your avatar,
                the title in bold and &quot;Your channel · 12K views · 3 hours ago&quot; underneath.
              </li>
              <li>
                <strong>Search result:</strong> the image sits on the left at 192 pixels wide (160 on a narrow phone screen), with the
                title, view count and channel name stacked to its right.
              </li>
              <li>
                <strong>Suggested sidebar:</strong> the image drops to 128 pixels wide and the title text gets smaller too. This is where a
                busy design falls apart first.
              </li>
              <li>
                <strong>Mobile feed:</strong> a phone style card up to 280 pixels wide, with the avatar and the channel name next to the
                title.
              </li>
            </ul>
            <p>
              Now paste in a long title, around 90 characters. Every card cuts it after two lines and ends it with an ellipsis, and the
              sidebar card cuts it soonest because its column is narrowest. Clear the title box and the cards show &quot;Untitled&quot;;
              clear the channel box and they show &quot;Channel&quot;.
            </p>
          </>
        ),
      }}
      meaningHeading="What the mockups show, and how close they are"
      meaning={
        <>
          <p>
            Each card copies the rough shape of a YouTube layout: where the image goes, where the title and channel sit, and how big the
            image is compared with the text. This table lists the image width in each card, exactly as the tool draws it in CSS pixels.
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">Mockup</th>
                <th scope="col">Thumbnail width in this tool</th>
                <th scope="col">What sits around it</th>
              </tr>
            </thead>
            <tbody>
              {MOCKUP_ROWS.map(([name, width, around]) => (
                <tr key={name}>
                  <th scope="row" className="font-normal">
                    {name}
                  </th>
                  <td>{width}</td>
                  <td>{around}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            These widths are our choice, not YouTube&apos;s. YouTube doesn&apos;t publish the pixel sizes its thumbnails are shown at, and
            its layouts change with screen size, window width, zoom level and app updates. Treat the cards as a close approximation. Be
            careful with any site that gives exact display sizes without a source.
          </p>
          <p>
            Every card shows the image in a 16:9 frame and fills it edge to edge. If your file isn&apos;t 16:9, the tool trims the overflow:
            a 4:3 image loses a strip at the top and bottom, and a vertical image shows only a band across its middle. That is a quick way
            to spot a wrong shape, but it isn&apos;t a promise of how YouTube will crop the same file.
          </p>
          <p>
            The view count, the &quot;3 hours ago&quot; and the grey avatar are fixed placeholders. They never change and say nothing about
            how a video will perform.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Single image or two versions",
          title: "Thumbnail Tester or Thumbnail A/B Preview?",
          content: (
            <>
              <p>We have two preview tools, and they answer different questions. Both keep your images in your browser.</p>
              <ul>
                <li>
                  <strong>This tester</strong> takes one image plus your title and channel name, and shows them together in four
                  layouts. Use it to judge the whole package: does the image still work next to the words people will read?
                </li>
                <li>
                  <strong>
                    The{" "}
                    <Link href="/thumbnail-tools/thumbnail-a-b-preview" className={linkCls}>
                      Thumbnail A/B Preview
                    </Link>
                  </strong>{" "}
                  takes two images, labelled A and B, and puts them next to each other at three sizes: feed, search and sidebar. It has no
                  title or channel text. Use it when you have two designs and want to see which one still reads at the smallest size.
                </li>
              </ul>
              <p>
                A common order is to narrow two ideas down with the A/B Preview, then put the winner and your final title into this tester.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Testing with real viewers",
          title: "How this differs from A/B testing in YouTube Studio",
          content: (
            <>
              <p>
                A mockup shows what a thumbnail looks like. It can&apos;t tell you whether people will choose it. For that, YouTube has its
                own A/B testing feature, described in{" "}
                <a href={TEST_HELP} target="_blank" rel="noopener noreferrer">
                  YouTube Help
                </a>
                . According to that page:
              </p>
              <ul>
                <li>You can test and compare up to 3 titles and thumbnails on a video.</li>
                <li>It works only on a computer, in YouTube Studio, and you need advanced features turned on.</li>
                <li>The option with the highest watch time is shown to all viewers. YouTube picks by watch time, not by click rate.</li>
                <li>A test should finish within two weeks.</li>
                <li>
                  Shorts, scheduled live streams and Premieres can&apos;t be tested, and neither can videos that are private, made for kids
                  or for mature audiences.
                </li>
              </ul>
              <p>
                So the two fit together. Use this tester before you publish to catch thumbnails that are hard to read, then let Test and
                compare choose between the versions that survive.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Before you upload",
          title: "Get the file right first",
          content: (
            <>
              <p>
                The tester doesn&apos;t check pixel size, file size or format. It shows any image your browser can open. YouTube&apos;s
                help page{" "}
                <a href={THUMB_HELP} target="_blank" rel="noopener noreferrer">
                  Add custom thumbnails on YouTube
                </a>{" "}
                recommends 3840×2160 for videos and 2160×3840 for Shorts, a minimum width of 640 pixels for videos, files up to 50 MB from a
                computer, and formats such as JPG or PNG. To test your file against those rules, run it through the{" "}
                <Link href="/thumbnail-tools/thumbnail-size-checker" className={linkCls}>
                  Thumbnail Size Checker
                </Link>
                .
              </p>
              <p>
                The same help page notes that on the home, explore and subscription pages, a vertical video with a 16:9 custom thumbnail
                gets an automatically made 4:5 thumbnail instead. This tester has no vertical or Shorts layout, so it can&apos;t show that.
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
                <strong>Show Shorts or vertical layouts.</strong> All four cards are 16:9.
              </li>
              <li>
                <strong>Show a video length label or any other overlay.</strong> The cards show your bare image, so remember that a
                corner of it may be covered on YouTube.
              </li>
              <li>
                <strong>Put your thumbnail among other videos.</strong> Each card shows your video alone, not in a crowded feed.
              </li>
              <li>
                <strong>Switch light and dark inside the tool.</strong> It follows your device setting.
              </li>
              <li>
                <strong>Use YouTube&apos;s own font.</strong> Where the title is cut is close to YouTube, not identical. Our{" "}
                <Link href="/seo-tools/title-checker" className={linkCls}>
                  Title Checker
                </Link>{" "}
                focuses on title length.
              </li>
              <li>
                <strong>Save or share the preview.</strong> Nothing is stored. Take a screenshot if you want to keep it.
              </li>
              <li>
                <strong>Predict views or click rate.</strong> No mockup can. Only real viewers can, through YouTube Studio&apos;s A/B testing or your
                analytics.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "How do I preview a YouTube thumbnail before uploading it?",
          a: "Choose the image in the tool above and type your title and channel name. You get home feed, search result, suggested sidebar and mobile feed mockups straight away, without uploading anything to YouTube.",
        },
        {
          q: "Is my thumbnail uploaded to your server?",
          a: "No. The image is read by your browser and shown from your device's memory. It isn't sent to us or stored, and it's gone when you close or reload the page.",
        },
        {
          q: "Are the mockups exactly what YouTube shows?",
          a: "No. They copy the general shape of each layout, but YouTube doesn't publish its thumbnail display sizes, and its layout changes with screen size and over time. Use them as a close approximation.",
        },
        {
          q: "How big is my thumbnail in each mockup?",
          a: "Up to 384 pixels wide in the home feed card, 160 or 192 pixels in search depending on screen width, 128 pixels in the sidebar and up to 280 pixels in the mobile card. Those are this tool's sizes, not figures from YouTube.",
        },
        {
          q: "Can I see a dark mode preview?",
          a: "Yes. The mockups follow your device or browser's light or dark setting. Switch it and reload the page to see the other version.",
        },
        {
          q: "Does it preview Shorts thumbnails?",
          a: "No. Every card uses a 16:9 frame, so a vertical image is trimmed to a band across its middle. There's no Shorts shelf layout.",
        },
        {
          q: "Why is part of my image cut off?",
          a: "Your image isn't 16:9. The cards fill a 16:9 frame and trim whatever sticks out, top and bottom for a taller image or the sides for a wider one. Check the shape with the Thumbnail Size Checker.",
          link: { text: "Thumbnail Size Checker", href: "/thumbnail-tools/thumbnail-size-checker" },
        },
        {
          q: "Can I compare two thumbnails?",
          a: "Not in this tool, which takes one image at a time. Use Swap thumbnail to look at versions one after another, or use the Thumbnail A/B Preview to see two images side by side at three sizes.",
          link: { text: "Thumbnail A/B Preview", href: "/thumbnail-tools/thumbnail-a-b-preview" },
        },
        {
          q: "Is this a real A/B test?",
          a: "No, it's a visual check. YouTube Studio's A/B testing, on a computer, shows up to 3 titles and thumbnails to real viewers and picks the one with the most watch time.",
          link: { text: "A/B testing", href: TEST_HELP },
        },
        {
          q: "What size should my YouTube thumbnail be?",
          a: "YouTube Help recommends 3840×2160 pixels for videos and 2160×3840 for Shorts, with a minimum width of 640 pixels for videos and files up to 50 MB from a computer. This tester doesn't check size, so use the Thumbnail Size Checker for that.",
          link: { text: "YouTube Help", href: THUMB_HELP },
        },
        {
          q: "Why don't the view count and upload time change?",
          a: "They're fixed placeholders that make the cards look realistic. Only your image, title and channel name change.",
        },
        {
          q: "Is it free? Do I need an account?",
          a: "It's free and needs no account. It runs entirely in your browser, so it doesn't count toward the hourly lookup limit our data tools use.",
        },
      ]}
      related={["/thumbnail-tools/thumbnail-a-b-preview", "/thumbnail-tools/thumbnail-size-checker", "/seo-tools/title-checker"]}
    >
      <ThumbnailTester />
    </ToolPage>
  );
}
