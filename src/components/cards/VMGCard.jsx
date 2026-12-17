const themes = {
  vision: 'bg-gradient-to-br from-primary to-[#6f69bd] text-white',
  mission: 'bg-gradient-to-br from-[#31355D] to-[#474c80] text-white',
  gcert: 'bg-gradient-to-br from-[#FBE2DB] to-[#f3cabd] text-ink',
};

export default function VMGCard({ theme = 'vision', title, number, children }) {
  return (
    <div className={`relative min-h-[280px] overflow-hidden rounded-[20px] px-[30px] py-[34px] ${themes[theme]}`}>
      <h3 className="text-[1.4rem]">{title}</h3>
      <div className="text-[0.98rem] leading-[1.7] opacity-95">{children}</div>
      {number && (
        <span className="absolute bottom-1.5 right-[18px] text-[6rem] font-extrabold leading-none opacity-[0.13]">
          {number}
        </span>
      )}
    </div>
  );
}
