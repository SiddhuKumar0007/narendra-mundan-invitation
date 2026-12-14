import React from 'react';
import { motion } from 'framer-motion';
import { GaneshEmblem } from './Ornaments';

const PETAL_CONFIG = [
  { left: '6%', duration: '11.5s', delay: '0s', drift: '36px', spin: '240deg', size: 15, hue: 'rose' },
  { left: '16%', duration: '13.5s', delay: '2.1s', drift: '-28px', spin: '-210deg', size: 13, hue: 'marigold' },
  { left: '28%', duration: '10.8s', delay: '4.5s', drift: '44px', spin: '290deg', size: 16, hue: 'rose' },
  { left: '42%', duration: '14.2s', delay: '1.2s', drift: '-34px', spin: '190deg', size: 14, hue: 'marigold' },
  { left: '56%', duration: '12.0s', delay: '3.4s', drift: '28px', spin: '-260deg', size: 15, hue: 'rose' },
  { left: '69%', duration: '11.2s', delay: '5.6s', drift: '-40px', spin: '230deg', size: 13, hue: 'marigold' },
  { left: '81%', duration: '13.0s', delay: '0.8s', drift: '32px', spin: '-240deg', size: 16, hue: 'rose' },
  { left: '92%', duration: '12.6s', delay: '2.8s', drift: '-24px', spin: '270deg', size: 14, hue: 'marigold' },
];

const SPARKLE_CONFIG = [
  { top: '12%', left: '10%', size: 5, duration: '4.2s', delay: '0.2s', x: '8px', y: '-16px' },
  { top: '22%', left: '84%', size: 6, duration: '5.1s', delay: '1.0s', x: '-10px', y: '-14px' },
  { top: '34%', left: '18%', size: 4, duration: '4.7s', delay: '1.8s', x: '10px', y: '-20px' },
  { top: '44%', left: '90%', size: 5, duration: '3.9s', delay: '0.5s', x: '-8px', y: '-12px' },
  { top: '58%', left: '8%', size: 6, duration: '5.4s', delay: '2.2s', x: '12px', y: '-18px' },
  { top: '68%', left: '78%', size: 4, duration: '4.4s', delay: '1.4s', x: '-10px', y: '-16px' },
  { top: '78%', left: '24%', size: 5, duration: '4.9s', delay: '0.9s', x: '8px', y: '-14px' },
  { top: '86%', left: '66%', size: 6, duration: '5.2s', delay: '2.5s', x: '-6px', y: '-20px' },
  { top: '16%', left: '52%', size: 4, duration: '4.0s', delay: '1.7s', x: '6px', y: '-12px' },
  { top: '74%', left: '48%', size: 5, duration: '4.6s', delay: '0.4s', x: '-8px', y: '-15px' },
];

/**
 * Lightweight floating flower petals and golden sparkles.
 */
export function AmbientParticles({ intensity = 'normal' }) {
  const petals = intensity === 'subtle' ? PETAL_CONFIG.slice(0, 5) : PETAL_CONFIG;
  const sparkles = intensity === 'subtle' ? SPARKLE_CONFIG.slice(0, 6) : SPARKLE_CONFIG;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        pointerEvents: 'none',
        overflow: 'hidden',
        zIndex: 5,
      }}
      aria-hidden="true"
    >
      {petals.map((p, idx) => (
        <div
          key={`petal-${idx}`}
          className="ambient-petal"
          style={{
            left: p.left,
            '--duration': p.duration,
            '--delay': p.delay,
            '--drift-x': p.drift,
            '--spin-deg': p.spin,
          }}
        >
          <svg width={p.size} height={p.size * 1.25} viewBox="0 0 20 25" fill="none">
            <path
              d="M10 1 C16 5, 19 14, 10 24 C1 14, 4 5, 10 1 Z"
              fill={
                p.hue === 'rose'
                  ? 'rgba(218, 68, 96, 0.78)'
                  : 'rgba(245, 166, 35, 0.82)'
              }
            />
            <path
              d="M10 4 C12 9, 12 16, 10 21"
              stroke="rgba(255, 240, 195, 0.45)"
              strokeWidth="1"
              strokeLinecap="round"
            />
          </svg>
        </div>
      ))}

      {sparkles.map((s, idx) => (
        <div
          key={`spark-${idx}`}
          className="golden-sparkle"
          style={{
            top: s.top,
            left: s.left,
            width: `${s.size}px`,
            height: `${s.size}px`,
            '--duration': s.duration,
            '--delay': s.delay,
            '--spark-x': s.x,
            '--spark-y': s.y,
          }}
        />
      ))}
    </div>
  );
}

/**
 * Royal opening preloader screen.
 */
export function RoyalPreloader() {
  return (
    <motion.div
      key="preloader"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.55, ease: 'easeInOut' } }}
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 60,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        background:
          'radial-gradient(circle at 50% 45%, #6b0d20 0%, #3d0510 58%, #260208 100%)',
        padding: '24px',
        textAlign: 'center',
      }}
    >
      <div className="royal-damask-bg" style={{ position: 'absolute', inset: 0, opacity: 0.4 }} />

      <div style={{ position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {/* Rotating golden ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          style={{
            width: '124px',
            height: '124px',
            borderRadius: '9999px',
            border: '1.5px dashed rgba(246, 213, 122, 0.72)',
            boxShadow: '0 0 28px rgba(246, 213, 122, 0.28)',
          }}
        />
        <motion.div
          initial={{ scale: 0.85, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.5 }}
          style={{ position: 'absolute' }}
        >
          <GaneshEmblem size={84} variant="gold" />
        </motion.div>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2, duration: 0.45 }}
        className="font-serif-hi gold-shimmer-text"
        style={{
          marginTop: '20px',
          fontSize: 'clamp(1.25rem, 4vw, 1.65rem)',
          fontWeight: 700,
          letterSpacing: '0.04em',
        }}
      >
        ॥ श्री गणेशाय नमः ॥
      </motion.p>

      <motion.div
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ duration: 0.95, ease: 'easeInOut' }}
        style={{
          marginTop: '14px',
          width: '150px',
          height: '2px',
          transformOrigin: 'left',
          background: 'linear-gradient(90deg, #b88121, #ffe49c, #b88121)',
          borderRadius: '9999px',
        }}
      />
    </motion.div>
  );
}
