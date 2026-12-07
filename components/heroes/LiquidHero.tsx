"use client";

import { useEffect, useRef, useState } from "react";

/** SIGNATURE EFFECT: Liquid Distortion.
    Wedding photographs melt into one another through a flowing displacement
    every few seconds. The cursor leaves a ripple wake in the image, and
    scrolling the hero away melts the photo further as the next section rises. */
export default function LiquidHero({ images, alts, interval = 5200 }: { images: string[]; alts: string[]; interval?: number }) {
  const host = useRef<HTMLDivElement>(null);
  const [live, setLive] = useState(false);
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const el = host.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let disposed = false;
    let cleanup = () => {};

    (async () => {
      const THREE = await import("three");
      const test = document.createElement("canvas");
      if (!test.getContext("webgl2") && !test.getContext("webgl")) return;

      const loader = new THREE.TextureLoader();
      const texs = await Promise.all(
        images.map(
          (src) =>
            new Promise<import("three").Texture>((res, rej) =>
              loader.load(src, (t) => {
                t.colorSpace = THREE.SRGBColorSpace;
                t.minFilter = THREE.LinearFilter;
                t.generateMipmaps = false;
                res(t);
              }, undefined, rej)
            )
        )
      ).catch(() => null);
      if (!texs || disposed) return;

      const renderer = new THREE.WebGLRenderer({ antialias: false, alpha: false });
      renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
      el.appendChild(renderer.domElement);
      renderer.domElement.setAttribute("aria-hidden", "true");
      const scene = new THREE.Scene();
      const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

      const img = (t: import("three").Texture) => t.image as HTMLImageElement;
      const uniforms = {
        uA: { value: texs[0] },
        uB: { value: texs[1 % texs.length] },
        uAR: { value: new THREE.Vector2(1, 1) },
        uBR: { value: new THREE.Vector2(1, 1) },
        uRes: { value: new THREE.Vector2(1, 1) },
        uMix: { value: 0 },
        uTime: { value: 0 },
        uMouse: { value: new THREE.Vector2(0.5, 0.5) },
        uVel: { value: 0 },
        uScroll: { value: 0 },
      };
      const mat = new THREE.ShaderMaterial({
        uniforms,
        vertexShader: `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,
        fragmentShader: /* glsl */ `
          precision highp float;
          varying vec2 vUv;
          uniform sampler2D uA; uniform sampler2D uB;
          uniform vec2 uAR; uniform vec2 uBR; uniform vec2 uRes;
          uniform float uMix; uniform float uTime; uniform vec2 uMouse; uniform float uVel; uniform float uScroll;
          // cover-fit uv for an image of size ir into a viewport res
          vec2 cover(vec2 uv, vec2 ir){
            float rs = uRes.x / uRes.y, ri = ir.x / ir.y;
            vec2 s = rs > ri ? vec2(1., ri / rs) : vec2(rs / ri, 1.);
            return (uv - .5) * s + .5;
          }
          vec3 hash3(vec2 p){ return fract(sin(vec3(dot(p,vec2(127.1,311.7)),dot(p,vec2(269.5,183.3)),dot(p,vec2(419.2,371.9))))*43758.5453); }
          float noise(vec2 p){
            vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.-2.*f);
            float a = hash3(i).x, b = hash3(i+vec2(1,0)).x, c = hash3(i+vec2(0,1)).x, d = hash3(i+vec2(1,1)).x;
            return mix(mix(a,b,u.x), mix(c,d,u.x), u.y);
          }
          float fbm(vec2 p){ float v=0., a=.5; for(int i=0;i<4;i++){ v+=a*noise(p); p*=2.03; a*=.5; } return v; }
          void main(){
            vec2 uv = vUv;
            float aspect = uRes.x / uRes.y;
            // flowing field
            vec2 q = uv * vec2(aspect, 1.) * 2.2;
            float n = fbm(q + vec2(uTime*.06, -uTime*.04));
            vec2 flow = vec2(fbm(q + n + uTime*.05), fbm(q - n - uTime*.05)) - .5;
            // transition melt
            float m = smoothstep(0., 1., uMix);
            float wave = sin(m * 3.14159);
            // cursor ripple
            vec2 d = (uv - uMouse) * vec2(aspect, 1.);
            float dist = length(d);
            float ripple = sin(dist * 38. - uTime * 6.) * exp(-dist * 7.) * uVel;
            vec2 disp = flow * (wave * .38 + uScroll * .5 + .006) + normalize(d + 1e-4) * ripple * .025;
            // threshold sweep driven by noise, so the next photo floods in
            float mm = mix(-.25, 1.25, m);
            float edge = smoothstep(mm - .18, mm + .18, n * .6 + uv.y * .4);
            vec2 ua = cover(uv + disp, uAR);
            vec2 ub = cover(uv - disp * .7, uBR);
            vec3 ca = texture2D(uA, ua).rgb;
            vec3 cb = texture2D(uB, ub).rgb;
            vec3 col = mix(cb, ca, edge);
            // slight chromatic split on the melt
            float ab = (wave * .006 + uScroll * .01);
            col.r = mix(col.r, mix(texture2D(uB, ub + vec2(ab,0.)).r, texture2D(uA, ua + vec2(ab,0.)).r, edge), .6);
            gl_FragColor = vec4(col * (1. - uScroll * .35), 1.);
          }`,
      });
      scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat));

      const setAR = () => {
        uniforms.uAR.value.set(img(uniforms.uA.value).width, img(uniforms.uA.value).height);
        uniforms.uBR.value.set(img(uniforms.uB.value).width, img(uniforms.uB.value).height);
      };
      setAR();

      const fit = () => {
        const w = el.clientWidth,
          h = el.clientHeight;
        renderer.setSize(w, h, false);
        uniforms.uRes.value.set(w, h);
      };
      fit();
      const ro = new ResizeObserver(fit);
      ro.observe(el);

      let cur = 0;
      let mixT = -1; // -1 = idle
      let lastSwap = performance.now();
      let tMouse = new THREE.Vector2(0.5, 0.5);
      let vel = 0;
      const onMove = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const nx = (e.clientX - r.left) / r.width;
        const ny = 1 - (e.clientY - r.top) / r.height;
        vel = Math.min(1, vel + Math.hypot(nx - tMouse.x, ny - tMouse.y) * 6);
        tMouse = new THREE.Vector2(nx, ny);
      };
      el.addEventListener("pointermove", onMove);

      let visible = true;
      const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
      io.observe(el);

      const start = performance.now();
      let raf = 0;
      const loop = (now: number) => {
        raf = requestAnimationFrame(loop);
        if (!visible) return;
        uniforms.uTime.value = (now - start) / 1000;
        if (mixT < 0 && now - lastSwap > interval) mixT = 0;
        if (mixT >= 0) {
          mixT += 1 / 95;
          uniforms.uMix.value = Math.min(1, mixT);
          if (mixT >= 1) {
            cur = (cur + 1) % texs.length;
            uniforms.uA.value = texs[cur];
            uniforms.uB.value = texs[(cur + 1) % texs.length];
            uniforms.uMix.value = 0;
            setAR();
            mixT = -1;
            lastSwap = now;
            setIdx(cur);
          }
        }
        uniforms.uMouse.value.lerp(tMouse, 0.12);
        vel *= 0.95;
        uniforms.uVel.value = vel;
        const sect = el.closest("section") as HTMLElement | null;
        uniforms.uScroll.value = sect ? Math.min(1, Math.max(0, window.scrollY / sect.offsetHeight)) : 0;
        renderer.render(scene, camera);
      };
      raf = requestAnimationFrame(loop);
      setLive(true);

      cleanup = () => {
        cancelAnimationFrame(raf);
        ro.disconnect();
        io.disconnect();
        el.removeEventListener("pointermove", onMove);
        texs.forEach((t) => t.dispose());
        mat.dispose();
        renderer.dispose();
        renderer.domElement.remove();
      };
    })();
    return () => {
      disposed = true;
      cleanup();
    };
  }, [images, interval]);

  return (
    <div ref={host} className={`liquid${live ? " is-live" : ""}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={images[0]} alt={alts[0]} className="liquid-still" />
      <p className="liquid-cap hero-caption" aria-live="off">
        {alts[idx]}
      </p>
    </div>
  );
}
