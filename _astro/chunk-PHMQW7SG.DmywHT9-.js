import { S as sw, _ as iw, f as eS, g as i, h as hw, n as A$, o as R$, v as ju, y as lw } from "./chunk-MWUZ53VY.vPTcex1V.js";
import { t as m } from "./chunk-V3YWWTDH.BVYEoG-k.js";
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.esm.min/chunk-PHMQW7SG.mjs
var v = class extends sw {
	static {
		m(this, "PieTokenBuilder");
	}
	static {
		i(this, "PieTokenBuilder");
	}
	constructor() {
		super(["pie", "showData"]);
	}
};
var C = class extends iw {
	static {
		m(this, "PieValueConverter");
	}
	static {
		i(this, "PieValueConverter");
	}
	runCustomConverter(a, r, i) {
		if (a.name === "PIE_SECTION_LABEL") return r.replace(/"/g, "").trim();
	}
};
var P = { parser: {
	TokenBuilder: i(() => new v(), "TokenBuilder"),
	ValueConverter: i(() => new C(), "ValueConverter")
} };
function M(a = eS) {
	let r = ju(A$(a), lw), i = ju(R$({ shared: r }), hw, P);
	return r.ServiceRegistry.register(i), {
		shared: r,
		Pie: i
	};
}
m(M, "createPieServices");
i(M, "createPieServices");
export { P as n, M as t };
