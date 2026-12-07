import crypto from "crypto";
import { createServerFn } from "@tanstack/react-start";
import { getSql } from "./db";
import { assertAdminSession } from "./admin-session";
import { POLL_OPTIONS, type PollResult } from "./poll";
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
