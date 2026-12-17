import { Link } from 'react-router-dom';
import { Calendar } from './ui/icons.jsx';

const headerColor = {
  news: 'bg-[#56509F]',
  events: 'bg-[#31355D]',
};

// title: panel heading
// variant: 'news' | 'events' (header colour)
// items: [{ img, title, date, to }]
export default function RelatedPanel({ title, variant = 'news', items = [] }) {
  return (
    <aside className="overflow-hidden rounded-2xl border border-line bg-white shadow-soft">
      <div className={`px-5 py-3.5 text-[1.05rem] font-bold text-white ${headerColor[variant]}`}>
        {title}
      </div>
      <div className="divide-y divide-line">
        {items.map((it, i) => (
          <Link key={i} to={it.to} className="group flex gap-3 p-4 transition-colors hover:bg-bgsoft">
            <img src={it.img} alt="" className="h-16 w-16 flex-none rounded-lg object-cover" />
            <div className="min-w-0">
              <h4 className="text-[0.95rem] font-semibold leading-snug text-ink transition-colors group-hover:text-primary">
                {it.title}
              </h4>
              <div className="mt-1 flex items-center gap-1.5 text-[0.8rem] text-muted">
                <Calendar className="h-3.5 w-3.5" /> {it.date}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </aside>
  );
}
