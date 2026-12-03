import type { CSSProperties } from 'react';

type LogoProps = {
  size?: number;
  withWordmark?: boolean;
  className?: string;
  style?: CSSProperties;
};

export function Logo({ size = 28, withWordmark = true, className, style }: LogoProps) {
  return (
    <div className={className} style={{ display: 'inline-flex', alignItems: 'center', gap: 10, ...style }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden={withWordmark}
        role={withWordmark ? 'presentation' : 'img'}
        aria-label={withWordmark ? undefined : 'VGarage'}
      >
        <rect width="64" height="64" rx="16" fill="#12161F" />
        <rect
          x="1.5"
          y="1.5"
          width="61"
          height="61"
          rx="14.5"
          stroke="rgba(255,255,255,0.12)"
          strokeWidth="1.5"
        />
        {/* V = приставка */}
        <path
          d="M10 16 L20 48 L30 16"
          stroke="#F5A623"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* G = главная буква Garage */}
        <path
          d="M48 22.5 A14 14 0 1 0 48 41.5"
          stroke="#F4F6F8"
          strokeWidth="5.5"
          strokeLinecap="round"
        />
        <path d="M48 32 H38" stroke="#7EB8DA" strokeWidth="5.5" strokeLinecap="round" />
      </svg>
      {withWordmark && (
        <span className="brand" style={{ fontSize: size > 30 ? '1.35rem' : '1.05rem' }}>
          <span>V</span>
          <span className="brand-g">G</span>arage
        </span>
      )}
    </div>
  );
}
