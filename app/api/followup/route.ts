import { NextResponse } from "next/server";
import { runGreenroom, MissingKeyError } from "@/lib/greenroom";
import type { LandingSignal } from "@/lib/types";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";
export const maxDuration = 60;

const SIGNALS: LandingSignal[] = ["worked", "partly", "not-yet", "not-tried"];

export async function POST(req: Request) {
  try {
    const body = await req.json().catch(() => ({}));
    const query = typeof body.query === "string" ? body.query.trim() : "";
    const priorStep =
      typeof body.priorStep === "string" ? body.priorStep.trim() : "";
    const signal = body.signal as LandingSignal;

    if (!query || !priorStep || !SIGNALS.includes(signal)) {
      return NextResponse.json(
        { error: "Missing the question, the step, or how it landed." },
        { status: 400 },
      );
    }

    const result = await runGreenroom({
      query,
      followup: { priorStep, signal },
    });
    return NextResponse.json(result);
  } catch (err) {
    if (err instanceof MissingKeyError) {
      return NextResponse.json({ error: err.message }, { status: 503 });
    }
    console.error("[/api/followup]", err);
    const message =
      err instanceof Error ? err.message : "Something went wrong on our side.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
