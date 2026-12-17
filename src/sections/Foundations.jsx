import Container from "../components/ui/Container.jsx";
import SectionHeading from "../components/ui/SectionHeading.jsx";
import Reveal from "../components/ui/Reveal.jsx";
import WhyCard from "../components/cards/WhyCard.jsx";

// Reuses WhyCard (dashed box, image-on-top with emoji fallback, centred text).
const items = [
  {
    icon: "🌟",
    title: "Our Vision",
    text: "To be a leading Nigerian school intent on developing children as leaders and global citizens by enhancing their creative potential and innovative traits through the service of our professional and committed staff.",
    img: "/images/why/img1.png",
    border: "#EF6F5B",
  },
  {
    icon: "🎯",
    title: "Our Mission",
    text: "We will consistently make future leaders by providing the foundation; a supportive, personalised and challenging learning setting for young children based on our understanding of their distinctiveness.",
    img: "/images/why/img2.png",
    border: "#84C98B",
  },
  {
    icon: "📜",
    title: "G-CERT Principles",
    text: "G – Godliness in all our actions; C – Character building; E – Exemplary living; R – Respectfulness and Responsibility; T – Trustworthiness and Timeliness.",
    img: "/images/why/img3.png",
    border: "#56509F",
  },
];

export default function Foundations() {
  return (
    <section className="bg-white py-24">
      <Container>
        <SectionHeading
          center
          className="mb-12"
          eyebrow="Raising smart, confident and globally-ready learners"
          title="Foundations of FITT Global School"
        />
        <div className="grid gap-7 md:grid-cols-3">
          {items.map((it, i) => (
            <Reveal key={it.title} delay={i % 3}>
              <WhyCard
                icon={it.icon}
                title={it.title}
                text={it.text}
                img={it.img}
                borderColor={it.border}
              />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
