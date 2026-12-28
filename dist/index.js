import { jsxs as Et, jsx as H } from "react/jsx-runtime";
import _t, { createContext as oe, memo as St, useContext as dt, useMemo as J, useRef as N, useCallback as D, useState as L, useEffect as B } from "react";
import './index.css';function ae(i, t, e) {
  return Math.max(t, Math.min(i, e));
}
const p = {
  toVector(i, t) {
    return i === void 0 && (i = t), Array.isArray(i) ? i : [i, i];
  },
  add(i, t) {
    return [i[0] + t[0], i[1] + t[1]];
  },
  sub(i, t) {
    return [i[0] - t[0], i[1] - t[1]];
  },
  addTo(i, t) {
    i[0] += t[0], i[1] += t[1];
  },
  subTo(i, t) {
    i[0] -= t[0], i[1] -= t[1];
  }
};
function Pt(i, t, e) {
  return t === 0 || Math.abs(t) === 1 / 0 ? Math.pow(i, e * 5) : i * t * e / (t + e * i);
}
function At(i, t, e, n = 0.15) {
  return n === 0 ? ae(i, t, e) : i < t ? -Pt(t - i, e - t, n) + t : i > e ? +Pt(i - e, e - t, n) + e : i;
}
function ce(i, [t, e], [n, s]) {
  const [[r, a], [h, d]] = i;
  return [At(t, r, a, n), At(e, h, d, s)];
}
function ue(i, t) {
  if (typeof i != "object" || i === null) return i;
  var e = i[Symbol.toPrimitive];
  if (e !== void 0) {
    var n = e.call(i, t);
    if (typeof n != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(i);
}
function le(i) {
  var t = ue(i, "string");
  return typeof t == "symbol" ? t : String(t);
}
function b(i, t, e) {
  return t = le(t), t in i ? Object.defineProperty(i, t, {
    value: e,
    enumerable: !0,
    configurable: !0,
    writable: !0
  }) : i[t] = e, i;
}
function Vt(i, t) {
  var e = Object.keys(i);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(i);
    t && (n = n.filter(function(s) {
      return Object.getOwnPropertyDescriptor(i, s).enumerable;
    })), e.push.apply(e, n);
  }
  return e;
}
function g(i) {
  for (var t = 1; t < arguments.length; t++) {
    var e = arguments[t] != null ? arguments[t] : {};
    t % 2 ? Vt(Object(e), !0).forEach(function(n) {
      b(i, n, e[n]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(i, Object.getOwnPropertyDescriptors(e)) : Vt(Object(e)).forEach(function(n) {
      Object.defineProperty(i, n, Object.getOwnPropertyDescriptor(e, n));
    });
  }
  return i;
}
const Bt = {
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
function zt(i) {
  return i ? i[0].toUpperCase() + i.slice(1) : "";
}
const he = ["enter", "leave"];
function fe(i = !1, t) {
  return i && !he.includes(t);
}
function de(i, t = "", e = !1) {
  const n = Bt[i], s = n && n[t] || t;
  return "on" + zt(i) + zt(s) + (fe(e, s) ? "Capture" : "");
}
const pe = ["gotpointercapture", "lostpointercapture"];
function me(i) {
  let t = i.substring(2).toLowerCase();
  const e = !!~t.indexOf("passive");
  e && (t = t.replace("passive", ""));
  const n = pe.includes(t) ? "capturecapture" : "capture", s = !!~t.indexOf(n);
  return s && (t = t.replace("capture", "")), {
    device: t,
    capture: s,
    passive: e
  };
}
function ge(i, t = "") {
  const e = Bt[i], n = e && e[t] || t;
  return i + n;
}
function pt(i) {
  return "touches" in i;
}
function jt(i) {
  return pt(i) ? "touch" : "pointerType" in i ? i.pointerType : "mouse";
}
function ve(i) {
  return Array.from(i.touches).filter((t) => {
    var e, n;
    return t.target === i.currentTarget || ((e = i.currentTarget) === null || e === void 0 || (n = e.contains) === null || n === void 0 ? void 0 : n.call(e, t.target));
  });
}
function _e(i) {
  return i.type === "touchend" || i.type === "touchcancel" ? i.changedTouches : i.targetTouches;
}
function Zt(i) {
  return pt(i) ? _e(i)[0] : i;
}
function bt(i, t) {
  try {
    const e = t.clientX - i.clientX, n = t.clientY - i.clientY, s = (t.clientX + i.clientX) / 2, r = (t.clientY + i.clientY) / 2, a = Math.hypot(e, n);
    return {
      angle: -(Math.atan2(e, n) * 180) / Math.PI,
      distance: a,
      origin: [s, r]
    };
  } catch {
  }
  return null;
}
function we(i) {
  return ve(i).map((t) => t.identifier);
}
function Nt(i, t) {
  const [e, n] = Array.from(i.touches).filter((s) => t.includes(s.identifier));
  return bt(e, n);
}
function wt(i) {
  const t = Zt(i);
  return pt(i) ? t.identifier : t.pointerId;
}
function j(i) {
  const t = Zt(i);
  return [t.clientX, t.clientY];
}
const Lt = 40, Rt = 800;
function Ft(i) {
  let {
    deltaX: t,
    deltaY: e,
    deltaMode: n
  } = i;
  return n === 1 ? (t *= Lt, e *= Lt) : n === 2 && (t *= Rt, e *= Rt), [t, e];
}
function be(i) {
  var t, e;
  const {
    scrollX: n,
    scrollY: s,
    scrollLeft: r,
    scrollTop: a
  } = i.currentTarget;
  return [(t = n ?? r) !== null && t !== void 0 ? t : 0, (e = s ?? a) !== null && e !== void 0 ? e : 0];
}
function ye(i) {
  const t = {};
  if ("buttons" in i && (t.buttons = i.buttons), "shiftKey" in i) {
    const {
      shiftKey: e,
      altKey: n,
      metaKey: s,
      ctrlKey: r
    } = i;
    Object.assign(t, {
      shiftKey: e,
      altKey: n,
      metaKey: s,
      ctrlKey: r
    });
  }
  return t;
}
function ft(i, ...t) {
  return typeof i == "function" ? i(...t) : i;
}
function Ee() {
}
function Se(...i) {
  return i.length === 0 ? Ee : i.length === 1 ? i[0] : function() {
    let t;
    for (const e of i)
      t = e.apply(this, arguments) || t;
    return t;
  };
}
function Kt(i, t) {
  return Object.assign({}, t, i || {});
}
const ke = 32;
class qt {
  constructor(t, e, n) {
    this.ctrl = t, this.args = e, this.key = n, this.state || (this.state = {}, this.computeValues([0, 0]), this.computeInitial(), this.init && this.init(), this.reset());
  }
  get state() {
    return this.ctrl.state[this.key];
  }
  set state(t) {
    this.ctrl.state[this.key] = t;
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
    const {
      state: t,
      shared: e,
      ingKey: n,
      args: s
    } = this;
    e[n] = t._active = t.active = t._blocked = t._force = !1, t._step = [!1, !1], t.intentional = !1, t._movement = [0, 0], t._distance = [0, 0], t._direction = [0, 0], t._delta = [0, 0], t._bounds = [[-1 / 0, 1 / 0], [-1 / 0, 1 / 0]], t.args = s, t.axis = void 0, t.memo = void 0, t.elapsedTime = t.timeDelta = 0, t.direction = [0, 0], t.distance = [0, 0], t.overflow = [0, 0], t._movementBound = [!1, !1], t.velocity = [0, 0], t.movement = [0, 0], t.delta = [0, 0], t.timeStamp = 0;
  }
  start(t) {
    const e = this.state, n = this.config;
    e._active || (this.reset(), this.computeInitial(), e._active = !0, e.target = t.target, e.currentTarget = t.currentTarget, e.lastOffset = n.from ? ft(n.from, e) : e.offset, e.offset = e.lastOffset, e.startTime = e.timeStamp = t.timeStamp);
  }
  computeValues(t) {
    const e = this.state;
    e._values = t, e.values = this.config.transform(t);
  }
  computeInitial() {
    const t = this.state;
    t._initial = t._values, t.initial = t.values;
  }
  compute(t) {
    const {
      state: e,
      config: n,
      shared: s
    } = this;
    e.args = this.args;
    let r = 0;
    if (t && (e.event = t, n.preventDefault && t.cancelable && e.event.preventDefault(), e.type = t.type, s.touches = this.ctrl.pointerIds.size || this.ctrl.touchIds.size, s.locked = !!document.pointerLockElement, Object.assign(s, ye(t)), s.down = s.pressed = s.buttons % 2 === 1 || s.touches > 0, r = t.timeStamp - e.timeStamp, e.timeStamp = t.timeStamp, e.elapsedTime = e.timeStamp - e.startTime), e._active) {
      const P = e._delta.map(Math.abs);
      p.addTo(e._distance, P);
    }
    this.axisIntent && this.axisIntent(t);
    const [a, h] = e._movement, [d, f] = n.threshold, {
      _step: u,
      values: E
    } = e;
    if (n.hasCustomTransform ? (u[0] === !1 && (u[0] = Math.abs(a) >= d && E[0]), u[1] === !1 && (u[1] = Math.abs(h) >= f && E[1])) : (u[0] === !1 && (u[0] = Math.abs(a) >= d && Math.sign(a) * d), u[1] === !1 && (u[1] = Math.abs(h) >= f && Math.sign(h) * f)), e.intentional = u[0] !== !1 || u[1] !== !1, !e.intentional) return;
    const y = [0, 0];
    if (n.hasCustomTransform) {
      const [P, gt] = E;
      y[0] = u[0] !== !1 ? P - u[0] : 0, y[1] = u[1] !== !1 ? gt - u[1] : 0;
    } else
      y[0] = u[0] !== !1 ? a - u[0] : 0, y[1] = u[1] !== !1 ? h - u[1] : 0;
    this.restrictToAxis && !e._blocked && this.restrictToAxis(y);
    const S = e.offset, _ = e._active && !e._blocked || e.active;
    _ && (e.first = e._active && !e.active, e.last = !e._active && e.active, e.active = s[this.ingKey] = e._active, t && (e.first && ("bounds" in n && (e._bounds = ft(n.bounds, e)), this.setup && this.setup()), e.movement = y, this.computeOffset()));
    const [O, M] = e.offset, [[U, Z], [it, mt]] = e._bounds;
    e.overflow = [O < U ? -1 : O > Z ? 1 : 0, M < it ? -1 : M > mt ? 1 : 0], e._movementBound[0] = e.overflow[0] ? e._movementBound[0] === !1 ? e._movement[0] : e._movementBound[0] : !1, e._movementBound[1] = e.overflow[1] ? e._movementBound[1] === !1 ? e._movement[1] : e._movementBound[1] : !1;
    const F = e._active ? n.rubberband || [0, 0] : [0, 0];
    if (e.offset = ce(e._bounds, e.offset, F), e.delta = p.sub(e.offset, S), this.computeMovement(), _ && (!e.last || r > ke)) {
      e.delta = p.sub(e.offset, S);
      const P = e.delta.map(Math.abs);
      p.addTo(e.distance, P), e.direction = e.delta.map(Math.sign), e._direction = e._delta.map(Math.sign), !e.first && r > 0 && (e.velocity = [P[0] / r, P[1] / r], e.timeDelta = r);
    }
  }
  emit() {
    const t = this.state, e = this.shared, n = this.config;
    if (t._active || this.clean(), (t._blocked || !t.intentional) && !t._force && !n.triggerAllEvents) return;
    const s = this.handler(g(g(g({}, e), t), {}, {
      [this.aliasKey]: t.values
    }));
    s !== void 0 && (t.memo = s);
  }
  clean() {
    this.eventStore.clean(), this.timeoutStore.clean();
  }
}
function De([i, t], e) {
  const n = Math.abs(i), s = Math.abs(t);
  if (n > s && n > e)
    return "x";
  if (s > n && s > e)
    return "y";
}
class Q extends qt {
  constructor(...t) {
    super(...t), b(this, "aliasKey", "xy");
  }
  reset() {
    super.reset(), this.state.axis = void 0;
  }
  init() {
    this.state.offset = [0, 0], this.state.lastOffset = [0, 0];
  }
  computeOffset() {
    this.state.offset = p.add(this.state.lastOffset, this.state.movement);
  }
  computeMovement() {
    this.state.movement = p.sub(this.state.offset, this.state.lastOffset);
  }
  axisIntent(t) {
    const e = this.state, n = this.config;
    if (!e.axis && t) {
      const s = typeof n.axisThreshold == "object" ? n.axisThreshold[jt(t)] : n.axisThreshold;
      e.axis = De(e._movement, s);
    }
    e._blocked = (n.lockDirection || !!n.axis) && !e.axis || !!n.axis && n.axis !== e.axis;
  }
  restrictToAxis(t) {
    if (this.config.axis || this.config.lockDirection)
      switch (this.state.axis) {
        case "x":
          t[1] = 0;
          break;
        case "y":
          t[0] = 0;
          break;
      }
  }
}
const Ht = (i) => i, Wt = 0.15, kt = {
  enabled(i = !0) {
    return i;
  },
  eventOptions(i, t, e) {
    return g(g({}, e.shared.eventOptions), i);
  },
  preventDefault(i = !1) {
    return i;
  },
  triggerAllEvents(i = !1) {
    return i;
  },
  rubberband(i = 0) {
    switch (i) {
      case !0:
        return [Wt, Wt];
      case !1:
        return [0, 0];
      default:
        return p.toVector(i);
    }
  },
  from(i) {
    if (typeof i == "function") return i;
    if (i != null) return p.toVector(i);
  },
  transform(i, t, e) {
    const n = i || e.shared.transform;
    if (this.hasCustomTransform = !!n, process.env.NODE_ENV === "development") {
      const s = n || Ht;
      return (r) => {
        const a = s(r);
        return (!isFinite(a[0]) || !isFinite(a[1])) && console.warn(`[@use-gesture]: config.transform() must produce a valid result, but it was: [${a[0]},${[1]}]`), a;
      };
    }
    return n || Ht;
  },
  threshold(i) {
    return p.toVector(i, 0);
  }
};
process.env.NODE_ENV === "development" && Object.assign(kt, {
  domTarget(i) {
    if (i !== void 0)
      throw Error("[@use-gesture]: `domTarget` option has been renamed to `target`.");
    return NaN;
  },
  lockDirection(i) {
    if (i !== void 0)
      throw Error("[@use-gesture]: `lockDirection` option has been merged with `axis`. Use it as in `{ axis: 'lock' }`");
    return NaN;
  },
  initial(i) {
    if (i !== void 0)
      throw Error("[@use-gesture]: `initial` option has been renamed to `from`.");
    return NaN;
  }
});
const xe = 0, W = g(g({}, kt), {}, {
  axis(i, t, {
    axis: e
  }) {
    if (this.lockDirection = e === "lock", !this.lockDirection) return e;
  },
  axisThreshold(i = xe) {
    return i;
  },
  bounds(i = {}) {
    if (typeof i == "function")
      return (r) => W.bounds(i(r));
    if ("current" in i)
      return () => i.current;
    if (typeof HTMLElement == "function" && i instanceof HTMLElement)
      return i;
    const {
      left: t = -1 / 0,
      right: e = 1 / 0,
      top: n = -1 / 0,
      bottom: s = 1 / 0
    } = i;
    return [[t, e], [n, s]];
  }
}), Ut = {
  ArrowRight: (i, t = 1) => [i * t, 0],
  ArrowLeft: (i, t = 1) => [-1 * i * t, 0],
  ArrowUp: (i, t = 1) => [0, -1 * i * t],
  ArrowDown: (i, t = 1) => [0, i * t]
};
class Ie extends Q {
  constructor(...t) {
    super(...t), b(this, "ingKey", "dragging");
  }
  reset() {
    super.reset();
    const t = this.state;
    t._pointerId = void 0, t._pointerActive = !1, t._keyboardActive = !1, t._preventScroll = !1, t._delayed = !1, t.swipe = [0, 0], t.tap = !1, t.canceled = !1, t.cancel = this.cancel.bind(this);
  }
  setup() {
    const t = this.state;
    if (t._bounds instanceof HTMLElement) {
      const e = t._bounds.getBoundingClientRect(), n = t.currentTarget.getBoundingClientRect(), s = {
        left: e.left - n.left + t.offset[0],
        right: e.right - n.right + t.offset[0],
        top: e.top - n.top + t.offset[1],
        bottom: e.bottom - n.bottom + t.offset[1]
      };
      t._bounds = W.bounds(s);
    }
  }
  cancel() {
    const t = this.state;
    t.canceled || (t.canceled = !0, t._active = !1, setTimeout(() => {
      this.compute(), this.emit();
    }, 0));
  }
  setActive() {
    this.state._active = this.state._pointerActive || this.state._keyboardActive;
  }
  clean() {
    this.pointerClean(), this.state._pointerActive = !1, this.state._keyboardActive = !1, super.clean();
  }
  pointerDown(t) {
    const e = this.config, n = this.state;
    if (t.buttons != null && (Array.isArray(e.pointerButtons) ? !e.pointerButtons.includes(t.buttons) : e.pointerButtons !== -1 && e.pointerButtons !== t.buttons)) return;
    const s = this.ctrl.setEventIds(t);
    e.pointerCapture && t.target.setPointerCapture(t.pointerId), !(s && s.size > 1 && n._pointerActive) && (this.start(t), this.setupPointer(t), n._pointerId = wt(t), n._pointerActive = !0, this.computeValues(j(t)), this.computeInitial(), e.preventScrollAxis && jt(t) !== "mouse" ? (n._active = !1, this.setupScrollPrevention(t)) : e.delay > 0 ? (this.setupDelayTrigger(t), e.triggerAllEvents && (this.compute(t), this.emit())) : this.startPointerDrag(t));
  }
  startPointerDrag(t) {
    const e = this.state;
    e._active = !0, e._preventScroll = !0, e._delayed = !1, this.compute(t), this.emit();
  }
  pointerMove(t) {
    const e = this.state, n = this.config;
    if (!e._pointerActive) return;
    const s = wt(t);
    if (e._pointerId !== void 0 && s !== e._pointerId) return;
    const r = j(t);
    if (document.pointerLockElement === t.target ? e._delta = [t.movementX, t.movementY] : (e._delta = p.sub(r, e._values), this.computeValues(r)), p.addTo(e._movement, e._delta), this.compute(t), e._delayed && e.intentional) {
      this.timeoutStore.remove("dragDelay"), e.active = !1, this.startPointerDrag(t);
      return;
    }
    if (n.preventScrollAxis && !e._preventScroll)
      if (e.axis)
        if (e.axis === n.preventScrollAxis || n.preventScrollAxis === "xy") {
          e._active = !1, this.clean();
          return;
        } else {
          this.timeoutStore.remove("startPointerDrag"), this.startPointerDrag(t);
          return;
        }
      else
        return;
    this.emit();
  }
  pointerUp(t) {
    this.ctrl.setEventIds(t);
    try {
      this.config.pointerCapture && t.target.hasPointerCapture(t.pointerId) && t.target.releasePointerCapture(t.pointerId);
    } catch {
      process.env.NODE_ENV === "development" && console.warn("[@use-gesture]: If you see this message, it's likely that you're using an outdated version of `@react-three/fiber`. \n\nPlease upgrade to the latest version.");
    }
    const e = this.state, n = this.config;
    if (!e._active || !e._pointerActive) return;
    const s = wt(t);
    if (e._pointerId !== void 0 && s !== e._pointerId) return;
    this.state._pointerActive = !1, this.setActive(), this.compute(t);
    const [r, a] = e._distance;
    if (e.tap = r <= n.tapsThreshold && a <= n.tapsThreshold, e.tap && n.filterTaps)
      e._force = !0;
    else {
      const [h, d] = e._delta, [f, u] = e._movement, [E, y] = n.swipe.velocity, [S, _] = n.swipe.distance, O = n.swipe.duration;
      if (e.elapsedTime < O) {
        const M = Math.abs(h / e.timeDelta), U = Math.abs(d / e.timeDelta);
        M > E && Math.abs(f) > S && (e.swipe[0] = Math.sign(h)), U > y && Math.abs(u) > _ && (e.swipe[1] = Math.sign(d));
      }
    }
    this.emit();
  }
  pointerClick(t) {
    !this.state.tap && t.detail > 0 && (t.preventDefault(), t.stopPropagation());
  }
  setupPointer(t) {
    const e = this.config, n = e.device;
    if (process.env.NODE_ENV === "development")
      try {
        if (n === "pointer" && e.preventScrollDelay === void 0) {
          const s = "uv" in t ? t.sourceEvent.currentTarget : t.currentTarget;
          window.getComputedStyle(s).touchAction === "auto" && console.warn("[@use-gesture]: The drag target has its `touch-action` style property set to `auto`. It is recommended to add `touch-action: 'none'` so that the drag gesture behaves correctly on touch-enabled devices. For more information read this: https://use-gesture.netlify.app/docs/extras/#touch-action.\n\nThis message will only show in development mode. It won't appear in production. If this is intended, you can ignore it.", s);
        }
      } catch {
      }
    e.pointerLock && t.currentTarget.requestPointerLock(), e.pointerCapture || (this.eventStore.add(this.sharedConfig.window, n, "change", this.pointerMove.bind(this)), this.eventStore.add(this.sharedConfig.window, n, "end", this.pointerUp.bind(this)), this.eventStore.add(this.sharedConfig.window, n, "cancel", this.pointerUp.bind(this)));
  }
  pointerClean() {
    this.config.pointerLock && document.pointerLockElement === this.state.currentTarget && document.exitPointerLock();
  }
  preventScroll(t) {
    this.state._preventScroll && t.cancelable && t.preventDefault();
  }
  setupScrollPrevention(t) {
    this.state._preventScroll = !1, Te(t);
    const e = this.eventStore.add(this.sharedConfig.window, "touch", "change", this.preventScroll.bind(this), {
      passive: !1
    });
    this.eventStore.add(this.sharedConfig.window, "touch", "end", e), this.eventStore.add(this.sharedConfig.window, "touch", "cancel", e), this.timeoutStore.add("startPointerDrag", this.startPointerDrag.bind(this), this.config.preventScrollDelay, t);
  }
  setupDelayTrigger(t) {
    this.state._delayed = !0, this.timeoutStore.add("dragDelay", () => {
      this.state._step = [0, 0], this.startPointerDrag(t);
    }, this.config.delay);
  }
  keyDown(t) {
    const e = Ut[t.key];
    if (e) {
      const n = this.state, s = t.shiftKey ? 10 : t.altKey ? 0.1 : 1;
      this.start(t), n._delta = e(this.config.keyboardDisplacement, s), n._keyboardActive = !0, p.addTo(n._movement, n._delta), this.compute(t), this.emit();
    }
  }
  keyUp(t) {
    t.key in Ut && (this.state._keyboardActive = !1, this.setActive(), this.compute(t), this.emit());
  }
  bind(t) {
    const e = this.config.device;
    t(e, "start", this.pointerDown.bind(this)), this.config.pointerCapture && (t(e, "change", this.pointerMove.bind(this)), t(e, "end", this.pointerUp.bind(this)), t(e, "cancel", this.pointerUp.bind(this)), t("lostPointerCapture", "", this.pointerUp.bind(this))), this.config.keys && (t("key", "down", this.keyDown.bind(this)), t("key", "up", this.keyUp.bind(this))), this.config.filterTaps && t("click", "", this.pointerClick.bind(this), {
      capture: !0,
      passive: !1
    });
  }
}
function Te(i) {
  "persist" in i && typeof i.persist == "function" && i.persist();
}
const tt = typeof window < "u" && window.document && window.document.createElement;
function Jt() {
  return tt && "ontouchstart" in window;
}
function Ce() {
  return Jt() || tt && window.navigator.maxTouchPoints > 1;
}
function Oe() {
  return tt && "onpointerdown" in window;
}
function Me() {
  return tt && "exitPointerLock" in window.document;
}
function Pe() {
  try {
    return "constructor" in GestureEvent;
  } catch {
    return !1;
  }
}
const x = {
  isBrowser: tt,
  gesture: Pe(),
  touch: Jt(),
  touchscreen: Ce(),
  pointer: Oe(),
  pointerLock: Me()
}, Ae = 250, Ve = 180, ze = 0.5, Ne = 50, Le = 250, Re = 10, Yt = {
  mouse: 0,
  touch: 0,
  pen: 8
}, Qt = g(g({}, W), {}, {
  device(i, t, {
    pointer: {
      touch: e = !1,
      lock: n = !1,
      mouse: s = !1
    } = {}
  }) {
    return this.pointerLock = n && x.pointerLock, x.touch && e ? "touch" : this.pointerLock ? "mouse" : x.pointer && !s ? "pointer" : x.touch ? "touch" : "mouse";
  },
  preventScrollAxis(i, t, {
    preventScroll: e
  }) {
    if (this.preventScrollDelay = typeof e == "number" ? e : e || e === void 0 && i ? Ae : void 0, !(!x.touchscreen || e === !1))
      return i || (e !== void 0 ? "y" : void 0);
  },
  pointerCapture(i, t, {
    pointer: {
      capture: e = !0,
      buttons: n = 1,
      keys: s = !0
    } = {}
  }) {
    return this.pointerButtons = n, this.keys = s, !this.pointerLock && this.device === "pointer" && e;
  },
  threshold(i, t, {
    filterTaps: e = !1,
    tapsThreshold: n = 3,
    axis: s = void 0
  }) {
    const r = p.toVector(i, e ? n : s ? 1 : 0);
    return this.filterTaps = e, this.tapsThreshold = n, r;
  },
  swipe({
    velocity: i = ze,
    distance: t = Ne,
    duration: e = Le
  } = {}) {
    return {
      velocity: this.transform(p.toVector(i)),
      distance: this.transform(p.toVector(t)),
      duration: e
    };
  },
  delay(i = 0) {
    switch (i) {
      case !0:
        return Ve;
      case !1:
        return 0;
      default:
        return i;
    }
  },
  axisThreshold(i) {
    return i ? g(g({}, Yt), i) : Yt;
  },
  keyboardDisplacement(i = Re) {
    return i;
  }
});
process.env.NODE_ENV === "development" && Object.assign(Qt, {
  useTouch(i) {
    if (i !== void 0)
      throw Error("[@use-gesture]: `useTouch` option has been renamed to `pointer.touch`. Use it as in `{ pointer: { touch: true } }`.");
    return NaN;
  },
  experimental_preventWindowScrollY(i) {
    if (i !== void 0)
      throw Error("[@use-gesture]: `experimental_preventWindowScrollY` option has been renamed to `preventScroll`.");
    return NaN;
  },
  swipeVelocity(i) {
    if (i !== void 0)
      throw Error("[@use-gesture]: `swipeVelocity` option has been renamed to `swipe.velocity`. Use it as in `{ swipe: { velocity: 0.5 } }`.");
    return NaN;
  },
  swipeDistance(i) {
    if (i !== void 0)
      throw Error("[@use-gesture]: `swipeDistance` option has been renamed to `swipe.distance`. Use it as in `{ swipe: { distance: 50 } }`.");
    return NaN;
  },
  swipeDuration(i) {
    if (i !== void 0)
      throw Error("[@use-gesture]: `swipeDuration` option has been renamed to `swipe.duration`. Use it as in `{ swipe: { duration: 250 } }`.");
    return NaN;
  }
});
function te(i) {
  const [t, e] = i.overflow, [n, s] = i._delta, [r, a] = i._direction;
  (t < 0 && n > 0 && r < 0 || t > 0 && n < 0 && r > 0) && (i._movement[0] = i._movementBound[0]), (e < 0 && s > 0 && a < 0 || e > 0 && s < 0 && a > 0) && (i._movement[1] = i._movementBound[1]);
}
const Ke = 30, He = 100;
class We extends qt {
  constructor(...t) {
    super(...t), b(this, "ingKey", "pinching"), b(this, "aliasKey", "da");
  }
  init() {
    this.state.offset = [1, 0], this.state.lastOffset = [1, 0], this.state._pointerEvents = /* @__PURE__ */ new Map();
  }
  reset() {
    super.reset();
    const t = this.state;
    t._touchIds = [], t.canceled = !1, t.cancel = this.cancel.bind(this), t.turns = 0;
  }
  computeOffset() {
    const {
      type: t,
      movement: e,
      lastOffset: n
    } = this.state;
    t === "wheel" ? this.state.offset = p.add(e, n) : this.state.offset = [(1 + e[0]) * n[0], e[1] + n[1]];
  }
  computeMovement() {
    const {
      offset: t,
      lastOffset: e
    } = this.state;
    this.state.movement = [t[0] / e[0], t[1] - e[1]];
  }
  axisIntent() {
    const t = this.state, [e, n] = t._movement;
    if (!t.axis) {
      const s = Math.abs(e) * Ke - Math.abs(n);
      s < 0 ? t.axis = "angle" : s > 0 && (t.axis = "scale");
    }
  }
  restrictToAxis(t) {
    this.config.lockDirection && (this.state.axis === "scale" ? t[1] = 0 : this.state.axis === "angle" && (t[0] = 0));
  }
  cancel() {
    const t = this.state;
    t.canceled || setTimeout(() => {
      t.canceled = !0, t._active = !1, this.compute(), this.emit();
    }, 0);
  }
  touchStart(t) {
    this.ctrl.setEventIds(t);
    const e = this.state, n = this.ctrl.touchIds;
    if (e._active && e._touchIds.every((r) => n.has(r)) || n.size < 2) return;
    this.start(t), e._touchIds = Array.from(n).slice(0, 2);
    const s = Nt(t, e._touchIds);
    s && this.pinchStart(t, s);
  }
  pointerStart(t) {
    if (t.buttons != null && t.buttons % 2 !== 1) return;
    this.ctrl.setEventIds(t), t.target.setPointerCapture(t.pointerId);
    const e = this.state, n = e._pointerEvents, s = this.ctrl.pointerIds;
    if (e._active && Array.from(n.keys()).every((a) => s.has(a)) || (n.size < 2 && n.set(t.pointerId, t), e._pointerEvents.size < 2)) return;
    this.start(t);
    const r = bt(...Array.from(n.values()));
    r && this.pinchStart(t, r);
  }
  pinchStart(t, e) {
    const n = this.state;
    n.origin = e.origin, this.computeValues([e.distance, e.angle]), this.computeInitial(), this.compute(t), this.emit();
  }
  touchMove(t) {
    if (!this.state._active) return;
    const e = Nt(t, this.state._touchIds);
    e && this.pinchMove(t, e);
  }
  pointerMove(t) {
    const e = this.state._pointerEvents;
    if (e.has(t.pointerId) && e.set(t.pointerId, t), !this.state._active) return;
    const n = bt(...Array.from(e.values()));
    n && this.pinchMove(t, n);
  }
  pinchMove(t, e) {
    const n = this.state, s = n._values[1], r = e.angle - s;
    let a = 0;
    Math.abs(r) > 270 && (a += Math.sign(r)), this.computeValues([e.distance, e.angle - 360 * a]), n.origin = e.origin, n.turns = a, n._movement = [n._values[0] / n._initial[0] - 1, n._values[1] - n._initial[1]], this.compute(t), this.emit();
  }
  touchEnd(t) {
    this.ctrl.setEventIds(t), this.state._active && this.state._touchIds.some((e) => !this.ctrl.touchIds.has(e)) && (this.state._active = !1, this.compute(t), this.emit());
  }
  pointerEnd(t) {
    const e = this.state;
    this.ctrl.setEventIds(t);
    try {
      t.target.releasePointerCapture(t.pointerId);
    } catch {
    }
    e._pointerEvents.has(t.pointerId) && e._pointerEvents.delete(t.pointerId), e._active && e._pointerEvents.size < 2 && (e._active = !1, this.compute(t), this.emit());
  }
  gestureStart(t) {
    t.cancelable && t.preventDefault();
    const e = this.state;
    e._active || (this.start(t), this.computeValues([t.scale, t.rotation]), e.origin = [t.clientX, t.clientY], this.compute(t), this.emit());
  }
  gestureMove(t) {
    if (t.cancelable && t.preventDefault(), !this.state._active) return;
    const e = this.state;
    this.computeValues([t.scale, t.rotation]), e.origin = [t.clientX, t.clientY];
    const n = e._movement;
    e._movement = [t.scale - 1, t.rotation], e._delta = p.sub(e._movement, n), this.compute(t), this.emit();
  }
  gestureEnd(t) {
    this.state._active && (this.state._active = !1, this.compute(t), this.emit());
  }
  wheel(t) {
    const e = this.config.modifierKey;
    e && (Array.isArray(e) ? !e.find((n) => t[n]) : !t[e]) || (this.state._active ? this.wheelChange(t) : this.wheelStart(t), this.timeoutStore.add("wheelEnd", this.wheelEnd.bind(this)));
  }
  wheelStart(t) {
    this.start(t), this.wheelChange(t);
  }
  wheelChange(t) {
    "uv" in t || (t.cancelable && t.preventDefault(), process.env.NODE_ENV === "development" && !t.defaultPrevented && console.warn("[@use-gesture]: To properly support zoom on trackpads, try using the `target` option.\n\nThis message will only appear in development mode."));
    const n = this.state;
    n._delta = [-Ft(t)[1] / He * n.offset[0], 0], p.addTo(n._movement, n._delta), te(n), this.state.origin = [t.clientX, t.clientY], this.compute(t), this.emit();
  }
  wheelEnd() {
    this.state._active && (this.state._active = !1, this.compute(), this.emit());
  }
  bind(t) {
    const e = this.config.device;
    e && (t(e, "start", this[e + "Start"].bind(this)), t(e, "change", this[e + "Move"].bind(this)), t(e, "end", this[e + "End"].bind(this)), t(e, "cancel", this[e + "End"].bind(this)), t("lostPointerCapture", "", this[e + "End"].bind(this))), this.config.pinchOnWheel && t("wheel", "", this.wheel.bind(this), {
      passive: !1
    });
  }
}
const Ue = g(g({}, kt), {}, {
  device(i, t, {
    shared: e,
    pointer: {
      touch: n = !1
    } = {}
  }) {
    if (e.target && !x.touch && x.gesture) return "gesture";
    if (x.touch && n) return "touch";
    if (x.touchscreen) {
      if (x.pointer) return "pointer";
      if (x.touch) return "touch";
    }
  },
  bounds(i, t, {
    scaleBounds: e = {},
    angleBounds: n = {}
  }) {
    const s = (a) => {
      const h = Kt(ft(e, a), {
        min: -1 / 0,
        max: 1 / 0
      });
      return [h.min, h.max];
    }, r = (a) => {
      const h = Kt(ft(n, a), {
        min: -1 / 0,
        max: 1 / 0
      });
      return [h.min, h.max];
    };
    return typeof e != "function" && typeof n != "function" ? [s(), r()] : (a) => [s(a), r(a)];
  },
  threshold(i, t, e) {
    return this.lockDirection = e.axis === "lock", p.toVector(i, this.lockDirection ? [0.1, 3] : 0);
  },
  modifierKey(i) {
    return i === void 0 ? "ctrlKey" : i;
  },
  pinchOnWheel(i = !0) {
    return i;
  }
});
class Ye extends Q {
  constructor(...t) {
    super(...t), b(this, "ingKey", "moving");
  }
  move(t) {
    this.config.mouseOnly && t.pointerType !== "mouse" || (this.state._active ? this.moveChange(t) : this.moveStart(t), this.timeoutStore.add("moveEnd", this.moveEnd.bind(this)));
  }
  moveStart(t) {
    this.start(t), this.computeValues(j(t)), this.compute(t), this.computeInitial(), this.emit();
  }
  moveChange(t) {
    if (!this.state._active) return;
    const e = j(t), n = this.state;
    n._delta = p.sub(e, n._values), p.addTo(n._movement, n._delta), this.computeValues(e), this.compute(t), this.emit();
  }
  moveEnd(t) {
    this.state._active && (this.state._active = !1, this.compute(t), this.emit());
  }
  bind(t) {
    t("pointer", "change", this.move.bind(this)), t("pointer", "leave", this.moveEnd.bind(this));
  }
}
const $e = g(g({}, W), {}, {
  mouseOnly: (i = !0) => i
});
class Xe extends Q {
  constructor(...t) {
    super(...t), b(this, "ingKey", "scrolling");
  }
  scroll(t) {
    this.state._active || this.start(t), this.scrollChange(t), this.timeoutStore.add("scrollEnd", this.scrollEnd.bind(this));
  }
  scrollChange(t) {
    t.cancelable && t.preventDefault();
    const e = this.state, n = be(t);
    e._delta = p.sub(n, e._values), p.addTo(e._movement, e._delta), this.computeValues(n), this.compute(t), this.emit();
  }
  scrollEnd() {
    this.state._active && (this.state._active = !1, this.compute(), this.emit());
  }
  bind(t) {
    t("scroll", "", this.scroll.bind(this));
  }
}
const Ge = W;
class Be extends Q {
  constructor(...t) {
    super(...t), b(this, "ingKey", "wheeling");
  }
  wheel(t) {
    this.state._active || this.start(t), this.wheelChange(t), this.timeoutStore.add("wheelEnd", this.wheelEnd.bind(this));
  }
  wheelChange(t) {
    const e = this.state;
    e._delta = Ft(t), p.addTo(e._movement, e._delta), te(e), this.compute(t), this.emit();
  }
  wheelEnd() {
    this.state._active && (this.state._active = !1, this.compute(), this.emit());
  }
  bind(t) {
    t("wheel", "", this.wheel.bind(this));
  }
}
const je = W;
class Ze extends Q {
  constructor(...t) {
    super(...t), b(this, "ingKey", "hovering");
  }
  enter(t) {
    this.config.mouseOnly && t.pointerType !== "mouse" || (this.start(t), this.computeValues(j(t)), this.compute(t), this.emit());
  }
  leave(t) {
    if (this.config.mouseOnly && t.pointerType !== "mouse") return;
    const e = this.state;
    if (!e._active) return;
    e._active = !1;
    const n = j(t);
    e._movement = e._delta = p.sub(n, e._values), this.computeValues(n), this.compute(t), e.delta = e.movement, this.emit();
  }
  bind(t) {
    t("pointer", "enter", this.enter.bind(this)), t("pointer", "leave", this.leave.bind(this));
  }
}
const Fe = g(g({}, W), {}, {
  mouseOnly: (i = !0) => i
}), Dt = /* @__PURE__ */ new Map(), yt = /* @__PURE__ */ new Map();
function qe(i) {
  Dt.set(i.key, i.engine), yt.set(i.key, i.resolver);
}
const Je = {
  key: "drag",
  engine: Ie,
  resolver: Qt
}, Qe = {
  key: "hover",
  engine: Ze,
  resolver: Fe
}, ti = {
  key: "move",
  engine: Ye,
  resolver: $e
}, ei = {
  key: "pinch",
  engine: We,
  resolver: Ue
}, ii = {
  key: "scroll",
  engine: Xe,
  resolver: Ge
}, ni = {
  key: "wheel",
  engine: Be,
  resolver: je
};
function si(i, t) {
  if (i == null) return {};
  var e = {}, n = Object.keys(i), s, r;
  for (r = 0; r < n.length; r++)
    s = n[r], !(t.indexOf(s) >= 0) && (e[s] = i[s]);
  return e;
}
function ri(i, t) {
  if (i == null) return {};
  var e = si(i, t), n, s;
  if (Object.getOwnPropertySymbols) {
    var r = Object.getOwnPropertySymbols(i);
    for (s = 0; s < r.length; s++)
      n = r[s], !(t.indexOf(n) >= 0) && Object.prototype.propertyIsEnumerable.call(i, n) && (e[n] = i[n]);
  }
  return e;
}
const oi = {
  target(i) {
    if (i)
      return () => "current" in i ? i.current : i;
  },
  enabled(i = !0) {
    return i;
  },
  window(i = x.isBrowser ? window : void 0) {
    return i;
  },
  eventOptions({
    passive: i = !0,
    capture: t = !1
  } = {}) {
    return {
      passive: i,
      capture: t
    };
  },
  transform(i) {
    return i;
  }
}, ai = ["target", "eventOptions", "window", "enabled", "transform"];
function ht(i = {}, t) {
  const e = {};
  for (const [n, s] of Object.entries(t))
    switch (typeof s) {
      case "function":
        if (process.env.NODE_ENV === "development") {
          const r = s.call(e, i[n], n, i);
          Number.isNaN(r) || (e[n] = r);
        } else
          e[n] = s.call(e, i[n], n, i);
        break;
      case "object":
        e[n] = ht(i[n], s);
        break;
      case "boolean":
        s && (e[n] = i[n]);
        break;
    }
  return e;
}
function ci(i, t, e = {}) {
  const n = i, {
    target: s,
    eventOptions: r,
    window: a,
    enabled: h,
    transform: d
  } = n, f = ri(n, ai);
  if (e.shared = ht({
    target: s,
    eventOptions: r,
    window: a,
    enabled: h,
    transform: d
  }, oi), t) {
    const u = yt.get(t);
    e[t] = ht(g({
      shared: e.shared
    }, f), u);
  } else
    for (const u in f) {
      const E = yt.get(u);
      if (E)
        e[u] = ht(g({
          shared: e.shared
        }, f[u]), E);
      else if (process.env.NODE_ENV === "development" && !["drag", "pinch", "scroll", "wheel", "move", "hover"].includes(u)) {
        if (u === "domTarget")
          throw Error("[@use-gesture]: `domTarget` option has been renamed to `target`.");
        console.warn(`[@use-gesture]: Unknown config key \`${u}\` was used. Please read the documentation for further information.`);
      }
    }
  return e;
}
class ee {
  constructor(t, e) {
    b(this, "_listeners", /* @__PURE__ */ new Set()), this._ctrl = t, this._gestureKey = e;
  }
  add(t, e, n, s, r) {
    const a = this._listeners, h = ge(e, n), d = this._gestureKey ? this._ctrl.config[this._gestureKey].eventOptions : {}, f = g(g({}, d), r);
    t.addEventListener(h, s, f);
    const u = () => {
      t.removeEventListener(h, s, f), a.delete(u);
    };
    return a.add(u), u;
  }
  clean() {
    this._listeners.forEach((t) => t()), this._listeners.clear();
  }
}
class ui {
  constructor() {
    b(this, "_timeouts", /* @__PURE__ */ new Map());
  }
  add(t, e, n = 140, ...s) {
    this.remove(t), this._timeouts.set(t, window.setTimeout(e, n, ...s));
  }
  remove(t) {
    const e = this._timeouts.get(t);
    e && window.clearTimeout(e);
  }
  clean() {
    this._timeouts.forEach((t) => void window.clearTimeout(t)), this._timeouts.clear();
  }
}
class li {
  constructor(t) {
    b(this, "gestures", /* @__PURE__ */ new Set()), b(this, "_targetEventStore", new ee(this)), b(this, "gestureEventStores", {}), b(this, "gestureTimeoutStores", {}), b(this, "handlers", {}), b(this, "config", {}), b(this, "pointerIds", /* @__PURE__ */ new Set()), b(this, "touchIds", /* @__PURE__ */ new Set()), b(this, "state", {
      shared: {
        shiftKey: !1,
        metaKey: !1,
        ctrlKey: !1,
        altKey: !1
      }
    }), hi(this, t);
  }
  setEventIds(t) {
    if (pt(t))
      return this.touchIds = new Set(we(t)), this.touchIds;
    if ("pointerId" in t)
      return t.type === "pointerup" || t.type === "pointercancel" ? this.pointerIds.delete(t.pointerId) : t.type === "pointerdown" && this.pointerIds.add(t.pointerId), this.pointerIds;
  }
  applyHandlers(t, e) {
    this.handlers = t, this.nativeHandlers = e;
  }
  applyConfig(t, e) {
    this.config = ci(t, e, this.config);
  }
  clean() {
    this._targetEventStore.clean();
    for (const t of this.gestures)
      this.gestureEventStores[t].clean(), this.gestureTimeoutStores[t].clean();
  }
  effect() {
    return this.config.shared.target && this.bind(), () => this._targetEventStore.clean();
  }
  bind(...t) {
    const e = this.config.shared, n = {};
    let s;
    if (!(e.target && (s = e.target(), !s))) {
      if (e.enabled) {
        for (const a of this.gestures) {
          const h = this.config[a], d = $t(n, h.eventOptions, !!s);
          if (h.enabled) {
            const f = Dt.get(a);
            new f(this, t, a).bind(d);
          }
        }
        const r = $t(n, e.eventOptions, !!s);
        for (const a in this.nativeHandlers)
          r(a, "", (h) => this.nativeHandlers[a](g(g({}, this.state.shared), {}, {
            event: h,
            args: t
          })), void 0, !0);
      }
      for (const r in n)
        n[r] = Se(...n[r]);
      if (!s) return n;
      for (const r in n) {
        const {
          device: a,
          capture: h,
          passive: d
        } = me(r);
        this._targetEventStore.add(s, a, "", n[r], {
          capture: h,
          passive: d
        });
      }
    }
  }
}
function X(i, t) {
  i.gestures.add(t), i.gestureEventStores[t] = new ee(i, t), i.gestureTimeoutStores[t] = new ui();
}
function hi(i, t) {
  t.drag && X(i, "drag"), t.wheel && X(i, "wheel"), t.scroll && X(i, "scroll"), t.move && X(i, "move"), t.pinch && X(i, "pinch"), t.hover && X(i, "hover");
}
const $t = (i, t, e) => (n, s, r, a = {}, h = !1) => {
  var d, f;
  const u = (d = a.capture) !== null && d !== void 0 ? d : t.capture, E = (f = a.passive) !== null && f !== void 0 ? f : t.passive;
  let y = h ? n : de(n, s, u);
  e && E && (y += "Passive"), i[y] = i[y] || [], i[y].push(r);
}, fi = /^on(Drag|Wheel|Scroll|Move|Pinch|Hover)/;
function di(i) {
  const t = {}, e = {}, n = /* @__PURE__ */ new Set();
  for (let s in i)
    fi.test(s) ? (n.add(RegExp.lastMatch), e[s] = i[s]) : t[s] = i[s];
  return [e, t, n];
}
function G(i, t, e, n, s, r) {
  if (!i.has(e)) return;
  if (!Dt.has(n)) {
    process.env.NODE_ENV === "development" && console.warn(`[@use-gesture]: You've created a custom handler that that uses the \`${n}\` gesture but isn't properly configured.

Please add \`${n}Action\` when creating your handler.`);
    return;
  }
  const a = e + "Start", h = e + "End", d = (f) => {
    let u;
    return f.first && a in t && t[a](f), e in t && (u = t[e](f)), f.last && h in t && t[h](f), u;
  };
  s[n] = d, r[n] = r[n] || {};
}
function pi(i, t) {
  const [e, n, s] = di(i), r = {};
  return G(s, e, "onDrag", "drag", r, t), G(s, e, "onWheel", "wheel", r, t), G(s, e, "onScroll", "scroll", r, t), G(s, e, "onPinch", "pinch", r, t), G(s, e, "onMove", "move", r, t), G(s, e, "onHover", "hover", r, t), {
    handlers: r,
    config: t,
    nativeHandlers: n
  };
}
function mi(i, t = {}, e, n) {
  const s = _t.useMemo(() => new li(i), []);
  if (s.applyHandlers(i, n), s.applyConfig(t, e), _t.useEffect(s.effect.bind(s)), _t.useEffect(() => s.clean.bind(s), []), t.target === void 0)
    return s.bind.bind(s);
}
function gi(i) {
  return i.forEach(qe), function(e, n) {
    const {
      handlers: s,
      nativeHandlers: r,
      config: a
    } = pi(e, n || {});
    return mi(s, a, void 0, r);
  };
}
function Xt(i, t) {
  return gi([Je, ei, ii, ni, ti, Qe])(i, t || {});
}
var T = /* @__PURE__ */ ((i) => (i.Minimap = "minimap", i.Viewport = "viewport", i))(T || {});
const et = oe({}), R = {
  "viewer-main": "_viewer-main_1mddk_1",
  "viewer-main-fill-height": "_viewer-main-fill-height_1mddk_10",
  "viewer-viewport": "_viewer-viewport_1mddk_14",
  "viewer-minimap-content": "_viewer-minimap-content_1mddk_19",
  "viewer-viewport-content": "_viewer-viewport-content_1mddk_20",
  "viewer-minimap": "_viewer-minimap_1mddk_19",
  "viewer-minimap-viewport-area": "_viewer-minimap-viewport-area_1mddk_38",
  "viewer-viewport-center-guide": "_viewer-viewport-center-guide_1mddk_59"
}, ie = St(({ viewportContent: i, viewportContentRef: t, viewportRef: e }) => {
  const { crop: n, settings: s } = dt(et), r = {
    transform: `scale(${n.zoom}) translate(${n.pan[0] / n.zoom}px, ${n.pan[1] / n.zoom}px)`,
    transition: s.spring.enabled === !0 ? s.spring.transition : "none",
    // Firefox-specific optimizations https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Performance/CSS
    willChange: "transform"
  };
  return /* @__PURE__ */ Et("div", { className: R["viewer-viewport"], ref: e, children: [
    s.guides.enabled && /* @__PURE__ */ H("div", { className: R["viewer-viewport-center-guide"] }),
    /* @__PURE__ */ H("div", { className: R["viewer-viewport-content"], ref: t, style: r, children: i })
  ] });
});
ie.displayName = "ViewportContent";
const ne = St(({
  minimapContent: i,
  minimapRef: t,
  minimapVisible: e,
  minimapSize: n,
  viewportRef: s
}) => {
  const { crop: r, settings: a } = dt(et), h = J(() => ({
    width: n.width,
    height: n.height,
    display: e && i ? "block" : "none",
    outline: a.minimap.outlineStyle
  }), [n.width, n.height, e, i, a.minimap.outlineStyle]), d = (() => {
    if (!s.current) return {};
    const u = n.scale;
    return {
      transform: `scale(${1 / Math.max(r.zoom, 1)}) translate(${-r.pan[0] * u}px, ${-r.pan[1] * u}px)`,
      width: `${s.current.offsetWidth * u}px`,
      height: `${s.current.offsetHeight * u}px`,
      outline: a.minimap.viewportAreaOutlineStyle,
      // Firefox-specific optimizations https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Performance/CSS
      willChange: "transform, width, height"
    };
  })(), f = J(() => s.current ? {
    transformOrigin: "0% 0%",
    transform: `scale(${n.scale})`,
    width: `${s.current.offsetWidth}px`,
    height: `${s.current.offsetHeight}px`
  } : {}, [n.scale]);
  return /* @__PURE__ */ Et("div", { className: R["viewer-minimap"], ref: t, style: h, children: [
    /* @__PURE__ */ H("div", { className: R["viewer-minimap-content"], style: f, children: i }),
    /* @__PURE__ */ H("div", { className: R["viewer-minimap-viewport-area"], style: d })
  ] });
});
ne.displayName = "Minimap";
const vi = () => {
  const { crop: i, setCrop: t } = dt(et), e = N(i), n = N(null);
  i !== e.current && (e.current = i);
  const s = D((r, a = !1) => {
    e.current = r, a ? t(r) : (n.current && cancelAnimationFrame(n.current), n.current = requestAnimationFrame(() => {
      t(e.current);
    }));
  }, [t]);
  return {
    crop: e.current,
    setCrop: s,
    cropRef: e
  };
}, _i = St(({
  className: i = "",
  viewportContent: t,
  minimapContent: e
}) => {
  const { setCrop: n, cropRef: s } = vi(), {
    settings: r,
    setZoomIn: a,
    setZoomOut: h,
    setResetView: d,
    setCenterView: f,
    setToggleMinimap: u
  } = dt(et), E = 0.75, y = 100, S = N(null), _ = N(null), O = N(null), M = N(null), U = N(r.minimap.width), Z = N(160), [it, mt] = L(r.minimap.enabled), [F, P] = L({
    width: U.current,
    height: Z.current,
    scale: 1
  }), gt = (o, c, l) => {
    const m = (l.width - c.width) / 2, k = (l.height - c.height) / 2;
    return l.width < c.width ? o.pan[0] = 0 : l.left > c.left ? o.pan[0] = Math.min(o.pan[0], m) : l.right < c.right && (o.pan[0] = Math.max(o.pan[0], c.width - l.width + m)), l.height < c.height ? o.pan[1] = 0 : l.top > c.top ? o.pan[1] = Math.min(o.pan[1], k) : l.bottom < c.bottom && (o.pan[1] = Math.max(o.pan[1], c.height - l.height + k)), o;
  }, se = D((o, c) => {
    const l = o.width * c.zoom, m = o.height * c.zoom, k = o.left + o.width / 2, v = o.top + o.height / 2, at = k * c.zoom - c.pan[0], ct = v * c.zoom - c.pan[1], vt = (o.width - l) / 2, $ = (o.height - m) / 2, ut = at - l / 2, lt = ct - m / 2, w = vt - ut, q = $ - lt;
    return {
      width: l,
      height: m,
      left: w,
      right: w + l,
      top: q,
      bottom: q + m
    };
  }, []), C = D((o) => {
    if (_.current == null || S.current == null) return o;
    const c = xt(_.current, S.current), l = {
      ...c,
      width: c.width,
      height: c.height,
      left: c.left,
      right: c.right,
      top: c.top,
      bottom: c.bottom
    }, m = se(l, o);
    return gt(o, l, m);
  }, []), xt = (o, c) => {
    const l = c.getBoundingClientRect(), m = o.getBoundingClientRect();
    return {
      top: m.top - l.top,
      left: m.left - l.left,
      width: o.offsetWidth,
      height: o.offsetHeight,
      bottom: m.top - l.top + o.offsetHeight,
      right: m.left - l.left + o.offsetWidth
    };
  }, A = D(() => {
    if (O.current == null || _.current == null)
      return;
    const o = O.current.offsetWidth, c = _.current.offsetWidth / _.current.offsetHeight;
    Z.current = o / c;
    const l = o / _.current.offsetWidth;
    P((k) => ({
      ...k,
      width: U.current,
      height: Z.current,
      scale: l
    }));
    let m = {
      ...s.current
    };
    m = C(m), n(m, !0);
  }, [C, n]);
  B(() => {
    if (M.current) {
      const o = M.current.querySelector("img");
      o && (o.complete ? A() : o.onload = A);
      const c = M.current.querySelector("video");
      c && (c.readyState >= 4 ? A() : c.onloadeddata = A);
    }
    return () => {
    };
  }, [t, A]), B(() => {
    A();
  }, [it, A]);
  const nt = D(() => {
    A();
  }, [A]);
  B(() => {
    window.addEventListener("resize", nt);
    let o = null;
    return S.current && (o = new ResizeObserver((c) => {
      for (const l of c)
        if (l.target === S.current) {
          nt();
          break;
        }
    }), o.observe(S.current)), () => {
      window.removeEventListener("resize", nt), o && o.disconnect();
    };
  }, [nt]);
  const It = D((o) => {
    const c = { pan: { ...o.pan }, zoom: o.zoom }, l = C({ pan: { ...o.pan }, zoom: o.zoom });
    return c.pan[0] = Math.max(c.pan[0], l.pan[0] - r.spring.rubberbandDistance), c.pan[0] = Math.min(c.pan[0], l.pan[0] + r.spring.rubberbandDistance), c.pan[1] = Math.max(c.pan[1], l.pan[1] - r.spring.rubberbandDistance), c.pan[1] = Math.min(c.pan[1], l.pan[1] + r.spring.rubberbandDistance), c;
  }, [r, C]), V = D((o, c, l) => {
    var ut, lt;
    if (!r.zoom.enabled || o.last || !_.current || !S.current) return l || s.current;
    l ?? (l = s.current);
    const m = xt(_.current, S.current);
    let k = 0;
    const v = [0, 0];
    if (o.type === "click")
      k = Number(o.zoomChange) * r.zoom.zoomButtonStep;
    else if (o.type === "pointermove" && o.pinching) {
      const w = o;
      k = w.delta[0], v[0] = w.origin[0] - m.width / 2, v[1] = w.origin[1] - m.height / 2;
    } else if (o.type === "wheel") {
      const w = o, q = o;
      if (w.ctrlKey && w.pinching === !0) {
        q.axis === "scale" ? k = q.delta[0] : w.axis === "x" || w.axis;
        const I = (ut = _.current) == null ? void 0 : ut.getBoundingClientRect();
        I && (v[0] = w.event.clientX - (I.left + I.width / 2), v[1] = w.event.clientY - (I.top + I.height / 2));
      } else if (w.axis === "y" && (!("pinching" in w) || w.pinching === !1)) {
        k = -w.delta[1] / y * r.zoom.mouseWheelStep;
        const I = (lt = _.current) == null ? void 0 : lt.getBoundingClientRect();
        I && (v[0] = w.event.clientX - (I.left + I.width / 2), v[1] = w.event.clientY - (I.top + I.height / 2));
      }
    }
    c == T.Minimap && (v[0] = 0, v[1] = 0);
    const at = Math.min(Math.max(l.zoom + k, r.zoom.min), r.zoom.max), ct = at / s.current.zoom, vt = [
      v[0] + (s.current.pan[0] - v[0]) * ct,
      v[1] + (s.current.pan[1] - v[1]) * ct
    ];
    let $ = {
      ...s.current,
      zoom: at,
      pan: vt
    };
    return $ = C($), n($, !1), $;
  }, [r, n, C]), Tt = D((o, c, l) => {
    if (!r.pan.enabled || o.last) return l || s.current;
    l ?? (l = s.current);
    const m = c == T.Viewport ? 1 : -s.current.zoom / F.scale, k = [
      l.pan[0] + o.delta[0] * m,
      l.pan[1] + o.delta[1] * m
    ];
    let v = {
      ...s.current,
      pan: k
    };
    return r.spring.rubberband ? v = It(v) : v = C(v), n(v, !1), v;
  }, [r, n, C, It, F.scale]), Y = D(() => {
    let o = {
      ...s.current
    };
    o = C(o), n(o, !0);
  }, [n, C]), Ct = D(() => {
    V({
      type: "click",
      zoomChange: -1,
      delta: [0, 0],
      last: !1
    }, T.Minimap, s.current);
  }, [V]), Ot = D(() => {
    V({
      type: "click",
      zoomChange: 1,
      delta: [0, 0],
      last: !1
    }, T.Minimap, s.current);
  }, [V]), st = D(() => {
    const o = {
      pan: [0, 0],
      zoom: r.zoom.default
    };
    n(o, !0);
  }, [r, n]), rt = D(() => {
    const o = {
      pan: [0, 0],
      zoom: s.current.zoom
    };
    n(o, !0);
  }, [n]), ot = D(() => {
    mt((o) => !o);
  }, []);
  B(() => (h(() => Ct), a(() => Ot), d(() => st), f(() => rt), u(() => ot), () => {
  }), [Ct, h, Ot, a, st, d, rt, f, ot, u]), B(() => {
    const o = (c) => {
      const l = c.key.toLowerCase();
      r.resetView.enabled && l === r.resetView.keyboardShortcut && st(), r.centerView.enabled && l === r.centerView.keyboardShortcut && rt(), r.minimap.enabled && l === r.minimap.keyboardShortcut && ot();
    };
    return window.addEventListener("keydown", o), () => {
      window.removeEventListener("keydown", o);
    };
  }, [r, st, rt, ot]);
  const Mt = J(() => ({
    drag: {
      enabled: r.pan.enabled,
      from: () => s.current.pan,
      preventScroll: !1
      // Ignores vertical scrolling on touch devices
    },
    pinch: {
      enabled: r.zoom.enabled,
      preventDefault: !0,
      pinchOnWheel: !0,
      angleBounds: { min: 0, max: 0 },
      from: () => [s.current.zoom * E, 0]
    },
    wheel: {
      enabled: r.zoom.enabled,
      preventDefault: !0,
      from: () => [0, -s.current.zoom * y]
    },
    eventOptions: {
      passive: !1
    }
  }), [r.pan.enabled, r.zoom.enabled]);
  Xt(
    {
      onDrag: (o) => Tt(o, T.Viewport, o.memo),
      onDragEnd: Y,
      onPinch: (o) => V(o, T.Viewport, o.memo),
      onPinchEnd: Y,
      onWheel: (o) => V(o, T.Viewport, o.memo),
      onWheelEnd: Y
    },
    {
      ...Mt,
      target: _
    }
  ), Xt({
    onDrag: (o) => Tt(o, T.Minimap, o.memo),
    onDragEnd: Y,
    onPinch: (o) => V(o, T.Minimap, o.memo),
    onPinchEnd: Y,
    onWheel: (o) => V(o, T.Minimap, o.memo),
    onWheelEnd: Y
  }, {
    ...Mt,
    target: O
  });
  const re = J(() => [
    i,
    R["viewer-main"],
    r.fillHeight && R["viewer-main-fill-height"]
  ].filter(Boolean).join(" "), [i, r.fillHeight]);
  return /* @__PURE__ */ Et("div", { className: re, ref: S, children: [
    /* @__PURE__ */ H(
      ne,
      {
        minimapContent: e,
        minimapRef: O,
        minimapVisible: it,
        minimapSize: F,
        viewportRef: _
      }
    ),
    /* @__PURE__ */ H(
      ie,
      {
        viewportContent: t,
        viewportContentRef: M,
        viewportRef: _
      }
    )
  ] });
});
_i.displayName = "Viewer";
const z = {
  pan: { enabled: !0 },
  zoom: { enabled: !0, default: 1, min: 1, max: 4, mouseWheelStep: 0.5, zoomButtonStep: 0.5 },
  resetView: { enabled: !0, keyboardShortcut: "r" },
  centerView: { enabled: !1, keyboardShortcut: "c" },
  minimap: { enabled: !0, width: "160px", keyboardShortcut: "m", outlineStyle: "1px solid #ccc", viewportAreaOutlineStyle: "2px solid #333" },
  spring: { enabled: !0, rubberband: !0, rubberbandDistance: 100, transition: "transform 0.1s ease-out" },
  guides: { enabled: !1 },
  fillHeight: !0
}, Gt = {
  pan: [0, 0],
  zoom: 1
}, K = (i, t) => {
  const e = { ...i };
  for (const n in t) {
    const s = t[n];
    s !== void 0 && (e[n] = s);
  }
  return e;
}, wi = (i) => ({
  pan: K(z.pan, i.pan),
  zoom: K(z.zoom, i.zoom),
  resetView: K(z.resetView, i.resetView),
  centerView: K(z.centerView, i.centerView),
  minimap: K(z.minimap, i.minimap),
  spring: K(z.spring, i.spring),
  guides: K(z.guides, i.guides),
  fillHeight: i.fillHeight ?? z.fillHeight
}), Ei = ({
  children: i,
  settings: t = {}
}) => {
  const e = J(() => wi(t), [t]), [n, s] = L(Gt), [r, a] = L(() => {
  }), [h, d] = L(() => {
  }), [f, u] = L(() => {
  }), [E, y] = L(() => {
  }), [S, _] = L(() => {
  });
  return B(() => {
    s({ pan: Gt.pan, zoom: e.zoom.default });
  }, [e.zoom.default]), /* @__PURE__ */ H(et.Provider, { value: {
    crop: n,
    setCrop: s,
    settings: e,
    zoomOut: r,
    setZoomOut: a,
    zoomIn: h,
    setZoomIn: d,
    resetView: f,
    setResetView: u,
    centerView: E,
    setCenterView: y,
    toggleMinimap: S,
    setToggleMinimap: _
  }, children: i });
};
export {
  _i as Viewer,
  et as ViewerContext,
  Ei as ViewerProvider
};
