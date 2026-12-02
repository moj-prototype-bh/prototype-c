/* =====================================================================
   illus.js — رسومات توضيحية متساوية القياس (Isometric) مولّدة برمجياً بصيغة SVG
   لا تعتمد على أي صور خارجية، وتُستخدم في البانر وبطاقات البرامج والأخبار.
   يمكن استبدال صور البانر بصور حقيقية بوضع slide-1.jpg ... slide-4.jpg
   في نفس المجلد (انظر README.md).
   الواجهة: ILLUS.hero(svg) / judiciary(svg) / community(svg) / officers(svg) / newsArt(svg, kind)
   ===================================================================== */
(function () {
  var NS = "http://www.w3.org/2000/svg";
  var PAL = {
    grey:   { t: "#E6E5E8", l: "#CBCACF", r: "#AFAEB4" },
    silver: { t: "#F7F7F9", l: "#D8D8DD", r: "#B9B9C0" },
    white:  { t: "#FFFFFF", l: "#EEEEF1", r: "#DADADF" },
    dark:   { t: "#8F8E95", l: "#706F76", r: "#5A5960" },
    crimson:{ t: "#C8475A", l: "#A8283A", r: "#7E1A29" },
    gold:   { t: "#E6C789", l: "#C29A52", r: "#9C7836" },
    ink:    { t: "#5B5A61", l: "#45444A", r: "#36353A" }
  };

  function Scene(svg, ox, oy, s) {
    this.svg = svg; this.ox = ox; this.oy = oy; this.s = s || 1;
  }
  Scene.prototype.p = function (x, y, z) {
    var s = this.s;
    return [this.ox + (x - y) * 0.866 * s, this.oy + (x + y) * 0.5 * s - z * s];
  };
  Scene.prototype.el = function (tag, attrs) {
    var e = document.createElementNS(NS, tag);
    for (var k in attrs) e.setAttribute(k, attrs[k]);
    this.svg.appendChild(e);
    return e;
  };
  Scene.prototype.poly = function (pts, fill, extra) {
    var self = this;
    var str = pts.map(function (q) { var r = self.p(q[0], q[1], q[2]); return r[0].toFixed(1) + "," + r[1].toFixed(1); }).join(" ");
    var a = { points: str, fill: fill };
    if (extra) for (var k in extra) a[k] = extra[k];
    return this.el("polygon", a);
  };
  Scene.prototype.box = function (x, y, z, w, d, h, c) {
    this.poly([[x + w, y, z], [x + w, y + d, z], [x + w, y + d, z + h], [x + w, y, z + h]], c.r);
    this.poly([[x, y + d, z], [x + w, y + d, z], [x + w, y + d, z + h], [x, y + d, z + h]], c.l);
    this.poly([[x, y, z + h], [x + w, y, z + h], [x + w, y + d, z + h], [x, y + d, z + h]], c.t);
  };
  Scene.prototype.cyl = function (x, y, z, r, h, c) {
    var s = this.s, b = this.p(x, y, z), t = this.p(x, y, z + h);
    var rx = r * 1.2247 * s, ry = r * 0.7071 * s;
    this.el("ellipse", { cx: b[0], cy: b[1], rx: rx, ry: ry, fill: c.r });
    this.el("rect", { x: b[0] - rx, y: t[1], width: rx * 2, height: Math.max(0, b[1] - t[1]), fill: c.l });
    this.el("ellipse", { cx: t[0], cy: t[1], rx: rx, ry: ry, fill: c.t });
  };
  Scene.prototype.shadow = function (x, y, z, r, op) {
    var c = this.p(x, y, z), s = this.s;
    this.el("ellipse", { cx: c[0], cy: c[1], rx: r * 1.25 * s, ry: r * 0.72 * s, fill: "#000", opacity: op || 0.07 });
  };
  Scene.prototype.circle = function (x, y, z, r, fill) {
    var c = this.p(x, y, z);
    return this.el("circle", { cx: c[0], cy: c[1], r: r * this.s, fill: fill });
  };
  Scene.prototype.line = function (a, b, stroke, w) {
    var p1 = this.p(a[0], a[1], a[2]), p2 = this.p(b[0], b[1], b[2]);
    this.el("line", { x1: p1[0], y1: p1[1], x2: p2[0], y2: p2[1], stroke: stroke, "stroke-width": (w || 2) * this.s, "stroke-linecap": "round" });
  };
  /* شخص جالس أو واقف بشكل مبسّط */
  Scene.prototype.person = function (x, y, z, shirt, opts) {
    opts = opts || {};
    var skin = "#C99A7A", hair = opts.hair || "#2F2E33";
    if (opts.standing) {
      this.box(x, y, z, 16, 22, 52, opts.robe || PAL.white);
      this.box(x - 1, y - 1, z + 52, 18, 24, 26, opts.robe || PAL.white);
      if (!opts.ghutra) this.circle(x + 8, y + 11, z + 90, 10, skin);
      if (opts.ghutra) {
        var h = this.p(x + 8, y + 11, z + 96);
        this.el("path", { d: "M" + (h[0] - 12 * this.s) + " " + (h[1] + 18 * this.s) + " Q" + (h[0] - 13 * this.s) + " " + (h[1] - 12 * this.s) + " " + h[0] + " " + (h[1] - 12 * this.s) + " Q" + (h[0] + 13 * this.s) + " " + (h[1] - 12 * this.s) + " " + (h[0] + 12 * this.s) + " " + (h[1] + 22 * this.s) + " Z", fill: "#FBFBFC", stroke: "#DADADF", "stroke-width": 1 });
        var f = this.p(x + 8, y + 11, z + 90); this.el("ellipse", { cx: f[0], cy: f[1] + 1, rx: 7 * this.s, ry: 9 * this.s, fill: skin });
        this.el("rect", { x: h[0] - 10 * this.s, y: h[1] - 7 * this.s, width: 20 * this.s, height: 3.5 * this.s, rx: 1.5 * this.s, fill: "#26252A" });
      }
      return;
    }
    // جالس: الساقان ثم الجذع ثم الرأس
    var dir = opts.dir || -1; // -1 يتجه نحو x أصغر
    if (dir < 0) {
      this.box(x - 26, y + 3, z, 26, 18, 9, PAL.ink);
      this.box(x - 28, y + 3, z - 34, 7, 18, 34, PAL.ink);
    } else {
      this.box(x + 16, y + 3, z, 26, 18, 9, PAL.ink);
    }
    this.box(x, y, z + 2, 16, 24, 36, shirt);
    this.circle(x + 8, y + 12, z + 50, 10.5, skin);
    var hp = this.p(x + 9, y + 12, z + 55);
    this.el("path", { d: "M" + (hp[0] - 10 * this.s) + " " + hp[1] + " a" + 10 * this.s + " " + 9 * this.s + " 0 0 1 " + 20 * this.s + " 0 z", fill: hair });
  };
  /* فقاعة حوار مسطحة */
  function bubble(svg, x, y, w, h, fill, kind) {
    var g = document.createElementNS(NS, "g");
    g.setAttribute("transform", "translate(" + x + "," + y + ") skewY(-12)");
    var r = document.createElementNS(NS, "rect");
    r.setAttribute("width", w); r.setAttribute("height", h); r.setAttribute("rx", 6); r.setAttribute("fill", fill);
    g.appendChild(r);
    var tail = document.createElementNS(NS, "path");
    tail.setAttribute("d", "M" + (w * 0.25) + " " + h + " l-6 12 l16 -12z"); tail.setAttribute("fill", fill);
    g.appendChild(tail);
    if (kind === "dots") {
      for (var i = 0; i < 4; i++) { var c = document.createElementNS(NS, "circle"); c.setAttribute("cx", w * 0.25 + i * (w * 0.17)); c.setAttribute("cy", h / 2); c.setAttribute("r", 2.6); c.setAttribute("fill", "#fff"); g.appendChild(c); }
    } else {
      for (var j = 0; j < 4; j++) { var l = document.createElementNS(NS, "rect"); l.setAttribute("x", 9); l.setAttribute("y", 10 + j * (h - 18) / 4); l.setAttribute("width", w - 18 - (j % 2) * 10); l.setAttribute("height", 3); l.setAttribute("rx", 1.5); l.setAttribute("fill", "rgba(255,255,255,.8)"); g.appendChild(l); }
    }
    svg.appendChild(g);
  }
  /* ميزان العدالة */
  function scales(sc, x, y, z, height, pan) {
    sc.cyl(x, y, z, 13, 6, PAL.dark);
    sc.box(x - 2, y - 2, z + 6, 4, 4, height, PAL.dark);
    var a = [x - 26, y + 26, z + height], b = [x + 26, y - 26, z + height];
    sc.line(a, b, "#5A5960", 3);
    sc.circle(x, y, z + height + 3, 4, "#C29A52");
    [a, b].forEach(function (e) {
      var top = sc.p(e[0], e[1], e[2]), bot = sc.p(e[0], e[1], e[2] - 30);
      var s = sc.s;
      sc.el("path", { d: "M" + top[0] + " " + top[1] + " L" + (bot[0] - 13 * s) + " " + bot[1] + " M" + top[0] + " " + top[1] + " L" + (bot[0] + 13 * s) + " " + bot[1], stroke: "#8F8E95", "stroke-width": 1.4 * s, fill: "none" });
      sc.el("path", { d: "M" + (bot[0] - 15 * s) + " " + bot[1] + " A" + 15 * s + " " + 9 * s + " 0 0 0 " + (bot[0] + 15 * s) + " " + bot[1] + " Z", fill: pan });
    });
  }

  /* 1) أعضاء السلطة القضائية: مبنى محكمة فوق كتاب وميزان */
  function judiciary(svg, palette, s, ox, oy) {
    var P = palette || PAL.grey, W = palette ? PAL.silver : PAL.white;
    var sc = new Scene(svg, ox || 222, oy || 140, s || 1.1);
    // الكتاب
    sc.box(0, 0, 0, 175, 132, 7, PAL.dark);
    sc.box(5, 4, 7, 165, 124, 20, { t: "#FFFFFF", l: "#F1F0F3", r: "#E2E1E6" });
    for (var i = 0; i < 5; i++) sc.line([5, 128, 10 + i * 3.5], [170, 128, 10 + i * 3.5], "#D5D4D9", 0.8);
    sc.box(0, 0, 27, 175, 132, 6, P);
    // الدرجات والقاعدة
    sc.box(26, 20, 33, 122, 92, 6, W);
    sc.box(32, 26, 39, 110, 80, 6, P);
    sc.box(38, 32, 45, 98, 68, 4, W);
    // الجدار الداخلي
    sc.box(44, 38, 49, 80, 50, 46, { t: "#D9D8DC", l: "#BFBEC3", r: "#A6A5AB" });
    // الأعمدة الجانبية ثم الأمامية
    [40, 58, 76].forEach(function (yy) { sc.box(126, yy, 49, 8, 8, 48, W); });
    [42, 61, 80, 99, 118].forEach(function (xx) { sc.box(xx, 90, 49, 8, 8, 48, W); });
    // الإفريز
    sc.box(36, 30, 97, 102, 72, 8, P);
    // السقف الجملوني
    sc.poly([[36, 30, 105], [87, 30, 128], [87, 102, 128], [36, 102, 105]], "#DCDBDF");
    sc.poly([[87, 30, 128], [138, 30, 105], [138, 102, 105], [87, 102, 128]], "#BEBDC3");
    sc.poly([[36, 102, 105], [138, 102, 105], [87, 102, 128]], W.l);
    sc.circle(87, 102, 113, 5.5, "#B42E41");
    // الميزان
    scales(sc, -10, 168, 0, 92, "#B42E41");
  }

  /* 2) القانونيون والمجتمع: باحث على مكتب مع حاسوب وكتب */
  function community(svg) {
    var sc = new Scene(svg, 205, 150, 1.0);
    // أرجل المكتب الخلفية
    sc.box(0, 0, 0, 5, 5, 62, PAL.grey); sc.box(168, 0, 0, 5, 5, 62, PAL.grey); sc.box(0, 88, 0, 5, 5, 62, PAL.grey);
    // سطح المكتب
    sc.box(0, 0, 62, 173, 93, 5, PAL.white);
    // وثائق طافية خلف الشاشة
    // الحاسوب
    sc.box(30, 40, 67, 18, 22, 3, PAL.grey);
    sc.box(36, 48, 70, 5, 6, 18, PAL.grey);
    sc.box(30, 12, 86, 6, 78, 52, PAL.dark);
    sc.poly([[36.2, 16, 90], [36.2, 86, 90], [36.2, 86, 134], [36.2, 16, 134]], "#FDFDFE");
    sc.poly([[36.4, 22, 122], [36.4, 50, 122], [36.4, 50, 128], [36.4, 22, 128]], "#B42E41");
    for (var k = 0; k < 4; k++) sc.poly([[36.4, 22, 96 + k * 6], [36.4, 80 - k * 6, 96 + k * 6], [36.4, 80 - k * 6, 99 + k * 6], [36.4, 22, 99 + k * 6]], "#D9D8DD");
    sc.poly([[36.4, 58, 108], [36.4, 80, 108], [36.4, 80, 128], [36.4, 58, 128]], "#E9E1D0");
    // لوحة المفاتيح والفأرة
    sc.box(70, 22, 67, 28, 58, 2, PAL.grey);
    sc.box(80, 92 - 16, 67, 9, 6, 3, PAL.dark);
    // ميزان صغير
    scales(new Scene(svg, 205, 150, 0.62), 25, 15, 108, 62, "#B42E41");
    // كومة الكتب
    sc.box(8, 104 - 30, 67, 34, 18, 7, PAL.crimson);
    sc.box(10, 104 - 30, 74, 30, 17, 6, PAL.gold);
    sc.box(7, 104 - 31, 80, 34, 18, 7, PAL.grey);
    sc.box(122 + 34, 6, 67, 12, 24, 34, PAL.crimson);
    sc.box(122 + 34, 31, 67, 12, 22, 30, PAL.gold);
    sc.box(122 + 34, 54, 67, 12, 18, 36, PAL.dark);
    // الكرسي والشخص
    sc.box(116, 30, 38, 44, 40, 6, PAL.white);
    sc.box(136, 48, 0, 5, 5, 38, PAL.grey);
    sc.person(122, 38, 44, PAL.ink, { dir: -1 });
    sc.box(158, 30, 44, 6, 40, 44, PAL.white);
    // أرجل المكتب الأمامية
    sc.box(168, 88, 0, 5, 5, 62, PAL.grey);
    // فقاعة
    bubble(svg, 300, 70, 46, 34, "#B42E41", "lines");
  }

  /* 3) الضبطية القضائية: طاولة تحقيق ومطرقة وشخصان */
  function officers(svg) {
    var sc = new Scene(svg, 190, 150, 1.0);
    // الشخص الواقف (خلف الطاولة)
    sc.person(150, -40, 0, PAL.white, { standing: true, ghutra: true });
    // قاعدة الطاولة وسطحها
    sc.cyl(90, 55, 0, 26, 4, PAL.grey);
    sc.box(84, 49, 4, 12, 12, 46, PAL.grey);
    sc.box(0, 0, 50, 178, 108, 7, PAL.grey);
    // أوراق ونماذج
    sc.box(22, 56, 57, 44, 32, 1, PAL.white);
    for (var i = 0; i < 4; i++) sc.line([28, 62 + i * 6, 58.5], [60, 62 + i * 6, 58.5], "#C4C3C8", 1.4);
    sc.box(30, 14, 57, 40, 28, 1, PAL.white);
    sc.box(36, 20, 58, 10, 10, 1, PAL.crimson);
    // المطرقة
    sc.cyl(104, 30, 57, 13, 5, PAL.dark);
    sc.box(92, 22, 66, 26, 14, 12, PAL.ink);
    sc.box(116, 26, 70, 40, 5, 4, PAL.ink);
    // كوب وشاشة صغيرة
    sc.cyl(146, 76, 57, 8, 14, PAL.white);
    sc.box(130, 8, 57, 4, 36, 26, PAL.dark);
    sc.poly([[134.2, 11, 60], [134.2, 41, 60], [134.2, 41, 80], [134.2, 11, 80]], "#F7F7F9");
    // الكرسي والشخص الجالس (أمام الطاولة)
    sc.box(-38, 92, 30, 34, 36, 6, PAL.white);
    sc.box(-34, 104, 0, 5, 5, 30, PAL.grey);
    sc.person(-30, 98, 36, PAL.crimson, { dir: 1, hair: "#3A3236" });
    // فقاعات
    bubble(svg, 50, 70, 52, 26, "#B42E41", "dots");
    bubble(svg, 340, 50, 46, 52, "#C29A52", "lines");
  }

  /* صورة البانر: مبنى محكمة فضي داخل حلقة نجوم ذهبية */
  function hero(svg) {
    var c = 260;
    var g = document.createElementNS(NS, "g");
    svg.appendChild(g);
    var ring = function (r, sw, op) { var e = document.createElementNS(NS, "circle"); e.setAttribute("cx", c); e.setAttribute("cy", c); e.setAttribute("r", r); e.setAttribute("fill", "none"); e.setAttribute("stroke", "#E6C789"); e.setAttribute("stroke-width", sw); e.setAttribute("opacity", op); g.appendChild(e); };
    ring(238, 3, 0.55); ring(176, 2, 0.35);
    var glow = document.createElementNS(NS, "circle"); glow.setAttribute("cx", c); glow.setAttribute("cy", c); glow.setAttribute("r", 175); glow.setAttribute("fill", "rgba(255,255,255,.06)"); g.appendChild(glow);
    for (var i = 0; i < 30; i++) {
      var a = (i / 30) * Math.PI * 2, x = c + Math.cos(a) * 207, y = c + Math.sin(a) * 207;
      var st = document.createElementNS(NS, "path");
      st.setAttribute("d", star(x, y, 6.5, 2.8)); st.setAttribute("fill", "#E6C789"); st.setAttribute("opacity", 0.75);
      g.appendChild(st);
    }
    judiciary(svg, PAL.silver, 1.25, 272, 190);
  }
  function star(cx, cy, R, r) {
    var d = "";
    for (var i = 0; i < 10; i++) { var rad = i % 2 ? r : R, a = -Math.PI / 2 + i * Math.PI / 5; d += (i ? "L" : "M") + (cx + Math.cos(a) * rad).toFixed(1) + " " + (cy + Math.sin(a) * rad).toFixed(1); }
    return d + "Z";
  }

  /* صور الأخبار التوضيحية */
  function newsArt(svg, kind) {
    var bgs = { ceremony: ["#8C1D2C", "#5E0F1B"], lecture: ["#3B3F44", "#24262A"], digital: ["#7A6A3A", "#4F4424"] };
    var b = bgs[kind] || bgs.ceremony, id = "g" + Math.random().toString(36).slice(2);
    var defs = document.createElementNS(NS, "defs");
    defs.innerHTML = '<linearGradient id="' + id + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="' + b[0] + '"/><stop offset="1" stop-color="' + b[1] + '"/></linearGradient>';
    svg.appendChild(defs);
    var bg = document.createElementNS(NS, "rect"); bg.setAttribute("width", 480); bg.setAttribute("height", 300); bg.setAttribute("fill", "url(#" + id + ")"); svg.appendChild(bg);
    var sc = new Scene(svg, 250, 80, 1);
    var light = { t: "#FFFFFF", l: "#E9E8EC", r: "#CFCED4" };
    if (kind === "ceremony") {
      sc.box(0, 0, 0, 160, 70, 22, light);
      [20, 60, 100].forEach(function (x, i) { sc.person(x, 20, 22, i === 1 ? PAL.gold : PAL.ink, { standing: true }); sc.box(x - 4, 16, 22 + 102, 24, 30, 4, PAL.ink); });
    } else if (kind === "lecture") {
      sc.box(0, -60, 0, 6, 150, 110, { t: "#fff", l: "#EDEDEF", r: "#F7F7F9" });
      sc.poly([[6.2, -40, 30], [6.2, 70, 30], [6.2, 70, 95], [6.2, -40, 95]], "#B42E41");
      sc.box(70, 40, 0, 30, 34, 60, light);
      sc.person(78, 46, 60, PAL.ink, { standing: true });
    } else {
      sc.box(20, 0, 0, 12, 80, 150, PAL.ink);
      sc.poly([[32.2, 6, 10], [32.2, 74, 10], [32.2, 74, 140], [32.2, 6, 140]], "#FFFFFF");
      sc.poly([[32.4, 14, 100], [32.4, 66, 100], [32.4, 66, 128], [32.4, 14, 128]], "#B42E41");
      sc.poly([[32.4, 14, 40], [32.4, 66, 40], [32.4, 66, 56], [32.4, 14, 56]], "#C29A52");
      sc.box(70, 40, 0, 60, 40, 4, PAL.gold);
    }
  }

  window.ILLUS = { judiciary: judiciary, community: community, officers: officers, hero: hero, newsArt: newsArt };

})();
