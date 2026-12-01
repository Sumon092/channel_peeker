import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { EmbedCodeGenerator } from "./embed-code-generator";

const tool = getTool("/embed-code-generator");

const EMBED_HELP = "https://support.google.com/youtube/answer/171780";
const PLAYER_PARAMS = "https://developers.google.com/youtube/player_parameters";
const REFERER_POLICY = "https://developers.google.com/youtube/terms/required-minimum-functionality";

export const metadata = pageMetadata({
  title: "YouTube Embed Code Generator: Responsive Iframe Code",
  description:
    "Paste a YouTube link and copy iframe embed code that scales to any screen, with privacy-enhanced mode and a start time. Free, runs in your browser.",
  path: tool.path,
});

/** Exactly what the widget prints for dQw4w9WgXcQ with both boxes ticked and Start at = 43. */
const EXAMPLE_CODE = `<div style="position:relative;padding-bottom:56.25%;height:0;overflow:hidden">
  <iframe style="position:absolute;top:0;left:0;width:100%;height:100%;border:0" src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?start=43" title="YouTube video player" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
</div>`;

/** Each part of the generated snippet and why it is there. */
const CODE_ROWS: [string, string][] = [
  [
    "The outer div",
    "Only present when Responsive is ticked. It is as wide as whatever it sits in, and its bottom padding of 56.25% (9 divided by 16) gives it the height of a 16:9 video at that width.",
  ],
  [
    "style on the iframe",
    "With Responsive ticked, the iframe is stretched to fill the outer div. With it unticked, you get a fixed player 560 pixels wide and 315 pixels high instead. Both versions remove the default border.",
  ],
  [
    "src",
    "The player address: the domain, then /embed/, then the 11-character video ID. The domain is www.youtube-nocookie.com when Privacy-enhanced is ticked and www.youtube.com when it is not.",
  ],
  ["?start=43", "Only added when Start at is 1 or more. It is the number of seconds into the video where playback begins."],
  ["title", "A label for the frame that screen readers announce. It always reads \"YouTube video player\". Change it to the video's real title if you can."],
  [
    "allow",
    "A list of browser features the player is permitted to use inside the frame, such as picture-in-picture and encrypted media. The word autoplay here only permits autoplay. It does not switch it on.",
  ],
  [
    "referrerpolicy",
    "Tells the browser to send your site's address (not the full page URL) to YouTube. YouTube requires embedding pages to identify themselves this way.",
  ],
  ["allowfullscreen", "Lets the viewer use the full screen button."],
];

/** Things the widget does not add, with the parameter YouTube documents for each. */
const MANUAL_ROWS: [string, string, string][] = [
  ["Stop at a set time", "end=120", "Seconds counted from the beginning of the video, not from your start time."],
  ["Play automatically", "autoplay=1", "YouTube's help page says autoplayed embeds don't add to the video's view count."],
  ["Captions on by default", "cc_load_policy=1", "Add cc_lang_pref=fr (or another language code) to choose the caption language."],
  ["Loop one video", "loop=1&playlist=VIDEO_ID", "Use the same video ID that is already in the address."],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      dataBadge="Runs in your browser"
      heading="YouTube Embed Code Generator"
      intro="Paste a YouTube video link and copy iframe code that scales to any screen. You can switch on privacy-enhanced mode and choose the second where the video starts."
      updated="December 1, 2026"
      afterTool={
        <p>
          YouTube&apos;s own Share menu gives you a fixed-size player. On a narrow phone screen a fixed player can stick out past the edge
          of your page. This generator wraps the player so it always fits the space it&apos;s placed in, and it builds the code on your
          device. It never contacts YouTube or our servers, which also means it can&apos;t check that the video exists or allows
          embedding.
        </p>
      }
      howTo={[
        <>
          <strong>Paste the video.</strong> Watch links, youtu.be short links, Shorts links, live links, existing embed links and the
          bare 11-character video ID all work. The code appears as soon as the link is recognized.
        </>,
        <>
          <strong>Set the three options.</strong> Responsive and Privacy-enhanced are ticked to begin with. Type a number in &quot;Start
          at&quot; if the video should begin part way through. It takes whole seconds, so 1 minute 30 seconds is 90.
        </>,
        <>
          <strong>Copy the code.</strong> Press &quot;Copy code&quot; and paste it into the HTML of your page, at the spot where the
          player should appear.
        </>,
      ]}
      howToTip="In a site builder, look for a block called Custom HTML, Embed or Code. Pasting the code into a normal text block usually shows it as text instead of a player."
      resultSection={{
        eyebrow: "The output",
        title: "What the embed code looks like",
        content: (
          <>
            <p>
              Paste <code>https://www.youtube.com/watch?v=dQw4w9WgXcQ</code>, leave both boxes ticked and type 43 in &quot;Start at&quot;.
              You get this:
            </p>
            <pre tabIndex={0} className="mt-4 overflow-x-auto rounded-xl bg-surface-2 p-4 font-mono text-xs leading-relaxed">
              {EXAMPLE_CODE}
            </pre>
            <p>Here is what each part does:</p>
            <table>
              <thead>
                <tr>
                  <th scope="col">Part</th>
                  <th scope="col">What it does</th>
                </tr>
              </thead>
              <tbody>
                {CODE_ROWS.map(([part, what]) => (
                  <tr key={part}>
                    <th scope="row" className="font-normal">
                      <code>{part}</code>
                    </th>
                    <td>{what}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </>
        ),
      }}
      meaningHeading="What the three options do"
      meaning={
        <>
          <h3>Responsive</h3>
          <p>
            A plain iframe has a width and height in pixels and keeps them on every screen. The responsive version has no pixel sizes at
            all. It takes its width from its container (a blog column, a card, the whole page) and works out the height from that, so the
            shape stays 16:9. To make the player narrower, put the code inside an element that has the width you want.
          </p>

          <h3>Privacy-enhanced mode</h3>
          <p>
            This swaps the player&apos;s domain from <code>youtube.com</code> to <code>youtube-nocookie.com</code>. According to{" "}
            <a href={EMBED_HELP} target="_blank" rel="noopener noreferrer">
              YouTube&apos;s help page on embedding
            </a>
            , a view in this mode is not used to personalize the viewer&apos;s YouTube browsing, and any ads shown in the player are not
            personalized either. The video, the controls and the picture quality are the same.
          </p>
          <p>
            Despite the domain name, YouTube&apos;s page never says the viewer&apos;s device stays free of cookies or other stored data. If your site
            needs cookie consent, this mode does not settle that question on its own. YouTube
            also notes that once a viewer clicks through to YouTube or another site, that site&apos;s own tracking rules apply.
          </p>

          <h3>Start at</h3>
          <p>
            A number of 1 or more adds <code>?start=</code> to the player address. Leave it empty or at 0 and nothing is added.{" "}
            <a href={PLAYER_PARAMS} target="_blank" rel="noopener noreferrer">
              YouTube&apos;s player documentation
            </a>{" "}
            says playback begins at the closest keyframe, which can be a little before the second you asked for, usually by
            no more than about two seconds.
          </p>
          <p>
            A time that is already in your link (such as <code>&amp;t=90s</code>) is not carried over. Type it in the box. For a link that
            opens on YouTube at a set time, use the{" "}
            <Link href="/timestamp-link-generator" className="font-medium text-accent-strong underline">
              Timestamp Link Generator
            </Link>{" "}
            instead.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Without a tool",
          title: "How to get the embed code on YouTube itself",
          content: (
            <>
              <p>YouTube has its own embed box. On a computer:</p>
              <ol>
                <li>Open the video and click Share under the player.</li>
                <li>Click Embed in the list of share options.</li>
                <li>Copy the HTML from the box that appears and paste it into your page.</li>
              </ol>
              <p>
                That code has a fixed width and height. To make it responsive by hand, remove those two attributes and wrap the iframe
                as in the example above. For privacy-enhanced mode, change <code>www.youtube.com</code> to{" "}
                <code>www.youtube-nocookie.com</code> in the <code>src</code>.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Troubleshooting",
          title: "Why an embedded video won't play",
          content: (
            <>
              <p>The code can be correct and the video can still refuse to play. These are the causes YouTube documents:</p>
              <ul>
                <li>
                  <strong>The owner turned embedding off.</strong> Every uploader can untick &quot;Allow embedding&quot; in YouTube
                  Studio. If it&apos;s your video, open it in Studio, go to Details, choose Show more and tick the box again. If it
                  isn&apos;t yours, link to the video instead. Our{" "}
                  <Link href="/region-restriction-checker" className="font-medium text-accent-strong underline">
                    Region Restriction Checker
                  </Link>{" "}
                  shows a video&apos;s embedding status and the countries where it is blocked.
                </li>
                <li>
                  <strong>The video is age-restricted.</strong> YouTube says most outside websites can&apos;t play these videos.
                  Viewers are sent back to YouTube when they press play.
                </li>
                <li>
                  <strong>Error 153.</strong> YouTube&apos;s help page on embedding says playback is blocked with this error when the
                  request carries no HTTP Referer, the header that tells YouTube which page the player is on. The code from this tool already sets the{" "}
                  <a href={REFERER_POLICY} target="_blank" rel="noopener noreferrer">
                    referrer policy YouTube recommends
                  </a>
                  . If you still see the error, check that your site or a privacy plugin isn&apos;t sending a no-referrer policy. Opening
                  the HTML file straight from your computer can also cause it, because a local file has no web address to send.
                </li>
                <li>
                  <strong>The video is private or was deleted.</strong> The tool builds code for any valid-looking ID. It doesn&apos;t
                  check the video, so test the player once on your page.
                </li>
              </ul>
              <p>
                One more rule to know: if your site is made for children, YouTube requires you to declare that, even when you use
                privacy-enhanced mode. The details are on the help page linked above.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Know the limits",
          title: "What this generator doesn't do",
          content: (
            <>
              <ul>
                <li>
                  <strong>Playlists and channels.</strong> It needs a single video. If your link contains both a video and a playlist,
                  you get code for the video alone.
                </li>
                <li>
                  <strong>Vertical players for Shorts.</strong> A Shorts link works, but the frame is always 16:9, so a vertical video
                  will not fill it.
                </li>
                <li>
                  <strong>A preview.</strong> You see the code, not the player.
                </li>
                <li>
                  <strong>Custom sizes.</strong> The fixed version is always 560 by 315. Edit the two numbers yourself for another size.
                  YouTube&apos;s documentation asks for at least 200 by 200 pixels and recommends 480 by 270 or more for 16:9.
                </li>
              </ul>
              <p>
                Other player settings can be added by hand. Put them after the video ID in the <code>src</code>. The first one starts with{" "}
                <code>?</code> and each one after it starts with <code>&amp;</code>, for example <code>?start=43&amp;end=120</code>. These
                come from YouTube&apos;s player documentation:
              </p>
              <table>
                <thead>
                  <tr>
                    <th scope="col">You want to</th>
                    <th scope="col">Add</th>
                    <th scope="col">Note</th>
                  </tr>
                </thead>
                <tbody>
                  {MANUAL_ROWS.map(([want, param, note]) => (
                    <tr key={param}>
                      <th scope="row" className="font-normal">
                        {want}
                      </th>
                      <td>
                        <code>{param}</code>
                      </td>
                      <td>{note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          ),
        },
      ]}
      faq={[
        {
          q: "How do I embed a YouTube video on my website?",
          a: "Paste the video link into the tool above, press Copy code, and paste the code into the HTML of your page, at the spot you want the player. In WordPress, Shopify, Squarespace, Wix and similar builders, use the block made for custom HTML or embed code.",
        },
        {
          q: "How do I make a YouTube embed responsive?",
          a: "Keep the Responsive box ticked. The code then has no fixed pixel size. The player takes the width of whatever it is placed in and keeps a 16:9 shape. To do it by hand, wrap the iframe in a div with position: relative and padding-bottom: 56.25%, then position the iframe absolutely at 100% width and height.",
        },
        {
          q: "What is youtube-nocookie.com?",
          a: "It is the domain for YouTube's privacy-enhanced mode. YouTube's help page says a view in this mode is not used to personalize the viewer's YouTube browsing, and ads in the player are not personalized. It makes no promise about cookies, so the mode doesn't settle a cookie consent or GDPR question by itself.",
          link: { text: "YouTube's help page", href: EMBED_HELP },
        },
        {
          q: "How do I make an embed start at a certain time?",
          a: "Type the time in seconds in the Start at box. For 2 minutes 15 seconds, enter 135. The tool adds ?start=135 to the player address. Playback can begin a second or two early, because the player seeks to the closest keyframe.",
        },
        {
          q: "Can I embed a playlist or a Short?",
          a: "Playlists aren't supported here. Paste a playlist link and the tool asks for a link to a single video. A Shorts link works, but the player frame is 16:9, so the vertical video won't fill it.",
        },
        {
          q: "Why does my embed show Error 153?",
          a: "YouTube's help page on embedding says it appears when the request for the player carries no HTTP Referer. The code from this tool sets the referrer policy YouTube recommends, so look for a no-referrer setting on your site or in a plugin. Opening the HTML file straight from your computer can cause it too.",
          link: { text: "the referrer policy YouTube recommends", href: REFERER_POLICY },
        },
        {
          q: "Why does the player say the video is unavailable?",
          a: "Usually the owner has switched off embedding, the video is age-restricted, or it is private or deleted. This tool doesn't contact YouTube, so it can't warn you beforehand. The Region Restriction Checker shows whether a video allows embedding.",
          link: { text: "Region Restriction Checker", href: "/region-restriction-checker" },
        },
        {
          q: "Can I hide the YouTube logo or the related videos?",
          a: "No. YouTube's player documentation says the modestbranding parameter is deprecated and has no effect, and that you can no longer switch related videos off. Adding rel=0 only makes them come from the same channel.",
          link: { text: "YouTube's player documentation", href: PLAYER_PARAMS },
        },
        {
          q: "Is the tool free? Does it save my links?",
          a: "It is free and needs no account. The code is built by your browser as you type. The link you paste is not sent to us or to YouTube.",
        },
      ]}
      related={["/region-restriction-checker", "/timestamp-link-generator", "/video-id-extractor"]}
    >
      <EmbedCodeGenerator />
    </ToolPage>
  );
}
