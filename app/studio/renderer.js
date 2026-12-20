import { softwareRenderer } from "./software";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

function device(air) {
  const root = new THREE.Group();
  const groups = [new THREE.Group(), new THREE.Group(), new THREE.Group()];
  root.add(...groups);
  const plastic = 0xf5f3ed,
    metal = 0xa7b0b9,
    orange = 0xf67b16,
    ink = 0x23252a;
  function mesh(i, geom, color, x, y, z) {
    const mat = new THREE.MeshStandardMaterial({
      color,
      roughness: 0.36,
      metalness: color === metal ? 0.55 : 0.06,
    });
    const obj = new THREE.Mesh(geom, mat);
    obj.position.set(x, y, z);
    groups[i].add(obj);
    return obj;
  }
  function box(i, color, x, y, z, w, h, d, r = 0.02) {
    return mesh(
      i,
      r
        ? new RoundedBoxGeometry(w, h, d, 3, r)
        : new THREE.BoxGeometry(w, h, d),
      color,
      x,
      y,
      z,
    );
  }
  function cylinder(i, color, x, y, z, r, h, horizontal = false) {
    const c = mesh(
      i,
      new THREE.CylinderGeometry(r, r, h, r < 0.03 ? 10 : 48),
      color,
      x,
      y,
      z,
    );
    if (horizontal) c.rotation.z = Math.PI / 2;
    return c;
  }
  if (air) {
    // Indoor unit, with separate cover, heat exchanger and blower.
    box(0, plastic, 0, 0.25, 0.5, 4.85, 1.08, 0.32, 0.15);
    box(0, metal, 0, -0.21, 0.645, 4.56, 0.026, 0.014, 0);
    box(0, orange, 1.84, 0.01, 0.666, 0.14, 0.045, 0.02);
    box(1, plastic, 0, 0.02, -0.46, 4.85, 1.48, 0.41, 0.13);
    box(1, ink, 0, 0.23, -0.1, 4.48, 0.91, 0.32);
    for (let j = 0; j < 68; j++)
      box(1, metal, j * 0.065 - 2.17, 0.23, 0.09, 0.028, 0.84, 0.18, 0);
    for (let side of [-1, 1]) {
      box(1, plastic, 2.31 * side, 0.02, -0.04, 0.23, 1.44, 0.72, 0.09);
      for (let n = 0; n < 4; n++)
        cylinder(
          1,
          0xb36a31,
          2.16 * side,
          n * 0.19 - 0.07,
          0.2,
          0.043,
          0.19,
          true,
        );
    }
    cylinder(2, ink, 0, -0.45, 0.04, 0.235, 4.3, true);
    for (let n = 0; n < 24; n++) {
      const a = (2 * Math.PI * n) / 24;
      box(
        2,
        0x44484a,
        0,
        -0.45 + 0.235 * Math.sin(a),
        0.04 + 0.235 * Math.cos(a),
        4.3,
        0.018,
        0.062,
        0,
      ).rotation.x = -a;
    }
    for (let n = -4; n <= 4; n++)
      box(2, ink, n * 0.48, -0.48, 0.33, 0.04, 0.32, 0.24, 0);
    box(2, plastic, 0, -0.71, 0.42, 4.58, 0.075, 0.53, 0.035).rotation.x = 0.31;
  } else {
    for (let x of [-1.03, 0, 1.03]) {
      const water = x > 0;
      const cover = cylinder(
        0,
        water ? 0x30a8da : plastic,
        x,
        -0.58,
        0,
        0.432,
        1.88,
      );
      if (water) {
        Object.assign(cover.material, {
          transparent: true,
          opacity: 0.48,
          depthWrite: false,
        });
        cylinder(0, plastic, x, -0.58, 0, 0.32, 1.85);
        for (let j = 0; j < 26; j++) {
          const a = (j * Math.PI) / 13;
          cylinder(
            0,
            0xbbd7df,
            x + 0.32 * Math.sin(a),
            -0.58,
            0.32 * Math.cos(a),
            0.014,
            1.79,
          );
        }
      }
      cylinder(0, water ? 0x117ca8 : plastic, x, -1.55, 0, 0.4, 0.11);
      cylinder(0, metal, x, 0.36, 0, 0.451, 0.055);
      cylinder(1, plastic, x, 0.52, 0, 0.48, 0.28);
      cylinder(1, orange, x, 0.62, 0, 0.485, 0.038);
      for (let n = 0; n < 18; n++) {
        let a = (n * Math.PI) / 9;
        box(
          1,
          plastic,
          x + 0.479 * Math.cos(a),
          0.5,
          0.479 * Math.sin(a),
          0.045,
          0.18,
          0.045,
          0,
        );
      }
    }
    box(1, plastic, 0, 0.785, 0, 3.17, 0.25, 0.93, 0.055);
    for (let x of [-1.34, 1.34])
      mesh(1, new THREE.SphereGeometry(0.055), metal, x, 0.79, 0.45);
    cylinder(2, plastic, 0, 1.29, 0, 0.33, 2.58, true);
    for (let side of [-1, 1]) {
      cylinder(2, metal, 0.82 * side, 1.29, 0, 0.345, 0.115, true);
      cylinder(2, plastic, 1.29 * side, 1.29, 0, 0.354, 0.17, true);
      cylinder(2, orange, 1.415 * side, 1.29, 0, 0.105, 0.1, true);
      const points = [
        [1.45, 1.29],
        [1.68, 1.29],
        [1.77, 1.14],
        [1.77, 0.69],
        [1.69, 0.55],
        [1.45, 0.55],
      ];
      const curve = new THREE.CatmullRomCurve3(
        points.map(([x, y]) => new THREE.Vector3(x * side, y, 0)),
      );
      mesh(2, new THREE.TubeGeometry(curve, 28, 0.057, 10), plastic, 0, 0, 0);
    }
  }
  return { root, groups };
}

export function mount(container, air, state, onDrag, fail) {
  const scene = new THREE.Scene();
  const { root, groups } = device(air);
  scene.add(root, new THREE.HemisphereLight(0xfffcf5, 0xb8c3d8, 1.75));
  const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 80);
  camera.position.z = 9;
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  const renderer = context
    ? new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true })
    : softwareRenderer(canvas);
  if (context) renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  canvas.style.touchAction = "none";
  canvas.addEventListener("webglcontextlost", fail);
  container.appendChild(canvas);
  for (const [x, y, z, power, color] of [
    [4, 7, 5, 2.3, 0xfffcf5],
    [-5, 2, 1, 1.35, 0xc3e6ff],
    [1, 1, -5, 2.1, 0xffaa66],
  ]) {
    const light = new THREE.DirectionalLight(color, power);
    light.position.set(x, y, z);
    scene.add(light);
  }
  const resize = new ResizeObserver(() => {
    const { clientWidth: w, clientHeight: h } = container;
    if (!w || !h) return;
    camera.aspect = w / h;
    camera.position.z = Math.max(
      air ? 8.5 : 8.8,
      (air ? 10.7 : 9.2) / camera.aspect,
    );
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  });
  resize.observe(container);
  let down = null,
    yaw = -0.48,
    pitch = 0.19,
    last = 0,
    expanded = 0,
    raf;
  const offsets = air
    ? [
        [0, 0.99, 0.96],
        [0, 0.18, -0.46],
        [0, -0.83, 0.08],
      ]
    : [
        [0, -0.52, 0],
        [0, 0.07, 0],
        [0, 0.59, 0],
      ];
  let moving = true;
  const observer = new IntersectionObserver(([entry]) => {
    moving = entry.isIntersecting;
  });
  observer.observe(container);
  canvas.onpointerdown = (e) => {
    canvas.setPointerCapture(e.pointerId);
    down = [e.clientX, e.clientY];
    onDrag();
  };
  canvas.onpointermove = (e) => {
    if (!down) return;
    yaw += (e.clientX - down[0]) * 0.012;
    pitch = THREE.MathUtils.clamp(
      pitch + (e.clientY - down[1]) * 0.01,
      -1.25,
      1.25,
    );
    down = [e.clientX, e.clientY];
  };
  canvas.onlostpointercapture = () => {
    down = null;
  };
  let dirty = true,
    prev = "";
  function draw(now) {
    raf = requestAnimationFrame(draw);
    if (!moving || (renderer.software && now - last < 33)) return;
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    const { part, split, angle, auto, reduce } = state.current;
    if (auto && !down) yaw += dt * 0.22;
    const k = Number(split);
    expanded = reduce ? k : THREE.MathUtils.damp(expanded, k, 7, dt);
    if (Math.abs(expanded - k) < 0.001) expanded = k;
    const key = [
      part,
      expanded,
      yaw,
      pitch,
      angle,
      camera.aspect,
      canvas.width,
    ].join(":");
    if (!dirty && prev === key) return;
    prev = key;
    dirty = false;
    root.rotation.set(pitch, yaw + angle, 0, "YXZ");
    root.scale.setScalar(1 - expanded * (air ? 0.13 : 0.16));
    groups.forEach((g, i) => {
      g.position.set(...offsets[i]).multiplyScalar(expanded);
      g.children.forEach((child) => {
        child.material.emissive.setHex(i === part ? 0xff6500 : 0);
        child.material.emissiveIntensity = 0.24 * expanded;
      });
    });
    renderer.render(scene, camera);
  }
  raf = requestAnimationFrame(draw);
  return {
    reset() {
      yaw = -0.48;
      pitch = 0.19;
    },
    dispose() {
      resize.disconnect();
      observer.disconnect();
      cancelAnimationFrame(raf);
      canvas.removeEventListener("webglcontextlost", fail);
      root.traverse((o) => {
        if (o.isMesh) {
          o.geometry.dispose();
          o.material.dispose();
        }
      });
      renderer.dispose();
      canvas.remove();
    },
  };
}
