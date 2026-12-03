import { c as De } from "./chunk-VLFMOWSA.XPtLT1HP.js";
import { V as ia } from "./chunk-NXZFCOWJ.DN4AqJRd.js";
import { t as m } from "./chunk-V3YWWTDH.BVYEoG-k.js";
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.esm.min/chunk-NYALJP3A.mjs
var d = m((t) => {
	let { securityLevel: m } = De(), o = ia("body");
	if (m === "sandbox") {
		let c = ia(`#i${t}`).node()?.contentDocument ?? document;
		o = ia(c.body);
	}
	return o.select(`#${t}`);
}, "selectSvgElement");
export { d as t };
