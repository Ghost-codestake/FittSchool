import Container from '../components/ui/Container.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import PageHero from '../components/layout/PageHero.jsx';
import PostCard from '../components/cards/PostCard.jsx';
import { posts } from '../data.js';
import ContactFaq from '../sections/ContactFaq.jsx';
import DualCta from '../sections/DualCta.jsx';

export default function Blog() {
  return (
    <main>
      <PageHero title="Blog" crumb="Blog" />

      <section className="py-24">
        <Container>
          <SectionHeading
            center
            className="mb-12"
            eyebrow="Updates"
            title="News, tips & insights"
            lead="Stories and ideas from the FITT Global School community."
          />
          <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((p, i) => (
              <Reveal key={p.slug} delay={i % 3}>
                <PostCard {...p} />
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
