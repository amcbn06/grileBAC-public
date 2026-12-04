import { NextResponse, type NextRequest } from "next/server";
import { currentUser, sameOrigin } from "@/lib/auth";
import { cardsWithProgress, setCard } from "@/lib/cards";
import { subject } from "@/lib/subjects";

export async function GET(req: NextRequest) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "neautentificat" }, { status: 401 });
  const s = subject(req.nextUrl.searchParams.get("s"));
  if (!s?.cards) return NextResponse.json({ error: "materie fără formule" }, { status: 400 });
  return NextResponse.json({ cards: cardsWithProgress(user.id, s.id) });
}

export async function POST(req: NextRequest) {
  if (!(await sameOrigin())) return NextResponse.json({ error: "origine invalidă" }, { status: 403 });
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "neautentificat" }, { status: 401 });
  const body = (await req.json().catch(() => null)) as { s?: unknown; id?: unknown; known?: unknown } | null;
  const s = subject(typeof body?.s === "string" ? body.s : null);
  if (!s?.cards || typeof body?.id !== "string" || typeof body.known !== "boolean" || !setCard(user.id, s.id, body.id, body.known)) {
    return NextResponse.json({ error: "cerere invalidă" }, { status: 400 });
  }
  return NextResponse.json({ ok: true });
}
