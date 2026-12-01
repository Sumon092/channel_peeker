import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { PlaylistIdFinder } from "./playlist-id-finder";

const tool = getTool("/playlist-id-finder");

const PLAYLIST_ITEMS_DOCS = "https://developers.google.com/youtube/v3/docs/playlistItems/list";
const PLAYLISTS_DOCS = "https://developers.google.com/youtube/v3/docs/playlists";
const UPLOADS_GUIDE = "https://developers.google.com/youtube/v3/guides/implementation/videos";
const PLAYER_PARAMS = "https://developers.google.com/youtube/player_parameters";
const EMBED_HELP = "https://support.google.com/youtube/answer/171780";
const PRIVACY_HELP = "https://support.google.com/youtube/answer/3127309";

/** The playlist ID below is the example YouTube uses in its own Data API playlist guide. The rest of the link is made up for the demo. */
const EXAMPLE_ID = "PLOU2XLYxmsIIM9h1Ybw2DuRw6o2fkNMeR";
const EXAMPLE_INPUT = `https://www.youtube.com/watch?v=jNQXAC9IVRw&list=${EXAMPLE_ID}&index=3&t=42s&si=AbCdEf123`;
const EXAMPLE_CLEAN = `https://www.youtube.com/playlist?list=${EXAMPLE_ID}`;

/** Every row was checked against the parser in src/lib/youtube/parse-input.ts on November 30, 2026. */
const INPUT_ROWS: [string, string, string][] = [
  ["Playlist page", "youtube.com/playlist?list=PL...", "Yes"],
  ["Video opened from a playlist", "youtube.com/watch?v=...&list=PL...", "Yes"],
  ["Short share link", "youtu.be/VIDEO_ID?list=PL...", "Yes"],
  ["Shorts, live or embed link with a list", "youtube.com/shorts/VIDEO_ID?list=PL...", "Yes"],
  ["Playlist embed", "youtube.com/embed/videoseries?list=PL...", "Yes"],
  ["YouTube Music or mobile site", "music.youtube.com/playlist?list=..., m.youtube.com/...", "Yes"],
  ["The ID on its own", "PLOU2XLYxmsIIM9h1Ybw2DuRw6o2fkNMeR", "Yes, it is checked and turned into a link"],
  ["Video link with no list= part", "youtube.com/watch?v=...", "No, there is no playlist in it"],
  ["Channel link or @handle", "youtube.com/@name/playlists", "No"],
  ["Watch later or Liked videos", "youtube.com/playlist?list=WL, list=LL", "No, see the limits below"],
];

export const metadata = pageMetadata({
  title: "YouTube Playlist ID Finder: Get the ID From Any Link",
  description:
    "Paste a YouTube playlist or video link and get the playlist ID plus a clean playlist URL. Works with youtu.be, Music and embed links. Runs in your browser.",
  path: tool.path,
});

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      dataBadge="Runs in your browser"
      heading="YouTube Playlist ID Finder"
      intro="Paste a YouTube playlist link, or the link of a video you opened from a playlist, and get the playlist ID and a clean playlist URL you can copy."
      updated="December 1, 2026"
      afterTool={
        <p>
          The playlist ID is the part of a YouTube link that follows <code>list=</code>. It is easy to see on a playlist page and easy to get wrong
          in a long share link, where it sits between the video ID, a position number, a timestamp and a tracking code. This tool reads the
          link as you type, picks out the <code>list=</code> value, and gives you the ID and a short link to the playlist. Nothing is sent
          to YouTube or to us.
        </p>
      }
      howTo={[
        <>
          <strong>Copy a link.</strong> Use the address of a playlist page, or of any video that is playing from a playlist. A youtu.be
          link, a YouTube Music link or a playlist embed link works too, as long as it contains <code>list=</code>.
        </>,
        <>
          <strong>Paste it into the box.</strong> There is no button to press. The result appears as soon as the link is in.
        </>,
        <>
          <strong>Copy what you need.</strong> &quot;Copy ID&quot; gives you the bare ID for an API call, a plugin or a spreadsheet.
          &quot;Copy URL&quot; gives you a link to the playlist page with nothing else attached.
        </>,
      ]}
      howToTip="On your phone, open the playlist in the YouTube app, tap Share, then Copy link, and paste the link here."
      resultSection={{
        eyebrow: "A worked example",
        title: "What you get back",
        content: (
          <>
            <p>
              Say someone sends you this link. The playlist ID in it is the sample one from YouTube&apos;s own API guide, and the rest is
              the kind of clutter a shared link picks up:
            </p>
            <p>
              <code className="break-all">{EXAMPLE_INPUT}</code>
            </p>
            <p>Paste it in and the tool shows two lines:</p>
            <ul>
              <li>
                <strong>Playlist ID:</strong> <code className="break-all">{EXAMPLE_ID}</code>
              </li>
              <li>
                <strong>Clean playlist URL:</strong> <code className="break-all">{EXAMPLE_CLEAN}</code>
              </li>
            </ul>
            <p>Here is what happened to each part of the link:</p>
            <ul>
              <li>
                <code>v=jNQXAC9IVRw</code> is the video ID. It names one video, so it is left out.
              </li>
              <li>
                <code>list=</code> holds the playlist ID. It is kept exactly as written, capitals included.
              </li>
              <li>
                <code>index=3</code> is the video&apos;s position in the playlist. Dropped.
              </li>
              <li>
                <code>t=42s</code> is a start time. Dropped.
              </li>
              <li>
                <code>si=</code> is a code YouTube adds when you use the Share button. Dropped.
              </li>
            </ul>
            <p>
              The clean URL opens the playlist page, not the video. If you want to keep the video and the playlist together and only lose
              the tracking code, use the{" "}
              <Link href="/url-cleaner" className="font-medium text-accent-strong underline">
                YouTube URL Cleaner
              </Link>{" "}
              instead.
            </p>
          </>
        ),
      }}
      meaningHeading="What a playlist ID is"
      meaning={
        <>
          <p>
            Every playlist on YouTube has an ID. YouTube&apos;s{" "}
            <a href={PLAYLISTS_DOCS} target="_blank" rel="noopener noreferrer">
              API reference
            </a>{" "}
            describes it as &quot;the ID that YouTube uses to uniquely identify the playlist&quot;. The title can change and two playlists
            can share a title, but the ID stays with one playlist. That is why apps, website plugins and the API ask for the ID and not the
            name.
          </p>

          <h3>Playlist ID or video ID?</h3>
          <p>
            A link to a video inside a playlist carries both. The video ID comes after <code>v=</code> (or straight after{" "}
            <code>youtu.be/</code>) and is always 11 characters long. The playlist ID comes after <code>list=</code> and is longer. Mixing
            the two up is the most common reason a playlist ID &quot;doesn&apos;t work&quot;. If you need the other one, the{" "}
            <Link href="/video-id-extractor" className="font-medium text-accent-strong underline">
              Video ID Extractor
            </Link>{" "}
            pulls it out the same way.
          </p>

          <h3>What the first letters tell you</h3>
          <p>
            YouTube doesn&apos;t publish a list of what the opening letters of a playlist ID mean, so treat them as a hint and nothing more.
            Two patterns do appear in its own documentation:
          </p>
          <ul>
            <li>
              <strong>PL</strong> starts the IDs of playlists that people create. The length varies. YouTube&apos;s guides use both{" "}
              <code>PLC77007E23FF423C6</code> (18 characters) and <code className="break-all">{EXAMPLE_ID}</code> (34 characters) as
              examples.
            </li>
            <li>
              <strong>UU</strong> starts a channel&apos;s uploads playlist, the automatic list of everything the channel has published. In
              YouTube&apos;s{" "}
              <a href={UPLOADS_GUIDE} target="_blank" rel="noopener noreferrer">
                guide to listing a channel&apos;s videos
              </a>
              , the channel <code>UCK8sQmJBp8GCxrOtXWBpyEA</code> has the uploads playlist <code>UUK8sQmJBp8GCxrOtXWBpyEA</code>: the same
              characters with UC swapped for UU.
            </li>
          </ul>
          <p>
            The tool also accepts IDs that begin with LL, FL, RD and OL. In links we see RD on Mixes and OL on YouTube Music albums, but
            YouTube doesn&apos;t document either, so we can&apos;t promise it holds for every link. Whatever the letters are, they are part
            of the ID. Never cut them off.
          </p>

          <h3>The ID is not a key</h3>
          <p>
            Having the ID of a playlist doesn&apos;t give you access to it. YouTube&apos;s{" "}
            <a href={PRIVACY_HELP} target="_blank" rel="noopener noreferrer">
              help page on playlist privacy
            </a>{" "}
            lists three settings. Anyone can open a public playlist. Anyone with the link can open an unlisted one. A private playlist
            can&apos;t be shared by URL at all, so its link only works for the owner. The clean URL this tool builds follows the same rules.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Supported links",
          title: "Which links work, and which don't",
          content: (
            <>
              <p>
                The tool only reads YouTube addresses: youtube.com (with or without www or m.), music.youtube.com, youtube-nocookie.com and
                youtu.be. You can leave off the https:// at the start.
              </p>
              <table>
                <thead>
                  <tr>
                    <th scope="col">What you paste</th>
                    <th scope="col">Looks like</th>
                    <th scope="col">Result</th>
                  </tr>
                </thead>
                <tbody>
                  {INPUT_ROWS.map(([what, looks, result]) => (
                    <tr key={what}>
                      <th scope="row" className="font-normal">
                        {what}
                      </th>
                      <td className="break-all">
                        <code>{looks}</code>
                      </td>
                      <td>{result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>
                If a video link has no <code>list=</code> part, the tool tells you there is no playlist in the link. That is the correct
                answer, not a fault. A video only carries a playlist ID when you open it from a playlist. Go to the playlist, start the
                video from there, and copy the address again.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Without a tool",
          title: "How to find a playlist ID on YouTube yourself",
          content: (
            <>
              <ul>
                <li>
                  <strong>On a computer:</strong> open the playlist and look at the address bar. Find <code>list=</code>. The ID is
                  everything after the equals sign, up to the next <code>&amp;</code> or the end of the address.
                </li>
                <li>
                  <strong>From a video:</strong> if the playlist panel is showing next to the video, the address already contains{" "}
                  <code>list=</code>. Read it the same way, and skip the <code>v=</code> part.
                </li>
                <li>
                  <strong>In the mobile app:</strong> there is no address bar, so open the playlist, tap Share, then Copy link, and paste
                  the link into a note. The ID is in the same place.
                </li>
                <li>
                  <strong>Your own playlists:</strong> open the playlist from the Playlists tab in YouTube Studio or from your channel, and
                  read the address the same way.
                </li>
              </ul>
              <p>
                Doing it by hand is fine for one link. The usual slips are copying the <code>v=</code> value, stopping a few characters
                short on a phone screen, and carrying <code>&amp;index=</code> or <code>&amp;si=</code> along with the ID.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Putting it to use",
          title: "What you can do with a playlist ID",
          content: (
            <ul>
              <li>
                <strong>List a playlist&apos;s videos with the YouTube Data API.</strong> The{" "}
                <a href={PLAYLIST_ITEMS_DOCS} target="_blank" rel="noopener noreferrer">
                  playlistItems.list
                </a>{" "}
                method takes the ID in its <code>playlistId</code> parameter. You also need your own API key.
              </li>
              <li>
                <strong>Embed a whole playlist on a web page.</strong> YouTube&apos;s{" "}
                <a href={PLAYER_PARAMS} target="_blank" rel="noopener noreferrer">
                  player documentation
                </a>{" "}
                gives the format <code>https://www.youtube.com/embed?listType=playlist&amp;list=PLAYLIST_ID</code>. Put that in the{" "}
                <code>src</code> of an iframe, with the full ID including its first letters. If you would sooner not write the code, open
                the playlist on a computer, click Share, then Embed, and copy what{" "}
                <a href={EMBED_HELP} target="_blank" rel="noopener noreferrer">
                  YouTube gives you
                </a>
                .
              </li>
              <li>
                <strong>Fill in a plugin or widget.</strong> Website builders, video galleries and feed plugins often have a field marked
                &quot;Playlist ID&quot;. They want the bare ID, not the link.
              </li>
              <li>
                <strong>Get every upload from a channel.</strong> Developers use the channel&apos;s uploads playlist for this. The
                documented way to get its ID is to call <code>channels.list</code> and read{" "}
                <code>contentDetails.relatedPlaylists.uploads</code>. Swapping UC for UU matches YouTube&apos;s own example, but YouTube
                doesn&apos;t state it as a rule, so read the value from the API when it matters. To get the channel ID first, use the{" "}
                <Link href="/channel-id-finder" className="font-medium text-accent-strong underline">
                  Channel ID Finder
                </Link>
                .
              </li>
              <li>
                <strong>Share the playlist itself.</strong> The clean URL opens the playlist page from the top, without pointing at one
                video or one moment in it.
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
                <strong>It doesn&apos;t check that the playlist exists.</strong> The tool reads the text of the link and never contacts
                YouTube. A deleted or private playlist still gives you an ID. Open the clean URL to see whether it loads.
              </li>
              <li>
                <strong>It doesn&apos;t show the title, owner or videos.</strong> You get the ID and the link, nothing about what is in the
                playlist.
              </li>
              <li>
                <strong>It can&apos;t tell you which playlists a video belongs to.</strong> If the link has no <code>list=</code> part,
                there is nothing to read.
              </li>
              <li>
                <strong>It can&apos;t list a channel&apos;s playlists.</strong> A channel link or @handle has no playlist ID in it. Open the
                playlist you want and copy that address.
              </li>
              <li>
                <strong>It doesn&apos;t accept Watch later or Liked videos.</strong> Those personal lists use the short values{" "}
                <code>WL</code> and <code>LL</code>, and the tool expects a full-length ID. They are tied to your own account, so the link
                would be no use to anyone else.
              </li>
              <li>
                <strong>It only knows the ID shapes listed above.</strong> An ID must start with PL, UU, LL, FL, RD or OL and continue with
                at least 10 letters, digits, hyphens or underscores. If YouTube introduces another pattern, the tool will reject it until we
                add it.
              </li>
              <li>
                <strong>It doesn&apos;t follow redirects.</strong> A shortened link from another service has to be opened first, so you can
                copy the real YouTube address.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "Which part of a YouTube link is the playlist ID?",
          a: "It's the value after list=. On a playlist page the address looks like youtube.com/playlist?list= followed by the ID. In a video link it sits among other parts, and it ends at the next & sign or at the end of the link.",
        },
        {
          q: "My link is for a video. Can I still get the playlist ID?",
          a: "Paste the video link into the tool. If you opened the video from a playlist, the link contains list= and the tool shows the ID. If the link has only v= in it, there is no playlist ID to find. Open the video from the playlist and copy the address again.",
        },
        {
          q: "What is the difference between a playlist ID and a video ID?",
          a: "A video ID names one video. It is 11 characters long and follows v= or youtu.be/. A playlist ID names a whole list, is longer, and follows list=. A link to a video inside a playlist has both.",
          link: { text: "video ID", href: "/video-id-extractor" },
        },
        {
          q: "How long is a YouTube playlist ID?",
          a: "It varies. The examples in YouTube's own documentation are 18, 24 and 34 characters long. Don't check an ID by counting characters. Copy the whole list= value.",
        },
        {
          q: "Do I need to keep the PL at the start?",
          a: "Yes. The letters at the start are part of the ID. YouTube's player documentation makes the same point for playlist embeds. The ID this tool gives you already includes them, so use it as it is.",
          link: { text: "YouTube's player documentation", href: PLAYER_PARAMS },
        },
        {
          q: "Where is the playlist ID on my phone?",
          a: "Open the playlist, tap Share, then Copy link. Paste the link into the tool in your phone's browser. The app has no address bar, so the share link is the only place the ID shows.",
        },
        {
          q: "Does it work with YouTube Music links?",
          a: "Yes, if the link contains list= and the ID starts with one of the patterns the tool knows (PL, UU, LL, FL, RD or OL). The clean URL it builds points to youtube.com, not to YouTube Music.",
        },
        {
          q: "Can I use it for a private or unlisted playlist?",
          a: "The tool will read the ID from any link, because it only looks at the text. Whether the playlist opens is up to YouTube: an unlisted playlist opens for anyone with the link, and a private one opens only for its owner.",
          link: { text: "an unlisted playlist opens for anyone with the link", href: PRIVACY_HELP },
        },
        {
          q: "How do I find a channel's uploads playlist ID?",
          a: "The documented way is the YouTube Data API: call channels.list with the contentDetails part and read relatedPlaylists.uploads. In YouTube's example the uploads ID is the channel ID with UC changed to UU, but that swap isn't stated as a rule.",
          link: { text: "YouTube's example", href: UPLOADS_GUIDE },
        },
        {
          q: "How do I embed a whole playlist?",
          a: "Use the ID in an iframe whose src is https://www.youtube.com/embed?listType=playlist&list= followed by the ID. Or open the playlist on a computer, click Share, then Embed, and copy the code YouTube shows.",
          link: { text: "Share, then Embed", href: EMBED_HELP },
        },
        {
          q: "Why does the tool say there is no playlist in my link?",
          a: "The link is a valid YouTube link but has no list= part, or the value after list= isn't a full playlist ID. This happens with plain video links, channel links, and the Watch later and Liked videos lists. A playlist page link whose list= value isn't a full ID gets a \"couldn't recognize\" message instead.",
        },
        {
          q: "Does the tool check that the playlist exists?",
          a: "No. It reads the link in your browser and doesn't contact YouTube, so it can't tell a live playlist from a deleted one. Open the clean URL to check.",
        },
        {
          q: "Is my link sent anywhere?",
          a: "No. The link is read by code running in your browser. It isn't sent to our server or to YouTube, and the tool needs no account.",
        },
        {
          q: "Can the API read my Watch later list if I have its ID?",
          a: "No. YouTube's API reference says items in Watch later playlists cannot be retrieved through the API.",
          link: { text: "YouTube's API reference", href: PLAYLIST_ITEMS_DOCS },
        },
      ]}
      related={["/video-id-extractor", "/url-cleaner", "/channel-id-finder"]}
    >
      <PlaylistIdFinder />
    </ToolPage>
  );
}
