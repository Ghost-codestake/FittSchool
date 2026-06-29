// Continuous vertical marquee. Images scroll upward (bottom -> top).
// The list is duplicated so the loop is seamless; the track animates -50%.
export default function VerticalMarquee({ images = [], className = '', duration = '28s', fadeColor = '#ffffff' }) {
  const loop = [...images, ...images];

  return (
    <div className={`relative overflow-hidden ${className}`}>
      <div
        className="flex flex-col gap-4 animate-marquee-up will-change-transform motion-reduce:animate-none"
        style={{ animationDuration: duration }}
      >
        {loop.map((src, i) => (
          <img
            key={i}
            src={src}
            alt=""
            className="w-full rounded-2xl object-cover shadow-soft"
            loading="lazy"
          />
        ))}
      </div>

      {/* top & bottom fade masks */}
      {/* <div
        className="pointer-events-none absolute inset-x-0 top-0 h-20"
        style={{ background: `linear-gradient(to bottom, ${fadeColor}, transparent)` }}
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20"
        style={{ background: `linear-gradient(to top, ${fadeColor}, transparent)` }}
      /> */}
    </div>
  );
}
