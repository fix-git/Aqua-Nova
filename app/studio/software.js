// Vertex lighting, perspective projection and depth buffering for devices
// without WebGL2. Use the same meshes, camera and user controls on both paths.
import { Vector3, Matrix3, Matrix4 } from "three";
export function softwareRenderer(canvas) {
  const ctx = canvas.getContext("2d");
  const buffers = new WeakMap();
  const position = new Vector3(),
    normal = new Vector3();
  const matrix = new Matrix4(),
    normalMatrix = new Matrix3();
  let pixels, depth, w, h, cameraZ;

  // All vertices are in front of this fixed camera. Reciprocal depth is
  // interpolated in screen space, together with the vertex lighting.
  function face(v, i, j, k, r, g, b, alpha) {
    const x = v[i],
      y = v[i + 1],
      ax = v[j] - x,
      ay = v[j + 1] - y,
      bx = v[k] - x,
      by = v[k + 1] - y;
    const det = ax * by - ay * bx;
    if (det >= -0.00001) return;
    const left = Math.max(0, Math.ceil(x + Math.min(0, ax, bx)));
    const right = Math.min(w - 1, Math.floor(x + Math.max(0, ax, bx)));
    const top = Math.max(0, Math.ceil(y + Math.min(0, ay, by)));
    const bottom = Math.min(h - 1, Math.floor(y + Math.max(0, ay, by)));
    const z = v[i + 2],
      zd = v[j + 2] - z,
      ze = v[k + 2] - z;
    const l = v[i + 3],
      ld = v[j + 3] - l,
      le = v[k + 3] - l;
    const data = pixels.data;
    for (let py = top; py <= bottom; py++) {
      let u = ((left - x) * by - (py - y) * bx) / det;
      let t = ((py - y) * ax - (left - x) * ay) / det;
      for (let px = left; px <= right; px++, u += by / det, t -= ay / det) {
        if (u < 0 || t < 0 || u + t > 1) continue;
        const at = py * w + px,
          d = z + u * zd + t * ze;
        if (depth[at] >= d) continue;
        depth[at] = d;
        const a = at * 4,
          s = l + u * ld + t * le;
        const f = data[a + 3] ? alpha : 1;
        data[a] = r * s * f + data[a] * (1 - f);
        data[a + 1] = g * s * f + data[a + 1] * (1 - f);
        data[a + 2] = b * s * f + data[a + 2] * (1 - f);
        data[a + 3] = 255;
      }
    }
  }
  function paint(obj) {
    const { geometry, material } = obj;
    const { position: p, normal: n } = geometry.attributes;
    if (!buffers.has(geometry))
      buffers.set(geometry, new Float32Array(p.count * 4));
    const v = buffers.get(geometry);
    normalMatrix.getNormalMatrix(obj.matrixWorld);
    for (let i = 0; i < p.count; i++) {
      position.fromBufferAttribute(p, i).applyMatrix4(obj.matrixWorld);
      const z = 1 / (cameraZ - position.z);
      position.applyMatrix4(matrix);
      normal.fromBufferAttribute(n, i).applyMatrix3(normalMatrix).normalize();
      const j = i * 4;
      v[j] = ((1 + position.x) * w) / 2;
      v[j + 1] = ((1 - position.y) * h) / 2;
      v[j + 2] = z;
      const { x: nx, y: ny, z: nz } = normal;
      v[j + 3] =
        0.54 +
        0.48 * Math.max(0, nx * 0.45 + ny * 0.72 + nz * 0.52) +
        0.24 * Math.max(0, -nx * 0.9 + ny * 0.35 + nz * 0.1) +
        0.26 * Math.pow(Math.max(0, nx * 0.26 + ny * 0.41 + nz * 0.87), 32);
    }
    const col = material.color.getHex(),
      heat = material.emissive.r * material.emissiveIntensity;
    const r = (col >> 16) + heat * 100,
      g = ((col >> 8) & 255) * (1 - heat),
      b = (col & 255) * (1 - 2.2 * heat);
    const idx = geometry.index?.array;
    for (let i = 0; i < (idx ? idx.length : p.count); i += 3) {
      face(
        v,
        4 * (idx ? idx[i] : i),
        4 * (idx ? idx[i + 1] : i + 1),
        4 * (idx ? idx[i + 2] : i + 2),
        r,
        g,
        b,
        material.opacity,
      );
    }
  }
  return {
    domElement: canvas,
    software: true,
    setSize(width, height) {
      const scale = Math.min(1.5, 850 / width);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      w = canvas.width = Math.round(width * scale);
      h = canvas.height = Math.round(height * scale);
      pixels = ctx.createImageData(w, h);
      depth = new Float32Array(w * h);
    },
    render(scene, camera) {
      if (!pixels) return;
      scene.updateMatrixWorld();
      camera.updateMatrixWorld();
      cameraZ = camera.position.z;
      pixels.data.fill(0);
      depth.fill(-Infinity);
      matrix.multiplyMatrices(
        camera.projectionMatrix,
        camera.matrixWorldInverse,
      );
      const transparent = [];
      scene.traverse((obj) => {
        if (!obj.isMesh) return;
        if (obj.material.transparent) transparent.push(obj);
        else paint(obj);
      });
      transparent.forEach(paint);
      ctx.putImageData(pixels, 0, 0);
    },
    dispose() {
      pixels = null;
      depth = null;
    },
  };
}
