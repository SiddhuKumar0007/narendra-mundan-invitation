import React from 'react';
import { ChevronLeft, ChevronRight, Volume2, VolumeX } from 'lucide-react';
import { INVITATION_DATA } from '../data/invitationData';

/**
 * Top bar: progress bar, step counter (1/4 .. 4/4), dot stepper, and audio toggle.
 */
export function NavigationControls({
  currentPage,
  totalPages = 4,
  isAudioPlaying,
  onToggleAudio,
  onGoToPage,
}) {
  const progressPct = (currentPage / totalPages) * 100;

  return (
    <>
      {/* Top golden progress bar */}
      <div
        style={{
          position: 'fixed',
          top: 0,
          left: 0,
          right: 0,
          height: '3px',
          background: 'rgba(255, 232, 168, 0.14)',
          zIndex: 50,
        }}
        aria-hidden="true"
      >
        <div
          style={{
            height: '100%',
            width: `${progressPct}%`,
            background: 'linear-gradient(90deg, #c9922e, #ffe7a3, #f39c12)',
            boxShadow: '0 0 10px rgba(255, 224, 130, 0.75)',
            transition: 'width 0.45s cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />
      </div>

      {/* Top floating HUD: Page indicator + Audio Control */}
      <header
        style={{
          position: 'fixed',
          top: '12px',
          left: 0,
          right: 0,
          zIndex: 45,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          padding: '0 clamp(12px, 3vw, 24px)',
          pointerEvents: 'none',
        }}
      >
        {/* Page Indicator Pill + Clickable Stepper */}
        <div
          style={{
            pointerEvents: 'auto',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '10px',
            padding: '6px 13px',
            borderRadius: '9999px',
            background: 'rgba(48, 4, 14, 0.82)',
            border: '1px solid rgba(230, 184, 92, 0.55)',
            backdropFilter: 'blur(8px)',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.35)',
          }}
        >
          <span
            className="font-accent-en"
            style={{
              fontSize: '0.92rem',
              fontWeight: 700,
              color: '#ffe49c',
              letterSpacing: '0.08em',
            }}
            aria-label={`पृष्ठ ${currentPage} का ${totalPages}`}
          >
            {currentPage}/{totalPages}
          </span>

          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            {[1, 2, 3, 4].map((step) => {
              const isActive = step === currentPage;
              const canJump = currentPage > 1 || step === 1;
              return (
                <button
                  key={step}
                  type="button"
                  disabled={!canJump}
                  onClick={() => canJump && onGoToPage(step)}
                  aria-label={`पृष्ठ ${step}`}
                  style={{
                    width: isActive ? '18px' : '7px',
                    height: '7px',
                    borderRadius: '9999px',
                    border: 'none',
                    cursor: canJump ? 'pointer' : 'default',
                    background: isActive
                      ? '#ffe49c'
                      : step < currentPage
                      ? 'rgba(230, 184, 92, 0.72)'
                      : 'rgba(255, 255, 255, 0.25)',
                    transition: 'all 0.3s ease',
                    padding: 0,
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Music Mute/Unmute Toggle */}
        <button
          type="button"
          data-audio-toggle="true"
          onClick={onToggleAudio}
          aria-label={isAudioPlaying ? 'संगीत बंद करें' : 'संगीत चालू करें'}
          title={isAudioPlaying ? 'संगीत बंद करें' : 'संगीत चालू करें'}
          style={{
            pointerEvents: 'auto',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            minHeight: '38px',
            padding: '6px 13px',
            borderRadius: '9999px',
            background: 'rgba(48, 4, 14, 0.82)',
            border: '1px solid rgba(230, 184, 92, 0.58)',
            color: '#ffe49c',
            cursor: 'pointer',
            backdropFilter: 'blur(8px)',
            boxShadow: '0 4px 16px rgba(0, 0, 0, 0.35)',
            fontSize: 'clamp(0.74rem, 2.5vw, 0.84rem)',
            fontWeight: 600,
            maxWidth: '58vw',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
        >
          {isAudioPlaying ? (
            <>
              <Volume2 size={17} strokeWidth={2.2} />
              <span>♪ {INVITATION_DATA.music.title}</span>
            </>
          ) : (
            <>
              <VolumeX size={17} strokeWidth={2.2} />
              <span>गीत सुनें</span>
            </>
          )}
        </button>
      </header>
    </>
  );
}

/**
 * In-flow Previous / Next navigation bar rendered neatly below the invitation card
 * on Pages 2..4 so it never overlaps card text on shorter screens.
 */
export function BottomPageNav({
  currentPage,
  totalPages = 4,
  onPrev,
  onNext,
  onGoToPage,
}) {
  if (currentPage <= 1) return null;

  return (
    <nav
      aria-label="पृष्ठ नेविगेशन"
      style={{
        position: 'relative',
        zIndex: 15,
        marginTop: '14px',
        display: 'inline-flex',
        alignItems: 'center',
        gap: '12px',
        padding: '6px 14px',
        borderRadius: '9999px',
        background: 'rgba(44, 3, 11, 0.88)',
        border: '1px solid rgba(230, 184, 92, 0.55)',
        boxShadow: '0 6px 20px rgba(0, 0, 0, 0.38)',
      }}
    >
      <button
        type="button"
        onClick={onPrev}
        aria-label="पिछला पृष्ठ"
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: '3px',
          minHeight: '34px',
          padding: '4px 10px',
          borderRadius: '9999px',
          background: 'transparent',
          border: '1px solid rgba(230, 184, 92, 0.35)',
          color: '#ffe49c',
          cursor: 'pointer',
          fontSize: '0.82rem',
          fontWeight: 600,
        }}
      >
        <ChevronLeft size={16} />
        <span>पिछला</span>
      </button>

      <span
        className="font-accent-en"
        style={{
          fontSize: '0.88rem',
          fontWeight: 700,
          color: '#f6d57a',
          minWidth: '34px',
          textAlign: 'center',
        }}
      >
        {currentPage} / {totalPages}
      </span>

      {currentPage < totalPages ? (
        <button
          type="button"
          onClick={onNext}
          aria-label="अगला पृष्ठ"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '3px',
            minHeight: '34px',
            padding: '4px 10px',
            borderRadius: '9999px',
            background: 'linear-gradient(135deg, #c9922e, #e6b85c)',
            border: 'none',
            color: '#3a040f',
            cursor: 'pointer',
            fontSize: '0.82rem',
            fontWeight: 700,
          }}
        >
          <span>अगला</span>
          <ChevronRight size={16} />
        </button>
      ) : (
        <button
          type="button"
          onClick={() => onGoToPage(1)}
          aria-label="प्रारंभ पर जाएं"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '3px',
            minHeight: '34px',
            padding: '4px 10px',
            borderRadius: '9999px',
            background: 'rgba(230, 184, 92, 0.16)',
            border: '1px solid rgba(230, 184, 92, 0.45)',
            color: '#ffe49c',
            cursor: 'pointer',
            fontSize: '0.82rem',
            fontWeight: 600,
          }}
        >
          <span>प्रारंभ</span>
        </button>
      )}
    </nav>
  );
}
