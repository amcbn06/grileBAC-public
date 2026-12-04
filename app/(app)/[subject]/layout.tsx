import { requireSubject } from "@/lib/subjects";
import { RememberSubject } from "@/components/RememberSubject";

export default async function SubjectLayout({ children, params }: { children: React.ReactNode; params: Promise<{ subject: string }> }) {
  const s = requireSubject((await params).subject);
  return (
    <>
      <RememberSubject id={s.id} />
      {children}
    </>
  );
}
