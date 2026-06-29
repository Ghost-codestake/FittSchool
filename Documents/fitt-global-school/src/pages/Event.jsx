import Container from '../components/ui/Container.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import EventListCard from '../components/cards/EventListCard.jsx';
import { events } from '../eventsData.js';
import ContactFaq from '../sections/ContactFaq.jsx';
import DualCta from '../sections/DualCta.jsx';
import PageBanner from '../components/layout/PageBanner.jsx';

export default function Event() {
  return (
    <main>
      <PageBanner title="Events" crumb="Events" image="/images/gallery/img-5.webp" />



      {/* Events list */}
      <section className="py-20">
        <Container>
          <SectionHeading
            center
            className="mb-12"
            eyebrow="Mark Your Calendar"
            title="Upcoming & recent events"
            lead="From our Africa learning series to inter-house sports and parent forums — tap any event to see the full details."
          />
          <div className="grid gap-6 lg:grid-cols-2">
            {events.map((ev, i) => (
              <Reveal key={ev.slug} delay={i % 2}>
                <EventListCard ev={ev} />
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <ContactFaq />
      <DualCta />
    </main>
  );
}
