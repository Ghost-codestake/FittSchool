import Container from "../components/ui/Container.jsx";
import Eyebrow from "../components/ui/Eyebrow.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import { directorImage } from "../data.js";
import Button from "../components/ui/Button.jsx";

export default function Director() {
  return (
    <section className="bg-cream py-24">
      <Container>
        <div className="grid items-center gap-14 md:grid-cols-[0.85fr_1.15fr]">
          <Reveal>
            <div className="relative">
              <img
                src={directorImage}
                alt="Ifeoma Adeniyi, Director"
                className="aspect-[3/4] w-full rounded-[32px] object-cover shadow-card"
              />
              <span className="absolute -left-5 top-6 grid h-16 w-16 place-items-center rounded-[18px] bg-primary text-[2rem] font-extrabold text-white shadow-card">
                “
              </span>
            </div>
          </Reveal>
          <Reveal delay={1}>
            <Eyebrow>Hear From Our Director</Eyebrow>
            <h2 className="mb-4 text-[clamp(1.9rem,3.4vw,2.7rem)] font-bold tracking-tight text-ink">
              Insight from the Director
            </h2>
            <p className="mb-4 text-body">
              My name is Ifeoma Adeniyi. I majored in B. Sc Geography (Bayero
              University Kano), have an Advanced Diploma in Early Childhood
              Education (University of Lagos) and PGD in Education (in view). In
              addition, I have had numerous and broad trainings in early years
              education for over a decade, worked with the best teams in notable
              schools and interned at two of the major international schools in
              Nigeria, namely, Children’s International School and Meadow Hall.
            </p>
            <p className="mb-4 text-body">
              FITT Global School focuses on building total children. Emphasis is
              on practicalising knowledge which will be achieved through
              hands-on activities. Interestingly, our modern facilities and
              qualified staff are good pointers to our goal achievement.
            </p>
            <div className="mt-4 font-bold text-ink">Ifeoma J. Adeniyi</div>
            <div className="text-[0.9rem] text-primary">
              Director, FITT Global School
            </div>

            <div className="mt-6">
              <Button to="/team/ifeoma-adeniyi">Read more →</Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
