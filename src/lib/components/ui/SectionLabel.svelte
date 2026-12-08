<script lang="ts">
	let { index, label }: { index: string; label: string } = $props();
</script>

<h2 class="section-label">
	<span class="bracket">[</span>
	<span class="index">{index}</span>
	<span class="separator">//</span>
	<span class="name">{label.toUpperCase()}</span>
	<span class="bracket">]</span>
</h2>

<style>
	.section-label {
		font-family: var(--font-display);
		font-size: 0.75rem;
		letter-spacing: 0.15em;
		font-weight: normal;
		color: var(--teal);
		margin: 0 0 1.5rem 0;
		display: flex;
		align-items: center;
		gap: 0.5rem;
	}

	.bracket {
		color: var(--surface2);
	}

	.index {
		color: var(--overlay1);
	}

	.separator {
		color: var(--surface2);
	}

	.name {
		font-weight: 700;
	}
</style>
