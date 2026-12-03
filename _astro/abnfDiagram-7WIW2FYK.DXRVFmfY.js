import { n as De, r as V, t as Ce } from "./chunk-AD2K7U72.uhb-6CBe.js";
import { t as c } from "./chunk-N3CUNPOK.BCKbuGlG.js";
import { n as p } from "./chunk-XWQP5P3V.BK1iCjew.js";
import "./chunk-QQEUQRS4.0iZNzHvI.js";
import "./chunk-OO6OXEJO.BJptQc43.js";
import "./chunk-SQB72GJH.CpOKbYc_.js";
import "./chunk-FB4HB4A2.DsDpDTLk.js";
import "./chunk-OWKPCAA4.eT-AN_SW.js";
import "./chunk-XU3RQ3PZ.CqqNol6j.js";
import "./chunk-6GTQGJNM.yabVtY_b.js";
import "./chunk-4J7XMMR5.hs0bzgZi.js";
import "./chunk-S2SV4DS7.BxCPsVoc.js";
import "./chunk-QQ4VTD2Z.BRsq0Ne4.js";
import "./chunk-ETFDQZFQ.BYwvTuDF.js";
import { n as R$1 } from "./chunk-EKDPPX6U.DoqXuUBF.js";
import "./chunk-G35KUZXD.1rQs_7IE.js";
import "./chunk-FCGY7WDG.CPTpC-RE.js";
import "./chunk-PHMQW7SG.DmywHT9-.js";
import "./chunk-MWUZ53VY.vPTcex1V.js";
import "./chunk-NYALJP3A.D-zrdVz9.js";
import "./chunk-VLFMOWSA.XPtLT1HP.js";
import { q as pt } from "./chunk-NXZFCOWJ.DN4AqJRd.js";
import { t as m } from "./chunk-V3YWWTDH.BVYEoG-k.js";
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.esm.min/abnfDiagram-7WIW2FYK.mjs
var d = R$1().RailroadAbnf.parser.LangiumParser;
var s = m((e) => {
	let r = e.alternatives.map(y);
	return r.length === 1 ? r[0] : {
		type: "choice",
		alternatives: r
	};
}, "transformAlternation");
var y = m((e) => {
	let r = e.elements.map(R);
	return r.length === 1 ? r[0] : {
		type: "sequence",
		elements: r
	};
}, "transformConcatenation");
var g = m((e) => {
	if (e.includes("*")) {
		let [n, o] = e.split("*");
		return {
			min: n ? parseInt(n, 10) : 0,
			max: o ? parseInt(o, 10) : 1 / 0
		};
	}
	let r = parseInt(e, 10);
	return {
		min: r,
		max: r
	};
}, "parseRepeat");
var R = m((e) => {
	let r = N(e.primary);
	if (!e.repeat) return r;
	let { min: n, max: o } = g(e.repeat);
	return n === 0 && o === 1 ? {
		type: "optional",
		element: r
	} : {
		type: "repetition",
		element: r,
		min: n,
		max: o
	};
}, "transformElement");
var N = m((e) => {
	switch (e.$type) {
		case "AbnfStringLiteral": return {
			type: "terminal",
			value: e.value
		};
		case "AbnfNumVal": return {
			type: "terminal",
			value: e.value
		};
		case "AbnfRuleName": return {
			type: "nonterminal",
			name: e.name
		};
		case "AbnfGroup": return s(e.element);
		case "AbnfOptionalGroup": return {
			type: "optional",
			element: s(e.element)
		};
		default: throw new Error(`Unsupported ABNF primary node: ${e.$type}`);
	}
}, "transformPrimary");
var P = m((e) => ({
	name: e.name,
	definition: s(e.definition)
}), "transformRule");
var S = m((e) => {
	c(e, V), e.title && V.setTitle(e.title), e.rules.map((r) => V.addRule(P(r)));
}, "populateDb");
var C = {
	parser: {
		parse: m((e) => {
			V.clear(), pt.debug("[ABNF Parser] Starting Langium parse");
			let r = d.parse(e);
			if (r.lexerErrors.length > 0 || r.parserErrors.length > 0) throw new p(r);
			let n = r.value;
			pt.debug("[ABNF Parser] Parsed rules:", n.rules.length), S(n), pt.debug("[ABNF Parser] Parse complete");
		}, "parse"),
		parser: { yy: V }
	},
	db: V,
	renderer: De,
	styles: Ce
};
export { C as diagram };
