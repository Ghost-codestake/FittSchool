import Container from '../components/ui/Container.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import DualCta from '../sections/DualCta.jsx';
import ContactForm from '../components/ContactForm.jsx';
import InfoCard from '../components/cards/InfoCard.jsx';
import FaqSection from '../sections/FaqSection.jsx';
import { school } from '../data.js';
import PageBanner from '../components/layout/PageBanner.jsx';

export default function Contact() {
  return (
    <main>
      <PageBanner title="Contact Us" crumb="Contact" image="/images/contact-hero.jpg" />

      <section className="py-24">
        <Container>
          <div className="grid items-start gap-12 md:grid-cols-2">
            <Reveal>
              <SectionHeading
                eyebrow="Get In Touch"
                title="We’d love to hear from you"
                lead="Have a question about admissions, fees or a tour? Send us a message and our team will respond promptly."
                className="mb-7"
              />
              <InfoCard icon="📞" title="Call Us">
                <a href={`tel:${school.phone.replace(/\s/g, '')}`}>{school.phone}</a>
              </InfoCard>
              <InfoCard icon="✉️" title="Email Us">
                <a href={`mailto:${school.email}`}>{school.email}</a>
              </InfoCard>
              <InfoCard icon="📍" title="Visit Us">{school.address}</InfoCard>
            </Reveal>

            <Reveal delay={1}>
              <ContactForm />
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="bg-bgsoft py-16">
        <Container>
          <Reveal>
            <div className="overflow-hidden rounded-[32px] shadow-card">
              <iframe
                title="FITT Global School location"
                src="https://www.google.com/maps?q=Idowu+Estate+Oke+Ira+Nla+Ajah+Lagos&output=embed"
                width="100%"
                height="380"
                style={{ border: 0, display: 'block' }}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      <FaqSection />
      <DualCta />
    </main>
  );
}
