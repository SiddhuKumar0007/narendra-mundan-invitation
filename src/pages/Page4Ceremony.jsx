import React from 'react';
import { motion } from 'framer-motion';
import { Calendar, Clock, MapPin, Phone } from 'lucide-react';
import { INVITATION_DATA } from '../data/invitationData';
import { FloralDivider, GaneshEmblem } from '../components/Ornaments';
import { PageShell } from '../components/PageShell';

const CARD_ICONS = {
  date: Calendar,
  time: Clock,
  venue: MapPin,
};

/**
 * PAGE 4 – Ceremony Details & Final Invitation
 */
export function Page4Ceremony({ direction, onReplay, bottomNav, embedded = false }) {
  return (
    <PageShell theme="royal" direction={direction} bottomNav={bottomNav} embedded={embedded}>
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: '16px',
        }}
      >
        {/* Top Sacred Accent & Heading */}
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
          <GaneshEmblem size={56} variant="gold" />
          <h2
            className="font-display gold-shimmer-text"
            style={{
              fontSize: 'clamp(1.5rem, 4.8vw, 2.15rem)',
              fontWeight: 400,
              lineHeight: 1.25,
            }}
          >
            {INVITATION_DATA.programHeading}
          </h2>
        </motion.div>

        <FloralDivider darkBg width="78%" />

        {/* Three Schedule Cards: Date, Time, Venue */}
        <div className="schedule-cards-grid">
          {INVITATION_DATA.scheduleCards.map((item, idx) => {
            const Icon = CARD_ICONS[item.id] || Calendar;
            return (
              <motion.article
                key={item.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.14 + idx * 0.11, duration: 0.48 }}
                whileHover={{ y: -3 }}
                style={{
                  background:
                    'linear-gradient(180deg, #fffdf7 0%, #faebd0 100%)',
                  border: '1.8px solid #e6b85c',
                  borderRadius: '14px',
                  padding: '16px 14px',
                  color: '#4a1208',
                  boxShadow:
                    '0 10px 24px rgba(0, 0, 0, 0.32), inset 0 0 16px rgba(201, 146, 46, 0.16)',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '5px',
                }}
              >
                <div
                  style={{
                    width: '38px',
                    height: '38px',
                    borderRadius: '9999px',
                    background: 'rgba(140, 17, 37, 0.1)',
                    border: '1px solid rgba(201, 146, 46, 0.55)',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    color: '#8c1125',
                    marginBottom: '2px',
                  }}
                >
                  <Icon size={20} strokeWidth={2.1} />
                </div>

                <div
                  style={{
                    fontSize: '0.88rem',
                    fontWeight: 700,
                    color: '#9e4b16',
                  }}
                >
                  {item.label}
                </div>

                <div
                  style={{
                    fontSize: 'clamp(1.12rem, 3.6vw, 1.28rem)',
                    fontWeight: 800,
                    color: '#4a1208',
                    lineHeight: 1.3,
                  }}
                >
                  {item.value}
                </div>

                <div
                  style={{
                    fontSize: '0.92rem',
                    fontWeight: 700,
                    color: '#7c0c20',
                  }}
                >
                  {item.subValue}
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Bal Manuhar */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.42, duration: 0.5 }}
          style={{
            width: '100%',
            background:
              'linear-gradient(90deg, rgba(255, 248, 226, 0.96), rgba(255, 236, 188, 0.96), rgba(255, 248, 226, 0.96))',
            border: '1.5px dashed #c9861f',
            borderRadius: '14px',
            padding: '14px 18px',
            color: '#4d190b',
            boxShadow: '0 8px 22px rgba(0, 0, 0, 0.28)',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '14px',
              flexWrap: 'wrap',
            }}
          >
            <div
              style={{
                width: '64px',
                height: '64px',
                borderRadius: '9999px',
                padding: '2.5px',
                background: 'linear-gradient(135deg, #c9922e, #ffe49c)',
                boxShadow: '0 4px 12px rgba(124, 12, 32, 0.2)',
                flexShrink: 0,
              }}
            >
              <img
                src={INVITATION_DATA.balManuhar.photoUrl}
                alt="वामिका झा"
                style={{
                  width: '100%',
                  height: '100%',
                  borderRadius: '9999px',
                  objectFit: 'cover',
                  objectPosition: '50% 20%',
                  border: '1.5px solid #fffdf7',
                  display: 'block',
                }}
              />
            </div>

            <div style={{ flex: '1 1 220px' }}>
              <div
                style={{
                  fontSize: 'clamp(1rem, 3.2vw, 1.12rem)',
                  fontWeight: 800,
                  color: '#8c1125',
                  marginBottom: '4px',
                }}
              >
                {INVITATION_DATA.balManuhar.title}
              </div>
              <p
                className="font-shlok"
                style={{
                  fontSize: 'clamp(0.98rem, 3.2vw, 1.12rem)',
                  color: '#541d0c',
                  fontWeight: 600,
                  lineHeight: 1.55,
                }}
              >
                {INVITATION_DATA.balManuhar.quote}
              </p>
              <div
                style={{
                  marginTop: '5px',
                  fontSize: 'clamp(0.98rem, 3.2vw, 1.12rem)',
                  fontWeight: 800,
                  color: '#7c0c20',
                }}
              >
                {INVITATION_DATA.balManuhar.from}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Family Hosts + Clickable Phone Link */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.52, duration: 0.5 }}
          style={{
            width: '100%',
            paddingTop: '12px',
            borderTop: '1px solid rgba(246, 213, 122, 0.35)',
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '12px',
          }}
        >
          <div style={{ textAlign: 'left', flex: '1 1 200px' }}>
            <div
              style={{
                fontSize: '0.88rem',
                fontWeight: 600,
                color: '#f6d57a',
              }}
            >
              {INVITATION_DATA.footer.label}
            </div>
            <div
              style={{
                fontSize: 'clamp(1.05rem, 3.3vw, 1.2rem)',
                fontWeight: 800,
                color: '#fff6dc',
              }}
            >
              {INVITATION_DATA.footer.familyName}
            </div>
          </div>

          <a
            href={INVITATION_DATA.footer.phoneHref}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '8px',
              padding: '8px 16px',
              borderRadius: '9999px',
              background: 'rgba(255, 240, 195, 0.12)',
              border: '1.5px solid #e6b85c',
              color: '#ffe8a8',
              textDecoration: 'none',
              fontWeight: 700,
              fontSize: 'clamp(0.95rem, 3vw, 1.08rem)',
            }}
          >
            <Phone size={17} />
            <span>संपर्क सूत्र: {INVITATION_DATA.footer.phoneDisplay}</span>
          </a>
        </motion.div>

        {/* Final Animated Blessing Message */}
        <motion.p
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.62, duration: 0.55 }}
          className="font-shlok gold-shimmer-text"
          style={{
            fontSize: 'clamp(1.05rem, 3.4vw, 1.24rem)',
            fontWeight: 700,
            lineHeight: 1.5,
            marginTop: '2px',
          }}
        >
          "{INVITATION_DATA.footer.blessingMessage}"
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.45 }}
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '12px',
            marginTop: '4px',
            width: '100%',
          }}
        >
          <a
            href={INVITATION_DATA.footer.phoneHref}
            className="royal-cta-btn"
            style={{
              minHeight: '48px',
              padding: '11px 26px',
              borderRadius: '9999px',
              border: '2px solid #fff0bd',
              background:
                'linear-gradient(135deg, #f6d57a 0%, #d6a43e 55%, #f1c862 100%)',
              color: '#450613',
              textDecoration: 'none',
              fontSize: 'clamp(0.96rem, 3.1vw, 1.08rem)',
              fontWeight: 800,
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              boxShadow: '0 8px 22px rgba(0, 0, 0, 0.35)',
            }}
          >
            <span>{INVITATION_DATA.buttons.callUs}</span>
          </a>

          <button
            type="button"
            onClick={onReplay}
            className="royal-cta-btn"
            style={{
              minHeight: '48px',
              padding: '11px 24px',
              borderRadius: '9999px',
              border: '1.8px solid rgba(246, 213, 122, 0.85)',
              background: 'rgba(255, 240, 195, 0.1)',
              color: '#ffe8a8',
              fontFamily: "'Noto Serif Devanagari', serif",
              fontSize: 'clamp(0.96rem, 3.1vw, 1.08rem)',
              fontWeight: 700,
              cursor: 'pointer',
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '7px',
            }}
          >
            <span>{INVITATION_DATA.buttons.replay}</span>
          </button>
        </motion.div>
      </div>
    </PageShell>
  );
}
