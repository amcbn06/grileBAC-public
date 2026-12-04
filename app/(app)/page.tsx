import { redirect } from "next/navigation";
import { cookies } from "next/headers";
import { subject } from "@/lib/subjects";

/** „/” trimite la ultima materie folosită (cookie-ul `materie`), altfel la alegerea materiei. */
export default async function Root() {
  const last = subject((await cookies()).get("materie")?.value);
  redirect(last ? `/${last.id}` : "/materii");
}
