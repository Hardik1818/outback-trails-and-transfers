import coast from '@/assets/coast.asset.json';
import moving from '@/assets/moving.asset.json';
import vineyard from '@/assets/vineyard.asset.json';

export const business = {
  name: 'Horizon Tours & Removals',
  shortName: 'Horizon',
  phone: '[Business phone — to be provided]',
  email: '[Business email — to be provided]',
  address: '[Business address — to be provided]',
  abn: '[ABN — to be provided]',
  acn: '[ACN — if applicable]',
  serviceArea: '[Service areas — to be confirmed]',
  services: [
    { id: 'removals', name: 'Removals', title: 'A fresh start, without the stress.', description: 'Plan your next move with the details that matter. Tell us where you’re going and what you need moved.', image: moving.url, to: '/removals' as const, tags: ['Moving enquiries', 'Personalised requirements'] },
    { id: 'tours', name: 'Tours', title: 'New places. New perspectives.', description: 'Make room for a little adventure. Share your destination ideas and let’s start planning your next journey.', image: vineyard.url, to: '/tours' as const, tags: ['Tour enquiries', 'Your journey, your way'] },
  ],
};
export const images = { coast: coast.url, moving: moving.url, vineyard: vineyard.url };
export const navigation = [
  { label: 'Home', to: '/' }, { label: 'About', to: '/about' }, { label: 'Services', to: '/services' },
  { label: 'Removals', to: '/removals' }, { label: 'Tours', to: '/tours' }, { label: 'Gallery', to: '/gallery' }, { label: 'Contact', to: '/contact' },
] as const;
