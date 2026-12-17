// Bridges two stacked sections with a wave. `from` = colour of the section above
// (fills the top), `to` = colour of the section below (fills the wave). `flip`
// mirrors the wave horizontally for variety. No doodles, no display font — just the shape.
export default function WaveDivider({ from = '#ffffff', to = '#ffffff', flip = false, className = '' }) {
  return (
    <div aria-hidden="true" className={`leading-[0] ${className}`} style={{ backgroundColor: from }}>
      <svg
        viewBox="0 0 1440 90"
        preserveAspectRatio="none"
        fill={to}
        className={`block h-[44px] w-full sm:h-[76px] ${flip ? '-scale-x-100' : ''}`}
      >
        <path d="M0 48 C 240 96, 480 96, 720 60 C 960 24, 1200 24, 1440 56 L 1440 90 L 0 90 Z" />
      </svg>
    </div>
  );
}