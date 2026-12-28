import { createFileRoute } from '@tanstack/react-router';
import { QuotePage } from '@/components/site/content-pages';
import { pageMeta } from '@/lib/site-meta';
export const Route = createFileRoute('/request-a-quote')({
  head: () => pageMeta('Request a Quote', 'Try the validated frontend quote form for tours and removals.'),
  component: QuotePage,
});
