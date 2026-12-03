export const projects = [
  {
    id: 'house-price-pred',
    slug: 'house-price-pred',
    index: '01',
    name: 'NammaHomes',
    subtitle: 'House Price Prediction — Bengaluru Real Estate Marketplace',
    category: 'ML + Real Estate',
    accent: 'emerald',
    price: 1999,
    originalPrice: 2500,
    discountPercent: 20,
    description:
      'An AI-assisted Bengaluru real estate marketplace with ML price estimates and fair-price badges.',
    longDescription:
      'A complete Bengaluru real estate listings and AI valuation platform. Buyers explore interactive Leaflet / OpenStreetMap listings, run natural-language property searches, review locality analytics, and instantly verify whether an asking price is a Good Deal, Fair Price, or Overpriced using a scikit-learn Random Forest regression microservice.',
    tags: ['React', 'Leaflet', 'Node.js', 'MongoDB', 'FastAPI', 'scikit-learn', 'Docker'],
    metrics: [
      { value: '11,980+', label: 'clean records' },
      { value: '16', label: 'app pages' },
      { value: '₹32.79L', label: 'test MAE' },
      { value: '0.59', label: 'test R²' },
    ],
    features: [
      'Live AI Fair Price badge (Good Deal / Fair Price / Overpriced) with % difference',
      'Interactive Leaflet + OpenStreetMap Bengaluru explorer',
      'Recharts locality analytics with verified centroids',
      'Role-based buyer, seller & admin dashboards with JWT auth',
      'Multer image uploads with magic-byte validation',
      'Full ML pipeline scripts and FastAPI prediction service',
    ],
    included: [
      'React frontend and Express backend',
      'FastAPI scikit-learn prediction service',
      'Pre-trained price_pipeline.joblib and cleaned dataset',
      'Docker Compose setup, docs, and test suites',
    ],
    note: 'Predictions are statistical estimates based on historical Bengaluru property records, not formal appraisals or guaranteed valuations.',
    refundNote:
      'Digital source code, trained ML models, and assets are strictly non-refundable once delivered.',
  },
  {
    id: 'cinematch',
    slug: 'cinematch',
    index: '02',
    name: 'CineMatch',
    subtitle: 'AI-Powered Movie Recommendation Platform',
    category: 'Recommender System',
    accent: 'rose',
    price: 1799,
    originalPrice: 2199,
    discountPercent: 18,
    description:
      'A production-oriented movie discovery platform powered by a hybrid recommendation engine.',
    longDescription:
      'CineMatch combines content-based similarity, item-based collaborative filtering, and SVD latent factors to deliver personalised, explainable movie recommendations. It includes a cold-start onboarding quiz, natural-language search, ratings, watchlists, and analytics — trained on MovieLens 32M.',
    tags: ['React', 'Node.js', 'MongoDB', 'FastAPI', 'scikit-learn', 'Docker'],
    metrics: [
      { value: '32M+', label: 'MovieLens ratings' },
      { value: '87,585', label: 'movies indexed' },
      { value: '0.1002', label: 'Precision@10' },
      { value: '0.1205', label: 'NDCG@10' },
    ],
    features: [
      'Hybrid TF-IDF + item-based CF + TruncatedSVD recommender',
      'Cold-start onboarding without fabricated ratings',
      'Evidence-grounded recommendation explanations',
      'Natural-language movie search with structured filters',
      'Ratings, watchlists, history, and Recharts analytics',
      'Optional TMDB enrichment with graceful fallbacks',
    ],
    included: [
      'React frontend and Express backend',
      'Python FastAPI ML microservice',
      'Docker Compose setup for all services',
      'Backend, frontend, and ML test suites',
      'Project documentation and model reports',
    ],
    note: 'Uses the MovieLens 32M dataset, which is licensed for non-commercial educational and research use. The dataset is not included; buyers are responsible for obtaining and complying with its license.',
    refundNote:
      'Digital source code, trained ML models, and assets are strictly non-refundable once delivered.',
  },
];
