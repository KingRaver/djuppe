import Link from "next/link";
import { GalleryFrame } from "@/components/ui/GalleryFrame";
import type { FeaturedWork as Work } from "@/data/projects";
import styles from "./FeaturedWork.module.css";

const featuredSizes: Record<Work["layout"], string> = {
  landscape: "(max-width: 640px) calc(100vw - 36px), (max-width: 1472px) 57vw, 880px",
  portrait: "(max-width: 640px) calc(100vw - 36px), (max-width: 1220px) 45vw, 550px",
  wide: "(max-width: 640px) calc(100vw - 36px), (max-width: 900px) calc(100vw - 48px), (max-width: 1136px) calc(100vw - 112px), 1024px",
};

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
          <p className={styles.description}>{work.description}</p>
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
          {details.map((photo) => (
            <GalleryFrame key={photo.src} photo={photo} sizes="(max-width: 640px) calc(100vw - 36px), 45vw" />
          ))}
        </div>
      )}
    </article>
  );
}
