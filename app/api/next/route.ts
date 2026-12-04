import { NextResponse, type NextRequest } from "next/server";
import { currentUser } from "@/lib/auth";
import { bank, toPublic } from "@/lib/bank";
import { subject } from "@/lib/subjects";
import { nextQuestion, type Mode } from "@/lib/practice";

export async function GET(req: NextRequest) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "neautentificat" }, { status: 401 });
  const p = req.nextUrl.searchParams;
  const s = subject(p.get("s"));
  if (!s) return NextResponse.json({ error: "materie necunoscută" }, { status: 400 });
  const mode = (["chapter", "random", "wrong"].includes(p.get("mode") ?? "") ? p.get("mode") : "random") as Mode;
  const chapter = p.get("c");
  if (chapter && !bank(s.id).chapterById.has(chapter)) return NextResponse.json({ error: "capitol necunoscut" }, { status: 400 });
  const recent = (p.get("recent") ?? "").split(",").filter(Boolean).slice(-500);
  const { question, poolSize } = nextQuestion(user.id, s.id, mode, chapter, recent);
  return NextResponse.json({ question: question ? toPublic(question) : null, poolSize });
}
