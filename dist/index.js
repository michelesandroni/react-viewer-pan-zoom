import e, { createContext as t, memo as n, useCallback as r, useContext as i, useEffect as a, useMemo as o, useRef as s, useState as c } from "react";
import { jsx as l, jsxs as u } from "react/jsx-runtime";
import './index.css';var d = {
	toVector(e, t) {
		return e === void 0 && (e = t), Array.isArray(e) ? e : [e, e];
	},
	add(e, t) {
		return [e[0] + t[0], e[1] + t[1]];
	},
	sub(e, t) {
		return [e[0] - t[0], e[1] - t[1]];
	},
	addTo(e, t) {
		e[0] += t[0], e[1] += t[1];
	},
	subTo(e, t) {
		e[0] -= t[0], e[1] -= t[1];
	}
};
function f(e, t, n) {
	return t === 0 || Math.abs(t) === 1e400 ? e ** (n * 5) : e * t * n / (t + n * e);
}
function p(e, t, n, r = .15) {
	return r === 0 ? function(e, t, n) {
		return Math.max(t, Math.min(e, n));
	}(e, t, n) : e < t ? -f(t - e, n - t, r) + t : e > n ? +f(e - n, n - t, r) + n : e;
}
function m(e, [t, n], [r, i]) {
	let [[a, o], [s, c]] = e;
	return [p(t, a, o, r), p(n, s, c, i)];
}
// node_modules/@use-gesture/core/dist/actions-fe213e88.esm.js
function h(e, t) {
	if (typeof e != "object" || !e) return e;
	var n = e[Symbol.toPrimitive];
	if (n !== void 0) {
		var r = n.call(e, t || "default");
		if (typeof r != "object") return r;
		throw TypeError("@@toPrimitive must return a primitive value.");
	}
	return (t === "string" ? String : Number)(e);
}
function g(e, t, n) {
	return (t = function(e) {
		var t = h(e, "string");
		return typeof t == "symbol" ? t : String(t);
	}(t)) in e ? Object.defineProperty(e, t, {
		value: n,
		enumerable: !0,
		configurable: !0,
		writable: !0
	}) : e[t] = n, e;
}
function _(e, t) {
	var n = Object.keys(e);
	if (Object.getOwnPropertySymbols) {
		var r = Object.getOwnPropertySymbols(e);
		t && (r = r.filter(function(t) {
			return Object.getOwnPropertyDescriptor(e, t).enumerable;
		})), n.push.apply(n, r);
	}
	return n;
}
function v(e) {
	for (var t = 1; t < arguments.length; t++) {
		var n = arguments[t] == null ? {} : arguments[t];
		t % 2 ? _(Object(n), !0).forEach(function(t) {
			g(e, t, n[t]);
		}) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(n)) : _(Object(n)).forEach(function(t) {
			Object.defineProperty(e, t, Object.getOwnPropertyDescriptor(n, t));
		});
	}
	return e;
}
var y = {
	pointer: {
		start: "down",
		change: "move",
		end: "up"
	},
	mouse: {
		start: "down",
		change: "move",
		end: "up"
	},
	touch: {
		start: "start",
		change: "move",
		end: "end"
	},
	gesture: {
		start: "start",
		change: "change",
		end: "end"
	}
};
function b(e) {
	return e ? e[0].toUpperCase() + e.slice(1) : "";
}
var x = ["enter", "leave"];
function S(e = !1, t) {
	return e && !x.includes(t);
}
function C(e, t = "", n = !1) {
	let r = y[e], i = r && r[t] || t;
	return "on" + b(e) + b(i) + (S(n, i) ? "Capture" : "");
}
var w = ["gotpointercapture", "lostpointercapture"];
function ee(e) {
	let t = e.substring(2).toLowerCase(), n = !!~t.indexOf("passive");
	n && (t = t.replace("passive", ""));
	let r = w.includes(t) ? "capturecapture" : "capture", i = !!~t.indexOf(r);
	return i && (t = t.replace("capture", "")), {
		device: t,
		capture: i,
		passive: n
	};
}
function te(e, t = "") {
	let n = y[e];
	return e + (n && n[t] || t);
}
function T(e) {
	return "touches" in e;
}
function ne(e) {
	return T(e) ? "touch" : "pointerType" in e ? e.pointerType : "mouse";
}
function re(e) {
	return T(e) ? (e.type === "touchend" || e.type === "touchcancel" ? e.changedTouches : e.targetTouches)[0] : e;
}
function E(e, t) {
	try {
		let n = t.clientX - e.clientX, r = t.clientY - e.clientY, i = (t.clientX + e.clientX) / 2, a = (t.clientY + e.clientY) / 2, o = Math.hypot(n, r);
		return {
			angle: -(Math.atan2(n, r) * 180) / Math.PI,
			distance: o,
			origin: [i, a]
		};
	} catch {}
	return null;
}
function D(e) {
	return function(e) {
		return Array.from(e.touches).filter((t) => {
			var n, r;
			return t.target === e.currentTarget || ((n = e.currentTarget) == null || (r = n.contains) == null ? void 0 : r.call(n, t.target));
		});
	}(e).map((e) => e.identifier);
}
function O(e, t) {
	let [n, r] = Array.from(e.touches).filter((e) => t.includes(e.identifier));
	return E(n, r);
}
function k(e) {
	let t = re(e);
	return T(e) ? t.identifier : t.pointerId;
}
function A(e) {
	let t = re(e);
	return [t.clientX, t.clientY];
}
var j = 40, M = 800;
function N(e) {
	let { deltaX: t, deltaY: n, deltaMode: r } = e;
	return r === 1 ? (t *= j, n *= j) : r === 2 && (t *= M, n *= M), [t, n];
}
function P(e) {
	let { scrollX: t, scrollY: n, scrollLeft: r, scrollTop: i } = e.currentTarget;
	return [t ?? r ?? 0, n ?? i ?? 0];
}
function ie(e) {
	let t = {};
	if ("buttons" in e && (t.buttons = e.buttons), "shiftKey" in e) {
		let { shiftKey: n, altKey: r, metaKey: i, ctrlKey: a } = e;
		Object.assign(t, {
			shiftKey: n,
			altKey: r,
			metaKey: i,
			ctrlKey: a
		});
	}
	return t;
}
function F(e, ...t) {
	return typeof e == "function" ? e(...t) : e;
}
function I() {}
function L(...e) {
	return e.length === 0 ? I : e.length === 1 ? e[0] : function() {
		let t;
		for (let n of e) t = n.apply(this, arguments) || t;
		return t;
	};
}
function R(e, t) {
	return Object.assign({}, t, e || {});
}
var z = 32, ae = class {
	constructor(e, t, n) {
		this.ctrl = e, this.args = t, this.key = n, this.state || (this.state = {}, this.computeValues([0, 0]), this.computeInitial(), this.init && this.init(), this.reset());
	}
	get state() {
		return this.ctrl.state[this.key];
	}
	set state(e) {
		this.ctrl.state[this.key] = e;
	}
	get shared() {
		return this.ctrl.state.shared;
	}
	get eventStore() {
		return this.ctrl.gestureEventStores[this.key];
	}
	get timeoutStore() {
		return this.ctrl.gestureTimeoutStores[this.key];
	}
	get config() {
		return this.ctrl.config[this.key];
	}
	get sharedConfig() {
		return this.ctrl.config.shared;
	}
	get handler() {
		return this.ctrl.handlers[this.key];
	}
	reset() {
		let { state: e, shared: t, ingKey: n, args: r } = this;
		t[n] = e._active = e.active = e._blocked = e._force = !1, e._step = [!1, !1], e.intentional = !1, e._movement = [0, 0], e._distance = [0, 0], e._direction = [0, 0], e._delta = [0, 0], e._bounds = [[-1e400, 1e400], [-1e400, 1e400]], e.args = r, e.axis = void 0, e.memo = void 0, e.elapsedTime = e.timeDelta = 0, e.direction = [0, 0], e.distance = [0, 0], e.overflow = [0, 0], e._movementBound = [!1, !1], e.velocity = [0, 0], e.movement = [0, 0], e.delta = [0, 0], e.timeStamp = 0;
	}
	start(e) {
		let t = this.state, n = this.config;
		t._active || (this.reset(), this.computeInitial(), t._active = !0, t.target = e.target, t.currentTarget = e.currentTarget, t.lastOffset = n.from ? F(n.from, t) : t.offset, t.offset = t.lastOffset, t.startTime = t.timeStamp = e.timeStamp);
	}
	computeValues(e) {
		let t = this.state;
		t._values = e, t.values = this.config.transform(e);
	}
	computeInitial() {
		let e = this.state;
		e._initial = e._values, e.initial = e.values;
	}
	compute(e) {
		let { state: t, config: n, shared: r } = this;
		t.args = this.args;
		let i = 0;
		if (e && (t.event = e, n.preventDefault && e.cancelable && t.event.preventDefault(), t.type = e.type, r.touches = this.ctrl.pointerIds.size || this.ctrl.touchIds.size, r.locked = !!document.pointerLockElement, Object.assign(r, ie(e)), r.down = r.pressed = r.buttons % 2 == 1 || r.touches > 0, i = e.timeStamp - t.timeStamp, t.timeStamp = e.timeStamp, t.elapsedTime = t.timeStamp - t.startTime), t._active) {
			let e = t._delta.map(Math.abs);
			d.addTo(t._distance, e);
		}
		this.axisIntent && this.axisIntent(e);
		let [a, o] = t._movement, [s, c] = n.threshold, { _step: l, values: u } = t;
		if (n.hasCustomTransform ? (l[0] === !1 && (l[0] = Math.abs(a) >= s && u[0]), l[1] === !1 && (l[1] = Math.abs(o) >= c && u[1])) : (l[0] === !1 && (l[0] = Math.abs(a) >= s && Math.sign(a) * s), l[1] === !1 && (l[1] = Math.abs(o) >= c && Math.sign(o) * c)), t.intentional = l[0] !== !1 || l[1] !== !1, !t.intentional) return;
		let f = [0, 0];
		if (n.hasCustomTransform) {
			let [e, t] = u;
			f[0] = l[0] === !1 ? 0 : e - l[0], f[1] = l[1] === !1 ? 0 : t - l[1];
		} else f[0] = l[0] === !1 ? 0 : a - l[0], f[1] = l[1] === !1 ? 0 : o - l[1];
		this.restrictToAxis && !t._blocked && this.restrictToAxis(f);
		let p = t.offset, h = t._active && !t._blocked || t.active;
		h && (t.first = t._active && !t.active, t.last = !t._active && t.active, t.active = r[this.ingKey] = t._active, e && (t.first && ("bounds" in n && (t._bounds = F(n.bounds, t)), this.setup && this.setup()), t.movement = f, this.computeOffset()));
		let [g, _] = t.offset, [[v, y], [b, x]] = t._bounds;
		t.overflow = [g < v ? -1 : +(g > y), _ < b ? -1 : +(_ > x)], t._movementBound[0] = t.overflow[0] ? t._movementBound[0] === !1 ? t._movement[0] : t._movementBound[0] : !1, t._movementBound[1] = t.overflow[1] ? t._movementBound[1] === !1 ? t._movement[1] : t._movementBound[1] : !1;
		let S = t._active && n.rubberband || [0, 0];
		if (t.offset = m(t._bounds, t.offset, S), t.delta = d.sub(t.offset, p), this.computeMovement(), h && (!t.last || i > z)) {
			t.delta = d.sub(t.offset, p);
			let e = t.delta.map(Math.abs);
			d.addTo(t.distance, e), t.direction = t.delta.map(Math.sign), t._direction = t._delta.map(Math.sign), !t.first && i > 0 && (t.velocity = [e[0] / i, e[1] / i], t.timeDelta = i);
		}
	}
	emit() {
		let e = this.state, t = this.shared, n = this.config;
		if (e._active || this.clean(), (e._blocked || !e.intentional) && !e._force && !n.triggerAllEvents) return;
		let r = this.handler(v(v(v({}, t), e), {}, { [this.aliasKey]: e.values }));
		r !== void 0 && (e.memo = r);
	}
	clean() {
		this.eventStore.clean(), this.timeoutStore.clean();
	}
};
function oe([e, t], n) {
	let r = Math.abs(e), i = Math.abs(t);
	if (r > i && r > n) return "x";
	if (i > r && i > n) return "y";
}
var B = class extends ae {
	constructor(...e) {
		super(...e), g(this, "aliasKey", "xy");
	}
	reset() {
		super.reset(), this.state.axis = void 0;
	}
	init() {
		this.state.offset = [0, 0], this.state.lastOffset = [0, 0];
	}
	computeOffset() {
		this.state.offset = d.add(this.state.lastOffset, this.state.movement);
	}
	computeMovement() {
		this.state.movement = d.sub(this.state.offset, this.state.lastOffset);
	}
	axisIntent(e) {
		let t = this.state, n = this.config;
		if (!t.axis && e) {
			let r = typeof n.axisThreshold == "object" ? n.axisThreshold[ne(e)] : n.axisThreshold;
			t.axis = oe(t._movement, r);
		}
		t._blocked = (n.lockDirection || !!n.axis) && !t.axis || !!n.axis && n.axis !== t.axis;
	}
	restrictToAxis(e) {
		if (this.config.axis || this.config.lockDirection) switch (this.state.axis) {
			case "x":
				e[1] = 0;
				break;
			case "y": e[0] = 0;
		}
	}
}, se = (e) => e, ce = .15, V = {
	enabled(e = !0) {
		return e;
	},
	eventOptions(e, t, n) {
		return v(v({}, n.shared.eventOptions), e);
	},
	preventDefault(e = !1) {
		return e;
	},
	triggerAllEvents(e = !1) {
		return e;
	},
	rubberband(e = 0) {
		switch (e) {
			case !0: return [ce, ce];
			case !1: return [0, 0];
			default: return d.toVector(e);
		}
	},
	from(e) {
		if (typeof e == "function") return e;
		if (e != null) return d.toVector(e);
	},
	transform(e, t, n) {
		let r = e || n.shared.transform;
		if (this.hasCustomTransform = !!r, process.env.NODE_ENV === "development") {
			let e = r || se;
			return (t) => {
				let n = e(t);
				return isFinite(n[0]) && isFinite(n[1]) || console.warn(`[@use-gesture]: config.transform() must produce a valid result, but it was: [${n[0]},1]`), n;
			};
		}
		return r || se;
	},
	threshold(e) {
		return d.toVector(e, 0);
	}
};
process.env.NODE_ENV === "development" && Object.assign(V, {
	domTarget(e) {
		if (e !== void 0) throw Error("[@use-gesture]: `domTarget` option has been renamed to `target`.");
		return NaN;
	},
	lockDirection(e) {
		if (e !== void 0) throw Error("[@use-gesture]: `lockDirection` option has been merged with `axis`. Use it as in `{ axis: 'lock' }`");
		return NaN;
	},
	initial(e) {
		if (e !== void 0) throw Error("[@use-gesture]: `initial` option has been renamed to `from`.");
		return NaN;
	}
});
var le = 0, H = v(v({}, V), {}, {
	axis(e, t, { axis: n }) {
		if (this.lockDirection = n === "lock", !this.lockDirection) return n;
	},
	axisThreshold(e = le) {
		return e;
	},
	bounds(e = {}) {
		if (typeof e == "function") return (t) => H.bounds(e(t));
		if ("current" in e) return () => e.current;
		if (typeof HTMLElement == "function" && e instanceof HTMLElement) return e;
		let { left: t = -1e400, right: n = 1e400, top: r = -1e400, bottom: i = 1e400 } = e;
		return [[t, n], [r, i]];
	}
}), ue = {
	ArrowRight: (e, t = 1) => [e * t, 0],
	ArrowLeft: (e, t = 1) => [-1 * e * t, 0],
	ArrowUp: (e, t = 1) => [0, -1 * e * t],
	ArrowDown: (e, t = 1) => [0, e * t]
}, de = class extends B {
	constructor(...e) {
		super(...e), g(this, "ingKey", "dragging");
	}
	reset() {
		super.reset();
		let e = this.state;
		e._pointerId = void 0, e._pointerActive = !1, e._keyboardActive = !1, e._preventScroll = !1, e._delayed = !1, e.swipe = [0, 0], e.tap = !1, e.canceled = !1, e.cancel = this.cancel.bind(this);
	}
	setup() {
		let e = this.state;
		if (e._bounds instanceof HTMLElement) {
			let t = e._bounds.getBoundingClientRect(), n = e.currentTarget.getBoundingClientRect(), r = {
				left: t.left - n.left + e.offset[0],
				right: t.right - n.right + e.offset[0],
				top: t.top - n.top + e.offset[1],
				bottom: t.bottom - n.bottom + e.offset[1]
			};
			e._bounds = H.bounds(r);
		}
	}
	cancel() {
		let e = this.state;
		e.canceled || (e.canceled = !0, e._active = !1, setTimeout(() => {
			this.compute(), this.emit();
		}, 0));
	}
	setActive() {
		this.state._active = this.state._pointerActive || this.state._keyboardActive;
	}
	clean() {
		this.pointerClean(), this.state._pointerActive = !1, this.state._keyboardActive = !1, super.clean();
	}
	pointerDown(e) {
		let t = this.config, n = this.state;
		if (e.buttons != null && (Array.isArray(t.pointerButtons) ? !t.pointerButtons.includes(e.buttons) : t.pointerButtons !== -1 && t.pointerButtons !== e.buttons)) return;
		let r = this.ctrl.setEventIds(e);
		t.pointerCapture && e.target.setPointerCapture(e.pointerId), r && r.size > 1 && n._pointerActive || (this.start(e), this.setupPointer(e), n._pointerId = k(e), n._pointerActive = !0, this.computeValues(A(e)), this.computeInitial(), t.preventScrollAxis && ne(e) !== "mouse" ? (n._active = !1, this.setupScrollPrevention(e)) : t.delay > 0 ? (this.setupDelayTrigger(e), t.triggerAllEvents && (this.compute(e), this.emit())) : this.startPointerDrag(e));
	}
	startPointerDrag(e) {
		let t = this.state;
		t._active = !0, t._preventScroll = !0, t._delayed = !1, this.compute(e), this.emit();
	}
	pointerMove(e) {
		let t = this.state, n = this.config;
		if (!t._pointerActive) return;
		let r = k(e);
		if (t._pointerId !== void 0 && r !== t._pointerId) return;
		let i = A(e);
		if (document.pointerLockElement === e.target ? t._delta = [e.movementX, e.movementY] : (t._delta = d.sub(i, t._values), this.computeValues(i)), d.addTo(t._movement, t._delta), this.compute(e), t._delayed && t.intentional) this.timeoutStore.remove("dragDelay"), t.active = !1, this.startPointerDrag(e);
		else if (n.preventScrollAxis && !t._preventScroll) {
			if (t.axis) {
				if (t.axis === n.preventScrollAxis || n.preventScrollAxis === "xy") {
					t._active = !1, this.clean();
					return;
				}
				this.timeoutStore.remove("startPointerDrag"), this.startPointerDrag(e);
			}
		} else this.emit();
	}
	pointerUp(e) {
		this.ctrl.setEventIds(e);
		try {
			this.config.pointerCapture && e.target.hasPointerCapture(e.pointerId) && e.target.releasePointerCapture(e.pointerId);
		} catch {
			process.env.NODE_ENV === "development" && console.warn("[@use-gesture]: If you see this message, it's likely that you're using an outdated version of `@react-three/fiber`. \n\nPlease upgrade to the latest version.");
		}
		let t = this.state, n = this.config;
		if (!t._active || !t._pointerActive) return;
		let r = k(e);
		if (t._pointerId !== void 0 && r !== t._pointerId) return;
		this.state._pointerActive = !1, this.setActive(), this.compute(e);
		let [i, a] = t._distance;
		if (t.tap = i <= n.tapsThreshold && a <= n.tapsThreshold, t.tap && n.filterTaps) t._force = !0;
		else {
			let [e, r] = t._delta, [i, a] = t._movement, [o, s] = n.swipe.velocity, [c, l] = n.swipe.distance, u = n.swipe.duration;
			if (t.elapsedTime < u) {
				let n = Math.abs(e / t.timeDelta), u = Math.abs(r / t.timeDelta);
				n > o && Math.abs(i) > c && (t.swipe[0] = Math.sign(e)), u > s && Math.abs(a) > l && (t.swipe[1] = Math.sign(r));
			}
		}
		this.emit();
	}
	pointerClick(e) {
		!this.state.tap && e.detail > 0 && (e.preventDefault(), e.stopPropagation());
	}
	setupPointer(e) {
		let t = this.config, n = t.device;
		if (process.env.NODE_ENV === "development") try {
			if (n === "pointer" && t.preventScrollDelay === void 0) {
				let t = "uv" in e ? e.sourceEvent.currentTarget : e.currentTarget;
				window.getComputedStyle(t).touchAction === "auto" && console.warn("[@use-gesture]: The drag target has its `touch-action` style property set to `auto`. It is recommended to add `touch-action: 'none'` so that the drag gesture behaves correctly on touch-enabled devices. For more information read this: https://use-gesture.netlify.app/docs/extras/#touch-action.\n\nThis message will only show in development mode. It won't appear in production. If this is intended, you can ignore it.", t);
			}
		} catch {}
		t.pointerLock && e.currentTarget.requestPointerLock(), t.pointerCapture || (this.eventStore.add(this.sharedConfig.window, n, "change", this.pointerMove.bind(this)), this.eventStore.add(this.sharedConfig.window, n, "end", this.pointerUp.bind(this)), this.eventStore.add(this.sharedConfig.window, n, "cancel", this.pointerUp.bind(this)));
	}
	pointerClean() {
		this.config.pointerLock && document.pointerLockElement === this.state.currentTarget && document.exitPointerLock();
	}
	preventScroll(e) {
		this.state._preventScroll && e.cancelable && e.preventDefault();
	}
	setupScrollPrevention(e) {
		this.state._preventScroll = !1, et(e);
		let t = this.eventStore.add(this.sharedConfig.window, "touch", "change", this.preventScroll.bind(this), { passive: !1 });
		this.eventStore.add(this.sharedConfig.window, "touch", "end", t), this.eventStore.add(this.sharedConfig.window, "touch", "cancel", t), this.timeoutStore.add("startPointerDrag", this.startPointerDrag.bind(this), this.config.preventScrollDelay, e);
	}
	setupDelayTrigger(e) {
		this.state._delayed = !0, this.timeoutStore.add("dragDelay", () => {
			this.state._step = [0, 0], this.startPointerDrag(e);
		}, this.config.delay);
	}
	keyDown(e) {
		let t = ue[e.key];
		if (t) {
			let n = this.state, r = e.shiftKey ? 10 : e.altKey ? .1 : 1;
			this.start(e), n._delta = t(this.config.keyboardDisplacement, r), n._keyboardActive = !0, d.addTo(n._movement, n._delta), this.compute(e), this.emit();
		}
	}
	keyUp(e) {
		e.key in ue && (this.state._keyboardActive = !1, this.setActive(), this.compute(e), this.emit());
	}
	bind(e) {
		let t = this.config.device;
		e(t, "start", this.pointerDown.bind(this)), this.config.pointerCapture && (e(t, "change", this.pointerMove.bind(this)), e(t, "end", this.pointerUp.bind(this)), e(t, "cancel", this.pointerUp.bind(this)), e("lostPointerCapture", "", this.pointerUp.bind(this))), this.config.keys && (e("key", "down", this.keyDown.bind(this)), e("key", "up", this.keyUp.bind(this))), this.config.filterTaps && e("click", "", this.pointerClick.bind(this), {
			capture: !0,
			passive: !1
		});
	}
};
function et(e) {
	"persist" in e && typeof e.persist == "function" && e.persist();
}
var U = typeof window < "u" && window.document && window.document.createElement;
function tt() {
	return U && "ontouchstart" in window;
}
var W = {
	isBrowser: U,
	gesture: function() {
		try {
			return "constructor" in GestureEvent;
		} catch {
			return !1;
		}
	}(),
	touch: tt(),
	touchscreen: tt() || U && window.navigator.maxTouchPoints > 1,
	pointer: U && "onpointerdown" in window,
	pointerLock: U && "exitPointerLock" in window.document
}, nt = 250, rt = 180, it = .5, at = 50, ot = 250, st = 10, ct = {
	mouse: 0,
	touch: 0,
	pen: 8
}, lt = v(v({}, H), {}, {
	device(e, t, { pointer: { touch: n = !1, lock: r = !1, mouse: i = !1 } = {} }) {
		return this.pointerLock = r && W.pointerLock, W.touch && n ? "touch" : this.pointerLock ? "mouse" : W.pointer && !i ? "pointer" : W.touch ? "touch" : "mouse";
	},
	preventScrollAxis(e, t, { preventScroll: n }) {
		if (this.preventScrollDelay = typeof n == "number" ? n : n || n === void 0 && e ? nt : void 0, W.touchscreen && n !== !1) return e || (n === void 0 ? void 0 : "y");
	},
	pointerCapture(e, t, { pointer: { capture: n = !0, buttons: r = 1, keys: i = !0 } = {} }) {
		return this.pointerButtons = r, this.keys = i, !this.pointerLock && this.device === "pointer" && n;
	},
	threshold(e, t, { filterTaps: n = !1, tapsThreshold: r = 3, axis: i = void 0 }) {
		let a = d.toVector(e, n ? r : +!!i);
		return this.filterTaps = n, this.tapsThreshold = r, a;
	},
	swipe({ velocity: e = it, distance: t = at, duration: n = ot } = {}) {
		return {
			velocity: this.transform(d.toVector(e)),
			distance: this.transform(d.toVector(t)),
			duration: n
		};
	},
	delay(e = 0) {
		switch (e) {
			case !0: return rt;
			case !1: return 0;
			default: return e;
		}
	},
	axisThreshold(e) {
		return e ? v(v({}, ct), e) : ct;
	},
	keyboardDisplacement(e = st) {
		return e;
	}
});
process.env.NODE_ENV === "development" && Object.assign(lt, {
	useTouch(e) {
		if (e !== void 0) throw Error("[@use-gesture]: `useTouch` option has been renamed to `pointer.touch`. Use it as in `{ pointer: { touch: true } }`.");
		return NaN;
	},
	experimental_preventWindowScrollY(e) {
		if (e !== void 0) throw Error("[@use-gesture]: `experimental_preventWindowScrollY` option has been renamed to `preventScroll`.");
		return NaN;
	},
	swipeVelocity(e) {
		if (e !== void 0) throw Error("[@use-gesture]: `swipeVelocity` option has been renamed to `swipe.velocity`. Use it as in `{ swipe: { velocity: 0.5 } }`.");
		return NaN;
	},
	swipeDistance(e) {
		if (e !== void 0) throw Error("[@use-gesture]: `swipeDistance` option has been renamed to `swipe.distance`. Use it as in `{ swipe: { distance: 50 } }`.");
		return NaN;
	},
	swipeDuration(e) {
		if (e !== void 0) throw Error("[@use-gesture]: `swipeDuration` option has been renamed to `swipe.duration`. Use it as in `{ swipe: { duration: 250 } }`.");
		return NaN;
	}
});
function ut(e) {
	let [t, n] = e.overflow, [r, i] = e._delta, [a, o] = e._direction;
	(t < 0 && r > 0 && a < 0 || t > 0 && r < 0 && a > 0) && (e._movement[0] = e._movementBound[0]), (n < 0 && i > 0 && o < 0 || n > 0 && i < 0 && o > 0) && (e._movement[1] = e._movementBound[1]);
}
var dt = 30, en = 100, tn = class extends ae {
	constructor(...e) {
		super(...e), g(this, "ingKey", "pinching"), g(this, "aliasKey", "da");
	}
	init() {
		this.state.offset = [1, 0], this.state.lastOffset = [1, 0], this.state._pointerEvents = /* @__PURE__ */ new Map();
	}
	reset() {
		super.reset();
		let e = this.state;
		e._touchIds = [], e.canceled = !1, e.cancel = this.cancel.bind(this), e.turns = 0;
	}
	computeOffset() {
		let { type: e, movement: t, lastOffset: n } = this.state;
		e === "wheel" ? this.state.offset = d.add(t, n) : this.state.offset = [(1 + t[0]) * n[0], t[1] + n[1]];
	}
	computeMovement() {
		let { offset: e, lastOffset: t } = this.state;
		this.state.movement = [e[0] / t[0], e[1] - t[1]];
	}
	axisIntent() {
		let e = this.state, [t, n] = e._movement;
		if (!e.axis) {
			let r = Math.abs(t) * dt - Math.abs(n);
			r < 0 ? e.axis = "angle" : r > 0 && (e.axis = "scale");
		}
	}
	restrictToAxis(e) {
		this.config.lockDirection && (this.state.axis === "scale" ? e[1] = 0 : this.state.axis === "angle" && (e[0] = 0));
	}
	cancel() {
		let e = this.state;
		e.canceled || setTimeout(() => {
			e.canceled = !0, e._active = !1, this.compute(), this.emit();
		}, 0);
	}
	touchStart(e) {
		this.ctrl.setEventIds(e);
		let t = this.state, n = this.ctrl.touchIds;
		if (t._active && t._touchIds.every((e) => n.has(e)) || n.size < 2) return;
		this.start(e), t._touchIds = Array.from(n).slice(0, 2);
		let r = O(e, t._touchIds);
		r && this.pinchStart(e, r);
	}
	pointerStart(e) {
		if (e.buttons != null && e.buttons % 2 != 1) return;
		this.ctrl.setEventIds(e), e.target.setPointerCapture(e.pointerId);
		let t = this.state, n = t._pointerEvents, r = this.ctrl.pointerIds;
		if (t._active && Array.from(n.keys()).every((e) => r.has(e)) || (n.size < 2 && n.set(e.pointerId, e), t._pointerEvents.size < 2)) return;
		this.start(e);
		let i = E(...Array.from(n.values()));
		i && this.pinchStart(e, i);
	}
	pinchStart(e, t) {
		let n = this.state;
		n.origin = t.origin, this.computeValues([t.distance, t.angle]), this.computeInitial(), this.compute(e), this.emit();
	}
	touchMove(e) {
		if (!this.state._active) return;
		let t = O(e, this.state._touchIds);
		t && this.pinchMove(e, t);
	}
	pointerMove(e) {
		let t = this.state._pointerEvents;
		if (t.has(e.pointerId) && t.set(e.pointerId, e), !this.state._active) return;
		let n = E(...Array.from(t.values()));
		n && this.pinchMove(e, n);
	}
	pinchMove(e, t) {
		let n = this.state, r = n._values[1], i = t.angle - r, a = 0;
		Math.abs(i) > 270 && (a += Math.sign(i)), this.computeValues([t.distance, t.angle - 360 * a]), n.origin = t.origin, n.turns = a, n._movement = [n._values[0] / n._initial[0] - 1, n._values[1] - n._initial[1]], this.compute(e), this.emit();
	}
	touchEnd(e) {
		this.ctrl.setEventIds(e), this.state._active && this.state._touchIds.some((e) => !this.ctrl.touchIds.has(e)) && (this.state._active = !1, this.compute(e), this.emit());
	}
	pointerEnd(e) {
		let t = this.state;
		this.ctrl.setEventIds(e);
		try {
			e.target.releasePointerCapture(e.pointerId);
		} catch {}
		t._pointerEvents.has(e.pointerId) && t._pointerEvents.delete(e.pointerId), t._active && t._pointerEvents.size < 2 && (t._active = !1, this.compute(e), this.emit());
	}
	gestureStart(e) {
		e.cancelable && e.preventDefault();
		let t = this.state;
		t._active || (this.start(e), this.computeValues([e.scale, e.rotation]), t.origin = [e.clientX, e.clientY], this.compute(e), this.emit());
	}
	gestureMove(e) {
		if (e.cancelable && e.preventDefault(), !this.state._active) return;
		let t = this.state;
		this.computeValues([e.scale, e.rotation]), t.origin = [e.clientX, e.clientY];
		let n = t._movement;
		t._movement = [e.scale - 1, e.rotation], t._delta = d.sub(t._movement, n), this.compute(e), this.emit();
	}
	gestureEnd(e) {
		this.state._active && (this.state._active = !1, this.compute(e), this.emit());
	}
	wheel(e) {
		let t = this.config.modifierKey;
		t && (Array.isArray(t) ? !t.find((t) => e[t]) : !e[t]) || (this.state._active ? this.wheelChange(e) : this.wheelStart(e), this.timeoutStore.add("wheelEnd", this.wheelEnd.bind(this)));
	}
	wheelStart(e) {
		this.start(e), this.wheelChange(e);
	}
	wheelChange(e) {
		"uv" in e || (e.cancelable && e.preventDefault(), process.env.NODE_ENV === "development" && !e.defaultPrevented && console.warn("[@use-gesture]: To properly support zoom on trackpads, try using the `target` option.\n\nThis message will only appear in development mode."));
		let t = this.state;
		t._delta = [-N(e)[1] / en * t.offset[0], 0], d.addTo(t._movement, t._delta), ut(t), this.state.origin = [e.clientX, e.clientY], this.compute(e), this.emit();
	}
	wheelEnd() {
		this.state._active && (this.state._active = !1, this.compute(), this.emit());
	}
	bind(e) {
		let t = this.config.device;
		t && (e(t, "start", this[t + "Start"].bind(this)), e(t, "change", this[t + "Move"].bind(this)), e(t, "end", this[t + "End"].bind(this)), e(t, "cancel", this[t + "End"].bind(this)), e("lostPointerCapture", "", this[t + "End"].bind(this))), this.config.pinchOnWheel && e("wheel", "", this.wheel.bind(this), { passive: !1 });
	}
}, nn = v(v({}, V), {}, {
	device(e, t, { shared: n, pointer: { touch: r = !1 } = {} }) {
		if (n.target && !W.touch && W.gesture) return "gesture";
		if (W.touch && r) return "touch";
		if (W.touchscreen) {
			if (W.pointer) return "pointer";
			if (W.touch) return "touch";
		}
	},
	bounds(e, t, { scaleBounds: n = {}, angleBounds: r = {} }) {
		let i = (e) => {
			let t = R(F(n, e), {
				min: -1e400,
				max: 1e400
			});
			return [t.min, t.max];
		}, a = (e) => {
			let t = R(F(r, e), {
				min: -1e400,
				max: 1e400
			});
			return [t.min, t.max];
		};
		return typeof n != "function" && typeof r != "function" ? [i(), a()] : (e) => [i(e), a(e)];
	},
	threshold(e, t, n) {
		return this.lockDirection = n.axis === "lock", d.toVector(e, this.lockDirection ? [.1, 3] : 0);
	},
	modifierKey(e) {
		return e === void 0 ? "ctrlKey" : e;
	},
	pinchOnWheel(e = !0) {
		return e;
	}
}), rn = class extends B {
	constructor(...e) {
		super(...e), g(this, "ingKey", "moving");
	}
	move(e) {
		this.config.mouseOnly && e.pointerType !== "mouse" || (this.state._active ? this.moveChange(e) : this.moveStart(e), this.timeoutStore.add("moveEnd", this.moveEnd.bind(this)));
	}
	moveStart(e) {
		this.start(e), this.computeValues(A(e)), this.compute(e), this.computeInitial(), this.emit();
	}
	moveChange(e) {
		if (!this.state._active) return;
		let t = A(e), n = this.state;
		n._delta = d.sub(t, n._values), d.addTo(n._movement, n._delta), this.computeValues(t), this.compute(e), this.emit();
	}
	moveEnd(e) {
		this.state._active && (this.state._active = !1, this.compute(e), this.emit());
	}
	bind(e) {
		e("pointer", "change", this.move.bind(this)), e("pointer", "leave", this.moveEnd.bind(this));
	}
}, an = v(v({}, H), {}, { mouseOnly: (e = !0) => e }), on = class extends B {
	constructor(...e) {
		super(...e), g(this, "ingKey", "scrolling");
	}
	scroll(e) {
		this.state._active || this.start(e), this.scrollChange(e), this.timeoutStore.add("scrollEnd", this.scrollEnd.bind(this));
	}
	scrollChange(e) {
		e.cancelable && e.preventDefault();
		let t = this.state, n = P(e);
		t._delta = d.sub(n, t._values), d.addTo(t._movement, t._delta), this.computeValues(n), this.compute(e), this.emit();
	}
	scrollEnd() {
		this.state._active && (this.state._active = !1, this.compute(), this.emit());
	}
	bind(e) {
		e("scroll", "", this.scroll.bind(this));
	}
}, sn = H, cn = class extends B {
	constructor(...e) {
		super(...e), g(this, "ingKey", "wheeling");
	}
	wheel(e) {
		this.state._active || this.start(e), this.wheelChange(e), this.timeoutStore.add("wheelEnd", this.wheelEnd.bind(this));
	}
	wheelChange(e) {
		let t = this.state;
		t._delta = N(e), d.addTo(t._movement, t._delta), ut(t), this.compute(e), this.emit();
	}
	wheelEnd() {
		this.state._active && (this.state._active = !1, this.compute(), this.emit());
	}
	bind(e) {
		e("wheel", "", this.wheel.bind(this));
	}
}, ln = H, un = class extends B {
	constructor(...e) {
		super(...e), g(this, "ingKey", "hovering");
	}
	enter(e) {
		this.config.mouseOnly && e.pointerType !== "mouse" || (this.start(e), this.computeValues(A(e)), this.compute(e), this.emit());
	}
	leave(e) {
		if (this.config.mouseOnly && e.pointerType !== "mouse") return;
		let t = this.state;
		if (!t._active) return;
		t._active = !1;
		let n = A(e);
		t._movement = t._delta = d.sub(n, t._values), this.computeValues(n), this.compute(e), t.delta = t.movement, this.emit();
	}
	bind(e) {
		e("pointer", "enter", this.enter.bind(this)), e("pointer", "leave", this.leave.bind(this));
	}
}, dn = v(v({}, H), {}, { mouseOnly: (e = !0) => e }), G = /* @__PURE__ */ new Map(), er = /* @__PURE__ */ new Map();
function tr(e) {
	G.set(e.key, e.engine), er.set(e.key, e.resolver);
}
var nr = {
	key: "drag",
	engine: de,
	resolver: lt
}, rr = {
	key: "hover",
	engine: un,
	resolver: dn
}, ir = {
	key: "move",
	engine: rn,
	resolver: an
}, ar = {
	key: "pinch",
	engine: tn,
	resolver: nn
}, or = {
	key: "scroll",
	engine: on,
	resolver: sn
}, sr = {
	key: "wheel",
	engine: cn,
	resolver: ln
};
// node_modules/@use-gesture/core/dist/use-gesture-core.esm.js
function cr(e, t) {
	if (e == null) return {};
	for (var n = {}, r = Object.keys(e), i, a = 0; a < r.length; a++) i = r[a], t.indexOf(i) >= 0 || (n[i] = e[i]);
	return n;
}
function lr(e, t) {
	if (e == null) return {};
	var n = cr(e, t), r, i;
	if (Object.getOwnPropertySymbols) {
		var a = Object.getOwnPropertySymbols(e);
		for (i = 0; i < a.length; i++) r = a[i], t.indexOf(r) >= 0 || Object.prototype.propertyIsEnumerable.call(e, r) && (n[r] = e[r]);
	}
	return n;
}
var ur = {
	target(e) {
		if (e) return () => "current" in e ? e.current : e;
	},
	enabled(e = !0) {
		return e;
	},
	window(e = W.isBrowser ? window : void 0) {
		return e;
	},
	eventOptions({ passive: e = !0, capture: t = !1 } = {}) {
		return {
			passive: e,
			capture: t
		};
	},
	transform(e) {
		return e;
	}
}, dr = [
	"target",
	"eventOptions",
	"window",
	"enabled",
	"transform"
];
function K(e = {}, t) {
	let n = {};
	for (let [r, i] of Object.entries(t)) switch (typeof i) {
		case "function":
			if (process.env.NODE_ENV === "development") {
				let t = i.call(n, e[r], r, e);
				Number.isNaN(t) || (n[r] = t);
			} else n[r] = i.call(n, e[r], r, e);
			break;
		case "object":
			n[r] = K(e[r], i);
			break;
		case "boolean": i && (n[r] = e[r]);
	}
	return n;
}
function ei(e, t, n = {}) {
	let r = e, { target: i, eventOptions: a, window: o, enabled: s, transform: c } = r, l = lr(r, dr);
	if (n.shared = K({
		target: i,
		eventOptions: a,
		window: o,
		enabled: s,
		transform: c
	}, ur), t) {
		let e = er.get(t);
		n[t] = K(v({ shared: n.shared }, l), e);
	} else for (let e in l) {
		let t = er.get(e);
		if (t) n[e] = K(v({ shared: n.shared }, l[e]), t);
		else if (process.env.NODE_ENV === "development" && ![
			"drag",
			"pinch",
			"scroll",
			"wheel",
			"move",
			"hover"
		].includes(e)) {
			if (e === "domTarget") throw Error("[@use-gesture]: `domTarget` option has been renamed to `target`.");
			console.warn(`[@use-gesture]: Unknown config key \`${e}\` was used. Please read the documentation for further information.`);
		}
	}
	return n;
}
var ti = class {
	constructor(e, t) {
		g(this, "_listeners", /* @__PURE__ */ new Set()), this._ctrl = e, this._gestureKey = t;
	}
	add(e, t, n, r, i) {
		let a = this._listeners, o = te(t, n), s = v(v({}, this._gestureKey ? this._ctrl.config[this._gestureKey].eventOptions : {}), i);
		e.addEventListener(o, r, s);
		let c = () => {
			e.removeEventListener(o, r, s), a.delete(c);
		};
		return a.add(c), c;
	}
	clean() {
		this._listeners.forEach((e) => e()), this._listeners.clear();
	}
}, ni = class {
	constructor() {
		g(this, "_timeouts", /* @__PURE__ */ new Map());
	}
	add(e, t, n = 140, ...r) {
		this.remove(e), this._timeouts.set(e, window.setTimeout(t, n, ...r));
	}
	remove(e) {
		let t = this._timeouts.get(e);
		t && window.clearTimeout(t);
	}
	clean() {
		this._timeouts.forEach((e) => void window.clearTimeout(e)), this._timeouts.clear();
	}
}, ri = class {
	constructor(e) {
		g(this, "gestures", /* @__PURE__ */ new Set()), g(this, "_targetEventStore", new ti(this)), g(this, "gestureEventStores", {}), g(this, "gestureTimeoutStores", {}), g(this, "handlers", {}), g(this, "config", {}), g(this, "pointerIds", /* @__PURE__ */ new Set()), g(this, "touchIds", /* @__PURE__ */ new Set()), g(this, "state", { shared: {
			shiftKey: !1,
			metaKey: !1,
			ctrlKey: !1,
			altKey: !1
		} }), ii(this, e);
	}
	setEventIds(e) {
		if (T(e)) return this.touchIds = new Set(D(e)), this.touchIds;
		if ("pointerId" in e) return e.type === "pointerup" || e.type === "pointercancel" ? this.pointerIds.delete(e.pointerId) : e.type === "pointerdown" && this.pointerIds.add(e.pointerId), this.pointerIds;
	}
	applyHandlers(e, t) {
		this.handlers = e, this.nativeHandlers = t;
	}
	applyConfig(e, t) {
		this.config = ei(e, t, this.config);
	}
	clean() {
		this._targetEventStore.clean();
		for (let e of this.gestures) this.gestureEventStores[e].clean(), this.gestureTimeoutStores[e].clean();
	}
	effect() {
		return this.config.shared.target && this.bind(), () => this._targetEventStore.clean();
	}
	bind(...e) {
		let t = this.config.shared, n = {}, r;
		if (!t.target || (r = t.target())) {
			if (t.enabled) {
				for (let t of this.gestures) {
					let i = this.config[t], a = ai(n, i.eventOptions, !!r);
					i.enabled && new (G.get(t))(this, e, t).bind(a);
				}
				let i = ai(n, t.eventOptions, !!r);
				for (let t in this.nativeHandlers) i(t, "", (n) => this.nativeHandlers[t](v(v({}, this.state.shared), {}, {
					event: n,
					args: e
				})), void 0, !0);
			}
			for (let e in n) n[e] = L(...n[e]);
			if (!r) return n;
			for (let e in n) {
				let { device: t, capture: i, passive: a } = ee(e);
				this._targetEventStore.add(r, t, "", n[e], {
					capture: i,
					passive: a
				});
			}
		}
	}
};
function q(e, t) {
	e.gestures.add(t), e.gestureEventStores[t] = new ti(e, t), e.gestureTimeoutStores[t] = new ni();
}
function ii(e, t) {
	t.drag && q(e, "drag"), t.wheel && q(e, "wheel"), t.scroll && q(e, "scroll"), t.move && q(e, "move"), t.pinch && q(e, "pinch"), t.hover && q(e, "hover");
}
var ai = (e, t, n) => (r, i, a, o = {}, s = !1) => {
	let c = o.capture ?? t.capture, l = o.passive ?? t.passive, u = s ? r : C(r, i, c);
	n && l && (u += "Passive"), e[u] = e[u] || [], e[u].push(a);
}, oi = /^on(Drag|Wheel|Scroll|Move|Pinch|Hover)/;
function si(e) {
	let t = {}, n = {}, r = /* @__PURE__ */ new Set();
	for (let i in e) oi.test(i) ? (r.add(RegExp.lastMatch), n[i] = e[i]) : t[i] = e[i];
	return [
		n,
		t,
		r
	];
}
function J(e, t, n, r, i, a) {
	if (!e.has(n)) return;
	if (!G.has(r)) {
		process.env.NODE_ENV === "development" && console.warn(`[@use-gesture]: You've created a custom handler that that uses the \`${r}\` gesture but isn't properly configured.

Please add \`${r}Action\` when creating your handler.`);
		return;
	}
	let o = n + "Start", s = n + "End";
	i[r] = (e) => {
		let r;
		return e.first && o in t && t[o](e), n in t && (r = t[n](e)), e.last && s in t && t[s](e), r;
	}, a[r] = a[r] || {};
}
function ci(e, t) {
	let [n, r, i] = si(e), a = {};
	return J(i, n, "onDrag", "drag", a, t), J(i, n, "onWheel", "wheel", a, t), J(i, n, "onScroll", "scroll", a, t), J(i, n, "onPinch", "pinch", a, t), J(i, n, "onMove", "move", a, t), J(i, n, "onHover", "hover", a, t), {
		handlers: a,
		config: t,
		nativeHandlers: r
	};
}
// node_modules/@use-gesture/react/dist/use-gesture-react.esm.js
function li(t, n = {}, r, i) {
	let a = e.useMemo(() => new ri(t), []);
	if (a.applyHandlers(t, i), a.applyConfig(n, r), e.useEffect(a.effect.bind(a)), e.useEffect(() => a.clean.bind(a), []), n.target === void 0) return a.bind.bind(a);
}
function ui(e, t) {
	return ([
		nr,
		ar,
		or,
		sr,
		ir,
		rr
	].forEach(tr), function(e, t) {
		let { handlers: n, nativeHandlers: r, config: i } = ci(e, t || {});
		return li(n, i, void 0, r);
	})(e, t || {});
}
// lib/components/types.ts
var Y = /* @__PURE__ */ function(e) {
	return e.Minimap = "minimap", e.Viewport = "viewport", e;
}({}), X = t({}), Z = {
	"viewer-main": "_viewer-main_1mddk_1",
	"viewer-main-fill-height": "_viewer-main-fill-height_1mddk_10",
	"viewer-viewport": "_viewer-viewport_1mddk_14",
	"viewer-minimap-content": "_viewer-minimap-content_1mddk_19",
	"viewer-viewport-content": "_viewer-viewport-content_1mddk_20",
	"viewer-minimap": "_viewer-minimap_1mddk_19",
	"viewer-minimap-viewport-area": "_viewer-minimap-viewport-area_1mddk_38",
	"viewer-viewport-center-guide": "_viewer-viewport-center-guide_1mddk_59"
}, di = n(({ viewportContent: e, viewportContentRef: t, viewportRef: n }) => {
	let { crop: r, settings: a } = i(X), o = {
		transform: `scale(${r.zoom}) translate(${r.pan[0] / r.zoom}px, ${r.pan[1] / r.zoom}px)`,
		transition: a.spring.enabled === !0 ? a.spring.transition : "none",
		willChange: "transform"
	};
	return /* @__PURE__ */ u("div", {
		className: Z["viewer-viewport"],
		ref: n,
		children: [a.guides.enabled && /* @__PURE__ */ l("div", { className: Z["viewer-viewport-center-guide"] }), /* @__PURE__ */ l("div", {
			className: Z["viewer-viewport-content"],
			ref: t,
			style: o,
			children: e
		})]
	});
});
di.displayName = "ViewportContent";
// lib/components/Minimap.tsx
var ea = n(({ minimapContent: e, minimapRef: t, minimapVisible: n, minimapSize: r, viewportRef: a }) => {
	let { crop: s, settings: c } = i(X), d = o(() => ({
		width: r.width,
		height: r.height,
		display: n && e ? "block" : "none",
		outline: c.minimap.outlineStyle
	}), [
		r.width,
		r.height,
		n,
		e,
		c.minimap.outlineStyle
	]), f = (() => {
		if (!a.current) return {};
		let e = r.scale;
		return {
			transform: `scale(${1 / Math.max(s.zoom, 1)}) translate(${-s.pan[0] * e}px, ${-s.pan[1] * e}px)`,
			width: `${a.current.offsetWidth * e}px`,
			height: `${a.current.offsetHeight * e}px`,
			outline: c.minimap.viewportAreaOutlineStyle,
			willChange: "transform, width, height"
		};
	})(), p = a.current ? {
		transformOrigin: "0% 0%",
		transform: `scale(${r.scale})`,
		width: `${a.current.offsetWidth}px`,
		height: `${a.current.offsetHeight}px`
	} : {};
	return /* @__PURE__ */ u("div", {
		className: Z["viewer-minimap"],
		ref: t,
		style: d,
		children: [/* @__PURE__ */ l("div", {
			className: Z["viewer-minimap-content"],
			style: p,
			children: e
		}), /* @__PURE__ */ l("div", {
			className: Z["viewer-minimap-viewport-area"],
			style: f
		})]
	});
});
ea.displayName = "Minimap";
// lib/components/useOptimizedCrop.ts
var ta = () => {
	let { crop: e, setCrop: t } = i(X), n = s(e), a = s(null);
	e !== n.current && (n.current = e);
	let o = r((e, r = !1) => {
		n.current = e, r ? t(e) : (a.current && cancelAnimationFrame(a.current), a.current = requestAnimationFrame(() => {
			t(n.current);
		}));
	}, [t]);
	return {
		crop: n.current,
		setCrop: o,
		cropRef: n
	};
}, na = n(({ className: e = "", viewportContent: t, minimapContent: n }) => {
	let { setCrop: d, cropRef: f } = ta(), { settings: p, setZoomIn: m, setZoomOut: h, setResetView: g, setCenterView: _, setToggleMinimap: v } = i(X), y = s(null), b = s(null), x = s(null), S = s(null), C = s(p.minimap.width), w = s(160), [ee, te] = c(p.minimap.enabled), [T, ne] = c({
		width: C.current,
		height: w.current,
		scale: 1
	}), re = (e, t, n) => {
		let r = (n.width - t.width) / 2, i = (n.height - t.height) / 2;
		return n.width < t.width ? e.pan[0] = 0 : n.left > t.left ? e.pan[0] = Math.min(e.pan[0], r) : n.right < t.right && (e.pan[0] = Math.max(e.pan[0], t.width - n.width + r)), n.height < t.height ? e.pan[1] = 0 : n.top > t.top ? e.pan[1] = Math.min(e.pan[1], i) : n.bottom < t.bottom && (e.pan[1] = Math.max(e.pan[1], t.height - n.height + i)), e;
	}, E = r((e, t) => {
		let n = e.width * t.zoom, r = e.height * t.zoom, i = e.left + e.width / 2, a = e.top + e.height / 2, o = i * t.zoom - t.pan[0], s = a * t.zoom - t.pan[1], c = (e.width - n) / 2, l = (e.height - r) / 2, u = o - n / 2, d = s - r / 2, f = c - u, p = l - d;
		return {
			width: n,
			height: r,
			left: f,
			right: f + n,
			top: p,
			bottom: p + r
		};
	}, []), D = r((e) => {
		if (b.current == null || y.current == null) return e;
		let t = O(b.current, y.current), n = {
			...t,
			width: t.width,
			height: t.height,
			left: t.left,
			right: t.right,
			top: t.top,
			bottom: t.bottom
		}, r = E(n, e);
		return re(e, n, r);
	}, []), O = (e, t) => {
		let n = t.getBoundingClientRect(), r = e.getBoundingClientRect();
		return {
			top: r.top - n.top,
			left: r.left - n.left,
			width: e.offsetWidth,
			height: e.offsetHeight,
			bottom: r.top - n.top + e.offsetHeight,
			right: r.left - n.left + e.offsetWidth
		};
	}, k = r(() => {
		if (x.current == null || b.current == null) return;
		let e = x.current.offsetWidth, t = b.current.offsetWidth / b.current.offsetHeight;
		w.current = e / t;
		let n = e / b.current.offsetWidth;
		ne((e) => ({
			...e,
			width: C.current,
			height: w.current,
			scale: n
		}));
		let r = { ...f.current };
		r = D(r), d(r, !0);
	}, [D, d]);
	a(() => {
		if (S.current) {
			let e = S.current.querySelector("img");
			e && (e.complete ? k() : e.onload = k);
			let t = S.current.querySelector("video");
			t && (t.readyState >= 4 ? k() : t.onloadeddata = k);
		}
		return () => {};
	}, [t, k]), a(() => {
		k();
	}, [ee, k]);
	let A = r(() => {
		k();
	}, [k]);
	a(() => {
		window.addEventListener("resize", A);
		let e = null;
		return y.current && (e = new ResizeObserver((e) => {
			for (let t of e) if (t.target === y.current) {
				A();
				break;
			}
		})).observe(y.current), () => {
			window.removeEventListener("resize", A), e && e.disconnect();
		};
	}, [A]);
	let j = r((e) => {
		let t = {
			pan: { ...e.pan },
			zoom: e.zoom
		}, n = D({
			pan: { ...e.pan },
			zoom: e.zoom
		});
		return t.pan[0] = Math.max(t.pan[0], n.pan[0] - p.spring.rubberbandDistance), t.pan[0] = Math.min(t.pan[0], n.pan[0] + p.spring.rubberbandDistance), t.pan[1] = Math.max(t.pan[1], n.pan[1] - p.spring.rubberbandDistance), t.pan[1] = Math.min(t.pan[1], n.pan[1] + p.spring.rubberbandDistance), t;
	}, [p, D]), M = r((e, t, n) => {
		if (!p.zoom.enabled || e.last || !b.current || !y.current) return n || f.current;
		n ?? (n = f.current);
		let r = O(b.current, y.current), i = 0, a = [0, 0];
		if (e.type === "click") i = Number(e.zoomChange) * p.zoom.zoomButtonStep;
		else if (e.type === "pointermove" && e.pinching) {
			let t = e;
			i = t.delta[0], a[0] = t.origin[0] - r.width / 2, a[1] = t.origin[1] - r.height / 2;
		} else if (e.type === "wheel") {
			let t = e, n = e;
			if (t.ctrlKey && t.pinching === !0) {
				var o;
				n.axis === "scale" ? i = n.delta[0] : t.axis === "x" || t.axis;
				let e = (o = b.current) == null ? void 0 : o.getBoundingClientRect();
				e && (a[0] = t.event.clientX - (e.left + e.width / 2), a[1] = t.event.clientY - (e.top + e.height / 2));
			} else if (t.axis === "y" && (!("pinching" in t) || t.pinching === !1)) {
				var s;
				i = -t.delta[1] / 100 * p.zoom.mouseWheelStep;
				let e = (s = b.current) == null ? void 0 : s.getBoundingClientRect();
				e && (a[0] = t.event.clientX - (e.left + e.width / 2), a[1] = t.event.clientY - (e.top + e.height / 2));
			}
		}
		t == Y.Minimap && (a[0] = 0, a[1] = 0);
		let c = Math.min(Math.max(n.zoom + i, p.zoom.min), p.zoom.max), l = c / f.current.zoom, u = [a[0] + (f.current.pan[0] - a[0]) * l, a[1] + (f.current.pan[1] - a[1]) * l], m = {
			...f.current,
			zoom: c,
			pan: u
		};
		return m = D(m), d(m, !1), m;
	}, [
		p,
		d,
		D
	]), N = r((e, t, n) => {
		if (!p.pan.enabled || e.last) return n || f.current;
		n ?? (n = f.current);
		let r = t == Y.Viewport ? 1 : -f.current.zoom / T.scale, i = [n.pan[0] + e.delta[0] * r, n.pan[1] + e.delta[1] * r], a = {
			...f.current,
			pan: i
		};
		return a = p.spring.rubberband ? j(a) : D(a), d(a, !1), a;
	}, [
		p,
		d,
		D,
		j,
		T.scale
	]), P = r(() => {
		let e = { ...f.current };
		e = D(e), d(e, !0);
	}, [d, D]), ie = r(() => {
		M({
			type: "click",
			zoomChange: -1,
			delta: [0, 0],
			last: !1
		}, Y.Minimap, f.current);
	}, [M]), F = r(() => {
		M({
			type: "click",
			zoomChange: 1,
			delta: [0, 0],
			last: !1
		}, Y.Minimap, f.current);
	}, [M]), I = r(() => {
		let e = {
			pan: [0, 0],
			zoom: p.zoom.default
		};
		d(e, !0);
	}, [p, d]), L = r(() => {
		let e = {
			pan: [0, 0],
			zoom: f.current.zoom
		};
		d(e, !0);
	}, [d]), R = r(() => {
		te((e) => !e);
	}, []);
	a(() => (h(() => ie), m(() => F), g(() => I), _(() => L), v(() => R), () => {}), [
		ie,
		h,
		F,
		m,
		I,
		g,
		L,
		_,
		R,
		v
	]), a(() => {
		let e = (e) => {
			let t = e.key.toLowerCase();
			p.resetView.enabled && t === p.resetView.keyboardShortcut && I(), p.centerView.enabled && t === p.centerView.keyboardShortcut && L(), p.minimap.enabled && t === p.minimap.keyboardShortcut && R();
		};
		return window.addEventListener("keydown", e), () => {
			window.removeEventListener("keydown", e);
		};
	}, [
		p,
		I,
		L,
		R
	]);
	let z = o(() => ({
		drag: {
			enabled: p.pan.enabled,
			from: () => f.current.pan,
			preventScroll: !1
		},
		pinch: {
			enabled: p.zoom.enabled,
			preventDefault: !0,
			pinchOnWheel: !0,
			angleBounds: {
				min: 0,
				max: 0
			},
			from: () => [f.current.zoom * .75, 0]
		},
		wheel: {
			enabled: p.zoom.enabled,
			preventDefault: !0,
			from: () => [0, -f.current.zoom * 100]
		},
		eventOptions: { passive: !1 }
	}), [p.pan.enabled, p.zoom.enabled]);
	ui({
		onDrag: (e) => N(e, Y.Viewport, e.memo),
		onDragEnd: P,
		onPinch: (e) => M(e, Y.Viewport, e.memo),
		onPinchEnd: P,
		onWheel: (e) => M(e, Y.Viewport, e.memo),
		onWheelEnd: P
	}, {
		...z,
		target: b
	}), ui({
		onDrag: (e) => N(e, Y.Minimap, e.memo),
		onDragEnd: P,
		onPinch: (e) => M(e, Y.Minimap, e.memo),
		onPinchEnd: P,
		onWheel: (e) => M(e, Y.Minimap, e.memo),
		onWheelEnd: P
	}, {
		...z,
		target: x
	});
	let ae = o(() => [
		e,
		Z["viewer-main"],
		p.fillHeight && Z["viewer-main-fill-height"]
	].filter(Boolean).join(" "), [e, p.fillHeight]);
	return /* @__PURE__ */ u("div", {
		className: ae,
		ref: y,
		children: [/* @__PURE__ */ l(ea, {
			minimapContent: n,
			minimapRef: x,
			minimapVisible: ee,
			minimapSize: T,
			viewportRef: b
		}), /* @__PURE__ */ l(di, {
			viewportContent: t,
			viewportContentRef: S,
			viewportRef: b
		})]
	});
});
na.displayName = "Viewer";
// lib/components/ViewerDefaults.tsx
var Q = {
	pan: { enabled: !0 },
	zoom: {
		enabled: !0,
		default: 1,
		min: 1,
		max: 4,
		mouseWheelStep: .5,
		zoomButtonStep: .5
	},
	resetView: {
		enabled: !0,
		keyboardShortcut: "r"
	},
	centerView: {
		enabled: !1,
		keyboardShortcut: "c"
	},
	minimap: {
		enabled: !0,
		width: "160px",
		keyboardShortcut: "m",
		outlineStyle: "1px solid #ccc",
		viewportAreaOutlineStyle: "2px solid #333"
	},
	spring: {
		enabled: !0,
		rubberband: !0,
		rubberbandDistance: 100,
		transition: "transform 0.1s ease-out"
	},
	guides: { enabled: !1 },
	fillHeight: !0
}, ra = {
	pan: [0, 0],
	zoom: 1
}, $ = (e, t) => {
	let n = { ...e };
	for (let e in t) {
		let r = t[e];
		r !== void 0 && (n[e] = r);
	}
	return n;
}, ia = (e) => ({
	pan: $(Q.pan, e.pan),
	zoom: $(Q.zoom, e.zoom),
	resetView: $(Q.resetView, e.resetView),
	centerView: $(Q.centerView, e.centerView),
	minimap: $(Q.minimap, e.minimap),
	spring: $(Q.spring, e.spring),
	guides: $(Q.guides, e.guides),
	fillHeight: e.fillHeight ?? Q.fillHeight
}), aa = ({ children: e, settings: t = {} }) => {
	let n = o(() => ia(t), [t]), [r, i] = c(ra), [s, u] = c(() => {}), [d, f] = c(() => {}), [p, m] = c(() => {}), [h, g] = c(() => {}), [_, v] = c(() => {});
	return a(() => {
		i({
			pan: ra.pan,
			zoom: n.zoom.default
		});
	}, [n.zoom.default]), /* @__PURE__ */ l(X.Provider, {
		value: {
			crop: r,
			setCrop: i,
			settings: n,
			zoomOut: s,
			setZoomOut: u,
			zoomIn: d,
			setZoomIn: f,
			resetView: p,
			setResetView: m,
			centerView: h,
			setCenterView: g,
			toggleMinimap: _,
			setToggleMinimap: v
		},
		children: e
	});
};
export { na as Viewer, X as ViewerContext, aa as ViewerProvider };
