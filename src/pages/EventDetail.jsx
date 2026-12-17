import { useParams, Link, Navigate } from 'react-router-dom';
import Container from '../components/ui/Container.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import PageHero from '../components/layout/PageHero.jsx';
import RelatedPanel from '../components/RelatedPanel.jsx';
import MetaItem from '../components/ui/MetaItem.jsx';
import ContactFaq from '../sections/ContactFaq.jsx';
import DualCta from '../sections/DualCta.jsx';
import { Calendar, Clock, Pin, Phone } from '../components/ui/icons.jsx';
import { getEventBySlug, getRelatedEvents } from '../eventsData.js';
import { posts, school } from '../data.js';

export default function EventDetail() {
  const { slug } = useParams();
  const ev = getEventBySlug(slug);

  // Unknown slug -> back to the events list.
  if (!ev) return <Navigate to="/event" replace />;

  const images = ev.images && ev.images.length ? ev.images : [ev.listImage];
  const main = images[0];
  const side = images.slice(1, 3);

  const newsItems = posts.slice(0, 4).map((p) => ({
    img: p.img,
    title: p.title,
    date: p.date,
    to: `/blog/${p.slug}`,
  }));

  const relatedEvents = getRelatedEvents(ev.slug).map((e) => ({
    img: e.listImage,
    title: e.title,
    date: e.date,
    to: `/event/${e.slug}`,
  }));

  return (
    <main>
      <PageHero
        title={ev.title}
        crumb={
          <>
            <Link to="/event" className="text-primary">
              Event
            </Link>{' '}
            / {ev.title}
          </>
        }
      />

      {/* Images + Related News */}
      <section className="py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
            <Reveal>
              <div className="grid gap-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,2fr)]">
                {side.length > 0 && (
                  <div className="order-2 grid grid-cols-2 gap-3 lg:order-1 lg:grid-cols-1">
                    {side.map((src, i) => (
                      <img
                        key={i}
                        src={src}
                        alt={`${ev.title} photo ${i + 2}`}
                        className="h-[124px] w-full rounded-2xl object-cover lg:h-[212px]"
                      />
                    ))}
                  </div>
                )}
                <img
                  src={main}
                  alt={ev.title}
                  className="order-1 h-64 w-full rounded-2xl object-cover sm:h-80 lg:order-2 lg:h-[440px]"
                />
              </div>
            </Reveal>

            <Reveal delay={1}>
              <RelatedPanel title="Related News" variant="news" items={newsItems} />
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Description + Related Events */}
      <section className="pb-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
            <Reveal>
              <h2 className="mb-1 text-[clamp(1.6rem,3vw,2.2rem)] font-bold tracking-tight text-ink">
                {ev.title}
              </h2>
              <h3 className="mb-5 text-[1.1rem] font-semibold text-ink">Description of the event</h3>

              <div className="mb-7 grid max-w-xl gap-3 sm:grid-cols-2">
                <MetaItem icon={Calendar} label="Start day" value={ev.startDay} />
                <MetaItem icon={Phone} label="Phone" value={school.phone} />
                <MetaItem icon={Clock} label="Time" value={ev.time} />
                <MetaItem icon={Pin} label="Address" value={ev.address} />
                <MetaItem icon={Pin} label="Venue" value={ev.venue} />
              </div>

              <p className="text-body">{ev.description}</p>
            </Reveal>

            <Reveal delay={1}>
              <RelatedPanel title="Related Events" variant="events" items={relatedEvents} />
            </Reveal>
          </div>
        </Container>
      </section>

      <ContactFaq />
      <DualCta />
    </main>
  );
}
