import { notFound } from "next/navigation";
import { requireUser } from "@/lib/auth";
import { paper } from "@/lib/exam";
import { requireSubject } from "@/lib/subjects";
import { Exam } from "./Exam";

export default async function ExamPage({ params }: { params: Promise<{ subject: string; key: string }> }) {
  await requireUser();
  const { subject, key } = await params;
  const p = paper(requireSubject(subject).id, key);
  if (!p) notFound();
  return <Exam key={p.key} paper={p} />;
}
