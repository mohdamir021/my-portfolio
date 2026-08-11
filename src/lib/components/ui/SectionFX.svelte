<script lang="ts">
	// Decorative animated background. Two layers:
	//   .pattern — the faint static pattern (dots / diagonal / crosshatch / waves / circuit)
	//   .glow    — the SAME pattern drawn bright, revealed through a moving mask
	//              whose shape follows the pattern, so the glow "traces" along it.
	import { onMount } from 'svelte';

	let { pattern = 'dots' }: {
		pattern?: 'dots' | 'diagonal' | 'crosshatch' | 'waves' | 'circuit';
	} = $props();

	let fxEl: HTMLDivElement;
	let patternEl: HTMLDivElement;
	let glowEl: HTMLDivElement;

	function rand(min: number, max: number) {
		return Math.random() * (max - min) + min;
	}

	// One symmetric "chip" cluster (the same quadrant-mirrored motif as the
	// old fixed tile), centred on its own origin so it can be dropped at any
	// (x, y) via a <use transform="translate(...) scale(...)">.
	function clusterDefs(color: string) {
		return `<g id='c'>` +
			`<g fill='none' stroke='${color}' stroke-width='1.1' stroke-linecap='square'>` +
			`<path d='M0 0H50V-30H80'/><path d='M0 0V-30H40V-80'/>` +
			`<path d='M30 0V-20H70'/><path d='M0 -15H15V-60'/>` +
			`</g>` +
			`<g fill='${color}'>` +
			`<circle cx='50' cy='0' r='2'/><circle cx='50' cy='-30' r='2'/>` +
			`<circle cx='80' cy='-30' r='2'/><circle cx='0' cy='-30' r='2'/>` +
			`<circle cx='40' cy='-30' r='2'/><circle cx='40' cy='-80' r='2'/>` +
			`<circle cx='30' cy='0' r='2'/><circle cx='30' cy='-20' r='2'/>` +
			`<circle cx='70' cy='-20' r='2'/><circle cx='15' cy='-15' r='2'/>` +
			`<circle cx='15' cy='-60' r='2'/>` +
			`</g>` +
			`</g>` +
			`<g id='cluster'>` +
			`<use href='#c'/><use href='#c' transform='scale(-1,1)'/>` +
			`<use href='#c' transform='scale(1,-1)'/><use href='#c' transform='scale(-1,-1)'/>` +
			`<circle cx='0' cy='0' r='2.4' fill='${color}'/>` +
			`</g>`;
	}

	// Irregular grid of cluster centres: jittered spacing + random skips +
	// random scale, so the board reads differently top-to-bottom and
	// left-to-right instead of an obviously repeating tile.
	function buildLayout(w: number, h: number) {
		const xs: number[] = [];
		for (let x = rand(90, 150); x < w; x += rand(150, 230)) xs.push(x);
		const ys: number[] = [];
		for (let y = rand(90, 150); y < h; y += rand(150, 230)) ys.push(y);

		const placements: string[] = [];
		for (const y of ys) {
			for (const x of xs) {
				if (Math.random() < 0.18) continue;
				const jx = (x + rand(-35, 35)).toFixed(1);
				const jy = (y + rand(-35, 35)).toFixed(1);
				const scale = rand(0.7, 1.3).toFixed(2);
				placements.push(`<use href='#cluster' transform='translate(${jx},${jy}) scale(${scale})'/>`);
			}
		}
		return placements.join('');
	}

	function buildSvg(w: number, h: number, layout: string, color: string) {
		const svg =
			`<svg xmlns='http://www.w3.org/2000/svg' width='${w}' height='${h}' viewBox='0 0 ${w} ${h}'>` +
			`<defs>${clusterDefs(color)}</defs>${layout}</svg>`;
		return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
	}

	onMount(() => {
		if (pattern !== 'circuit' || !fxEl || !patternEl || !glowEl) return;

		const rect = fxEl.getBoundingClientRect();
		const w = Math.max(800, Math.round(rect.width) || 1200);
		const h = Math.max(500, Math.round(rect.height) || 800);
		const layout = buildLayout(w, h);

		const dim = buildSvg(w, h, layout, '#94e2d508');
		const lit = buildSvg(w, h, layout, '#94e2d5');

		for (const el of [patternEl, glowEl]) {
			el.style.backgroundSize = `${w}px ${h}px`;
			el.style.backgroundRepeat = 'no-repeat';
			el.style.backgroundPosition = 'center';
		}
		patternEl.style.backgroundImage = dim;
		glowEl.style.backgroundImage = lit;
	});
</script>

<div class="fx {pattern}" aria-hidden="true" bind:this={fxEl}>
	<div class="pattern" bind:this={patternEl}></div>
	<div class="glow" bind:this={glowEl}></div>
</div>

<style>
	.fx {
		position: absolute;
		inset: 0;
		z-index: 0;
		pointer-events: none;
		overflow: hidden;
	}

	.pattern,
	.glow {
		position: absolute;
		inset: 0;
	}

	/* ── Faint static patterns (themable via --accent-grid) ── */
	.dots .pattern {
		background-image: radial-gradient(circle, var(--accent-grid) 1.4px, transparent 1.4px);
		background-size: 26px 26px;
	}
	.diagonal .pattern {
		background-image: repeating-linear-gradient(45deg, var(--accent-grid) 0 1px, transparent 1px 24px);
	}
	.crosshatch .pattern {
		background-image:
			repeating-linear-gradient(45deg, var(--accent-grid) 0 1px, transparent 1px 28px),
			repeating-linear-gradient(-45deg, var(--accent-grid) 0 1px, transparent 1px 28px);
	}
	.waves .pattern {
		background-image: repeating-radial-gradient(
			circle at 50% 50%,
			transparent 0 28px,
			var(--accent-grid) 28px 29px
		);
	}

	/* Circuit board: one quadrant of traces + pads, mirrored 4× around the
	   tile centre for perfect symmetry, then repeated. The colour is baked
	   directly into each SVG (currentColor doesn't resolve reliably inside
	   an SVG used as a CSS background-image), one copy per shade so the
	   unlit traces match --accent-grid exactly like the other patterns. */
	.circuit {
		--circuit-svg-dim: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cdefs%3E%3Cg id='q'%3E%3Cg fill='none' stroke='%2394e2d508' stroke-width='1.1' stroke-linecap='square'%3E%3Cpath d='M80 80H130V50H160'/%3E%3Cpath d='M80 80V50H120V0'/%3E%3Cpath d='M110 80V60H150'/%3E%3Cpath d='M80 65H95V20'/%3E%3C/g%3E%3Cg fill='%2394e2d508'%3E%3Ccircle cx='130' cy='80' r='2'/%3E%3Ccircle cx='130' cy='50' r='2'/%3E%3Ccircle cx='160' cy='50' r='2'/%3E%3Ccircle cx='80' cy='50' r='2'/%3E%3Ccircle cx='120' cy='50' r='2'/%3E%3Ccircle cx='120' cy='0' r='2'/%3E%3Ccircle cx='110' cy='80' r='2'/%3E%3Ccircle cx='110' cy='60' r='2'/%3E%3Ccircle cx='150' cy='60' r='2'/%3E%3Ccircle cx='95' cy='65' r='2'/%3E%3Ccircle cx='95' cy='20' r='2'/%3E%3C/g%3E%3C/g%3E%3C/defs%3E%3Cuse href='%23q'/%3E%3Cuse href='%23q' transform='translate(160,0) scale(-1,1)'/%3E%3Cuse href='%23q' transform='translate(0,160) scale(1,-1)'/%3E%3Cuse href='%23q' transform='translate(160,160) scale(-1,-1)'/%3E%3Ccircle cx='80' cy='80' r='2.4' fill='%2394e2d508'/%3E%3C/svg%3E");
		--circuit-svg-lit: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cdefs%3E%3Cg id='q'%3E%3Cg fill='none' stroke='%2394e2d5' stroke-width='1.1' stroke-linecap='square'%3E%3Cpath d='M80 80H130V50H160'/%3E%3Cpath d='M80 80V50H120V0'/%3E%3Cpath d='M110 80V60H150'/%3E%3Cpath d='M80 65H95V20'/%3E%3C/g%3E%3Cg fill='%2394e2d5'%3E%3Ccircle cx='130' cy='80' r='2'/%3E%3Ccircle cx='130' cy='50' r='2'/%3E%3Ccircle cx='160' cy='50' r='2'/%3E%3Ccircle cx='80' cy='50' r='2'/%3E%3Ccircle cx='120' cy='50' r='2'/%3E%3Ccircle cx='120' cy='0' r='2'/%3E%3Ccircle cx='110' cy='80' r='2'/%3E%3Ccircle cx='110' cy='60' r='2'/%3E%3Ccircle cx='150' cy='60' r='2'/%3E%3Ccircle cx='95' cy='65' r='2'/%3E%3Ccircle cx='95' cy='20' r='2'/%3E%3C/g%3E%3C/g%3E%3C/defs%3E%3Cuse href='%23q'/%3E%3Cuse href='%23q' transform='translate(160,0) scale(-1,1)'/%3E%3Cuse href='%23q' transform='translate(0,160) scale(1,-1)'/%3E%3Cuse href='%23q' transform='translate(160,160) scale(-1,-1)'/%3E%3Ccircle cx='80' cy='80' r='2.4' fill='%2394e2d5'/%3E%3C/svg%3E");
	}
	.circuit .pattern {
		background-image: var(--circuit-svg-dim);
		background-size: 160px 160px;
	}

	/* ── Bright copy of the pattern, in the accent, that gets masked ── */
	.glow {
		opacity: 0.3;
		filter: drop-shadow(0 0 5px var(--teal)) blur(1.5px);
		-webkit-mask-repeat: no-repeat;
		mask-repeat: no-repeat;
	}
	.dots .glow {
		background-image: radial-gradient(circle, var(--teal) 1.6px, transparent 1.8px);
		background-size: 26px 26px;
	}
	.diagonal .glow {
		background-image: repeating-linear-gradient(45deg, var(--teal) 0 1px, transparent 1px 24px);
	}
	.crosshatch .glow {
		background-image:
			repeating-linear-gradient(45deg, var(--teal) 0 1px, transparent 1px 28px),
			repeating-linear-gradient(-45deg, var(--teal) 0 1px, transparent 1px 28px);
	}
	.waves .glow {
		background-image: repeating-radial-gradient(
			circle at 50% 50%,
			transparent 0 28px,
			var(--teal) 28px 29px
		);
	}
	.circuit .glow {
		background-image: var(--circuit-svg-lit);
		background-size: 160px 160px;
		/* Crisp traces: skip the shared blur() so the glow hugs the stroke
		   itself instead of bleeding into a halo outside the line. */
		filter: drop-shadow(0 0 1.5px var(--teal));
	}

	/* ── Moving masks: the "tracer" that sweeps straight across each pattern ── */

	/* Dots, diagonal & circuit: a glow band sweeping horizontally, left → right */
	.dots .glow,
	.diagonal .glow,
	.circuit .glow {
		--band: linear-gradient(to right, transparent 42%, #000 49%, #000 51%, transparent 58%);
		-webkit-mask-image: var(--band);
		mask-image: var(--band);
		-webkit-mask-size: 260% 100%;
		mask-size: 260% 100%;
		animation: band-horiz 7s linear infinite;
	}
	@keyframes band-horiz {
		from { -webkit-mask-position: 130% 0; mask-position: 130% 0; }
		to { -webkit-mask-position: -30% 0; mask-position: -30% 0; }
	}

	/* Crosshatch: a glow band sweeping vertically, top → bottom */
	.crosshatch .glow {
		--band: linear-gradient(to bottom, transparent 42%, #000 49%, #000 51%, transparent 58%);
		-webkit-mask-image: var(--band);
		mask-image: var(--band);
		-webkit-mask-size: 100% 260%;
		mask-size: 100% 260%;
		animation: band-vert 8s linear infinite;
	}
	@keyframes band-vert {
		from { -webkit-mask-position: 0 -30%; mask-position: 0 -30%; }
		to { -webkit-mask-position: 0 130%; mask-position: 0 130%; }
	}

	/* Waves: a ring-shaped mask expanding from the centre, like a ripple */
	.waves .glow {
		--ring: radial-gradient(circle, transparent 0 38%, #000 44% 50%, transparent 56%);
		-webkit-mask-image: var(--ring);
		mask-image: var(--ring);
		-webkit-mask-position: center;
		mask-position: center;
		animation: ripple 6s ease-out infinite;
	}
	.waves .glow::after {
		content: '';
		position: absolute;
		inset: 0;
		background: inherit;
		-webkit-mask-image: var(--ring);
		mask-image: var(--ring);
		-webkit-mask-repeat: no-repeat;
		mask-repeat: no-repeat;
		-webkit-mask-position: center;
		mask-position: center;
		animation: ripple 6s ease-out infinite;
		animation-delay: 3s;
	}
	@keyframes ripple {
		0% { -webkit-mask-size: 10% 10%; mask-size: 10% 10%; opacity: 0; }
		12% { opacity: 0.7; }
		100% { -webkit-mask-size: 300% 300%; mask-size: 300% 300%; opacity: 0; }
	}

	@media (prefers-reduced-motion: reduce) {
		.glow { display: none; }
	}
</style>
