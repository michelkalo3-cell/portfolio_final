import { describe, it, expect } from "vitest";
import {
  CREDLY_BADGES,
  ANTHROPIC_CERTS,
  CREDLY_PROFILE_URL,
} from "@/data/badges";
import { PROJECTS } from "@/data/projects";
import {
  SKILLS,
  EXPERIENCES,
  ORBIT_TECH_ICONS,
  CHARAMOU_GLOBE_REGIONS,
} from "@/data/portfolio";

describe("Portfolio verified data", () => {
  it("contains all 15 verified Credly badges and 2 Anthropic certificates", () => {
    expect(CREDLY_PROFILE_URL).toBe(
      "https://www.credly.com/users/djolo-michel-privat-kalo"
    );
    expect(CREDLY_BADGES).toHaveLength(15);
    const ids = new Set(CREDLY_BADGES.map((b) => b.id));
    expect(ids.size).toBe(15);

    for (const badge of CREDLY_BADGES) {
      expect(badge.imageUrl.startsWith("https://images.credly.com/")).toBe(true);
      expect(badge.badgeUrl).toBe(`https://www.credly.com/badges/${badge.id}`);
      expect(badge.name.length).toBeGreaterThan(3);
    }

    expect(ANTHROPIC_CERTS).toHaveLength(2);
    expect(ANTHROPIC_CERTS.map((c) => c.name)).toEqual([
      "Claude 101",
      "Claude Code in Action",
    ]);
  });

  it("contains reconciled GitHub & flagship projects with at least 7 live sites", () => {
    expect(PROJECTS.length).toBeGreaterThanOrEqual(14);
    const liveProjects = PROJECTS.filter((p) => Boolean(p.liveUrl));
    expect(liveProjects.length).toBeGreaterThanOrEqual(7);

    const names = PROJECTS.map((p) => p.title);
    expect(names).toContain("CHARAMOU Parfumerie");
    expect(names).toContain("Jus Mouna");
    expect(names).toContain("Melxha Shop");
    expect(names).toContain("OmniFlow");
    expect(names).toContain("DevLab AI Factory");
    expect(names).toContain("MAQUIS-GEST");
  });

  it("contains skills, experiences, orbit icons, and Abidjan/Daloa globe region", () => {
    expect(SKILLS).toHaveLength(6);
    expect(EXPERIENCES).toHaveLength(4);
    expect(ORBIT_TECH_ICONS.length).toBeGreaterThanOrEqual(10);
    expect(CHARAMOU_GLOBE_REGIONS.some((r) => r.id === "abj")).toBe(true);
  });
});
