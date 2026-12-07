import { AwardCard } from "@/components/home/AwardCard";
import { SidebarSearch } from "@/components/home/SidebarSearch";
import { SocialLinks } from "@/components/SocialLinks";
import { MiniPost } from "@/components/post/MiniPost";
import { AUTHORS } from "@/data/site";
import { formatRelativeTr, readTime } from "@/lib/post-format";
import { useSiteLists } from "@/lib/use-site-lists";

export function Sidebar() {
  const { featured, latest } = useSiteLists();

  return (
    <aside className="space-y-9">
      <SidebarSearch />

      <section>
        <h2 className="mb-3 font-display text-lg font-semibold">Takipte kal</h2>
        <SocialLinks />
      </section>

      <AwardCard />

      <section>
        <h2 className="font-display text-lg font-semibold">Öne çıkanlar</h2>
        <p className="mb-4 text-xs text-muted">Okurlarımızın en çok konuştuğu yazılar</p>
        <ul className="space-y-4">
          {featured.map((p) => (
            <MiniPost key={p.slug} post={p} meta={`${AUTHORS[p.author]?.name ?? "Recep Aydoğan"} · ${readTime(p)} dk`} />
          ))}
        </ul>
      </section>

      <section>
        <h2 className="font-display text-lg font-semibold">Son eklenenler</h2>
        <p className="mb-4 text-xs text-muted">Bloga en son eklenen yazılar</p>
        <ul className="space-y-4">
          {latest.map((p) => (
            <MiniPost key={p.slug} post={p} meta={formatRelativeTr(p.publishedAt)} />
          ))}
        </ul>
      </section>
    </aside>
  );
}
