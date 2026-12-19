import React from 'react';
import { motion } from 'framer-motion';
import { CornerOrnament, MandalaWatermark } from './Ornaments';

/**
 * Shared animated page container with royal maroon outer frame, golden borders,
 * corner ornaments, and smooth page-turn transition.
 */
export function PageShell({
  children,
  theme = 'ivory',
  direction = 1,
  bottomNav = null,
  embedded = false,
}) {
  const isRoyal = theme === 'royal';

  const pageVariants = {
    initial: (dir) => ({
      opacity: 0,
      y: dir >= 0 ? 28 : -24,
      scale: 0.975,
    }),
    animate: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.58,
        ease: [0.22, 1, 0.36, 1],
      },
    },
    exit: (dir) => ({
      opacity: 0,
      y: dir >= 0 ? -24 : 24,
      scale: 0.98,
      transition: {
        duration: 0.36,
        ease: [0.4, 0, 1, 1],
      },
    }),
  };

  return (
    <motion.section
      custom={direction}
      variants={pageVariants}
      initial="initial"
      whileInView="animate"
      viewport={{ once: true, amount: 0.08 }}
      exit="exit"
      style={{
        minHeight: embedded ? 'auto' : '100dvh',
        width: '100%',
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        padding: embedded ? 0 : '62px clamp(10px, 3vw, 24px) 26px',
        background: embedded
          ? 'transparent'
          : 'radial-gradient(circle at 50% 0%, rgba(255, 200, 90, 0.2), transparent 55%), radial-gradient(circle at 50% 100%, rgba(255, 190, 80, 0.16), transparent 55%), linear-gradient(155deg, #6b0d20 0%, #4b0714 50%, #32030c 100%)',
      }}
    >
      {!embedded && (
        <div
          className="royal-damask-bg"
          style={{ position: 'absolute', inset: 0, opacity: 0.32, pointerEvents: 'none' }}
          aria-hidden="true"
        />
      )}

      {/* Outer Gold Frame */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '820px',
          padding: 'clamp(6px, 1.4vw, 10px)',
          borderRadius: '20px',
          border: '2px solid rgba(230, 184, 92, 0.85)',
          background:
            'linear-gradient(180deg, rgba(230, 184, 92, 0.18), rgba(230, 184, 92, 0.06))',
          boxShadow:
            '0 22px 54px rgba(0, 0, 0, 0.55), 0 0 0 1px rgba(255, 224, 140, 0.35), inset 0 0 26px rgba(230, 184, 92, 0.2)',
        }}
      >
        {/* Inner Card Surface */}
        <div
          className={isRoyal ? '' : 'ivory-paper-bg'}
          style={{
            position: 'relative',
            width: '100%',
            borderRadius: '14px',
            border: isRoyal ? '1.5px solid rgba(230, 184, 92, 0.72)' : '2px solid #c9922e',
            background: isRoyal
              ? 'radial-gradient(circle at 50% 18%, rgba(246, 213, 122, 0.14) 0%, transparent 55%), linear-gradient(170deg, #5b0918 0%, #440511 55%, #34030c 100%)'
              : undefined,
            padding: 'clamp(22px, 4.5vw, 40px) clamp(16px, 4.5vw, 42px)',
            overflow: 'hidden',
            color: isRoyal ? '#fff8e7' : 'var(--ink-deep)',
            boxShadow: isRoyal
              ? 'inset 0 0 42px rgba(246, 213, 122, 0.12)'
              : 'inset 0 0 40px rgba(178, 114, 24, 0.15)',
          }}
        >
          {/* Inner Delicate Frame Line */}
          <div
            style={{
              position: 'absolute',
              inset: '8px',
              borderRadius: '9px',
              border: isRoyal
                ? '1px solid rgba(246, 213, 122, 0.35)'
                : '1.25px solid rgba(196, 138, 42, 0.52)',
              pointerEvents: 'none',
            }}
            aria-hidden="true"
          />

          <MandalaWatermark
            size={440}
            opacity={isRoyal ? 0.09 : 0.05}
          />

          <CornerOrnament position="tl" darkBg={isRoyal} />
          <CornerOrnament position="tr" darkBg={isRoyal} />
          <CornerOrnament position="bl" darkBg={isRoyal} />
          <CornerOrnament position="br" darkBg={isRoyal} />

          <div style={{ position: 'relative', zIndex: 3 }}>{children}</div>
        </div>
      </div>

      {bottomNav}
    </motion.section>
  );
}
