import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { hreflangFor } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { CommentFinder } from "./comment-finder";

const tool = getTool("/comment-finder");

const API_DOCS = "https://developers.google.com/youtube/v3/docs/commentThreads/list";
const VIEW_HELP = "https://support.google.com/youtube/answer/6000976";
const MISSING_HELP = "https://support.google.com/youtube/answer/13209064";
const SETTINGS_HELP = "https://support.google.com/youtube/answer/9482556";
const STUDIO_HELP = "https://support.google.com/youtube/answer/9482367";

export const metadata = pageMetadata({
  title: "YouTube Comment Finder: Search Any Video's Comments",
  description:
    "Search a YouTube video's comments for a word or phrase. See up to 100 matching top-level comments, sort by top or newest, and export to CSV. No signup.",
  path: tool.path,
  languages: hreflangFor("/comment-finder"),
});

/** What each combination of search box and sort menu returns. Mirrors getComments() in src/lib/youtube/comments.ts. */
const ORDER_ROWS: [string, string, string][] = [
  ["Empty", "Top comments", "The first 100 top-level comments in YouTube's own relevance order."],
  ["Empty", "Newest first", "The 100 most recent top-level comments, newest at the top."],
  ["A word or phrase", "Newest first", "The 100 most recent matches, newest at the top."],
  ["A word or phrase", "Top comments", "The same 100 most recent matches, put in order of likes, most liked at the top."],
];

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="YouTube Comment Finder"
      intro="Search the comments on any YouTube video for a word or phrase. Paste a video or Shorts link, type what you remember, and get the matching comments with likes, reply counts and dates."
      updated="November 30, 2026"
      afterTool={
        <p>
          YouTube lets you sort a video&apos;s comments, but it gives viewers no search box for them. This tool sends your word or phrase
          to YouTube&apos;s official API, which does the matching, and lists up to 100 top-level comments per search. Replies inside
          threads aren&apos;t searched. The sections below explain exactly what you get and where the limits are.
        </p>
      }
      howTo={[
        <>
          <strong>Paste the video.</strong> A watch link, a youtu.be link, a Shorts link, a live stream link or the 11-character video ID.
        </>,
        <>
          <strong>Type what you&apos;re looking for.</strong> One distinctive word or a short phrase from the comment works best. Leave
          the box empty to just browse the comments.
        </>,
        <>
          <strong>Pick a sort order.</strong> &quot;Top comments&quot; or &quot;Newest first&quot;. Then press &quot;Find
          comments&quot;.
        </>,
        <>
          <strong>Read or export.</strong> Scan the list on the page, or press &quot;Download CSV&quot; to open the same comments in a
          spreadsheet.
        </>,
      ]}
      howToTip="Too many matches? Search again with a rarer word from the comment. The tool shows at most 100 per search, so a narrower search reaches further back."
      resultSection={{
        eyebrow: "The result card",
        title: "What you'll see in the result",
        content: (
          <>
            <p>
              Try it with a video you know. Paste <code>https://www.youtube.com/watch?v=dQw4w9WgXcQ</code> (Rick Astley&apos;s
              &quot;Never Gonna Give You Up&quot;), type <code>nostalgia</code> in the search box and press &quot;Find comments&quot;.
              The comments themselves change by the hour, but the card always has the same parts:
            </p>
            <ul>
              <li>
                <strong>Video:</strong> the thumbnail and title, so you can check you pasted the right link.
              </li>
              <li>
                <strong>Comments on this video:</strong> the total YouTube reports for the video. Next to it you&apos;ll see
                &quot;showing matches for&quot; and your search word.
              </li>
              <li>
                <strong>Summary line:</strong> how many top-level comments the tool loaded, for example &quot;37 top-level comments
                matched (replies not included)&quot;. If it says &quot;100+&quot;, the tool filled its limit of 100 and there may be
                more it didn&apos;t load.
              </li>
              <li>
                <strong>Each comment:</strong> the commenter&apos;s name (a link to their channel when YouTube provides one), the date
                it was posted, the full text with its line breaks, the number of likes and the number of replies.
              </li>
              <li>
                <strong>Download CSV:</strong> saves every comment in the list. For this example the file is named{" "}
                <code>comments-dQw4w9WgXcQ-nostalgia.csv</code>.
              </li>
              <li>
                <strong>Fetched time:</strong> at the bottom, when the tool read the video&apos;s details from YouTube.
              </li>
            </ul>
            <p>
              If nothing matches, the card says &quot;No top-level comments match that search.&quot; That doesn&apos;t always mean the
              comment is gone. See{" "}
              <a href="#not-found">why a comment might not show up</a> below.
            </p>
          </>
        ),
      }}
      meaningHeading="How the search and the sort order work"
      meaning={
        <>
          <p>
            Every search is one request to the{" "}
            <a href={API_DOCS} target="_blank" rel="noopener noreferrer">
              commentThreads.list
            </a>{" "}
            method of the YouTube Data API. YouTube returns at most 100 comment threads per request, and this tool makes one request per
            search. A thread is a top-level comment plus its replies. We show the top-level comment and the size of the thread (the reply
            count), not the replies themselves.
          </p>
          <p>What you get depends on two things: whether you typed a search, and which sort order you picked.</p>
          <table>
            <thead>
              <tr>
                <th scope="col">Search box</th>
                <th scope="col">Sort by</th>
                <th scope="col">What the tool lists</th>
              </tr>
            </thead>
            <tbody>
              {ORDER_ROWS.map(([search, sort, what]) => (
                <tr key={`${search}-${sort}`}>
                  <th scope="row" className="font-normal">
                    {search}
                  </th>
                  <td>{sort}</td>
                  <td>{what}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            The last row needs a word of warning. The API rejects a request that combines a search with its relevance order. That
            isn&apos;t written in YouTube&apos;s documentation, it&apos;s simply what the API does. So a search is always fetched
            newest first, and &quot;Top comments&quot; then reorders those 100 by likes. If a word has more than 100
            matches, the most liked match of all time may be older than the 100 we loaded, and it won&apos;t be in the list. A summary
            line that says &quot;100+&quot; is the sign that this can happen. A more specific search fixes it.
          </p>

          <h3>How matching works</h3>
          <p>
            YouTube does the matching, not us. Its documentation says only that the response is limited to comments that &quot;contain
            the specified search terms&quot;. It doesn&apos;t say whether capital letters matter, whether part of a word counts, or
            whether a commenter&apos;s name is checked along with the text. So we don&apos;t promise any of those. In practice, search
            for a word you&apos;re sure was in the comment, and try a second spelling if the first finds nothing.
          </p>

          <h3>Likes, replies and dates</h3>
          <p>
            Likes and reply counts are the numbers YouTube reported when the tool read the data. The date on each comment is the day it
            was posted, shown in your own time zone. The CSV has the full timestamp in UTC, to the second. Results for the same video,
            search and sort order are kept for up to an hour, so a comment posted a few minutes ago may not appear yet.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Without a tool",
          title: "How to find a comment on YouTube itself",
          content: (
            <>
              <p>YouTube has a few built-in ways. Which one helps depends on whose comment you&apos;re after.</p>
              <ul>
                <li>
                  <strong>Your own comment:</strong> open your Comment History while signed in. It lists the public comments you&apos;ve
                  left across YouTube, and clicking one takes you to the place you posted it. YouTube&apos;s{" "}
                  <a href={VIEW_HELP} target="_blank" rel="noopener noreferrer">
                    help page on viewing comments
                  </a>{" "}
                  notes that comments on deleted videos, and comments YouTube removed for a policy violation, don&apos;t show there.
                  This is the best route for your own replies, which our tool doesn&apos;t search.
                </li>
                <li>
                  <strong>A recent comment:</strong> on the web, use &quot;Sort by&quot; above the comments and choose &quot;Newest
                  first&quot;. YouTube suggests the same thing when you can&apos;t see your comment under &quot;Top comments&quot;.
                </li>
                <li>
                  <strong>Ctrl+F in your browser</strong> (Cmd+F on a Mac): this only searches the comments already loaded on the page.
                  YouTube loads more as you scroll, so on a busy video you have to scroll a long way first, and replies stay hidden
                  until you open each thread.
                </li>
                <li>
                  <strong>A comment on your own video:</strong> YouTube Studio has a comment search for creators, under Community. On a
                  computer it matches keywords and topics, with a query of up to 100 characters. YouTube&apos;s{" "}
                  <a href={STUDIO_HELP} target="_blank" rel="noopener noreferrer">
                    help page for it
                  </a>{" "}
                  says plainly: &quot;You cannot search for comments from specific users.&quot;
                </li>
              </ul>
              <p>
                Found the comment and want to send it to someone? Click its timestamp (such as &quot;2 weeks ago&quot;) on YouTube. The
                address bar then holds a link that opens the video with that comment highlighted.
              </p>
            </>
          ),
        },
        {
          id: "not-found",
          eyebrow: "No match?",
          title: "Why a comment might not show up",
          content: (
            <ul>
              <li>
                <strong>It&apos;s a reply.</strong> The tool lists top-level comments. A reply to someone else&apos;s comment isn&apos;t
                listed on its own.
              </li>
              <li>
                <strong>More than 100 comments match.</strong> You get the 100 most recent matches. Add a second word, or use a rarer
                one.
              </li>
              <li>
                <strong>The wording is different from what you remember.</strong> Try one word instead of a phrase, or another spelling.
                Emoji and slang are easy to misremember.
              </li>
              <li>
                <strong>It was removed.</strong> YouTube says a comment can be removed by the person who wrote it, by the channel owner,
                or for a policy violation.
              </li>
              <li>
                <strong>It&apos;s being held for review.</strong> Channels can hold comments until a moderator approves them, and
                by default YouTube holds potentially inappropriate ones. A held comment isn&apos;t public, so the API doesn&apos;t give it to us. YouTube
                explains the reasons in its{" "}
                <a href={MISSING_HELP} target="_blank" rel="noopener noreferrer">
                  help page on comments that aren&apos;t showing
                </a>
                .
              </li>
              <li>
                <strong>It was posted in the last hour.</strong> If someone ran the same search recently, you&apos;re seeing the saved
                result, which is kept for up to an hour.
              </li>
              <li>
                <strong>It was a live chat message.</strong> Live chat is a separate thing from comments and isn&apos;t searched here.
              </li>
            </ul>
          ),
        },
        {
          eyebrow: "The CSV file",
          title: "What's in the export",
          content: (
            <>
              <p>
                &quot;Download CSV&quot; saves the comments in the list, in the order shown. The file is made in your browser from the
                result already on the page. It has five columns:
              </p>
              <table>
                <thead>
                  <tr>
                    <th scope="col">Column</th>
                    <th scope="col">What it holds</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row" className="font-normal">
                      author
                    </th>
                    <td>The commenter&apos;s display name.</td>
                  </tr>
                  <tr>
                    <th scope="row" className="font-normal">
                      comment
                    </th>
                    <td>The comment as plain text, line breaks included.</td>
                  </tr>
                  <tr>
                    <th scope="row" className="font-normal">
                      likes
                    </th>
                    <td>Likes on the comment.</td>
                  </tr>
                  <tr>
                    <th scope="row" className="font-normal">
                      replies
                    </th>
                    <td>Number of replies in the thread.</td>
                  </tr>
                  <tr>
                    <th scope="row" className="font-normal">
                      published
                    </th>
                    <td>
                      When it was posted, as a UTC timestamp like <code>2026-11-30T14:05:09Z</code>.
                    </td>
                  </tr>
                </tbody>
              </table>
              <p>
                One safety detail: if a name or comment begins with =, +, - or @, the file puts an apostrophe in front of it. Spreadsheet
                apps treat cells that start with those characters as formulas, and a stranger&apos;s comment shouldn&apos;t be able to
                run one on your computer. The apostrophe is ours, not the commenter&apos;s.
              </p>
              <p>
                The file doesn&apos;t include a link to each comment, the commenter&apos;s channel link, or the replies. If you need
                entries for a giveaway instead of a search, the{" "}
                <Link href="/comment-picker" className="font-medium text-accent-strong underline">
                  Comment Picker
                </Link>{" "}
                loads up to 500 recent top-level comments and draws winners from them.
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
                <strong>Search replies.</strong> Only top-level comments are listed. The reply count tells you a thread exists, and you
                open it on YouTube.
              </li>
              <li>
                <strong>Load every comment on a big video.</strong> One search returns at most 100 comments. There is no &quot;load
                more&quot; button.
              </li>
              <li>
                <strong>Show the oldest or first comment.</strong> The two sort orders are top and newest. There&apos;s no oldest-first
                view.
              </li>
              <li>
                <strong>Filter by commenter or by date.</strong> There&apos;s one search box and no separate author or date filter. You
                can use Ctrl+F on the results to find a name among the comments loaded.
              </li>
              <li>
                <strong>Search a whole channel.</strong> It works on one video at a time.
              </li>
              <li>
                <strong>Read videos with comments off.</strong> When comments are turned off, YouTube&apos;s API refuses the request and
                you get an error in place of a list. YouTube turns comments off on{" "}
                <a href={SETTINGS_HELP} target="_blank" rel="noopener noreferrer">
                  videos set as made for kids
                </a>
                , and creators can turn them off on any video.
              </li>
              <li>
                <strong>See private or deleted videos,</strong> or comments that were deleted, held for review or hidden by the channel.
                Only public data is available.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "How can I find one specific comment under a YouTube video?",
          a: "Paste the video's link into the tool above, type a word or short phrase you remember from the comment, and press Find comments. YouTube's API returns the top-level comments that contain it, and the tool lists up to 100 of them with likes, reply counts and dates.",
        },
        {
          q: "Does YouTube have its own comment search?",
          a: "Not for viewers. On a video you can only sort comments by Top comments or Newest first. Creators get a comment search in YouTube Studio for their own videos, and everyone can see their own past comments in Comment History.",
          link: { text: "Top comments or Newest first", href: VIEW_HELP },
        },
        {
          q: "How many comments does the tool search?",
          a: "With a search word, YouTube does the matching across the video's comments and the tool lists the 100 most recent top-level matches. With the search box empty, it lists 100 comments in the order you picked. It never loads more than 100 per search.",
        },
        {
          q: "Does it search replies?",
          a: "No. The tool lists top-level comments only. Each one shows how many replies it has, so you know where a discussion is, but you read the replies on YouTube.",
        },
        {
          q: "Can I find my own comment on a video?",
          a: "Yes, if it was a top-level comment: search for a word you used in it. If it was a reply, or you can't remember the wording, use Comment History on YouTube while signed in. It lists the public comments you've left.",
          link: { text: "Comment History", href: VIEW_HELP },
        },
        {
          q: "Can I search by username?",
          a: "There is no separate username filter. YouTube's documentation says the search returns comments that contain your search terms, and it doesn't say whether the commenter's name is checked. Searching for words from the comment is more reliable. Once results are loaded, Ctrl+F in your browser will find a name among them.",
          link: { text: "YouTube's documentation", href: API_DOCS },
        },
        {
          q: "What's the difference between Top comments and Newest first?",
          a: "With no search word, Top comments is YouTube's own relevance order and Newest first is by posting time. With a search word, both start from the 100 most recent matches. Newest first keeps them in time order and Top comments puts the most liked at the top.",
        },
        {
          q: 'Why does the result say "100+"?',
          a: "The tool loaded its limit of 100 comments, so there may be more that it didn't load. Search again with a rarer word or a longer phrase to narrow the matches down.",
        },
        {
          q: "Why can't I see a comment I just posted?",
          a: "Three common reasons. Results are saved for up to an hour, so a brand-new comment may not be in them yet. The channel may hold comments for review, and a held comment isn't public. Or YouTube's systems removed it. On YouTube itself, sort by Newest first to check whether it's visible.",
          link: { text: "hold comments for review", href: MISSING_HELP },
        },
        {
          q: "Does it work on YouTube Shorts and live streams?",
          a: "Shorts links work the same way as normal video links. For a live stream, the tool reads the comments left on the video, not the live chat messages.",
        },
        {
          q: "Why do I get an error instead of comments?",
          a: "Most often comments are turned off on that video. YouTube turns them off on videos set as made for kids, and creators can turn them off too. Private and deleted videos don't work either. If the link is to a channel or a playlist, paste a link to a single video.",
          link: { text: "videos set as made for kids", href: SETTINGS_HELP },
        },
        {
          q: "Can I export YouTube comments to Excel or Google Sheets?",
          a: "Yes. Press Download CSV and open the file in either app. It contains the comments in the list (up to 100) with the author, text, likes, reply count and the time each was posted in UTC.",
        },
        {
          q: "Do I need to sign in, and can the creator see that I searched?",
          a: "No sign-in is needed, and you don't connect a YouTube account. The tool reads public comments through YouTube's API with our own key, so nothing is posted, liked or shown on the video.",
        },
        {
          q: "Is it free? Is there a limit?",
          a: "It's free. To keep the tools fast for everyone, each visitor can run 30 lookups an hour across our tools. A search phrase can be up to 200 characters long.",
        },
      ]}
      related={["/comment-picker", "/video-analyzer", "/video-upload-date-checker"]}
    >
      <CommentFinder />
    </ToolPage>
  );
}
