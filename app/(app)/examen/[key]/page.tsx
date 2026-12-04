import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { paper } from "@/lib/exam";
import { Exam } from "./Exam";

export default async function ExamPage({ params }: { params: Promise<{ key: string }> }) {
  await requireUser();
  const p = paper("bio", (await params).key);
  if (!p) notFound();
  return <Exam key={p.key} paper={p} />;
}
