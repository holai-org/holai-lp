import { n as De, r as V, t as Ce } from "./chunk-AD2K7U72.uhb-6CBe.js";
import { t as c$1 } from "./chunk-N3CUNPOK.BCKbuGlG.js";
import { n as p } from "./chunk-XWQP5P3V.BK1iCjew.js";
import { t as P } from "./chunk-QQEUQRS4.0iZNzHvI.js";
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
import "./chunk-EKDPPX6U.DoqXuUBF.js";
import "./chunk-G35KUZXD.1rQs_7IE.js";
import "./chunk-FCGY7WDG.CPTpC-RE.js";
import "./chunk-PHMQW7SG.DmywHT9-.js";
import "./chunk-MWUZ53VY.vPTcex1V.js";
import "./chunk-NYALJP3A.D-zrdVz9.js";
import "./chunk-VLFMOWSA.XPtLT1HP.js";
import { q as pt } from "./chunk-NXZFCOWJ.DN4AqJRd.js";
import { t as m } from "./chunk-V3YWWTDH.BVYEoG-k.js";
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.esm.min/pegDiagram-TMXEBKVO.mjs
var c = P().RailroadPeg.parser.LangiumParser;
var g = m((e) => {
	let r = e.alternatives.map(d);
	return r.length === 1 ? r[0] : {
		type: "choice",
		alternatives: r
	};
}, "transformOrderedChoice");
var d = m((e) => {
	let r = e.elements.map(f);
	return r.length === 1 ? r[0] : {
		type: "sequence",
		elements: r
	};
}, "transformSequence");
var f = m((e) => {
	let r = y(e.suffix);
	return e.operator ? {
		type: "special",
		text: e.operator === "&" ? `&${u(r)}` : `!${u(r)}`
	} : r;
}, "transformPrefix");
var u = m((e) => {
	switch (e.type) {
		case "terminal": return `"${e.value}"`;
		case "nonterminal": return e.name;
		case "special": return e.text;
		default: return "(...)";
	}
}, "nodeToLabel");
var y = m((e) => {
	let r = S(e.primary);
	if (!e.operator) return r;
	switch (e.operator) {
		case "?": return {
			type: "optional",
			element: r
		};
		case "*": return {
			type: "repetition",
			element: r,
			min: 0,
			max: 1 / 0
		};
		case "+": return {
			type: "repetition",
			element: r,
			min: 1,
			max: 1 / 0
		};
		default: throw new Error(`Unsupported PEG suffix operator: ${e.operator}`);
	}
}, "transformSuffix");
var S = m((e) => {
	switch (e.$type) {
		case "PegLiteral": return {
			type: "terminal",
			value: e.value
		};
		case "PegIdentifier": return {
			type: "nonterminal",
			name: e.name
		};
		case "PegGroup": return g(e.element);
		case "PegAny": return {
			type: "special",
			text: e.dot
		};
		default: throw new Error(`Unsupported PEG primary node: ${e.$type}`);
	}
}, "transformPrimary");
var h = m((e) => ({
	name: e.name,
	definition: g(e.definition)
}), "transformRule");
var R = m((e) => {
	c$1(e, V), e.title && V.setTitle(e.title), e.rules.map((r) => V.addRule(h(r)));
}, "populateDb");
var N = {
	parser: {
		parse: m((e) => {
			V.clear(), pt.debug("[PEG Parser] Starting Langium parse");
			let r = c.parse(e);
			if (r.lexerErrors.length > 0 || r.parserErrors.length > 0) throw new p(r);
			let o = r.value;
			pt.debug("[PEG Parser] Parsed rules:", o.rules.length), R(o), pt.debug("[PEG Parser] Parse complete");
		}, "parse"),
		parser: { yy: V }
	},
	db: V,
	renderer: De,
	styles: Ce
};
export { N as diagram };
