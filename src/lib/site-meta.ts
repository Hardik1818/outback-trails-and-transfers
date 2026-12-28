import { business } from '@/config/business';
export function pageMeta(title: string, description: string) {
  return { meta: [
    { title: `${title} | ${business.name}` }, { name: 'description', content: description },
    { property: 'og:title', content: `${title} | ${business.name}` }, { property: 'og:description', content: description },
    { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' },
  ] };
}
