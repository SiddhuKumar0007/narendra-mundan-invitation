import React from 'react';
import { motion } from 'framer-motion';
import { INVITATION_DATA } from '../data/invitationData';
import { FloralDivider, GaneshEmblem, MarigoldToran } from '../components/Ornaments';
import { PageShell } from '../components/PageShell';

/**
 * PAGE 3 – Family Details (Dada-Dadi & Nana-Nani)
 * Two royal information cards side by side on desktop, stacked vertically on mobile.
 */
export function Page3Family({ direction, onNext, bottomNav }) {
  const familyCards = [
    {
      id: 'paternal',
      badge: INVITATION_DATA.paternalGrandparents.title,
      line1: INVITATION_DATA.paternalGrandparents.grandfather,
      line2: INVITATION_DATA.paternalGrandparents.grandmother,
      subtitle: 'पैतृक आशीर्वाद',
    },
    {
      id: 'maternal',
      badge: INVITATION_DATA.maternalGrandparents.title,
      line1: INVITATION_DATA.maternalGrandparents.grandfather,
      line2: INVITATION_DATA.maternalGrandparents.grandmother,
      subtitle: 'मातृक आशीर्वाद',
    },
  ];

  return (
    <PageShell theme="ivory" direction={direction} bottomNav={bottomNav}>
      <div style={{ marginTop: '-16px', marginBottom: '10px' }}>
        <MarigoldToran />
      </div>

      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '18px',
        }}
      >
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '8px',
          }}
        >
          <GaneshEmblem size={58} variant="maroon" />
          <p
            style={{
              fontSize: 'clamp(0.88rem, 2.6vw, 0.98rem)',
              fontWeight: 700,
              color: '#9e4b16',
              letterSpacing: '0.06em',
            }}
          >
            {INVITATION_DATA.child.prefix} {INVITATION_DATA.child.name} • गुरुजन एवं परिवारजन
          </p>
          <h2
            className="font-serif-hi"
            style={{
              fontSize: 'clamp(1.22rem, 3.9vw, 1.65rem)',
              fontWeight: 800,
              color: '#7c0c20',
              lineHeight: 1.38,
            }}
          >
            {INVITATION_DATA.familyHeading}
          </h2>
        </motion.div>

        <FloralDivider width="78%" />

        {/* Responsive 2-column desktop / 1-column mobile cards */}
        <div className="family-cards-grid">
          {familyCards.map((card, idx) => (
            <motion.article
              key={card.id}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.16 + idx * 0.14, duration: 0.5 }}
              whileHover={{ y: -3 }}
              style={{
                position: 'relative',
                background:
                  'linear-gradient(180deg, rgba(255, 253, 248, 0.95) 0%, rgba(253, 242, 214, 0.9) 100%)',
                border: '1.8px solid #c9922e',
                borderRadius: '16px',
                padding: '22px 18px',
                boxShadow:
                  '0 10px 26px rgba(120, 72, 16, 0.12), inset 0 0 18px rgba(201, 146, 46, 0.12)',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '10px',
              }}
            >
              {/* Inner delicate border */}
              <div
                style={{
                  position: 'absolute',
                  inset: '6px',
                  borderRadius: '11px',
                  border: '1px dashed rgba(196, 138, 42, 0.45)',
                  pointerEvents: 'none',
                }}
                aria-hidden="true"
              />

              <span
                style={{
                  display: 'inline-block',
                  fontSize: 'clamp(0.95rem, 3vw, 1.06rem)',
                  fontWeight: 700,
                  color: '#fff8e7',
                  background: 'linear-gradient(90deg, #8b0e24, #b3242b)',
                  border: '1px solid #e6b85c',
                  padding: '4px 20px',
                  borderRadius: '9999px',
                  boxShadow: '0 4px 10px rgba(124, 12, 32, 0.22)',
                }}
              >
                {card.badge}
              </span>

              <div
                style={{
                  width: '48px',
                  height: '1.5px',
                  background: 'linear-gradient(90deg, transparent, #c9922e, transparent)',
                }}
                aria-hidden="true"
              />

              <div
                style={{
                  fontSize: 'clamp(1.12rem, 3.6vw, 1.3rem)',
                  fontWeight: 800,
                  color: '#4d190b',
                  lineHeight: 1.65,
                }}
              >
                <div>{card.line1}</div>
                <div>{card.line2}</div>
              </div>

              <span
                style={{
                  fontSize: '0.8rem',
                  color: '#9e4b16',
                  fontWeight: 600,
                  marginTop: '2px',
                }}
              >
                ✿ {card.subtitle} ✿
              </span>
            </motion.article>
          ))}
        </div>

        <FloralDivider width="66%" />

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.42, duration: 0.5 }}
          className="font-shlok"
          style={{
            fontSize: 'clamp(0.95rem, 3vw, 1.06rem)',
            color: '#6b2210',
            fontWeight: 600,
            maxWidth: '520px',
            lineHeight: 1.55,
          }}
        >
          परिवार के सभी ज्येष्ठ व श्रेष्ठजनों के आशीर्वाद के साथ आप सभी स्नेहीजनों का हृदय से स्वागत है।
        </motion.p>

        {/* Bottom CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.48, duration: 0.45 }}
          style={{ marginTop: '4px' }}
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
            {INVITATION_DATA.buttons.nextToProgram}
          </button>
        </motion.div>
      </div>
    </PageShell>
  );
}
