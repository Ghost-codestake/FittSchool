import Container from '../components/ui/Container.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Faq from '../components/Faq.jsx';

export default function FaqSection({ soft = false }) {
  return (
    <section className={`py-24 ${soft ? 'bg-cream' : ''}`}>
      <Container>
        <SectionHeading center className="mb-12" eyebrow="Good to Know" title="Frequently Asked Questions" />
        <Reveal>
          <Faq />
        </Reveal>
      </Container>
    </section>
  );
}
