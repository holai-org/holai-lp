import { t as m } from "./chunk-V3YWWTDH.BVYEoG-k.js";
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.esm.min/sizeCapture-56ELNSSC.mjs
function a() {
	if (!(typeof globalThis > "u")) return globalThis;
}
m(a, "getCaptureGlobal");
function l() {
	return !!a()?.mermaidCaptureSizes;
}
m(l, "shouldCaptureSizes");
function s() {
	return typeof location > "u" ? "browser-dev" : `${location.pathname}${location.search}`;
}
m(s, "capturedFromLocation");
function p(r, i) {
	let t = a();
	if (!t) return;
	let e = i.node(), d = ((e && "ownerSVGElement" in e ? e.ownerSVGElement : null) ?? e)?.id ?? "(unknown)";
	t.mermaidCapturedSizes ??= [];
	let o = {
		svgId: d,
		sizes: r
	};
	t.mermaidCapturedSizes.push(o), t.mermaidLastCapturedSizes = o;
}
m(p, "emitCapturedSizes");
function f(r, i) {
	let t = [];
	for (let e of i.nodes) e.isGroup || t.push({
		id: e.id,
		width: e.width ?? 0,
		height: e.height ?? 0
	});
	t.length !== 0 && p({
		metadata: {
			captureVersion: 1,
			capturedAt: (/* @__PURE__ */ new Date()).toISOString(),
			capturedFrom: s()
		},
		nodes: t
	}, r);
}
m(f, "captureNodeSizes");
export { f as captureNodeSizes };
