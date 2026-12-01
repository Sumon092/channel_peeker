import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { ProfilePictureDownloader } from "./profile-picture-downloader";

const tool = getTool("/thumbnail-tools/profile-picture-downloader");

const API_DOCS = "https://developers.google.com/youtube/v3/docs/channels";
const BRANDING_HELP = "https://support.google.com/youtube/answer/10456525";
const COPYRIGHT_HELP = "https://support.google.com/youtube/answer/2797466";

const LINK = "font-medium text-accent-strong underline";

export const metadata = pageMetadata({
  title: "YouTube Profile Picture Downloader: Channel Logo in HD",
  description:
    "Save any YouTube channel's profile picture at 176, 400 or 800 pixels square. Paste a channel link, @handle or video link. Free, no account needed.",
  path: tool.path,
});

/** The three links the widget builds, and what Google's image server returned for @veritasium on December 1, 2026. */
const SIZE_ROWS: [string, string, string][] = [
  ["Small (176px)", "176×176", "JPG, about 8 KB"],
  ["Medium (400px)", "400×400", "JPG, about 21 KB"],
  ["Large (800px)", "800×800", "JPG, about 47 KB"],
  ["Not in the tool: same address with =s0", "1000×1000", "PNG, about 31 KB"],
];

/** Profile picture guidelines as listed on YouTube Help, checked December 1, 2026. */
const SPEC_ROWS: [string, string][] = [
  ["File types", "JPG, GIF, BMP or PNG (no animated GIFs)"],
  ["File size", "Should not exceed 15 MB"],
  ["Size", "An image that renders at 98×98 px"],
  ["Content", "Must follow YouTube's Community Guidelines"],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="YouTube Profile Picture Downloader"
      highlight="Profile Picture Downloader"
      intro="Paste a YouTube channel link, @handle or a link to any of its videos, and get that channel's profile picture (the round logo next to its name) as a square image at 176, 400 or 800 pixels. Open any size in a new tab to save it, or copy its direct link."
      updated="December 1, 2026"
      afterTool={
        <p>
          The tool asks YouTube&apos;s official Data API for the channel&apos;s details and reads the address of its largest profile picture.
          It then changes the size code in that address to build three links. The pictures stay on Google&apos;s image server. We don&apos;t
          copy, store or host them. When you open a size, your browser loads it straight from Google.
        </p>
      }
      howTo={[
        <>
          <strong>Copy a link to the channel.</strong> A channel page link, an @handle, a channel ID starting with UC, an old /user/ link, or a
          link to any video from the channel all work. Old /c/ custom links and playlist links don&apos;t.
        </>,
        <>
          <strong>Paste it and press Get avatar.</strong> You see the picture with the channel name, handle and subscriber count, so you can
          check it&apos;s the right channel.
        </>,
        <>
          <strong>Open the size you want.</strong> Each row opens the picture in a new tab. Right click it (or long press on a phone) and save
          the image. Copy URL gives you the direct address instead.
        </>,
      ]}
      howToTip="Two channels can have similar names. Check the handle and subscriber count in the result before you save anything."
      resultSection={{
        eyebrow: "A worked example",
        title: "What you'll see in the result",
        content: (
          <>
            <p>
              Press the <strong>@veritasium</strong> example button under the box. You get the profile picture, the channel name, its handle,
              its subscriber count and three rows, each with an Open link and a Copy URL button. We opened every link on December 1, 2026 and
              measured the files Google sent back:
            </p>
            <table>
              <thead>
                <tr>
                  <th scope="col">Row in the tool</th>
                  <th scope="col">Size we got</th>
                  <th scope="col">File</th>
                </tr>
              </thead>
              <tbody>
                {SIZE_ROWS.map(([name, px, file]) => (
                  <tr key={name}>
                    <th scope="row" className="font-normal">
                      {name}
                    </th>
                    <td className="tabular-nums">{px}</td>
                    <td>{file}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              The three labels match what the server returns. The last row is not a button in the tool. It shows what the same address gives
              when you ask for the stored size yourself (see &quot;Getting the stored size by hand&quot; below). For this channel, Google keeps
              the picture at 1000×1000, so the Large link is a scaled down copy, not the biggest one there is. The creator can change the picture
              at any time, so you may see a different image and different file sizes.
            </p>
          </>
        ),
      }}
      meaningHeading="What the three sizes are"
      meaning={
        <>
          <p>
            YouTube&apos;s{" "}
            <a href={API_DOCS} target="_blank" rel="noopener noreferrer">
              Data API documentation
            </a>{" "}
            lists three profile picture sizes for a channel: 88×88, 240×240 and 800×800. The tool starts from the 800×800 address and swaps the
            size code in it (for example <code>=s800</code>) for the size of each row. The rest of the code asks Google&apos;s server for a
            square crop, so every file you get is square. On YouTube the picture appears inside a circle, so the corners you see in the file are
            normally hidden there.
          </p>

          <h3>Which size to pick</h3>
          <ul>
            <li>
              <strong>Small (176px):</strong> a light file for a slide, a list of channels or anywhere the logo appears small.
            </li>
            <li>
              <strong>Medium (400px):</strong> enough for most documents and web pages.
            </li>
            <li>
              <strong>Large (800px):</strong> the biggest size the tool offers, for print or for looking at the details of a design.
            </li>
          </ul>

          <h3>Why a picture can look soft at 800 pixels</h3>
          <p>
            With this size code, Google&apos;s server returns exactly the size you ask for, even when that is larger than what it stores. In our
            test it turned the 1000×1000 picture above into a 1200×1200 file when asked. So if a creator uploaded a picture smaller than 800
            pixels, expect the Large link to be stretched up to 800 and look blurry. That is not extra detail, only a bigger copy of a small
            image.
          </p>

          <h3>When a channel has no picture</h3>
          <p>
            If the API returns no picture address, you don&apos;t get any links. You see the message &quot;This channel has no readable profile
            picture.&quot; The tool doesn&apos;t make up a stand in image.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Without a tool",
          title: "Getting the stored size by hand",
          content: (
            <>
              <p>
                Every link the tool gives you is one base address plus a size code that starts with <code>=s</code>. Copy the Large link, delete
                everything from <code>=s800</code> to the end, and type <code>=s0</code> in its place. Open that address and Google sends the
                picture at the size it stores. In our checks of four channels that was 1000×1000 or 1024×1024, and the files came back as PNG or
                JPG. Be careful not to delete the size code and leave nothing: for the one channel we tried, that gave a 512×512 copy, smaller
                than the stored one.
              </p>
              <p>
                Google doesn&apos;t document these codes for YouTube profile pictures, so they could change at any time. If the picture is yours,
                the file you uploaded is still the best copy you have, because every version Google serves has been resized or re-encoded.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Official specs",
          title: "YouTube's profile picture guidelines",
          content: (
            <>
              <p>
                If you&apos;re looking at other channels&apos; logos to plan your own, these are the guidelines on YouTube&apos;s help page{" "}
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
                Some guides say YouTube recommends 800×800 pixels. The current help page doesn&apos;t say that. It gives the 15 MB limit
                and the 98×98 rendering size above, and no recommended upload size. The stored copies we measured were 1000 pixels or more, so
                Google keeps more than 800 pixels when you give it a larger square image.
              </p>
              <p>
                To change your own picture, the page says to sign in to YouTube Studio, choose Customization and then Profile from the left menu,
                click Change, pick an illustration or an image from your computer, adjust it, click Done and then Publish. It also says it may take a
                few minutes for the new picture to update across YouTube.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Whose image it is",
          title: "Profile pictures belong to their creators",
          content: (
            <>
              <p>
                This tool links to pictures that YouTube makes public. We don&apos;t host or own them, and saving one doesn&apos;t give you any
                rights to it. A profile picture is often a logo, a photo of a real person or commissioned art. YouTube&apos;s{" "}
                <a href={COPYRIGHT_HELP} target="_blank" rel="noopener noreferrer">
                  copyright help page
                </a>{" "}
                explains that creators usually own the copyright in their original work. It lists ways to use other people&apos;s content more
                safely, such as asking for permission or relying on an exception like fair use, and it warns that none of them is a guarantee.
              </p>
              <p>
                Putting a logo next to a channel name in your own report is very different from using it as your profile picture or to make people
                think you are that creator. We can&apos;t tell you whether a particular use is allowed. If it matters, read YouTube&apos;s page, ask
                the creator, or get advice from a lawyer where you live. Our{" "}
                <Link href="/thumbnail-tools/banner-downloader" className={LINK}>
                  Banner Downloader
                </Link>{" "}
                follows the same rule for channel banners.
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
                <strong>Give you the stored original.</strong> The largest link is 800×800. Use the =s0 address above if you want the size Google
                stores, and even that may be re-encoded.
              </li>
              <li>
                <strong>Add detail.</strong> A small upload stays a small upload. The Large link only stretches it.
              </li>
              <li>
                <strong>Save with one click.</strong> Each size opens in a new tab, and you save it from there.
              </li>
              <li>
                <strong>Show old pictures.</strong> Only the current profile picture is available.
              </li>
              <li>
                <strong>Catch a change right away.</strong> We keep a channel&apos;s details, including the picture address, for up to 6 hours,
                so a picture changed very recently may still show the old one.
              </li>
              <li>
                <strong>Read old /c/ links.</strong> YouTube no longer lets tools look these up. Use the @handle or a video link instead.
              </li>
              <li>
                <strong>Get the banner.</strong> Use the{" "}
                <Link href="/thumbnail-tools/banner-downloader" className={LINK}>
                  Banner Downloader
                </Link>{" "}
                for the wide image at the top of a channel page.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "How do I download a YouTube profile picture?",
          a: "Paste the channel link, @handle or a video link above and press Get avatar. Open the size you want, then right click the picture (or long press on a phone) and save it.",
        },
        {
          q: "How do I see a YouTube profile picture at full size?",
          a: "Open the Large (800px) link for an 800×800 copy. For the size Google stores, copy that link and replace everything from =s800 to the end with =s0. In our checks that gave 1000 or 1024 pixels.",
        },
        {
          q: "Is 800×800 the original picture?",
          a: "Not always. It is the largest size the YouTube API lists for a channel, but the channels we checked were stored larger, at 1000 or 1024 pixels. If a creator uploaded something smaller, expect the 800 link to be an enlarged copy.",
        },
        {
          q: "Why does the picture look blurry?",
          a: "The creator probably uploaded a small image. Google's server stretches it to the size you ask for, so a bigger link only makes the blur bigger. Try the Small or Medium link, or the =s0 address to see what is stored.",
        },
        {
          q: "Can I get the profile picture from a video link?",
          a: "Yes. Paste a link to any video, including a Shorts link, and the tool finds the channel that posted it. A bare 11 character video ID on its own is not read as a video here, so paste the full link.",
        },
        {
          q: "What file format do I get?",
          a: "Every link the tool builds returned a JPG image in our checks. The =s0 address you can make by hand came back as PNG for some channels and JPG for others.",
        },
        {
          q: "Why is the downloaded picture square when YouTube shows a circle?",
          a: "The file is square. YouTube shows it inside a circle, so the corners are hidden on the site. Crop it to a circle yourself if you want it to look the same as on YouTube.",
        },
        {
          q: "What size should my own YouTube profile picture be?",
          a: "YouTube Help asks for a JPG, GIF, BMP or PNG file (no animated GIFs), no larger than 15 MB, that renders at 98×98 pixels. It doesn't list a recommended upload size.",
          link: { text: "YouTube's channel branding help", href: BRANDING_HELP },
        },
        {
          q: "Can I download my own profile picture if I lost the file?",
          a: "Yes, it works the same way for your channel. You get the copies Google serves, which are resized or re-encoded, so keep your original file when you can.",
        },
        {
          q: "I changed my profile picture. Why do I still see the old one?",
          a: "We keep a channel's details for up to 6 hours to save API calls, and YouTube says a new picture may take a few minutes to update across YouTube. Try again later.",
        },
        {
          q: "Does the channel find out?",
          a: "The tool doesn't contact the channel and doesn't use your YouTube account. It reads public channel data from the API, and your browser loads the picture from Google's image server.",
        },
        {
          q: "Can I use another channel's profile picture?",
          a: "We can't give legal advice. The picture belongs to whoever made it, and saving it gives you no rights to it. YouTube's copyright help page explains permission and exceptions such as fair use.",
          link: { text: "YouTube's copyright help page", href: COPYRIGHT_HELP },
        },
        {
          q: "Is it free? Is there a limit?",
          a: "It's free and needs no account. Each visitor can run 30 lookups an hour, shared across all our tools.",
        },
      ]}
      related={["/thumbnail-tools/banner-downloader", "/thumbnail-tools/thumbnail-downloader", "/channel-id-finder", "/channel-analyzer"]}
    >
      <ProfilePictureDownloader />
    </ToolPage>
  );
}
