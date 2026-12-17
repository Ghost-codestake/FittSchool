import { useState } from 'react';
import { Link } from 'react-router-dom';
import Container from '../components/ui/Container.jsx';
import Reveal from '../components/ui/Reveal.jsx';


function CtaIcon({ src, fallback }) {
  const [err, setErr] = useState(false);
  if (err) return <span className="text-[2.6rem] leading-none">{fallback}</span>;
  return <img src={src} alt="" onError={() => setErr(true)} className="h-16 w-16 flex-none object-contain" />;
}

export default function DualCta() {
 return (
    <section className="py-16 bg-cream">
      <Container>
        <div className="grid gap-6 md:grid-cols-2">
          <Reveal>
            <div className="flex h-full items-center gap-5 rounded-[14px] bg-[#31355D] p-8 text-white">
              <CtaIcon src="/images/cta/admission.png" fallback="📋" />
              <div>
                <h3 className="text-[1.4rem] font-bold text-white">Admission is On!!!</h3>
                <Link to="/contact" className="mt-1 inline-block font-semibold text-[#FBE2DB] underline underline-offset-4">
                  Contact Us Now
                </Link>
              </div>
            </div>
          </Reveal>
          <Reveal delay={1}>
            <div className="flex h-full items-center gap-5 rounded-[24px] bg-[#E74D33] p-8 text-white">
              <CtaIcon src="/images/cta/question.png" fallback="❓" />
              <div>
                <h3 className="text-[1.4rem] font-bold text-white">Any Question for Us?</h3>
                <Link to="/contact" className="mt-1 inline-block font-semibold text-white underline underline-offset-4">
                  Send Us a Message
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}