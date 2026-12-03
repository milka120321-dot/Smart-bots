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
        <path
          d="M46 18.5 A18 18 0 1 0 46 45.5"
          stroke="#F4F6F8"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path d="M46 32 H34" stroke="#F4F6F8" strokeWidth="5" strokeLinecap="round" />
        <path
          d="M8 14 L18 50 L28 14"
          stroke="#F5A623"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path d="M30 40 L34 28 L44 28 L48 40" fill="#1B2130" />
        <path d="M33 39 L36 29.5" stroke="#7EB8DA" strokeWidth="1.4" strokeLinecap="round" />
        <path d="M45 39 L42 29.5" stroke="#7EB8DA" strokeWidth="1.4" strokeLinecap="round" />
        <path
          d="M38 30.5 V37.5"
          stroke="#F5A623"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeDasharray="2.2 1.8"
        />
        <rect x="35.2" y="34.2" width="5.6" height="2.4" rx="0.7" fill="#F4F6F8" />
        <circle cx="36.5" cy="37" r="0.85" fill="#7EB8DA" />
        <circle cx="39.5" cy="37" r="0.85" fill="#7EB8DA" />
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
