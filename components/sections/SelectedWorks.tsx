import Link from "next/link";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { ProjectMedia } from "@/components/ui/ProjectMedia";
import { featuredWorks, getProject, works } from "@/data/projects";
import styles from "./SelectedWorks.module.css";

export function SelectedWorks() {
  const observationTower = getProject("observation-tower");
  const quintaMiraRio = getProject("quinta-mira-rio");

  return (
    <section id="work" aria-labelledby="works-title">
      <h2 id="works-title" className="sr-only">Selected works</h2>

      {featuredWorks.map((work) => <FeaturedWork key={work.slug} work={work} />)}

      <div className="works" data-surface="gallery">
        <div className="container-wide">
          {observationTower && (
            <article className="project-feature">
              <Link className="project-link" href={`/work/${observationTower.slug}`} aria-label={`View ${observationTower.title}`}>
                <ProjectMedia
                  visual={observationTower.images[0]}
                  sizes="100vw"
                  label={`${observationTower.number} / ${observationTower.year}`}
                />
                <div className="project-feature-info">
                  <p className="mono">{observationTower.type}<br />{observationTower.location}</p>
                  <h3 className="project-title">{observationTower.title}</h3>
                  <p>
                    {observationTower.description}
                    <br /><br />
                    <span className="project-note">{observationTower.note}</span>
                  </p>
                </div>
              </Link>
            </article>
          )}

          {quintaMiraRio && (
            <article className="measured-work">
              <Link className="project-link" href={`/work/${quintaMiraRio.slug}`} aria-label={`View ${quintaMiraRio.title}`}>
                <ProjectMedia visual={quintaMiraRio.images[0]} sizes="(max-width: 900px) 100vw, 67vw" label={`${quintaMiraRio.number} / ${quintaMiraRio.year}`} />
              </Link>
              <div className="measured-copy" data-surface="panel">
                <p className="section-kicker">Exposed site / sound</p>
                <Link href={`/work/${quintaMiraRio.slug}`}><h3 className="project-title">{quintaMiraRio.title}</h3></Link>
                <p>{quintaMiraRio.description}</p>
                <div className="dimension-list mono">
                  <div><span>Object</span><span>{quintaMiraRio.number}</span></div>
                  <div><span>Year</span><span>{quintaMiraRio.year}</span></div>
                  <div><span>Location</span><span>{quintaMiraRio.location}</span></div>
                  <div><span>Status</span><span>In use</span></div>
                </div>
              </div>
            </article>
          )}

          <nav className="works-index" aria-labelledby="works-register">
            <h3 className={`section-kicker ${styles.registerTitle}`} id="works-register">Full works register</h3>
            <div className={`works-index-list ${styles.index}`}>
              {works.map((work) => (
                <Link key={work.slug} href={`/work/${work.slug}`}>
                  <strong>{work.title}</strong>
                  <span className="mono">
                    {"year" in work ? `${work.year} / ` : ""}
                    <span aria-hidden="true">↗</span>
                  </span>
                </Link>
              ))}
            </div>
          </nav>
        </div>
      </div>
    </section>
  );
}
