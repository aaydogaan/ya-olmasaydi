import { createFileRoute, redirect } from "@tanstack/react-router";
import { getRandomPostSlugAction } from "@/lib/public-actions";

/** Rastgele bir yazıya yönlendirir ("Beni şaşırt" düğmeleri buraya bağlanır). */
export const Route = createFileRoute("/rastgele")({
  validateSearch: (search: Record<string, unknown>) => ({
    haric: typeof search.haric === "string" ? search.haric : undefined,
  }),
  loaderDeps: ({ search }) => ({ haric: search.haric, t: Date.now() }),
  loader: async ({ deps }) => {
    const slug = await getRandomPostSlugAction({ data: deps.haric });
    throw redirect({ to: slug ? "/$slug" : "/", params: slug ? { slug } : undefined, replace: true } as never);
  },
  staleTime: 0,
  gcTime: 0,
  head: () => ({ meta: [{ name: "robots", content: "noindex, follow" }] }),
});
