<script lang="ts">
	import { page } from '$app/stores';
	import { onMount } from 'svelte';
	import BlinkCursor from '$lib/components/ui/BlinkCursor.svelte';
	import GridFX from '$lib/components/ui/GridFX.svelte';
	import { ChevronDown } from 'lucide-svelte';

	let data = $derived($page.data.hero);

	let typedText = $state('');
	let showContent = $state(false);

	onMount(() => {
		const greeting = data?.greeting ?? '';
		let i = 0;
		const interval = setInterval(() => {
			typedText = greeting.slice(0, i + 1);
			i++;
			if (i >= greeting.length) {
				clearInterval(interval);
				setTimeout(() => (showContent = true), 300);
			}
		}, 60);

		return () => clearInterval(interval);
	});
</script>

<section id="hero" class="relative min-h-screen flex flex-col justify-center items-start px-12 py-16 max-md:px-6 max-md:py-12 overflow-hidden">
	<GridFX />

	<div class="max-w-[700px] z-2 relative">
		{#if data}
			<div class="flex items-center gap-3 mb-8 text-[0.9rem]">
				<span class="text-overlay0">{data.prompt}</span>
				<span class="text-green">{typedText}</span>
				<BlinkCursor />
			</div>

			<div class="transition-all duration-800 ease-out {showContent ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-5'}">
				<h1 class="font-[var(--font-display)] text-[3.5rem] max-md:text-[2.5rem] font-bold text-teal leading-tight mb-2 tracking-wide" style="text-shadow: var(--glow-teal);">
					{data.name}
				</h1>
				<p class="font-[var(--font-display)] text-[1.2rem] max-md:text-[1rem] text-text uppercase tracking-[0.15em] mb-3">
					{data.title}
				</p>
				<p class="text-subtext0 text-[0.95rem] mb-10 max-w-[500px]">
					{data.subtitle}
				</p>

				<div class="flex gap-4 flex-wrap">
					<a href={data.cta.href}
						class="px-6 py-2.5 bg-teal text-crust font-[var(--font-mono)] font-semibold text-[0.85rem] no-underline rounded-[var(--radius)] transition-all duration-300 hover:shadow-[var(--glow-teal)] hover:-translate-y-0.5">
						{data.cta.label}
					</a>
					<a href={data.cta_secondary.href}
						class="px-6 py-2.5 border border-surface2 text-subtext1 font-[var(--font-mono)] text-[0.85rem] no-underline rounded-[var(--radius)] transition-all duration-300 hover:border-teal hover:text-teal">
						{data.cta_secondary.label}
					</a>
				</div>
			</div>
		{/if}
	</div>

	<a href="#about" class="absolute bottom-8 left-1/2 -translate-x-1/2 text-overlay0 no-underline z-2 animate-bounce">
		<ChevronDown size={24} />
	</a>
</section>
