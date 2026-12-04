import { ArrowUp, Github, Linkedin } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-[#090909] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-5 px-6 text-sm text-neutral-500 sm:flex-row">
        <p>© {new Date().getFullYear()} Kalo Michel · CHARAMOU.DEV</p>
        <div className="flex items-center gap-5">
          <a href="https://github.com/michelkalo3-cell" target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-[#FF8C00]"><Github className="h-5 w-5" /></a>
          <a href="https://www.linkedin.com/in/michel-kalo" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-[#FF8C00]"><Linkedin className="h-5 w-5" /></a>
          <a href="#accueil" className="inline-flex items-center gap-2 hover:text-[#FF8C00]"><ArrowUp className="h-4 w-4" /> Haut de page</a>
        </div>
      </div>
    </footer>
  );
}
