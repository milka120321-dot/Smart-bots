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
      <img
        src="/app-icon-192.png"
        width={size}
        height={size}
        alt={withWordmark ? '' : 'VGarage'}
        style={{ borderRadius: Math.max(8, Math.round(size * 0.22)), display: 'block' }}
      />
      {withWordmark && (
        <span className="brand" style={{ fontSize: size > 30 ? '1.35rem' : '1.05rem' }}>
          <span>V</span>
          <span className="brand-g">G</span>arage
        </span>
      )}
    </div>
  );
}
