import useCountUp from '../../hooks/useCountUp.js';

export default function Stat({ value, suffix = '', label }) {
  const [n, ref] = useCountUp(value);
  return (
    <div ref={ref}>
      <div className="text-[2.6rem] font-extrabold leading-none text-primary">
        {n}
        <span className="text-accent">{suffix}</span>
      </div>
      <div className="mt-1 text-[0.9rem] text-muted">{label}</div>
    </div>
  );
}
