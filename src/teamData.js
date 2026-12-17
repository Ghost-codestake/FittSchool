import { directorImage } from './data.js';

// Team profiles live here (separate from data.js). Add more members to the array
// and each gets a page at /team/<slug> automatically.
export const teamMembers = [
  {
    slug: 'ifeoma-adeniyi',
    name: 'Ifeoma Adeniyi',
    role: 'Director of Studies',
    experience: '10 Years',
    image: directorImage,
    qualifications: [
      'B. Sc Geography (Bayero University Kano)',
      'Advanced Diploma in Early Childhood Education (University of Lagos)',
    ],
    skills: [
      'Child Development Knowledge',
      'Classroom Management',
      'Observation and Assessment',
      'Communication Skills',
    ],
    bio: [
      'My name is Ifeoma Adeniyi. My academic background spans a B.Sc in Geography from Bayero University, Kano and an Advanced Diploma in Early Childhood Education from the University of Lagos, with a PGD in Education currently in view. Over more than a decade I have trained extensively in early-years education, worked alongside strong teams in respected schools, and interned at two of Nigeria’s leading international schools — Children’s International School and Meadow Hall.',
      'At FITT Global School our focus is on nurturing the whole child. We put knowledge into practice through hands-on activities, supported by modern facilities and a qualified team that keeps us moving steadily toward our goals.',
      'We see and respect every child’s individuality, guiding each learning experience to sharpen the skills they need to thrive in a fast-changing world — and to grow into confident, dependable, focused, innovative and well-rounded leaders. To that end, we keep engaging the children in contemporary, creative and appropriately challenging activities that stretch them mentally, emotionally and physically.',
      'I hope you find it easy to explore our website and learn more about who we are and what we do. I look forward to a beautiful and productive year working hand-in-hand with the children through our dedicated team and in close partnership with our parents.',
    ],
  },
];

export function getTeamMember(slug) {
  return teamMembers.find((m) => m.slug === slug);
}