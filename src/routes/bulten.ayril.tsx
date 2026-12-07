import { useState } from "react";
import { Link, createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/PageHeader";
import { SiteLayout } from "@/components/layout/SiteLayout";
import { FormNotice } from "@/components/forms/FormKit";
import { unsubscribeAction } from "@/lib/interaction-actions";

export const Route = createFileRoute("/bulten/ayril")({
  validateSearch: (search: Record<string, unknown>) => ({
    t: typeof search.t === "string" ? search.t : "",
  }),
  head: () => ({
    meta: [{ title: "Bültenden ayrıl | Ya Olmasaydı" }, { name: "robots", content: "noindex, nofollow" }],
  }),
  component: UnsubscribePage,
});

function UnsubscribePage() {
  const { t } = Route.useSearch();
  const [state, setState] = useState<{ status: "idle" | "sending" | "done" | "error"; message: string }>({
    status: "idle",
    message: "",
  });

  async function leave() {
    setState({ status: "sending", message: "" });
    try {
      const res = await unsubscribeAction({ data: t });
      setState({ status: res.ok ? "done" : "error", message: res.message ?? "" });
    } catch {
      setState({ status: "error", message: "Bağlantı kurulamadı. Tekrar dener misin?" });
    }
  }

  return (
    <SiteLayout>
      <PageHeader title="Bültenden ayrıl" />
      <div className="site-wrap max-w-xl py-12 text-center">
        {state.status === "done" ? (
          <>
            <FormNotice status="done" message={state.message} />
            <Link to="/" className="btn-black mt-6">
              Anasayfaya dön
            </Link>
          </>
        ) : !t ? (
          <p className="text-dim">Bu bağlantı eksik görünüyor. E-postadaki bağlantıyı tekrar açmayı dene.</p>
        ) : (
          <>
            <p className="text-dim">
              Yeni yazı bildirimlerini artık almak istemiyorsan aşağıdaki düğmeye bas. Fikrini değiştirirsen istediğin
              zaman yeniden abone olabilirsin.
            </p>
            <FormNotice status={state.status} message={state.message} className="mt-5" />
            <button
              type="button"
              onClick={leave}
              disabled={state.status === "sending"}
              className="btn-black mt-6 disabled:opacity-60"
            >
              {state.status === "sending" ? "İşleniyor..." : "Bültenden ayrıl"}
            </button>
          </>
        )}
      </div>
    </SiteLayout>
  );
}
