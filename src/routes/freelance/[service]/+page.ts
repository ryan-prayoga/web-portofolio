import { error } from '@sveltejs/kit';
import { servicePages } from '$lib/data/services';
import type { EntryGenerator, PageLoad } from './$types';
export const entries: EntryGenerator = () => servicePages.map(({ slug }) => ({ service: slug }));
export const load: PageLoad = ({ params }) => {
  const service = servicePages.find((s) => s.slug === params.service);
  if (!service) error(404, 'Service unavailable');
  return { service };
};
