import { useState } from 'react';
import Container from '../components/ui/Container.jsx';
import SectionHeading from '../components/ui/SectionHeading.jsx';
import Button from '../components/ui/Button.jsx';
import Reveal from '../components/ui/Reveal.jsx';
import Lightbox from '../components/ui/Lightbox.jsx';
import { galleryImages } from '../data.js';

// Accept either plain strings or objects ({ src | image | url | img }, caption).
const normalize = (item) => {
  if (typeof item === 'string') return { src: item, caption: '' };
  if (item && typeof item === 'object') {
    return {
      src: item.src || item.image || item.url || item.img || '',
      caption: item.caption || item.title || item.alt || '',
    };
  }
  return { src: '', caption: '' };
};

export default function GalleryPreview() {
  const preview = (galleryImages || []).slice(0, 8).map(normalize);
  const [active, setActive] = useState(null);

  return (
    <section className="bg-bgsoft py-24">
      <Container>
        <SectionHeading
          center
          className="mb-12"
          eyebrow="Our Astonishing Gallery"
          title="Moments from FITT"
        />
        <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 lg:grid-cols-4">
          {preview.map((item, i) => (
            <Reveal key={i} delay={i % 4}>
              <button
                onClick={() => setActive(i)}
                aria-label={`Open ${item.caption || `image ${i + 1}`}`}
                className="group relative block aspect-square w-full overflow-hidden rounded-xl"
              >
                <img
                  src={item.src}
                  alt={item.caption || `Gallery ${i + 1}`}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <span className="absolute inset-0 grid place-items-center bg-primary/50 text-[1.5rem] text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  🔍
                </span>
              </button>
            </Reveal>
          ))}
        </div>
        <div className="mt-9 text-center">
          <Button to="/gallery">View All</Button>
        </div>
      </Container>

      <Lightbox
        items={preview}
        index={active}
        onClose={() => setActive(null)}
        onIndexChange={setActive}
      />
    </section>
  );
}