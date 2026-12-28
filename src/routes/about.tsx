import { createFileRoute } from '@tanstack/react-router';
import { AboutPage } from '@/components/site/content-pages';
import { pageMeta } from '@/lib/site-meta';
export const Route = createFileRoute('/about')({
  head: () => pageMeta('About', 'Get to know Horizon Tours & Removals and plan your next chapter.'),
  component: AboutPage,
});
