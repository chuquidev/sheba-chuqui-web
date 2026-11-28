import type { ProjectArtVariant } from "@/types";

/**
 * Ilustraciones técnicas originales (SVG inline, 0 solicitudes HTTP).
 * Se usan como marcador visual mientras no existan fotografías reales de obra.
 */

const STROKE = "#00D5D9";
const SOFT = "#7FB6CC";

function Variant({ variant }: { variant: ProjectArtVariant }) {
  switch (variant) {
    case "truss":
      return (
        <g fill="none" stroke={STROKE} strokeWidth="2" strokeLinejoin="round">
          <path d="M40 220 H360" />
          <path d="M40 220 L200 90 L360 220" />
          <path d="M120 220 L200 90 L280 220" stroke={SOFT} strokeWidth="1.5" />
          <path d="M80 220 V190 M120 220 L160 135 M160 220 V125 M200 220 V90 M240 220 V125 M280 220 L240 135 M320 220 V190" stroke={SOFT} strokeWidth="1.5" />
          <path d="M30 220 v40 M370 220 v40" strokeWidth="3" />
          <path d="M20 260 H50 M350 260 H380" strokeWidth="3" />
        </g>
      );
    case "stairs":
      return (
        <g fill="none" stroke={STROKE} strokeWidth="2" strokeLinejoin="round">
          <path d="M60 240 H110 V210 H160 V180 H210 V150 H260 V120 H340" />
          <path d="M60 240 L260 120" stroke={SOFT} strokeWidth="1.5" />
          <path d="M110 210 V160 M160 180 V130 M210 150 V100 M260 120 V70 M110 160 L260 70" stroke={SOFT} strokeWidth="1.5" />
          <path d="M340 120 V250 M60 240 V260" strokeWidth="3" />
        </g>
      );
    case "roof":
      return (
        <g fill="none" stroke={STROKE} strokeWidth="2" strokeLinejoin="round">
          <path d="M40 130 L200 70 L360 130" />
          <path d="M40 140 L200 80 L360 140" stroke={SOFT} strokeWidth="1.5" />
          {Array.from({ length: 10 }).map((_, i) => (
            <path key={i} d={`M${60 + i * 31} ${126 - i * 0} V${135}`} stroke={SOFT} strokeWidth="1" />
          ))}
          <path d="M80 140 V250 M200 80 V250 M320 140 V250" strokeWidth="3" />
          <path d="M80 190 H320" stroke={SOFT} strokeWidth="1.5" />
          <path d="M60 250 H340" strokeWidth="3" />
        </g>
      );
    case "panel":
      return (
        <g fill="none" stroke={STROKE} strokeWidth="2" strokeLinejoin="round">
          <rect x="110" y="50" width="180" height="210" rx="4" />
          <rect x="125" y="65" width="150" height="180" rx="2" stroke={SOFT} strokeWidth="1.5" />
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3].map((c) => (
              <rect key={`${r}-${c}`} x={138 + c * 34} y={80 + r * 30} width="22" height="20" rx="2" stroke={SOFT} strokeWidth="1.5" />
            )),
          )}
          <circle cx="160" cy="205" r="9" />
          <circle cx="200" cy="205" r="9" />
          <rect x="228" y="196" width="34" height="18" rx="2" />
          <path d="M150 245 V275 M200 245 V275 M250 245 V275" strokeWidth="3" />
        </g>
      );
    case "conduit":
      return (
        <g fill="none" stroke={STROKE} strokeWidth="2" strokeLinejoin="round">
          <path d="M30 110 H250 V190 H370" strokeWidth="3" />
          <path d="M30 122 H238 V202 H370" stroke={SOFT} strokeWidth="1.5" />
          <rect x="226" y="100" width="36" height="36" rx="3" />
          {[70, 130, 190, 300].map((x) => (
            <path key={x} d={`M${x} 95 V150`} stroke={SOFT} strokeWidth="1.5" />
          ))}
          <path d="M244 136 V190" stroke={SOFT} strokeWidth="1.5" />
          <path d="M300 150 V230 M296 230 H304" stroke={SOFT} strokeWidth="1.5" />
        </g>
      );
    case "assembly":
      return (
        <g fill="none" stroke={STROKE} strokeWidth="2" strokeLinejoin="round">
          <path d="M90 250 V70 M310 250 V70" strokeWidth="3" />
          <path d="M70 70 H330 M90 140 H310 M90 210 H310" />
          <path d="M90 140 L310 210 M310 140 L90 210" stroke={SOFT} strokeWidth="1.5" />
          {[[90, 70], [310, 70], [90, 140], [310, 140], [90, 210], [310, 210]].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="5" fill="#183B55" />
          ))}
          <path d="M60 250 H120 M280 250 H340" strokeWidth="3" />
        </g>
      );
  }
}

interface ProjectArtProps {
  variant: ProjectArtVariant;
  className?: string;
  label?: string;
}

export function ProjectArt({ variant, className, label }: ProjectArtProps) {
  return (
    <svg
      viewBox="0 0 400 300"
      className={className}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <pattern id={`grid-${variant}`} width="20" height="20" patternUnits="userSpaceOnUse">
          <path d="M20 0 H0 V20" fill="none" stroke="#FFFFFF" strokeOpacity="0.07" strokeWidth="1" />
        </pattern>
      </defs>
      <rect width="400" height="300" fill="#183B55" />
      <rect width="400" height="300" fill={`url(#grid-${variant})`} />
      <Variant variant={variant} />
    </svg>
  );
}

/** Composición principal del hero: pórtico metálico + tablero + cotas. */
export function HeroArt({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 560 460" className={`art-in ${className ?? ""}`} aria-hidden="true" fill="none">
      {/* Cotas */}
      <g stroke="#00D5D9" strokeOpacity="0.55" strokeWidth="1">
        <path d="M40 420 H520" />
        <path d="M40 412 V428 M520 412 V428" />
        <path d="M540 90 V400" />
        <path d="M532 90 H548 M532 400 H548" />
      </g>
      <g fill="#00D5D9" fillOpacity="0.7" fontFamily="ui-monospace, monospace" fontSize="11">
        <text x="250" y="442">L = 00.00 m</text>
        <text x="548" y="250" transform="rotate(90 548 250)">H = 00.00 m</text>
      </g>

      {/* Pórtico */}
      <g stroke="#00D5D9" strokeWidth="2.5" strokeLinejoin="round">
        <path className="art-draw" pathLength={1} d="M70 400 V170 L280 70 L490 170 V400" />
        <path className="art-draw" pathLength={1} d="M70 170 H490" strokeWidth="2" />
      </g>
      <g stroke="#7FB6CC" strokeWidth="1.5" strokeLinejoin="round">
        <path d="M70 170 L175 120 M175 120 V170 M175 120 L280 170 M280 70 V170 M280 170 L385 120 M385 120 V170 M385 120 L490 170" />
        <path d="M70 400 L70 170 M490 400 V170" />
      </g>
      <g stroke="#00D5D9" strokeWidth="3">
        <path d="M50 400 H92 M468 400 H512" />
      </g>
      {/* Pernos */}
      <g fill="#183B55" stroke="#00D5D9" strokeWidth="2">
        {[[70, 170], [280, 70], [490, 170], [175, 120], [385, 120]].map(([x, y]) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="5" />
        ))}
      </g>

      {/* Tablero eléctrico */}
      <g stroke="#00D5D9" strokeWidth="2" strokeLinejoin="round" transform="translate(205 235)">
        <rect width="150" height="165" rx="4" fill="#183B55" fillOpacity="0.85" />
        <rect x="12" y="12" width="126" height="141" rx="2" stroke="#7FB6CC" strokeWidth="1.5" />
        {[0, 1, 2].map((r) =>
          [0, 1, 2, 3].map((c) => (
            <rect key={`${r}-${c}`} x={22 + c * 28} y={24 + r * 26} width="18" height="16" rx="2" stroke="#7FB6CC" strokeWidth="1.5" />
          )),
        )}
        <circle cx="42" cy="122" r="8" />
        <circle cx="78" cy="122" r="8" />
        <rect x="100" y="114" width="28" height="16" rx="2" />
        <circle className="art-pulse" cx="116" cy="40" r="3" fill="#00D5D9" stroke="none" />
      </g>
      {/* Conducción */}
      <path className="art-flow" d="M280 235 V170" stroke="#00D5D9" strokeWidth="2" strokeDasharray="5 4" />
    </svg>
  );
}
