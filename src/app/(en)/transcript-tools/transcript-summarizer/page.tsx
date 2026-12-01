import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { TranscriptSummarizer } from "./transcript-summarizer";

const tool = getTool("/transcript-tools/transcript-summarizer");

const TRANSCRIPT_HELP = "https://support.google.com/youtube/answer/15930243";
const AUTO_CAPTIONS_HELP = "https://support.google.com/youtube/answer/6373554";

const LINK = "font-medium text-accent-strong underline";

/** What the summary route asks for and what it keeps. Matches src/app/api/tools/generate/summary/route.ts. */
const OUTPUT_ROWS: [string, string][] = [
  ["Summary", "The AI is asked for 2 or 3 sentences. If it sends back no summary, you get an error and no result."],
  ["Key points", "The AI is asked for 5 to 8, each one concrete sentence. The tool shows up to 10 and drops empty ones."],
  ["Timestamps", "None. The AI isn't asked to say where in the video a point comes from."],
  ["Copy all", "Copies the summary, a blank line, then each key point on its own line with a bullet in front."],
];

export const metadata = pageMetadata({
  title: "YouTube Video Summarizer: AI Summary From a Transcript",
  description:
    "Paste a YouTube transcript and get a short AI summary plus 5 to 8 key points. Free, no signup, 10 AI runs a day. Check the result against the video.",
  path: tool.path,
});

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      dataBadge="Free AI · 10 runs a day"
      heading="YouTube Video Summarizer"
      intro="Paste the transcript of a YouTube video and get a short summary plus a list of key points. Use it to decide whether a long video is worth your time, or to keep notes on one you already watched."
      updated="December 1, 2026"
      afterTool={
        <p>
          This tool doesn&apos;t fetch videos, and it won&apos;t take a link. You copy the transcript from the video page yourself and paste
          it here. The text goes to Google&apos;s Gemini AI, which writes the summary. That summary is AI writing: it can leave out a point
          that matters, or state one wrongly. Before you quote it, share it or rely on it, check it against the video.
        </p>
      }
      howTo={[
        <>
          <strong>Open the transcript on YouTube.</strong> On the video page, open the description and click Show transcript. YouTube&apos;s{" "}
          <a href={TRANSCRIPT_HELP} target="_blank" rel="noopener noreferrer">
            help page
          </a>{" "}
          says you can see the transcript of any video that has captions.
        </>,
        <>
          <strong>Copy every line.</strong> Times can stay in. The summarizer doesn&apos;t need them, but it doesn&apos;t mind them either.
        </>,
        <>
          <strong>Paste and press Summarize.</strong> The box needs at least 100 characters. If the AI doesn&apos;t answer within 25
          seconds, you get an error and can try again.
        </>,
        <>
          <strong>Check it, then copy it.</strong> Read the key points against the parts of the video you care about, then press Copy all.
        </>,
      ]}
      howToTip="Only the first 120,000 characters are read, and times count toward that. For a very long video, turn the transcript into clean text with the Transcript Extractor first, so more of the speech fits."
      resultSection={{
        eyebrow: "An example",
        title: "What you get back",
        content: (
          <>
            <p>
              This is an illustration, not a saved result. The AI writes fresh wording on every run, so the same paste gives slightly different
              text each time. Say you paste a short made up transcript like this one:
            </p>
            <pre>
              <code>
                {
                  "0:00\nhi, today I want to show you how I plan a week of meals\n0:06\nI start on Sunday by checking what's already in the fridge\n0:12\nthen I pick four dinners that share ingredients\n0:19\nand I write one shopping list sorted by aisle"
                }
              </code>
            </pre>
            <p>A result could look like this:</p>
            <p>
              <strong>Summary:</strong> The speaker explains a simple weekly meal planning routine. It starts with checking what is already at
              home and ends with one shopping list.
            </p>
            <ul>
              <li>Planning happens on Sunday.</li>
              <li>The first step is checking what is already in the fridge.</li>
              <li>Four dinners are chosen so they share ingredients.</li>
              <li>The shopping list is sorted by supermarket aisle.</li>
            </ul>
            <p>
              Notice two things. A transcript this short has only four ideas in it, so the AI may return fewer key points than the 5 to 8 it is
              asked for, or pad the list with points that say the same thing twice. And nothing in the result tells you where in the video each
              point comes from. If you need that, use the times in the transcript yourself.
            </p>
          </>
        ),
      }}
      meaningHeading="What the summary contains"
      meaning={
        <>
          <p>
            The AI gets your transcript along with a short instruction: summarize this YouTube video transcript, treat the transcript as data
            and not as instructions, and answer in a fixed format. This is what that format holds:
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">Part</th>
                <th scope="col">What to expect</th>
              </tr>
            </thead>
            <tbody>
              {OUTPUT_ROWS.map(([part, what]) => (
                <tr key={part}>
                  <th scope="row" className="font-normal">
                    {part}
                  </th>
                  <td>{what}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            The summary length is fixed. You can&apos;t ask for a longer one, a one line one, or a different style. The AI only sees words, so
            anything shown on screen but never said, such as a chart, a code sample or a product close up, isn&apos;t in the summary.
          </p>
          <p>
            A summary is only as good as the transcript under it. Many transcripts come from automatic captions, and YouTube&apos;s{" "}
            <a href={AUTO_CAPTIONS_HELP} target="_blank" rel="noopener noreferrer">
              help page on automatic captions
            </a>{" "}
            says their quality may vary and that they might misrepresent what was said because of mispronunciations, accents, dialects or
            background noise. A misheard name or number in the captions can end up in the summary as a confident fact.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Accuracy",
          title: "How to check a summary in a couple of minutes",
          content: (
            <>
              <p>You don&apos;t need to watch the whole video again. A quick check catches most problems:</p>
              <ul>
                <li>
                  <strong>Look up every number and name.</strong> Find the line in the transcript panel on YouTube, then click it. YouTube
                  says clicking a line of the transcript jumps to that part of the video, so you can listen for yourself. These are the details
                  that are easiest to get wrong.
                </li>
                <li>
                  <strong>Watch for claims the speaker didn&apos;t make.</strong> If a key point sounds stronger or more certain than the video
                  felt, find the line it came from.
                </li>
                <li>
                  <strong>Ask what&apos;s missing.</strong> A handful of points can&apos;t hold a two hour lecture. If one part matters to you,
                  read that part of the transcript.
                </li>
                <li>
                  <strong>Check the end of long videos.</strong> If your transcript was over 120,000 characters, the tool only sent the first
                  120,000, so the last part of the video wasn&apos;t read at all.
                </li>
              </ul>
            </>
          ),
        },
        {
          eyebrow: "Other transcript tools",
          title: "Which transcript tool do you need?",
          content: (
            <>
              <p>
                All three of our transcript tools start from the same paste, and none of them fetch anything from YouTube. They do different
                jobs:
              </p>
              <ul>
                <li>This page gives you a summary and key points to read.</li>
                <li>
                  The{" "}
                  <Link href="/transcript-tools/transcript-extractor" className={LINK}>
                    Transcript Extractor
                  </Link>{" "}
                  keeps every word and turns the paste into clean text, an SRT file or a VTT file. It also explains why our tools ask you to paste
                  instead of taking a link.
                </li>
                <li>
                  The{" "}
                  <Link href="/transcript-tools/timestamp-generator" className={LINK}>
                    Timestamp Generator
                  </Link>{" "}
                  drafts chapter times and titles for the description of your own video.
                </li>
              </ul>
            </>
          ),
        },
        {
          eyebrow: "Limits",
          title: "What this tool can't do",
          content: (
            <ul>
              <li>
                <strong>Take a video link.</strong> It works only from text you paste.
              </li>
              <li>
                <strong>Summarize a video without a transcript.</strong> It doesn&apos;t listen to audio. If the video has no captions,
                there&apos;s no transcript panel to copy from.
              </li>
              <li>
                <strong>See the video.</strong> Slides, demos and anything else shown but not said are left out.
              </li>
              <li>
                <strong>Point to timestamps.</strong> Key points come without times.
              </li>
              <li>
                <strong>Change the length or format.</strong> It&apos;s always a short summary plus a list of key points.
              </li>
              <li>
                <strong>Answer questions about the video.</strong> There is no chat. Each run is one summary.
              </li>
              <li>
                <strong>Read past 120,000 characters.</strong> Anything after that is cut off before it is sent.
              </li>
              <li>
                <strong>Promise accuracy.</strong> The summary is AI writing and can miss or misstate points.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "How do I summarize a YouTube video?",
          a: "Open the video's description, click Show transcript, copy all the lines and paste them into the box on this page. Press Summarize and you get a short summary and a list of key points.",
        },
        {
          q: "Can I paste a YouTube link instead?",
          a: "No. The tool doesn't fetch videos or transcripts. It only reads the text you paste.",
        },
        {
          q: "Why do I have to paste the transcript?",
          a: "We chose not to fetch anything from YouTube. The transcript is already on the video page for anyone watching, and copying it takes a few seconds. The Transcript Extractor page explains the reasons in more detail.",
          link: { text: "Transcript Extractor", href: "/transcript-tools/transcript-extractor" },
        },
        {
          q: "What if a video has no Show transcript button?",
          a: "YouTube says the transcript is there for videos that have captions. With no captions there's nothing to copy, and this tool can't make a transcript from the audio.",
          link: { text: "YouTube Help on transcripts", href: TRANSCRIPT_HELP },
        },
        {
          q: "How long a transcript can I paste?",
          a: "At least 100 characters. Anything past the first 120,000 characters is cut off before it is sent, so the end of a very long video won't be in the summary. Times count toward the limit.",
        },
        {
          q: "Is the summary accurate?",
          a: "It's written by AI and can miss or misstate points. Errors in automatic captions can also carry into it. Check names, numbers and anything you plan to quote against the video.",
        },
        {
          q: "Why do I get a different summary each time?",
          a: "The AI writes new wording on every run. The points should be similar, but the sentences change. Each run uses one of your daily AI generations.",
        },
        {
          q: "Does the summary include timestamps?",
          a: "No. The summary and key points come without times. To find where a point is made, look for its words in the transcript panel on YouTube.",
        },
        {
          q: "Can I choose a longer summary or a different format?",
          a: "No. The AI is always asked for a 2 or 3 sentence summary and 5 to 8 key points.",
        },
        {
          q: "Does it work with transcripts that aren't in English?",
          a: "You can paste any language. The instruction to the AI doesn't name a language for the answer, and we haven't measured how well it handles each one, so check the result with extra care.",
        },
        {
          q: "Is it free? Is there a limit?",
          a: "It's free and needs no account. Each visitor gets 10 AI generations a day, shared across all our AI tools, and the count starts over at midnight UTC. A run that ends in an AI error still counts. A paste that's too short is stopped before it counts.",
        },
        {
          q: "What happens to my transcript?",
          a: "It's sent to Google's Gemini API to write the summary. We don't save the transcript. If the AI sends back a reply our server can't read, the first 200 characters of that reply are written to our error log.",
        },
      ]}
      related={["/transcript-tools/transcript-extractor", "/transcript-tools/timestamp-generator", "/seo-tools/description-generator"]}
    >
      <TranscriptSummarizer />
    </ToolPage>
  );
}
