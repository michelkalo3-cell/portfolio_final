import * as React from "react";
import {
  Brain,
  Database,
  Laptop,
  Palette,
  Server,
  Smartphone,
} from "lucide-react";
import { SKILLS, type SkillItem } from "@/data/portfolio";
import { cn } from "@/lib/utils";

const ICONS: Record<SkillItem["iconName"], React.ComponentType<{ className?: string }>> = {
  laptop: Laptop,
  smartphone: Smartphone,
  server: Server,
  brain: Brain,
  database: Database,
  palette: Palette,
};

export function SkillsSection() {
  return (
    <section id="competences" className="relative z-10 bg-[#0D0D0D] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-14 text-center">
          <span className="mb-3 inline-block rounded-full border border-orange-500/25 bg-orange-500/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#FF8C00]">
            Expertise
          </span>
          <h2 className="font-syne text-3xl font-extrabold text-white md:text-4xl">
            Mes <span className="text-gradient-orange">compétences</span>
          </h2>
          <p className="mt-2 text-neutral-400">
            Technologies maîtrisées et outils utilisés quotidiennement
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {SKILLS.map((skill) => {
            const Icon = ICONS[skill.iconName];
            return (
              <div
                key={skill.id}
                className="group relative overflow-hidden rounded-3xl border border-white/10 bg-[#161616] p-7 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/35 hover:shadow-[0_12px_40px_rgba(0,0,0,0.4)]"
              >
                <div className="pointer-events-none absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-transparent via-[#FF8C00] to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
                <div className="mb-4 flex items-center gap-3.5">
                  <div
                    className={cn(
                      "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br",
                      skill.accentClass
                    )}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h3 className="font-syne text-base font-bold text-white">
                      {skill.title}
                    </h3>
                    <div className="text-xs font-semibold text-[#FF8C00]">
                      {skill.level}%
                    </div>
                  </div>
                </div>

                <div className="mb-4 h-1 w-full overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#FF6B00] via-[#FF8C00] to-[#FFB347] transition-all duration-1000"
                    style={{ width: `${skill.level}%` }}
                  />
                </div>

                <div className="flex flex-wrap gap-1.5">
                  {skill.badges.map((badge) => (
                    <span
                      key={badge}
                      className="rounded-lg border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-neutral-300"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
