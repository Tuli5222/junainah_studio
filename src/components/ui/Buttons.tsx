import React from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import type { PageRoute } from '../../data/studioContent';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary';
  dark?: boolean;
  children: React.ReactNode;
}

export function StudioButton({
  variant = 'primary',
  dark = false,
  className = '',
  children,
  ...props
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-full h-12 px-6 text-[16px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-200 ease-out cursor-pointer min-h-[44px]';

  const styles =
    variant === 'primary'
      ? dark
        ? 'bg-[#F6F1E7] text-[#1E2A24] hover:bg-[#EDE6D8]'
        : 'bg-[#1E2A24] text-[#F6F1E7] hover:bg-[#4A6652]'
      : dark
        ? 'border border-[#8AA08B]/60 text-[#F6F1E7] hover:bg-[#1E2A24]'
        : 'border border-[#8B8F87] text-[#1E2A24] hover:bg-[#EDE6D8]';

  return (
    <button className={`${base} ${styles} ${className}`} {...props}>
      {children}
    </button>
  );
}

interface EditorialLinkProps {
  onClick?: () => void;
  href?: string;
  target?: string;
  rel?: string;
  dark?: boolean;
  children: React.ReactNode;
  className?: string;
}

export function EditorialLink({
  onClick,
  href,
  target,
  rel,
  dark = false,
  children,
  className = '',
}: EditorialLinkProps) {
  const colorClass = dark
    ? 'text-[#8AA08B] hover:text-[#F6F1E7]'
    : 'text-[#4A6652] hover:text-[#1E2A24]';

  const content = (
    <>
      <span className="underline underline-offset-4 decoration-[#B89B5E]">{children}</span>
      <ArrowRight
        className="w-4 h-4 transition-transform duration-200 ease-out group-hover:translate-x-1 shrink-0"
        aria-hidden="true"
      />
    </>
  );

  const isSafeHref = (url: string): boolean => {
    if (url.startsWith('/')) return true;
    try {
      const parsed = new URL(url);
      return parsed.protocol === 'https:' || parsed.protocol === 'http:' || parsed.protocol === 'mailto:';
    } catch {
      return false;
    }
  };

  if (href && isSafeHref(href)) {
    return (
      <a
        href={href}
        target={target}
        rel={target === '_blank' ? rel ?? 'noopener noreferrer' : rel}
        onClick={onClick}
        className={`group inline-flex items-center gap-2 text-[16px] font-medium whitespace-nowrap transition-colors duration-200 ${colorClass} ${className}`}
      >
        {content}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={onClick}
      className={`group inline-flex items-center gap-2 text-[16px] font-medium whitespace-nowrap transition-colors duration-200 cursor-pointer ${colorClass} ${className}`}
    >
      {content}
    </button>
  );
}

interface StatusTagProps {
  status: 'Live' | 'In progress' | 'Practice project' | 'Product' | 'Available' | 'Coming soon';
}

export function StatusTag({ status }: StatusTagProps) {
  const palette: Record<StatusTagProps['status'], string> = {
    Live: 'text-[#4A6652] bg-[#8AA08B]/20',
    'In progress': 'text-[#7D6226] bg-[#B89B5E]/20',
    'Practice project': 'text-[#5A5E57] bg-[#8B8F87]/20',
    Product: 'text-[#4A6652] bg-[#8AA08B]/20',
    Available: 'text-[#4A6652] bg-[#8AA08B]/20',
    'Coming soon': 'text-[#5A5E57] bg-[#8B8F87]/20',
  };

  return (
    <span
      className={`inline-block rounded-full px-3 py-1 type-label whitespace-nowrap shrink-0 ${palette[status]}`}
    >
      {status}
    </span>
  );
}

interface HeaderBandProps {
  plaque?: string;
  title: string;
  subtitle: string;
  stripeColor?: string;
}

export function HeaderBand({ plaque, title, subtitle, stripeColor = '#B89B5E' }: HeaderBandProps) {
  return (
    <section className="bg-[#131C17] text-[#F6F1E7] relative">
      <div className="max-w-[1200px] mx-auto px-5 md:px-8 lg:px-12 py-16 md:py-24">
        {plaque && (
          <div className="inline-block rounded-[6px] bg-[#1E2A24] border border-[#B89B5E]/35 px-3.5 py-1.5 mb-6">
            <span className="type-label text-[#B89B5E]">{plaque}</span>
          </div>
        )}
        <h1 className="type-h1 text-[#F6F1E7] max-w-3xl">{title}</h1>
        <p className="type-body-lg text-[#EDE6D8] mt-5 max-w-2xl">{subtitle}</p>
      </div>
      <div className="h-[3px] w-full" style={{ backgroundColor: stripeColor }} aria-hidden="true" />
    </section>
  );
}

interface BackToDoorsButtonProps {
  onNavigate: (route: PageRoute) => void;
}

export function BackToDoorsButton({ onNavigate }: BackToDoorsButtonProps) {
  return (
    <div className="fixed bottom-5 left-5 z-30">
      <button
        type="button"
        onClick={() => onNavigate('/')}
        className="inline-flex items-center gap-2 rounded-full bg-[#131C17] text-[#F6F1E7] border border-[#B89B5E]/40 px-4 h-11 text-[14px] font-medium studio-shadow hover:bg-[#1E2A24] transition-colors cursor-pointer whitespace-nowrap"
      >
        <ArrowLeft className="w-4 h-4 text-[#B89B5E]" aria-hidden="true" />
        <span>Back to the doors</span>
      </button>
    </div>
  );
}
