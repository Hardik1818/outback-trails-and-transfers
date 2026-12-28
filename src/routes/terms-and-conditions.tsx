import { createFileRoute } from '@tanstack/react-router';
import { TermsPage } from '@/components/site/content-pages';
import { pageMeta } from '@/lib/site-meta';
export const Route = createFileRoute('/terms-and-conditions')({
  head: () => pageMeta('Terms & Conditions', 'Draft website terms for the Horizon frontend demonstration.'),
  component: TermsPage,
});
