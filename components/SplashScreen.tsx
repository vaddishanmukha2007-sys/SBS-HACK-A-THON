import React, { useState, useEffect } from 'react';
import { SbsLogoIcon } from './Icons';

interface SplashScreenProps {
  onAnimationEnd: () => void;
}

const SplashScreen: React.FC<SplashScreenProps> = ({ onAnimationEnd }) => {
  const [phase, setPhase] = useState('entering'); // entering, visible, leaving

  useEffect(() => {
    // Phase 1: Fade in elements
    const enterTimeout = setTimeout(() => {
      setPhase('visible');
    }, 100); // Short delay to trigger transition

    // Phase 2: Hold and then start fading out
    const visibleTimeout = setTimeout(() => {
      setPhase('leaving');
    }, 2000); // Hold for 2 seconds

    // Phase 3: Animation is done, notify parent
    const leaveTimeout = setTimeout(() => {
      onAnimationEnd();
    }, 2800); // 2000ms hold + 800ms fade out

    return () => {
      clearTimeout(enterTimeout);
      clearTimeout(visibleTimeout);
      clearTimeout(leaveTimeout);
    };
  }, [onAnimationEnd]);

  return (
    <div
      className={`fixed inset-0 bg-slate-900 flex flex-col justify-center items-center transition-opacity duration-800 ease-in-out z-50 ${
        phase === 'entering' || phase === 'leaving' ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="text-center">
        <SbsLogoIcon
          className={`h-20 w-20 text-gold transition-all duration-1000 ease-out ${
            phase === 'visible' ? 'opacity-100 scale-100' : 'opacity-0 scale-90'
          }`}
        />
        <h1
          className={`mt-6 text-3xl font-bold text-slate-100 transition-all duration-1000 ease-out delay-500 ${
            phase === 'visible' ? 'opacity-100 scale-100' : 'opacity-0 scale-75 -translate-y-8'
          }`}
        >
          SBS Resume Evaluator
        </h1>
      </div>
    </div>
  );
};

export default SplashScreen;