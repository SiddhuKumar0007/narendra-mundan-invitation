import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { INVITATION_DATA } from '../data/invitationData';
import {
  CornerOrnament,
  FloralDivider,
  GaneshEmblem,
  MandalaWatermark,
  SwastikSymbol,
} from '../components/Ornaments';

/**
 * PAGE 1 – Invitation Envelope / Welcome Screen
 * Full-screen royal maroon welcome experience with an animated floating
 * invitation envelope that unfolds realistically when opened.
 */
export function Page1Envelope({ onOpenInvitation }) {
  const [isUnfolding, setIsUnfolding] = useState(false);

  const handleOpen = () => {
    if (isUnfolding) return;
    setIsUnfolding(true);
    setTimeout(() => {
      onOpenInvitation();
    }, 920);
  };

  return (
    <motion.main
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 0.6 } }}
      exit={{
        opacity: 0,
        scale: 1.04,
        transition: { duration: 0.42, ease: 'easeInOut' },
      }}
      style={{
        minHeight: '100dvh',
        width: '100%',
        position: 'relative',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '60px clamp(12px, 3vw, 24px) 28px',
        background:
          'radial-gradient(circle at 50% 42%, #750e22 0%, #4b0714 52%, #290209 100%)',
        overflow: 'hidden',
      }}
    >
      {/* Damask backdrop */}
      <div
        className="royal-damask-bg"
        style={{ position: 'absolute', inset: 0, opacity: 0.36, pointerEvents: 'none' }}
        aria-hidden="true"
      />

      {/* Subtle rotating Mandala */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 90, repeat: Infinity, ease: 'linear' }}
        style={{
          position: 'absolute',
          inset: 0,
          pointerEvents: 'none',
        }}
        aria-hidden="true"
      >
        <MandalaWatermark size={560} opacity={0.1} />
      </motion.div>

      {/* Full-screen Golden Decorative Frame */}
      <div
        style={{
          position: 'relative',
          zIndex: 10,
          width: '100%',
          maxWidth: '640px',
          borderRadius: '22px',
          border: '2px solid rgba(235, 190, 96, 0.85)',
          padding: 'clamp(18px, 4vw, 34px) clamp(16px, 4vw, 32px)',
          background:
            'radial-gradient(circle at 50% 45%, rgba(145, 20, 42, 0.42) 0%, rgba(44, 4, 12, 0.72) 100%)',
          boxShadow:
            '0 24px 60px rgba(0, 0, 0, 0.6), inset 0 0 36px rgba(246, 213, 122, 0.16)',
          textAlign: 'center',
        }}
      >
        <div
          style={{
            position: 'absolute',
            inset: '8px',
            borderRadius: '15px',
            border: '1px solid rgba(246, 213, 122, 0.38)',
            pointerEvents: 'none',
          }}
          aria-hidden="true"
        />

        <CornerOrnament position="tl" darkBg />
        <CornerOrnament position="tr" darkBg />
        <CornerOrnament position="bl" darkBg />
        <CornerOrnament position="br" darkBg />

        <div
          style={{
            position: 'relative',
            zIndex: 3,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          {/* Small Ganesh Ji Symbol + Invocation */}
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '6px',
            }}
          >
            <div
              style={{
                filter: 'drop-shadow(0 0 14px rgba(246, 213, 122, 0.45))',
              }}
            >
              <GaneshEmblem size={64} variant="gold" />
            </div>

            <div
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '10px',
                color: '#ffe49c',
                fontSize: 'clamp(1.02rem, 3.3vw, 1.2rem)',
                fontWeight: 700,
              }}
            >
              <SwastikSymbol size={16} color="#f6d57a" dotColor="#fff3c4" />
              <span>{INVITATION_DATA.invocation}</span>
              <SwastikSymbol size={16} color="#f6d57a" dotColor="#fff3c4" />
            </div>
          </motion.div>

          {/* Header Invitation Titles */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.55 }}
            style={{ marginTop: '2px' }}
          >
            <p
              style={{
                fontSize: 'clamp(0.92rem, 2.8vw, 1.05rem)',
                color: '#f7d88c',
                letterSpacing: '0.08em',
                fontWeight: 600,
                marginBottom: '4px',
              }}
            >
              {INVITATION_DATA.subtitle}
            </p>
            <h1
              className="font-display gold-shimmer-text"
              style={{
                fontSize: 'clamp(2rem, 6.4vw, 2.85rem)',
                lineHeight: 1.18,
                fontWeight: 400,
                textShadow: '0 4px 16px rgba(0, 0, 0, 0.35)',
              }}
            >
              {INVITATION_DATA.ceremonyTitle}
            </h1>
          </motion.div>

          {/* Floating Royal Envelope with Golden Aura */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.28, duration: 0.6 }}
            style={{
              position: 'relative',
              width: 'min(100%, 340px)',
              marginTop: '14px',
              marginBottom: '10px',
              perspective: '1000px',
            }}
          >
            {/* Golden Aura Glow */}
            <motion.div
              animate={{
                scale: isUnfolding ? [1, 1.25] : [1, 1.08, 1],
                opacity: isUnfolding ? [0.65, 0.95] : [0.42, 0.72, 0.42],
              }}
              transition={{
                duration: isUnfolding ? 0.6 : 3.2,
                repeat: isUnfolding ? 0 : Infinity,
                ease: 'easeInOut',
              }}
              style={{
                position: 'absolute',
                inset: '-16px',
                borderRadius: '26px',
                background:
                  'radial-gradient(circle, rgba(255, 215, 115, 0.42) 0%, rgba(255, 200, 80, 0.1) 55%, transparent 75%)',
                filter: 'blur(12px)',
                pointerEvents: 'none',
              }}
              aria-hidden="true"
            />

            {/* Gently Floating Envelope Body */}
            <motion.div
              animate={
                isUnfolding
                  ? { y: 8, scale: 1.03 }
                  : { y: [0, -7, 0] }
              }
              transition={
                isUnfolding
                  ? { duration: 0.45, ease: 'easeOut' }
                  : { duration: 3.6, repeat: Infinity, ease: 'easeInOut' }
              }
              onClick={handleOpen}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpen();
                }
              }}
              aria-label="निमंत्रण पत्र खोलें"
              style={{
                position: 'relative',
                width: '100%',
                height: '205px',
                cursor: isUnfolding ? 'default' : 'pointer',
                transformStyle: 'preserve-3d',
              }}
            >
              {/* Envelope Back Layer */}
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '14px',
                  background: 'linear-gradient(160deg, #5c0919 0%, #3d040f 100%)',
                  border: '2px solid #e6b85c',
                  boxShadow: '0 18px 40px rgba(0, 0, 0, 0.55)',
                }}
              />

              {/* Inner Rising Ivory Invitation Card (slides out when unfolding) */}
              <motion.div
                initial={{ y: 12, opacity: 0.92 }}
                animate={
                  isUnfolding
                    ? { y: -56, scale: 1.03, opacity: 1 }
                    : { y: 12, opacity: 0.92 }
                }
                transition={{ delay: isUnfolding ? 0.28 : 0, duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: 'absolute',
                  left: '14px',
                  right: '14px',
                  top: '14px',
                  bottom: '18px',
                  borderRadius: '10px',
                  background: 'linear-gradient(180deg, #fffdf6 0%, #fae7be 100%)',
                  border: '1.5px solid #c9922e',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '12px',
                  zIndex: 2,
                  boxShadow: '0 6px 20px rgba(0, 0, 0, 0.3)',
                }}
              >
                <span
                  style={{
                    fontSize: '0.78rem',
                    color: '#8c1125',
                    fontWeight: 700,
                    letterSpacing: '0.06em',
                  }}
                >
                  {INVITATION_DATA.child.prefix}
                </span>
                <span
                  className="font-display"
                  style={{
                    fontSize: 'clamp(1.65rem, 5vw, 2.05rem)',
                    color: '#7c0c20',
                    lineHeight: 1.2,
                  }}
                >
                  {INVITATION_DATA.child.name}
                </span>
                <span
                  style={{
                    fontSize: '0.75rem',
                    color: '#6b2210',
                    marginTop: '3px',
                    fontWeight: 600,
                  }}
                >
                  25 फरवरी 2027 • गंधवारी
                </span>
              </motion.div>

              {/* Envelope Front Pocket (Left, Right, Bottom folds via SVG) */}
              <svg
                viewBox="0 0 340 205"
                preserveAspectRatio="none"
                style={{
                  position: 'absolute',
                  inset: 0,
                  width: '100%',
                  height: '100%',
                  zIndex: 3,
                  borderRadius: '14px',
                  pointerEvents: 'none',
                }}
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="pocketLeft" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#7a0e23" />
                    <stop offset="100%" stopColor="#520716" />
                  </linearGradient>
                  <linearGradient id="pocketBottom" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#8a1228" />
                    <stop offset="100%" stopColor="#4f0614" />
                  </linearGradient>
                </defs>
                {/* Left fold */}
                <polygon points="0,0 170,108 0,205" fill="url(#pocketLeft)" stroke="#d6a43e" strokeWidth="1.2" />
                {/* Right fold */}
                <polygon points="340,0 170,108 340,205" fill="url(#pocketLeft)" stroke="#d6a43e" strokeWidth="1.2" />
                {/* Bottom fold */}
                <polygon points="0,205 170,96 340,205" fill="url(#pocketBottom)" stroke="#e6b85c" strokeWidth="1.5" />
              </svg>

              {/* Envelope Top Triangular Flap (flips open in 3D!) */}
              <motion.div
                initial={{ rotateX: 0 }}
                animate={isUnfolding ? { rotateX: 175 } : { rotateX: 0 }}
                transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
                style={{
                  position: 'absolute',
                  top: 0,
                  left: 0,
                  right: 0,
                  height: '122px',
                  transformOrigin: 'top center',
                  transformStyle: 'preserve-3d',
                  zIndex: isUnfolding ? 1 : 4,
                }}
              >
                <svg
                  viewBox="0 0 340 122"
                  preserveAspectRatio="none"
                  style={{
                    width: '100%',
                    height: '100%',
                    filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.35))',
                  }}
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient id="topFlap" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#92132b" />
                      <stop offset="100%" stopColor="#65091a" />
                    </linearGradient>
                  </defs>
                  <polygon
                    points="2,2 338,2 170,116"
                    fill="url(#topFlap)"
                    stroke="#f2cb72"
                    strokeWidth="2"
                  />
                </svg>

                {/* Royal Wax / Gold Seal in center of Flap */}
                <motion.div
                  animate={
                    isUnfolding
                      ? { scale: 0.6, opacity: 0 }
                      : { scale: [1, 1.06, 1] }
                  }
                  transition={{
                    duration: isUnfolding ? 0.25 : 2.4,
                    repeat: isUnfolding ? 0 : Infinity,
                    ease: 'easeInOut',
                  }}
                  style={{
                    position: 'absolute',
                    left: '50%',
                    bottom: '2px',
                    transform: 'translate(-50%, 16%)',
                    width: '54px',
                    height: '54px',
                    borderRadius: '9999px',
                    background:
                      'radial-gradient(circle at 35% 30%, #fff0bd 0%, #e5b34b 45%, #a87216 100%)',
                    border: '2px solid #fff3cc',
                    boxShadow:
                      '0 4px 14px rgba(0, 0, 0, 0.45), 0 0 18px rgba(255, 224, 130, 0.55)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#5a0716',
                    fontWeight: 800,
                    fontSize: '1.25rem',
                  }}
                >
                  ॐ
                </motion.div>
              </motion.div>
            </motion.div>
          </motion.div>

          {/* Child Name & Warm English Invitation Line */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35, duration: 0.55 }}
            style={{ width: '100%' }}
          >
            <p
              className="font-display"
              style={{
                fontSize: 'clamp(1.7rem, 5.2vw, 2.25rem)',
                color: '#fff2cc',
                lineHeight: 1.2,
              }}
            >
              {INVITATION_DATA.child.name}
            </p>

            <div style={{ margin: '8px 0' }}>
              <FloralDivider darkBg width="72%" />
            </div>

            <p
              className="font-accent-en"
              style={{
                fontSize: 'clamp(1.05rem, 3.2vw, 1.28rem)',
                fontStyle: 'italic',
                fontWeight: 600,
                color: '#f8df9c',
                letterSpacing: '0.03em',
              }}
            >
              {INVITATION_DATA.welcomeEnglish}
            </p>
          </motion.div>

          {/* Main CTA Button */}
          <motion.button
            type="button"
            onClick={handleOpen}
            disabled={isUnfolding}
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="royal-cta-btn"
            style={{
              marginTop: '10px',
              minHeight: '50px',
              padding: '12px 34px',
              borderRadius: '9999px',
              border: '2px solid #fff0bd',
              background:
                'linear-gradient(135deg, #f6d57a 0%, #d6a43e 52%, #f1c862 100%)',
              color: '#450613',
              fontFamily: "'Noto Serif Devanagari', serif",
              fontSize: 'clamp(1.05rem, 3.4vw, 1.2rem)',
              fontWeight: 800,
              cursor: isUnfolding ? 'wait' : 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px',
              boxShadow:
                '0 10px 28px rgba(0, 0, 0, 0.45), 0 0 22px rgba(246, 213, 122, 0.45)',
            }}
          >
            <Sparkles size={19} strokeWidth={2.3} />
            <span>
              {isUnfolding ? 'निमंत्रण खुल रहा है...' : INVITATION_DATA.buttons.openEnvelope}
            </span>
          </motion.button>
        </div>
      </div>
    </motion.main>
  );
}
