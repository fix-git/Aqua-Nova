import {
  kit,
  white,
  pearl,
  steel,
  dark,
  black,
  orange,
  copper,
} from "./geometry.js";

export function indoorUnit() {
  const { part, box, cylinder, hose, screw, logo, finish } = kit();
  // White fascia, shadow gap, metal trim, IR receiver and seven-segment display.
  part(0);
  box(pearl, 0, 0.252, 0.498, 5.24, 1.214, 0.274, 0.129);
  box(steel, 0, 0.263, 0.567, 5.18, 1.16, 0.22, 0.102);
  box(white, 0, 0.285, 0.62, 5.155, 1.12, 0.194, 0.097);
  box(0xc0c7ce, 0, -0.256, 0.676, 4.92, 0.013, 0.028);
  logo(0, 0.238, 0.722, 0.296);
  box(0x3c4651, 1.895, 0.102, 0.724, 0.568, 0.349, 0.036, 0.017);
  const segments = [
    [0, 0.102, 0],
    [0.055, 0.052, 1],
    [0.055, -0.052, 1],
    [0, -0.102, 0],
    [-0.055, -0.052, 1],
    [-0.055, 0.052, 1],
    [0, 0, 0],
  ];
  for (const [x, active] of [
    [1.77, [0, 1, 6, 4, 3]],
    [1.932, [1, 5, 6, 2]],
  ]) {
    for (const n of active) {
      const [dx, dy, v] = segments[n];
      box(
        0xadf2ff,
        x + dx,
        0.105 + dy,
        0.744,
        v ? 0.017 : 0.102,
        v ? 0.088 : 0.017,
        0.006,
      );
    }
  }
  cylinder(white, 2.079, 0.189, 0.744, 0.026, 0.008, "z");
  cylinder(dark, 2.079, 0.189, 0.751, 0.014, 0.008, "z");
  cylinder(orange, 2.083, 0.022, 0.746, 0.019, 0.012, "z");
  // Removable twin dust screens and fine lattice.
  part(1);
  for (const x of [-1.21, 0.871]) {
    box(0x47535b, x, 0.311, 0.319, 2, 1.012, 0.042, 0.016);
    for (let j = -20; j <= 20; j++)
      box(0x768794, x + 0.048 * j, 0.31, 0.348, 0.009, 0.97, 0.011);
    for (let j = -9; j <= 9; j++)
      box(0x8e9ba5, x, 0.31 + j * 0.051, 0.347, 1.98, 0.009, 0.011);
    for (let j = -2; j <= 2; j++)
      box(pearl, x + 0.49 * j, 0.31, 0.36, 0.039, 1.01, 0.026);
    for (const y of [-0.187, 0.31, 0.804])
      box(pearl, x, y, 0.361, 2.006, 0.037, 0.026);
    box(white, x, -0.179, 0.388, 0.3, 0.091, 0.063, 0.021);
  }
  // Rear housing and heat exchanger. Copper returns connect alternate ends.
  part(2);
  box(white, 0, 0.012, -0.523, 5.29, 1.65, 0.35, 0.137);
  box(0x263645, -0.172, 0.28, -0.117, 4.014, 1.01, 0.444);
  for (let j = 0; j < 93; j++)
    box(0x78a4b9, -2.14 + j * 0.043, 0.28, 0.041, 0.018, 0.991, 0.296);
  for (let j = 0; j < 8; j++) {
    const y = -0.128 + j * 0.116;
    cylinder(copper, -0.162, y, 0.087, 0.039, 4.2, "x", 12);
    if (j === 7) break;
    const side = j % 2 === 0 ? 1 : -1;
    const x = -0.162 + side * 2.091;
    hose(
      copper,
      0.038,
      [
        [x, y, 0.087],
        [x + side * 0.111, y, 0.087],
        [x + side * 0.158, y + 0.058, 0.087],
        [x + side * 0.111, y + 0.116, 0.087],
        [x, y + 0.116, 0.087],
      ],
      12,
    );
  }
  for (const s of [-1, 1]) {
    box(white, 2.538 * s, 0.004, -0.026, 0.218, 1.62, 1.11, 0.102);
    for (const y of [-0.56, 0.54]) screw(2.538 * s, y, 0.534, 0.03);
    box(pearl, s * 1.697, 0.036, -0.696, 0.211, 1.26, 0.092, 0.03);
    for (const y of [0.5, -0.5])
      cylinder(dark, s * 1.697, y, -0.747, 0.046, 0.023, "z");
  }
  box(black, 0, 0.81, -0.033, 4.821, 0.045, 0.67);
  for (let j = -23; j <= 23; j++)
    box(pearl, j * 0.102, 0.839, -0.033, 0.026, 0.031, 0.66);
  for (let j = -2; j <= 2; j++)
    box(white, 0, 0.844, -0.032 + j * 0.156, 4.844, 0.024, 0.021);
  box(0x205d54, 2.225, 0.323, 0.078, 0.358, 0.88, 0.081, 0.015);
  for (let j = 0; j < 6; j++) {
    box(
      j % 2 ? dark : pearl,
      2.228,
      0.655 - j * 0.131,
      0.155,
      0.209,
      0.073,
      0.113,
    );
    for (const s of [-1, 1])
      box(steel, 2.227 + s * 0.12, 0.653 - j * 0.131, 0.14, 0.031, 0.017, 0.03);
  }
  for (const [j, c] of [0xe85129, 0x296db4, 0xf5c11e].entries()) {
    const x = 2.141 + j * 0.074;
    hose(
      c,
      0.015,
      [
        [x, -0.025, 0.155],
        [x, -0.101, 0.206],
        [x + 0.05, -0.227, 0.202],
        [x + 0.04, -0.339, 0.111],
      ],
      10,
    );
  }
  // Cross-flow blower wheel with end rings, radial blades, motor and shaft.
  part(3);
  const cy = -0.483;
  cylinder(steel, -0.14, cy, 0, 0.051, 4.575, "x");
  for (let j = 0; j < 8; j++)
    cylinder(0x363e46, -2.33 + j * 0.62, cy, 0, 0.259, 0.031, "x");
  for (let j = 0; j < 31; j++) {
    const a = (2 * Math.PI * j) / 31;
    box(
      0x293443,
      -0.16,
      cy + 0.213 * Math.sin(a),
      0.213 * Math.cos(a),
      4.32,
      0.014,
      0.079,
    ).rotation.x = 0.29 - a;
  }
  cylinder(steel, 2.225, cy, 0, 0.235, 0.351, "x");
  for (let j = 0; j < 5; j++)
    cylinder(copper, 2.131 + j * 0.041, cy, 0, 0.238, 0.019, "x");
  for (const x of [2.032, 2.399, -2.37])
    cylinder(black, x, cy, 0, 0.191, 0.041, "x");
  // Dark air outlet, direction fins, actuator and hinged swing vane.
  part(4);
  box(pearl, 0, -0.779, 0.016, 5.106, 0.151, 0.992, 0.073);
  box(black, 0, -0.493, 0.281, 4.879, 0.342, 0.071, 0.032);
  for (let i = -9; i <= 9; i++)
    box(0x363e46, i * 0.248, -0.504, 0.409, 0.023, 0.276, 0.243).rotation.y =
      -0.31;
  box(0x626e76, 0, -0.537, 0.53, 4.692, 0.017, 0.083);
  for (const s of [-1, 1]) {
    box(white, s * 2.411, -0.5, 0.424, 0.134, 0.483, 0.362, 0.057);
    cylinder(steel, s * 2.314, -0.685, 0.559, 0.065, 0.187, "x");
  }
  box(white, 0, -0.726, 0.571, 4.607, 0.084, 0.432, 0.04).rotation.x = 0.29;
  box(steel, 0, -0.781, 0.758, 4.505, 0.031, 0.028).rotation.x = 0.29;
  return finish();
}
