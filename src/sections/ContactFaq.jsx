import Container from '../components/ui/Container.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import ContactForm from '../components/ContactForm.jsx';
import Faq from '../components/Faq.jsx';

export default function ContactFaq() {
  return (
    <section className="bg-white py-20">
      <Container>
        <div className="grid gap-12 lg:grid-cols-2">
          <Reveal>
            <SectionHeading eyebrow="Get In Touch" title="Send Us a Message" className="mb-6" />
            <div className="rounded-2xl bg-cream p-6 sm:p-8">
              <ContactForm />
            </div>
          </Reveal>
          <Reveal delay={1}>
            <SectionHeading eyebrow="Good to Know" title="Frequently Asked Questions" className="mb-6" />
            <Faq />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
