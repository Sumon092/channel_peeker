import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { TimestampGenerator } from "./timestamp-generator";

const tool = getTool("/transcript-tools/timestamp-generator");

const CHAPTERS_HELP = "https://support.google.com/youtube/answer/9884579";
const TRANSCRIPT_HELP = "https://support.google.com/youtube/answer/15930243";

const LINK = "font-medium text-accent-strong underline";

/** YouTube's chapter rules (YouTube Help, answer 9884579) next to what this tool does about each one. Checked December 1, 2026. */
const RULE_ROWS: [string, string][] = [
  ["The first timestamp is 00:00", "Yes. If the AI's first chapter isn't at zero, the tool adds a line called Intro at 0:00."],
  ["At least three timestamps", "Yes. With fewer than three usable chapters you get an error instead of a list."],
  ["Timestamps in ascending order", "No. The tool doesn't sort the list. Read it top to bottom before you paste."],
  ["Each chapter at least 10 seconds long", "No. The tool doesn't measure gaps or know how long your video is."],
];

export const metadata = pageMetadata({
  title: "YouTube Timestamp Generator: Chapters From a Transcript",
  description:
    "Paste a YouTube transcript and get chapter timestamps in the 0:00 format, ready for your description. AI suggestions, 10 free runs a day, no signup.",
  path: tool.path,
});

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      dataBadge="Free AI · 10 runs a day"
      heading="YouTube Timestamp Generator"
      intro="Paste a transcript with its times, and get a draft list of YouTube chapters you can copy into your video description. The AI looks for the points where the topic changes and gives each one a short title."
      updated="December 1, 2026"
      afterTool={
        <p>
          Writing chapters by hand means scrubbing through your own video and noting every topic change. This tool does the first draft from
          the transcript instead. It doesn&apos;t fetch anything from YouTube: you paste the text, the AI reads it, and you get a list of times
          and titles. Treat that list as a suggestion. The AI can misjudge a topic change or pick a time that&apos;s a few seconds off, so check
          each line against the video before you publish.
        </p>
      }
      howTo={[
        <>
          <strong>Copy the transcript.</strong> On the video page, open the description and click Show transcript. YouTube&apos;s{" "}
          <a href={TRANSCRIPT_HELP} target="_blank" rel="noopener noreferrer">
            help page
          </a>{" "}
          says the transcript is there for videos that have captions. Select every line, times included, and copy it.
        </>,
        <>
          <strong>Paste it and press Generate chapters.</strong> The box needs at least 100 characters and at least one time such as 1:23.
          Without times, the tool stops and asks for a transcript that has them.
        </>,
        <>
          <strong>Check the draft.</strong> Play the video at each time in the list. Fix any title that doesn&apos;t fit, move any time that
          lands too early or late, and delete chapters you don&apos;t want.
        </>,
        <>
          <strong>Paste it into your description.</strong> Press Copy for description and add the block to the video&apos;s description in
          YouTube Studio, then save.
        </>,
      ]}
      howToTip="Got no captions on your video yet? Any text of 100 characters or more with times in it is accepted, so your own notes written as a time followed by what you talk about will work too."
      resultSection={{
        eyebrow: "An example",
        title: "What a draft looks like",
        content: (
          <>
            <p>
              This is an illustration, not a saved result. The AI writes new titles on every run, so the same paste can give you slightly
              different chapters each time. Say you paste the transcript of a 14 minute video about repotting a houseplant. The text you
              copy from the panel looks like this:
            </p>
            <pre>
              <code>{"0:00\nhi everyone, today I'm repotting my monstera\n0:12\nfirst let's look at why it needs a bigger pot\n..."}</code>
            </pre>
            <p>A draft could come back like this:</p>
            <pre>
              <code>
                {
                  "0:00 Intro\n0:12 Signs It Needs Repotting\n2:05 Choosing the Right Pot\n4:40 Mixing the Soil\n7:18 Removing the Old Pot\n10:02 Planting and Watering\n12:45 Aftercare Tips"
                }
              </code>
            </pre>
            <p>Above the block you see the number of chapters, here 7, and a Copy for description button. The things to know about it:</p>
            <ul>
              <li>
                <strong>Times come from your transcript.</strong> The AI is told to use the time where each topic starts, written the way the
                transcript writes it. For a video over an hour, that usually means times like 1:02:03.
              </li>
              <li>
                <strong>The first line is at zero.</strong> If the AI starts later, the tool puts a line called Intro at 0:00 in front.
              </li>
              <li>
                <strong>Usually 5 to 12 chapters.</strong> That&apos;s what the AI is asked for. The tool keeps at most 15 of its lines,
                plus the added Intro line if one was needed.
              </li>
              <li>
                <strong>Short titles.</strong> The AI is asked for 2 to 6 words without numbering, and any title longer than 60 characters is
                cut.
              </li>
              <li>
                <strong>Odd lines are dropped.</strong> A chapter whose time isn&apos;t written like 1:23 or 1:02:03, or that has no title, is
                left out. If fewer than three remain, you get an error asking for a longer transcript.
              </li>
            </ul>
          </>
        ),
      }}
      meaningHeading="How to read the chapter list"
      meaning={
        <>
          <p>
            Each line is one chapter: a start time, a space, and a title. When you put a list like that in your description, YouTube can turn
            it into chapters, the named sections of the progress bar. Its{" "}
            <a href={CHAPTERS_HELP} target="_blank" rel="noopener noreferrer">
              help page on chapters
            </a>{" "}
            sets four rules for the list. Here is each rule and whether this tool takes care of it:
          </p>
          <table>
            <thead>
              <tr>
                <th scope="col">YouTube&apos;s rule</th>
                <th scope="col">Does this tool handle it?</th>
              </tr>
            </thead>
            <tbody>
              {RULE_ROWS.map(([rule, handled]) => (
                <tr key={rule}>
                  <th scope="row" className="font-normal">
                    {rule}
                  </th>
                  <td>{handled}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <p>
            The last chapter counts too. It runs from its time to the end of the video, and the tool can&apos;t see where your video ends. If
            the transcript&apos;s final words are close to the end, look at that line carefully.
          </p>
          <p>
            One small thing on format. YouTube&apos;s help page writes the first time as 00:00, and the tool copies your transcript&apos;s
            style, which usually gives 0:00. If you want your list to match the help page exactly, change that first line to 00:00.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Two different tools",
          title: "Chapters or a timestamp link?",
          content: (
            <>
              <p>
                People search for &quot;YouTube timestamp&quot; and mean two different things. This page makes chapters: a list of times and
                titles that lives in the description of your own video and splits its progress bar into sections. Every viewer sees them.
              </p>
              <p>
                The{" "}
                <Link href="/timestamp-link-generator" className={LINK}>
                  Timestamp Link Generator
                </Link>{" "}
                does something else. It makes a link to one moment of any video, yours or someone else&apos;s, so the video starts at that time
                when the person you send it to opens it. It doesn&apos;t change the video or its description. If you want to point a friend to
                minute 2:30, use the link generator. If you want your viewers to jump between the parts of your video, use this page.
              </p>
            </>
          ),
        },
        {
          eyebrow: "On YouTube",
          title: "Adding chapters, and automatic chapters",
          content: (
            <>
              <p>
                YouTube&apos;s help page gives these steps for adding your own chapters: sign in to YouTube Studio, choose Content in the left
                menu, click the video, add your list of times and titles to the Description, and click Save. It also says that adding your own
                chapters overrides automatic chapters.
              </p>
              <p>
                Automatic chapters are ones YouTube may add for you. In each video&apos;s settings, under Show more, there&apos;s a box called
                &quot;Allow automatic chapters&quot;, and YouTube says it&apos;s ticked by default for new uploads. Untick it and save to turn
                them off for that video. To turn them off for future uploads, go to Settings, then Upload defaults, then Advanced settings, and
                untick &quot;Allow automatic chapters (when available and eligible)&quot;. YouTube adds that not every video is eligible for
                automatic chapters and not every eligible video gets them.
              </p>
              <p>
                Even a correct list won&apos;t show chapters in every case. YouTube says chapters are switched off for channels with active
                strikes, and for videos that might not suit every viewer.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Limits",
          title: "What this tool can't do",
          content: (
            <ul>
              <li>
                <strong>Take a video link.</strong> It doesn&apos;t fetch videos or transcripts. You copy the transcript from YouTube and paste
                it, the same way the{" "}
                <Link href="/transcript-tools/transcript-extractor" className={LINK}>
                  Transcript Extractor
                </Link>{" "}
                works.
              </li>
              <li>
                <strong>Listen to or watch the video.</strong> It only reads words. A topic change that happens on screen without being said
                won&apos;t be found.
              </li>
              <li>
                <strong>Check every chapter rule.</strong> It doesn&apos;t sort the list or check the 10 second minimum. See the table above.
              </li>
              <li>
                <strong>Promise accurate times.</strong> The tool checks that each time is written correctly, not that it appears in your
                transcript. Compare the list with the video.
              </li>
              <li>
                <strong>Read very long transcripts in full.</strong> Only the first 120,000 characters are sent. For a very long stream, later
                parts may get no chapters.
              </li>
              <li>
                <strong>Add chapters to YouTube for you.</strong> You paste the list into the description yourself.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "How do I add chapters to a YouTube video?",
          a: "Open the video in YouTube Studio, add a list of times and titles to its description, then save. YouTube's rules: the first time is 00:00, there are at least three times in ascending order, and each chapter lasts at least 10 seconds.",
          link: { text: "YouTube's rules", href: CHAPTERS_HELP },
        },
        {
          q: "Where do I get the transcript?",
          a: "On the video page, open the description and click Show transcript. Copy all the lines, times included, and paste them here. YouTube says the transcript is there for videos that have captions.",
        },
        {
          q: "Can I paste a video link instead?",
          a: "No. The tool doesn't fetch anything from YouTube. It works only from the text you paste.",
        },
        {
          q: "Are the chapters accurate?",
          a: "They're AI suggestions. The AI picks topic changes from the words in the transcript and can get a time or a title wrong. Play the video at each time and fix anything that's off before you publish.",
        },
        {
          q: "How many chapters will I get?",
          a: "The AI is asked for 5 to 12. The tool keeps at most 15, plus an Intro line at 0:00 if the AI didn't start at zero. With fewer than three usable chapters you get an error instead.",
        },
        {
          q: "Why are my YouTube chapters not showing?",
          a: "Check the list against YouTube's rules: first time 00:00, at least three times, ascending order, and every chapter at least 10 seconds. YouTube also turns chapters off for channels with active strikes and for videos that might not suit every viewer.",
        },
        {
          q: "How do I turn off automatic chapters?",
          a: "In YouTube Studio, open the video, click Show more, untick Allow automatic chapters and save. For future uploads, untick the same option under Settings, Upload defaults, Advanced settings. Adding your own chapters also overrides automatic ones.",
          link: { text: "YouTube Studio", href: CHAPTERS_HELP },
        },
        {
          q: "Is there a maximum number of chapters?",
          a: "YouTube's help page on chapters doesn't give one. Every chapter needs 10 seconds or more, so a short video only has room for a few.",
        },
        {
          q: "Is this the same as a timestamp link?",
          a: "No. Chapters go in your own video's description. A timestamp link opens any video at one moment. To make one of those, use the Timestamp Link Generator.",
          link: { text: "Timestamp Link Generator", href: "/timestamp-link-generator" },
        },
        {
          q: "Can I use a transcript that isn't in English?",
          a: "You can paste a transcript in any language. We haven't measured how well the AI handles each one, so check the titles with extra care.",
        },
        {
          q: "Do chapters help my video rank?",
          a: "YouTube's help page on chapters doesn't say they affect search or recommendations, so we don't promise that. They do make a long video easier to move around in.",
        },
        {
          q: "Is it free? Is there a limit?",
          a: "It's free and needs no account. Each visitor gets 10 AI generations a day, shared across all our AI tools, and the count starts over at midnight UTC. A run that ends in an AI error still counts.",
        },
        {
          q: "What happens to my transcript?",
          a: "It's sent to Google's Gemini API to write the chapters. We don't store it.",
        },
      ]}
      related={["/transcript-tools/transcript-extractor", "/timestamp-link-generator", "/transcript-tools/transcript-summarizer"]}
    >
      <TimestampGenerator />
    </ToolPage>
  );
}
