import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Sade bilgi kutusu: sol kenarda marka rengi, gri zemin */
export function InfoNote({ title, children, className }: { title?: string; children: ReactNode; className?: string }) {
  return (
    <div className={cn("rounded-r-2xl border-l-4 border-brand bg-paper px-5 py-4 text-sm leading-relaxed text-dim", className)}>
      {title ? <p className="mb-1 font-display text-[0.95rem] font-semibold text-fg">{title}</p> : null}
      {children}
    </div>
  );
}
