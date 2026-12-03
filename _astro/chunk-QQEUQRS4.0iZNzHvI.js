import { S as sw, _ as iw, f as eS, g as i, n as A$, o as R$, t as $w, v as ju, y as lw } from "./chunk-MWUZ53VY.vPTcex1V.js";
import { t as m } from "./chunk-V3YWWTDH.BVYEoG-k.js";
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.esm.min/chunk-QQEUQRS4.mjs
var p = class extends sw {
	static {
		m(this, "RailroadPegTokenBuilder");
	}
	static {
		i(this, "RailroadPegTokenBuilder");
	}
	constructor() {
		super(["railroad-peg-beta"]);
	}
};
var f = i((a) => {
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
		m(this, "RailroadPegValueConverter");
	}
	static {
		i(this, "RailroadPegValueConverter");
	}
	runConverter(a, e, r) {
		let t = super.runConverter(a, e, r);
		if (a.name === "TITLE" && typeof t == "string") {
			let n = t.trim();
			if (n.startsWith("\"") && n.endsWith("\"") || n.startsWith("'") && n.endsWith("'")) return f(n);
		}
		return t;
	}
	runCustomConverter(a, e, r) {
		if (a.name === "PEG_STRING") return f(e);
	}
};
var R = { parser: {
	TokenBuilder: i(() => new p(), "TokenBuilder"),
	ValueConverter: i(() => new C(), "ValueConverter")
} };
function P(a = eS) {
	let e = ju(A$(a), lw), r = ju(R$({ shared: e }), $w, R);
	return e.ServiceRegistry.register(r), {
		shared: e,
		RailroadPeg: r
	};
}
m(P, "createRailroadPegServices");
i(P, "createRailroadPegServices");
export { R as n, P as t };
