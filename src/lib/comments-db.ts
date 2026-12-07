import { getSql } from "./db";

/** Onaylı yorumlar (yazı sayfası için, sunucuda çağrılır) */
export async function getApprovedComments(slug: string) {
  try {
    const sql = await getSql();
    const rows = await sql<{ name: string; body: string; created_at: string | Date }>`
      select name, body, created_at from comments
      where post_slug = ${slug} and status = 'approved'
      order by created_at desc limit 200`;
    return rows.map((r) => ({ name: r.name, text: r.body, at: new Date(r.created_at).toISOString() }));
  } catch (err) {
    console.error("[yorum] okunamadı:", err);
    return [];
  }
}
