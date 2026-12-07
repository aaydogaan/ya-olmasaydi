import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { getCategory } from "@/data/site";
import { coverUrl } from "@/lib/utils";
import type { PublicPost } from "@/lib/public-posts";

/**
 * Yazılar için otomatik paylaşım görseli.
 * - "og": 1200x630, sosyal medyada link önizlemesi
 * - "hikaye": 1080x1920, Instagram/WhatsApp hikâyesi
 * Kapak görseli sharp ile kırpılır, üstüne satori ile çizilen yazı katmanı
 * eklenir. Satori yazıları vektöre çevirdiği için sunucuda font kurulu olması
 * gerekmez.
 */

export type CardFormat = "og" | "hikaye";

const SIZE: Record<CardFormat, { w: number; h: number }> = {
  og: { w: 1200, h: 630 },
  hikaye: { w: 1080, h: 1920 },
};

const root = process.cwd();
const fontDir = join(root, "node_modules", "@fontsource", "kumbh-sans", "files");

type Font = { name: string; data: Buffer; weight: 600 | 700; style: "normal" };
type Assets = { fonts: Font[]; logo: string };
let assets: Promise<Assets> | null = null;

function loadAssets(): Promise<Assets> {
  assets ??= (async (): Promise<Assets> => {
    const file = (n: string) => readFile(join(fontDir, n));
    const [l7, e7, l6, e6, logo] = await Promise.all([
      file("kumbh-sans-latin-700-normal.woff"),
      file("kumbh-sans-latin-ext-700-normal.woff"),
      file("kumbh-sans-latin-600-normal.woff"),
      file("kumbh-sans-latin-ext-600-normal.woff"),
      readFile(join(root, "public", "images", "logo.png")),
    ]);
    return {
      fonts: [
        // Türkçe harfler (ı, ş, ğ, İ) latin-ext dosyasında; ayrı aile adıyla yedek olarak veriliyor
        { name: "Kumbh Sans", data: l7, weight: 700, style: "normal" },
        { name: "Kumbh Sans", data: l6, weight: 600, style: "normal" },
        { name: "Kumbh Sans Ext", data: e7, weight: 700, style: "normal" },
        { name: "Kumbh Sans Ext", data: e6, weight: 600, style: "normal" },
      ],
      logo: `data:image/png;base64,${logo.toString("base64")}`,
    };
  })().catch((err) => {
    assets = null;
    throw err;
  });
  return assets as Promise<Assets>;
}

async function coverLayer(post: PublicPost, w: number, h: number, color: string): Promise<Buffer> {
  const url = coverUrl(post.image);
  if (url) {
    try {
      const res = await fetch(url, { signal: AbortSignal.timeout(8000) });
      if (res.ok) {
        return await sharp(Buffer.from(await res.arrayBuffer()))
          .resize(w, h, { fit: "cover", position: "attention" })
          .png()
          .toBuffer();
      }
    } catch (err) {
      console.error("[kart] kapak alınamadı:", url, err);
    }
  }
  // Kapak yoksa kategori renginde düz zemin
  return sharp({ create: { width: w, height: h, channels: 3, background: color } }).png().toBuffer();
}

export async function renderShareCard(post: PublicPost, format: CardFormat): Promise<Buffer> {
  const { w, h } = SIZE[format];
  const cat = getCategory(post.category);
  const color = cat?.color ?? "#e85d04";
  const story = format === "hikaye";
  const [{ fonts, logo }, base, { default: satori }] = await Promise.all([
    loadAssets(),
    coverLayer(post, w, h, color),
    import("satori"),
  ]);

  const titleSize = story ? (post.title.length > 28 ? 92 : 110) : post.title.length > 30 ? 64 : 76;

  const overlay = await satori(
    <div
      style={{
        width: w,
        height: h,
        display: "flex",
        position: "relative",
        backgroundImage: story
          ? "linear-gradient(to bottom, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0) 22%, rgba(0,0,0,0.15) 45%, rgba(0,0,0,0.88) 75%, rgba(0,0,0,0.95) 100%)"
          : "linear-gradient(to bottom, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.1) 35%, rgba(0,0,0,0.85) 100%)",
        fontFamily: '"Kumbh Sans", "Kumbh Sans Ext"',
        color: "#fff",
      }}
    >
      <img
        src={logo}
        width={story ? 300 : 210}
        height={story ? 112 : 79}
        style={{ position: "absolute", top: story ? 90 : 48, left: story ? 80 : 60 }}
      />

      <div
        style={{
          position: "absolute",
          left: story ? 80 : 60,
          right: story ? 80 : 60,
          bottom: story ? 130 : 50,
          display: "flex",
          flexDirection: "column",
        }}
      >
        {cat ? (
          <div style={{ display: "flex" }}>
            <div
              style={{
                display: "flex",
                backgroundColor: color,
                borderRadius: 999,
                padding: story ? "12px 30px" : "8px 22px",
                fontSize: story ? 36 : 26,
                fontWeight: 600,
              }}
            >
              {cat.name}
            </div>
          </div>
        ) : null}
        <div
          style={{
            display: "flex",
            marginTop: story ? 36 : 22,
            fontSize: titleSize,
            fontWeight: 700,
            lineHeight: 1.05,
            letterSpacing: -2,
          }}
        >
          {post.title}
        </div>
        {story && post.excerpt ? (
          <div
            style={{
              display: "flex",
              marginTop: 36,
              fontSize: 38,
              fontWeight: 600,
              lineHeight: 1.35,
              color: "rgba(255,255,255,0.82)",
            }}
          >
            {post.excerpt.length > 150 ? `${post.excerpt.slice(0, 147).trimEnd()}...` : post.excerpt}
          </div>
        ) : null}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            marginTop: story ? 70 : 26,
            fontSize: story ? 40 : 28,
            fontWeight: 600,
            color: "#ffb37f",
          }}
        >
          {story ? "Devamı yaolmasaydi.com'da" : "yaolmasaydi.com"}
        </div>
      </div>
    </div>,
    { width: w, height: h, fonts },
  );

  return sharp(base)
    .composite([{ input: Buffer.from(overlay) }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toBuffer();
}
