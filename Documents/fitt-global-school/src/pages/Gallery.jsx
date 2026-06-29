import Container from '../components/ui/Container.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import GalleryGroup from '../components/GalleryGroup.jsx';
import { galleryGroups } from '../data.js';
import PageBanner from '../components/layout/PageBanner.jsx';
import ContactFaq from '../sections/ContactFaq.jsx';
import DualCta from '../sections/DualCta.jsx';

export default function Gallery() {
  return (
    <main>
      <PageBanner title="Our Memories" crumb="Gallery" image="/images/full-gallery/gallery-hero.webp" />

      <section className="py-24">
        <Container>
          <SectionHeading
            center
            className="mb-16"
            eyebrow="Astonishing Moments"
            title="Life at FITT Global School"
            lead="Explore moments from our classrooms, sports, cultural days and adventures."
          />

          <div className="grid gap-20">
            {galleryGroups.map((group, i) => (
              <Reveal key={group.title} delay={i % 2}>
                <GalleryGroup title={group.title} images={group.images} />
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
