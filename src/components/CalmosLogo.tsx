interface CalmosLogoProps {
  className?: string;
  compact?: boolean;
}

export function CalmosLogo({ className = "", compact = false }: CalmosLogoProps) {
  return (
    <span
      className={`inline-flex items-center select-none ${className}`}
      aria-label="Calmos Pizza"
    >
      <svg
        viewBox="0 0 212 92"
        className={compact ? "h-9 w-auto" : "h-11 w-auto"}
        role="img"
        aria-hidden="true"
      >
        {/* Cartouche blanc bordé vert basilic fidèle au logo Calmos Pizza */}
        <rect
          x="3"
          y="3"
          width="206"
          height="86"
          rx="4"
          fill="#FFFDF9"
          stroke="#2C5134"
          strokeWidth="5"
        />
        {/* Demi-pizza stylisée rouge tomate à droite */}
        <g transform="translate(0, 1)">
          {/* Croûte extérieure en croissant */}
          <path
            d="M 118 22 C 166 19, 198 34, 198 51 C 198 69, 162 82, 92 72 C 148 74, 184 65, 184 51 C 184 37, 156 26, 118 24 Z"
            fill="#B83322"
          />
          {/* Trait de coupe supérieur */}
          <path
            d="M 122 40 L 167 27 L 170 30 L 122 41 Z"
            fill="#B83322"
          />
          {/* Trait de coupe médian horizontal */}
          <path
            d="M 126 49 L 185 47 L 185 51 L 126 50 Z"
            fill="#B83322"
          />
          {/* Trait de coupe inférieur */}
          <path
            d="M 126 55 L 166 69 L 162 72 L 125 56 Z"
            fill="#B83322"
          />
          {/* Garnitures stylisées */}
          <ellipse cx="136" cy="30" rx="6.5" ry="3.2" fill="#B83322" />
          <ellipse cx="158" cy="39" rx="7.5" ry="3.8" fill="#B83322" />
          <ellipse cx="164" cy="57" rx="8.5" ry="4.4" fill="#B83322" />
          <ellipse cx="138" cy="68" rx="9" ry="4.6" fill="#B83322" />
        </g>

        {/* Typographie CALMOS / PIZZA */}
        <text
          x="13"
          y="40"
          fill="#1D1916"
          fontFamily="var(--font-jakarta), system-ui, sans-serif"
          fontWeight="800"
          fontSize="26.5"
          letterSpacing="-0.5"
        >
          CALMOS
        </text>
        <text
          x="39"
          y="70"
          fill="#1D1916"
          fontFamily="var(--font-jakarta), system-ui, sans-serif"
          fontWeight="800"
          fontSize="26.5"
          letterSpacing="0.4"
        >
          PIZZA
        </text>
      </svg>
    </span>
  );
}
