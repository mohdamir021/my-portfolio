<script lang="ts">
	import Hero from '$lib/components/sections/Hero.svelte';
	import About from '$lib/components/sections/About.svelte';
	import Skills from '$lib/components/sections/Skills.svelte';
	import Projects from '$lib/components/sections/Projects.svelte';
	import Contact from '$lib/components/sections/Contact.svelte';
	import { pageTitle, site } from '$lib/site';
</script>

<svelte:head>
	<title>{pageTitle}</title>
	<meta name="description" content={site.description} />
</svelte:head>

<Hero />
<About />
<Skills />
<Projects />
<Contact />
