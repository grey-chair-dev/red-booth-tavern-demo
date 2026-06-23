import React from 'react';
import { SITE } from '../site';

interface LogoProps {
  size?: 'sm' | 'lg';
  markOnly?: boolean;
  className?: string;
}

const BoothMark: React.FC<{ size: 'sm' | 'lg'; className?: string }> = ({ size, className = '' }) => {
  const heights = { sm: 'h-12', lg: 'h-[4.75rem]' };

  return (
    <img
      src="/red-booth.png?v=3"
      alt=""
      aria-hidden="true"
      className={`${heights[size]} w-auto object-contain shrink-0 bg-transparent ${className}`}
    />
  );
};

const Wordmark: React.FC<{ size: 'sm' | 'lg' }> = ({ size }) => {
  const isLg = size === 'lg';

  return (
    <div className="flex flex-col leading-none text-left min-w-0">
      <span
        className="text-navy whitespace-nowrap"
        style={{
          fontFamily: '"Playfair Display", Georgia, serif',
          fontSize: isLg ? '1.5rem' : '1.2rem',
          fontWeight: 700,
          letterSpacing: '-0.01em',
          lineHeight: 1.1,
        }}
      >
        The Red Booth
      </span>

      <div className={`flex items-center gap-1.5 ${isLg ? 'mt-1.5' : 'mt-1'}`}>
        <span className={`h-px bg-sand ${isLg ? 'w-4' : 'w-2.5'}`} />
        <span
          className="text-sand whitespace-nowrap uppercase"
          style={{
            fontFamily: 'Inter, sans-serif',
            fontSize: isLg ? '0.58rem' : '0.48rem',
            fontWeight: 700,
            letterSpacing: '0.22em',
          }}
        >
          Tavern &amp; Kitchen
        </span>
        <span className="h-px bg-sand flex-1 max-w-6" />
      </div>
    </div>
  );
};

const Logo: React.FC<LogoProps> = ({ size = 'sm', markOnly = false, className = '' }) => {
  if (markOnly) {
    return <BoothMark size={size} className={className} />;
  }

  return (
    <div
      className={`flex items-center gap-2 ${className}`}
      role="img"
      aria-label={SITE.name}
    >
      <BoothMark size={size} />
      <Wordmark size={size} />
    </div>
  );
};

export default Logo;
