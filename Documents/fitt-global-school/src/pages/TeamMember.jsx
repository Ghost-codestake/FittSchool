import { useParams, Link, Navigate } from 'react-router-dom';
import Container from '../components/ui/Container.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import ContactFaq from '../sections/ContactFaq.jsx';
import { Phone, Facebook, Instagram, XIcon } from '../components/ui/icons.jsx';
import { school } from '../data.js';
import { getTeamMember } from '../teamData.js';
import DualCta from '../sections/DualCta.jsx';

export default function TeamMember() {
  const { slug } = useParams();
  const member = getTeamMember(slug);
  if (!member) return <Navigate to="/about" replace />;

  const socials = [
    [Facebook, school.socials.facebook, 'Facebook'],
    [Instagram, school.socials.instagram, 'Instagram'],
    [XIcon, school.socials.twitter, 'X'],
  ];

  return (
    <main>
      <section className="bg-bgsoft py-16 sm:py-20">
        <Container>
          <Link
            to="/about"
            className="mb-8 inline-flex items-center gap-1 text-[0.9rem] font-semibold text-primary hover:underline"
          >
            ← Back to About
          </Link>

          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
            {/* Left: photo + contact card */}
            <Reveal>
              <div className="lg:sticky lg:top-28">
                <img
                  src={member.image}
                  alt={member.name}
                  className="aspect-[3/4] w-full rounded-[28px] object-cover shadow-card"
                />
                <div className="mt-5 rounded-[22px] border border-line bg-white p-6 shadow-soft">
                  <div className="mb-4">
                    <div className="text-[0.74rem] uppercase tracking-wide text-muted">Experience</div>
                    <div className="text-lg font-bold text-ink">{member.experience}</div>
                  </div>
                  <a
                    href={`tel:${school.phone.replace(/\s/g, '')}`}
                    className="flex items-center gap-2 text-[0.95rem] text-ink transition-colors hover:text-primary"
                  >
                    <Phone className="h-4 w-4 flex-none text-primary" /> {school.phone}
                  </a>
                  <a
                    href={`mailto:${school.email}`}
                    className="mt-2 flex items-center gap-2 break-all text-[0.95rem] text-ink transition-colors hover:text-primary"
                  >
                    <span className="flex-none text-primary">✉</span> {school.email}
                  </a>
                  <div className="mt-5">
                    <div className="mb-2 text-[0.74rem] uppercase tracking-wide text-muted">Social</div>
                    <div className="flex gap-2">
                      {socials.map(([Icon, href, label], i) => (
                        <a
                          key={i}
                          href={href}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={label}
                          className="grid h-9 w-9 place-items-center rounded-full bg-primary text-white transition-colors hover:bg-primary-dark"
                        >
                          <Icon className="h-4 w-4" />
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Right: details */}
            <Reveal delay={1}>
              <p className="text-[0.95rem] font-semibold uppercase tracking-wide text-primary">{member.role}</p>
              <h1 className="mb-7 font-display text-[clamp(2rem,4vw,3rem)] font-extrabold tracking-tight text-ink">
                {member.name}
              </h1>

              <h2 className="mb-3 text-lg font-bold text-ink">Qualifications</h2>
              <ul className="mb-8 grid gap-2">
                {member.qualifications.map((q) => (
                  <li key={q} className="flex items-start gap-3 text-body">
                    <span className="mt-2 h-2 w-2 flex-none rounded-full bg-primary" />
                    {q}
                  </li>
                ))}
              </ul>

              <h2 className="mb-3 text-lg font-bold text-ink">Personal Experience &amp; Biography</h2>
              <div className="mb-8 space-y-4 text-body">
                {member.bio.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>

              <h2 className="mb-3 text-lg font-bold text-ink">{member.name.split(' ')[0]}’s Skills</h2>
              <div className="flex flex-wrap gap-2.5">
                {member.skills.map((s) => (
                  <span key={s} className="rounded-full bg-primary-soft px-4 py-2 text-[0.88rem] font-semibold text-primary">
                    {s}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
      <ContactFaq />
              <DualCta />

    </main>
  );
}