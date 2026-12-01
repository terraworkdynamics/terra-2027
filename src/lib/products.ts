export type ProductStatus = 'Stealth' | 'In production';

export type Product = {
  slug: string;
  name: string;
  shortName: string;
  category: string;
  tagline: string;
  description: string;
  status: ProductStatus;
  highlights: string[];
  accent: string;
};

export const products: Product[] = [
  {
    slug: 'harvest-ai',
    name: 'HarvestAI',
    shortName: 'Farming',
    category: 'AgriTech',
    tagline: 'Field intelligence for modern farms.',
    description:
      'An AI system that reads crop signals, weather, and operations data to help farms plan irrigation, detect stress early, and improve yield decisions — without replacing the people who know the land.',
    status: 'In production',
    highlights: [
      'Crop health and stress signals',
      'Irrigation and input planning',
      'Seasonal yield forecasting',
      'Field ops dashboard for teams',
    ],
    accent: '#5c6c39',
  },
  {
    slug: 'interview-ai',
    name: 'InterviewAI',
    shortName: 'Interview',
    category: 'HR Tech',
    tagline: 'Structured interviews that scale with judgment.',
    description:
      'An AI-powered interview platform that runs consistent screening conversations, scores responses against role criteria, and hands hiring teams clear summaries — so humans decide with better signal.',
    status: 'In production',
    highlights: [
      'Role-aware interview flows',
      'Consistent scoring rubrics',
      'Candidate summaries for panels',
      'Bias-aware review checkpoints',
    ],
    accent: '#3e4a25',
  },
  {
    slug: 'clinic-ai',
    name: 'ClinicAI',
    shortName: 'Medical',
    category: 'HealthTech',
    tagline: 'Clinical ops intelligence, calmly.',
    description:
      'Medical AI that supports clinics with intake, documentation assist, and operational insight — designed for privacy, reliability, and the real pace of care teams.',
    status: 'In production',
    highlights: [
      'Smart patient intake flows',
      'Documentation assistance',
      'Scheduling and ops signals',
      'Privacy-first architecture',
    ],
    accent: '#8a9a64',
  },
  {
    slug: 'news-ai',
    name: 'NewsAI',
    shortName: 'News',
    category: 'Media Tech',
    tagline: 'A newsroom that never sleeps.',
    description:
      'An AI news intelligence product that monitors sources, clusters stories, drafts briefings, and helps editorial teams publish faster with clearer coverage priorities.',
    status: 'In production',
    highlights: [
      'Multi-source story monitoring',
      'Clustered topic intelligence',
      'Editorial briefing drafts',
      'Coverage priority scoring',
    ],
    accent: '#d18e2f',
  },
];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}
