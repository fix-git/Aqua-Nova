import { Vector3, Box3, MathUtils, Raycaster } from "three";
import { filter } from "./filter.js";
import { indoorUnit } from "./air.js";

// Fit the actual moving assembly, including protruding fittings and door
// angles, to the canvas. Never use CSS screen size or a fixed device ratio.
export function assembly(air) {
  const { root, groups } = air ? indoorUnit() : filter();
  const offsets = (
    air
      ? [
          [0, 2.38, 0.54],
          [0, 1.08, 0.22],
          [0, -0.39, 0],
          [0, -1.23, 0.22],
          [0, -1.88, 0.5],
        ]
      : [
          [0, -1.96, 0],
          [0, 0.24, 0],
          [0, 0.71, 0],
          [0, 1.12, 0],
          [0, 1.63, 0],
        ]
  ).map((v) => new Vector3(...v));
  const bounds = new Box3(),
    centre = new Vector3(),
    scratch = new Vector3();
  const corners = groups.map((g) => {
    const { min, max } = g.userData.bounds;
    return Array.from(
      { length: 8 },
      (_, n) =>
        new Vector3(
          n & 1 ? min.x : max.x,
          n & 2 ? min.y : max.y,
          n & 4 ? min.z : max.z,
        ),
    );
  });
  function update(camera, { part, mode, yaw, pitch, expanded }) {
    bounds.makeEmpty();
    for (const [i, g] of groups.entries()) {
      g.visible = mode !== "focus" || i === part;
      if (!g.visible) continue;
      g.position.copy(offsets[i]).multiplyScalar(expanded);
      for (const corner of corners[i])
        bounds.expandByPoint(scratch.copy(corner).add(g.position));
      for (const m of g.children) {
        m.visible =
          m.userData.layer === "common" ||
          m.userData.layer === (mode === "focus" ? "inside" : "outside");
        const selected = i === part && mode === "split";
        m.material.emissive.setHex(selected ? 0xff6500 : 0);
        m.material.emissiveIntensity = selected ? 0.17 * expanded : 0;
      }
    }
    bounds.getCenter(centre);
    root.rotation.set(pitch, yaw, 0, "YXZ");
    const tan = Math.tan(MathUtils.degToRad(camera.fov * 0.5));
    let distance = 2;
    for (const [i, g] of groups.entries()) {
      if (!g.visible) continue;
      g.position.sub(centre);
      for (const corner of corners[i]) {
        const { x, y, z } = scratch
          .copy(corner)
          .add(g.position)
          .applyQuaternion(root.quaternion);
        distance = Math.max(
          distance,
          z + Math.max(Math.abs(x) / camera.aspect, Math.abs(y)) / (tan * 0.9),
        );
      }
    }
    camera.position.z = distance;
  }
  // Only test the visible layer of each part. Raycaster also hits hidden meshes.
  const ray = new Raycaster();
  function pick(camera, point) {
    ray.setFromCamera(point, camera);
    const meshes = groups
      .filter((g) => g.visible)
      .flatMap((g) => g.children.filter((m) => m.visible));
    const hit = ray.intersectObjects(meshes, false)[0];
    return hit ? groups.indexOf(hit.object.parent) : -1;
  }
  function dispose() {
    root.traverse((o) => {
      if (o.isMesh) {
        o.geometry.dispose();
        o.material.dispose();
      }
    });
  }
  return { root, groups, update, pick, dispose };
}
