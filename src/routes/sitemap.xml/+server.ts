import { absoluteUrl } from '$lib/site';
import type { RequestHandler } from './$types';

export const prerender = true;

// Single-page site: one URL. Add entries here if more routes are created.
const paths = ['/'];

export const GET: RequestHandler = () => {
	const lastmod = new Date().toISOString().slice(0, 10);
	const urls = paths
		.map((p) => `\t<url>\n\t\t<loc>${absoluteUrl(p)}</loc>\n\t\t<lastmod>${lastmod}</lastmod>\n\t</url>`)
		.join('\n');

	const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;

	return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
