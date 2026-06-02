import type { Metadata } from 'next';

import { SeoLandingPage } from '@/components/SeoLandingPage';
import { seoPages } from '@/lib/seo-pages';

const page = seoPages['job-description-resume-match'];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};

export default function JobDescriptionResumeMatchPage() {
  return <SeoLandingPage page={page} />;
}
