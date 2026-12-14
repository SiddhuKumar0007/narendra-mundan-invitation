import React, { useCallback, useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import { AmbientParticles, RoyalPreloader } from './components/AmbientEffects';
import { BottomPageNav, NavigationControls } from './components/NavigationControls';
import { Page1Envelope } from './pages/Page1Envelope';
import { Page2Vandana } from './pages/Page2Vandana';
import { Page3Family } from './pages/Page3Family';
import { Page4Ceremony } from './pages/Page4Ceremony';
import { traditionalAudio } from './utils/traditionalAudio';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [direction, setDirection] = useState(1);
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

  const navigateTo = useCallback(
    (targetPage) => {
      const clamped = Math.max(1, Math.min(4, targetPage));
      if (clamped === currentPage) return;
      setDirection(clamped > currentPage ? 1 : -1);
      setCurrentPage(clamped);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [currentPage]
  );

  const handleOpenInvitation = useCallback(async () => {
    if (!userExplicitlyMuted) {
      const started = await traditionalAudio.start();
      if (started) {
        setIsAudioPlaying(true);
      }
    }
    navigateTo(2);
  }, [navigateTo, userExplicitlyMuted]);

  const handleToggleAudio = useCallback(async () => {
    const playing = await traditionalAudio.toggle();
    setIsAudioPlaying(playing);
    setUserExplicitlyMuted(!playing);
  }, []);

  const handleReplay = useCallback(() => {
    setDirection(-1);
    setCurrentPage(1);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  // Keyboard navigation after invitation is opened
  useEffect(() => {
    const onKeyDown = (e) => {
      if (isLoading || currentPage === 1) return;
      if (e.key === 'ArrowRight' && currentPage < 4) {
        navigateTo(currentPage + 1);
      } else if (e.key === 'ArrowLeft' && currentPage > 1) {
        navigateTo(currentPage - 1);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentPage, isLoading, navigateTo]);

  return (
    <div style={{ position: 'relative', minHeight: '100dvh', width: '100%' }}>
      <AnimatePresence>{isLoading && <RoyalPreloader />}</AnimatePresence>

      <AmbientParticles intensity={currentPage === 1 ? 'normal' : 'subtle'} />

      <NavigationControls
        currentPage={currentPage}
        totalPages={4}
        isAudioPlaying={isAudioPlaying}
        onToggleAudio={handleToggleAudio}
        onGoToPage={navigateTo}
      />

      <AnimatePresence mode="wait" custom={direction}>
        {currentPage === 1 && (
          <Page1Envelope
            key="page-1"
            onOpenInvitation={handleOpenInvitation}
          />
        )}

        {currentPage === 2 && (
          <Page2Vandana
            key="page-2"
            direction={direction}
            onNext={() => navigateTo(3)}
            bottomNav={
              <BottomPageNav
                currentPage={currentPage}
                totalPages={4}
                onPrev={() => navigateTo(currentPage - 1)}
                onNext={() => navigateTo(currentPage + 1)}
                onGoToPage={navigateTo}
              />
            }
          />
        )}

        {currentPage === 3 && (
          <Page3Family
            key="page-3"
            direction={direction}
            onNext={() => navigateTo(4)}
            bottomNav={
              <BottomPageNav
                currentPage={currentPage}
                totalPages={4}
                onPrev={() => navigateTo(currentPage - 1)}
                onNext={() => navigateTo(currentPage + 1)}
                onGoToPage={navigateTo}
              />
            }
          />
        )}

        {currentPage === 4 && (
          <Page4Ceremony
            key="page-4"
            direction={direction}
            onReplay={handleReplay}
            bottomNav={
              <BottomPageNav
                currentPage={currentPage}
                totalPages={4}
                onPrev={() => navigateTo(currentPage - 1)}
                onNext={() => navigateTo(currentPage + 1)}
                onGoToPage={navigateTo}
              />
            }
          />
        )}
      </AnimatePresence>
    </div>
  );
}
