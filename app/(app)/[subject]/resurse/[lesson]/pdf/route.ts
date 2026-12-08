import { NextResponse, type NextRequest } from "next/server";
import { currentUser } from "@/lib/auth";
import { lessonPdf } from "@/lib/lessons";
import { subject } from "@/lib/subjects";

/** PDF-ul unei lecții, doar pentru utilizatori autentificați. `?download=1` îl descarcă în loc să-l deschidă. */
export async function GET(req: NextRequest, ctx: { params: Promise<{ subject: string; lesson: string }> }) {
  const p = await ctx.params;
  const s = subject(p.subject);
  if (!s) return new NextResponse(null, { status: 404 });
  // Location relativ: în spatele proxy-ului, req.url are gazda internă
  if (!(await currentUser())) return new NextResponse(null, { status: 307, headers: { Location: "/login" } });
  const pdf = lessonPdf(s.id, p.lesson);
  if (!pdf) return new NextResponse(null, { status: 404 });
  const download = req.nextUrl.searchParams.get("download") === "1";
  return new NextResponse(new Uint8Array(pdf), {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `${download ? "attachment" : "inline"}; filename="${s.id}-${p.lesson}.pdf"`,
      "Cache-Control": "private, max-age=3600",
    },
  });
}
