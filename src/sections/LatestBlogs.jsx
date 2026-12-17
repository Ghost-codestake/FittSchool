import Container from '../components/ui/Container.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import PostCard from '../components/cards/PostCard.jsx';
import { posts } from '../data.js';

export default function LatestBlogs() {
  return (
    <section className="py-24">
      <Container>
        <SectionHeading
          center
          className="mb-12"
          eyebrow="Updates"
          title="Latest Blogs"
          lead="Latest news, updates and insights from our school."
        />
        <div className="grid gap-7 md:grid-cols-3">
          {posts.slice(0, 3).map((p, i) => (
            <Reveal key={p.slug} delay={i}>
              <PostCard {...p} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
