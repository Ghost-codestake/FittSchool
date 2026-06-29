import Container from '../components/ui/Container.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import VerticalMarquee from '../components/ui/VerticalMarquee.jsx';
import { marqueeImages } from '../data.js';

const gcert = [
  ['G', 'Godliness in all our actions'],
  ['C', 'Character building'],
  ['E', 'Exemplary living'],
  ['R', 'Respectfulness & Responsibility'],
  ['T', 'Trustworthiness & Timeliness'],
];

export default function WhatWeStandFor() {
  return (
    <section className="bg-white py-24">
      <Container>
        <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left: plain text, no boxes */}
          <div>
            <Reveal>
              <h2 className="mb-8 text-[clamp(2rem,3.6vw,2.8rem)] font-extrabold tracking-tight text-ink">
                What We Stand For
              </h2>
            </Reveal>

            <Reveal>
              <div className="mb-8">
                <h3 className="mb-2 text-[2rem] font-bold text-ink">Our Vision</h3>
                <p className="max-w-[560px] text-body">
                  To be a leading Nigerian school intent on developing children as leaders and
                  global citizens by enhancing their creative potential and innovative traits
                  through the service of our professional, committed staff.
                </p>
              </div>
            </Reveal>

            <Reveal delay={1}>
              <div className="mb-8">
                <h3 className="mb-2 text-[2rem] font-bold text-[#E83E8C]">Our Mission</h3>
                <p className="max-w-[560px] text-body">
                  We will consistently make future leaders by providing the foundation; a
                  supportive, personalised and challenging learning setting for young children
                  based on our understanding of their distinctiveness.
                </p>
              </div>
            </Reveal>

            <Reveal delay={2}>
              <div>
                <h3 className="mb-3 text-[2rem] font-bold text-primary">G-CERT Principles</h3>
                <ul className="grid gap-2 text-body">
                  {gcert.map(([letter, meaning]) => (
                    <li key={letter} className="flex items-baseline gap-3">
                      <b className="w-4 flex-none text-ink">{letter}</b>
                      <span>{meaning}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>

          {/* Right: marquee, no fade/cloud */}
          <Reveal delay={1}>
            <VerticalMarquee
              images={marqueeImages}
              className="h-[420px] w-full lg:h-[640px]"
              duration="26s"
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}