"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { SurfaceName } from "@/app/_palette/palette";
import { PaletteSwitch } from "./ui/PaletteSwitch";

const links = [
  { href: "/#work", id: "work", label: "Work" },
  { href: "/#process", id: "process", label: "Process" },
  { href: "/#about", id: "about", label: "About" },
  { href: "/#contact", id: "contact", label: "Contact" },
];

/**
 * The shorter (mobile) .nav-inner height. Used to shrink the observer root so the bar's
 * wordmark only returns once the display title is genuinely behind the bar — erring to the
 * smaller value keeps it standing down a few pixels longer rather than a few too few.
 */
const NAV_HEIGHT = 66;

/** The surface at the top of each page that doesn't open on the hero's. */
type TopSurfaces = Record<string, SurfaceName>;

export function Navigation({ topSurfaces }: { topSurfaces: TopSurfaces }) {
  const pathname = usePathname();
  // These galleries have their own section navigation.
  if (["/work/stone-displays", "/work/workshop-and-fabrication", "/work/flowers"].includes(pathname)) return null;
  return <SiteNavigation pathname={pathname} topSurface={topSurfaces[pathname] ?? "hero"} />;
}

function SiteNavigation({ pathname, topSurface }: { pathname: string; topSurface: SurfaceName }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState<string | null>(null);
  const [scrollState, setScrollState] = useState<"top" | "scrolled" | "condensed">("top");
  // What the bar is over, once it has looked. Tied to the route so a new page never inherits it.
  const [beneath, setBeneath] = useState<{ pathname: string; surface: string } | null>(null);
  // The menu outlives `open` while it slides away, and the bar has to stay dressed for it.
  const [menuLeaving, setMenuLeaving] = useState(false);
  const headerRef = useRef<HTMLElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  // Starts true so the homepage never paints two wordmarks on the first frame; gated by the
  // route below rather than reset here, since only the homepage renders a display title.
  const [heroTitleVisible, setHeroTitleVisible] = useState(true);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const menu = menuRef.current;
    menu?.querySelector<HTMLAnchorElement>("a[href]")?.focus();

    function close() {
      setOpen(false);
      toggleRef.current?.focus();
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        close();
        return;
      }
      if (event.key !== "Tab" || !menu) return;
      const focusable = Array.from(menu.querySelectorAll<HTMLElement>("a[href], button:not([disabled])"));
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    // The panel and its toggle only exist below 900px; a resize past that would strand it open.
    const desktop = window.matchMedia("(min-width: 901px)");
    function handleBreakpoint() {
      if (desktop.matches) setOpen(false);
    }

    window.addEventListener("keydown", handleKeyDown);
    desktop.addEventListener("change", handleBreakpoint);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      desktop.removeEventListener("change", handleBreakpoint);
    };
  }, [open]);

  useEffect(() => {
    if (pathname !== "/") return;
    const targets = links
      .map((link) => document.getElementById(link.id))
      .filter((node): node is HTMLElement => Boolean(node));
    if (!targets.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting)[0];
        if (visible) setCurrent(visible.target.id);
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    targets.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, [pathname]);

  // Two DJUPPE wordmarks on screen at once is one too many, so the bar's copy stands down
  // for as long as the hero is printing it at display size.
  useEffect(() => {
    const title = document.getElementById("hero-title");
    if (!title) return;

    const observer = new IntersectionObserver(([entry]) => setHeroTitleVisible(entry.isIntersecting), {
      rootMargin: `-${NAV_HEIGHT}px 0px 0px 0px`,
      threshold: 0,
    });
    observer.observe(title);
    return () => observer.disconnect();
  }, [pathname]);

  // Fill the bar as soon as the page scrolls, then shorten it once its original height has passed.
  useEffect(() => {
    function handleScroll() {
      const { scrollY } = window;
      setScrollState(scrollY > NAV_HEIGHT ? "condensed" : scrollY > 0 ? "scrolled" : "top");
    }
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // The bar wears the palette roles of whichever surface is under it.
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    let frame = 0;

    function measure(bar: HTMLElement) {
      frame = 0;
      const surface = document
        .elementsFromPoint(window.innerWidth / 2, bar.offsetHeight / 2)
        .find((element) => !bar.contains(element) && !element.closest(".mobile-menu"))
        ?.closest<HTMLElement>("[data-surface]")?.dataset.surface;
      if (surface) setBeneath({ pathname, surface });
    }
    function schedule() {
      frame ||= requestAnimationFrame(() => measure(header!));
    }

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    // Content can move under the bar without a scroll, as images and fonts arrive.
    const layout = new ResizeObserver(schedule);
    layout.observe(document.body);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      layout.disconnect();
    };
  }, [pathname]);

  // The section links point back to the homepage, so nothing is "current" while off it.
  const currentSection = pathname === "/" ? current : null;
  // Only the homepage prints DJUPPE at display size, so only there does the bar stand down.
  const wordmarkStandby = pathname === "/" && heroTitleVisible && !open;

  const menuShowing = open || menuLeaving;
  const surface = menuShowing ? "gallery" : beneath?.pathname === pathname ? beneath.surface : topSurface;

  return (
    <>
      <header
        ref={headerRef}
        className="nav"
        data-surface={surface}
        data-scrolled={scrollState !== "top" ? "true" : undefined}
        data-condensed={scrollState === "condensed" ? "true" : undefined}
        data-menu={menuShowing ? "true" : undefined}
      >
        <div className="nav-inner container-wide">
          <Link
            className="wordmark"
            href="/"
            aria-label="Djuppe, home"
            data-standby={wordmarkStandby ? "true" : undefined}
          >
            DJUPPE
          </Link>
          <nav className="nav-links" aria-label="Primary navigation">
            {links.map((link) => (
              <Link key={link.href} href={link.href} aria-current={currentSection === link.id ? "location" : undefined}>
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="workshop-status" aria-label="Workshop status: active">
            <span className="status-dot" aria-hidden="true" />
            Workshop / active
          </div>
          <button
            ref={toggleRef}
            type="button"
            className={`menu-toggle ${open ? "is-open" : ""}`}
            aria-expanded={open}
            aria-controls="mobile-navigation"
            aria-label={open ? "Close navigation" : "Open navigation"}
            onClick={() => {
              setOpen((value) => !value);
              setMenuLeaving(true);
            }}
          >
            <span /><span />
          </button>
          <PaletteSwitch />
        </div>
      </header>
      <AnimatePresence onExitComplete={() => setMenuLeaving(false)}>
        {open && (
          <motion.nav
            ref={menuRef}
            id="mobile-navigation"
            className="mobile-menu"
            data-surface="gallery"
            aria-label="Mobile navigation"
            initial={reduceMotion ? false : { y: "-100%" }}
            animate={{ y: 0 }}
            exit={{ y: "-100%" }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          >
            {links.map((link, index) => (
              <motion.div
                key={link.href}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.06 }}
              >
                <Link
                  href={link.href}
                  aria-current={currentSection === link.id ? "location" : undefined}
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </motion.div>
            ))}
            <div className="mobile-menu-meta mono">
              <span>Workshop / active</span><span>Lisbon / PT</span>
            </div>
            <PaletteSwitch label="Palette" />
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
