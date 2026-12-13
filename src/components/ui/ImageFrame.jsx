/**
 * Shows an image in a fixed frame, with a slow zoom on hover.
 */
export default function ImageFrame({ src, alt, ratio = 'aspect-[4/3]', className = '', imgClassName = '', children }) {
  return (
    <div className={`group/img relative overflow-hidden rounded-xl border border-white/[0.07] bg-panel ${ratio} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className={`h-full w-full object-cover ${imgClassName} transition-transform duration-[900ms] ease-out group-hover/img:scale-[1.04]`}
      />
      {children}
    </div>
  );
}
