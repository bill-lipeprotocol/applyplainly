import type { Metadata } from 'next';

import { SeoLandingPage } from '@/components/SeoLandingPage';
import { seoPages } from '@/lib/seo-pages';

const page = seoPages['cover-letter-generator'];

export const metadata: Metadata = {
  title: page.title,
  description: page.description,
};

export default function CoverLetterGeneratorPage() {
  return <SeoLandingPage page={page} />;
}
