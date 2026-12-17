import Container from '../components/ui/Container.jsx';
import Eyebrow from '../components/ui/Eyebrow.jsx';
import Button from '../components/ui/Button.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Carousel from '../components/ui/Carousel.jsx';
import EventRow from '../components/cards/EventRow.jsx';
import { events, eventSlides } from '../data.js';

export default function Events() {
  return (
    <section className="py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-[1.2fr_0.8fr]">
          {/* Left: aligned content */}
          <div>
            <Reveal>
              <Eyebrow>Our School Events</Eyebrow>
              <h2 className="mb-3 text-[clamp(1.9rem,3.4vw,2.7rem)] font-bold tracking-tight text-ink">
                What’s happening at FITT
              </h2>
              <p className="mb-8 max-w-[520px] text-[1.02rem] text-body">
                From science exhibitions to inter-house sports, there’s always something exciting
                going on. Here’s what’s coming up next.
              </p>
            </Reveal>

            <div className="grid gap-4">
              {events.slice(0, 2).map((e, i) => (
                <Reveal key={e.title} delay={i}>
                  <EventRow {...e} />
                </Reveal>
              ))}
            </div>

            <Reveal delay={2}>
              <div className="mt-8">
                <Button to="/event">More Events</Button>
              </div>
            </Reveal>
          </div>

          {/* Right: auto image carousel */}
          <Reveal delay={1}>
            <div className="relative aspect-square overflow-hidden rounded-[36px_36px_36px_90px] shadow-cardlg">
              <Carousel images={eventSlides} interval={3500} className="h-full w-full" />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
