import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { SkillsSection } from "@/components/SkillsSection";
import { ExperienceSection } from "@/components/ExperienceSection";

describe("Core Portfolio Sections", () => {
  it("renders Navbar links and toggles mobile drawer", () => {
    render(<Navbar />);

    expect(screen.getByText(/CHARAMOU/i)).toBeInTheDocument();
    expect(screen.getAllByText(/Certifications/i).length).toBeGreaterThanOrEqual(1);
    expect(screen.getAllByText(/Projets/i).length).toBeGreaterThanOrEqual(1);

    const toggle = screen.getByRole("button", { name: /menu/i });
    expect(toggle).toHaveAttribute("aria-expanded", "false");
    fireEvent.click(toggle);
    expect(toggle).toHaveAttribute("aria-expanded", "true");
  });

  it("renders HeroSection with name, profile photo, certs, and OrbitRotation", () => {
    render(<HeroSection />);

    expect(screen.getByText(/KALO MICHEL/i)).toBeInTheDocument();
    const img = screen.getByAltText(/Kalo Michel/i);
    expect(img).toHaveAttribute("src", "/IMAGE/MY.jpg");
    expect(screen.getByText(/Claude 101/i)).toBeInTheDocument();
    expect(screen.getByText(/Claude Code in Action/i)).toBeInTheDocument();
    expect(screen.getByTitle("React")).toBeInTheDocument();
  });

  it("renders AboutSection with profile card and Stats-06 grid", () => {
    render(<AboutSection />);

    expect(screen.getByText(/À propos de/i)).toBeInTheDocument();
    expect(screen.getByText(/BTS Informatique — EIAFC/i)).toBeInTheDocument();
    expect(screen.getByText(/Des chiffres qui/i)).toBeInTheDocument();
  });

  it("renders SkillsSection and ExperienceSection", () => {
    render(
      <>
        <SkillsSection />
        <ExperienceSection />
      </>
    );

    expect(screen.getByText("Frontend Web")).toBeInTheDocument();
    expect(screen.getByText("Mobile Android")).toBeInTheDocument();
    expect(screen.getByText(/Fondateur & Développeur — CHARAMOU.DEV/i)).toBeInTheDocument();
    expect(screen.getByText(/ZILECO Sarl/i)).toBeInTheDocument();
  });
});
