"use client";

import dynamic from "next/dynamic";
import { motion, useMotionValue, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { ForgeFallback } from "@/components/three/ForgeFallback";
import { HeroWordmark } from "@/components/sections/HeroWordmark";

const ForgeScene = dynamic(() => import("@/components/three/ForgeScene"), { ssr: false });

export function Hero() {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const viewport = useRef({ width: 1, height: 1 });
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const pointer = useMemo(() => ({ x: pointerX, y: pointerY }), [pointerX, pointerY]);
  const [canRenderWebGL, setCanRenderWebGL] = useState(false);
  const [sceneReady, setSceneReady] = useState(false);
  const [inView, setInView] = useState(true);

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
    const frame = window.requestAnimationFrame(() => {
      try {
        const canvas = document.createElement("canvas");
        const hasContext = Boolean(canvas.getContext("webgl2") || canvas.getContext("webgl"));
        const lowPowerMobile = window.innerWidth < 600 && (navigator.hardwareConcurrency ?? 8) <= 4;
        setCanRenderWebGL(hasContext && !lowPowerMobile && !reduceMotion);
      } catch {
        setCanRenderWebGL(false);
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [reduceMotion]);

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
      <motion.div className="hero-ribbon" aria-hidden="true" style={{ maskPosition: ribbonMaskPosition }}>
        <ForgeFallback dimmed={sceneReady} />
        {canRenderWebGL && (
          <motion.div className="hero-scene" style={reduceMotion ? undefined : { y: sceneY }}>
            <ForgeScene pointer={pointer} active={inView} onReady={() => setSceneReady(true)} />
          </motion.div>
        )}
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
        <div className="hero-bottom mono">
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
