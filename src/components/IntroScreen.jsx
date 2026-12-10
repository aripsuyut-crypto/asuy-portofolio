import { useEffect } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { useLang } from '../context.jsx';
import { quotes } from '../data.js';

// Intro sekitar 4,6 detik: huruf muncul bertahap, garis berjalan, lalu kutipan tampil.
export default function IntroScreen({ onDone }) {
  const reduce = useReducedMotion();
  const { tr } = useLang();
  const quote = quotes[0];
  const letters = 'ASUY'.split('');

  useEffect(() => {
    const id = setTimeout(onDone, reduce ? 0 : 4600);
    return () => clearTimeout(id);
  }, [onDone, reduce]);

  return (
    <motion.div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center gap-10 bg-bg px-6"
      exit={{ opacity: 0, transition: { duration: 0.8 } }}
    >
      <div className="flex gap-1 font-display text-6xl font-bold text-accent sm:text-7xl">
        {letters.map((letter, i) => (
          <motion.span
            key={i}
            initial={{ opacity: 0, y: 28, filter: 'blur(8px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{ delay: 0.3 + i * 0.18, duration: 0.7, ease: [0.2, 0.7, 0.2, 1] }}
          >
            {letter}
          </motion.span>
        ))}
      </div>

      <div className="h-px w-56 overflow-hidden bg-line">
        <motion.div
          className="h-full origin-left bg-accent shadow-[0_0_12px_rgb(var(--accent)/0.6)]"
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.3, duration: 2.6, ease: 'easeInOut' }}
        />
      </div>

      <motion.figure
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.9, duration: 1 }}
        className="max-w-md text-center"
      >
        <blockquote className="font-display text-lg italic text-muted">“{tr(quote.text)}”</blockquote>
        <figcaption className="mt-3 text-sm text-muted">— {quote.by}</figcaption>
      </motion.figure>
    </motion.div>
  );
}
