import * as React from "react";
import { Award, Eye, Send } from "lucide-react";
import { OrbitRotation } from "@/components/ui/orbit-rotation";
import { ORBIT_TECH_ICONS } from "@/data/portfolio";

const TYPED_PHRASES = [
  "Développeur Full-Stack",
  "Développeur Android",
  "Intégrateur IA & Agents",
  "Fondateur CHARAMOU.DEV",
  "Builder PME Afrique",
];

export function HeroSection() {
  const [typedText, setTypedText] = React.useState(TYPED_PHRASES[0]);
  const [imgFallback, setImgFallback] = React.useState(false);

  React.useEffect(() => {
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)")?.matches) return;
    let pi = 0;
    let ci = TYPED_PHRASES[0].length;
    let deleting = true;
    let timer: ReturnType<typeof setTimeout>;

    const tick = () => {
      const phrase = TYPED_PHRASES[pi];
      if (!deleting) {
        ci++;
        setTypedText(phrase.slice(0, ci));
        if (ci === phrase.length) {
          deleting = true;
          timer = setTimeout(tick, 2000);
          return;
        }
      } else {
        ci--;
        setTypedText(phrase.slice(0, ci));
        if (ci === 0) {
          deleting = false;
          pi = (pi + 1) % TYPED_PHRASES.length;
        }
      }
      timer = setTimeout(tick, deleting ? 35 : 65);
    };

    timer = setTimeout(tick, 1800);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section
      id="accueil"
      className="relative z-10 flex min-h-screen items-center overflow-hidden bg-[radial-gradient(ellipse_70%_60%_at_10%_20%,rgba(255,140,0,0.09),transparent_60%),radial-gradient(ellipse_50%_40%_at_90%_80%,rgba(255,107,0,0.06),transparent_55%)] pb-16 pt-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <div className="text-center lg:text-left">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981]" />
            Disponible pour nouveaux projets
          </div>

          <h1 className="font-syne text-4xl font-extrabold leading-[1.08] text-white sm:text-5xl lg:text-[3.4rem]">
            Bonjour, je suis
            <span className="text-gradient-orange my-2 block tracking-wide">
              KALO MICHEL
            </span>
            <span className="block min-h-[1.6em] text-lg font-light text-neutral-300 sm:text-xl">
              {typedText}
              <span className="animate-caret ml-0.5 text-[#FF8C00]">|</span>
            </span>
          </h1>

          <p className="mx-auto mb-8 mt-4 max-w-xl text-base leading-relaxed text-neutral-300 lg:mx-0">
            Développeur web et freelance à Daloa, fondateur de{" "}
            <strong className="font-semibold text-[#FF8C00]">CHARAMOU.DEV</strong>.
            Je conçois des sites et applications web (React, TypeScript, Next.js),
            des apps Android (Kotlin, Jetpack Compose) et des solutions IA
            (Mistral, Gemini, Claude, n8n) pour les PME en Côte d&apos;Ivoire et
            les clients remote.
          </p>

          <div className="mb-6 flex flex-wrap justify-center gap-3.5 lg:justify-start">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#FF6B00] to-[#FF8C00] px-7 py-3.5 text-sm font-semibold text-[#0D0D0D] shadow-[0_4px_24px_rgba(255,140,0,0.3)] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_36px_rgba(255,140,0,0.45)]"
            >
              <Send className="h-4 w-4" />
              Me contacter
            </a>
            <a
              href="#projets"
              className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-orange-500/50 hover:bg-orange-500/10"
            >
              <Eye className="h-4 w-4" />
              Voir mes projets
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-2.5 lg:justify-start">
            <a
              href="#badges"
              className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/25 bg-orange-500/10 px-3.5 py-1.5 text-xs font-semibold text-orange-300 transition-colors hover:border-orange-500/50"
            >
              <Award className="h-3.5 w-3.5" />
              Claude 101
            </a>
            <a
              href="#badges"
              className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/25 bg-orange-500/10 px-3.5 py-1.5 text-xs font-semibold text-orange-300 transition-colors hover:border-orange-500/50"
            >
              <Award className="h-3.5 w-3.5" />
              Claude Code in Action
            </a>
            <a
              href="#badges"
              className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-semibold text-neutral-200 transition-colors hover:border-orange-500/40"
            >
              15 Badges Credly Vérifiés
            </a>
          </div>
        </div>

        <div className="order-first flex justify-center lg:order-last">
          <div className="flex items-center justify-center sm:scale-105">
            <OrbitRotation
              icons={ORBIT_TECH_ICONS}
              orbitCount={3}
              orbitGap={5.5}
              size="md"
              centerElement={
                imgFallback ? (
                  <span className="font-syne text-2xl font-extrabold text-[#FF8C00]">
                    KM
                  </span>
                ) : (
                  <img
                    src="/IMAGE/MY.jpg"
                    alt="Kalo Michel — CHARAMOU.DEV"
                    className="h-full w-full object-cover"
                    onError={() => setImgFallback(true)}
                  />
                )
              }
            />
          </div>
        </div>
      </div>
    </section>
  );
}
