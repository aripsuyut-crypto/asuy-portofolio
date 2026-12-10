import { useEffect, useState } from 'react';

// Efek mengetik: mengetik kata, menghapus, lalu pindah ke kata berikutnya.
export default function TypingText({ words, speed = 90, pause = 1400 }) {
  const [index, setIndex] = useState(0);
  const [text, setText] = useState('');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index % words.length];
    let delay = deleting ? speed / 2 : speed;

    if (!deleting && text === word) delay = pause;

    const id = setTimeout(() => {
      if (!deleting && text === word) {
        setDeleting(true);
        return;
      }
      if (deleting && text === '') {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
        return;
      }
      setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
    }, delay);

    return () => clearTimeout(id);
  }, [text, deleting, index, words, speed, pause]);

  return (
    <span className="text-accent">
      {text}
      <span className="ml-0.5 inline-block h-[0.9em] w-[2px] animate-pulse bg-accent align-middle" />
    </span>
  );
}
