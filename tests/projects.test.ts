import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { flowers, flowerSections } from "../data/flowers";
import { featuredWorks, getProject, getWork, projects, works } from "../data/projects";
import { steelAndStone, steelSections } from "../data/steelAndStone";
import { workshopAndFabrication, workshopSections } from "../data/workshopAndFabrication";

describe("project content registry", () => {
  it("provides unique, route-safe projects", () => {
    expect(works.length).toBeGreaterThan(0);
    expect(new Set(works.map((work) => work.slug)).size).toBe(works.length);
    works.forEach((work) => {
      expect(work.slug).toMatch(/^[a-z0-9-]+$/);
      expect(getWork(work.slug)).toBe(work);
    });
  });

  it("keeps every detail route content-complete", () => {
    projects.forEach((project) => {
      expect(getProject(project.slug)).toBe(project);
      expect(project.statement.length).toBeGreaterThanOrEqual(2);
      // A work may ship with a single photograph; the gallery is optional.
      expect(project.images.length).toBeGreaterThanOrEqual(1);
      expect(project.images.every((image) => image.alt.length > 12)).toBe(true);
    });
    featuredWorks.forEach((work) => {
      expect(work.title.trim()).not.toBe("");
      expect(work.photos.length).toBeGreaterThan(0);
      work.photos.forEach((photo) => {
        expect(photo.alt.length).toBeGreaterThan(12);
        expect(photo.width).toBeGreaterThan(0);
        expect(photo.height).toBeGreaterThan(0);
        expect(existsSync(join(process.cwd(), "public", photo.src))).toBe(true);
      });
    });
  });

  it("keeps the workshop lead, section links and viewer in the approved photo order", () => {
    expect(getWork("workshop-and-fabrication")).toBe(workshopAndFabrication);
    expect(workshopSections.map(({ id }) => id)).toEqual(["forming", "stands", "enclosures", "objects"]);
    const numbers = ["38", "39", "40", "43", "30", "29", "32", "42", "48", "47", "41", "18", "01", "02"];
    expect(workshopAndFabrication.photos.map(({ src }) => src)).toEqual(
      numbers.map((number) => `/images/projects/workshop-and-fabrication-${number}.jpg`),
    );
    workshopAndFabrication.photos.forEach(({ caption }, index) => {
      expect(caption).toMatch(new RegExp(`^${numbers[index]} / .+`));
    });
  });

  it("leads Flowers with a waterfront photograph and keeps the approved order", () => {
    expect(getWork("flowers")).toBe(flowers);
    expect(flowers.linkLead).toBe(true);
    expect(flowerSections.map(({ id }) => id)).toEqual(["waterfront", "workbench", "details"]);
    const numbers = ["26", "24", "35", "27", "19", "20", "34", "10", "21", "22", "23"];
    expect(flowers.photos.map(({ src }) => src)).toEqual(
      numbers.map((number) => `/images/projects/flowers-${number}.jpg`),
    );
  });

  it("keeps the sculpture photographs in the approved order and rows", () => {
    const work = featuredWorks[0];
    const numbers = ["01", "07", "17", "37", "16", "13"];
    expect(work.slug).toBe("white-folded-sculpture");
    expect(work.photos.map(({ src }) => src)).toEqual(
      numbers.map((number) => `/images/projects/white-folded-sculpture-${number}.jpg`),
    );
    expect(work.detailRows).toEqual([3, 2]);
  });

  it("keeps the Steel and stone photographs in the approved order", () => {
    const numbers = ["55", "56", "53", "54", "36", "46", "49", "52", "57", "50", "51", "03", "04", "05"];
    expect(steelSections.map(({ id }) => id)).toEqual(["displays", "wall", "stands", "table", "rail"]);
    expect(steelAndStone.photos.map(({ caption }) => caption?.slice(0, 2))).toEqual(numbers);
    expect(steelAndStone.photos.map(({ src }) => src)).toEqual(numbers.map((number) => number === "55"
      ? "/images/projects/stone-displays-01.jpg"
      : `/images/projects/steel-and-stone-${number}.jpg`));
  });

  it("keeps the Structure & sound photographs in the approved order and rows", () => {
    const work = featuredWorks[1];
    const numbers = ["01", "31", "33", "12", "08"];
    expect(work.slug).toBe("illuminated-lattice");
    expect(work.photos.map(({ src }) => src)).toEqual(
      numbers.map((number) => `/images/projects/illuminated-lattice-${number}.jpg`),
    );
    expect(work.detailRows).toEqual([1, 3]);
  });

  // Measured data is not published. This guards every field that reaches a
  // page, an OG card or structured data against a dimension or tolerance
  // creeping back in with new content.
  it("publishes no measured engineering data", () => {
    const measurement = /\d\s*(mm|cm|kg|kN|dBA|°)\b/i;
    const dimensions = /\d\s*×\s*\d/;

    works.forEach((work) => {
      const captions = "photos" in work
        ? [work.category, ...work.photos.flatMap((photo) => [photo.alt, photo.caption])]
        : [
            work.type,
            work.location,
            work.note,
            ...work.statement,
            ...(work.fabricationNotes ?? []),
            ...work.images.map((image) => image.alt),
          ];
      const prose = [work.title, work.description, ...captions].join(" ");

      expect(prose).not.toMatch(measurement);
      expect(prose).not.toMatch(dimensions);
      expect(prose.toLowerCase()).not.toContain("tolerance");
    });
  });
});
