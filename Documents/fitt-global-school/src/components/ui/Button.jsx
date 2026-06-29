import { Link } from 'react-router-dom';

const variants = {
  primary: 'bg-primary text-white shadow-[0_14px_30px_rgba(86,80,159,0.30)] hover:bg-primary-dark',
  accent: 'bg-[#FBE2DB] text-ink hover:shadow-[0_14px_28px_rgba(86,80,159,0.28)]',
  ghost: 'border-[1.5px] border-line text-ink hover:border-primary hover:text-primary',
  light: 'bg-white text-primary hover:shadow-card',
};

export default function Button({ to, href, variant = 'primary', className = '', children, ...rest }) {
  const cls = `inline-flex items-center justify-center gap-2.5 rounded-[12px] px-7 py-3.5 text-[0.98rem] font-semibold whitespace-nowrap transition-all duration-300 hover:-translate-y-0.5 ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={cls} {...rest}>
        {children}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={cls} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <button className={cls} {...rest}>
      {children}
    </button>
  );
}
