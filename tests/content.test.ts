import { describe, expect, it } from "vitest";
import en from "../messages/en.json";
import ptBR from "../messages/pt-BR.json";
import { certifications, education, experience, parseMonth } from "@/content/profile";

type Tree = { [key: string]: Tree | string | string[] };

/** Leaf paths with the ICU arguments each message uses, e.g. "projects.showAll:{count}". */
function shape(tree: Tree, prefix = ""): string[] {
  return Object.entries(tree).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    if (Array.isArray(value)) return [`${path}[]`];
    if (typeof value === "object") return shape(value, path);
    const args = [...value.matchAll(/\{(\w+)\s*[,}]/g)].map((m) => m[1]);
    return [`${path}:${[...new Set(args)].sort().join(",")}`];
  });
}

describe("messages", () => {
  it("have the same keys and placeholders in every locale", () => {
    expect(shape(ptBR as Tree).sort()).toEqual(shape(en as Tree).sort());
  });

  it.each([
    ["en", en],
    ["pt-BR", ptBR],
  ])("cover every profile entry in %s", (_, messages) => {
    for (const { id } of experience) {
      const job = messages.experience.jobs[id];
      expect(job.title && job.location && job.description).toBeTruthy();
      expect(job.skills.length).toBeGreaterThan(0);
    }
    for (const { id } of education) expect(messages.education[id].title).toBeTruthy();
    for (const { id } of certifications) expect(messages.education.certifications.items[id]).toBeTruthy();
  });
});

describe("profile dates", () => {
  it("parses months as UTC", () => {
    expect(parseMonth("2025-02").toISOString()).toBe("2025-02-01T00:00:00.000Z");
    expect(parseMonth("2020").toISOString()).toBe("2020-01-01T00:00:00.000Z");
  });

  it("orders experience from newest to oldest with valid ranges", () => {
    const starts = experience.map((job) => parseMonth(job.start).getTime());
    expect([...starts].sort((a, b) => b - a)).toEqual(starts);
    for (const job of experience) {
      if (job.end) expect(parseMonth(job.end).getTime()).toBeGreaterThanOrEqual(parseMonth(job.start).getTime());
    }
  });
});
