import { useCallback, useEffect, useRef, useState, type TransitionEvent } from "react";
import { Link } from "@tanstack/react-router";
import { IconChevron } from "@/components/icons";
import { Avatar } from "@/components/post/Avatar";
import { Cover } from "@/components/post/Cover";
import { formatRelativeTr } from "@/lib/post-format";
import { useSiteLists } from "@/lib/use-site-lists";
import { AUTHORS, getCategory } from "@/data/site";
import { cn } from "@/lib/utils";

const SLIDE_MS = 6000;
const DURATION_MS = 850;
const EASE = "cubic-bezier(0.33, 1, 0.68, 1)"; // yumuşak "ease-out"
/** Ekranda aynı anda en fazla görünen kart sayısı (CSS --carousel-cols tavanı) */
const CLONES = 4;

/**
 * Anasayfa slider'ı. Yazılar sunucuda her istekte rastgele seçilir
 * (getSiteLists), bu yüzden her girişte farklı yazılar gelir; sunucu ve
 * tarayıcı aynı listeyi kullandığı için sayfa açılırken kartlar yer değiştirmez.
 *
 * Sonsuz döngü: ilk CLONES kart sona kopyalanır; sona gelince animasyonsuz
 * başa atlanır.
 */
export function HeroCarousel() {
  const slides = useSiteLists().slides;
  const total = slides.length;
  const [index, setIndex] = useState(0);
  const [animate, setAnimate] = useState(true);
  const [paused, setPaused] = useState(false);
  const busy = useRef(false);
  const touchStartX = useRef<number | null>(null);

  const extended = total > 0 ? [...slides, ...slides.slice(0, CLONES)] : [];

  const go = useCallback(
    (dir: 1 | -1) => {
      if (total === 0 || busy.current) return;
      busy.current = true;
      // Güvenlik: transitionend hiç gelmezse (ör. sekme arka planda) kilitli kalmasın
      window.setTimeout(() => (busy.current = false), DURATION_MS + 150);
      if (dir === -1 && index === 0) {
        // Baştaysak: animasyonsuz kopya bölgesine geç, sonra bir geri kay
        setAnimate(false);
        setIndex(total);
        requestAnimationFrame(() =>
          requestAnimationFrame(() => {
            setAnimate(true);
            setIndex(total - 1);
          }),
        );
        return;
      }
      setAnimate(true);
      setIndex((i) => i + dir);
    },
    [index, total],
  );

  // Otomatik kayma: sekme gizliyken, fare üstündeyken veya
  // "hareketi azalt" tercihinde durur
  useEffect(() => {
    if (paused || total < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => {
      if (!document.hidden) go(1);
    }, SLIDE_MS);
    return () => window.clearInterval(id);
  }, [paused, total, go]);

  function onTransitionEnd(e: TransitionEvent<HTMLDivElement>) {
    // Kartların kendi (hover) animasyonları da buraya kabarcıklanır; sadece
    // şeridin kendi kaymasını dikkate al
    if (e.target !== e.currentTarget || e.propertyName !== "transform") return;
    busy.current = false;
    if (index >= total) {
      setAnimate(false);
      setIndex(index - total);
    }
  }

  // Animasyonsuz atlamadan sonra bir sonraki karede animasyonu geri aç
  useEffect(() => {
    if (animate) return;
    const id = requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setAnimate(true);
        busy.current = false;
      }),
    );
    return () => cancelAnimationFrame(id);
  }, [animate]);

  function onTouchStart(e: React.TouchEvent) {
    touchStartX.current = e.touches[0].clientX;
    setPaused(true);
  }

  function onTouchEnd(e: React.TouchEvent) {
    if (touchStartX.current !== null) {
      const diff = touchStartX.current - e.changedTouches[0].clientX;
      if (diff > 40) go(1);
      else if (diff < -40) go(-1);
    }
    touchStartX.current = null;
    setPaused(false);
  }

  if (total === 0) return null;
  const active = ((index % total) + total) % total;

  const navBtn =
    "absolute top-1/2 z-30 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full border border-black/5 bg-white/95 text-fg shadow-lg backdrop-blur-sm transition hover:scale-105 active:scale-95 md:flex";

  return (
    <section
      className="relative w-full overflow-hidden bg-bg py-4 md:py-6"
      aria-roledescription="carousel"
      aria-label="Öne çıkan yazılar"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={() => setPaused(false)}
    >
      <button type="button" onClick={() => go(-1)} className={cn(navBtn, "left-2 lg:left-4")} aria-label="Önceki yazı">
        <IconChevron className="size-5 rotate-180" />
      </button>
      <button type="button" onClick={() => go(1)} className={cn(navBtn, "right-2 lg:right-4")} aria-label="Sonraki yazı">
        <IconChevron className="size-5" />
      </button>

      <div className="w-full overflow-hidden px-2 sm:px-4 lg:px-5" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <div
          className="flex"
          style={{
            gap: "var(--carousel-gap)",
            transform: `translate3d(calc(-${index} * (100% + var(--carousel-gap)) / var(--carousel-cols)), 0, 0)`,
            transition: animate ? `transform ${DURATION_MS}ms ${EASE}` : "none",
            willChange: "transform",
          }}
          onTransitionEnd={onTransitionEnd}
        >
          {extended.map((slide, i) => {
            const cat = getCategory(slide.category);
            const author = AUTHORS[slide.author];
            const isClone = i >= total;
            return (
              <div
                key={`${slide.slug}-${i}`}
                className="carousel-slide-item shrink-0"
                aria-hidden={isClone || undefined}
              >
                <Link
                  to="/$slug"
                  params={{ slug: slide.slug }}
                  tabIndex={isClone ? -1 : undefined}
                  className="group relative block size-full overflow-hidden rounded-2xl bg-neutral-900 shadow-md transition-shadow duration-300 hover:shadow-xl"
                  style={{ aspectRatio: "4 / 3.3" }}
                >
                  <Cover
                    category={slide.category}
                    slug={slide.slug}
                    title={slide.title}
                    image={slide.image}
                    mark={false}
                    zoomOnHover={false}
                    priority={i < CLONES}
                    className="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 z-10 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/25 to-transparent p-4 text-inverse md:p-6">
                    <span className="cat-pill mb-2 w-fit" data-cat={slide.category}>
                      {cat?.name}
                    </span>
                    <h3 className="font-display text-[1.3rem] leading-tight font-semibold text-white drop-shadow-sm line-clamp-2 md:text-[1.6rem] xl:text-[1.85rem]">
                      {slide.title}
                    </h3>
                    <div className="mt-3 flex items-center gap-2.5">
                      <Avatar slug={slide.author} size={34} link={false} />
                      <div className="text-[0.8rem] leading-tight text-white">
                        <p className="font-medium text-white/90">{author?.name || "Recep Aydoğan"}</p>
                        <p className="mt-0.5 text-[0.74rem] text-white/75">{formatRelativeTr(slide.publishedAt)}</p>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* Konum göstergesi + mobil oklar */}
      <div className="mt-4 flex items-center justify-center gap-4">
        <button
          type="button"
          onClick={() => go(-1)}
          className="flex size-9 items-center justify-center rounded-full border border-line bg-paper shadow-sm transition-transform active:scale-95 md:hidden"
          aria-label="Önceki yazı"
        >
          <IconChevron className="size-4 rotate-180" />
        </button>
        <div className="flex items-center gap-1.5" aria-hidden="true">
          {slides.map((s, i) => (
            <span
              key={s.slug}
              className={cn(
                "h-1.5 rounded-full transition-all duration-300",
                i === active ? "w-5 bg-ink" : "w-1.5 bg-neutral-300",
              )}
            />
          ))}
        </div>
        <button
          type="button"
          onClick={() => go(1)}
          className="flex size-9 items-center justify-center rounded-full border border-line bg-paper shadow-sm transition-transform active:scale-95 md:hidden"
          aria-label="Sonraki yazı"
        >
          <IconChevron className="size-4" />
        </button>
      </div>
    </section>
  );
}
