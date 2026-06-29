import { Link } from 'react-router-dom';
import MetaItem from '../ui/MetaItem.jsx';
import { Calendar, Clock, Pin } from '../ui/icons.jsx';

export default function EventListCard({ ev }) {
  return (
    <Link
      to={`/event/${ev.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-soft transition duration-300 hover:-translate-y-1 hover:shadow-card sm:flex-row"
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden sm:aspect-auto sm:w-44 sm:flex-none sm:self-stretch">
        <img
          src={ev.listImage}
          alt={ev.title}
          className="absolute inset-0 h-full w-full object-cover"
        />
      </div>
      <div className="flex flex-col gap-2 p-5">
        <h3 className="text-[1.15rem] font-bold leading-snug text-ink transition-colors group-hover:text-primary">
          {ev.title}
        </h3>
        <MetaItem icon={Calendar} label="Start day" value={ev.startDay} />
        <MetaItem icon={Clock} label="Time" value={ev.time} />
        <MetaItem icon={Pin} label="Address" value={ev.address} />
      </div>
    </Link>
  );
}