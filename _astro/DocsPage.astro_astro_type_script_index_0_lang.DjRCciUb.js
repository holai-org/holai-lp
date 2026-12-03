const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["_astro/mermaid.esm.min.lKw_QmGH.js","_astro/chunk-NYALJP3A.D-zrdVz9.js","_astro/chunk-VLFMOWSA.XPtLT1HP.js","_astro/chunk-NXZFCOWJ.DN4AqJRd.js","_astro/chunk-V3YWWTDH.BVYEoG-k.js","_astro/preload-helper.Dc1RwkV2.js","_astro/chunk-IJTDMCXQ.5YWPgnxA.js","_astro/chunk-UGEUIIAL.CoKHHgBC.js","_astro/chunk-5LJW3EUZ.CBf0vfHl.js","_astro/chunk-767MNKTJ.y4XAYdwg.js","_astro/chunk-Z2IEFKAF.BwxTFMAl.js","_astro/chunk-3DCBE5TA.B_fKLMqt.js","_astro/chunk-JENJ2NYI.d7D2Ajz4.js","_astro/chunk-FRYFDGAD.BF9eYPkf.js","_astro/chunk-KNGDTZMA.CvH7lpoN.js","_astro/chunk-UCIVM6JH.CQNQY1-s.js","_astro/chunk-EB7S5WDG.DZEiFy5c.js","_astro/chunk-VHEAKMU3.BaY5yRCZ.js","_astro/chunk-PNVTB6QF.DyHPQ9jx.js","_astro/chunk-3NO356PZ.-cNcxNh9.js"])))=>i.map(i=>d[i]);
import { t as track } from "./track.COlhRe_W.js";
import { t as __vitePreload } from "./preload-helper.Dc1RwkV2.js";
// src/components/DocsPage.astro?astro&type=script&index=0&lang.ts
var collapse = document.querySelector(".doc-collapse");
if (collapse && window.matchMedia("(max-width: 960px)").matches) collapse.open = false;
if (collapse) window.matchMedia("(max-width: 960px)").addEventListener("change", (e) => {
	collapse.open = !e.matches;
});
var main = document.querySelector(".doc-main");
var copyLabel = main?.dataset.copyLabel ?? "Copy";
var copiedLabel = main?.dataset.copiedLabel ?? "Copied!";
document.querySelectorAll(".prose pre:not(.mermaid-src):not(pre pre)").forEach((pre) => {
	const btn = document.createElement("button");
	btn.type = "button";
	btn.className = "code-copy";
	btn.textContent = copyLabel;
	btn.setAttribute("aria-label", copyLabel + " — code block");
	pre.appendChild(btn);
	btn.addEventListener("click", async () => {
		const text = (pre.querySelector("code") ?? pre).textContent ?? "";
		track("code_copy");
		try {
			await navigator.clipboard.writeText(text);
		} catch {
			const ta = document.createElement("textarea");
			ta.value = text;
			document.body.appendChild(ta);
			ta.select();
			document.execCommand("copy");
			ta.remove();
		}
		btn.textContent = copiedLabel;
		btn.classList.add("ok");
		window.setTimeout(() => {
			btn.textContent = copyLabel;
			btn.classList.remove("ok");
		}, 4e3);
	});
});
var srcs = document.querySelectorAll(".mermaid-src");
if (srcs.length > 0) {
	const { default: mermaid } = await __vitePreload(async () => {
		const { default: mermaid } = await import("./mermaid.esm.min.lKw_QmGH.js");
		return { default: mermaid };
	}, __vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19]));
	srcs.forEach((pre) => {
		const wrap = pre.parentElement;
		const holder = document.createElement("pre");
		holder.className = "mermaid";
		holder.textContent = pre.textContent || "";
		wrap.replaceChildren(holder);
	});
	mermaid.initialize({
		startOnLoad: false,
		theme: "dark",
		securityLevel: "strict",
		fontFamily: "\"JetBrains Mono Variable\", monospace",
		themeVariables: {
			primaryColor: "#1a1f26",
			primaryTextColor: "#ffffff",
			primaryBorderColor: "#00ffa3",
			lineColor: "#00ffa3",
			secondaryColor: "#12161a",
			tertiaryColor: "#0d0f12",
			fontSize: "14px"
		},
		flowchart: {
			curve: "basis",
			padding: 14
		}
	});
	mermaid.run({ querySelector: "pre.mermaid" });
}
