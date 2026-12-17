import { Link } from 'react-router-dom';

export default function PostCard({ slug, date, title, img, excerpt, to }) {
  // Link to the individual post page unless an explicit `to` is given.
  const href = to || (slug ? `/blog/${slug}` : '/blog');
  return (
    <Link
      to={href}
      className="group flex h-full flex-col overflow-hidden rounded-[20px]  bg-white  transition-all duration-300 hover:-translate-y-2 hover:shadow-card"
    >
      <div className="aspect-[16/10] overflow-hidden">
        <img
          src={img}
          alt={title}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.07]"
        />
      </div>
      <div className="flex flex-1 flex-col px-6 pb-7 pt-[22px]">
        <span className="text-[0.8rem] font-semibold uppercase tracking-wide text-accent">{date}</span>
        <h3 className="mb-2.5 mt-2 text-[1.18rem] font-bold text-ink transition-colors group-hover:text-primary">
          {title}
        </h3>
        <p className="flex-1 text-[0.92rem] text-body">{excerpt}</p>
        <span className="mt-2 text-[0.9rem] font-semibold text-[#F76581]">Read more →</span>
      </div>
    </Link>
  );
}
