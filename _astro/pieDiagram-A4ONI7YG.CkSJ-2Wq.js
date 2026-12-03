import { t as c } from "./chunk-N3CUNPOK.BCKbuGlG.js";
import { t as m } from "./chunk-XWQP5P3V.BK1iCjew.js";
import "./chunk-QQEUQRS4.0iZNzHvI.js";
import "./chunk-OO6OXEJO.BJptQc43.js";
import "./chunk-SQB72GJH.CpOKbYc_.js";
import "./chunk-FB4HB4A2.DsDpDTLk.js";
import "./chunk-OWKPCAA4.eT-AN_SW.js";
import "./chunk-XU3RQ3PZ.CqqNol6j.js";
import "./chunk-6GTQGJNM.yabVtY_b.js";
import "./chunk-4J7XMMR5.hs0bzgZi.js";
import "./chunk-S2SV4DS7.BxCPsVoc.js";
import "./chunk-QQ4VTD2Z.BRsq0Ne4.js";
import "./chunk-ETFDQZFQ.BYwvTuDF.js";
import "./chunk-EKDPPX6U.DoqXuUBF.js";
import "./chunk-G35KUZXD.1rQs_7IE.js";
import "./chunk-FCGY7WDG.CPTpC-RE.js";
import "./chunk-PHMQW7SG.DmywHT9-.js";
import "./chunk-MWUZ53VY.vPTcex1V.js";
import { t as d } from "./chunk-NYALJP3A.D-zrdVz9.js";
import { m as ct, o as Lr } from "./chunk-EB7S5WDG.DZEiFy5c.js";
import "./chunk-VHEAKMU3.BaY5yRCZ.js";
import { A as Va, F as Ya, L as Za, M as Xa, Z as ja, _ as Ka, c as De, g as Ja, t as $a, tt as te } from "./chunk-VLFMOWSA.XPtLT1HP.js";
import { W as ks, c as Ds, p as He, q as pt } from "./chunk-NXZFCOWJ.DN4AqJRd.js";
import { t as m$1 } from "./chunk-V3YWWTDH.BVYEoG-k.js";
// node_modules/.pnpm/mermaid@12.3.0/node_modules/mermaid/dist/chunks/mermaid.esm.min/pieDiagram-A4ONI7YG.mjs
var ce = te.pie;
var _ = {
	sections: /* @__PURE__ */ new Map(),
	showData: !1,
	config: ce
};
var A = _.sections;
var z = _.showData;
var Pe = structuredClone(ce);
var xe = m$1(() => structuredClone(Pe), "getConfig");
var Ce = m$1(() => {
	A = /* @__PURE__ */ new Map(), z = _.showData, $a();
}, "clear");
var ve = m$1(({ label: e, value: i }) => {
	if (i < 0) throw new Error(`"${e}" has invalid value: ${i}. Negative values are not allowed in pie charts. All slice values must be >= 0.`);
	A.has(e) || (A.set(e, i), pt.debug(`added new section: ${e}, with value: ${i}`));
}, "addSection");
var we = m$1(() => A, "getSections");
var Ae = m$1((e) => {
	z = e;
}, "setShowData");
var Te = m$1(() => z, "getShowData");
var T = {
	getConfig: xe,
	clear: Ce,
	setDiagramTitle: Za,
	getDiagramTitle: Ja,
	setAccTitle: Va,
	getAccTitle: Ya,
	setAccDescription: Xa,
	getAccDescription: Ka,
	addSection: ve,
	getSections: we,
	setShowData: Ae,
	getShowData: Te
};
var $e = m$1((e, i) => {
	c(e, i), i.setShowData(e.showData), e.sections.map(i.addSection);
}, "populateDb");
var le = { parse: m$1(async (e) => {
	let i = await m("pie", e);
	pt.debug(i), $e(i, T);
}, "parse") };
var me = m$1((e) => `
  .pieCircle{
    stroke: ${e.pieStrokeColor};
    stroke-width : ${e.pieStrokeWidth};
    opacity : ${e.pieOpacity};
  }
  .pieCircle.highlighted{
    scale: 1.05;
    opacity: 1;
  }
  .pieCircle.highlightedOnHover:hover{
    transition-duration: 250ms;
    scale: 1.05;
    opacity: 1;
  }
  .pieOuterCircle{
    stroke: ${e.pieOuterStrokeColor};
    stroke-width: ${e.pieOuterStrokeWidth};
    fill: none;
  }
  .pieTitleText {
    text-anchor: middle;
    font-size: ${e.pieTitleTextSize};
    fill: ${e.pieTitleTextColor};
    font-family: ${e.fontFamily};
  }
  .slice {
    font-family: ${e.fontFamily};
    fill: ${e.pieSectionTextColor};
    font-size:${e.pieSectionTextSize};
    // fill: white;
  }
  .legend text {
    fill: ${e.pieLegendTextColor};
    font-family: ${e.fontFamily};
    font-size: ${e.pieLegendTextSize};
  }
`, "getStyles");
var Re = m$1((e) => {
	let i = [...e.values()].reduce((s, h) => s + h, 0), B = [...e.entries()].map(([s, h]) => ({
		label: s,
		value: h
	})).filter((s) => s.value / i * 100 >= 1);
	return Ds().value((s) => s.value).sort(null)(B);
}, "createPieArcs");
var ot = {
	parser: le,
	db: T,
	renderer: { draw: m$1((e, i, B, F) => {
		pt.debug(`rendering pie chart
` + e);
		let s = F.db, h = De(), g = Lr(s.getConfig(), h.pie), j = 40, n = 18, l = 4, b = 450, y = b, $ = d(i), C = $.append("g");
		C.attr("transform", "translate(225,225)");
		let { themeVariables: a } = h, [L] = ct(a.pieOuterStrokeWidth);
		L ??= 2;
		let de = g.legendPosition, M = g.textPosition, ge = g.donutHole > 0 && g.donutHole <= .9 ? g.donutHole : 0, u = Math.min(y, b) / 2 - j, ue = ks().innerRadius(ge * u).outerRadius(u), fe = ks().innerRadius(u * M).outerRadius(u * M), P = C.append("g");
		P.append("circle").attr("cx", 0).attr("cy", 0).attr("r", u + L / 2).attr("class", "pieOuterCircle");
		let v = s.getSections(), he = Re(v), De$1 = [
			a.pie1,
			a.pie2,
			a.pie3,
			a.pie4,
			a.pie5,
			a.pie6,
			a.pie7,
			a.pie8,
			a.pie9,
			a.pie10,
			a.pie11,
			a.pie12
		], k = 0;
		v.forEach((t) => {
			k += t;
		});
		let W = he.filter((t) => (t.data.value / k * 100).toFixed(0) !== "0"), R = He(De$1).domain([...v.keys()]);
		P.selectAll("mySlices").data(W).enter().append("path").attr("d", ue).attr("fill", (t) => R(t.data.label)).attr("class", (t) => {
			let r = "pieCircle";
			return g.highlightSlice === "hover" ? r += " highlightedOnHover" : g.highlightSlice === t.data.label && (r += " highlighted"), r;
		}), P.selectAll("mySlices").data(W).enter().append("text").text((t) => (t.data.value / k * 100).toFixed(0) + "%").attr("transform", (t) => "translate(" + fe.centroid(t) + ")").style("text-anchor", "middle").attr("class", "slice");
		let Se = C.append("text").text(s.getDiagramTitle()).attr("x", 0).attr("y", -200).attr("class", "pieTitleText"), x = [...v.entries()].map(([t, r]) => ({
			label: t,
			value: r
		})), f = C.selectAll(".legend").data(x).enter().append("g").attr("class", "legend");
		f.append("rect").attr("width", n).attr("height", n).style("fill", (t) => R(t.label)).style("stroke", (t) => R(t.label)), f.append("text").attr("x", 22).attr("y", 14).text((t) => s.getShowData() ? `${t.label} [${t.value}]` : t.label);
		let D = Math.max(...f.selectAll("text").nodes().map((t) => t?.getBoundingClientRect().width ?? 0)), w = b, E = 490, c = 22, G = x.length * c;
		switch (de) {
			case "center":
				f.attr("transform", (t, r) => {
					let m = c * x.length / 2, p = -D / 2 - 22, d = r * c - m;
					return "translate(" + p + "," + d + ")";
				});
				break;
			case "top":
				w += G, f.attr("transform", (t, r) => {
					let m = u;
					return `translate(${-D / 2 - 22}, ${r * c - m})`;
				}), P.attr("transform", () => `translate(0, ${G + c})`);
				break;
			case "bottom":
				w += G, f.attr("transform", (t, r) => {
					let m = -207, p = -D / 2 - 22, d = r * c - m;
					return "translate(" + p + "," + d + ")";
				});
				break;
			case "left":
				E += 22 + D, f.attr("transform", (t, r) => {
					let m = c * x.length / 2;
					return "translate(-207," + (r * c - m) + ")";
				}), P.attr("transform", () => `translate(${D + n + l}, 0)`);
				break;
			default: E += 22 + D, f.attr("transform", (t, r) => {
				let m = c * x.length / 2;
				return "translate(216," + (r * c - m) + ")";
			});
		}
		let H = Se.node()?.getBoundingClientRect().width ?? 0, be = y / 2 - H / 2, ye = y / 2 + H / 2, N = Math.min(0, be), I = Math.max(E, ye) - N;
		$.attr("viewBox", `${N} 0 ${I} ${w}`), ja($, w, I, g.useMaxWidth);
	}, "draw") },
	styles: me
};
export { ot as diagram };
