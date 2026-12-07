import { useState } from "react";

/**
 * Yazının hikâye boyutundaki (1080x1920) görselini paylaşır. Telefonda
 * paylaşım menüsü açılır (Instagram, WhatsApp...), desteklenmiyorsa görsel indirilir.
 */
export function StoryShareButton({ slug, title }: { slug: string; title: string }) {
  const [busy, setBusy] = useState(false);
  const src = `/kart/${slug}?bicim=hikaye`;
  const fileName = `ya-olmasaydi-${slug}-hikaye.jpg`;

  async function share() {
    if (busy) return;
    setBusy(true);
    try {
      const blob = await fetch(src).then((r) => {
        if (!r.ok) throw new Error(String(r.status));
        return r.blob();
      });
      const file = new File([blob], fileName, { type: "image/jpeg" });
      if (navigator.canShare?.({ files: [file] })) {
        await navigator.share({ files: [file], title, text: `${title} | yaolmasaydi.com/${slug}` });
      } else {
        const a = document.createElement("a");
        a.href = URL.createObjectURL(blob);
        a.download = fileName;
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 2000);
      }
    } catch (err) {
      // Kullanıcı paylaşım menüsünü kapattıysa hata sayma
      if (!(err instanceof DOMException && err.name === "AbortError")) window.open(src, "_blank", "noopener");
    } finally {
      setBusy(false);
    }
  }

  return (
    <button
      type="button"
      onClick={share}
      disabled={busy}
      className="inline-flex items-center gap-2 rounded-full border border-line bg-bg px-4 py-2 text-sm font-medium text-fg transition-colors hover:border-fg disabled:opacity-60"
    >
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true" className="size-4">
        <rect x="6" y="2.5" width="12" height="19" rx="3" />
        <path d="M12 7.5v6M9.5 10 12 7.5 14.5 10" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {busy ? "Hazırlanıyor..." : "Hikâyende paylaş"}
    </button>
  );
}
