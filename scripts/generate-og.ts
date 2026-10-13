/**
 * Generates static/og.png (1200×630) for Open Graph / Twitter cards.
 *
 *   pnpm og
 *
 * Needs Node >= 22.18 (runs .ts directly). Edit the TEXT / COLORS below and re-run.
 * Fonts come from @fontsource (woff), so nothing needs downloading by hand.
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import satori from 'satori';
import { Resvg } from '@resvg/resvg-js';
import { site } from '../src/lib/site.ts';

const WIDTH = 1200;
const HEIGHT = 630;

// Catppuccin Mocha (mirrors src/app.css)
const C = {
	crust: '#11111b',
	mantle: '#181825',
	surface0: '#313244',
	surface1: '#45475a',
	surface2: '#585b70',
	overlay0: '#6c7086',
	overlay1: '#7f849c',
	subtext0: '#a6adc8',
	text: '#cdd6f4',
	teal: '#94e2d5',
	green: '#a6e3a1',
	red: '#f38ba8',
	yellow: '#f9e2af'
};

const TEXT = {
	prompt: '~/portfolio $',
	command: 'whoami',
	name: site.name,
	title: site.jobTitle.toUpperCase(),
	tagline: 'Clean, fast, multi-tenant web apps.',
	footer: new URL(site.url).host
};

const font = (pkg: string, file: string) =>
	readFileSync(fileURLToPath(new URL(`../node_modules/@fontsource/${pkg}/files/${file}`, import.meta.url)));

const fonts = [
	{ name: 'JetBrains Mono', data: font('jetbrains-mono', 'jetbrains-mono-latin-400-normal.woff'), weight: 400 as const, style: 'normal' as const },
	{ name: 'JetBrains Mono', data: font('jetbrains-mono', 'jetbrains-mono-latin-700-normal.woff'), weight: 700 as const, style: 'normal' as const },
	{ name: 'Space Mono', data: font('space-mono', 'space-mono-latin-700-normal.woff'), weight: 700 as const, style: 'normal' as const }
];

type Node = { type: string; props: { style?: Record<string, unknown>; children?: unknown } };
const el = (type: string, style: Record<string, unknown>, children?: unknown): Node => ({
	type,
	props: { style: { display: 'flex', ...style }, children }
});

const dot = (color: string) => el('div', { width: 14, height: 14, borderRadius: 7, background: color });

const tree = el(
	'div',
	{
		width: '100%',
		height: '100%',
		boxSizing: 'border-box',
		padding: 48,
		background: C.crust,
		backgroundImage: `linear-gradient(${C.teal}10 1px, transparent 1px), linear-gradient(90deg, ${C.teal}10 1px, transparent 1px)`,
		backgroundSize: '40px 40px',
		fontFamily: 'JetBrains Mono'
	},
	el(
		'div',
		{
			flexDirection: 'column',
			flexGrow: 1,
			boxSizing: 'border-box',
			background: C.mantle,
			border: `2px solid ${C.teal}`,
			borderRadius: 8,
			boxShadow: `0 0 40px ${C.teal}40`
		},
		[
			// window chrome
			el(
				'div',
				{ alignItems: 'center', gap: 10, padding: '18px 24px', borderBottom: `1px solid ${C.surface1}` },
				[
					dot(C.red),
					dot(C.yellow),
					dot(C.green),
					el('div', { marginLeft: 16, color: C.overlay0, fontSize: 20 }, '~/portfolio — zsh')
				]
			),
			// body
			el(
				'div',
				{ flexDirection: 'column', flexGrow: 1, justifyContent: 'center', padding: '0 64px', gap: 14 },
				[
					el('div', { fontSize: 28, gap: 14 }, [
						el('span', { color: C.overlay0 }, TEXT.prompt),
						el('span', { color: C.green }, TEXT.command)
					]),
					el(
						'div',
						{
							fontFamily: 'Space Mono',
							fontWeight: 700,
							fontSize: 108,
							color: C.teal,
							letterSpacing: 2,
							lineHeight: 1.05,
							textShadow: `0 0 24px ${C.teal}80`
						},
						TEXT.name
					),
					el(
						'div',
						{
							fontFamily: 'Space Mono',
							fontWeight: 700,
							fontSize: 40,
							color: C.text,
							letterSpacing: 8
						},
						TEXT.title
					),
					el('div', { fontSize: 28, color: C.subtext0, marginTop: 8 }, TEXT.tagline)
				]
			),
			// footer row
			el(
				'div',
				{ justifyContent: 'space-between', alignItems: 'center', padding: '0 64px 32px', fontSize: 24 },
				[
					// block cursor drawn as a shape (the █ glyph isn't in the Latin font subset)
					el('div', { color: C.teal, alignItems: 'center' }, [
						el('span', {}, TEXT.footer),
						el('div', { width: 14, height: 26, marginLeft: 8, background: C.teal })
					]),
					el('div', { color: C.overlay1 }, '[ 01 // PORTFOLIO ]')
				]
			)
		]
	)
);

const svg = await satori(tree as never, { width: WIDTH, height: HEIGHT, fonts });
const png = new Resvg(svg, { fitTo: { mode: 'width', value: WIDTH } }).render().asPng();

const out = fileURLToPath(new URL('../static/og.png', import.meta.url));
writeFileSync(out, png);
console.log(`Wrote ${out} (${(png.length / 1024).toFixed(0)} KB)`);
