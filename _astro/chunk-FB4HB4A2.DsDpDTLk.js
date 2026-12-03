import { S as sw, f as eS, g as i, i as Cw, n as A$, o as R$, u as cw, v as ju, y as lw } from "./chunk-MWUZ53VY.vPTcex1V.js";
import { t as m$1 } from "./chunk-V3YWWTDH.BVYEoG-k.js";
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.esm.min/chunk-FB4HB4A2.mjs
var f = class extends sw {
	static {
		m$1(this, "CynefinTokenBuilder");
	}
	static {
		i(this, "CynefinTokenBuilder");
	}
	constructor() {
		super(["cynefin-beta"]);
	}
};
var m = { parser: {
	TokenBuilder: i(() => new f(), "TokenBuilder"),
	ValueConverter: i(() => new Cw(), "ValueConverter")
} };
function y(C = eS) {
	let r = ju(A$(C), lw), a = ju(R$({ shared: r }), cw, m);
	return r.ServiceRegistry.register(a), {
		shared: r,
		Cynefin: a
	};
}
m$1(y, "createCynefinServices");
i(y, "createCynefinServices");
export { y as n, m as t };
