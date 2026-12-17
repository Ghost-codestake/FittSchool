import Button from '../ui/Button.jsx';

export default function EventRow({ day, month, title, type, time, to = '/event', cta = 'Details' }) {
  return (
    <div className="flex flex-wrap items-center gap-5 rounded-[20px] border border-line bg-white p-[22px] shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-card sm:flex-nowrap sm:gap-6 sm:px-[26px]">
      <div className="w-[88px] flex-none rounded-2xl bg-primary-soft px-2 py-3.5 text-center text-primary">
        <b className="block text-[1.6rem] leading-none">{day}</b>
        <span className="text-[0.78rem] uppercase tracking-wide">{month}</span>
      </div>
      <div className="min-w-0 flex-1">
        <h3 className="mb-1.5 text-[1.2rem] font-bold text-ink">{title}</h3>
        <div className="flex flex-wrap gap-3 text-[0.88rem] text-muted">
          <span className="rounded-full bg-accent-soft px-3 py-0.5 font-semibold text-ink">{type}</span>
          <span>🕗 {time}</span>
        </div>
      </div>
      <Button to={to} variant="ghost" className="ml-auto">
        {cta}
      </Button>
    </div>
  );
}
