import type { Metadata } from 'next';

import { SeoLandingPage } from '@/components/SeoLandingPage';
import { seoPages } from '@/lib/seo-pages';

const page = seoPages['resume-rewriter'];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};

export default function ResumeRewriterPage() {
  return <SeoLandingPage page={page} />;
}
