import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { IconArrow, IconDice } from "@/components/icons";

/** Sağ sütundaki "Sıra sende" arama kutusu (anasayfa ve yazı sayfası) */
export function SidebarSearch() {
  const [q, setQ] = useState("");
  const navigate = useNavigate();

  function submit(e: FormEvent) {
    e.preventDefault();
    const query = q.trim();
    if (query) navigate({ to: "/ara", search: { q: query } });
  }

  return (
    <section>
      <h2 className="font-display text-lg font-semibold">Sıra sende</h2>
      <p className="mb-3 text-xs text-muted">Aklındaki "ya olmasaydı" sorusunu ara</p>
      <form
        onSubmit={submit}
        role="search"
        className="flex items-center gap-2 rounded-full border border-line bg-paper py-1.5 pr-1.5 pl-4 transition-colors focus-within:border-fg"
      >
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Ne olmasaydı?"
          className="min-w-0 flex-1 border-0 bg-transparent py-1.5 text-sm outline-none"
          aria-label="Sitede ara"
        />
        <button
          type="submit"
          className="flex size-9 shrink-0 items-center justify-center rounded-full bg-brand text-white transition-opacity hover:opacity-90"
          aria-label="Ara"
        >
          <IconArrow className="size-4" />
        </button>
      </form>
      <Link
        to="/rastgele"
        search={{ haric: undefined }}
        className="mt-3 inline-flex items-center gap-2 text-sm font-medium text-dim transition-colors hover:text-brand"
      >
        <IconDice className="size-4" />
        Karar veremedin mi? Beni şaşırt
      </Link>
    </section>
  );
}
