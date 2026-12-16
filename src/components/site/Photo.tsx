import type { ReactNode } from "react";

export function Photo({
  caption,
  src,
  illustration,
  className = "",
  aspectClass = "aspect-[4/3]",
  width,
  height,
  highPriority = false,
}: {
  caption: string;
  src?: string | undefined;
  illustration?: ReactNode;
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
      {!src && illustration && (
        <div className="absolute inset-0 flex items-center justify-center text-gold">
          <div className="h-[38%] w-[38%] min-h-24 min-w-24">{illustration}</div>
        </div>
      )}
      <span className="relative z-10 text-[0.65rem] font-medium uppercase tracking-[0.2em] text-white drop-shadow-md">
        {caption}
      </span>
    </div>
  );
}
