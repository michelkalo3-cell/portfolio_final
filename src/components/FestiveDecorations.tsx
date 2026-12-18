import * as React from "react";

type IconProps = { className?: string; style?: React.CSSProperties };

/* -------------------------------------------------------------------------- */
/*  Petites illustrations SVG (100 % CSS/React, aucune image à charger)       */
/* -------------------------------------------------------------------------- */

export function SnowflakeIcon({ className, style }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} style={style} fill="none" stroke="currentColor" strokeWidth="1.1" strokeLinecap="round" aria-hidden>
      <path d="M12 2v20M2 12h20M4.9 4.9l14.2 14.2M19.1 4.9 4.9 19.1" />
      <path d="m9 5 3-3 3 3M9 19l3 3 3-3M5 9l-3 3 3 3M19 9l3 3-3 3" />
      <path d="m6.3 6.3-.6-3.5 3.5.6M17.7 17.7l.6 3.5-3.5-.6M17.7 6.3l3.5-.6-.6 3.5M6.3 17.7l-3.5.6.6-3.5" />
    </svg>
  );
}

export function StarIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d="M12 1.8 15 9l7.4.6-5.7 4.9 1.8 7.1L12 17.9l-6.5 3.7 1.8-7.1L1.6 9.6 9 9z" />
    </svg>
  );
}

export function BaubleIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 64" className={className} aria-hidden>
      <path d="M24 0v13" stroke="currentColor" strokeWidth="1.5" opacity=".55" />
      <rect x="19" y="11" width="10" height="6" rx="2" fill="#F1B434" />
      <circle cx="24" cy="38" r="20" fill="#C8102E" />
      <path d="M9 31c5-8 12-11 20-9M14 49c7 5 16 4 22-2" stroke="#F1B434" strokeWidth="2" fill="none" opacity=".75" />
      <circle cx="18" cy="31" r="3.5" fill="#FBF7F0" opacity=".65" />
    </svg>
  );
}

export function CandyCaneIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 72" className={className} fill="none" strokeLinecap="round" aria-hidden>
      <path d="M12 68V38a12 12 0 0 1 24 0v8" stroke="#C9D4E2" strokeWidth="13" />
      <path d="M12 68V38a12 12 0 0 1 24 0v8" stroke="#FBF7F0" strokeWidth="11" />
      <path d="M12 68V38a12 12 0 0 1 24 0v8" stroke="#C8102E" strokeWidth="11" strokeDasharray="8 8" />
      <path d="M12 68V38a12 12 0 0 1 24 0v8" stroke="#FBF7F0" strokeWidth="11" strokeDasharray="8 8" strokeDashoffset="8" opacity=".55" />
    </svg>
  );
}

export function HollyIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 64 48" className={className} aria-hidden>
      <path d="M31 41C22 33 12 31 5 24c10-1 17 1 23 7-2-10-1-19 4-27 5 8 6 17 4 27 6-6 13-8 23-7-7 7-17 9-26 17Z" fill="#046A38" />
      <path d="M32 40V25M32 25 17 16M32 25l15-9" stroke="#1E792C" strokeWidth="1.5" fill="none" />
      <circle cx="27" cy="40" r="5" fill="#C8102E" />
      <circle cx="38" cy="40" r="5" fill="#d4423e" />
      <circle cx="32.5" cy="44" r="4.5" fill="#C8102E" />
    </svg>
  );
}

export function BellIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <path d="M24 5a4 4 0 0 0-4 4v1a10 10 0 0 0-6 9v9l-4 6h28l-4-6v-9a10 10 0 0 0-6-9V9a4 4 0 0 0-4-4Z" fill="#F1B434" />
      <path d="M14 34h20l2 3H12z" fill="#C8911F" />
      <circle cx="24" cy="40" r="4" fill="#F1B434" />
      <path d="M24 4V2" stroke="#FBF7F0" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function GiftIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <rect x="6" y="18" width="36" height="26" rx="3" fill="#C8102E" />
      <rect x="4" y="14" width="40" height="8" rx="2" fill="#d4423e" />
      <rect x="20" y="14" width="8" height="30" fill="#F1B434" />
      <path d="M24 15c-8-1-12-4-11-8 1-4 7-3 11 4 4-7 10-8 11-4 1 4-3 7-11 8Z" fill="#F1B434" />
    </svg>
  );
}

export function TreeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 56" className={className} aria-hidden>
      <path d="M20 44h8v9h-8z" fill="#7A4A21" />
      <path d="M24 4 9 24h6L5 39h38L33 24h6z" fill="#046A38" />
      <path d="M24 4 15 24h9L12 39h12z" fill="#1E792C" opacity=".7" />
      <path d="M24 3.5 25.9 8l4.7.4-3.5 3.2 1.1 4.6L24 13.9l-4.2 2.3 1.1-4.6-3.5-3.2 4.7-.4z" fill="#F1B434" />
      <circle cx="17" cy="29" r="1.8" fill="#F1B434" />
      <circle cx="31" cy="33" r="1.8" fill="#C8102E" />
      <circle cx="24" cy="37" r="1.6" fill="#FBF7F0" />
    </svg>
  );
}

export function SnowmanIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 56" className={className} aria-hidden>
      <circle cx="24" cy="42" r="12" fill="#FBF7F0" stroke="#C9D4E2" strokeWidth="1" />
      <circle cx="24" cy="27" r="9" fill="#FBF7F0" stroke="#C9D4E2" strokeWidth="1" />
      <circle cx="24" cy="14" r="7" fill="#FBF7F0" stroke="#C9D4E2" strokeWidth="1" />
      <path d="M16 10h16v3H16z" fill="#041E42" />
      <path d="M18 10V6a6 6 0 0 1 12 0v4" fill="#041E42" />
      <path d="M24 7h11" stroke="#C8102E" strokeWidth="2" />
      <circle cx="21" cy="14" r="1" fill="#041E42" />
      <circle cx="27" cy="14" r="1" fill="#041E42" />
      <path d="M24 16l8 2-8 2" fill="#F1B434" />
      <circle cx="24" cy="26" r="1" fill="#041E42" />
      <circle cx="24" cy="32" r="1" fill="#041E42" />
      <path d="M9 20h30" stroke="#1E792C" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function StockingIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 56" className={className} aria-hidden>
      <path d="M13 8h20v11c0 10 3 15 9 21 4 4 1 10-5 10H10c-5 0-7-6-3-10l8-8V8Z" fill="#C8102E" />
      <path d="M11 8h24v7H11z" fill="#FBF7F0" stroke="#C9D4E2" strokeWidth="1" />
      <path d="M7 44c9 2 20 0 29-7" stroke="#F1B434" strokeWidth="2" fill="none" opacity=".8" />
    </svg>
  );
}

export function ReindeerIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 56 48" className={className} aria-hidden>
      <path d="M18 18 11 6m0 0-6 2m6-2 2-5M38 18l7-12m0 0 6 2m-6-2-2-5" stroke="#7A4A21" strokeWidth="3" strokeLinecap="round" fill="none" />
      <ellipse cx="28" cy="28" rx="15" ry="13" fill="#8B5A2B" />
      <ellipse cx="28" cy="34" rx="9" ry="7" fill="#C89A6A" />
      <circle cx="22" cy="26" r="1.7" fill="#041E42" />
      <circle cx="34" cy="26" r="1.7" fill="#041E42" />
      <ellipse cx="28" cy="32" rx="3" ry="2.4" fill="#C8102E" />
      <path d="M19 40v5M37 40v5" stroke="#7A4A21" strokeWidth="3" strokeLinecap="round" />
    </svg>
  );
}

export function WreathIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      <circle cx="24" cy="25" r="16" fill="none" stroke="#046A38" strokeWidth="8" />
      <circle cx="24" cy="25" r="16" fill="none" stroke="#1E792C" strokeWidth="3" strokeDasharray="3 5" />
      <circle cx="13" cy="18" r="2.5" fill="#C8102E" />
      <circle cx="35" cy="19" r="2.5" fill="#C8102E" />
      <circle cx="24" cy="40" r="2.5" fill="#d4423e" />
      <path d="M24 41c-6-1-9-4-8-7 2-2 6 0 8 3 2-3 6-5 8-3 1 3-2 6-8 7Z" fill="#F1B434" />
    </svg>
  );
}

export function SantaHatIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 100 80" className={className} aria-hidden>
      <path d="M22 58C8 52 10 34 27 25c14-8 30-12 47-9 6 1 8 8 3 12-13 10-24 20-28 34Z" fill="#C8102E" />
      <path d="M70 17c11 0 19 7 19 15 0 6-5 9-11 7-4-2-5-7-10-10-5-3-6-12 2-12Z" fill="#d4423e" />
      <circle cx="90" cy="32" r="10" fill="#FBF7F0" />
      <ellipse cx="47" cy="62" rx="36" ry="10" fill="#FBF7F0" stroke="#C9D4E2" strokeWidth="1.5" />
      <path d="M16 61c18 6 47 7 65 0" stroke="#E4DCD0" strokeWidth="1.5" fill="none" />
    </svg>
  );
}

/* -------------------------------------------------------------------------- */
/*  Couche décorative globale                                                 */
/* -------------------------------------------------------------------------- */

export type FestiveIconName =
  | "snowflake"
  | "star"
  | "bauble"
  | "candy"
  | "holly"
  | "bell"
  | "gift"
  | "tree"
  | "snowman"
  | "stocking"
  | "reindeer"
  | "wreath"
  | "hat";

const ICONS: Record<FestiveIconName, React.ComponentType<IconProps>> = {
  snowflake: SnowflakeIcon,
  star: StarIcon,
  bauble: BaubleIcon,
  candy: CandyCaneIcon,
  holly: HollyIcon,
  bell: BellIcon,
  gift: GiftIcon,
  tree: TreeIcon,
  snowman: SnowmanIcon,
  stocking: StockingIcon,
  reindeer: ReindeerIcon,
  wreath: WreathIcon,
  hat: SantaHatIcon,
};

export function FestiveIcon({ name, className }: IconProps & { name: FestiveIconName }) {
  const Icon = ICONS[name];
  return <Icon className={className} />;
}

const SNOWFLAKES = Array.from({ length: 28 }, (_, i) => ({
  left: (i * 37 + 11) % 100,
  size: 7 + ((i * 5) % 13),
  duration: 11 + ((i * 3) % 9),
  delay: -((i * 1.9) % 17),
  drift: (i % 2 === 0 ? 1 : -1) * (12 + (i % 4) * 11),
  opacity: 0.2 + (i % 4) * 0.09,
}));

const BULB_COLORS = ["#C8102E", "#F1B434", "#046A38", "#7FA3C8"];

export function FestiveDecorations() {
  return (
    <div className="festive-layer pointer-events-none fixed inset-0 z-[45] overflow-hidden" aria-hidden>
      {/* Flocons qui tombent */}
      <div className="festive-snow absolute inset-0">
        {SNOWFLAKES.map((flake, i) => (
          <SnowflakeIcon
            key={i}
            className="absolute top-0 text-[#7FA3C8]"
            style={{
              left: `${flake.left}%`,
              width: flake.size,
              height: flake.size,
              opacity: flake.opacity,
              animationDuration: `${flake.duration}s`,
              animationDelay: `${flake.delay}s`,
              "--drift": `${flake.drift}px`,
            } as React.CSSProperties}
          />
        ))}
      </div>

      {/* Guirlande lumineuse clignotante */}
      <div className="festive-garland absolute inset-x-0 top-[86px] hidden sm:flex">
        {Array.from({ length: 27 }, (_, i) => (
          <span
            key={i}
            className="festive-bulb"
            style={{
              color: BULB_COLORS[i % BULB_COLORS.length],
              animationDelay: `${(i % 7) * 0.23}s`,
              animationDuration: `${1.3 + (i % 4) * 0.35}s`,
            }}
          />
        ))}
      </div>

      {/* Boules de Noël suspendues */}
      <div className="festive-swing absolute left-[2%] top-[104px] hidden w-14 xl:block" style={{ animationDelay: "-1.2s" }}>
        <BaubleIcon className="h-full w-full text-[#C8102E]" />
      </div>
      <div className="festive-swing absolute right-[3%] top-[128px] hidden w-11 xl:block" style={{ animationDelay: "-2.6s" }}>
        <BaubleIcon className="h-full w-full text-[#046A38]" />
      </div>

      {/* Coin bas-gauche : cadeau + canne + sapin */}
      <div className="absolute bottom-5 left-4 hidden items-end gap-2 opacity-80 xl:flex">
        <GiftIcon className="h-11 w-11 drop-shadow-lg" />
        <CandyCaneIcon className="h-16 w-12 -rotate-6 drop-shadow-lg" />
        <TreeIcon className="h-16 w-14 drop-shadow-lg" />
      </div>

      {/* Coin bas-droit : houx + clochette + étoile + bonhomme */}
      <div className="absolute bottom-5 right-4 hidden items-end gap-2 opacity-80 xl:flex">
        <SnowmanIcon className="h-16 w-12 drop-shadow-lg" />
        <WreathIcon className="h-12 w-12 drop-shadow-lg" />
        <BellIcon className="h-11 w-11 drop-shadow-lg" />
        <HollyIcon className="h-10 w-14 drop-shadow-lg" />
        <StarIcon className="festive-twinkle mb-1 h-7 w-7 text-[#A86E00]" />
      </div>
    </div>
  );
}

/** Petite rangée d'icônes utilisée dans le pied de page. */
export function FestiveIconStrip() {
  const names: FestiveIconName[] = ["tree", "star", "snowflake", "bell", "candy", "gift", "holly", "snowman", "stocking", "reindeer", "wreath", "bauble"];
  const colors = ["text-[#1E792C]", "text-[#A86E00]", "text-[#7FA3C8]", "text-[#A86E00]", "text-[#d4423e]", "text-[#d4423e]", "text-[#1E792C]", "text-[#7FA3C8]", "text-[#d4423e]", "text-[#A86E00]", "text-[#1E792C]", "text-[#d4423e]"];

  return (
    <div className="flex flex-wrap items-center justify-center gap-3" aria-hidden>
      {names.map((name, i) => (
        <FestiveIcon key={name} name={name} className={`h-5 w-5 opacity-70 transition-transform duration-300 hover:scale-125 ${colors[i]}`} />
      ))}
    </div>
  );
}
