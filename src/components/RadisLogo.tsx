interface RadisLogoProps {
  className?: string;
}

/**
 * Official metallic gold Radis "R" emblem rendered from the brand's
 * supplied high-resolution logo asset, centered cleanly on the emblem
 * and blended seamlessly into dark navy / obsidian surfaces.
 */
export function RadisLogo({ className = 'w-11 h-11' }: RadisLogoProps) {
  return (
    <span
      className={`relative inline-block overflow-hidden rounded-[3px] shrink-0 select-none ${className}`}
      aria-hidden="true"
    >
      <img
        src="/assets/aistudio/radis_logo_5a8574ac.png"
        alt="لوگوی رسمی شرکت بازرگانی و توسعه کسب‌وکار رادیس"
        draggable={false}
        className="w-full h-full object-cover mix-blend-lighten brightness-110 contrast-115 pointer-events-none"
        style={{
          transformOrigin: 'center center',
          transform: 'scale(2.55) translate(-2%, 13%)',
        }}
      />
    </span>
  );
}
