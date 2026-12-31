import { readFile } from "node:fs/promises";
import path from "node:path";

export const dynamic = "force-dynamic";
export const runtime = "nodejs";

const audioPath = path.join(process.cwd(), "src", "assett", "audio.mp3");

const audioHeaders = {
  "Accept-Ranges": "bytes",
  "Cache-Control": "public, max-age=3600",
  "Content-Type": "audio/mpeg",
};

function invalidRange(size: number) {
  return new Response(null, {
    status: 416,
    headers: { "Accept-Ranges": "bytes", "Content-Range": `bytes */${size}` },
  });
}

export async function GET(request: Request) {
  const audio = await readFile(audioPath);
  const size = audio.byteLength;
  const range = request.headers.get("range");

  if (!range) {
    return new Response(Uint8Array.from(audio), {
      headers: { ...audioHeaders, "Content-Length": String(size) },
    });
  }

  const match = /^bytes=(\d*)-(\d*)$/.exec(range);
  if (!match || (!match[1] && !match[2])) return invalidRange(size);

  const start =
    match[1] === "" ? Math.max(size - Number(match[2]), 0) : Number(match[1]);
  const end =
    match[1] === ""
      ? size - 1
      : match[2] === ""
        ? size - 1
        : Number(match[2]);

  if (
    !Number.isSafeInteger(start) ||
    !Number.isSafeInteger(end) ||
    start < 0 ||
    start >= size ||
    end < start
  ) {
    return invalidRange(size);
  }

  const lastByte = Math.min(end, size - 1);
  return new Response(
    Uint8Array.from(audio.subarray(start, lastByte + 1)),
    {
      status: 206,
      headers: {
        ...audioHeaders,
        "Content-Length": String(lastByte - start + 1),
        "Content-Range": `bytes ${start}-${lastByte}/${size}`,
      },
    },
  );
}
