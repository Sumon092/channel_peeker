import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { hreflangFor } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { CommentPicker } from "./comment-picker";

const tool = getTool("/comment-picker");

const CONTEST_POLICY = "https://support.google.com/youtube/answer/1620498";
const FAKE_ENGAGEMENT = "https://support.google.com/youtube/answer/3399767";
const COMMENT_SETTINGS = "https://support.google.com/youtube/answer/9483359";
const THREADS_DOCS = "https://developers.google.com/youtube/v3/docs/commentThreads/list";
const RANDOM_DOCS = "https://developer.mozilla.org/en-US/docs/Web/API/Crypto/getRandomValues";

export const metadata = pageMetadata({
  title: "YouTube Comment Picker: Random Giveaway Winner Tool",
  description:
    "Pick random giveaway winners from a YouTube video's comments. Fair draw in your browser, one entry per person, keyword filter, up to 5 winners. No signup.",
  path: tool.path,
  languages: hreflangFor("/comment-picker"),
});

/** What goes into the draw. Every row follows the widget and API code; the "held for review" row also rests on YouTube's API documentation. */
const ENTRY_ROWS: [string, string][] = [
  ["A comment written directly under the video", "Yes, if it is among the newest 500."],
  ["A reply inside someone else's thread", "No. Replies are never loaded."],
  ["Several comments from one person", "One entry while \"One entry per person\" is ticked. Untick it and every comment is its own entry."],
  ["A comment without your keyword", "No, once you type something in \"Must contain\"."],
  ["A comment older than the newest 500", "No. The tool stops loading at 500."],
  ["A comment held for review or not yet approved", "No. Only published comments are loaded."],
  ["Your own comment, including a pinned one", "Yes. The tool doesn't remove the channel owner."],
  ["A live chat message", "No. Live chat is not part of the comment section."],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="YouTube Comment Picker"
      intro="Pick random giveaway winners from the comments on any public YouTube video. Paste the link, set your entry rules, and draw up to 5 winners. The draw runs in your browser, so we can&apos;t steer it."
      updated="December 1, 2026"
      afterTool={
        <p>
          Scrolling through the comments and stopping on one isn&apos;t random, and your viewers know it. This picker loads the newest 500
          comments on your video through YouTube&apos;s official API, keeps the ones that meet your rules, and draws the winners with your
          browser&apos;s secure random number generator. It works on normal videos, Shorts and finished live streams, on your own channel or
          anyone else&apos;s, and it never asks you to sign in.
        </p>
      }
      howTo={[
        <>
          <strong>Paste the giveaway video.</strong> A watch link, a youtu.be link, a Shorts link, a live or embed link, or the 11-character
          video ID. Press Load comments.
        </>,
        <>
          <strong>Set the entry rules.</strong> Type a word or hashtag in &quot;Must contain&quot; if entrants had to write one. Leave
          &quot;One entry per person&quot; ticked unless extra comments should mean extra chances. Choose 1 to 5 winners.
        </>,
        <>
          <strong>Check the entry count.</strong> The box shows how many eligible entries are ready. If the number looks wrong, fix the
          keyword before you draw, not after.
        </>,
        <>
          <strong>Press Pick winner.</strong> Names flash for about three seconds, then the winners appear with their comments. Press Copy
          announcement to get a ready-made result line.
        </>,
      ]}
      howToTip="Start a screen recording before you load the comments and stop it after the winners appear. A recording that shows the link, the rules and the draw in one take is the simplest proof you can give your viewers."
      resultSection={{
        eyebrow: "A draw, step by step",
        title: "What you'll see when you run a draw",
        content: (
          <>
            <p>
              You can try this on any busy video before your real giveaway. Paste the video ID <code>dQw4w9WgXcQ</code> (Rick Astley&apos;s
              &quot;Never Gonna Give You Up&quot;) and press Load comments. We haven&apos;t printed entry counts here because new comments
              arrive on that video all the time, but the parts of the card stay the same:
            </p>
            <ul>
              <li>
                <strong>Video line:</strong> thumbnail, title, channel name and &quot;500 top-level comments loaded&quot;, followed by a note
                that these are the newest 500 and the video has more. That note appears whenever a video has more comments than the tool loaded. If it&apos;s missing,
                every published top-level comment is in.
              </li>
              <li>
                <strong>Must contain:</strong> empty at first. Type <code>rick</code> and the entry count drops at once to the comments that
                include those letters. Capital letters don&apos;t matter.
              </li>
              <li>
                <strong>Winners:</strong> a menu from 1 to 5.
              </li>
              <li>
                <strong>One entry per person:</strong> ticked at first. Untick it and the count rises, because people who commented more
                than once now have more than one entry.
              </li>
              <li>
                <strong>Entry count:</strong> &quot;N eligible entries ready&quot;. This is the exact pool the winners come from.
              </li>
              <li>
                <strong>The draw:</strong> press Pick winner and entrant names flash in the box for about three seconds. If your device is
                set to reduce motion, the result appears straight away.
              </li>
              <li>
                <strong>Winner:</strong> the name in large green type, linked to that person&apos;s channel, with the first two lines of
                their comment underneath.
              </li>
              <li>
                <strong>Copy announcement:</strong> copies one line naming the video, the winners and the number of entries.
              </li>
              <li>
                <strong>Draw again:</strong> runs a fresh draw from the same pool. Changing any rule clears the current winners.
              </li>
            </ul>
          </>
        ),
      }}
      meaningHeading="How the picker chooses a winner"
      meaning={
        <>
          <p>
            The draw has two halves. Our server asks YouTube for the video&apos;s comments and passes them to your browser. Your browser
            then does the choosing. We don&apos;t pick the winner on our side, and the result is never sent back to us.
          </p>

          <h3>Where the randomness comes from</h3>
          <p>
            Every pick uses{" "}
            <a href={RANDOM_DOCS} target="_blank" rel="noopener noreferrer">
              <code>crypto.getRandomValues</code>
            </a>
            , the random source browsers provide for security work, not the everyday <code>Math.random</code>. The browser hands over a
            number between 0 and about 4.29 billion, and the tool turns it into a position in the entry list. Numbers at the very top of
            that range would give some positions a slightly better chance, so the tool throws those away and asks for another. Every entry
            ends up with the same odds.
          </p>
          <p>
            For more than one winner, the tool picks one entry, takes it out of the pool, and picks again from what is left. The same
            comment can&apos;t win twice in one draw. With &quot;One entry per person&quot; ticked, the same person can&apos;t either.
          </p>
          <p>
            The odds are easy to state. With 200 eligible entries and 1 winner, each entry has a 1 in 200 chance. With 200 entries and 5
            winners, each has a 5 in 200 chance, which is 1 in 40. The names that flash before the reveal are only for show. The real pick
            is made once, when the flashing stops.
          </p>

          <h3>What counts as an entry</h3>
          <table>
            <thead>
              <tr>
                <th scope="col">Comment</th>
                <th scope="col">In the draw?</th>
              </tr>
            </thead>
            <tbody>
              {ENTRY_ROWS.map(([what, counted]) => (
                <tr key={what}>
                  <th scope="row" className="font-normal">
                    {what}
                  </th>
                  <td>{counted}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            Two of these rows come from YouTube rather than from us. Its{" "}
            <a href={THREADS_DOCS} target="_blank" rel="noopener noreferrer">
              API documentation
            </a>{" "}
            says a request returns published comment threads by default, and that is the request this tool makes. And a channel can{" "}
            <a href={COMMENT_SETTINGS} target="_blank" rel="noopener noreferrer">
              hold comments before they are shown
            </a>
            , so approve the comments waiting in YouTube Studio before you draw.
          </p>

          <h3>How the two filters work together</h3>
          <p>
            The keyword filter runs first. It looks for the exact text you typed anywhere in the comment, ignoring capitals, so{" "}
            <code>#giveaway</code> also matches &quot;#GIVEAWAY&quot; and &quot;#giveaway2026&quot;. It takes one word or phrase, not a list.
          </p>
          <p>
            &quot;One entry per person&quot; runs second, on the comments that passed. It groups comments by the author&apos;s channel
            address, so two people who share a display name stay separate. (Only if YouTube returns no channel address does it fall back
            to the display name.) Because of the order, a person&apos;s off-topic
            comment can&apos;t use up the slot their real entry earned. When someone has several qualifying comments, the newest one is kept
            and shown if they win.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Before you post the video",
          title: "Set up a giveaway this picker can draw fairly",
          content: (
            <>
              <p>The tool can only apply rules it can read in a comment. Plan the giveaway around that.</p>
              <ul>
                <li>
                  <strong>Ask for a specific word.</strong> &quot;Comment #giveaway to enter&quot; gives you something to filter on.
                  &quot;Leave a comment&quot; lets every passing remark into the draw. Choose a word you won&apos;t use in your own pinned
                  comment, or your comment becomes an entry too.
                </li>
                <li>
                  <strong>Ask for a new comment, not a reply.</strong> Replies are never loaded. If you pin a comment saying &quot;reply here
                  to enter&quot;, none of those replies will be in the pool.
                </li>
                <li>
                  <strong>Give a closing time and draw soon after it.</strong> There is no date filter. Whatever is under the video when you
                  load it is in, including comments posted after your deadline.
                </li>
                <li>
                  <strong>Expecting more than 500 entries?</strong> Only the newest 500 top-level comments are loaded, so the earliest
                  entrants would be left out. Say so in your rules, or use a picker that reads the full comment section. A keyword
                  doesn&apos;t get around this: the filter is applied after loading, not before.
                </li>
                <li>
                  <strong>Say how the winner will be told.</strong> The tool shows a name and a channel link. It can&apos;t message anyone.
                  Most creators reply to the winning comment and name the winner in a pinned comment or the next video.
                </li>
                <li>
                  <strong>Decide what happens if the winner stays silent.</strong> Put a reply deadline in your rules, so a redraw
                  doesn&apos;t look like a change of mind.
                </li>
              </ul>
            </>
          ),
        },
        {
          eyebrow: "YouTube's rules",
          title: "What YouTube requires for contests and giveaways",
          content: (
            <>
              <p>
                YouTube allows giveaways, with conditions. They are set out in{" "}
                <a href={CONTEST_POLICY} target="_blank" rel="noopener noreferrer">
                  YouTube&apos;s contest policies and guidelines
                </a>
                , which apply to every contest that runs on YouTube or uses it. Read the page itself before you announce a prize. In short,
                it says:
              </p>
              <ul>
                <li>
                  <strong>You are responsible.</strong> In YouTube&apos;s words: &quot;You&apos;re solely responsible for your
                  contest.&quot; It must follow the laws that apply to it.
                </li>
                <li>
                  <strong>Entry must be free.</strong> The page adds a reminder to check your local lottery laws.
                </li>
                <li>
                  <strong>No metric manipulation.</strong> You may not manipulate views, likes, dislikes or subscriber numbers to
                  misrepresent real viewer engagement.
                </li>
                <li>
                  <strong>No claim on entries.</strong> You can&apos;t ask viewers to hand over all rights to what they submit.
                </li>
                <li>
                  <strong>YouTube is not your partner.</strong> You can&apos;t associate YouTube with your contest without its prior
                  written consent, and contests can&apos;t be run through ad units.
                </li>
                <li>
                  <strong>You need written Official Rules.</strong> They must link to the YouTube Community Guidelines and say that entries
                  breaking them are disqualified, make clear that YouTube doesn&apos;t sponsor the contest, require viewers to release YouTube from liability,
                  and include a privacy notice explaining how you&apos;ll use entrants&apos; personal data. Prizes must be awarded the way
                  the rules describe.
                </li>
              </ul>
              <p>
                Many giveaways ask people to subscribe or like as well as comment. The contest page doesn&apos;t mention that practice by
                name. What it does have is the metrics rule above, and YouTube&apos;s{" "}
                <a href={FAKE_ENGAGEMENT} target="_blank" rel="noopener noreferrer">
                  fake engagement policy
                </a>{" "}
                bans content that &quot;solely exists to incentivize viewers for engagement&quot;, while also saying you may encourage
                viewers to subscribe, like, share or comment. We can&apos;t tell you where YouTube draws the line. A comment is the one
                entry condition this tool can check.
              </p>
              <p>
                None of this is legal advice, and YouTube says the same about its own page. Prize draws are regulated differently from place
                to place, so check the rules where you and your entrants live.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Without a tool",
          title: "How to pick a comment winner by hand",
          content: (
            <>
              <p>You can run a fair draw with no picker at all. It takes longer, and it only suits small giveaways.</p>
              <ol>
                <li>Open the video on a computer. Above the comments, click Sort by and choose Newest first.</li>
                <li>Scroll to the bottom until every comment has loaded.</li>
                <li>Number the qualifying comments from the oldest (1) to the newest, skipping replies and repeat entrants.</li>
                <li>
                  Get a random number between 1 and your total from a source your viewers can see, such as dice on camera or a number
                  generator on screen.
                </li>
                <li>Count to that comment. That&apos;s your winner.</li>
              </ol>
              <p>
                With hundreds of entries, counting by hand is where mistakes creep in. To look through entries first, the{" "}
                <Link href="/comment-finder" className="font-medium text-accent-strong underline">
                  Comment Finder
                </Link>{" "}
                searches a video&apos;s comments for a word or name and exports the matches as a CSV file.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Know the limits",
          title: "What this picker can't do",
          content: (
            <ul>
              <li>
                <strong>Read past the newest 500 comments, or count replies and live chat.</strong> See the table above.
              </li>
              <li>
                <strong>Check subscriptions, likes or watch time.</strong> A comment carries its author&apos;s name, channel link, text,
                like count and date. It doesn&apos;t say whether that person subscribed, liked the video or watched it.
              </li>
              <li>
                <strong>Filter by date, like count or tagged friends.</strong> The only filters are one keyword and one entry per person.
              </li>
              <li>
                <strong>Leave out named people.</strong> There is no block list, and the channel owner isn&apos;t removed. If you or a
                moderator come up, draw again.
              </li>
              <li>
                <strong>Spot fake or duplicate accounts.</strong> One person with two channels counts as two people.
              </li>
              <li>
                <strong>Save or certify the result.</strong> Nothing is stored. Reload the page and the winners are gone, and there&apos;s
                no draw ID anyone can look up later. Your recording is the record.
              </li>
              <li>
                <strong>Combine videos, or read posts.</strong> One video per draw. Community posts, playlists and channel links
                aren&apos;t accepted.
              </li>
              <li>
                <strong>See comments from the last few minutes, every time.</strong> We keep a video&apos;s loaded comments for up to 15
                minutes. If the video was loaded shortly before, the newest comments can be missing until that time is up.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "How do I pick a random winner from YouTube comments?",
          a: "Paste the video's link into the tool above and press Load comments. Type the entry word if you asked for one, choose how many winners you want, and press Pick winner. The winners appear with their comments and a link to each winner's channel.",
        },
        {
          q: "Is the draw really random?",
          a: "Yes. Each pick uses crypto.getRandomValues, your browser's own secure random generator, and the tool discards any number that would give one entry better odds than another. The draw runs on your device, so we can't steer it and we never see the result.",
          link: { text: "crypto.getRandomValues", href: RANDOM_DOCS },
        },
        {
          q: "How many comments does it load?",
          a: "Up to the newest 500 top-level comments. When a video has more, the card says so. On a larger giveaway the earliest entrants would be missed, so tell your viewers about the limit or use a picker that reads the whole comment section.",
        },
        {
          q: "Do replies count as entries?",
          a: "No. Only comments written directly under the video are loaded. If your rules say to reply to a pinned comment, those replies won't be in the draw, so ask for a new comment.",
        },
        {
          q: "Can one person win twice?",
          a: "Not in the same draw while One entry per person is ticked. Each winner is removed from the pool before the next one is picked. Pressing Draw again starts from the full pool, so an earlier winner can be picked in a later draw.",
        },
        {
          q: "Can I draw several winners at once?",
          a: "Yes, up to 5 in one draw. If fewer comments qualify than the number you chose, you get as many winners as there are entries.",
        },
        {
          q: "Can it check that the winner is subscribed?",
          a: "No. The tool reads comments, and a comment doesn't say whether its author subscribes to you, liked the video or watched it. If your rules need that, ask the winner to show it before you send the prize.",
        },
        {
          q: "Does it work for Shorts and live streams?",
          a: "Shorts work the same way as normal videos: paste the Shorts link. For a live stream, the tool reads the comments under the video, not the live chat, so chat messages are never entries.",
        },
        {
          q: "Can I use it on a video that isn't mine?",
          a: "Yes. There's no sign-in, and the tool reads the same public comments any viewer can see. It also means the tool can't see comments that are still held for review on your own video. Approve those in YouTube Studio first.",
        },
        {
          q: "What if the winner doesn't respond?",
          a: "Set Winners to 1 and press Draw again. The redraw uses the whole pool, so if the same name comes up, draw once more. It's worth saying in your rules how long a winner has to reply.",
        },
        {
          q: "Are giveaways allowed on YouTube?",
          a: "Yes, provided you keep to YouTube's contest policies and guidelines. Among other things, entry must be free, you need written Official Rules, and those rules must say YouTube is not a sponsor. Local law applies as well, and it differs between countries.",
          link: { text: "YouTube's contest policies and guidelines", href: CONTEST_POLICY },
        },
        {
          q: "Why does it say comments are turned off, or that the video can't be found?",
          a: "The tool needs a public video with comments turned on. Private and deleted videos can't be found, and a video with comments switched off has nothing to draw from. Playlist and channel links are rejected: paste a link to one video.",
        },
        {
          q: "Do you save the comments or the winners?",
          a: "The winners are never sent to us. They exist only in your browser tab until you reload it. The comments are kept on our server for up to 15 minutes so a repeat load of the same video is quick, then dropped.",
        },
        {
          q: "Is it free? Is there a limit?",
          a: "It's free and you don't need an account. Each visitor can load 30 videos an hour across our tools. Redraws and filter changes don't count, because they happen in your browser.",
        },
      ]}
      related={["/comment-finder", "/video-analyzer", "/channel-analyzer"]}
    >
      <CommentPicker />
    </ToolPage>
  );
}
