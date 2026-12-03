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
import { n as k } from "./chunk-QQ4VTD2Z.BRsq0Ne4.js";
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
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.esm.min/railroadDiagram-LDGO7TFH.mjs
var u = k().Railroad.parser.LangiumParser;
var i = m((r) => {
	switch (r.$type) {
		case "RailroadTerminalExpr": return {
			type: "terminal",
			value: r.value
		};
		case "RailroadNonTerminalExpr": return {
			type: "nonterminal",
			name: r.name
		};
		case "RailroadSpecialExpr": return {
			type: "special",
			text: r.text
		};
		case "RailroadSequenceExpr": {
			let e = r.elements.map(i);
			return e.length === 1 ? e[0] : {
				type: "sequence",
				elements: e
			};
		}
		case "RailroadChoiceExpr": {
			let e = r.alternatives.map(i);
			return e.length === 1 ? e[0] : {
				type: "choice",
				alternatives: e
			};
		}
		case "RailroadOptionalExpr": return {
			type: "optional",
			element: i(r.element)
		};
		case "RailroadOneOrMoreExpr": return {
			type: "repetition",
			element: i(r.element),
			min: 1,
			max: 1 / 0
		};
		case "RailroadZeroOrMoreExpr": return {
			type: "repetition",
			element: i(r.element),
			min: 0,
			max: 1 / 0
		};
		default: throw new Error(`Unsupported railroad expression: ${r.$type}`);
	}
}, "transformExpression");
var c = m((r) => ({
	name: r.name,
	definition: i(r.definition)
}), "transformRule");
var y = m((r) => {
	c$1(r, V), r.title && V.setTitle(r.title), r.rules.map((e) => V.addRule(c(e)));
}, "populateDb");
var E = {
	parser: {
		parse: m((r) => {
			V.clear(), pt.debug("[Railroad Parser] Starting Langium parse");
			let e = u.parse(r);
			if (e.lexerErrors.length > 0 || e.parserErrors.length > 0) throw new p(e);
			let l = e.value;
			pt.debug("[Railroad Parser] Parsed rules:", l.rules.length), y(l), pt.debug("[Railroad Parser] Parse complete");
		}, "parse"),
		parser: { yy: V }
	},
	db: V,
	renderer: De,
	styles: Ce
};
export { E as diagram };
