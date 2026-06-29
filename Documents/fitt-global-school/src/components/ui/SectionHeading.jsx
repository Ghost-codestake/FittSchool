import Eyebrow from './Eyebrow.jsx';

export default function SectionHeading({ eyebrow, title, lead, center = false, className = '' }) {
  return (
    <div className={`${center ? 'text-center' : ''} ${className}`}>
      {eyebrow && <Eyebrow center={center}>{eyebrow}</Eyebrow>}
      {title && (
        <h2 className="mb-4 text-[clamp(1.9rem,3.4vw,2.7rem)] font-bold tracking-tight text-[#56509F]">
          {title}
        </h2>
      )}
      {lead && (
        <p className={`max-w-[620px] text-[1.05rem] text-body ${center ? 'mx-auto' : ''}`}>{lead}</p>
      )}
    </div>
  );
}
