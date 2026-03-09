import dts from "./lib/dtsPlugin";

console.log("building package...");

// Browser build
await Bun.build({
	entrypoints: ["./src/browser.ts"],
	outdir: "dist",
	minify: false,
	sourcemap: "external",
	target: "browser",
	plugins: [dts()],
	splitting: true,
});

// Server build
await Bun.build({
	entrypoints: ["./src/server.ts"],
	outdir: "dist",
	minify: false,
	sourcemap: "external",
	target: "node",
	plugins: [dts()],
	splitting: true,
	external: ["@napi-rs/canvas"],
});

// Main entry point build
await Bun.build({
	entrypoints: ["./src/index.ts"],
	outdir: "dist",
	minify: false,
	sourcemap: "external",
	target: "node",
	plugins: [dts()],
	splitting: true,
});

// Common entry point build
await Bun.build({
	entrypoints: ["./src/common.ts"],
	outdir: "dist",
	minify: false,
	sourcemap: "external",
	target: 'browser',
	plugins: [dts()],
	splitting: true,
});

console.log("done, package built!");
