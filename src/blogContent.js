// Full body content for blog posts, keyed by slug. Kept separate from
// data.js so your edited data.js is never touched. The post's title, date,
// image and excerpt still come from `posts` in data.js; this just adds the
// article body (an array of paragraphs).
//
// If a slug isn't listed here, the post page falls back to its excerpt.

const blogContent = {
  'kids-travel-tips-and-adventures': [
    'Travelling with young children can feel daunting, but with a little planning it becomes one of the richest learning experiences a family can share. New places stretch a child’s curiosity, introduce them to different cultures and create memories that last far beyond the trip itself.',
    'Pack a small bag of familiar comforts — a favourite book, a snack, a quiet toy — so transitions feel safe. Involve children in simple choices along the way, like which fruit to try at a market or which path to take in a park, to keep them engaged and confident.',
    'Most of all, slow down. Children notice the small wonders adults rush past: a beetle on a leaf, the sound of a new language, the taste of an unfamiliar meal. Those small moments are where the real learning happens.',
  ],
  'fun-science-experiments-for-kids': [
    'Science comes alive for children when they can touch, mix and watch things change. Simple experiments turn everyday materials into a hands-on lesson in observation and curiosity.',
    'Try growing a bean in a clear jar so children can watch the roots and shoots appear, or mixing baking soda and vinegar to see a fizzy reaction. Ask questions before each step — “What do you think will happen?” — to build the habit of predicting and testing.',
    'The goal isn’t a perfect result; it’s the thinking along the way. Encourage children to describe what they see and to wonder why it happened. That curiosity is the foundation of a lifelong love of learning.',
  ],
  'adventures-in-outdoor-playtime': [
    'Outdoor play is far more than burning energy. Running, climbing and balancing build strong bodies and coordination, while open-ended play in nature nurtures imagination and problem-solving.',
    'Unstructured time outside also teaches social skills — taking turns, negotiating games and looking out for one another. A little manageable risk, like climbing a low frame, helps children build confidence and judgement.',
    'You don’t need elaborate equipment. A garden, a park or a safe yard is enough. Sticks become wands, puddles become oceans, and an afternoon outdoors becomes a classroom without walls.',
  ],
  'reading-habits-that-stick': [
    'A love of reading rarely comes from pressure — it grows from small, joyful routines. A few minutes of shared reading at the same time each day signals to a child that books are a treat, not a task.',
    'Let children choose their own books, even if they pick the same one again and again. Repetition builds confidence and vocabulary. Run your finger under the words, use silly voices and pause to ask what might happen next.',
    'Keep books within easy reach around the home and let children see the adults around them reading too. When reading is visible, shared and fun, the habit takes root and lasts a lifetime.',
  ],
  'healthy-lunchbox-ideas': [
    'A balanced lunchbox keeps young learners energised and focused through a full school day. Aim for a mix of slow-release energy, protein and colourful fruit or vegetables.',
    'Think wholegrain wraps or rice with a protein like beans, egg or chicken, a handful of cut fruit, and water rather than sugary drinks. Preparing parts the night before makes busy mornings far calmer.',
    'Involve children in packing their own box. When they help choose and prepare, they’re far more likely to eat — and to learn healthy habits that follow them home.',
  ],
  'why-play-is-learning': [
    'To a child, play is serious business. Through play they rehearse the very skills that matter most: solving problems, using language, cooperating and managing their feelings.',
    'Building a tower teaches cause and effect; a pretend shop teaches numbers and negotiation; a game with friends teaches patience and fairness. None of it feels like a lesson, yet all of it is.',
    'When we give children time and space to play, we’re not delaying their education — we’re delivering it in the way young minds learn best.',
  ],
};

export function getBlogBody(slug) {
  return blogContent[slug] || null;
}

export default blogContent;
