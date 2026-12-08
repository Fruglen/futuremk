"use client";

import { useEffect, useRef, useState } from "react";

/** SIGNATURE EFFECT: Particle Portrait.
    One headshot is sampled into ~20k points in 3D. On load the points fly in
    from a loose cloud and assemble the portrait; the cursor pushes points
    aside; scrolling the hero away dissolves the face back into the cloud. */
export default function ParticlePortrait({ src, alt }: { src: string; alt: string }) {
  const host = useRef<HTMLDivElement>(null);
  const [fallback, setFallback] = useState(false);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setFallback(true);
      return;
    }
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const img = new Image();
      img.crossOrigin = "anonymous";
      img.src = src;
      await img.decode().catch(() => null);
      if (disposed || !img.naturalWidth) return;

      const test = document.createElement("canvas");
      if (!test.getContext("webgl2") && !test.getContext("webgl")) {
        setFallback(true);
        return;
      }

      // sample the photo
      const small = window.innerWidth < 700;
      const G = small ? 130 : 190;
      const ratio = img.naturalHeight / img.naturalWidth;
      const gw = G;
      const gh = Math.round(G * ratio);
      const cv = document.createElement("canvas");
      cv.width = gw;
      cv.height = gh;
      const cx = cv.getContext("2d", { willReadFrequently: true })!;
      cx.drawImage(img, 0, 0, gw, gh);
      const data = cx.getImageData(0, 0, gw, gh).data;

      const pos: number[] = [];
      const col: number[] = [];
      const scat: number[] = [];
      const rnd: number[] = [];
      for (let y = 0; y < gh; y++) {
        for (let x = 0; x < gw; x++) {
          const i = (y * gw + x) * 4;
          const r = data[i] / 255,
            g = data[i + 1] / 255,
            b = data[i + 2] / 255;
          const lum = 0.299 * r + 0.587 * g + 0.114 * b;
          const sat = Math.max(r, g, b) - Math.min(r, g, b);
          // drop the light studio backdrop so only the person remains
          if (lum > 0.74 && sat < 0.09) continue;
          const px = (x / gw - 0.5) * 2;
          const py = -(y / gh - 0.5) * 2 * ratio;
          const pz = (0.5 - lum) * 0.35 + (Math.random() - 0.5) * 0.02;
          pos.push(px, py, pz);
          col.push(Math.min(1, r * 1.35 + 0.04), Math.min(1, g * 1.35 + 0.04), Math.min(1, b * 1.35 + 0.04));
          const th = Math.random() * Math.PI * 2;
          const ph = Math.acos(2 * Math.random() - 1);
          const rad = 1.6 + Math.random() * 2.4;
          scat.push(rad * Math.sin(ph) * Math.cos(th), rad * Math.sin(ph) * Math.sin(th), rad * Math.cos(ph));
          rnd.push(Math.random());
        }
      }

      const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: true, powerPreference: "high-performance" });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
      renderer.setClearColor(0x000000, 0);
      el.appendChild(renderer.domElement);
      renderer.domElement.setAttribute("aria-hidden", "true");

      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(35, 1, 0.1, 50);
      camera.position.set(0, 0, 4.2);

      const geo = new THREE.BufferGeometry();
      geo.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3));
      geo.setAttribute("aColor", new THREE.Float32BufferAttribute(col, 3));
      geo.setAttribute("aScatter", new THREE.Float32BufferAttribute(scat, 3));
      geo.setAttribute("aRnd", new THREE.Float32BufferAttribute(rnd, 1));

      const uniforms = {
        uTime: { value: 0 },
        uAssemble: { value: 0 },
        uMouse: { value: new THREE.Vector3(9, 9, 0) },
        uSize: { value: (small ? 3.8 : 3.6) * Math.min(window.devicePixelRatio, 2) },
        uScale: { value: 1 },
      };

      const mat = new THREE.ShaderMaterial({
        uniforms,
        transparent: true,
        depthWrite: false,
        vertexShader: /* glsl */ `
          uniform float uTime; uniform float uAssemble; uniform vec3 uMouse; uniform float uSize; uniform float uScale;
          attribute vec3 aColor; attribute vec3 aScatter; attribute float aRnd;
          varying vec3 vColor; varying float vAlpha;
          float ease(float t){ return t<.5 ? 4.*t*t*t : 1.-pow(-2.*t+2.,3.)/2.; }
          void main(){
            float d = clamp(uAssemble * 1.35 - aRnd * .35, 0., 1.);
            float k = ease(d);
            vec3 p = mix(aScatter, position * uScale, k);
            // idle breathing
            p += vec3(sin(uTime*.7 + aRnd*40.), cos(uTime*.6 + aRnd*30.), sin(uTime*.5 + aRnd*20.)) * .006 * k;
            // cursor pushes points aside
            vec2 dir = p.xy - uMouse.xy;
            float dist = length(dir);
            float push = smoothstep(.42, 0., dist) * k;
            p.xy += normalize(dir + 1e-4) * push * .28;
            p.z += push * .5;
            vec4 mv = modelViewMatrix * vec4(p, 1.);
            gl_Position = projectionMatrix * mv;
            gl_PointSize = uSize * (1. + push * 1.4) * (3.6 / -mv.z);
            vColor = mix(vec3(1., .78, .1), aColor, k * (1. - push * .7));
            vAlpha = .25 + .75 * k;
          }`,
        fragmentShader: /* glsl */ `
          varying vec3 vColor; varying float vAlpha;
          void main(){
            vec2 c = gl_PointCoord - .5;
            float r = length(c);
            if (r > .5) discard;
            gl_FragColor = vec4(vColor, vAlpha * smoothstep(.5, .32, r));
          }`,
      });
      const points = new THREE.Points(geo, mat);
      scene.add(points);

      const fit = () => {
        const w = el.clientWidth,
          h = el.clientHeight;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        // keep the whole portrait visible on narrow and wide frames
        const needH = ratio * 2 * 1.08;
        const needW = 2 * 1.08;
        const vFov = (camera.fov * Math.PI) / 180;
        const distH = needH / 2 / Math.tan(vFov / 2);
        const distW = needW / 2 / Math.tan(vFov / 2) / camera.aspect;
        camera.position.z = Math.max(distH, distW) + 0.2;
        camera.updateProjectionMatrix();
      };
      fit();
      const ro = new ResizeObserver(fit);
      ro.observe(el);

      // pointer in world space at z = 0
      const ray = new THREE.Raycaster();
      const plane = new THREE.Plane(new THREE.Vector3(0, 0, 1), 0);
      const hit = new THREE.Vector3();
      let tRotX = 0,
        tRotY = 0;
      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const nx = ((e.clientX - r.left) / r.width) * 2 - 1;
        const ny = -((e.clientY - r.top) / r.height) * 2 + 1;
        ray.setFromCamera(new THREE.Vector2(nx, ny), camera);
        if (ray.ray.intersectPlane(plane, hit)) uniforms.uMouse.value.copy(hit);
        tRotY = nx * 0.22;
        tRotX = -ny * 0.12;
      };
      let leaveT = 0;
      const onLeave = (e: PointerEvent) => {
        window.clearTimeout(leaveT);
        // on a phone the finger lifts right away, so let the scatter linger
        if (e.pointerType === "touch") leaveT = window.setTimeout(() => uniforms.uMouse.value.set(9, 9, 0), 1400);
        else uniforms.uMouse.value.set(9, 9, 0);
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerdown", onMove);
      el.addEventListener("pointerleave", onLeave);

      let visible = true;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(el);

      const start = performance.now();
      let raf = 0;
      const loop = (now: number) => {
        raf = requestAnimationFrame(loop);
        if (!visible) return;
        const t = (now - start) / 1000;
        uniforms.uTime.value = t;
        const intro = Math.min(1, Math.max(0, (t - 0.3) / 2.6));
        const sect = el.closest("section") as HTMLElement | null;
        const scrolled = sect ? Math.min(1, Math.max(0, window.scrollY / (sect.offsetHeight * 0.8))) : 0;
        uniforms.uAssemble.value = intro * (1 - scrolled);
        points.rotation.y += (tRotY - points.rotation.y) * 0.05;
        points.rotation.x += (tRotX - points.rotation.x) * 0.05;
        renderer.render(scene, camera);
      };
      raf = requestAnimationFrame(loop);
      el.classList.add("is-live");

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerdown", onMove);
        window.clearTimeout(leaveT);
        el.removeEventListener("pointerleave", onLeave);
        geo.dispose();
        mat.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();

    return () => {
      disposed = true;
      cleanup();
    };
  }, [src]);

  return (
    <div ref={host} className="pp">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={src} alt={alt} className={`pp-fallback${fallback ? " show" : ""}`} />
    </div>
  );
}
