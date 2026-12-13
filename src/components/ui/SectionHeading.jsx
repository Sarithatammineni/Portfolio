import useReveal from '../../hooks/useReveal.js';

export default function SectionHeading({ index, eyebrow, title, description, align = 'left' }) {
  const { ref, shown } = useReveal(true);
  const alignment = align === 'center' ? 'items-center text-center mx-auto' : 'items-start';
  const words = String(title).split(' ');

  return (
    <div
      ref={ref}
      className={`reveal ${shown ? 'is-revealed' : ''} flex max-w-2xl flex-col gap-4 ${alignment}`}
    >
      <span className="eyebrow">
        {index && <span className="text-slate-500">{index}</span>}
        <span className="eyebrow-line" aria-hidden="true" />
        {eyebrow}
      </span>

      <h2 className="text-3xl leading-[1.15] sm:text-4xl md:text-[2.75rem]">
        {words.map((word, i) => (
          <span key={`${word}-${i}`} className="title-word" style={{ '--word-i': i }}>
            <span>{word}</span>
          </span>
        ))}
      </h2>

      {description && <p className="text-[15px] leading-relaxed text-slate-400 sm:text-base">{description}</p>}
    </div>
  );
}
