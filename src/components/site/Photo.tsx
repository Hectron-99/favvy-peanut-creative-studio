export function Photo({ caption, className = "" }: { caption: string; className?: string }) {
  return (
    <div className={`photo-tint flex aspect-[4/3] items-end p-4 ${className}`} role="img" aria-label={caption}>
      <span className="text-[0.65rem] font-medium uppercase tracking-[0.2em] text-foreground/75">{caption}</span>
    </div>
  );
}
