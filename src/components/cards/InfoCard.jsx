export default function InfoCard({ icon, title, children }) {
  return (
    <div className="mb-4 flex items-start gap-4 rounded-[20px] border border-line bg-white p-[22px] shadow-soft">
      <span className="grid h-[50px] w-[50px] flex-none place-items-center rounded-2xl bg-primary-soft text-[1.3rem] text-primary">
        {icon}
      </span>
      <div>
        <b className="block text-ink">{title}</b>
        <span className="text-[0.92rem] text-body">{children}</span>
      </div>
    </div>
  );
}
