export function Photo({
  caption,
  src,
  className = "",
}: {
  caption: string;
  src?: string;
  className?: string;
}) {
  return (
    <div className={`photo-tint relative flex aspect-[4/3] items-end overflow-hidden p-4 ${className}`} role="img" aria-label={caption}>
      {src && (
        <img
          src={src}
          alt={caption}
          className="absolute inset-0 h-full w-full object-cover"
          loading="lazy"
        />
      )}
      <span className="relative z-10 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-white drop-shadow-md">
        {caption}
      </span>
    </div>
  );
}
