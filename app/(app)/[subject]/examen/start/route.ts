import { NextResponse, type NextRequest } from "next/server";
import { currentUser } from "@/lib/auth";
import { randomSessionKey } from "@/lib/exam";
import { subject } from "@/lib/subjects";

// Location relativ: în spatele proxy-ului de pe Railway, req.url are gazda internă (localhost:PORT).
const to = (path: string) => new NextResponse(null, { status: 307, headers: { Location: path } });

/** /<materie>/examen/start trimite la o variantă aleatoare, de preferat una nedată încă. */
export async function GET(_req: NextRequest, ctx: { params: Promise<{ subject: string }> }) {
  const s = subject((await ctx.params).subject);
  if (!s) return new NextResponse(null, { status: 404 });
  const user = await currentUser();
  if (!user) return to("/login");
  const key = randomSessionKey(user.id, s.id);
  return to(key ? `/${s.id}/examen/${key}` : `/${s.id}/examen`);
}
