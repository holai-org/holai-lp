import { n as De, r as V, t as Ce } from "./chunk-AD2K7U72.uhb-6CBe.js";
import { t as c$1 } from "./chunk-N3CUNPOK.BCKbuGlG.js";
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
import { n as S } from "./chunk-ETFDQZFQ.BYwvTuDF.js";
import "./chunk-EKDPPX6U.DoqXuUBF.js";
import "./chunk-G35KUZXD.1rQs_7IE.js";
import "./chunk-FCGY7WDG.CPTpC-RE.js";
import "./chunk-PHMQW7SG.DmywHT9-.js";
import "./chunk-MWUZ53VY.vPTcex1V.js";
import "./chunk-NYALJP3A.D-zrdVz9.js";
import "./chunk-VLFMOWSA.XPtLT1HP.js";
import { q as pt } from "./chunk-NXZFCOWJ.DN4AqJRd.js";
import { t as m } from "./chunk-V3YWWTDH.BVYEoG-k.js";
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.esm.min/ebnfDiagram-R2OZYWV5.mjs
var b = S().RailroadEbnf.parser.LangiumParser;
var a = m((e) => {
	let t = e.alternatives.map(c);
	return t.length === 1 ? t[0] : {
		type: "choice",
		alternatives: t
	};
}, "transformChoice");
var c = m((e) => {
	let t = e.elements.map(d);
	return t.length === 1 ? t[0] : {
		type: "sequence",
		elements: t
	};
}, "transformSequence");
var u = m((e) => {
	switch (e.$type) {
		case "EbnfTerminal": return {
			type: "terminal",
			value: e.value
		};
		case "EbnfNonTerminal": return {
			type: "nonterminal",
			name: e.name
		};
		case "EbnfSpecial": return {
			type: "special",
			text: e.text
		};
		case "EbnfGroup": return a(e.element);
		case "EbnfOptional": return {
			type: "optional",
			element: a(e.element)
		};
		case "EbnfRepetition": return {
			type: "repetition",
			element: a(e.element),
			min: 0,
			max: 1 / 0
		};
		default: throw new Error(`Unsupported EBNF primary node: ${e.$type}`);
	}
}, "transformPrimary");
var y = m((e, t) => {
	switch (t.$type) {
		case "EbnfOptionalPostfix": return {
			type: "optional",
			element: e
		};
		case "EbnfZeroOrMorePostfix": return {
			type: "repetition",
			element: e,
			min: 0,
			max: 1 / 0
		};
		case "EbnfOneOrMorePostfix": return {
			type: "repetition",
			element: e,
			min: 1,
			max: 1 / 0
		};
		case "EbnfExceptionPostfix": return {
			type: "sequence",
			elements: [
				e,
				{
					type: "terminal",
					value: "-"
				},
				u(t.except)
			]
		};
		default: throw new Error(`Unsupported EBNF postfix node: ${t.$type}`);
	}
}, "transformPostfix");
var d = m((e) => e.postfixes.reduce((t, o) => y(t, o), u(e.base)), "transformTerm");
var g = m((e) => ({
	name: e.name,
	definition: a(e.definition)
}), "transformRule");
var x = m((e) => {
	c$1(e, V), e.title && V.setTitle(e.title), e.rules.map((t) => V.addRule(g(t)));
}, "populateDb");
var O = {
	parser: {
		parse: m((e) => {
			V.clear(), pt.debug("[EBNF Parser] Starting Langium parse");
			let t = b.parse(e);
			if (t.lexerErrors.length > 0 || t.parserErrors.length > 0) throw new p(t);
			let o = t.value;
			pt.debug("[EBNF Parser] Parsed rules:", o.rules.length), x(o), pt.debug("[EBNF Parser] Parse complete");
		}, "parse"),
		parser: { yy: V }
	},
	db: V,
	renderer: De,
	styles: Ce
};
export { O as diagram };
