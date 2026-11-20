import { createFileRoute, redirect } from "@tanstack/react-router";
import { AdminLayout } from "@/components/admin/AdminLayout";
import { PostEditor } from "@/components/admin/PostEditor";
import {
  adminCheckSessionAction,
  adminGetAuthorsAction,
  adminGetCategoriesAction,
} from "@/lib/admin-actions";

export const Route = createFileRoute("/admin/yeni-yazi")({
  loader: async () => {
    const session = await adminCheckSessionAction();
    if (!session.authenticated) throw redirect({ to: "/admin/login" as never });
    const [categories, authors] = await Promise.all([adminGetCategoriesAction(), adminGetAuthorsAction()]);
    return { categories, authors };
  },
  head: () => ({
    meta: [
      { title: "Yeni yazı - Ya Olmasaydı Yönetim" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: NewPostPage,
});

function NewPostPage() {
  const { categories, authors } = Route.useLoaderData();
  return (
    <AdminLayout activeTab="new-post">
      <PostEditor
        initial={null}
        categories={categories.map((c: { id: string; name: string }) => ({ id: String(c.id), name: c.name }))}
        authors={authors.map((a: { id: string; name: string }) => ({ id: String(a.id), name: a.name }))}
      />
    </AdminLayout>
  );
}
