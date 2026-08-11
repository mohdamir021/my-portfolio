<!-- Animated grid background: scanlines + a faint grid with tracing light lines.
     Same effect used behind the Hero section. -->
<div class="scanlines absolute inset-0 z-1 pointer-events-none"></div>

<div class="animated-grid absolute inset-0 z-1 pointer-events-none overflow-hidden">
	<div class="grid-line-h"></div>
	<div class="grid-line-h delay-1"></div>
	<div class="grid-line-h delay-2"></div>
	<div class="grid-line-v"></div>
	<div class="grid-line-v delay-3"></div>
	<div class="grid-line-v delay-4"></div>
</div>

<style>
	/* Animated grid lines */
	.animated-grid {
		--line-color: var(--teal);
		background-image:
			linear-gradient(var(--accent-grid) 1px, transparent 1px),
			linear-gradient(90deg, var(--accent-grid) 1px, transparent 1px);
		background-size: 40px 40px;
	}

	.grid-line-h,
	.grid-line-v {
		position: absolute;
	}

	/* Horizontal tracing line */
	.grid-line-h {
		left: -200px;
		height: 1px;
		width: 200px;
		background: linear-gradient(90deg, transparent, var(--line-color), transparent);
		opacity: 0.4;
		animation: trace-h 8s linear infinite;
	}

	.grid-line-h.delay-1 {
		animation-delay: 3s;
		top: 30%;
		opacity: 0.25;
	}

	.grid-line-h.delay-2 {
		animation-delay: 5.5s;
		top: 70%;
		opacity: 0.3;
	}

	/* Vertical tracing line */
	.grid-line-v {
		top: -200px;
		width: 1px;
		height: 200px;
		background: linear-gradient(180deg, transparent, var(--line-color), transparent);
		opacity: 0.4;
		animation: trace-v 10s linear infinite;
	}

	.grid-line-v.delay-3 {
		animation-delay: 2s;
		left: 60%;
		opacity: 0.25;
	}

	.grid-line-v.delay-4 {
		animation-delay: 6s;
		left: 85%;
		opacity: 0.3;
	}

	@keyframes trace-h {
		0% {
			left: -200px;
			top: 20%;
		}
		100% {
			left: calc(100% + 200px);
			top: 20%;
		}
	}

	@keyframes trace-v {
		0% {
			top: -200px;
			left: 35%;
		}
		100% {
			top: calc(100% + 200px);
			left: 35%;
		}
	}

	/* Unique paths for delayed lines */
	.grid-line-h.delay-1 {
		animation-name: trace-h2;
	}
	.grid-line-h.delay-2 {
		animation-name: trace-h3;
	}
	.grid-line-v.delay-3 {
		animation-name: trace-v2;
	}
	.grid-line-v.delay-4 {
		animation-name: trace-v3;
	}

	@keyframes trace-h2 {
		0% { left: -200px; top: 45%; }
		100% { left: calc(100% + 200px); top: 45%; }
	}

	@keyframes trace-h3 {
		0% { left: -200px; top: 75%; }
		100% { left: calc(100% + 200px); top: 75%; }
	}

	@keyframes trace-v2 {
		0% { top: -200px; left: 60%; }
		100% { top: calc(100% + 200px); left: 60%; }
	}

	@keyframes trace-v3 {
		0% { top: -200px; left: 82%; }
		100% { top: calc(100% + 200px); left: 82%; }
	}
</style>
