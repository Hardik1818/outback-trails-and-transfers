import { createFileRoute } from '@tanstack/react-router';
import { GalleryPage } from '@/components/site/gallery';
import { pageMeta } from '@/lib/site-meta';
export const Route = createFileRoute('/gallery')({
  validateSearch: (search: Record<string, unknown>): {category?: string | undefined} => ({category: typeof search['category'] === 'string' ? search['category'] : undefined}),
  head: () => pageMeta('Gallery', 'Explore illustrative coastal, countryside and moving images.'),
  component: GalleryPage,
});
