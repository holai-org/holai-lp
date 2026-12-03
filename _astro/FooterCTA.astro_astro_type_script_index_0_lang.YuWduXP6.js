import { t as track } from "./track.COlhRe_W.js";
// src/components/FooterCTA.astro?astro&type=script&index=0&lang.ts
(async () => {
	const el = document.getElementById("stars-count");
	if (!el) return;
	try {
		const res = await fetch("https://api.github.com/repos/holai-org/holai");
		if (!res.ok) return;
		const json = await res.json();
		if (typeof json.stargazers_count === "number") {
			const label = el.dataset.starsLabel || "stars";
			el.textContent = `${json.stargazers_count.toLocaleString("en-US")} ${label}`;
		}
	} catch {}
})();
var btn = document.getElementById("copy-btn-bottom");
var cmd = document.getElementById("install-cmd-bottom");
var prompt = document.getElementById("os-prompt-bottom");
var status = document.getElementById("copy-status-bottom");
var INSTALL = {
	bash: "curl -sSL https://holai.org/install/bash | bash",
	powershell: "irm https://holai.org/install/ps | iex"
};
var PROMPT = {
	bash: "$",
	powershell: "PS>"
};
var applyCommand = (os) => {
	if (cmd) cmd.textContent = INSTALL[os];
	if (prompt) prompt.textContent = PROMPT[os];
};
if (/Win|NT/i.test(navigator.userAgent)) applyCommand("powershell");
document.querySelectorAll(".os-switch-bottom .os-btn").forEach((el) => {
	if (/Win|NT/i.test(navigator.userAgent) && el.dataset.os === "powershell") {
		document.querySelector(".os-switch-bottom .os-btn.active")?.classList.remove("active");
		el.classList.add("active");
	}
	el.addEventListener("click", () => {
		document.querySelector(".os-switch-bottom .os-btn.active")?.classList.remove("active");
		el.classList.add("active");
		applyCommand(el.dataset.os || "bash");
	});
});
btn?.addEventListener("click", async () => {
	const text = cmd?.textContent?.trim() ?? "";
	const os = document.querySelector(".os-switch-bottom .os-btn.active")?.dataset.os || "bash";
	track("copy_install", {
		location: "footer",
		os
	});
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
	btn.textContent = btn.dataset.copied || "Copied!";
	btn.classList.add("copied");
	if (status) status.textContent = btn.dataset.copiedStatus || "";
	window.setTimeout(() => {
		btn.textContent = btn.dataset.label || "Copy";
		btn.classList.remove("copied");
		if (status) status.textContent = "";
	}, 4e3);
});
