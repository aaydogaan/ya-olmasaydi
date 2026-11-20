import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { IconChevron } from "@/components/icons";
import { Avatar } from "@/components/post/Avatar";
import { Cover } from "@/components/post/Cover";
import { formatRelativeTr, heroPosts, POSTS, type Post } from "@/data/posts";
import { AUTHORS, getCategory } from "@/data/site";
import { cn } from "@/lib/utils";

/** Güne göre sabit karıştırma: sunucu ve tarayıcı aynı sırayı üretir,
 *  sayfa açıldıktan sonra kartlar yer değiştirmez. Her gün farklı sıra. */
function dailyShuffle<T>(arr: T[]): T[] {
  const day = new Date().toISOString().slice(0, 10);
  let seed = 0;
  for (const ch of day) seed = (seed * 31 + ch.charCodeAt(0)) >>> 0;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const out = [...arr];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

function pickSlides(): Post[] {
  const withImage = POSTS.filter((p) => p.image);
  return withImage.length > 0 ? dailyShuffle(withImage).slice(0, 14) : heroPosts();
}

const SLIDE_MS = 5500;
const TRANSITION = "transform 1100ms cubic-bezier(0.22, 0.61, 0.36, 1)";

export function HeroCarousel() {
  const [basePosts] = useState<Post[]>(pickSlides);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef<number | null>(null);

  const totalOriginal = basePosts.length;
  // Clone the first 4 items to the end for seamless looping
  const extendedPosts = [...basePosts, ...basePosts.slice(0, 4)];

  // Auto slide every 4.5 seconds (one article at a time)
  useEffect(() => {
    if (isPaused || totalOriginal === 0) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const interval = window.setInterval(() => {
      if (document.hidden) return;
      setCurrentIndex((prev) => prev + 1);
      setIsTransitioning(true);
    }, SLIDE_MS);

    return () => window.clearInterval(interval);
  }, [isPaused, totalOriginal]);

  // Handle seamless loop reset when transition ends
  const handleTransitionEnd = () => {
    if (currentIndex >= totalOriginal) {
      setIsTransitioning(false);
      setCurrentIndex(0);
    }
  };

  // Re-enable transitions after instant reset
  useEffect(() => {
    if (!isTransitioning) {
      const frame = requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
        });
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [isTransitioning]);

  const prev = () => {
    if (currentIndex === 0) {
      // Jump to end clones without transition then slide
      setIsTransitioning(false);
      setCurrentIndex(totalOriginal);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          setIsTransitioning(true);
          setCurrentIndex(totalOriginal - 1);
        });
      });
    } else {
      setIsTransitioning(true);
      setCurrentIndex((prev) => prev - 1);
    }
  };

  const next = () => {
    setIsTransitioning(true);
    setCurrentIndex((prev) => prev + 1);
  };

  // Touch swipe support for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX;
    setIsPaused(true);
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 40) {
      next();
    } else if (diff < -40) {
      prev();
    }
    touchStartX.current = null;
    setIsPaused(false);
  };

  return (
    <section
      className="relative w-full overflow-hidden bg-bg py-4 md:py-6"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Edge Navigation Buttons (Desktop) */}
      <button
        type="button"
        onClick={prev}
        className="absolute top-1/2 left-2 lg:left-4 z-30 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-neutral-900 shadow-lg backdrop-blur-sm hover:bg-white hover:scale-105 active:scale-95 transition-all md:flex cursor-pointer border border-neutral-200/80"
        aria-label="Önceki Yazı"
      >
        <IconChevron className="size-5 rotate-180" />
      </button>
      <button
        type="button"
        onClick={next}
        className="absolute top-1/2 right-2 lg:right-4 z-30 hidden size-11 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-neutral-900 shadow-lg backdrop-blur-sm hover:bg-white hover:scale-105 active:scale-95 transition-all md:flex cursor-pointer border border-neutral-200/80"
        aria-label="Sonraki Yazı"
      >
        <IconChevron className="size-5" />
      </button>

      {/* Carousel Track Container */}
      <div
        className="w-full overflow-hidden px-2 sm:px-4 lg:px-5"
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        <div
          className="flex"
          style={{
            transform: `translateX(calc(-${currentIndex} * (100% + var(--carousel-gap, 14px)) / var(--carousel-cols)))`,
            transition: isTransitioning ? TRANSITION : "none",
            willChange: "transform",
            gap: "var(--carousel-gap)",
          }}
          onTransitionEnd={handleTransitionEnd}
        >
          {extendedPosts.map((slide, i) => {
            const cat = getCategory(slide.category);
            const author = AUTHORS[slide.author];
            return (
              <div
                key={`${slide.slug}-${i}`}
                className="carousel-slide-item shrink-0"
              >
                <Link
                  to="/$slug"
                  params={{ slug: slide.slug }}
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
                    priority={i < 4}
                    className="transition-transform duration-[1200ms] ease-out group-hover:scale-[1.04]"
                  />
                  <div className="absolute inset-0 z-10 flex flex-col justify-end bg-gradient-to-t from-black/85 via-black/25 to-transparent p-4 text-inverse md:p-6">
                    <span
                      className="cat-pill mb-2 w-fit"
                      data-cat={slide.category}
                    >
                      {cat?.name}
                    </span>
                    <h3 className="font-display text-[1.3rem] leading-tight font-semibold text-white drop-shadow-sm line-clamp-2 md:text-[1.6rem] xl:text-[1.85rem]">
                      {slide.title}
                    </h3>

                    {/* Author Info */}
                    <div className="mt-3 flex items-center gap-2.5">
                      <Avatar slug={slide.author} size={34} link={false} />
                      <div className="text-[0.8rem] leading-tight text-white">
                        <p className="font-medium italic text-white/90">
                          tarafından {author?.name || "Recep Aydoğan"}
                        </p>
                        <p className="text-[0.74rem] text-white/75 mt-0.5">
                          {formatRelativeTr(slide.publishedAt)}
                        </p>
                      </div>
                    </div>
                  </div>
                </Link>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile Controls */}
      <div className="mt-4 flex justify-center gap-6 md:hidden">
        <button
          type="button"
          onClick={prev}
          className="flex size-10 items-center justify-center rounded-full bg-paper border border-line cursor-pointer shadow-sm active:scale-95 transition-transform"
          aria-label="Önceki Yazı"
        >
          <IconChevron className="size-4 rotate-180" />
        </button>
        <button
          type="button"
          onClick={next}
          className="flex size-10 items-center justify-center rounded-full bg-paper border border-line cursor-pointer shadow-sm active:scale-95 transition-transform"
          aria-label="Sonraki Yazı"
        >
          <IconChevron className="size-4" />
        </button>
      </div>
    </section>
  );
}
