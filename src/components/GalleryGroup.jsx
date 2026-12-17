import { useEffect, useRef, useState } from 'react';
import Lightbox from './ui/Lightbox.jsx';

// One named gallery group: a large featured image on the left and a clickable
// thumbnail panel on the right. Auto-advances; click a thumb to jump; the
// fullscreen button opens the lightbox for this group.
//
// Each instance keeps its OWN active state, so groups never affect one another.
export default function GalleryGroup({ title, images = [] }) {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [lightbox, setLightbox] = useState(null);
  const panelRef = useRef(null);
  const thumbRefs = useRef([]);

  // Respect reduced-motion: start paused.
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
  }, []);

  // Autoplay (paused while the lightbox is open).
  useEffect(() => {
    if (!playing || images.length <= 1 || lightbox !== null) return;
    const id = setInterval(() => setActive((p) => (p + 1) % images.length), 3500);
    return () => clearInterval(id);
  }, [playing, images.length, lightbox]);

  // Keep the active thumbnail visible by scrolling ONLY the panel — never the
  // page. (Element.scrollIntoView would scroll the window and jump the page.)
  useEffect(() => {
    const panel = panelRef.current;
    const el = thumbRefs.current[active];
    if (!panel || !el) return;
    const pr = panel.getBoundingClientRect();
    const er = el.getBoundingClientRect();
    const vertical = panel.scrollHeight > panel.clientHeight + 1;
    if (vertical) {
      const delta = er.top - pr.top - (panel.clientHeight - el.clientHeight) / 2;
      panel.scrollTo({ top: panel.scrollTop + delta, behavior: 'smooth' });
    } else {
      const delta = er.left - pr.left - (panel.clientWidth - el.clientWidth) / 2;
      panel.scrollTo({ left: panel.scrollLeft + delta, behavior: 'smooth' });
    }
  }, [active]);

  if (!images.length) return null;
  const current = images[active];
  const ctrlBtn =
    'grid h-9 w-9 place-items-center rounded-lg bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/70';

  return (
    <div>
      <h3 className="mb-6 text-center text-[clamp(1.4rem,2.6vw,2rem)] font-bold tracking-tight text-ink">
        {title}
      </h3>

      <div className="grid overflow-hidden rounded-2xl shadow-card md:grid-cols-[1fr_268px]">
        {/* Featured image */}
        <div className="relative bg-black">
          <img
            src={current.src}
            alt={current.caption || title}
            className="h-[300px] w-full object-cover sm:h-[400px] md:h-[470px]"
          />

          {/* Controls */}
          <div className="absolute left-3 top-3 flex gap-2">
            <button className={ctrlBtn} aria-label="View fullscreen" onClick={() => setLightbox(active)}>
              ⛶
            </button>
            {images.length > 1 && (
              <button
                className={ctrlBtn}
                aria-label={playing ? 'Pause slideshow' : 'Play slideshow'}
                onClick={() => setPlaying((p) => !p)}
              >
                {playing ? '❚❚' : '►'}
              </button>
            )}
          </div>

          {current.caption && (
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent px-4 py-3">
              <span className="text-[0.9rem] font-medium text-white">{current.caption}</span>
            </div>
          )}
        </div>

        {/* Thumbnail panel — the panel itself is the only scroller
            (horizontal on mobile, vertical on desktop). */}
        <div
          ref={panelRef}
          className="overflow-x-auto bg-[#31355D] p-3 md:h-[470px] md:overflow-x-hidden md:overflow-y-auto"
        >
          <div className="flex gap-2 md:grid md:grid-cols-2">
            {images.map((im, i) => (
              <button
                key={i}
                ref={(el) => (thumbRefs.current[i] = el)}
                onClick={() => setActive(i)}
                aria-label={`Show ${im.caption || `image ${i + 1}`}`}
                aria-current={i === active}
                className={`relative aspect-square w-20 shrink-0 overflow-hidden rounded-md ring-2 transition md:w-full ${
                  i === active ? 'ring-accent' : 'ring-transparent hover:ring-white/40'
                }`}
              >
                <img src={im.src} alt="" className="h-full w-full object-cover" />
                {i !== active && <span className="absolute inset-0 bg-black/30" />}
              </button>
            ))}
          </div>
        </div>
      </div>

      <Lightbox
        items={images}
        index={lightbox}
        onClose={() => setLightbox(null)}
        onIndexChange={setLightbox}
      />
    </div>
  );
}
