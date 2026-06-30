import Container from '../components/ui/Container.jsx';
import Button from '../components/ui/Button.jsx';
import Carousel from '../components/ui/Carousel.jsx';
import { heroSlides, heroAvatars } from '../data.js';

const year = new Date().getFullYear();
const nextYear = year + 1;

export default function Hero() {
  return (
    <section
      className="relative overflow-hidden bg-bgsoft"
    
    >
      <Container className="grid items-center gap-14 pb-24 pt-14 lg:grid-cols-[1.05fr_0.95fr] lg:pt-[84px]">
        {/* Copy */}
        <div>
          <span className="mb-[22px] inline-flex items-center gap-2.5 rounded-full border border-line bg-white py-2 pl-2 pr-4 text-[0.85rem] font-semibold text-ink shadow-soft">
            <span className="rounded-full bg-primary px-3 py-1 text-[0.74rem] tracking-wide text-white">Now Enrolling</span>
            {year} / {nextYear} Session
          </span>

          <h1 className="mb-5 text-[clamp(2.4rem,5.2vw,3.9rem)] font-extrabold leading-[1.08] tracking-tight text-ink">
            Where little learners grow into{' '}
            <span className="relative text-primary">
              confident leaders
              <span className="absolute inset-x-0 bottom-1 -z-10 h-3 rounded-md bg-accent/40" />
            </span>
          </h1>

          <p className="mb-[30px] max-w-[500px] text-[1.12rem] text-body">
            FITT Global School blends a warm, home-like setting with a rooted, future-ready
            curriculum — so every child in Ajah explores, plays and learns with joy from 3 months
            to 11 years.
          </p>

          <div className="mb-[34px] flex flex-wrap gap-3.5">
            <Button to="/contact">Book a Tour</Button>
            <Button to="/about" variant="ghost">Learn More →</Button>
          </div>

          <div className="flex items-center gap-[18px]">
            <div className="flex">
              {heroAvatars.map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt=""
                  className={`h-11 w-11 rounded-full border-[3px] border-white object-cover ${i > 0 ? '-ml-3.5' : ''}`}
                />
              ))}
            </div>
            <div>
              <strong className="block text-ink">120+ happy pupils</strong>
              <span className="text-[0.85rem] text-muted">trusted by families across Lagos</span>
            </div>
          </div>
        </div>

        {/* Media — auto carousel */}
        <div className="relative mx-auto w-full max-w-[460px] lg:max-w-none">
          <div className="relative aspect-[4/4.4] overflow-hidden rounded-[36px_36px_90px_36px] shadow-cardlg">
            <Carousel images={heroSlides} interval={4000} className="h-full w-full" />
          </div>

          {/* morphing blob */}
          <span className="absolute -bottom-[10%] -right-[8%] -z-10 aspect-square w-3/5 animate-morph bg-accent" />

          {/* floating badges */}
          <div className="absolute left-0 top-5 flex animate-floaty items-center gap-3 rounded-[18px] bg-white px-5 py-4 shadow-card sm:-left-7">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-primary-soft text-[1.3rem]">🎓</span>
            <div>
              <strong className="block text-[1.05rem] leading-none text-ink">10+ yrs</strong>
              <span className="text-[0.78rem] text-muted">avg. teacher experience</span>
            </div>
          </div>
          <div className="absolute bottom-9 right-0 flex animate-floaty items-center gap-3 rounded-[18px] bg-white px-5 py-4 shadow-card [animation-delay:1.4s] sm:-right-6">
            <span className="grid h-11 w-11 place-items-center rounded-xl bg-accent-soft text-[1.3rem]">🛡️</span>
            <div>
              <strong className="block text-[1.05rem] leading-none text-ink">Safe &amp; secure</strong>
              <span className="text-[0.78rem] text-muted">CCTV · gated · vetted staff</span>
            </div>
          </div>

          <span className="absolute right-[6%] top-[8%] animate-spin-slow text-[2rem] opacity-50">✦</span>
          <span className="absolute bottom-[4%] left-[2%] animate-floaty text-[1.6rem] opacity-50">★</span>
        </div>
      </Container>
    </section>
  );
}
