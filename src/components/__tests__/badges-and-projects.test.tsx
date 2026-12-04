import { describe, it, expect, vi } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { BadgesSection } from "@/components/BadgesSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { SitePreviewModal } from "@/components/SitePreviewModal";
import { PROJECTS } from "@/data/projects";

describe("BadgesSection", () => {
  it("renders all 15 Credly badges and 2 Anthropic certs, and filters by category", () => {
    render(<BadgesSection />);

    expect(screen.getByText("Introduction to Modern AI")).toBeInTheDocument();
    expect(screen.getByText("CCNA: Introduction to Networks")).toBeInTheDocument();
    expect(screen.getByText("JavaScript Essentials 1")).toBeInTheDocument();
    expect(screen.getByText("Claude 101")).toBeInTheDocument();
    expect(screen.getByText("Claude Code in Action")).toBeInTheDocument();

    const webFilter = screen.getByRole("button", { name: /Développement Web/i });
    fireEvent.click(webFilter);

    expect(screen.getByText("JavaScript Essentials 1")).toBeInTheDocument();
    expect(screen.getByText("HTML Essentials")).toBeInTheDocument();
    expect(screen.queryByText("CCNA: Introduction to Networks")).not.toBeInTheDocument();
  });

  it("handles broken badge image URLs gracefully with fallback icon", () => {
    render(<BadgesSection />);
    const imgs = screen.getAllByRole("img");
    expect(imgs.length).toBe(15);
    fireEvent.error(imgs[0]);
    expect(screen.getByText("Introduction to Modern AI")).toBeInTheDocument();
  });
});

describe("ProjectsSection and SitePreviewModal", () => {
  it("filters projects by category and only shows live preview/visit buttons when liveUrl exists", () => {
    render(<ProjectsSection />);

    expect(screen.getByText("CHARAMOU Parfumerie")).toBeInTheDocument();
    expect(screen.getByText("ZILECO Sarl")).toBeInTheDocument();

    const mobileFilter = screen.getByRole("button", { name: /^Mobile/i });
    fireEvent.click(mobileFilter);

    expect(screen.getByText("MAQUIS-GEST")).toBeInTheDocument();
    expect(screen.queryByText("CHARAMOU Parfumerie")).not.toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /Prévisualiser/i })).not.toBeInTheDocument();
  });

  it("opens SitePreviewModal on preview click, toggles Desktop/Mobile, and closes on Escape", () => {
    render(<ProjectsSection />);

    const previewBtns = screen.getAllByRole("button", { name: /Prévisualiser/i });
    expect(previewBtns.length).toBeGreaterThanOrEqual(7);
    fireEvent.click(previewBtns[0]);

    const dialog = screen.getByRole("dialog");
    expect(dialog).toBeInTheDocument();
    expect(screen.getByText(/Ouvrir le site directement/i)).toBeInTheDocument();

    const mobileBtn = screen.getByRole("button", { name: /Vue Mobile/i });
    fireEvent.click(mobileBtn);

    fireEvent.keyDown(document, { key: "Escape" });
    expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
  });

  it("calls onClose when clicking close button in SitePreviewModal", () => {
    const onClose = vi.fn();
    const liveProj = PROJECTS.find((p) => Boolean(p.liveUrl))!;
    render(<SitePreviewModal project={liveProj} onClose={onClose} />);

    fireEvent.click(screen.getByRole("button", { name: /Fermer l'aperçu/i }));
    expect(onClose).toHaveBeenCalledTimes(1);
  });
});
