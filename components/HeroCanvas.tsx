"use client";

import { useEffect, useRef } from "react";

/**
 * Gold Dust — a real-time WebGL particle field behind every hero.
 * Thousands of warm points drift in 3D depth, breathe with a slow
 * rotation, and parallax against the visitor's cursor. Lazy: the
 * Three.js chunk loads only when a hero mounts; the loop pauses
 * off-screen; DPR is capped; reduced-motion never mounts it.
 */
export default function HeroCanvas() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const host = ref.current;
    if (!host) return;
    let disposed = false;
    let cleanup: (() => void) | undefined;

    import("three").then((THREE) => {
      if (disposed || !host) return;
      const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: false, powerPreference: "high-performance" });
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      renderer.setPixelRatio(dpr);
      host.appendChild(renderer.domElement);

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(58, 1, 0.1, 100);
      camera.position.z = 9;

      const COUNT = 1500;
      const pos = new Float32Array(COUNT * 3);
      const seed = new Float32Array(COUNT);
      for (let i = 0; i < COUNT; i++) {
        pos[i * 3] = (Math.random() - 0.5) * 26;
        pos[i * 3 + 1] = (Math.random() - 0.5) * 15;
        pos[i * 3 + 2] = (Math.random() - 0.5) * 9;
        seed[i] = Math.random() * Math.PI * 2;
      }
      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.BufferAttribute(pos, 3));
      const mat = new THREE.PointsMaterial({
        color: 0xd9a514,
        size: 0.075,
        transparent: true,
        opacity: 0.5,
        depthWrite: false,
        blending: THREE.AdditiveBlending,
        sizeAttenuation: true,
      });
      const points = new THREE.Points(geo, mat);
      scene.add(points);

      // a second, sparser layer of larger cream motes for depth
      const COUNT2 = 260;
      const pos2 = new Float32Array(COUNT2 * 3);
      for (let i = 0; i < COUNT2; i++) {
        pos2[i * 3] = (Math.random() - 0.5) * 24;
        pos2[i * 3 + 1] = (Math.random() - 0.5) * 14;
        pos2[i * 3 + 2] = (Math.random() - 0.5) * 7 + 1.5;
      }
      const geo2 = new THREE.BufferGeometry();
      geo2.setAttribute("position", new THREE.BufferAttribute(pos2, 3));
      const mat2 = new THREE.PointsMaterial({
        color: 0xf6f1e6, size: 0.16, transparent: true, opacity: 0.35,
        depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true,
      });
      const points2 = new THREE.Points(geo2, mat2);
      scene.add(points2);

      let mx = 0, my = 0, tx = 0, ty = 0, visible = true, raf = 0;
      const onMove = (ev: PointerEvent) => {
        tx = (ev.clientX / window.innerWidth - 0.5) * 2;
        ty = (ev.clientY / window.innerHeight - 0.5) * 2;
      };
      window.addEventListener("pointermove", onMove, { passive: true });
      const io = new IntersectionObserver((e) => { visible = e[0].isIntersecting; }, { threshold: 0.02 });
      io.observe(host);

      const resize = () => {
        const w = host.clientWidth, h = host.clientHeight;
        if (!w || !h) return;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      resize();
      window.addEventListener("resize", resize);

      const clock = new THREE.Clock();
      const tick = () => {
        raf = requestAnimationFrame(tick);
        if (!visible) return;
        const t = clock.getElapsedTime();
        mx += (tx - mx) * 0.035;
        my += (ty - my) * 0.035;
        points.rotation.y = t * 0.016 + mx * 0.14;
        points.rotation.x = Math.sin(t * 0.07) * 0.03 - my * 0.08;
        points2.rotation.y = t * 0.009 + mx * 0.2;
        points2.rotation.x = -my * 0.11;
        const arr = geo.attributes.position.array as Float32Array;
        for (let i = 0; i < COUNT; i++) {
          arr[i * 3 + 1] += Math.sin(t * 0.55 + seed[i]) * 0.0016;
        }
        geo.attributes.position.needsUpdate = true;
        camera.position.x = mx * 0.55;
        camera.position.y = -my * 0.35;
        camera.lookAt(0, 0, 0);
        renderer.render(scene, camera);
      };
      tick();

      cleanup = () => {
        cancelAnimationFrame(raf);
        io.disconnect();
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("resize", resize);
        geo.dispose(); geo2.dispose(); mat.dispose(); mat2.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    });

    return () => { disposed = true; cleanup?.(); };
  }, []);

  return <div className="hero-fx" ref={ref} aria-hidden="true" />;
}
