export default function TestimonialCard({ name, role, img, text }) {
  return (
    <div className="relative rounded-[20px] border border-line bg-white px-7 py-[30px] shadow-soft">
      <div className="text-[3rem] font-extrabold leading-[0.6] text-accent">“</div>
      <div className="mb-2 tracking-[2px] text-accent">★★★★★</div>
      <p className="italic text-body">{text}</p>
      <div className="mt-[18px] flex items-center gap-3.5">
        <img src={img} alt={name} className="h-[52px] w-[52px] rounded-full object-cover" />
        <div>
          <b className="block text-ink">{name}</b>
          <span className="text-[0.82rem] text-muted">{role}</span>
        </div>
      </div>
    </div>
  );
}
