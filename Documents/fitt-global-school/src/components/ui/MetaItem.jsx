export default function MetaItem({ icon: Icon, label, value }) {
  return (
    <div className="flex items-start gap-2.5 text-[0.95rem] text-body">
      <Icon className="mt-1 h-4 w-4 flex-none text-primary" />
      <span>
        <b className="text-ink">{label}:</b> {value}
      </span>
    </div>
  );
}
