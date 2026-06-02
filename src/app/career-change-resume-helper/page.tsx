import type { Metadata } from 'next';

import { SeoLandingPage } from '@/components/SeoLandingPage';
import { seoPages } from '@/lib/seo-pages';

const page = seoPages['career-change-resume-helper'];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};

export default function CareerChangeResumeHelperPage() {
  return <SeoLandingPage page={page} />;
}
