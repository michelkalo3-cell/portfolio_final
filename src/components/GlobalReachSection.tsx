import { GlobeTraffic } from "@/components/ui/globe-traffic";
import { CHARAMOU_GLOBE_REGIONS } from "@/data/portfolio";

export function GlobalReachSection() {
  return (
    <section id="portee" className="relative z-10 bg-gradient-to-b from-[#111] to-[#0D0D0D] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <span className="mb-3 inline-block rounded-full border border-orange-500/25 bg-orange-500/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF8C00]">Depuis la Côte d’Ivoire</span>
          <h2 className="font-syne text-3xl font-extrabold text-white md:text-4xl">Une portée <span className="text-gradient-orange">internationale</span></h2>
          <p className="mt-3 text-neutral-400">Basé à Daloa, disponible pour des collaborations en Côte d’Ivoire et à distance.</p>
        </div>
        <GlobeTraffic regions={CHARAMOU_GLOBE_REGIONS} title="Réseau mondial" className="mx-auto max-w-5xl" />
      </div>
    </section>
  );
}
