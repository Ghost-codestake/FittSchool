export default function Eyebrow({ children, center = false, className = '' }) {
  return (
    <span
      className={`mb-3.5 inline-flex items-center gap-2 text-[0.82rem] font-semibold uppercase tracking-[0.12em] text-[#31355D] ${className}`}
    >
      {!center && <span className="h-0.5 w-6 rounded bg-accent" />}
      {children}
    </span>
  );
}
