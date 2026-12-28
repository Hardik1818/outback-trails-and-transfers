import { createFileRoute } from '@tanstack/react-router';
import { ServicePage } from '@/components/site/content-pages';
import { pageMeta } from '@/lib/site-meta';
export const Route = createFileRoute('/removals')({
  head: () => pageMeta('Removals', 'Start planning your move and share your removals requirements.'),
  component: () => <ServicePage type="removals" />,
});
