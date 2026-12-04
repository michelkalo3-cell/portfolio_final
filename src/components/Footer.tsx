import { ArrowUp, Github, Linkedin, Mail, MessageCircle, Phone } from "lucide-react";

const socials = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/michel-kalo", Icon: Linkedin },
  { label: "WhatsApp", href: "https://wa.me/2250508254899", Icon: MessageCircle },
  { label: "GitHub", href: "https://github.com/michelkalo3-cell", Icon: Github },
  { label: "Email", href: "mailto:contact@charamou.dev", Icon: Mail },
  { label: "Téléphone", href: "tel:+2250508254899", Icon: Phone },
];

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#0D0D0D] px-6 py-12 text-center">
      <div className="mx-auto flex max-w-6xl flex-col items-center">
        <a href="#accueil" className="font-syne text-2xl font-extrabold tracking-[0.12em] text-white">CHARAMOU<span className="text-[#FF8C00]">.DEV</span></a>
        <p className="mb-7 mt-2 text-sm text-neutral-500">Votre vision, notre code. Fabriqué à Daloa 🇨🇮</p>
        <nav aria-label="Réseaux sociaux" className="mb-7 flex justify-center gap-3">
          {socials.map(({ label, href, Icon }) => <a key={label} href={href} target={href.startsWith("http") ? "_blank" : undefined} rel={href.startsWith("http") ? "noopener noreferrer" : undefined} className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-neutral-400 transition hover:-translate-y-1 hover:border-transparent hover:bg-gradient-to-br hover:from-[#FF6B00] hover:to-[#FF8C00] hover:text-[#0D0D0D]" aria-label={label}><Icon className="h-5 w-5" /></a>)}
        </nav>
        <p className="mb-5 text-xs text-neutral-500">© {new Date().getFullYear()} CHARAMOU.DEV — Kalo Michel. Tous droits réservés.</p>
        <a href="#accueil" className="inline-flex items-center gap-2 text-sm text-neutral-500 transition hover:text-[#FF8C00]"><ArrowUp className="h-4 w-4" /> Retour en haut</a>
      </div>
    </footer>
  );
}
