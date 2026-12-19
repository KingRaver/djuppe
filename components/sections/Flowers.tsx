"use client";

import { flowers, flowerSections } from "@/data/flowers";
import { ProjectGallery } from "./ProjectGallery";
import gallery from "./ProjectGallery.module.css";
import styles from "./Flowers.module.css";

const { title, category, photos } = flowers;
const [waterfront, workbench, details] = flowerSections;

const pair = "(max-width: 660px) 90vw, (max-width: 1493px) 44vw, 656px";
const third = "(max-width: 660px) 44vw, (max-width: 1493px) 29vw, 431px";
const sizes = {
  waterfront: [pair, pair],
  workbench: [
    "(max-width: 660px) 90vw, (max-width: 1493px) 62vw, 926px",
    "(max-width: 660px) 38vw, (max-width: 1493px) 27vw, 391px",
    third,
    third,
    "(max-width: 660px) 51vw, (max-width: 1493px) 29vw, 431px",
  ],
  details: [
    "(max-width: 660px) 90vw, (max-width: 1493px) 59vw, 886px",
    "(max-width: 660px) 90vw, (max-width: 1493px) 29vw, 431px",
    third,
    third,
  ],
};

export function Flowers() {
  return (
    <ProjectGallery
      className={styles.flowers}
      sections={flowerSections}
      photos={photos}
      footerTitle={title}
    >
      {(frame) => {
        const bench = workbench.photos.map((photo, index) => frame(photo, sizes.workbench[index]));

        return (
          <>
            <div className={`${gallery.wrap} ${styles.heading}`}>
              <p className={gallery.kicker}>
                {category}
                <span>{photos.length} photographs</span>
              </p>
              <h1>{title}</h1>
            </div>

            <section id={waterfront.id} aria-labelledby="waterfront-title">
              <div className={`${gallery.wrap} ${styles.grid} ${styles.waterfront}`}>
                <div className={styles.title}>
                  <h2 id="waterfront-title">{waterfront.title}</h2>
                </div>
                {waterfront.photos.map((photo, index) => frame(photo, sizes.waterfront[index]))}
              </div>
            </section>

            <section id={workbench.id} className={gallery.slate} aria-labelledby="workbench-title">
              <div className={`${gallery.wrap} ${styles.grid} ${styles.workbench}`}>
                <div className={styles.title}>
                  <h2 id="workbench-title">{workbench.title}</h2>
                </div>
                <div className={styles.top}>{bench.slice(0, 2)}</div>
                {bench.slice(2)}
              </div>
            </section>

            <section id={details.id} aria-labelledby="details-title">
              <div className={`${gallery.wrap} ${styles.grid} ${styles.details}`}>
                <div className={styles.title}>
                  <h2 id="details-title">{details.title}</h2>
                  <p>Red, white and clear petals, layered around a small centre.</p>
                </div>
                {details.photos.map((photo, index) => frame(photo, sizes.details[index]))}
              </div>
            </section>
          </>
        );
      }}
    </ProjectGallery>
  );
}
