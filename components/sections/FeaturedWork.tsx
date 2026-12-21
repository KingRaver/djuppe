import Link from "next/link";
import type { CSSProperties } from "react";
import { GalleryFrame } from "@/components/ui/GalleryFrame";
import type { FeaturedWork as Work, GalleryPhoto } from "@/data/projects";
import styles from "./FeaturedWork.module.css";

const featuredSizes: Record<Work["layout"], string> = {
  landscape: "(max-width: 640px) calc(100vw - 36px), (max-width: 1472px) 57vw, 880px",
  portrait: "(max-width: 640px) calc(100vw - 36px), (max-width: 1220px) 45vw, 550px",
  wide: "(max-width: 640px) calc(100vw - 36px), (max-width: 900px) calc(100vw - 48px), (max-width: 1136px) calc(100vw - 112px), 1024px",
};

const ratio = (photo: GalleryPhoto) => photo.width / photo.height;

// Columns follow the photo ratios so every photograph in a row has the same height.
function detailRow(photos: GalleryPhoto[]) {
  const total = photos.reduce((sum, photo) => sum + ratio(photo), 0);

  return (
    <div
      key={photos[0].src}
      className={styles.row}
      style={{ "--columns": photos.map((photo) => `minmax(0, ${ratio(photo)}fr)`).join(" ") } as CSSProperties}
    >
      {photos.map((photo) => {
        const share = ratio(photo) / total;
        return (
          <GalleryFrame
            key={photo.src}
            photo={photo}
            sizes={`(max-width: 640px) calc(100vw - 36px), (max-width: 1472px) ${Math.ceil(share * 92)}vw, ${Math.ceil(share * 1360)}px`}
          />
        );
      })}
    </div>
  );
}

export function FeaturedWork({ work, detail = false }: { work: Work; detail?: boolean }) {
  const [lead, ...details] = work.photos;
  const Heading = detail ? "h1" : "h3";

  return (
    <article
      className={styles.work}
      data-layout={work.layout}
      data-surface={work.layout === "wide" ? "gallery" : "panel"}
      aria-labelledby={`${work.slug}-title`}
    >
      <div className={styles.layout}>
        <div className={styles.intro}>
          <p className={`mono ${styles.category}`}>{work.category}</p>
          <Heading className={`display ${styles.title}`} id={`${work.slug}-title`}>
            {work.title}
          </Heading>
          {work.description && <p className={styles.description}>{work.description}</p>}
          {!detail && (
            <Link href={`/work/${work.slug}`} className={`mono ${styles.link}`} aria-label={`View project: ${work.title}`}>
              View project <span aria-hidden="true">↗</span>
            </Link>
          )}
        </div>
        <div className={styles.lead}>
          <GalleryFrame
            photo={lead}
            sizes={featuredSizes[work.layout]}
            eager={detail}
            link={!detail && work.linkLead ? { href: `/work/${work.slug}`, label: `${work.title} gallery` } : undefined}
          />
        </div>
      </div>
      {detail && details.length > 0 && (
        <div className={styles.details}>
          {(work.detailRows ?? [details.length]).map((count, index, counts) => {
            const start = counts.slice(0, index).reduce((sum, size) => sum + size, 0);
            return detailRow(details.slice(start, start + count));
          })}
        </div>
      )}
    </article>
  );
}
