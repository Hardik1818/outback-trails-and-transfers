import { createFileRoute } from '@tanstack/react-router';
import { ServicePage } from '@/components/site/content-pages';
import { pageMeta } from '@/lib/site-meta';
export const Route = createFileRoute('/tours')({
  head: () => pageMeta('Tours', 'Share your tour ideas and preferred destinations with Horizon.'),
  component: () => <ServicePage type="tours" />,
});
