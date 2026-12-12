import type { ProjectItem, ProductItem } from '../../data/studioContent';

interface MonitorMockupProps {
  variant: ProjectItem['mockupVariant'];
  title: string;
}

export function MonitorMockup({ variant, title }: MonitorMockupProps) {
  return (
    <div className="transition-transform duration-200 ease-out group-hover:-translate-y-1">
      <div className="rounded-[12px] border-[3px] border-[#8B8F87] bg-[#1E2A24] p-2.5 studio-shadow">
        {/* 16:10 monitor screen */}
        <div className="aspect-[16/10] w-full rounded-[6px] overflow-hidden bg-[#F6F1E7] relative">
          {variant === 'travel-planner' && (
            <img
              src="/assets/aistudio/image_cae8a4d2.png"
              alt={`${title} interactive Queenstown map and day filter interface`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top block bg-[#F6F1E7]"
            />
          )}

          {variant === 'finance-manager' && (
            <img
              src="/assets/aistudio/image_58463ad1.png"
              alt={`${title} cashflow overview with BDT and USD currency toggle, monthly bar chart, and category breakdown`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-top block bg-[#F6F1E7]"
            />
          )}

          {(variant === 'coffee-shop' || variant === 'ecommerce' || variant === 'technova') && (
            <svg viewBox="0 0 640 400" className="w-full h-full block" role="img" aria-label={`${title} interface preview`}>
              <rect width="640" height="400" fill="#EDE6D8" />
              <rect width="640" height="40" fill="#1E2A24" />
              <rect x="28" y="14" width="110" height="12" rx="3" fill="#F6F1E7" />
              <rect x="40" y="72" width="240" height="20" rx="4" fill="#1E2A24" />
              <rect x="40" y="106" width="300" height="12" rx="3" fill="#5A5E57" />
              <rect x="40" y="128" width="220" height="12" rx="3" fill="#5A5E57" />
              <rect x="40" y="164" width="128" height="36" rx="18" fill={variant === 'coffee-shop' ? '#7D6226' : variant === 'ecommerce' ? '#4A6652' : '#1E2A24'} />
              <rect x="384" y="68" width="216" height="148" rx="8" fill={variant === 'coffee-shop' ? '#B89B5E' : variant === 'ecommerce' ? '#8AA08B' : '#8B8F87'} fillOpacity="0.45" />
              <rect x="40" y="242" width="176" height="122" rx="8" fill="#F6F1E7" />
              <rect x="232" y="242" width="176" height="122" rx="8" fill="#F6F1E7" />
              <rect x="424" y="242" width="176" height="122" rx="8" fill="#F6F1E7" />
            </svg>
          )}
        </div>
      </div>
      {/* Monitor stand */}
      <div className="mx-auto w-14 h-3 bg-[#8B8F87]" />
      <div className="mx-auto w-28 h-1.5 rounded-full bg-[#8B8F87]" />
    </div>
  );
}

interface BookMockupProps {
  variant: ProductItem['coverVariant'];
  title: string;
  coverImage?: string;
  coverAlt?: string;
  compact?: boolean;
}

export function BookMockup({
  variant,
  title,
  coverImage,
  coverAlt,
  compact = false,
}: BookMockupProps) {
  if (coverImage) {
    return (
      <div className="relative aspect-video w-full rounded-[8px] overflow-hidden studio-shadow bg-[#F6F1E7] border border-[#8B8F87]/20 transition-transform duration-200 group-hover:-translate-y-1">
        <img
          src={coverImage}
          alt={coverAlt ?? `${title} cover`}
          referrerPolicy="no-referrer"
          className="w-full h-full object-contain block"
        />
      </div>
    );
  }

  const palette = {
    ramadan: { bg: '#8AA08B', accent: '#1E2A24', text: '#F6F1E7', label: 'DIGITAL PLANNER', sub: 'Worship · Prayers · Reflection' },
    adhd: { bg: '#1E2A24', accent: '#B89B5E', text: '#F6F1E7', label: '30-PAGE TOOLKIT', sub: 'Practical · Calm · Reset' },
    claude: { bg: '#EDE6D8', accent: '#4A6652', text: '#1E2A24', label: '4-TIER FRAMEWORK', sub: 'Structured AI Workflows' },
    kdp: { bg: '#8B8F87', accent: '#1E2A24', text: '#F6F1E7', label: 'COMING SOON', sub: 'Paperback & Kindle' },
  }[variant];

  return (
    <div
      className={`relative aspect-[3/4] w-full rounded-[8px] overflow-hidden studio-shadow transition-transform duration-200 group-hover:-translate-y-1 flex flex-col justify-between ${
        compact ? 'p-5' : 'p-6 md:p-7'
      }`}
      style={{ backgroundColor: palette.bg, color: palette.text }}
      role="img"
      aria-label={`${title} cover mockup`}
    >
      {/* Subtle spine edge */}
      <div
        className="absolute inset-y-0 left-0 w-3 opacity-20"
        style={{ backgroundColor: '#131C17' }}
        aria-hidden="true"
      />

      <div className="relative z-10 pl-2">
        <span
          className="type-label block opacity-90"
          style={{ color: variant === 'claude' ? '#4A6652' : '#EDE6D8' }}
        >
          {palette.label}
        </span>
        <div
          className="w-8 h-[1px] mt-3"
          style={{ backgroundColor: palette.accent }}
          aria-hidden="true"
        />
      </div>

      <div className="relative z-10 pl-2 my-auto py-4">
        <p className="font-serif font-semibold text-[22px] leading-[28px] md:text-[24px] md:leading-[30px] text-balance">
          {title}
        </p>
        <p className="type-small mt-3 opacity-85">{palette.sub}</p>
      </div>

      <div className="relative z-10 pl-2 flex items-center justify-between pt-3 border-t border-current/15">
        <span className="type-label opacity-85">Junainah Studio</span>
        <span
          className="w-2.5 h-2.5 rounded-full"
          style={{ backgroundColor: palette.accent }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
