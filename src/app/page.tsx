import type { Metadata } from 'next';

import Journey from '@/components/sections/journey';
import Footer from '@/components/layout/footer';
import Hero from '@/components/sections/hero';
import Testimonials from '@/components/sections/testimonials';
import Work from '@/components/sections/work';
import PersonalProjects from '@/components/sections/personal-projects';
import Companies from '@/components/general/companies';

export const metadata: Metadata = {
  title: 'Riddhi Limbachiya | Senior Product/Design Engineer | Product, Design & Code',
  description:
    'Senior Product/Design Engineer for B2B SaaS founders. 8 years taking a rough idea, deciding what to build, designing in code with AI — UX, accessible, animations, no Figma handoff — and shipping it in React and Next.js. Available for US, UK, and AU startups remotely.',
  alternates: { canonical: 'https://riddhilimbachiya.com' },
};

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Hero />
      <Journey />
      <Work />
      <PersonalProjects />
      <Testimonials />
      <Companies />
      <Footer />
    </main>
  );
}
