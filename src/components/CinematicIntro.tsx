import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

interface CinematicIntroProps {
  brandName?: string;
  tagline?: string;
  onComplete: () => void;
}

export function CinematicIntro({
  brandName = 'UP Seven',
  tagline = 'Seu patrimônio, nossa prioridade',
  onComplete,
}: CinematicIntroProps) {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<'drawing' | 'merge' | 'exiting'>('drawing');

  useEffect(() => {
    if (prefersReduced) {
      const quickTimer = window.setTimeout(onComplete, 900);
      return () => window.clearTimeout(quickTimer);
    }

    // 7.0s total cinematic sequence:
    // 0.0s -> 5.3s: Drawing architectural house + free large title over softly emerging hero photo
    // 5.3s -> 6.5s: Hero image brightens & sharpens while SVG stroke + intro text dissolve cleanly
    // 6.5s -> 7.0s: Full overlay crossfades away into the live Hero
    const mergeTimer = window.setTimeout(() => setPhase('merge'), 5300);
    const exitTimer = window.setTimeout(() => setPhase('exiting'), 6350);
    const doneTimer = window.setTimeout(onComplete, 7000);

    return () => {
      window.clearTimeout(mergeTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete, prefersReduced]);

  return (
    <AnimatePresence>
      <motion.div
        role="presentation"
        aria-label="Abertura cinematográfica UP Seven Imóveis RJ"
        initial={{ opacity: 1 }}
        animate={{ opacity: phase === 'exiting' ? 0 : 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[100] bg-[#060F1C] text-[#FAF8F5] overflow-hidden select-none flex flex-col items-center justify-center"
      >
        {/* Real Hero Background progressively emerging & color-grading to match the house */}
        <motion.div
          initial={prefersReduced ? { opacity: 0.85, scale: 1 } : { opacity: 0.12, scale: 1.11 }}
          animate={{
            opacity: phase === 'drawing' ? 0.42 : 0.96,
            scale: phase === 'drawing' ? 1.055 : 1.015,
          }}
          transition={{ duration: phase === 'drawing' ? 4.8 : 1.6, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 pointer-events-none"
        >
          <img
            src="/src/assets/images/hero_rio_luxury_penthouse_1796229719931.jpg"
            alt=""
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        {/* Warm Sunset Ambient Glow harmonizing architectural draftsmanship with the Hero sky */}
        <motion.div
          initial={{ opacity: 0.15 }}
          animate={{ opacity: phase === 'merge' || phase === 'exiting' ? 0.1 : 0.65 }}
          transition={{ duration: 2.2, ease: 'easeInOut' }}
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 70% 48% at 50% 42%, rgba(200, 157, 70, 0.24) 0%, rgba(11, 25, 44, 0.72) 56%, rgba(6, 15, 28, 0.94) 100%)',
          }}
        />

        {/* Deep Architectural Scrim matching Hero gradient at end of intro */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(6,15,28,0.58) 0%, rgba(11,25,44,0.28) 48%, rgba(11,25,44,0.88) 100%)',
          }}
        />

        {/* Centerpiece: Free-Floating Architectural House Drawing + Large Free Site Name (NO circle, NO square) */}
        <motion.div
          animate={{
            opacity: phase === 'exiting' ? 0 : phase === 'merge' ? 0.15 : 1,
            y: phase === 'merge' || phase === 'exiting' ? -12 : 0,
            scale: phase === 'merge' || phase === 'exiting' ? 1.03 : 1,
          }}
          transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-5xl px-6 flex flex-col items-center text-center"
        >
          {/* Open-Air Architectural Villa / Coastal Penthouse Line Art (unboxed, unframed) */}
          <svg
            viewBox="0 0 720 260"
            className="w-full max-w-[660px] h-auto overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="goldDraft" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#C89D46" stopOpacity="0.15" />
                <stop offset="22%" stopColor="#E6C77E" stopOpacity="0.95" />
                <stop offset="52%" stopColor="#FAF8F5" stopOpacity="1" />
                <stop offset="78%" stopColor="#C89D46" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#C89D46" stopOpacity="0.15" />
              </linearGradient>
              <filter id="warmBloom" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2.2" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Horizon & infinity terrace baseline fading softly on both sides */}
            <motion.path
              d="M 28 214 L 692 214"
              stroke="url(#goldDraft)"
              strokeWidth="1.25"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.85 }}
              transition={{ duration: 1.6, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Infinity pool reflection / coastal water deck */}
            <motion.path
              d="M 150 232 L 570 232 M 225 244 L 495 244"
              stroke="#C89D46"
              strokeWidth="0.9"
              strokeOpacity="0.55"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.6 }}
              transition={{ duration: 1.4, delay: 1.9, ease: 'easeOut' }}
            />

            {/* Main architectural pitched crown & cantilevered upper pavilion */}
            <motion.path
              d="M 118 148 L 284 74 L 418 128 L 594 128"
              stroke="url(#goldDraft)"
              strokeWidth="2.1"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#warmBloom)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2.1, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Secondary architectural soffit & floating balcony overhang */}
            <motion.path
              d="M 156 148 L 418 148 L 566 148 M 204 110 L 360 110 L 402 128"
              stroke="#E6C77E"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.9 }}
              transition={{ duration: 1.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Floor-to-ceiling glass columns & terrace balustrade mullions */}
            <motion.path
              d="M 176 148 L 176 214 M 234 122 L 234 214 M 284 74 L 284 214 M 342 104 L 342 214 M 418 128 L 418 214 M 486 148 L 486 214 M 548 148 L 548 214"
              stroke="#FAF8F5"
              strokeWidth="1.05"
              strokeOpacity="0.78"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.85 }}
              transition={{ duration: 1.75, delay: 1.25, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Cantilever terrace slab & warm sunset glass horizon line */}
            <motion.path
              d="M 96 184 L 624 184"
              stroke="#C89D46"
              strokeWidth="1.35"
              strokeOpacity="0.82"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.9 }}
              transition={{ duration: 1.5, delay: 1.65, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Minimalist architectural palm / coastal breeze accent on left */}
            <motion.path
              d="M 118 214 Q 112 182 102 158 M 102 158 Q 84 150 72 156 M 102 158 Q 92 142 108 134 M 102 158 Q 118 148 128 156"
              stroke="#C89D46"
              strokeWidth="1"
              strokeOpacity="0.65"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.7 }}
              transition={{ duration: 1.4, delay: 2.15, ease: 'easeOut' }}
            />
          </svg>

          {/* Large, completely free Official Transparent Logo — zero box, zero circle, zero border */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.35, delay: 1.85, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 md:mt-5 flex flex-col items-center space-y-3"
          >
            <img
              src="/src/assets/images/logo_up_seven_oficial.png"
              alt={brandName}
              decoding="async"
              fetchPriority="high"
              className="w-[270px] sm:w-[360px] md:w-[440px] h-auto object-contain bg-transparent select-none drop-shadow-[0_10px_32px_rgba(0,0,0,0.8)]"
            />
            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, letterSpacing: '0.52em' }}
              animate={{ opacity: 1, letterSpacing: '0.38em' }}
              transition={{ duration: 1.3, delay: 2.55, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm md:text-base uppercase text-[#C89D46] font-medium drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]"
            >
              RIO DE JANEIRO
            </motion.p>
            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 0.88 }}
              transition={{ duration: 1.15, delay: 3.25 }}
              className="pt-1 text-xs sm:text-sm tracking-[0.18em] uppercase text-white/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.8)]"
            >
              {tagline}
            </motion.p>
          </motion.div>
        </motion.div>

        {/* Minimal progress line + unobtrusive skip action */}
        <div className="absolute bottom-8 inset-x-0 z-20 px-6 md:px-12 flex items-center justify-between max-w-[1440px] mx-auto">
          <div className="w-36 sm:w-48 h-[1px] bg-white/15 overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: prefersReduced ? 0.8 : 6.5, ease: 'linear' }}
              style={{ transformOrigin: '0% 50%' }}
              className="w-full h-full bg-[#C89D46]"
            />
          </div>

          <button
            type="button"
            onClick={onComplete}
            className="text-[11px] uppercase tracking-[0.22em] text-white/80 hover:text-[#0B192C] hover:bg-[#C89D46] border border-white/25 hover:border-[#C89D46] rounded-full px-4 py-1.5 transition-all"
          >
            Pular introdução
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
