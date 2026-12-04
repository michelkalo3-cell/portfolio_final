import * as React from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "#accueil", label: "Accueil" },
  { href: "#apropos", label: "À propos" },
  { href: "#competences", label: "Compétences" },
  { href: "#experience", label: "Expérience" },
  { href: "#badges", label: "Certifications" },
  { href: "#projets", label: "Projets" },
  { href: "#portee", label: "Portée" },
  { href: "#contact", label: "Contact" },
];

export function Navbar() {
  const [open, setOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const [active, setActive] = React.useState("accueil");

  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  React.useEffect(() => {
    const sections = document.querySelectorAll("section[id]");
    if (!sections.length || typeof IntersectionObserver === "undefined") return;
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    sections.forEach((s) => obs.observe(s));
    return () => obs.disconnect();
  }, []);

  return (
    <header
      className={cn(
        "fixed top-0 z-50 w-full border-b bg-[#0D0D0D]/80 backdrop-blur-xl transition-all duration-300",
        scrolled
          ? "border-orange-500/20 shadow-[0_4px_40px_rgba(255,140,0,0.08)]"
          : "border-white/10"
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#accueil"
          className="font-syne text-lg font-extrabold tracking-wider text-white"
        >
          CHARAMOU<span className="text-[#FF8C00]">.DEV</span>
        </a>

        <nav className="hidden items-center gap-1 lg:flex" aria-label="Navigation principale">
          {NAV_LINKS.map((link) => {
            const isActive = active === link.href.slice(1);
            return (
              <a
                key={link.href}
                href={link.href}
                className={cn(
                  "relative rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                  isActive
                    ? "text-[#FF8C00]"
                    : "text-neutral-400 hover:bg-white/5 hover:text-white"
                )}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-1 left-1/4 h-0.5 w-1/2 rounded-full bg-[#FF8C00]" />
                )}
              </a>
            );
          })}
        </nav>

        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-label="Menu"
          aria-expanded={open}
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 text-neutral-300 hover:border-orange-500/40 hover:text-white lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="flex flex-col gap-1 border-t border-white/10 bg-[#0D0D0D]/95 px-6 py-4 lg:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-4 py-2.5 text-sm font-medium text-neutral-200 transition-colors hover:bg-orange-500/10 hover:text-[#FF8C00]"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
