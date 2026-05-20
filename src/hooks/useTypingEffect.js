import { useState, useEffect } from 'react';

/**
 * Cycles through an array of strings with a typewriter effect.
 * @param {string[]} strings - Array of strings to cycle through
 * @param {number} typeSpeed  - ms per character while typing
 * @param {number} deleteSpeed - ms per character while deleting
 * @param {number} pauseMs   - ms to pause after fully typed
 * @returns {string} current display text
 */
export function useTypingEffect(strings, typeSpeed = 70, deleteSpeed = 40, pauseMs = 2000) {
  const [displayed, setDisplayed] = useState('');
  const [index, setIndex]         = useState(0);
  const [charIdx, setCharIdx]     = useState(0);
  const [deleting, setDeleting]   = useState(false);

  useEffect(() => {
    const current = strings[index];

    if (!deleting) {
      if (charIdx < current.length) {
        const t = setTimeout(() => setCharIdx((c) => c + 1), typeSpeed);
        return () => clearTimeout(t);
      } else {
        const t = setTimeout(() => setDeleting(true), pauseMs);
        return () => clearTimeout(t);
      }
    } else {
      if (charIdx > 0) {
        const t = setTimeout(() => setCharIdx((c) => c - 1), deleteSpeed);
        return () => clearTimeout(t);
      } else {
        setDeleting(false);
        setIndex((i) => (i + 1) % strings.length);
      }
    }
  }, [charIdx, deleting, index, strings, typeSpeed, deleteSpeed, pauseMs]);

  useEffect(() => {
    setDisplayed(strings[index].slice(0, charIdx));
  }, [charIdx, index, strings]);

  return displayed;
}
