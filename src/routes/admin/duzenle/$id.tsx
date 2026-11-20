import { Link, createFileRoute, notFound, redirect } from "@tanstack/react-router";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { PostEditor, type EditorPost } from "@/components/admin/PostEditor";
import {
  adminCheckSessionAction,
  adminGetAuthorsAction,
  adminGetCategoriesAction,
  adminGetPostAction,
} from "@/lib/admin-actions";

export const Route = createFileRoute("/admin/duzenle/$id")({
  loader: async ({ params }) => {
    const session = await adminCheckSessionAction();
    if (!session.authenticated) throw redirect({ to: "/admin/login" as never });
    const [post, categories, authors] = await Promise.all([
      adminGetPostAction({ data: params.id }),
      adminGetCategoriesAction(),
      adminGetAuthorsAction(),
    ]);
    if (!post) throw notFound();
    return { post, categories, authors };
  },
  head: ({ loaderData }) => ({
    meta: [
      { title: `${loaderData?.post?.title ?? "Yazı"} - Düzenle` },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: EditPostPage,
  notFoundComponent: () => (
    <AdminLayout activeTab="edit">
      <div className="px-8 py-24 text-center">
        <p className="font-medium">Yazı bulunamadı</p>
        <Link to={"/admin" as never} className="mt-3 inline-block text-sm text-stone-500 underline">
          Yazılara dön
        </Link>
      </div>
    </AdminLayout>
  ),
});

function EditPostPage() {
  const { post, categories, authors } = Route.useLoaderData();
  const p = post as Record<string, any>;
  const initial: EditorPost = {
    id: String(p.id),
    title: p.title ?? "",
    slug: p.slug ?? "",
    excerpt: p.excerpt ?? "",
    content: p.content ?? "",
    cover_image: p.cover_image ?? null,
    category_id: p.category_id != null ? String(p.category_id) : null,
    author_id: p.author_id != null ? String(p.author_id) : null,
    tags: Array.isArray(p.tags) ? p.tags.filter(Boolean) : [],
    seo_title: p.seo_title ?? "",
    seo_description: p.seo_description ?? "",
    seo_focus_keyword: p.seo_focus_keyword ?? "",
    is_published: Boolean(p.is_published),
  };
  return (
    <AdminLayout activeTab="edit">
      {/* key: başka yazıya geçince editör sıfırlansın */}
      <PostEditor
        key={initial.id}
        initial={initial}
        categories={categories.map((c: { id: string; name: string }) => ({ id: String(c.id), name: c.name }))}
        authors={authors.map((a: { id: string; name: string }) => ({ id: String(a.id), name: a.name }))}
      />
    </AdminLayout>
  );
}
