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
