import Hero from "../sections/Hero.jsx";
import Nurturing from "../sections/Nurturing.jsx";
import History from "../sections/History.jsx";
import Features from "../sections/Features.jsx";
import WhyUs from "../sections/WhyUs.jsx";
import WhatWeStandFor from "../sections/WhatWeStandFor.jsx";
import Director from "../sections/Director.jsx";
import Events from "../sections/Events.jsx";
import Testimonials from "../sections/Testimonials.jsx";
import LatestBlogs from "../sections/LatestBlogs.jsx";
import GalleryPreview from "../sections/GalleryPreview.jsx";
import ContactFaq from "../sections/ContactFaq.jsx";
import DualCta from "../sections/DualCta.jsx";
import WaveDivider from "../components/ui/WaveDivider.jsx";

export default function Home() {
  return (
    <main>
      <Hero />
      <Nurturing />
      <History />
      {/* light-blue (History) -> peach (Features) */}
      <WaveDivider from="#F5FAFD" to="#FBE2DB" />
      <Features />
      {/* peach (Features) -> white (WhyUs) */}
      <WaveDivider from="#FBE2DB" to="#ffffff" flip /> <WhyUs />
      <WhatWeStandFor />
      <Director />
      <Events />
      <Testimonials />
      <LatestBlogs />
      <GalleryPreview />
      <ContactFaq />
      <DualCta />
    </main>
  );
}
