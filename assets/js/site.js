// Goon Client site: navbar, split download buttons, the tilted hero window, the dot field, the bundle picker,
// the setup-step parts and the package list.
// No tracking, no cookies, no dependencies.
(function () {
	"use strict";

	var doc = document.documentElement;
	var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

	// ---------- Navbar hairline once the page moves ----------
	var nav = document.querySelector(".nav");
	function onScroll() {
		if (nav) nav.classList.toggle("scrolled", window.scrollY > 8);
	}
	window.addEventListener("scroll", onScroll, { passive: true });
	onScroll();

	// ---------- Download buttons: lead with the visitor's OS ----------
	function detectOS() {
		var uaData = navigator.userAgentData;
		var platform = ((uaData && uaData.platform) || navigator.platform || "").toLowerCase();
		var ua = navigator.userAgent.toLowerCase();
		if (/iphone|ipad|ipod|android/.test(ua)) return "mobile";
		if (platform.indexOf("mac") > -1 || /mac os x/.test(ua)) return "mac";
		if (platform.indexOf("win") > -1 || /windows/.test(ua)) return "windows";
		if (/linux|cros|x11/.test(platform + " " + ua)) return "linux";
		return "windows";
	}

	var os = detectOS();
	// Split download buttons: label the main button for this OS, the arrow opens the full list
	var dls = Array.prototype.slice.call(document.querySelectorAll("[data-dl]"));
	dls.forEach(function (dl) {
		var label = dl.querySelector("[data-dl-label]");
		var icon = dl.querySelector(".dl-main use");
		if (os === "mac") {
			label.textContent = "Download for macOS";
			icon.setAttribute("href", icon.getAttribute("href").replace("#i-windows", "#i-apple"));
		}
		var more = dl.querySelector(".dl-more");
		var menu = dl.querySelector(".dl-menu");
		function setOpen(open, focusFirst) {
			menu.hidden = !open;
			more.setAttribute("aria-expanded", open ? "true" : "false");
			if (open && focusFirst) menu.querySelector("a").focus();
		}
		more.addEventListener("click", function (e) {
			e.stopPropagation();
			dls.forEach(function (other) {
				if (other !== dl) {
					other.querySelector(".dl-menu").hidden = true;
					other.querySelector(".dl-more").setAttribute("aria-expanded", "false");
				}
			});
			setOpen(menu.hidden, e.detail === 0);
		});
		dl.addEventListener("keydown", function (e) {
			if (e.key === "Escape" && !menu.hidden) {
				setOpen(false);
				more.focus();
			}
		});
		dl.addEventListener("focusout", function (e) {
			if (!dl.contains(e.relatedTarget)) setOpen(false);
		});
	});
	document.addEventListener("click", function (e) {
		dls.forEach(function (dl) {
			if (!dl.contains(e.target)) {
				dl.querySelector(".dl-menu").hidden = true;
				dl.querySelector(".dl-more").setAttribute("aria-expanded", "false");
			}
		});
	});

	document.querySelectorAll("[data-os-note]").forEach(function (note) {
		if (os === "linux") {
			note.textContent = "Linux isn't supported yet. Goon Client runs on Windows and macOS.";
			note.hidden = false;
		} else if (os === "mobile") {
			note.textContent = "Goon Client is a desktop app. Open this page on your Windows PC or Mac to download it.";
			note.hidden = false;
		}
	});

	// ---------- Hero window: tilted back, stands up as it scrolls into view ----------
	var tiltEl = document.querySelector("[data-tilt]");
	if (tiltEl && !reduceMotion.matches) {
		var ticking = false;
		function updateTilt() {
			ticking = false;
			var vh = window.innerHeight;
			var top = tiltEl.getBoundingClientRect().top;
			var t = Math.max(0, Math.min(1, (top - vh * 0.12) / (vh * 0.55)));
			tiltEl.style.setProperty("--tilt", (t * 20).toFixed(2) + "deg");
		}
		window.addEventListener("scroll", function () {
			if (!ticking) { ticking = true; requestAnimationFrame(updateTilt); }
		}, { passive: true });
		window.addEventListener("resize", updateTilt);
		updateTilt();
	}

	// ---------- The launcher's dot field (onboarding ParallaxGrid) ----------
	// Same numbers as the app: 26px lattice, 1.6px dots, 14px drift toward the cursor, 0.7 peak alpha.
	var SPACING = 26, DOT = 1.6, DRIFT = 14, PEAK = 0.7, STEP = 0.12;
	var pointer = { x: 0, y: 0 };
	var fields = [];

	window.addEventListener("pointermove", function (e) {
		pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
		pointer.y = (e.clientY / window.innerHeight) * 2 - 1;
		fields.forEach(function (f) { f.wake(); });
	}, { passive: true });

	function Field(canvas) {
		var ctx = canvas.getContext("2d");
		var cur = { x: 0, y: 0 };
		var w = 0, h = 0, dpr = 1, raf = 0, visible = true;
		var cx = parseFloat(canvas.getAttribute("data-cx") || "0.5");
		var cy = parseFloat(canvas.getAttribute("data-cy") || "0.5");
		var reachScale = parseFloat(canvas.getAttribute("data-reach") || "0.5");

		function size() {
			var rect = canvas.getBoundingClientRect();
			dpr = Math.min(window.devicePixelRatio || 1, 2);
			w = rect.width; h = rect.height;
			canvas.width = Math.round(w * dpr);
			canvas.height = Math.round(h * dpr);
			draw();
		}

		function draw() {
			if (!w || !h) return;
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
			ctx.clearRect(0, 0, w, h);
			var midX = w * cx, midY = h * cy;
			var reach = Math.max(w, h) * reachScale;
			var ox = cur.x * DRIFT, oy = cur.y * DRIFT;
			var startX = midX - Math.ceil(midX / SPACING) * SPACING - SPACING;
			var startY = midY - Math.ceil(midY / SPACING) * SPACING - SPACING;
			for (var y = startY; y < h + SPACING; y += SPACING) {
				for (var x = startX; x < w + SPACING; x += SPACING) {
					var falloff = 1 - Math.min(Math.hypot(x - midX, y - midY) / reach, 1);
					if (falloff <= 0) continue;
					ctx.fillStyle = "rgba(108,120,144," + (PEAK * falloff * falloff).toFixed(3) + ")";
					ctx.beginPath();
					ctx.arc(x + ox, y + oy, DOT, 0, 6.2832);
					ctx.fill();
				}
			}
		}

		function tick() {
			raf = 0;
			var dx = pointer.x - cur.x, dy = pointer.y - cur.y;
			if (Math.abs(dx) < 0.002 && Math.abs(dy) < 0.002) return;
			cur.x += dx * STEP; cur.y += dy * STEP;
			draw();
			raf = requestAnimationFrame(tick);
		}

		this.wake = function () {
			if (reduceMotion.matches || !visible || raf) return;
			raf = requestAnimationFrame(tick);
		};

		if ("IntersectionObserver" in window) {
			new IntersectionObserver(function (entries) {
				visible = entries[0].isIntersecting;
			}).observe(canvas);
		}
		if ("ResizeObserver" in window) {
			new ResizeObserver(size).observe(canvas);
		} else {
			window.addEventListener("resize", size);
		}
		size();
	}

	document.querySelectorAll("canvas.field").forEach(function (canvas) {
		if (canvas.getContext) fields.push(new Field(canvas));
	});

	// ---------- Bundle picker illustration ----------
	// Package counts come from the current bundle lists; SkyBlock ships on 26.x and is off by default.
	var VERSIONS = {
		"1.8.9":   { loader: "Ornithe", counts: { Performance: 17, QoL: 53, HUD: 7, Utility: 15 } },
		"1.21.1":  { loader: "Fabric", counts: { Performance: 44, QoL: 72, HUD: 16, Utility: 37 } },
		"1.21.10": { loader: "Fabric", counts: { Performance: 43, QoL: 73, HUD: 15, Utility: 35 } },
		"1.21.11": { loader: "Fabric", counts: { Performance: 45, QoL: 74, HUD: 15, Utility: 38 } },
		"26.1.2":  { loader: "Fabric", counts: { Performance: 43, QoL: 70, HUD: 16, Utility: 39, SkyBlock: 22 } },
		"26.2":    { loader: "Fabric", counts: { Performance: 44, QoL: 71, HUD: 16, Utility: 39, SkyBlock: 17 } },
		"26.3":    { loader: "Fabric", counts: { Performance: 44, QoL: 70, HUD: 16, Utility: 37, SkyBlock: 13 } }
	};

	var picker = document.querySelector("[data-picker]");
	if (picker) {
		var seg = picker.querySelector(".seg");
		var segButtons = Array.prototype.slice.call(picker.querySelectorAll(".seg button"));

		function segEdges() {
			var max = seg.scrollWidth - seg.clientWidth;
			seg.classList.toggle("scrolls", max > 1);
			seg.classList.toggle("at-start", seg.scrollLeft <= 1);
			seg.classList.toggle("at-end", seg.scrollLeft >= max - 1);
		}

		// Scroll only the strip (scrollIntoView would also move the page)
		function revealActive() {
			var active = seg.querySelector('[aria-pressed="true"]');
			if (!active) return;
			var left = active.offsetLeft - seg.clientLeft;
			var right = left + active.offsetWidth;
			var max = seg.scrollWidth - seg.clientWidth;
			var target = seg.scrollLeft;
			if (left < seg.scrollLeft + 24) target = left - 24;
			else if (right > seg.scrollLeft + seg.clientWidth - 24) target = right - seg.clientWidth + 24;
			// Snap to the ends so the first and last versions never sit under the edge fade
			if (target < 24) target = 0;
			if (target > max - 24) target = max;
			seg.scrollLeft = target;
			segEdges();
		}
		seg.addEventListener("scroll", segEdges, { passive: true });
		window.addEventListener("resize", revealActive);
		// Poppins and JetBrains Mono change the strip's widths once they load
		if (document.fonts && document.fonts.ready) document.fonts.ready.then(revealActive);
		window.addEventListener("load", revealActive);
		var rows = Array.prototype.slice.call(picker.querySelectorAll(".bundle-row"));
		var loaderEl = picker.querySelector("[data-loader]");
		var statusEl = picker.querySelector("[data-status]");
		var trackEl = picker.querySelector(".track");
		var fillEl = trackEl ? trackEl.querySelector("span") : null;
		var playBtn = picker.querySelector(".play");
		var playLabel = playBtn ? playBtn.querySelector("[data-play-label]") : null;
		var choices = {};
		var version = "26.3";
		var running = false;
		var timers = [];

		function choicesFor(v) {
			if (!choices[v]) {
				choices[v] = {};
				Object.keys(VERSIONS[v].counts).forEach(function (b) { choices[v][b] = b !== "SkyBlock"; });
			}
			return choices[v];
		}

		function idleStatus() {
			var picks = choicesFor(version);
			var names = Object.keys(picks);
			var on = names.filter(function (b) { return picks[b]; }).length;
			statusEl.innerHTML = on === 0
				? "<strong>Nothing selected.</strong> Bundles can be changed later."
				: "<strong>" + on + " of " + names.length + "</strong> selected. Bundles can be changed later.";
		}

		function render() {
			var data = VERSIONS[version];
			var picks = choicesFor(version);
			segButtons.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-v") === version ? "true" : "false"); });
			if (loaderEl) loaderEl.textContent = "Minecraft " + version + " · " + data.loader;
			rows.forEach(function (row) {
				var name = row.getAttribute("data-bundle");
				var count = data.counts[name];
				row.hidden = count === undefined;
				if (count === undefined) return;
				var on = !!picks[name];
				row.classList.toggle("is-on", on);
				row.querySelector(".toggle").setAttribute("aria-checked", on ? "true" : "false");
				row.querySelector("[data-count]").textContent = count + " packages";
			});
			if (playLabel) playLabel.textContent = "Play " + version;
			if (!running) idleStatus();
			revealActive();
		}

		segButtons.forEach(function (b, i) {
			b.addEventListener("click", function () {
				if (running) return;
				version = b.getAttribute("data-v");
				render();
			});
			b.addEventListener("keydown", function (e) {
				var next = null;
				if (e.key === "ArrowRight") next = segButtons[(i + 1) % segButtons.length];
				if (e.key === "ArrowLeft") next = segButtons[(i - 1 + segButtons.length) % segButtons.length];
				if (next) { e.preventDefault(); next.focus(); next.click(); }
			});
		});

		rows.forEach(function (row) {
			var toggle = row.querySelector(".toggle");
			toggle.addEventListener("click", function () {
				if (running) return;
				var picks = choicesFor(version);
				var name = row.getAttribute("data-bundle");
				picks[name] = !picks[name];
				render();
			});
		});

		function stage(text, pct, delay) {
			timers.push(setTimeout(function () {
				statusEl.innerHTML = text;
				if (fillEl) fillEl.style.transform = "scaleX(" + pct / 100 + ")";
			}, delay));
		}

		if (playBtn) {
			playBtn.addEventListener("click", function () {
				if (running) return;
				running = true;
				var picks = choicesFor(version);
				var on = Object.keys(picks).filter(function (b) { return picks[b]; }).length;
				var quick = reduceMotion.matches ? 0.35 : 1;
				playBtn.disabled = true;
				playBtn.classList.add("busy");
				picker.classList.add("is-running");
				if (trackEl) trackEl.hidden = false;
				if (fillEl) fillEl.style.transform = "scaleX(0)";
				stage("<strong>Downloading</strong> Minecraft " + version, 34, 60);
				stage(on ? "<strong>Installing</strong> " + on + (on === 1 ? " bundle" : " bundles") : "<strong>Setting up</strong> Goon Client", 78, 1100 * quick);
				stage("<strong>Launching</strong> the game", 100, 2100 * quick);
				timers.push(setTimeout(function () {
					playBtn.classList.remove("busy");
					if (playLabel) playLabel.textContent = "Playing";
					statusEl.innerHTML = "<strong>In game.</strong> Have fun.";
					if (trackEl) trackEl.hidden = true;
				}, 3000 * quick));
				timers.push(setTimeout(function () {
					running = false;
					playBtn.disabled = false;
					picker.classList.remove("is-running");
					render();
				}, 5200 * quick));
			});
		}

		render();
	}

	// ---------- Setup steps: the launcher parts work ----------
	var signin = document.querySelector(".part-signin");
	if (signin) {
		var signinLabel = signin.querySelector("[data-signin-label]");
		signin.addEventListener("click", function () {
			if (signin.classList.contains("busy")) return;
			if (signin.classList.contains("done")) {
				signin.classList.remove("done");
				signinLabel.textContent = "Add Account";
				return;
			}
			signin.classList.add("busy");
			signinLabel.textContent = "Signing in...";
			setTimeout(function () {
				signin.classList.remove("busy");
				signin.classList.add("done");
				signinLabel.textContent = "Signed in";
			}, reduceMotion.matches ? 300 : 1300);
		});
	}

	document.querySelectorAll('[data-part="toggle"] .toggle').forEach(function (t) {
		t.addEventListener("click", function () {
			var on = t.getAttribute("aria-checked") !== "true";
			t.setAttribute("aria-checked", on ? "true" : "false");
			t.closest(".bundle-row").classList.toggle("is-on", on);
		});
	});

	var partPlay = document.querySelector('[data-part="play"]');
	if (partPlay) {
		var pBtn = partPlay.querySelector("button");
		var pStatus = partPlay.querySelector("[data-part-status]");
		var pFill = partPlay.querySelector(".track span");
		pBtn.addEventListener("click", function () {
			if (pBtn.disabled) return;
			pBtn.disabled = true;
			var k = reduceMotion.matches ? 0.35 : 1;
			var steps = [["Downloading...", 0.35, 0], ["Installing bundles...", 0.8, 900], ["Launching...", 1, 1800], ["In game", 1, 2600]];
			steps.forEach(function (st) {
				setTimeout(function () {
					pStatus.textContent = st[0];
					pFill.style.transform = "scaleX(" + st[1] + ")";
				}, st[2] * k);
			});
			setTimeout(function () {
				pStatus.textContent = "Ready to play";
				pFill.style.transform = "scaleX(0)";
				pBtn.disabled = false;
			}, 4200 * k);
		});
	}

	// ---------- Package list tabs ----------
	var pkTabs = Array.prototype.slice.call(document.querySelectorAll(".pk-tab"));
	function selectPk(tab, focus) {
		pkTabs.forEach(function (t) {
			var on = t === tab;
			t.setAttribute("aria-selected", on ? "true" : "false");
			t.tabIndex = on ? 0 : -1;
			var panel = document.getElementById(t.getAttribute("aria-controls"));
			if (panel) {
				if (on) panel.removeAttribute("data-hidden");
				else panel.setAttribute("data-hidden", "");
			}
		});
		if (focus) tab.focus();
	}
	pkTabs.forEach(function (tab, i) {
		tab.addEventListener("click", function () { selectPk(tab, false); });
		tab.addEventListener("keydown", function (e) {
			var vertical = window.matchMedia("(min-width: 861px)").matches;
			var nextKey = vertical ? "ArrowDown" : "ArrowRight";
			var prevKey = vertical ? "ArrowUp" : "ArrowLeft";
			var next = null;
			if (e.key === nextKey) next = pkTabs[(i + 1) % pkTabs.length];
			if (e.key === prevKey) next = pkTabs[(i - 1 + pkTabs.length) % pkTabs.length];
			if (e.key === "Home") next = pkTabs[0];
			if (e.key === "End") next = pkTabs[pkTabs.length - 1];
			if (next) { e.preventDefault(); selectPk(next, true); }
		});
	});

	// ---------- Tour: tabs between the recreated in-game screens ----------
	var tourTabs = Array.prototype.slice.call(document.querySelectorAll(".tour-tab"));
	function selectTour(tab, focus) {
		tourTabs.forEach(function (t) {
			var on = t === tab;
			t.setAttribute("aria-selected", on ? "true" : "false");
			t.tabIndex = on ? 0 : -1;
			var panel = document.getElementById(t.getAttribute("aria-controls"));
			if (panel) panel.classList.toggle("on", on);
		});
		if (focus) tab.focus();
	}
	tourTabs.forEach(function (tab, i) {
		tab.addEventListener("click", function () { selectTour(tab, false); });
		tab.addEventListener("keydown", function (e) {
			var next = null;
			if (e.key === "ArrowRight") next = tourTabs[(i + 1) % tourTabs.length];
			if (e.key === "ArrowLeft") next = tourTabs[(i - 1 + tourTabs.length) % tourTabs.length];
			if (next) { e.preventDefault(); selectTour(next, true); }
		});
	});

	// Links like #tour-config open that screen directly
	var hashTab = document.getElementById("tour-tab-" + (location.hash.match(/^#tour-(\w+)$/) || [])[1]);
	if (hashTab) selectTour(hashTab, false);

	// Goon Config mockup: category chips filter the cards, cards switch mods on and off
	var gcCards = Array.prototype.slice.call(document.querySelectorAll(".gc-card"));
	var gcChips = Array.prototype.slice.call(document.querySelectorAll(".gc-chip"));
	gcChips.forEach(function (chip) {
		chip.tabIndex = 0;
		chip.addEventListener("click", function () {
			var f = chip.getAttribute("data-filter");
			gcChips.forEach(function (c) { c.classList.toggle("on", c === chip); });
			gcCards.forEach(function (card) {
				var cat = card.getAttribute("data-cat");
				card.hidden = !(f === "all" || (f === "favorites" ? card.classList.contains("on") : cat === f));
			});
		});
	});
	gcCards.forEach(function (card) {
		card.tabIndex = 0;
		card.addEventListener("click", function () {
			var on = !card.classList.contains("on");
			card.classList.toggle("on", on);
			card.setAttribute("aria-pressed", on ? "true" : "false");
		});
	});

	document.querySelectorAll("[data-year]").forEach(function (el) {
		el.textContent = String(new Date().getFullYear());
	});

	doc.classList.add("ready");
})();
