import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  Bold,
  Code2,
  Heading2,
  Heading3,
  Image as ImageIcon,
  Italic,
  Link as LinkIcon,
  List,
  ListOrdered,
  Loader2,
  Pilcrow,
  Quote,
  Redo2,
  Undo2,
} from "lucide-react";
import { adminUploadImageAction } from "@/lib/admin-actions";
import { cn } from "@/lib/utils";
import { adminInput, adminLabel, btnPrimary, btnSecondary } from "./AdminLayout";

interface RichEditorProps {
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
}

function ToolButton({
  onClick,
  title,
  active,
  children,
}: {
  onClick: () => void;
  title: string;
  active?: boolean;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      onMouseDown={(e) => e.preventDefault()} // seçimi kaybetme
      onClick={onClick}
      title={title}
      aria-label={title}
      className={cn(
        "flex h-8 min-w-8 items-center justify-center rounded-md px-1.5 text-stone-500 transition hover:bg-stone-100 hover:text-stone-900",
        active && "bg-stone-900 text-white hover:bg-stone-800 hover:text-white",
      )}
    >
      {children}
    </button>
  );
}

const Divider = () => <span className="mx-1 h-5 w-px bg-stone-200" aria-hidden />;

/** Dosyayı base64'e çevirip R2'ye yükler, CDN adresini döner */
export async function uploadImageFile(file: File, maxWidth = 1600): Promise<string> {
  const base64 = await new Promise<string>((resolve, reject) => {
    const r = new FileReader();
    r.onload = () => resolve(r.result as string);
    r.onerror = () => reject(new Error("Dosya okunamadı"));
    r.readAsDataURL(file);
  });
  const res = await adminUploadImageAction({ data: { base64, fileName: file.name, maxWidth } });
  if (!res.url) throw new Error("Yükleme başarısız");
  return res.url;
}

export function RichEditor({ value, onChange, placeholder = "Yazmaya başlayın…" }: RichEditorProps) {
  const editorRef = useRef<HTMLDivElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const savedRange = useRef<Range | null>(null);
  const [codeView, setCodeView] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [linkOpen, setLinkOpen] = useState(false);
  const [linkUrl, setLinkUrl] = useState("");
  const [linkText, setLinkText] = useState("");

  // Dışarıdan gelen değeri sadece farklıysa DOM'a yaz (imleç zıplamasın)
  useEffect(() => {
    const el = editorRef.current;
    if (el && !codeView && el.innerHTML !== value) el.innerHTML = value || "";
  }, [value, codeView]);

  const emit = () => editorRef.current && onChange(editorRef.current.innerHTML);

  const exec = (cmd: string, arg?: string) => {
    editorRef.current?.focus();
    document.execCommand(cmd, false, arg);
    emit();
  };

  function saveSelection() {
    const sel = window.getSelection();
    if (sel && sel.rangeCount > 0 && editorRef.current?.contains(sel.anchorNode)) {
      savedRange.current = sel.getRangeAt(0).cloneRange();
    }
  }

  function restoreSelection() {
    const sel = window.getSelection();
    if (sel && savedRange.current) {
      sel.removeAllRanges();
      sel.addRange(savedRange.current);
    }
  }

  function openLink() {
    saveSelection();
    setLinkText(window.getSelection()?.toString() ?? "");
    setLinkUrl("");
    setLinkOpen(true);
  }

  function applyLink() {
    setLinkOpen(false);
    let url = linkUrl.trim();
    if (!url) return;
    // Site içi linkler göreli kalsın: /ya-ay-olmasaydi
    url = url.replace(/^https?:\/\/(www\.)?yaolmasaydi\.com(?=\/)/, "");
    if (!url.startsWith("/") && !/^(https?:|mailto:)/.test(url)) url = `https://${url}`;
    const external = /^https?:/.test(url);
    restoreSelection();
    const sel = window.getSelection();
    const hasSelection = sel && !sel.isCollapsed;
    if (hasSelection) {
      exec("createLink", url);
      if (external) {
        editorRef.current?.querySelectorAll(`a[href="${CSS.escape(url)}"]`).forEach((a) => {
          a.setAttribute("target", "_blank");
          a.setAttribute("rel", "noopener");
        });
        emit();
      }
    } else {
      const text = (linkText || url).replace(/</g, "&lt;");
      exec(
        "insertHTML",
        `<a href="${url}"${external ? ' target="_blank" rel="noopener"' : ""}>${text}</a>`,
      );
    }
  }

  async function onPickImage(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    saveSelection();
    setUploading(true);
    try {
      const url = await uploadImageFile(file);
      const alt = file.name.replace(/\.[^.]+$/, "").replace(/[-_]+/g, " ");
      const html = `<figure><img src="${url}" alt="${alt}" loading="lazy" /></figure><p><br></p>`;
      if (codeView) {
        onChange(`${value}\n${html}`);
      } else {
        restoreSelection();
        exec("insertHTML", html);
      }
    } catch (err) {
      alert(`Görsel yüklenemedi: ${err instanceof Error ? err.message : "bilinmeyen hata"}`);
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  const words = value.replace(/<[^>]*>/g, " ").trim().split(/\s+/).filter(Boolean).length;

  return (
    <div className="overflow-hidden rounded-xl border border-stone-200 bg-white">
      {/* Araç çubuğu: kaydırılınca üstte kalır */}
      <div className="sticky top-[113px] z-10 flex flex-wrap items-center gap-0.5 border-b border-stone-100 bg-white/95 px-2 py-1.5 backdrop-blur lg:top-[57px]">
        {!codeView ? (
          <>
            <ToolButton onClick={() => exec("undo")} title="Geri al (Ctrl+Z)">
              <Undo2 className="size-4" />
            </ToolButton>
            <ToolButton onClick={() => exec("redo")} title="Yinele (Ctrl+Y)">
              <Redo2 className="size-4" />
            </ToolButton>
            <Divider />
            <ToolButton onClick={() => exec("formatBlock", "<p>")} title="Paragraf">
              <Pilcrow className="size-4" />
            </ToolButton>
            <ToolButton onClick={() => exec("formatBlock", "<h2>")} title="Ara başlık (H2)">
              <Heading2 className="size-4" />
            </ToolButton>
            <ToolButton onClick={() => exec("formatBlock", "<h3>")} title="Alt başlık (H3)">
              <Heading3 className="size-4" />
            </ToolButton>
            <Divider />
            <ToolButton onClick={() => exec("bold")} title="Kalın (Ctrl+B)">
              <Bold className="size-4" />
            </ToolButton>
            <ToolButton onClick={() => exec("italic")} title="İtalik (Ctrl+I)">
              <Italic className="size-4" />
            </ToolButton>
            <ToolButton onClick={openLink} title="Bağlantı ekle">
              <LinkIcon className="size-4" />
            </ToolButton>
            <Divider />
            <ToolButton onClick={() => exec("insertUnorderedList")} title="Madde listesi">
              <List className="size-4" />
            </ToolButton>
            <ToolButton onClick={() => exec("insertOrderedList")} title="Numaralı liste">
              <ListOrdered className="size-4" />
            </ToolButton>
            <ToolButton onClick={() => exec("formatBlock", "<blockquote>")} title="Alıntı">
              <Quote className="size-4" />
            </ToolButton>
            <Divider />
          </>
        ) : null}
        <ToolButton onClick={() => fileRef.current?.click()} title="Görsel ekle">
          {uploading ? <Loader2 className="size-4 animate-spin" /> : <ImageIcon className="size-4" />}
        </ToolButton>
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={onPickImage} />
        <div className="ml-auto">
          <ToolButton onClick={() => setCodeView((v) => !v)} title={codeView ? "Düzenleyiciye dön" : "HTML kodu"} active={codeView}>
            <Code2 className="size-4" />
          </ToolButton>
        </div>
      </div>

      {codeView ? (
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          spellCheck={false}
          className="block min-h-[520px] w-full resize-y bg-stone-50 p-5 font-mono text-[13px] leading-relaxed text-stone-800 outline-none"
        />
      ) : (
        <div
          ref={editorRef}
          contentEditable
          suppressContentEditableWarning
          onInput={emit}
          onBlur={saveSelection}
          data-placeholder={placeholder}
          className="admin-editor prose-yo min-h-[520px] px-6 py-6 md:px-10"
        />
      )}

      <div className="flex items-center justify-between border-t border-stone-100 px-4 py-2 text-xs text-stone-400">
        <span>
          {words} kelime · yaklaşık {Math.max(1, Math.round(words / 180))} dk okuma
        </span>
        {uploading ? <span>Görsel yükleniyor…</span> : null}
      </div>

      {linkOpen ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 p-4"
          role="dialog"
          aria-modal="true"
          onMouseDown={(e) => e.target === e.currentTarget && setLinkOpen(false)}
        >
          <form
            className="w-full max-w-md rounded-xl bg-white p-6 shadow-xl"
            onSubmit={(e) => {
              e.preventDefault();
              applyLink();
            }}
          >
            <h3 className="font-display text-lg font-semibold">Bağlantı ekle</h3>
            <div className="mt-4 space-y-3">
              <div>
                <label className={adminLabel} htmlFor="link-url">
                  Adres
                </label>
                <input
                  id="link-url"
                  autoFocus
                  value={linkUrl}
                  onChange={(e) => setLinkUrl(e.target.value)}
                  placeholder="/ya-ay-olmasaydi veya https://…"
                  className={adminInput}
                />
                <p className="mt-1 text-xs text-stone-400">Site içi yazılar için sadece /yazi-adresi yazın.</p>
              </div>
              {!savedRange.current || savedRange.current.collapsed ? (
                <div>
                  <label className={adminLabel} htmlFor="link-text">
                    Görünen metin
                  </label>
                  <input
                    id="link-text"
                    value={linkText}
                    onChange={(e) => setLinkText(e.target.value)}
                    className={adminInput}
                  />
                </div>
              ) : null}
            </div>
            <div className="mt-6 flex justify-end gap-2">
              <button type="button" onClick={() => setLinkOpen(false)} className={btnSecondary}>
                Vazgeç
              </button>
              <button type="submit" className={btnPrimary}>
                Ekle
              </button>
            </div>
          </form>
        </div>
      ) : null}
    </div>
  );
}
