import { useRef, useState } from 'react';
import { faqs } from '../data.js';

function Item({ q, a, open, onToggle }) {
  const inner = useRef(null);
  return (
    <div
      className={`overflow-hidden rounded-2xl border bg-white transition-shadow ${
        open ? 'border-primary-soft shadow-soft' : 'border-line'
      }`}
    >
      <button
        className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left text-[1.02rem] font-semibold text-ink"
        onClick={onToggle}
        aria-expanded={open}
      >
        {q}
        <span
          className={`grid h-[30px] w-[30px] flex-none place-items-center rounded-full text-[1.2rem] transition-all duration-300 ${
            open ? 'rotate-45 bg-primary text-white' : 'bg-primary-soft text-primary'
          }`}
        >
          +
        </span>
      </button>
      <div
        className="overflow-hidden transition-[max-height] duration-300 ease-out"
        style={{ maxHeight: open && inner.current ? inner.current.scrollHeight + 'px' : 0 }}
      >
        <div ref={inner} className="px-6 pb-[22px] text-[0.95rem] text-body">
          {a}
        </div>
      </div>
    </div>
  );
}

export default function Faq() {
  const [open, setOpen] = useState(0);
  return (
    <div className="mx-auto grid max-w-[820px] gap-3.5">
      {faqs.map((f, i) => (
        <Item key={i} q={f.q} a={f.a} open={open === i} onToggle={() => setOpen(open === i ? -1 : i)} />
      ))}
    </div>
  );
}
