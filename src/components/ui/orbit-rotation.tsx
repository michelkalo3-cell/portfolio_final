"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export type OrbitIconItem = {
  Icon: React.ComponentType<{ className?: string }>;
  name: string;
  colorClassName?: string;
};

export type OrbitRotationProps = {
  icons: OrbitIconItem[];
  centerIcon?: OrbitIconItem;
  centerElement?: React.ReactNode;
  orbitCount?: number;
  orbitGap?: number;
  size?: "sm" | "md" | "lg";
  className?: string;
};

const SIZE_MAP = {
  sm: { container: 260, center: 76, iconBox: 32, icon: "h-4 w-4", base: 56 },
  md: { container: 360, center: 112, iconBox: 40, icon: "h-5 w-5", base: 82 },
  lg: { container: 440, center: 140, iconBox: 44, icon: "h-5 w-5", base: 100 },
};

export function OrbitRotation({
  icons,
  centerIcon,
  centerElement,
  orbitCount = 3,
  orbitGap = 5.5,
  size = "md",
  className,
}: OrbitRotationProps) {
  const cfg = SIZE_MAP[size];
  const gapPx = orbitGap * 8;

  const orbits = React.useMemo(() => {
    const groups: OrbitIconItem[][] = Array.from({ length: orbitCount }, () => []);
    icons.forEach((icon, index) => {
      groups[index % orbitCount].push(icon);
    });
    return groups;
  }, [icons, orbitCount]);

  return (
    <div
      className={cn("relative flex items-center justify-center select-none", className)}
      style={{ width: cfg.container, height: cfg.container }}
    >
      {/* Subtle center glow */}
      <div
        aria-hidden
        className="pointer-events-none absolute rounded-full bg-orange-500/15 blur-2xl"
        style={{ width: cfg.center * 1.5, height: cfg.center * 1.5 }}
      />

      {/* Concentric rotating orbits */}
      {orbits.map((orbitIcons, orbitIdx) => {
        const radius = cfg.base + orbitIdx * gapPx;
        const diameter = radius * 2;
        const duration = 20 + orbitIdx * 9;

        return (
          <div
            key={orbitIdx}
            data-orbit-ring={orbitIdx}
            className="animate-orbit-spin motion-reduce:animate-none pointer-events-none absolute rounded-full border border-dashed border-orange-500/25"
            style={
              {
                width: diameter,
                height: diameter,
                "--orbit-duration": `${duration}s`,
              } as React.CSSProperties
            }
          >
            {orbitIcons.map((item, iconIdx) => {
              const angle = (2 * Math.PI * iconIdx) / Math.max(1, orbitIcons.length);
              const x = radius + Math.cos(angle) * radius - cfg.iconBox / 2;
              const y = radius + Math.sin(angle) * radius - cfg.iconBox / 2;
              const Icon = item.Icon;

              return (
                <div
                  key={`${item.name}-${iconIdx}`}
                  title={item.name}
                  aria-label={item.name}
                  className="pointer-events-auto absolute flex items-center justify-center rounded-full border border-white/10 bg-[#161616]/95 shadow-[0_0_18px_rgba(255,140,0,0.16)] backdrop-blur-md transition-transform hover:scale-110 hover:border-orange-500/50"
                  style={{
                    width: cfg.iconBox,
                    height: cfg.iconBox,
                    left: x,
                    top: y,
                  }}
                >
                  <span
                    className="animate-orbit-counter motion-reduce:animate-none flex items-center justify-center"
                    style={{ "--orbit-duration": `${duration}s` } as React.CSSProperties}
                  >
                    <Icon
                      className={cn(
                        cfg.icon,
                        item.colorClassName ?? "text-orange-400"
                      )}
                    />
                  </span>
                </div>
              );
            })}
          </div>
        );
      })}

      {/* Center node */}
      <div
        className="relative z-10 flex items-center justify-center overflow-hidden rounded-full border-2 border-orange-500/45 bg-[#121214] shadow-[0_0_0_8px_rgba(255,140,0,0.06),0_20px_50px_rgba(0,0,0,0.65)]"
        style={{ width: cfg.center, height: cfg.center }}
      >
        {centerElement
          ? centerElement
          : centerIcon && (
              <centerIcon.Icon
                className={cn("h-10 w-10 text-orange-400", centerIcon.colorClassName)}
                aria-label={centerIcon.name}
              />
            )}
      </div>
    </div>
  );
}

export default OrbitRotation;
