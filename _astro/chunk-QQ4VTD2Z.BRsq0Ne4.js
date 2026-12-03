import { S as sw, _ as iw, c as Tw, f as eS, g as i, n as A$, o as R$, v as ju, y as lw } from "./chunk-MWUZ53VY.vPTcex1V.js";
import { t as m } from "./chunk-V3YWWTDH.BVYEoG-k.js";
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.esm.min/chunk-QQ4VTD2Z.mjs
var C = class extends sw {
	static {
		m(this, "RailroadTokenBuilder");
	}
	static {
		i(this, "RailroadTokenBuilder");
	}
	constructor() {
		super(["railroad-beta"]);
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
var p = class extends iw {
	static {
		m(this, "RailroadValueConverter");
	}
	static {
		i(this, "RailroadValueConverter");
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
		if (a.name === "RR_STRING") return f(e);
	}
};
var S = { parser: {
	TokenBuilder: i(() => new C(), "TokenBuilder"),
	ValueConverter: i(() => new p(), "ValueConverter")
} };
function k(a = eS) {
	let e = ju(A$(a), lw), r = ju(R$({ shared: e }), Tw, S);
	return e.ServiceRegistry.register(r), {
		shared: e,
		Railroad: r
	};
}
m(k, "createRailroadServices");
i(k, "createRailroadServices");
export { k as n, S as t };
