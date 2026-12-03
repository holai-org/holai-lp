import { S as sw, _ as iw, f as eS, g as i, n as A$, o as R$, r as Aw, v as ju, y as lw } from "./chunk-MWUZ53VY.vPTcex1V.js";
import { t as m } from "./chunk-V3YWWTDH.BVYEoG-k.js";
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.esm.min/chunk-OWKPCAA4.mjs
var N = class extends iw {
	static {
		m(this, "TreeViewValueConverter");
	}
	static {
		i(this, "TreeViewValueConverter");
	}
	runCustomConverter(r, e, a) {
		if (r.name === "INDENTATION") return e?.length || 0;
		if (r.name === "QUOTED_NAME") return e.substring(1, e.length - 1);
		if (r.name === "BARE_NAME") return e.replace(/[\t ]+$/, "");
		if (r.name === "CLASS_ANNOTATION") return e.trim().substring(3).trim();
		if (r.name === "ICON_ANNOTATION") {
			let i = e.trim();
			return i.substring(5, i.length - 1);
		}
		if (r.name === "DESC_ANNOTATION") return e.trim().substring(2).trim();
	}
};
var V = class extends sw {
	static {
		m(this, "TreeViewTokenBuilder");
	}
	static {
		i(this, "TreeViewTokenBuilder");
	}
	constructor() {
		super(["treeView-beta"]);
	}
};
var v = { parser: {
	TokenBuilder: i(() => new V(), "TokenBuilder"),
	ValueConverter: i(() => new N(), "ValueConverter")
} };
function A(r = eS) {
	let e = ju(A$(r), lw), a = ju(R$({ shared: e }), Aw, v);
	return e.ServiceRegistry.register(a), {
		shared: e,
		TreeView: a
	};
}
m(A, "createTreeViewServices");
i(A, "createTreeViewServices");
export { v as n, A as t };
