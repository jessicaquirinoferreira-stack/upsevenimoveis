import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

interface CinematicIntroProps {
  brandName?: string;
  tagline?: string;
  onComplete: () => void;
}

const AMBIENT_MOTES = [
  { id: 'm1', left: '16%', top: '62%', size: 3, delay: 0.4, duration: 5.2 },
  { id: 'm2', left: '28%', top: '44%', size: 2, delay: 1.1, duration: 4.8 },
  { id: 'm3', left: '44%', top: '70%', size: 3.5, delay: 0.8, duration: 5.6 },
  { id: 'm4', left: '59%', top: '38%', size: 2.5, delay: 1.4, duration: 4.9 },
  { id: 'm5', left: '72%', top: '64%', size: 3, delay: 0.5, duration: 5.4 },
  { id: 'm6', left: '84%', top: '48%', size: 2, delay: 1.8, duration: 4.6 },
];

export function CinematicIntro({
  brandName = 'UP Seven Imóveis RJ',
  tagline = 'Seu patrimônio, nossa prioridade',
  onComplete,
}: CinematicIntroProps) {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<'drawing' | 'merge' | 'exiting'>('drawing');

  useEffect(() => {
    if (prefersReduced) {
      const quickTimer = window.setTimeout(onComplete, 850);
      return () => window.clearTimeout(quickTimer);
    }

    // 7.0s cinematic sequence:
    // 0.0s -> 5.2s: Rack-focus coastal penthouse backdrop + architectural house draft + free monumental title
    // 5.2s -> 6.35s: Letterbox bars retract, architectural lines dissolve into live sun-drenched Hero frame
    // 6.35s -> 7.0s: Seamless crossfade handoff to HomePage Hero
    const mergeTimer = window.setTimeout(() => setPhase('merge'), 5200);
    const exitTimer = window.setTimeout(() => setPhase('exiting'), 6300);
    const doneTimer = window.setTimeout(onComplete, 7000);

    return () => {
      window.clearTimeout(mergeTimer);
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [onComplete, prefersReduced]);

  const cleanBrand =
    brandName.replace(/\s*Imóveis\s*RJ\s*/i, '').trim() || 'UP SEVEN';

  return (
    <AnimatePresence>
      <motion.div
        role="presentation"
        aria-label="Abertura cinematográfica UP Seven Imóveis RJ"
        initial={{ opacity: 1 }}
        animate={{ opacity: phase === 'exiting' ? 0 : 1 }}
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="fixed inset-0 z-[100] bg-[#050D19] text-[#FAF8F5] overflow-hidden select-none flex flex-col items-center justify-center"
      >
        {/* 1. Real Hero Background — Rack-focus blur-to-sharp camera dolly matching Hero silhouette */}
        <motion.div
          initial={
            prefersReduced
              ? { opacity: 0.9, scale: 1, filter: 'blur(0px) brightness(0.75)' }
              : { opacity: 0.14, scale: 1.13, filter: 'blur(14px) brightness(0.42) saturate(0.85)' }
          }
          animate={
            phase === 'drawing'
              ? {
                  opacity: 0.62,
                  scale: 1.045,
                  filter: 'blur(2.5px) brightness(0.72) saturate(1.06)',
                }
              : {
                  opacity: 0.98,
                  scale: 1,
                  filter: 'blur(0px) brightness(0.95) saturate(1.05)',
                }
          }
          transition={{
            duration: phase === 'drawing' ? 4.9 : 1.35,
            ease: [0.16, 1, 0.3, 1],
          }}
          className="absolute inset-0 pointer-events-none"
        >
          <img
            src="/src/assets/images/hero_rio_luxury_penthouse_1796229719931.jpg"
            alt=""
            className="w-full h-full object-cover object-center"
            decoding="async"
            fetchPriority="high"
          />
        </motion.div>

        {/* 2. Volumetric Sunset & Anamorphic Horizon Lighting matching Rio coastal sky */}
        <motion.div
          initial={{ opacity: 0.12 }}
          animate={{ opacity: phase === 'drawing' ? 0.72 : 0.14 }}
          transition={{ duration: 2.0, ease: 'easeInOut' }}
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 75% 46% at 50% 44%, rgba(216, 173, 86, 0.28) 0%, rgba(11, 25, 44, 0.68) 54%, rgba(5, 13, 25, 0.95) 100%)',
          }}
        />

        {/* Anamorphic golden light flare sweep across the horizon */}
        {!prefersReduced && (
          <motion.div
            initial={{ opacity: 0, x: '-35%' }}
            animate={{ opacity: [0, 0.75, 0.35, 0], x: '35%' }}
            transition={{ duration: 4.8, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-[44%] h-[2px] pointer-events-none"
            style={{
              background:
                'linear-gradient(90deg, transparent 0%, rgba(230,199,126,0.18) 25%, rgba(255,244,214,0.85) 50%, rgba(200,157,70,0.18) 75%, transparent 100%)',
              boxShadow: '0 0 36px 8px rgba(216,173,86,0.35)',
            }}
          />
        )}

        {/* Matching Hero directional scrims for seamless handoff */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'linear-gradient(180deg, rgba(11,25,44,0.52) 0%, rgba(11,25,44,0.22) 48%, rgba(11,25,44,0.88) 100%)',
          }}
        />
        <motion.div
          initial={{ opacity: 0.35 }}
          animate={{ opacity: phase === 'drawing' ? 0.45 : 0.92 }}
          transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0 pointer-events-none bg-gradient-to-r from-[#0B192C]/85 via-[#0B192C]/45 to-transparent"
        />

        {/* Floating ambient warm light motes */}
        {!prefersReduced && (
          <motion.div
            animate={{ opacity: phase === 'drawing' ? 0.9 : 0 }}
            transition={{ duration: 0.9 }}
            className="absolute inset-0 pointer-events-none"
          >
            {AMBIENT_MOTES.map((mote) => (
              <motion.span
                key={mote.id}
                style={{ left: mote.left, top: mote.top, width: mote.size, height: mote.size }}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: [0, 0.65, 0], y: -28 }}
                transition={{
                  duration: mote.duration,
                  delay: mote.delay,
                  repeat: Infinity,
                  ease: 'easeInOut',
                }}
                className="absolute rounded-full bg-[#E6C77E] blur-[0.5px]"
              />
            ))}
          </motion.div>
        )}

        {/* 3. Widescreen Cinema Letterbox Bars (smoothly open when handing off to Hero) */}
        <motion.div
          initial={{ y: 0 }}
          animate={{ y: phase === 'drawing' ? 0 : '-100%' }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute top-0 inset-x-0 h-8 sm:h-11 bg-[#03070E] z-20 pointer-events-none"
        />
        <motion.div
          initial={{ y: 0 }}
          animate={{ y: phase === 'drawing' ? 0 : '100%' }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="absolute bottom-0 inset-x-0 h-8 sm:h-11 bg-[#03070E] z-20 pointer-events-none"
        />

        {/* 4. Centerpiece: Realistic Unboxed Architectural Residence Line-Art + Free Large Site Name */}
        <motion.div
          animate={{
            opacity: phase === 'exiting' ? 0 : phase === 'merge' ? 0.08 : 1,
            y: phase === 'merge' || phase === 'exiting' ? -14 : 0,
            scale: phase === 'merge' || phase === 'exiting' ? 1.03 : 1,
          }}
          transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-full max-w-5xl px-6 flex flex-col items-center text-center"
        >
          {/* Architectural Coastal Residence Sketch matching the oceanfront terrace silhouette */}
          <svg
            viewBox="0 0 760 250"
            className="w-full max-w-[680px] h-auto overflow-visible"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="archGold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#C89D46" stopOpacity="0.08" />
                <stop offset="18%" stopColor="#E6C77E" stopOpacity="0.96" />
                <stop offset="50%" stopColor="#FAF8F5" stopOpacity="1" />
                <stop offset="82%" stopColor="#C89D46" stopOpacity="0.96" />
                <stop offset="100%" stopColor="#C89D46" stopOpacity="0.08" />
              </linearGradient>
              <linearGradient id="glassPane" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#E6C77E" stopOpacity="0.22" />
                <stop offset="100%" stopColor="#0B192C" stopOpacity="0.04" />
              </linearGradient>
              <filter id="cinemaGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="2.5" result="blur" />
                <feMerge>
                  <feMergeNode in="blur" />
                  <feMergeNode in="SourceGraphic" />
                </feMerge>
              </filter>
            </defs>

            {/* Translucent architectural glass volumes fading in gently inside structure */}
            <motion.polygon
              points="182,142 302,82 430,130 578,130 578,208 182,208"
              fill="url(#glassPane)"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.7 }}
              transition={{ duration: 1.8, delay: 2.2, ease: 'easeOut' }}
            />

            {/* Infinite coastal horizon & travertine terrace baseline */}
            <motion.path
              d="M 24 208 L 736 208"
              stroke="url(#archGold)"
              strokeWidth="1.25"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.9 }}
              transition={{ duration: 1.5, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Infinity pool water reflection lines */}
            <motion.path
              d="M 164 224 L 596 224 M 242 236 L 518 236"
              stroke="#C89D46"
              strokeWidth="0.95"
              strokeOpacity="0.6"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.65 }}
              transition={{ duration: 1.35, delay: 1.85, ease: 'easeOut' }}
            />

            {/* Primary cantilevered pitched pavilion & modern oceanfront roofline */}
            <motion.path
              d="M 124 142 L 302 68 L 436 124 L 622 124"
              stroke="url(#archGold)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              filter="url(#cinemaGlow)"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 2.0, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Architectural ceiling soffit & floating balcony overhang */}
            <motion.path
              d="M 162 142 L 594 142 M 216 106 L 382 106 L 420 124"
              stroke="#E6C77E"
              strokeWidth="1.25"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.92 }}
              transition={{ duration: 1.75, delay: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Panoramic glass facade columns & structural mullions */}
            <motion.path
              d="M 182 142 L 182 208 M 244 114 L 244 208 M 302 68 L 302 208 M 364 96 L 364 208 M 436 124 L 436 208 M 506 142 L 506 208 M 578 124 L 578 208"
              stroke="#FAF8F5"
              strokeWidth="1.05"
              strokeOpacity="0.82"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.88 }}
              transition={{ duration: 1.65, delay: 1.2, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Terrace glass railing & sunset horizon reflection */}
            <motion.path
              d="M 102 178 L 658 178"
              stroke="#C89D46"
              strokeWidth="1.35"
              strokeOpacity="0.85"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.92 }}
              transition={{ duration: 1.45, delay: 1.6, ease: [0.22, 1, 0.36, 1] }}
            />

            {/* Delicate coastal palm & terrace silhouette echoing Hero backdrop */}
            <motion.path
              d="M 122 208 Q 116 176 106 150 M 106 150 Q 86 142 74 148 M 106 150 Q 95 134 112 126 M 106 150 Q 122 140 132 148"
              stroke="#C89D46"
              strokeWidth="1.05"
              strokeOpacity="0.68"
              strokeLinecap="round"
              initial={{ pathLength: 0, opacity: 0 }}
              animate={{ pathLength: 1, opacity: 0.72 }}
              transition={{ duration: 1.35, delay: 2.05, ease: 'easeOut' }}
            />
          </svg>

          {/* Monumental, completely free Site Name typography — ZERO logo image, ZERO circle, ZERO square */}
          <motion.div
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 1.35, delay: 1.85, ease: [0.16, 1, 0.3, 1] }}
            className="mt-4 md:mt-6 space-y-2.5"
          >
            <h1 className="font-serif text-5xl sm:text-7xl md:text-8xl lg:text-[104px] font-normal tracking-[0.22em] uppercase text-[#FAF8F5] leading-none drop-shadow-[0_8px_32px_rgba(0,0,0,0.8)]">
              {cleanBrand}
            </h1>
            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, letterSpacing: '0.56em' }}
              animate={{ opacity: 1, letterSpacing: '0.42em' }}
              transition={{ duration: 1.35, delay: 2.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm sm:text-base md:text-xl uppercase text-[#E6C77E] font-medium drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)]"
            >
              IMÓVEIS RJ
            </motion.p>
            <motion.p
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0 }}
              animate={{ opacity: 0.88 }}
              transition={{ duration: 1.15, delay: 3.15 }}
              className="pt-2 text-[11px] sm:text-xs md:text-sm tracking-[0.22em] uppercase text-white/85 drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]"
            >
              {tagline}
            </motion.p>
          </motion.div>
        </motion.div>

        {/* Minimal progress line + discreet rounded skip button above bottom cinema bar */}
        <div className="absolute bottom-11 sm:bottom-14 inset-x-0 z-30 px-6 md:px-12 flex items-center justify-between max-w-[1440px] mx-auto">
          <div className="w-36 sm:w-48 h-[1px] bg-white/15 overflow-hidden">
            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: prefersReduced ? 0.8 : 6.4, ease: 'linear' }}
              style={{ transformOrigin: '0% 50%' }}
              className="w-full h-full bg-[#E6C77E]"
            />
          </div>

          <button
            type="button"
            onClick={onComplete}
            className="text-[11px] uppercase tracking-[0.22em] text-white/85 hover:text-[#0B192C] hover:bg-[#C89D46] border border-white/25 hover:border-[#C89D46] rounded-full px-5 py-1.5 backdrop-blur-sm transition-all"
          >
            Pular introdução
          </button>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
