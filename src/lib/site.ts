/** Single source of truth for SEO / sharing metadata (used by +layout.svelte, +page.svelte, sitemap, OG script). */
export const site = {
	url: 'https://codemiru.com',
	name: 'Mohammad Amir',
	fullName: 'Mohammad Amir bin Ibrahim',
	jobTitle: 'Web Developer',
	locale: 'en_MY',
	employer: 'Heyjom Sdn Bhd',
	description:
		'Mohammad Amir — Web Developer. I build clean, fast, multi-tenant web apps, currently shipping white-label SaaS at Heyjom.',
	ogImage: '/og.png',
	ogImageAlt: 'Mohammad Amir — Web Developer',
	twitterCard: 'summary_large_image',
	social: {
		github: 'https://github.com/mohdamir021',
		linkedin: 'https://linkedin.com/in/mohdamir210'
	}
} as const;

export const pageTitle = `${site.name} — ${site.jobTitle}`;

export function absoluteUrl(path = '/'): string {
	return new URL(path, site.url).toString();
}

export const personJsonLd = {
	'@context': 'https://schema.org',
	'@type': 'Person',
	name: site.name,
	alternateName: site.fullName,
	jobTitle: site.jobTitle,
	url: site.url,
	worksFor: { '@type': 'Organization', name: site.employer },
	sameAs: [site.social.github, site.social.linkedin]
};
