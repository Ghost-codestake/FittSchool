import Container from '../components/ui/Container.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import WhyCard from '../components/cards/WhyCard.jsx';
import { whyUs } from '../data.js';

// Per-card images (top of each card). Drop files into public/images/why/.
// Until they exist, each card gracefully shows its emoji instead.
const whyImages = [
  '/images/why/img1.png',
  '/images/why/img2.png',
  '/images/why/img3.png',
  '/images/why/img4.png',
];

// Dashed border colours, alternating brand purple / navy.
const borders = ['#F83F37', '#64D422', '#2D79FA', '#F55994'];

export default function WhyUs() {
  return (
    <section className="bg-white py-24">
      <Container>
        <SectionHeading
          center
          className="mb-12"
          eyebrow="The School for Your Children"
          title="Why Choose Us?"
        />
        <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {whyUs.map((w, i) => (
            <Reveal key={w.title} delay={i % 4}>
              <WhyCard {...w} img={whyImages[i]} borderColor={borders[i % borders.length]} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}