import { S as sw, _ as iw, f as eS, g as i, m as gw, n as A$, o as R$, v as ju, y as lw } from "./chunk-MWUZ53VY.vPTcex1V.js";
import { t as m } from "./chunk-V3YWWTDH.BVYEoG-k.js";
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.esm.min/chunk-EKDPPX6U.mjs
var b = class extends sw {
	static {
		m(this, "RailroadAbnfTokenBuilder");
	}
	static {
		i(this, "RailroadAbnfTokenBuilder");
	}
	constructor() {
		super(["railroad-abnf-beta"]);
	}
};
var A = class extends iw {
	static {
		m(this, "RailroadAbnfValueConverter");
	}
	static {
		i(this, "RailroadAbnfValueConverter");
	}
	runConverter(r, e, a) {
		let o = super.runConverter(r, e, a);
		if (r.name === "TITLE" && typeof o == "string") {
			let n = o.trim();
			if (n.startsWith("\"") && n.endsWith("\"") || n.startsWith("'") && n.endsWith("'")) return n.slice(1, -1);
		}
		return o;
	}
	runCustomConverter(r, e, a) {
		if (r.name === "ABNF_STRING") return e.slice(1, -1);
	}
};
var C = { parser: {
	TokenBuilder: i(() => new b(), "TokenBuilder"),
	ValueConverter: i(() => new A(), "ValueConverter")
} };
function R(r = eS) {
	let e = ju(A$(r), lw), a = ju(R$({ shared: e }), gw, C);
	return e.ServiceRegistry.register(a), {
		shared: e,
		RailroadAbnf: a
	};
}
m(R, "createRailroadAbnfServices");
i(R, "createRailroadAbnfServices");
export { R as n, C as t };
