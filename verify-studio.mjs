import { PerspectiveCamera, Vector3 } from "three";
import { assembly } from "./app/studio/scene.js";
import assert from "node:assert/strict";

// The default view (zoom = 1) must fit during resize, drag and disassembly.
// Test projected corners of every visible part, a superset of the mesh.
let frames = 0;
for (const air of [true, false]) {
  const model = assembly(air);
  const camera = new PerspectiveCamera(25, 1, 0.1, 80);
  const corner = new Vector3();
  for (const aspect of [0.46, 0.78, 1, 1.34, 2, 3.8]) {
    camera.aspect = aspect;
    camera.updateProjectionMatrix();
    for (const mode of ["whole", "split", "focus"]) {
      for (let part = 0; part < 5; part++) {
        for (let i = 0; i < 32; i++) {
          const yaw = (2 * Math.PI * i) / 32;
          const pitch = 1.25 * Math.sin(i * 0.72);
          const expanded = mode === "split" ? part / 4 : 0;
          model.update(camera, { part, mode, yaw, pitch, expanded });
          camera.updateMatrixWorld();
          model.root.updateMatrixWorld();
          const visible = model.groups.filter((g) => g.visible);
          assert.equal(visible.length, mode === "focus" ? 1 : 5);
          for (const g of visible) {
            const { min, max } = g.userData.bounds;
            for (let j = 0; j < 8; j++) {
              corner
                .set(
                  j & 1 ? min.x : max.x,
                  j & 2 ? min.y : max.y,
                  j & 4 ? min.z : max.z,
                )
                .applyMatrix4(g.matrixWorld)
                .project(camera);
              assert.ok(
                Math.max(Math.abs(corner.x), Math.abs(corner.y)) <= 0.901 &&
                  Math.abs(corner.z) < 1,
              );
            }
          }
          frames++;
        }
      }
    }
  }
  // Each focus view must hit the selected group, including cutaway layers.
  for (let part = 0; part < 5; part++) {
    camera.aspect = 1;
    camera.updateProjectionMatrix();
    model.update(camera, {
      part,
      mode: "focus",
      yaw: -0.31,
      pitch: 0.16,
      expanded: 0,
    });
    camera.updateMatrixWorld();
    model.root.updateMatrixWorld();
    assert.equal(model.pick(camera, { x: 0.99, y: 0.99 }), -1);
    let hit = -1;
    for (let i = 0; i < 9 && hit === -1; i++)
      hit = model.pick(camera, {
        x: ((i % 3) - 1) * 0.18,
        y: (Math.floor(i / 3) - 1) * 0.18,
      });
    assert.equal(hit, part);
  }
  model.dispose();
}
console.log("Verified " + frames + " camera positions for both devices.");
