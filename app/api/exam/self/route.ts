import { NextResponse, type NextRequest } from "next/server";
import { currentUser, sameOrigin } from "@/lib/auth";
import { setSelfPoints } from "@/lib/exam";

export async function POST(req: NextRequest) {
  if (!(await sameOrigin())) return NextResponse.json({ error: "origine invalidă" }, { status: 403 });
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "neautentificat" }, { status: 401 });
  const body = (await req.json().catch(() => null)) as { examId?: unknown; points?: unknown } | null;
  if (!Number.isInteger(body?.examId) || !Number.isInteger(body?.points)) {
    return NextResponse.json({ error: "date incomplete" }, { status: 400 });
  }
  const ok = setSelfPoints(user.id, body!.examId as number, body!.points as number);
  return ok ? NextResponse.json({ ok: true }) : NextResponse.json({ error: "examen necunoscut" }, { status: 404 });
}
