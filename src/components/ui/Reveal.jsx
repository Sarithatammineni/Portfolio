import useReveal from '../../hooks/useReveal.js';

/** Fade + slide in when the element scrolls into view. */
export default function Reveal({ children, delay = 0, y = 18, className = '', once = true }) {
  const { ref, shown } = useReveal(once);

  return (
    <div
      ref={ref}
      className={`reveal ${shown ? 'is-revealed' : ''} ${className}`}
      style={{ '--reveal-y': `${y}px`, '--reveal-delay': `${delay}s` }}
    >
      {children}
    </div>
  );
}
