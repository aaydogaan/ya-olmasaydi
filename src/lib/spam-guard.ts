import crypto from "crypto";
import { getRequestHeader, getRequestIP } from "@tanstack/react-start/server";

/**
 * Okur formları için basit spam koruması (sadece sunucuda çalışır):
 * - "website" adlı gizli alan (honeypot) doluysa bot sayılır,
 * - form açıldıktan 3 saniyeden kısa sürede gönderilirse bot sayılır,
 * - aynı IP'den belli sürede sınırlı sayıda gönderime izin verilir.
 * IP adresi saklanmaz, sadece tuzlanmış özeti tutulur.
 */

export type GuardInput = { website?: string; startedAt?: number };

export class FormError extends Error {}

const buckets = new Map<string, number[]>();

function clientIp(): string {
  return (
    getRequestHeader("cf-connecting-ip") ||
    getRequestHeader("x-forwarded-for")?.split(",")[0]?.trim() ||
    getRequestIP() ||
    "bilinmiyor"
  );
}

export function ipHash(): string {
  const salt = process.env.SESSION_SECRET || "ya-olmasaydi";
  return crypto.createHash("sha256").update(`${salt}:${clientIp()}`).digest("hex").slice(0, 32);
}

/** Bot ise `true` döner; bu durumda istek sessizce "başarılı" sayılır. */
export function looksLikeBot(input: GuardInput): boolean {
  if (input.website && input.website.trim()) return true;
  if (typeof input.startedAt === "number" && Date.now() - input.startedAt < 3000) return true;
  return false;
}

/** `limit` gönderimden fazlası `windowMs` içinde gelirse hata fırlatır. */
export function rateLimit(scope: string, hash: string, limit: number, windowMs: number) {
  const key = `${scope}:${hash}`;
  const now = Date.now();
  const recent = (buckets.get(key) ?? []).filter((t) => now - t < windowMs);
  if (recent.length >= limit) {
    throw new FormError("Çok sık gönderim yaptın. Biraz bekleyip tekrar dene.");
  }
  recent.push(now);
  buckets.set(key, recent);
  if (buckets.size > 5000) {
    for (const [k, v] of buckets) if (!v.some((t) => now - t < windowMs)) buckets.delete(k);
  }
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function cleanText(value: unknown, field: string, { min = 1, max = 5000, required = true } = {}) {
  const text = typeof value === "string" ? value.replace(/\r\n/g, "\n").trim() : "";
  if (!text) {
    if (required) throw new FormError(`${field} boş bırakılamaz.`);
    return "";
  }
  if (text.length < min) throw new FormError(`${field} en az ${min} karakter olmalı.`);
  if (text.length > max) throw new FormError(`${field} en fazla ${max} karakter olabilir.`);
  return text;
}

export function cleanEmail(value: unknown, required = true): string {
  const email = typeof value === "string" ? value.trim().toLowerCase() : "";
  if (!email) {
    if (required) throw new FormError("E-posta adresi boş bırakılamaz.");
    return "";
  }
  if (email.length > 254 || !EMAIL_RE.test(email)) throw new FormError("Geçerli bir e-posta adresi yaz.");
  return email;
}

/** Linkle dolu yazılar genelde spamdir. */
export function tooManyLinks(text: string, max = 2): boolean {
  return (text.match(/https?:\/\/|www\./gi) ?? []).length > max;
}
