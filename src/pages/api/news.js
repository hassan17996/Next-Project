const newsItems = [
  {
    id: 1,
    title: 'Next.js 15 Released with Turbopack by Default',
    summary: 'Vercel announced the stable release of Next.js 15, shipping Turbopack as the default bundler for blazing-fast dev builds.',
    category: 'Tech',
    author: 'Vercel Team',
    date: '2025-04-18',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14431b9?w=600&q=80',
  },
  {
    id: 2,
    title: 'MongoDB Atlas Introduces Free Vector Search Tier',
    summary: 'MongoDB Atlas now offers a free-tier vector search for developers building AI-powered applications with semantic similarity.',
    category: 'Database',
    author: 'MongoDB',
    date: '2025-04-17',
    image: 'https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=600&q=80',
  },
  {
    id: 3,
    title: 'React Server Components Adoption Hits 40%',
    summary: 'New survey data shows RSC adoption has grown significantly as more teams migrate from client-only rendering patterns.',
    category: 'React',
    author: 'State of JS',
    date: '2025-04-16',
    image: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=600&q=80',
  },
  {
    id: 4,
    title: 'Mongoose 8.0 Ships with Strict Mode Improvements',
    summary: 'The popular ODM for MongoDB ships a major version with better TypeScript support, strict population, and lean query fixes.',
    category: 'Backend',
    author: 'Mongoose Team',
    date: '2025-04-15',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=600&q=80',
  },
  {
    id: 5,
    title: 'ISR vs SSR: When to Use Each in 2025',
    summary: 'A deep-dive guide on choosing between Incremental Static Regeneration and Server-Side Rendering for modern Next.js apps.',
    category: 'Tutorial',
    author: 'Dev.to',
    date: '2025-04-14',
    image: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=600&q=80',
  },
  {
    id: 6,
    title: 'Bootstrap 6 Alpha Drops Jquery Entirely',
    summary: 'The upcoming Bootstrap 6 release removes all jQuery dependency, going fully vanilla JS with a modern ESM-first architecture.',
    category: 'CSS',
    author: 'Bootstrap Core',
    date: '2025-04-13',
    image: 'https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=600&q=80',
  },
];

const toastMessages = [
  '🔥 Trending: Next.js 15 is taking over!',
  '📦 New stock alert: Headphones back in stock!',
  '💡 Pro tip: Use ISR for high-traffic product pages.',
  '🚀 Flash sale starts in 10 minutes!',
  '📰 Breaking: MongoDB free tier now includes vector search!',
  '🎉 You\'re visitor #10,000 today — enjoy free shipping!',
  '⚡ New update just deployed to production!',
  '🛒 3 users are viewing this page right now.',
];

export default function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json({ success: false, message: `Method ${req.method} not allowed` });
  }

  const randomToast = toastMessages[Math.floor(Math.random() * toastMessages.length)];

  return res.status(200).json({
    success: true,
    data: newsItems,
    toast: randomToast,
    generatedAt: new Date().toISOString(),
  });
}
