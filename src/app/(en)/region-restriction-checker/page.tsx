import Link from "next/link";
import { ToolPage } from "@/components/tool-page";
import { pageMetadata } from "@/lib/seo";
import { getTool } from "@/lib/tools";
import { RegionRestrictionChecker } from "./region-restriction-checker";

const tool = getTool("/region-restriction-checker");

const API_DOCS = "https://developers.google.com/youtube/v3/docs/videos#contentDetails.regionRestriction";
const API_EMBED_DOCS = "https://developers.google.com/youtube/v3/docs/videos#status.embeddable";
const API_LIST_DOCS = "https://developers.google.com/youtube/v3/docs/videos/list";
const COUNTRY_HELP = "https://support.google.com/youtube/answer/92571";
const CLAIMS_HELP = "https://support.google.com/youtube/answer/6013276";
const TERRITORY_HELP = "https://support.google.com/youtube/answer/6303378";
const EMBED_HELP = "https://support.google.com/youtube/answer/171780";

/** What YouTube's API can return for a video and what the result card shows for it. The country lists are made-up samples. */
const RESULT_ROWS: [string, string, string][] = [
  ["No regionRestriction at all", "No region restrictions set", "YouTube has no country list on record for this video."],
  ['"blocked": ["DE", "JP"]', "Blocked in 2 countries: Germany (DE), Japan (JP)", "It won't play in those two countries. It is viewable in every other one."],
  ['"allowed": ["CA", "US"]', "Only viewable in 2 countries: Canada (CA), United States (US)", "It plays in those two countries and is blocked in every other one."],
  ['"blocked": [] (an empty list)', "Blocked in 0 countries", "Viewable in all countries. YouTube's documentation spells this case out."],
  ['"allowed": [] (an empty list)', "Only viewable in 0 countries", "Blocked in all countries. This case is in the documentation too."],
];

export const metadata = pageMetadata({
  title: "YouTube Region Restriction Checker: Blocked Countries",
  description:
    "Find every country where a YouTube video is blocked or allowed, by name, and whether embedding is on. Official YouTube API data. Free, no signup.",
  path: tool.path,
});

export default function Page() {
  return (
    <ToolPage
      tool={tool}
      heading="YouTube Region Restriction Checker"
      intro="Paste a YouTube video link to see the countries where it is blocked, or the only countries where it can be watched, plus whether it can be embedded on other websites."
      updated="December 1, 2026"
      afterTool={
        <p>
          When a video won&apos;t play where you live, YouTube only tells you about your own country. It doesn&apos;t show the full list.
          This tool reads the country list YouTube keeps for the video and names every country on it. It reports the restriction and
          nothing more: it can&apos;t play a blocked video or remove a block.
        </p>
      }
      howTo={[
        <>
          <strong>Paste the video.</strong> A watch link, a youtu.be link, a Shorts, live or embed link, or the 11-character video ID. Links
          from the mobile site and YouTube Music work as well.
        </>,
        <>
          <strong>Press Check regions.</strong> We ask the official YouTube Data API for two things about that video: its region
          restriction and its embedding setting.
        </>,
        <>
          <strong>Read the result.</strong> You get one of three answers: no restrictions, a list of blocked countries, or a list of the
          only countries where the video can be watched. Each country is shown by name with its two-letter code.
        </>,
      ]}
      howToTip="On your phone, open the video in the YouTube app, tap Share, then Copy link, and paste it here. If the video is blocked for you and won't open, copy the link from wherever you found it. The tool only needs the link, not the video."
      resultSection={{
        eyebrow: "The result card",
        title: "What you'll see in the result",
        content: (
          <>
            <p>
              The top of the card shows the video&apos;s thumbnail, title and channel, so you can confirm you checked the right one. Under
              that is the region answer, then the embedding line, then a time stamp for the video&apos;s details.
            </p>
            <p>
              The region answer depends on what YouTube returns. The country lists in this table are samples we made up to show the layout.
              They don&apos;t belong to a real video.
            </p>
            <table>
              <thead>
                <tr>
                  <th scope="col">What YouTube returns</th>
                  <th scope="col">What the card says</th>
                  <th scope="col">What it means</th>
                </tr>
              </thead>
              <tbody>
                {RESULT_ROWS.map(([api, card, means]) => (
                  <tr key={api}>
                    <th scope="row" className="font-normal">
                      <code>{api}</code>
                    </th>
                    <td>{card}</td>
                    <td>{means}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              Countries are sorted by their two-letter code, so Germany (DE) comes before Japan (JP). The names are in English. The last line
              of the card reads &quot;Embedding: allowed on other websites&quot; or says that embedding is turned off. If YouTube returns no value, it reads Unknown.
            </p>
          </>
        ),
      }}
      meaning={
        <>
          <p>
            YouTube stores a region restriction in one of two forms, and the{" "}
            <a href={API_DOCS} target="_blank" rel="noopener noreferrer">
              API documentation
            </a>{" "}
            says a video will have one or the other, not both:
          </p>
          <ul>
            <li>
              <strong>A blocked list.</strong> The video is blocked in the countries listed. If a country is not on the list, the video is
              viewable there.
            </li>
            <li>
              <strong>An allowed list.</strong> The video is viewable only in the countries listed. If a country is not on the list, the
              video is blocked there. A short allowed list is the stricter of the two: a video allowed in 3 countries is blocked in all the
              others.
            </li>
          </ul>
          <p>
            So read the heading on the card before you read the country names. &quot;Blocked in&quot; and &quot;Only viewable in&quot; mean
            opposite things, and seeing your country in the list is bad news in the first case and good news in the second.
          </p>

          <h3>What &quot;No region restrictions set&quot; does and doesn&apos;t mean</h3>
          <p>
            It means YouTube has no country list on record for that video. It is not a promise that the video plays everywhere. YouTube&apos;s
            help page on{" "}
            <a href={COUNTRY_HELP} target="_blank" rel="noopener noreferrer">
              videos that aren&apos;t available in a country
            </a>{" "}
            gives two reasons a video can be missing: the owner made it available only in certain countries, or YouTube blocked it &quot;to
            comply with local laws&quot;. The API documentation doesn&apos;t say whether every block of the second kind appears in the
            country list, so we don&apos;t claim it does. A video can also fail to play for reasons that have nothing to do with countries,
            such as an age restriction, a private setting, or YouTube itself not being reachable on your network.
          </p>

          <h3>The embedding line</h3>
          <p>
            This is a separate setting. It tells you whether the video can be placed in a player on another website. Uploaders can switch it
            off with the Allow embedding option in YouTube Studio. Two things to know when the line says embedding is allowed:
          </p>
          <ul>
            <li>
              The{" "}
              <a href={API_EMBED_DOCS} target="_blank" rel="noopener noreferrer">
                API documentation
              </a>{" "}
              notes that such a video &quot;may still be blocked from playback in embedded players due to platform policies or third-party
              claims (such as Content ID)&quot;.
            </li>
            <li>
              YouTube&apos;s{" "}
              <a href={EMBED_HELP} target="_blank" rel="noopener noreferrer">
                help page on embedding
              </a>{" "}
              says age-restricted videos &quot;can&apos;t be watched on most 3rd party websites&quot;.
            </li>
          </ul>
          <p>
            A region restriction applies to embedded players too, since it is the same video. If you are about to embed one, our{" "}
            <Link href="/embed-code-generator" className="font-medium text-accent-strong underline">
              embed code generator
            </Link>{" "}
            builds the iframe for you.
          </p>
        </>
      }
      extraSection={[
        {
          eyebrow: "Background",
          title: "Who decides where a YouTube video is blocked",
          content: (
            <>
              <p>Three things can put a country block on a video. Each one is described in YouTube&apos;s own help pages.</p>
              <ul>
                <li>
                  <strong>The video&apos;s owner.</strong> A company may hold the rights to a film, a match or a song in some countries only.
                  YouTube lets partners{" "}
                  <a href={TERRITORY_HELP} target="_blank" rel="noopener noreferrer">
                    block a video in specific territories
                  </a>
                  , which it also calls geo-fencing. That page states the feature is only available to partners who use YouTube Studio Content
                  Manager, which larger rights holders such as labels, studios and broadcasters use.
                </li>
                <li>
                  <strong>A copyright claim on someone else&apos;s video.</strong> When an upload matches a work in Content ID, the copyright
                  owner chooses to block, monetize or track it. YouTube&apos;s{" "}
                  <a href={CLAIMS_HELP} target="_blank" rel="noopener noreferrer">
                    page on copyright claims
                  </a>{" "}
                  says these actions &quot;can be geography-specific&quot;, so a video can earn ad money in one country and be blocked in
                  another.
                </li>
                <li>
                  <strong>The law in a country.</strong> YouTube says it &quot;may block specific content to comply with local laws&quot;.
                </li>
              </ul>
              <p>
                The result doesn&apos;t tell you which of the three applies. YouTube&apos;s public data gives the list of countries, not the
                reason behind it or the name of whoever asked for it.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Without a tool",
          title: "How to check a video's blocked countries on YouTube itself",
          content: (
            <>
              <p>
                The YouTube website and app can only answer for the place you are in. Open the video: if it plays, it isn&apos;t blocked for
                you. If YouTube says it isn&apos;t available in your country, it is. Neither result tells you about any other country.
              </p>
              <p>To see the full list without this tool, you can ask YouTube&apos;s API yourself. You need a Google account.</p>
              <ol>
                <li>
                  Open the{" "}
                  <a href={API_LIST_DOCS} target="_blank" rel="noopener noreferrer">
                    videos.list reference page
                  </a>{" "}
                  and find the panel for trying the method in your browser.
                </li>
                <li>
                  Type <code>contentDetails</code> in the <code>part</code> box and the 11-character video ID in the <code>id</code> box.
                </li>
                <li>Run the request and sign in when asked.</li>
                <li>
                  Look for <code>regionRestriction</code> in the response. If it isn&apos;t there, the video has no country list.
                </li>
              </ol>
              <p>
                What comes back is a list of two-letter codes such as DE, JP and BR, with no country names. A long list takes a while to
                decode by hand, which is the job this tool does for you. Need the video ID first? The{" "}
                <Link href="/video-id-extractor" className="font-medium text-accent-strong underline">
                  video ID extractor
                </Link>{" "}
                pulls it out of any link.
              </p>
            </>
          ),
        },
        {
          eyebrow: "For creators",
          title: "If your own video shows a country block",
          content: (
            <>
              <p>
                If you didn&apos;t set the block yourself, the usual place to look is a copyright claim. YouTube&apos;s copyright claims page
                gives these steps for finding one:
              </p>
              <ol>
                <li>Sign in to YouTube Studio and select Content from the left menu.</li>
                <li>Click the filter bar and choose Claims.</li>
                <li>Find the video and hover over Claims in the Restrictions column, then click See details.</li>
              </ol>
              <p>
                The details page shows what was claimed and who claimed it. YouTube lists four ways to respond: leave the claim as it is,
                remove the claimed content, share revenue (for claimed music, if you are in the YouTube Partner Program), or dispute the claim if you think it is wrong. The same page notes that claims
                are different from copyright strikes and usually don&apos;t affect your channel or account.
              </p>
              <p>
                It&apos;s worth checking again after a claim is released or a dispute is settled. We keep each result for up to 12 hours, so
                give it that long before you expect the list to change here.
              </p>
            </>
          ),
        },
        {
          eyebrow: "Know the limits",
          title: "What this tool can't tell you or do",
          content: (
            <ul>
              <li>
                <strong>It can&apos;t unblock anything.</strong> The tool reports the restriction. It doesn&apos;t play videos, and we
                don&apos;t offer ways around a block.
              </li>
              <li>
                <strong>It can&apos;t say why.</strong> You get the countries, not the reason, the rights holder or the date the block
                started.
              </li>
              <li>
                <strong>It can&apos;t test playback from each country.</strong> We read the list YouTube publishes. We don&apos;t try to
                load the video from different places, so a problem that isn&apos;t in that list won&apos;t show up.
              </li>
              <li>
                <strong>Private and deleted videos.</strong> YouTube returns nothing for them, so you&apos;ll see a message that the video
                couldn&apos;t be found.
              </li>
              <li>
                <strong>One video at a time.</strong> A playlist or channel link won&apos;t work. Paste a link to a single video.
              </li>
              <li>
                <strong>Which websites may embed it.</strong> The embedding line is a simple yes or no. Some partners can allow or block
                embedding on particular sites, and that detail isn&apos;t public.
              </li>
              <li>
                <strong>Changes from the last few hours.</strong> Region results are kept for up to 12 hours, so a recent change may not
                show yet. The time under the result belongs to the video&apos;s details, which are cached separately, so the region answer
                can be older than that time.
              </li>
            </ul>
          ),
        },
      ]}
      faq={[
        {
          q: "How can I tell whether a video is blocked in my country?",
          a: "Paste the video's link into the tool above. If the card says \"Blocked in\" and your country is listed, it's blocked for you. If the card says \"Only viewable in\" and your country is missing, it's also blocked for you.",
        },
        {
          q: "Blocked list or allowed list: what's the difference?",
          a: "A blocked list names the countries where the video won't play, and it plays everywhere else. An allowed list names the only countries where it plays, and it's blocked everywhere else. YouTube's API documentation says a video has one kind of list or the other.",
          link: { text: "YouTube's API documentation", href: API_DOCS },
        },
        {
          q: "Why is a YouTube video blocked in some countries?",
          a: "YouTube gives two reasons: the owner has limited the video to certain countries, usually because of licensing rights, or YouTube has blocked it to follow a local law. A copyright claim on a video can also block it in some countries and not others.",
          link: { text: "YouTube gives two reasons", href: COUNTRY_HELP },
        },
        {
          q: "The checker shows no restrictions, but the video won't play for me. Why?",
          a: "\"No region restrictions set\" means YouTube has no country list for the video. It can still be unavailable for another reason: it may be age-restricted, the uploader may have made it private since we last fetched it, or your school, workplace or network may limit YouTube. Our result can also be up to 12 hours old.",
        },
        {
          q: "Can this tool unblock a video or let me watch it?",
          a: "No. It only reports the restriction YouTube has on record. It doesn't play, download or unblock videos.",
        },
        {
          q: "Where does the data come from?",
          a: "From the official YouTube Data API. We read the regionRestriction and embeddable fields for the video and show them as they are. We don't guess, and we don't test playback through servers in other countries.",
        },
        {
          q: "What do the two-letter codes next to each country mean?",
          a: "They're the region codes YouTube uses in its data, such as US for the United States, DE for Germany and JP for Japan. We show the country name first and the code in brackets so you can match it against the raw API response.",
        },
        {
          q: "Does it work for Shorts, live streams and unlisted videos?",
          a: "Yes. Shorts and live stream links work the same way as normal video links. Unlisted videos work if you have the link. Private and deleted videos don't, because YouTube shares no data about them.",
        },
        {
          q: "What does the embedding result mean?",
          a: "It shows whether the uploader lets the video play inside players on other websites. If it's turned off, an embed of that video won't play. If it's allowed, the video can usually be embedded, though YouTube notes that claims, platform policies or an age restriction can still stop playback in an embedded player.",
          link: { text: "YouTube notes", href: API_EMBED_DOCS },
        },
        {
          q: "Can I restrict my own video to certain countries?",
          a: "YouTube's help page on blocking videos in specific territories says the feature is only available to partners who use YouTube Studio Content Manager. Media companies, labels and networks typically have it.",
          link: { text: "blocking videos in specific territories", href: TERRITORY_HELP },
        },
        {
          q: "My own video is blocked in some countries. What can I do?",
          a: "Check for a copyright claim. In YouTube Studio, open Content, filter by Claims and open the details for the video. YouTube lets you leave the claim, remove the claimed content, share revenue or dispute it.",
          link: { text: "copyright claim", href: CLAIMS_HELP },
        },
        {
          q: "How current is the result?",
          a: "We keep each video's region result for up to 12 hours to save API quota, so it can be up to 12 hours old even when the time under the result looks newer. Rights holders can change a restriction at any time, so check again before you rely on an old result.",
        },
        {
          q: "Why isn't the tool showing a result?",
          a: "Usually the link isn't for a single video. Playlist and channel links won't work, and links from other sites are rejected. If the link is right and you still see a message that the video couldn't be found, it's private or deleted.",
        },
        {
          q: "Is it free? Is there a limit?",
          a: "It's free and you don't need an account. To keep the tool fast for everyone, each visitor can run 30 lookups an hour across our tools.",
        },
      ]}
      related={["/video-analyzer", "/embed-code-generator", "/video-upload-date-checker"]}
    >
      <RegionRestrictionChecker />
    </ToolPage>
  );
}
