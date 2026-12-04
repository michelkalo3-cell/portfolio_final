import { Building2, Calendar } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="relative z-10 bg-gradient-to-b from-[#111111] to-[#0D0D0D] py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 text-center">
          <span className="mb-3 inline-block rounded-full border border-orange-500/25 bg-orange-500/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF8C00]">
            Parcours
          </span>
          <h2 className="font-syne text-3xl font-extrabold text-white md:text-4xl">
            Mon <span className="text-gradient-orange">expérience</span>
          </h2>
          <p className="mt-2 text-neutral-400">
            Ce que j&apos;ai construit et pour qui
          </p>
        </div>

        <div className="relative mx-auto max-w-3xl pl-8 sm:pl-10">
          <div className="absolute bottom-2 left-0 top-2 w-px bg-gradient-to-b from-[#FF8C00] to-orange-500/15" />

          <div className="space-y-10">
            {EXPERIENCES.map((xp) => (
              <div key={xp.id} className="relative">
                <span className="absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full bg-[#FF8C00] shadow-[0_0_12px_rgba(255,140,0,0.6)] sm:-left-[45px]" />
                <div className="rounded-2xl border border-white/10 bg-[#161616] p-6 transition-colors hover:border-orange-500/30">
                  <span className="mb-2.5 inline-block rounded-full border border-orange-500/25 bg-orange-500/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-[#FF8C00]">
                    {xp.tag}
                  </span>
                  <h3 className="font-syne mb-2 text-lg font-bold text-white">
                    {xp.title}
                  </h3>
                  <div className="mb-3 flex flex-wrap gap-4 text-xs text-neutral-400">
                    <span className="inline-flex items-center gap-1.5">
                      <Building2 className="h-3.5 w-3.5 text-[#FF8C00]" />
                      {xp.organization}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5 text-[#FF8C00]" />
                      {xp.period}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-neutral-300">
                    {xp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
