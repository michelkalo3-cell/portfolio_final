import { ArrowUp, Github, Linkedin } from "lucide-react";
import { FestiveIconStrip } from "@/components/FestiveDecorations";

export function Footer() {
  return (
    <footer className="border-t border-[#041E42]/10 bg-[#F5F0E6] py-8">
      <div className="mx-auto mb-6 flex max-w-6xl flex-col items-center gap-3 px-6">
        <FestiveIconStrip />
        <p className="text-center font-syne text-xs font-semibold uppercase tracking-[0.2em] text-[#A86E00]">
          Joyeux Noël &amp; bonne année 2027 ✨
        </p>
      </div>
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-6 text-sm text-[#6B7889] sm:flex-row">
        <p>© {new Date().getFullYear()} Kalo Michel · CHARAMOU.DEV</p>
        <div className="flex items-center gap-5">
          <a href="https://github.com/michelkalo3-cell" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-[#A86E00]"><Github className="h-5 w-5" /></a>
          <a href="https://www.linkedin.com/in/michel-kalo" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-[#A86E00]"><Linkedin className="h-5 w-5" /></a>
          <a href="#accueil" className="inline-flex items-center gap-2 hover:text-[#A86E00]"><ArrowUp className="h-4 w-4" /> Haut de page</a>
        </div>
      </div>
    </footer>
  );
}
