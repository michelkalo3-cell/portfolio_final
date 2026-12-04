import * as React from "react";
import { Briefcase, GraduationCap, MapPin } from "lucide-react";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Stats } from "@/components/ui/stats-06";

export function AboutSection() {
  const cardRef = React.useRef<HTMLDivElement | null>(null);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || window.matchMedia?.("(pointer: coarse)")?.matches) return;
    const rect = cardRef.current.getBoundingClientRect();
    const rx = ((e.clientY - (rect.top + rect.height / 2)) / rect.height) * 8;
    const ry = ((e.clientX - (rect.left + rect.width / 2)) / rect.width) * -8;
    cardRef.current.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg)`;
  };

  const onLeave = () => {
    if (!cardRef.current) return;
    cardRef.current.style.transform = "perspective(1200px) rotateX(3deg) rotateY(-3deg)";
  };

  return (
    <section
      id="apropos"
      className="relative z-10 bg-gradient-to-b from-[#0D0D0D] to-[#111111] py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 text-center">
          <span className="mb-3 inline-block rounded-full border border-orange-500/25 bg-orange-500/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF8C00]">
            Qui suis-je ?
          </span>
          <h2 className="font-syne text-3xl font-extrabold text-white md:text-4xl">
            À propos de <span className="text-gradient-orange">moi</span>
          </h2>
          <p className="mt-2 text-neutral-400">
            Développeur passionné, entrepreneur en devenir, basé à Daloa
          </p>
        </div>

        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
          <div>
            <p className="text-base leading-relaxed text-neutral-300">
              Étudiant en BTS Informatique à l&apos;
              <strong className="font-semibold text-[#FF8C00]">EIAFC</strong> et
              fondateur de{" "}
              <strong className="font-semibold text-[#FF8C00]">CHARAMOU.DEV</strong>,
              je construis des solutions numériques concrètes pour les PME
              ivoiriennes et les clients internationaux. Chaque projet est une
              opportunité d&apos;allier performance technique et impact réel.
            </p>
            <p className="mt-4 text-base leading-relaxed text-neutral-300">
              Mon approche : coder vite, coder propre, livrer de la valeur. Du
              POC au produit, j&apos;accompagne les idées jusqu&apos;à la mise en
              production — web, mobile Android, ou agent IA.
            </p>

            <div className="my-6 flex flex-wrap gap-2.5">
              {["🚀 Builder", "📱 Mobile-First", "🤖 IA Applied", "⚡ Fast Delivery", "🌍 Afrique Francophone"].map(
                (chip) => (
                  <span
                    key={chip}
                    className="rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-neutral-300 transition-colors hover:border-orange-500/35 hover:text-orange-300"
                  >
                    {chip}
                  </span>
                )
              )}
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href="https://github.com/michelkalo3-cell"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm text-neutral-300 transition-colors hover:border-orange-500/40 hover:text-[#FF8C00]"
              >
                <FaGithub />
                michelkalo3-cell
              </a>
              <a
                href="https://www.linkedin.com/in/michel-kalo"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-sm text-neutral-300 transition-colors hover:border-orange-500/40 hover:text-[#FF8C00]"
              >
                <FaLinkedin />
                michel-kalo
              </a>
            </div>
          </div>

          <div style={{ perspective: "1200px" }}>
            <div
              ref={cardRef}
              onMouseMove={onMove}
              onMouseLeave={onLeave}
              style={{ transform: "perspective(1200px) rotateX(3deg) rotateY(-3deg)" }}
              className="relative overflow-hidden rounded-3xl border border-white/10 bg-[#161616] p-8 transition-transform duration-300"
            >
              <div className="pointer-events-none absolute -right-12 -top-12 h-44 w-44 rounded-full bg-orange-500/10 blur-3xl" />
              <div className="pointer-events-none absolute -bottom-12 -left-12 h-36 w-36 rounded-full bg-orange-600/10 blur-3xl" />

              <div className="mb-5 flex items-center gap-4">
                <div className="font-syne flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#FF6B00] to-[#FF8C00] text-base font-extrabold text-[#0D0D0D]">
                  KM
                </div>
                <div>
                  <div className="font-syne text-base font-bold text-white">
                    Kalo Michel
                  </div>
                  <div className="text-xs text-neutral-400">
                    Full-Stack &amp; Mobile Dev
                  </div>
                </div>
                <div className="ml-auto flex items-center gap-1.5 text-xs font-semibold text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  Disponible
                </div>
              </div>

              <div className="mb-5 h-px bg-white/10" />

              <div className="mb-5 space-y-3 text-sm text-neutral-300">
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-[#FF8C00]" />
                  <span>Daloa, Côte d&apos;Ivoire</span>
                </div>
                <div className="flex items-center gap-3">
                  <GraduationCap className="h-4 w-4 shrink-0 text-[#FF8C00]" />
                  <span>BTS Informatique — EIAFC</span>
                </div>
                <div className="flex items-center gap-3">
                  <Briefcase className="h-4 w-4 shrink-0 text-[#FF8C00]" />
                  <span>Freelance — CHARAMOU.DEV</span>
                </div>
                <div className="flex items-center gap-3">
                  <FaGithub className="h-4 w-4 shrink-0 text-[#FF8C00]" />
                  <span>michelkalo3-cell</span>
                </div>
              </div>

              <div className="mb-5 h-px bg-white/10" />

              <div className="flex flex-wrap gap-2">
                {["React", "TypeScript", "Kotlin", "Python", "Supabase", "Mistral", "n8n"].map(
                  (tag) => (
                    <span
                      key={tag}
                      className="rounded-xl border border-orange-500/25 bg-orange-500/10 px-3 py-1 text-xs font-semibold text-orange-300"
                    >
                      {tag}
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Stats-06 shadcn component integrated smoothly */}
        <div className="mt-10 border-t border-white/10 pt-6">
          <Stats />
        </div>
      </div>
    </section>
  );
}
