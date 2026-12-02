export const WHATSAPP_NUMBER_DISPLAY = '8111835438';
export const WHATSAPP_COUNTRY_CODE = '91';
export const WHATSAPP_E164 = `${WHATSAPP_COUNTRY_CODE}${WHATSAPP_NUMBER_DISPLAY}`;

/**
 * Build a WhatsApp click-to-chat URL pre-filled with the project name and buying intent.
 */
export function buildWhatsAppUrl({ projectName, price, originalPrice, customMessage }) {
  const text =
    customMessage ||
    `Hi! I'm interested to buy the "${projectName}" project (Discounted Price: ₹${price.toLocaleString(
      'en-IN'
    )}, Original: ₹${originalPrice.toLocaleString(
      'en-IN'
    )}). Please share the payment & source code delivery details.`;

  return `https://wa.me/${WHATSAPP_E164}?text=${encodeURIComponent(text)}`;
}

export const PROJECTS = [
  {
    id: 'house-price-pred',
    slug: 'house-price-pred',
    name: 'House Price Pred — NammaHomes',
    shortName: 'House Price Pred',
    tagline: 'AI-Powered Bengaluru Real Estate Marketplace & Fair Price Predictor',
    badge: 'Flagship Full-Stack + ML',
    accent: 'emerald',
    originalPrice: 2500,
    discountedPrice: 1999,
    discountPercent: 20,
    noRefundNotice:
      'No Refund Policy: Digital source code, trained ML models, and assets are strictly non-refundable once delivered.',
    description:
      'A complete Bengaluru real estate listings & AI valuation platform. Buyers can explore interactive Leaflet/OpenStreetMap listings, run natural-language property searches, inspect locality analytics, and instantly verify whether an asking price is a Good Deal, Fair Price, or Overpriced using a scikit-learn regression microservice.',
    metrics: [
      { label: 'Cleaned Records', value: '11,980+' },
      { label: 'Frontend Pages', value: '16 Pages' },
      { label: 'ML Model', value: 'Random Forest' },
      { label: 'Containers', value: '4 Docker Services' },
    ],
    highlights: [
      'Live AI Fair Price Badge (Good Deal / Fair Price / Overpriced) with % difference',
      'Interactive Leaflet + OpenStreetMap Bengaluru Explorer & Recharts Locality Analytics',
      'Role-based Buyer, Seller & Admin Dashboards with JWT Auth & Multer Image Uploads',
      'Full ML pipeline scripts (cleaning, feature engineering, evaluation) + FastAPI API',
      'Complete documentation (Architecture, DB Schema, API, ML Pipeline, Deployment)',
    ],
    stack: [
      { name: 'React 18', category: 'Frontend' },
      { name: 'Tailwind CSS', category: 'Frontend' },
      { name: 'Leaflet Maps', category: 'Frontend' },
      { name: 'Recharts', category: 'Frontend' },
      { name: 'Node.js & Express', category: 'Backend' },
      { name: 'MongoDB & Mongoose', category: 'Database' },
      { name: 'Python & FastAPI', category: 'ML Service' },
      { name: 'scikit-learn', category: 'ML Service' },
      { name: 'Docker Compose', category: 'Infra' },
    ],
    deliverables: [
      'Full Frontend + Backend + FastAPI ML Source Code',
      'Pre-trained price_pipeline.joblib & Cleaned Dataset',
      'Docker Compose & Local Dev Setup Guides',
      'Jest, Pytest & Vitest Automated Test Suites',
    ],
  },
  {
    id: 'cinematch',
    slug: 'cinematch',
    name: 'CineMatch — AI Movie Recommender',
    shortName: 'CineMatch',
    tagline: 'Hybrid ML Movie Discovery Platform Trained on MovieLens 32M',
    badge: 'Bestseller AI Recommender',
    accent: 'rose',
    originalPrice: 2199,
    discountedPrice: 1799,
    discountPercent: 18,
    noRefundNotice:
      'No Refund Policy: Digital source code, ML artifacts, and assets are strictly non-refundable once delivered.',
    description:
      'A sleek, dark-mode movie recommendation platform powered by a hybrid ML engine combining TF-IDF content similarity, Top-K Item-Based Collaborative Filtering, and 64-component TruncatedSVD latent factors. Includes cold-start onboarding, natural-language AI search, evidence-grounded match explanations, watchlists, and 0.5-star ratings.',
    metrics: [
      { label: 'Training Ratings', value: '32M+' },
      { label: 'Movie Catalogue', value: '87,585 Films' },
      { label: 'Hybrid Engine', value: 'SVD + TF-IDF + CF' },
      { label: 'API Docs', value: 'Swagger + OpenAPI' },
    ],
    highlights: [
      'Hybrid Recommendation Engine with real-time online fold-in as users rate movies',
      'Evidence-grounded explanations showing why every film matched your taste',
      'Cold-start Onboarding Quiz (genres, anchor movies, era, languages & moods)',
      'Natural-Language AI Search ("movies like Interstellar with less action")',
      'Optional TMDB poster enrichment with deterministic cinema PosterArt fallbacks',
    ],
    stack: [
      { name: 'React 18', category: 'Frontend' },
      { name: 'Tailwind CSS', category: 'Frontend' },
      { name: 'Recharts', category: 'Frontend' },
      { name: 'Node.js & Express', category: 'Backend' },
      { name: 'MongoDB & Mongoose', category: 'Database' },
      { name: 'Swagger / Zod', category: 'Backend' },
      { name: 'Python & FastAPI', category: 'ML Service' },
      { name: 'TruncatedSVD & SciPy', category: 'ML Service' },
      { name: 'Docker Compose', category: 'Infra' },
    ],
    deliverables: [
      'Full Frontend + Backend + FastAPI ML Source Code',
      'MovieLens 32M Hybrid Recommender Pipeline & Docs',
      'Docker Compose & Swagger/OpenAPI Specs',
      'Jest, Pytest & Vitest Automated Test Suites',
    ],
  },
];
