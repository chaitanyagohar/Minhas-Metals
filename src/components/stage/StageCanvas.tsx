'use client';
import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import gsap from 'gsap';
import { stage, type StageModel } from '@/lib/stage';

interface Part {
  kind: StageModel;
  root: THREE.Group;
  tilt: THREE.Group;
  spin: THREE.Group;
  mat: THREE.MeshStandardMaterial;
  lineMat: THREE.LineBasicMaterial;
  melt: THREE.Plane;
  heat: number;
  fill: number;
  axis: 'y' | 'z';
  rx: number;
  ry: number;
}

const POS: Record<string, { x: number; y: number; s: number }> = {
  about: { x: 0.1, y: 0, s: 0.9 },
  right: { x: 0.24, y: 0, s: 0.82 },
};
const POS_M: Record<string, { x: number; y: number; s: number }> = {
  about: { x: 0, y: 0, s: 0.7 },
  right: { x: 0, y: 0.24, s: 0.5 },
};

// Positions that follow an element on the page, so the part scrolls with its section
const ANCHORS: Record<string, string> = { hero: 'stage-anchor', cta: 'cta-anchor' };

const circle = (r: number, x = 0, y = 0) => {
  const p = new THREE.Path();
  p.absarc(x, y, r, 0, Math.PI * 2, true);
  return p;
};

function sprocketGeos(): THREE.BufferGeometry[] {
  const plate = new THREE.Shape();
  const N = 21, per = 32, total = N * per;
  for (let k = 0; k < total; k++) {
    const th = (k / total) * Math.PI * 2;
    const d = Math.abs((k % per) / per - 0.5) * 2;
    const r = 1.36 + 0.26 * Math.pow(Math.sin((d * Math.PI) / 2), 1.8);
    if (k === 0) plate.moveTo(Math.cos(th) * r, Math.sin(th) * r);
    else plate.lineTo(Math.cos(th) * r, Math.sin(th) * r);
  }
  plate.closePath();
  plate.holes.push(circle(0.5));
  for (let k = 0; k < 6; k++) {
    const a = (k / 6) * Math.PI * 2 + Math.PI / 6;
    plate.holes.push(circle(0.09, Math.cos(a) * 1.08, Math.sin(a) * 1.08));
  }
  const a = new THREE.ExtrudeGeometry(plate, { depth: 0.24, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.025, bevelSegments: 3, curveSegments: 40 });
  a.center();
  const hub = new THREE.Shape();
  hub.absarc(0, 0, 0.8, 0, Math.PI * 2, false);
  hub.holes.push(circle(0.5));
  const b = new THREE.ExtrudeGeometry(hub, { depth: 0.62, bevelEnabled: true, bevelThickness: 0.04, bevelSize: 0.04, bevelSegments: 4, curveSegments: 64 });
  b.center();
  return [a, b];
}

function flangeGeos(): THREE.BufferGeometry[] {
  const disc = new THREE.Shape();
  disc.absarc(0, 0, 1.6, 0, Math.PI * 2, false);
  disc.holes.push(circle(0.5));
  for (let k = 0; k < 8; k++) {
    const a = (k / 8) * Math.PI * 2 + Math.PI / 8;
    disc.holes.push(circle(0.11, Math.cos(a) * 1.22, Math.sin(a) * 1.22));
  }
  const a = new THREE.ExtrudeGeometry(disc, { depth: 0.3, bevelEnabled: true, bevelThickness: 0.035, bevelSize: 0.03, bevelSegments: 3, curveSegments: 72 });
  a.rotateX(-Math.PI / 2);
  a.translate(0, -0.6, 0);
  const prof = [[0.5, -0.3], [1.0, -0.3], [0.68, 0.3], [0.68, 0.6], [0.5, 0.6], [0.5, -0.3]].map((p) => new THREE.Vector2(p[0], p[1]));
  const b = new THREE.LatheGeometry(prof, 96);
  return [a, b];
}

function noiseTexture() {
  const s = 256;
  const c = document.createElement('canvas');
  c.width = s;
  c.height = s;
  const x = c.getContext('2d')!;
  const d = x.createImageData(s, s);
  for (let k = 0; k < s * s; k++) {
    const v = 165 + Math.random() * 70;
    d.data[k * 4] = v;
    d.data[k * 4 + 1] = v;
    d.data[k * 4 + 2] = v;
    d.data[k * 4 + 3] = 255;
  }
  x.putImageData(d, 0, 0);
  for (let k = 0; k < 90; k++) {
    x.fillStyle = Math.random() < 0.5 ? 'rgba(40,40,40,.07)' : 'rgba(255,255,255,.07)';
    x.beginPath();
    x.arc(Math.random() * s, Math.random() * s, 4 + Math.random() * 26, 0, Math.PI * 2);
    x.fill();
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = THREE.RepeatWrapping;
  t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(2, 2);
  return t;
}

export default function StageCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true });
    } catch {
      return;
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, window.innerWidth < 900 ? 1.25 : 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.localClippingEnabled = true;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 100);
    camera.position.z = 9;
    const pmrem = new THREE.PMREMGenerator(renderer);
    const env = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env;
    const rim = new THREE.DirectionalLight(0xffb27a, 1.5);
    rim.position.set(-4, -2, -3);
    const key = new THREE.DirectionalLight(0xffffff, 1.2);
    key.position.set(3, 5, 4);
    scene.add(rim, key);

    const noise = noiseTexture();
    const disposables: { dispose: () => void }[] = [noise, env, pmrem];
    const cutPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 99);
    const BASE = new THREE.Color(0x5f6266);
    const RAW = new THREE.Color(0x8a8985);
    const DARK = new THREE.Color(0x1c1c1c);

    const makePart = (kind: StageModel): Part => {
      const melt = new THREE.Plane(new THREE.Vector3(0, -1, 0), 99);
      const mat = new THREE.MeshStandardMaterial({
        color: BASE.clone(), metalness: 0.92, roughness: 0.55, roughnessMap: noise, bumpMap: noise, bumpScale: 1,
        emissive: 0xff4a0a, emissiveMap: noise, emissiveIntensity: 0, side: THREE.DoubleSide, clippingPlanes: [cutPlane, melt],
      });
      const lineMat = new THREE.LineBasicMaterial({ color: 0xf26b21, transparent: true, opacity: 0, clippingPlanes: [cutPlane, melt] });
      const root = new THREE.Group();
      const tilt = new THREE.Group();
      const spin = new THREE.Group();
      root.add(tilt);
      tilt.add(spin);
      root.visible = false;
      scene.add(root);
      (kind === 'sprocket' ? sprocketGeos() : flangeGeos()).forEach((g) => {
        const edges = new THREE.EdgesGeometry(g, 28);
        spin.add(new THREE.Mesh(g, mat), new THREE.LineSegments(edges, lineMat));
        disposables.push(g, edges);
      });
      disposables.push(mat, lineMat);
      return kind === 'sprocket'
        ? { kind, root, tilt, spin, mat, lineMat, melt, heat: 0, fill: 1, axis: 'z', rx: 0.35, ry: -0.5 }
        : { kind, root, tilt, spin, mat, lineMat, melt, heat: 0, fill: 1, axis: 'y', rx: 0.62, ry: 0.35 };
    };
    const parts: Record<StageModel, Part> = { sprocket: makePart('sprocket'), flange: makePart('flange') };

    const NS = 500;
    const sPos = new Float32Array(NS * 3).fill(-99);
    const sVel = new Float32Array(NS * 3);
    const sLife = new Float32Array(NS);
    const sGeo = new THREE.BufferGeometry();
    sGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
    const sMat = new THREE.PointsMaterial({ color: 0xffa44a, size: 0.05, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
    scene.add(new THREE.Points(sGeo, sMat));
    disposables.push(sGeo, sMat);

    let current: Part | null = null;
    let busy = false;
    let emitFor: Part | null = null;
    let lastMode = '';
    let tl: ReturnType<typeof gsap.timeline> | null = null;
    const box = new THREE.Box3();

    const applyFill = (m: Part) => {
      if (m.fill >= 0.999) {
        m.melt.constant = 99;
        return;
      }
      box.setFromObject(m.root);
      const h = box.max.y - box.min.y;
      m.melt.constant = box.min.y - 0.02 + m.fill * (h + 0.04);
    };

    const switchTo = (kind: StageModel) => {
      const next = parts[kind];
      if (next === current || busy) return;
      busy = true;
      const prev = current;
      tl = gsap.timeline();
      if (prev) {
        gsap.killTweensOf(prev);
        tl.to(prev, { heat: 1, duration: 0.35, ease: 'power1.in' })
          .add(() => { emitFor = prev; })
          .to(prev, { fill: 0, duration: 0.9, ease: 'power2.in' })
          .add(() => { prev.root.visible = false; prev.fill = 1; prev.heat = 0; });
      }
      tl.add(() => { current = next; next.fill = 0; next.heat = 1; next.root.visible = true; emitFor = next; })
        .to(next, { fill: 1, duration: 1.2, ease: 'power2.out' })
        .add(() => {
          emitFor = null;
          busy = false;
          if (stage.target.model !== next.kind) switchTo(stage.target.model);
        });
    };

    const pourAgain = () => {
      if (busy || !current) return;
      busy = true;
      const m = current;
      gsap.killTweensOf(m);
      tl = gsap.timeline();
      tl.add(() => { m.fill = 0; m.heat = 1; emitFor = m; })
        .to(m, { fill: 1, duration: 1.4, ease: 'power2.out' })
        .add(() => {
          emitFor = null;
          busy = false;
          if (stage.target.model !== m.kind) switchTo(stage.target.model);
        });
    };

    stage.onTarget = () => {
      if (!stage.ready) return;
      const mode = stage.target.mode;
      const wantPour = mode === 'pour' && lastMode !== 'pour';
      lastMode = mode;
      if (current && current.kind === stage.target.model) {
        if (wantPour) pourAgain();
      } else {
        switchTo(stage.target.model);
      }
    };
    if (stage.ready) stage.onTarget();

    let visH = 1, visW = 1;
    const resize = () => {
      renderer.setSize(window.innerWidth, window.innerHeight, false);
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      visH = 2 * Math.tan(THREE.MathUtils.degToRad(15)) * 9;
      visW = visH * camera.aspect;
    };
    resize();
    window.addEventListener('resize', resize);

    const cur = { x: 0, y: 0, s: 0, cut: 0, wire: 0, rough: 0 };
    const hud = document.getElementById('stage-hud');
    const v3 = new THREE.Vector3();
    const clock = new THREE.Clock();
    let drawn = true;

    const anchorPos = (id: string) => {
      const a = document.getElementById(id);
      if (!a) return null;
      const r = a.getBoundingClientRect();
      if (r.width === 0) return null;
      return {
        x: (r.left + r.width / 2) / window.innerWidth - 0.5,
        y: -((r.top + r.height / 2) / window.innerHeight - 0.5),
        s: (Math.min(r.width, r.height) / window.innerHeight / 0.62) * 1.08,
      };
    };

    renderer.setAnimationLoop(() => {
      const dt = Math.min(clock.getDelta(), 0.05);
      const t = stage.target;
      const anchorId = ANCHORS[t.pos];
      const k = 1 - Math.pow(anchorId ? 0.00002 : 0.002, dt);
      const map = window.innerWidth < 900 ? POS_M : POS;
      const pos = (anchorId ? anchorPos(anchorId) : map[t.pos]) ?? { x: cur.x, y: cur.y, s: 0 };
      cur.x += (pos.x - cur.x) * k;
      cur.y += (pos.y - cur.y) * k;
      cur.s += (pos.s - cur.s) * k;
      cur.cut += ((t.mode === 'cut' ? 1 : 0) - cur.cut) * k;
      cur.wire += ((t.mode === 'wire' ? 1 : 0) - cur.wire) * k;
      cur.rough += ((t.mode === 'rough' ? 1 : 0) - cur.rough) * k;
      const diam = cur.s * visH * 0.62;

      if (current) {
        const m = current;
        if (!busy) {
          const heatT = t.mode === 'hot' ? 1 : t.mode === 'warm' ? 0.45 : 0;
          m.heat += (heatT - m.heat) * k * 0.35;
        }
        m.root.position.set(cur.x * visW, cur.y * visH, 0);
        m.root.scale.setScalar(Math.max(diam, 0.0001) / 3.3);
        m.tilt.rotation.x = m.rx + stage.py * 0.3;
        m.tilt.rotation.y = m.ry + stage.px * 0.4;
        if (!reduce) m.spin.rotation[m.axis] += dt * 0.25 * (1 - cur.cut) * (m.axis === 'z' ? -1 : 1);
        m.mat.emissiveIntensity = m.heat * m.heat * 3.2;
        m.mat.roughness = Math.min(1, 0.55 + cur.rough * 0.4 + m.heat * 0.2);
        m.mat.color.copy(BASE).lerp(RAW, cur.rough * 0.6).lerp(DARK, cur.wire * 0.85);
        m.lineMat.opacity = cur.wire;
        applyFill(m);
        cutPlane.constant = m.root.position.x + (1 - cur.cut) * 8;
        if (hud) {
          v3.copy(m.root.position).project(camera);
          hud.style.transform = `translate(${((v3.x * 0.5 + 0.5) * window.innerWidth).toFixed(1)}px,${((-v3.y * 0.5 + 0.5) * window.innerHeight).toFixed(1)}px)`;
          hud.style.setProperty('--rad', `${((diam / 2 / visH) * window.innerHeight).toFixed(1)}px`);
        }
      }

      const lineY = emitFor && emitFor.melt.constant < 50 ? emitFor.melt.constant : null;
      let spawn = lineY !== null && !reduce ? 14 : 0;
      const rx = current ? current.root.position.x : 0;
      const rad = diam / 2;
      for (let i = 0; i < NS; i++) {
        const j = i * 3;
        if (sLife[i] > 0) {
          sLife[i] -= dt;
          sVel[j + 1] -= 4 * dt;
          sPos[j] += sVel[j] * dt;
          sPos[j + 1] += sVel[j + 1] * dt;
          sPos[j + 2] += sVel[j + 2] * dt;
          if (sLife[i] <= 0) sPos[j + 1] = -99;
        } else if (spawn > 0 && lineY !== null) {
          spawn--;
          sLife[i] = 0.5 + Math.random() * 0.7;
          sPos[j] = rx + (Math.random() * 2 - 1) * rad * 0.9;
          sPos[j + 1] = lineY;
          sPos[j + 2] = (Math.random() - 0.5) * rad * 0.6;
          sVel[j] = (Math.random() - 0.5) * 1.6;
          sVel[j + 1] = 0.8 + Math.random() * 2.4;
          sVel[j + 2] = (Math.random() - 0.5) * 1.6;
        }
      }
      sGeo.attributes.position.needsUpdate = true;

      if (cur.s < 0.005 && !busy && lineY === null) {
        if (drawn) {
          renderer.clear();
          drawn = false;
        }
        return;
      }
      drawn = true;
      renderer.render(scene, camera);
    });

    return () => {
      renderer.setAnimationLoop(null);
      window.removeEventListener('resize', resize);
      tl?.kill();
      Object.values(parts).forEach((p) => gsap.killTweensOf(p));
      stage.onTarget = null;
      disposables.forEach((d) => d.dispose());
      renderer.dispose();
    };
  }, []);

  return <canvas ref={ref} className="stage-canvas" aria-hidden="true" />;
}
