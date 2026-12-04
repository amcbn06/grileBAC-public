"use client";
import { useEffect } from "react";

/** Ține minte ultima materie în cookie-ul `materie`, ca „/” să ducă direct la ea. */
export function RememberSubject({ id }: { id: string }) {
  useEffect(() => {
    document.cookie = `materie=${id}; path=/; max-age=${365 * 86400}; samesite=lax`;
  }, [id]);
  return null;
}
