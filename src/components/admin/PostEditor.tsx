import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Link, useBlocker, useRouter } from "@tanstack/react-router";
import { ArrowLeft, ExternalLink, ImagePlus, Loader2, X } from "lucide-react";
import { toast } from "sonner";
import { adminSavePostAction } from "@/lib/admin-actions";
import { cn, coverUrl } from "@/lib/utils";
import { StatusBadge, adminInput, adminLabel, btnPrimary, btnSecondary } from "./AdminLayout";
import { RichEditor, uploadImageFile } from "./RichEditor";
import { SeoPreview } from "./SeoPreview";

export type EditorPost = {
  id?: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  cover_image: string | null;
  category_id: string | null;
  author_id: string | null;
  tags: string[];
  seo_title: string | null;
  seo_description: string | null;
  seo_focus_keyword: string | null;
  is_published: boolean;
};

type Option = { id: string; name: string };

export function slugify(text: string) {
  const map: Record<string, string> = { ç: "c", ğ: "g", ı: "i", İ: "i", ö: "o", ş: "s", ü: "u", â: "a", î: "i", û: "u" };
  return text
    .toLocaleLowerCase("tr")
    .replace(/[çğıİöşüâîû]/g, (c) => map[c] ?? c)
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");
}

function Card({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="rounded-xl border border-stone-200 bg-white p-4">
      <h2 className="mb-3 text-sm font-semibold text-stone-900">{title}</h2>
      {children}
    </section>
  );
}

export function PostEditor({
  initial,
  categories,
  authors,
}: {
  initial: EditorPost | null;
  categories: Option[];
  authors: Option[];
}) {
  const router = useRouter();
  const isNew = !initial?.id;
  const original = useRef(initial);

  const [title, setTitle] = useState(initial?.title ?? "");
  const [slug, setSlug] = useState(initial?.slug ?? "");
  const [slugTouched, setSlugTouched] = useState(!isNew);
  const [excerpt, setExcerpt] = useState(initial?.excerpt ?? "");
  const [content, setContent] = useState(initial?.content ?? "");
  const [cover, setCover] = useState<string | null>(initial?.cover_image ?? null);
  const [categoryId, setCategoryId] = useState(initial?.category_id ?? categories[0]?.id ?? "");
  const [authorId, setAuthorId] = useState(initial?.author_id ?? authors[0]?.id ?? "");
  const [tags, setTags] = useState((initial?.tags ?? []).join(", "));
  const [seoTitle, setSeoTitle] = useState(initial?.seo_title ?? "");
  const [seoDesc, setSeoDesc] = useState(initial?.seo_description ?? "");
  const [keyword, setKeyword] = useState(initial?.seo_focus_keyword ?? "");
  const [published, setPublished] = useState(initial?.is_published ?? false);

  const [saving, setSaving] = useState<"draft" | "publish" | null>(null);
  const [uploadingCover, setUploadingCover] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [dirty, setDirty] = useState(false);
  const dirtyRef = useRef(false);
  dirtyRef.current = dirty;

  // İlk render dışındaki her değişiklik "kaydedilmemiş" sayılır
  const firstRender = useRef(true);
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    setDirty(true);
  }, [title, slug, excerpt, content, cover, categoryId, authorId, tags, seoTitle, seoDesc, keyword]);

  // Kaydedilmemiş değişiklikle sayfadan çıkarken uyar
  useBlocker({
    shouldBlockFn: () =>
      dirtyRef.current && !window.confirm("Kaydedilmemiş değişiklikler var. Çıkmak istiyor musunuz?"),
    enableBeforeUnload: () => dirtyRef.current,
  });

  function onTitle(v: string) {
    setTitle(v);
    if (!slugTouched) setSlug(slugify(v));
  }

  const slugChangedOnLive =
    !isNew && original.current?.is_published && original.current.slug !== slug;

  const save = useCallback(
    async (publish: boolean) => {
      if (!title.trim()) return setError("Başlık boş olamaz.");
      if (!slug.trim()) return setError("Yazı adresi boş olamaz.");
      setError(null);
      setSaving(publish ? "publish" : "draft");
      try {
        const res = await adminSavePostAction({
          data: {
            id: initial?.id,
            title: title.trim(),
            slug,
            excerpt: excerpt.trim(),
            content,
            cover_image: cover,
            category_id: categoryId,
            author_id: authorId,
            tags: tags.split(",").map((t) => t.trim()).filter(Boolean),
            seo_title: seoTitle.trim(),
            seo_description: seoDesc.trim(),
            seo_focus_keyword: keyword.trim(),
            is_published: publish,
          },
        });
        setDirty(false);
        dirtyRef.current = false;
        setPublished(publish);
        original.current = { ...(original.current as EditorPost), slug: res.slug, is_published: publish };
        if (res.slug !== slug) setSlug(res.slug);
        toast.success(publish ? (isNew || !initial?.is_published ? "Yayınlandı" : "Güncellendi") : "Taslak kaydedildi");
        if (isNew) {
          // Sonraki kaydetmeler yeni kayıt açmasın, aynı yazıyı güncellesin
          setTimeout(() => router.navigate({ to: `/admin/duzenle/${res.id}` as never, replace: true }), 0);
        }
      } catch (e) {
        setError(e instanceof Error ? e.message : "Kaydedilemedi.");
      } finally {
        setSaving(null);
      }
    },
    [title, slug, excerpt, content, cover, categoryId, authorId, tags, seoTitle, seoDesc, keyword, initial, isNew, router],
  );

  // Ctrl/Cmd + S → mevcut durumu koruyarak kaydet
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "s") {
        e.preventDefault();
        if (!saving) save(published);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [save, saving, published]);

  async function onCover(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    e.target.value = "";
    if (!file) return;
    setUploadingCover(true);
    try {
      setCover(await uploadImageFile(file, 1920));
    } catch (err) {
      toast.error(`Görsel yüklenemedi: ${err instanceof Error ? err.message : ""}`);
    } finally {
      setUploadingCover(false);
    }
  }

  const coverSrc = useMemo(() => coverUrl(cover), [cover]);

  return (
    <>
      {/* Üst eylem çubuğu */}
      <div className="sticky top-14 z-20 border-b border-stone-200 bg-white/95 backdrop-blur lg:top-0">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-3 px-4 sm:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              to={"/admin" as never}
              aria-label="Yazılara dön"
              className="rounded-md p-1.5 text-stone-500 hover:bg-stone-100 hover:text-stone-900"
            >
              <ArrowLeft className="size-4" />
            </Link>
            <StatusBadge published={published} />
            <span className="hidden truncate text-sm text-stone-400 sm:inline">
              {dirty ? "Kaydedilmemiş değişiklikler" : isNew ? "Yeni yazı" : "Tüm değişiklikler kaydedildi"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            {published && !isNew ? (
              <a
                href={`/${original.current?.slug ?? slug}`}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(btnSecondary, "hidden px-3 sm:inline-flex")}
              >
                <ExternalLink className="size-4" />
                Görüntüle
              </a>
            ) : null}
            <button type="button" onClick={() => save(false)} disabled={!!saving} className={btnSecondary}>
              {saving === "draft" ? <Loader2 className="size-4 animate-spin" /> : null}
              {published ? "Taslağa al" : "Taslak kaydet"}
            </button>
            <button type="button" onClick={() => save(true)} disabled={!!saving} className={btnPrimary}>
              {saving === "publish" ? <Loader2 className="size-4 animate-spin" /> : null}
              {published ? "Güncelle" : "Yayınla"}
            </button>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:px-8 xl:grid-cols-[minmax(0,1fr)_320px]">
        {/* Ana alan */}
        <div className="min-w-0 space-y-4">
          {error ? (
            <div role="alert" className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
              {error}
            </div>
          ) : null}

          <textarea
            value={title}
            onChange={(e) => onTitle(e.target.value.replace(/\n/g, " "))}
            placeholder="Ya … olmasaydı?"
            rows={1}
            aria-label="Başlık"
            className="field-sizing-content block w-full resize-none bg-transparent font-display text-3xl leading-tight font-semibold tracking-tight text-stone-900 outline-none placeholder:text-stone-300 md:text-[2.4rem]"
          />

          <div>
            <div className="flex items-center rounded-lg border border-stone-200 bg-white text-sm focus-within:border-stone-400 focus-within:ring-4 focus-within:ring-stone-100">
              <span className="pl-3 text-stone-400 select-none">yaolmasaydi.com/</span>
              <input
                value={slug}
                onChange={(e) => {
                  setSlug(slugify(e.target.value));
                  setSlugTouched(true);
                }}
                aria-label="Yazı adresi"
                placeholder="yazi-adresi"
                className="min-w-0 flex-1 bg-transparent py-2 pr-3 text-stone-900 outline-none"
              />
            </div>
            {slugChangedOnLive ? (
              <p className="mt-1.5 text-xs text-amber-700">
                Yayındaki yazının adresini değiştiriyorsunuz. Eski adrese gelen ziyaretçiler ve Google bağlantıları 404 alır.
              </p>
            ) : null}
          </div>

          <RichEditor value={content} onChange={setContent} placeholder="Senaryoyu yazmaya başlayın…" />
        </div>

        {/* Yan panel */}
        <aside className="grid gap-4 sm:grid-cols-2 xl:block xl:space-y-4">
          <Card title="Kapak görseli">
            {coverSrc ? (
              <div className="group relative overflow-hidden rounded-lg bg-stone-100">
                <img src={coverSrc} alt="" className="aspect-video w-full object-cover" />
                <button
                  type="button"
                  onClick={() => setCover(null)}
                  aria-label="Kapak görselini kaldır"
                  className="absolute top-2 right-2 rounded-full bg-white/90 p-1.5 text-stone-700 shadow-sm hover:bg-white"
                >
                  <X className="size-3.5" />
                </button>
              </div>
            ) : (
              <label className="flex aspect-video cursor-pointer flex-col items-center justify-center gap-1.5 rounded-lg border border-dashed border-stone-300 text-sm text-stone-500 transition hover:border-stone-400 hover:bg-stone-50">
                {uploadingCover ? (
                  <Loader2 className="size-5 animate-spin" />
                ) : (
                  <>
                    <ImagePlus className="size-5" />
                    <span>Görsel seç</span>
                    <span className="text-xs text-stone-400">1200×630 veya daha büyük</span>
                  </>
                )}
                <input type="file" accept="image/*" className="hidden" onChange={onCover} disabled={uploadingCover} />
              </label>
            )}
          </Card>

          <Card title="Ayrıntılar">
            <div className="space-y-3">
              <div>
                <label htmlFor="cat" className={adminLabel}>
                  Kategori
                </label>
                <select id="cat" value={categoryId} onChange={(e) => setCategoryId(e.target.value)} className={adminInput}>
                  {categories.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="author" className={adminLabel}>
                  Yazar
                </label>
                <select id="author" value={authorId} onChange={(e) => setAuthorId(e.target.value)} className={adminInput}>
                  {authors.map((a) => (
                    <option key={a.id} value={a.id}>
                      {a.name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="tags" className={adminLabel}>
                  Etiketler
                </label>
                <input
                  id="tags"
                  value={tags}
                  onChange={(e) => setTags(e.target.value)}
                  placeholder="ay, gezegen, evren"
                  className={adminInput}
                />
                <p className="mt-1 text-xs text-stone-400">Virgülle ayırın.</p>
              </div>
            </div>
          </Card>

          <Card title="Özet">
            <textarea
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              rows={4}
              placeholder="Anasayfadaki kartlarda görünen 1-2 cümlelik özet"
              className={cn(adminInput, "resize-none")}
            />
            <p className="mt-1 text-xs text-stone-400">Boş bırakılırsa yazının ilk cümlelerinden oluşturulur.</p>
          </Card>

          <Card title="Arama motoru (SEO)">
            <SeoPreview
              title={seoTitle}
              slug={slug}
              description={seoDesc}
              focusKeyword={keyword}
              fallbackTitle={title}
              fallbackDescription={excerpt}
              onTitleChange={setSeoTitle}
              onDescriptionChange={setSeoDesc}
              onKeywordChange={setKeyword}
            />
          </Card>
        </aside>
      </div>
    </>
  );
}
