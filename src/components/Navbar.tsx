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
        "fixed top-0 z-50 w-full border-b bg-[#FBF7F0]/80 backdrop-blur-xl transition-all duration-300",
        scrolled
          ? "border-orange-500/20 shadow-[0_4px_40px_rgba(241,180,52,0.08)]"
          : "border-[#041E42]/10"
      )}
    >
      <div className="flex h-6 items-center justify-center gap-2 bg-gradient-to-r from-[#C8102E] via-[#046A38] to-[#C8102E] text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FBF7F0]">
        <span className="festive-twinkle text-[#FFD86B]">✦</span>
        Joyeux Noël · Bonne année 2027
        <span className="festive-twinkle text-[#FFD86B]" style={{ animationDelay: "-0.9s" }}>✦</span>
      </div>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a
          href="#accueil"
          className="font-syne text-lg font-extrabold tracking-wider text-[#0B2141]"
        >
          CHARAMOU<span className="text-[#A86E00]">.DEV</span>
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
                    ? "text-[#A86E00]"
                    : "text-[#5A687C] hover:bg-[#041E42]/5 hover:text-[#0B2141]"
                )}
              >
                {link.label}
                {isActive && (
                  <span className="absolute bottom-1 left-1/4 h-0.5 w-1/2 rounded-full bg-[#F1B434]" />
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
          className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#041E42]/10 text-[#46566D] hover:border-orange-500/40 hover:text-[#0B2141] lg:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="flex flex-col gap-1 border-t border-[#041E42]/10 bg-[#FBF7F0]/95 px-6 py-4 lg:hidden">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="rounded-lg px-4 py-2.5 text-sm font-medium text-[#3A4B63] transition-colors hover:bg-orange-500/10 hover:text-[#A86E00]"
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
