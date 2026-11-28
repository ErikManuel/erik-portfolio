import { projects } from '@/lib/projects';
import { siteOrigin } from '@/lib/site';
import type { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/projects', '/about', '/contact', ...projects.map(({ slug }) => `/projects/${slug}`)];
  return paths.flatMap(path => {
    const languages = { es: `${siteOrigin}/es${path}`, en: `${siteOrigin}/en${path}` };
    return Object.values(languages).map(url => ({ url, alternates: { languages } }));
  });
}
