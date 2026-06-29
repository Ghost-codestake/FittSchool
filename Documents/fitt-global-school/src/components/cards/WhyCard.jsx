import { useState } from 'react';

// Vertical card: image (or emoji fallback) on top, centred title + text.
export default function WhyCard({ icon, title, text, img, borderColor = '#56509F' }) {
  const [err, setErr] = useState(false);
  const showImg = img && !err;

  return (
    <div
      className="group flex h-full flex-col items-center rounded-[20px] border-2 border-dashed bg-white p-6 text-center shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-card"
      style={{ borderColor }}
    >
      <div className="mb-4 flex h-28 items-center justify-center">
        {showImg ? (
          <img
            src={img}
            alt={title}
            onError={() => setErr(true)}
            className="h-28 w-28 object-contain transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <span className="grid h-24 w-24 place-items-center rounded-full bg-primary-soft text-[2.6rem]">
            {icon}
          </span>
        )}
      </div>
      <h3 className="mb-2 text-[1.1rem] font-bold text-ink">{title}</h3>
      <p className="m-0 text-[0.92rem] text-body">{text}</p>
    </div>
  );
}