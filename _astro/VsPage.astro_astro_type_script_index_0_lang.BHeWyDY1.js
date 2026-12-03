import { t as track } from "./track.COlhRe_W.js";
// src/components/VsPage.astro?astro&type=script&index=0&lang.ts
var root = document.getElementById("calc");
if (root) {
	const num = root.querySelector("[data-calc-devices]");
	const tuya = root.querySelector("[data-calc-tuya]");
	const esp = root.querySelector("[data-calc-esphome]");
	const cams = root.querySelector("[data-calc-cams]");
	const zig = root.querySelector("[data-calc-zigbee]");
	const haTime = root.querySelector("[data-out-ha]");
	const holaiTime = root.querySelector("[data-out-holai]");
	const clamp = (lo, v, hi) => Math.max(lo, Math.min(hi, v));
	const update = () => {
		const devices = clamp(5, Number(num.value) || 0, 200);
		let ha = 285;
		if (tuya.checked) ha += 20;
		if (esp.checked) ha += 25;
		if (zig.checked) ha += 45;
		if (cams.checked) ha += 20;
		ha += Math.round(devices / 25) * 15;
		let holai = 10;
		if (tuya.checked) holai += 10;
		if (esp.checked) holai += 15;
		if (zig.checked) holai += 25;
		if (cams.checked) holai += 5;
		holai += Math.round(devices / 50) * 5;
		haTime.textContent = `≈ ${Math.round(ha / 60)}–${Math.round(ha / 50)} h`;
		holaiTime.textContent = `≈ ${Math.max(20, Math.round(holai / 5) * 5 - 5)}–${Math.max(25, Math.round(holai / 5) * 5 + 10)} min`;
		track("calc_estimate", {
			devices,
			tuya: tuya.checked,
			esphome: esp.checked,
			zigbee: zig.checked,
			cams: cams.checked,
			haMin: ha,
			holaiMin: holai
		});
	};
	[
		num,
		tuya,
		esp,
		zig,
		cams
	].forEach((el) => el.addEventListener("input", update));
	update();
}
