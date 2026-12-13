import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { hreflangFor } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { ThumbnailDownloader } from "./thumbnail-downloader";

const tool = getTool("/thumbnail-tools/thumbnail-downloader");

const API_DOCS = "https://developers.google.com/youtube/v3/docs/thumbnails";
const COPYRIGHT_HELP = "https://support.google.com/youtube/answer/2797466";
const THUMB_HELP = "https://support.google.com/youtube/answer/72431";

export const metadata = pageMetadata({
  title: "YouTube Thumbnail Downloader: Every Size in HD, Free",
  description:
    "Download any YouTube video or Shorts thumbnail in every size it has, up to HD 1280×720. Paste one link or 20 at once, copy image links or export a CSV.",
  path: tool.path,
  languages: hreflangFor("/thumbnail-tools/thumbnail-downloader"),
});

/** The five video thumbnail sizes in YouTube's Data API documentation, and the file name the tool requests for each. */
const SIZE_ROWS: [string, string, string, string, string, string][] = [
  ["Max resolution (HD)", "maxres", "maxresdefault.jpg", "1280×720", "16:9", "Yes"],
  ["Standard (SD)", "standard", "sddefault.jpg", "640×480", "4:3", "Yes"],
  ["High", "high", "hqdefault.jpg", "480×360", "4:3", "Not stated"],
  ["Medium", "medium", "mqdefault.jpg", "320×180", "16:9", "Not stated"],
  ["Default", "default", "default.jpg", "120×90", "4:3", "Not stated"],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="YouTube Thumbnail Downloader"
      highlight="Thumbnail Downloader"
      intro="Paste a YouTube video or Shorts link and get its thumbnail in every size YouTube has for it, up to HD 1280×720. Save each image as a file, copy its direct link, or check up to 20 videos at once."
      updated="December 1, 2026"
      quickAnswer={{
        question: "How do I download a YouTube thumbnail in full size?",
        answer: (
          <p>
            Paste a video link into the Thumbnail Downloader. It lists every public size YouTube hosts for that video, including maxres
            (often 1280×720) when available, from the video&apos;s official thumbnail URLs — no signup, no browser extension.
          </p>
        ),
      }}
      afterTool={
        <p>
          YouTube keeps several copies of each thumbnail at fixed sizes. This tool asks YouTube&apos;s image server which of them exist for the
          video you paste, and lists only those, with the pixel size and file size of each. The images stay on YouTube&apos;s servers. When you
          click Download, the file is fetched from YouTube and handed to your browser as a download.
        </p>
      }
      howTo={[
        <>
          <strong>Copy the link.</strong> A watch link, a youtu.be link, a Shorts link, a live link, an embed link or the 11-character video
          ID all work. Playlist and channel links don&apos;t, because they don&apos;t point to one video.
        </>,
        <>
          <strong>Paste it and press Get thumbnails.</strong> For several videos, switch to Bulk and paste up to 20 links, one per line.
        </>,
        <>
          <strong>Pick a size.</strong> Click Download to save the image as a JPG, or Copy link to get the direct address of the image on
          YouTube&apos;s server.
        </>,
        <>
          <strong>In Bulk mode, export the list.</strong> When more than one video comes back, Export CSV gives you a spreadsheet with every
          video ID, size and image link.
        </>,
      ]}
      howToTip="On a phone, tap Share under the video in the YouTube app, then Copy link, and paste it here."
      resultSection={{
        eyebrow: "A worked example",
        title: "What you'll see in the result",
        content: (
          <>
            <p>
              Press the two example buttons under the box and you get two very different results. This is what they showed when we checked on
              December 1, 2026. File sizes can change if YouTube re-encodes an image.
            </p>
            <h3>&quot;A music video&quot; (Rick Astley, video ID dQw4w9WgXcQ)</h3>
            <ul>
              <li>
                <strong>Preview:</strong> the largest size, with the video title and a Watch on YouTube link.
              </li>
              <li>
                <strong>Max resolution (HD):</strong> 1280×720, 64 KB.
              </li>
              <li>
                <strong>Standard (SD):</strong> 640×480, 30 KB.
              </li>
              <li>
                <strong>High:</strong> 480×360, 21 KB.
              </li>
              <li>
                <strong>Medium:</strong> 320×180, 10 KB.
              </li>
              <li>
                <strong>Default:</strong> 120×90, 3 KB.
              </li>
            </ul>
            <h3>&quot;A youtu.be link&quot; (&quot;Me at the zoo&quot;, video ID jNQXAC9IVRw)</h3>
            <p>
              The first video posted to YouTube, from 2005, was not uploaded in HD. Only three sizes come back: High (480×360, 16 KB), Medium
              (320×180, 9 KB) and Default (120×90, 4 KB). Under the preview, a note tells you that no HD (1280×720) version exists. The tool
              doesn&apos;t enlarge a smaller copy to fill the gap. Each row has its own Copy link and Download buttons.
            </p>
          </>
        ),
      }}
      meaningHeading="The thumbnail sizes YouTube keeps"
      meaning={
        <>
          <p>
            YouTube&apos;s{" "}
            <a href={API_DOCS} target="_blank" rel="noopener noreferrer">
              Data API documentation
            </a>{" "}
            names five thumbnail sizes for a video. The tool checks each one and shows the ones that exist:
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">Name in the tool</th>
                <th scope="col">API name</th>
                <th scope="col">File</th>
                <th scope="col">Pixels</th>
                <th scope="col">Shape</th>
                <th scope="col">Only some videos?</th>
              </tr>
            </thead>
            <tbody>
              {SIZE_ROWS.map(([name, api, file, px, shape, some]) => (
                <tr key={api}>
                  <th scope="row" className="font-normal">
                    {name}
                  </th>
                  <td>
                    <code>{api}</code>
                  </td>
                  <td>
                    <code>{file}</code>
                  </td>
                  <td className="tabular-nums">{px}</td>
                  <td>{shape}</td>
                  <td>{some}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>Why HD is missing for some videos</h3>
          <p>
            The documentation says the standard and maxres sizes are available for some videos, and that an HD video may support higher
            resolution thumbnails than a non HD one. When YouTube&apos;s server answers that the 1280×720 file doesn&apos;t exist, the tool
            leaves that row out and shows the no HD note. The largest size you see is the largest YouTube has. Nothing is upscaled.
          </p>

          <h3>Why some sizes have black bars</h3>
          <p>
            Default, High and Standard are 4:3, while most thumbnails are made at 16:9. YouTube&apos;s documentation says a resized image is not
            cropped for normal videos and may get black bars so the size fits. So those three files often have a black band at the top and
            bottom. Medium and Max resolution are 16:9. For a clean widescreen image, use Max resolution, or Medium if HD doesn&apos;t exist.
          </p>

          <h3>Sizes above 1280×720</h3>
          <p>
            YouTube&apos;s documentation lists 1280×720 as the highest resolution. The tool also reads the video&apos;s API record, and if that
            record ever includes a larger thumbnail (1080p, 1440p or 4K), it is added to the list with a NEW label. We can&apos;t promise any
            video has one, so plan on 1280×720 as the most you&apos;ll get.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Without a tool",
          title: "How to get a thumbnail by hand",
          content: (
            <>
              <p>
                The tool requests each size from a predictable address on YouTube&apos;s image server. You can type it yourself: replace
                VIDEO_ID with the 11 characters after <code>v=</code> in the video link, and the file name with one from the table above.
              </p>
              <p>
                <code>https://i.ytimg.com/vi/VIDEO_ID/maxresdefault.jpg</code>
              </p>
              <p>
                Open that in your browser, then right click and save the image. If you get an error or a tiny placeholder instead, that size
                doesn&apos;t exist, so try <code>hqdefault.jpg</code>. YouTube doesn&apos;t document this address pattern as a public interface,
                so it could change. Developers with an API key can get the same links, with their sizes, from the thumbnails part of a
                video&apos;s API record.
              </p>
              <p>
                If it&apos;s your own video, you already have the original file you uploaded. That copy is usually better than anything YouTube
                serves back, because the served files are resized and compressed. YouTube&apos;s help page on{" "}
                <a href={THUMB_HELP} target="_blank" rel="noopener noreferrer">
                  custom thumbnails
                </a>{" "}
                explains how to change one in YouTube Studio.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Whose image it is",
          title: "Thumbnails belong to their creators",
          content: (
            <>
              <p>
                This tool shows images that YouTube makes public. We don&apos;t host or own them, and downloading one doesn&apos;t give you any
                rights to it. A thumbnail is the work of the person who made it. YouTube&apos;s{" "}
                <a href={COPYRIGHT_HELP} target="_blank" rel="noopener noreferrer">
                  copyright help page
                </a>{" "}
                explains that creators usually own the copyright in their original work, and lists ways to use someone else&apos;s content more
                safely, such as getting permission or relying on an exception like fair use. It also says &quot;None of the above options
                guarantee avoiding copyright issues on YouTube&quot;.
              </p>
              <p>
                Saving a thumbnail to study it is very different from posting someone else&apos;s image as yours. We can&apos;t tell you whether a
                particular use is allowed. If it matters, read YouTube&apos;s page, ask the creator, or get advice from a lawyer where you live.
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
                <strong>Make an image sharper.</strong> You get the files YouTube stores, nothing larger.
              </li>
              <li>
                <strong>Give you the vertical Shorts cover.</strong> YouTube&apos;s API describes a 9:16 version for Shorts with a custom
                thumbnail. This tool doesn&apos;t offer it. For a Short you get the same five sizes as any other video.
              </li>
              <li>
                <strong>Reach private or deleted videos.</strong> If YouTube returns none of the sizes, you see a message that the video may be
                private or deleted.
              </li>
              <li>
                <strong>Show older thumbnails.</strong> Only the current one is available.
              </li>
              <li>
                <strong>Catch a change the moment it happens.</strong> We remember which sizes a video has for up to 7 days, and a downloaded
                file can be cached for up to a week, so a thumbnail changed very recently may still show the old image.
              </li>
              <li>
                <strong>Get channel images.</strong> For avatars and banners, use the{" "}
                <Link href="/thumbnail-tools/profile-picture-downloader" className="font-medium text-accent-strong underline">
                  Profile Picture Downloader
                </Link>{" "}
                or the{" "}
                <Link href="/thumbnail-tools/banner-downloader" className="font-medium text-accent-strong underline">
                  Banner Downloader
                </Link>
                .
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "How do I download a YouTube thumbnail in HD?",
          a: "Paste the video link above, press Get thumbnails, and click Download next to Max resolution (HD). That's the 1280×720 file. If the row isn't there, the video has no HD thumbnail.",
        },
        {
          q: "Why is there no HD or max resolution thumbnail?",
          a: "YouTube's documentation says the 1280×720 and 640×480 sizes exist for some videos only, and that HD videos may support higher resolution thumbnails. When the HD file doesn't exist, the tool shows a note and lists the largest size that does.",
          link: { text: "YouTube's documentation", href: API_DOCS },
        },
        {
          q: "Can I download a 4K or 1080p thumbnail?",
          a: "Only if YouTube has one, and its documentation lists 1280×720 as the largest size. If a video's API record ever includes a bigger version, the tool lists it with a NEW label. A site that turns every thumbnail into 4K is enlarging a smaller file.",
        },
        {
          q: "What sizes are YouTube thumbnails?",
          a: "Five for a video: Default 120×90, Medium 320×180, High 480×360, Standard 640×480 and Max resolution 1280×720. YouTube marks Standard and Max resolution as available for some videos only.",
        },
        {
          q: "Why does my thumbnail have black bars?",
          a: "The Default, High and Standard sizes are 4:3. A 16:9 thumbnail is shrunk to fit inside them, and the gap is filled with black bars. Use Max resolution or Medium for a widescreen image without bars.",
        },
        {
          q: "Does it work for YouTube Shorts and live streams?",
          a: "Yes. Paste a Shorts or live link and you get the same sizes as a normal video. The tool doesn't offer the 9:16 vertical Shorts version.",
        },
        {
          q: "Can I download thumbnails from unlisted or private videos?",
          a: "If you have an unlisted video's link, try it: the tool lists whatever sizes YouTube's image server returns. For private or deleted videos you'll usually get a message that no thumbnails were found.",
        },
        {
          q: "Can I download thumbnails for many videos at once?",
          a: "Yes. Switch to Bulk, paste up to 20 links one per line, and press Get all thumbnails. Lines that aren't video links are skipped and counted, and duplicates are only checked once. Export CSV saves every image link with its size.",
        },
        {
          q: "What file format do I get?",
          a: "JPG. The file is named after the video ID and size, for example youtube-thumbnail-dQw4w9WgXcQ-maxres.jpg.",
        },
        {
          q: "Is it legal to download a YouTube thumbnail?",
          a: "We can't give legal advice. The thumbnail belongs to the person who made it, and saving a copy gives you no rights to use it. YouTube's copyright help page explains permission and exceptions such as fair use.",
          link: { text: "YouTube's copyright help page", href: COPYRIGHT_HELP },
        },
        {
          q: "Does it work on a phone?",
          a: "Yes, it runs in any browser. In the YouTube app tap Share, then Copy link, paste the link here, and tap Download next to the size you want.",
        },
        {
          q: "Is it free? Is there a limit?",
          a: "It's free and needs no account. Each visitor can run 30 lookups an hour across all our tools. A bulk check of up to 20 links counts as one lookup.",
        },
      ]}
      related={[
        "/thumbnail-tools/thumbnail-size-checker",
        "/thumbnail-tools/thumbnail-tester",
        "/thumbnail-tools/thumbnail-a-b-preview",
        "/video-id-extractor",
      ]}
    >
      <ThumbnailDownloader />
    </ToolPage>
  );
}
