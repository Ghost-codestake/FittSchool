import Container from "../components/ui/Container.jsx";
import Eyebrow from "../components/ui/Eyebrow.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import VerticalMarquee from "../components/ui/VerticalMarquee.jsx";
import { marqueeImages } from "../data.js";

const facilities = [
  "Fully Ventilated Classrooms",
  "ICT Facility",
  "Indoor and Outdoor Playground",
  "A good Multi-Purpose Hall",
  "A warm and relaxing Healing Bay",
  "A well-furnished Library",
  "Fire Alarm System, among others",
];

export default function Facilities() {
  return (
    <section className="bg-bgsoft py-24">
      <Container>
        <div className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal>
            <Eyebrow>Our Facilities</Eyebrow>
            <h2 className="mb-3 text-[clamp(1.7rem,3vw,2.3rem)] font-bold tracking-tight text-ink">
              A bright, modern environment built for learning
            </h2>
            <p className="mb-7 max-w-[520px] text-body">
              Our purpose-built school is bright and open with a modern
              environment and facilities.
            </p>
            <ul className="grid gap-3">
              {facilities.map((f) => (
                <li
                  key={f}
                  className="flex items-center gap-3 text-[0.98rem] text-ink"
                >
                  <span className="h-2.5 w-2.5 flex-none bg-[#EF6F5B]" />
                  {f}
                </li>
              ))}
            </ul>
          </Reveal>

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
