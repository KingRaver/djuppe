import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/SiteFooter";
import { FeaturedWork } from "@/components/sections/FeaturedWork";
import { Flowers } from "@/components/sections/Flowers";
import { SteelAndStone } from "@/components/sections/SteelAndStone";
import { WorkshopAndFabrication } from "@/components/sections/WorkshopAndFabrication";
import { ProjectMedia } from "@/components/ui/ProjectMedia";
import { flowers } from "@/data/flowers";
import { getWork, projects, works } from "@/data/projects";
import { steelAndStone } from "@/data/steelAndStone";
import { workshopAndFabrication } from "@/data/workshopAndFabrication";
import styles from "./page.module.css";

type ProjectPageProps = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return works.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getWork(slug);
  if (!project) return {};

  return {
    title: project.title,
    description: "year" in project
      ? [project.description, `${project.type} by Djuppe, ${project.year}.`].filter(Boolean).join(" ")
      : project.description,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.title} — DJUPPE`,
      description: project.description,
      url: `/work/${project.slug}`,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getWork(slug);
  if (!project) notFound();

  if (project.slug === flowers.slug) return <Flowers />;
  if (project.slug === steelAndStone.slug) return <SteelAndStone />;
  if (project.slug === workshopAndFabrication.slug) return <WorkshopAndFabrication />;

  if ("layout" in project) {
    return (
      <main id="main-content" className={styles.featuredPage} data-surface="panel">
        <div className="container-wide">
          <Link className={`mono ${styles.back}`} href="/#works-register">
            <span aria-hidden="true">↖</span> Works register
          </Link>
        </div>
        <FeaturedWork work={project} detail />
        <div className="project-page-footer" data-surface="panel">
          <div className="container-wide"><SiteFooter /></div>
        </div>
      </main>
    );
  }

  const currentIndex = projects.findIndex((item) => item.slug === slug);
  const next = projects[(currentIndex + 1) % projects.length];
  const gallery = project.images.slice(2);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "VisualArtwork",
    name: project.title,
    creator: { "@type": "Person", name: "Djuppe" },
    dateCreated: project.year,
    // No artMedium: structured data is syndicated to search engines, and
    // material description is not published.
    artform: project.type,
    locationCreated: project.location,
    description: project.description,
  };

  return (
    <main id="main-content" className="project-page" data-surface="gallery" data-project={project.slug}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <header className="project-page-hero container-wide">
        <Link className="project-back mono" href="/#work">
          <span aria-hidden="true">↖</span> Works register
        </Link>
        <div className="project-page-title-row">
          <h1 className="project-page-title display">{project.title}</h1>
          {project.images[1] && (
            <ProjectMedia
              visual={project.images[1]}
              className="project-page-title-media"
              sizes="(max-width: 900px) 45vw, 22vw"
              hideMark
            />
          )}
        </div>
        <div className="project-page-meta mono">
          <div>Object / Year<span>{project.number} / {project.year}</span></div>
          <div>Location<span>{project.location}</span></div>
          <div>Classification<span>{project.type}</span></div>
        </div>
        {project.note && <p className="project-page-note">{project.note}</p>}
      </header>

      <section className="project-lead-media" aria-label={`${project.title} overview`}>
        <ProjectMedia visual={project.images[0]} priority sizes="100vw" hideMark />
      </section>

      <section className="project-story container" aria-label={`${project.title} story`}>
        {project.description && <h2 className="project-story-intro">{project.description}</h2>}
        <div className="project-story-body">
          {project.statement.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          {project.fabricationNotes && (
            <ul className="fabrication-notes" aria-label="Fabrication notes">
              {project.fabricationNotes.map((note, index) => (
                <li key={note}><span>F–{String(index + 1).padStart(2, "0")}</span><span>{note}</span></li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {gallery.length > 0 && (
        <section className="project-gallery container-wide" aria-label={`${project.title} details`}>
          {gallery.map((visual, index) => (
            <ProjectMedia
              key={`${visual.variant}-${index}`}
              visual={visual}
              sizes={index % 2 === 0 && index === gallery.length - 1
                ? "100vw"
                : "(max-width: 560px) 100vw, 50vw"}
              label={`DETAIL / ${String(index + 1).padStart(2, "0")}`}
            />
          ))}
        </section>
      )}

      <Link className="project-next" data-surface="panel" href={`/work/${next.slug}`}>
        <div className="project-next-inner container-wide">
          <span className="section-kicker">Next object / {next.number}</span>
          <strong>{next.title}</strong>
          <span aria-hidden="true">↗</span>
        </div>
      </Link>

      <div className="project-page-footer" data-surface="panel">
        <div className="container-wide"><SiteFooter /></div>
      </div>
    </main>
  );
}
