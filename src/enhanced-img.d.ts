/// <reference types="@sveltejs/enhanced-img" />

// enhanced-img only types `*?enhanced`; this covers imports that add
// width/format directives first, e.g. `foo.png?w=640;1024&enhanced`.
declare module '*&enhanced' {
	const outputs: import('@sveltejs/enhanced-img').Picture;
	export default outputs;
}
