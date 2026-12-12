interface MonogramProps {
  dark?: boolean;
  showWordmark?: boolean;
  className?: string;
}

export function Monogram({ dark = false, showWordmark = true, className = '' }: MonogramProps) {
  const strokeColor = dark ? '#F6F1E7' : '#1E2A24';
  const fillBg = dark ? '#1E2A24' : '#EDE6D8';
  const borderCol = dark ? '#B89B5E' : '#8B8F87';
  const textColor = dark ? 'text-[#F6F1E7]' : 'text-[#1E2A24]';

  return (
    <span className={`inline-flex items-center gap-3 whitespace-nowrap shrink-0 ${className}`}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect
          x="1"
          y="1"
          width="30"
          height="30"
          rx="6"
          fill={fillBg}
          stroke={borderCol}
          strokeWidth="1.2"
        />
        <path
          d="M18.5 8.5V19.5C18.5 22.1 16.7 23.8 14.1 23.8C12.3 23.8 11.1 23 10.5 21.9"
          stroke={strokeColor}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle cx="18.5" cy="6.5" r="1.3" fill="#B89B5E" />
      </svg>
      {showWordmark && (
        <span className={`font-serif font-semibold text-[19px] tracking-[-0.01em] ${textColor}`}>
          Junainah Studio
        </span>
      )}
    </span>
  );
}
