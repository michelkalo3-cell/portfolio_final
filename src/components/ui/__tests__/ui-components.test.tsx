import { describe, it, expect } from "vitest";
import { render, screen, fireEvent } from "@testing-library/react";
import { FaReact, FaPython, FaNodeJs } from "react-icons/fa";
import { SiTypescript } from "react-icons/si";
import { GlobeTraffic } from "@/components/ui/globe-traffic";
import { Stats } from "@/components/ui/stats-06";
import { OrbitRotation } from "@/components/ui/orbit-rotation";

describe("UI Components in src/components/ui", () => {
  describe("GlobeTraffic", () => {
    it("renders title, metrics, region list, and toggles pause/focus", () => {
      render(<GlobeTraffic title="Portée Edge" rate={0} />);

      expect(screen.getByText(/Portée Edge/i)).toBeInTheDocument();
      expect(screen.getByText(/Requêtes/i)).toBeInTheDocument();
      expect(screen.getByText(/US East/i)).toBeInTheDocument();

      const pauseBtn = screen.getByRole("button", { name: /pause/i });
      fireEvent.click(pauseBtn);
      expect(screen.getByRole("button", { name: /reprendre/i })).toBeInTheDocument();

      const usEastBtn = screen.getByRole("button", { name: /US East/i });
      fireEvent.click(usEastBtn);
      expect(screen.getByRole("button", { name: /Toutes les régions/i })).toBeInTheDocument();
    });
  });

  describe("Stats (stats-06)", () => {
    it("renders adapted CHARAMOU.DEV metrics and illustration", () => {
      render(<Stats />);

      expect(
        screen.getByRole("heading", { name: /Des chiffres qui comptent/i })
      ).toBeInTheDocument();
      expect(screen.getByText("2+")).toBeInTheDocument();
      expect(screen.getByText("15+")).toBeInTheDocument();
      expect(screen.getByText("100%")).toBeInTheDocument();
      expect(screen.getByText("17")).toBeInTheDocument();
      expect(screen.getByText("7+")).toBeInTheDocument();
    });
  });

  describe("OrbitRotation", () => {
    it("renders orbit rings, tech icons, and center element", () => {
      const icons = [
        { Icon: FaReact, name: "React" },
        { Icon: SiTypescript, name: "TypeScript" },
        { Icon: FaPython, name: "Python" },
        { Icon: FaNodeJs, name: "Node.js" },
      ];

      render(
        <OrbitRotation
          icons={icons}
          orbitCount={2}
          orbitGap={5}
          centerElement={<span data-testid="center-avatar">KM</span>}
        />
      );

      expect(screen.getByTestId("center-avatar")).toBeInTheDocument();
      expect(screen.getByTitle("React")).toBeInTheDocument();
      expect(screen.getByTitle("TypeScript")).toBeInTheDocument();
      expect(screen.getByTitle("Python")).toBeInTheDocument();
      expect(screen.getByTitle("Node.js")).toBeInTheDocument();
    });
  });
});
