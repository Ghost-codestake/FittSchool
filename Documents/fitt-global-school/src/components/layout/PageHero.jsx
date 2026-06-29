import { Link } from 'react-router-dom';
import Container from '../ui/Container.jsx';

export default function PageHero({ title, crumb, id }) {
  return (
    <section
      id={id}
      className="bg-cream py-16 text-center"
      style={{
        backgroundImage:
          'radial-gradient(700px 300px at 80% 0%, #FBE2DB 0%, transparent 60%)',
      }}
    >
      <Container>
        <h1 className="text-[clamp(2.1rem,4vw,3rem)]">{title}</h1>
        <p className="text-[0.9rem] text-muted">
          <Link to="/" className="text-primary">Home</Link> / {crumb}
        </p>
      </Container>
    </section>
  );
}
