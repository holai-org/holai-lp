import { S as sw, d as dw, f as eS, g as i, i as Cw, n as A$, o as R$, v as ju, y as lw } from "./chunk-MWUZ53VY.vPTcex1V.js";
import { t as m$1 } from "./chunk-V3YWWTDH.BVYEoG-k.js";
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.esm.min/chunk-G35KUZXD.mjs
var m = class extends sw {
	static {
		m$1(this, "InfoTokenBuilder");
	}
	static {
		i(this, "InfoTokenBuilder");
	}
	constructor() {
		super(["info", "showInfo"]);
	}
};
var v = { parser: {
	TokenBuilder: i(() => new m(), "TokenBuilder"),
	ValueConverter: i(() => new Cw(), "ValueConverter")
} };
function I(f = eS) {
	let r = ju(A$(f), lw), t = ju(R$({ shared: r }), dw, v);
	return r.ServiceRegistry.register(t), {
		shared: r,
		Info: t
	};
}
m$1(I, "createInfoServices");
i(I, "createInfoServices");
export { v as n, I as t };
