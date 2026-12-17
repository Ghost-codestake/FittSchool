import useCountUp from '../hooks/useCountUp.js';

export default function Stat({ value, suffix = '', label }) {
  const [n, ref] = useCountUp(value);
  return (
    <div className="stat" ref={ref}>
      <div className="stat__num">
        {n}
        <span>{suffix}</span>
      </div>
      <div className="stat__label">{label}</div>
    </div>
  );
}
