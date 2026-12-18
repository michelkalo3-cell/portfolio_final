import * as React from "react";
import { ExternalLink, Laptop, Lock, Smartphone, X } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import type { ProjectItem } from "@/data/projects";
import { cn } from "@/lib/utils";

type SitePreviewModalProps = {
  project: ProjectItem | null;
  onClose: () => void;
};

export function SitePreviewModal({ project, onClose }: SitePreviewModalProps) {
  const [viewport, setViewport] = React.useState<"desktop" | "mobile">("desktop");
  const [loading, setLoading] = React.useState(true);

  React.useEffect(() => {
    setLoading(true);
    setViewport("desktop");
  }, [project?.id]);

  React.useEffect(() => {
    if (!project) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  if (!project || !project.liveUrl) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="preview-modal-title"
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-6"
      onClick={onClose}
    >
      <div
        className="flex h-[88vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-orange-500/30 bg-[#FFFFFF] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Browser Chrome Header */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#041E42]/10 bg-[#FFFFFF] px-4 py-3">
          <div className="flex items-center gap-3">
            <div className="hidden items-center gap-1.5 sm:flex">
              <span className="h-3 w-3 rounded-full bg-red-500/80" />
              <span className="h-3 w-3 rounded-full bg-amber-500/80" />
              <span className="h-3 w-3 rounded-full bg-emerald-500/80" />
            </div>
            <h3
              id="preview-modal-title"
              className="font-syne text-sm font-bold text-[#0B2141] sm:text-base"
            >
              {project.title}
            </h3>
          </div>

          {/* URL Bar */}
          <div className="flex min-w-0 flex-1 items-center gap-2 rounded-lg border border-[#041E42]/10 bg-[#FBF7F0] px-3 py-1.5 text-xs text-[#46566D] md:max-w-md">
            <Lock className="h-3.5 w-3.5 shrink-0 text-emerald-400" />
            <span className="truncate font-mono">{project.liveUrl}</span>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2">
            <div className="flex rounded-lg border border-[#041E42]/10 bg-[#FBF7F0] p-0.5">
              <button
                type="button"
                onClick={() => setViewport("desktop")}
                aria-label="Vue Desktop"
                className={cn(
                  "flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                  viewport === "desktop"
                    ? "bg-[#F1B434] text-[#04101F]"
                    : "text-[#5A687C] hover:text-[#0B2141]"
                )}
              >
                <Laptop className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Desktop</span>
              </button>
              <button
                type="button"
                onClick={() => setViewport("mobile")}
                aria-label="Vue Mobile"
                className={cn(
                  "flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                  viewport === "mobile"
                    ? "bg-[#F1B434] text-[#04101F]"
                    : "text-[#5A687C] hover:text-[#0B2141]"
                )}
              >
                <Smartphone className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">Mobile</span>
              </button>
            </div>

            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#F1B434] px-3 py-1.5 text-xs font-semibold text-[#04101F] transition-colors hover:bg-[#FFD86B]"
            >
              Ouvrir le site directement
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Code source GitHub"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#041E42]/10 text-[#46566D] hover:border-orange-500/40 hover:text-[#0B2141]"
            >
              <FaGithub className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer l'aperçu"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-[#041E42]/10 text-[#46566D] hover:border-red-500/40 hover:text-red-400"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Iframe Container */}
        <div className="relative flex flex-1 items-center justify-center overflow-auto bg-[#FBF7F0] p-3">
          {loading && (
            <div className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-[#FBF7F0]/90 text-sm text-[#46566D]">
              <div className="h-7 w-7 animate-spin rounded-full border-2 border-[#F1B434] border-t-transparent" />
              <span>Chargement de l&apos;aperçu en direct...</span>
            </div>
          )}

          {project.previewImage ? (
            <img
              src={project.previewImage}
              alt={`Capture du site ${project.title}`}
              onLoad={() => setLoading(false)}
              onError={() => setLoading(false)}
              className={cn(
                "h-full rounded-xl border border-[#041E42]/10 bg-white object-contain transition-all duration-300",
                viewport === "mobile" ? "w-full max-w-[390px]" : "w-full"
              )}
            />
          ) : (
            <iframe
              src={project.liveUrl}
              title={`Prévisualisation de ${project.title}`}
              onLoad={() => setLoading(false)}
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              className={cn(
                "h-full rounded-xl border border-[#041E42]/10 bg-white transition-all duration-300",
                viewport === "mobile" ? "w-full max-w-[390px]" : "w-full"
              )}
            />
          )}
        </div>

        {/* Fallback Footer Note */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#041E42]/10 bg-[#FFFFFF] px-4 py-2 text-xs text-[#5A687C]">
          <span>
            {project.previewImage ? "Capture du site · Ouvre le site pour le parcourir." : "Certains sites désactivent l’aperçu intégré."}
          </span>
          <span className="font-mono text-[#6B7889]">{project.repoName}</span>
        </div>
      </div>
    </div>
  );
}
