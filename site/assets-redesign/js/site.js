/* ============================================================
   FUTURE MK — interactions
   Before/After Hero · Image Accordion · Exploded View ·
   3D Parallax · Liquid Distortion (WebGL) · Spiral Gallery ·
   Particle Portrait. Every effect degrades: no-JS, no-WebGL,
   touch, and prefers-reduced-motion all get finished states.
   ============================================================ */
(function () {
  "use strict";
  var RM = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var FINE = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  var hasGsap = typeof window.gsap !== "undefined";
  if (!RM) document.documentElement.classList.add("fx");

  function onIO(el, cb, opts) {
    if (!("IntersectionObserver" in window)) { cb(true); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { cb(e.isIntersecting, e); });
    }, opts || { threshold: 0.15 });
    io.observe(el);
    return io;
  }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function lerp(a, b, t) { return a + (b - a) * t; }

  /* ---------- top bar ---------- */
  var bar = document.querySelector(".topbar");
  if (bar) {
    var onScrollBar = function () { bar.classList.toggle("scrolled", window.scrollY > 24); };
    window.addEventListener("scroll", onScrollBar, { passive: true });
    onScrollBar();
  }

  /* ---------- headline + block reveals ---------- */
  var revealEls = document.querySelectorAll(".rl > span, [data-reveal]");
  if (!RM && revealEls.length) {
    revealEls.forEach(function (el) {
      el.style.transform = "translateY(110%)";
      el.style.transition = "transform 1s cubic-bezier(.22,1,.36,1)";
      if (el.hasAttribute("data-reveal")) el.style.transform = "translateY(26px)";
      el.style.opacity = el.hasAttribute("data-reveal") ? "0" : "";
    });
    var rio = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.style.transform = "translateY(0)";
          e.target.style.opacity = "";
          rio.unobserve(e.target);
        }
      });
    }, { threshold: 0.2 });
    revealEls.forEach(function (el) { rio.observe(el); });
  }

  /* ---------- BEFORE / AFTER HERO ---------- */
  var ba = document.querySelector(".ba");
  if (ba) {
    var target = 50, current = 50, userTouched = false, rafId = null;
    var setPos = function (p) {
      current = p;
      ba.style.setProperty("--pos", p.toFixed(2) + "%");
      ba.setAttribute("aria-valuenow", Math.round(p));
    };
    var spring = function () {
      current = lerp(current, target, 0.16);
      if (Math.abs(target - current) < 0.05) { setPos(target); rafId = null; return; }
      setPos(current);
      rafId = requestAnimationFrame(spring);
    };
    var kick = function () { if (!rafId) rafId = requestAnimationFrame(spring); };
    var fromEvent = function (ev) {
      var r = ba.getBoundingClientRect();
      var x = (ev.touches ? ev.touches[0].clientX : ev.clientX);
      return clamp(((x - r.left) / r.width) * 100, 2, 98);
    };
    var dragging = false;
    var down = function (ev) { dragging = true; userTouched = true; target = fromEvent(ev); RM ? setPos(target) : kick(); };
    var move = function (ev) { if (!dragging) return; target = fromEvent(ev); RM ? setPos(target) : kick(); if (ev.cancelable) ev.preventDefault(); };
    var up = function () { dragging = false; };
    ba.addEventListener("pointerdown", down);
    window.addEventListener("pointermove", move, { passive: false });
    window.addEventListener("pointerup", up);
    ba.addEventListener("keydown", function (ev) {
      if (ev.key === "ArrowLeft" || ev.key === "ArrowRight") {
        userTouched = true;
        target = clamp(target + (ev.key === "ArrowRight" ? 4 : -4), 2, 98);
        RM ? setPos(target) : kick();
        ev.preventDefault();
      }
    });
    setPos(50);
    /* teach the gesture once, when the hero first arrives */
    if (!RM) {
      onIO(ba, function (vis) {
        if (!vis || userTouched) return;
        var t0 = null;
        var teach = function (ts) {
          if (userTouched) return;
          if (!t0) t0 = ts;
          var t = (ts - t0) / 2400;
          if (t >= 1) { target = 58; kick(); return; }
          var wave = Math.sin(t * Math.PI * 2) * 20 * Math.sin(t * Math.PI);
          target = 50 + wave;
          kick();
          requestAnimationFrame(teach);
        };
        requestAnimationFrame(teach);
      }, { threshold: 0.4 });
    }
  }

  /* ---------- IMAGE ACCORDION ---------- */
  var strips = document.querySelectorAll(".acc-strip");
  if (strips.length) {
    var openStrip = function (s) {
      strips.forEach(function (x) {
        var open = x === s;
        x.classList.toggle("open", open);
        x.setAttribute("aria-expanded", open ? "true" : "false");
      });
    };
    strips.forEach(function (s) {
      s.addEventListener("click", function () { openStrip(s); });
      if (FINE && window.innerWidth > 820) {
        s.addEventListener("mouseenter", function () { openStrip(s); });
      }
    });
  }

  /* ---------- EXPLODED VIEW (scroll-driven) ---------- */
  var stage = document.querySelector(".explode-stage");
  var layers = document.querySelectorAll(".xlayer");
  if (stage && layers.length && !RM) {
    var sticky = stage.querySelector(".explode-sticky");
    stage.style.height = "250vh";
    if (sticky) {
      sticky.style.position = "sticky";
      sticky.style.top = "96px";
    }
    var center = (layers.length - 1) / 2;
    var ticking = false;
    var update = function () {
      ticking = false;
      var r = stage.getBoundingClientRect();
      var total = stage.offsetHeight - window.innerHeight;
      var p = clamp(-r.top / Math.max(total, 1), 0, 1);
      var spread = p < 0.5 ? p * 2 : (1 - p) * 2; /* apart mid-scroll, together at ends */
      layers.forEach(function (l, i) {
        var off = (i - center) * spread * 34;
        l.style.transform = "translateY(" + off.toFixed(1) + "px)";
        l.style.opacity = String(1 - Math.abs(i - center) * spread * 0.06);
      });
    };
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  }

  /* ---------- 3D PARALLAX PORTRAIT ---------- */
  var scene = document.querySelector(".parallax-scene");
  if (scene && !RM) {
    var fg = scene.querySelector(".plx-fg"), bg = scene.querySelector(".plx-bg");
    if (FINE) {
      var rx = 0, ry = 0, trx = 0, try_ = 0, pRaf = null;
      var anim = function () {
        rx = lerp(rx, trx, 0.07); ry = lerp(ry, try_, 0.07);
        scene.style.transform = "rotateX(" + rx.toFixed(2) + "deg) rotateY(" + ry.toFixed(2) + "deg)";
        if (fg) fg.style.transform = "translateZ(46px)";
        if (bg) bg.style.transform = "translateZ(-34px) scale(1.06)";
        if (Math.abs(rx - trx) > 0.02 || Math.abs(ry - try_) > 0.02) pRaf = requestAnimationFrame(anim);
        else pRaf = null;
      };
      var kickP = function () { if (!pRaf) pRaf = requestAnimationFrame(anim); };
      scene.addEventListener("mousemove", function (ev) {
        var r = scene.getBoundingClientRect();
        try_ = clamp(((ev.clientX - r.left) / r.width - 0.5) * 2, -1, 1) * 6;
        trx = -clamp(((ev.clientY - r.top) / r.height - 0.5) * 2, -1, 1) * 6;
        kickP();
      });
      scene.addEventListener("mouseleave", function () { trx = 0; try_ = 0; kickP(); });
    } else {
      /* touch: gentle scroll-rate split between layers */
      var tick2 = false;
      var upd2 = function () {
        tick2 = false;
        var r = scene.getBoundingClientRect();
        var p = clamp((window.innerHeight - r.top) / (window.innerHeight + r.height), 0, 1);
        if (bg) bg.style.transform = "translateY(" + ((p - 0.5) * -22).toFixed(1) + "px) scale(1.08)";
        if (fg) fg.style.transform = "translateY(" + ((p - 0.5) * 14).toFixed(1) + "px)";
      };
      window.addEventListener("scroll", function () {
        if (!tick2) { tick2 = true; requestAnimationFrame(upd2); }
      }, { passive: true });
      upd2();
    }
  }

  /* ---------- LIQUID DISTORTION (WebGL, events lead photo) ---------- */
  var liquidBox = document.querySelector(".liquid-box");
  if (liquidBox && !RM) {
    var img = liquidBox.querySelector("img");
    var startLiquid = function () {
      var canvas = document.createElement("canvas");
      var gl = canvas.getContext("webgl", { antialias: false }) || canvas.getContext("experimental-webgl");
      if (!gl) return; /* plain <img> stays */
      var vs = "attribute vec2 p;varying vec2 vUv;void main(){vUv=p*0.5+0.5;gl_Position=vec4(p,0.,1.);}";
      var fs = [
        "precision mediump float;varying vec2 vUv;uniform sampler2D uTex;uniform float uTime;uniform float uStr;",
        "float n(vec2 q){return sin(q.x*9.0+uTime*0.7)*cos(q.y*7.0-uTime*0.5);}",
        "void main(){vec2 uv=vUv;float d=n(uv*2.2)*0.5+n(uv*5.0)*0.3;",
        "uv.x+=d*uStr*0.028;uv.y+=n(uv*3.1+4.7)*uStr*0.022;",
        "vec4 c=texture2D(uTex,uv);gl_FragColor=c;}"
      ].join("");
      function sh(type, src) {
        var s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
        return gl.getShaderParameter(s, gl.COMPILE_STATUS) ? s : null;
      }
      var vsh = sh(gl.VERTEX_SHADER, vs), fsh = sh(gl.FRAGMENT_SHADER, fs);
      if (!vsh || !fsh) return;
      var prog = gl.createProgram();
      gl.attachShader(prog, vsh); gl.attachShader(prog, fsh); gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
      gl.useProgram(prog);
      var buf = gl.createBuffer();
      gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      var loc = gl.getAttribLocation(prog, "p");
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      var tex = gl.createTexture();
      gl.bindTexture(gl.TEXTURE_2D, tex);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, img);
      var uTime = gl.getUniformLocation(prog, "uTime");
      var uStr = gl.getUniformLocation(prog, "uStr");
      canvas.width = img.naturalWidth; canvas.height = img.naturalHeight;
      gl.viewport(0, 0, canvas.width, canvas.height);
      img.style.display = "none";
      liquidBox.insertBefore(canvas, liquidBox.firstChild);
      var vel = 0, lastY = window.scrollY, running = false, t0 = performance.now();
      window.addEventListener("scroll", function () {
        vel = clamp(vel + Math.abs(window.scrollY - lastY) * 0.0022, 0, 1.0);
        lastY = window.scrollY;
      }, { passive: true });
      var frame = function () {
        if (!running) return;
        vel *= 0.92;
        gl.uniform1f(uTime, (performance.now() - t0) / 1000);
        gl.uniform1f(uStr, 0.12 + vel * 0.45);
        gl.drawArrays(gl.TRIANGLES, 0, 3);
        requestAnimationFrame(frame);
      };
      onIO(liquidBox, function (vis) {
        if (vis && !running) { running = true; requestAnimationFrame(frame); }
        if (!vis) running = false;
      }, { threshold: 0.05 });
    };
    if (img.complete && img.naturalWidth) startLiquid();
    else img.addEventListener("load", startLiquid);
  }

  /* ---------- SPIRAL GALLERY ---------- */
  var spiralStage = document.querySelector(".spiral-stage");
  if (spiralStage) {
    var ring = spiralStage.querySelector(".spiral-ring");
    var items = spiralStage.querySelectorAll(".spiral-item");
    var card = document.querySelector(".spiral-card");
    var angle = 0, paused = false, spiralVisible = false;
    var place = function () {
      var w = spiralStage.clientWidth, h = spiralStage.clientHeight;
      var rxR = Math.min(w * 0.36, 298), ryR = Math.min(h * 0.34, 188);
      items.forEach(function (it, i) {
        var a = angle + (i / items.length) * Math.PI * 2;
        var x = Math.cos(a) * rxR, y = Math.sin(a) * ryR;
        var depth = (Math.sin(a) + 1) / 2; /* 0 back, 1 front */
        it.style.transform = "translate(" + x.toFixed(1) + "px," + y.toFixed(1) + "px) scale(" + (0.78 + depth * 0.34).toFixed(3) + ")";
        it.style.zIndex = String(Math.round(depth * 10));
        it.style.opacity = String(0.55 + depth * 0.45);
      });
    };
    if (ring && items.length && !RM && window.innerWidth > 640) {
      var loop = function () {
        if (spiralVisible && !paused) { angle += 0.0016; place(); }
        requestAnimationFrame(loop);
      };
      place();
      requestAnimationFrame(loop);
      onIO(spiralStage, function (vis) { spiralVisible = vis; }, { threshold: 0.05 });
      spiralStage.addEventListener("mouseenter", function () { paused = true; });
      spiralStage.addEventListener("mouseleave", function () { paused = false; });
    } else if (ring) {
      place();
    }
    items.forEach(function (it) {
      it.addEventListener("click", function () {
        paused = true;
        if (card) {
          card.querySelector("h3").textContent = it.getAttribute("data-title") || "";
          card.querySelector("p").textContent = it.getAttribute("data-text") || "";
          card.classList.add("show");
          card.scrollIntoView({ behavior: RM ? "auto" : "smooth", block: "nearest" });
        }
      });
    });
  }

  /* ---------- PARTICLE PORTRAIT (About — FMK mark) ---------- */
  var pBox = document.querySelector(".particle-box");
  if (pBox && !RM) {
    var pImg = pBox.querySelector("img.fallback");
    var initParticles = function () {
      var W = pBox.clientWidth, H = pBox.clientHeight;
      if (!W || !H) return;
      var off = document.createElement("canvas");
      var S = 220;
      off.width = S; off.height = S;
      var octx = off.getContext("2d");
      octx.drawImage(pImg, 0, 0, S, S);
      var data;
      try { data = octx.getImageData(0, 0, S, S).data; } catch (e) { return; }
      var pts = [];
      for (var y = 0; y < S; y += 2) {
        for (var x = 0; x < S; x += 2) {
          var idx = (y * S + x) * 4;
          var bright = (data[idx] + data[idx + 1] + data[idx + 2]) / 3;
          if (bright > 90) pts.push({ hx: x / S, hy: y / S, ph: Math.random() * Math.PI * 2 });
        }
      }
      if (!pts.length) return;
      var canvas = document.createElement("canvas");
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = W * dpr; canvas.height = H * dpr;
      pBox.appendChild(canvas);
      var ctx = canvas.getContext("2d");
      ctx.scale(dpr, dpr);
      pImg.style.opacity = "0";
      var mx = -999, my = -999, running = false;
      pBox.addEventListener("mousemove", function (ev) {
        var r = pBox.getBoundingClientRect();
        mx = ev.clientX - r.left; my = ev.clientY - r.top;
      });
      pBox.addEventListener("mouseleave", function () { mx = -999; my = -999; });
      var draw = function (ts) {
        if (!running) return;
        ctx.clearRect(0, 0, W, H);
        var pad = Math.min(W, H) * 0.14, size = Math.min(W, H) - pad * 2;
        var ox = (W - size) / 2, oy = (H - size) / 2;
        ctx.fillStyle = "#f6f1e6";
        for (var i = 0; i < pts.length; i++) {
          var p = pts[i];
          var bx = ox + p.hx * size, by = oy + p.hy * size;
          var breathe = Math.sin(ts / 1400 + p.ph) * 2.2;
          var dx = bx - mx, dy = by - my;
          var dist = Math.sqrt(dx * dx + dy * dy);
          var push = dist < 74 ? (74 - dist) / 74 * 16 : 0;
          var px = bx + (dist ? dx / dist * push : 0) + breathe * 0.4;
          var py = by + (dist ? dy / dist * push : 0) + breathe;
          ctx.globalAlpha = 0.5 + 0.5 * Math.abs(Math.sin(ts / 1800 + p.ph));
          ctx.fillRect(px, py, 2.1, 2.1);
        }
        ctx.globalAlpha = 1;
        requestAnimationFrame(draw);
      };
      onIO(pBox, function (vis) {
        if (vis && !running) { running = true; requestAnimationFrame(draw); }
        if (!vis) running = false;
      }, { threshold: 0.05 });
    };
    if (pImg.complete && pImg.naturalWidth) initParticles();
    else pImg.addEventListener("load", initParticles);
  }

  /* ---------- DITHER RESOLVE (headshots hero portrait) ----------
     The hero portrait is printed as a halftone dot field on canvas
     over the real photo. The cursor (or a tap) burns the dots away
     in a soft radius and the finished, retouched photo shows
     through. An intro sweep passes once when the hero arrives.
     No-JS / reduced-motion: the plain <img> underneath stands. */
  var dBox = document.querySelector("[data-dither]");
  if (dBox && !RM) {
    var dImg = dBox.querySelector("img");
    var dState = null, dResizeT = null, dLastW = 0;
    var easeIO = function (t) { return t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; };
    var initDither = function () {
      var W = dBox.clientWidth, H = dBox.clientHeight;
      if (!W || !H || !dImg.naturalWidth) return;
      dLastW = W;
      var old = dBox.querySelector("canvas");
      if (old) old.remove();
      if (dState && dState.raf) cancelAnimationFrame(dState.raf);
      /* sample the photo into a dot grid (cover-fit, like object-fit) */
      var cell = Math.max(6, Math.round(W / 92));
      var cols = Math.ceil(W / cell), rows = Math.ceil(H / cell);
      var samp = document.createElement("canvas");
      samp.width = cols; samp.height = rows;
      var sctx = samp.getContext("2d");
      var ir = dImg.naturalWidth / dImg.naturalHeight, br = W / H;
      var sw, sh, sx, sy;
      if (ir > br) { sh = dImg.naturalHeight; sw = sh * br; sx = (dImg.naturalWidth - sw) / 2; sy = 0; }
      else { sw = dImg.naturalWidth; sh = sw / br; sx = 0; sy = (dImg.naturalHeight - sh) / 2; }
      sctx.drawImage(dImg, sx, sy, sw, sh, 0, 0, cols, rows);
      var px;
      try { px = sctx.getImageData(0, 0, cols, rows).data; } catch (e) { return; }
      /* pre-render the halftone layer once; frames just copy + punch */
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      var layer = document.createElement("canvas");
      layer.width = W * dpr; layer.height = H * dpr;
      var lctx = layer.getContext("2d");
      lctx.scale(dpr, dpr);
      lctx.fillStyle = "#f6f1e6";
      lctx.fillRect(0, 0, W, H);
      lctx.fillStyle = "#16140f";
      for (var gy = 0; gy < rows; gy++) {
        for (var gx = 0; gx < cols; gx++) {
          var i = (gy * cols + gx) * 4;
          var lum = (px[i] * 0.2126 + px[i + 1] * 0.7152 + px[i + 2] * 0.0722) / 255;
          var r = (1 - lum) * cell * 0.60;
          if (r < 0.35) continue;
          lctx.beginPath();
          lctx.arc(gx * cell + cell / 2, gy * cell + cell / 2, r, 0, Math.PI * 2);
          lctx.fill();
        }
      }
      var canvas = document.createElement("canvas");
      canvas.width = W * dpr; canvas.height = H * dpr;
      canvas.setAttribute("aria-hidden", "true");
      dBox.appendChild(canvas);
      var ctx = canvas.getContext("2d");
      ctx.scale(dpr, dpr);
      var st = dState = {
        raf: null, visible: false, started: false, introStart: 0,
        tx: -9999, ty: -9999, cx: -9999, cy: -9999, has: false,
        revealR: 0, revealTarget: 0
      };
      var RBASE = Math.max(W, H) * 0.30;
      var punch = function (x, y, r) {
        if (r <= 1) return;
        var g = ctx.createRadialGradient(x, y, 0, x, y, r);
        g.addColorStop(0, "rgba(0,0,0,1)");
        g.addColorStop(0.7, "rgba(0,0,0,1)");
        g.addColorStop(1, "rgba(0,0,0,0)");
        ctx.fillStyle = g;
        ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2); ctx.fill();
      };
      var frame = function (ts) {
        if (!st.visible) { st.raf = null; return; }
        st.cx = st.has ? lerp(st.cx, st.tx, 0.32) : st.tx;
        st.cy = st.has ? lerp(st.cy, st.ty, 0.32) : st.ty;
        st.revealR = lerp(st.revealR, st.revealTarget, 0.09);
        ctx.clearRect(0, 0, W, H);
        ctx.globalCompositeOperation = "source-over";
        ctx.drawImage(layer, 0, 0, W, H);
        ctx.globalCompositeOperation = "destination-out";
        if (st.started) {
          var t = (ts - st.introStart) / 1900;
          if (t < 1) {
            var ix = -RBASE + (W + RBASE * 2) * easeIO(clamp(t, 0, 1));
            punch(ix, H * 0.40, RBASE * (0.55 + 0.45 * Math.sin(t * Math.PI)));
          }
        }
        if (st.has) punch(st.cx, st.cy, RBASE);
        if (st.revealR > 1) punch(W / 2, H / 2, st.revealR);
        ctx.globalCompositeOperation = "source-over";
        st.raf = requestAnimationFrame(frame);
      };
      var kickD = function () { if (!st.raf && st.visible) st.raf = requestAnimationFrame(frame); };
      onIO(dBox, function (vis) {
        st.visible = vis;
        if (vis) {
          if (!st.started) { st.started = true; st.introStart = performance.now(); }
          kickD();
        }
      }, { threshold: 0.3 });
      dBox.addEventListener("pointermove", function (ev) {
        var r = dBox.getBoundingClientRect();
        st.tx = ev.clientX - r.left; st.ty = ev.clientY - r.top;
        if (!st.has) { st.cx = st.tx; st.cy = st.ty; }
        st.has = true;
        kickD();
      });
      dBox.addEventListener("pointerleave", function () { st.has = false; });
      dBox.addEventListener("click", function () {
        st.revealTarget = st.revealTarget > 0 ? 0 : Math.max(W, H) * 0.78;
        kickD();
      });
      /* first paint: dots even before the loop starts */
      ctx.drawImage(layer, 0, 0, W, H);
    };
    if (dImg.complete && dImg.naturalWidth) initDither();
    else dImg.addEventListener("load", initDither);
    window.addEventListener("resize", function () {
      clearTimeout(dResizeT);
      dResizeT = setTimeout(function () {
        if (dBox.clientWidth && Math.abs(dBox.clientWidth - dLastW) > 24) initDither();
      }, 260);
    });
  }

  /* ---------- VIDEO RIBBON (weddings hero film strip) ----------
     CSS runs the drift; JS adds a scroll-velocity skew so the
     strip leans as the page moves, then settles. */
  var ribbon = document.querySelector(".ribbon");
  if (ribbon && !RM) {
    var rVel = 0, rLastY = window.scrollY, rBusy = false;
    var rUpd = function () {
      rVel *= 0.88;
      ribbon.style.setProperty("--rskew", clamp(rVel, -4.5, 4.5).toFixed(2) + "deg");
      if (Math.abs(rVel) > 0.03) requestAnimationFrame(rUpd);
      else { ribbon.style.setProperty("--rskew", "0deg"); rBusy = false; }
    };
    window.addEventListener("scroll", function () {
      var dy = window.scrollY - rLastY; rLastY = window.scrollY;
      rVel = clamp(rVel + dy * 0.014, -4.5, 4.5);
      if (!rBusy) { rBusy = true; requestAnimationFrame(rUpd); }
    }, { passive: true });
  }

  /* ==========================================================
     SECTION DYNAMICS — one named effect per remaining section.
     Same discipline as the heroes: no-JS leaves finished
     content, reduced motion gets static states, cursor
     effects degrade to idle motion or nothing on touch.
     ========================================================== */

  /* ---------- BRUSH STROKE (index wedge + weddings pricing) ----------
     An accent stroke draws itself under the headline when the
     section arrives. Reduced motion: CSS shows it fully drawn. */
  var brushLines = document.querySelectorAll(".brushline");
  if (brushLines.length && !RM) {
    brushLines.forEach(function (b) {
      onIO(b, function (vis) { if (vis) b.classList.add("drawn"); }, { threshold: 0.4 });
    });
  }

  /* ---------- 3D BEND (index how-it-works steps) ----------
     The step row flexes like a sheet of paper: each card tilts
     by its distance from the viewport centre as you scroll. */
  var bendSteps = document.querySelectorAll(".steps.bend .step");
  if (bendSteps.length && !RM) {
    var bendTick = false;
    var bendUpdate = function () {
      bendTick = false;
      var mid = window.innerHeight / 2;
      bendSteps.forEach(function (s) {
        var r = s.getBoundingClientRect();
        if (r.bottom < -80 || r.top > window.innerHeight + 80) return;
        var off = clamp((r.top + r.height / 2 - mid) / window.innerHeight, -1, 1);
        s.style.transform = "rotateX(" + (off * -5.5).toFixed(2) + "deg)";
      });
    };
    window.addEventListener("scroll", function () {
      if (!bendTick) { bendTick = true; requestAnimationFrame(bendUpdate); }
    }, { passive: true });
    bendUpdate();
  }

  /* ---------- HEAT MAP (index FAQ dot field) ----------
     A dot grid behind the questions warms up — dots swell and
     take the accent colour — wherever the pointer passes. On
     touch there is no pointer, so a slow ember drifts across
     the field instead. Dots sit behind the copy, kept faint. */
  var heatCanvas = document.querySelector(".heatmap");
  if (heatCanvas && !RM) {
    var hCtx = heatCanvas.getContext("2d");
    var hDots = [], hW = 0, hH = 0, hVis = false, hRun = false;
    var hPx = -9999, hPy = -9999, hHas = false;
    var heatSection = heatCanvas.parentElement;
    var buildHeat = function () {
      var r = heatSection.getBoundingClientRect();
      hW = Math.round(r.width); hH = Math.round(r.height);
      if (!hW || !hH) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      heatCanvas.width = hW * dpr; heatCanvas.height = hH * dpr;
      hCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      hDots = [];
      var gap = 26;
      for (var y = gap / 2; y < hH; y += gap) {
        for (var x = gap / 2; x < hW; x += gap) {
          hDots.push({ x: x, y: y, heat: 0 });
        }
      }
    };
    var heatFrame = function (ts) {
      if (!hVis) { hRun = false; return; }
      hCtx.clearRect(0, 0, hW, hH);
      var ex = hHas ? hPx : (Math.sin(ts / 5200) * 0.5 + 0.5) * hW;
      var ey = hHas ? hPy : (Math.sin(ts / 7300 + 1.3) * 0.5 + 0.5) * hH;
      var R = 150;
      for (var i = 0; i < hDots.length; i++) {
        var d = hDots[i];
        var dx = d.x - ex, dy = d.y - ey;
        var dist = Math.sqrt(dx * dx + dy * dy);
        var target = dist < R ? (1 - dist / R) : 0;
        d.heat = lerp(d.heat, target, 0.12);
        var rad = 1.15 + d.heat * 2.6;
        hCtx.beginPath();
        hCtx.arc(d.x, d.y, rad, 0, Math.PI * 2);
        if (d.heat > 0.03) {
          hCtx.fillStyle = "rgba(255,166,0," + (0.10 + d.heat * 0.5).toFixed(3) + ")";
        } else {
          hCtx.fillStyle = "rgba(22,20,15,0.07)";
        }
        hCtx.fill();
      }
      requestAnimationFrame(heatFrame);
    };
    var kickHeat = function () { if (hVis && !hRun) { hRun = true; requestAnimationFrame(heatFrame); } };
    buildHeat();
    onIO(heatSection, function (vis) { hVis = vis; if (vis) kickHeat(); }, { threshold: 0.02 });
    heatSection.addEventListener("pointermove", function (ev) {
      var r = heatSection.getBoundingClientRect();
      hPx = ev.clientX - r.left; hPy = ev.clientY - r.top; hHas = true;
      kickHeat();
    });
    heatSection.addEventListener("pointerleave", function () { hHas = false; });
    var heatResizeT = null;
    window.addEventListener("resize", function () {
      clearTimeout(heatResizeT);
      heatResizeT = setTimeout(buildHeat, 260);
    });
  }

  /* ---------- VENOM BUTTON (index final CTA) ----------
     The primary button leans toward a nearby cursor and grows
     a thin tendril that reaches for it; out of range, it rests.
     Fine pointers only; touch and reduced motion get the plain
     button. */
  var venomBtn = document.querySelector("[data-venom]");
  if (venomBtn && !RM && FINE) {
    var tendril = venomBtn.querySelector(".tendril");
    var venomSect = venomBtn.closest("section") || venomBtn.parentElement;
    var vTx = 0, vTy = 0, vCx = 0, vCy = 0, vActive = false, vRaf = null;
    var venomFrame = function () {
      vCx = lerp(vCx, vTx, 0.16); vCy = lerp(vCy, vTy, 0.16);
      venomBtn.style.transform = "translate(" + vCx.toFixed(1) + "px," + vCy.toFixed(1) + "px)";
      if (Math.abs(vTx - vCx) > 0.2 || Math.abs(vTy - vCy) > 0.2 || vActive) {
        vRaf = requestAnimationFrame(venomFrame);
      } else { vRaf = null; venomBtn.style.transform = ""; }
    };
    var kickVenom = function () { if (!vRaf) vRaf = requestAnimationFrame(venomFrame); };
    venomSect.addEventListener("pointermove", function (ev) {
      var r = venomBtn.getBoundingClientRect();
      var cx = r.left + r.width / 2, cy = r.top + r.height / 2;
      var dx = ev.clientX - cx, dy = ev.clientY - cy;
      var dist = Math.sqrt(dx * dx + dy * dy);
      var reach = 170;
      if (dist < reach && dist > 1) {
        vActive = true;
        var pull = (1 - dist / reach) * 11;
        vTx = dx / dist * pull; vTy = dy / dist * pull;
        if (tendril) {
          var ang = Math.atan2(dy, dx) * 180 / Math.PI;
          var len = clamp(dist - r.width / 2 + 14, 0, 130);
          tendril.style.width = len.toFixed(0) + "px";
          tendril.style.transform = "rotate(" + ang.toFixed(1) + "deg)";
          tendril.style.opacity = dist > r.width / 2 - 6 ? "0.85" : "0";
        }
      } else {
        vActive = false; vTx = 0; vTy = 0;
        if (tendril) { tendril.style.opacity = "0"; tendril.style.width = "0px"; }
      }
      kickVenom();
    });
    venomSect.addEventListener("pointerleave", function () {
      vActive = false; vTx = 0; vTy = 0;
      if (tendril) { tendril.style.opacity = "0"; tendril.style.width = "0px"; }
      kickVenom();
    });
  }

  /* ---------- ASCII REVEAL (headshots steps) ----------
     The section's background is a field of tiny characters —
     contact-sheet glyphs — that only come into focus inside a
     lens around the cursor. Touch: the faint base field alone. */
  var asciiField = document.querySelector(".ascii-field");
  if (asciiField) {
    var aBase = asciiField.querySelector(".ascii-base");
    var aReveal = asciiField.querySelector(".ascii-reveal");
    var glyphs = "FMK·•+×◦✳*";
    var buildAscii = function () {
      var w = asciiField.clientWidth, h = asciiField.clientHeight;
      if (!w || !h || !aBase) return;
      var cols = Math.ceil(w / 11), rows = Math.ceil(h / 19);
      var out = "";
      for (var y = 0; y < rows; y++) {
        for (var x = 0; x < cols; x++) {
          var n = Math.random();
          out += n < 0.62 ? " " : glyphs.charAt(Math.floor(Math.random() * glyphs.length));
        }
        out += "\n";
      }
      aBase.textContent = out;
      if (aReveal && !RM) aReveal.textContent = out;
    };
    buildAscii();
    var asciiResizeT = null;
    window.addEventListener("resize", function () {
      clearTimeout(asciiResizeT);
      asciiResizeT = setTimeout(buildAscii, 260);
    });
    if (aReveal && !RM) {
      var asciiSect = asciiField.parentElement;
      asciiSect.addEventListener("pointermove", function (ev) {
        var r = asciiField.getBoundingClientRect();
        asciiField.style.setProperty("--mx", (ev.clientX - r.left).toFixed(0) + "px");
        asciiField.style.setProperty("--my", (ev.clientY - r.top).toFixed(0) + "px");
      });
      asciiSect.addEventListener("pointerleave", function () {
        asciiField.style.setProperty("--mx", "-999px");
        asciiField.style.setProperty("--my", "-999px");
      });
    }
  }

  /* ---------- CURSOR SPOTLIGHT (headshots pricing table) ----------
     A soft accent light follows the cursor across the published
     card — behind a translucent overlay, so the numbers are
     never touched. Pages whose pricing already has a signature
     effect (the homepage exploded view) are skipped. */
  var spotTable = document.querySelector(".price-table");
  if (spotTable && !document.querySelector(".explode-stage")) {
    var spot = document.createElement("div");
    spot.className = "spot";
    spot.setAttribute("aria-hidden", "true");
    spotTable.appendChild(spot);
    spotTable.addEventListener("pointermove", function (ev) {
      var r = spotTable.getBoundingClientRect();
      spot.style.setProperty("--mx", (ev.clientX - r.left).toFixed(0) + "px");
      spot.style.setProperty("--my", (ev.clientY - r.top).toFixed(0) + "px");
      spot.style.opacity = "1";
    });
    spotTable.addEventListener("pointerleave", function () { spot.style.opacity = "0"; });
  }

  /* ---------- GALAXY HOVER REVEAL (headshots final CTA) ----------
     A finished photo hides inside the closing section; a lens
     follows the cursor and reveals it. On touch, the lens makes
     one slow pass when the section first arrives, then rests. */
  var galaxySect = document.querySelector(".has-galaxy");
  if (galaxySect && !RM) {
    var galaxy = galaxySect.querySelector(".galaxy");
    var maskOK = false;
    try {
      maskOK = CSS.supports("-webkit-mask-image", "radial-gradient(circle,#000,transparent)") ||
               CSS.supports("mask-image", "radial-gradient(circle,#000,transparent)");
    } catch (e) { maskOK = false; }
    if (galaxy && maskOK) {
      galaxy.classList.add("on");
      var gTx = -999, gTy = -999, gCx = -999, gCy = -999, gRaf = null, gSweep = null;
      var setLens = function (x, y) {
        galaxy.style.setProperty("--mx", x.toFixed(0) + "px");
        galaxy.style.setProperty("--my", y.toFixed(0) + "px");
      };
      var gFrame = function () {
        gCx = lerp(gCx, gTx, 0.14); gCy = lerp(gCy, gTy, 0.14);
        setLens(gCx, gCy);
        if (Math.abs(gTx - gCx) > 0.4 || Math.abs(gTy - gCy) > 0.4) {
          gRaf = requestAnimationFrame(gFrame);
        } else { gRaf = null; }
      };
      var kickGalaxy = function () { if (!gRaf) gRaf = requestAnimationFrame(gFrame); };
      var gFade = null;
      var fadeLensOut = function () {
        if (gFade) return;
        var t0 = null;
        var step = function (ts) {
          if (!t0) t0 = ts;
          var t = (ts - t0) / 550;
          if (t >= 1) {
            gFade = null;
            gTx = -999; gTy = -999; gCx = -999; gCy = -999;
            setLens(-999, -999);
            galaxy.style.setProperty("--mr", "190px");
            return;
          }
          galaxy.style.setProperty("--mr", (190 * (1 - t)).toFixed(0) + "px");
          gFade = requestAnimationFrame(step);
        };
        gFade = requestAnimationFrame(step);
      };
      galaxySect.addEventListener("pointermove", function (ev) {
        if (gFade) { cancelAnimationFrame(gFade); gFade = null; galaxy.style.setProperty("--mr", "190px"); }
        if (gSweep) { cancelAnimationFrame(gSweep); gSweep = null; }
        var r = galaxySect.getBoundingClientRect();
        if (gCx < -100) { gCx = ev.clientX - r.left; gCy = ev.clientY - r.top; }
        gTx = ev.clientX - r.left; gTy = ev.clientY - r.top;
        kickGalaxy();
      });
      galaxySect.addEventListener("pointerleave", function () {
        fadeLensOut();
      });
      onIO(galaxySect, function (vis) {
        if (!vis || FINE || gSweep) return;
        var r = galaxySect.getBoundingClientRect();
        var t0 = null;
        var sweep = function (ts) {
          if (!t0) t0 = ts;
          var t = (ts - t0) / 2300;
          if (t >= 1) { gSweep = null; fadeLensOut(); return; }
          var e = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
          gTx = r.width * (0.14 + 0.72 * e); gTy = r.height * 0.52;
          if (gCx < -100) { gCx = gTx; gCy = gTy; }
          kickGalaxy();
          gSweep = requestAnimationFrame(sweep);
        };
        gSweep = requestAnimationFrame(sweep);
      }, { threshold: 0.35 });
    }
  }

  /* ---------- SEASON SWAP (weddings gallery) ----------
     Tap a photograph and its finish changes — warm, mono,
     golden — the way the same frame comes back from the lab in
     different grades. The photograph itself never changes, and
     the resting state is always the original. */
  var swapFigs = document.querySelectorAll(".gallery-grid figure");
  if (swapFigs.length) {
    swapFigs.forEach(function (fig) {
      fig.setAttribute("tabindex", "0");
      fig.setAttribute("role", "button");
      var img = fig.querySelector("img");
      fig.setAttribute("aria-label", (img ? img.getAttribute("alt") : "Photograph") + " — activate to change the finish");
      fig.setAttribute("data-grade", "0");
      var cycle = function () {
        var g = (parseInt(fig.getAttribute("data-grade"), 10) + 1) % 4;
        fig.setAttribute("data-grade", String(g));
      };
      fig.addEventListener("click", cycle);
      fig.addEventListener("keydown", function (ev) {
        if (ev.key === "Enter" || ev.key === " ") { cycle(); ev.preventDefault(); }
      });
    });
  }

  /* ---------- HALFTONE HOVER (weddings final CTA) ----------
     A field of print dots behind the closing headline; the
     cursor pushes them aside and they spring home. On touch,
     a slow wave keeps the field breathing. */
  var halfCanvas = document.querySelector(".halftone");
  if (halfCanvas && !RM) {
    var fCtx = halfCanvas.getContext("2d");
    var fDots = [], fW = 0, fH = 0, fVis = false, fRun = false;
    var fPx = -9999, fPy = -9999, fHas = false;
    var halfSect = halfCanvas.parentElement;
    var buildHalf = function () {
      var r = halfSect.getBoundingClientRect();
      fW = Math.round(r.width); fH = Math.round(r.height);
      if (!fW || !fH) return;
      var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      halfCanvas.width = fW * dpr; halfCanvas.height = fH * dpr;
      fCtx.setTransform(dpr, 0, 0, dpr, 0, 0);
      fDots = [];
      var gap = 24;
      for (var y = gap / 2; y < fH; y += gap) {
        for (var x = gap / 2; x < fW; x += gap) {
          fDots.push({ hx: x, hy: y, ox: 0, oy: 0, vx: 0, vy: 0, ph: Math.random() * Math.PI * 2 });
        }
      }
    };
    var halfFrame = function (ts) {
      if (!fVis) { fRun = false; return; }
      fCtx.clearRect(0, 0, fW, fH);
      var R = 110;
      for (var i = 0; i < fDots.length; i++) {
        var d = fDots[i];
        var px = d.hx + d.ox, py = d.hy + d.oy;
        if (fHas) {
          var dx = px - fPx, dy = py - fPy;
          var dist = Math.sqrt(dx * dx + dy * dy);
          if (dist < R && dist > 0.01) {
            var f = (1 - dist / R) * 2.4;
            d.vx += dx / dist * f; d.vy += dy / dist * f;
          }
        } else {
          d.vx += Math.sin(ts / 1600 + d.ph) * 0.012;
          d.vy += Math.cos(ts / 1900 + d.ph) * 0.012;
        }
        d.vx += (0 - d.ox) * 0.045; d.vy += (0 - d.oy) * 0.045;
        d.vx *= 0.86; d.vy *= 0.86;
        d.ox += d.vx; d.oy += d.vy;
        var mag = Math.min(Math.sqrt(d.ox * d.ox + d.oy * d.oy), 26);
        fCtx.beginPath();
        fCtx.arc(d.hx + d.ox, d.hy + d.oy, 1.5 + mag * 0.055, 0, Math.PI * 2);
        fCtx.fillStyle = mag > 7 ? "rgba(255,166,0,0.5)" : "rgba(22,20,15,0.16)";
        fCtx.fill();
      }
      requestAnimationFrame(halfFrame);
    };
    var kickHalf = function () { if (fVis && !fRun) { fRun = true; requestAnimationFrame(halfFrame); } };
    buildHalf();
    onIO(halfSect, function (vis) { fVis = vis; if (vis) kickHalf(); }, { threshold: 0.02 });
    halfSect.addEventListener("pointermove", function (ev) {
      var r = halfSect.getBoundingClientRect();
      fPx = ev.clientX - r.left; fPy = ev.clientY - r.top; fHas = true;
      kickHalf();
    });
    halfSect.addEventListener("pointerleave", function () { fHas = false; });
    var halfResizeT = null;
    window.addEventListener("resize", function () {
      clearTimeout(halfResizeT);
      halfResizeT = setTimeout(buildHalf, 260);
    });
  }

  /* ---------- footer year ---------- */
  var yr = document.querySelector("[data-year]");
  if (yr) yr.textContent = String(new Date().getFullYear());
})();

/* ============================================================
   BOOKING PAGE — calendar · slots · validation · email submit
   The site is static: a booking request is POSTed to the
   FormSubmit AJAX endpoint for info@futuremk.com, which
   forwards it straight to that inbox. A request is NOT a
   confirmed booking — Future MK confirms by email.
   ============================================================ */
(function () {
  "use strict";
  var form = document.getElementById("book-form");
  if (!form) return;

  var ENDPOINT = "https://formsubmit.co/ajax/info@futuremk.com";
  var WINDOW_DAYS = 90;
  var MINI_DATES = ["2026-12-12", "2026-12-19"]; // Christmas minis: Sat Dec 12 + overflow Sat Dec 19, 2026
  var DAY_SLOTS = ["9:00 AM", "10:00 AM", "11:00 AM", "12:00 PM", "1:00 PM", "2:00 PM", "3:00 PM", "4:00 PM", "5:00 PM", "6:00 PM", "7:00 PM"];
  var MINI_SLOTS = ["2:00 PM", "2:15 PM", "2:30 PM", "2:45 PM", "3:00 PM", "3:15 PM", "3:30 PM", "3:45 PM", "4:00 PM", "4:15 PM", "4:30 PM", "4:45 PM"];

  function pad(n) { return (n < 10 ? "0" : "") + n; }
  function ymd(d) { return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); }
  function startOfDay(d) { return new Date(d.getFullYear(), d.getMonth(), d.getDate()); }

  var today = startOfDay(new Date());
  var lastDay = startOfDay(new Date());
  lastDay.setDate(lastDay.getDate() + WINDOW_DAYS);

  var state = {
    service: "",
    serviceEl: null,
    isMinis: false,
    date: null,       // Date at local midnight
    time: "",
    viewYear: today.getFullYear(),
    viewMonth: today.getMonth()
  };

  var grid = document.getElementById("cal-grid");
  var monthLabel = document.getElementById("cal-month");
  var prevBtn = document.getElementById("cal-prev");
  var nextBtn = document.getElementById("cal-next");
  var calNote = document.getElementById("cal-note");
  var pickedLine = document.getElementById("picked-date");
  var slotWrap = document.getElementById("slot-wrap");
  var slotGrid = document.getElementById("slot-grid");
  var slotLabel = document.getElementById("slot-label");
  var summaryLine = document.getElementById("bk-summary-line");
  var submitBtn = document.getElementById("bk-submit");
  var mainError = document.getElementById("bk-error-main");
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

  function isMiniDate(d) { return MINI_DATES.indexOf(ymd(d)) !== -1; }
  function dateEnabled(d) {
    if (d < today || d > lastDay) return false;
    if (state.isMinis) return isMiniDate(d);
    return true;
  }

  function fmtLong(d) {
    var days = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    return days[d.getDay()] + ", " + MONTHS[d.getMonth()] + " " + d.getDate() + ", " + d.getFullYear();
  }

  function renderCalendar() {
    monthLabel.textContent = MONTHS[state.viewMonth] + " " + state.viewYear;
    grid.innerHTML = "";
    var first = new Date(state.viewYear, state.viewMonth, 1);
    var startDow = first.getDay();
    var daysInMonth = new Date(state.viewYear, state.viewMonth + 1, 0).getDate();
    for (var i = 0; i < startDow; i++) {
      var empty = document.createElement("span");
      empty.className = "cal-empty";
      grid.appendChild(empty);
    }
    for (var day = 1; day <= daysInMonth; day++) {
      (function (dayNum) {
        var d = new Date(state.viewYear, state.viewMonth, dayNum);
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "cal-day";
        btn.textContent = String(dayNum);
        btn.setAttribute("role", "gridcell");
        if (ymd(d) === ymd(today)) btn.classList.add("is-today");
        if (state.date && ymd(d) === ymd(state.date)) btn.classList.add("is-picked");
        if (!dateEnabled(d)) {
          btn.disabled = true;
        } else {
          btn.addEventListener("click", function () { pickDate(d); });
        }
        grid.appendChild(btn);
      })(day);
    }
    var viewStart = new Date(state.viewYear, state.viewMonth, 1);
    var viewEnd = new Date(state.viewYear, state.viewMonth + 1, 0);
    prevBtn.disabled = viewEnd < today;
    nextBtn.disabled = viewStart > lastDay;
  }

  function renderSlots() {
    slotGrid.innerHTML = "";
    state.time = "";
    if (!state.date) { slotWrap.hidden = true; return; }
    var slots = state.isMinis ? MINI_SLOTS : DAY_SLOTS;
    slotLabel.textContent = state.isMinis ? "Mini session start time — 15 minutes" : "Start time";
    slots.forEach(function (t) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "slot";
      b.textContent = t;
      b.setAttribute("role", "radio");
      b.setAttribute("aria-checked", "false");
      b.addEventListener("click", function () {
        state.time = t;
        slotGrid.querySelectorAll(".slot").forEach(function (s) {
          s.classList.remove("is-picked");
          s.setAttribute("aria-checked", "false");
        });
        b.classList.add("is-picked");
        b.setAttribute("aria-checked", "true");
        hideError("time");
        updateSummary();
      });
      slotGrid.appendChild(b);
    });
    slotWrap.hidden = false;
  }

  function pickDate(d) {
    state.date = d;
    hideError("date");
    pickedLine.hidden = false;
    pickedLine.textContent = "You picked " + fmtLong(d) + ".";
    renderCalendar();
    renderSlots();
    updateSummary();
  }

  function updateSummary() {
    if (state.service && state.date && state.time) {
      summaryLine.textContent = state.service + " — " + fmtLong(state.date) + " at " + state.time + ". Send it, and we reply by email to confirm.";
    } else if (state.service && state.date) {
      summaryLine.textContent = state.service + " — " + fmtLong(state.date) + ". Now pick a start time.";
    } else if (state.service) {
      summaryLine.textContent = state.service + ". Now pick a date" + (state.isMinis ? " — minis run Sat Dec 12 and Sat Dec 19 only." : ".");
    } else {
      summaryLine.textContent = "Choose a service, a date and a time above — your request summary will appear here.";
    }
  }

  function showError(key) {
    var el = form.querySelector('[data-error-for="' + key + '"]');
    if (el) el.hidden = false;
  }
  function hideError(key) {
    var el = form.querySelector('[data-error-for="' + key + '"]');
    if (el) el.hidden = true;
  }

  /* service selection */
  form.querySelectorAll('input[name="service"]').forEach(function (radio) {
    radio.addEventListener("change", function () {
      state.service = radio.value;
      state.serviceEl = radio;
      state.isMinis = radio.hasAttribute("data-minis");
      hideError("service");
      calNote.textContent = state.isMinis
        ? "Christmas minis run on two Saturdays only: Dec 12 and Dec 19, 2026, at Prairie Creek Park in Richardson."
        : "Booking opens 90 days ahead. Start times are on the hour.";
      /* a picked date may not survive a service switch (minis have fixed dates) */
      if (state.date && !dateEnabled(state.date)) {
        state.date = null;
        state.time = "";
        pickedLine.hidden = true;
        slotWrap.hidden = true;
      }
      renderCalendar();
      updateSummary();
    });
  });

  prevBtn.addEventListener("click", function () {
    state.viewMonth--;
    if (state.viewMonth < 0) { state.viewMonth = 11; state.viewYear--; }
    renderCalendar();
  });
  nextBtn.addEventListener("click", function () {
    state.viewMonth++;
    if (state.viewMonth > 11) { state.viewMonth = 0; state.viewYear++; }
    renderCalendar();
  });

  /* validation */
  function field(id) { return document.getElementById(id); }
  function checkField(id, key, ok) {
    var el = field(id);
    if (!ok) { showError(key); el.classList.add("bk-invalid"); return false; }
    hideError(key); el.classList.remove("bk-invalid"); return true;
  }
  ["bk-name", "bk-email", "bk-phone"].forEach(function (id) {
    field(id).addEventListener("input", function () {
      field(id).classList.remove("bk-invalid");
      hideError(id.replace("bk-", ""));
    });
  });

  function validate() {
    var ok = true;
    if (!state.service) { showError("service"); ok = false; }
    if (!state.date) { showError("date"); ok = false; }
    if (state.date && !state.time) { showError("time"); ok = false; }
    var name = field("bk-name").value.trim();
    var email = field("bk-email").value.trim();
    var phone = field("bk-phone").value.trim();
    if (!checkField("bk-name", "name", name.length > 1)) ok = false;
    if (!checkField("bk-email", "email", /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))) ok = false;
    if (!checkField("bk-phone", "phone", phone.replace(/\D/g, "").length >= 7)) ok = false;
    return ok;
  }

  /* submit — the request is emailed straight to info@futuremk.com */
  form.addEventListener("submit", function (ev) {
    ev.preventDefault();
    mainError.hidden = true;
    if (field("bk-name").form.querySelector('input[name="_honey"]').value) return; // bot trap
    if (!validate()) {
      mainError.textContent = "A few things are missing — they are marked above. Fix them and send again.";
      mainError.hidden = false;
      var firstErr = form.querySelector(".bk-error:not([hidden])");
      if (firstErr) firstErr.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    var name = field("bk-name").value.trim();
    var email = field("bk-email").value.trim();
    var payload = {
      _subject: "New booking request — " + state.service + " — " + fmtLong(state.date) + " at " + state.time,
      _template: "table",
      _replyto: email,
      _captcha: "false",
      "Service": state.service,
      "Date": fmtLong(state.date),
      "Start time": state.time,
      "Name": name,
      "Email": email,
      "Phone": field("bk-phone").value.trim(),
      "Event location": field("bk-location").value.trim() || "—",
      "Notes": field("bk-notes").value.trim() || "—"
    };
    submitBtn.disabled = true;
    submitBtn.textContent = "Sending…";
    fetch(ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", "Accept": "application/json" },
      body: JSON.stringify(payload)
    }).then(function (res) {
      return res.json().catch(function () { return {}; }).then(function (data) {
        if (res.ok && data && (data.success === "true" || data.success === true)) {
          document.getElementById("bk-done-line").textContent =
            state.service + " — " + fmtLong(state.date) + " at " + state.time + ", requested by " + name + ".";
          form.hidden = true;
          var done = document.getElementById("book-done");
          done.hidden = false;
          done.scrollIntoView({ behavior: "smooth", block: "center" });
        } else {
          throw new Error("send failed");
        }
      });
    }).catch(function () {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send booking request";
      mainError.textContent = "Your request could not be sent just now. Please call (469) 974-7444 or email info@futuremk.com and we will book you in directly.";
      mainError.hidden = false;
    });
  });

  renderCalendar();
  updateSummary();
})();
