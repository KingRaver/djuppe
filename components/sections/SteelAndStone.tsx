"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type MouseEvent } from "react";
import type { GalleryPhoto } from "@/data/projects";
import { steelAndStone, steelSections } from "@/data/steelAndStone";
import styles from "./SteelAndStone.module.css";

const { title, category, photos } = steelAndStone;
const [displays, ...sections] = steelSections;

const sizes = {
  displays: [
    "(max-width: 900px) 90vw, (max-width: 1493px) 60vw, 900px",
    "(max-width: 660px) 90vw, (max-width: 900px) 49vw, (max-width: 1493px) 27vw, 405px",
  ],
  wall: [
    "(max-width: 660px) 90vw, (max-width: 1222px) 66vw, 810px",
    "(max-width: 660px) 65vw, (max-width: 1222px) 21vw, 256px",
  ],
  stands: "(max-width: 900px) 44vw, (max-width: 1493px) 20vw, 294px",
  table: "(max-width: 660px) 90vw, (max-width: 1244px) 44vw, 542px",
};

export function SteelAndStone() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const current = index === null ? null : photos[index];

  function open(event: MouseEvent<HTMLAnchorElement>, photo: GalleryPhoto) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (typeof dialog.current?.showModal !== "function") return;

    event.preventDefault();
    setIndex(photos.findIndex((frame) => frame.src === photo.src));
    dialog.current.showModal();
  }

  function step(direction: number) {
    setIndex((previous) => previous === null ? null : (previous + direction + photos.length) % photos.length);
  }

  function frame(photo: GalleryPhoto, imageSizes: string) {
    const lead = photo.src === photos[0].src;
    return (
      <a
        key={photo.src}
        className={styles.frame}
        href={photo.src}
        onClick={(event) => open(event, photo)}
        aria-haspopup="dialog"
      >
        <Image
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          sizes={imageSizes}
          loading={lead ? "eager" : undefined}
          fetchPriority={lead ? "high" : undefined}
        />
        <span className={styles.caption}>
          <span>{photo.caption}</span>
          <span className={styles.expand} aria-hidden="true">↗</span>
        </span>
      </a>
    );
  }

  return (
    <div className={styles.gallery} id="top">
      <header className={styles.slate}>
        <div className={styles.bar}>
          <Link className={styles.brand} href="/" aria-label="Djuppe, home">Djuppe</Link>
          <nav aria-label="Gallery sections">
            {steelSections.map((section) => (
              <a key={section.id} href={`#${section.id}`}>
                {section.id === "stands" ? "Stands" : section.title}
              </a>
            ))}
          </nav>
        </div>
      </header>

      <main id="main-content">
        <div className={styles.heading}>
          <p className={styles.kicker}>{category}</p>
          <h1>{title}</h1>
        </div>
        <section className={styles.displays} id={displays.id} aria-labelledby="displays-title">
          {frame(displays.photos[0], sizes.displays[0])}
          <div className={styles.aside}>
            <div>
              <h2 id="displays-title">{displays.title}</h2>
              <p>Each steel frame holds a rough block of stone. Objects and textiles rest on the thin plane above it.</p>
            </div>
            {frame(displays.photos[1], sizes.displays[1])}
          </div>
        </section>

        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className={section.id === "stands" ? styles.slate : undefined}
            aria-labelledby={`${section.id}-title`}
          >
            <div className={styles.section}>
              <h2 id={`${section.id}-title`}>{section.title}</h2>
              <div className={styles[section.id]}>
                {section.photos.map((photo, position) =>
                  frame(photo, section.id === "wall" ? sizes.wall[position] : sizes[section.id]),
                )}
              </div>
            </div>
          </section>
        ))}
      </main>

      <footer className={styles.slate}>
        <div className={styles.bar}>
          <Link href="/#works-register">Djuppe / {title}</Link>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>

      <dialog
        className={styles.viewer}
        ref={dialog}
        aria-label="Photo viewer"
        onClose={() => setIndex(null)}
        onKeyDown={(event) => {
          if (event.key === "ArrowLeft") step(-1);
          if (event.key === "ArrowRight") step(1);
        }}
      >
        <div className={styles.controls}>
          <span aria-live="polite">{current && `${current.section} / ${current.caption}`}</span>
          <button type="button" onClick={() => dialog.current?.close()}>Close ×</button>
        </div>
        {current && (
          <Image
            key={current.src}
            className={current.height < 490 ? styles.small : undefined}
            src={current.src}
            alt={current.alt}
            width={current.width}
            height={current.height}
            unoptimized
          />
        )}
        <div className={styles.controls}>
          <button type="button" onClick={() => step(-1)}>← Previous</button>
          <span className={styles.position}>{index !== null && `${index + 1} / ${photos.length}`}</span>
          <button type="button" onClick={() => step(1)}>Next →</button>
        </div>
      </dialog>
    </div>
  );
}
