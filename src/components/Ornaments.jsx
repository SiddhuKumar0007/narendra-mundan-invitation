import React from 'react';

/**
 * Traditional Lord Ganesha emblem inside an auspicious mandala halo.
 */
export function GaneshEmblem({ size = 76, variant = 'maroon', className = '' }) {
  const isGold = variant === 'gold';
  const figureColor = isGold ? '#ffe7a3' : '#8c1125';
  const ringColor = isGold ? '#f3cb6b' : '#c9922e';
  const innerRingColor = isGold ? 'rgba(255, 235, 175, 0.6)' : '#8c1125';
  const crownColor = isGold ? '#f6d57a' : '#c9922e';
  const tilakColor = isGold ? '#6b0c1e' : '#ffe49c';
  const bgFill = isGold ? 'rgba(246, 213, 122, 0.14)' : 'rgba(201, 146, 46, 0.14)';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-label="श्री गणेश जी"
      className={className}
    >
      <circle cx="50" cy="50" r="44" fill={bgFill} stroke={ringColor} strokeWidth="1.8" />
      <circle
        cx="50"
        cy="50"
        r="38"
        stroke={innerRingColor}
        strokeWidth="1"
        strokeDasharray="2.5 3.5"
      />
      {/* Stylized Ganesha figure */}
      <path
        d="M50 22 C58 22, 63 27, 63 34 C63 38, 60 41, 57 42 C65 43, 73 49, 73 58 C73 65, 67 70, 60 70 C56 70, 54 67, 54 63 C54 59, 57 57, 57 54 C57 50, 54 48, 50 48 C46 48, 44 51, 44 55 C44 60, 48 65, 52 69 C55 72, 56 77, 52 79 C48 81, 42 78, 39 72 C35 65, 35 55, 39 47 C34 45, 29 41, 29 35 C29 28, 37 22, 50 22 Z"
        fill={figureColor}
      />
      {/* Mukut / Crown */}
      <path d="M40 25 L50 13 L60 25 Z" fill={crownColor} />
      <circle cx="50" cy="11.5" r="2.2" fill={crownColor} />
      {/* Ears */}
      <path
        d="M35 34 C24 32, 22 46, 32 49"
        stroke={figureColor}
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M65 34 C76 32, 78 46, 68 49"
        stroke={figureColor}
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
      />
      {/* Traditional U-Tilak & Bindi */}
      <path
        d="M46.5 27.5 C46.5 32.5, 53.5 32.5, 53.5 27.5"
        stroke={tilakColor}
        strokeWidth="1.8"
        strokeLinecap="round"
        fill="none"
      />
      <circle cx="50" cy="28.5" r="1.4" fill={tilakColor} />
    </svg>
  );
}

/**
 * Auspicious Swastik symbol
 */
export function SwastikSymbol({ size = 18, color = '#b31b2c', dotColor = '#c9922e' }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3V21M3 12H21M12 3H19M21 12V19M12 21H5M3 12V5"
        stroke={color}
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="7.5" cy="7.5" r="1.35" fill={dotColor} />
      <circle cx="16.5" cy="7.5" r="1.35" fill={dotColor} />
      <circle cx="7.5" cy="16.5" r="1.35" fill={dotColor} />
      <circle cx="16.5" cy="16.5" r="1.35" fill={dotColor} />
    </svg>
  );
}

/**
 * Intricate corner ornament for royal frames
 */
export function CornerOrnament({ position = 'tl', darkBg = false }) {
  const strokeMain = darkBg ? '#f2cb72' : '#c9922e';
  const strokeDash = darkBg ? 'rgba(255, 232, 165, 0.55)' : '#8c1125';
  const accentDot = darkBg ? '#ffe8a8' : '#8c1125';

  const posStyles = {
    tl: { top: '8px', left: '8px', transform: 'none' },
    tr: { top: '8px', right: '8px', transform: 'scaleX(-1)' },
    bl: { bottom: '8px', left: '8px', transform: 'scaleY(-1)' },
    br: { bottom: '8px', right: '8px', transform: 'scale(-1, -1)' },
  };

  return (
    <svg
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      style={{
        position: 'absolute',
        width: 'clamp(42px, 8vw, 68px)',
        height: 'clamp(42px, 8vw, 68px)',
        pointerEvents: 'none',
        zIndex: 2,
        ...posStyles[position],
      }}
    >
      <path d="M8 92 C8 42, 42 8, 92 8" stroke={strokeMain} strokeWidth="2.5" />
      <path
        d="M16 92 C16 50, 50 16, 92 16"
        stroke={strokeDash}
        strokeWidth="1.4"
        strokeDasharray="3 3"
      />
      <path
        d="M12 12 C28 12, 34 22, 24 32 C16 40, 12 30, 12 12 Z"
        fill={strokeMain}
        opacity="0.88"
      />
      <circle cx="18" cy="18" r="4.6" fill={accentDot} />
      <circle cx="38" cy="14" r="2.8" fill={strokeMain} />
      <circle cx="14" cy="38" r="2.8" fill={strokeMain} />
    </svg>
  );
}

/**
 * Mango leaf & marigold garland (Toran)
 */
export function MarigoldToran({ className = '' }) {
  return (
    <div
      className={`toran-sway ${className}`}
      style={{
        width: '100%',
        display: 'flex',
        justifyContent: 'center',
        pointerEvents: 'none',
      }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 680 46"
        fill="none"
        style={{ width: 'min(94%, 640px)', height: 'auto' }}
      >
        <path
          d="M20 2 Q105 34 190 2 Q275 34 360 2 Q445 34 530 2 Q600 28 660 2"
          stroke="#2d6a2e"
          strokeWidth="3"
          fill="none"
        />
        {/* Mango Leaves */}
        <ellipse cx="65" cy="13" rx="6" ry="12" transform="rotate(-15 65 13)" fill="#3b7a38" />
        <ellipse cx="145" cy="13" rx="6" ry="12" transform="rotate(15 145 13)" fill="#2e6b2b" />
        <ellipse cx="235" cy="13" rx="6" ry="12" transform="rotate(-15 235 13)" fill="#3b7a38" />
        <ellipse cx="315" cy="13" rx="6" ry="12" transform="rotate(15 315 13)" fill="#2e6b2b" />
        <ellipse cx="405" cy="13" rx="6" ry="12" transform="rotate(-15 405 13)" fill="#3b7a38" />
        <ellipse cx="485" cy="13" rx="6" ry="12" transform="rotate(15 485 13)" fill="#2e6b2b" />
        <ellipse cx="570" cy="12" rx="6" ry="12" transform="rotate(-15 570 12)" fill="#3b7a38" />
        <ellipse cx="625" cy="11" rx="6" ry="11" transform="rotate(15 625 11)" fill="#2e6b2b" />
        {/* Marigolds */}
        {[105, 275, 445].map((cx) => (
          <g key={cx}>
            <circle cx={cx} cy="19" r="10.5" fill="#f39c12" />
            <circle cx={cx} cy="19" r="5.5" fill="#d35400" />
            <circle cx={cx} cy="19" r="2.2" fill="#ffe082" />
          </g>
        ))}
        <circle cx="600" cy="16" r="9" fill="#f39c12" />
        <circle cx="600" cy="16" r="4.5" fill="#d35400" />
        {/* Golden Kalash Beads */}
        <circle cx="190" cy="8" r="6.5" fill="#c9922e" />
        <circle cx="360" cy="8" r="6.5" fill="#c9922e" />
        <circle cx="530" cy="8" r="6.5" fill="#c9922e" />
      </svg>
    </div>
  );
}

/**
 * Ornamental floral / star divider
 */
export function FloralDivider({ darkBg = false, width = '80%' }) {
  const lineGrad = darkBg
    ? 'linear-gradient(90deg, transparent, rgba(246,213,122,0.8), transparent)'
    : 'linear-gradient(90deg, transparent, #c9922e, transparent)';
  const starColor = darkBg ? '#f6d57a' : '#c9922e';

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '12px',
        width,
        margin: '0 auto',
      }}
      aria-hidden="true"
    >
      <div style={{ flex: 1, height: '1.5px', background: lineGrad }} />
      <svg width="22" height="22" viewBox="0 0 24 24" fill={starColor}>
        <path d="M12 2 L14.8 9.2 L22 12 L14.8 14.8 L12 22 L9.2 14.8 L2 12 L9.2 9.2 Z" />
      </svg>
      <div style={{ flex: 1, height: '1.5px', background: lineGrad }} />
    </div>
  );
}

/**
 * Subtle rotating Mandala backdrop
 */
export function MandalaWatermark({ size = 460, opacity = 0.08 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 200 200"
      fill="none"
      aria-hidden="true"
      style={{
        position: 'absolute',
        top: '50%',
        left: '50%',
        transform: 'translate(-50%, -50%)',
        opacity,
        pointerEvents: 'none',
        maxWidth: '92vw',
        maxHeight: '92vw',
      }}
    >
      <g stroke="#f6d57a" strokeWidth="0.9">
        <circle cx="100" cy="100" r="94" strokeDasharray="4 4" />
        <circle cx="100" cy="100" r="78" />
        <circle cx="100" cy="100" r="56" strokeDasharray="3 3" />
        <circle cx="100" cy="100" r="32" />
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = i * 30;
          return (
            <g key={i} transform={`rotate(${angle} 100 100)`}>
              <path d="M100 6 C112 26, 112 42, 100 58 C88 42, 88 26, 100 6 Z" />
              <path d="M100 64 C106 76, 106 86, 100 94 C94 86, 94 76, 100 64 Z" />
            </g>
          );
        })}
      </g>
    </svg>
  );
}
