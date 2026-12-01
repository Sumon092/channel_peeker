import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { ThumbnailAbPreview } from "./thumbnail-a-b-preview";

const tool = getTool("/thumbnail-tools/thumbnail-a-b-preview");

const TEST_HELP = "https://support.google.com/youtube/answer/13861714";

const linkCls = "font-medium text-accent-strong underline";

export const metadata = pageMetadata({
  title: "YouTube Thumbnail A/B Test Preview: Compare Two Designs",
  description:
    "Compare two YouTube thumbnails side by side at feed, search and sidebar sizes before a real A/B test. Free, runs in your browser, nothing uploaded.",
  path: tool.path,
});

/** Widths as coded in thumbnail-a-b-preview.tsx (Tailwind classes, CSS pixels). */
const SIZE_ROWS: [string, string, string][] = [
  ["Feed size", "Up to 384 px", "The two images sit next to each other when there is room and stack on a narrow screen."],
  ["Search size", "192 px", "Always side by side."],
  ["Sidebar size", "128 px", "Always side by side. This is the row that decides most comparisons."],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      dataBadge="Runs in your browser"
      heading="YouTube Thumbnail A/B Preview"
      intro="Load two thumbnail designs, A and B, and see them next to each other at feed, search and sidebar sizes. It is a quick way to compare YouTube thumbnails before you publish, and both images stay on your device."
      updated="December 1, 2026"
      afterTool={
        <p>
          Two designs can both look good at full size in your editor. The difference shows up when they shrink. This preview puts A and B
          side by side at three widths, so you can see which one still reads when it is small. It is not an A/B test: it shows nobody your
          thumbnails and measures nothing. It helps you decide which designs are worth testing for real.
        </p>
      }
      howTo={[
        <>
          <strong>Upload version A.</strong> Click the &quot;Upload version A&quot; box and choose an image file. Nothing appears yet, because the tool waits for
          both versions.
        </>,
        <>
          <strong>Upload version B.</strong> Click the &quot;Upload version B&quot; box. As soon as both images load, three rows appear: feed size, search size and
          sidebar size.
        </>,
        <>
          <strong>Start with the sidebar row.</strong> At 128 pixels wide, ask which version you can still understand at a glance: the
          subject, the face, the few words of text.
        </>,
        <>
          <strong>Swap and repeat.</strong> Click &quot;Swap version A&quot; or &quot;Swap version B&quot; to replace one design and keep
          the other, so the stronger one can face a new challenger.
        </>,
      ]}
      howToTip="Step back from your screen or squint at the sidebar row. If one version turns into a blur and the other still shows a clear shape, you have your answer."
      resultSection={{
        eyebrow: "Example",
        title: "What you'll see after loading two images",
        content: (
          <>
            <p>
              Try it with two images: one 1920×1080 design with a big face and three words, and one 1440×1080 (4:3) design with a full
              sentence of text. Once both are loaded:
            </p>
            <ul>
              <li>
                <strong>Feed size:</strong> both images appear up to 384 pixels wide. On a phone they stack, A above B.
              </li>
              <li>
                <strong>Search size:</strong> both drop to 192 pixels wide, next to each other.
              </li>
              <li>
                <strong>Sidebar size:</strong> both drop to 128 pixels wide. This is usually where the sentence of text stops being
                readable while the face still works.
              </li>
            </ul>
            <p>
              Every image sits in a 16:9 frame and fills it, so the 4:3 design loses a strip at the top and bottom in all three rows. A
              small black badge with the letter A or B covers the top left corner of each image so you never mix them up. Below the rows,
              a short reminder suggests the squint test.
            </p>
          </>
        ),
      }}
      meaningHeading="What the three rows show, and what they don't"
      meaning={
        <>
          <p>
            Each row shows both versions at the same width, so the only difference you see is the design. This table lists the widths
            exactly as the tool draws them.
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">Row</th>
                <th scope="col">Width of each image</th>
                <th scope="col">Layout</th>
              </tr>
            </thead>
            <tbody>
              {SIZE_ROWS.map(([name, width, layout]) => (
                <tr key={name}>
                  <th scope="row" className="font-normal">
                    {name}
                  </th>
                  <td>{width}</td>
                  <td>{layout}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            These widths are our choice, close to the cards in our{" "}
            <Link href="/thumbnail-tools/thumbnail-tester" className={linkCls}>
              Thumbnail Tester
            </Link>
            . YouTube does not publish the pixel sizes it shows thumbnails at, and its layout changes with screen size and over time, so
            treat the rows as a close approximation.
          </p>
          <p>
            The rows show bare images. There is no title, channel name, video length label or surrounding feed, and no score. The tool
            does not pick a winner. You do, by looking.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Preview versus test",
          title: "Why a side-by-side preview is not an A/B test",
          content: (
            <>
              <p>
                A real A/B test shows different versions to different groups of real viewers and counts what they do. This preview does
                neither. Only you see the two images, and nothing is counted, so it can&apos;t tell you which version gets more clicks or
                more watch time.
              </p>
              <p>What a preview can do is cheaper and comes earlier:</p>
              <ul>
                <li>Catch a design whose text or subject vanishes at small sizes.</li>
                <li>Show when two designs look almost the same when small, which makes a later test less useful.</li>
                <li>Give you something to show a friend: point at the sidebar row and ask which one they would click.</li>
              </ul>
              <p>A friend&apos;s opinion is still not data. Treat it as a filter, not a result.</p>
            </>
          ),
        },
        {
          eyebrow: "Testing with real viewers",
          title: "Running a real A/B test in YouTube Studio",
          content: (
            <>
              <p>
                YouTube has its own test in YouTube Studio, described on the YouTube Help page{" "}
                <a href={TEST_HELP} target="_blank" rel="noopener noreferrer">
                  A/B test titles and thumbnails
                </a>
                . Our{" "}
                <Link href="/thumbnail-tools/thumbnail-tester" className={linkCls}>
                  Thumbnail Tester
                </Link>{" "}
                page sums up which channels and videos can use it. A few points from the help page matter
                most when you choose what to test:
              </p>
              <ul>
                <li>You can test up to 3 titles, thumbnails or title and thumbnail pairs on one video.</li>
                <li>
                  At the end, the option with the highest watch time is shown to all viewers. If there is no clear winner, the first one
                  you uploaded is used.
                </li>
                <li>
                  Versions that are too similar can make the test run longer, because there may not be enough difference to pick a winner.
                </li>
                <li>
                  If any thumbnail in the test is below 720p (1280×720), all of the test thumbnails are scaled down to 480p (854×480).
                </li>
                <li>Changing the title or thumbnail during the test stops it, and you have to start again.</li>
                <li>A test can take a few days and should finish within two weeks.</li>
              </ul>
              <p>
                That is where this preview helps. Use it to drop designs that fail at small sizes and to make sure the versions you send to
                YouTube are clearly different. Then let real viewers decide.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Before you compare",
          title: "Check the files and the full package",
          content: (
            <>
              <p>
                This preview does not check pixel size, file size or format. It shows any image your browser can open. To check a file
                against YouTube&apos;s thumbnail rules, use the{" "}
                <Link href="/thumbnail-tools/thumbnail-size-checker" className={linkCls}>
                  Thumbnail Size Checker
                </Link>
                .
              </p>
              <p>
                Once you have a winner, put it into the{" "}
                <Link href="/thumbnail-tools/thumbnail-tester" className={linkCls}>
                  Thumbnail Tester
                </Link>{" "}
                with your real title and channel name. It shows one image in home feed, search, sidebar and mobile mockups, which this
                preview doesn&apos;t do.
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
                <strong>Measure anything.</strong> No views, clicks, watch time or votes. It is a visual check only.
              </li>
              <li>
                <strong>Compare more than two.</strong> It takes exactly two images. Swap one to try a third design.
              </li>
              <li>
                <strong>Show your title or channel.</strong> Use the Thumbnail Tester for that.
              </li>
              <li>
                <strong>Show Shorts or vertical layouts.</strong> Every frame is 16:9, so a vertical image shows only a band across its
                middle.
              </li>
              <li>
                <strong>Show other videos around yours, or a video length label.</strong> The images appear alone.
              </li>
              <li>
                <strong>Switch light and dark inside the tool.</strong> It follows your device setting.
              </li>
              <li>
                <strong>Save or share the comparison.</strong> Nothing is stored. Take a screenshot to keep it.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "Is this a real YouTube thumbnail A/B test?",
          a: "No. It shows two designs side by side to you alone and measures nothing. A real A/B test shows versions to real viewers and compares results. YouTube's own test does that in YouTube Studio.",
          link: { text: "YouTube Help: A/B test titles and thumbnails", href: TEST_HELP },
        },
        {
          q: "How do I compare two YouTube thumbnails?",
          a: "Load version A in the first box and version B in the second box. Both appear at feed, search and sidebar sizes. Look at the sidebar row first, since that is where weak designs fail.",
        },
        {
          q: "Does the tool pick a winner?",
          a: "No. There is no score, vote or prediction. You decide by looking. The only guidance is a reminder to use the squint test at sidebar size.",
        },
        {
          q: "Are my images uploaded to your server?",
          a: "No. Your browser reads each file and shows it from your device's memory. Nothing is sent to us or stored, and both images are gone when you close or reload the page.",
        },
        {
          q: "Can I compare three thumbnails?",
          a: "Not at once. The tool has two slots. Keep the stronger design and use Swap to load a new challenger in the other slot. YouTube's own test accepts up to 3 versions.",
        },
        {
          q: "Why does nothing appear after my first upload?",
          a: "The rows only show once both A and B are loaded. Upload the second image and they appear straight away.",
        },
        {
          q: "Why is part of my image cut off?",
          a: "Each image fills a 16:9 frame, and anything outside it is trimmed. A 4:3 image loses the top and bottom. Check the shape with the Thumbnail Size Checker.",
          link: { text: "Thumbnail Size Checker", href: "/thumbnail-tools/thumbnail-size-checker" },
        },
        {
          q: "Are these the exact sizes YouTube uses?",
          a: "No. The widths of 384, 192 and 128 pixels are this tool's choice. YouTube does not publish its thumbnail display sizes, and they change with screen size.",
        },
        {
          q: "How does YouTube choose the winning thumbnail in its own test?",
          a: "According to YouTube Help, the option with the highest watch time is shown to all viewers. If there is no clear winner, the first title or thumbnail you uploaded is used.",
          link: { text: "YouTube Help", href: TEST_HELP },
        },
        {
          q: "Should my two versions be very different?",
          a: "For a real test, it helps. YouTube Help says tests can take longer when the versions differ too little. If A and B look alike in the sidebar row here, change one of them more.",
        },
        {
          q: "Can I add my title to the comparison?",
          a: "No. This preview shows bare images. Put your chosen design into the Thumbnail Tester to see it with your title and channel name.",
          link: { text: "Thumbnail Tester", href: "/thumbnail-tools/thumbnail-tester" },
        },
        {
          q: "Is it free? Do I need an account?",
          a: "It's free and needs no account. It runs entirely in your browser, so it doesn't count toward the hourly limit our data tools use.",
        },
      ]}
      related={["/thumbnail-tools/thumbnail-tester", "/thumbnail-tools/thumbnail-size-checker", "/thumbnail-tools/thumbnail-downloader"]}
    >
      <ThumbnailAbPreview />
    </ToolPage>
  );
}
