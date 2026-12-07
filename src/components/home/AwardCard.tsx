export function AwardCard() {
  return (
    <div className="overflow-hidden rounded-2xl shadow-(--shadow-post) border border-line/60 bg-paper transition-transform hover:scale-[1.01]">
      <img
        src="/images/birincilik-600.webp"
        srcSet="/images/birincilik-600.webp 600w, /images/birincilik-1200.webp 1200w"
        sizes="(min-width: 1024px) 300px, 100vw"
        width={600}
        height={600}
        alt="TRT Geleceğin İletişimcileri Birincilik Ödülü - Ya Olmasaydı"
        className="w-full h-auto object-cover rounded-2xl"
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}
