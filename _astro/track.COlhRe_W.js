// src/lib/track.ts
function track(name, params = {}) {
	const g = window.gtag;
	if (typeof g === "function") g("event", name, params);
}
export { track as t };
