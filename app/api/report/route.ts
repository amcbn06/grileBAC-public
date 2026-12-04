import { NextResponse, type NextRequest } from "next/server";
import { currentUser, sameOrigin } from "@/lib/auth";
import { questionById } from "@/lib/bank";
import { addReport } from "@/lib/practice";

export async function POST(req: NextRequest) {
  if (!(await sameOrigin())) return NextResponse.json({ error: "origine invalidă" }, { status: 403 });
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "neautentificat" }, { status: 401 });
  const body = (await req.json().catch(() => null)) as { id?: unknown; text?: unknown } | null;
  const id = typeof body?.id === "string" ? body.id : "";
  const text = typeof body?.text === "string" ? body.text.trim().slice(0, 2000) : "";
  const q = questionById(id);
  if (!q || !text) return NextResponse.json({ error: "date incomplete" }, { status: 400 });
  addReport(user.id, q, text);
  return NextResponse.json({ ok: true });
}
