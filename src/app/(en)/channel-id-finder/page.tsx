import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { ChannelIdFinder } from "./channel-id-finder";

const tool = getTool("/channel-id-finder");

const IDS_HELP = "https://support.google.com/youtube/answer/3250431";
const URLS_HELP = "https://support.google.com/youtube/answer/6180214";
const HANDLES_HELP = "https://support.google.com/youtube/answer/11585688";
const LIST_DOCS = "https://developers.google.com/youtube/v3/docs/channels/list";
const CHANNEL_DOCS = "https://developers.google.com/youtube/v3/docs/channels#statistics.subscriberCount";
const FEED_DOCS = "https://developers.google.com/youtube/v3/guides/push_notifications";

export const metadata = pageMetadata({
  title: "YouTube Channel ID Finder: Get the UC ID From Any Link",
  description:
    "Find any YouTube channel ID from an @handle, channel URL or video link. An exact lookup through YouTube's official API, never a search guess. Free, no signup.",
  path: tool.path,
});

/** What each kind of input does, as coded in the input parser and the channel lookup. */
const INPUT_ROWS: [string, string, string][] = [
  ["Handle", "@mkbhd or mkbhd", "Looked up as an exact handle. The @ is optional."],
  ["Handle URL", "youtube.com/@mkbhd", "Same as a handle. Tab links such as /videos or /shorts on the end are fine."],
  ["Video, Short or live link", "youtu.be/dQw4w9WgXcQ", "We find the video first, then return the channel that posted it."],
  ["Channel ID or ID URL", "youtube.com/channel/UC...", "Confirms the ID and shows the channel's name and current handle."],
  ["Legacy username URL", "youtube.com/user/YouTube", "Looked up as an old-style username."],
  ["Custom URL", "youtube.com/c/Name or youtube.com/Name", "Not supported. See the workaround below."],
  ["Playlist link", "youtube.com/playlist?list=...", "Not supported. Paste a video from the playlist instead."],
  ["Channel name", "Marques Brownlee", "Not supported. Names aren't unique, so we don't guess. A single word is read as a handle."],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="YouTube Channel ID Finder"
      intro="Paste a @handle, a channel link or any video from the channel, and get its channel ID: the 24-character code starting with UC that stays the same when the handle or name changes."
      updated="December 1, 2026"
      quickAnswer={{
        question: "How do I find a YouTube channel ID?",
        answer: (
          <p>
            Paste an @handle, a channel link or any video from the channel. The Channel ID Finder returns the permanent 24-character ID
            starting with UC. It does an exact lookup through the official API, never a name search, so it cannot hand you a lookalike
            channel.
          </p>
        ),
      }}
      afterTool={
        <p>
          YouTube shows you a channel&apos;s name and @handle, but not its ID. Many apps, plugins and API calls only accept the ID. This
          tool asks YouTube&apos;s official API for the one channel that matches what you pasted. It never runs a name search, so it
          can&apos;t hand you a lookalike channel. You get the right ID, or a clear &quot;Channel not found&quot;.
        </p>
      }
      howTo={[
        <>
          <strong>Copy something that points to the channel.</strong> Its @handle, its channel link, or the link to any of its videos,
          Shorts or live streams.
        </>,
        <>
          <strong>Paste it into the box.</strong> The lookup starts as soon as you paste into the empty box. If you type instead, press
          Find ID.
        </>,
        <>
          <strong>Check it&apos;s the right channel.</strong> The result shows the profile picture, name, handle, subscriber count and
          number of videos, so you can confirm before you copy.
        </>,
        <>
          <strong>Copy what you need.</strong> One button each for the channel ID, the ID-based channel URL and the handle.
        </>,
      ]}
      howToTip="On your phone, open any video from the channel in the YouTube app, tap Share, then Copy link, and paste it here."
      resultSection={{
        eyebrow: "The result card",
        title: "What you'll see in the result",
        content: (
          <>
            <p>
              Press the <strong>@mkbhd</strong> example under the box to follow along. The name and ID below were checked against
              YouTube&apos;s own page for the channel on November 30, 2026:
            </p>
            <ul>
              <li>
                <strong>Channel:</strong> the profile picture and the name, Marques Brownlee. The name and the handle are different
                things, and here you can see both.
              </li>
              <li>
                <strong>Handle:</strong> @mkbhd. If a channel has none on record, this reads &quot;No handle&quot;.
              </li>
              <li>
                <strong>Subscribers:</strong> a rounded figure with an ≈ sign in front once the channel is past 1,000, or &quot;Hidden by creator&quot; if the channel
                hides its count.
              </li>
              <li>
                <strong>Videos:</strong> the number of public videos on the channel.
              </li>
              <li>
                <strong>Channel ID:</strong> <code>UCBJycsmduvYEL83R_U4JriQ</code>, with a Copy ID button.
              </li>
              <li>
                <strong>Copy channel URL:</strong> copies <code>https://www.youtube.com/channel/UCBJycsmduvYEL83R_U4JriQ</code>, the link
                that keeps working if the handle changes.
              </li>
              <li>
                <strong>Copy handle:</strong> copies @mkbhd. This is handy when you started from an ID or a video and wanted the handle.
              </li>
              <li>
                <strong>Fetched time:</strong> when we read the data from YouTube.
              </li>
            </ul>
            <p>
              The &quot;A video link&quot; example works the other way round. It pastes a link to Rick Astley&apos;s &quot;Never Gonna Give
              You Up&quot;, and the result is the channel that uploaded it, with the ID <code>UCuAXFkgsw1L7xaCfnd5JJOw</code>.
            </p>
          </>
        ),
      }}
      meaningHeading="What a YouTube channel ID is"
      meaning={
        <>
          <p>
            A <strong>channel ID</strong> is the code YouTube uses to tell one channel from every other. It is 24 characters long and
            starts with <code>UC</code>. Google&apos;s own example is <code>UC_x5XG1OV2P6uZZ5FSM9Ttw</code>, the Google for Developers
            channel. Letters, digits, hyphens and underscores can all appear in it, and capital letters matter, so always copy and paste
            it. Don&apos;t retype it.
          </p>
          <p>
            A channel can be reached by several addresses. YouTube&apos;s help page on{" "}
            <a href={URLS_HELP} target="_blank" rel="noopener noreferrer">
              channel URLs
            </a>{" "}
            lists four, and they behave differently:
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">Identifier</th>
                <th scope="col">Looks like</th>
                <th scope="col">Can it change?</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" className="font-normal">
                  Channel ID
                </th>
                <td>youtube.com/channel/UCBJycsmduvYEL83R_U4JriQ</td>
                <td>YouTube gives owners no setting to change it.</td>
              </tr>
              <tr>
                <th scope="row" className="font-normal">
                  Handle
                </th>
                <td>youtube.com/@mkbhd</td>
                <td>Yes. The owner can pick a new one, and the handle URL changes with it.</td>
              </tr>
              <tr>
                <th scope="row" className="font-normal">
                  Custom URL
                </th>
                <td>youtube.com/c/YouTubeCreators</td>
                <td>Frozen. Old ones still work, but no new ones can be made or edited.</td>
              </tr>
              <tr>
                <th scope="row" className="font-normal">
                  Legacy username
                </th>
                <td>youtube.com/user/YouTube</td>
                <td>YouTube&apos;s help doesn&apos;t describe a way to change it. Only older channels have one.</td>
              </tr>
            </tbody>
          </table>
          <p>
            The <strong>channel name</strong> is a fifth thing again. It is the display title, it can contain spaces, and two channels can
            share the same name. That is why a name alone can&apos;t identify a channel, and why this tool asks for a handle or a link.
          </p>

          <h3>Where a channel ID is used</h3>
          <ul>
            <li>
              <strong>The YouTube Data API.</strong> Google&apos;s{" "}
              <a href={LIST_DOCS} target="_blank" rel="noopener noreferrer">
                API reference
              </a>{" "}
              takes channel IDs in its <code>id</code> parameter, and most third-party dashboards and analytics tools are built on it.
            </li>
            <li>
              <strong>Website plugins and feed widgets.</strong> Tools that show a channel&apos;s latest videos on a site often ask for the
              ID in their settings.
            </li>
            <li>
              <strong>RSS and Atom feeds.</strong> Every channel has a feed of its newest uploads at{" "}
              <code>https://www.youtube.com/feeds/videos.xml?channel_id=</code> followed by the ID. Google&apos;s{" "}
              <a href={FEED_DOCS} target="_blank" rel="noopener noreferrer">
                push notification guide
              </a>{" "}
              uses the same kind of address.
            </li>
            <li>
              <strong>Records that must not break.</strong> If you keep a list of channels in a spreadsheet, a database or a sponsorship
              contract, store the ID next to the handle. When the handle changes, the ID still finds the channel.
            </li>
          </ul>

          <h3>About the numbers in the result</h3>
          <p>
            The subscriber figure comes from YouTube already rounded. Its{" "}
            <a href={CHANNEL_DOCS} target="_blank" rel="noopener noreferrer">
              API documentation
            </a>{" "}
            says the value &quot;is rounded down to three significant figures&quot;, so nobody outside the channel gets the exact count.
            The video count covers public videos only. Both are there to help you confirm the channel. For a fuller picture, use the{" "}
            <Link href="/channel-analyzer" className="font-medium text-accent-strong underline">
              Channel Analyzer
            </Link>
            .
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Accepted inputs",
          title: "What you can paste, and what happens",
          content: (
            <>
              <table>
                <thead>
                  <tr>
                    <th scope="col">You have</th>
                    <th scope="col">Example</th>
                    <th scope="col">What the tool does</th>
                  </tr>
                </thead>
                <tbody>
                  {INPUT_ROWS.map(([kind, example, result]) => (
                    <tr key={kind}>
                      <th scope="row" className="font-normal">
                        {kind}
                      </th>
                      <td>{example}</td>
                      <td>{result}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p>
                Links from the mobile site (m.youtube.com) and YouTube Music work too. Links from other websites are rejected.
              </p>
              <h3>If you only have a /c/ custom URL</h3>
              <p>
                YouTube&apos;s API can look a channel up by ID, by handle or by legacy username. It has no lookup for custom URLs, so no
                tool can resolve one exactly. The fix takes a few seconds. Open the link in your browser. YouTube&apos;s{" "}
                <a href={URLS_HELP} target="_blank" rel="noopener noreferrer">
                  help page
                </a>{" "}
                says legacy URLs &quot;now redirect users to your new channel URL that is based on your handle&quot;. Copy the address you
                land on, or open any video on the channel and copy that link, then paste it here.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Without a tool",
          title: "How to find a channel ID on YouTube itself",
          content: (
            <>
              <h3>Your own channel</h3>
              <p>
                YouTube lists it in your account settings. These are the steps from its{" "}
                <a href={IDS_HELP} target="_blank" rel="noopener noreferrer">
                  help page
                </a>
                , and they work on a computer or in a mobile browser:
              </p>
              <ol>
                <li>Sign in to YouTube.</li>
                <li>Select your profile picture, then Settings.</li>
                <li>Select Advanced settings.</li>
                <li>Your user ID and channel ID are both shown. The channel ID is the one that starts with UC.</li>
              </ol>
              <p>
                YouTube adds that you must be signed in as the channel&apos;s primary owner to see them. Managers and editors of a
                channel won&apos;t find the IDs there, so pasting the handle into the tool above is the quicker route for them.
              </p>
              <h3>Someone else&apos;s channel</h3>
              <p>
                First look at the address bar. If the channel&apos;s address already reads youtube.com/channel/ followed by a code
                starting with UC, that code is the ID. If it shows an @handle instead, you can dig the ID out of the page on a computer:
              </p>
              <ol>
                <li>Open the channel&apos;s page.</li>
                <li>Press Ctrl+U (Cmd+Option+U on a Mac) to view the page source.</li>
                <li>
                  Press Ctrl+F and search for <code>canonical</code>.
                </li>
                <li>
                  The link next to it ends in the channel ID. When we did this on @mkbhd&apos;s page, it read{" "}
                  <code>https://www.youtube.com/channel/UCBJycsmduvYEL83R_U4JriQ</code>.
                </li>
              </ol>
              <p>
                Starting from a video is harder. A video&apos;s page source contains the IDs of many channels, including the ones behind
                recommended videos, so it is easy to copy the wrong one. Click through to the channel first, then follow the steps above.
                None of this works in the YouTube mobile app, which has no way to view page source.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Troubleshooting",
          title: "Why a lookup fails, and what to try",
          content: (
            <ul>
              <li>
                <strong>You typed the channel name, not the handle.</strong> A name such as &quot;Marques Brownlee&quot; is not the
                handle @mkbhd. Open the channel on YouTube and copy the part of the address that starts with @.
              </li>
              <li>
                <strong>One character is off.</strong> Handles are matched exactly. An underscore, a period or a hyphen in the wrong place
                points to a different channel or to none. Upper and lower case don&apos;t matter in a handle, but they do in a channel ID.
              </li>
              <li>
                <strong>You pasted a bare video ID.</strong> This tool reads a single word as a handle, so an 11-character video ID on its
                own won&apos;t work. Paste the full video link.
              </li>
              <li>
                <strong>The video is private or deleted.</strong> YouTube returns nothing for it, so we can&apos;t see who uploaded it.
                Try another video from the same channel.
              </li>
              <li>
                <strong>The channel is gone.</strong> A deleted or terminated channel has no public record to look up.
              </li>
              <li>
                <strong>The handle is very short or uses a middle dot.</strong> YouTube&apos;s{" "}
                <a href={HANDLES_HELP} target="_blank" rel="noopener noreferrer">
                  handle rules
                </a>{" "}
                allow handles of 1 or 2 characters in some scripts, such as Han and Hangul, and allow a middle dot (·) inside a handle.
                Our input box expects 3 to 30 letters, digits, underscores, hyphens and periods, so for those channels paste a video
                link.
              </li>
              <li>
                <strong>It&apos;s a custom URL or a playlist.</strong> See the table above for what to paste instead.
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
                <strong>Search by channel name.</strong> We only do exact lookups. A name search can return the wrong channel, and a wrong
                ID is worse than no ID.
              </li>
              <li>
                <strong>Bulk lookups.</strong> It handles one channel at a time, and each visitor can run 30 lookups an hour across our
                tools.
              </li>
              <li>
                <strong>Show the user ID.</strong> YouTube&apos;s settings page lists a user ID next to the channel ID. That one is only
                visible to the owner, and we return the channel ID only.
              </li>
              <li>
                <strong>Find who owns a channel.</strong> The ID identifies the channel, not the person or Google account behind it.
              </li>
              <li>
                <strong>Catch a handle change the same day.</strong> We remember which channel a handle belongs to for up to 30 days, and
                the name and counts for up to 6 hours. If a handle changed hands recently, paste a video link to be sure.
              </li>
              <li>
                <strong>Show the full channel picture.</strong> There is no description, creation date or view total here. The{" "}
                <Link href="/channel-age-checker" className="font-medium text-accent-strong underline">
                  Channel Age Checker
                </Link>{" "}
                gives the creation date, and the Channel Analyzer covers stats and top videos.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "What is a YouTube channel ID?",
          a: "It's the code YouTube uses to identify a channel: 24 characters starting with UC, for example UC_x5XG1OV2P6uZZ5FSM9Ttw. Apps, plugins and the YouTube API use it because it doesn't depend on the channel's name or handle.",
        },
        {
          q: "How do I find my own YouTube channel ID?",
          a: "Paste your @handle into the tool above. Or sign in to YouTube on a computer or mobile browser, select your profile picture, then Settings, then Advanced settings. YouTube shows the IDs there only to the channel's primary owner.",
          link: { text: "Advanced settings", href: IDS_HELP },
        },
        {
          q: "How do I get the ID of a channel I don't own?",
          a: "Paste their @handle, their channel link or a link to any of their videos. You don't need to sign in, and the channel's owner isn't told about the lookup.",
        },
        {
          q: "Does a video or Shorts link work?",
          a: "Yes. Paste a normal watch link, a youtu.be link, a Shorts link, a live link or an embed link. We look up the video and return the channel that posted it. The video has to be public or unlisted.",
        },
        {
          q: "Can I turn a channel ID back into a handle?",
          a: "Yes. Paste the ID, or a youtube.com/channel/ link, and the result shows the channel's name and current handle with a Copy handle button.",
        },
        {
          q: "Is the channel ID the same as the handle?",
          a: "No. The handle is the public @name, and the owner can change it. The channel ID is the code behind it, which the owner has no setting to change. Use the handle for people and the ID for software.",
        },
        {
          q: "What's the difference between a handle and a channel name?",
          a: "The channel name is the display title. It can contain spaces and doesn't have to be unique. The handle is the unique @name used in the channel's URL and in mentions. YouTube describes handles as distinct from channel names.",
          link: { text: "distinct from channel names", href: HANDLES_HELP },
        },
        {
          q: "Does the channel ID change if the channel changes its name or handle?",
          a: "No. Renaming a channel or choosing a new handle leaves the ID as it was. That's the reason to store the ID whenever you need a lasting reference to a channel.",
        },
        {
          q: "Why doesn't my /c/ custom URL work?",
          a: "YouTube's API has no lookup for custom URLs, only for IDs, handles and legacy usernames. Open the /c/ link in your browser, let YouTube take you to the channel, then paste the handle address you land on or a link to one of its videos.",
          link: { text: "IDs, handles and legacy usernames", href: LIST_DOCS },
        },
        {
          q: "Do old youtube.com/user/ links work?",
          a: "Yes. Paste the full link and we look the channel up by its legacy username. Only older channels have one.",
        },
        {
          q: "How do I find a channel ID on my phone?",
          a: "In the YouTube app, open any video from the channel, tap Share, then Copy link. Open this page in your phone's browser and paste the link. For your own channel, YouTube's Advanced settings page also works in a mobile browser.",
        },
        {
          q: "Could the tool show me the wrong channel?",
          a: "Not by guessing. It only asks YouTube for an exact handle, username, ID or video, and it never falls back to a name search. If nothing matches exactly, you get \"Channel not found\". Still check the name and picture in the result, because a mistyped handle can belong to a different real channel.",
        },
        {
          q: "Why is the subscriber count rounded?",
          a: "YouTube rounds it before anyone outside the channel sees it. Its API documentation says the value is rounded down to three significant figures. Channels can also hide the count, in which case the result says so.",
          link: { text: "API documentation", href: CHANNEL_DOCS },
        },
        {
          q: "Is it free? Is there a limit?",
          a: "It's free and you don't need an account. To keep the tool fast for everyone, each visitor can run 30 lookups an hour across our tools.",
        },
      ]}
      related={["/channel-analyzer", "/channel-age-checker", "/video-id-extractor"]}
    >
      <ChannelIdFinder />
    </ToolPage>
  );
}
