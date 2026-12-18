import * as React from "react";
import { Award, Eye, Send } from "lucide-react";
import { SantaHatIcon, TreeIcon } from "@/components/FestiveDecorations";
import { OrbitRotation } from "@/components/ui/orbit-rotation";
import { ORBIT_TECH_ICONS } from "@/data/portfolio";

const ChristmasTreeScene = React.lazy(() => import("@/components/ChristmasTreeScene"));

const TYPED_PHRASES = [
  "Développeur Full-Stack",
  "Développeur Android",
  "Intégrateur IA & Agents",
  "Fondateur CHARAMOU.DEV",
  "Builder PME Afrique",
];

/** Fallback léger pendant le chargement 3D ou si WebGL est indisponible. */
function FallbackTree() {
  return (
    <div className="absolute inset-0 flex items-center justify-center">
      <TreeIcon className="h-[290px] w-[290px] drop-shadow-[0_18px_28px_rgba(4,30,66,0.18)]" />
    </div>
  );
}

export function HeroSection() {
  const [typedText, setTypedText] = React.useState(TYPED_PHRASES[0]);
  const [imgFallback, setImgFallback] = React.useState(false);
  const [webglReady, setWebglReady] = React.useState(false);

  React.useEffect(() => {
    // three.js r186 exige WebGL2 ; on évite ainsi d'importer la scène 3D
    // dans les environnements sans GPU (jsdom, navigateurs anciens).
    const canvas = document.createElement("canvas");
    const supported =
      typeof WebGLRenderingContext !== "undefined" &&
      Boolean(canvas.getContext("webgl2"));
    if (!supported) return;

    // Le chunk three.js (~250 Ko gzip) est différé jusqu'à ce que le hero
    // ait peint : son parsing sur le main thread retardait le LCP.
    const enable = () => setWebglReady(true);
    if (typeof window.requestIdleCallback === "function") {
      const id = window.requestIdleCallback(enable, { timeout: 2500 });
      return () => window.cancelIdleCallback(id);
    }
    const timer = window.setTimeout(enable, 1500);
    return () => window.clearTimeout(timer);
  }, []);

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
      className="relative z-10 flex min-h-screen items-center overflow-hidden bg-[radial-gradient(ellipse_70%_60%_at_10%_20%,rgba(241,180,52,0.09),transparent_60%),radial-gradient(ellipse_50%_40%_at_90%_80%,rgba(4,30,66,0.06),transparent_55%)] pb-16 pt-28"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 lg:grid-cols-2 lg:gap-16">
        <div className="text-center lg:text-left">
          <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-4 py-1.5 text-xs font-semibold text-emerald-400">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400 shadow-[0_0_8px_#10B981]" />
            Disponible pour nouveaux projets
          </div>

          <h1 className="font-syne text-4xl font-extrabold leading-[1.08] text-[#0B2141] sm:text-5xl lg:text-[3.4rem]">
            Bonjour, je suis
            <span className="text-gradient-orange my-2 block tracking-wide">
              KALO MICHEL
            </span>
            <span className="block min-h-[1.6em] text-lg font-light text-[#46566D] sm:text-xl">
              {typedText}
              <span className="animate-caret ml-0.5 text-[#A86E00]">|</span>
            </span>
          </h1>

          <p className="mx-auto mb-8 mt-4 max-w-xl text-base leading-relaxed text-[#46566D] lg:mx-0">
            Développeur web et freelance à Daloa, fondateur de{" "}
            <strong className="font-semibold text-[#A86E00]">CHARAMOU.DEV</strong>.
            Je conçois des sites et applications web (React, TypeScript, Next.js),
            des apps Android (Kotlin, Jetpack Compose) et des solutions IA
            (Mistral, Gemini, Claude, n8n) pour les PME en Côte d&apos;Ivoire et
            les clients remote.
          </p>

          <div className="mb-6 flex flex-wrap justify-center gap-3.5 lg:justify-start">
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#C8102E] to-[#F1B434] px-7 py-3.5 text-sm font-semibold text-[#04101F] shadow-[0_4px_24px_rgba(241,180,52,0.3)] transition-all hover:-translate-y-0.5 hover:shadow-[0_8px_36px_rgba(241,180,52,0.45)]"
            >
              <Send className="h-4 w-4" />
              Me contacter
            </a>
            <a
              href="#projets"
              className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-[#041E42]/5 px-7 py-3.5 text-sm font-semibold text-[#0B2141] backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-orange-500/50 hover:bg-orange-500/10"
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
              className="inline-flex items-center gap-1.5 rounded-full border border-[#041E42]/15 bg-[#041E42]/5 px-3.5 py-1.5 text-xs font-semibold text-[#3A4B63] transition-colors hover:border-orange-500/40"
            >
              15 Badges Credly Vérifiés
            </a>
          </div>
        </div>

        <div className="order-first flex justify-center lg:order-last">
          <div className="relative flex items-center justify-center scale-[0.78] sm:scale-105">
            <div className="relative h-[360px] w-[360px]">
              {webglReady ? (
                <React.Suspense fallback={<FallbackTree />}>
                  <ChristmasTreeScene className="absolute inset-0 h-full w-full" />
                </React.Suspense>
              ) : (
                <FallbackTree />
              )}

              <OrbitRotation
                icons={ORBIT_TECH_ICONS}
                orbitCount={3}
                orbitGap={5.5}
                size="md"
                hideCenter
                className="absolute inset-0"
              />

              {/* Photo-signature au pied du sapin, avec le bonnet de Père Noël */}
              <div className="absolute bottom-1 left-1/2 z-20 h-[78px] w-[78px] -translate-x-1/2">
                <SantaHatIcon className="pointer-events-none absolute -top-6 left-1/2 z-10 w-[54px] -translate-x-1/2 -rotate-12 drop-shadow-[0_6px_10px_rgba(4,30,66,0.25)]" />
                {imgFallback ? (
                  <span className="flex h-full w-full items-center justify-center rounded-full border-2 border-[#F1B434] bg-[#041E42] font-syne text-xl font-extrabold text-[#F1B434] shadow-[0_10px_30px_rgba(4,30,66,0.25)]">
                    KM
                  </span>
                ) : (
                  <picture className="block h-full w-full">
                    <source srcSet="/IMAGE/MY-avatar.jpg" type="image/jpeg" />
                    <img
                      src="/IMAGE/MY.jpg"
                      alt="Kalo Michel — CHARAMOU.DEV"
                      width={78}
                      height={78}
                      loading="eager"
                      fetchPriority="high"
                      decoding="async"
                      className="h-full w-full rounded-full border-2 border-[#F1B434] object-cover shadow-[0_10px_30px_rgba(4,30,66,0.25)]"
                      onError={() => setImgFallback(true)}
                    />
                  </picture>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
