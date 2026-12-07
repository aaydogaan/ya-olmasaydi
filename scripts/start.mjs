#!/usr/bin/env node
/**
 * Canlı ortam (Coolify / Docker) başlatıcısı.
 *
 * 1. Bekleyen veritabanı geçişlerini çalıştırır. Build sırasında değil burada
 *    çalışır, çünkü Docker build aşamasında veritabanına genelde ulaşılamaz.
 *    Geçiş başarısız olsa bile site açılır (hata loglanır).
 * 2. Nitro'nun ürettiği Node sunucusunu başlatır (.output/server/index.mjs).
 *    PORT ve HOST ortam değişkenlerini okur (varsayılan 3000 / 0.0.0.0).
 */
import { spawnSync } from "node:child_process";
import { existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const server = join(root, ".output", "server", "index.mjs");

if (!existsSync(server)) {
  console.error("[start] .output/server/index.mjs bulunamadı. Önce `npm run build` çalıştırın.");
  process.exit(1);
}

const migrate = spawnSync(process.execPath, [join(root, "scripts", "migrate.mjs")], {
  stdio: "inherit",
  env: process.env,
});
if (migrate.status !== 0) {
  console.error(`[start] Veritabanı geçişi başarısız (kod ${migrate.status}); site yine de başlatılıyor.`);
}

process.env.HOST ||= "0.0.0.0";
process.env.PORT ||= "3000";

await import(pathToFileURL(server).href);
