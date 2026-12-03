const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["_astro/elk-VW7CPVO3.n42uUMgX.js","_astro/chunk-DJPHBUKM.D1OWEsC7.js","_astro/chunk-3NO356PZ.-cNcxNh9.js","_astro/chunk-Z2IEFKAF.BwxTFMAl.js","_astro/chunk-3DCBE5TA.B_fKLMqt.js","_astro/chunk-JENJ2NYI.d7D2Ajz4.js","_astro/chunk-V3YWWTDH.BVYEoG-k.js","_astro/chunk-FRYFDGAD.BF9eYPkf.js","_astro/chunk-VLFMOWSA.XPtLT1HP.js","_astro/chunk-NXZFCOWJ.DN4AqJRd.js","_astro/preload-helper.Dc1RwkV2.js","_astro/chunk-KNGDTZMA.CvH7lpoN.js","_astro/chunk-UCIVM6JH.CQNQY1-s.js","_astro/chunk-EB7S5WDG.DZEiFy5c.js","_astro/chunk-VHEAKMU3.BaY5yRCZ.js","_astro/chunk-PNVTB6QF.DyHPQ9jx.js","_astro/chunk-Q7AU6FSL.CWpEHfyQ.js","_astro/chunk-H3Y7VZGV.BxLHT0XE.js","_astro/chunk-767MNKTJ.y4XAYdwg.js","_astro/dagre-75NMZP4T.Ctguc8ch.js","_astro/swimlanes-VL4ZZWC5.QwMq58H4.js","_astro/cose-bilkent-U4P6ZWTA.Deq2sPiR.js","_astro/chunk-CPAW7BRR.BwtVP1q5.js"])))=>i.map(i=>d[i]);
import { t as y } from "./chunk-5LJW3EUZ.CBf0vfHl.js";
import { n as Kt } from "./chunk-767MNKTJ.y4XAYdwg.js";
import { d as la, f as pa, i as Ne, s as da, u as ka } from "./chunk-3NO356PZ.-cNcxNh9.js";
import { r as T } from "./chunk-Z2IEFKAF.BwxTFMAl.js";
import { t as G } from "./chunk-3DCBE5TA.B_fKLMqt.js";
import { y as ur } from "./chunk-EB7S5WDG.DZEiFy5c.js";
import { V as ad, et as si } from "./chunk-VLFMOWSA.XPtLT1HP.js";
import { q as pt } from "./chunk-NXZFCOWJ.DN4AqJRd.js";
import { t as m } from "./chunk-V3YWWTDH.BVYEoG-k.js";
import { t as __vitePreload } from "./preload-helper.Dc1RwkV2.js";
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.esm.min/chunk-UGEUIIAL.mjs
var k = {
	common: ad,
	getConfig: si,
	insertCluster: Kt,
	insertEdge: pa,
	insertEdgeLabel: la,
	insertMarkers: ka,
	insertNode: T,
	interpolateToCurve: ur,
	labelHelper: G,
	log: pt,
	positionEdgeLabel: da
};
var D = [
	"elk.stress",
	"elk.force",
	"elk.mrtree",
	"elk.sporeOverlap",
	"elk.box",
	"elk.rectpacking"
];
var n = Object.create(null);
var I = m((e) => {
	for (let r of e) n[r.name] = r;
}, "registerLayoutLoaders");
var b = m(() => {
	let e = m(async () => await __vitePreload(() => import("./elk-VW7CPVO3.n42uUMgX.js"), __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18])), "loader");
	return [{
		name: "elk",
		loader: e,
		algorithm: "elk.layered"
	}, ...D.map((r) => ({
		name: r,
		loader: e,
		algorithm: r
	}))];
}, "elkLayoutLoaders");
m(() => {
	I([
		{
			name: "dagre",
			loader: m(async () => await __vitePreload(() => import("./dagre-75NMZP4T.Ctguc8ch.js"), __vite__mapDeps([19,16,17,6,18,3,4,5,7,8,9,10,11,12,13,14,15,2])), "loader")
		},
		{
			name: "swimlane",
			loader: m(async () => await __vitePreload(() => import("./swimlanes-VL4ZZWC5.QwMq58H4.js"), __vite__mapDeps([20,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18])), "loader")
		},
		{
			name: "cose-bilkent",
			loader: m(async () => await __vitePreload(() => import("./cose-bilkent-U4P6ZWTA.Deq2sPiR.js"), __vite__mapDeps([21,22,6,9])), "loader")
		},
		...b()
	]);
}, "registerDefaultLayoutLoaders")();
var B = m(async (e, r) => {
	if (!Object.hasOwn(n, e.layoutAlgorithm)) throw new Error(`Unknown layout algorithm: ${e.layoutAlgorithm}`);
	if (e.diagramId) for (let a of e.nodes) {
		let A = a.domId || a.id;
		a.domId = `${e.diagramId}-${A}`;
	}
	let t = n[e.layoutAlgorithm], O = await t.loader();
	y(r, e.config);
	let x = await O.render(e, r, k, { algorithm: t.algorithm });
	return Ne(r.node()), x;
}, "render");
var s = "dagre";
var F = m((e = "", { fallback: r = s } = {}) => {
	if (Object.hasOwn(n, e)) return e;
	for (let t of [r, s]) if (Object.hasOwn(n, t)) return pt.warn(`Layout algorithm ${e} is not registered. Using ${t} as fallback.`), t;
	throw new Error(`Neither layout algorithm ${e}, ${r}, nor ${s} is registered.`);
}, "getRegisteredLayoutAlgorithm");
export { F as n, I as r, B as t };
