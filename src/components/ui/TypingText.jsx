import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/** Typewriter that cycles through a list of words with a blinking caret. */
export default function TypingText({ words = [], className = '' }) {
  const reduced = useReducedMotion();
  const [index, setIndex] = useState(0);
  const [text, setText] = useState(reduced ? words[0] ?? '' : '');
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduced || words.length === 0) return;
    const word = words[index % words.length];
    const done = text === word;
    const empty = text === '';

    let delay = deleting ? 45 : 85;
    if (done && !deleting) delay = 1600;
    if (empty && deleting) delay = 250;

    const timer = setTimeout(() => {
      if (!deleting) {
        if (done) setDeleting(true);
        else setText(word.slice(0, text.length + 1));
      } else if (empty) {
        setDeleting(false);
        setIndex((i) => (i + 1) % words.length);
      } else {
        setText(word.slice(0, text.length - 1));
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [text, deleting, index, words, reduced]);

  return (
    <span className={className} aria-live="polite">
      {text}
      <span className="ml-0.5 inline-block w-[2px] animate-pulse bg-accent align-middle" style={{ height: '1em' }} aria-hidden="true" />
    </span>
  );
}
