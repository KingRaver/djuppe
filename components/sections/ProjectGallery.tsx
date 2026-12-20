import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type MouseEvent, type ReactNode } from "react";
import type { GalleryPhoto } from "@/data/projects";
import { PaletteSwitch } from "../ui/PaletteSwitch";
import styles from "./ProjectGallery.module.css";

type ProjectGalleryProps = {
  sections: readonly { id: string; title: string; label?: string }[];
  photos: readonly (GalleryPhoto & { section: string })[];
  footerTitle: string;
  className?: string;
  children: (frame: (photo: GalleryPhoto, sizes: string) => ReactNode) => ReactNode;
};

// Both gallery layouts use the same direct image links and full-frame viewer.
export function ProjectGallery({ sections, photos, footerTitle, className = "", children }: ProjectGalleryProps) {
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
    <div className={`${styles.gallery} ${className}`} data-surface="gallery" id="top">
      <header data-surface="panel">
        <div className={styles.bar}>
          <Link className={styles.brand} href="/" aria-label="Djuppe, home">Djuppe</Link>
          <nav aria-label="Gallery sections">
            {sections.map((section) => (
              <a key={section.id} href={`#${section.id}`}>
                {section.label ?? section.title}
              </a>
            ))}
          </nav>
          <PaletteSwitch />
        </div>
      </header>

      <main id="main-content">
        {children(frame)}
      </main>

      <footer data-surface="panel">
        <div className={styles.bar}>
          <Link href="/#works-register">Djuppe / {footerTitle}</Link>
          <a href="#top">Back to top ↑</a>
        </div>
      </footer>

      <dialog
        className={styles.viewer}
        data-surface="panel"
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
