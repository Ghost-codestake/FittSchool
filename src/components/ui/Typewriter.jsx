import { useEffect, useState } from 'react';

// Types each phrase out, pauses, deletes it, then moves to the next — looping.
// Respects prefers-reduced-motion (shows the first phrase statically).
export default function Typewriter({
  words = [],
  className = '',
  typingSpeed = 75,
  deletingSpeed = 40,
  pause = 1600,
}) {
  const [reduce] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    if (reduce || words.length === 0) return;
    const current = words[index % words.length];

    // Reached full word -> pause, then start deleting.
    if (!deleting && subIndex === current.length) {
      const t = setTimeout(() => setDeleting(true), pause);
      return () => clearTimeout(t);
    }
    // Fully deleted -> advance to the next word.
    if (deleting && subIndex === 0) {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
      return;
    }
    const t = setTimeout(() => {
      setSubIndex((s) => s + (deleting ? -1 : 1));
    }, deleting ? deletingSpeed : typingSpeed);
    return () => clearTimeout(t);
  }, [subIndex, deleting, index, words, reduce, typingSpeed, deletingSpeed, pause]);

  if (reduce) {
    return <span className={className}>{words[0]}</span>;
  }

  const text = (words[index % words.length] || '').substring(0, subIndex);

  return (
    <span className={className}>
      {text}
      <span className="ml-0.5 inline-block animate-pulse font-normal">|</span>
    </span>
  );
}