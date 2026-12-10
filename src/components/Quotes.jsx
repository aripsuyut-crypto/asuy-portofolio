import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useLang } from '../context.jsx';
import { quotes } from '../data.js';

// Kutipan yang bergantian setiap 7 detik.
export default function Quotes() {
  const { tr } = useLang();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % quotes.length), 7000);
    return () => clearInterval(id);
  }, []);

  const quote = quotes[index];

  return (
    <section className="mx-auto max-w-3xl px-5 py-16 text-center">
      <div className="mx-auto mb-10 h-px w-16 bg-accent" />
      <AnimatePresence mode="wait">
        <motion.blockquote
          key={index}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.5 }}
        >
          <p className="font-display text-2xl leading-snug sm:text-3xl">“{tr(quote.text)}”</p>
          <footer className="mt-4 text-sm text-muted">— {quote.by}</footer>
        </motion.blockquote>
      </AnimatePresence>
    </section>
  );
}
