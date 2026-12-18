import * as React from "react";
import { ExternalLink, Eye, Globe, Sparkles } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { SitePreviewModal } from "@/components/SitePreviewModal";
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from "@/data/projects";
import { cn } from "@/lib/utils";

type FilterCategory = "Tous" | ProjectCategory;

const PROJECT_FILTERS: FilterCategory[] = [
  "Tous",
  "Sites en ligne",
  "Applications & IA",
  "Mobile",
];

function formatHost(url: string) {
  try {
    return new URL(url).hostname.replace(/^www\./, "");
  } catch {
    return url;
  }
}

export function ProjectsSection() {
  const [filter, setFilter] = React.useState<FilterCategory>("Tous");
  const [previewProject, setPreviewProject] = React.useState<ProjectItem | null>(
    null
  );

  const visibleProjects = React.useMemo(() => {
    if (filter === "Tous") return PROJECTS;
    return PROJECTS.filter((p) => p.category === filter);
  }, [filter]);

  return (
    <section id="projets" className="relative z-10 bg-[#FBF7F0] py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-10 flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left">
          <div>
            <span className="mb-3 inline-block rounded-full border border-orange-500/25 bg-orange-500/10 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#A86E00]">
              Portfolio GitHub
            </span>
            <h2 className="font-syne text-3xl font-extrabold text-[#0B2141] md:text-4xl">
              Mes <span className="text-gradient-orange">projets</span> &amp; sites live
            </h2>
            <p className="mt-2 text-[#5A687C]">
              Dépôts GitHub mis à jour avec liens de visite directe et prévisualisation
              interactive
            </p>
          </div>

          <a
            href="https://github.com/michelkalo3-cell?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-full border border-[#041E42]/15 bg-[#041E42]/5 px-5 py-2.5 text-sm font-semibold text-[#0B2141] transition-colors hover:border-orange-500/45 hover:text-[#A86E00]"
          >
            <FaGithub className="h-4 w-4" />
            Tous mes dépôts GitHub
          </a>
        </div>

        {/* Filter Tabs */}
        <div className="mb-8 flex flex-wrap justify-center gap-2 md:justify-start">
          {PROJECT_FILTERS.map((cat) => {
            const count =
              cat === "Tous"
                ? PROJECTS.length
                : PROJECTS.filter((p) => p.category === cat).length;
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

        {/* Projects Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visibleProjects.map((project) => (
            <article
              key={project.id}
              className={cn(
                "group flex flex-col overflow-hidden rounded-3xl border bg-[#FFFFFF] transition-all duration-300 hover:-translate-y-1 hover:border-orange-500/40",
                project.featured ? "border-orange-500/25" : "border-[#041E42]/10"
              )}
            >
              {/* Visual Header / Browser Miniature */}
              <div
                className={cn(
                  "relative flex h-44 flex-col justify-between overflow-hidden border-b border-[#041E42]/10 bg-gradient-to-br p-4",
                  project.accentGradient
                )}
              >
                {(project.cardImage || project.previewImage) && (
                  <img
                    src={project.cardImage || project.previewImage}
                    alt={`Capture du site ${project.title}`}
                    className="absolute inset-0 h-full w-full object-cover object-top opacity-80 transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                )}
                {(project.cardImage || project.previewImage) && <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-black/30" />}
                <div className="flex items-center justify-between gap-2">
                  <span className="relative z-[1] rounded-full border border-[#041E42]/15 bg-black/50 px-2.5 py-0.5 text-[11px] font-semibold text-white backdrop-blur-sm">
                    {project.badge}
                  </span>

                  {project.liveUrl && (
                    <span className="relative z-[1] inline-flex items-center gap-1.5 rounded-full border border-[#34D399]/50 bg-[#041E42]/75 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#6EE7B7] backdrop-blur-sm">
                      <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#34D399]" />
                      LIVE
                    </span>
                  )}
                </div>

                {project.liveUrl ? (
                  <div className="relative z-[1] mt-3 rounded-xl border border-[#041E42]/15 bg-[#FBF7F0]/85 p-3 shadow-lg backdrop-blur-md">
                    <div className="mb-2 flex items-center gap-2 border-b border-[#041E42]/10 pb-2">
                      <span className="h-2 w-2 rounded-full bg-red-400/80" />
                      <span className="h-2 w-2 rounded-full bg-amber-400/80" />
                      <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
                      <span className="ml-1 truncate font-mono text-[11px] text-[#46566D]">
                        {formatHost(project.liveUrl)}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-xs text-[#5A687C]">
                      <span className="inline-flex items-center gap-1.5 text-orange-300">
                        <Globe className="h-3.5 w-3.5" />
                        Site déployé
                      </span>
                      <button
                        type="button"
                        onClick={() => setPreviewProject(project)}
                        className="inline-flex items-center gap-1 rounded-md bg-orange-500/15 px-2 py-0.5 text-[11px] font-semibold text-orange-300 hover:bg-orange-500 hover:text-[#04101F]"
                      >
                        <Eye className="h-3 w-3" />
                        Aperçu rapide
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="mt-3 flex items-center justify-between rounded-xl border border-[#041E42]/10 bg-[#FBF7F0]/70 p-3">
                    <span className="font-mono text-xs text-[#46566D]">
                      Dépôt GitHub · {project.repoName}
                    </span>
                    <Sparkles className="h-4 w-4 text-[#A86E00]" />
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-syne text-lg font-bold text-[#0B2141]">
                  {project.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#46566D]">
                  {project.description}
                </p>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-[#5A687C]">
                  {project.details}
                </p>

                <div className="mt-4 flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-[#041E42]/10 bg-[#041E42]/5 px-2.5 py-0.5 text-[11px] text-[#46566D]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Action Row */}
                <div className="mt-5 flex flex-wrap items-center gap-2 border-t border-[#041E42]/10 pt-4">
                  {project.liveUrl && (
                    <>
                      <button
                        type="button"
                        onClick={() => setPreviewProject(project)}
                        className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#C8102E] to-[#9E0E24] px-3.5 py-1.5 text-xs font-semibold text-white transition-transform hover:-translate-y-0.5"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Prévisualiser
                      </button>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-orange-500/35 bg-orange-500/10 px-3.5 py-1.5 text-xs font-semibold text-orange-300 transition-colors hover:bg-orange-500/20"
                      >
                        Visiter
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </>
                  )}

                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-full border border-[#041E42]/15 bg-[#041E42]/5 px-3.5 py-1.5 text-xs font-semibold text-[#3A4B63] transition-colors hover:border-orange-500/40 hover:text-[#0B2141]",
                      project.liveUrl ? "ml-auto" : ""
                    )}
                  >
                    <FaGithub className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      <SitePreviewModal
        project={previewProject}
        onClose={() => setPreviewProject(null)}
      />
    </section>
  );
}
