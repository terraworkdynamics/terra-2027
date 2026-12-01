export const siteUrl = 'https://terradigitalizedynamics.com';
export const siteName = 'TerraDigitalize Dynamics';
export const defaultTitle = 'AI Development & Custom Software Company in Bengaluru | TerraDigitalize Dynamics';
export const defaultDescription =
  'TerraDigitalize Dynamics is an AI development and custom software company in Bengaluru building production AI systems, SaaS platforms, websites, mobile apps, and four in-house AI products.';

export const seoKeywords = [
  'TerraDigitalize Dynamics',
  'AI products India',
  'HarvestAI',
  'InterviewAI',
  'ClinicAI',
  'NewsAI',
  'AI development company India',
  'AI development company Bengaluru',
  'custom software company Bengaluru',
  'agentic AI development',
  'custom software development',
  'SaaS product development',
  'website development Bengaluru',
  'mobile app development India',
  'digital growth services',
  'healthcare software development',
  'agritech AI',
  'HR tech AI interviews',
];

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': ['Organization', 'ProfessionalService'],
  name: siteName,
  url: siteUrl,
  logo: `${siteUrl}/logo.png`,
  image: `${siteUrl}/logo.png`,
  description: defaultDescription,
  email: 'contact@terradigitalizedynamics.com',
  telephone: '+91-9148766045',
  foundingLocation: {
    '@type': 'Place',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Bengaluru',
      addressRegion: 'Karnataka',
      addressCountry: 'IN',
    },
  },
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    addressCountry: 'IN',
  },
  areaServed: ['IN', 'US', 'GB', 'AE', 'SG'],
  sameAs: [
    'https://www.linkedin.com/company/terradigitalize-dynamics/',
    'https://www.instagram.com/terradigitalize_dynamics',
  ],
  knowsAbout: [
    'Agentic AI',
    'Retrieval augmented generation',
    'Software engineering',
    'SaaS platforms',
    'Web development',
    'Mobile application development',
    'Data engineering',
    'Digital marketing',
    'Generative search optimization',
  ],
};

export const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: siteName,
  url: siteUrl,
  description: defaultDescription,
  publisher: {
    '@type': 'Organization',
    name: siteName,
    logo: `${siteUrl}/logo.png`,
  },
  inLanguage: 'en-IN',
};

export const staticRoutes = [
  '',
  '/products',
  '/services',
  '/industries',
  '/portfolio',
  '/blog',
  '/case-studies',
  '/about',
  '/careers',
  '/contact',
  '/book-a-demo',
  '/privacy',
  '/terms',
] as const;
