<script lang="ts">
	// Decorative animated background. Two layers:
	//   .pattern — the faint static pattern (dots / diagonal / crosshatch / waves)
	//   .glow    — the SAME pattern drawn bright, revealed through a moving mask
	//              whose shape follows the pattern, so the glow "traces" along it.
	let { pattern = 'dots' }: {
		pattern?: 'dots' | 'diagonal' | 'crosshatch' | 'waves';
	} = $props();
</script>

<div class="fx {pattern}" aria-hidden="true">
	<div class="pattern"></div>
	<div class="glow"></div>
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

	/* ── Moving masks: the "tracer" that sweeps straight across each pattern ── */

	/* Dots & diagonal: a glow band sweeping horizontally, left → right */
	.dots .glow,
	.diagonal .glow {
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
