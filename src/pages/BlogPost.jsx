import { useParams, Link, Navigate } from 'react-router-dom';
import Container from '../components/ui/Container.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import PageHero from '../components/layout/PageHero.jsx';
import RelatedPanel from '../components/RelatedPanel.jsx';
import { Calendar } from '../components/ui/icons.jsx';
import { getBlogBody } from '../blogContent.js';
import DualCta from '../sections/DualCta.jsx';
import ContactFaq from '../sections/ContactFaq.jsx';
import { posts } from '../data.js';

export default function BlogPost() {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);

  // Unknown slug -> back to the blog list.
  if (!post) return <Navigate to="/blog" replace />;

  const body = getBlogBody(slug) || [post.excerpt];

  const related = posts
    .filter((p) => p.slug !== slug)
    .slice(0, 4)
    .map((p) => ({ img: p.img, title: p.title, date: p.date, to: `/blog/${p.slug}` }));

  return (
    <main>
      <PageHero
        title={post.title}
        crumb={
          <>
            <Link to="/blog" className="text-primary">
              Blog
            </Link>{' '}
            / {post.title}
          </>
        }
      />

      <section className="py-16">
        <Container>
          <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
            {/* Article */}
            <Reveal>
              <article>
                <div className="mb-6 overflow-hidden rounded-[28px] shadow-card">
                  <img
                    src={post.img}
                    alt={post.title}
                    className="h-60 w-full object-cover sm:h-80 lg:h-[420px]"
                  />
                </div>

                <div className="mb-6 flex items-center gap-2 text-[0.85rem] font-semibold uppercase tracking-wide text-accent">
                  <Calendar className="h-4 w-4" /> {post.date}
                </div>

                <h1 className="mb-5 text-[clamp(1.7rem,3.2vw,2.4rem)] font-bold tracking-tight text-ink">
                  {post.title}
                </h1>

                <div className="space-y-4 text-[1.02rem] leading-[1.8] text-body">
                  {body.map((para, i) => (
                    <p key={i}>{para}</p>
                  ))}
                </div>

                <div className="mt-10">
                  <Link to="/blog" className="font-semibold text-primary">
                    ← Back to all posts
                  </Link>
                </div>
              </article>
            </Reveal>

            {/* Related news sidebar */}
            <Reveal delay={1}>
              <RelatedPanel title="Related News" variant="news" items={related} />
            </Reveal>
          </div>
        </Container>
      </section>
      <ContactFaq />
      <DualCta />
    </main>
  );
}
