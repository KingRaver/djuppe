import { ImageResponse } from "next/og";
import { alpha } from "@/app/_palette/palette";
import { filament } from "./_brand/filament";
import { brandFonts } from "./_brand/fonts";
import { brand, display, mono, scanlines } from "./_brand/tokens";

export const alt = "DJUPPE — Form follows fascination.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const FILL = { position: "absolute", top: 0, right: 0, bottom: 0, left: 0 } as const;

export default async function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          position: "relative",
          background: brand.bg,
          fontFamily: mono,
        }}
      >
        {/* The forge itself: a heat bloom off the right edge, hottest where the ring sits. */}
        <div
          style={{
            ...FILL,
            background: `radial-gradient(circle at 79% 58%, ${alpha(brand.copper, 0.55)} 0%, ${alpha(brand.copper, 0.2)} 24%, ${alpha(brand.copper, 0)} 64%)`,
          }}
        />
        {/* A slate corner on the cold side, so the frame reads as tempered rather than flat. */}
        <div
          style={{
            ...FILL,
            background: `radial-gradient(circle at 6% 4%, ${alpha(brand.cool, 0.55)} 0%, ${alpha(brand.cool, 0)} 50%)`,
          }}
        />
        {/* Drawing-board grid — the engineering half of "engineering × alchemy". */}
        <div
          style={{
            ...FILL,
            background: `repeating-linear-gradient(90deg, ${alpha(brand.text, 0.06)} 0px, ${alpha(brand.text, 0.06)} 1px, ${alpha(brand.text, 0)} 1px, ${alpha(brand.text, 0)} 60px), repeating-linear-gradient(180deg, ${alpha(brand.text, 0.06)} 0px, ${alpha(brand.text, 0.06)} 1px, ${alpha(brand.text, 0)} 1px, ${alpha(brand.text, 0)} 60px)`,
          }}
        />
        <div style={{ ...FILL, background: scanlines, opacity: 0.5 }} />

        <div
          style={{
            ...FILL,
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            padding: "52px 60px",
          }}
        >
          {/* Top rail */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: 17,
              letterSpacing: 6,
              color: brand.muted,
            }}
          >
            <div style={{ display: "flex", alignItems: "center" }}>
              <div style={{ width: 10, height: 10, background: brand.copper, marginRight: 16 }} />
              <span>DJUPPE / FABRICATION STUDIO</span>
            </div>
            <span>LISBON / PT</span>
          </div>

          {/* Headline and filament */}
          <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  display: "flex",
                  flexDirection: "column",
                  fontFamily: display,
                  fontWeight: 800,
                  fontSize: 125,
                  height: 306,
                  justifyContent: "center",
                  lineHeight: 1.02,
                  letterSpacing: -5,
                  color: brand.text,
                }}
              >
                <span>FORM FOLLOWS</span>
                <span>FASCINATION.</span>
              </div>
              <div style={{ display: "flex", alignItems: "center", marginTop: 34 }}>
                <div
                  style={{
                    width: 96,
                    height: 3,
                    background: `linear-gradient(90deg, ${brand.copper} 0%, ${alpha(brand.copper, 0)} 100%)`,
                    marginRight: 22,
                  }}
                />
                <span style={{ fontSize: 21, letterSpacing: 1, color: brand.text }}>
                  Engineered by force. Finished by instinct.
                </span>
              </div>
            </div>

            <img
              src={filament()}
              alt=""
              width={400}
              height={400}
              style={{ position: "absolute", right: -18, top: -15 }}
            />
          </div>

          {/* Bottom rail */}
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              fontSize: 16,
              letterSpacing: 5,
              color: brand.muted,
            }}
          >
            <span>ENGINEERING × ALCHEMY</span>
            <span style={{ color: brand.text }}>DJUPPE.ART</span>
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: await brandFonts() },
  );
}
