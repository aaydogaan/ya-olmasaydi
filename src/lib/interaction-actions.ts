import crypto from "crypto";
import { createServerFn } from "@tanstack/react-start";
import { getSql } from "./db";
import { assertAdminSession } from "./admin-session";
import { POLL_OPTIONS, type PollResult } from "./poll";
import { getAllPublicPosts } from "./public-posts";
import { isOffensive, titleMatchesTopic, topicCore, topicKey, topicTitle } from "./topic";
import {
  FormError,
  cleanEmail,
  cleanText,
  ipHash,
  looksLikeBot,
  rateLimit,
  tooManyLinks,
  type GuardInput,
} from "./spam-guard";

export type ActionResult = { ok: true; message?: string } | { ok: false; message: string };

const HOUR = 60 * 60 * 1000;

async function run(fn: () => Promise<ActionResult>): Promise<ActionResult> {
  try {
    return await fn();
  } catch (err) {
    if (err instanceof FormError) return { ok: false, message: err.message };
    console.error("[form] gönderim hatası:", err);
    return { ok: false, message: "Bir şeyler ters gitti. Biraz sonra tekrar dener misin?" };
  }
}

/* ------------------------------------------------------------------ */
/* Yorumlar                                                            */
/* ------------------------------------------------------------------ */

export type CommentInput = GuardInput & { slug: string; name: string; email?: string; body: string };

export const submitCommentAction = createServerFn({ method: "POST" })
  .validator((d: CommentInput) => d)
  .handler(({ data }) =>
    run(async () => {
      const ok: ActionResult = { ok: true, message: "Yorumun alındı. Onaylandıktan sonra burada görünecek." };
      if (looksLikeBot(data)) return ok;

      const slug = cleanText(data.slug, "Yazı", { max: 200 });
      const name = cleanText(data.name, "Ad", { min: 2, max: 60 });
      const email = cleanEmail(data.email, false);
      const body = cleanText(data.body, "Yorum", { min: 3, max: 2000 });

      const hash = ipHash();
      rateLimit("yorum", hash, 5, HOUR);

      const sql = await getSql();
      const status = tooManyLinks(body) ? "spam" : "pending";
      await sql`insert into comments (post_slug, name, email, body, status, ip_hash)
                values (${slug}, ${name}, ${email || null}, ${body}, ${status}, ${hash})`;
      return ok;
    }),
  );

/* ------------------------------------------------------------------ */
/* Formlar (iletişim, yazar başvurusu, hikâye)                         */
/* ------------------------------------------------------------------ */

export type FormKind = "iletisim" | "yazar" | "hikaye";

export type FormInput = GuardInput & {
  kind: FormKind;
  name: string;
  email: string;
  subject?: string;
  body: string;
  extra?: Record<string, string>;
};

const FORM_LABEL: Record<FormKind, string> = {
  iletisim: "Mesaj",
  yazar: "Örnek yazı",
  hikaye: "Hikâye",
};

const FORM_DONE: Record<FormKind, string> = {
  iletisim: "Mesajın bize ulaştı. En kısa sürede e-postayla dönüş yapacağız.",
  yazar: "Başvurun bize ulaştı. Okuyup e-postayla dönüş yapacağız.",
  hikaye: "Hikâyen bize ulaştı. Okuduktan sonra yayımlarsak sana haber vereceğiz.",
};

export const submitFormAction = createServerFn({ method: "POST" })
  .validator((d: FormInput) => d)
  .handler(({ data }) =>
    run(async () => {
      if (!(data.kind in FORM_LABEL)) throw new FormError("Geçersiz form.");
      const ok: ActionResult = { ok: true, message: FORM_DONE[data.kind] };
      if (looksLikeBot(data)) return ok;

      const name = cleanText(data.name, "Ad", { min: 2, max: 100 });
      const email = cleanEmail(data.email);
      const subject = cleanText(data.subject, "Konu", { max: 200, required: data.kind !== "hikaye" });
      const body = cleanText(data.body, FORM_LABEL[data.kind], {
        min: data.kind === "iletisim" ? 5 : 30,
        max: data.kind === "iletisim" ? 5000 : 20000,
      });
      const extra: Record<string, string> = {};
      for (const [k, v] of Object.entries(data.extra ?? {}).slice(0, 10)) {
        if (typeof v === "string" && v.trim()) extra[k.slice(0, 40)] = v.trim().slice(0, 300);
      }

      const hash = ipHash();
      rateLimit("form", hash, 5, HOUR);

      const sql = await getSql();
      await sql`insert into form_submissions (kind, name, email, subject, body, extra, ip_hash)
                values (${data.kind}, ${name}, ${email}, ${subject || null}, ${body}, ${JSON.stringify(extra)}::jsonb, ${hash})`;
      return ok;
    }),
  );

/* ------------------------------------------------------------------ */
/* Bülten                                                              */
/* ------------------------------------------------------------------ */

export const subscribeAction = createServerFn({ method: "POST" })
  .validator((d: GuardInput & { email: string }) => d)
  .handler(({ data }) =>
    run(async () => {
      const ok: ActionResult = { ok: true, message: "Teşekkürler! Yeni yazılar çıktığında sana haber vereceğiz." };
      if (looksLikeBot(data)) return ok;
      const email = cleanEmail(data.email);
      const hash = ipHash();
      rateLimit("bulten", hash, 5, HOUR);

      const sql = await getSql();
      const token = crypto.randomBytes(18).toString("base64url");
      await sql`insert into subscribers (email, token, ip_hash) values (${email}, ${token}, ${hash})
                on conflict (email) do update set status = 'active', unsubscribed_at = null`;
      return ok;
    }),
  );

export const unsubscribeAction = createServerFn({ method: "POST" })
  .validator((token: string) => token)
  .handler(({ data: token }) =>
    run(async () => {
      if (typeof token !== "string" || token.length < 10 || token.length > 64) {
        throw new FormError("Bu bağlantı geçersiz.");
      }
      const sql = await getSql();
      const rows = await sql`update subscribers set status = 'unsubscribed', unsubscribed_at = now()
                             where token = ${token} returning id`;
      if (rows.length === 0) throw new FormError("Bu bağlantı geçersiz ya da süresi dolmuş.");
      return { ok: true, message: "Bülten listesinden çıkarıldın. Bir daha e-posta göndermeyeceğiz." };
    }),
  );

/* ------------------------------------------------------------------ */
/* Yönetim paneli                                                      */
/* ------------------------------------------------------------------ */

export type AdminComment = {
  id: number;
  post_slug: string;
  name: string;
  email: string | null;
  body: string;
  status: "pending" | "approved" | "spam";
  created_at: string;
};

export const adminGetCommentsAction = createServerFn({ method: "GET" }).handler(async () => {
  assertAdminSession();
  const sql = await getSql();
  const rows = await sql<AdminComment>`
    select id, post_slug, name, email, body, status, created_at from comments
    order by (status = 'pending') desc, created_at desc limit 500`;
  return rows.map((r) => ({ ...r, id: Number(r.id), created_at: new Date(r.created_at).toISOString() }));
});

export const adminSetCommentStatusAction = createServerFn({ method: "POST" })
  .validator((d: { id: number; status: "approved" | "spam" | "pending" | "delete" }) => d)
  .handler(async ({ data }) => {
    assertAdminSession();
    const sql = await getSql();
    if (data.status === "delete") {
      await sql`delete from comments where id = ${data.id}`;
    } else if (["approved", "spam", "pending"].includes(data.status)) {
      await sql`update comments set status = ${data.status} where id = ${data.id}`;
    }
    return { ok: true };
  });

export type AdminSubmission = {
  id: number;
  kind: FormKind;
  name: string;
  email: string;
  subject: string | null;
  body: string;
  extra: Record<string, string>;
  is_read: boolean;
  created_at: string;
};

export const adminGetSubmissionsAction = createServerFn({ method: "GET" }).handler(async () => {
  assertAdminSession();
  const sql = await getSql();
  const rows = await sql<AdminSubmission>`
    select id, kind, name, email, subject, body, extra, is_read, created_at from form_submissions
    order by created_at desc limit 500`;
  return rows.map((r) => ({
    ...r,
    id: Number(r.id),
    extra: (typeof r.extra === "string" ? JSON.parse(r.extra) : r.extra) ?? {},
    created_at: new Date(r.created_at).toISOString(),
  }));
});

export const adminUpdateSubmissionAction = createServerFn({ method: "POST" })
  .validator((d: { id: number; action: "read" | "unread" | "delete" }) => d)
  .handler(async ({ data }) => {
    assertAdminSession();
    const sql = await getSql();
    if (data.action === "delete") await sql`delete from form_submissions where id = ${data.id}`;
    else await sql`update form_submissions set is_read = ${data.action === "read"} where id = ${data.id}`;
    return { ok: true };
  });

export type AdminSubscriber = {
  id: number;
  email: string;
  token: string;
  status: "active" | "unsubscribed";
  created_at: string;
};

export const adminGetSubscribersAction = createServerFn({ method: "GET" }).handler(async () => {
  assertAdminSession();
  const sql = await getSql();
  const rows = await sql<AdminSubscriber>`
    select id, email, token, status, created_at from subscribers order by created_at desc`;
  return rows.map((r) => ({ ...r, id: Number(r.id), created_at: new Date(r.created_at).toISOString() }));
});

export const adminDeleteSubscriberAction = createServerFn({ method: "POST" })
  .validator((id: number) => id)
  .handler(async ({ data: id }) => {
    assertAdminSession();
    const sql = await getSql();
    await sql`delete from subscribers where id = ${id}`;
    return { ok: true };
  });

/* ------------------------------------------------------------------ */
/* Yazı sonu anketi                                                    */
/* ------------------------------------------------------------------ */

async function pollCounts(slug: string): Promise<PollResult> {
  const sql = await getSql();
  const rows = await sql<{ choice: number; n: number }>`
    select choice, count(*)::int as n from poll_votes where post_slug = ${slug} group by choice`;
  const counts = POLL_OPTIONS.map((_, i) => rows.find((r) => Number(r.choice) === i)?.n ?? 0);
  return { counts, total: counts.reduce((a, b) => a + b, 0) };
}

const SLUG_RE = /^[a-z0-9-]{1,200}$/;

export const getPollAction = createServerFn({ method: "GET" })
  .validator((slug: string) => slug)
  .handler(async ({ data: slug }) => {
    if (typeof slug !== "string" || !SLUG_RE.test(slug)) return { counts: POLL_OPTIONS.map(() => 0), total: 0 };
    try {
      return await pollCounts(slug);
    } catch (err) {
      console.error("[anket] okunamadı:", err);
      return { counts: POLL_OPTIONS.map(() => 0), total: 0 };
    }
  });

export const votePollAction = createServerFn({ method: "POST" })
  .validator((d: { slug: string; choice: number; voter: string }) => d)
  .handler(async ({ data }): Promise<{ ok: boolean; message?: string; result?: PollResult }> => {
    try {
      if (!SLUG_RE.test(String(data.slug))) throw new FormError("Geçersiz yazı.");
      const choice = Number(data.choice);
      if (!Number.isInteger(choice) || choice < 0 || choice >= POLL_OPTIONS.length) throw new FormError("Geçersiz seçim.");
      if (typeof data.voter !== "string" || data.voter.length < 10 || data.voter.length > 100) {
        throw new FormError("Oy kaydedilemedi.");
      }
      const hash = ipHash();
      rateLimit("anket", hash, 60, HOUR);
      const voter = crypto.createHash("sha256").update(`anket:${data.voter}`).digest("hex").slice(0, 32);

      const sql = await getSql();
      await sql`insert into poll_votes (post_slug, choice, voter_hash, ip_hash)
                values (${data.slug}, ${choice}, ${voter}, ${hash})
                on conflict (post_slug, voter_hash) do update set choice = excluded.choice`;
      return { ok: true, result: await pollCounts(data.slug) };
    } catch (err) {
      if (err instanceof FormError) return { ok: false, message: err.message };
      console.error("[anket] oy hatası:", err);
      return { ok: false, message: "Oyun kaydedilemedi, biraz sonra tekrar dene." };
    }
  });

export type AdminOverview = {
  pendingComments: number;
  unreadMessages: number;
  activeSubscribers: number;
  newSubscribers7d: number;
  pollVotes: number;
  pollVotes7d: number;
  topPolls: { slug: string; votes: number }[];
  newSuggestions: number;
};

/** Panelin üstündeki özet kartları ve menü rozetleri için sayılar */
export const adminGetOverviewAction = createServerFn({ method: "GET" }).handler(async (): Promise<AdminOverview> => {
  assertAdminSession();
  const sql = await getSql();
  const n = (v: unknown) => Number(v ?? 0);
  const [c] = await sql<{ v: string }>`select count(*) as v from comments where status = 'pending'`;
  const [m] = await sql<{ v: string }>`select count(*) as v from form_submissions where is_read = false`;
  const [s] = await sql<{ a: string; w: string }>`
    select count(*) filter (where status = 'active') as a,
           count(*) filter (where status = 'active' and created_at > now() - interval '7 days') as w
    from subscribers`;
  const [p] = await sql<{ a: string; w: string }>`
    select count(*) as a, count(*) filter (where created_at > now() - interval '7 days') as w from poll_votes`;
  const top = await sql<{ slug: string; votes: string }>`
    select post_slug as slug, count(*) as votes from poll_votes
    group by post_slug order by count(*) desc limit 5`;
  const [o] = await sql<{ v: string }>`select count(*) as v from topic_suggestions where status = 'new'`;
  return {
    newSuggestions: n(o?.v),
    pendingComments: n(c?.v),
    unreadMessages: n(m?.v),
    activeSubscribers: n(s?.a),
    newSubscribers7d: n(s?.w),
    pollVotes: n(p?.a),
    pollVotes7d: n(p?.w),
    topPolls: top.map((t) => ({ slug: t.slug, votes: n(t.votes) })),
  };
});

/* ------------------------------------------------------------------ */
/* Konu önerileri ("Sıra sende")                                       */
/* ------------------------------------------------------------------ */

export type TopicMatch = { slug: string; title: string; category: string; image?: string | null };

async function findTopicMatches(core: string, limit = 4): Promise<TopicMatch[]> {
  if (topicKey(core).length < 2) return [];
  const all = await getAllPublicPosts();
  return all
    .filter((p) => titleMatchesTopic(p.title, core))
    .slice(0, limit)
    .map((p) => ({ slug: p.slug, title: p.title, category: p.category, image: p.image }));
}

/** Yazılan konu sitede zaten var mı? */
export const checkTopicAction = createServerFn({ method: "GET" })
  .validator((q: string) => String(q ?? "").slice(0, 100))
  .handler(async ({ data: q }) => {
    try {
      return await findTopicMatches(topicCore(q));
    } catch (err) {
      console.error("[öneri] kontrol hatası:", err);
      return [] as TopicMatch[];
    }
  });

export type SuggestResult =
  | { ok: true; exists: TopicMatch[]; title: string; votes: number; id?: number }
  | { ok: false; message: string };

function voterHashOf(voter: unknown): string | null {
  if (typeof voter !== "string" || voter.length < 10 || voter.length > 100) return null;
  return crypto.createHash("sha256").update(`oneri:${voter}`).digest("hex").slice(0, 32);
}

export const suggestTopicAction = createServerFn({ method: "POST" })
  .validator((d: GuardInput & { topic: string; voter?: string }) => d)
  .handler(async ({ data }): Promise<SuggestResult> => {
    try {
      const core = topicCore(cleanText(data.topic, "Konu", { min: 2, max: 100 }));
      const key = topicKey(core);
      if (key.length < 2) throw new FormError("Biraz daha açık yazar mısın? Örneğin: para");
      if (tooManyLinks(core, 0)) throw new FormError("Konuya bağlantı ekleyemezsin.");
      if (isOffensive(core)) throw new FormError("Bu konuyu alamıyoruz, başka bir şey dener misin?");
      const title = topicTitle(core);

      const exists = await findTopicMatches(core);
      if (exists.length > 0) return { ok: true, exists, title, votes: 0 };
      if (looksLikeBot(data)) return { ok: true, exists: [], title, votes: 1 };

      const hash = ipHash();
      rateLimit("oneri", hash, 10, HOUR);
      const voter = voterHashOf(data.voter) ?? `ip:${hash}`;
      const sql = await getSql();
      const [row] = await sql<{ id: number; votes: number }>`
        insert into topic_suggestions (topic, topic_key, ip_hash, votes)
        values (${core}, ${key}, ${hash}, 0)
        on conflict (topic_key) do update set last_at = now()
        returning id, votes`;
      let votes = Number(row?.votes ?? 0);
      const added = await sql`
        insert into suggestion_votes (suggestion_id, voter_hash) values (${row.id}, ${voter})
        on conflict do nothing returning suggestion_id`;
      if (added.length > 0) {
        const [u] = await sql<{ votes: number }>`
          update topic_suggestions set votes = votes + 1 where id = ${row.id} returning votes`;
        votes = Number(u?.votes ?? votes + 1);
      }
      return { ok: true, exists: [], title, votes: Math.max(1, votes), id: Number(row.id) };
    } catch (err) {
      if (err instanceof FormError) return { ok: false, message: err.message };
      console.error("[öneri] kayıt hatası:", err);
      return { ok: false, message: "Önerin kaydedilemedi, biraz sonra tekrar dener misin?" };
    }
  });

export type PublicSuggestion = {
  id: number;
  title: string;
  votes: number;
  status: "new" | "planned" | "done";
  postSlug?: string;
};

/** Herkese açık pano: oylamadaki ve yazılmış öneriler */
export const getPublicSuggestionsAction = createServerFn({ method: "GET" }).handler(
  async (): Promise<{ open: PublicSuggestion[]; done: PublicSuggestion[] }> => {
    try {
      const sql = await getSql();
      const rows = await sql<{ id: number; topic: string; votes: number; status: PublicSuggestion["status"] }>`
        select id, topic, votes, status from topic_suggestions
        where status in ('new', 'planned', 'done')
        order by votes desc, last_at desc limit 200`;
      const posts = await getAllPublicPosts();
      const map = (r: (typeof rows)[number]): PublicSuggestion => ({
        id: Number(r.id),
        title: topicTitle(r.topic),
        votes: Number(r.votes),
        status: r.status,
        postSlug: r.status === "done" ? posts.find((p) => titleMatchesTopic(p.title, r.topic))?.slug : undefined,
      });
      return {
        open: rows.filter((r) => r.status !== "done" && !isOffensive(r.topic)).slice(0, 100).map(map),
        done: rows.filter((r) => r.status === "done").slice(0, 50).map(map),
      };
    } catch (err) {
      console.error("[öneri] pano okunamadı:", err);
      return { open: [], done: [] };
    }
  },
);

export const voteSuggestionAction = createServerFn({ method: "POST" })
  .validator((d: { id: number; voter: string; on: boolean }) => d)
  .handler(async ({ data }): Promise<{ ok: boolean; votes?: number; message?: string }> => {
    try {
      const id = Number(data.id);
      const voter = voterHashOf(data.voter);
      if (!Number.isInteger(id) || id <= 0 || !voter) throw new FormError("Oy kaydedilemedi.");
      rateLimit("oneri-oy", ipHash(), 120, HOUR);
      const sql = await getSql();
      const [s] = await sql<{ status: string }>`select status from topic_suggestions where id = ${id}`;
      if (!s || !["new", "planned"].includes(s.status)) throw new FormError("Bu öneri artık oylamada değil.");
      if (data.on) {
        const added = await sql`insert into suggestion_votes (suggestion_id, voter_hash) values (${id}, ${voter})
                                on conflict do nothing returning suggestion_id`;
        if (added.length) await sql`update topic_suggestions set votes = votes + 1 where id = ${id}`;
      } else {
        const removed = await sql`delete from suggestion_votes where suggestion_id = ${id} and voter_hash = ${voter}
                                  returning suggestion_id`;
        if (removed.length) await sql`update topic_suggestions set votes = greatest(votes - 1, 0) where id = ${id}`;
      }
      const [r] = await sql<{ votes: number }>`select votes from topic_suggestions where id = ${id}`;
      return { ok: true, votes: Number(r?.votes ?? 0) };
    } catch (err) {
      if (err instanceof FormError) return { ok: false, message: err.message };
      console.error("[öneri] oy hatası:", err);
      return { ok: false, message: "Oyun kaydedilemedi, biraz sonra tekrar dene." };
    }
  });

let requestedCache: { at: number; rows: { topic: string; votes: number }[] } | null = null;

/** Yazı okurların isteğiyle mi yazıldı? ("Bunu siz istediniz" etiketi) */
export const getRequestedByReadersAction = createServerFn({ method: "GET" })
  .validator((title: string) => String(title ?? "").slice(0, 300))
  .handler(async ({ data: title }): Promise<number | null> => {
    try {
      if (!requestedCache || Date.now() - requestedCache.at > 60_000) {
        const sql = await getSql();
        const rows = await sql<{ topic: string; votes: number }>`
          select topic, votes from topic_suggestions where status = 'done'`;
        requestedCache = { at: Date.now(), rows: rows.map((r) => ({ topic: r.topic, votes: Number(r.votes) })) };
      }
      const hit = requestedCache.rows.find((r) => titleMatchesTopic(title, r.topic));
      return hit ? Math.max(1, hit.votes) : null;
    } catch {
      return null;
    }
  });

export type SuggestionStatus = "new" | "planned" | "done" | "rejected";

export type AdminSuggestion = {
  id: number;
  topic: string;
  votes: number;
  status: SuggestionStatus;
  created_at: string;
  last_at: string;
};

export const adminGetSuggestionsAction = createServerFn({ method: "GET" }).handler(async () => {
  assertAdminSession();
  const sql = await getSql();
  const rows = await sql<AdminSuggestion>`
    select id, topic, votes, status, created_at, last_at from topic_suggestions
    order by votes desc, last_at desc limit 1000`;
  return rows.map((r) => ({
    ...r,
    id: Number(r.id),
    votes: Number(r.votes),
    created_at: new Date(r.created_at).toISOString(),
    last_at: new Date(r.last_at).toISOString(),
  }));
});

export const adminUpdateSuggestionAction = createServerFn({ method: "POST" })
  .validator((d: { id: number; action: SuggestionStatus | "delete" }) => d)
  .handler(async ({ data }) => {
    assertAdminSession();
    const sql = await getSql();
    requestedCache = null;
    if (data.action === "delete") await sql`delete from topic_suggestions where id = ${data.id}`;
    else if (["new", "planned", "done", "rejected"].includes(data.action)) {
      await sql`update topic_suggestions set status = ${data.action} where id = ${data.id}`;
    }
    return { ok: true };
  });
