import Container from '../components/ui/Container.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import TestimonialCard from '../components/cards/TestimonialCard.jsx';
import { testimonials } from '../data.js';

export default function Testimonials() {
  return (
    <section className="bg-bgsoft py-24">
      <Container>
        <SectionHeading
          center
          className="mb-12"
          eyebrow="Our Happy Parents"
          title="Real stories from our families"
          lead="Parents share the growth, confidence and positive transformation they see in their children at FITT Global School."
        />
        <div className="grid gap-7 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i}>
              <TestimonialCard {...t} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
