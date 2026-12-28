import { createFileRoute } from '@tanstack/react-router';
import { ServicesPage } from '@/components/site/content-pages';
import { pageMeta } from '@/lib/site-meta';
export const Route = createFileRoute('/services')({
  head: () => pageMeta('Services', 'Explore tours and removals enquiries with Horizon.'),
  component: ServicesPage,
});
