import React, { useId } from 'react';

const GARLAND_SEGMENTS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

const BULB_PALETTE = [
  { color: '#F59E0B', glow: 'rgba(245, 158, 11, 0.55)', delayClass: '' },
  { color: '#16A34A', glow: 'rgba(22, 163, 74, 0.5)', delayClass: 'winter-bulb-delay-1' },
  { color: '#E53935', glow: 'rgba(229, 57, 53, 0.52)', delayClass: 'winter-bulb-delay-2' },
  { color: '#3898EC', glow: 'rgba(56, 152, 236, 0.55)', delayClass: 'winter-bulb-delay-3' },
];

/**
 * Minimalist hanging fairy lights garland rendered right below the fixed Header.
 * Crisp wire and vibrant warm-amber, pine-green, cranberry-red, and glacier-blue bulbs
 * designed to read clearly over both light white sections and deep navy banners.
 */
export function HolidayLightsGarland() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute top-full left-0 right-0 flex overflow-hidden select-none"
    >
      {GARLAND_SEGMENTS.map((seg) => (
        <svg
          key={seg}
          width="180"
          height="24"
          viewBox="0 0 180 24"
          fill="none"
          className="shrink-0"
        >
          <path
            d="M0 1 Q 22.5 15, 45 2 Q 67.5 16, 90 2 Q 112.5 15, 135 2 Q 157.5 16, 180 1"
            stroke="var(--winter-wire-stroke)"
            strokeWidth="1.3"
            fill="none"
          />

          {[22.5, 67.5, 112.5, 157.5].map((cx, idx) => {
            const bulb = BULB_PALETTE[(seg + idx) % BULB_PALETTE.length];
            const cy = idx % 2 === 0 ? 12.2 : 13.2;
            return (
              <g key={cx} className={`winter-bulb ${bulb.delayClass}`}>
                <rect
                  x={cx - 1.4}
                  y={cy - 5}
                  width="2.8"
                  height="2.8"
                  rx="0.7"
                  fill="#082F52"
                  opacity="0.9"
                />
                <circle cx={cx} cy={cy} r="7" fill={bulb.glow} opacity="0.42" />
                <ellipse cx={cx} cy={cy} rx="2.5" ry="3.4" fill={bulb.color} />
                <ellipse cx={cx - 0.6} cy={cy - 1} rx="0.7" ry="1.1" fill="#FFFFFF" opacity="0.65" />
              </g>
            );
          })}
        </svg>
      ))}
    </div>
  );
}

/**
 * Organic settled snow drift cap with cool glacier-blue shading
 * so it reads cleanly on both white light-theme surfaces and deep navy banners.
 */
export function SnowCap({
  className = '',
  variant = 'pill',
  tone = 'default',
}: {
  className?: string;
  variant?: 'pill' | 'banner' | 'card';
  tone?: 'default' | 'light';
}) {
  const gradId = useId();
  const isLight = tone === 'light';
  const fill = isLight ? `url(#${gradId})` : 'var(--winter-snow-fill)';
  const stroke = isLight ? 'rgba(72, 142, 212, 0.9)' : 'var(--winter-snow-shade)';
  const shadow = isLight
    ? 'drop-shadow(0 3px 5px rgba(20, 88, 158, 0.28))'
    : 'var(--winter-snow-shadow)';

  const renderGradientDefs = () =>
    isLight ? (
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="55%" stopColor="#DCEEFF" />
          <stop offset="100%" stopColor="#A9D4FA" />
        </linearGradient>
      </defs>
    ) : null;

  if (variant === 'banner') {
    return (
      <span
        aria-hidden="true"
        className={`pointer-events-none block select-none overflow-visible ${className}`}
        style={{ filter: shadow }}
      >
        <svg
          viewBox="0 0 1200 18"
          preserveAspectRatio="none"
          fill="none"
          className="block h-full w-full"
        >
          {renderGradientDefs()}
          <path
            d="M0 0 H1200 V5 C1130 11, 1065 3, 990 8 C915 13, 855 4, 770 9 C685 14, 610 4, 520 8 C435 12, 370 3, 285 9 C205 14, 130 4, 60 8 C28 10, 12 6, 0 5 Z"
            fill={fill}
          />
          <path
            d="M0 5 C12 6, 28 10, 60 8 C130 4, 205 14, 285 9 C370 3, 435 12, 520 8 C610 4, 685 14, 770 9 C855 4, 915 13, 990 8 C1065 3, 1130 11, 1200 5"
            stroke={stroke}
            strokeWidth="1.5"
          />
        </svg>
      </span>
    );
  }

  if (variant === 'card') {
    return (
      <span
        aria-hidden="true"
        className={`pointer-events-none block select-none overflow-visible ${className}`}
        style={{ filter: shadow }}
      >
        <svg
          viewBox="0 0 320 16"
          preserveAspectRatio="none"
          fill="none"
          className="block h-full w-full"
        >
          {renderGradientDefs()}
          <path
            d="M6 12 C28 3, 56 4, 84 8 C114 12, 138 2, 174 6 C210 10, 240 2, 274 7 C294 10, 306 11, 314 12 C308 13, 294 14, 274 12 C240 8, 210 15, 174 11 C138 8, 114 15, 84 12 C56 9, 28 11, 6 12 Z"
            fill={fill}
          />
          <path
            d="M6 12 C28 3, 56 4, 84 8 C114 12, 138 2, 174 6 C210 10, 240 2, 274 7 C294 10, 306 11, 314 12"
            stroke={stroke}
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </svg>
      </span>
    );
  }

  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none block select-none overflow-visible ${className}`}
      style={{ filter: shadow }}
    >
      <svg
        viewBox="0 0 220 16"
        preserveAspectRatio="none"
        fill="none"
        className="block h-full w-full"
      >
        {renderGradientDefs()}
        <path
          d="M4 13 C18 4, 42 3, 66 8 C86 12, 108 2, 136 6 C162 10, 184 3, 204 8 C210 10, 214 12, 216 13 C206 14, 190 12, 168 12 C142 12, 122 14, 96 12 C68 10, 42 13, 18 13 Z"
          fill={fill}
        />
        <path
          d="M4 13 C18 4, 42 3, 66 8 C86 12, 108 2, 136 6 C162 10, 184 3, 204 8 C210 10, 214 12, 216 13"
          stroke={stroke}
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        <circle cx="34" cy="4.2" r="1.3" fill={stroke} opacity="0.8" />
        <circle cx="152" cy="3.2" r="1.2" fill={stroke} opacity="0.75" />
      </svg>
    </span>
  );
}

/**
 * Minimalist snow-dusted Christmas pine tree icon for banners, light sections & footer horizons.
 */
export function MinimalPineTree({
  size = 24,
  withStar = false,
  className = '',
}: {
  size?: number;
  withStar?: boolean;
  className?: string;
}) {
  return (
    <svg
      width={size}
      height={size * 1.25}
      viewBox="0 0 24 30"
      fill="none"
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    >
      {withStar && (
        <path
          d="M12 1.2 L12.7 3.1 L14.7 3.1 L13.1 4.2 L13.7 6.1 L12 4.9 L10.3 6.1 L10.9 4.2 L9.3 3.1 L11.3 3.1 Z"
          fill="#F59E0B"
        />
      )}
      <path d="M12 5.5 L17.5 13 H6.5 Z" fill="var(--winter-pine-fill)" />
      <path d="M12 10.5 L19.5 19.5 H4.5 Z" fill="var(--winter-pine-deep)" />
      <path d="M12 16 L21 25.5 H3 Z" fill="var(--winter-pine-fill)" />
      <path
        d="M12 5.5 L14.4 9 C13.2 8.5, 11.4 9.5, 9.6 9 Z"
        fill="#EAF4FF"
        opacity="0.96"
      />
      <path
        d="M8 15.2 C9.5 14.5, 11 15.5, 12.2 14.8 C13.5 15.6, 15 14.6, 16.2 15.2"
        stroke="#EAF4FF"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.88"
      />
      <circle cx="11" cy="17.5" r="0.95" fill="#F59E0B" opacity="0.95" />
      <circle cx="14.2" cy="21.5" r="0.95" fill="#E53935" opacity="0.95" />
      <circle cx="9.2" cy="22.8" r="0.9" fill="#93C5FD" opacity="0.95" />
      <rect x="10.7" y="25.5" width="2.6" height="3.2" rx="0.5" fill="#704421" opacity="0.88" />
    </svg>
  );
}
