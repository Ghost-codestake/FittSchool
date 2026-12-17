import Container from '../components/ui/Container.jsx';
import Button from '../components/ui/Button.jsx';
import Reveal from '../components/ui/Reveal.jsx';

export default function AdmissionCTA({ title = 'Admission is On! 🎉', text = 'Secure a place for your child this session. We’d love to show you around.', cta = 'Contact Us Now' }) {
  return (
    <section className="py-16">
      <Container>
        <Reveal>
          <div className="relative flex flex-wrap items-center justify-between gap-8 overflow-hidden rounded-[32px] bg-gradient-to-br from-primary-dark to-primary p-14 text-white">
            <span className="pointer-events-none absolute -right-10 -top-10 h-56 w-56 rounded-full bg-white/[0.08]" />
            <div className="relative">
              <h2 className="text-[clamp(1.6rem,3vw,2.3rem)] text-white">{title}</h2>
              <p className="mt-2 text-white/90">{text}</p>
            </div>
            <Button to="/contact" variant="accent" className="relative">
              {cta}
            </Button>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
