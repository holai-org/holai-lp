import { S as sw, f as eS, g as i, i as Cw, n as A$, o as R$, v as ju, x as pw, y as lw } from "./chunk-MWUZ53VY.vPTcex1V.js";
import { t as m$1 } from "./chunk-V3YWWTDH.BVYEoG-k.js";
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.esm.min/chunk-6GTQGJNM.mjs
var p = class extends sw {
	static {
		m$1(this, "GitGraphTokenBuilder");
	}
	static {
		i(this, "GitGraphTokenBuilder");
	}
	constructor() {
		super(["gitGraph"]);
	}
};
var h = { parser: {
	TokenBuilder: i(() => new p(), "TokenBuilder"),
	ValueConverter: i(() => new Cw(), "ValueConverter")
} };
function m(c = eS) {
	let r = ju(A$(c), lw), i = ju(R$({ shared: r }), pw, h);
	return r.ServiceRegistry.register(i), {
		shared: r,
		GitGraph: i
	};
}
m$1(m, "createGitGraphServices");
i(m, "createGitGraphServices");
export { m as n, h as t };
