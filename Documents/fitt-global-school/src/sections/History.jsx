import Container from '../components/ui/Container.jsx';
import Eyebrow from '../components/ui/Eyebrow.jsx';
import Button from '../components/ui/Button.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Stat from '../components/ui/Stat.jsx';
import { stats, historyImage } from '../data.js';

export default function History() {
  return (
    <section className="bg-white py-24">
      <Container>
        <div className="grid items-center gap-14 md:grid-cols-2">
          <Reveal className="md:order-2">
            <div className="overflow-hidden rounded-[32px] shadow-card">
              <img src={historyImage} alt="Our school" className="aspect-square w-full object-cover" />
            </div>
          </Reveal>
          <Reveal delay={1} className="md:order-1">
            <Eyebrow>A Journey Together</Eyebrow>
            <h2 className="mb-4 text-[clamp(1.9rem,3.4vw,2.7rem)] font-bold tracking-tight text-ink">
              History of Our School
            </h2>
            <p className="max-w-[560px] text-[1.05rem] text-body">
              FITT Global School is an indigenous Pre/Primary school offering a warm, home-like
              setting for children, with a balanced child-teacher ratio and a focus on nurturing
              each child’s individual attributes. Our teachers have an average teaching experience
              of 10 years.
            </p>
            <div className="mt-7 flex flex-wrap gap-10">
              {stats.slice(0, 2).map((s) => (
                <Stat key={s.label} {...s} />
              ))}
            </div>
            <div className="mt-7">
              <Button to="/about">Learn More</Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
