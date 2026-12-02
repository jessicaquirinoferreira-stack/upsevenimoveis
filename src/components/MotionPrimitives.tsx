import React, { useEffect, useRef, useState } from 'react';
import {
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from 'motion/react';
import { ArrowUp } from 'lucide-react';

interface RevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
}

export function ScrollReveal({ children, className = '', delay = 0, y = 20 }: RevealProps) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface ImageMaskProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function ImageMaskReveal({ children, className = '', delay = 0.05 }: ImageMaskProps) {
  const prefersReduced = useReducedMotion();
  return (
    <motion.div
      initial={
        prefersReduced
          ? { opacity: 1 }
          : { opacity: 0, clipPath: 'inset(5% 0% 0% 0%)', scale: 1.02 }
      }
      whileInView={{ opacity: 1, clipPath: 'inset(0% 0% 0% 0%)', scale: 1 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SplitTextProps {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3';
}

export function SplitTextReveal({ text, className = '', as = 'h2' }: SplitTextProps) {
  const prefersReduced = useReducedMotion();
  const Tag = motion[as];

  return (
    <Tag
      initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {text}
    </Tag>
  );
}

export function ParallaxBackdrop({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start start', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], prefersReduced ? [0, 0] : [0, 56]);
  const hasPosition = /\b(absolute|fixed|sticky|relative)\b/.test(className);

  return (
    <div ref={ref} className={`${hasPosition ? '' : 'relative '}overflow-hidden ${className}`}>
      <motion.div style={{ y, willChange: 'transform' }} className="w-full h-[112%] -mt-[4%]">
        {children}
      </motion.div>
    </div>
  );
}

export function CounterNumber({ value }: { value: string | number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  const prefersReduced = useReducedMotion();

  const numericTarget =
    typeof value === 'number' ? value : parseInt(String(value).replace(/\D/g, ''), 10);
  const isPureNumeric = typeof value === 'number' || /^\d+$/.test(String(value).trim());
  const [display, setDisplay] = useState<number>(
    isPureNumeric && !prefersReduced ? 0 : numericTarget || 0
  );

  useEffect(() => {
    if (!inView || !isPureNumeric || prefersReduced || Number.isNaN(numericTarget)) {
      if (!Number.isNaN(numericTarget)) setDisplay(numericTarget);
      return;
    }

    const duration = 700;
    const start = performance.now();
    let frame = 0;

    const tick = (now: number) => {
      const progress = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(numericTarget * eased));
      if (progress < 1) {
        frame = requestAnimationFrame(tick);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, isPureNumeric, numericTarget, prefersReduced]);

  return (
    <span ref={ref} className="tabular-nums">
      {isPureNumeric ? display : value}
    </span>
  );
}

export function ScrollProgressBar() {
  const prefersReduced = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  if (prefersReduced) return null;

  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX, transformOrigin: '0% 50%' }}
      className="fixed top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-[#C89D46] via-[#E6C77E] to-[#C89D46] z-[60] pointer-events-none"
    />
  );
}

export function FloatingScrollTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const next = window.scrollY > 560;
      setVisible((prev) => (prev === next ? prev : next));
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  if (!visible) return null;

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      aria-label="Voltar ao topo"
      className="fixed bottom-6 right-6 z-40 w-11 h-11 rounded-full bg-[#0B192C]/90 border border-[#C89D46]/50 text-[#C89D46] shadow-lg hover:bg-[#C89D46] hover:text-[#0B192C] transition-all duration-200 flex items-center justify-center"
    >
      <ArrowUp className="w-4 h-4" />
    </button>
  );
}
