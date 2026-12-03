import { S as sw, b as mw, f as eS, g as i, i as Cw, n as A$, o as R$, v as ju, y as lw } from "./chunk-MWUZ53VY.vPTcex1V.js";
import { t as m$1 } from "./chunk-V3YWWTDH.BVYEoG-k.js";
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.esm.min/chunk-FCGY7WDG.mjs
var m = class extends sw {
	static {
		m$1(this, "PacketTokenBuilder");
	}
	static {
		i(this, "PacketTokenBuilder");
	}
	constructor() {
		super(["packet"]);
	}
};
var v = { parser: {
	TokenBuilder: i(() => new m(), "TokenBuilder"),
	ValueConverter: i(() => new Cw(), "ValueConverter")
} };
function M(k = eS) {
	let r = ju(A$(k), lw), o = ju(R$({ shared: r }), mw, v);
	return r.ServiceRegistry.register(o), {
		shared: r,
		Packet: o
	};
}
m$1(M, "createPacketServices");
i(M, "createPacketServices");
export { v as n, M as t };
