import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { hreflangFor } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { BannerDownloader } from "./banner-downloader";

const tool = getTool("/thumbnail-tools/banner-downloader");

const API_DOCS = "https://developers.google.com/youtube/v3/docs/channels";
const BRANDING_HELP = "https://support.google.com/youtube/answer/10456525";
const COPYRIGHT_HELP = "https://support.google.com/youtube/answer/2797466";

const LINK = "font-medium text-accent-strong underline";

export const metadata = pageMetadata({
  title: "YouTube Banner Downloader: Get Any Channel's Art in HD",
  description:
    "Download any YouTube channel banner in five sizes, from the full size image Google stores to the 1060×175 strip. Paste a channel link or @handle.",
  path: tool.path,
  languages: hreflangFor("/thumbnail-tools/banner-downloader"),
});

/** The five links the widget builds, what each one is, and the size Google's image server returned for one banner on December 1, 2026. */
const SIZE_ROWS: [string, string, string, string][] = [
  ["Full banner (TV)", "The whole 16:9 picture, nothing cut off", "2120×1192", "Old TV field: 2120×1192"],
  ["Desktop 2×", "Wide band from the middle of the picture", "2560×424", "Old extra HD tablet field: 2560×424"],
  ["Tablet", "The same band, smaller", "1707×282", "Old tablet field: 1707×283"],
  ["Desktop / mobile", "The same band, smallest", "1060×175", "Old website field: 1060×175"],
  ["Source image", "The whole picture at the size Google stores it (base address plus =s0)", "2560×1440", "Not a documented size"],
];

/** Banner guidelines as listed on YouTube Help, checked December 1, 2026. */
const SPEC_ROWS: [string, string][] = [
  ["Minimum dimension for upload", "2048×1152 px, aspect ratio 16:9"],
  ["Safe area for text and logos (at the minimum dimension)", "1235×338 px"],
  ["Recommended dimension (especially for TV)", "2560×1440 px"],
  ["File size", "6 MB or smaller"],
  ["Extras", "No shadows, borders or frames added to the file"],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="YouTube Banner Downloader"
      highlight="Banner Downloader"
      intro="Paste a YouTube channel link, @handle or a link to any of its videos, and get that channel's banner art. You get the whole 16:9 picture at the largest size Google stores, a 2120×1192 TV copy, the wide band shown across the top of a channel page in three widths, and a direct link to copy for each one."
      updated="December 1, 2026"
      afterTool={
        <p>
          The tool asks YouTube&apos;s official Data API for the channel&apos;s branding settings and reads one field: the address of the
          banner image that YouTube uses to make all its banner sizes. It then adds a size code to that address to build each link. The images
          stay on Google&apos;s image server. We don&apos;t copy, store or host them. When you click a size, it opens straight from Google in a
          new tab.
        </p>
      }
      howTo={[
        <>
          <strong>Copy a link to the channel.</strong> A channel page link, an @handle, a channel ID starting with UC, an old /user/ link, or
          a link to any video from the channel all work. Old /c/ custom links and playlist links don&apos;t.
        </>,
        <>
          <strong>Paste it and press Get banner.</strong> A small preview of the banner appears with the channel name and handle.
        </>,
        <>
          <strong>Open the size you want.</strong> Each row opens the image in a new tab. Right click it (or long press on a phone) and save the
          image. Copy URL gives you the direct address instead.
        </>,
      ]}
      howToTip="On a phone, open any video from the channel in the YouTube app, tap Share, then Copy link, and paste that here. The tool finds the channel for you."
      resultSection={{
        eyebrow: "A worked example",
        title: "What you'll see in the result",
        content: (
          <>
            <p>
              Press the <strong>@veritasium</strong> example button under the box. You get the channel name, its handle, a preview of the banner
              band and five rows, each with an Open link and a Copy URL button. The rows show labels, not measured sizes, so we opened every link
              on December 1, 2026 and checked the actual files. All were JPG images:
            </p>
            <ul>
              <li>
                <strong>Full banner (TV):</strong> 2120×1192, about 600 KB. This is the whole picture, including the top and bottom areas that
                the channel page on a computer cuts off.
              </li>
              <li>
                <strong>Desktop 2×:</strong> 2560×424, about 255 KB. A wide band across the middle of the picture.
              </li>
              <li>
                <strong>Tablet:</strong> 1707×282, about 128 KB. The same band, smaller.
              </li>
              <li>
                <strong>Desktop / mobile:</strong> 1060×175, about 57 KB. The same band again, at the size used for the preview.
              </li>
              <li>
                <strong>Source image (as uploaded):</strong> 2560×1440, about 870 KB. The whole picture at the size Google&apos;s image server
                stores it, the largest copy you can get here.
              </li>
            </ul>
            <p>
              The creator can change the banner at any time, so you may see a different image and different file sizes. The size codes are fixed
              in the tool, so other channels should give the same pixel sizes for the first four rows. The Source image size depends on the
              banner each creator uploaded.
            </p>
          </>
        ),
      }}
      meaningHeading="What each banner size is"
      meaning={
        <>
          <p>
            A creator uploads one banner image. YouTube&apos;s{" "}
            <a href={API_DOCS} target="_blank" rel="noopener noreferrer">
              Data API documentation
            </a>{" "}
            describes the field the tool reads, <code>bannerExternalUrl</code>, as the location of the banner image YouTube uses to generate
            the various banner sizes. The same page lists older banner fields, now marked as deprecated, with fixed sizes for the website,
            tablets and TVs. Three of the tool&apos;s links match those sizes exactly, and the tablet one came back a pixel shorter.
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">Row in the tool</th>
                <th scope="col">What it shows</th>
                <th scope="col">Size we got</th>
                <th scope="col">In the API docs</th>
              </tr>
            </thead>
            <tbody>
              {SIZE_ROWS.map(([name, what, px, docs]) => (
                <tr key={name}>
                  <th scope="row" className="font-normal">
                    {name}
                  </th>
                  <td>{what}</td>
                  <td className="tabular-nums">{px}</td>
                  <td>{docs}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <h3>Whole picture or band: which one do you need?</h3>
          <p>
            YouTube Help says the same banner is used on computers, phones and TVs but shows differently depending on the device, and that
            images get cropped on certain views. The Source image and Full banner (TV) links show the whole picture. Use one of them to study a
            design or keep a copy of everything the creator made. The three band links show only the middle strip that runs across the top of a channel
            page. Pick one of those when you want the banner the way it looks on the old website and tablet sizes the API docs describe.
          </p>

          <h3>Source image or Full banner (TV)?</h3>
          <p>
            The Source image row gives the largest copy Google&apos;s image server stores, at whatever size that is (2560×1440 in our check).
            Full banner (TV) is a smaller 2120×1192 copy of the same picture, which loads faster. Both are JPG files made by Google, so even the
            Source image may not be byte for byte the file the creator uploaded.
          </p>

          <h3>When a channel has no banner</h3>
          <p>
            If the API returns no banner address, you won&apos;t get any links. Instead you see a message that the channel hasn&apos;t set a
            channel banner. The owner may never have uploaded one, or may have removed it. The tool doesn&apos;t fill the gap with a stand in
            image.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Official specs",
          title: "YouTube's banner guidelines",
          content: (
            <>
              <p>
                If you&apos;re looking at other banners to plan your own, these are the guidelines on YouTube&apos;s help page{" "}
                <a href={BRANDING_HELP} target="_blank" rel="noopener noreferrer">
                  Manage your channel branding
                </a>
                , as listed on December 1, 2026:
              </p>
              <table>
                <thead>
                  <tr>
                    <th scope="col">Guideline</th>
                    <th scope="col">YouTube Help says</th>
                  </tr>
                </thead>
                <tbody>
                  {SPEC_ROWS.map(([what, value]) => (
                    <tr key={what}>
                      <th scope="row" className="font-normal">
                        {what}
                      </th>
                      <td className="tabular-nums">{value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>
                Many design guides give a safe area of 1546×423. YouTube&apos;s page doesn&apos;t list that figure. It gives 1235×338 at the
                minimum size of 2048×1152 and no separate safe area for 2560×1440. Keep your channel name and logo in the middle of the image,
                and check the preview when you upload. The page doesn&apos;t list which file types it accepts for banners.
              </p>
              <p>
                To change your own banner, the page says to sign in to YouTube Studio, choose Customization and then Profile from the left menu,
                click Change, pick an image, adjust the crop in a preview, click Done and then Publish. Official Artist Channels set their TV
                and YouTube Music banner in a separate step that the same page describes.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Without a tool",
          title: "Getting a banner by hand",
          content: (
            <>
              <p>
                Every link the tool gives you is the same base address with a size code on the end. The Source image link ends in{" "}
                <code>=s0</code>, which asks for the stored size. The others ask for a set width and crop. Google doesn&apos;t document these codes
                for YouTube banners, so they could change.
              </p>
              <p>
                If the banner is yours, the file you uploaded is the best copy you have. Every version YouTube serves is resized and compressed.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Whose image it is",
          title: "Banners belong to their creators",
          content: (
            <>
              <p>
                This tool links to images that YouTube makes public. We don&apos;t host or own them, and downloading one doesn&apos;t give you any
                rights to it. A banner is the work of the person or company that made it, and it often carries their logo and name. YouTube&apos;s{" "}
                <a href={COPYRIGHT_HELP} target="_blank" rel="noopener noreferrer">
                  copyright help page
                </a>{" "}
                explains that creators usually own the copyright in their original work. It lists ways to use other people&apos;s content more
                safely, such as asking for permission or relying on an exception like fair use, and it warns that none of them is a guarantee.
              </p>
              <p>
                Saving a banner to study its layout is very different from putting someone else&apos;s art on your own channel. We can&apos;t tell
                you whether a particular use is allowed. If it matters, read YouTube&apos;s page, ask the creator, or get advice from a lawyer where
                you live. Our{" "}
                <Link href="/thumbnail-tools/thumbnail-downloader" className={LINK}>
                  Thumbnail Downloader
                </Link>{" "}
                follows the same rule for video thumbnails.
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
                <strong>Give you the original file.</strong> The Source image is the largest copy Google stores, which may be re-encoded.
                Nothing is made sharper than what YouTube stores.
              </li>
              <li>
                <strong>Save with one click.</strong> Each size opens in a new tab, and you save it from there.
              </li>
              <li>
                <strong>Show old banners.</strong> Only the current banner is available.
              </li>
              <li>
                <strong>Catch a change right away.</strong> We remember a channel&apos;s banner address for up to 12 hours, so a banner changed
                very recently may still show the old image.
              </li>
              <li>
                <strong>Read old /c/ links.</strong> YouTube no longer lets tools look these up. Use the @handle or a video link instead.
              </li>
              <li>
                <strong>Get the profile picture.</strong> Use the{" "}
                <Link href="/thumbnail-tools/profile-picture-downloader" className={LINK}>
                  Profile Picture Downloader
                </Link>{" "}
                for that.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "How do I download a YouTube channel banner?",
          a: "Paste the channel link, @handle or a video link above and press Get banner. Open the size you want, then right click the image (or long press on a phone) and save it.",
        },
        {
          q: "What is the highest resolution banner I can get here?",
          a: "The Source image link. It gives the whole picture at the size Google stores it, which was 2560×1440 in our check. Full banner (TV) is a 2120×1192 copy. Desktop 2× is also 2560 pixels wide, but it's only the middle band, 424 pixels tall.",
        },
        {
          q: "Can I get the banner from a video link?",
          a: "Yes. Paste a link to any video and the tool looks up which channel posted it, then shows that channel's banner. A bare video ID on its own isn't accepted here, so paste the full link.",
        },
        {
          q: "Why does it say the channel hasn't set a banner?",
          a: "YouTube's API returned no banner address for that channel. The owner may never have uploaded one, or may have removed it. There's nothing to download in that case.",
        },
        {
          q: "Which link should I use for a design reference?",
          a: "Source image for the whole picture at full size, or Full banner (TV) for a lighter 2120×1192 copy. Use a band link only if you want the strip that runs across the top of a channel page.",
        },
        {
          q: "What size should a YouTube banner be?",
          a: "YouTube Help gives a minimum of 2048×1152 pixels at 16:9, recommends 2560×1440 (especially for TV), and sets a file size limit of 6 MB.",
          link: { text: "YouTube's channel branding help", href: BRANDING_HELP },
        },
        {
          q: "What is the banner safe area?",
          a: "It's the part meant for text and logos. YouTube Help gives it as 1235×338 pixels at the minimum upload size of 2048×1152. It doesn't list a separate figure for 2560×1440.",
        },
        {
          q: "Can I use another channel's banner on my channel?",
          a: "We can't give legal advice. The banner belongs to whoever made it, and downloading it gives you no rights to it. YouTube's copyright help page explains permission and exceptions such as fair use.",
          link: { text: "YouTube's copyright help page", href: COPYRIGHT_HELP },
        },
        {
          q: "Can I download my own banner if I lost the file?",
          a: "Yes, it works the same way for your channel. You'll get the copies YouTube serves, which are resized and compressed, so they're not quite as good as your original.",
        },
        {
          q: "What file format do I get?",
          a: "Every link we checked returned a JPG image. Your browser sets the file name when you save it.",
        },
        {
          q: "I changed my banner. Why do I still see the old one?",
          a: "We keep a channel's banner address for up to 12 hours to save API calls. Try again later.",
        },
        {
          q: "Is it free? Is there a limit?",
          a: "It's free and needs no account. Each visitor can run 30 lookups an hour, shared across all our tools.",
        },
      ]}
      related={["/thumbnail-tools/profile-picture-downloader", "/thumbnail-tools/thumbnail-downloader", "/channel-id-finder", "/channel-analyzer"]}
    >
      <BannerDownloader />
    </ToolPage>
  );
}
