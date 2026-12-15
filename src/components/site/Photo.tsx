export function Photo({
  caption,
  src,
  className = "",
  aspectClass = "aspect-[4/3]",
  width,
  height,
  highPriority = false,
}: {
  caption: string;
  src?: string | undefined;
  className?: string;
  aspectClass?: string;
  width?: number | undefined;
  height?: number | undefined;
  highPriority?: boolean;
}) {
  return (
    <div className={`photo-tint relative flex ${aspectClass} items-end overflow-hidden p-4 ${className}`} role="img" aria-label={caption}>
      {src && (
        <img
          src={src}
          alt={caption}
          className="absolute inset-0 h-full w-full object-cover"
          loading={highPriority ? "eager" : "lazy"}
          {...(width !== undefined ? { width } : {})}
          {...(height !== undefined ? { height } : {})}
          {...(highPriority ? { fetchPriority: "high" as const } : {})}
        />
      )}
      <span className="relative z-10 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-white drop-shadow-md">
        {caption}
      </span>
    </div>
  );
}
