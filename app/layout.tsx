import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Navigation } from "@/components/Navigation";
import { InlineScript } from "@/components/ui/InlineScript";
import { PaletteSync } from "@/components/ui/PaletteSync";
import { works } from "@/data/projects";
import { site } from "@/data/site";
import { restoreScript } from "./_palette/choice";
import { DEFAULT_PALETTE, createPalettes, paletteCss } from "./_palette/palette";
import "./globals.css";

const palette = paletteCss();
const restore = restoreScript();

// Lets the header take the right colors in the server's HTML, before it can measure.
const topSurfaces = Object.fromEntries(
  works.map((work) => [`/work/${work.slug}`, "layout" in work ? ("panel" as const) : ("gallery" as const)]),
);

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: "%s — DJUPPE",
  },
  description: site.description,
  keywords: ["Djuppe", "metal sculpture", "fabrication", "industrial design", "kinetic sculpture", "Lisbon"],
  authors: [{ name: "Djuppe" }],
  creator: "Djuppe",
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "DJUPPE",
    url: "/",
    title: site.title,
    description: site.description,
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: "DJUPPE — Form follows fascination." }],
  },
  // WhatsApp reads the apple-touch icon when it cannot fetch og:image in time.
  appleWebApp: { title: "DJUPPE", statusBarStyle: "black-translucent", capable: true },
  // Only the card type is pinned here. Hardcoding twitter title/description/images
  // made them override every child route, so project pages advertised the homepage
  // card to X while sending their own to WhatsApp and Telegram. Left unset, Next
  // fills them from each route's own title, description and opengraph-image file.
  twitter: { card: "summary_large_image" },
  alternates: { canonical: "/" },
};

export const viewport: Viewport = {
  themeColor: createPalettes()[DEFAULT_PALETTE].themeColor,
  colorScheme: "dark",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    // The restore script may change data-palette before React arrives.
    <html lang="en" data-palette={DEFAULT_PALETTE} suppressHydrationWarning>
      <body data-surface="hero">
        {/* First in the body: it runs before anything paints, and the theme-color tag is already there. */}
        <InlineScript html={restore} />
        <PaletteSync />
        {/* React hoists this into the head, so the roles exist at first paint. */}
        <style href="palette" precedence="palette">{palette}</style>
        <a
          href="#main-content"
          className="skip-link fixed left-4 top-3 z-200 -translate-y-20 px-4 py-3 font-mono text-xs focus:translate-y-0"
          data-surface="gallery"
        >
          Skip to content
        </a>
        <Navigation topSurfaces={topSurfaces} />
        {children}
      </body>
    </html>
  );
}
