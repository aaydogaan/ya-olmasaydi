import { useRef, useState } from "react";
import { cn } from "@/lib/utils";
import type { ActionResult } from "@/lib/interaction-actions";

type Status = "idle" | "sending" | "done" | "error";

/**
 * Okur formları için ortak durum: gönderiliyor / tamam / hata, ve spam
 * korumasının ihtiyaç duyduğu "form ne zaman açıldı" bilgisi.
 */
export function useFormAction() {
  const startedAt = useRef(Date.now());
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  async function send(fn: (guard: { startedAt: number; website: string }) => Promise<ActionResult>, form?: HTMLFormElement) {
    if (status === "sending") return;
    setStatus("sending");
    setMessage("");
    const website = String(new FormData(form ?? undefined).get("website") ?? "");
    try {
      const res = await fn({ startedAt: startedAt.current, website });
      setStatus(res.ok ? "done" : "error");
      setMessage(res.message ?? "");
      if (res.ok) form?.reset();
    } catch {
      setStatus("error");
      setMessage("Bağlantı kurulamadı. İnternetini kontrol edip tekrar dene.");
    }
  }

  return { status, message, send, sending: status === "sending", reset: () => setStatus("idle") };
}

/** Botların doldurduğu, insanların görmediği tuzak alan */
export function Honeypot() {
  return (
    <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Web siteniz
        <input type="text" name="website" tabIndex={-1} autoComplete="off" defaultValue="" />
      </label>
    </div>
  );
}

export function FormNotice({ status, message, className }: { status: Status; message: string; className?: string }) {
  if (!message || (status !== "done" && status !== "error")) return null;
  return (
    <p
      role={status === "error" ? "alert" : "status"}
      className={cn(
        "rounded-xl border px-4 py-3 text-sm leading-relaxed",
        status === "done"
          ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-800 dark:text-emerald-300"
          : "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300",
        className,
      )}
    >
      {message}
    </p>
  );
}
