import { NextResponse, type NextRequest } from "next/server";
import { currentUser, sameOrigin } from "@/lib/auth";
import { resetCards } from "@/lib/cards";
import { subject } from "@/lib/subjects";

export async function POST(req: NextRequest) {
  if (!(await sameOrigin())) return NextResponse.json({ error: "origine invalidă" }, { status: 403 });
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "neautentificat" }, { status: 401 });
  const body = (await req.json().catch(() => null)) as { s?: unknown } | null;
  const s = subject(typeof body?.s === "string" ? body.s : null);
  if (!s?.cards) return NextResponse.json({ error: "materie fără formule" }, { status: 400 });
  resetCards(user.id, s.id);
  return NextResponse.json({ ok: true });
}
