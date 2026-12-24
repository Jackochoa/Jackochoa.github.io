import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { getAlternateLocale, getEnglishPathFromSpanish, getLocalizedPath, getProject, getProjects, stackGroups, stackProof } from "./content";
import type { ProjectCase } from "./content";
import { ProjectSchema } from "./content.schema";
import { iconMark } from "./icons";

describe("portfolio content", () => {
  it("matches the project schema in both locales", () => {
    for (const locale of ["en", "es"] as const) {
      for (const project of getProjects(locale)) {
        expect(() => ProjectSchema.parse(project)).not.toThrow();
      }
    }
  });

  it("keeps ordered, equivalent case studies in both locales", () => {
    const expectedSlugs = ["kimiento", "microbiota-reports", "catering-erp", "campaign-platform", "server-watch", "medical-brigade", "restaurant-menu", "e-grua", "mitocircos-studio", "rust-dashboard", "fungaplasmid"];
    const enProjects = getProjects("en");
    const esProjects = getProjects("es");

    expect(enProjects.map((project) => project.slug)).toEqual(expectedSlugs);
    expect(esProjects.map((project) => project.slug)).toEqual(expectedSlugs);

    for (const enProject of enProjects) {
      const esProject = esProjects.find((project) => project.slug === enProject.slug);

      expect(esProject).toBeDefined();
      expect(enProject.services).toHaveLength(esProject!.services.length);
      expect(enProject.proof).toHaveLength(esProject!.proof.length);
      expect(enProject.media).toHaveLength(esProject!.media.length);
    }
  });

  it("provides complete, safe commercial case-study metadata", () => {
    for (const project of [...getProjects("en"), ...getProjects("es")]) {
      for (const field of [
        project.status,
        project.projectType,
        project.role,
        project.architectureSummary,
        project.privacyNotes,
      ]) {
        expect(field.trim()).not.toBe("");
      }

      expect(project.services.length).toBeGreaterThan(0);
      expect(project.proof.length).toBeGreaterThan(0);
      expect(project.services.every((service) => service.trim().length > 0)).toBe(true);
      expect(project.proof.every((item) => item.trim().length > 0)).toBe(true);

      const mediaItems: ProjectCase["media"] = project.media;
      for (const media of mediaItems) {
        expect(media).toMatchObject({
          path: expect.any(String),
          type: expect.any(String),
          alt: expect.any(String),
          caption: expect.any(String),
          aspectRatio: expect.any(String),
        });
        expect(media.path).toMatch(/^\/(?!\/)/);
        expect(media.path).not.toMatch(/https?:\/\//i);
        expect(media.path).not.toContain("..");
        expect(media.path).not.toMatch(/@|\b(?:\d{1,3}\.){3}\d{1,3}\b/i);
        expect(media.path).not.toMatch(/(?:token|api[_-]?key|secret|password|credential)[=:]/i);
      }
    }
  });

  it("never names clients or their patients in public copy", () => {
    const text = JSON.stringify([getProjects("en"), getProjects("es")]);
    expect(text).not.toMatch(/dyanon|ukubiome|ukbiome|uku-|espinoza|holgu[ií]n|gente ?nueva|villamil|yapito|5ta ?pata/i);
  });

  it("keeps the expanded stack represented in the DNA and evidence map", () => {
    const items = stackGroups.flatMap((group) => group.items);
    const names = new Set(items.map((item) => item.name));

    expect([...names]).toEqual(expect.arrayContaining([
      "GitHub", "GitLab", "Docker", "Conda", "Mamba", "MSSQL", "MySQL", "Perl", "R", "HTML", "CSS", "JavaScript",
    ]));
    expect(names.has("Azure SQL")).toBe(false);
    expect([...names]).not.toEqual(expect.arrayContaining([
      "Snakemake", "Biopython", "FastQC", "SPAdes", "BUSCO", "BLAST", "MultiQC",
    ]));
    expect(stackGroups.find((group) => group.label.en === "Scientific workflows")).toBeUndefined();
    const delivery = stackGroups.find((group) => group.label.en === "Delivery / collaboration");
    expect(delivery?.items.map((item) => item.name)).toEqual(expect.arrayContaining(["Docker", "Conda", "Mamba"]));
    expect(items.find((item) => item.name === "Conda")).toMatchObject({ icon: "conda" });
    expect(items.find((item) => item.name === "Mamba")).toMatchObject({ icon: "mamba" });
    expect(items.find((item) => item.name === "MySQL")).toMatchObject({ icon: "siMysql", declared: true });
    expect(items.find((item) => item.name === "MSSQL")).toMatchObject({ icon: "mssql", declared: true });
    const stackNames = new Set(items.map((item) => item.name));
    for (const project of getProjects("en")) {
      expect(project.stack.every((item) => stackNames.has(item))).toBe(true);
    }
    expect(stackProof).toHaveLength(6);
    expect(stackProof.filter((proof) => proof.slug)).toHaveLength(4);
  });

  it("keeps every declared Simple Icons reference resolvable", () => {
    const unresolved = stackGroups
      .flatMap((group) => group.items)
      .filter((item) => iconMark(item.icon) === null)
      .map((item) => item.name);

    expect(unresolved).toEqual([]);
  });

  it("maps equivalent language routes", () => {
    expect(getLocalizedPath("es", "/")).toBe("/");
    expect(getLocalizedPath("es", "/work/rust-dashboard/")).toBe("/proyectos/rust-dashboard/");
    expect(getLocalizedPath("es", "/en/work/rust-dashboard/")).toBe("/proyectos/rust-dashboard/");
    expect(getLocalizedPath("en", "/work/rust-dashboard/")).toBe("/en/work/rust-dashboard/");
    expect(getLocalizedPath("en", "/en/work/rust-dashboard/")).toBe("/en/work/rust-dashboard/");
    expect(getEnglishPathFromSpanish("/proyectos/rust-dashboard/")).toBe("/en/work/rust-dashboard/");
    expect(getEnglishPathFromSpanish("/es/proyectos/rust-dashboard/")).toBe("/en/work/rust-dashboard/");
    expect(getEnglishPathFromSpanish("/es/sobre-mi/")).toBe("/en/about/");
  });

  it("exposes only the two supported locales", () => {
    expect(getAlternateLocale("en")).toBe("es");
    expect(getAlternateLocale("es")).toBe("en");
  });
});

describe("palettes", () => {
  const css = readFileSync("app/globals.css", "utf8");
  const luminance = (hex: string) => {
    const [r, g, b] = [0, 2, 4].map((i) => parseInt(hex.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrast = (a: string, b: string) => {
    const [dark, light] = [luminance(a), luminance(b)].sort((x, y) => x - y);
    return (light + 0.05) / (dark + 0.05);
  };

  it.each([...getProjects("es").map(({ slug }) => slug), "skills-1", "skills-2", "skills-3", "process"])("%s has a palette whose accent passes AA", (name) => {
    const match = css.match(new RegExp(`data-chapter="${name}"\\][^{]*\\{ --accent: #(\\w{6}); --bg: #(\\w{6})`));
    expect(match).not.toBeNull();
    expect(contrast(match![1], match![2])).toBeGreaterThanOrEqual(4.5);
  });
});
