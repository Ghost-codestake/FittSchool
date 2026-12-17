import Container from '../components/ui/Container.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import PageBanner from '../components/layout/PageBanner.jsx';
import Foundations from '../sections/Foundations.jsx';
import Facilities from '../sections/Facilities.jsx';
import Director from '../sections/Director.jsx';
import Events from '../sections/Events.jsx';
import GalleryPreview from '../sections/GalleryPreview.jsx';
import Testimonials from '../sections/Testimonials.jsx';
import ContactFaq from '../sections/ContactFaq.jsx';
import Typewriter from '../components/ui/Typewriter.jsx';
import DualCta from '../sections/DualCta.jsx';

const historyParagraphs = [
  'FITT Global School is an indigenous pre/primary school, offering a warm and home-like setting for children with a balanced child-teacher ratio and a focus on nurturing children’s individual attributes. Our team of teachers have an average teaching experience of 10 years.',
  'We offer a warm and welcoming learning environment for infants and young children aged between 3 months and at least 11 years. There are opportunities for children to explore and develop a yearning for learning. We encourage smooth transitions within pre-school and into the Key Stages in elementary, as well as creativity, critical thinking, independence and empathy with a focus on learning and teaching social skills.',
  'At FITT Global School, we understand how children think, learn and interact. Our contemporary curriculum is specifically designed to engage children at each age and stage from the Early Years Foundation to Key Stage 2 in order to support their growth as happy, independent, confident and capable individuals.',
  'Aside from our purpose-built educational centre which inspires learning, our anthem, school pledge and core values are key principles which guide the way we meet the particular learning needs of our children by contributing to their Godliness, Character, Exemplariness, Respectful/Responsible Nature and Trustworthiness/Timeliness.',
  'Our focus is to have a reliable preparatory ground for gaining important skills that will guide their current and future decisions. We will support parents/guardians in nurturing a strong love for God, family and society in our children.',
  'FITT Global School is a learning environment filled with passionate, dedicated and persevering staff as well as aspiring pupils. Our expectations are extremely high and we take great pride in exceeding them.',
];



export default function About() {
  return (
    <main>
      <PageBanner title="About Us" crumb="About Us" image="/images/about-us.jpg" />

      <Foundations />
      <Facilities />

      {/* Our History */}
      <section className="py-24">
        <Container>
          <Reveal className="mb-10 text-center">
            <h2 className="text-[clamp(1.9rem,3.4vw,2.7rem)] font-bold tracking-tight text-ink">Our History</h2>
            <p className="mt-2 text-[1.05rem] font-semibold">
              <span className="text-ink">FITT Global School </span>
              <Typewriter
                className="text-[#E83E8C]"
                words={[
                  'has well-equipped facilities',
                  'has a sound school culture that promotes learning',
                  'is a top-leading school!',
                ]}
              />
            </p>
          </Reveal>
          <Reveal>
            <div className="mx-auto max-w-[900px] space-y-4 text-body">
              {historyParagraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>
        </Container>
      </section>

      <Director />
      <Events />
      <GalleryPreview />
      <Testimonials />
      <ContactFaq />
      <DualCta />
    </main>
  );
}