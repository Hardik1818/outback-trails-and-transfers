import { createFileRoute } from '@tanstack/react-router';
import { ContactPage } from '@/components/site/content-pages';
import { pageMeta } from '@/lib/site-meta';
export const Route = createFileRoute('/contact')({
  head: () => pageMeta('Contact', 'View contact placeholders and try the mock enquiry form.'),
  component: ContactPage,
});
