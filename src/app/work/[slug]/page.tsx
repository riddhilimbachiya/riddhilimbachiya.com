import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import Link from 'next/link';
import { NavArrowLeft } from 'iconoir-react';

import { getAllCaseStudySlugs, getCaseStudy } from '@/lib/case-studies';
import BlogContent from '@/components/blog/blog-content';
import Badge from '@/components/general/badge';
import Footer from '@/components/layout/footer';

interface PageProps {
  params: { slug: string };
}

const proseClasses = [
  'prose max-w-none font-inter',
  'prose-h2:text-[28px] prose-h2:font-bold prose-h2:text-gray-900 prose-h2:mt-16 prose-h2:mb-6 prose-h2:leading-tight prose-h2:tracking-tight',
  'prose-h3:text-xl prose-h3:font-bold prose-h3:text-gray-900 prose-h3:mt-12 prose-h3:mb-5 prose-h3:leading-snug',
  'prose-p:text-base prose-p:text-gray-600 prose-p:leading-[1.85] prose-p:my-5',
  'prose-a:text-gray-700 prose-a:underline prose-a:underline-offset-4 prose-a:decoration-gray-300 hover:prose-a:text-gray-900',
  'prose-strong:font-semibold prose-strong:text-gray-900',
  'prose-ul:my-5 prose-ul:pl-1 prose-ol:my-6 prose-ol:pl-1',
  'prose-li:text-gray-600 prose-li:leading-[1.85] prose-li:my-1 marker:text-gray-400',
  'prose-blockquote:border-l-[3px] prose-blockquote:border-gray-200 prose-blockquote:pl-5 prose-blockquote:text-gray-500 prose-blockquote:not-italic prose-blockquote:my-7',
  'prose-pre:bg-gray-50 prose-pre:text-gray-900 prose-pre:rounded-xl prose-pre:border prose-pre:border-gray-200 prose-pre:my-8 prose-pre:py-5 prose-pre:px-6 prose-pre:text-sm',
  'prose-table:text-sm prose-th:text-left prose-th:text-gray-800 prose-th:border prose-th:border-gray-200 prose-th:p-3 prose-td:text-gray-600 prose-td:border prose-td:border-gray-200 prose-td:p-3',
].join(' ');

export function generateStaticParams() {
  return getAllCaseStudySlugs().map((slug) => ({ slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const study = getCaseStudy(params.slug);
  if (!study) return { title: 'Work | Riddhi Limbachiya' };

  const url = `https://riddhilimbachiya.com/work/${params.slug}`;

  return {
    title: `${study.frontmatter.title} | Riddhi Limbachiya`,
    description: study.frontmatter.summary,
    alternates: { canonical: url },
    openGraph: {
      title: study.frontmatter.title,
      description: study.frontmatter.summary,
      url,
      images: [{ url: '/images/open-graph-riddhi.png', width: 1200, height: 630 }],
    },
  };
}

export default function CaseStudyPage({ params }: PageProps) {
  const study = getCaseStudy(params.slug);
  if (!study) notFound();

  return (
    <div className="flex w-full flex-col items-center">
      <div className="w-full max-w-[780px] mx-auto px-6 max-lg:px-4">
        <Link href="/#work">
          <span className="hover:text-gray-800 flex items-center gap-2 pt-8 text-sm text-gray-600">
            <NavArrowLeft height={14} width={14} aria-hidden="true" />
            Work
          </span>
        </Link>

        <article className="flex flex-col gap-8 py-16">
          <Badge className="w-max">{study.frontmatter.company}</Badge>
          <header className="flex flex-col gap-4">
            <h1 className="text-4xl sm:text-5xl leading-tight font-bold text-gray-900">
              {study.frontmatter.title}
            </h1>
            <p className="text-xl text-gray-500">{study.frontmatter.summary}</p>
          </header>
          <div className={proseClasses}>
            <BlogContent content={study.content} />
          </div>
        </article>
      </div>
      <Footer variant="light" />
    </div>
  );
}
