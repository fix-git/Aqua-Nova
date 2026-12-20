import { softwareRenderer } from "./software.js";
import * as THREE from "three";
import { assembly } from "./scene.js";
export function mount(container, air, state, onDrag, fail, onPick) {
  const scene = new THREE.Scene();
  const model = assembly(air);
  const { root } = model;
  scene.add(root, new THREE.HemisphereLight(0xfffcf5, 0xb8c3d8, 1.36));
  const camera = new THREE.PerspectiveCamera(25, 1, 0.1, 80);
  camera.position.z = 9;
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("webgl2", { alpha: true, antialias: true });
  const renderer = context
    ? new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true })
    : softwareRenderer(canvas);
  if (context) renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  canvas.style.touchAction = "pan-y pinch-zoom";
  canvas.addEventListener("webglcontextlost", fail);
  container.appendChild(canvas);
  for (const [x, y, z, power, color] of [
    [4, 7, 5, 2.04, 0xfffcf5],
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
    camera.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    dirty = true;
  });
  resize.observe(container);
  const defaultYaw = air ? -0.39 : -0.31;
  let panX = 0,
    panY = 0,
    down = null,
    yaw = defaultYaw,
    pitch = 0.16,
    last = 0,
    expanded = 0,
    raf,
    phase = 0;
  let moving = true;
  const observer = new IntersectionObserver(([entry]) => {
    moving = entry.isIntersecting;
  });
  observer.observe(container);
  let dragging = false;
  canvas.onpointerdown = (e) => {
    if (!e.isPrimary || e.button !== 0) return;
    canvas.setPointerCapture(e.pointerId);
    dragging = false;
    down = [e.clientX, e.clientY];
  };
  canvas.onpointermove = (e) => {
    if (!down || !e.isPrimary) return;
    if (!dragging) {
      if (Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 7) return;
      dragging = true;
      onDrag();
    }
    if (state.current.zoom > 1) {
      panX += (e.clientX - down[0]) / container.clientWidth;
      panY += (e.clientY - down[1]) / container.clientHeight;
      down = [e.clientX, e.clientY];
      return;
    }
    yaw += (e.clientX - down[0]) * 0.012;
    pitch = THREE.MathUtils.clamp(
      pitch + (e.clientY - down[1]) * 0.01,
      -1.25,
      1.25,
    );
    down = [e.clientX, e.clientY];
  };
  canvas.onpointerup = (e) => {
    if (!down || !e.isPrimary) return;
    const tap =
      !dragging && Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 7;
    down = null;
    if (!tap || state.current.zoom > 1) return;
    const rect = canvas.getBoundingClientRect();
    const picked = model.pick(camera, {
      x: (2 * (e.clientX - rect.left)) / rect.width - 1,
      y: 1 - (2 * (e.clientY - rect.top)) / rect.height,
    });
    if (picked >= 0) onPick(picked);
  };
  canvas.onlostpointercapture = canvas.onpointercancel = (e) => {
    if (e.isPrimary) down = null;
  };
  let dirty = true,
    prev = "";
  function draw(now) {
    raf = requestAnimationFrame(draw);
    if (!moving || (renderer.software && now - last < 33)) return;
    const dt = Math.min(0.1, (now - last) / 1000);
    last = now;
    const { part, mode, angle, auto, reduce, zoom } = state.current;
    if (auto && !down) {
      phase += dt * 0.39;
      yaw += 0.52 * (Math.sin(phase) - Math.sin(phase - dt * 0.39));
    }
    const target = Number(mode === "split");
    expanded =
      reduce || mode === "focus"
        ? target
        : THREE.MathUtils.damp(expanded, target, 7, dt);
    if (Math.abs(expanded - target) < 0.001) expanded = target;
    const limit = (zoom - 1) / 2;
    panX = THREE.MathUtils.clamp(panX, -limit, limit);
    panY = THREE.MathUtils.clamp(panY, -limit, limit);
    const key = [
      zoom,
      panX,
      panY,
      mode,
      part,
      expanded,
      yaw,
      pitch,
      angle,
      camera.aspect,
      canvas.width,
    ].join(":");
    if (!dirty && prev === key) return;
    dirty = false;
    prev = key;
    model.update(camera, { part, mode, expanded, pitch, yaw: yaw + angle });
    if (zoom > 1) {
      // A sub-frustum gives true detail at native resolution without increasing canvas size.
      const w = container.clientWidth,
        h = container.clientHeight;
      camera.setViewOffset(
        w * zoom,
        h * zoom,
        (limit - panX) * w,
        (limit - panY) * h,
        w,
        h,
      );
    } else if (camera.view?.enabled) camera.clearViewOffset();
    renderer.render(scene, camera);
  }
  raf = requestAnimationFrame(draw);
  return {
    reset() {
      yaw = defaultYaw;
      pitch = 0.16;
      phase = 0;
      panX = panY = 0;
    },
    dispose() {
      resize.disconnect();
      observer.disconnect();
      cancelAnimationFrame(raf);
      canvas.removeEventListener("webglcontextlost", fail);
      model.dispose();
      renderer.dispose();
      canvas.remove();
    },
  };
}
