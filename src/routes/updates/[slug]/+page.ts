import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

// Eagerly load all update .svx files
const modules = import.meta.glob('../../../content/updates/*.svx', { eager: true });

// Create a slug -> module map
const moduleMap = new Map<string, any>();
for (const [path, mod] of Object.entries(modules)) {
  const slug = path.split('/').pop()?.replace('.svx', '');
  if (slug) moduleMap.set(slug, mod);
}

export const load: PageLoad = async ({ params }) => {
  const slug = params.slug;

  const module = moduleMap.get(slug);
  if (!module) {
    console.error(`Update not found for slug: ${slug}`);
    throw error(404, 'Update not found');
  }

  return {
    updateComponent: module.default,
    updateTitle: module.metadata.title,
    version: module.metadata.version
  };
};
