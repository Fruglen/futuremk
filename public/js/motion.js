/* ============================================================
   FUTURE MK — dynamic layer
   Magnetic buttons: primary CTAs lean toward a nearby cursor
   and settle back with a spring. Fine pointers only; the
   Venom button keeps its own behaviour from site.js.
   ============================================================ */
(function () {
  "use strict";
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;

  var btns = document.querySelectorAll(".btn:not([data-venom])");
  btns.forEach(function (btn) {
    btn.classList.add("magnetic");
    var tx = 0, ty = 0, cx = 0, cy = 0, raf = null, active = false;
    var frame = function () {
      cx += (tx - cx) * 0.18;
      cy += (ty - cy) * 0.18;
      btn.style.transform = "translate(" + cx.toFixed(1) + "px," + cy.toFixed(1) + "px)";
      if (active || Math.abs(tx - cx) > 0.15 || Math.abs(ty - cy) > 0.15) {
        raf = requestAnimationFrame(frame);
      } else {
        raf = null;
        btn.style.transform = "";
        btn.classList.remove("live");
      }
    };
    var kick = function () { if (!raf) raf = requestAnimationFrame(frame); };
    btn.addEventListener("pointermove", function (ev) {
      var r = btn.getBoundingClientRect();
      var dx = ev.clientX - (r.left + r.width / 2);
      var dy = ev.clientY - (r.top + r.height / 2);
      active = true;
      btn.classList.add("live");
      tx = Math.max(-7, Math.min(7, dx * 0.16));
      ty = Math.max(-5, Math.min(5, dy * 0.22));
      kick();
    });
    btn.addEventListener("pointerleave", function () {
      active = false;
      tx = 0; ty = 0;
      kick();
    });
  });
})();
