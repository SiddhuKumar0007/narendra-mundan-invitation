import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AmbientParticles, RoyalPreloader } from './components/AmbientEffects';
import { NavigationControls } from './components/NavigationControls';
import { Page1Envelope } from './pages/Page1Envelope';
import { Page2Vandana } from './pages/Page2Vandana';
import { Page3Family } from './pages/Page3Family';
import { Page4Ceremony } from './pages/Page4Ceremony';
import { traditionalAudio } from './utils/traditionalAudio';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [isOpened, setIsOpened] = useState(false);
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [userExplicitlyMuted, setUserExplicitlyMuted] = useState(false);

  // Brief royal loading animation on initial open
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1050);
    return () => clearTimeout(timer);
  }, []);

  // Auto-start music as soon as the link opens; if browser blocks autoplay,
  // start immediately on the first user interaction anywhere on the page.
  useEffect(() => {
    let cancelled = false;
    const interactionEvents = ['pointerdown', 'touchstart', 'click', 'keydown'];

    const removeUnlockListeners = () => {
      interactionEvents.forEach((evt) => {
        window.removeEventListener(evt, tryAutoStart, true);
      });
    };

    const tryAutoStart = async (event) => {
      if (event?.target?.closest?.('[data-audio-toggle]')) {
        return;
      }
      if (cancelled || userExplicitlyMuted) {
        removeUnlockListeners();
        return;
      }
      const started = await traditionalAudio.start();
      if (!cancelled && started) {
        setIsAudioPlaying(true);
        removeUnlockListeners();
      }
    };

    tryAutoStart();
    interactionEvents.forEach((evt) => {
      window.addEventListener(evt, tryAutoStart, { capture: true, passive: true });
    });

    return () => {
      cancelled = true;
      removeUnlockListeners();
    };
  }, [userExplicitlyMuted]);

  const handleOpenInvitation = useCallback(async () => {
    if (!userExplicitlyMuted) {
      const started = await traditionalAudio.start();
      if (started) {
        setIsAudioPlaying(true);
      }
    }
    setIsOpened(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [userExplicitlyMuted]);

  const handleToggleAudio = useCallback(async () => {
    const playing = await traditionalAudio.toggle();
    setIsAudioPlaying(playing);
    setUserExplicitlyMuted(!playing);
  }, []);

  const handleReplay = useCallback(() => {
    setIsOpened(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <div style={{ position: 'relative', minHeight: '100dvh', width: '100%' }}>
      <AnimatePresence>{isLoading && <RoyalPreloader />}</AnimatePresence>

      <AmbientParticles intensity={!isOpened ? 'normal' : 'subtle'} />

      <NavigationControls
        isOpened={isOpened}
        isAudioPlaying={isAudioPlaying}
        onToggleAudio={handleToggleAudio}
      />

      <AnimatePresence mode="wait">
        {!isOpened ? (
          <Page1Envelope
            key="page-1"
            onOpenInvitation={handleOpenInvitation}
          />
        ) : (
          <motion.main
            key="scrollable-invitation"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            style={{
              minHeight: '100dvh',
              width: '100%',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 'clamp(22px, 4vw, 34px)',
              padding: '64px clamp(10px, 3vw, 24px) 38px',
              background:
                'radial-gradient(circle at 50% 0%, rgba(255, 200, 90, 0.2), transparent 55%), radial-gradient(circle at 50% 100%, rgba(255, 190, 80, 0.16), transparent 55%), linear-gradient(155deg, #6b0d20 0%, #4b0714 50%, #32030c 100%)',
            }}
          >
            <div
              className="royal-damask-bg"
              style={{
                position: 'fixed',
                inset: 0,
                opacity: 0.3,
                pointerEvents: 'none',
                zIndex: 0,
              }}
              aria-hidden="true"
            />
            <Page2Vandana direction={1} embedded />
            <Page3Family direction={1} embedded />
            <Page4Ceremony direction={1} onReplay={handleReplay} embedded />
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
