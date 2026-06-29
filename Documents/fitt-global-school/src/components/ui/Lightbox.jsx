import { useCallback, useEffect } from 'react';

// Full-screen lightbox overlay.
// Props:
//   items: array of { src, caption }
//   index: current item index, or null when closed
//   onClose(): close the lightbox
//   onIndexChange(nextIndex): move to another item
export default function Lightbox({ items = [], index, onClose, onIndexChange }) {
  const open = index !== null && index !== undefined && index >= 0;

  const go = useCallback(
    (dir) => {
      if (!items.length) return;
      onIndexChange((index + dir + items.length) % items.length);
    },
    [index, items.length, onIndexChange]
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      else if (e.key === 'ArrowRight') go(1);
      else if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, go, onClose]);

  if (!open) return null;
  const item = items[index];

  const arrowBtn =
    'grid h-12 w-12 place-items-center rounded-full bg-white/10 text-3xl text-white backdrop-blur-sm transition hover:bg-white/25';

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col bg-black/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Image viewer"
      onClick={onClose}
    >
      {/* Top bar: counter + close */}
      <div
        className="flex items-center justify-between px-5 py-4 text-white sm:px-8"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="text-sm font-medium tabular-nums">
          {index + 1} / {items.length}
        </span>
        <button
          onClick={onClose}
          aria-label="Close"
          className="grid h-10 w-10 place-items-center rounded-full text-3xl leading-none transition hover:bg-white/15"
        >
          ✕
        </button>
      </div>

      {/* Image area with prev/next */}
      <div className="relative flex flex-1 items-center justify-center px-3 pb-2 sm:px-6">
        {items.length > 1 && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              go(-1);
            }}
            aria-label="Previous image"
            className={`absolute left-2 z-10 sm:left-6 ${arrowBtn}`}
          >
            ‹
          </button>
        )}

        <img
          src={item.src}
          alt={item.caption || 'Gallery image'}
          onClick={(e) => e.stopPropagation()}
          className="max-h-[78vh] max-w-[90vw] rounded-lg object-contain shadow-2xl"
        />

        {items.length > 1 && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              go(1);
            }}
            aria-label="Next image"
            className={`absolute right-2 z-10 sm:right-6 ${arrowBtn}`}
          >
            ›
          </button>
        )}
      </div>

      {/* Caption */}
      <div className="pb-7 pt-1 text-center text-white" onClick={(e) => e.stopPropagation()}>
        {item.caption && <p className="text-[0.95rem] font-semibold">{item.caption}</p>}
      </div>
    </div>
  );
}
