import Container from '../components/ui/Container.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import ContactForm from '../components/ContactForm.jsx';

export default function ContactSection() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeading center className="mb-12" eyebrow="Get In Touch" title="Send Us a Message" />
        <Reveal className="mx-auto max-w-[760px]">
          <ContactForm />
        </Reveal>
      </Container>
    </section>
  );
}
