import { useState, type FormEvent } from "react";
import { createFileRoute, redirect, useRouter } from "@tanstack/react-router";
import { ArrowLeft, Eye, EyeOff, Loader2 } from "lucide-react";
import { adminCheckSessionAction, adminLoginAction } from "@/lib/admin-actions";

export const Route = createFileRoute("/admin/login")({
  loader: async () => {
    // Zaten giriş yapılmışsa doğrudan panele
    const session = await adminCheckSessionAction();
    if (session.authenticated) throw redirect({ to: "/admin" as never });
  },
  head: () => ({
    meta: [
      { title: "Giriş - Ya Olmasaydı Yönetim" },
      { name: "robots", content: "noindex, nofollow" },
    ],
  }),
  component: AdminLoginPage,
});

function AdminLoginPage() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [show, setShow] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    if (!password) return setError("Şifrenizi girin.");
    setLoading(true);
    setError(null);
    try {
      const res = await adminLoginAction({ data: { password } });
      if (res.success) {
        router.navigate({ to: "/admin" as never });
        return;
      }
      setError(res.message || "Şifre hatalı.");
      setPassword("");
    } catch {
      setError("Bağlantı hatası. Lütfen tekrar deneyin.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="admin-root grid min-h-screen bg-white font-sans text-stone-900 antialiased lg:grid-cols-[1.05fr_1fr]">
      {/* Sol: marka alanı */}
      <div className="relative hidden overflow-hidden bg-[#0c0a09] lg:block">
        <img
          src="https://cdn.yaolmasaydi.com/2024/03/ya-renkler-olmasaydi.webp"
          alt=""
          className="absolute inset-0 size-full object-cover opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c0a09] via-[#0c0a09]/40 to-[#0c0a09]/10" />
        <div className="relative flex h-full flex-col justify-between p-12 text-white">
          <img src="/images/logo.png" alt="Ya Olmasaydı" className="h-9 w-auto self-start" />
          <div>
            <p className="max-w-md font-display text-3xl leading-tight font-semibold">
              Dünyada var olan şeylerin yokluğunu hayal etmeye devam.
            </p>
            <p className="mt-3 text-sm text-white/60">Ya Olmasaydı · İçerik yönetimi</p>
          </div>
        </div>
      </div>

      {/* Sağ: giriş formu */}
      <div className="flex flex-col px-6 py-8 sm:px-12">
        <a href="/" className="inline-flex items-center gap-1.5 self-start text-sm text-stone-500 hover:text-stone-900">
          <ArrowLeft className="size-4" />
          Siteye dön
        </a>

        <div className="mx-auto flex w-full max-w-sm flex-1 flex-col justify-center py-12">
          <img src="/images/logo.png" alt="Ya Olmasaydı" className="mb-10 h-8 w-auto self-start lg:hidden" />
          <h1 className="font-display text-[1.7rem] font-semibold tracking-tight">Tekrar hoş geldin</h1>
          <p className="mt-1.5 text-sm text-stone-500">Yönetim paneline girmek için şifreni gir.</p>

          <form onSubmit={submit} className="mt-8 space-y-4" noValidate>
            <div>
              <label htmlFor="password" className="mb-1.5 block text-sm font-medium text-stone-700">
                Şifre
              </label>
              <div className="relative">
                <input
                  id="password"
                  type={show ? "text" : "password"}
                  value={password}
                  onChange={(e) => {
                    setPassword(e.target.value);
                    if (error) setError(null);
                  }}
                  autoFocus
                  autoComplete="current-password"
                  aria-invalid={Boolean(error)}
                  aria-describedby={error ? "login-error" : undefined}
                  className={`w-full rounded-lg border bg-white px-3.5 py-2.5 pr-11 text-sm outline-none transition focus:ring-4 ${
                    error
                      ? "border-red-300 focus:border-red-400 focus:ring-red-50"
                      : "border-stone-200 focus:border-stone-400 focus:ring-stone-100"
                  }`}
                />
                <button
                  type="button"
                  onClick={() => setShow((v) => !v)}
                  aria-label={show ? "Şifreyi gizle" : "Şifreyi göster"}
                  className="absolute inset-y-0 right-0 flex w-11 items-center justify-center text-stone-400 hover:text-stone-700"
                >
                  {show ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
              {error ? (
                <p id="login-error" role="alert" className="mt-2 text-sm text-red-600">
                  {error}
                </p>
              ) : null}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="flex w-full items-center justify-center gap-2 rounded-lg bg-stone-900 py-2.5 text-sm font-medium text-white transition hover:bg-stone-800 disabled:opacity-60"
            >
              {loading ? <Loader2 className="size-4 animate-spin" /> : null}
              {loading ? "Giriş yapılıyor" : "Giriş yap"}
            </button>
          </form>
        </div>

        <p className="text-xs text-stone-400">© {new Date().getFullYear()} Ya Olmasaydı</p>
      </div>
    </div>
  );
}
