import { getCookie } from "@tanstack/react-start/server";
import { ADMIN_COOKIE_NAME, verifyAdminSessionToken } from "./admin-auth";

/** Yönetici oturumu yoksa hata fırlatır. Sadece sunucu fonksiyonlarının içinde çağrılır. */
export function assertAdminSession() {
  const token = getCookie(ADMIN_COOKIE_NAME);
  if (!verifyAdminSessionToken(token)) {
    throw new Error("UNAUTHORIZED: Oturumunuz kapalı veya süresi dolmuş. Lütfen tekrar giriş yapın.");
  }
}
