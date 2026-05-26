import { NextResponse } from "next/server";
import { runGreenroom, MissingKeyError } from "@/lib/greenroom";

// transformers.js needs the Node runtime, and answers are dynamic.
export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const query = typeof body.query === "string" ? body.query.trim() : "";

    if (!query) {
      return NextResponse.json(
        { error: "Ask a question first." },
        { status: 400 },
      );
    }
    if (query.length > 600) {
      return NextResponse.json(
        { error: "That is a lot. Trim it to the core situation and ask again." },
        { status: 400 },
      );
    }

    const result = await runGreenroom({ query });
    return NextResponse.json(result);
  } catch (err) {
    if (err instanceof MissingKeyError) {
      return NextResponse.json({ error: err.message }, { status: 503 });
    }
    console.error("[/api/ask]", err);
    const message =
      err instanceof Error ? err.message : "Something went wrong on our side.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
