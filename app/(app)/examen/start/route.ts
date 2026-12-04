import { NextResponse, type NextRequest } from "next/server";
import { currentUser } from "@/lib/auth";
import { randomSessionKey } from "@/lib/exam";

/** /examen/start trimite la o variantă aleatoare, de preferat una nedată încă. */
export async function GET(req: NextRequest) {
  const user = await currentUser();
  if (!user) return NextResponse.redirect(new URL("/login", req.url));
  return NextResponse.redirect(new URL(`/examen/${randomSessionKey(user.id, "bio")}`, req.url));
}
