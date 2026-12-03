import { _ as iw, a as Ew, f as eS, g as i, n as A$, o as R$, v as ju, y as lw } from "./chunk-MWUZ53VY.vPTcex1V.js";
import { t as m$1 } from "./chunk-V3YWWTDH.BVYEoG-k.js";
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.esm.min/chunk-SQB72GJH.mjs
var m = class extends iw {
	static {
		m$1(this, "WardleyValueConverter");
	}
	static {
		i(this, "WardleyValueConverter");
	}
	runCustomConverter(t, e, a) {
		if (t.name.toUpperCase() === "LINK_LABEL") return e.substring(1).trim();
	}
};
var v = { parser: { ValueConverter: i(() => new m(), "ValueConverter") } };
function y(t = eS) {
	let e = ju(A$(t), lw), a = ju(R$({ shared: e }), Ew, v);
	return e.ServiceRegistry.register(a), {
		shared: e,
		Wardley: a
	};
}
m$1(y, "createWardleyServices");
i(y, "createWardleyServices");
export { y as n, v as t };
