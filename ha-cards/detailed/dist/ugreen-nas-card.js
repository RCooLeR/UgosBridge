var m = "M6,4H18V5H21V7H18V9H21V11H18V13H21V15H18V17H21V19H18V20H6V19H3V17H6V15H3V13H6V11H3V9H6V7H3V5H6V4M11,15V18H12V15H11M13,15V18H14V15H13M15,15V18H16V15H15Z", ce = "M12,20A8,8 0 0,0 20,12A8,8 0 0,0 12,4A8,8 0 0,0 4,12A8,8 0 0,0 12,20M12,2A10,10 0 0,1 22,12A10,10 0 0,1 12,22C6.47,22 2,17.5 2,12A10,10 0 0,1 12,2M12.5,7V12.25L17,14.92L16.25,16.15L11,13V7H12.5Z", le = "M12,3C7.58,3 4,4.79 4,7C4,9.21 7.58,11 12,11C16.42,11 20,9.21 20,7C20,4.79 16.42,3 12,3M4,9V12C4,14.21 7.58,16 12,16C16.42,16 20,14.21 20,12V9C20,11.21 16.42,13 12,13C7.58,13 4,11.21 4,9M4,14V17C4,19.21 7.58,21 12,21C16.42,21 20,19.21 20,17V14C20,16.21 16.42,18 12,18C7.58,18 4,16.21 4,14Z", ue = "M6,2H18A2,2 0 0,1 20,4V20A2,2 0 0,1 18,22H6A2,2 0 0,1 4,20V4A2,2 0 0,1 6,2M12,4A6,6 0 0,0 6,10C6,13.31 8.69,16 12.1,16L11.22,13.77C10.95,13.29 11.11,12.68 11.59,12.4L12.45,11.9C12.93,11.63 13.54,11.79 13.82,12.27L15.74,14.69C17.12,13.59 18,11.9 18,10A6,6 0 0,0 12,4M12,9A1,1 0 0,1 13,10A1,1 0 0,1 12,11A1,1 0 0,1 11,10A1,1 0 0,1 12,9M7,18A1,1 0 0,0 6,19A1,1 0 0,0 7,20A1,1 0 0,0 8,19A1,1 0 0,0 7,18M12.09,13.27L14.58,19.58L17.17,18.08L12.95,12.77L12.09,13.27Z", i = "M17,17H7V7H17M21,11V9H19V7C19,5.89 18.1,5 17,5H15V3H13V5H11V3H9V5H7C5.89,5 5,5.89 5,7V9H3V11H5V13H3V15H5V17A2,2 0 0,0 7,19H9V21H11V19H13V21H15V19H17A2,2 0 0,0 19,17V15H21V13H19V11M13,13H11V11H13M15,9H9V15H15V9Z", a = "M16.5,21C13.5,21 12.31,16.76 11.05,12.28C10.14,9.04 9,5 7.5,5C4.11,5 4,11.93 4,12H2C2,11.63 2.06,3 7.5,3C10.5,3 11.71,7.25 12.97,11.74C13.83,14.8 15,19 16.5,19C19.94,19 20.03,12.07 20.03,12H22.03C22.03,12.37 21.97,21 16.5,21Z", o = "M17,10.5V7A1,1 0 0,0 16,6H4A1,1 0 0,0 3,7V17A1,1 0 0,0 4,18H16A1,1 0 0,0 17,17V13.5L21,17.5V6.5L17,10.5Z", s = "M3 11H11V3H3M5 5H9V9H5M13 21H21V13H13M15 15H19V19H15M3 21H11V13H3M5 15H9V19H5M13 3V11H21V3M19 9H15V5H19Z", 
// ../node_modules/@lit/reactive-element/css-tag.js
c = globalThis, l = c.ShadowRoot && (c.ShadyCSS === void 0 || c.ShadyCSS.nativeShadow) && "adoptedStyleSheets" in Document.prototype && "replace" in CSSStyleSheet.prototype, u = Symbol(), d = /* @__PURE__ */ new WeakMap(), f = class {
	constructor(e, t, n) {
		if (this._$cssResult$ = !0, n !== u) throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");
		this.cssText = e, this.t = t;
	}
	get styleSheet() {
		let e = this.o, t = this.t;
		if (l && e === void 0) {
			let n = t !== void 0 && t.length === 1;
			n && (e = d.get(t)), e === void 0 && ((this.o = e = new CSSStyleSheet()).replaceSync(this.cssText), n && d.set(t, e));
		}
		return e;
	}
	toString() {
		return this.cssText;
	}
}, p = (e) => new f(typeof e == "string" ? e : e + "", void 0, u), e = (e, ...t) => new f(e.length === 1 ? e[0] : t.reduce((t, n, r) => t + ((e) => {
	if (!0 === e._$cssResult$) return e.cssText;
	if (typeof e == "number") return e;
	throw Error("Value passed to 'css' function must be a 'css' function result: " + e + ". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.");
})(n) + e[r + 1], e[0]), e, u), ee = (e, t) => {
	if (l) e.adoptedStyleSheets = t.map((e) => e instanceof CSSStyleSheet ? e : e.styleSheet);
	else for (let n of t) {
		let t = document.createElement("style"), r = c.litNonce;
		r !== void 0 && t.setAttribute("nonce", r), t.textContent = n.cssText, e.appendChild(t);
	}
}, te = l ? (e) => e : (e) => e instanceof CSSStyleSheet ? ((e) => {
	let t = "";
	for (let n of e.cssRules) t += n.cssText;
	return p(t);
})(e) : e, 
// ../node_modules/@lit/reactive-element/reactive-element.js
{ is: ne, defineProperty: re, getOwnPropertyDescriptor: ie, getOwnPropertyNames: ae, getOwnPropertySymbols: oe, getPrototypeOf: se } = Object, t = globalThis, n = t.trustedTypes, h = n ? n.emptyScript : "", r = t.reactiveElementPolyfillSupport, de = (e, t) => e, et = {
	toAttribute(e, t) {
		switch (t) {
			case Boolean:
				e = e ? h : null;
				break;
			case Object:
			case Array: e = e == null ? e : JSON.stringify(e);
		}
		return e;
	},
	fromAttribute(e, t) {
		let n = e;
		switch (t) {
			case Boolean:
				n = e !== null;
				break;
			case Number:
				n = e === null ? null : Number(e);
				break;
			case Object:
			case Array: try {
				n = JSON.parse(e);
			} catch {
				n = null;
			}
		}
		return n;
	}
}, g = (e, t) => !ne(e, t), tt = {
	attribute: !0,
	type: String,
	converter: et,
	reflect: !1,
	useDefault: !1,
	hasChanged: g
};
Symbol.metadata ??= Symbol("metadata"), t.litPropertyMetadata ??= /* @__PURE__ */ new WeakMap();
var nt = class extends HTMLElement {
	static addInitializer(e) {
		this._$Ei(), (this.l ??= []).push(e);
	}
	static get observedAttributes() {
		return this.finalize(), this._$Eh && [...this._$Eh.keys()];
	}
	static createProperty(e, t = tt) {
		if (t.state && (t.attribute = !1), this._$Ei(), this.prototype.hasOwnProperty(e) && ((t = Object.create(t)).wrapped = !0), this.elementProperties.set(e, t), !t.noAccessor) {
			let n = Symbol(), r = this.getPropertyDescriptor(e, n, t);
			r !== void 0 && re(this.prototype, e, r);
		}
	}
	static getPropertyDescriptor(e, t, n) {
		let { get: r, set: i } = ie(this.prototype, e) ?? {
			get() {
				return this[t];
			},
			set(e) {
				this[t] = e;
			}
		};
		return {
			get: r,
			set(t) {
				let a = r?.call(this);
				i?.call(this, t), this.requestUpdate(e, a, n);
			},
			configurable: !0,
			enumerable: !0
		};
	}
	static getPropertyOptions(e) {
		return this.elementProperties.get(e) ?? tt;
	}
	static _$Ei() {
		if (this.hasOwnProperty(de("elementProperties"))) return;
		let e = se(this);
		e.finalize(), e.l !== void 0 && (this.l = [...e.l]), this.elementProperties = new Map(e.elementProperties);
	}
	static finalize() {
		if (this.hasOwnProperty(de("finalized"))) return;
		if (this.finalized = !0, this._$Ei(), this.hasOwnProperty(de("properties"))) {
			let e = this.properties, t = [...ae(e), ...oe(e)];
			for (let n of t) this.createProperty(n, e[n]);
		}
		let e = this[Symbol.metadata];
		if (e !== null) {
			let t = litPropertyMetadata.get(e);
			if (t !== void 0) for (let [e, n] of t) this.elementProperties.set(e, n);
		}
		this._$Eh = /* @__PURE__ */ new Map();
		for (let [e, t] of this.elementProperties) {
			let n = this._$Eu(e, t);
			n !== void 0 && this._$Eh.set(n, e);
		}
		this.elementStyles = this.finalizeStyles(this.styles);
	}
	static finalizeStyles(e) {
		let t = [];
		if (Array.isArray(e)) {
			let n = new Set(e.flat(1 / 0).reverse());
			for (let e of n) t.unshift(te(e));
		} else e !== void 0 && t.push(te(e));
		return t;
	}
	static _$Eu(e, t) {
		let n = t.attribute;
		return !1 === n ? void 0 : typeof n == "string" ? n : typeof e == "string" ? e.toLowerCase() : void 0;
	}
	constructor() {
		super(), this._$Ep = void 0, this.isUpdatePending = !1, this.hasUpdated = !1, this._$Em = null, this._$Ev();
	}
	_$Ev() {
		this._$ES = new Promise((e) => this.enableUpdating = e), this._$AL = /* @__PURE__ */ new Map(), this._$E_(), this.requestUpdate(), this.constructor.l?.forEach((e) => e(this));
	}
	addController(e) {
		(this._$EO ??= /* @__PURE__ */ new Set()).add(e), this.renderRoot !== void 0 && this.isConnected && e.hostConnected?.();
	}
	removeController(e) {
		this._$EO?.delete(e);
	}
	_$E_() {
		let e = /* @__PURE__ */ new Map(), t = this.constructor.elementProperties;
		for (let n of t.keys()) this.hasOwnProperty(n) && (e.set(n, this[n]), delete this[n]);
		e.size > 0 && (this._$Ep = e);
	}
	createRenderRoot() {
		let e = this.shadowRoot ?? this.attachShadow(this.constructor.shadowRootOptions);
		return ee(e, this.constructor.elementStyles), e;
	}
	connectedCallback() {
		this.renderRoot ??= this.createRenderRoot(), this.enableUpdating(!0), this._$EO?.forEach((e) => e.hostConnected?.());
	}
	enableUpdating(e) {}
	disconnectedCallback() {
		this._$EO?.forEach((e) => e.hostDisconnected?.());
	}
	attributeChangedCallback(e, t, n) {
		this._$AK(e, n);
	}
	_$ET(e, t) {
		let n = this.constructor.elementProperties.get(e), r = this.constructor._$Eu(e, n);
		if (r !== void 0 && !0 === n.reflect) {
			let i = (n.converter?.toAttribute === void 0 ? et : n.converter).toAttribute(t, n.type);
			this._$Em = e, i == null ? this.removeAttribute(r) : this.setAttribute(r, i), this._$Em = null;
		}
	}
	_$AK(e, t) {
		let n = this.constructor, r = n._$Eh.get(e);
		if (r !== void 0 && this._$Em !== r) {
			let e = n.getPropertyOptions(r), i = typeof e.converter == "function" ? { fromAttribute: e.converter } : e.converter?.fromAttribute === void 0 ? et : e.converter;
			this._$Em = r;
			let a = i.fromAttribute(t, e.type);
			this[r] = a ?? this._$Ej?.get(r) ?? a, this._$Em = null;
		}
	}
	requestUpdate(e, t, n, r = !1, i) {
		if (e !== void 0) {
			let a = this.constructor;
			if (!1 === r && (i = this[e]), n ??= a.getPropertyOptions(e), !((n.hasChanged ?? g)(i, t) || n.useDefault && n.reflect && i === this._$Ej?.get(e) && !this.hasAttribute(a._$Eu(e, n)))) return;
			this.C(e, t, n);
		}
		!1 === this.isUpdatePending && (this._$ES = this._$EP());
	}
	C(e, t, { useDefault: n, reflect: r, wrapped: i }, a) {
		n && !(this._$Ej ??= /* @__PURE__ */ new Map()).has(e) && (this._$Ej.set(e, a ?? t ?? this[e]), !0 !== i || a !== void 0) || (this._$AL.has(e) || (this.hasUpdated || n || (t = void 0), this._$AL.set(e, t)), !0 === r && this._$Em !== e && (this._$Eq ??= /* @__PURE__ */ new Set()).add(e));
	}
	async _$EP() {
		this.isUpdatePending = !0;
		try {
			await this._$ES;
		} catch (e) {
			Promise.reject(e);
		}
		let e = this.scheduleUpdate();
		return e != null && await e, !this.isUpdatePending;
	}
	scheduleUpdate() {
		return this.performUpdate();
	}
	performUpdate() {
		if (!this.isUpdatePending) return;
		if (!this.hasUpdated) {
			if (this.renderRoot ??= this.createRenderRoot(), this._$Ep) {
				for (let [e, t] of this._$Ep) this[e] = t;
				this._$Ep = void 0;
			}
			let e = this.constructor.elementProperties;
			if (e.size > 0) for (let [t, n] of e) {
				let { wrapped: e } = n, r = this[t];
				!0 !== e || this._$AL.has(t) || r === void 0 || this.C(t, void 0, n, r);
			}
		}
		let e = !1, t = this._$AL;
		try {
			(e = this.shouldUpdate(t)) ? (this.willUpdate(t), this._$EO?.forEach((e) => e.hostUpdate?.()), this.update(t)) : this._$EM();
		} catch (t) {
			throw e = !1, this._$EM(), t;
		}
		e && this._$AE(t);
	}
	willUpdate(e) {}
	_$AE(e) {
		this._$EO?.forEach((e) => e.hostUpdated?.()), this.hasUpdated || (this.hasUpdated = !0, this.firstUpdated(e)), this.updated(e);
	}
	_$EM() {
		this._$AL = /* @__PURE__ */ new Map(), this.isUpdatePending = !1;
	}
	get updateComplete() {
		return this.getUpdateComplete();
	}
	getUpdateComplete() {
		return this._$ES;
	}
	shouldUpdate(e) {
		return !0;
	}
	update(e) {
		this._$Eq &&= this._$Eq.forEach((e) => this._$ET(e, this[e])), this._$EM();
	}
	updated(e) {}
	firstUpdated(e) {}
};
nt.elementStyles = [], nt.shadowRootOptions = { mode: "open" }, nt[de("elementProperties")] = /* @__PURE__ */ new Map(), nt[de("finalized")] = /* @__PURE__ */ new Map(), r?.({ ReactiveElement: nt }), (t.reactiveElementVersions ??= []).push("2.1.2");
// ../node_modules/lit-html/lit-html.js
var rt = globalThis, it = (e) => e, at = rt.trustedTypes, ot = at ? at.createPolicy("lit-html", { createHTML: (e) => e }) : void 0, st = "$lit$", _ = `lit$${Math.random().toFixed(9).slice(2)}$`, ct = "?" + _, lt = `<${ct}>`, v = document, y = () => v.createComment(""), ut = (e) => e === null || typeof e != "object" && typeof e != "function", dt = Array.isArray, en = "[ 	\n\f\r]", tn = /<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g, nn = /-->/g, rn = />/g, an = RegExp(`>|${en}(?:([^\\s"'>=/]+)(${en}*=${en}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`, "g"), on = /'/g, sn = /"/g, cn = /^(?:script|style|textarea|title)$/i, ln = (e) => (t, ...n) => ({
	_$litType$: e,
	strings: t,
	values: n
}), b = ln(1), un = ln(2), x = Symbol.for("lit-noChange"), S = Symbol.for("lit-nothing"), dn = /* @__PURE__ */ new WeakMap(), er = v.createTreeWalker(v, 129);
function tr(e, t) {
	if (!dt(e) || !e.hasOwnProperty("raw")) throw Error("invalid template strings array");
	return ot === void 0 ? t : ot.createHTML(t);
}
var nr = (e, t) => {
	let n = e.length - 1, r = [], i, a = t === 2 ? "<svg>" : t === 3 ? "<math>" : "", o = tn;
	for (let t = 0; t < n; t++) {
		let n = e[t], s, c, l = -1, u = 0;
		for (; u < n.length && (o.lastIndex = u, (c = o.exec(n)) !== null);) u = o.lastIndex, o === tn ? c[1] === "!--" ? o = nn : c[1] === void 0 ? c[2] === void 0 ? c[3] !== void 0 && (o = an) : (cn.test(c[2]) && (i = RegExp("</" + c[2], "g")), o = an) : o = rn : o === an ? c[0] === ">" ? (o = i ?? tn, l = -1) : c[1] === void 0 ? l = -2 : (l = o.lastIndex - c[2].length, s = c[1], o = c[3] === void 0 ? an : c[3] === "\"" ? sn : on) : o === sn || o === on ? o = an : o === nn || o === rn ? o = tn : (o = an, i = void 0);
		let d = o === an && e[t + 1].startsWith("/>") ? " " : "";
		a += o === tn ? n + lt : l >= 0 ? (r.push(s), n.slice(0, l) + st + n.slice(l) + _ + d) : n + _ + (l === -2 ? t : d);
	}
	return [tr(e, a + (e[n] || "<?>") + (t === 2 ? "</svg>" : t === 3 ? "</math>" : "")), r];
}, rr = class e {
	constructor({ strings: t, _$litType$: n }, r) {
		let i;
		this.parts = [];
		let a = 0, o = 0, s = t.length - 1, c = this.parts, [l, u] = nr(t, n);
		if (this.el = e.createElement(l, r), er.currentNode = this.el.content, n === 2 || n === 3) {
			let e = this.el.content.firstChild;
			e.replaceWith(...e.childNodes);
		}
		for (; (i = er.nextNode()) !== null && c.length < s;) {
			if (i.nodeType === 1) {
				if (i.hasAttributes()) for (let e of i.getAttributeNames()) if (e.endsWith(st)) {
					let t = u[o++], n = i.getAttribute(e).split(_), r = /([.?@])?(.*)/.exec(t);
					c.push({
						type: 1,
						index: a,
						name: r[2],
						strings: n,
						ctor: r[1] === "." ? cr : r[1] === "?" ? lr : r[1] === "@" ? ur : sr
					}), i.removeAttribute(e);
				} else e.startsWith(_) && (c.push({
					type: 6,
					index: a
				}), i.removeAttribute(e));
				if (cn.test(i.tagName)) {
					let e = i.textContent.split(_), t = e.length - 1;
					if (t > 0) {
						i.textContent = at ? at.emptyScript : "";
						for (let n = 0; n < t; n++) i.append(e[n], y()), er.nextNode(), c.push({
							type: 2,
							index: ++a
						});
						i.append(e[t], y());
					}
				}
			} else if (i.nodeType === 8) {
				if (i.data === ct) c.push({
					type: 2,
					index: a
				});
				else {
					let e = -1;
					for (; (e = i.data.indexOf(_, e + 1)) !== -1;) c.push({
						type: 7,
						index: a
					}), e += _.length - 1;
				}
			}
			a++;
		}
	}
	static createElement(e, t) {
		let n = v.createElement("template");
		return n.innerHTML = e, n;
	}
};
function ir(e, t, n = e, r) {
	if (t === x) return t;
	let i = r === void 0 ? n._$Cl : n._$Co?.[r], a = ut(t) ? void 0 : t._$litDirective$;
	return i?.constructor !== a && (i?._$AO?.(!1), a === void 0 ? i = void 0 : (i = new a(e))._$AT(e, n, r), r === void 0 ? n._$Cl = i : (n._$Co ??= [])[r] = i), i !== void 0 && (t = ir(e, i._$AS(e, t.values), i, r)), t;
}
var ar = class {
	constructor(e, t) {
		this._$AV = [], this._$AN = void 0, this._$AD = e, this._$AM = t;
	}
	get parentNode() {
		return this._$AM.parentNode;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	u(e) {
		let { el: { content: t }, parts: n } = this._$AD, r = (e?.creationScope ?? v).importNode(t, !0);
		er.currentNode = r;
		let i = er.nextNode(), a = 0, o = 0, s = n[0];
		for (; s !== void 0;) {
			if (a === s.index) {
				let t;
				s.type === 2 ? t = new or(i, i.nextSibling, this, e) : s.type === 1 ? t = new s.ctor(i, s.name, s.strings, this, e) : s.type === 6 && (t = new dr(i, this, e)), this._$AV.push(t), s = n[++o];
			}
			a !== s?.index && (i = er.nextNode(), a++);
		}
		return er.currentNode = v, r;
	}
	p(e) {
		let t = 0;
		for (let n of this._$AV) n !== void 0 && (n.strings === void 0 ? n._$AI(e[t]) : (n._$AI(e, n, t), t += n.strings.length - 2)), t++;
	}
}, or = class e {
	get _$AU() {
		return this._$AM?._$AU ?? this._$Cv;
	}
	constructor(e, t, n, r) {
		this.type = 2, this._$AH = S, this._$AN = void 0, this._$AA = e, this._$AB = t, this._$AM = n, this.options = r, this._$Cv = r?.isConnected ?? !0;
	}
	get parentNode() {
		let e = this._$AA.parentNode, t = this._$AM;
		return t !== void 0 && e?.nodeType === 11 && (e = t.parentNode), e;
	}
	get startNode() {
		return this._$AA;
	}
	get endNode() {
		return this._$AB;
	}
	_$AI(e, t = this) {
		e = ir(this, e, t), ut(e) ? e === S || e == null || e === "" ? (this._$AH !== S && this._$AR(), this._$AH = S) : e !== this._$AH && e !== x && this._(e) : e._$litType$ === void 0 ? e.nodeType === void 0 ? ((e) => dt(e) || typeof e?.[Symbol.iterator] == "function")(e) ? this.k(e) : this._(e) : this.T(e) : this.$(e);
	}
	O(e) {
		return this._$AA.parentNode.insertBefore(e, this._$AB);
	}
	T(e) {
		this._$AH !== e && (this._$AR(), this._$AH = this.O(e));
	}
	_(e) {
		this._$AH !== S && ut(this._$AH) ? this._$AA.nextSibling.data = e : this.T(v.createTextNode(e)), this._$AH = e;
	}
	$(e) {
		let { values: t, _$litType$: n } = e, r = typeof n == "number" ? this._$AC(e) : (n.el === void 0 && (n.el = rr.createElement(tr(n.h, n.h[0]), this.options)), n);
		if (this._$AH?._$AD === r) this._$AH.p(t);
		else {
			let e = new ar(r, this), n = e.u(this.options);
			e.p(t), this.T(n), this._$AH = e;
		}
	}
	_$AC(e) {
		let t = dn.get(e.strings);
		return t === void 0 && dn.set(e.strings, t = new rr(e)), t;
	}
	k(t) {
		dt(this._$AH) || (this._$AH = [], this._$AR());
		let n = this._$AH, r, i = 0;
		for (let a of t) i === n.length ? n.push(r = new e(this.O(y()), this.O(y()), this, this.options)) : r = n[i], r._$AI(a), i++;
		i < n.length && (this._$AR(r && r._$AB.nextSibling, i), n.length = i);
	}
	_$AR(e = this._$AA.nextSibling, t) {
		for (this._$AP?.(!1, !0, t); e !== this._$AB;) {
			let t = it(e).nextSibling;
			it(e).remove(), e = t;
		}
	}
	setConnected(e) {
		this._$AM === void 0 && (this._$Cv = e, this._$AP?.(e));
	}
}, sr = class {
	get tagName() {
		return this.element.tagName;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	constructor(e, t, n, r, i) {
		this.type = 1, this._$AH = S, this._$AN = void 0, this.element = e, this.name = t, this._$AM = r, this.options = i, n.length > 2 || n[0] !== "" || n[1] !== "" ? (this._$AH = Array(n.length - 1).fill(/* @__PURE__ */ new String()), this.strings = n) : this._$AH = S;
	}
	_$AI(e, t = this, n, r) {
		let i = this.strings, a = !1;
		if (i === void 0) e = ir(this, e, t, 0), (a = !ut(e) || e !== this._$AH && e !== x) && (this._$AH = e);
		else {
			let r = e, o, s;
			for (e = i[0], o = 0; o < i.length - 1; o++) (s = ir(this, r[n + o], t, o)) === x && (s = this._$AH[o]), a ||= !ut(s) || s !== this._$AH[o], s === S ? e = S : e !== S && (e += (s ?? "") + i[o + 1]), this._$AH[o] = s;
		}
		a && !r && this.j(e);
	}
	j(e) {
		e === S ? this.element.removeAttribute(this.name) : this.element.setAttribute(this.name, e ?? "");
	}
}, cr = class extends sr {
	constructor() {
		super(...arguments), this.type = 3;
	}
	j(e) {
		this.element[this.name] = e === S ? void 0 : e;
	}
}, lr = class extends sr {
	constructor() {
		super(...arguments), this.type = 4;
	}
	j(e) {
		this.element.toggleAttribute(this.name, !!e && e !== S);
	}
}, ur = class extends sr {
	constructor(e, t, n, r, i) {
		super(e, t, n, r, i), this.type = 5;
	}
	_$AI(e, t = this) {
		if ((e = ir(this, e, t, 0) ?? S) === x) return;
		let n = this._$AH, r = e === S && n !== S || e.capture !== n.capture || e.once !== n.once || e.passive !== n.passive, i = e !== S && (n === S || r);
		r && this.element.removeEventListener(this.name, this, n), i && this.element.addEventListener(this.name, this, e), this._$AH = e;
	}
	handleEvent(e) {
		typeof this._$AH == "function" ? this._$AH.call(this.options?.host ?? this.element, e) : this._$AH.handleEvent(e);
	}
}, dr = class {
	constructor(e, t, n) {
		this.element = e, this.type = 6, this._$AN = void 0, this._$AM = t, this.options = n;
	}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AI(e) {
		ir(this, e);
	}
};
(0, rt.litHtmlPolyfillSupport)?.(rr, or), (rt.litHtmlVersions ??= []).push("3.3.3");
var ei = (e, t, n) => {
	let r = n?.renderBefore ?? t, i = r._$litPart$;
	if (i === void 0) {
		let e = n?.renderBefore ?? null;
		r._$litPart$ = i = new or(t.insertBefore(y(), e), e, void 0, n ?? {});
	}
	return i._$AI(e), i;
}, 
// ../node_modules/lit-element/lit-element.js
ti = globalThis, ni = class extends nt {
	constructor() {
		super(...arguments), this.renderOptions = { host: this }, this._$Do = void 0;
	}
	createRenderRoot() {
		let e = super.createRenderRoot();
		return this.renderOptions.renderBefore ??= e.firstChild, e;
	}
	update(e) {
		let t = this.render();
		this.hasUpdated || (this.renderOptions.isConnected = this.isConnected), super.update(e), this._$Do = ei(t, this.renderRoot, this.renderOptions);
	}
	connectedCallback() {
		super.connectedCallback(), this._$Do?.setConnected(!0);
	}
	disconnectedCallback() {
		super.disconnectedCallback(), this._$Do?.setConnected(!1);
	}
	render() {
		return x;
	}
};
ni._$litElement$ = !0, ni.finalized = !0, ti.litElementHydrateSupport?.({ LitElement: ni }), (0, ti.litElementPolyfillSupport)?.({ LitElement: ni }), (ti.litElementVersions ??= []).push("4.2.2");
// ../node_modules/@lit/reactive-element/decorators/property.js
var ri = {
	attribute: !0,
	type: String,
	converter: et,
	reflect: !1,
	hasChanged: g
}, ii = (e = ri, t, n) => {
	let { kind: r, metadata: i } = n, a = globalThis.litPropertyMetadata.get(i);
	if (a === void 0 && globalThis.litPropertyMetadata.set(i, a = /* @__PURE__ */ new Map()), r === "setter" && ((e = Object.create(e)).wrapped = !0), a.set(n.name, e), r === "accessor") {
		let { name: r } = n;
		return {
			set(n) {
				let i = t.get.call(this);
				t.set.call(this, n), this.requestUpdate(r, i, e, !0, n);
			},
			init(t) {
				return t !== void 0 && this.C(r, void 0, e, t), t;
			}
		};
	}
	if (r === "setter") {
		let { name: r } = n;
		return function(n) {
			let i = this[r];
			t.call(this, n), this.requestUpdate(r, i, e, !0, n);
		};
	}
	throw Error("Unsupported decorator location: " + r);
};
// ../node_modules/@lit/reactive-element/decorators/state.js
function ai(e) {
	return function(e) {
		return (t, n) => typeof n == "object" ? ii(e, t, n) : ((e, t, n) => {
			let r = t.hasOwnProperty(n);
			return t.constructor.createProperty(n, e), r ? Object.getOwnPropertyDescriptor(t, n) : void 0;
		})(e, t, n);
	}({
		...e,
		state: !0,
		attribute: !1
	});
}
// ../node_modules/lit-html/directive.js
var oi = {
	ATTRIBUTE: 1,
	CHILD: 2,
	PROPERTY: 3,
	BOOLEAN_ATTRIBUTE: 4,
	EVENT: 5,
	ELEMENT: 6
}, si = class {
	constructor(e) {}
	get _$AU() {
		return this._$AM._$AU;
	}
	_$AT(e, t, n) {
		this._$Ct = e, this._$AM = t, this._$Ci = n;
	}
	_$AS(e, t) {
		return this.update(e, t);
	}
	update(e, t) {
		return this.render(...t);
	}
}, 
// ../node_modules/lit-html/directives/unsafe-html.js
ci = class extends si {
	constructor(e) {
		if (super(e), this.it = S, e.type !== oi.CHILD) throw Error(this.constructor.directiveName + "() can only be used in child bindings");
	}
	render(e) {
		if (e === S || e == null) return this._t = void 0, this.it = e;
		if (e === x) return e;
		if (typeof e != "string") throw Error(this.constructor.directiveName + "() called with a non-string value");
		if (e === this.it) return this._t;
		this.it = e;
		let t = [e];
		return t.raw = t, this._t = {
			_$litType$: this.constructor.resultType,
			strings: t,
			values: []
		};
	}
};
ci.directiveName = "unsafeHTML", ci.resultType = 1;
// ../node_modules/lit-html/directives/unsafe-svg.js
var li = class extends ci {};
li.directiveName = "unsafeSVG", li.resultType = 2;
var ui = ((e) => (...t) => ({
	_$litDirective$: e,
	values: t
}))(li), 
// src/theme.ts
C = {
	panelTop: "rgba(18, 45, 80, 0.42)",
	panelBottom: "rgba(5, 14, 28, 0.96)",
	panelSolid: "rgba(10, 23, 44, 0.92)",
	border: "rgba(61, 126, 216, 0.35)",
	borderStrong: "rgba(61, 185, 255, 0.55)",
	textMain: "#e8f1ff",
	textSoft: "#9fb4d7",
	good: "#69eb57",
	green: "#69eb57",
	purple: "#b26cff",
	cyan: "#17ebff",
	blue: "#2aa7ff",
	softBlue: "#7ea2ff",
	yellow: "#ffd84d",
	danger: "#ff6b7d",
	shellTop: "rgba(7, 18, 35, 0.98)",
	shellBottom: "rgba(2, 11, 24, 0.98)"
}, 
// src/live-model.ts
di = [
	C.green,
	C.cyan,
	C.purple,
	C.softBlue
], ea = (e) => di[e % di.length] ?? C.green, ta = /^sensor\.ugos_bridge_host_(.+?)_cpu_usage_percent$/, na = /^sensor\.ugos_bridge_project_(.+?)_cpu_usage_percent$/, ra = /^sensor\.([a-z0-9_]+)_\1_cpu(?:_|$)/, ia = /^(?:sensor|binary_sensor)\.ugos_bridge_host_(.+?)_(?:array|bond|container|cooling|disk|filesystem|gpu|health|network|process|project|software|ups|vm)_/, aa = /^(?:container|process|project|vm)(?:_|$)/, oa = /^(?:container|project|vm)_/, sa = [
	"compose_project_",
	"docker_container_",
	"project_",
	"virtual_machine_",
	"virtual_machines_"
], ca = /^(?:sensor|binary_sensor)\.([a-z0-9_]+)_(?:array|bond|cooling|disk|filesystem|gpu|health|network|software|ups)_[a-z0-9][a-z0-9_]*_[a-z0-9_]+(?:_\d+)?$/, la = /^(?:sensor|binary_sensor)\.ugos_bridge_container_(.+?)_(cpu_usage_percent|memory_usage_bytes|running)$/, ua = /^(?:sensor|binary_sensor)\.ugos_bridge_vm_(.+?)_(cpu_usage_percent|memory_usage_bytes|running)$/, da = /^sensor\.ugos_bridge_process_(.+?)_(process_count|cpu_usage_percent|memory_usage_bytes|cpu_time_seconds)$/, eo = {
	cpu: "cpu_usage_percent",
	load1: "load_1",
	cpufreq: "cpu_frequency_mhz",
	memoryUsedBytes: "memory_used_bytes",
	memoryUsedPercent: "memory_used_percent",
	swapUsedPercent: "swap_used_percent",
	uptime: "uptime_seconds"
}, to = /* @__PURE__ */ new WeakMap(), no = /* @__PURE__ */ new WeakMap(), ro = (e) => {
	let t = to.get(e);
	return t || (t = {
		prefixEntries: /* @__PURE__ */ new Map(),
		computedResults: /* @__PURE__ */ new Map(),
		resolutionResults: /* @__PURE__ */ new Map(),
		booleanResults: /* @__PURE__ */ new Map()
	}, to.set(e, t)), t;
}, w = (e) => {
	let t = ro(e);
	return t.keys ||= Object.keys(e), t.keys;
}, T = (e) => {
	let t = ro(e);
	return t.entries ||= Object.entries(e), t.entries;
}, E = (e) => {
	let t = ro(e);
	return t.values ||= Object.values(e), t.values;
}, io = (e, t) => {
	let n = ro(e), r = n.prefixEntries.get(t);
	if (r) return r;
	let i = T(e).filter(([e]) => e.startsWith(t));
	return n.prefixEntries.set(t, i), i;
}, D = (e, t) => Array.from(new Map(t.flatMap((t) => io(e, t))).entries()), O = (e, t) => t.find((t) => em(e[t])), k = (e, t, n, r = "sensor.") => {
	let i = G(n);
	return T(e).filter(([e, n]) => {
		if (!e.startsWith(r)) return !1;
		let a = e.toLowerCase();
		return G(L(n, "name") ?? "") === i || a.includes(`_${t}_${i}_`) || a.includes(`ugos_bridge_${t}_${i}_`);
	});
}, A = (e, t) => P(e, t) ?? P(e, {
	...t,
	unit: void 0
}), j = (e, t, n) => {
	let r = ro(e), i = r.computedResults.get(t);
	if (i !== void 0) return i;
	let a = n();
	return r.computedResults.set(t, a), a;
}, M = (e, t, n) => {
	let r = ro(e);
	if (r.resolutionResults.has(t)) return r.resolutionResults.get(t);
	let i = n();
	return r.resolutionResults.set(t, i), i;
}, ao = (e) => {
	if (!e) return;
	let t = no.get(e), n = typeof e.attributes.friendly_name == "string" ? e.attributes.friendly_name : "", r = function(e) {
		if (!e) return;
		let t = e.trim();
		return t === "°C" || t === "ºC" || t === "Â°C" || t === "В°C" ? "°C" : t || void 0;
	}(typeof e.attributes.unit_of_measurement == "string" ? e.attributes.unit_of_measurement : void 0);
	return !t || t.friendlyName !== n || t.unit !== r ? (t = {
		friendlyName: n,
		friendlyNameLower: n.toLowerCase(),
		state: e.state,
		unit: r
	}, no.set(e, t)) : t.state !== e.state && (t.state = e.state, t.parsedNumber = void 0, t.textState = void 0), t;
}, oo = () => ({ samples: [] }), so = (e, t, n) => {
	let r = e?.states;
	if (!r) return null;
	to.delete(r);
	let i = dc(r, t?.host);
	if (!i) return null;
	let a = `ugos_bridge_host_${i}`, o = N(r, i, "cpu"), s = N(r, i, "memoryUsedBytes"), c = ou(r, i, "cpu") ?? 0, l = su(r, i), u = l.value, d = ou(r, i, "cpufreq"), f = ou(r, i, "uptime") ?? 0, p = ou(r, i, "memoryUsedBytes") ?? 0, m = ou(r, i, "memoryUsedPercent") ?? 0, ee = ou(r, i, "swapUsedPercent") ?? 0, te = rl(p, m, t?.memoryTotalBytes), ne = tl(r, i, t?.host), re = as(r, o), ie = os(r, s, te, p), ae = sp(r, i), oe = ls(ae, r[o ?? ""]), se = oc(r, i), ce = of(se, [
		"cpu",
		"package",
		"soc",
		"core",
		"tctl"
	]), le = uc(r, i), h = iu(r, i, a)[0], ue = h === void 0 ? void 0 : cd(r, i, a, h, "busy"), de = h === void 0 ? void 0 : cd(r, i, a, h, "current"), et = h === void 0 ? void 0 : cd(r, i, a, h, "max"), g = h === void 0 ? void 0 : eg(r, i, a, h), tt = h === void 0 ? void 0 : I(r, de), nt = h === void 0 ? void 0 : I(r, et), rt = of(se, [
		"gpu",
		"graphics",
		"igpu",
		"intel"
	]), it = h === void 0 ? [] : ld(r, i, a, h, [
		ue,
		de,
		et
	]), at = ss(r, it), ot = cs(r, it), st = il(rc(r, i), t?.storageFilesystems), _ = sl(r, i, a).map((e) => lo(r, i, ne, e)).filter((e) => e !== null).sort((e, t) => e.name.localeCompare(t.name)), ct = uo(ic(r, i), st, _), lt = ol(ae), v = Array.from(new Set(lt)).map((e) => es(ae, e)).filter((e) => e !== null).sort((e, t) => t.cpuPercent - e.cpuPercent || e.title.localeCompare(t.title)), y = ll(r, i, a), ut = ul(r, i, a), dt = al(dl(Array.from(/* @__PURE__ */ new Set([...y, ...ut])).sort(), t?.networkInterfaces), t?.networkInterfaces), en = dt.map((e) => y.includes(e) ? tc(r, i, e, se) : nc(r, i, e, se)).filter((e) => e !== null).sort((e, t) => e.name.localeCompare(t.name)), tn = dt.filter((e) => y.includes(e)), nn = tn.length > 0 ? tn : y, rn = nn.reduce((e, t) => e + (I(r, id(r, i, t, "rx")) ?? 0) * 8, 0), an = nn.reduce((e, t) => e + (I(r, id(r, i, t, "tx")) ?? 0) * 8, 0), on = eu(dt), sn = Object.fromEntries(on.map((e) => [e, nu(r, i, e)])), cn = (o ? r[o]?.last_updated : void 0) ?? (o ? r[o]?.last_changed : void 0) ?? `${c}:${m}:${g ?? 0}:${rn}:${an}:${JSON.stringify(sn)}`, ln = nf(n, {
		key: cn,
		timestampLabel: s_(cn),
		cpuPercent: c,
		ramPercent: m,
		gpuPercent: g ?? 0,
		load1: u,
		networkBpsBySlug: sn
	}), b = rf(ln.samples.map((e) => e.cpuPercent), c, 12), un = rf(ln.samples.map((e) => e.ramPercent), m, 12), x = rf(ln.samples.map((e) => e.gpuPercent), g ?? 0, 12), S = rf(ln.samples.map((e) => e.load1), u, 12), dn = af(ln.samples, on, sn), er = on.map((e, t) => ({
		key: e,
		label: d_(e),
		color: ru(e, t),
		currentBps: sn[e] ?? 0,
		series: dn.map((t) => t.totalsByInterface[e] ?? 0)
	})), tr = [
		{
			kind: "cpu",
			title: "CPU",
			accent: C.blue,
			valuePercent: c,
			temperatureCelsius: ce,
			fanSpeeds: le.cpu.length > 0 ? le.cpu : void 0,
			series: b
		},
		{
			kind: "ram",
			title: "RAM",
			accent: C.purple,
			valuePercent: m,
			usedBytes: p,
			totalBytes: te,
			series: un
		},
		...g === void 0 ? [] : [{
			kind: "gpu",
			title: "GPU",
			accent: C.green,
			valuePercent: g,
			temperatureCelsius: rt,
			series: x
		}],
		{
			kind: "system-load",
			title: "System Load",
			accent: C.softBlue,
			value: u,
			valuePercent: l.valuePercent,
			valueText: l.valueText,
			unit: l.unit,
			statusText: l.statusText,
			fanSpeeds: le.system.length > 0 ? le.system : void 0,
			series: S
		},
		{
			kind: "network",
			title: "Network",
			accent: C.green,
			downloadBps: rn,
			uploadBps: an
		}
	], nr = co({
		cpuFans: le.cpu,
		cpuFrequencyMHz: d,
		cpuPercent: c,
		cpuSeries: b,
		cpuTemperature: ce,
		gpuBusyPercent: g,
		gpuCurrentMHz: tt,
		gpuMaxMHz: nt,
		gpuSeries: x,
		gpuTemperature: rt,
		load1: u,
		loadValueText: l.valueText,
		memoryTotalBytes: te,
		memoryUsedBytes: p,
		memoryUsedPercent: m,
		ramSeries: un,
		swapUsedPercent: ee,
		uptimeSeconds: f
	}), rr = cp(i);
	return {
		history: ln,
		watchEntityIds: lp(r, rr, t?.ipEntity, i),
		watchPrefixes: rr,
		model: {
			deviceInfo: {
				model: t?.deviceModel ?? "UGREEN NAS",
				ugosVersion: t?.ugosVersion ?? "Unavailable",
				hostname: ne,
				ipAddress: nl(r, t),
				uptimeSeconds: f,
				lastUpdated: c_(cn)
			},
			hardwareSummary: tr,
			hardwareDetails: nr,
			drives: _,
			storagePools: ct,
			dockerProjects: v,
			dockerTotals: {
				totalContainers: v.reduce((e, t) => e + t.totalContainers, 0),
				runningContainers: v.reduce((e, t) => e + t.runningContainers, 0),
				totalProjects: v.length,
				onlineProjects: v.filter((e) => e.status === "up").length
			},
			networkInterfaces: en,
			networkTrafficHistory: dn,
			networkTrafficLines: er,
			cpuCores: re,
			ramBreakdown: ie,
			gpuEngines: at,
			gpuStats: ot,
			topProcesses: oe
		}
	};
}, co = ({ cpuFans: e, cpuFrequencyMHz: t, cpuPercent: n, cpuSeries: r, cpuTemperature: i, gpuBusyPercent: a, gpuCurrentMHz: o, gpuMaxMHz: s, gpuSeries: c, gpuTemperature: l, load1: u, loadValueText: d, memoryTotalBytes: f, memoryUsedBytes: p, memoryUsedPercent: m, ramSeries: ee, swapUsedPercent: te, uptimeSeconds: ne }) => {
	let re = [{
		key: "cpu",
		title: "CPU",
		subtitle: "System Processor",
		accent: C.blue,
		utilizationPercent: n,
		series: r,
		detailRows: [
			{
				label: "Load (1m)",
				value: d
			},
			{
				label: "Frequency",
				value: t ? `${Math.round(t)} MHz` : "Unavailable"
			},
			{
				label: "Temperature",
				value: i === void 0 ? "Unavailable" : `${Math.round(i)}°C`
			},
			...e.map((e) => ({
				label: e.label,
				value: `${Math.round(e.rpm)} RPM`
			})),
			{
				label: "Uptime",
				value: l_(ne)
			}
		]
	}, {
		key: "ram",
		title: "RAM",
		subtitle: "System Memory",
		accent: C.purple,
		utilizationPercent: m,
		series: ee,
		detailRows: [
			{
				label: "Used",
				value: u_(p)
			},
			{
				label: "Total",
				value: u_(f)
			},
			{
				label: "Usage",
				value: `${m.toFixed(m >= 10 ? 1 : 2)}%`
			},
			{
				label: "Swap Used",
				value: `${te.toFixed(te >= 10 ? 1 : 2)}%`
			}
		]
	}];
	return a !== void 0 && re.push({
		key: "gpu",
		title: "GPU",
		subtitle: "Integrated Graphics",
		accent: C.green,
		utilizationPercent: a,
		series: c,
		detailRows: [
			{
				label: "Current",
				value: o ? `${Math.round(o)} MHz` : "Unavailable"
			},
			{
				label: "Max",
				value: s ? `${Math.round(s)} MHz` : "Unavailable"
			},
			{
				label: "Temperature",
				value: l === void 0 ? "Unavailable" : `${Math.round(l)}°C`
			},
			{
				label: "Source",
				value: "UGOS Bridge MQTT"
			}
		]
	}), re;
}, lo = (e, t, n, r) => {
	let i = uu(e, t, r, "size"), a = I(e, i), o = I(e, uu(e, t, r, "temperature")), s = I(e, uu(e, t, r, "read")), c = I(e, uu(e, t, r, "write")), l = I(e, uu(e, t, r, "busy")), u = tm(e, du(e, t, r, "model")), d = ah(tm(e, du(e, t, r, "type")));
	if (a === void 0 && o === void 0 && s === void 0 && c === void 0 && l === void 0 && u === void 0 && d === void 0) return null;
	let f = ih(u), p = L(e[i ?? ""], "name"), m = tg(e[i ?? ""], "Size", n) ?? p ?? a_(r);
	return {
		name: d === "hdd" ? `${f ?? m} ${(p ?? r).toUpperCase()}` : f ?? m,
		model: d ? d.toUpperCase() : o === void 0 ? "Disk" : "Physical Disk",
		capacityBytes: a ?? 0,
		temperatureCelsius: o,
		readBytesPerSecond: s,
		writeBytesPerSecond: c,
		busyPercent: l,
		status: cf(o),
		mediaType: d,
		diskSlug: r,
		deviceName: p,
		deviceModel: f ?? void 0
	};
}, uo = (e, t, n) => {
	if (e.length === 0) return t.map((e, t) => ({
		key: e.slug,
		name: sh(i_(e.slug)),
		layout: e.readOnly ? "Filesystem | Read-only" : "Filesystem",
		status: e.readOnly ? "warning" : "healthy",
		usedBytes: e.usedBytes,
		totalBytes: e.totalBytes,
		accent: ea(t)
	}));
	let r = [...t];
	return e.map((t, i) => {
		let a = r.findIndex((e) => Math.abs(e.totalBytes - t.sizeBytes) / Math.max(t.sizeBytes, 1) < .05), o = a >= 0 ? r.splice(a, 1)[0] : void 0, s = ch(t, n), c = o ? sh(i_(o.slug)) : void 0, l = oh(t.level), u = ec(t.members, n), d = u.length === 0 && e.length === 1 ? n.map((e) => e.diskSlug).filter((e) => !!e) : u;
		return {
			key: t.slug,
			name: s ?? c ?? t.name,
			layout: [l, c].filter(Boolean).join(" | ") || `${t.slug.toUpperCase()} Array`,
			driveCountText: lh(t.activeDisks, t.totalDisks),
			status: t.degradedDisks > 0 ? "degraded" : o?.readOnly ? "warning" : "healthy",
			usedBytes: o?.usedBytes ?? 0,
			totalBytes: o?.totalBytes ?? t.sizeBytes,
			accent: ea(i),
			driveSlugs: d
		};
	});
}, es = (e, t) => {
	let n = ef(e, t), r = dd(e, t, "cpu"), i = e[n ?? ""], a = R(i, "cpu_usage_percent") ?? I(e, r), o = R(i, "memory_usage_bytes") ?? I(e, dd(e, t, "memory")), s = R(i, "total_containers") ?? I(e, dd(e, t, "total")), c = R(i, "running_containers") ?? I(e, dd(e, t, "running"));
	if (a === void 0 || o === void 0 || s === void 0 || c === void 0) return null;
	let l = ts(t, rs(e, t, n ?? r)), u = ns(t, o, l);
	return {
		key: t,
		title: dh(L(i, "project") ?? tg(i, "CPU", "") ?? tg(e[r ?? ""], "CPU", "") ?? t.split("_").filter(Boolean).map(o_).join(" ")),
		cpuPercent: a,
		memoryBytes: u,
		runningContainers: Math.round(c),
		totalContainers: Math.round(s),
		status: c <= 0 ? "down" : c < s ? "partial" : "up",
		containers: l
	};
}, ts = (e, t) => e === "virtual_machines" ? t.map((e) => e.running ? e : {
	...e,
	memoryBytes: 0
}) : t, ns = (e, t, n) => e !== "virtual_machines" || n.length === 0 ? t : n.reduce((e, t) => e + (t.running ? t.memoryBytes : 0), 0), rs = (e, t, n) => {
	let r = z(e[n ?? ""], "containers");
	if (r.length > 0) return r.map((e, n) => is(e, t, n)).filter((e) => e !== null).sort((e, t) => Number(t.running) - Number(e.running) || t.cpuPercent - e.cpuPercent || t.memoryBytes - e.memoryBytes || e.name.localeCompare(t.name));
	let i = /* @__PURE__ */ new Map();
	for (let [n, r] of T(e)) {
		if (!em(r)) continue;
		let e = la.exec(n) ?? ua.exec(n), a = cg(r), o = e?.[2] ?? a?.metric, s = L(r, "container"), c = sg(L(r, "project_slug") ?? L(r, "project")), l = L(r, "image"), u = L(r, "status"), d = L(r, "state"), f = nm(r, "running");
		if (!(s || l !== void 0 || u !== void 0 || d !== void 0 || f !== void 0 || R(r, "memory_current_bytes") !== void 0 || R(r, "memory_limit_bytes") !== void 0 || o !== void 0)) continue;
		let p = a?.key ?? G(s ?? L(r, "container_slug") ?? L(r, "container_id") ?? e?.[1] ?? n), m = i.get(p) ?? { key: p };
		m.projectSlug = c ?? m.projectSlug ?? e_(p, r, t), m.name = s ?? m.name ?? a?.name, m.image = m.image ?? l, m.status = m.status ?? u, m.state = m.state ?? d ?? (o === "running" ? ug(r) : void 0), m.memoryCurrentBytes = m.memoryCurrentBytes ?? R(r, "memory_current_bytes"), m.memoryLimitBytes = m.memoryLimitBytes ?? R(r, "memory_limit_bytes"), m.cpuPercent = R(r, "cpu_usage_percent") ?? (o === "cpu_usage_percent" ? H(r.state) : void 0) ?? m.cpuPercent ?? 0, m.memoryBytes = R(r, "memory_usage_bytes") ?? (o === "memory_usage_bytes" ? H(r.state) : void 0) ?? m.memoryBytes ?? 0, m.running = f ?? (o === "running" ? dg(r, m.state) : void 0) ?? m.running, i.set(p, m);
	}
	return Array.from(i.values()).filter((e) => e.projectSlug === void 0 ? t_(e, t) : e.projectSlug === t).map((e) => ({
		key: e.key,
		name: e.name ?? a_(e.key),
		image: e.image ?? "Unknown",
		status: e.status ?? "Unavailable",
		state: e.state ?? "unknown",
		running: e.running ?? !1,
		cpuPercent: e.cpuPercent ?? 0,
		memoryBytes: e.memoryBytes ?? 0,
		memoryCurrentBytes: e.memoryCurrentBytes,
		memoryLimitBytes: e.memoryLimitBytes
	})).sort((e, t) => Number(t.running) - Number(e.running) || t.cpuPercent - e.cpuPercent || t.memoryBytes - e.memoryBytes || e.name.localeCompare(t.name));
}, is = (e, t, n) => {
	let r = sg(B(e, [
		"project_slug",
		"project",
		"ProjectSlug",
		"Project"
	]));
	if (r !== void 0 && r !== t) return null;
	let i = B(e, [
		"name",
		"container",
		"Name",
		"Container"
	]), a = B(e, [
		"container_slug",
		"key",
		"ContainerSlug",
		"Key"
	]) ?? G(i ?? B(e, ["container_id", "ContainerID"]) ?? `container_${n}`);
	return {
		key: a,
		name: i ?? a_(a),
		image: B(e, ["image", "Image"]) ?? "Unknown",
		status: B(e, ["status", "Status"]) ?? "Unavailable",
		state: B(e, ["state", "State"]) ?? "unknown",
		running: am(e, ["running", "Running"]) ?? B(e, ["state", "State"])?.toLowerCase() === "running",
		cpuPercent: V(e, [
			"cpu_usage_percent",
			"cpuPercent",
			"CPUUsagePercent",
			"CPUPercent"
		]) ?? 0,
		memoryBytes: V(e, [
			"memory_usage_bytes",
			"memoryBytes",
			"MemoryUsageBytes",
			"MemoryBytes"
		]) ?? 0,
		memoryCurrentBytes: V(e, [
			"memory_current_bytes",
			"memoryCurrentBytes",
			"MemoryCurrentBytes"
		]),
		memoryLimitBytes: V(e, [
			"memory_limit_bytes",
			"memoryLimitBytes",
			"MemoryLimitBytes"
		])
	};
}, as = (e, t) => {
	let n = [];
	return z(e[t ?? ""], "cpu_cores").forEach((e, t) => {
		let r = B(e, ["name"]) ?? `cpu${t}`, i = V(e, ["usage_percent", "UsagePercent"]);
		i !== void 0 && n.push({
			key: G(r) || `cpu_${t}`,
			name: rg(r),
			usagePercent: i,
			currentMHz: V(e, ["current_mhz", "CurrentMHz"]),
			minMHz: V(e, ["min_mhz", "MinMHz"]),
			maxMHz: V(e, ["max_mhz", "MaxMHz"]),
			governor: B(e, ["governor", "Governor"])
		});
	}), n.sort(ig);
}, os = (e, t, n, r) => {
	let i = e[t ?? ""], a = R(i, "memory_total_bytes") ?? n, o = R(i, "memory_used_bytes") ?? r, s = R(i, "memory_buffers_bytes"), c = R(i, "memory_cached_bytes"), l = R(i, "swap_used_bytes"), u = R(i, "swap_total_bytes");
	return [
		{
			key: "total",
			label: "Total",
			valueBytes: a
		},
		{
			key: "used",
			label: "Used",
			valueBytes: o,
			totalBytes: a
		},
		...s === void 0 ? [] : [{
			key: "buffers",
			label: "Buffers",
			valueBytes: s,
			totalBytes: a
		}],
		...c === void 0 ? [] : [{
			key: "cached",
			label: "Cached",
			valueBytes: c,
			totalBytes: a
		}],
		...l === void 0 ? [] : [{
			key: "swap_used",
			label: "Swap Used",
			valueBytes: l,
			totalBytes: u
		}],
		...u === void 0 ? [] : [{
			key: "swap_total",
			label: "Swap Total",
			valueBytes: u
		}]
	];
}, ss = (e, t) => {
	let n = /* @__PURE__ */ new Map();
	for (let r of t) z(e[r], "engines").forEach((e, t) => {
		let r = B(e, ["name", "Name"]), i = V(e, ["busy_percent", "BusyPercent"]);
		if (!r || i === void 0) return;
		let a = G(r) || `engine_${t}`, o = {
			key: a,
			label: ag(r),
			busyPercent: i,
			semaPercent: V(e, ["sema_percent", "SemaPercent"]),
			waitPercent: V(e, ["wait_percent", "WaitPercent"])
		}, s = n.get(a);
		(!s || o.busyPercent > s.busyPercent) && n.set(a, o);
	});
	return Array.from(n.values()).sort((e, t) => t.busyPercent - e.busyPercent || e.label.localeCompare(t.label));
}, cs = (e, t) => {
	let n = /* @__PURE__ */ new Map();
	for (let r of t) z(e[r], "stats").forEach((e, t) => {
		let r = V(e, ["value", "Value"]);
		if (r === void 0) return;
		let i = B(e, ["key", "Key"]) ?? `stat_${t}`;
		n.set(i, {
			key: i,
			label: B(e, ["label", "Label"]) ?? og(i),
			value: r,
			unit: B(e, ["unit", "Unit"])
		});
	});
	return Array.from(n.values());
}, ls = (e, t) => {
	let n = z(t, "top_processes").map((e, t) => us(e, t)).filter((e) => e !== null);
	if (n.length > 0) return ds(n);
	let r = /* @__PURE__ */ new Map();
	for (let [t, n] of T(e)) {
		let e = da.exec(t), i = e?.[2], a = H(n.state), o = L(n, "name"), s = R(n, "process_count"), c = R(n, "cpu_time_seconds"), l = R(n, "cpu_usage_percent"), u = R(n, "memory_usage_bytes");
		if (!(s !== void 0 || c !== void 0 || o !== void 0 && ng(n).includes("process") && l !== void 0 && u !== void 0 || e !== null)) continue;
		let d = G(o ?? e?.[1] ?? t), f = r.get(d) ?? {
			key: d,
			name: o ?? tg(n, "", "") ?? a_(e?.[1] ?? d),
			processCount: 0,
			cpuPercent: 0,
			memoryBytes: 0
		};
		f.name = o ?? f.name, f.processCount = Math.round(s ?? (i === "process_count" ? a : void 0) ?? f.processCount), f.cpuPercent = l ?? (i === "cpu_usage_percent" ? a : void 0) ?? f.cpuPercent, f.memoryBytes = u ?? (i === "memory_usage_bytes" ? a : void 0) ?? f.memoryBytes, f.cpuTimeSeconds = c ?? (i === "cpu_time_seconds" ? a : void 0) ?? f.cpuTimeSeconds, r.set(d, f);
	}
	return ds(Array.from(r.values()));
}, us = (e, t) => {
	let n = B(e, ["name", "Name"]), r = V(e, [
		"cpu_usage_percent",
		"cpu_percent",
		"CPUPercent"
	]), i = V(e, [
		"memory_usage_bytes",
		"memory_bytes",
		"MemoryBytes"
	]);
	if (!n && r === void 0 && i === void 0) return null;
	let a = G(n ?? `process_${t}`);
	return {
		key: a,
		name: n ?? a_(a),
		processCount: Math.round(V(e, ["process_count", "ProcessCount"]) ?? 0),
		cpuPercent: r ?? 0,
		memoryBytes: i ?? 0,
		cpuTimeSeconds: V(e, ["cpu_time_seconds", "CPUTimeSeconds"])
	};
}, ds = (e) => e.sort((e, t) => t.cpuPercent - e.cpuPercent || t.memoryBytes - e.memoryBytes || t.processCount - e.processCount || e.name.localeCompare(t.name)).slice(0, 10), ec = (e, t) => {
	if (e.length === 0) return [];
	let n = /* @__PURE__ */ new Map();
	return t.filter((e) => !!e.diskSlug).forEach((e) => {
		let t = e.diskSlug;
		for (let r of [t, e.deviceName ?? ""].flatMap(r_)) n.set(r, t);
	}), Array.from(new Set(e.flatMap((e) => r_(e)).map((e) => n.get(e)).filter((e) => !!e)));
}, tc = (e, t, n, r) => {
	let i = id(e, t, n, "rx"), a = id(e, t, n, "tx"), o = I(e, i), s = I(e, a), c = I(e, id(e, t, n, "speed")), l = ad(e, t, n);
	return o === void 0 && s === void 0 && c === void 0 && !l ? null : {
		name: d_(n),
		status: sm(e[l ?? ""]) ? "up" : "down",
		linkSpeedMbps: c ?? void 0,
		temperatureCelsius: sf(r, n),
		downloadBps: (o ?? 0) * 8,
		uploadBps: (s ?? 0) * 8
	};
}, nc = (e, t, n, r) => {
	let i = I(e, od(e, t, n, "speed")), a = sd(e, t, n), o = nu(e, t, n);
	return i === void 0 && !a ? null : {
		name: d_(n),
		status: sm(e[a ?? ""]) ? "up" : "down",
		linkSpeedMbps: i ?? void 0,
		temperatureCelsius: sf(r, n),
		downloadBps: o / 2,
		uploadBps: o / 2
	};
}, rc = (e, t) => cl(e, t).map((n) => {
	let r = ed(e, t, n, "used"), i = ed(e, t, n, "free"), a = I(e, r), o = I(e, i);
	return a === void 0 || o === void 0 ? null : {
		slug: n,
		name: tg(e[r ?? ""], "Used", "") ?? i_(n),
		usedBytes: a,
		freeBytes: o,
		totalBytes: a + o,
		readOnly: sm(e[td(e, t, n) ?? ""])
	};
}).filter((e) => e !== null).sort((e, t) => e.name.localeCompare(t.name)), ic = (e, t) => {
	let n = au(e, t), r = [];
	for (let i of n) {
		let n = nd(e, t, i, "size"), a = I(e, n), o = I(e, nd(e, t, i, "degraded")) ?? 0, s = I(e, nd(e, t, i, "active")), c = I(e, nd(e, t, i, "total")), l = I(e, nd(e, t, i, "sync")), u = rd(e, t, i, "level"), d = tm(e, u);
		if (a === void 0 && s === void 0 && c === void 0 && l === void 0 && d === void 0) continue;
		let f = im([
			e[n ?? ""],
			e[u ?? ""],
			e[nd(e, t, i, "active") ?? ""],
			e[nd(e, t, i, "total") ?? ""],
			e[nd(e, t, i, "degraded") ?? ""]
		], "members");
		r.push({
			slug: i,
			name: tg(e[n ?? ""], "Size", "") ?? tg(e[u ?? ""], "Level", "") ?? i.toUpperCase(),
			sizeBytes: a ?? 0,
			degradedDisks: Math.round(o),
			activeDisks: s === void 0 ? void 0 : Math.round(s),
			totalDisks: c === void 0 ? void 0 : Math.round(c),
			syncPercent: l,
			level: d,
			members: f
		});
	}
	return r.sort((e, t) => e.name.localeCompare(t.name));
}, ac = (e, t) => j(e, `hostRootEntries:${t}`, () => T(e).filter(([e]) => up(e, t))), oc = (e, t) => j(e, `temperatures:${t}`, () => {
	let n = [
		`sensor.ugos_bridge_host_${t}_`,
		`sensor.${t}_`,
		"sensor.ugos_bridge_disk_",
		"sensor.ugos_bridge_gpu_"
	];
	return T(e).filter(([e, t]) => e.startsWith("sensor.") && n.some((t) => e.startsWith(t)) && (e.endsWith("_temperature_celsius") || U(t, ["temperature"]))).map(([e, t]) => {
		let n = H(t.state);
		return n === void 0 ? null : {
			entityId: e,
			label: `${W(t)} ${e}`.trim().toLowerCase(),
			value: n
		};
	}).filter((e) => e !== null);
}), sc = (e, t) => {
	if (!t || !e.startsWith("sensor.")) return !1;
	let n = cm(t)?.toLowerCase();
	return n !== void 0 && n !== "rpm" ? !1 : n === "rpm" || /_fan_speed(?:_rpm)?(?:_\d+)?$/.test(e) || /\bfan speed\b/i.test(W(t)) || Object.hasOwn(t.attributes, "fan_speed_rpm");
}, cc = (e, t, n) => {
	let r = L(t, "device_type");
	if (r !== void 0 && r.toLowerCase() !== "host") return !1;
	let i = L(t, "host");
	if (i !== void 0) return G(i) === n;
	let a = /^sensor\.ugos_bridge_host_(.+?)_sensor_/.exec(e)?.[1] ?? /^sensor\.(?:ugos_bridge_host_)?(.+?)_health_/.exec(e)?.[1];
	if (a !== void 0) return a === n;
	let o = G(W(t)), s = /^(.+?)_health_/.exec(o)?.[1];
	if (s !== void 0) return s === n;
	let c = /^(?:sensor_|cooling_|(?:cpu|sys(?:tem)?|chassis|case)_?fan(?:_|\d|$))/;
	return [e.replace(/^sensor\.(?:ugos_bridge_host_)?/, ""), o].some((e) => {
		if (!e.startsWith(`${n}_`)) return !1;
		let t = e.slice(n.length + 1).replace(RegExp(`^${K(n)}_`), "");
		return c.test(t);
	});
}, lc = (e) => {
	let t = G(e), n = /(?:^|_)cpu_?fan(?:_?(\d+))?(?:_|$)/.exec(t);
	if (n) return {
		group: "cpu",
		label: `CPU Fan${n[1] ? ` ${n[1]}` : ""}`
	};
	let r = /(?:^|_)(sys(?:tem)?|chassis|case)_?fan(?:_?(\d+))?(?:_|$)/.exec(t);
	if (r) return {
		group: "system",
		label: `${r[1] === "chassis" ? "Chassis" : r[1] === "case" ? "Case" : "System"} Fan${r[2] ? ` ${r[2]}` : ""}`
	};
}, uc = (e, t) => {
	let n = {
		cpu: [],
		system: []
	};
	for (let [r, i] of T(e)) {
		if (!sc(r, i) || !cc(r, i, t)) continue;
		let e = H(i.state.trim());
		if (e === void 0 || e < 0) continue;
		let a = [
			L(i, "label"),
			L(i, "name"),
			L(i, "sensor"),
			W(i),
			r
		].map((e) => e ? lc(e) : void 0).find((e) => e !== void 0);
		a && n[a.group].push({
			key: r,
			label: a.label,
			rpm: e
		});
	}
	for (let e of Object.values(n)) e.sort((e, t) => e.label.localeCompare(t.label, "en", { numeric: !0 }) || e.key.localeCompare(t.key));
	return n;
}, dc = (e, t) => j(e, `hostSlug:${t ?? ""}`, () => {
	if (t) {
		let n = el(t);
		if (tp(e, n) || np(e, n)) return n;
	}
	let n = rp(e), r = n[0];
	if (!r) return null;
	if (!t) return n.find((t) => !ip(e, t)) ?? r;
	let i = el(t);
	return n.find((e) => e === i) ?? r;
}), el = (e) => {
	let t = G(e);
	for (let e of ["sensor_", "binary_sensor_"]) if (t.startsWith(e)) {
		t = t.slice(e.length);
		break;
	}
	t.startsWith("ugos_bridge_host_") && (t = t.slice(17));
	for (let e of [
		"_cpu_usage_percent",
		"_cpu_frequency_mhz",
		"_load_1",
		"_memory_used_bytes",
		"_memory_used_percent",
		"_swap_used_percent",
		"_uptime_seconds"
	]) if (t.endsWith(e)) return t.slice(0, -e.length);
	return t;
}, tl = (e, t, n) => lg(tg(e[N(e, t, "cpu") ?? ""], "CPU", "") ?? n?.trim() ?? a_(t)), nl = (e, t) => {
	if (t?.ipEntity) {
		let n = e[t.ipEntity]?.state;
		if (n && n !== "unknown" && n !== "unavailable") return n;
	}
	return t?.ipAddress?.trim() || "Unavailable";
}, rl = (e, t, n) => n && n > 0 ? n : t > 0 ? Math.max(e, Math.round(e / (t / 100))) : e, il = (e, t) => {
	if (t && t.length > 0) {
		let n = e.filter((e) => tf(e.slug, e.name, t));
		if (n.length > 0) return n;
	}
	let n = e.filter((e) => e.name !== "/");
	return n.length > 0 ? n : e;
}, al = (e, t) => {
	if (!t || t.length === 0) return e.filter((e) => e !== "lo");
	let n = t.map((e) => G(e)), r = e.filter((e) => n.includes(G(e)));
	return r.length > 0 ? r : e;
}, ol = (e) => j(e, "projectSlugs", () => {
	let t = w(e).map((e) => na.exec(e)?.[1]).filter((e) => !!e), n = io(e, "sensor.compose_project_").map(([, e]) => uh(e)).filter((e) => !!e), r = T(e).filter(([e, t]) => e.startsWith("sensor.") && (L(t, "project_slug") !== void 0 || L(t, "project") !== void 0)).map(([, e]) => sg(L(e, "project_slug") ?? L(e, "project"))).filter((e) => !!e);
	return Array.from(/* @__PURE__ */ new Set([
		...t,
		...n,
		...r
	])).sort();
}), sl = (e, t, n) => j(e, `diskSlugs:${t}:${n}`, () => {
	let r = dp(e, t, n, "disk", eh), i = [
		...F(e, RegExp(`^sensor\\.${K(n)}_disk_(.+?)_size_bytes$`)),
		...F(e, /^sensor\.ugos_bridge_disk_(.+?)_size_bytes$/),
		...F(e, RegExp(`^sensor\\.${K(n)}_disk_(.+?)_(?:size_bytes|read_bytes_per_second|write_bytes_per_second|busy_percent|model|vendor|serial|media_type)(?:_\\d+)?$`))
	], a = Array.from(/* @__PURE__ */ new Set([...r, ...i])).sort();
	if (a.length > 0) return a;
	let o = w(e).map((e) => e.match(RegExp(`^sensor\\.${K(t)}_disk_([^_]+)_`))?.[1]).filter((e) => !!e), s = E(e).map((e) => lm(e, t, [
		"Size",
		"Busy",
		"Read Throughput",
		"Write Throughput"
	])).filter((e) => e !== void 0 && eh(e)), c = E(e).filter((e) => R(e, "size_bytes") !== void 0 || R(e, "read_bytes_per_second") !== void 0 || R(e, "write_bytes_per_second") !== void 0).map((e) => G(L(e, "name") ?? "")).filter((e) => eh(e));
	return Array.from(/* @__PURE__ */ new Set([
		...r,
		...i,
		...o,
		...s,
		...c
	])).sort();
}), cl = (e, t) => j(e, `filesystemSlugs:${t}`, () => {
	let n = [
		...F(e, RegExp(`^sensor\\.ugos_bridge_host_${K(t)}_filesystem_(.+?)_used_bytes$`)),
		...F(e, /^sensor\.ugos_bridge_filesystem_(.+?)_used_bytes$/),
		...F(e, RegExp(`^(?:sensor|binary_sensor)\\.ugos_bridge_host_${K(t)}_filesystem_(.+?)_(?:used_bytes|free_bytes|used_percent|read_only)(?:_\\d+)?$`))
	], r = RegExp(`^(?:sensor|binary_sensor)\\.${K(t)}_filesystem_(.+?)_(?:used_bytes|free_bytes|used_percent|read_only|used|free)(?:_\\d+)?$`), i = T(e).map(([e, n]) => {
		let i = r.exec(e)?.[1];
		return i ? um(n, t) ?? G(L(n, "name") ?? i) : void 0;
	}).filter((e) => !!e), a = E(e).map((e) => um(e, t)).filter((e) => !!e), o = E(e).filter((e) => R(e, "used_bytes") !== void 0 || R(e, "free_bytes") !== void 0).map((e) => G(L(e, "name") ?? "")).filter((e) => !!e);
	return Array.from(/* @__PURE__ */ new Set([
		...n,
		...i,
		...a,
		...o
	])).sort();
}), ll = (e, t, n) => j(e, `networkSlugs:${t}:${n}`, () => {
	let r = dp(e, t, n, "network", rh), i = [
		...F(e, RegExp(`^sensor\\.${K(n)}_network_(.+?)_rx_bytes_per_second$`)),
		...F(e, /^sensor\.ugos_bridge_network_(.+?)_rx_bytes_per_second$/),
		...F(e, RegExp(`^(?:sensor|binary_sensor)\\.${K(n)}_network_(.+?)_(?:rx_bytes_per_second|tx_bytes_per_second|speed_mbps|carrier)(?:_\\d+)?$`))
	], a = w(e).map((e) => e.match(RegExp(`^sensor\\.${K(t)}_network_([^_]+)_`))?.[1]).filter((e) => !!e), o = E(e).map((e) => lm(e, t, [
		"RX Throughput",
		"TX Throughput",
		"Link Speed",
		"Carrier"
	])).filter((e) => e !== void 0 && rh(e)), s = E(e).filter((e) => R(e, "rx_bytes_per_second") !== void 0 || R(e, "tx_bytes_per_second") !== void 0 || R(e, "speed_mbps") !== void 0).map((e) => G(L(e, "name") ?? "")).filter((e) => rh(e));
	return Array.from(/* @__PURE__ */ new Set([
		...r,
		...i,
		...a,
		...o,
		...s
	])).sort();
}), ul = (e, t, n) => j(e, `bondSlugs:${t}:${n}`, () => {
	let r = dp(e, t, n, "bond", nh), i = [
		...F(e, RegExp(`^sensor\\.${K(n)}_bond_(.+?)_speed_mbps$`)),
		...F(e, /^sensor\.ugos_bridge_bond_(.+?)_speed_mbps$/),
		...F(e, RegExp(`^(?:sensor|binary_sensor)\\.${K(n)}_bond_(.+?)_(?:speed_mbps|mode|active_slave|mii_status|slave_count|carrier)(?:_\\d+)?$`))
	], a = w(e).map((e) => e.match(RegExp(`^sensor\\.${K(t)}_bond_([^_]+)_`))?.[1]).filter((e) => !!e), o = E(e).map((e) => lm(e, t, [
		"Link Speed",
		"Mode",
		"Active Slave",
		"MII Status",
		"Slave Count",
		"Carrier"
	])).filter((e) => e !== void 0 && nh(e)), s = E(e).filter((e) => L(e, "mode") !== void 0 || L(e, "active_slave") !== void 0 || R(e, "speed_mbps") !== void 0).map((e) => G(L(e, "name") ?? "")).filter((e) => nh(e));
	return Array.from(/* @__PURE__ */ new Set([
		...r,
		...i,
		...a,
		...o,
		...s
	])).sort();
}), dl = (e, t) => {
	if (t && t.length > 0) return e;
	let n = e.filter((e) => /^(bond\d+|eth\d+)$/i.test(e));
	return n.length > 0 ? n : e;
}, eu = (e) => [...e].filter((e) => /^(bond\d+|eth\d+)$/i.test(e)).sort((e, t) => tu(e) - tu(t) || e.localeCompare(t)).slice(0, 3), tu = (e) => {
	let t = e.toLowerCase();
	return t.startsWith("bond") ? 0 : t.startsWith("eth") ? 1 : 2;
}, nu = (e, t, n) => {
	let r = I(e, id(e, t, n, "rx")), i = I(e, id(e, t, n, "tx"));
	return ((r ?? 0) + (i ?? 0)) * 8;
}, ru = (e, t) => {
	let n = e.toLowerCase();
	if (n.startsWith("bond")) return C.cyan;
	if (n === "eth0") return C.good;
	if (n === "eth1") return C.purple;
	let r = [
		C.softBlue,
		C.green,
		C.blue
	];
	return r[t % r.length] ?? C.softBlue;
}, iu = (e, t, n) => j(e, `gpuSlugs:${t}:${n}`, () => {
	let r = dp(e, t, n, "gpu", (e) => !!e), i = [...F(e, RegExp(`^sensor\\.${K(n)}_gpu_(.+?)_(?:busy_percent|busy|current_mhz|current_frequency|max_mhz|max_frequency)(?:_\\d+)?$`)), ...F(e, /^sensor\.ugos_bridge_gpu_(.+?)_(?:busy_percent|busy|current_mhz|current_frequency|max_mhz|max_frequency)(?:_\d+)?$/)], a = w(e).map((e) => e.match(RegExp(`^sensor\\.${K(t)}_gpu_([^_]+)_`))?.[1]).filter((e) => !!e), o = E(e).filter((e) => z(e, "engines").length > 0 || z(e, "stats").length > 0 || R(e, "busy_percent") !== void 0 || R(e, "current_mhz") !== void 0).map((e) => G(L(e, "name") ?? "")).filter((e) => !!e);
	return Array.from(/* @__PURE__ */ new Set([
		...r,
		...i,
		...a,
		...o
	])).sort();
}), au = (e, t) => j(e, `arraySlugs:${t}`, () => {
	let n = dp(e, t, `ugos_bridge_host_${t}`, "array", th), r = [
		...F(e, RegExp(`^sensor\\.ugos_bridge_host_${K(t)}_array_(.+?)_size_bytes$`)),
		...F(e, /^sensor\.ugos_bridge_array_(.+?)_size_bytes$/),
		...F(e, RegExp(`^(?:sensor|binary_sensor)\\.ugos_bridge_host_${K(t)}_array_(.+?)_(?:size_bytes|degraded_disks|active_disks|total_disks|sync_completed_percent|level|degraded)(?:_\\d+)?$`))
	], i = w(e).map((e) => e.match(RegExp(`^sensor\\.${K(t)}_array_([^_]+)_`))?.[1]).filter((e) => !!e), a = E(e).map((e) => lm(e, t, [
		"Size",
		"Degraded Disks",
		"Sync Progress"
	])).filter((e) => e !== void 0 && th(e)), o = E(e).filter((e) => R(e, "size_bytes") !== void 0 || L(e, "level") !== void 0 || R(e, "degraded_disks") !== void 0).map((e) => G(L(e, "name") ?? "")).filter((e) => th(e));
	return Array.from(/* @__PURE__ */ new Set([
		...n,
		...r,
		...i,
		...a,
		...o
	])).sort();
}), N = (e, t, n) => M(e, `hostMetric:${t}:${n}`, () => {
	let r = {
		cpu: `sensor.ugos_bridge_host_${t}_cpu_usage_percent`,
		load1: `sensor.ugos_bridge_host_${t}_load_1`,
		cpufreq: `sensor.ugos_bridge_host_${t}_cpu_frequency_mhz`,
		memoryUsedBytes: `sensor.ugos_bridge_host_${t}_memory_used_bytes`,
		memoryUsedPercent: `sensor.ugos_bridge_host_${t}_memory_used_percent`,
		swapUsedPercent: `sensor.ugos_bridge_host_${t}_swap_used_percent`,
		uptime: `sensor.ugos_bridge_host_${t}_uptime_seconds`
	};
	if (e[r[n]]) return r[n];
	let i = ac(e, t);
	switch (n) {
		case "cpu": return P(i, {
			entityIncludes: ["_cpu"],
			friendlyIncludes: ["cpu"],
			unit: "%"
		});
		case "load1": return P(i, {
			entityIncludes: ["load"],
			friendlyIncludes: ["load", "1"],
			unit: void 0
		});
		case "cpufreq": return P(i, {
			entityIncludes: ["frequency"],
			friendlyIncludes: ["frequency"],
			unit: "MHz"
		});
		case "memoryUsedBytes": return P(i, {
			entityIncludes: ["memory"],
			friendlyIncludes: ["memory", "used"],
			unit: "B"
		});
		case "memoryUsedPercent": return P(i, {
			entityIncludes: ["memory"],
			friendlyIncludes: ["memory", "used"],
			unit: "%"
		});
		case "swapUsedPercent": return P(i, {
			entityIncludes: ["swap"],
			friendlyIncludes: ["swap", "used"],
			unit: "%"
		});
		case "uptime": return P(i, {
			entityIncludes: ["uptime"],
			friendlyIncludes: ["uptime"],
			unit: "s"
		});
	}
}), ou = (e, t, n) => {
	let r = N(e, t, n), i = eo[n], a = [
		r ? e[r] : void 0,
		e[N(e, t, "cpu") ?? ""],
		e[N(e, t, "memoryUsedBytes") ?? ""]
	];
	for (let r of a) {
		let a = R(r, i);
		if (lu(e, t, n, a)) return a;
	}
	for (let [, r] of ac(e, t)) {
		let a = R(r, i);
		if (lu(e, t, n, a)) return a;
	}
	let o = I(e, r);
	return lu(e, t, n, o) ? o : void 0;
}, su = (e, t) => {
	let n = N(e, t, "load1"), r = e[n ?? ""], i = ou(e, t, "load1") ?? 0, a = cm(r) === "%" || cu(n, r), o = a ? i : i * 100;
	return {
		value: i,
		valuePercent: df(o),
		valueText: a ? ep(i) : i.toFixed(2),
		unit: a ? "percent" : "load",
		statusText: a ? uf(o) : lf(i)
	};
}, cu = (e, t) => {
	let n = e?.toLowerCase() ?? "", r = ng(t);
	return n.endsWith("_load_1") || n.includes("_load_1m") || r.includes("load 1m") || r.includes("load (1m)");
}, lu = (e, t, n, r) => {
	if (r === void 0 || !Number.isFinite(r) || r < 0) return !1;
	if (n !== "load1") return !0;
	let i = z(e[N(e, t, "cpu") ?? ""], "cpu_cores").length;
	return r <= Math.max(i * 64, 1024);
}, uu = (e, t, n, r) => M(e, `diskMetric:${t}:${n}:${r}`, () => {
	let i = O(e, {
		size: [`sensor.ugos_bridge_host_${t}_disk_${n}_size_bytes`, `sensor.ugos_bridge_disk_${n}_size_bytes`],
		temperature: [`sensor.ugos_bridge_host_${t}_disk_${n}_temperature_celsius`, `sensor.ugos_bridge_disk_${n}_temperature_celsius`],
		read: [`sensor.ugos_bridge_host_${t}_disk_${n}_read_bytes_per_second`, `sensor.ugos_bridge_disk_${n}_read_bytes_per_second`],
		write: [`sensor.ugos_bridge_host_${t}_disk_${n}_write_bytes_per_second`, `sensor.ugos_bridge_disk_${n}_write_bytes_per_second`],
		busy: [`sensor.ugos_bridge_host_${t}_disk_${n}_busy_percent`, `sensor.ugos_bridge_disk_${n}_busy_percent`]
	}[r]);
	if (i) return i;
	let a = D(e, [
		`sensor.ugos_bridge_host_${t}_disk_${n}_`,
		`sensor.${t}_disk_${n}_`,
		`sensor.ugos_bridge_disk_${n}_`
	]), o = r === "size" ? {
		entityIncludes: ["size"],
		friendlyIncludes: ["size"],
		unit: "B"
	} : r === "temperature" ? {
		entityIncludes: ["temperature"],
		friendlyIncludes: ["temperature"],
		unit: "°C"
	} : r === "busy" ? {
		entityIncludes: ["busy"],
		friendlyIncludes: ["busy"],
		unit: "%"
	} : {
		entityIncludes: [r === "read" ? "read" : "write"],
		friendlyIncludes: [r === "read" ? "read" : "write", "throughput"],
		unit: "B/s"
	};
	if (a.length > 0) return A(a, o);
	let s = k(e, "disk", n);
	return s.length > 0 ? A(s, o) : A(T(e).filter(([, e]) => U(e, [n])), {
		...o,
		entityIncludes: [],
		friendlyIncludes: [n, ...o.friendlyIncludes]
	});
}), du = (e, t, n, r) => M(e, `diskTextMetric:${t}:${n}:${r}`, () => {
	let i = O(e, {
		model: [`sensor.ugos_bridge_host_${t}_disk_${n}_model`, `sensor.ugos_bridge_disk_${n}_model`],
		vendor: [`sensor.ugos_bridge_host_${t}_disk_${n}_vendor`, `sensor.ugos_bridge_disk_${n}_vendor`],
		serial: [`sensor.ugos_bridge_host_${t}_disk_${n}_serial`, `sensor.ugos_bridge_disk_${n}_serial`],
		type: [`sensor.ugos_bridge_host_${t}_disk_${n}_media_type`, `sensor.ugos_bridge_disk_${n}_media_type`]
	}[r]);
	if (i) return i;
	let a = [
		`sensor.ugos_bridge_host_${t}_disk_${n}_`,
		`sensor.${t}_disk_${n}_`,
		`sensor.ugos_bridge_disk_${n}_`
	], o = r === "type" ? {
		entityIncludes: ["media"],
		friendlyIncludes: ["media"]
	} : {
		entityIncludes: [r],
		friendlyIncludes: [r]
	}, s = D(e, a);
	if (s.length > 0) return A(s, o);
	let c = k(e, "disk", n);
	return c.length > 0 ? A(c, o) : A(T(e).filter(([, e]) => U(e, [n])), {
		entityIncludes: [],
		friendlyIncludes: [n, ...o.friendlyIncludes]
	});
}), ed = (e, t, n, r) => M(e, `filesystemMetric:${t}:${n}:${r}`, () => {
	let i = O(e, {
		used: [`sensor.ugos_bridge_host_${t}_filesystem_${n}_used_bytes`, `sensor.ugos_bridge_filesystem_${n}_used_bytes`],
		free: [`sensor.ugos_bridge_host_${t}_filesystem_${n}_free_bytes`, `sensor.ugos_bridge_filesystem_${n}_free_bytes`]
	}[r]);
	if (i) return i;
	let a = D(e, [
		`sensor.ugos_bridge_host_${t}_filesystem_${n}_`,
		`sensor.${t}_filesystem_${n}_`,
		`sensor.ugos_bridge_filesystem_${n}_`
	]);
	if (a.length > 0) return A(a, {
		entityIncludes: [r],
		friendlyIncludes: [r],
		unit: "B"
	});
	let o = k(e, "filesystem", n);
	return o.length > 0 ? A(o, {
		entityIncludes: [r],
		friendlyIncludes: [r],
		unit: "B"
	}) : A(T(e).filter(([, e]) => um(e, t) === n), {
		entityIncludes: [r],
		friendlyIncludes: [r],
		unit: "B"
	});
}), td = (e, t, n) => M(e, `filesystemReadonly:${t}:${n}`, () => {
	let r = O(e, [`binary_sensor.ugos_bridge_host_${t}_filesystem_${n}_read_only`, `binary_sensor.ugos_bridge_filesystem_${n}_read_only`]);
	if (r) return r;
	let i = D(e, [
		`binary_sensor.ugos_bridge_host_${t}_filesystem_${n}_`,
		`binary_sensor.${t}_filesystem_${n}_`,
		`binary_sensor.ugos_bridge_filesystem_${n}_`
	]);
	if (i.length > 0) return A(i, {
		entityIncludes: ["read"],
		friendlyIncludes: ["read", "only"]
	});
	let a = k(e, "filesystem", n, "binary_sensor.");
	return a.length > 0 ? A(a, {
		entityIncludes: ["read"],
		friendlyIncludes: ["read", "only"]
	}) : A(T(e).filter(([, e]) => um(e, t) === n), {
		entityIncludes: ["read"],
		friendlyIncludes: ["read", "only"]
	});
}), nd = (e, t, n, r) => M(e, `arrayMetric:${t}:${n}:${r}`, () => {
	let i = O(e, {
		size: [`sensor.ugos_bridge_host_${t}_array_${n}_size_bytes`, `sensor.ugos_bridge_array_${n}_size_bytes`],
		degraded: [`sensor.ugos_bridge_host_${t}_array_${n}_degraded_disks`, `sensor.ugos_bridge_array_${n}_degraded_disks`],
		active: [`sensor.ugos_bridge_host_${t}_array_${n}_active_disks`, `sensor.ugos_bridge_array_${n}_active_disks`],
		total: [`sensor.ugos_bridge_host_${t}_array_${n}_total_disks`, `sensor.ugos_bridge_array_${n}_total_disks`],
		sync: [`sensor.ugos_bridge_host_${t}_array_${n}_sync_completed_percent`, `sensor.ugos_bridge_array_${n}_sync_completed_percent`]
	}[r]);
	if (i) return i;
	let a = [
		`sensor.ugos_bridge_host_${t}_array_${n}_`,
		`sensor.${t}_array_${n}_`,
		`sensor.ugos_bridge_array_${n}_`
	], o = r === "size" ? {
		entityIncludes: ["size"],
		friendlyIncludes: ["size"],
		unit: "B"
	} : r === "degraded" ? {
		entityIncludes: ["degraded"],
		friendlyIncludes: ["degraded"]
	} : r === "active" ? {
		entityIncludes: ["active"],
		friendlyIncludes: ["active", "disks"]
	} : r === "total" ? {
		entityIncludes: ["total"],
		friendlyIncludes: ["total", "disks"]
	} : {
		entityIncludes: ["sync"],
		friendlyIncludes: ["sync"],
		unit: "%"
	}, s = D(e, a);
	if (s.length > 0) return A(s, o);
	let c = k(e, "array", n);
	return c.length > 0 ? A(c, o) : A(T(e).filter(([, e]) => U(e, [n])), {
		...o,
		entityIncludes: [],
		friendlyIncludes: [n, ...o.friendlyIncludes]
	});
}), rd = (e, t, n, r) => M(e, `arrayTextMetric:${t}:${n}:${r}`, () => {
	let i = O(e, { level: [`sensor.ugos_bridge_host_${t}_array_${n}_level`, `sensor.ugos_bridge_array_${n}_level`] }[r]);
	if (i) return i;
	let a = D(e, [
		`sensor.ugos_bridge_host_${t}_array_${n}_`,
		`sensor.${t}_array_${n}_`,
		`sensor.ugos_bridge_array_${n}_`
	]);
	if (a.length > 0) return A(a, {
		entityIncludes: ["level"],
		friendlyIncludes: ["level"]
	});
	let o = k(e, "array", n);
	return o.length > 0 ? A(o, {
		entityIncludes: ["level"],
		friendlyIncludes: ["level"]
	}) : A(T(e).filter(([, e]) => U(e, [n, "level"])), {
		entityIncludes: [],
		friendlyIncludes: [n, "level"]
	});
}), id = (e, t, n, r) => M(e, `networkMetric:${t}:${n}:${r}`, () => {
	let i = O(e, {
		rx: [`sensor.ugos_bridge_host_${t}_network_${n}_rx_bytes_per_second`, `sensor.ugos_bridge_network_${n}_rx_bytes_per_second`],
		tx: [`sensor.ugos_bridge_host_${t}_network_${n}_tx_bytes_per_second`, `sensor.ugos_bridge_network_${n}_tx_bytes_per_second`],
		speed: [`sensor.ugos_bridge_host_${t}_network_${n}_speed_mbps`, `sensor.ugos_bridge_network_${n}_speed_mbps`]
	}[r]);
	if (i) return i;
	let a = [
		`sensor.ugos_bridge_host_${t}_network_${n}_`,
		`sensor.${t}_network_${n}_`,
		`sensor.ugos_bridge_network_${n}_`
	], o = r === "speed" ? {
		entityIncludes: ["speed"],
		friendlyIncludes: ["link", "speed"],
		unit: "Mbit/s"
	} : {
		entityIncludes: [r],
		friendlyIncludes: [r === "rx" ? "rx" : "tx", "throughput"],
		unit: "B/s"
	}, s = D(e, a);
	if (s.length > 0) return A(s, o);
	let c = k(e, "network", n);
	return c.length > 0 ? A(c, o) : A(T(e).filter(([, e]) => U(e, [n])), {
		...o,
		entityIncludes: [],
		friendlyIncludes: [n, ...o.friendlyIncludes]
	});
}), ad = (e, t, n) => M(e, `networkCarrier:${t}:${n}`, () => {
	let r = O(e, [`binary_sensor.ugos_bridge_host_${t}_network_${n}_carrier`, `binary_sensor.ugos_bridge_network_${n}_carrier`]);
	if (r) return r;
	let i = D(e, [
		`binary_sensor.ugos_bridge_host_${t}_network_${n}_`,
		`binary_sensor.${t}_network_${n}_`,
		`binary_sensor.ugos_bridge_network_${n}_`
	]);
	if (i.length > 0) return A(i, {
		entityIncludes: ["carrier"],
		friendlyIncludes: ["carrier"]
	});
	let a = k(e, "network", n, "binary_sensor.");
	return a.length > 0 ? A(a, {
		entityIncludes: ["carrier"],
		friendlyIncludes: ["carrier"]
	}) : A(io(e, "binary_sensor.").filter(([, e]) => U(e, [n, "carrier"])), {
		entityIncludes: [],
		friendlyIncludes: [n, "carrier"]
	});
}), od = (e, t, n, r) => M(e, `bondMetric:${t}:${n}:${r}`, () => {
	let i = O(e, {
		speed: [`sensor.ugos_bridge_host_${t}_bond_${n}_speed_mbps`, `sensor.ugos_bridge_bond_${n}_speed_mbps`],
		mode: [`sensor.ugos_bridge_host_${t}_bond_${n}_mode`, `sensor.ugos_bridge_bond_${n}_mode`],
		active_slave: [`sensor.ugos_bridge_host_${t}_bond_${n}_active_slave`, `sensor.ugos_bridge_bond_${n}_active_slave`]
	}[r]);
	if (i) return i;
	let a = [
		`sensor.ugos_bridge_host_${t}_bond_${n}_`,
		`sensor.${t}_bond_${n}_`,
		`sensor.ugos_bridge_bond_${n}_`
	], o = r === "speed" ? {
		entityIncludes: ["speed"],
		friendlyIncludes: ["link", "speed"],
		unit: "Mbit/s"
	} : r === "mode" ? {
		entityIncludes: ["mode"],
		friendlyIncludes: ["mode"]
	} : {
		entityIncludes: ["active"],
		friendlyIncludes: ["active", "slave"]
	}, s = D(e, a);
	if (s.length > 0) return A(s, o);
	let c = k(e, "bond", n);
	return c.length > 0 ? A(c, o) : A(T(e).filter(([, e]) => U(e, [n])), {
		...o,
		entityIncludes: [],
		friendlyIncludes: [n, ...o.friendlyIncludes]
	});
}), sd = (e, t, n) => M(e, `bondCarrier:${t}:${n}`, () => {
	let r = O(e, [`binary_sensor.ugos_bridge_host_${t}_bond_${n}_carrier`, `binary_sensor.ugos_bridge_bond_${n}_carrier`]);
	if (r) return r;
	let i = D(e, [
		`binary_sensor.ugos_bridge_host_${t}_bond_${n}_`,
		`binary_sensor.${t}_bond_${n}_`,
		`binary_sensor.ugos_bridge_bond_${n}_`
	]);
	if (i.length > 0) return A(i, {
		entityIncludes: ["carrier"],
		friendlyIncludes: ["carrier"]
	});
	let a = k(e, "bond", n, "binary_sensor.");
	return a.length > 0 ? A(a, {
		entityIncludes: ["carrier"],
		friendlyIncludes: ["carrier"]
	}) : A(io(e, "binary_sensor.").filter(([, e]) => U(e, [n, "carrier"])), {
		entityIncludes: [],
		friendlyIncludes: [n, "carrier"]
	});
}), cd = (e, t, n, r, i) => M(e, `gpuMetric:${t}:${n}:${r}:${i}`, () => {
	let a = O(e, {
		busy: [`sensor.${n}_gpu_${r}_busy_percent`, `sensor.ugos_bridge_gpu_${r}_busy_percent`],
		current: [`sensor.${n}_gpu_${r}_current_mhz`, `sensor.ugos_bridge_gpu_${r}_current_mhz`],
		max: [`sensor.${n}_gpu_${r}_max_mhz`, `sensor.ugos_bridge_gpu_${r}_max_mhz`]
	}[i]);
	if (a) return a;
	let o = D(e, [
		`sensor.${n}_gpu_${r}_`,
		`sensor.${t}_gpu_${r}_`,
		`sensor.ugos_bridge_gpu_${r}_`
	]), s = i === "busy" ? {
		entityIncludes: ["busy"],
		friendlyIncludes: ["busy"],
		unit: "%"
	} : {
		entityIncludes: [i],
		friendlyIncludes: [i, "frequency"],
		unit: "MHz"
	};
	return A(o, s) ?? A(k(e, "gpu", r), s);
}), ld = (e, t, n, r, i) => {
	let a = i.filter((t) => em(e[t ?? ""])), o = ud(e, t, n, r).filter(([, e]) => z(e, "engines").length > 0 || z(e, "stats").length > 0).map(([e]) => e);
	return Array.from(/* @__PURE__ */ new Set([...a, ...o]));
}, ud = (e, t, n, r) => j(e, `gpuEntries:${t}:${n}:${r}`, () => {
	let i = D(e, [
		`sensor.${n}_gpu_${r}_`,
		`sensor.${t}_gpu_${r}_`,
		`sensor.ugos_bridge_gpu_${r}_`
	]), a = k(e, "gpu", r), o = T(e).filter(([e, t]) => e.startsWith("sensor.") && G(L(t, "name") ?? "") === r && (z(t, "engines").length > 0 || z(t, "stats").length > 0 || R(t, "busy_percent") !== void 0 || R(t, "current_mhz") !== void 0 || R(t, "max_mhz") !== void 0));
	return Array.from(new Map([
		...i,
		...a,
		...o
	]).entries());
}), dd = (e, t, n) => M(e, `projectMetric:${t}:${n}`, () => {
	let r = {
		cpu: `sensor.ugos_bridge_project_${t}_cpu_usage_percent`,
		memory: `sensor.ugos_bridge_project_${t}_memory_usage_bytes`,
		total: `sensor.ugos_bridge_project_${t}_total_containers`,
		running: `sensor.ugos_bridge_project_${t}_running_containers`
	};
	if (e[r[n]]) return r[n];
	let i = D(e, [
		`sensor.ugos_bridge_project_${t}_`,
		`sensor.compose_project_${t}_`,
		`sensor.project_${t}_`,
		...t === "virtual_machines" ? ["sensor.virtual_machines_"] : []
	]), a = n === "cpu" ? {
		entityIncludes: ["cpu"],
		friendlyIncludes: ["cpu"],
		unit: "%"
	} : n === "memory" ? {
		entityIncludes: ["memory"],
		friendlyIncludes: ["memory"],
		unit: "B"
	} : n === "total" ? {
		entityIncludes: ["total"],
		friendlyIncludes: ["total", "containers"]
	} : {
		entityIncludes: ["running"],
		friendlyIncludes: ["running", "containers"]
	};
	return i.length > 0 ? P(i, a) : P(T(e).filter(([, e]) => uh(e) === t), a);
}), ef = (e, t) => M(e, `projectPayload:${t}`, () => {
	let n, r = -1;
	for (let [i, a] of T(e)) {
		if (!i.startsWith("sensor.") || sg(L(a, "project_slug") ?? L(a, "project")) !== t) continue;
		let e = 0;
		z(a, "containers").length > 0 && (e += 8), R(a, "total_containers") !== void 0 && (e += 4), R(a, "running_containers") !== void 0 && (e += 3), R(a, "memory_usage_bytes") !== void 0 && (e += 2), R(a, "cpu_usage_percent") !== void 0 && (e += 2), i.startsWith("sensor.compose_project_") && (e += 3), i.startsWith("sensor.ugos_bridge_project_") && (e += 3), (e > r || e === r && n !== void 0 && i.localeCompare(n) < 0 || n === void 0) && (n = i, r = e);
	}
	return n;
}), tf = (e, t, n) => {
	let r = G(e), i = G(t);
	return n.some((e) => {
		let t = G(e);
		return t === r || t === i;
	});
}, nf = (e, t) => e.samples.at(-1)?.key === t.key ? e : { samples: [...e.samples, t].slice(-21) }, rf = (e, t, n) => {
	if (e.length >= n) return e.slice(-21);
	let r = Math.max(n - e.length, 0);
	return [...Array.from({ length: r }, () => t), ...e];
}, af = (e, t, n) => {
	let r = {
		key: "initial",
		timestampLabel: "",
		cpuPercent: 0,
		ramPercent: 0,
		gpuPercent: 0,
		load1: 0,
		networkBpsBySlug: n
	}, i = e.length > 0 ? e : [r], a = Math.max(5 - i.length, 0), o = i[0] ?? r;
	return [...Array.from({ length: a }, () => o), ...i].map((e) => ({
		timestampLabel: e.timestampLabel,
		totalsByInterface: Object.fromEntries(t.map((t) => [t, e.networkBpsBySlug[t] ?? 0]))
	}));
}, of = (e, t) => {
	let n = e.find((e) => t.some((t) => e.label.includes(t)));
	return n ? n.value : e.find((e) => !e.entityId.includes("_disk_"))?.value;
}, sf = (e, t) => {
	let n = t.toLowerCase(), r = e.find((e) => e.label.includes(n) && (e.label.includes("phy temperature") || e.label.includes("mac temperature")));
	return r ? r.value : e.find((e) => e.label.includes(n))?.value;
}, cf = (e) => e === void 0 ? "healthy" : e >= 55 ? "degraded" : e >= 48 ? "warning" : "healthy", lf = (e) => e >= 3 ? "High" : e >= 1 ? "Busy" : "Good", uf = (e) => e >= 90 ? "High" : e >= 70 ? "Busy" : "Good", df = (e) => Math.max(0, Math.min(100, e)), ep = (e) => {
	let t = e >= 100 ? 0 : e >= 10 ? 1 : 2;
	return `${e.toFixed(t)}%`;
}, tp = (e, t) => j(e, `hasEntityPrefix:${t}`, () => w(e).some((e) => e.startsWith(`sensor.${t}_`) || e.startsWith(`binary_sensor.${t}_`))), np = (e, t) => j(e, `hasBridgeHostEntityPrefix:${t}`, () => w(e).some((e) => e.startsWith(`sensor.ugos_bridge_host_${t}_`) || e.startsWith(`binary_sensor.ugos_bridge_host_${t}_`))), rp = (e) => j(e, "hostSlugCandidates", () => {
	let t = /* @__PURE__ */ new Map(), n = (e, n) => {
		e === void 0 || e.startsWith("ugos_bridge_") || t.set(e, (t.get(e) ?? 0) + n);
	};
	for (let t of w(e)) n(ta.exec(t)?.[1], 1e3), n(ia.exec(t)?.[1], 500), n(ra.exec(t)?.[1], 100), n(ca.exec(t)?.[1], 1);
	let r = Array.from(t.keys());
	return Array.from(t.entries()).filter(([e]) => !((e) => r.some((t) => t !== e && e.startsWith(`${t}_`) && aa.test(e.slice(t.length + 1))))(e)).sort(([e, t], [n, r]) => r - t || e.localeCompare(n)).map(([e]) => e);
}), ip = (e, t) => j(e, `hostScoped:${t}`, () => L(e[N(e, t, "cpu") ?? ""], "identity_scope") === "host" || w(e).some((e) => ap(e, t) !== void 0)), ap = (e, t) => {
	for (let n of ["sensor", "binary_sensor"]) {
		let r = `${n}.ugos_bridge_host_${t}_`;
		if (e.startsWith(r)) {
			let t = e.slice(r.length);
			return oa.test(t) ? `${n}.ugos_bridge_${t}` : void 0;
		}
	}
}, op = (e) => {
	let t = L(e, "host");
	return t ? G(t) : void 0;
}, sp = (e, t) => j(e, `workloadStates:${t}`, () => {
	let n = {};
	if (ip(e, t)) {
		for (let [r, i] of T(e)) {
			let e = ap(r, t);
			e === void 0 ? op(i) === t && (n[r] = i) : n[e] = i;
		}
		return n;
	}
	let r = rp(e).filter((t) => ip(e, t));
	if (r.length === 0) return e;
	let i = r.flatMap((e) => ["sensor", "binary_sensor"].flatMap((t) => [`${t}.ugos_bridge_host_${e}_`, ...sa.some((t) => t.startsWith(`${e}_`)) ? [] : [`${t}.${e}_`]]));
	for (let [r, a] of T(e)) {
		let e = op(a);
		e !== void 0 && e !== t || i.some((e) => r.startsWith(e)) || (n[r] = a);
	}
	return n;
}), cp = (e) => [
	`sensor.ugos_bridge_host_${e}_`,
	`binary_sensor.ugos_bridge_host_${e}_`,
	`sensor.${e}_`,
	`binary_sensor.${e}_`,
	"sensor.ugos_bridge_disk_",
	"sensor.ugos_bridge_filesystem_",
	"binary_sensor.ugos_bridge_filesystem_",
	"sensor.ugos_bridge_network_",
	"binary_sensor.ugos_bridge_network_",
	"sensor.ugos_bridge_bond_",
	"binary_sensor.ugos_bridge_bond_",
	"sensor.ugos_bridge_array_",
	"binary_sensor.ugos_bridge_array_",
	"sensor.ugos_bridge_gpu_",
	"sensor.ugos_bridge_project_",
	"sensor.compose_project_",
	"sensor.ugos_bridge_container_",
	"binary_sensor.ugos_bridge_container_",
	"sensor.ugos_bridge_vm_",
	"binary_sensor.ugos_bridge_vm_",
	"sensor.ugos_bridge_process_"
], lp = (e, t, n, r) => w(e).filter((i) => {
	if (n !== void 0 && i === n || t.some((e) => i.startsWith(e))) return !0;
	let a = e[i];
	return sc(i, a) && a !== void 0 && cc(i, a, r) || L(a, "container") !== void 0 || L(a, "project") !== void 0 || R(a, "process_count") !== void 0 || R(a, "cpu_time_seconds") !== void 0;
}).sort(), up = (e, t) => e.startsWith(`sensor.${t}_`) && ![
	"_array_",
	"_bond_",
	"_cooling_",
	"_disk_",
	"_filesystem_",
	"_gpu_",
	"_health_",
	"_network_",
	"_software_",
	"_ups_"
].some((t) => e.includes(t)), P = (e, t) => {
	let n, r = -1;
	e: for (let [i, a] of e) {
		let e = i.toLowerCase(), o = ng(a), s = cm(a), c = em(a);
		if (t.unit && s !== t.unit) continue;
		let l = c ? 100 : -100;
		for (let n of t.entityIncludes) {
			if (!e.includes(n)) continue e;
			l += 2;
		}
		for (let e of t.friendlyIncludes) {
			if (!o.includes(e)) continue e;
			l += 1;
		}
		(l > r || l === r && n !== void 0 && i.localeCompare(n) < 0 || n === void 0) && (n = i, r = l);
	}
	return n;
}, F = (e, t) => j(e, `entitySlugs:${t.source}`, () => Array.from(new Set(w(e).map((e) => t.exec(e)?.[1]).filter((e) => !!e))).sort()), dp = (e, t, n, r, i) => j(e, `componentSlugs:${t}:${n}:${r}`, () => {
	let a = [
		RegExp(`^(?:sensor|binary_sensor)\\.${K(n)}_${r}_([^_]+)_`),
		RegExp(`^(?:sensor|binary_sensor)\\.${K(t)}_${r}_([^_]+)_`),
		RegExp(`^(?:sensor|binary_sensor)\\.ugos_bridge_${r}_([^_]+)_`)
	];
	return Array.from(new Set(w(e).flatMap((e) => a.map((t) => t.exec(e)?.[1]).filter((e) => !!e)).map((e) => G(e)).filter((e) => !!e && i(e)))).sort();
}), em = (e) => e !== void 0 && e.state !== "unknown" && e.state !== "unavailable", I = (e, t) => t ? om(e[t]) : void 0, tm = (e, t) => {
	if (!t) return;
	let n = e[t];
	if (!n) return;
	let r = ao(n);
	if (!r) return;
	if (r.textState !== void 0) return r.textState ?? void 0;
	let i = n.state;
	return r.textState = !i || i === "unknown" || i === "unavailable" ? null : i, r.textState ?? void 0;
}, L = (e, t) => {
	let n = e?.attributes[t];
	return typeof n == "string" && n.trim() !== "" ? n : void 0;
}, R = (e, t) => {
	let n = e?.attributes[t];
	if (typeof n == "number" && Number.isFinite(n)) return n;
	if (typeof n == "string") return H(n);
}, nm = (e, t) => {
	let n = e?.attributes[t];
	if (typeof n == "boolean") return n;
	if (typeof n == "number") return n !== 0;
	if (typeof n == "string") {
		let e = n.trim().toLowerCase();
		if (e === "1" || e === "true" || e === "on" || e === "running") return !0;
		if (e === "0" || e === "false" || e === "off" || e === "stopped") return !1;
	}
}, rm = (e, t) => {
	let n = e?.attributes[t];
	return Array.isArray(n) ? n.filter((e) => typeof e == "string" && e.trim() !== "") : [];
}, im = (e, t) => {
	for (let n of e) {
		let e = rm(n, t);
		if (e.length > 0) return e;
	}
	return [];
}, z = (e, t) => {
	let n = e?.attributes[t];
	return Array.isArray(n) ? n.filter((e) => typeof e == "object" && !!e) : [];
}, B = (e, t) => {
	for (let n of t) {
		let t = e[n];
		if (typeof t == "string" && t.trim() !== "") return t;
	}
}, am = (e, t) => {
	for (let n of t) {
		let t = e[n];
		if (typeof t == "boolean") return t;
		if (typeof t == "number") return t !== 0;
		if (typeof t == "string") {
			let e = t.trim().toLowerCase();
			if (e === "1" || e === "true" || e === "on" || e === "running") return !0;
			if (e === "0" || e === "false" || e === "off" || e === "stopped") return !1;
		}
	}
}, V = (e, t) => {
	for (let n of t) {
		let t = e[n];
		if (typeof t == "number" && Number.isFinite(t)) return t;
		if (typeof t == "string") {
			let e = H(t);
			if (e !== void 0) return e;
		}
	}
}, H = (e) => {
	if (!e || e === "unknown" || e === "unavailable") return;
	let t = Number(e);
	return Number.isFinite(t) ? t : void 0;
}, om = (e) => {
	let t = ao(e);
	if (t && e) return t.parsedNumber === void 0 && (t.parsedNumber = H(e.state) ?? null), t.parsedNumber ?? void 0;
}, sm = (e) => e?.state === "on", cm = (e) => ao(e)?.unit, U = (e, t) => {
	let n = ng(e);
	return t.every((e) => n.includes(e));
}, lm = (e, t, n) => {
	let r = W(e);
	if (!r) return;
	let i = dm(r, t);
	if (!i) return;
	let a = i.toLowerCase();
	for (let e of n) {
		let t = e.toLowerCase();
		if (!a.endsWith(` ${t}`)) continue;
		let n = i.slice(0, i.length - e.length).trim();
		return n ? G(n) : void 0;
	}
}, um = (e, t) => {
	let n = W(e);
	if (!n) return;
	let r = n.toLowerCase(), i = t.replace(/_/g, " ");
	if (!r.includes(i) || !r.includes("/")) return;
	let a = n.match(/(\/[^\s]*)/)?.[1];
	return a ? G(a) : void 0;
}, dm = (e, t) => {
	let n = t.replace(/_/g, " ");
	if (e.toLowerCase().startsWith(`${n.toLowerCase()} `)) return e.slice(n.length + 1).trim();
}, eh = (e) => /^(sd[a-z]+|hd[a-z]+|vd[a-z]+|xvd[a-z]+|nvme\d+n\d+|mmcblk\d+|loop\d+|serial_[a-z0-9_]+|path_[a-f0-9]+|name_[a-z0-9_]+)$/i.test(e), th = (e) => /^md\d+$/i.test(e), nh = (e) => /^bond\d+$/i.test(e), rh = (e) => /^(eth\d+|en[a-z0-9]+|eno\d+|ens\d+|enp[a-z0-9]+|wlan\d+|wl[a-z0-9]+|lo)$/i.test(e), ih = (e) => {
	if (e) return e.replace(/\s+/g, " ").trim() || void 0;
}, ah = (e) => {
	let t = e?.trim().toLowerCase();
	if (t) return t === "hdd" || t === "sata" ? "hdd" : t === "nvme" || t === "ssd" ? "nvme" : t;
}, oh = (e) => {
	let t = e?.trim().toLowerCase();
	if (t) return t === "linear" ? "JBOD" : t.toUpperCase();
}, sh = (e) => {
	let t = e.match(/^\/volume(\d+)$/i);
	return t ? `Volume ${t[1]}` : e;
}, ch = (e, t) => {
	let n = t.reduce((e, t) => (t.mediaType && (e[t.mediaType] = (e[t.mediaType] ?? 0) + t.capacityBytes), e), {}), r = Object.entries(n).map(([t, n]) => ({
		mediaType: t,
		distance: Math.abs(n - e.sizeBytes) / Math.max(e.sizeBytes, n, 1)
	})).sort((e, t) => e.distance - t.distance)[0];
	if (r) return r.mediaType === "hdd" ? "SATA" : r.mediaType.toUpperCase();
}, lh = (e, t) => {
	if (e !== void 0 || t !== void 0) return `Drives ${e ?? t ?? 0}/${t ?? e ?? 0}`;
}, uh = (e) => {
	let t = W(e);
	if (!t) return;
	let n = t.replace(/^(?:(?:compose|docker)\s+)?project\s+/i, "").replace(/\s+(CPU|Memory|Total Containers|Running Containers)$/i, "").trim();
	if (!n) return;
	let r = n.split(/\s+/).filter((e, t, n) => t === 0 || e.toLowerCase() !== n[t - 1]?.toLowerCase()).join(" ");
	return r ? G(r) : void 0;
}, dh = (e) => {
	let t = e.trim();
	if (!t) return t;
	let n = t.replace(/[_-]+/g, " ").replace(/\s+/g, " ").trim(), r = n.split(" ");
	if (r.length % 2 == 0) {
		let e = r.length / 2;
		if (r.slice(0, e).join(" ").toLowerCase() === r.slice(e).join(" ").toLowerCase()) return r.slice(0, e).join(" ");
	}
	return n;
}, eg = (e, t, n, r) => {
	let i = Object.entries(e).filter(([e, n]) => {
		if (!e.startsWith("sensor.") || cm(n) !== "%") return !1;
		let i = `${e} ${W(n)}`.toLowerCase(), a = i.includes(t) || i.includes(t.replace(/_/g, " ")), o = i.includes(r), s = i.includes("busy"), c = i.includes("render/3d") || i.includes("render_3d") || i.includes("blitter") || i.includes("videoenhance") || i.includes("video_enhance") || i.includes("video/") || i.includes("video_");
		return a && o && s && c;
	}).map(([, e]) => H(e.state)).filter((e) => e !== void 0);
	return i.length > 0 ? Math.max(...i) : I(e, cd(e, t, n, r, "busy")) ?? 0;
}, tg = (e, t, n) => {
	let r = W(e);
	if (!r) return null;
	let i = r.trim();
	return t && i.endsWith(` ${t}`) && (i = i.slice(0, -` ${t}`.length)), n && i.startsWith(`${n} `) && (i = i.slice(n.length + 1)), i.startsWith("Compose project ") && (i = i.slice(16)), i.trim() || null;
}, W = (e) => ao(e)?.friendlyName ?? "", ng = (e) => ao(e)?.friendlyNameLower ?? "", rg = (e) => {
	let t = e.match(/^cpu\s*(\d+)$/i);
	return t ? `Core ${t[1]}` : e.replace(/\s+/g, " ").trim();
}, ig = (e, t) => (H(e.key.replace(/[^\d]/g, "")) ?? 2 ** 53 - 1) - (H(t.key.replace(/[^\d]/g, "")) ?? 2 ** 53 - 1) || e.name.localeCompare(t.name), ag = (e) => {
	let t = e.replace(/\/\d+$/g, "").replace(/\/3d/gi, "").replace(/\s+/g, "");
	return /^render/i.test(t) ? "Render" : /^blitter/i.test(t) ? "Blitter" : /^videoenhance/i.test(t) ? "VideoEnhance" : /^video/i.test(t) ? "Video" : e.replace(/\/\d+$/g, "").trim();
}, og = (e) => e.split("_").filter(Boolean).map((e) => e === "imc" ? "IMC" : e === "rc6" ? "RC6" : e === "mhz" ? "MHz" : e === "mib" ? "MiB" : o_(e)).join(" "), sg = (e) => {
	if (!e) return;
	let t = G(e);
	return t === "unknown" ? void 0 : t;
}, cg = (e) => {
	let t = W(e), n = /(?:^|\s)(?:Docker container|Virtual machine)\s+(.+?)\s+(CPU|Memory(?: Used)?|Running)$/i.exec(t);
	if (!n) return;
	let r = n[1], i = n[2];
	if (!r || !i) return;
	let a = lg(r), o = i.toLowerCase(), s = o === "cpu" ? "cpu_usage_percent" : o.startsWith("memory") ? "memory_usage_bytes" : "running";
	return {
		key: G(a),
		name: a,
		metric: s
	};
}, lg = (e) => {
	let t = e.trim().split(/\s+/).filter(Boolean);
	if (t.length > 1 && t.length % 2 == 0) {
		let e = t.length / 2, n = t.slice(0, e), r = t.slice(e);
		if (n.every((e, t) => e.toLowerCase() === r[t]?.toLowerCase())) return n.join(" ");
	}
	return t.filter((e, n) => n === 0 || e.toLowerCase() !== t[n - 1]?.toLowerCase()).join(" ");
}, ug = (e) => {
	let t = String(e?.state ?? "").trim().toLowerCase();
	return t ? t === "1" || t === "on" ? "running" : t === "0" || t === "off" ? "stopped" : t : "unknown";
}, dg = (e, t) => {
	let n = nm(e, "running");
	if (n !== void 0) return n;
	let r = String(e?.state ?? t ?? "").trim().toLowerCase();
	if (r === "1" || r === "on" || r === "running") return !0;
	if (r === "0" || r === "off" || r === "stopped" || r === "exited") return !1;
}, e_ = (e, t, n) => sg(L(t, "project_slug") ?? L(t, "project")) || ([
	e,
	L(t, "container") ?? "",
	L(t, "image") ?? ""
].some((e) => n_(e, n)) ? n : void 0), t_ = (e, t) => [
	e.key,
	e.name ?? "",
	e.image ?? ""
].some((e) => n_(e, t)), n_ = (e, t) => {
	let n = e.trim().toLowerCase();
	if (!n) return !1;
	let r = t.trim().toLowerCase(), i = r.replace(/[^a-z0-9]+/g, ""), a = n.replace(/[^a-z0-9]+/g, "");
	return n === r || a === i || Array.from(/* @__PURE__ */ new Set([
		r,
		r.replace(/-/g, "_"),
		r.replace(/_/g, "-"),
		...r.split(/[_-]+/g).filter((e) => e.length >= 4)
	])).some((e) => {
		let t = e.replace(/[^a-z0-9]+/g, "");
		return t ? n.startsWith(`${e}_`) || n.startsWith(`${e}-`) || n.endsWith(`_${e}`) || n.endsWith(`-${e}`) || n.includes(`_${e}_`) || n.includes(`-${e}-`) || a.includes(t) : !1;
	});
}, r_ = (e) => {
	let t = e.trim().toLowerCase();
	if (!t) return [];
	let n = /* @__PURE__ */ new Set(), r = (e) => {
		let t = G(e);
		t && t !== "unknown" && n.add(t);
	}, i = t.replace(/\[[^\]]+\]/g, "").replace(/^.*\//g, "").trim();
	if (!i) return [];
	r(i);
	let a = [i];
	for (; a.length > 0;) {
		let e = a.pop() ?? "";
		for (let t of [
			/^(.+)-part\d+$/,
			/^(nvme\d+n\d+)p\d+$/,
			/^(mmcblk\d+)p\d+$/,
			/^([a-z]+[a-z0-9]*)\d+$/
		]) {
			let i = e.match(t);
			if (!i?.[1]) continue;
			let o = G(i[1]);
			n.has(o) || (r(i[1]), a.push(i[1]));
		}
	}
	return Array.from(n);
}, i_ = (e) => e === "root" ? "/" : `/${e.replace(/_/g, "/")}`, a_ = (e) => e.split("_").filter(Boolean).map(o_).join(" "), o_ = (e) => e.charAt(0).toUpperCase() + e.slice(1), G = (e) => {
	let t = e.trim().toLowerCase();
	return t ? t === "/" ? "root" : t.replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "") || "unknown" : "unknown";
}, K = (e) => e.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), s_ = (e) => {
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? "" : new Intl.DateTimeFormat("en-US", {
		hour: "2-digit",
		minute: "2-digit",
		hour12: !1
	}).format(t);
}, c_ = (e) => {
	let t = new Date(e);
	return Number.isNaN(t.getTime()) ? "Unavailable" : new Intl.DateTimeFormat("en-US", {
		year: "numeric",
		month: "2-digit",
		day: "2-digit",
		hour: "2-digit",
		minute: "2-digit",
		second: "2-digit",
		hour12: !1
	}).format(t);
}, l_ = (e) => `${Math.floor(e / 86400)}d ${Math.floor(e % 86400 / 3600)}h ${Math.floor(e % 3600 / 60)}m`, u_ = (e) => {
	let t = [
		"B",
		"KB",
		"MB",
		"GB",
		"TB",
		"PB"
	];
	if (!Number.isFinite(e) || e <= 0) return "0 B";
	let n = Math.min(Math.floor(Math.log(e) / Math.log(1024)), t.length - 1), r = e / 1024 ** n, i = n === 0 ? 0 : +(n >= 4);
	return `${r.toLocaleString("en-US", {
		minimumFractionDigits: i,
		maximumFractionDigits: i
	})} ${t[n]}`;
}, d_ = (e) => e.trim().toLowerCase(), 
// src/model.ts
q = (e) => e * 1024 ** 3, J = (e) => e * 1024 ** 4, Y = (e) => e * 1e6, X = (e) => e * 1e9, e1 = (e, t) => t.map((t) => Math.max(0, Number((e + t).toFixed(3)))), t1 = [
	{
		key: "gitea",
		title: "Gitea",
		cpuPercent: .3925496609109711,
		memoryBytes: 324 * 1024 ** 2,
		runningContainers: 2,
		totalContainers: 2,
		status: "up",
		containers: [{
			key: "gitea",
			name: "gitea",
			image: "gitea/gitea:latest",
			status: "Up 5 days",
			state: "running",
			running: !0,
			cpuPercent: .21,
			memoryBytes: 218 * 1024 ** 2,
			memoryLimitBytes: q(2)
		}, {
			key: "cloudflared_gitea",
			name: "cloudflared_gitea",
			image: "cloudflare/cloudflared:latest",
			status: "Up 5 days",
			state: "running",
			running: !0,
			cpuPercent: .18,
			memoryBytes: 106 * 1024 ** 2,
			memoryLimitBytes: q(1)
		}]
	},
	{
		key: "go_back_db",
		title: "Go Back DB",
		cpuPercent: 0,
		memoryBytes: 768 * 1024 ** 2,
		runningContainers: 3,
		totalContainers: 3,
		status: "up",
		containers: [
			{
				key: "go_back_db_app",
				name: "go_back_db_app",
				image: "ghcr.io/example/go-back-db-app:latest",
				status: "Up 9 days",
				state: "running",
				running: !0,
				cpuPercent: 0,
				memoryBytes: 256 * 1024 ** 2,
				memoryLimitBytes: q(2)
			},
			{
				key: "go_back_db_front",
				name: "go_back_db_front",
				image: "ghcr.io/example/go-back-db-front:latest",
				status: "Up 9 days",
				state: "running",
				running: !0,
				cpuPercent: 0,
				memoryBytes: 188 * 1024 ** 2,
				memoryLimitBytes: q(1)
			},
			{
				key: "go_back_db_postgres",
				name: "go_back_db_postgres",
				image: "postgres:16",
				status: "Up 9 days",
				state: "running",
				running: !0,
				cpuPercent: 0,
				memoryBytes: 324 * 1024 ** 2,
				memoryLimitBytes: q(2)
			}
		]
	},
	{
		key: "gorent",
		title: "GoRent",
		cpuPercent: 0,
		memoryBytes: 412 * 1024 ** 2,
		runningContainers: 3,
		totalContainers: 3,
		status: "up",
		containers: [
			{
				key: "gorent-backend",
				name: "gorent-backend",
				image: "ghcr.io/example/gorent-backend:latest",
				status: "Up 3 days",
				state: "running",
				running: !0,
				cpuPercent: 0,
				memoryBytes: 178 * 1024 ** 2,
				memoryLimitBytes: q(2)
			},
			{
				key: "gorent-frontend",
				name: "gorent-frontend",
				image: "ghcr.io/example/gorent-frontend:latest",
				status: "Up 3 days",
				state: "running",
				running: !0,
				cpuPercent: 0,
				memoryBytes: 94 * 1024 ** 2,
				memoryLimitBytes: q(1)
			},
			{
				key: "gorent-postgres",
				name: "gorent-postgres",
				image: "postgres:16",
				status: "Up 3 days",
				state: "running",
				running: !0,
				cpuPercent: 0,
				memoryBytes: 140 * 1024 ** 2,
				memoryLimitBytes: q(2)
			}
		]
	},
	{
		key: "home-assistant",
		title: "Home Assistant",
		cpuPercent: .10272887844115354,
		memoryBytes: 612 * 1024 ** 2,
		runningContainers: 4,
		totalContainers: 4,
		status: "up",
		containers: [
			{
				key: "homeassistant",
				name: "homeassistant",
				image: "ghcr.io/home-assistant/home-assistant:stable",
				status: "Up 14 days",
				state: "running",
				running: !0,
				cpuPercent: .08,
				memoryBytes: 356 * 1024 ** 2,
				memoryLimitBytes: q(3)
			},
			{
				key: "go2rtc",
				name: "go2rtc",
				image: "alexxit/go2rtc:latest",
				status: "Up 14 days",
				state: "running",
				running: !0,
				cpuPercent: .01,
				memoryBytes: 88 * 1024 ** 2,
				memoryLimitBytes: q(1)
			},
			{
				key: "mosquitto",
				name: "mosquitto",
				image: "eclipse-mosquitto:2",
				status: "Up 14 days",
				state: "running",
				running: !0,
				cpuPercent: .01,
				memoryBytes: 52 * 1024 ** 2,
				memoryLimitBytes: q(1)
			},
			{
				key: "ugos-bridge",
				name: "ugos-bridge",
				image: "rcooler/ugos-bridge:latest",
				status: "Up 14 days",
				state: "running",
				running: !0,
				cpuPercent: .01,
				memoryBytes: 116 * 1024 ** 2,
				memoryLimitBytes: q(1)
			}
		]
	},
	{
		key: "virtual_machines",
		title: "Virtual machines",
		cpuPercent: 3.4,
		memoryBytes: q(5.8),
		runningContainers: 2,
		totalContainers: 3,
		status: "partial",
		containers: [
			{
				key: "ugos-vm-win11",
				name: "Windows 11",
				image: "Win11_24H2_English_x64",
				status: "Running",
				state: "running",
				running: !0,
				cpuPercent: 2.7,
				memoryBytes: q(4.1),
				memoryLimitBytes: q(8)
			},
			{
				key: "ugos-vm-ubuntu",
				name: "Ubuntu Server",
				image: "ubuntu-24.04.2-live-server-amd64",
				status: "Running",
				state: "running",
				running: !0,
				cpuPercent: .7,
				memoryBytes: q(1.7),
				memoryLimitBytes: q(4)
			},
			{
				key: "ugos-vm-test",
				name: "Test Lab",
				image: "debian-12.10.0-amd64-netinst",
				status: "Shutoff",
				state: "shutoff",
				running: !1,
				cpuPercent: 0,
				memoryBytes: 0,
				memoryLimitBytes: q(2)
			}
		]
	},
	{
		key: "jellyfin",
		title: "Jellyfin",
		cpuPercent: .009448818897637795,
		memoryBytes: 256 * 1024 ** 2,
		runningContainers: 1,
		totalContainers: 1,
		status: "up",
		containers: [{
			key: "jellyfin-app-1",
			name: "jellyfin-app-1",
			image: "jellyfin/jellyfin:latest",
			status: "Up 11 days",
			state: "running",
			running: !0,
			cpuPercent: .01,
			memoryBytes: 256 * 1024 ** 2,
			memoryLimitBytes: q(4)
		}]
	},
	{
		key: "kuma_monitoring",
		title: "Kuma Monitoring",
		cpuPercent: 2.976829051619071,
		memoryBytes: 430 * 1024 ** 2,
		runningContainers: 3,
		totalContainers: 3,
		status: "up",
		containers: [
			{
				key: "uptime-kuma",
				name: "uptime-kuma",
				image: "louislam/uptime-kuma:latest",
				status: "Up 8 days",
				state: "running",
				running: !0,
				cpuPercent: 2.64,
				memoryBytes: 284 * 1024 ** 2,
				memoryLimitBytes: q(2)
			},
			{
				key: "cloudflared_kuma",
				name: "cloudflared_kuma",
				image: "cloudflare/cloudflared:latest",
				status: "Up 8 days",
				state: "running",
				running: !0,
				cpuPercent: .14,
				memoryBytes: 76 * 1024 ** 2,
				memoryLimitBytes: q(1)
			},
			{
				key: "kuma_vpn",
				name: "kuma_vpn",
				image: "qmcgaw/gluetun:latest",
				status: "Up 8 days",
				state: "running",
				running: !0,
				cpuPercent: .19,
				memoryBytes: 70 * 1024 ** 2,
				memoryLimitBytes: q(1)
			}
		]
	},
	{
		key: "monitoring",
		title: "Monitoring",
		cpuPercent: 1.8076912575738409,
		memoryBytes: q(1.2),
		runningContainers: 9,
		totalContainers: 9,
		status: "up",
		containers: [
			{
				key: "grafana",
				name: "grafana",
				image: "grafana/grafana:latest",
				status: "Up 6 days",
				state: "running",
				running: !0,
				cpuPercent: .52,
				memoryBytes: 298 * 1024 ** 2,
				memoryLimitBytes: q(2)
			},
			{
				key: "prometheus",
				name: "prometheus",
				image: "prom/prometheus:latest",
				status: "Up 6 days",
				state: "running",
				running: !0,
				cpuPercent: .41,
				memoryBytes: 356 * 1024 ** 2,
				memoryLimitBytes: q(2)
			},
			{
				key: "loki",
				name: "loki",
				image: "grafana/loki:latest",
				status: "Up 6 days",
				state: "running",
				running: !0,
				cpuPercent: .18,
				memoryBytes: 184 * 1024 ** 2,
				memoryLimitBytes: q(2)
			}
		]
	},
	{
		key: "nas",
		title: "NAS",
		cpuPercent: .8259763328145205,
		memoryBytes: 508 * 1024 ** 2,
		runningContainers: 3,
		totalContainers: 3,
		status: "up",
		containers: [
			{
				key: "nas-node-prom-bridge",
				name: "nas-node-prom-bridge",
				image: "ghcr.io/example/nas-node-prom-bridge:latest",
				status: "Up 20 days",
				state: "running",
				running: !0,
				cpuPercent: .31,
				memoryBytes: 188 * 1024 ** 2,
				memoryLimitBytes: q(1)
			},
			{
				key: "cloudflared_nas",
				name: "cloudflared_nas",
				image: "cloudflare/cloudflared:latest",
				status: "Up 20 days",
				state: "running",
				running: !0,
				cpuPercent: .21,
				memoryBytes: 94 * 1024 ** 2,
				memoryLimitBytes: q(1)
			},
			{
				key: "jinko_exporter",
				name: "jinko_exporter",
				image: "ghcr.io/example/jinko-exporter:latest",
				status: "Up 20 days",
				state: "running",
				running: !0,
				cpuPercent: .31,
				memoryBytes: 226 * 1024 ** 2,
				memoryLimitBytes: q(1)
			}
		]
	},
	{
		key: "torrent",
		title: "Torrent",
		cpuPercent: .07306297825467073,
		memoryBytes: 184 * 1024 ** 2,
		runningContainers: 2,
		totalContainers: 2,
		status: "up",
		containers: [{
			key: "qbittorrent",
			name: "qbittorrent",
			image: "lscr.io/linuxserver/qbittorrent:latest",
			status: "Up 12 days",
			state: "running",
			running: !0,
			cpuPercent: .05,
			memoryBytes: 128 * 1024 ** 2,
			memoryLimitBytes: q(2)
		}, {
			key: "qbittorrent_gluetun",
			name: "qbittorrent_gluetun",
			image: "qmcgaw/gluetun:latest",
			status: "Up 12 days",
			state: "running",
			running: !0,
			cpuPercent: .02,
			memoryBytes: 56 * 1024 ** 2,
			memoryLimitBytes: q(1)
		}]
	},
	{
		key: "webserver",
		title: "Webserver",
		cpuPercent: 1.123501622902011,
		memoryBytes: 736 * 1024 ** 2,
		runningContainers: 7,
		totalContainers: 7,
		status: "up",
		containers: [
			{
				key: "nginx",
				name: "nginx",
				image: "nginx:stable",
				status: "Up 17 days",
				state: "running",
				running: !0,
				cpuPercent: .31,
				memoryBytes: 146 * 1024 ** 2,
				memoryLimitBytes: q(1)
			},
			{
				key: "nginx-proxy-manager",
				name: "nginx-proxy-manager",
				image: "jc21/nginx-proxy-manager:latest",
				status: "Up 17 days",
				state: "running",
				running: !0,
				cpuPercent: .49,
				memoryBytes: 308 * 1024 ** 2,
				memoryLimitBytes: q(2)
			},
			{
				key: "php84",
				name: "php84",
				image: "php:8.4-fpm",
				status: "Up 17 days",
				state: "running",
				running: !0,
				cpuPercent: .32,
				memoryBytes: 282 * 1024 ** 2,
				memoryLimitBytes: q(2)
			}
		]
	}
], n1 = [{
	name: "Pool 1",
	layout: "RAID 6 | 6 Drives",
	status: "healthy",
	usedBytes: J(10.2),
	totalBytes: J(40.5),
	accent: C.green,
	key: "pool_1",
	driveSlugs: [
		"sda",
		"sdb",
		"sdc",
		"sdd",
		"sde",
		"sdf"
	]
}, {
	name: "Pool 2",
	layout: "RAID 1 | 2 Drives (M.2)",
	status: "healthy",
	usedBytes: J(6.1),
	totalBytes: J(8.2),
	accent: C.purple,
	key: "pool_2",
	driveSlugs: ["nvme0n1", "nvme1n1"]
}], r1 = n1.reduce((e, t) => e + t.totalBytes, 0), i1 = n1.reduce((e, t) => e + t.usedBytes, 0), a1 = [
	{
		kind: "cpu",
		title: "CPU",
		accent: C.blue,
		valuePercent: 18,
		temperatureCelsius: 45,
		fanSpeeds: [{
			key: "ugos_it86_cpufan",
			label: "CPU Fan",
			rpm: 3139
		}],
		series: e1(18, [
			-2.2,
			-1.8,
			.3,
			-.4,
			1.7,
			-.9,
			2.8,
			-2.1,
			1.2,
			.4
		])
	},
	{
		kind: "ram",
		title: "RAM",
		accent: C.purple,
		valuePercent: 46,
		usedBytes: q(14.6),
		totalBytes: q(32),
		series: e1(46, [
			-2.1,
			-.5,
			1.1,
			-1.4,
			-2.2,
			1.8,
			1.4,
			.2,
			-1.1,
			1
		])
	},
	{
		kind: "gpu",
		title: "GPU",
		accent: C.green,
		valuePercent: 32,
		temperatureCelsius: 48,
		series: e1(32, [
			-1.5,
			-1.1,
			.2,
			2,
			1.3,
			.4,
			-.8,
			1.1,
			.2,
			-1.9
		])
	},
	{
		kind: "system-load",
		title: "System Load",
		accent: C.softBlue,
		value: .78,
		valuePercent: .78,
		valueText: "0.78%",
		unit: "percent",
		statusText: "Good",
		fanSpeeds: [{
			key: "ugos_it86_sysfan1",
			label: "System Fan 1",
			rpm: 2295
		}, {
			key: "ugos_it86_sysfan2",
			label: "System Fan 2",
			rpm: 2295
		}],
		series: e1(.78, [
			-.12,
			-.08,
			.04,
			-.03,
			.06,
			.09,
			-.04,
			.05,
			-.02,
			.07
		])
	},
	{
		kind: "total-storage",
		title: "Total Storage",
		accent: C.cyan,
		totalBytes: r1,
		usedBytes: i1
	},
	{
		kind: "network",
		title: "Network",
		accent: C.green,
		downloadBps: X(1.2),
		uploadBps: Y(123)
	}
], o1 = [
	{
		key: "cpu",
		title: "CPU",
		subtitle: "Intel Core i5-1235U",
		accent: C.blue,
		utilizationPercent: 18,
		detailRows: [
			{
				label: "Cores / Threads",
				value: "10 / 12"
			},
			{
				label: "Base / Boost",
				value: "1.3 / 4.4 GHz"
			},
			{
				label: "Temperature",
				value: "45°C"
			},
			{
				label: "CPU Fan",
				value: "3139 RPM"
			},
			{
				label: "Power Usage",
				value: "18 W"
			}
		],
		series: e1(18, [
			-2.5,
			-1.8,
			.1,
			-.6,
			1.9,
			.4,
			2.8,
			-1.9,
			1.2,
			3.3,
			-.8,
			-1.6,
			.7,
			-.9,
			0,
			1.9,
			-2.4,
			.9,
			.1,
			1.8,
			-.7
		])
	},
	{
		key: "ram",
		title: "RAM",
		subtitle: "32 GB DDR5",
		accent: C.purple,
		utilizationPercent: 46,
		detailRows: [
			{
				label: "Used",
				value: "14.6 GB"
			},
			{
				label: "Total",
				value: "32 GB"
			},
			{
				label: "Type",
				value: "DDR5"
			},
			{
				label: "Speed",
				value: "4800 MT/s"
			}
		],
		series: e1(46, [
			-2.1,
			-1.1,
			.9,
			.1,
			-1.1,
			-2.1,
			-1.2,
			2.1,
			.3,
			1.2,
			2.9,
			1.1,
			2.1,
			-1,
			.2,
			1,
			2,
			-1.9,
			-1.1,
			.2,
			1
		])
	},
	{
		key: "gpu",
		title: "GPU",
		subtitle: "Intel Iris Xe",
		accent: C.green,
		utilizationPercent: 32,
		detailRows: [
			{
				label: "VRAM Used",
				value: "1.6 GB"
			},
			{
				label: "VRAM Total",
				value: "8.0 GB"
			},
			{
				label: "Temperature",
				value: "48°C"
			},
			{
				label: "Power Usage",
				value: "15 W"
			}
		],
		series: e1(32, [
			-3.8,
			-2,
			-1,
			1.1,
			-1,
			-2,
			2.1,
			3.8,
			1,
			.2,
			2,
			-1,
			-3,
			-2,
			1.2,
			3.1,
			2,
			.1,
			-1,
			1,
			-2
		])
	}
], s1 = [
	{
		name: "M.2 1",
		model: "Lexar NM790 1TB SSD",
		capacityBytes: q(931),
		temperatureCelsius: 40,
		status: "healthy",
		diskSlug: "nvme0n1"
	},
	{
		name: "M.2 2",
		model: "Lexar NM790 1TB SSD",
		capacityBytes: q(931),
		temperatureCelsius: 41,
		status: "healthy",
		diskSlug: "nvme1n1"
	},
	{
		name: "HDD 1",
		model: "Seagate IronWolf 12TB",
		capacityBytes: J(10.9),
		temperatureCelsius: 36,
		status: "healthy",
		diskSlug: "sda"
	},
	{
		name: "HDD 2",
		model: "Seagate IronWolf 12TB",
		capacityBytes: J(10.9),
		temperatureCelsius: 37,
		status: "healthy",
		diskSlug: "sdb"
	},
	{
		name: "HDD 3",
		model: "Seagate IronWolf 12TB",
		capacityBytes: J(10.9),
		temperatureCelsius: 36,
		status: "healthy",
		diskSlug: "sdc"
	},
	{
		name: "HDD 4",
		model: "Seagate IronWolf 12TB",
		capacityBytes: J(10.9),
		temperatureCelsius: 37,
		status: "healthy",
		diskSlug: "sdd"
	},
	{
		name: "HDD 5",
		model: "Seagate IronWolf 12TB",
		capacityBytes: J(10.9),
		temperatureCelsius: 36,
		status: "healthy",
		diskSlug: "sde"
	},
	{
		name: "HDD 6",
		model: "Seagate IronWolf 12TB",
		capacityBytes: J(10.9),
		temperatureCelsius: 37,
		status: "healthy",
		diskSlug: "sdf"
	}
], c1 = [
	{
		key: "cpu0",
		name: "CPU 0",
		usagePercent: 15.7,
		currentMHz: 1298,
		minMHz: 400,
		maxMHz: 4400,
		governor: "powersave"
	},
	{
		key: "cpu1",
		name: "CPU 1",
		usagePercent: 17,
		currentMHz: 1302,
		minMHz: 400,
		maxMHz: 4400,
		governor: "powersave"
	},
	{
		key: "cpu2",
		name: "CPU 2",
		usagePercent: 17.7,
		currentMHz: 1295,
		minMHz: 400,
		maxMHz: 4400,
		governor: "powersave"
	},
	{
		key: "cpu3",
		name: "CPU 3",
		usagePercent: 17.4,
		currentMHz: 1288,
		minMHz: 400,
		maxMHz: 4400,
		governor: "powersave"
	},
	{
		key: "cpu4",
		name: "CPU 4",
		usagePercent: 21.8,
		currentMHz: 1882,
		minMHz: 400,
		maxMHz: 4400,
		governor: "powersave"
	},
	{
		key: "cpu5",
		name: "CPU 5",
		usagePercent: 23.8,
		currentMHz: 1900,
		minMHz: 400,
		maxMHz: 4400,
		governor: "powersave"
	},
	{
		key: "cpu6",
		name: "CPU 6",
		usagePercent: 23.9,
		currentMHz: 1896,
		minMHz: 400,
		maxMHz: 4400,
		governor: "powersave"
	},
	{
		key: "cpu7",
		name: "CPU 7",
		usagePercent: 21.7,
		currentMHz: 1874,
		minMHz: 400,
		maxMHz: 4400,
		governor: "powersave"
	},
	{
		key: "cpu8",
		name: "CPU 8",
		usagePercent: 21.8,
		currentMHz: 1871,
		minMHz: 400,
		maxMHz: 4400,
		governor: "powersave"
	},
	{
		key: "cpu9",
		name: "CPU 9",
		usagePercent: 21.7,
		currentMHz: 1865,
		minMHz: 400,
		maxMHz: 4400,
		governor: "powersave"
	},
	{
		key: "cpu10",
		name: "CPU 10",
		usagePercent: 21.3,
		currentMHz: 1852,
		minMHz: 400,
		maxMHz: 4400,
		governor: "powersave"
	},
	{
		key: "cpu11",
		name: "CPU 11",
		usagePercent: 20.8,
		currentMHz: 1836,
		minMHz: 400,
		maxMHz: 4400,
		governor: "powersave"
	}
], l1 = [
	{
		key: "total",
		label: "Total",
		valueBytes: 62.5 * 1024 ** 3
	},
	{
		key: "used",
		label: "Used",
		valueBytes: 13.7 * 1024 ** 3,
		totalBytes: 62.5 * 1024 ** 3
	},
	{
		key: "buffers",
		label: "Buffers",
		valueBytes: 1.04 * 1024 ** 3,
		totalBytes: 62.5 * 1024 ** 3
	},
	{
		key: "cached",
		label: "Cached",
		valueBytes: 47.2 * 1024 ** 3,
		totalBytes: 62.5 * 1024 ** 3
	},
	{
		key: "swap-used",
		label: "Swap Used",
		valueBytes: 2.63 * 1024 ** 3,
		totalBytes: 37.3 * 1024 ** 3
	},
	{
		key: "swap-total",
		label: "Swap Total",
		valueBytes: 37.3 * 1024 ** 3
	}
], u1 = [
	{
		key: "blitter",
		label: "Blitter",
		busyPercent: 4.2,
		semaPercent: .3,
		waitPercent: .8
	},
	{
		key: "render",
		label: "Render",
		busyPercent: 32,
		semaPercent: 1.5,
		waitPercent: 3.2
	},
	{
		key: "video",
		label: "Video",
		busyPercent: 18.6,
		semaPercent: .6,
		waitPercent: 1.1
	},
	{
		key: "video-enhance",
		label: "VideoEnhance",
		busyPercent: 7.9,
		semaPercent: .1,
		waitPercent: .4
	}
], d1 = [
	{
		key: "frequency_actual_mhz",
		label: "Actual Frequency",
		value: 0,
		unit: "MHz"
	},
	{
		key: "frequency_requested_mhz",
		label: "Requested Frequency",
		value: 0,
		unit: "MHz"
	},
	{
		key: "imc_bandwidth_reads_mib_per_second",
		label: "IMC Reads",
		value: 0,
		unit: "MiB/s"
	},
	{
		key: "imc_bandwidth_writes_mib_per_second",
		label: "IMC Writes",
		value: 0,
		unit: "MiB/s"
	},
	{
		key: "interrupts_per_second",
		label: "Interrupts",
		value: 0,
		unit: "/s"
	},
	{
		key: "period_milliseconds",
		label: "Sample Period",
		value: 16.9,
		unit: "ms"
	},
	{
		key: "power_gpu_watts",
		label: "GPU Power",
		value: 0,
		unit: "W"
	},
	{
		key: "power_package_watts",
		label: "Package Power",
		value: 17.4,
		unit: "W"
	},
	{
		key: "rc6_percent",
		label: "RC6",
		value: 100,
		unit: "%"
	}
], e0 = [
	{
		key: "taskmgr_serv",
		name: "Taskmgr Serv",
		processCount: 1,
		cpuPercent: 5.24,
		memoryBytes: 49 * 1024 ** 2,
		cpuTimeSeconds: 1251.18
	},
	{
		key: "embyserver",
		name: "EmbyServer",
		processCount: 1,
		cpuPercent: 4.67,
		memoryBytes: 612 * 1024 ** 2,
		cpuTimeSeconds: 18324.3
	},
	{
		key: "dockerd",
		name: "dockerd",
		processCount: 1,
		cpuPercent: 2.82,
		memoryBytes: 184 * 1024 ** 2,
		cpuTimeSeconds: 5932.8
	},
	{
		key: "containerd",
		name: "containerd",
		processCount: 1,
		cpuPercent: 2.09,
		memoryBytes: 132 * 1024 ** 2,
		cpuTimeSeconds: 4301.2
	},
	{
		key: "postgres",
		name: "postgres",
		processCount: 4,
		cpuPercent: 1.81,
		memoryBytes: 318 * 1024 ** 2,
		cpuTimeSeconds: 7022.6
	},
	{
		key: "nginx",
		name: "nginx",
		processCount: 6,
		cpuPercent: 1.26,
		memoryBytes: 144 * 1024 ** 2,
		cpuTimeSeconds: 1288.4
	},
	{
		key: "python3",
		name: "python3",
		processCount: 2,
		cpuPercent: .96,
		memoryBytes: 228 * 1024 ** 2,
		cpuTimeSeconds: 2311.9
	},
	{
		key: "smbd",
		name: "smbd",
		processCount: 3,
		cpuPercent: .63,
		memoryBytes: 96 * 1024 ** 2,
		cpuTimeSeconds: 418.5
	},
	{
		key: "redis-server",
		name: "redis-server",
		processCount: 1,
		cpuPercent: .31,
		memoryBytes: 48 * 1024 ** 2,
		cpuTimeSeconds: 702.2
	},
	{
		key: "prometheus",
		name: "prometheus",
		processCount: 1,
		cpuPercent: .22,
		memoryBytes: 354 * 1024 ** 2,
		cpuTimeSeconds: 1550.7
	}
], t0 = [
	{
		timestampLabel: "14:25",
		totalsByInterface: {
			bond0: X(1.2),
			eth0: Y(430),
			eth1: Y(780)
		}
	},
	{
		timestampLabel: "14:25",
		totalsByInterface: {
			bond0: X(1.24),
			eth0: Y(440),
			eth1: Y(800)
		}
	},
	{
		timestampLabel: "14:25",
		totalsByInterface: {
			bond0: X(1.18),
			eth0: Y(410),
			eth1: Y(770)
		}
	},
	{
		timestampLabel: "14:26",
		totalsByInterface: {
			bond0: X(1.28),
			eth0: Y(455),
			eth1: Y(825)
		}
	},
	{
		timestampLabel: "14:26",
		totalsByInterface: {
			bond0: X(1.31),
			eth0: Y(468),
			eth1: Y(840)
		}
	},
	{
		timestampLabel: "14:26",
		totalsByInterface: {
			bond0: X(1.27),
			eth0: Y(452),
			eth1: Y(818)
		}
	},
	{
		timestampLabel: "14:27",
		totalsByInterface: {
			bond0: X(1.35),
			eth0: Y(489),
			eth1: Y(861)
		}
	},
	{
		timestampLabel: "14:27",
		totalsByInterface: {
			bond0: X(1.33),
			eth0: Y(474),
			eth1: Y(852)
		}
	},
	{
		timestampLabel: "14:27",
		totalsByInterface: {
			bond0: X(1.39),
			eth0: Y(495),
			eth1: Y(890)
		}
	},
	{
		timestampLabel: "14:28",
		totalsByInterface: {
			bond0: X(1.3),
			eth0: Y(462),
			eth1: Y(834)
		}
	},
	{
		timestampLabel: "14:28",
		totalsByInterface: {
			bond0: X(1.26),
			eth0: Y(448),
			eth1: Y(805)
		}
	},
	{
		timestampLabel: "14:29",
		totalsByInterface: {
			bond0: X(1.41),
			eth0: Y(508),
			eth1: Y(902)
		}
	},
	{
		timestampLabel: "14:29",
		totalsByInterface: {
			bond0: X(1.44),
			eth0: Y(516),
			eth1: Y(925)
		}
	},
	{
		timestampLabel: "14:30",
		totalsByInterface: {
			bond0: X(1.37),
			eth0: Y(492),
			eth1: Y(876)
		}
	},
	{
		timestampLabel: "14:30",
		totalsByInterface: {
			bond0: X(1.46),
			eth0: Y(521),
			eth1: Y(938)
		}
	}
], n0 = {
	deviceInfo: {
		model: "DXP6800 Pro",
		ugosVersion: "1.2.0",
		hostname: "DXP6800PRO",
		ipAddress: "192.168.1.100",
		uptimeSeconds: 1104120,
		lastUpdated: "2026-04-23 20:30"
	},
	hardwareSummary: a1,
	hardwareDetails: o1,
	drives: s1,
	storagePools: n1,
	dockerProjects: t1,
	dockerTotals: ((e) => ({
		totalContainers: e.reduce((e, t) => e + t.totalContainers, 0),
		runningContainers: e.reduce((e, t) => e + t.runningContainers, 0),
		totalProjects: e.length,
		onlineProjects: e.filter((e) => e.status === "up").length
	}))(t1),
	networkInterfaces: [
		{
			name: "bond0",
			status: "up",
			linkSpeedMbps: 5e3,
			temperatureCelsius: 38,
			downloadBps: Y(620),
			uploadBps: Y(580)
		},
		{
			name: "eth0",
			status: "up",
			linkSpeedMbps: 2500,
			temperatureCelsius: 37,
			downloadBps: Y(240),
			uploadBps: Y(190)
		},
		{
			name: "eth1",
			status: "up",
			linkSpeedMbps: 2500,
			temperatureCelsius: 39,
			downloadBps: Y(380),
			uploadBps: Y(400)
		}
	],
	networkTrafficHistory: t0,
	networkTrafficLines: [
		{
			key: "bond0",
			label: "bond0",
			color: C.cyan,
			currentBps: X(1.46),
			series: t0.map((e) => e.totalsByInterface.bond0 ?? 0)
		},
		{
			key: "eth0",
			label: "eth0",
			color: C.good,
			currentBps: Y(521),
			series: t0.map((e) => e.totalsByInterface.eth0 ?? 0)
		},
		{
			key: "eth1",
			label: "eth1",
			color: C.purple,
			currentBps: Y(938),
			series: t0.map((e) => e.totalsByInterface.eth1 ?? 0)
		}
	],
	cpuCores: c1,
	ramBreakdown: l1,
	gpuEngines: u1,
	gpuStats: d1,
	topProcesses: e0
}, 
// src/formatters.ts
r0 = [
	"B",
	"KB",
	"MB",
	"GB",
	"TB",
	"PB"
], i0 = [
	"bps",
	"Kbps",
	"Mbps",
	"Gbps",
	"Tbps"
], a0 = (e, t) => new Intl.NumberFormat("en-US", {
	minimumFractionDigits: t,
	maximumFractionDigits: t
}).format(e), o0 = (e, t, n) => Math.min(n, Math.max(t, e)), Z = (e, t = 0) => `${a0(e, t)}%`, s0 = (e) => `${a0(e, e >= 10 ? 1 : e >= 1 ? 2 : 3)}%`, c0 = (e, t = 1) => {
	if (!Number.isFinite(e) || e <= 0) return "0 B";
	let n = Math.min(Math.floor(Math.log(e) / Math.log(1024)), r0.length - 1);
	return `${a0(e / 1024 ** n, n === 0 ? 0 : t)} ${r0[n]}`;
}, l0 = (e) => c0(e, +(e >= 1024 ** 4)), u0 = (e, t = 1) => {
	if (!Number.isFinite(e) || e <= 0) return "0 bps";
	let n = Math.min(Math.floor(Math.log(e) / Math.log(1e3)), i0.length - 1);
	return `${a0(e / 1e3 ** n, n === 0 ? 0 : t)} ${i0[n]}`;
}, d0 = (e, t = 1) => `${c0(e, t)}/s`, ev = (e) => `${Math.floor(e / 86400)}d ${Math.floor(e % 86400 / 3600)}h ${Math.floor(e % 3600 / 60)}m`, tv = (e) => `${a0(e, 0)}°C`, nv = (e, t) => `${l0(e)} / ${l0(t)}`, rv = (e, t) => t > 0 ? e / t * 100 : 0, 
// ../node_modules/simple-icons/index.mjs
iv = "<svg role=\"img\" viewBox=\"0 0 24 24\" xmlns=\"http://www.w3.org/2000/svg\"><title>", av = "</title><path d=\"", ov = "\"/></svg>", sv = {
	title: "Gitea",
	slug: "gitea",
	get svg() {
		return iv + "Gitea" + av + this.path + ov;
	},
	path: "M4.209 4.603c-.247 0-.525.02-.84.088-.333.07-1.28.283-2.054 1.027C-.403 7.25.035 9.685.089 10.052c.065.446.263 1.687 1.21 2.768 1.749 2.141 5.513 2.092 5.513 2.092s.462 1.103 1.168 2.119c.955 1.263 1.936 2.248 2.89 2.367 2.406 0 7.212-.004 7.212-.004s.458.004 1.08-.394c.535-.324 1.013-.893 1.013-.893s.492-.527 1.18-1.73c.21-.37.385-.729.538-1.068 0 0 2.107-4.471 2.107-8.823-.042-1.318-.367-1.55-.443-1.627-.156-.156-.366-.153-.366-.153s-4.475.252-6.792.306c-.508.011-1.012.023-1.512.027v4.474l-.634-.301c0-1.39-.004-4.17-.004-4.17-1.107.016-3.405-.084-3.405-.084s-5.399-.27-5.987-.324c-.187-.011-.401-.032-.648-.032zm.354 1.832h.111s.271 2.269.6 3.597C5.549 11.147 6.22 13 6.22 13s-.996-.119-1.641-.348c-.99-.324-1.409-.714-1.409-.714s-.73-.511-1.096-1.52C1.444 8.73 2.021 7.7 2.021 7.7s.32-.859 1.47-1.145c.395-.106.863-.12 1.072-.12zm8.33 2.554c.26.003.509.127.509.127l.868.422-.529 1.075a.686.686 0 0 0-.614.359.685.685 0 0 0 .072.756l-.939 1.924a.69.69 0 0 0-.66.527.687.687 0 0 0 .347.763.686.686 0 0 0 .867-.206.688.688 0 0 0-.069-.882l.916-1.874a.667.667 0 0 0 .237-.02.657.657 0 0 0 .271-.137 8.826 8.826 0 0 1 1.016.512.761.761 0 0 1 .286.282c.073.21-.073.569-.073.569-.087.29-.702 1.55-.702 1.55a.692.692 0 0 0-.676.477.681.681 0 1 0 1.157-.252c.073-.141.141-.282.214-.431.19-.397.515-1.16.515-1.16.035-.066.218-.394.103-.814-.095-.435-.48-.638-.48-.638-.467-.301-1.116-.58-1.116-.58s0-.156-.042-.27a.688.688 0 0 0-.148-.241l.516-1.062 2.89 1.401s.48.218.583.619c.073.282-.019.534-.069.657-.24.587-2.1 4.317-2.1 4.317s-.232.554-.748.588a1.065 1.065 0 0 1-.393-.045l-.202-.08-4.31-2.1s-.417-.218-.49-.596c-.083-.31.104-.691.104-.691l2.073-4.272s.183-.37.466-.497a.855.855 0 0 1 .35-.077z",
	source: "https://github.com/go-gitea/gitea/blob/e0c753e770a64cda5e3900aa1da3d7e1f3263c9a/assets/logo.svg",
	hex: "609926"
}, cv = {
	title: "Grafana",
	slug: "grafana",
	get svg() {
		return iv + "Grafana" + av + this.path + ov;
	},
	path: "M23.02 10.59a8.578 8.578 0 0 0-.862-3.034 8.911 8.911 0 0 0-1.789-2.445c.337-1.342-.413-2.505-.413-2.505-1.292-.08-2.113.4-2.416.62-.052-.02-.102-.044-.154-.064-.22-.089-.446-.172-.677-.247-.231-.073-.47-.14-.711-.197a9.867 9.867 0 0 0-.875-.161C14.557.753 12.94 0 12.94 0c-1.804 1.145-2.147 2.744-2.147 2.744l-.018.093c-.098.029-.2.057-.298.088-.138.042-.275.094-.413.143-.138.055-.275.107-.41.166a8.869 8.869 0 0 0-1.557.87l-.063-.029c-2.497-.955-4.716.195-4.716.195-.203 2.658.996 4.33 1.235 4.636a11.608 11.608 0 0 0-.607 2.635C1.636 12.677.953 15.014.953 15.014c1.926 2.214 4.171 2.351 4.171 2.351.003-.002.006-.002.006-.005.285.509.615.994.986 1.446.156.19.32.371.488.548-.704 2.009.099 3.68.099 3.68 2.144.08 3.553-.937 3.849-1.173a9.784 9.784 0 0 0 3.164.501h.08l.055-.003.107-.002.103-.005.003.002c1.01 1.44 2.788 1.646 2.788 1.646 1.264-1.332 1.337-2.653 1.337-2.94v-.058c0-.02-.003-.039-.003-.06.265-.187.52-.387.758-.6a7.875 7.875 0 0 0 1.415-1.7c1.43.083 2.437-.885 2.437-.885-.236-1.49-1.085-2.216-1.264-2.354l-.018-.013-.016-.013a.217.217 0 0 1-.031-.02c.008-.092.016-.18.02-.27.011-.162.016-.323.016-.48v-.253l-.005-.098-.008-.135a1.891 1.891 0 0 0-.01-.13c-.003-.042-.008-.083-.013-.125l-.016-.124-.018-.122a6.215 6.215 0 0 0-2.032-3.73 6.015 6.015 0 0 0-3.222-1.46 6.292 6.292 0 0 0-.85-.048l-.107.002h-.063l-.044.003-.104.008a4.777 4.777 0 0 0-3.335 1.695c-.332.4-.592.84-.768 1.297a4.594 4.594 0 0 0-.312 1.817l.003.091c.005.055.007.11.013.164a3.615 3.615 0 0 0 .698 1.82 3.53 3.53 0 0 0 1.827 1.282c.33.098.66.14.971.137.039 0 .078 0 .114-.002l.063-.003c.02 0 .041-.003.062-.003.034-.002.065-.007.099-.01.007 0 .018-.003.028-.003l.031-.005.06-.008a1.18 1.18 0 0 0 .112-.02c.036-.008.072-.013.109-.024a2.634 2.634 0 0 0 .914-.415c.028-.02.056-.041.085-.065a.248.248 0 0 0 .039-.35.244.244 0 0 0-.309-.06l-.078.042c-.09.044-.184.083-.283.116a2.476 2.476 0 0 1-.475.096c-.028.003-.054.006-.083.006l-.083.002c-.026 0-.054 0-.08-.002l-.102-.006h-.012l-.024.006c-.016-.003-.031-.003-.044-.006-.031-.002-.06-.007-.091-.01a2.59 2.59 0 0 1-.724-.213 2.557 2.557 0 0 1-.667-.438 2.52 2.52 0 0 1-.805-1.475 2.306 2.306 0 0 1-.029-.444l.006-.122v-.023l.002-.031c.003-.021.003-.04.005-.06a3.163 3.163 0 0 1 1.352-2.29 3.12 3.12 0 0 1 .937-.43 2.946 2.946 0 0 1 .776-.101h.06l.07.002.045.003h.026l.07.005a4.041 4.041 0 0 1 1.635.49 3.94 3.94 0 0 1 1.602 1.662 3.77 3.77 0 0 1 .397 1.414l.005.076.003.075c.002.026.002.05.002.075 0 .024.003.052 0 .07v.065l-.002.073-.008.174a6.195 6.195 0 0 1-.08.639 5.1 5.1 0 0 1-.267.927 5.31 5.31 0 0 1-.624 1.13 5.052 5.052 0 0 1-3.237 2.014 4.82 4.82 0 0 1-.649.066l-.039.003h-.287a6.607 6.607 0 0 1-1.716-.265 6.776 6.776 0 0 1-3.4-2.274 6.75 6.75 0 0 1-.746-1.15 6.616 6.616 0 0 1-.714-2.596l-.005-.083-.002-.02v-.056l-.003-.073v-.096l-.003-.104v-.07l.003-.163c.008-.22.026-.45.054-.678a8.707 8.707 0 0 1 .28-1.355c.128-.444.286-.872.473-1.277a7.04 7.04 0 0 1 1.456-2.1 5.925 5.925 0 0 1 .953-.763c.169-.111.343-.213.524-.306.089-.05.182-.091.273-.135.047-.02.093-.042.138-.062a7.177 7.177 0 0 1 .714-.267l.145-.045c.049-.015.098-.026.148-.041.098-.029.197-.052.296-.076.049-.013.1-.02.15-.033l.15-.032.151-.028.076-.013.075-.01.153-.024c.057-.01.114-.013.171-.023l.169-.021c.036-.003.073-.008.106-.01l.073-.008.036-.003.042-.002c.057-.003.114-.008.171-.01l.086-.006h.023l.037-.003.145-.007a7.999 7.999 0 0 1 1.708.125 7.917 7.917 0 0 1 2.048.68 8.253 8.253 0 0 1 1.672 1.09l.09.077.089.078c.06.052.114.107.171.159.057.052.112.106.166.16.052.055.107.107.159.164a8.671 8.671 0 0 1 1.41 1.978c.012.026.028.052.04.078l.04.078.075.156c.023.051.05.1.07.153l.065.15a8.848 8.848 0 0 1 .45 1.34.19.19 0 0 0 .201.142.186.186 0 0 0 .172-.184c.01-.246.002-.532-.024-.856z",
	source: "https://grafana.com",
	hex: "F46800"
}, lv = {
	title: "Home Assistant",
	slug: "homeassistant",
	get svg() {
		return iv + "Home Assistant" + av + this.path + ov;
	},
	path: "M22.939 10.627 13.061.749a1.505 1.505 0 0 0-2.121 0l-9.879 9.878C.478 11.21 0 12.363 0 13.187v9c0 .826.675 1.5 1.5 1.5h9.227l-4.063-4.062a2.034 2.034 0 0 1-.664.113c-1.13 0-2.05-.92-2.05-2.05s.92-2.05 2.05-2.05 2.05.92 2.05 2.05c0 .233-.041.456-.113.665l3.163 3.163V9.928a2.05 2.05 0 0 1-1.15-1.84c0-1.13.92-2.05 2.05-2.05s2.05.92 2.05 2.05a2.05 2.05 0 0 1-1.15 1.84v8.127l3.146-3.146A2.051 2.051 0 0 1 18 12.239c1.13 0 2.05.92 2.05 2.05s-.92 2.05-2.05 2.05c-.25 0-.488-.047-.709-.13L12.9 20.602v3.088h9.6c.825 0 1.5-.675 1.5-1.5v-9c0-.825-.477-1.977-1.061-2.561z",
	source: "https://github.com/home-assistant/assets/blob/0f69676da79c3881e7dfca6d6c0a5739f88273d8/logo/home-assistant-logo.zip",
	hex: "18BCF2",
	guidelines: "https://design.home-assistant.io/#brand/logo"
}, uv = {
	title: "Jellyfin",
	slug: "jellyfin",
	get svg() {
		return iv + "Jellyfin" + av + this.path + ov;
	},
	path: "M12 .002C8.826.002-1.398 18.537.16 21.666c1.56 3.129 22.14 3.094 23.682 0C25.384 18.573 15.177 0 12 0zm7.76 18.949c-1.008 2.028-14.493 2.05-15.514 0C3.224 16.9 9.92 4.755 12.003 4.755c2.081 0 8.77 12.166 7.759 14.196zM12 9.198c-1.054 0-4.446 6.15-3.93 7.189.518 1.04 7.348 1.027 7.86 0 .511-1.027-2.874-7.19-3.93-7.19z",
	source: "https://jellyfin.org/docs/general/contributing/branding.html",
	hex: "00A4DC",
	guidelines: "https://jellyfin.org/docs/general/contributing/branding.html"
}, dv = {
	title: "MySQL",
	slug: "mysql",
	get svg() {
		return iv + "MySQL" + av + this.path + ov;
	},
	path: "M16.405 5.501c-.115 0-.193.014-.274.033v.013h.014c.054.104.146.18.214.273.054.107.1.214.154.32l.014-.015c.094-.066.14-.172.14-.333-.04-.047-.046-.094-.08-.14-.04-.067-.126-.1-.18-.153zM5.77 18.695h-.927a50.854 50.854 0 00-.27-4.41h-.008l-1.41 4.41H2.45l-1.4-4.41h-.01a72.892 72.892 0 00-.195 4.41H0c.055-1.966.192-3.81.41-5.53h1.15l1.335 4.064h.008l1.347-4.064h1.095c.242 2.015.384 3.86.428 5.53zm4.017-4.08c-.378 2.045-.876 3.533-1.492 4.46-.482.716-1.01 1.073-1.583 1.073-.153 0-.34-.046-.566-.138v-.494c.11.017.24.026.386.026.268 0 .483-.075.647-.222.197-.18.295-.382.295-.605 0-.155-.077-.47-.23-.944L6.23 14.615h.91l.727 2.36c.164.536.233.91.205 1.123.4-1.064.678-2.227.835-3.483zm12.325 4.08h-2.63v-5.53h.885v4.85h1.745zm-3.32.135l-1.016-.5c.09-.076.177-.158.255-.25.433-.506.648-1.258.648-2.253 0-1.83-.718-2.746-2.155-2.746-.704 0-1.254.232-1.65.697-.43.508-.646 1.256-.646 2.245 0 .972.19 1.686.574 2.14.35.41.877.615 1.583.615.264 0 .506-.033.725-.098l1.325.772.36-.622zM15.5 17.588c-.225-.36-.337-.94-.337-1.736 0-1.393.424-2.09 1.27-2.09.443 0 .77.167.977.5.224.362.336.936.336 1.723 0 1.404-.424 2.108-1.27 2.108-.445 0-.77-.167-.978-.5zm-1.658-.425c0 .47-.172.856-.516 1.156-.344.3-.803.45-1.384.45-.543 0-1.064-.172-1.573-.515l.237-.476c.438.22.833.328 1.19.328.332 0 .593-.073.783-.22a.754.754 0 00.3-.615c0-.33-.23-.61-.648-.845-.388-.213-1.163-.657-1.163-.657-.422-.307-.632-.636-.632-1.177 0-.45.157-.81.47-1.085.315-.278.72-.415 1.22-.415.512 0 .98.136 1.4.41l-.213.476a2.726 2.726 0 00-1.064-.23c-.283 0-.502.068-.654.206a.685.685 0 00-.248.524c0 .328.234.61.666.85.393.215 1.187.67 1.187.67.433.305.648.63.648 1.168zm9.382-5.852c-.535-.014-.95.04-1.297.188-.1.04-.26.04-.274.167.055.053.063.14.11.214.08.134.218.313.346.407.14.11.28.216.427.31.26.16.555.255.81.416.145.094.293.213.44.313.073.05.12.14.214.172v-.02c-.046-.06-.06-.147-.105-.214-.067-.067-.134-.127-.2-.193a3.223 3.223 0 00-.695-.675c-.214-.146-.682-.35-.77-.595l-.013-.014c.146-.013.32-.066.46-.106.227-.06.435-.047.67-.106.106-.027.213-.06.32-.094v-.06c-.12-.12-.21-.283-.334-.395a8.867 8.867 0 00-1.104-.823c-.21-.134-.476-.22-.697-.334-.08-.04-.214-.06-.26-.127-.12-.146-.19-.34-.275-.514a17.69 17.69 0 01-.547-1.163c-.12-.262-.193-.523-.34-.763-.69-1.137-1.437-1.826-2.586-2.5-.247-.14-.543-.2-.856-.274-.167-.008-.334-.02-.5-.027-.11-.047-.216-.174-.31-.235-.38-.24-1.364-.76-1.644-.072-.18.434.267.862.422 1.082.115.153.26.328.34.5.047.116.06.235.107.356.106.294.207.622.347.897.073.14.153.287.247.413.054.073.146.107.167.227-.094.136-.1.334-.154.5-.24.757-.146 1.693.194 2.25.107.166.362.534.703.393.3-.12.234-.5.32-.835.02-.08.007-.133.048-.187v.015c.094.188.188.367.274.555.206.328.566.668.867.895.16.12.287.328.487.402v-.02h-.015c-.043-.058-.1-.086-.154-.133a3.445 3.445 0 01-.35-.4 8.76 8.76 0 01-.747-1.218c-.11-.21-.202-.436-.29-.643-.04-.08-.04-.2-.107-.24-.1.146-.247.273-.32.453-.127.288-.14.642-.188 1.01-.027.007-.014 0-.027.014-.214-.052-.287-.274-.367-.46-.2-.475-.233-1.238-.06-1.785.047-.14.247-.582.167-.716-.042-.127-.174-.2-.247-.303a2.478 2.478 0 01-.24-.427c-.16-.374-.24-.788-.414-1.162-.08-.173-.22-.354-.334-.513-.127-.18-.267-.307-.368-.52-.033-.073-.08-.194-.027-.274.014-.054.042-.075.094-.09.088-.072.335.022.422.062.247.1.455.194.662.334.094.066.195.193.315.226h.14c.214.047.455.014.655.073.355.114.675.28.962.46a5.953 5.953 0 012.085 2.286c.08.154.115.295.188.455.14.33.313.663.455.982.14.315.275.636.476.897.1.14.502.213.682.286.133.06.34.115.46.188.23.14.454.3.67.454.11.076.443.243.463.378z",
	source: "https://www.mysql.com/about/legal/logos.html",
	hex: "4479A1",
	guidelines: "https://www.mysql.com/about/legal/logos.html"
}, ey = {
	title: "NGINX",
	slug: "nginx",
	get svg() {
		return iv + "NGINX" + av + this.path + ov;
	},
	path: "M12 0L1.605 6v12L12 24l10.395-6V6L12 0zm6 16.59c0 .705-.646 1.29-1.529 1.29-.631 0-1.351-.255-1.801-.81l-6-7.141v6.66c0 .721-.57 1.29-1.274 1.29H7.32c-.721 0-1.29-.6-1.29-1.29V7.41c0-.705.63-1.29 1.5-1.29.646 0 1.38.255 1.83.81l5.97 7.141V7.41c0-.721.6-1.29 1.29-1.29h.075c.72 0 1.29.6 1.29 1.29v9.18H18z",
	source: "https://www.nginx.com/press/",
	hex: "009639",
	guidelines: "https://www.nginx.com/press/"
}, ty = {
	title: "qbittorrent",
	slug: "qbittorrent",
	get svg() {
		return iv + "qbittorrent" + av + this.path + ov;
	},
	path: "M11.911 23.994c-1.31 0-2.605-.232-3.831-.705-3.4-1.024-6.2-3.865-7.433-7.58-1.23-3.708-.685-7.654 1.459-10.554C4.062 2.038 7.677.094 11.742.008c4.064-.079 7.758 1.703 9.882 4.785a12.066 12.066 0 0 1 2.369 7.145c.138 3.733-1.75 7.368-5.052 9.728-2.147 1.535-4.61 2.328-7.03 2.328zm.11-22.314c-.081 0-.162 0-.244.002-3.5.074-6.599 1.725-8.29 4.415-1.856 2.516-2.31 5.893-1.25 9.086 1.06 3.197 3.448 5.636 6.386 6.523 3.025 1.165 6.496.633 9.345-1.402 2.847-2.035 4.473-5.144 4.351-8.318v-.032c0-2.214-.73-4.41-2.055-6.185-1.78-2.58-4.84-4.09-8.243-4.09zM9.406 20.246v-4.578a2.663 2.663 0 0 1-.952.863 2.573 2.573 0 0 1-1.29.344c-1.016 0-1.893-.444-2.63-1.33-.731-.887-1.097-2.102-1.097-3.646 0-.939.148-1.781.444-2.527.301-.746.734-1.309 1.299-1.69A3.26 3.26 0 0 1 7.052 7.1c1.058 0 1.891.487 2.5 1.46v-1.25h1.306v12.935H9.406zm-4.477-8.285c0 1.203.232 2.108.694 2.711.463.6 1.016.9 1.662.9.619 0 1.15-.286 1.597-.855.446-.576.67-1.447.67-2.615 0-1.245-.237-2.18-.71-2.81-.468-.627-1.02-.941-1.654-.941-.63 0-1.164.293-1.605.88-.435.581-.654 1.491-.654 2.73m9.55 4.702h-1.346V3.755h1.452v4.604c.613-.84 1.395-1.258 2.347-1.258.526 0 1.024.117 1.492.351.464.222.864.558 1.161.978.307.416.546.922.718 1.514.172.593.258 1.227.258 1.902 0 1.603-.363 2.841-1.088 3.716-.727.874-1.598 1.312-2.614 1.312-1.011 0-1.804-.46-2.379-1.382v1.17m-.016-4.746c0 1.122.14 1.932.42 2.432.456.815 1.074 1.223 1.854 1.223.635 0 1.183-.3 1.646-.898.462-.604.693-1.503.693-2.695 0-1.22-.224-2.122-.67-2.703-.44-.58-.975-.872-1.605-.872-.634 0-1.182.303-1.645.907-.463.6-.694 1.468-.694 2.607",
	source: "https://github.com/qbittorrent/qBittorrent/blob/73028f9930d9ab9d89edb60ed4aedb66d75669d9/src/icons/qbittorrent-tray-light.svg",
	hex: "2F67BA"
}, ny = {
	title: "Uptime Kuma",
	slug: "uptimekuma",
	get svg() {
		return iv + "Uptime Kuma" + av + this.path + ov;
	},
	path: "M11.759.955c-4.071 0-7.93 2.265-10.06 5.774l-.16.263-.116.284c-1.81 4.44-2.188 9.118.621 12.459 2.67 3.174 6.221 3.328 9.477 3.308 3.256-.02 6.323-.482 8.995-2.032C22.75 19.714 24 16.917 24 14.53c0-2.388-.724-4.698-1.882-7.343l-.112-.257-.148-.238C19.683 3.2 15.83.955 11.758.955Zm0 3.868c2.919 0 5.19 1.305 6.816 3.914 2.076 4.747 2.076 7.724 0 8.929-3.116 1.808-11.234 2.359-13.57-.42-1.558-1.853-1.558-4.69 0-8.51 1.584-2.608 3.835-3.913 6.754-3.913z",
	source: "https://uptime.kuma.pet",
	hex: "5CDD8B"
}, 
// src/project-logos.ts
ry = "linear-gradient(180deg, rgba(255, 255, 255, 0.06), rgba(255, 255, 255, 0.02))", Q = (e, t) => ({
	kind: "path",
	path: e,
	color: t,
	viewBox: "0 0 24 24",
	background: ry
}), iy = (e, t, n) => ({
	kind: "image",
	src: e,
	alt: t,
	fallback: n,
	background: ry
}), ay = Q("M16,11.78L20.24,4.45L21.97,5.45L16.74,14.5L10.23,10.75L5.46,19H22V21H2V3H4V17.54L9.5,8L16,11.78Z", C.softBlue), oy = ay, sy = {
	gitea: Q(sv.path, `#${sv.hex}`),
	grafana: Q(cv.path, `#${cv.hex}`),
	go_back_db: Q(dv.path, `#${dv.hex}`),
	gorent: iy("data:image/svg+xml,%3csvg%20width='512'%20height='512'%20viewBox='0%200%20512%20512'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cdefs%3e%3clinearGradient%20id='bg'%20x1='48'%20y1='56'%20x2='464'%20y2='464'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%230F172A'%20/%3e%3cstop%20offset='0.52'%20stop-color='%231D4ED8'%20/%3e%3cstop%20offset='1'%20stop-color='%2306B6D4'%20/%3e%3c/linearGradient%3e%3clinearGradient%20id='house'%20x1='116'%20y1='140'%20x2='402'%20y2='410'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23FFFFFF'%20stop-opacity='0.98'%20/%3e%3cstop%20offset='1'%20stop-color='%23DDEBFF'%20stop-opacity='0.94'%20/%3e%3c/linearGradient%3e%3clinearGradient%20id='accent'%20x1='242'%20y1='218'%20x2='364'%20y2='372'%20gradientUnits='userSpaceOnUse'%3e%3cstop%20stop-color='%23F59E0B'%20/%3e%3cstop%20offset='1'%20stop-color='%23F97316'%20/%3e%3c/linearGradient%3e%3cfilter%20id='shadow'%20x='40'%20y='52'%20width='432'%20height='424'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeDropShadow%20dx='0'%20dy='18'%20stdDeviation='18'%20flood-color='%230F172A'%20flood-opacity='0.26'%20/%3e%3c/filter%3e%3c/defs%3e%3crect%20width='512'%20height='512'%20rx='124'%20fill='url(%23bg)'%20/%3e%3ccircle%20cx='412'%20cy='112'%20r='46'%20fill='%23FFFFFF'%20fill-opacity='0.14'%20/%3e%3ccircle%20cx='112'%20cy='418'%20r='58'%20fill='%23FFFFFF'%20fill-opacity='0.08'%20/%3e%3cg%20filter='url(%23shadow)'%3e%3cpath%20d='M98%20224L256%20102L414%20224V376C414%20399.196%20395.196%20418%20372%20418H140C116.804%20418%2098%20399.196%2098%20376V224Z'%20fill='url(%23house)'%20/%3e%3cpath%20d='M74%20230L256%2088L438%20230'%20stroke='%23F8FBFF'%20stroke-width='30'%20stroke-linecap='round'%20stroke-linejoin='round'%20/%3e%3c/g%3e%3cpath%20d='M152%20362C152%20349.297%20162.297%20339%20175%20339H214V412H152V362Z'%20fill='%23C9DDFF'%20/%3e%3cpath%20d='M232%20294C232%20281.297%20242.297%20271%20255%20271H296V412H232V294Z'%20fill='%237DB5FF'%20/%3e%3cpath%20d='M314%20240C314%20227.297%20324.297%20217%20337%20217H368V412H314V240Z'%20fill='url(%23accent)'%20/%3e%3cpath%20d='M154%20422H368'%20stroke='%23D0E2FF'%20stroke-width='14'%20stroke-linecap='round'%20/%3e%3cpath%20d='M188%20198L226%20168L261%20196L332%20148'%20stroke='%23FFFFFF'%20stroke-width='14'%20stroke-linecap='round'%20stroke-linejoin='round'%20/%3e%3cpath%20d='M332%20148V178'%20stroke='%23FFFFFF'%20stroke-width='12'%20stroke-linecap='round'%20/%3e%3cpath%20d='M332%20148H302'%20stroke='%23FFFFFF'%20stroke-width='12'%20stroke-linecap='round'%20/%3e%3c/svg%3e", "GoRent logo", ay),
	"home-assistant": Q(lv.path, `#${lv.hex}`),
	home_assistant: Q(lv.path, `#${lv.hex}`),
	jellyfin: Q(uv.path, `#${uv.hex}`),
	kuma: Q(ny.path, `#${ny.hex}`),
	kuma_monitoring: Q(ny.path, `#${ny.hex}`),
	monitoring: Q(cv.path, `#${cv.hex}`),
	virtual_machines: Q("M22,18H17A1,1 0 0,1 16,17V7A1,1 0 0,1 17,6H22A1,1 0 0,1 23,7V17A1,1 0 0,1 22,18M22,8H17V9H22V8M22,10H17V11H22V10M9,15V17H10V18H5V17H6V15H2A1,1 0 0,1 1,14V7A1,1 0 0,1 2,6H13A1,1 0 0,1 14,7V14A1,1 0 0,1 13,15H9M12,8H3V13H12V8Z", C.cyan),
	"uptime-kuma": Q(ny.path, `#${ny.hex}`),
	uptime_kuma: Q(ny.path, `#${ny.hex}`),
	nas: iy("data:image/svg+xml,%3csvg%20xmlns='http://www.w3.org/2000/svg'%20width='256'%20height='256'%20viewBox='0%200%20256%20256'%20fill='none'%3e%3crect%20width='256'%20height='256'%20rx='48'%20fill='%230A1B2D'/%3e%3crect%20x='24'%20y='24'%20width='208'%20height='208'%20rx='40'%20fill='%230D2238'%20stroke='%23163B5A'%20stroke-width='4'/%3e%3cpath%20d='M56%2092c0-20.987%2017.013-38%2038-38h68v28H98c-8.837%200-16%207.163-16%2016v60c0%208.837%207.163%2016%2016%2016h60c8.837%200%2016-7.163%2016-16v-28h26v32c0%2020.987-17.013%2038-38%2038H94c-20.987%200-38-17.013-38-38V92z'%20fill='%2300D2FF'/%3e%3cpath%20d='M170%2096h26v26h-26z'%20fill='%2300F08A'/%3e%3cpath%20d='M170%20130h26v26h-26z'%20fill='%2300F08A'/%3e%3cpath%20d='M170%20164h26v26h-26z'%20fill='%2300F08A'/%3e%3c/svg%3e", "UGREEN logo", ((e) => ({
		kind: "inline-svg",
		svg: e,
		background: ry
	}))(`
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path fill="${C.cyan}" d="M9.37 4L10.78 6.5L9.37 9H6.63L5.23 6.5L6.63 4H9.37M10.25 2H5.75C5.56 2 5.39 2.11 5.31 2.26L3.09 6.22L3 6.5L3.09 6.78L5.31 10.74C5.39 10.89 5.56 11 5.75 11H10.25C10.44 11 10.61 10.89 10.69 10.74L12.91 6.78L13 6.5L12.91 6.22L10.69 2.26C10.61 2.11 10.44 2 10.25 2M18.62 9.5L20 12L18.62 14.5H15.88L14.5 12L15.88 9.5H18.62M19.5 7.5H15C14.81 7.5 14.64 7.61 14.56 7.76L12.34 11.72L12.25 12L12.34 12.28L14.56 16.24C14.64 16.39 14.81 16.5 15 16.5H19.5C19.69 16.5 19.86 16.39 19.94 16.24L22.16 12.28L22.25 12L22.16 11.72L19.94 7.76C19.86 7.61 19.69 7.5 19.5 7.5M9.37 15L10.78 17.5L9.37 20H6.63L5.23 17.5L6.63 15H9.37M10.25 13H5.75C5.56 13 5.39 13.11 5.31 13.26L3.09 17.22L3 17.5L3.09 17.78L5.31 21.74C5.39 21.89 5.56 22 5.75 22H10.25C10.44 22 10.61 21.89 10.69 21.74L12.91 17.78L13 17.5L12.91 17.22L10.69 13.26C10.61 13.11 10.44 13 10.25 13Z"></path>
      </svg>
    `)),
	torrent: Q(ty.path, `#${ty.hex}`),
	webserver: Q(ey.path, `#${ey.hex}`)
};
C.softBlue;
// src/styles.ts
var cy = e`
  :host {
    --ug-card-bg: radial-gradient(circle at top, ${p(C.panelTop)}, ${p(C.panelBottom)});
    --ug-panel: ${p(C.panelSolid)};
    --ug-border: ${p(C.border)};
    --ug-border-strong: ${p(C.borderStrong)};
    --ug-text-main: ${p(C.textMain)};
    --ug-text-soft: ${p(C.textSoft)};
    --ug-good: ${p(C.good)};
    --ug-purple: ${p(C.purple)};
    --ug-cyan: ${p(C.cyan)};
    --ug-blue: ${p(C.blue)};
    --ug-yellow: ${p(C.yellow)};
    --ug-danger: ${p(C.danger)};
    --ug-shadow: 0 0 0 1px rgba(38, 85, 145, 0.25), 0 10px 30px rgba(0, 0, 0, 0.28),
      inset 0 1px 0 rgba(255, 255, 255, 0.03);
    display: block;
    color: var(--ug-text-main);
    font-family: Inter, system-ui, sans-serif;
  }

  ha-card {
    background: linear-gradient(180deg, rgba(4, 17, 35, 0.94), rgba(2, 12, 25, 0.98));
    border: 1px solid rgba(45, 121, 214, 0.28);
    border-radius: 26px;
    box-shadow: 0 14px 40px rgba(0, 0, 0, 0.35), inset 0 0 0 1px rgba(24, 172, 255, 0.08);
    overflow: hidden;
  }

  .shell {
    padding: ${14}px;
    display: grid;
    gap: ${12}px;
    grid-template-columns: 396px minmax(628px, 1fr) minmax(182px, 0.4fr);
    align-items: start;
    background:
      radial-gradient(circle at 15% 10%, rgba(0, 198, 255, 0.09), transparent 26%),
      radial-gradient(circle at 80% 18%, rgba(146, 83, 255, 0.08), transparent 24%),
      linear-gradient(180deg, ${p(C.shellTop)}, ${p(C.shellBottom)});
  }

  .shell > * {
    align-self: start;
    min-width: 0;
  }

  .panel {
    background: var(--ug-card-bg);
    border: 1px solid var(--ug-border);
    border-radius: ${18}px;
    box-shadow: var(--ug-shadow);
    overflow: hidden;
  }

  .panel-title,
  .subsection-title {
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--ug-text-main);
    text-transform: uppercase;
    letter-spacing: 0.02em;
  }

  .panel-title {
    padding: 14px 16px 10px;
    font-size: 14px;
  }

  .panel-title svg,
  .subsection-title svg {
    width: 18px;
    height: 18px;
    flex: 0 0 18px;
    display: block;
  }

  .subsection-title {
    font-size: 12px;
    color: var(--ug-text-soft);
    margin-bottom: 10px;
  }

  .sidebar {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .main-column {
    display: flex;
    flex-direction: column;
    gap: 12px;
    min-width: 0;
  }

  .device-head {
    padding: 16px 18px 12px;
    display: grid;
    gap: 10px;
  }

  .device-title {
    font-size: 28px;
    font-weight: 700;
    letter-spacing: -0.02em;
  }

  .device-subtitle {
    color: var(--ug-cyan);
    font-size: 16px;
  }

  .device-mode-row {
    display: flex;
    align-items: center;
    gap: 10px;
    flex-wrap: wrap;
  }

  .mode-chip {
    display: inline-flex;
    align-items: center;
    min-height: 24px;
    padding: 0 10px;
    border-radius: 999px;
    border: 1px solid rgba(255, 255, 255, 0.12);
    background: rgba(255, 255, 255, 0.05);
    color: var(--ug-text-main);
    font-size: 12px;
    font-weight: 600;
    letter-spacing: 0.03em;
    text-transform: uppercase;
  }

  .mode-chip.live {
    border-color: rgba(105, 235, 87, 0.35);
    background: rgba(105, 235, 87, 0.12);
    color: var(--ug-good);
  }

  .mode-chip.missing {
    border-color: rgba(255, 216, 77, 0.32);
    background: rgba(255, 216, 77, 0.12);
    color: var(--ug-yellow);
  }

  .mode-chip.preview {
    border-color: rgba(42, 167, 255, 0.35);
    background: rgba(42, 167, 255, 0.12);
    color: var(--ug-blue);
  }

  .device-mode-note {
    color: var(--ug-text-soft);
    font-size: 12px;
  }

  .info-list {
    border-top: 1px solid rgba(255, 255, 255, 0.06);
    margin-top: 4px;
    padding-top: 10px;
    display: grid;
    gap: 10px;
  }

  .info-row {
    display: grid;
    grid-template-columns: 20px 1fr auto;
    gap: 10px;
    align-items: center;
    color: var(--ug-text-soft);
    font-size: 14px;
  }

  .info-row svg {
    width: 16px;
    height: 16px;
    display: block;
  }

  .info-row strong {
    color: var(--ug-text-main);
    font-weight: 500;
  }

  .sidebar-grid {
    display: grid;
    grid-template-columns: 1fr;
    gap: 10px;
  }

  .mini-card,
  .storage-card,
  .network-card,
  .docker-summary,
  .docker-item,
  .hardware-card,
  .table-card {
    background: linear-gradient(180deg, rgba(9, 23, 43, 0.96), rgba(8, 19, 36, 0.92));
    border: 1px solid rgba(47, 103, 177, 0.34);
    border-radius: ${14}px;
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.02);
  }

  .interactive {
    width: 100%;
    color: inherit;
    font: inherit;
    line-height: inherit;
    text-align: left;
    cursor: pointer;
    box-sizing: border-box;
    transition:
      border-color 160ms ease,
      box-shadow 160ms ease,
      transform 160ms ease;
  }

  .mini-card.interactive {
    display: grid;
    align-content: start;
  }

  .interactive.active {
    border-color: rgba(126, 162, 255, 1);
    box-shadow:
      inset 0 0 0 1px rgba(126, 162, 255, 0.38),
      0 0 0 1px rgba(126, 162, 255, 0.45),
      0 0 18px rgba(126, 162, 255, 0.22);
  }

  .interactive:hover {
    border-color: rgba(126, 162, 255, 0.7);
  }

  .interactive:focus-visible {
    outline: none;
    border-color: rgba(126, 162, 255, 1);
    box-shadow:
      inset 0 0 0 1px rgba(126, 162, 255, 0.3),
      0 0 0 1px rgba(126, 162, 255, 0.4),
      0 0 16px rgba(126, 162, 255, 0.18);
  }

  .mini-card {
    padding: 12px 14px;
    display: grid;
    gap: 8px;
    min-height: 114px;
  }

  .mini-card.full {
    grid-column: 1 / -1;
    min-height: 124px;
  }

  .mini-top {
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--ug-text-main);
    font-size: 14px;
  }

  .mini-top svg {
    width: 16px;
    height: 16px;
    flex: 0 0 16px;
    display: block;
  }

  .mini-value {
    font-size: 24px;
    font-weight: 700;
  }

  .mini-footer {
    font-size: 13px;
    color: var(--ug-text-soft);
  }

  .mini-footer.positive {
    color: var(--ug-good);
  }

  .fan-readings {
    display: grid;
    gap: 6px;
    padding-top: 8px;
    border-top: 1px solid var(--ug-border);
  }

  .fan-reading {
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    align-items: baseline;
    gap: 4px 12px;
    font-size: 12px;
    color: var(--ug-text-soft);
  }

  .fan-reading span {
    min-width: 0;
    overflow-wrap: anywhere;
  }

  .fan-reading strong {
    color: var(--ug-text-main);
    white-space: nowrap;
    font-variant-numeric: tabular-nums;
  }

  .mini-storage-meta,
  .mini-network-meta {
    display: grid;
    gap: 8px;
    margin-top: 2px;
  }

  .metric-indicator {
    height: 6px;
    border-radius: 999px;
    background: rgba(255, 255, 255, 0.06);
    overflow: hidden;
  }

  .metric-indicator > span {
    display: block;
    height: 100%;
    border-radius: inherit;
    min-width: 10px;
  }

  .mini-storage-bar {
    height: 6px;
    background: rgba(255, 255, 255, 0.06);
    border-radius: 999px;
    overflow: hidden;
  }

  .mini-storage-bar > span {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: linear-gradient(90deg, var(--ug-cyan), var(--ug-blue));
  }

  .mini-network-stat {
    display: flex;
    align-items: center;
    gap: 10px;
    color: var(--ug-text-soft);
    font-size: 13px;
  }

  .mini-network-stat svg {
    width: 15px;
    height: 15px;
    flex: 0 0 15px;
    display: block;
  }

  .mini-network-stat strong {
    color: var(--ug-text-main);
    font-size: 15px;
  }

  .mini-network-stat.down {
    color: var(--ug-good);
  }

  .mini-network-stat.up {
    color: var(--ug-purple);
  }

  .hardware-grid {
    padding: 0 12px 12px;
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 12px;
    align-items: start;
  }

  .hardware-card {
    padding: 14px;
    display: grid;
    gap: 12px;
    border: 1px solid rgba(47, 103, 177, 0.34);
  }

  .card-head {
    display: flex;
    justify-content: space-between;
    gap: 12px;
    align-items: baseline;
  }

  .metric-title {
    font-size: 16px;
    font-weight: 700;
  }

  .metric-subtitle {
    font-size: 12px;
    color: var(--ug-text-soft);
  }

  .metric-value {
    font-size: 22px;
    font-weight: 700;
  }

  .detail-grid {
    display: grid;
    gap: 6px;
    font-size: 13px;
  }

  .detail-row {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 10px;
    color: var(--ug-text-soft);
  }

  .detail-row strong {
    color: var(--ug-text-main);
    font-weight: 500;
  }

  .storage {
    display: grid;
    grid-template-columns: 1.05fr 1fr;
    gap: 12px;
  }

  .storage > * {
    align-self: start;
  }

  .table-card {
    padding: 0 0 10px;
  }

  .table-wrap {
    padding: 0 12px 12px;
    max-height: min(50vh, 550px);
    overflow: auto;
    scrollbar-gutter: stable;
  }

  table {
    width: 100%;
    border-collapse: collapse;
    font-size: 13px;
  }

  th,
  td {
    padding: 8px 10px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.05);
    text-align: left;
  }

  th {
    color: var(--ug-text-soft);
    font-weight: 500;
    position: sticky;
    top: 0;
    z-index: 1;
    background: rgba(7, 19, 35, 0.96);
    backdrop-filter: blur(8px);
  }

  td {
    color: var(--ug-text-main);
  }

  .health {
    display: inline-flex;
    align-items: center;
    gap: 7px;
  }

  .health.warning {
    color: var(--ug-yellow);
  }

  .health.degraded,
  .status.down {
    color: var(--ug-danger);
  }

  .dot {
    width: 9px;
    height: 9px;
    border-radius: 999px;
    background: var(--ug-good);
    box-shadow: 0 0 10px rgba(105, 235, 87, 0.7);
  }

  .health.warning .dot,
  .status.partial .dot {
    background: var(--ug-yellow);
    box-shadow: 0 0 10px rgba(255, 216, 77, 0.6);
  }

  .health.degraded .dot,
  .status.down .dot {
    background: var(--ug-danger);
    box-shadow: 0 0 10px rgba(255, 107, 125, 0.65);
  }

  .pool-list {
    display: grid;
    gap: 12px;
    padding: 0 12px 12px;
    align-content: start;
    max-height: min(35vh, 376px);
    overflow: auto;
    scrollbar-gutter: stable;
  }

  .storage-card {
    padding: 12px;
    display: grid;
    gap: 8px;
    border: 1px solid rgba(47, 103, 177, 0.34);
  }

  .pool-head {
    display: flex;
    align-items: start;
    justify-content: space-between;
    gap: 10px;
  }

  .pool-title {
    font-size: 15px;
    font-weight: 700;
  }

  .pool-subtitle {
    color: var(--ug-text-soft);
    font-size: 13px;
    margin-top: 3px;
  }

  .bar {
    height: 8px;
    background: rgba(255, 255, 255, 0.06);
    border-radius: 999px;
    overflow: hidden;
  }

  .bar > span {
    display: block;
    height: 100%;
    border-radius: inherit;
  }

  .pool-stats {
    display: grid;
    grid-template-columns: repeat(5, minmax(0, 1fr));
    gap: 10px;
    font-size: 13px;
  }

  .pool-stats .label {
    color: var(--ug-text-soft);
    display: block;
    margin-bottom: 3px;
  }

  .pool-drives-value {
    display: inline-flex;
    align-items: center;
    gap: 8px;
  }

  .pool-drives-dot {
    width: 8px;
    height: 8px;
    border-radius: 999px;
    background: var(--ug-good);
    box-shadow: 0 0 0 3px rgba(105, 235, 87, 0.12);
    flex: 0 0 8px;
  }

  .docker {
    display: flex;
    flex-direction: column;
    gap: 12px;
  }

  .docker-list {
    padding: 0 12px 12px;
    display: grid;
    gap: 10px;
    max-height: min(67vh, 860px);
    overflow: auto;
    scrollbar-gutter: stable;
  }

  .docker-item {
    padding: 12px;
    display: grid;
    grid-template-columns: 42px minmax(0, 1fr) auto;
    gap: 12px;
    align-items: center;
    border: 1px solid rgba(47, 103, 177, 0.34);
  }

  .logo-chip {
    width: 42px;
    height: 42px;
    border-radius: 12px;
    display: grid;
    place-items: center;
    background: rgba(255, 255, 255, 0.04);
    box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.03);
    overflow: hidden;
  }

  .logo-chip svg,
  .logo-chip img {
    width: 22px;
    height: 22px;
    max-width: 22px;
    max-height: 22px;
    display: block;
  }

  .logo-chip img {
    object-fit: contain;
  }

  .docker-name {
    font-size: 15px;
    font-weight: 600;
  }

  .docker-status {
    display: inline-flex;
    align-items: center;
    gap: 8px;
    color: var(--ug-good);
    font-size: 13px;
    margin-top: 4px;
  }

  .docker-metrics {
    min-width: 112px;
    display: grid;
    gap: 6px;
    font-size: 12px;
  }

  .metric-line {
    display: grid;
    grid-template-columns: 34px auto 1fr;
    gap: 8px;
    align-items: center;
    color: var(--ug-text-soft);
  }

  .metric-line strong {
    color: var(--ug-text-main);
    min-width: 48px;
    text-align: right;
  }

  .metric-bar {
    height: 4px;
    background: rgba(255, 255, 255, 0.08);
    border-radius: 999px;
    overflow: hidden;
  }

  .metric-bar > span {
    display: block;
    height: 100%;
    background: linear-gradient(90deg, var(--ug-blue), var(--ug-purple));
    border-radius: inherit;
  }

  .detail-card-stack,
  .detail-grid-cards {
    display: grid;
    gap: 12px;
  }

  .detail-grid-cards {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  .detail-card,
  .detail-stat-card {
    padding: 14px;
    border-radius: ${14}px;
    border: 1px solid rgba(47, 103, 177, 0.28);
    background: linear-gradient(180deg, rgba(10, 24, 44, 0.94), rgba(7, 18, 34, 0.88));
    display: grid;
    gap: 12px;
  }

  .detail-card-head {
    display: flex;
    align-items: start;
    justify-content: space-between;
    gap: 12px;
  }

  .detail-card-title {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 0;
  }

  .detail-card-logo {
    width: 38px;
    height: 38px;
    border-radius: 12px;
    display: grid;
    place-items: center;
    overflow: hidden;
    flex: 0 0 38px;
  }

  .detail-card-logo svg,
  .detail-card-logo img {
    width: 20px;
    height: 20px;
    max-width: 20px;
    max-height: 20px;
    display: block;
  }

  .detail-name {
    font-size: 15px;
    font-weight: 700;
    color: var(--ug-text-main);
    min-width: 0;
    word-break: break-word;
  }

  .detail-subtitle {
    font-size: 12px;
    color: var(--ug-text-soft);
    min-width: 0;
    word-break: break-word;
  }

  .detail-metric-grid {
    display: grid;
    grid-template-columns: repeat(4, minmax(0, 1fr));
    gap: 10px;
  }

  .container-metrics {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }

  .container-metrics .detail-metric-card:last-child {
    grid-column: 1 / -1;
  }

  .detail-metric-card {
    display: grid;
    gap: 4px;
    padding: 10px;
    border-radius: 12px;
    background: rgba(255, 255, 255, 0.03);
  }

  .detail-metric-card span,
  .detail-meta-list span {
    color: var(--ug-text-soft);
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.04em;
  }

  .detail-metric-card strong,
  .detail-meta-list strong {
    color: var(--ug-text-main);
    font-size: 13px;
    word-break: break-word;
  }

  .detail-stat-value {
    font-size: 24px;
    font-weight: 700;
    color: var(--ug-text-main);
  }

  .detail-inline-bar {
    height: 6px;
    background: rgba(255, 255, 255, 0.07);
    border-radius: 999px;
    overflow: hidden;
  }

  .detail-inline-bar > span {
    display: block;
    height: 100%;
    border-radius: inherit;
    background: linear-gradient(90deg, var(--ug-cyan), var(--ug-blue));
    min-width: 8px;
  }

  .detail-meta-list {
    display: grid;
    gap: 8px;
  }

  .detail-meta-list > div {
    display: grid;
    grid-template-columns: 1fr auto;
    gap: 10px;
    align-items: center;
  }

  .docker-summary-grid {
    padding: 0 12px 12px;
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 10px;
  }

  .docker-summary {
    padding: 14px;
    min-height: 84px;
    display: grid;
    gap: 8px;
  }

  .docker-summary .mini-value.positive {
    color: var(--ug-good);
  }

  .network-panel-body {
    padding: 0 12px 12px;
    min-width: 0;
  }

  .network-panel-scroll {
    max-height: min(32vh, 320px);
    overflow: auto;
    scrollbar-gutter: stable;
  }

  .table-wrap,
  .pool-list,
  .docker-list,
  .network-panel-scroll {
    scrollbar-width: thin;
    scrollbar-color: rgba(126, 162, 255, 0.45) rgba(255, 255, 255, 0.04);
  }

  .table-wrap::-webkit-scrollbar,
  .pool-list::-webkit-scrollbar,
  .docker-list::-webkit-scrollbar,
  .network-panel-scroll::-webkit-scrollbar {
    width: 10px;
    height: 10px;
  }

  .table-wrap::-webkit-scrollbar-track,
  .pool-list::-webkit-scrollbar-track,
  .docker-list::-webkit-scrollbar-track,
  .network-panel-scroll::-webkit-scrollbar-track {
    background: rgba(255, 255, 255, 0.04);
    border-radius: 999px;
  }

  .table-wrap::-webkit-scrollbar-thumb,
  .pool-list::-webkit-scrollbar-thumb,
  .docker-list::-webkit-scrollbar-thumb,
  .network-panel-scroll::-webkit-scrollbar-thumb {
    background: linear-gradient(180deg, rgba(126, 162, 255, 0.65), rgba(42, 167, 255, 0.45));
    border-radius: 999px;
    border: 2px solid transparent;
    background-clip: padding-box;
  }

  .empty-state {
    display: flex;
    align-items: center;
    justify-content: center;
    min-height: 120px;
    padding: 18px;
    border: 1px dashed rgba(126, 162, 255, 0.24);
    border-radius: ${14}px;
    color: var(--ug-text-soft);
    text-align: center;
    font-size: 13px;
    line-height: 1.5;
    background: linear-gradient(180deg, rgba(9, 23, 43, 0.62), rgba(8, 19, 36, 0.5));
  }

  .iface-card {
    padding: 12px 0px 0 6px;
    margin-bottom: 10px;
    border-bottom: 1px solid rgba(255, 255, 255, 0.07);
  }

  .iface-card:last-child {
    margin-bottom: 0;
    border-bottom: 0;
  }

  .iface-main {
    display: grid;
    grid-template-columns: repeat(5, minmax(60px, auto));
    gap: 14px;
    align-items: center;
    min-width: 0;
  }

  .iface-meta-block {
    min-width: 0;
  }

  .iface-heading {
    display: flex;
    align-items: start;
    flex-direction: column;
    gap: 0px;
    min-width: 0px;
  }

  .iface-name {
    min-width: 0;
  }

  .iface-stat {
    display: grid;
    gap: 4px;
    min-width: 0px;
    text-align: center;
    border-left: 1px solid rgba(255, 255, 255, 0.08);
  }

  .iface-stat span {
    color: var(--ug-text-soft);
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.03em;
  }

  .iface-stat strong {
    color: var(--ug-text-main);
    font-size: 12px;
    white-space: nowrap;
  }

  .iface-stat.down strong {
    color: var(--ug-good);
  }

  .iface-stat.up strong {
    color: var(--ug-purple);
  }

  @media (max-width: 1440px) {
    .shell {
      grid-template-columns: 360px minmax(520px, 1fr);
    }

    .docker {
      grid-column: 1 / -1;
    }
  }

  @media (max-width: 1080px) {
    .shell {
      grid-template-columns: 1fr;
    }

    .hardware-grid,
    .storage {
      grid-template-columns: 1fr;
    }

    .docker {
      grid-column: auto;
    }

    .table-wrap,
    .pool-list,
    .docker-list,
    .network-panel-scroll {
      max-height: none;
    }

    .docker-item {
      grid-template-columns: 1fr;
    }

    .detail-grid-cards,
    .detail-metric-grid {
      grid-template-columns: 1fr;
    }
  }
`;
// \0@oxc-project+runtime@0.164.0/helpers/esm/decorate.js
function ly(e, t, n, r) {
	var i = arguments.length, a = i < 3 ? t : r === null ? r = Object.getOwnPropertyDescriptor(t, n) : r, o;
	if (typeof Reflect == "object" && typeof Reflect.decorate == "function") a = Reflect.decorate(e, t, n, r);
	else for (var s = e.length - 1; s >= 0; s--) (o = e[s]) && (a = (i < 3 ? o(a) : i > 3 ? o(t, n, a) : o(t, n)) || a);
	return i > 3 && a && Object.defineProperty(t, n, a), a;
}
// src/ugreen-nas-card.ts
var uy = "ugreen-nas-card", $ = (e, t = "currentColor", n = "0 0 24 24") => un`
  <svg viewBox=${n} width="1em" height="1em" aria-hidden="true" focusable="false">
    <path d=${e} fill=${t}></path>
  </svg>
`, dy = class extends ni {
	constructor(...e) {
		super(...e), this._model = n0, this._history = oo(), this._dataMode = "preview", this._detailSelection = { kind: "default" }, this._watchEntityIds = [], this._watchPrefixes = [];
	}
	static {
		this.styles = cy;
	}
	set hass(e) {
		let t = this._hass;
		this.shouldRefreshForHassUpdate(t, e) ? (this._hass = e, this.requestUpdate("hass", t), this.refreshModel()) : this._hass = e;
	}
	get hass() {
		return this._hass;
	}
	setConfig(e) {
		if (!e || typeof e != "object") throw Error("Invalid configuration");
		this._config = {
			title: "UGREEN DXP6800 Pro",
			accentGlow: !0,
			...e
		}, this.refreshModel();
	}
	getCardSize() {
		return 12;
	}
	getGridOptions() {
		return {
			columns: 12,
			min_rows: 8,
			rows: 8
		};
	}
	render() {
		return b`
      <ha-card>
        <div class="shell">
          <section class="sidebar">
            ${this.renderDeviceInfo()} ${this.renderSummaryCards()} ${this.renderSidebarNetworkInterfaces()}
          </section>
          <div class="main-column">
            ${this.renderHardwareSection()} ${this.renderStorageSection()}
          </div>
          ${this.renderDockerProjects()}
        </div>
      </ha-card>
    `;
	}
	renderDeviceInfo() {
		let { deviceInfo: e } = this._model, t = this._config?.title ?? "UGREEN DXP6800 Pro";
		return b`
      <div class="panel">
        <div class="device-head">
          <div class="device-title">${t}</div>
          <div class="info-list">
            ${this.buildDeviceIdentityRows(t, e.model, e.hostname)}
            ${this.renderInfoRow(ce, "Uptime", ev(e.uptimeSeconds))}
            ${this.renderInfoRow(ce, "Time", e.lastUpdated)}
          </div>
        </div>
      </div>
    `;
	}
	renderSummaryCards() {
		let e = this._model.hardwareSummary.filter((e) => e.kind === "system-load");
		return e.length === 0 ? b`` : b`
      <div class="sidebar-grid">
        ${e.map((e) => this.renderSummaryCard(e))}
      </div>
    `;
	}
	renderSummaryCard(e) {
		let t = e.kind === "total-storage" || e.kind === "network" ? "mini-card full" : "mini-card";
		switch (e.kind) {
			case "cpu":
			case "gpu": return b`
          <div class=${t}>
            <div class="mini-top">
              ${$(this.summaryIcon(e.kind), e.accent)}
              <span>${e.title}</span>
            </div>
            <div class="mini-value">${Z(e.valuePercent)}</div>
            ${this.renderLineIndicator(e.valuePercent, e.accent)}
            <div class="mini-footer positive">
              ${e.temperatureCelsius === void 0 ? "Unavailable" : tv(e.temperatureCelsius)}
            </div>
            ${this.renderFanSpeeds(e.fanSpeeds)}
          </div>
        `;
			case "ram": return b`
          <div class=${t}>
            <div class="mini-top">
              ${$(this.summaryIcon(e.kind), e.accent)}
              <span>${e.title}</span>
            </div>
            <div class="mini-value">${Z(e.valuePercent)}</div>
            ${this.renderLineIndicator(e.valuePercent, e.accent)}
            <div class="mini-footer">${nv(e.usedBytes, e.totalBytes)}</div>
          </div>
        `;
			case "system-load": return this._model.topProcesses.length > 0 ? b`
            <div
              class=${this._detailSelection.kind === "metric" && this._detailSelection.key === "system-load" ? `${t} interactive active` : `${t} interactive`}
              role="button"
              tabindex="0"
              @click=${() => this.toggleMetricDetail("system-load")}
              @keydown=${(e) => this.handleInteractiveCardKeydown(e, () => this.toggleMetricDetail("system-load"))}
            >
              <div class="mini-top">
                ${$(this.summaryIcon(e.kind), e.accent)}
                <span>${e.title}</span>
              </div>
              <div class="mini-value">${e.valueText}</div>
              ${this.renderLineIndicator(e.valuePercent, e.accent)}
              <div class="mini-footer positive">${e.statusText}</div>
              ${this.renderFanSpeeds(e.fanSpeeds)}
            </div>
          ` : b`
          <div class=${t}>
            <div class="mini-top">
              ${$(this.summaryIcon(e.kind), e.accent)}
              <span>${e.title}</span>
            </div>
            <div class="mini-value">${e.valueText}</div>
            ${this.renderLineIndicator(e.valuePercent, e.accent)}
            <div class="mini-footer positive">${e.statusText}</div>
            ${this.renderFanSpeeds(e.fanSpeeds)}
          </div>
        `;
			case "total-storage": return b`
          <div class=${t}>
            <div class="mini-top">
              ${$(this.summaryIcon(e.kind), e.accent)}
              <span>${e.title}</span>
            </div>
            <div class="mini-value">${l0(e.totalBytes)}</div>
            ${this.renderStorageSummaryMeta(e)}
          </div>
        `;
			case "network": {
				let n = this._model.networkInterfaces[0];
				return b`
          <div class=${t}>
            <div class="mini-top">
              ${$(this.summaryIcon(e.kind), e.accent)}
              <span>${n?.name ?? e.title}</span>
            </div>
            <div class="mini-network-meta">
              <div class="mini-network-stat down">
                ${$("M7.03 13.92H11.03V5L13.04 4.97V13.92H17.03L12.03 18.92Z", C.good)}
                <strong>${u0(n?.downloadBps ?? e.downloadBps)}</strong>
              </div>
              <div class="mini-network-stat up">
                ${$("M7.03 9.97H11.03V18.89L13.04 18.92V9.97H17.03L12.03 4.97Z", C.purple)}
                <strong>${u0(n?.uploadBps ?? e.uploadBps)}</strong>
              </div>
            </div>
          </div>
        `;
			}
		}
	}
	renderFanSpeeds(e) {
		return e?.length ? b`
      <div class="fan-readings">
        ${e.map((e) => b`
          <div class="fan-reading">
            <span>${e.label}</span>
            <strong>${Math.round(e.rpm)} RPM</strong>
          </div>
        `)}
      </div>
    ` : b``;
	}
	renderStorageSummaryMeta(e) {
		let t = rv(e.usedBytes, e.totalBytes);
		return b`
      <div class="mini-storage-meta">
        <div class="mini-footer">
          Used: ${l0(e.usedBytes)} (${Z(t)})
        </div>
        <div class="mini-storage-bar">
          <span style=${`width:${t}%;`}></span>
        </div>
      </div>
    `;
	}
	renderHardwareSection() {
		return b`
      <section class="panel hardware">
        <div class="panel-title">${$(m, "#8fc1ff")} <span>Hardware</span></div>
        <div class="hardware-grid">
          ${this._model.hardwareDetails.map((e) => this.renderHardwareCard(e))}
        </div>
      </section>
    `;
	}
	renderHardwareCard(e) {
		return b`
      <div
        class=${this._detailSelection.kind === "metric" && this._detailSelection.key === e.key ? "hardware-card interactive active" : "hardware-card interactive"}
        role="button"
        tabindex="0"
        @click=${() => this.toggleMetricDetail(e.key)}
        @keydown=${(t) => this.handleInteractiveCardKeydown(t, () => this.toggleMetricDetail(e.key))}
      >
        <div class="card-head">
          <div>
            <div class="metric-title" style=${`color:${e.accent}`}>${e.title}</div>
            <div class="metric-subtitle">${e.subtitle}</div>
          </div>
          <div class="metric-value">${Z(e.utilizationPercent)}</div>
        </div>
        ${this.renderLineIndicator(e.utilizationPercent, e.accent)}
        <div class="detail-grid">
          ${e.detailRows.map((e) => b`<div class="detail-row"><span>${e.label}</span><strong>${e.value}</strong></div>`)}
        </div>
      </div>
    `;
	}
	renderStorageSection() {
		return b`
      <section class="storage">
        ${this.renderStoragePoolsSection()} ${this.renderDrivesSection()}
      </section>
    `;
	}
	renderDrivesSection() {
		let e = this.resolveDetailPanelTitle();
		return b`
      <div class="panel table-card">
        <div class="panel-title">
          ${$(e.icon, "#8fc1ff")}
          <span>${e.label}</span>
        </div>
        <div class="table-wrap">${this.renderDetailPanel()}</div>
      </div>
    `;
	}
	renderDriveRow(e) {
		return b`
      <tr>
        <td>${e.name}</td>
        <td>${l0(e.capacityBytes)}</td>
        <td>${d0((e.readBytesPerSecond ?? 0) + (e.writeBytesPerSecond ?? 0))}</td>
        <td>${e.temperatureCelsius === void 0 ? "N/A" : tv(e.temperatureCelsius)}</td>
        <td>${this.renderHealthChip(e.status)}</td>
      </tr>
    `;
	}
	renderStoragePoolsSection() {
		return b`
      <div class="panel">
        <div class="panel-title">${$(le, "#8fc1ff")} <span>Storage Pools</span></div>
        <div class="pool-list">
          ${this._model.storagePools.length === 0 ? b`<div class="storage-card empty-state">No live filesystem entities matched this host.</div>` : b`${this._model.storagePools.map((e) => this.renderStoragePool(e))}`}
        </div>
      </div>
    `;
	}
	renderStoragePool(e) {
		let t = rv(e.usedBytes, e.totalBytes), n = e.status === "healthy" ? "health" : `health ${e.status}`;
		return b`
      <div
        class=${this._detailSelection.kind === "pool" && this._detailSelection.key === (e.key ?? e.name) ? "storage-card interactive active" : "storage-card interactive"}
        role="button"
        tabindex="0"
        @click=${() => this.togglePoolDetail(e)}
        @keydown=${(t) => this.handleInteractiveCardKeydown(t, () => this.togglePoolDetail(e))}
      >
        <div class="pool-head">
          <div>
            <div class="pool-title">${e.name}</div>
            <div class="pool-subtitle">${e.layout}</div>
          </div>
          <div class=${n}><span class="dot"></span>${this.statusLabel(e.status)}</div>
        </div>
        <div class="bar">
          <span
            style=${`width:${t}%; background: linear-gradient(90deg, ${e.accent}, ${t > 60 ? C.purple : C.green});`}
          ></span>
        </div>
        <div class="pool-stats">
          <div>
            <span class="label">Drives</span>
            <strong class="pool-drives-value"
              ><span class="pool-drives-dot"></span>${this.renderDriveCountValue(e.driveCountText)}</strong
            >
          </div>
          <div><span class="label">Total</span><strong>${l0(e.totalBytes)}</strong></div>
          <div><span class="label">Free</span><strong>${l0(e.totalBytes - e.usedBytes)}</strong></div>
          <div><span class="label">Used</span><strong>${l0(e.usedBytes)}</strong></div>
          <div><span class="label">Usage</span><strong>${Z(t)}</strong></div>
        </div>
      </div>
    `;
	}
	renderDockerProjects() {
		let e = Math.max(...this._model.dockerProjects.map((e) => e.memoryBytes), 0);
		return b`
      <section class="panel docker">
        <div class="panel-title">${$(s, "#8fc1ff")} <span>Projects</span></div>
        <div class="docker-list">
          ${this._model.dockerProjects.length === 0 ? b`<div class="empty-state">No live project entities were found.</div>` : this._model.dockerProjects.map((t) => this.renderDockerProject(t, e))}
        </div>
      </section>
    `;
	}
	renderDockerProject(e, t) {
		let n = o0(e.cpuPercent * 14, 6, 100), r = o0(e.memoryBytes / Math.max(t, 1) * 100, 8, 100), i = `docker-status status ${e.status}`, a = this.resolveProjectLogo(e.key);
		return b`
      <div
        class=${this._detailSelection.kind === "project" && this._detailSelection.key === String(e.key) ? "docker-item interactive active" : "docker-item interactive"}
        role="button"
        tabindex="0"
        @click=${() => this.toggleProjectDetail(e)}
        @keydown=${(t) => this.handleInteractiveCardKeydown(t, () => this.toggleProjectDetail(e))}
      >
        <div class="logo-chip" style=${`background:${a.background ?? "rgba(255, 255, 255, 0.04)"};`}>
          ${this.renderLogo(a)}
        </div>
          <div>
            <div class="docker-name">${e.title}</div>
          <div class=${i}>
            <span class="dot"></span>
            <span>${this.statusLabel(e.status)} ${e.runningContainers}/${e.totalContainers}</span>
          </div>
        </div>
        <div class="docker-metrics">
          <div class="metric-line">
            <span>CPU</span>
            <strong>${s0(e.cpuPercent)}</strong>
            <span class="metric-bar"><span style=${`width:${n}%;`}></span></span>
          </div>
          <div class="metric-line">
            <span>RAM</span>
            <strong>${c0(e.memoryBytes, 0)}</strong>
            <span class="metric-bar"><span style=${`width:${r}%;`}></span></span>
          </div>
        </div>
      </div>
    `;
	}
	renderDetailPanel() {
		switch (this._detailSelection.kind) {
			case "pool": return this.renderFilteredDrives();
			case "project": return this.renderDockerProjectDetails();
			case "metric": return this._detailSelection.key === "cpu" ? this.renderCpuCoreDetails() : this._detailSelection.key === "ram" ? this.renderRamDetails() : this._detailSelection.key === "gpu" ? this.renderGpuEngineDetails() : this._detailSelection.key === "system-load" ? this.renderTopProcessesDetails() : this.renderDefaultDrives();
			default: return this.renderDefaultDrives();
		}
	}
	renderDefaultDrives() {
		return this._model.drives.length === 0 ? b`<div class="empty-state">No live disk entities matched this host.</div>` : this.renderDriveTable(this._model.drives);
	}
	renderFilteredDrives() {
		let e = this.activeStoragePool();
		if (!e) return this.renderDefaultDrives();
		let t = new Set(e.driveSlugs ?? []), n = this._model.drives.filter((e) => e.diskSlug && t.has(e.diskSlug));
		return n.length === 0 ? b`<div class="empty-state">Drive membership is not available for this storage pool yet.</div>` : this.renderDriveTable(n);
	}
	renderDriveTable(e) {
		return b`<table>
      <thead>
        <tr>
          <th>Drive</th>
          <th>Capacity</th>
          <th>I/O</th>
          <th>Temp</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        ${e.map((e) => this.renderDriveRow(e))}
      </tbody>
    </table>`;
	}
	renderDockerProjectDetails() {
		let e = this.activeDockerProject();
		return e ? e.containers.length === 0 ? e.key === "virtual_machines" ? b`<div class="empty-state">No live virtual machines were linked to this project.</div>` : b`<div class="empty-state">No live containers were linked to this project.</div>` : b`
      <div class="detail-card-stack">
        ${e.containers.map((t) => {
			let n = this.resolveProjectLogo(e.key), r = e.key === "virtual_machines", i = t.memoryCurrentBytes !== void 0 && t.memoryCurrentBytes > 0 ? t.memoryCurrentBytes : void 0, a = r ? i ?? t.memoryLimitBytes : t.memoryLimitBytes, o = o0((t.memoryBytes ?? 0) / Math.max(a ?? t.memoryBytes ?? 1, 1) * 100, 4, 100);
			return b`
            <div class="detail-card">
              <div class="detail-card-head">
                <div class="detail-card-title">
                  <span class="detail-card-logo" style=${`background:${n.background ?? "rgba(255,255,255,0.04)"};`}>
                    ${this.renderLogo(n)}
                  </span>
                  <div>
                    <div class="detail-name">${t.name}</div>
                    <div class="detail-subtitle" title=${t.image}>
                      ${r ? `Source: ${t.image}` : t.image.replace(/(^|@)(sha256:[a-f0-9]{12})[a-f0-9]{52}$/i, "$1$2…")}
                    </div>
                  </div>
                </div>
                <span class=${t.running ? "health" : "health degraded"}>
                  <span class="dot"></span>${t.running ? "Running" : t.state}
                </span>
              </div>
              <div class="detail-metric-grid container-metrics">
                <div class="detail-metric-card">
                  <span>CPU</span>
                  <strong>${s0(t.cpuPercent)}</strong>
                </div>
                <div class="detail-metric-card">
                  <span>${r ? "Used RAM" : "RAM"}</span>
                  <strong>${c0(t.memoryBytes, 0)}</strong>
                </div>
                <div class="detail-metric-card">
                  <span>${r && i !== void 0 ? "Assigned RAM" : r ? "Max RAM" : "Limit"}</span>
                  <strong>${a ? c0(a, 0) : "N/A"}</strong>
                </div>
                <div class="detail-metric-card">
                  <span>Status</span>
                  <strong>${t.status}</strong>
                </div>
              </div>
              <div class="detail-inline-bar">
                <span style=${`width:${o}%;`}></span>
              </div>
            </div>
          `;
		})}
      </div>
    ` : this.renderDefaultDrives();
	}
	renderTopProcessesDetails() {
		return this._model.topProcesses.length === 0 ? b`<div class="empty-state">Top process data is not available from current Home Assistant entities.</div>` : b`
      <div class="detail-card-stack">
        ${this._model.topProcesses.map((e) => b`
            <div class="detail-card">
              <div class="detail-card-head">
                <div class="detail-card-title">
                  <div>
                    <div class="detail-name">${e.name}</div>
                    <div class="detail-subtitle">${this.formatProcessCount(e.processCount)}</div>
                  </div>
                </div>
                <span class="health"><span class="dot"></span>${s0(e.cpuPercent)} CPU</span>
              </div>
              <div class="detail-metric-grid">
                <div class="detail-metric-card">
                  <span>CPU</span>
                  <strong>${s0(e.cpuPercent)}</strong>
                </div>
                <div class="detail-metric-card">
                  <span>RAM</span>
                  <strong>${c0(e.memoryBytes, 0)}</strong>
                </div>
                <div class="detail-metric-card">
                  <span>CPU Time</span>
                  <strong>${e.cpuTimeSeconds === void 0 ? "N/A" : ev(e.cpuTimeSeconds)}</strong>
                </div>
                <div class="detail-metric-card">
                  <span>Count</span>
                  <strong>${e.processCount}</strong>
                </div>
              </div>
              <div class="detail-inline-bar">
                <span style=${`width:${o0(e.cpuPercent, 0, 100)}%;`}></span>
              </div>
            </div>
          `)}
      </div>
    `;
	}
	renderCpuCoreDetails() {
		return this._model.cpuCores.length === 0 ? b`<div class="empty-state">Per-core CPU data is not available from current Home Assistant entities.</div>` : b`
      <div class="detail-grid-cards">
        ${this._model.cpuCores.map((e) => b`
            <div class="detail-stat-card">
              <div class="detail-name">${e.name}</div>
              <div class="detail-stat-value">${Z(e.usagePercent)}</div>
              <div class="detail-inline-bar"><span style=${`width:${o0(e.usagePercent, 0, 100)}%;`}></span></div>
              <div class="detail-meta-list">
                <div><span>Current</span><strong>${e.currentMHz ? `${Math.round(e.currentMHz)} MHz` : "N/A"}</strong></div>
                <div><span>Range</span><strong>${this.formatCpuCoreRange(e.minMHz, e.maxMHz)}</strong></div>
                <div><span>Governor</span><strong>${e.governor ?? "N/A"}</strong></div>
              </div>
            </div>
          `)}
      </div>
    `;
	}
	renderRamDetails() {
		return this._model.ramBreakdown.length === 0 ? b`<div class="empty-state">RAM breakdown data is not available from current Home Assistant entities.</div>` : b`
      <div class="detail-grid-cards">
        ${this._model.ramBreakdown.map((e) => b`
            <div class="detail-stat-card">
              <div class="detail-name">${e.label}</div>
              <div class="detail-stat-value">${c0(e.valueBytes, 1)}</div>
              ${e.totalBytes ? b`
                    <div class="detail-inline-bar">
                      <span style=${`width:${o0(rv(e.valueBytes, e.totalBytes), 0, 100)}%;`}></span>
                    </div>
                    <div class="detail-meta-list">
                      <div><span>Usage</span><strong>${Z(rv(e.valueBytes, e.totalBytes))}</strong></div>
                      <div><span>Total</span><strong>${c0(e.totalBytes, 1)}</strong></div>
                    </div>
                  ` : b`
                    <div class="detail-meta-list">
                      <div><span>Value</span><strong>${c0(e.valueBytes, 1)}</strong></div>
                    </div>
                  `}
            </div>
          `)}
      </div>
    `;
	}
	renderGpuEngineDetails() {
		return this._model.gpuEngines.length === 0 && this._model.gpuStats.length === 0 ? b`<div class="empty-state">GPU detail metrics are not available from current Home Assistant entities.</div>` : b`
      <div class="detail-card-stack">
        ${this._model.gpuStats.length > 0 ? b`
              <div class="detail-card">
                <div class="detail-name">GPU Stats</div>
                <div class="detail-metric-grid">
                  ${this._model.gpuStats.map((e) => b`
                      <div class="detail-metric-card">
                        <span>${e.label}</span>
                        <strong>${this.formatGpuStatValue(e.value, e.unit)}</strong>
                      </div>
                    `)}
                </div>
              </div>
            ` : b``}
        ${this._model.gpuEngines.length > 0 ? b`
              <div class="detail-grid-cards">
                ${this._model.gpuEngines.map((e) => b`
                    <div class="detail-stat-card">
                      <div class="detail-name">${e.label}</div>
                      <div class="detail-stat-value">${Z(e.busyPercent)}</div>
                      <div class="detail-inline-bar"><span style=${`width:${o0(e.busyPercent, 0, 100)}%;`}></span></div>
                      <div class="detail-meta-list">
                        <div><span>Busy</span><strong>${Z(e.busyPercent)}</strong></div>
                        <div><span>Sema</span><strong>${e.semaPercent === void 0 ? "N/A" : Z(e.semaPercent)}</strong></div>
                        <div><span>Wait</span><strong>${e.waitPercent === void 0 ? "N/A" : Z(e.waitPercent)}</strong></div>
                      </div>
                    </div>
                  `)}
              </div>
            ` : b``}
      </div>
    `;
	}
	renderSidebarNetworkInterfaces() {
		return b`
      <section class="panel">
        <div class="panel-title">${$("M10,2C8.89,2 8,2.89 8,4V7C8,8.11 8.89,9 10,9H11V11H2V13H6V15H5C3.89,15 3,15.89 3,17V20C3,21.11 3.89,22 5,22H9C10.11,22 11,21.11 11,20V17C11,15.89 10.11,15 9,15H8V13H16V15H15C13.89,15 13,15.89 13,17V20C13,21.11 13.89,22 15,22H19C20.11,22 21,21.11 21,20V17C21,15.89 20.11,15 19,15H18V13H22V11H13V9H14C15.11,9 16,8.11 16,7V4C16,2.89 15.11,2 14,2H10M10,4H14V7H10V4M5,17H9V20H5V17M15,17H19V20H15V17Z", "#8fc1ff")} <span>Network Interfaces</span></div>
        <div class="network-panel-body network-panel-scroll">
          ${this._model.networkInterfaces.length === 0 ? b`<div class="empty-state">No live network interface entities were found.</div>` : this._model.networkInterfaces.map((e) => this.renderInterfaceCard(e))}
        </div>
      </section>
    `;
	}
	renderInterfaceIdentity(e) {
		return b`
      <span class="health"><span class="dot"></span>${e}</span>
    `;
	}
	renderInterfaceCard(e) {
		return b`
      <div class="iface-card">
        <div class="iface-main">
          <div class="iface-meta-block">
            <div class="iface-heading">
              <div class="iface-name">${this.renderInterfaceIdentity(e.name)}</div>
              <strong class=${`iface-status ${e.status}`}>${this.statusLabel(e.status)}</strong>
            </div>
          </div>
          ${this.renderInterfaceStat("Link", this.formatLinkSpeed(e.linkSpeedMbps))}
          ${this.renderInterfaceStat("Temp", e.temperatureCelsius === void 0 ? "N/A" : tv(e.temperatureCelsius))}
          ${this.renderInterfaceStat("RX", u0(e.downloadBps), "down")}
          ${this.renderInterfaceStat("TX", u0(e.uploadBps), "up")}
        </div>
      </div>
    `;
	}
	renderInterfaceStat(e, t, n) {
		return b`
      <div class=${n ? `iface-stat ${n}` : "iface-stat"}>
        <span>${e}</span>
        <strong>${t}</strong>
      </div>
    `;
	}
	formatLinkSpeed(e) {
		return e === void 0 ? "N/A" : u0(e * 1e6, 1);
	}
	renderLineIndicator(e, t) {
		return b`
      <div class="metric-indicator" aria-hidden="true">
        <span style=${`width:${o0(e, 0, 100)}%; background:${t}; box-shadow:0 0 14px ${t}55;`}></span>
      </div>
    `;
	}
	renderLogo(e) {
		return e.kind === "image" ? e.src ? b`<img src=${e.src} alt=${e.alt} />` : e.fallback ? this.renderLogo(e.fallback) : this.renderLogo(oy) : e.kind === "inline-svg" ? b`${ui(e.svg)}` : $(e.path, e.color, e.viewBox);
	}
	renderHealthChip(e) {
		return b`<span class=${e === "healthy" ? "health" : `health ${e}`}><span class="dot"></span>${this.statusLabel(e)}</span>`;
	}
	renderInfoRow(e, t, n) {
		return b`<div class="info-row">${$(e, "#8fb9ff")} <span>${t}</span> <strong>${n}</strong></div>`;
	}
	buildDeviceIdentityRows(e, t, n) {
		let r = /* @__PURE__ */ new Set([this.normalizeHeaderValue(e)]), i = [], a = (e, t, n) => {
			let a = this.normalizeHeaderValue(n);
			a && !r.has(a) && (r.add(a), i.push(this.renderInfoRow(e, t, n)));
		};
		return a("M12 5.69L17 10.19V18H15V12H9V18H7V10.19L12 5.69M12 3L2 12H5V20H11V14H13V20H19V12H22", "Model", t), a("M13,19H14A1,1 0 0,1 15,20H22V22H15A1,1 0 0,1 14,23H10A1,1 0 0,1 9,22H2V20H9A1,1 0 0,1 10,19H11V17H4A1,1 0 0,1 3,16V12A1,1 0 0,1 4,11H20A1,1 0 0,1 21,12V16A1,1 0 0,1 20,17H13V19M4,3H20A1,1 0 0,1 21,4V8A1,1 0 0,1 20,9H4A1,1 0 0,1 3,8V4A1,1 0 0,1 4,3M9,7H10V5H9V7M9,15H10V13H9V15M5,5V7H7V5H5M5,13V15H7V13H5Z", "Hostname", n), i;
	}
	normalizeHeaderValue(e) {
		return String(e ?? "").trim().toLowerCase().replace(/[\s_-]+/g, "");
	}
	renderDriveCountValue(e) {
		return e ? e.replace(/^Drives\s+/i, "") : "N/A";
	}
	resolveDetailPanelTitle() {
		if (this._detailSelection.kind === "pool") {
			let e = this.activeStoragePool();
			return {
				label: e ? `${e.name} Drives` : "Drives",
				icon: ue
			};
		}
		if (this._detailSelection.kind === "project") {
			let e = this.activeDockerProject();
			return e?.key === "virtual_machines" ? {
				label: "Virtual machines",
				icon: s
			} : {
				label: e ? `${e.title} Containers` : "Project",
				icon: s
			};
		}
		if (this._detailSelection.kind === "metric") switch (this._detailSelection.key) {
			case "cpu": return {
				label: "CPU Cores",
				icon: m
			};
			case "ram": return {
				label: "RAM Breakdown",
				icon: i
			};
			case "gpu": return {
				label: "GPU Details",
				icon: o
			};
			case "system-load": return {
				label: "Top Processes",
				icon: a
			};
		}
		return {
			label: "Drives",
			icon: ue
		};
	}
	togglePoolDetail(e) {
		let t = e.key ?? e.name;
		this.applyDetailSelection(this._detailSelection.kind === "pool" && this._detailSelection.key === t ? { kind: "default" } : {
			kind: "pool",
			key: t
		});
	}
	toggleProjectDetail(e) {
		let t = String(e.key);
		this.applyDetailSelection(this._detailSelection.kind === "project" && this._detailSelection.key === t ? { kind: "default" } : {
			kind: "project",
			key: t
		});
	}
	toggleMetricDetail(e) {
		(e === "cpu" || e === "ram" || e === "gpu" || e === "system-load") && this.applyDetailSelection(this._detailSelection.kind === "metric" && this._detailSelection.key === e ? { kind: "default" } : {
			kind: "metric",
			key: e
		});
	}
	handleInteractiveCardKeydown(e, t) {
		(e.key === "Enter" || e.key === " ") && (e.preventDefault(), t());
	}
	applyDetailSelection(e) {
		this._detailSelection = e, this.updateComplete.then(() => {
			this.scrollIntoView({
				behavior: "smooth",
				block: "start"
			});
		});
	}
	activeStoragePool() {
		if (this._detailSelection.kind !== "pool") return;
		let e = this._detailSelection.key;
		return this._model.storagePools.find((t) => (t.key ?? t.name) === e);
	}
	activeDockerProject() {
		if (this._detailSelection.kind !== "project") return;
		let e = this._detailSelection.key;
		return this._model.dockerProjects.find((t) => String(t.key) === e);
	}
	formatCpuCoreRange(e, t) {
		return e === void 0 && t === void 0 ? "N/A" : e === void 0 ? `<= ${Math.round(t ?? 0)} MHz` : t === void 0 ? `${Math.round(e)}+ MHz` : `${Math.round(e)}-${Math.round(t)} MHz`;
	}
	formatGpuStatValue(e, t) {
		return t === "%" ? Z(e) : t === "W" ? `${e.toFixed(e >= 10 ? 1 : 2)} W` : t === "MHz" ? `${Math.round(e)} MHz` : t === "ms" ? `${e.toFixed(2)} ms` : t === "MiB/s" ? `${e.toFixed(e >= 10 ? 1 : 2)} MiB/s` : t === "/s" ? `${e.toFixed(e >= 10 ? 0 : 2)}/s` : `${e}${t ? ` ${t}` : ""}`;
	}
	formatProcessCount(e) {
		return `${e} ${e === 1 ? "process" : "processes"}`;
	}
	resolveProjectLogo(e) {
		let t = String(e).trim().toLowerCase(), n = t.replace(/[\s_-]+/g, "-").replace(/-+/g, "-"), r = Array.from(/* @__PURE__ */ new Set([
			t,
			t.replace(/\s+/g, "-"),
			t.replace(/\s+/g, "_"),
			t.replace(/-/g, "_"),
			t.replace(/_/g, "-"),
			n,
			n.replace(/-/g, "_")
		]));
		for (let e of r) {
			let t = sy[e];
			if (t) return t;
		}
		for (let [e, t] of [
			["grafana", "grafana"],
			["jellyfin", "jellyfin"],
			["uptime-kuma", "uptime-kuma"],
			["uptime_kuma", "uptime_kuma"],
			["kuma", "kuma"],
			["home-assistant", "home-assistant"],
			["home_assistant", "home_assistant"],
			["gitea", "gitea"],
			["qbittorrent", "torrent"],
			["torrent", "torrent"],
			["nginx", "webserver"],
			["mysql", "go_back_db"],
			["gorent", "gorent"],
			["nas", "nas"]
		]) if (r.some((t) => t.includes(e))) return sy[t] ?? oy;
		return oy;
	}
	summaryIcon(e) {
		switch (e) {
			case "cpu": return m;
			case "ram": return i;
			case "gpu": return o;
			case "system-load": return a;
			case "total-storage": return le;
			case "network": return "M1,21H21V1";
			default: return "M7,15H9V18H11V15H13V18H15V15H17V18H19V9H15V6H9V9H5V18H7V15M4.38,3H19.63C20.94,3 22,4.06 22,5.38V19.63A2.37,2.37 0 0,1 19.63,22H4.38C3.06,22 2,20.94 2,19.63V5.38C2,4.06 3.06,3 4.38,3Z";
		}
	}
	statusLabel(e) {
		switch (e) {
			case "healthy": return "Healthy";
			case "warning": return "Warning";
			case "degraded": return "Degraded";
			case "up": return "Up";
			case "partial": return "Partial";
			case "down": return "Down";
			default: return e;
		}
	}
	refreshModel() {
		let e = so(this._hass, this._config, this._history);
		if (e) this._history = e.history, this._watchEntityIds = e.watchEntityIds, this._watchPrefixes = e.watchPrefixes, this._model = e.model, this._detailSelection = this.isDetailSelectionAvailable(this._detailSelection) ? this._detailSelection : { kind: "default" }, this._dataMode = "live";
		else {
			if (this._hass?.states) {
				let e = {
					deviceInfo: {
						model: "UGREEN NAS",
						ugosVersion: "Unavailable",
						hostname: "Unavailable",
						ipAddress: "Unavailable",
						uptimeSeconds: 0,
						lastUpdated: "Unavailable"
					},
					hardwareSummary: [
						{
							kind: "cpu",
							title: "CPU",
							accent: C.blue,
							valuePercent: 0,
							series: [
								0,
								0,
								0,
								0,
								0,
								0
							]
						},
						{
							kind: "ram",
							title: "RAM",
							accent: C.purple,
							valuePercent: 0,
							usedBytes: 0,
							totalBytes: 0,
							series: [
								0,
								0,
								0,
								0,
								0,
								0
							]
						},
						{
							kind: "system-load",
							title: "System Load",
							accent: C.softBlue,
							value: 0,
							valuePercent: 0,
							valueText: "0.00%",
							unit: "percent",
							statusText: "Unavailable",
							series: [
								0,
								0,
								0,
								0,
								0,
								0
							]
						},
						{
							kind: "total-storage",
							title: "Total Storage",
							accent: C.cyan,
							totalBytes: 0,
							usedBytes: 0
						},
						{
							kind: "network",
							title: "Network",
							accent: C.green,
							downloadBps: 0,
							uploadBps: 0
						}
					],
					hardwareDetails: [{
						key: "cpu",
						title: "CPU",
						subtitle: "No live data",
						accent: C.blue,
						utilizationPercent: 0,
						series: [
							0,
							0,
							0,
							0,
							0,
							0
						],
						detailRows: [
							{
								label: "Load (1m)",
								value: "Unavailable"
							},
							{
								label: "Frequency",
								value: "Unavailable"
							},
							{
								label: "Temperature",
								value: "Unavailable"
							},
							{
								label: "Uptime",
								value: "Unavailable"
							}
						]
					}, {
						key: "ram",
						title: "RAM",
						subtitle: "No live data",
						accent: C.purple,
						utilizationPercent: 0,
						series: [
							0,
							0,
							0,
							0,
							0,
							0
						],
						detailRows: [
							{
								label: "Used",
								value: "Unavailable"
							},
							{
								label: "Total",
								value: "Unavailable"
							},
							{
								label: "Usage",
								value: "Unavailable"
							},
							{
								label: "Swap Used",
								value: "Unavailable"
							}
						]
					}],
					drives: [],
					storagePools: [],
					dockerProjects: [],
					dockerTotals: {
						totalContainers: 0,
						runningContainers: 0,
						totalProjects: 0,
						onlineProjects: 0
					},
					networkInterfaces: [],
					networkTrafficHistory: [
						{
							timestampLabel: "",
							totalsByInterface: {}
						},
						{
							timestampLabel: "",
							totalsByInterface: {}
						},
						{
							timestampLabel: "",
							totalsByInterface: {}
						},
						{
							timestampLabel: "",
							totalsByInterface: {}
						},
						{
							timestampLabel: "",
							totalsByInterface: {}
						}
					],
					networkTrafficLines: [],
					cpuCores: [],
					ramBreakdown: [],
					gpuEngines: [],
					gpuStats: [],
					topProcesses: []
				};
				e.deviceInfo = {
					...e.deviceInfo,
					model: this._config?.deviceModel ?? e.deviceInfo.model,
					ugosVersion: this._config?.ugosVersion ?? e.deviceInfo.ugosVersion,
					ipAddress: this._config?.ipAddress ?? e.deviceInfo.ipAddress
				}, this._model = e, this._dataMode = "missing";
			} else this._model = n0, this._dataMode = "preview";
			this._detailSelection = { kind: "default" }, this._history = oo(), this._watchEntityIds = [], this._watchPrefixes = [];
		}
	}
	shouldRefreshForHassUpdate(e, t) {
		let n = e?.states, r = t?.states;
		return !n || !r || this._watchEntityIds.length === 0 && this._watchPrefixes.length === 0 || this.countWatchedEntities(n) !== this.countWatchedEntities(r) || this._watchEntityIds.some((e) => n[e] !== r[e]);
	}
	countWatchedEntities(e) {
		let t = 0;
		for (let n of Object.keys(e)) (this._watchPrefixes.some((e) => n.startsWith(e)) || sc(n, e[n])) && (t += 1);
		return t;
	}
	isDetailSelectionAvailable(e) {
		switch (e.kind) {
			case "pool": return this._model.storagePools.some((t) => (t.key ?? t.name) === e.key);
			case "project": return this._model.dockerProjects.some((t) => String(t.key) === e.key);
			case "metric": return e.key === "cpu" ? this._model.cpuCores.length > 0 : e.key === "ram" ? this._model.ramBreakdown.length > 0 : e.key === "gpu" ? this._model.gpuEngines.length > 0 || this._model.gpuStats.length > 0 : e.key === "system-load" && this._model.topProcesses.length > 0;
			default: return !0;
		}
	}
};
ly([ai()], dy.prototype, "_config", void 0), ly([ai()], dy.prototype, "_model", void 0), ly([ai()], dy.prototype, "_history", void 0), ly([ai()], dy.prototype, "_dataMode", void 0), ly([ai()], dy.prototype, "_detailSelection", void 0), customElements.get(uy) || customElements.define(uy, dy), window.customCards = window.customCards || [], window.customCards.some((e) => e.type === uy) || window.customCards.push({
	type: uy,
	name: "UGREEN NAS Card",
	description: "Large UGREEN DXP6800 Pro monitoring card with hardware, storage, projects, virtual machines, and network sections.",
	preview: !0,
	documentationURL: "https://developers.home-assistant.io/docs/frontend/custom-ui/custom-card"
});
