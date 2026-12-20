"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState, type MouseEvent } from "react";
import type { GalleryPhoto } from "@/data/projects";
import styles from "./GalleryFrame.module.css";

type GalleryFrameProps = {
  photo: GalleryPhoto;
  sizes: string;
  eager?: boolean;
  /** When set, the photograph itself links here. */
  link?: { href: string; label: string };
};

export function GalleryFrame({ photo, sizes, eager, link }: GalleryFrameProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [viewed, setViewed] = useState(false);

  function openFrame(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (typeof dialog.current?.showModal !== "function") return;

    event.preventDefault();
    setViewed(true);
    dialog.current.showModal();
  }

  const image = (
    <Image
      src={photo.src}
      alt={photo.alt}
      width={photo.width}
      height={photo.height}
      sizes={sizes}
      loading={eager ? "eager" : undefined}
      fetchPriority={eager ? "high" : undefined}
      className={styles.photo}
    />
  );

  return (
    <figure className={styles.frame} style={{ maxWidth: photo.width / 2 }}>
      {link ? <Link href={link.href} aria-label={link.label}>{image}</Link> : image}
      <figcaption className={styles.caption}>
        {photo.caption && <span>{photo.caption}</span>}
        <a className="mono" href={photo.src} onClick={openFrame}>
          View full frame <span aria-hidden="true">↗</span>
        </a>
      </figcaption>
      <dialog ref={dialog} className={styles.dialog} data-surface="panel" aria-label="Full-frame photograph">
        <form method="dialog" className={styles.controls}>
          <button type="submit" className="mono">Close</button>
        </form>
        {viewed && (
          <Image
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            unoptimized
          />
        )}
      </dialog>
    </figure>
  );
}
