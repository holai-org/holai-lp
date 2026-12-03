import { t as track } from "./track.COlhRe_W.js";
// src/components/AudioPlayer.astro?astro&type=script&index=0&lang.ts
function apFmt(s) {
	s = Math.max(0, Math.floor(s || 0));
	return Math.floor(s / 60) + ":" + String(s % 60).padStart(2, "0");
}
document.querySelectorAll("[data-ap]").forEach((root) => {
	if (root.dataset.apInit) return;
	root.dataset.apInit = "1";
	const q = (sel) => root.querySelector(sel);
	const bar = q("[data-ap-bar]");
	const fill = q("[data-ap-fill]");
	const markers = q("[data-ap-markers]");
	const list = q("[data-ap-list]");
	const timeEl = q("[data-ap-time]");
	const totalEl = q("[data-ap-total]");
	const status = q("[data-ap-status]");
	const playBtn = q("[data-act=\"play\"]");
	const playIcon = playBtn.querySelector(".ap-play-icon");
	const speedSel = q("[data-ap-speed]");
	const audio = root.querySelector("[data-ap-audio]");
	const audioSrc = root.dataset.audioSrc;
	const manifestSrc = root.dataset.manifest;
	const labels = JSON.parse(root.dataset.labels || "{}");
	const chapterMeta = JSON.parse(root.dataset.chapters || "[]");
	let manifest = null;
	let duration = 0;
	let ready = false;
	const iconPlay = "▶";
	const iconPause = "⏸";
	const statusLoading = labels.loading || "";
	const statusFail = labels.fail || "";
	const posKey = "holai-audio-pos:" + (root.dataset.audioSrc || root.dataset.lang);
	const speedKey = "holai-audio-speed";
	const savedSpeed = Number(localStorage.getItem(speedKey) || "1");
	if ([
		.75,
		1,
		1.25,
		1.5,
		2
	].includes(savedSpeed)) speedSel.value = String(savedSpeed);
	function showStatus(text) {
		status.textContent = text;
		status.classList.add("ap-show");
	}
	function timeFromHash() {
		const m = location.hash.match(/t[=-](\d+(?::\d+)?)/);
		if (!m) return null;
		return m[1].includes(":") ? m[1].split(":").reduce((acc, p) => acc * 60 + Number(p), 0) : Number(m[1]);
	}
	function buildChapters() {
		if (!manifest) return;
		markers.innerHTML = "";
		list.innerHTML = "";
		const d = manifest.duration || 1;
		manifest.chapters.forEach((ch) => {
			const meta = chapterMeta.find((c) => c.id === ch.id);
			const label = meta && meta.label || ch.label || ch.id;
			const mk = document.createElement("span");
			mk.className = "ap-marker";
			mk.style.left = `${ch.start / d * 100}%`;
			mk.title = `${apFmt(ch.start)} · ${label}`;
			markers.appendChild(mk);
			const li = document.createElement("li");
			const btn = document.createElement("button");
			btn.type = "button";
			btn.className = "ap-chapter";
			btn.dataset.start = String(ch.start);
			btn.dataset.id = ch.id;
			btn.textContent = `${apFmt(ch.start)} · ${label}`;
			btn.addEventListener("click", () => {
				if (!audio.src) return;
				track("audio_chapter", {
					lang: root.dataset.lang || "",
					chapter: ch.id
				});
				audio.currentTime = ch.start;
				if (audio.paused) play();
			});
			li.appendChild(btn);
			list.appendChild(li);
		});
	}
	async function loadAll() {
		if (ready) return;
		showStatus(statusLoading);
		try {
			const res = await fetch(manifestSrc);
			if (!res.ok) throw new Error("manifest");
			manifest = await res.json();
		} catch {
			showStatus(statusFail);
			playIcon.textContent = iconPlay;
			return false;
		}
		audio.src = audioSrc;
		audio.playbackRate = Number(speedSel.value || "1");
		buildChapters();
		ready = true;
		hideStatus();
		return true;
	}
	function hideStatus() {
		status.classList.remove("ap-show");
		status.textContent = "";
	}
	async function play() {
		if (!ready) {
			if (!await loadAll()) return;
			const t = timeFromHash();
			if (t !== null && t < (manifest.duration || t)) audio.currentTime = t;
			else {
				const saved = Number(localStorage.getItem(posKey) || "0");
				if (saved > 1 && saved < (manifest.duration || saved) - 3) audio.currentTime = saved;
			}
			if ("mediaSession" in navigator && navigator.mediaSession.metadata === null) navigator.mediaSession.metadata = new MediaMetadata({
				title: document.title,
				artist: "holai"
			});
		}
		audio.play();
	}
	function currentChapterId() {
		if (!manifest) return "";
		const cur = audio.currentTime || 0;
		let id = "";
		manifest.chapters.forEach((ch) => {
			if (cur >= ch.start) id = ch.id;
		});
		return id;
	}
	function sync() {
		const cur = audio.currentTime || 0;
		const dur = manifest?.duration || audio.duration || duration;
		if (dur > 0) {
			fill.style.width = `${cur / dur * 100}%`;
			bar.setAttribute("aria-valuenow", String(Math.round(cur / dur * 100)));
		}
		timeEl.textContent = apFmt(cur);
		totalEl.textContent = dur > 0 ? apFmt(dur) : "";
		if ("mediaSession" in navigator && navigator.mediaSession.setPositionState && isFinite(cur)) try {
			navigator.mediaSession.setPositionState({
				duration: dur,
				position: cur,
				playbackRate: audio.playbackRate || 1
			});
		} catch {}
		const chapterBtns = list.querySelectorAll(".ap-chapter");
		if (manifest) {
			let activeIdx = -1;
			manifest.chapters.forEach((ch, i) => {
				if (cur >= ch.start) activeIdx = i;
			});
			chapterBtns.forEach((b, i) => b.classList.toggle("ap-active", i === activeIdx && manifest.chapters[i].start <= cur));
		}
		if (!audio.paused && audio.src) localStorage.setItem(posKey, String(Math.floor(cur)));
	}
	audio.addEventListener("play", () => {
		playIcon.textContent = iconPause;
		playBtn.setAttribute("aria-label", labels.pause || "");
		track("audio_play", {
			lang: root.dataset.lang || "",
			chapter: currentChapterId()
		});
	});
	audio.addEventListener("pause", () => {
		playIcon.textContent = iconPlay;
		playBtn.setAttribute("aria-label", labels.play || "");
	});
	audio.addEventListener("loadedmetadata", () => {
		if (!manifest?.duration && audio.duration && isFinite(audio.duration)) {
			manifest = manifest ? {
				...manifest,
				duration: audio.duration
			} : {
				duration: audio.duration,
				chapters: []
			};
			buildChapters();
		}
		sync();
	});
	audio.addEventListener("timeupdate", sync);
	audio.addEventListener("ended", () => {
		localStorage.removeItem(posKey);
		track("audio_complete", { lang: root.dataset.lang || "" });
	});
	playBtn.addEventListener("click", () => {
		if (!audio.src || audio.paused) play();
		else audio.pause();
	});
	root.querySelectorAll("[data-act]").forEach((btn) => {
		const act = btn.dataset.act;
		if (act === "play") return;
		btn.addEventListener("click", () => {
			if (!audio.src) {
				play();
				return;
			}
			if (act === "back") audio.currentTime = Math.max(0, audio.currentTime - 15);
			if (act === "fwd") audio.currentTime = Math.min((manifest?.duration || audio.duration) - .5, audio.currentTime + 15);
			if (act === "link") {
				const t = Math.floor(audio.currentTime || 0);
				const url = `${location.origin}${location.pathname}#t-${t}`;
				track("audio_share", {
					lang: root.dataset.lang || "",
					time: t
				});
				navigator.clipboard.writeText(url).then(() => showStatus(labels.copied || ""));
			}
		});
	});
	function barSeek(clientX) {
		if (!audio.src || !audio.duration) return;
		const r = bar.getBoundingClientRect();
		const ratio = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
		audio.currentTime = ratio * (manifest?.duration || audio.duration);
		sync();
	}
	bar.addEventListener("click", (e) => barSeek(e.clientX));
	let dragging = false;
	bar.addEventListener("pointerdown", (e) => {
		dragging = true;
		barSeek(e.clientX);
	});
	window.addEventListener("pointermove", (e) => {
		if (dragging) barSeek(e.clientX);
	});
	window.addEventListener("pointerup", () => {
		dragging = false;
	});
	speedSel.addEventListener("change", () => {
		const v = Number(speedSel.value);
		audio.playbackRate = v;
		localStorage.setItem(speedKey, String(v));
	});
	bar.addEventListener("keydown", (e) => {
		if (e.key === "ArrowLeft") audio.currentTime = Math.max(0, audio.currentTime - 5);
		if (e.key === "ArrowRight") audio.currentTime += 5;
	});
	document.addEventListener("keydown", (e) => {
		const tag = e.target?.tagName || "";
		if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
		if (e.key === "n" || e.key === "N") jumpChapter(1);
		else if (e.key === "p" || e.key === "P") jumpChapter(-1);
	});
	function jumpChapter(dir) {
		if (!manifest || !audio.src) return;
		const cur = audio.currentTime;
		let idx = 0;
		manifest.chapters.forEach((ch, i) => {
			if (cur >= ch.start) idx = i;
		});
		let target = idx + dir;
		if (dir < 0 && cur - manifest.chapters[idx].start > 2) target = idx;
		if (target < 0) target = 0;
		if (target >= manifest.chapters.length) return;
		audio.currentTime = manifest.chapters[target].start;
		sync();
	}
	function setPos() {
		if (audio.currentTime && audio.currentTime > 0) localStorage.setItem(posKey, String(Math.floor(audio.currentTime)));
	}
	window.addEventListener("beforeunload", setPos);
});
