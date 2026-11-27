import fs from 'fs';
import path from 'path';

export interface CaseStudyFrontmatter {
  title: string;
  summary: string;
  company: string;
}

export interface CaseStudy {
  slug: string;
  frontmatter: CaseStudyFrontmatter;
  content: string;
}

const CASE_STUDY_DIR = path.join(process.cwd(), 'src', 'content', 'case-studies');

function parseFrontmatter(fileContent: string): {
  data: Record<string, unknown>;
  content: string;
} {
  const match = fileContent.match(/^---\s*\n([\s\S]*?)\n---\s*\n([\s\S]*)$/);
  if (!match) return { data: {}, content: fileContent };

  const data: Record<string, unknown> = {};

  for (const line of match[1].split('\n')) {
    const colonIndex = line.indexOf(':');
    if (colonIndex === -1) continue;

    const key = line.slice(0, colonIndex).trim();
    let value: unknown = line.slice(colonIndex + 1).trim();

    if (typeof value === 'string' && value.startsWith('"') && value.endsWith('"')) {
      value = value.slice(1, -1);
    }

    if (typeof value === 'string' && value.startsWith('[') && value.endsWith(']')) {
      value = value
        .slice(1, -1)
        .split(',')
        .map((item) => item.trim().replace(/^["']|["']$/g, ''))
        .filter(Boolean);
    }

    data[key] = value;
  }

  return { data, content: match[2] };
}

function toFrontmatter(data: Record<string, unknown>): CaseStudyFrontmatter {
  return {
    title: String(data.title ?? ''),
    summary: String(data.summary ?? ''),
    company: String(data.company ?? ''),
  };
}

function readSlug(slug: string): CaseStudy | null {
  const filePath = path.join(CASE_STUDY_DIR, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;

  const fileContent = fs.readFileSync(filePath, 'utf-8');
  const { data, content } = parseFrontmatter(fileContent);

  return {
    slug,
    frontmatter: toFrontmatter(data),
    content,
  };
}

export function getAllCaseStudySlugs(): string[] {
  if (!fs.existsSync(CASE_STUDY_DIR)) return [];

  return fs
    .readdirSync(CASE_STUDY_DIR)
    .filter((file) => file.endsWith('.mdx') && !file.startsWith('_'))
    .map((file) => file.replace(/\.mdx$/, ''));
}

export function getCaseStudy(slug: string): CaseStudy | null {
  if (slug.startsWith('_')) return null;
  return readSlug(slug);
}

export function getCaseStudiesByCompany(company: string): CaseStudy[] {
  return getAllCaseStudySlugs()
    .map((slug) => getCaseStudy(slug))
    .filter((study): study is CaseStudy => {
      return study !== null && study.frontmatter.company === company;
    });
}
