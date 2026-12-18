import * as React from "react";
import { Award, CheckCircle2, ExternalLink, ShieldCheck } from "lucide-react";
import {
  ANTHROPIC_CERTS,
  CREDLY_BADGES,
  CREDLY_PROFILE_URL,
  type BadgeCategory,
} from "@/data/badges";
import { cn } from "@/lib/utils";

type FilterOption = "Tous" | BadgeCategory;

const FILTERS: FilterOption[] = [
  "Tous",
  "IA & Prompting",
  "Développement Web",
  "Réseaux & Cybersécurité",
];

export function BadgesSection() {
  const [filter, setFilter] = React.useState<FilterOption>("Tous");
  const [brokenImages, setBrokenImages] = React.useState<Record<string, boolean>>({});

  const visibleBadges = React.useMemo(() => {
    if (filter === "Tous") return CREDLY_BADGES;
    return CREDLY_BADGES.filter((b) => b.category === filter);
  }, [filter]);

  return (
    <section
      id="badges"
      className="relative z-10 bg-gradient-to-b from-[#FBF7F0] via-[#F5F0E6] to-[#FBF7F0] py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div>
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-orange-500/25 bg-orange-500/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A86E00]">
              <ShieldCheck className="h-3.5 w-3.5" />
              Badges &amp; Certificats Vérifiés
            </span>
            <h2 className="font-syne text-3xl font-extrabold text-[#0B2141] md:text-4xl">
              Certifications <span className="text-gradient-orange">Credly &amp; IA</span>
            </h2>
            <p className="mt-2 text-[#5A687C]">
              Profil officiel{" "}
              <strong className="font-semibold text-[#3A4B63]">
                DJOLO MICHEL PRIVAT KALO
              </strong>{" "}
              — {CREDLY_BADGES.length} badges Cisco / IBM SkillsBuild &amp;{" "}
              {ANTHROPIC_CERTS.length} certificats Anthropic
            </p>
          </div>

          <a
            href={CREDLY_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-orange-500/35 bg-orange-500/10 px-5 py-2.5 text-sm font-semibold text-orange-300 transition-all hover:-translate-y-0.5 hover:bg-[#F1B434] hover:text-[#04101F]"
          >
            Voir le profil Credly
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        {/* Anthropic Certs Highlight */}
        <div className="mb-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          {ANTHROPIC_CERTS.map((cert) => (
            <div
              key={cert.id}
              className="flex items-start gap-4 rounded-2xl border border-orange-500/30 bg-gradient-to-br from-orange-500/10 to-[#FFFFFF] p-5"
            >
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#C8102E] to-[#F1B434] text-[#04101F]">
                <Award className="h-6 w-6" />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-syne text-base font-bold text-[#0B2141]">
                    {cert.name}
                  </h3>
                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 text-[10px] font-semibold text-emerald-400">
                    <CheckCircle2 className="h-3 w-3" />
                    {cert.issuer} · {cert.year}
                  </span>
                </div>
                <p className="mt-1.5 text-sm text-[#46566D]">{cert.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Category Filters */}
        <div className="mb-8 flex flex-wrap justify-center gap-2 md:justify-start">
          {FILTERS.map((cat) => {
            const count =
              cat === "Tous"
                ? CREDLY_BADGES.length
                : CREDLY_BADGES.filter((b) => b.category === cat).length;
            const active = filter === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setFilter(cat)}
                className={cn(
                  "rounded-full border px-4 py-2 text-xs font-semibold transition-all",
                  active
                    ? "border-[#F1B434] bg-[#F1B434] text-[#04101F] shadow-[0_0_20px_rgba(241,180,52,0.25)]"
                    : "border-[#041E42]/10 bg-[#FFFFFF] text-[#46566D] hover:border-orange-500/35 hover:text-[#0B2141]"
                )}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>

        {/* Credly Badges Grid */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visibleBadges.map((badge) => {
            const isBroken = Boolean(brokenImages[badge.id]);
            return (
              <div
                key={badge.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#041E42]/10 bg-[#FFFFFF] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/40"
              >
                <div className="flex items-start gap-4">
                  <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-[#041E42]/10 bg-[#FBF7F0] p-1.5">
                    {isBroken ? (
                      <Award className="h-8 w-8 text-[#A86E00]" aria-hidden />
                    ) : (
                      <img
                        src={badge.imageUrl}
                        alt={`Badge ${badge.name}`}
                        loading="lazy"
                        className="h-full w-full object-contain"
                        onError={() =>
                          setBrokenImages((prev) => ({ ...prev, [badge.id]: true }))
                        }
                      />
                    )}
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#A86E00]">
                      {badge.issuer}
                    </span>
                    <h3 className="font-syne mt-0.5 text-sm font-bold leading-snug text-[#0B2141]">
                      {badge.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#5A687C]">
                      Obtenu le {badge.issuedAt}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-[#041E42]/10 pt-3">
                  <span className="rounded-md bg-[#041E42]/5 px-2 py-0.5 text-[11px] text-[#5A687C]">
                    {badge.category}
                  </span>
                  <a
                    href={badge.badgeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-400 transition-colors hover:text-orange-300"
                  >
                    Vérifier sur Credly
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
