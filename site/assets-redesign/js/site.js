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

  /* ---------- footer year ---------- */
  var yr = document.querySelector("[data-year]");
  if (yr) yr.textContent = String(new Date().getFullYear());
})();
