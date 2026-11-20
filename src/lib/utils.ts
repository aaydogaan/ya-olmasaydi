import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Yazı kapak görseli yolunu tam CDN adresine çevirir */
export function coverUrl(image: string | null | undefined): string | null {
  if (!image) return null;
  if (/^https?:\/\//.test(image)) return image;
  return `https://cdn.yaolmasaydi.com/${image.replace(/^\/?(?:wp-content\/)?uploads\//, "").replace(/^\//, "")}`;
}

/**
 * Form içeriğini ziyaretçinin e-posta uygulamasında hazır bir e-posta olarak
 * açar. Sunucu tarafı form altyapısı gelene kadar mesajların kaybolmamasını
 * sağlar.
 */
export function openMailto(to: string, subject: string, fields: Record<string, string>) {
  const body = Object.entries(fields)
    .filter(([, v]) => v && v.trim())
    .map(([k, v]) => `${k}:\n${v.trim()}`)
    .join("\n\n");
  window.location.href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
