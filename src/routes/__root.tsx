import { THEME_BOOT_SCRIPT } from "@/components/ThemeToggle";
import {
  createRootRoute,
  HeadContent,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "@tanstack/react-router";
import { AuthProvider } from "@/lib/auth/provider";
import { PreviewHostBridge } from "@/components/preview-host-bridge";
import { Toaster } from "sonner";
import { getSiteListsAction } from "@/lib/public-actions";
import appCss from "../styles.css?url";

const APP_NAME = "Ya Olmasaydı";

export const Route = createRootRoute({
  // Slider / sidebar / footer listeleri: admin panelinden eklenen yazılar da
  // görünsün diye veritabanından gelir. 5 dk boyunca istemcide tekrar sorulmaz.
  loader: () => getSiteListsAction(),
  staleTime: 5 * 60_000,
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: APP_NAME },
      {
        name: "description",
        content:
          "Hazır olun, dünyanın en ilginç hikayeleri sizlerle! Ya Olmasaydı serisinde sıra dışı konuları keşfedin.",
      },
      { name: "theme-color", content: "#ffffff" },
      // Site geneli paylaşım varsayılanları — sayfalar kendi değerleriyle ezer
      { property: "og:site_name", content: APP_NAME },
      { property: "og:locale", content: "tr_TR" },
      { property: "og:type", content: "website" },
      { property: "og:title", content: APP_NAME },
      {
        property: "og:description",
        content:
          "Hazır olun, dünyanın en ilginç hikayeleri sizlerle! Ya Olmasaydı serisinde sıra dışı konuları keşfedin.",
      },
      { property: "og:image", content: "https://yaolmasaydi.com/og-logo.jpg" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:site", content: "@yaolmasaydicom" },
    ],
    links: [
      { rel: "icon", type: "image/x-icon", href: "/favicon.ico" },
      { rel: "shortcut icon", href: "/favicon.ico" },
      {
        rel: "icon",
        type: "image/png",
        sizes: "48x48",
        href: "/favicon-48x48.png",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "96x96",
        href: "/favicon-96x96.png",
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "192x192",
        href: "/favicon-192x192.png",
      },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
      {
        rel: "apple-touch-icon",
        sizes: "180x180",
        href: "/apple-touch-icon.png",
      },
      { rel: "stylesheet", href: appCss },
      {
        rel: "alternate",
        type: "application/rss+xml",
        title: "Ya Olmasaydı RSS",
        href: "https://yaolmasaydi.com/rss.xml",
      },
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      {
        rel: "preconnect",
        href: "https://fonts.gstatic.com",
        crossOrigin: "anonymous",
      },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Kumbh+Sans:wght@400;500;600;700&family=Open+Sans:ital,wght@0,400;0,600;0,700;1,400&display=swap",
      },
    ],
    scripts: [
      { children: THEME_BOOT_SCRIPT },
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@graph": [
            {
              "@type": "Organization",
              "@id": "https://yaolmasaydi.com/#organization",
              name: APP_NAME,
              url: "https://yaolmasaydi.com/",
              logo: {
                "@type": "ImageObject",
                url: "https://yaolmasaydi.com/images/logo.png",
                width: 400,
                height: 150,
              },
              sameAs: [
                "https://x.com/yaolmasaydicom/",
                "https://www.facebook.com/people/Ya-Olmasayd%C4%B1/61560369372118/",
                "https://www.instagram.com/yaolmasaydicom/",
              ],
            },
            {
              "@type": "WebSite",
              "@id": "https://yaolmasaydi.com/#website",
              url: "https://yaolmasaydi.com/",
              name: APP_NAME,
              description:
                "Hazır olun, dünyanın en ilginç hikayeleri sizlerle! Ya Olmasaydı serisinde sıra dışı konuları keşfedin.",
              publisher: {
                "@id": "https://yaolmasaydi.com/#organization",
              },
              potentialAction: {
                "@type": "SearchAction",
                target: "https://yaolmasaydi.com/ara?q={search_term_string}",
                "query-input": "required name=search_term_string",
              },
              inLanguage: "tr",
            },
          ],
        }),
      },
    ],
  }),
  component: () => (
    <html lang="tr" suppressHydrationWarning>
      <head>
        <HeadContent />
      </head>
      <body>
        <PreviewHostBridge />
        <AuthProvider>
          <Outlet />
          <ScrollRestoration />
          <Toaster position="bottom-center" richColors />
        </AuthProvider>
        <Scripts />
      </body>
    </html>
  ),
});
