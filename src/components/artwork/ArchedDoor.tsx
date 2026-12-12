interface ArchedDoorProps {
  plaque: string;
  color: string;
  frameColor: string;
  panelColor: string;
  ajar?: boolean;
  className?: string;
}

export function ArchedDoor({
  plaque,
  color,
  frameColor,
  panelColor,
  ajar = false,
  className = '',
}: ArchedDoorProps) {
  const lightGradId = `door-light-${plaque.replace(/[^a-zA-Z0-9]/g, '')}`;

  return (
    <div className={`door-stage relative w-full ${ajar ? 'door-ajar' : ''} ${className}`}>
      <svg
        viewBox="0 0 600 1000"
        className="w-full h-auto block overflow-visible"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={lightGradId} x1="0" y1="1" x2="0" y2="0">
            <stop offset="0%" stopColor="#B89B5E" stopOpacity="0.6" />
            <stop offset="100%" stopColor="#B89B5E" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Layer 1: Outer arch frame (540x920 centered at 30,40, top radius 270) */}
        <path
          id="frame"
          d="M 30 960 L 30 310 A 270 270 0 0 1 570 310 L 570 960 Z"
          fill={frameColor}
        />

        {/* Layer 2: Warm muted-gold light behind the door, revealed on hover or ajar */}
        <path
          id="light"
          d="M 40 960 L 40 320 A 260 260 0 0 1 560 320 L 560 960 Z"
          fill={`url(#${lightGradId})`}
          className={`transition-opacity duration-300 ${
            ajar ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100'
          }`}
        />

        {/* Layer 3-6 grouped as hinged door leaf */}
        <g id="door" className="door-leaf">
          {/* Door body (520x900 centered at 40,60, top radius 260) */}
          <path
            d="M 40 960 L 40 320 A 260 260 0 0 1 560 320 L 560 960 Z"
            fill={color}
          />

          {/* Inner panel (440x820 centered at 80,100, top radius 220, 6% darker) */}
          <path
            id="panel"
            d="M 80 920 L 80 320 A 220 220 0 0 1 520 320 L 520 920 Z"
            fill={panelColor}
          />

          {/* Forest charcoal plaque centered at 35% of door height (y ≈ 350) */}
          <g id="plaque">
            <rect
              x="166"
              y="324"
              width="268"
              height="58"
              rx="8"
              fill="#1E2A24"
              className="transition-colors duration-300 group-hover:fill-[#131C17]"
            />
            <text
              x="300"
              y="360"
              textAnchor="middle"
              fill="#B89B5E"
              fontFamily="IBM Plex Mono, monospace"
              fontWeight="500"
              fontSize="21"
              letterSpacing="1.8"
            >
              {plaque}
            </text>
          </g>

          {/* Handle at 60% door height on right side (x ≈ 484, y ≈ 596) */}
          <g id="handle" className="door-handle-anchor">
            <circle cx="484" cy="596" r="18" fill="#1E2A24" />
            <rect x="444" y="591" width="48" height="10" rx="5" fill="#1E2A24" />
            <circle cx="484" cy="596" r="6" fill="#B89B5E" />
          </g>
        </g>
      </svg>
    </div>
  );
}
