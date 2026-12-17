import { useState } from "react";
import { Link } from "react-router-dom";
import Container from "../ui/Container.jsx";
import Brand from "./Brand.jsx";
import { Phone, Facebook, Instagram, XIcon } from "../ui/icons.jsx";
import { school } from "../../data.js";

function Socials({ className = "" }) {
  const items = [
    [Facebook, school.socials.facebook, "Facebook"],
    [Instagram, school.socials.instagram, "Instagram"],
    [XIcon, school.socials.twitter, "X"],
  ];
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {items.map(([Icon, href, label], i) => (
        <a
          key={i}
          href={href}
          target="_blank"
          rel="noreferrer"
          aria-label={label}
          className="grid h-8 w-8 place-items-center rounded-full bg-primary text-white transition-colors hover:bg-primary-dark"
        >
          <Icon className="h-4 w-4" />
        </a>
      ))}
    </div>
  );
}

export default function Footer() {
  const [email, setEmail] = useState("");
  const [done, setDone] = useState(false);

  const subscribe = () => {
    if (!email.trim()) return;
    setDone(true);
    setEmail("");
    setTimeout(() => setDone(false), 3000);
  };

  return (
    <footer className="bg-cream pb-7 pt-[72px] text-[#003652]">
      <Container>
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.3fr]">
          <div>
            <Brand  />
            <p className="mt-3.5 text-[0.92rem]">
              A nurturing pre-primary and primary school developing confident,
              dependable and well-rounded leaders for a dynamic world.
            </p>
            <div className="mt-[18px] flex gap-3">
              <Socials />
            </div>
          </div>

          <div>
            <h4 className="mb-[18px] text-[1.05rem] text-[#003652]">
              Quick Links
            </h4>
            <div className="grid gap-2.5 text-[0.94rem]">
              <Link to="/about" className="transition-colors ">
                About Us
              </Link>
              <Link to="/event" className="transition-colors ">
                Our Events
              </Link>
              <Link to="/gallery" className="transition-colors ">
                Our Gallery
              </Link>
              <Link to="/blog" className="transition-colors ">
                Blog
              </Link>
              <Link to="/contact" className="transition-colors ">
                FAQs
              </Link>
            </div>
          </div>

          <div>
            <h4 className="mb-[18px] text-[1.05rem] text-[#003652]">Portal</h4>
            <div className="grid gap-2.5 text-[0.94rem]">
              <a href="#" className="transition-colors ">
                Staff Portal
              </a>
              <a href="#" className="transition-colors ">
                Parent Portal
              </a>
            
            </div>
          </div>

          <div>
            <h4 className="mb-[18px] text-[1.05rem] text-[#003652]">
              Get In Touch
            </h4>
            <div className="grid gap-3.5 text-[0.92rem]">
              <div className="flex items-start gap-2.5">
                <span className="flex-none">📞</span>{" "}
                <a
                  href={`tel:${school.phone.replace(/\s/g, "")}`}
                  className="min-w-0 break-words "
                >
                  {school.phone}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="flex-none">✉️</span>{" "}
                <a
                  href={`mailto:${school.email}`}
                  className="min-w-0 break-all "
                >
                  {school.email}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <span className="flex-none">📍</span>{" "}
                <span className="min-w-0 break-words">{school.address}</span>
              </div>
            </div>
            <div className="mt-3.5 flex gap-2">
              <input
                type="email"
                placeholder="Your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                aria-label="Email for newsletter"
                className="w-full min-w-0 flex-1 rounded-[10px] px-3.5 py-3 text-[0.9rem] text-ink"
              />
              <button
                onClick={subscribe}
                className="rounded-[8px] bg-[#E74D33] px-5 py-3 text-[0.9rem] font-semibold text-[#31355D] transition-transform hover:-translate-y-0.5"
              >
                Submit
              </button>
            </div>
            {done && (
              <p className="mt-2 text-[0.85rem] text-[#FBE2DB]">
                Thanks for subscribing!
              </p>
            )}
          </div>
        </div>

        <div className="mt-12 flex flex-wrap justify-between gap-4 border-t border-white/10 pt-[22px] text-[0.86rem]">
          <span>
            © {new Date().getFullYear()} FITT Global School. All rights
            reserved.
          </span>
          <span>Rebuilt in React + Tailwind</span>
        </div>
      </Container>
    </footer>
  );
}
