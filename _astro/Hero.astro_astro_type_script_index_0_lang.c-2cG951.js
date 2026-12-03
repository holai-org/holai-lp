import { t as track } from "./track.COlhRe_W.js";
// src/components/Hero.astro?astro&type=script&index=0&lang.ts
var INSTALL = {
	bash: "curl -sSL https://holai.org/install/bash | bash",
	powershell: "irm https://holai.org/install/ps | iex"
};
var PROMPT = {
	bash: "$",
	powershell: "PS>"
};
var btn = document.getElementById("copy-btn");
var cmd = document.getElementById("install-cmd");
var prompt = document.getElementById("os-prompt");
var status = document.getElementById("copy-status");
var currentOs = /Win|NT/i.test(navigator.userAgent) ? "powershell" : "bash";
document.querySelectorAll(".os-btn").forEach((el) => {
	if (el.dataset.os === currentOs && !el.classList.contains("active")) {
		document.querySelector(".os-btn.active")?.classList.remove("active");
		el.classList.add("active");
	}
});
if (currentOs === "powershell") applyCommand("powershell");
function applyCommand(os) {
	currentOs = os;
	if (cmd) cmd.textContent = INSTALL[os];
	if (prompt) prompt.textContent = PROMPT[os];
	if (prompt) prompt.style.minWidth = os === "powershell" ? "2.2em" : "";
}
document.querySelectorAll(".os-btn").forEach((el) => {
	el.addEventListener("click", () => {
		const os = el.dataset.os || "bash";
		document.querySelector(".os-btn.active")?.classList.remove("active");
		el.classList.add("active");
		applyCommand(os);
	});
});
btn?.addEventListener("click", async () => {
	const text = cmd?.textContent?.trim() ?? "";
	track("copy_install", {
		location: "hero",
		os: currentOs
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
