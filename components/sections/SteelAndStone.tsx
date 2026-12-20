"use client";

import { steelAndStone, steelSections } from "@/data/steelAndStone";
import { ProjectGallery } from "./ProjectGallery";
import gallery from "./ProjectGallery.module.css";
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
  rail: "(max-width: 660px) 90vw, (max-width: 1493px) 35vw, 520px",
  table: "(max-width: 660px) 90vw, (max-width: 1244px) 44vw, 542px",
};

export function SteelAndStone() {
  return (
    <ProjectGallery sections={steelSections} photos={photos} footerTitle={title}>
      {(frame) => (
        <>
          <div className={styles.heading}>
            <p className={gallery.kicker}>{category}</p>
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
              data-surface={section.id === "stands" || section.id === "rail" ? "panel" : undefined}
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
        </>
      )}
    </ProjectGallery>
  );
}
