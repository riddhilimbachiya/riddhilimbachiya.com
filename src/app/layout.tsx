import type { Metadata } from 'next';
import { Montserrat, Inter } from 'next/font/google';

import './globals.css';
import Header from '@/components/layout/header';
import { PostHogProvider } from '@/components/providers/posthog-provider';

const montserrat = Montserrat({ subsets: ['latin'] });
const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

const title = 'Riddhi Limbachiya | Senior Product/Design Engineer | Product, Design & Code';
const description =
  'Senior Product/Design Engineer for B2B SaaS founders. 8 years taking a rough idea, deciding what to build, designing in code with AI — UX, accessible, animations, no Figma handoff — and shipping it in React and Next.js. Available for US, UK, and AU startups remotely.';
const url = 'https://riddhilimbachiya.com';

export const metadata: Metadata = {
  metadataBase: new URL(url),
  title,
  description,
  keywords: [
    'Senior Product/Design Engineer',
    'Senior Design/Product Engineer',
    'Product Design Engineer',
    'Product Engineer who designs',
    'Design Engineer',
    'Founding product engineer',
    'Hire product engineer for startup',
    'Frontend engineer who designs',
    'Designer who codes',
    'B2B SaaS product engineer',
    'React Next.js product engineer',
    'Design in code with AI',
    'Design systems engineer',
    'AI product engineer',
    'RAG engineer',
    '0 to 1 product engineer',
    'Remote product engineer US UK Australia',
    'Riddhi Limbachiya',
  ],
  creator: 'Riddhi Limbachiya',
  robots: { index: true, follow: true },
  alternates: { canonical: url },
  openGraph: {
    type: 'website',
    url,
    title,
    description,
    siteName: 'Riddhi Limbachiya',
    images: [{ url: '/images/open-graph-riddhi.png', width: 1200, height: 630, alt: 'Riddhi Limbachiya – Senior Product/Design Engineer' }],
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description,
    images: ['/images/open-graph-riddhi.png'],
    creator: '@limbachiyariddh',
  },
  verification: {
    google: 'nerboedeqbEdJKnC4Hgc-ukgx_iZg_uHUAZsrsVSDng',
  },
  other: {
    'theme-color': '#000000',
  },
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Riddhi Limbachiya',
  jobTitle: 'Senior Product/Design Engineer',
  description:
    'Senior Product/Design Engineer for B2B SaaS founders. Takes a rough idea, decides what is worth building, and designs in code with AI: UX standards, accessible UI, animations, no Figma handoff. Ships it in React and Next.js. 8 years. Works directly with CEOs. Remote with US, UK, and Australia startups.',
  url: 'https://riddhilimbachiya.com',
  email: 'riddhiilimbachiya@gmail.com',
  sameAs: [
    'https://www.linkedin.com/in/riddhi-limbachiya/',
    'https://github.com/riddhilimbachiya',
    'https://x.com/limbachiyariddh',
    'https://www.figma.com/community/file/1458512251907556084',
  ],
  knowsAbout: [
    'Product Design',
    'UX Design',
    'User Interface Design',
    'Frontend Engineering',
    'React',
    'Next.js',
    'TypeScript',
    'Tailwind CSS',
    'Design Systems',
    'Figma',
    'AI Integration',
    'RAG',
    'B2B SaaS',
    'Product Thinking',
    'Feature Specification',
    'Framer Motion',
    'Node.js',
  ],
  worksFor: {
    '@type': 'Organization',
    name: 'Freelance / Contract – Open to Full-time',
  },
  workLocation: [
    { '@type': 'Country', name: 'United States' },
    { '@type': 'Country', name: 'United Kingdom' },
    { '@type': 'Country', name: 'Australia' },
  ],
  hasOccupation: {
    '@type': 'Occupation',
    name: 'Senior Product/Design Engineer',
    occupationalCategory: '15-1252.00',
    description:
      'Owns product decisions, UX design, and frontend engineering for early-stage B2B SaaS. Works directly with founders and CEOs from a rough brief through a shipped product.',
    skills:
      'Product Thinking, UX Design, Interface Design, Frontend Engineering, React, Next.js, TypeScript, Design Systems, AI Integration, RAG',
  },
  image: 'https://riddhilimbachiya.com/images/riddhi.jpg',
};

const websiteJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Riddhi Limbachiya',
  url: 'https://riddhilimbachiya.com',
  description:
    'Portfolio of Riddhi Limbachiya — Senior Product/Design Engineer for B2B SaaS founders. Product thinking, UX design, and React/Next.js frontend in one person.',
};

const profilePageJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ProfilePage',
  mainEntity: {
    '@type': 'Person',
    name: 'Riddhi Limbachiya',
    jobTitle: 'Senior Product/Design Engineer',
    url: 'https://riddhilimbachiya.com',
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${montserrat.className} ${inter.variable} flex justify-center w-full flex-col`}>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(profilePageJsonLd) }}
        />
        <PostHogProvider>
          <Header />
          <main>{children}</main>
        </PostHogProvider>
      </body>
    </html>
  );
}
