import { NextResponse, type NextRequest } from "next/server";
import { currentUser, sameOrigin } from "@/lib/auth";
import { bank } from "@/lib/bank";
import { subject } from "@/lib/subjects";
import { grade } from "@/lib/exam";

export async function POST(req: NextRequest) {
  if (!(await sameOrigin())) return NextResponse.json({ error: "origine invalidă" }, { status: 403 });
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "neautentificat" }, { status: 401 });
  const body = (await req.json().catch(() => null)) as { s?: unknown; key?: unknown; answers?: unknown; seconds?: unknown } | null;
  const subj = subject(typeof body?.s === "string" ? body.s : null);
  const s = subj ? bank(subj.id).sessions.find((x) => x.key === body?.key) : undefined;
  if (!subj || !s || typeof body?.answers !== "object" || body.answers === null) {
    return NextResponse.json({ error: "date incomplete" }, { status: 400 });
  }
  const seconds = typeof body.seconds === "number" && Number.isFinite(body.seconds) ? Math.min(body.seconds, 24 * 3600) : 0;
  return NextResponse.json(grade(user.id, subj.id, s, body.answers as Record<string, unknown>, seconds));
}
