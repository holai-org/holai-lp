import { S as sw, _ as iw, f as eS, g as i, n as A$, o as R$, v as ju, w as vw, y as lw } from "./chunk-MWUZ53VY.vPTcex1V.js";
import { t as m } from "./chunk-V3YWWTDH.BVYEoG-k.js";
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.esm.min/chunk-ETFDQZFQ.mjs
var h = class extends sw {
	static {
		m(this, "RailroadEbnfTokenBuilder");
	}
	static {
		i(this, "RailroadEbnfTokenBuilder");
	}
	constructor() {
		super(["railroad-ebnf-beta"]);
	}
};
var b = i((a) => {
	let e = a.slice(1, -1), r = "";
	for (let t = 0; t < e.length; t++) {
		let n = e[t];
		if (n === "\\" && t + 1 < e.length) {
			t++;
			let d = e[t];
			switch (d) {
				case "n":
					r += `
`;
					break;
				case "r":
					r += "\r";
					break;
				case "t":
					r += "	";
					break;
				default: r += d;
			}
			continue;
		}
		r += n;
	}
	return r;
}, "decodeEscapedString");
var C = class extends iw {
	static {
		m(this, "RailroadEbnfValueConverter");
	}
	static {
		i(this, "RailroadEbnfValueConverter");
	}
	runConverter(a, e, r) {
		let t = super.runConverter(a, e, r);
		if (a.name === "TITLE" && typeof t == "string") {
			let n = t.trim();
			if (n.startsWith("\"") && n.endsWith("\"") || n.startsWith("'") && n.endsWith("'")) return b(n);
		}
		return t;
	}
	runCustomConverter(a, e, r) {
		if (a.name === "EBNF_STRING") return b(e);
		if (a.name === "EBNF_SPECIAL_SEQUENCE") return e.slice(1, -1).trim();
	}
};
var R = { parser: {
	TokenBuilder: i(() => new h(), "TokenBuilder"),
	ValueConverter: i(() => new C(), "ValueConverter")
} };
function S(a = eS) {
	let e = ju(A$(a), lw), r = ju(R$({ shared: e }), vw, R);
	return e.ServiceRegistry.register(r), {
		shared: e,
		RailroadEbnf: r
	};
}
m(S, "createRailroadEbnfServices");
i(S, "createRailroadEbnfServices");
export { S as n, R as t };
