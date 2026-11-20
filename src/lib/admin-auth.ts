import crypto from "crypto";

// Şifre ve imza anahtarı SADECE ortam değişkenlerinden okunur.
// Depo herkese açık olduğu için koda varsayılan değer yazılmaz; değişkenler
// tanımlı değilse yönetici girişi tamamen kapalı kalır (fail-closed).
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD?.trim() || "";
const SESSION_SECRET = process.env.SESSION_SECRET?.trim() || "";
export const ADMIN_COOKIE_NAME = "ya_admin_session";

const MIN_SECRET_LENGTH = 16;

export function isAdminConfigured(): boolean {
  return ADMIN_PASSWORD.length >= 8 && SESSION_SECRET.length >= MIN_SECRET_LENGTH;
}

function safeEqual(a: string, b: string): boolean {
  // Uzunluk farkı timingSafeEqual'ı patlatmasın diye önce hash'liyoruz.
  const ha = crypto.createHash("sha256").update(a).digest();
  const hb = crypto.createHash("sha256").update(b).digest();
  return crypto.timingSafeEqual(ha, hb);
}

/**
 * Yönetici şifresini güvenli bir şekilde kontrol eder.
 */
export function checkAdminPassword(password: string): boolean {
  if (!isAdminConfigured()) return false;
  if (typeof password !== "string" || !password) return false;
  return safeEqual(password, ADMIN_PASSWORD);
}

/**
 * 7 gün geçerli HMAC-SHA256 imzalı oturum jetonu oluşturur.
 */
export function generateAdminSessionToken(): string {
  if (!isAdminConfigured()) throw new Error("Yönetici girişi yapılandırılmamış.");
  const expiresAt = Date.now() + 7 * 24 * 60 * 60 * 1000; // 7 gün
  const payload = `admin:${expiresAt}`;
  const hmac = crypto.createHmac("sha256", SESSION_SECRET).update(payload).digest("hex");
  return `${payload}:${hmac}`;
}

/**
 * Oturum jetonunun sahte olup olmadığını ve süresinin dolup dolmadığını doğrular.
 */
export function verifyAdminSessionToken(token: string | undefined | null): boolean {
  if (!isAdminConfigured()) return false;
  if (!token) return false;
  const parts = token.split(":");
  if (parts.length !== 3) return false;

  const [role, expiresStr, signature] = parts;
  if (role !== "admin") return false;

  const expiresAt = parseInt(expiresStr, 10);
  if (isNaN(expiresAt) || Date.now() > expiresAt) return false;

  const expectedHmac = crypto
    .createHmac("sha256", SESSION_SECRET)
    .update(`admin:${expiresStr}`)
    .digest("hex");

  return safeEqual(signature, expectedHmac);
}
