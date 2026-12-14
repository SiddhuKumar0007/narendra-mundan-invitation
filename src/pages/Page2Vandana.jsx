import React from 'react';
import { motion } from 'framer-motion';
import { INVITATION_DATA } from '../data/invitationData';
import {
  FloralDivider,
  GaneshEmblem,
  MarigoldToran,
  SwastikSymbol,
} from '../components/Ornaments';
import { PageShell } from '../components/PageShell';

const staggerItem = {
  hidden: { opacity: 0, y: 16 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: 0.1 + i * 0.1,
      duration: 0.5,
      ease: [0.22, 1, 0.36, 1],
    },
  }),
};

/**
 * PAGE 2 – Ganesh Vandana & Family Invitation
 */
export function Page2Vandana({ direction, onNext, bottomNav }) {
  return (
    <PageShell theme="ivory" direction={direction} bottomNav={bottomNav}>
      {/* Top Toran Decoration */}
      <div style={{ marginTop: '-16px', marginBottom: '8px' }}>
        <MarigoldToran />
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '14px',
        }}
      >
        {/* Ganesh Emblem + Invocation */}
        <motion.div
          custom={0}
          variants={staggerItem}
          initial="hidden"
          animate="visible"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6px',
          }}
        >
          <div
            style={{
              filter: 'drop-shadow(0 4px 12px rgba(201, 146, 46, 0.28))',
            }}
          >
            <GaneshEmblem size={76} variant="maroon" />
          </div>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '10px',
              fontSize: 'clamp(1.08rem, 3.4vw, 1.28rem)',
              fontWeight: 700,
              color: '#8c1125',
            }}
          >
            <SwastikSymbol size={18} />
            <span>{INVITATION_DATA.invocation}</span>
            <SwastikSymbol size={18} />
          </div>
        </motion.div>

        {/* Ganesh Vandana Shlok */}
        <motion.div
          custom={1}
          variants={staggerItem}
          initial="hidden"
          animate="visible"
          className="font-shlok"
          style={{
            width: 'min(100%, 540px)',
            padding: '10px 18px',
            background:
              'linear-gradient(90deg, rgba(140, 17, 37, 0.04), rgba(201, 146, 46, 0.16), rgba(140, 17, 37, 0.04))',
            borderTop: '1px solid rgba(196, 138, 42, 0.5)',
            borderBottom: '1px solid rgba(196, 138, 42, 0.5)',
            borderRadius: '6px',
            fontSize: 'clamp(0.95rem, 3vw, 1.08rem)',
            lineHeight: 1.62,
            color: '#6b2210',
            fontWeight: 600,
          }}
        >
          {INVITATION_DATA.shlokLines[0]}
          <br />
          {INVITATION_DATA.shlokLines[1]}
        </motion.div>

        {/* Title Banner */}
        <motion.div
          custom={2}
          variants={staggerItem}
          initial="hidden"
          animate="visible"
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '6px',
            marginTop: '2px',
          }}
        >
          <span
            style={{
              fontSize: 'clamp(0.9rem, 2.8vw, 1.02rem)',
              fontWeight: 700,
              color: '#9e4b16',
              letterSpacing: '0.08em',
            }}
          >
            {INVITATION_DATA.subtitle}
          </span>

          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              padding: '10px clamp(26px, 6vw, 48px)',
              background:
                'linear-gradient(135deg, #8b0e24 0%, #660818 55%, #8b0e24 100%)',
              border: '2px solid #e6b85c',
              borderRadius: '9999px',
              boxShadow:
                '0 8px 20px rgba(102, 8, 24, 0.28), inset 0 0 0 2px rgba(255, 228, 156, 0.28)',
            }}
          >
            <h1
              className="font-display"
              style={{
                fontSize: 'clamp(1.75rem, 5.5vw, 2.45rem)',
                fontWeight: 400,
                color: '#ffe49c',
                letterSpacing: '0.04em',
                lineHeight: 1.15,
              }}
            >
              {INVITATION_DATA.ceremonyTitle}
            </h1>
          </div>
        </motion.div>

        <FloralDivider width="76%" />

        {/* Child & Parents Invitation Prose */}
        <motion.div
          custom={3}
          variants={staggerItem}
          initial="hidden"
          animate="visible"
          style={{
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '10px',
          }}
        >
          <p
            style={{
              maxWidth: '580px',
              fontSize: 'clamp(0.98rem, 3.1vw, 1.14rem)',
              lineHeight: 1.65,
              color: '#4d1b0c',
              fontWeight: 500,
            }}
          >
            {INVITATION_DATA.invitationProse.intro}
          </p>

          {/* Royal Baby Portrait Medallion */}
          <motion.div
            initial={{ opacity: 0, scale: 0.88 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.34, duration: 0.55 }}
            style={{
              position: 'relative',
              padding: '6px',
              borderRadius: '9999px',
              background:
                'linear-gradient(135deg, #f6d57a 0%, #b88121 50%, #ffe8a8 100%)',
              boxShadow:
                '0 10px 26px rgba(124, 12, 32, 0.25), 0 0 24px rgba(214, 164, 62, 0.32)',
              margin: '2px 0',
            }}
          >
            <div
              style={{
                width: 'clamp(124px, 32vw, 152px)',
                height: 'clamp(124px, 32vw, 152px)',
                borderRadius: '9999px',
                overflow: 'hidden',
                border: '3px solid #fffaf0',
                position: 'relative',
                background: '#faebd0',
              }}
            >
              <img
                src={INVITATION_DATA.child.photoUrl}
                alt={`चिरंजीवी ${INVITATION_DATA.child.name}`}
                style={{
                  width: '100%',
                  height: '100%',
                  objectFit: 'cover',
                  objectPosition: '50% 18%',
                  display: 'block',
                }}
              />
              <div
                style={{
                  position: 'absolute',
                  inset: 0,
                  borderRadius: '9999px',
                  boxShadow: 'inset 0 0 18px rgba(75, 7, 20, 0.22)',
                  pointerEvents: 'none',
                }}
                aria-hidden="true"
              />
            </div>
          </motion.div>

          {/* Highlighted Child Name */}
          <motion.div
            animate={{
              boxShadow: [
                '0 4px 14px rgba(168, 110, 22, 0.16)',
                '0 6px 24px rgba(201, 146, 46, 0.34)',
                '0 4px 14px rgba(168, 110, 22, 0.16)',
              ],
            }}
            transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
            style={{
              padding: '10px clamp(28px, 8vw, 48px)',
              background:
                'linear-gradient(180deg, rgba(255, 242, 206, 0.92), rgba(250, 224, 165, 0.62))',
              border: '1.8px solid #cf942e',
              borderRadius: '14px',
            }}
          >
            <div
              style={{
                fontSize: 'clamp(0.88rem, 2.7vw, 1rem)',
                fontWeight: 700,
                color: '#8c1125',
                marginBottom: '2px',
              }}
            >
              {INVITATION_DATA.child.prefix}
            </div>
            <div
              className="font-display"
              style={{
                fontSize: 'clamp(2.15rem, 6.8vw, 2.85rem)',
                color: '#7c0c20',
                lineHeight: 1.16,
              }}
            >
              {INVITATION_DATA.child.name}
            </div>
          </motion.div>

          {/* Parents */}
          <p
            style={{
              fontSize: 'clamp(1rem, 3.2vw, 1.18rem)',
              color: '#4a170a',
              fontWeight: 600,
              lineHeight: 1.5,
            }}
          >
            {INVITATION_DATA.parents.label}{' '}
            <span style={{ color: '#7c0c20', fontWeight: 700 }}>
              {INVITATION_DATA.parents.mother}
            </span>{' '}
            एवं{' '}
            <span style={{ color: '#7c0c20', fontWeight: 700 }}>
              {INVITATION_DATA.parents.father}
            </span>
          </p>

          <p
            style={{
              maxWidth: '580px',
              fontSize: 'clamp(0.96rem, 3vw, 1.12rem)',
              lineHeight: 1.65,
              color: '#4d1b0c',
              fontWeight: 500,
            }}
          >
            {INVITATION_DATA.invitationProse.outroLine1}
            <br />
            {INVITATION_DATA.invitationProse.outroLine2}
          </p>
        </motion.div>

        {/* Bottom Next Button */}
        <motion.div
          custom={4}
          variants={staggerItem}
          initial="hidden"
          animate="visible"
          style={{ marginTop: '8px' }}
        >
          <button
            type="button"
            onClick={onNext}
            className="royal-cta-btn"
            style={{
              minHeight: '48px',
              padding: '11px 30px',
              borderRadius: '9999px',
              border: '1.8px solid #e6b85c',
              background:
                'linear-gradient(135deg, #8b0e24 0%, #660818 60%, #8b0e24 100%)',
              color: '#ffe8a8',
              fontFamily: "'Noto Serif Devanagari', serif",
              fontSize: 'clamp(0.98rem, 3.1vw, 1.1rem)',
              fontWeight: 700,
              cursor: 'pointer',
              boxShadow: '0 8px 22px rgba(102, 8, 24, 0.3)',
            }}
          >
            {INVITATION_DATA.buttons.nextToFamily}
          </button>
        </motion.div>
      </div>
    </PageShell>
  );
}
