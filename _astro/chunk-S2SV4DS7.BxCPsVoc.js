import { S as sw, T as yw, f as eS, g as i, i as Cw, n as A$, o as R$, v as ju, y as lw } from "./chunk-MWUZ53VY.vPTcex1V.js";
import { t as m } from "./chunk-V3YWWTDH.BVYEoG-k.js";
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.esm.min/chunk-S2SV4DS7.mjs
var v = class extends sw {
	static {
		m(this, "RadarTokenBuilder");
	}
	static {
		i(this, "RadarTokenBuilder");
	}
	constructor() {
		super(["radar-beta"]);
	}
};
var R = { parser: {
	TokenBuilder: i(() => new v(), "TokenBuilder"),
	ValueConverter: i(() => new Cw(), "ValueConverter")
} };
function M(m = eS) {
	let r = ju(A$(m), lw), d = ju(R$({ shared: r }), yw, R);
	return r.ServiceRegistry.register(d), {
		shared: r,
		Radar: d
	};
}
m(M, "createRadarServices");
i(M, "createRadarServices");
export { R as n, M as t };
