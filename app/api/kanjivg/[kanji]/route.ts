import { NextResponse } from "next/server";

function toKanjivgCode(kanji: string): string | null {
  const char = Array.from(String(kanji || ""))[0];
  if (!char) return null;

  const codePoint = char.codePointAt(0);
  if (!codePoint) return null;

  return codePoint.toString(16).padStart(5, "0");
}

function sanitizeKanjivgSvg(svg: string): string {
  return String(svg || "")
    .replace(/<\?xml[\s\S]*?\?>/gi, "")
    .replace(/<!DOCTYPE[\s\S]*?>/gi, "")
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/gi, "$1")
    .replace(/\]\>/g, "")
    .trim();
}

export async function GET(
  _request: Request,
  { params }: { params: { kanji: string } },
) {
  const code = toKanjivgCode(params.kanji);

  if (!code) {
    return NextResponse.json({ error: "Invalid kanji" }, { status: 400 });
  }

  const upstream = `https://raw.githubusercontent.com/KanjiVG/kanjivg/master/kanji/${code}.svg`;
  const response = await fetch(upstream, {
    headers: {
      Accept: "image/svg+xml",
    },
  });

  if (!response.ok) {
    return NextResponse.json(
      { error: "KanjiVG file not found" },
      { status: response.status },
    );
  }

  const svg = sanitizeKanjivgSvg(await response.text());

  return new NextResponse(svg, {
    status: 200,
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, stale-while-revalidate=604800",
    },
  });
}
