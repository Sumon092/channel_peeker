import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { TranscriptExtractor } from "./transcript-extractor";

const tool = getTool("/transcript-tools/transcript-extractor");

const TRANSCRIPT_HELP = "https://support.google.com/youtube/answer/15930243";
const AUTO_CAPTIONS_HELP = "https://support.google.com/youtube/answer/6373554";
const COPYRIGHT_HELP = "https://support.google.com/youtube/answer/2797466";
const CAPTIONS_API = "https://developers.google.com/youtube/v3/docs/captions/download";

const LINK = "font-medium text-accent-strong underline";

/** What the parser does with each kind of pasted line. Matches parseTranscript() in transcript-extractor.tsx. */
const PARSE_ROWS: [string, string][] = [
  ["A line that is only a time, like 0:04 or 1:02:15", "Starts a new caption line at that time."],
  ["A time followed by text on the same line, like 0:11 let's start", "Starts a new caption line and keeps the text."],
  ["A line of text after a time", "Joined to the caption line above it, with a space."],
  ["Text before the first time", "Treated as starting at 0:00."],
  ["A time with no text after it", "Dropped."],
  ["Empty lines", "Ignored."],
];

export const metadata = pageMetadata({
  title: "YouTube Transcript Extractor: Clean Text, SRT and VTT",
  description:
    "Paste a transcript copied from YouTube and get clean text, an SRT file or a VTT file. Runs in your browser, nothing is uploaded, free with no signup.",
  path: tool.path,
});

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      dataBadge="Paste-based · private"
      heading="YouTube Transcript Extractor"
      intro="Copy a transcript from YouTube's own transcript panel, paste it here, and get it back as clean text, an SRT subtitle file or a VTT file. You can copy the result or download it."
      updated="December 1, 2026"
      afterTool={
        <p>
          This tool does not fetch transcripts from YouTube, and you can&apos;t paste a video link here. You copy the transcript from the
          video page yourself, and the tool turns that pasted text into something you can use. All the work happens in your browser, so the
          transcript is never sent to us, and there is no limit on how many you convert.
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
          <strong>Copy all of it.</strong> Select the lines in the transcript panel, times included, and copy them.
        </>,
        <>
          <strong>Paste it into the box above.</strong> The result appears straight away, with a count of how many caption lines were found.
        </>,
        <>
          <strong>Pick a format and save it.</strong> Switch between TEXT, SRT and VTT, then press Copy or Download. Files are saved as
          transcript.txt, transcript.srt or transcript.vtt.
        </>,
      ]}
      howToTip="Keep the times in what you copy. Clean text works without them, but SRT and VTT need them to place each line."
      resultSection={{
        eyebrow: "Worked example",
        title: "What one short paste turns into",
        content: (
          <>
            <p>This is a made up transcript, so you can try it yourself. Paste these six lines:</p>
            <pre>
              {"0:00\nhey everyone welcome back\n0:04\ntoday we're looking at three ways\nto read a transcript\n0:11 let's start"}
            </pre>
            <p>
              The tool reports <strong>3 caption lines parsed</strong>. The line &quot;to read a transcript&quot; has no time of its own, so it
              joins the line above. The last line has its time and text on one row, which works too.
            </p>
            <p>
              <strong>TEXT</strong> gives one paragraph: hey everyone welcome back today we&apos;re looking at three ways to read a transcript
              let&apos;s start
            </p>
            <p>
              <strong>SRT</strong> gives three numbered blocks. The first runs from 00:00:00,000 to 00:00:04,000, the second from 00:00:04,000
              to 00:00:11,000, and the last from 00:00:11,000 to 00:00:14,000.
            </p>
            <p>
              <strong>VTT</strong> starts with the word WEBVTT, uses the same times with a dot before the milliseconds (00:00:04.000), and
              leaves out the block numbers.
            </p>
          </>
        ),
      }}
      meaningHeading="How the output is built"
      meaning={
        <>
          <p>
            A transcript copied from YouTube is a list of times, each followed by what was said. The tool reads it line by line. This is
            exactly what it does with each kind of line:
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">What you paste</th>
                <th scope="col">What the tool does</th>
              </tr>
            </thead>
            <tbody>
              {PARSE_ROWS.map(([what, does]) => (
                <tr key={what}>
                  <th scope="row" className="font-normal">
                    {what}
                  </th>
                  <td>{does}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            <strong>Clean text</strong> joins every caption line into one paragraph and squeezes repeated spaces. It doesn&apos;t add
            punctuation, capital letters or paragraph breaks. If the captions had none, the text won&apos;t either.
          </p>
          <p>
            <strong>SRT and VTT</strong> are subtitle files: each line gets a start time and an end time. A copied transcript only has start
            times, so the tool uses the start of the next line as the end of the one before. The last line is given 3 seconds. Times are whole
            seconds, so the milliseconds are always 000. YouTube&apos;s{" "}
            <a href={CAPTIONS_API} target="_blank" rel="noopener noreferrer">
              caption API documentation
            </a>{" "}
            lists both SRT and VTT among the caption formats it supports.
          </p>
          <p>Words are kept as you pasted them. The tool doesn&apos;t translate, correct spelling or remove sound tags such as [Music].</p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Why paste",
          title: "Why this tool asks you to paste instead of taking a link",
          content: (
            <>
              <p>
                YouTube&apos;s official API has a method for downloading caption tracks, and its documentation says it &quot;requires the user
                to have permission to edit the video&quot;. So the official route only works for a video&apos;s own channel and the people it
                gives access to. Tools that take any link get the text some other way, and they don&apos;t always say how.
              </p>
              <p>
                We chose not to fetch at all. The transcript panel is already on the video page for anyone watching, and copying from it takes a
                few seconds. Because nothing is fetched, nothing can break when YouTube changes its pages, and your text stays on your device.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Where the words come from",
          title: "Uploaded captions, automatic captions and videos with none",
          content: (
            <>
              <p>
                The transcript panel shows a video&apos;s captions as a list. Those captions come from one of two places. The creator may have
                added their own, or YouTube may have made them with speech recognition. YouTube&apos;s{" "}
                <a href={AUTO_CAPTIONS_HELP} target="_blank" rel="noopener noreferrer">
                  help page on automatic captions
                </a>{" "}
                says their quality &quot;may vary&quot; and that they can get words wrong because of accents, dialects, mispronunciations or
                background noise. Read an automatic transcript before you quote from it.
              </p>
              <p>
                If a video has no captions, there is no transcript to copy, and this tool can&apos;t make one. It doesn&apos;t listen to audio.
                You would need a transcription service that works from the audio itself.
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
                <strong>Fetch a transcript from a link.</strong> You copy it from YouTube yourself.
              </li>
              <li>
                <strong>Transcribe a video without captions.</strong> It only reformats text you give it.
              </li>
              <li>
                <strong>Give exact end times.</strong> End times are worked out from the next line, so a pause before a line is counted as part
                of the line before it.
              </li>
              <li>
                <strong>Build useful subtitles without times.</strong> If you paste plain text with no times, everything becomes one line at 0:00,
                and the SRT and VTT files hold a single 3 second caption.
              </li>
              <li>
                <strong>Tidy chapter titles or speaker names.</strong> Anything else in your copy ends up in the output as text. Delete it before
                you paste, or edit the file after.
              </li>
              <li>
                <strong>Summarize or add chapters.</strong> For that, take the same transcript to the{" "}
                <Link href="/transcript-tools/transcript-summarizer" className={LINK}>
                  Transcript Summarizer
                </Link>{" "}
                or the{" "}
                <Link href="/transcript-tools/timestamp-generator" className={LINK}>
                  Timestamp Generator
                </Link>
                .
              </li>
            </ul>
          ),
        },
        {
          eyebrow: "Reusing the text",
          title: "Who owns a transcript",
          content: (
            <>
              <p>
                Captions and transcripts are part of the creator&apos;s video. YouTube&apos;s{" "}
                <a href={COPYRIGHT_HELP} target="_blank" rel="noopener noreferrer">
                  copyright help page
                </a>{" "}
                explains that the person who makes an original work usually owns its copyright and decides who else can use it. It also covers
                exceptions such as fair use, and notes that the rules differ between countries.
              </p>
              <p>
                Reading a transcript, searching it or taking your own notes from it is one thing. Publishing it, translating it or using large
                parts of it in your own content is another, and may need the creator&apos;s permission. This page isn&apos;t legal advice. If
                you&apos;re unsure, ask the creator or a lawyer.
              </p>
            </>
          ),
        },
      ]}
      faq={[
        {
          q: "How do I get the transcript of a YouTube video?",
          a: "Open the video, open the description and click Show transcript. Copy all of the transcript lines, times included, then paste them into the box on this page.",
          link: { text: "YouTube's help page on transcripts", href: TRANSCRIPT_HELP },
        },
        {
          q: "Can I paste a YouTube link instead?",
          a: "No. This tool doesn't fetch anything from YouTube. It only converts a transcript you paste. YouTube's official caption API only lets people who can edit a video download its captions.",
          link: { text: "YouTube's caption API documentation", href: CAPTIONS_API },
        },
        {
          q: "Why is there no Show transcript button on a video?",
          a: "YouTube says you can see the transcript of any video that has captions. If a video has none, there's nothing to show or copy. YouTube doesn't document other reasons, so we can't list them.",
        },
        {
          q: "Does it work with automatic captions?",
          a: "Yes. The tool converts whatever text you paste, whether the captions were written by the creator or made by YouTube's speech recognition. Automatic captions can contain mistakes, and the tool keeps them as they are.",
          link: { text: "YouTube's help page on automatic captions", href: AUTO_CAPTIONS_HELP },
        },
        {
          q: "Which languages does it support?",
          a: "Any language. The tool only looks for times written in digits, like 0:04 or 1:02:15, and passes the words through unchanged. It doesn't translate.",
        },
        {
          q: "What's the difference between TEXT, SRT and VTT?",
          a: "TEXT is one plain paragraph for reading, notes or pasting into another tool. SRT and VTT are subtitle files with a start and end time for each line. SRT numbers each block and uses a comma before the milliseconds. VTT starts with WEBVTT and uses a dot.",
        },
        {
          q: "Are the SRT and VTT times exact?",
          a: "Start times match the transcript to the second. End times are set to the next line's start, and the last line gets 3 seconds, because a copied transcript has no end times.",
        },
        {
          q: "Why does the clean text have no punctuation?",
          a: "The tool doesn't add any. Clean text keeps exactly the words in your paste, so if the captions had little punctuation, the text will too.",
        },
        {
          q: "Do you store my transcript?",
          a: "No. The conversion runs in your browser. The transcript isn't sent to our server, and the download is created on your device.",
        },
        {
          q: "Is there a limit?",
          a: "No. Because nothing is sent to our server, the hourly limit on our lookup tools doesn't apply here. It's free and needs no account.",
        },
        {
          q: "Can I use a transcript in my own blog post or video?",
          a: "A transcript is part of the creator's work. Publishing or reusing large parts may need their permission, depending on how you use them and where you live. This isn't legal advice. YouTube's copyright help explains the basics.",
          link: { text: "YouTube's copyright help", href: COPYRIGHT_HELP },
        },
        {
          q: "Can I turn the transcript into a summary or chapters?",
          a: "Yes. Paste the same transcript into the Transcript Summarizer for a summary and key points, or into the Timestamp Generator for chapters in YouTube's 0:00 format.",
          link: { text: "Transcript Summarizer", href: "/transcript-tools/transcript-summarizer" },
        },
      ]}
      related={["/transcript-tools/transcript-summarizer", "/transcript-tools/timestamp-generator", "/embed-code-generator"]}
    >
      <TranscriptExtractor />
    </ToolPage>
  );
}
