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
        <rect x="1.5" y="1.5" width="61" height="61" rx="14.5" stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" />
        <path
          d="M18 18 L32 50 L46 18"
          stroke="#F5A623"
          strokeWidth="7"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <rect x="14" y="26" width="36" height="8" rx="2.5" fill="#7EB8DA" />
        <path
          d="M20 30 H26 M30 30 H36 M40 30 H46"
          stroke="#12161F"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      {withWordmark && (
        <span className="brand" style={{ fontSize: size > 30 ? '1.35rem' : '1.05rem' }}>
          V<span>Garage</span>
        </span>
      )}
    </div>
  );
}
