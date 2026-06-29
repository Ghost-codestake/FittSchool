import Container from '../components/ui/Container.jsx';
import Button from '../components/ui/Button.jsx';
import Eyebrow from '../components/ui/Eyebrow.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import { nurturingImages } from '../data.js';

export default function Nurturing() {
  return (
    <section className="py-24 bg-bgsoft">
      <Container>
        <div className="grid  items-center gap-8 md:grid-cols-[0.8fr_1.4fr_0.8fr]">
          {/* Left image */}
          <Reveal className="order-1">
            <div className="overflow-hidden rounded-[28px] shadow-card">
              <img src={nurturingImages.left} alt="Children learning" className="h-full w-full object-cover" />
            </div>
          </Reveal>

          {/* Center text */}
          <Reveal delay={1} className="order-3 text-center md:order-2">
            <div className="flex flex-col items-center">
              <Eyebrow center>A Nurturing Environment</Eyebrow>
              <h2 className="mb-4 text-[clamp(1.8rem,3.2vw,2.5rem)] font-bold tracking-tight text-ink">
                A joyful journey through early &amp; basic education
              </h2>
              <p className="mb-7 max-w-[440px] text-[1.02rem] text-body">
                We believe learning should be a joyful journey. Our curriculum integrates
                imaginative activities with playful experiences, allowing children to explore
                their creativity while having fun.
              </p>
              <div className="flex flex-wrap justify-center gap-3.5">
                <Button to="/about">About Us</Button>
                <Button to="/contact" variant="ghost">Contact Us</Button>
              </div>
            </div>
          </Reveal>

          {/* Right image */}
          <Reveal delay={2} className="order-2 md:order-3">
            <div className="overflow-hidden rounded-[28px] shadow-card">
              <img src={nurturingImages.right} alt="Playful learning" className="h-full w-full object-cover" />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
