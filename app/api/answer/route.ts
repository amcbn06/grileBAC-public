import { NextResponse, type NextRequest } from "next/server";
import { currentUser, sameOrigin } from "@/lib/auth";
import { questionById } from "@/lib/bank";
import { submitAnswer } from "@/lib/practice";

export async function POST(req: NextRequest) {
  if (!(await sameOrigin())) return NextResponse.json({ error: "origine invalidă" }, { status: 403 });
  const user = await currentUser();
  if (!user) return NextResponse.json({ error: "neautentificat" }, { status: 401 });
  const body = (await req.json().catch(() => null)) as { id?: unknown; choice?: unknown } | null;
  // materia vine din întrebare (id-urile sunt unice între materii)
  const q = typeof body?.id === "string" ? questionById(body.id) : undefined;
  if (!q) return NextResponse.json({ error: "întrebare necunoscută" }, { status: 400 });
  const choice = body!.choice;
  const valid =
    q.type === "truefalse"
      ? typeof choice === "boolean"
      : Number.isInteger(choice) && (choice as number) >= 0 && (choice as number) < (q.options?.length ?? 0);
  if (!valid) return NextResponse.json({ error: "răspuns invalid" }, { status: 400 });
  return NextResponse.json(submitAnswer(user.id, q, choice as number | boolean));
}
