import { Link } from 'react-router-dom';
import Container from '../ui/Container.jsx';

// Full-width image banner with a dark overlay and bottom-left title.
export default function PageBanner({ title, crumb, image }) {
  return (
    <section className="relative isolate overflow-hidden">
      <img src={image} alt="" className="absolute inset-0 h-full w-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/45 to-black/20" />
      <Container className="relative flex min-h-[260px] flex-col justify-end py-12 sm:min-h-[500px]">
        <h1 className="text-[clamp(2rem,4.5vw,3.2rem)] font-extrabold text-white">{title}</h1>
        {crumb && (
          <p className="mt-2 text-[0.95rem] text-white/85">
            <Link to="/" className="hover:text-white">Home</Link> / {crumb}
          </p>
        )}
      </Container>
    </section>
  );
}