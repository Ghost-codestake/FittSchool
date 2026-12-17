// ============================================================
// Events dataset — kept separate from data.js on purpose so your
// edited data.js is never touched.
//
// Each event:
//   slug        URL segment -> /event/<slug>
//   title       event name
//   listImage   image shown on the listing card
//   images      up to 3 photos for the detail page gallery
//               (first is the large one; the rest are thumbnails)
//   startDay, time, venue, address   meta fields
//   date        the "posted" date used in the Related lists
//   description paragraph shown on the detail page
//
// All image paths point into /public/images/events/.
// ============================================================

export const eventsBanner = "/images/events/events-banner.jpg";

export const events = [
  {
    slug: "africa-the-oldest-inhabited-continent",
    title: "Africa: The Oldest Inhabited Continent",
    listImage: "/images/events/africa.jpeg",
    images: [
      "/images/events/africa.jpeg",
      "/images/events/africa-2.jpeg",
      "/images/events/africa-3.webp",
    ],
    startDay: "Week 2",
    time: "8:00 am",
    venue: "Indoor",
    address: "School Hall",
    date: "November 25, 2025",
    description:
      "Our pupils begin a journey through the story of Africa — the oldest inhabited continent on Earth. Through pictures, artefacts and guided storytelling, children explore early human history, the great kingdoms and the rich diversity of African cultures, building pride in their heritage from an early age.",
  },
  {
    slug: "africa-pan-africanism",
    title: "Africa: Pan-Africanism",
    listImage: "/images/events/pan-africanism.jpeg",
    images: [
      "/images/events/pan-africanism.jpeg",
      "/images/events/pan-africanism-2.jpeg",
      "/images/events/pan-africanism-3.jpeg",
    ],
    startDay: "Week 3",
    time: "12:00 am",
    venue: "Indoor",
    address: "School Hall",
    date: "November 25, 2025",
    description:
      "This session introduces pupils to the idea of unity across the continent. In age-appropriate, hands-on activities, children learn how Africans share common values and aspirations, and why working together makes communities stronger.",
  },
  {
    slug: "africa-54-countries",
    title: "Africa: 54 Countries",
    listImage: "/images/events/54-countries.jpeg",
    images: [
      "/images/events/54-countries.jpeg",
      "/images/events/54-countries-1.jpeg",
      "/images/events/54-countries-2.jpeg",
    ],
    startDay: "Week 4",
    time: "8:00 am",
    venue: "Indoor",
    address: "School Hall",
    date: "November 25, 2025",
    description:
      "Pupils discover the fifty-four countries that make up Africa through maps, flags, music and games. The activity builds geography skills and an appreciation of how varied and vibrant the continent truly is.",
  },
  {
    slug: "africa-our-future",
    title: "Africa: Our Future",
    listImage: "/images/events/our-future.jpeg",
    images: [
      "/images/events/our-future.jpeg",
      "/images/events/our-future-2.jpeg",
      "/images/events/our-future-3.jpeg",
    ],
    startDay: "Week 5",
    time: "8:00 am",
    venue: "Indoor",
    address: "School Hall",
    date: "November 25, 2025",
    description:
      "In the final week of the series, pupils imagine the Africa of tomorrow and their place in shaping it. Through creative writing and presentations, children see themselves as future leaders and positive change-makers in their communities.",
  },
  {
    slug: "international-day-of-education",
    title: "International Day of Education",
    listImage: "/images/events/education-day.jpeg",
    images: [
      "/images/events/education-day.jpeg",
      "/images/events/education-day-2.jpeg",
      "/images/events/education-day-3.jpeg",
    ],
    startDay: "January 24, 2026",
    time: "10:00 am",
    venue: "Outdoor",
    address: "School Field",
    date: "November 25, 2025",
    description:
      "The International Day of Education celebrates the power of learning and the role education plays in shaping individuals and societies. Pupils take part in classroom discussions, creative writing and interactive activities that highlight the value of knowledge, discipline and lifelong learning. This year’s focus on the role of youth in co-creating education encourages pupils to see themselves as active contributors to their learning journey. Teachers guide pupils to appreciate education as a tool for personal growth, leadership and positive change within their communities.",
  },
  {
    slug: "parent-forum",
    title: "Parent Forum",
    listImage: "/images/events/parent-forum.jpg",
    images: [
      "/images/events/parent-forum.jpg",
      "/images/events/parent-forum-2.png",
      "/images/events/parent-forum-3.png",
    ],
    startDay: "January 31, 2026",
    time: "10:00 am",
    venue: "Indoor",
    address: "School Hall",
    date: "November 25, 2025",
    description:
      "A termly gathering where parents and teachers meet to discuss each child’s progress, share feedback and plan together. The forum reflects our belief in carrying parents along every step of their child’s learning journey.",
  },
  {
    slug: "open-day",
    title: "Open Day",
    listImage: "/images/events/open-day.jpeg",
    images: [
      "/images/events/open-day.jpeg",
      "/images/events/openday2.jpeg",
      "/images/events/openday3.png",
    ],
    startDay: "February 20, 2026",
    time: "2:00 pm",
    venue: "Outdoor",
    address: "National Museum",
    date: "November 25, 2025",
    description:
      "Open Day takes learning beyond the classroom with a visit to the National Museum. Pupils explore history, art and culture through real artefacts and guided exhibits, connecting what they learn in school to the wider world. The excursion builds curiosity, observation skills and a deeper appreciation of our heritage.",
  },
  {
    slug: "africa-our-pride",
    title: "Africa: Our Pride",
    listImage: "/images/events/our-pride.jpeg",
    images: [
      "/images/events/our-pride.jpeg",
      "/images/events/our-pride-2.png",
      "/images/events/our-pride-3.webp",
    ],
    startDay: "Week 8",
    time: "12:00 pm",
    venue: "Indoor",
    address: "School Hall",
    date: "November 25, 2025",
    description:
      "Part of our Africa learning series, this session celebrates the achievements, cultures and contributions that make the continent a source of pride. Through stories, music and display work, pupils grow in confidence and identity, learning to value their heritage.",
  },
  {
    slug: "world-wildlife-day",
    title: "World Wildlife Day",
    listImage: "/images/events/wildlife-day.jpeg",
    images: [
      "/images/events/wildlife-day.jpeg",
      "/images/events/wildlife-day-2.jpeg",
      "/images/events/wildlife-day-3.jpeg",
    ],
    startDay: "March 3, 2026",
    time: "10:00 am",
    venue: "Outdoor",
    address: "National Museum",
    date: "November 25, 2025",
    description:
      "World Wildlife Day highlights the importance of protecting animals, plants and the natural environment. Pupils learn about ecosystems, endangered species and the part people play in conservation. Through stories, drawings and class discussions, they are encouraged to show kindness to animals and take responsibility for nature, growing into environmentally conscious citizens.",
  },
  {
    slug: "fitt-science-week",
    title: "FITT Science Week",
    listImage: "/images/events/science-week.jpg",
    images: [
      "/images/events/science-week.jpg",
      "/images/events/science-week-2.jpg",
      "/images/events/science-week-3.jpg",
    ],
    startDay: "Week 9",
    time: "10:00 am",
    venue: "Outdoor",
    address: "School Field",
    date: "November 25, 2025",
    description:
      "A week-long celebration of discovery where pupils explore science through hands-on experiments, demonstrations and projects. Activities spark curiosity and critical thinking as children observe, question and test ideas about the world around them.",
  },
  {
    slug: "fitt-science-day",
    title: "FITT Science Day",
    listImage: "/images/events/science-day.webp",
    images: [
      "/images/events/science-day.webp",
      "/images/events/science-day-2.webp",
      "/images/events/science-day-3.webp",
    ],
    startDay: "March 12, 2026",
    time: "10:00 am",
    venue: "Indoor",
    address: "School Hall",
    date: "November 25, 2025",
    description:
      "A showcase day where pupils present experiments and projects to peers and parents. Through demonstrations and displays, children build confidence in sharing ideas and develop a genuine love for science and inquiry.",
  },
  {
    slug: "fitt-bloomers-week",
    title: "FITT Bloomers’ Week",
    listImage: "/images/events/bloomers-week.webp",
    images: [
      "/images/events/bloomers-week.webp",
      "/images/events/bloomers-week-2.webp",
      "/images/events/bloomers-week-3.png",
    ],
    startDay: "Week 10",
    time: "12:00 pm",
    venue: "Outdoor",
    address: "School Field",
    date: "November 25, 2025",
    description:
      "Themed around “I Bloom Differently”, Bloomers’ Week celebrates every child’s uniqueness. Through activities that promote self-expression, inclusion and kindness, pupils learn to appreciate their own strengths and the differences in others.",
  },
  {
    slug: "fitt-bloomers-day",
    title: "FITT Bloomers’ Day",
    listImage: "/images/events/bloomers-day.webp",
    images: [
      "/images/events/bloomers-day.webp",
      "/images/events/bloomers-day-2.webp",
      "/images/events/bloomers-day-3.webp",
    ],
    startDay: "March 16, 2026",
    time: "9:00 am",
    venue: "Indoor",
    address: "School Hall",
    date: "November 25, 2025",
    description:
      "The highlight of Bloomers’ Week, this day celebrates individuality and acceptance. Pupils take part in creative activities and presentations that reinforce confidence, empathy and respect for one another.",
  },
  {
    slug: "eid-al-fitr",
    title: "Eid-al-Fitr",
    listImage: "/images/events/eid-el-fitr.jpeg",
    images: [
      "/images/events/eid-el-fitr.jpeg",
      "/images/events/eid2-1.jpeg",
      "/images/events/eid1-1.jpeg",
    ],
    startDay: "20th & 23rd March",
    time: "11:00 am",
    venue: "Outdoor",
    address: "School Field",
    date: "November 25, 2025",
    description:
      "Pupils mark Eid-al-Fitr, the joyful festival that follows the month of Ramadan. Through stories, sharing and celebration, children learn about gratitude, generosity and the values of compassion and community.",
  },
  {
    slug: "world-water-day",
    title: "World Water Day",
    listImage: "/images/events/water-day.jpeg",
    images: [
      "/images/events/water-day.jpeg",
      "/images/events/water-day-2.jpeg",
      "/images/events/water-day-3.jpeg",
    ],
    startDay: "March 22, 2026",
    time: "12:00 pm",
    venue: "Outdoor",
    address: "School Premises",
    date: "November 25, 2025",
    description:
      "World Water Day teaches pupils about the value of clean water and the importance of using it wisely. Through activities and discussions, children learn simple ways to conserve water and care for the environment.",
  },
  {
    slug: "africa-the-way-forward",
    title: "Africa: The Way Forward",
    listImage: "/images/events/africa-way-forward.webp",
    images: [
      "/images/events/africa-way-forward.webp",
      "/images/events/forward1-1.jpeg",
      "/images/events/forward2-1.jpeg",
    ],
    startDay: "Week 11",
    time: "9:00 am",
    venue: "Indoor",
    address: "School Hall",
    date: "November 25, 2025",
    description:
      "Continuing our Africa learning series, pupils explore the continent’s progress and possibilities. They discuss innovation, leadership and the role young people play in shaping a brighter future for Africa.",
  },
  {
    slug: "french-day-world-theatre-day",
    title: "French Day/World Theatre Day",
    listImage: "/images/events/french-day.jpg",
    images: [
      "/images/events/french-day.jpg",
      "/images/events/french-day-2.jpg",
      "/images/events/french-day-3.jpg",
    ],
    startDay: "March 27",
    time: "2:00 pm",
    venue: "Outdoor",
    address: "",
    date: "November 25, 2025",
    description:
      "A celebration of language and the performing arts. Pupils explore French words and culture and take to the stage for drama and performance, building communication skills, creativity and confidence.",
  },
  {
    slug: "africa-what-the-future-holds",
    title: "Africa: What the Future Holds",
    listImage: "/images/events/our-future.jpeg",
    images: ["/images/events/our-future.jpeg",
      "/images/events/africa-future-2.jpeg",
      "/images/events/africa-future-3.jpeg",
    ],
    startDay: "Week 12",
    time: "1:00 pm",
    venue: "Indoor",
    address: "School Hall",
    date: "November 25, 2025",
    description:
      "The finale of our Africa series invites pupils to imagine the continent’s future and their place in it. Through creative writing and presentations, children see themselves as the leaders and innovators of tomorrow.",
  },
];

export function getEventBySlug(slug) {
  return events.find((e) => e.slug === slug) || null;
}

export function getRelatedEvents(slug, limit = 4) {
  return events.filter((e) => e.slug !== slug).slice(0, limit);
}
