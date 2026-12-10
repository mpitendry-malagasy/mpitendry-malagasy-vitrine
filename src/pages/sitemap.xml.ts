import type { APIRoute } from 'astro';
import { homePath, languages } from '../i18n';

export const GET: APIRoute = ({ site }) => {
	const url = (path: string) => new URL(path, site).href;
	const alternates = [
		...languages.map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${url(homePath[l])}"/>`),
		`<xhtml:link rel="alternate" hreflang="x-default" href="${url(homePath.fr)}"/>`,
	].join('');
	const lastmod = new Date().toISOString().slice(0, 10);
	const entries = languages
		.map((l) => `<url><loc>${url(homePath[l])}</loc><lastmod>${lastmod}</lastmod>${alternates}</url>`)
		.join('');
	const xml = `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${entries}</urlset>`;
	return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
