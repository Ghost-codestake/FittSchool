import { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import Container from '../ui/Container.jsx';
import Brand from './Brand.jsx';
import { Phone, Facebook, Instagram, XIcon } from '../ui/icons.jsx';
import { school } from '../../data.js';

const links = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About Us' },
  { to: '/event', label: 'Event' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/blog', label: 'Blog' },
  { to: '/contact', label: 'Contact' },
];

function Socials({ className = '' }) {
  const items = [
    [Facebook, school.socials.facebook, 'Facebook'],
    [Instagram, school.socials.instagram, 'Instagram'],
    [XIcon, school.socials.twitter, 'X'],
  ];
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {items.map(([Icon, href, label], i) => (
        <a
          key={i}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          className="grid h-8 w-8 place-items-center rounded-full bg-primary text-white transition-colors hover:bg-primary-dark"
        >
          <Icon className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const linkClass = ({ isActive }) =>
    `rounded-full px-3.5 py-2 text-[0.95rem] font-medium transition-colors ${
      isActive ? 'text-primary' : 'text-ink hover:text-primary'
    }`;

  const phoneHref = `tel:${school.phone.replace(/\s/g, '')}`;

  return (
    <header
      className={`sticky top-0 z-50 border-b border-line bg-white/95 backdrop-blur-md transition-shadow ${
        scrolled ? 'shadow-soft' : ''
      }`}
    >
      <Container className="flex min-h-[76px] items-center justify-between gap-4">
        <Brand onClick={() => setOpen(false)} />

        {/* Centre links */}
        <nav className="hidden items-center gap-1 lg:flex">
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.to === '/'} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
        </nav>

        {/* Right: phone + socials */}
        <div className="hidden items-center gap-4 lg:flex">
          <a href={phoneHref} className="flex items-center gap-2 text-[0.9rem] font-semibold text-ink transition-colors hover:text-primary">
            <Phone className="h-4 w-4 text-primary" /> {school.phone}
          </a>
          <Socials />
        </div>

        {/* Mobile toggle */}
        <button
          className="grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-[1.4rem] text-primary lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? '✕' : '☰'}
        </button>
      </Container>

      {/* Mobile menu */}
      {open && (
        <div className="border-b border-line bg-white shadow-card lg:hidden">
          <Container className="flex flex-col gap-1 py-4">
            {links.map((l) => (
              <NavLink key={l.to} to={l.to} end={l.to === '/'} onClick={() => setOpen(false)} className={linkClass}>
                {l.label}
              </NavLink>
            ))}
            <a href={phoneHref} className="mt-2 flex items-center gap-2 px-3.5 py-2 text-[0.9rem] font-semibold text-ink">
              <Phone className="h-4 w-4 text-primary" /> {school.phone}
            </a>
            <Socials className="mt-2 px-3.5" />
          </Container>
        </div>
      )}
    </header>
  );
}