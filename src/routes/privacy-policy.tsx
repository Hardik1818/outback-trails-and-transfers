import { createFileRoute } from '@tanstack/react-router';
import { PrivacyPage } from '@/components/site/content-pages';
import { pageMeta } from '@/lib/site-meta';
export const Route = createFileRoute('/privacy-policy')({
  head: () => pageMeta('Privacy Policy', 'Draft privacy information for the Horizon demonstration website.'),
  component: PrivacyPage,
});
