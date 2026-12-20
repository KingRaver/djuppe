"use client";

import dynamic from "next/dynamic";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { HeroWordmark } from "@/components/sections/HeroWordmark";
import stillStyles from "./HeroStill.module.css";

const ForgeScene = dynamic(() => import("@/components/three/ForgeScene"), { ssr: false });

function supportsForge() {
  try {
    const context = document.createElement("canvas").getContext("webgl2");
    const supported = Boolean(context?.getExtension("EXT_color_buffer_float"));
    context?.getExtension("WEBGL_lose_context")?.loseContext();
    return supported;
  } catch {
    return false;
  }
}

export function Hero() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const stillRef = useRef<HTMLImageElement>(null);
  const rowRef = useRef<HTMLDivElement>(null);
  const viewport = useRef({ width: 1, height: 1 });
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const pointer = useMemo(() => ({ x: pointerX, y: pointerY }), [pointerX, pointerY]);
  const [canRenderWebGL, setCanRenderWebGL] = useState(false);
  const [scene, setScene] = useState<"still" | "fading" | "live">("still");
  const [stillLoaded, setStillLoaded] = useState(false);
  const [inView, setInView] = useState(true);
  const firstFrame = useCallback(() => setScene("fading"), []);
  const showStill = useCallback(() => {
    setCanRenderWebGL(false);
    setScene("still");
  }, []);

  // The hero used to leave at exactly the speed of the page. Separating the ribbon from the
  // type on the way out is what gives the top of the page any depth on scroll.
  const { scrollY, scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const ribbonMaskPosition = useTransform(scrollY, (value) => `0 ${Math.max(0, value)}px`);
  const sceneY = useTransform(scrollYProgress, [0, 1], [0, 170]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.72], [1, 0]);

  // Cached so pointermove never reads layout.
  useEffect(() => {
    function measure() {
      viewport.current = { width: window.innerWidth, height: window.innerHeight };
    }
    measure();
    window.addEventListener("resize", measure, { passive: true });
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const still = stillRef.current;
    if (!still) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let disposed = false;
    let frame = 0;
    function check() {
      window.cancelAnimationFrame(frame);
      if (preference.matches) {
        showStill();
        return;
      }
      frame = window.requestAnimationFrame(() => {
        const lowPowerMobile = window.innerWidth < 600 && (navigator.hardwareConcurrency ?? 8) <= 4;
        setCanRenderWebGL(!lowPowerMobile && supportsForge());
      });
    }
    // Let the browser fetch and decode the chosen framing before loading the 3D bundle.
    // If the image fails, the canvas can still provide the artwork.
    const afterDecode = (loaded: boolean) => {
      if (disposed) return;
      setStillLoaded(loaded);
      preference.addEventListener("change", check);
      check();
    };
    void still.decode().then(() => afterDecode(true), () => afterDecode(false));
    return () => {
      disposed = true;
      window.cancelAnimationFrame(frame);
      preference.removeEventListener("change", check);
    };
  }, [showStill]);

  // The ribbon fades out above the bottom row, whose height depends on how the labels wrap.
  useEffect(() => {
    const section = sectionRef.current;
    const row = rowRef.current;
    if (!section || !row) return;
    const observer = new ResizeObserver(() => section.style.setProperty("--row-top", `${row.offsetTop}px`));
    observer.observe(section);
    observer.observe(row);
    return () => observer.disconnect();
  }, []);

  // The forge costs frames the rest of the page needs once it is scrolled past.
  useEffect(() => {
    const node = sectionRef.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setInView(entry.isIntersecting), { threshold: 0 });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const handlePointer = useCallback(
    (event: React.PointerEvent<HTMLElement>) => {
      if (event.pointerType === "touch") return;
      const { width, height } = viewport.current;
      pointerX.set((event.clientX / width) * 2 - 1);
      pointerY.set(-((event.clientY / height) * 2 - 1));
    },
    [pointerX, pointerY],
  );

  return (
    <section ref={sectionRef} className="hero" data-surface="hero" aria-labelledby="hero-title" onPointerMove={handlePointer}>
      <motion.div className="hero-ribbon" aria-hidden="true" style={reduceMotion ? undefined : { maskPosition: ribbonMaskPosition }}>
        <motion.div className="hero-scene" data-scene={scene} style={canRenderWebGL ? { y: sceneY } : undefined}>
          <picture className={`hero-still ${stillStyles.preview}`} data-still-loaded={stillLoaded || undefined}>
            <source media="(max-width: 599px) and (max-aspect-ratio: 2/3)" srcSet="/images/hero/ribbon-phone.webp" />
            {/* Pre-encoded, transparent stills match the canvas framing and bypass runtime optimization. */}
            <img ref={stillRef} alt="" src="/images/hero/ribbon-desktop.webp" fetchPriority="high" />
          </picture>
          {canRenderWebGL && (
            <div className="hero-live" onTransitionEnd={(event) => {
              if (event.target === event.currentTarget && event.propertyName === "opacity" && scene === "fading") {
                setScene("live");
              }
            }}>
              <ForgeScene pointer={pointer} active={inView} moving={scene === "live"} onFirstFrame={firstFrame} onContextLost={showStill} />
            </div>
          )}
        </motion.div>
        <motion.div className="hero-fade" style={reduceMotion ? undefined : { y: contentY }} />
      </motion.div>
      {/* Grain and scanlines were defined in the brand tokens but only ever applied to the
          OG card, so the share image was better textured than the page. Sits under the copy
          layer on purpose — atmosphere belongs on the imagery, not on the type. */}
      <div className="hero-grain" aria-hidden="true" />
      <motion.div
        className="hero-content container-wide"
        style={reduceMotion ? undefined : { y: contentY, opacity: contentOpacity }}
      >
        <h1 id="hero-title" className="hero-title display">
          <span className="hero-title-label sr-only forced-colors:not-sr-only">Djuppe</span>
          <HeroWordmark />
        </h1>
        <div ref={rowRef} className="hero-bottom mono">
          <a className="hero-enter" href="#work">
            <span aria-hidden="true">↓</span><span>Descend / 01</span>
          </a>
          <div className="hero-spec">Obj. F–001<br />316L / forged section</div>
          <div className="hero-spec">1620 × 980 × 240<br />Surface / 683 K</div>
        </div>
      </motion.div>
    </section>
  );
}
