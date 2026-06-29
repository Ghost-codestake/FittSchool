import SectionHeading from '../components/ui/SectionHeading.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import FeatureCard from '../components/cards/FeatureCard.jsx';
import { features } from '../data.js';

// Alternating frame shapes + playful dashed-border colours (editable).
const shapes = ['rect', 'circle', 'rect', 'circle'];
const borders = ['#7FB3E8', '#F2A35C', '#84C98B', '#EF93B5']; // blue, orange, green, pink

export default function Features() {
  return (
    <section className="bg-cream py-24">
      {/* Wider than the standard container so the images get more room. */}
      <div className="mx-auto w-full max-w-[1440px] px-6">
        <SectionHeading
          center
          className="mb-14"
          eyebrow="What Makes Us Special"
          title="Built for how children thrive"
        />
        <div className="grid items-start gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((f, i) => {
            const isCircle = shapes[i % shapes.length] === 'circle';
            return (
              <Reveal key={f.title} delay={i % 4} className={isCircle ? 'lg:mt-12' : ''}>
                <FeatureCard
                  {...f}
                  shape={shapes[i % shapes.length]}
                  borderColor={borders[i % borders.length]}
                />
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}