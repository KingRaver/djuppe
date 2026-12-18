"use client";

import { workshopAndFabrication, workshopSections } from "@/data/workshopAndFabrication";
import { ProjectGallery } from "./ProjectGallery";
import gallery from "./ProjectGallery.module.css";
import styles from "./WorkshopAndFabrication.module.css";

const { title, category, photos } = workshopAndFabrication;

const profile = "(max-width: 900px) 30vw, (max-width: 1493px) 19vw, 283px";
const upright = "(max-width: 660px) 44vw, (max-width: 1493px) 25vw, 373px";
const plates = "(max-width: 660px) 90vw, (max-width: 1493px) 38vw, 550px";
const enclosure = "(max-width: 660px) 44vw, (max-width: 1493px) 23vw, 342px";
const sizes = {
  forming: [
    `(max-width: 660px) 61vw, ${profile}`,
    profile,
    profile,
    "(max-width: 660px) 90vw, (max-width: 900px) 60vw, (max-width: 1493px) 28vw, 419px",
  ],
  stands: [upright, upright, plates, plates],
  enclosures: [enclosure, enclosure, "(max-width: 660px) 90vw, (max-width: 1493px) 41vw, 608px"],
  objects: [
    "(max-width: 660px) 90vw, (max-width: 1493px) 42vw, 625px",
    "(max-width: 660px) 27vw, (max-width: 1493px) 14vw, 198px",
    "(max-width: 660px) 63vw, (max-width: 1493px) 32vw, 469px",
  ],
};

export function WorkshopAndFabrication() {
  return (
    <ProjectGallery
      className={styles.workshop}
      sections={workshopSections}
      photos={photos}
      footerTitle="Workshop"
    >
      {(frame) => (
        <>
          <div className={`${gallery.wrap} ${styles.heading}`}>
            <p className={gallery.kicker}>
              {category}
              <span>{photos.length} photographs</span>
            </p>
            <h1>{title.replace("& ", "&\u00a0")}</h1>
          </div>
          {workshopSections.map(({ id, title, photos }) => (
            <section
              key={id}
              id={id}
              className={id === "stands" || id === "objects" ? gallery.slate : undefined}
              aria-labelledby={`${id}-title`}
            >
              <div className={`${gallery.wrap} ${styles.grid} ${styles[id]}`}>
                <div className={styles.title}>
                  <h2 id={`${id}-title`}>{title}</h2>
                  {id === "forming" && (
                    <p>A stack of folded sheets on the bench. Held up to the light, a single piece shows the angle of each fold.</p>
                  )}
                </div>
                {photos.map((photo, index) => frame(photo, sizes[id][index]))}
              </div>
            </section>
          ))}
        </>
      )}
    </ProjectGallery>
  );
}
