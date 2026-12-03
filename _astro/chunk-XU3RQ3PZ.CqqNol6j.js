import { C as uw, S as sw, _ as iw, f as eS, g as i, n as A$, o as R$, v as ju, y as lw } from "./chunk-MWUZ53VY.vPTcex1V.js";
import { t as m } from "./chunk-V3YWWTDH.BVYEoG-k.js";
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.esm.min/chunk-XU3RQ3PZ.mjs
var A = class extends sw {
	static {
		m(this, "ArchitectureTokenBuilder");
	}
	static {
		i(this, "ArchitectureTokenBuilder");
	}
	constructor() {
		super(["architecture"]);
	}
};
var C = class extends iw {
	static {
		m(this, "ArchitectureValueConverter");
	}
	static {
		i(this, "ArchitectureValueConverter");
	}
	runCustomConverter(c, r, i) {
		if (c.name === "ARCH_ICON") return r.replace(/[()]/g, "").trim();
		if (c.name === "ARCH_TEXT_ICON") return r.replace(/["()]/g, "");
		if (c.name === "ARCH_TITLE") {
			let e = r.replace(/^\[|]$/g, "").trim();
			return (e.startsWith("\"") && e.endsWith("\"") || e.startsWith("'") && e.endsWith("'")) && (e = e.slice(1, -1), e = e.replace(/\\"/g, "\"").replace(/\\'/g, "'")), e.trim();
		}
	}
};
var v = { parser: {
	TokenBuilder: i(() => new A(), "TokenBuilder"),
	ValueConverter: i(() => new C(), "ValueConverter")
} };
function T(c = eS) {
	let r = ju(A$(c), lw), i = ju(R$({ shared: r }), uw, v);
	return r.ServiceRegistry.register(i), {
		shared: r,
		Architecture: i
	};
}
m(T, "createArchitectureServices");
i(T, "createArchitectureServices");
export { v as n, T as t };
