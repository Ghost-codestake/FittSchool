import { useState } from 'react';


export default function FeatureCard({ icon, title, text, img, shape = 'rect', borderColor = '#56509F' }) {
  const [err, setErr] = useState(false);
  const showImg = img && !err;
  const isCircle = shape === 'circle';

  const frameClass = `mb-5 w-full border-2 border-dashed p-2 ${isCircle ? 'rounded-full' : 'rounded-[24px]'}`;
  const mediaClass = isCircle
    ? 'aspect-square w-full rounded-full object-cover'
    : 'h-52 w-full rounded-[18px] object-cover lg:h-56';

  return (
    <div className="flex h-full flex-col items-center text-center">
      <div className={frameClass} style={{ borderColor }}>
        {showImg ? (
          <img src={img} alt={title} onError={() => setErr(true)} className={mediaClass} />
        ) : (
          <div className={`grid place-items-center bg-primary-soft text-[3.2rem] ${mediaClass}`}>{icon}</div>
        )}
      </div>
      <h3 className="mb-2 text-[1.2rem] font-bold text-ink">{title}</h3>
      <p className="m-0 max-w-[280px] text-[0.94rem] text-body">{text}</p>
    </div>
  );
}