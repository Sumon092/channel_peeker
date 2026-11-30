import { readYouTubeInput } from "@/lib/api";
import { AppError, errorResponse } from "@/lib/errors";
import { enforceRateLimit } from "@/lib/rate-limit";
import { getVideoDates } from "@/lib/youtube/videos";

export async function POST(req: Request) {
  try {
    const input = await readYouTubeInput(req, "video");
    if (input.kind !== "video") throw new AppError("invalid_input", "Paste a link to a single video.");
    await enforceRateLimit(req, "tool");

    const { data: video, fetchedAt } = await getVideoDates(input.id, "video-upload-date-checker");
    if (!video) throw new AppError("not_found", "We couldn't find that video. It may be private or deleted.");
    return Response.json({ video, fetchedAt });
  } catch (err) {
    return errorResponse(err);
  }
}
