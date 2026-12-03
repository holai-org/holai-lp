import { S as sw, f as eS, g as i, i as Cw, n as A$, o as R$, p as fw, v as ju, y as lw } from "./chunk-MWUZ53VY.vPTcex1V.js";
import { t as m } from "./chunk-V3YWWTDH.BVYEoG-k.js";
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.esm.min/chunk-4J7XMMR5.mjs
var k = class extends sw {
	static {
		m(this, "EventModelingTokenBuilder");
	}
	static {
		i(this, "EventModelingTokenBuilder");
	}
	constructor() {
		super(["eventmodeling"]);
	}
};
var y = /* @__PURE__ */ new Set(["cmd", "command"]);
var h = /* @__PURE__ */ new Set(["evt", "event"]);
var s = /* @__PURE__ */ new Set(["rmo", "readmodel"]);
var M = /* @__PURE__ */ new Set(["pcr", "processor"]);
var T = /* @__PURE__ */ new Set(["ui"]);
function g(e) {
	let t = e.validation.EventModelingValidator, o = e.validation.ValidationRegistry;
	if (o) {
		let n = {
			EmTimeFrame: t.checkSourceFrameTypes.bind(t),
			EmResetFrame: t.checkSourceFrameTypes.bind(t)
		};
		o.register(n, t);
	}
}
m(g, "registerValidationChecks");
i(g, "registerValidationChecks");
var C = class {
	static {
		m(this, "EventModelingValidator");
	}
	static {
		i(this, "EventModelingValidator");
	}
	checkSourceFrameTypes(e, t) {
		e.sourceFrames.length !== 0 && (y.has(e.modelEntityType) ? this.validateSources(e, /* @__PURE__ */ new Set([...T, ...M]), "command", "ui or processor", t) : h.has(e.modelEntityType) ? this.validateSources(e, y, "event", "command", t) : s.has(e.modelEntityType) ? this.validateSources(e, h, "read model", "event", t) : M.has(e.modelEntityType) ? this.validateSources(e, s, "processor", "read model", t) : T.has(e.modelEntityType) && this.validateSources(e, s, "ui", "read model", t));
	}
	validateSources(e, t, o, n, p) {
		for (let V of e.sourceFrames) {
			let a = V.ref;
			a !== void 0 && !t.has(a.modelEntityType) && p("error", `A ${o} can only receive input from a ${n}, not from '${a.modelEntityType}'.`, {
				node: e,
				property: "sourceFrames"
			});
		}
	}
};
var w = {
	parser: {
		TokenBuilder: i(() => new k(), "TokenBuilder"),
		ValueConverter: i(() => new Cw(), "ValueConverter")
	},
	validation: { EventModelingValidator: i(() => new C(), "EventModelingValidator") }
};
function F(e = eS) {
	let t = ju(A$(e), lw), o = ju(R$({ shared: t }), fw, w);
	return t.ServiceRegistry.register(o), g(o), {
		shared: t,
		EventModel: o
	};
}
m(F, "createEventModelingServices");
i(F, "createEventModelingServices");
export { w as n, F as t };
