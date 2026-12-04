import { NextResponse, type NextRequest } from "next/server";
import { currentUser } from "@/lib/auth";
import { randomSessionKey } from "@/lib/exam";
import { subject } from "@/lib/subjects";

/** /<materie>/examen/start trimite la o variantă aleatoare, de preferat una nedată încă. */
export async function GET(req: NextRequest, ctx: { params: Promise<{ subject: string }> }) {
  const s = subject((await ctx.params).subject);
  if (!s) return new NextResponse(null, { status: 404 });
  const user = await currentUser();
  if (!user) return NextResponse.redirect(new URL("/login", req.url));
  return NextResponse.redirect(new URL(`/${s.id}/examen/${randomSessionKey(user.id, s.id)}`, req.url));
}
