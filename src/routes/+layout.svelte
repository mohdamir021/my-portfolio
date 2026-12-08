<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import Sidebar from '$lib/components/layout/Sidebar.svelte';
	import Topbar from '$lib/components/layout/Topbar.svelte';
	import Footer from '$lib/components/layout/Footer.svelte';
	import CommandMenu from '$lib/components/ui/CommandMenu.svelte';
	import { page } from '$app/state';
	import { absoluteUrl, pageTitle, personJsonLd, site } from '$lib/site';
	import bgImage from '$lib/assets/profile-bg.png?w=640;1024;1581&enhanced';

	import { loadSavedTheme } from '$lib/commands/index.js';
	import type { Snippet } from 'svelte';

	let { children }: { children: Snippet } = $props();

	let activeSection = $state('hero');
	let ready = $state(false);

	const canonical = $derived(absoluteUrl(page.url.pathname));
	const ogImage = absoluteUrl(site.ogImage);
	// Escape "<" so the JSON can never close the script tag early.
	const jsonLd = JSON.stringify(personJsonLd).replace(/</g, '\\u003c');

	onMount(() => {
		ready = true;
		loadSavedTheme();

		const sections = ['hero', 'about', 'skills', 'projects', 'contact'];
		const observers: IntersectionObserver[] = [];

		for (const id of sections) {
			const el = document.getElementById(id);
			if (!el) continue;

			const observer = new IntersectionObserver(
				([entry]) => {
					if (entry.isIntersecting) {
						activeSection = id;
					}
				},
				{ threshold: 0.3 }
			);
			observer.observe(el);
			observers.push(observer);
		}

		return () => observers.forEach((o) => o.disconnect());
	});
</script>

<svelte:head>
	<link rel="canonical" href={canonical} />

	<meta property="og:type" content="website" />
	<meta property="og:site_name" content={site.name} />
	<meta property="og:title" content={pageTitle} />
	<meta property="og:description" content={site.description} />
	<meta property="og:url" content={canonical} />
	<meta property="og:locale" content={site.locale} />
	<meta property="og:image" content={ogImage} />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content={site.ogImageAlt} />

	<meta name="twitter:card" content={site.twitterCard} />
	<meta name="twitter:title" content={pageTitle} />
	<meta name="twitter:description" content={site.description} />
	<meta name="twitter:image" content={ogImage} />
	<meta name="twitter:image:alt" content={site.ogImageAlt} />

	{@html `<script type="application/ld+json">${jsonLd}</script>`}
</svelte:head>

<!-- Outside .app so it is never faded out by the page-load opacity transition. -->
<a class="skip-link" href="#main">Skip to content</a>

<div class="app" class:ready>
	<!-- Fixed background: stays put while the page scrolls -->
	<!-- Above the fold: eager + high priority, never lazy-loaded. -->
	<div class="bg-fixed" aria-hidden="true">
		<enhanced:img
			src={bgImage}
			alt=""
			sizes="100vw"
			loading="eager"
			fetchpriority="high"
			decoding="async"
		/>
	</div>

	<Sidebar {activeSection} />
	<Topbar />

	<main class="main" id="main" tabindex="-1">
		{@render children()}
		<Footer />
	</main>

	<CommandMenu />
</div>

<style>
	.app {
		opacity: 0;
		transition: opacity 0.4s ease;
	}

	.app.ready {
		opacity: 1;
	}

	/* Fixed, full-viewport background image + readability overlay.
	   Swap the image import above or the gradient below to restyle the backdrop. */
	.bg-fixed {
		position: fixed;
		inset: 0;
		z-index: 0;
		pointer-events: none;
	}

	.bg-fixed :global(img) {
		width: 100%;
		height: 100%;
		object-fit: cover;
		object-position: center;
	}

	.bg-fixed::after {
		content: '';
		position: absolute;
		inset: 0;
		background: linear-gradient(180deg, rgba(17, 17, 27, 0.78), rgba(30, 30, 46, 0.85));
	}

	/* Visually hidden until focused by keyboard. */
	.skip-link {
		position: fixed;
		top: 0.75rem;
		left: 0.75rem;
		z-index: 10000;
		padding: 0.6rem 1rem;
		background: var(--teal);
		color: var(--crust);
		font-family: var(--font-mono);
		font-size: 0.85rem;
		font-weight: 600;
		text-decoration: none;
		border-radius: var(--radius);
		transform: translateY(-200%);
	}

	.skip-link:focus-visible {
		transform: translateY(0);
		outline: 2px solid var(--crust);
		outline-offset: 2px;
		box-shadow: var(--glow-teal);
	}

	.main:focus {
		outline: none;
	}

	.main {
		position: relative;
		z-index: 1;
		margin-left: 240px;
		min-height: 100vh;
	}

	@media (max-width: 1023px) {
		.main {
			margin-left: 0;
		}
	}
</style>
