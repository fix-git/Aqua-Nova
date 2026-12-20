import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import {
  mergeGeometries,
  mergeVertices,
} from "three/addons/utils/BufferGeometryUtils.js";

export const white = 0xf5f6f7,
  pearl = 0xd6dce1,
  steel = 0x9caab9,
  dark = 0x252a34,
  black = 0x0c121c,
  orange = 0xff7816,
  blue = 0x1870bd,
  copper = 0xcd713d,
  glass = 0x1497d8;

// Author in device coordinates. Bake rigid pieces of each material into
// one indexed mesh per independently movable part for mobile GPUs.
export function kit() {
  const root = new T.Group();
  const groups = Array.from({ length: 5 }, () => new T.Group());
  root.add(...groups);
  let index = 0,
    layer = "common";
  function surface(value) {
    layer = value;
  }
  const temporary = new T.MeshBasicMaterial();
  function part(i) {
    index = i;
  }
  function put(geometry, color, x, y, z) {
    const item = new T.Mesh(geometry, temporary);
    item.userData.layer = layer;
    item.position.set(x, y, z);
    item.userData.color = color;
    groups[index].add(item);
    return item;
  }
  function box(c, x, y, z, w, h, d, r = 0) {
    return put(
      r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d),
      c,
      x,
      y,
      z,
    );
  }
  function cylinder(
    c,
    x,
    y,
    z,
    r,
    len,
    axis = "y",
    sides = r < 0.035 ? 10 : r < 0.1 ? 18 : 48,
  ) {
    const m = put(new T.CylinderGeometry(r, r, len, sides), c, x, y, z);
    if (axis === "x") m.rotation.z = -Math.PI / 2;
    if (axis === "z") m.rotation.x = Math.PI / 2;
    return m;
  }
  function profile(c, x, y, z, points) {
    return put(
      new T.LatheGeometry(
        points.map((p) => new T.Vector2(...p)),
        56,
      ),
      c,
      x,
      y,
      z,
    );
  }
  function hose(c, r, points, steps = 24) {
    const path = new T.CatmullRomCurve3(points.map((p) => new T.Vector3(...p)));
    return put(new T.TubeGeometry(path, steps, r, 10), c, 0, 0, 0);
  }
  function screw(x, y, z, r = 0.036) {
    cylinder(steel, x, y, z, r, 0.016, "z");
    for (const a of [-0.6, 0.97])
      box(dark, x, y, z + 0.009, r * 1.35, r * 0.23, 0.004).rotation.z = a;
  }
  function logo(x, y, z, s) {
    // Front badge based on Logos/aqua_nova_transparent_dark_logo.svg.
    for (const outline of [
      [
        [0, 0],
        [0.03, 0.04],
        [0.97, 0.04],
        [1, 0],
        [1, -0.16],
        [0.85, -0.31],
        [0.82, -0.24],
        [0.89, -0.16],
        [0.11, -0.16],
        [0.15, -0.24],
        [0.83, -0.24],
        [0.85, -0.31],
        [0.12, -0.31],
        [0, -0.16],
      ],
      [
        [0.2, -0.37],
        [0.8, -0.37],
        [0.73, -0.44],
        [0.15, -0.44],
      ],
      [
        [0.29, -0.5],
        [0.67, -0.5],
        [0.61, -0.56],
        [0.24, -0.56],
      ],
    ]) {
      const shape = new T.Shape(
        outline.map(([a, b]) => new T.Vector2((a - 0.5) * s, (b + 0.26) * s)),
      );
      put(new T.ShapeGeometry(shape), dark, x, y, z);
    }
  }
  function finish() {
    for (const g of groups) {
      const chunks = new Map();
      for (const m of g.children) {
        const color = m.userData.layer + ":" + m.userData.color;
        if (!chunks.has(color)) chunks.set(color, []);
        m.updateMatrix();
        const geo = m.geometry;
        geo.deleteAttribute("uv");
        geo.applyMatrix4(m.matrix);
        chunks.get(color).push(geo.index ? geo : mergeVertices(geo));
      }
      g.clear();
      for (const [key, parts] of chunks) {
        const [section, value] = key.split(":");
        const color = Number(value);
        const polished = [steel, copper].includes(color);
        const geometry = mergeGeometries(parts);
        const material = new T.MeshStandardMaterial({
          color,
          roughness: polished ? 0.26 : 0.39,
          metalness: polished ? 0.56 : 0.04,
        });
        if (color === glass)
          Object.assign(material, {
            transparent: true,
            opacity: 0.38,
            depthWrite: false,
          });
        const m = new T.Mesh(geometry, material);
        m.userData.layer = section;
        g.add(m);
        parts.forEach((p) => p.dispose());
      }
      const bounds = new T.Box3().setFromObject(g);
      g.userData.bounds = bounds;
    }
    temporary.dispose();
    return { root, groups };
  }
  return { surface, part, box, cylinder, profile, hose, logo, screw, finish };
}
