import { createFileRoute } from '@tanstack/react-router';
import { HomePage } from '@/components/site/home';
import { pageMeta } from '@/lib/site-meta';
export const Route = createFileRoute('/')({
  head: () => pageMeta('Home', 'Explore tours and removals with Horizon. Plan your next move or next adventure.'),
  component: HomePage,
});
