import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { ThumbnailSizeChecker } from "./thumbnail-size-checker";

const tool = getTool("/thumbnail-tools/thumbnail-size-checker");

const THUMB_HELP = "https://support.google.com/youtube/answer/72431";
const VERIFY_HELP = "https://support.google.com/youtube/answer/171664";
const API_SET = "https://developers.google.com/youtube/v3/docs/thumbnails/set";
const API_SIZES = "https://developers.google.com/youtube/v3/docs/thumbnails";

const linkCls = "font-medium text-accent-strong underline";

export const metadata = pageMetadata({
  title: "YouTube Thumbnail Size Checker: Dimensions, Ratio, File Size",
  description:
    "Check a video or Shorts thumbnail's pixel size, aspect ratio, file size and format against YouTube's rules, right in your browser before you upload.",
  path: tool.path,
});

/** What the checker reports for common image sizes. Worked out from the checks in thumbnail-size-checker.tsx. */
const CASES: [string, string, string, string, string][] = [
  ["3840×2160", "Video", "Green: meets the recommended size", "Green: 16:9", "Ready for a video."],
  ["1920×1080", "Video", "Amber: accepted, 3840×2160 recommended", "Green: 16:9", "Fine to upload. A larger export is what YouTube suggests."],
  ["1280×720", "Video", "Amber: accepted, 3840×2160 recommended", "Green: 16:9", "Above the minimum. Same advice as above."],
  ["1920×1088", "Video", "Amber: accepted, 3840×2160 recommended", "Amber: 1.76:1", "Slightly off 16:9. Trim 8 pixels of height."],
  ["1200×900", "Video", "Amber: accepted, 3840×2160 recommended", "Amber: 1.33:1", "A 4:3 image. Recrop it to 16:9."],
  ["1000×1000", "Video", "Amber: accepted, 3840×2160 recommended", "Amber: 1.00:1", "Square images are judged as video thumbnails."],
  ["600×338", "Video", "Red: below the 640 pixel minimum width", "Green: 16:9", "Too narrow. Export again at a larger size."],
  ["2160×3840", "Shorts", "Green: meets the recommended size", "Green: 9:16", "Ready for a Short."],
  ["1080×1920", "Shorts", "Amber: accepted, 2160×3840 recommended", "Green: 9:16", "Fine to upload. Larger is what YouTube suggests."],
  ["338×600", "Shorts", "Red: below the 640 pixel minimum height", "Green: 9:16", "Too short. Export again at a larger size."],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      dataBadge="Runs in your browser"
      heading="YouTube Thumbnail Size Checker"
      highlight="Size Checker"
      intro="Pick an image and see its width and height in pixels, its shape, its file size and its format, each marked green, amber or red against YouTube's thumbnail rules. It handles normal video thumbnails and vertical Shorts thumbnails, and the image never leaves your device."
      updated="December 1, 2026"
      afterTool={
        <p>
          The checker opens your file with your browser&apos;s own image tools and reads four things: the pixel size, the shape (width divided
          by height), the file size in bytes and the file type your browser reports. Nothing is uploaded and no request goes to our server,
          so it is safe for thumbnails of videos you haven&apos;t published yet. A landscape or square image is checked against YouTube&apos;s
          video thumbnail rules, and an image taller than it is wide against the Shorts rules.
        </p>
      }
      howTo={[
        <>
          <strong>Choose the image.</strong> Click the box and pick the file you plan to upload. One image is checked at a time.
        </>,
        <>
          <strong>Read the four lines.</strong> Next to a preview you get four lines (pixel size, aspect ratio, file size, format), each with a
          green, amber or red mark.
        </>,
        <>
          <strong>Fix anything red.</strong> Red means the image is below YouTube&apos;s minimum or over its file size limit. Amber is advice:
          the image can be used, but YouTube suggests something different.
        </>,
        <>
          <strong>Check again.</strong> Crop or export the image again in your editor, then pick the new file. The old result is replaced.
        </>,
      ]}
      howToTip="If the image is already on YouTube, save it with the Thumbnail Downloader first, then check the saved file here."
      resultSection={{
        eyebrow: "Worked examples",
        title: "What the checker says for common sizes",
        content: (
          <>
            <p>
              These results follow directly from the checks built into the tool, so any image with these dimensions gets the same marks. File
              size and format are left out because they depend on how you export.
            </p>
            <table>
              <thead>
                <tr>
                  <th scope="col">Image</th>
                  <th scope="col">Rules used</th>
                  <th scope="col">Dimensions line</th>
                  <th scope="col">Ratio line</th>
                  <th scope="col">What to do</th>
                </tr>
              </thead>
              <tbody>
                {CASES.map(([size, kind, dims, ratio, note]) => (
                  <tr key={size}>
                    <th scope="row" className="font-normal tabular-nums">
                      {size}
                    </th>
                    <td>{kind}</td>
                    <td>{dims}</td>
                    <td>{ratio}</td>
                    <td>{note}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              So if you export a 1920×1080 JPG of about 600 KB and pick it, you get amber on dimensions, green on ratio, green on file size
              with the size shown in KB, and green on format with the label JPEG. Files of 1 MB or more are shown in MB with two decimals.
            </p>
          </>
        ),
      }}
      meaningHeading="How each check works"
      meaning={
        <>
          <p>
            Every threshold comes from YouTube&apos;s help page{" "}
            <a href={THUMB_HELP} target="_blank" rel="noopener noreferrer">
              Add custom thumbnails on YouTube
            </a>
            , as it read on December 1, 2026. This table shows what the checker tests and what Help says.
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">Check</th>
                <th scope="col">Green</th>
                <th scope="col">Amber</th>
                <th scope="col">Red</th>
                <th scope="col">YouTube Help</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" className="font-normal">
                  Size, video
                </th>
                <td>3840×2160 or larger in both directions</td>
                <td>At least 640 wide but smaller than 3840×2160</td>
                <td>Under 640 pixels wide</td>
                <td>Recommends 3840×2160, a 640 pixel minimum width, and an image as large as possible.</td>
              </tr>
              <tr>
                <th scope="row" className="font-normal">
                  Size, Shorts
                </th>
                <td>2160×3840 or larger in both directions</td>
                <td>At least 640 tall but smaller than 2160×3840</td>
                <td>Under 640 pixels tall</td>
                <td>Recommends 2160×3840 and a 640 pixel minimum height.</td>
              </tr>
              <tr>
                <th scope="row" className="font-normal">
                  Aspect ratio
                </th>
                <td>16:9 or 9:16, within 0.01</td>
                <td>Any other shape</td>
                <td>Never</td>
                <td>Asks you to try 16:9 for a video and 9:16 for a Short.</td>
              </tr>
              <tr>
                <th scope="row" className="font-normal">
                  File size
                </th>
                <td>Up to 50 MB</td>
                <td>Never</td>
                <td>Over 50 MB</td>
                <td>50 MB from a computer. From a phone, 50 MB for video thumbnails and 10 MB for podcasts.</td>
              </tr>
              <tr>
                <th scope="row" className="font-normal">
                  Format
                </th>
                <td>JPEG or PNG</td>
                <td>GIF, WebP or any other type</td>
                <td>Never</td>
                <td>Names JPG and PNG as examples. No full list is given.</td>
              </tr>
            </tbody>
          </table>

          <h3>Video or Shorts: how the tool decides</h3>
          <p>
            The checker looks only at the shape. If the image is taller than it is wide, it uses the Shorts rules and judges the minimum on
            height. Otherwise, including a square image, it uses the video rules and judges the minimum on width. It can&apos;t know which kind of
            upload you plan, so a vertical image meant for something else is still treated as a Shorts thumbnail.
          </p>

          <h3>Why amber is not a rejection</h3>
          <p>
            YouTube words the size and shape as recommendations. A 1280×720 image, for example, is above the minimum and in the right shape, so
            the tool marks it amber, not red: you can use it, and Help suggests a larger file. The same goes for formats. Help names JPG and PNG,
            and the Data API&apos;s{" "}
            <a href={API_SET} target="_blank" rel="noopener noreferrer">
              thumbnails.set method
            </a>{" "}
            accepts JPEG and PNG with the same 50 MB cap, so other formats get amber with a hint to convert.
          </p>

          <h3>Why you see 1280×720 so often</h3>
          <p>
            YouTube&apos;s{" "}
            <a href={API_SIZES} target="_blank" rel="noopener noreferrer">
              Data API documentation
            </a>{" "}
            lists 1280×720 as the largest copy of a video thumbnail it serves, which is why the{" "}
            <Link href="/thumbnail-tools/thumbnail-downloader" className={linkCls}>
              Thumbnail Downloader
            </Link>{" "}
            tops out there, and why many older guides quote that number. It is the size YouTube hands back, not a cap on what you upload.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "On YouTube",
          title: "Uploading the thumbnail after you check it",
          content: (
            <>
              <p>
                For a normal video, YouTube Help gives these steps on a computer: sign in to YouTube Studio, choose Content in the left menu,
                open the video you want to edit, click Upload file below Thumbnail, then click Save. For a Short, choose Shorts at the top of
                the Content page first. The Help page has separate tabs for Android and iPhone.
              </p>
              <p>
                Uploading your own image needs a verified account. YouTube&apos;s page on{" "}
                <a href={VERIFY_HELP} target="_blank" rel="noopener noreferrer">
                  verifying your account
                </a>{" "}
                says you enter a phone number and get a code by text or voice call, and lists adding custom thumbnails among the things this
                unlocks. Without it you can still pick one of the suggested images.
              </p>
              <p>
                Help also says each channel can upload only a limited number of custom thumbnails a day. If you see &quot;Daily custom
                thumbnail limit reached&quot;, try again in 24 hours. Thumbnails must follow the Community Guidelines, and a change can take
                time to appear on YouTube.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Vertical videos and podcasts",
          title: "Cases where the shape works differently",
          content: (
            <>
              <p>
                Help has a note for vertical videos that have a 16:9 custom thumbnail: on the home, explore and subscription pages, YouTube
                swaps it for an automatically made 4:5 thumbnail. Your 16:9 image still shows in the watch feed, watch history and on
                platforms other than mobile.
              </p>
              <p>
                For podcast playlists, Help asks for a 1:1 square thumbnail instead of 16:9. The checker has no podcast mode, so a correct
                square image shows amber on ratio. You can still use it to read the exact pixel size, file size and format.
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
                <strong>Resize, crop or compress.</strong> It only measures. Make changes in your image editor.
              </li>
              <li>
                <strong>Open every format.</strong> If your browser can&apos;t decode the file, you get an error saying it couldn&apos;t be
                read as an image. HEIC photos from a phone often hit this in browsers other than Safari.
              </li>
              <li>
                <strong>Spot a renamed file.</strong> The format line uses the type your browser reports, which usually comes from the file
                extension.
              </li>
              <li>
                <strong>Check phone upload limits or banner and profile picture sizes.</strong> The file size check uses the 50 MB computer
                limit, and every image is judged as a video or Shorts thumbnail.
              </li>
              <li>
                <strong>Judge the design.</strong> It can&apos;t tell you whether text is readable or the image works when small. Use the{" "}
                <Link href="/thumbnail-tools/thumbnail-tester" className={linkCls}>
                  Thumbnail Tester
                </Link>{" "}
                to see it in feed and search mockups.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "What are the recommended YouTube thumbnail dimensions?",
          a: "YouTube Help recommends 3840×2160 pixels for videos and 2160×3840 for Shorts. The smallest allowed is 640 pixels wide for a video and 640 pixels tall for a Short.",
          link: { text: "YouTube Help", href: THUMB_HELP },
        },
        {
          q: "How large can a thumbnail file be?",
          a: "YouTube Help gives 50 MB from a computer, and 50 MB for video thumbnails from a phone (10 MB for podcasts). The checker marks a file red only when it is over 50 MB.",
        },
        {
          q: "Is 1280×720 still OK?",
          a: "Yes. It is above the 640 pixel minimum and 16:9, so you can upload it. The checker shows amber because YouTube now recommends 3840×2160 and says the image should be as large as possible.",
        },
        {
          q: "What aspect ratio does YouTube want?",
          a: "According to YouTube Help: 16:9 for a video, 9:16 for a Short and 1:1 for a podcast playlist. The checker gives green to 16:9 and 9:16, allowing a difference of 0.01 in the width to height ratio.",
        },
        {
          q: "What formats can I upload?",
          a: "YouTube Help gives JPG and PNG as examples, and the Data API upload method accepts JPEG and PNG. The checker passes those two and shows amber for GIF, WebP and anything else, with a hint to convert.",
        },
        {
          q: "How does the checker know if my image is for a Short?",
          a: "It goes by shape. An image taller than it is wide is checked against the Shorts rules. A landscape or square image is checked against the video rules.",
        },
        {
          q: "Why can't I upload a custom thumbnail at all?",
          a: "Help says you can upload your own image if your account is verified, and phone verification unlocks custom thumbnails. There is also a daily upload limit per channel, and Community Guidelines strikes affect it.",
          link: { text: "verified", href: VERIFY_HELP },
        },
        {
          q: "Does YouTube crop a thumbnail that isn't 16:9?",
          a: "The Data API documentation says its resized copies of a normal video's thumbnail are not cropped and may get black bars instead, while Shorts thumbnails are cropped to 9:16. Recropping yourself keeps you in control.",
          link: { text: "Data API documentation", href: API_SIZES },
        },
        {
          q: "Does this tool upload or keep my image?",
          a: "No. The file is opened by your browser and measured on your device. No request is sent to our server, so it is also safe for unpublished thumbnails.",
        },
        {
          q: "Can I check the thumbnail of a published video?",
          a: "Yes. Save it with the Thumbnail Downloader, then pick the saved file here. YouTube serves 1280×720 or smaller, so the copy can be smaller than what the creator uploaded.",
          link: { text: "Thumbnail Downloader", href: "/thumbnail-tools/thumbnail-downloader" },
        },
        {
          q: "Is it free? Is there a limit?",
          a: "Yes, it's free with no account. Because it runs entirely in your browser and never calls our server, it doesn't count toward the hourly limit our other tools share.",
        },
      ]}
      related={["/thumbnail-tools/thumbnail-downloader", "/thumbnail-tools/thumbnail-tester", "/thumbnail-tools/thumbnail-a-b-preview"]}
    >
      <ThumbnailSizeChecker />
    </ToolPage>
  );
}
