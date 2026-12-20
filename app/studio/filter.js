import {
  kit,
  white,
  pearl,
  steel,
  dark,
  black,
  orange,
  blue,
  glass,
} from "./geometry.js";

export function filter() {
  const { surface, part, box, cylinder, profile, hose, screw, logo, finish } =
    kit();
  // Open annuli leave the interior visible when the cores slide out.
  function band(c, x, y, inner, r, h) {
    const t = h / 2;
    profile(c, x, y, 0, [
      [inner, -t],
      [r, -t],
      [r, t],
      [inner, t],
      [inner, -t],
    ]);
  }
  const xs = [-1.1, 0, 1.1];
  // Threaded, tapered sumps. The clear first stage exposes a pleated cartridge.
  part(0);
  for (const x of xs) {
    const clear = x > 0;
    const body = clear ? glass : white;
    const ring = clear ? 0x006999 : pearl;
    profile(body, x, 0, 0, [
      [0, -2.015],
      [0.3, -2.015],
      [0.35, -2.005],
      [0.397, -1.96],
      [0.416, -1.89],
      [0.445, -0.32],
      [0.45, -0.26],
      [0.49, -0.19],
      [0.49, -0.1],
      [0.455, -0.07],
      [0.455, 0.04],
      [0.397, 0.04],
      [0.395, -0.17],
      [0.37, -1.85],
      [0.33, -1.95],
      [0, -1.95],
    ]);
    for (const y of [-0.035, 0.001, 0.038])
      band(ring, x, y, 0.412, 0.465, 0.023);
    band(dark, x, -0.068, 0.438, 0.474, 0.032);
    band(ring, x, -0.126, 0.428, 0.5, 0.039);
    cylinder(clear ? 0x188cc8 : pearl, x, -1.998, 0, 0.346, 0.044);
    for (let j = 0; j < 12; j++) {
      const a = (j * Math.PI) / 6;
      const rib = box(
        clear ? 0x3394bf : white,
        x + 0.425 * Math.sin(a),
        -1.07,
        0.425 * Math.cos(a),
        0.045,
        1.58,
        0.037,
      );
      rib.rotation.set(0.018, a, 0, "YXZ");
    }
  }
  part(1);
  for (const [i, x] of xs.entries()) {
    const core = [0x444c57, 0x292f39, white][i];
    cylinder(core, x, -0.975, 0, 0.293, 1.78);
    const pleats = i === 2 ? 44 : 24;
    for (let j = 0; j < pleats; j++) {
      const a = (j * 2 * Math.PI) / pleats;
      box(
        i === 2 ? white : 0x626d77,
        x + 0.3 * Math.sin(a),
        -0.976,
        0.3 * Math.cos(a),
        i === 2 ? 0.017 : 0.023,
        1.72,
        0.05,
      ).rotation.y = a;
    }
    for (const end of [-1, 1]) {
      const y = -0.975 + end * 0.88;
      cylinder(pearl, x, y, 0, 0.343, 0.088);
      cylinder(
        [0x38a2c2, orange, blue][i],
        x,
        y - end * 0.052,
        0,
        0.344,
        0.031,
      );
      cylinder(dark, x, y + end * 0.05, 0, 0.127, 0.02);
      cylinder(black, x, y + end * 0.063, 0, 0.077, 0.014);
    }
  }
  // Metal bracket, three threaded caps, fittings and dial gauge.
  part(2);
  box(white, 0, 0.4, 0, 3.37, 0.19, 1.01, 0.04);
  box(white, 0, 0.71, -0.47, 3.37, 0.74, 0.07, 0.03);
  box(steel, 0, 0.334, 0.51, 3.24, 0.018, 0.01);
  box(dark, 0, 0.405, 0.51, 0.63, 0.123, 0.02, 0.009);
  box(orange, 0, 0.405, 0.523, 0.27, 0.019, 0.01);
  for (const x of xs) {
    cylinder(pearl, x, 0.009, 0, 0.51, 0.097);
    cylinder(white, x, 0.158, 0, 0.503, 0.296);
    cylinder(steel, x, 0.037, 0, 0.512, 0.018);
    for (let j = 0; j < 22; j++) {
      const a = (j * Math.PI) / 11;
      box(
        white,
        x + 0.501 * Math.sin(a),
        0.17,
        0.501 * Math.cos(a),
        0.055,
        0.217,
        0.035,
      ).rotation.y = a;
    }
    screw(x - 0.324, 0.41, 0.511);
    screw(x + 0.324, 0.41, 0.511);
  }
  for (const s of [-1, 1]) {
    cylinder(steel, s * 0.55, 0.18, 0, 0.091, 0.18, "x");
    cylinder(white, s * 1.635, 0.175, 0, 0.108, 0.216, "x", 6);
    cylinder(orange, s * 1.76, 0.175, 0, 0.084, 0.052, "x");
    for (const y of [0.68, 0.91])
      cylinder(dark, s * 1.53, y, -0.511, 0.058, 0.021, "z");
  }
  cylinder(steel, 0, 0.477, 0.591, 0.069, 0.31);
  cylinder(black, 0, 0.67, 0.614, 0.283, 0.138, "z");
  cylinder(steel, 0, 0.67, 0.701, 0.285, 0.068, "z");
  cylinder(white, 0, 0.67, 0.742, 0.246, 0.019, "z");
  for (let j = 0; j <= 32; j++) {
    const a = -2.3 + (j * 4.6) / 32;
    box(
      j > 25 ? 0xdd4222 : dark,
      0.209 * Math.sin(a),
      0.67 + 0.209 * Math.cos(a),
      0.756,
      0.009,
      j % 4 === 0 ? 0.049 : 0.021,
      0.006,
    ).rotation.z = -a;
  }
  box(0xe83e1f, 0.051, 0.723, 0.765, 0.015, 0.19, 0.008).rotation.z = -0.76;
  cylinder(black, 0, 0.67, 0.774, 0.025, 0.02, "z");
  // Membrane, clamps and product / concentrate outlet fittings.
  part(3);
  surface("outside");
  cylinder(white, 0, 0.895, 0, 0.384, 2.77, "x");
  logo(0, 1.014, 0.392, 0.25);
  surface("inside");
  // Stepped cutaway showing the wound membrane and perforated collection tube.
  for (const s of [-1, 1])
    cylinder(white, s * 1.16, 0.895, 0, 0.384, 0.45, "x");
  cylinder(white, 0, 0.895, 0, 0.083, 2.1, "x");
  for (let n = 0; n < 9; n++) {
    cylinder(0x20485c, 0.235 + n * 0.065, 0.895, 0.081, 0.013, 0.012, "z");
    cylinder(0x20485c, 0.235 + n * 0.065, 0.971, 0.022, 0.013, 0.015);
  }
  for (let n = 0; n < 12; n++) {
    const length = 0.53 + (12 - n) * 0.052;
    cylinder(
      [0x42a9b5, 0xf6f1dc, 0x337984][n % 3],
      -0.945 + length / 2,
      0.895,
      0,
      0.095 + n * 0.021,
      length,
      "x",
    );
  }
  surface("common");
  for (const s of [-1, 1]) {
    const end = s * 1.34;
    cylinder(pearl, end, 0.895, 0, 0.4, 0.15, "x");
    cylinder(white, end, 0.895, 0, 0.414, 0.092, "x");
    cylinder(steel, s * 0.86, 0.895, 0, 0.401, 0.136, "x");
    for (const d of [-1, 1])
      cylinder(0x515e69, s * 0.86 + d * 0.068, 0.895, 0, 0.402, 0.015, "x");
    box(pearl, 0.86 * s, 0.56, 0, 0.181, 0.17, 0.55, 0.033);
    cylinder(white, s * 1.47, 0.895, 0, 0.112, 0.22, "x", 6);
    cylinder(blue, s * 1.588, 0.895, 0, 0.082, 0.046, "x");
  }
  hose(white, 0.047, [
    [-1.59, 0.895, 0],
    [-1.82, 0.885, 0],
    [-1.93, 0.755, 0],
    [-1.93, 0.316, 0],
    [-1.87, 0.185, 0],
    [-1.76, 0.175, 0],
  ]);
  cylinder(steel, 1.47, 0.67, 0, 0.079, 0.17, "x");
  hose(0x3c4656, 0.045, [
    [1.54, 0.67, 0],
    [1.82, 0.69, -0.19],
    [1.95, 0.62, -0.48],
    [1.94, 0.26, -0.67],
    [1.79, -0.08, -0.72],
    [1.56, -0.18, -0.76],
  ]);
  // Inline carbon polishing filter, elbows and quick-connect tubing.
  part(4);
  surface("outside");
  cylinder(white, 0, 1.539, 0, 0.218, 2.174, "x");
  surface("inside");
  for (const s of [-1, 1]) {
    cylinder(white, s * 0.828, 1.539, 0, 0.218, 0.526, "x");
    cylinder(steel, s * 0.543, 1.539, 0, 0.184, 0.042, "x");
  }
  cylinder(black, 0, 1.539, 0, 0.154, 1.09, "x");
  for (let j = 0; j < 28; j++) {
    const angle = (j * Math.PI) / 14;
    box(
      j % 2 ? dark : 0x52565a,
      0,
      1.539 + 0.156 * Math.sin(angle),
      0.156 * Math.cos(angle),
      1.035,
      0.013,
      0.014,
    ).rotation.x = -angle;
  }
  surface("common");
  for (const s of [-1, 1]) {
    box(pearl, s * 0.68, 1.314, 0, 0.135, 0.18, 0.27, 0.018);
    cylinder(0x46525b, s * 0.68, 1.539, 0, 0.23, 0.112, "x");
    cylinder(pearl, s * 1.07, 1.539, 0, 0.232, 0.091, "x");
    cylinder(white, s * 1.165, 1.539, 0, 0.098, 0.157, "x", 6);
    cylinder(orange, s * 1.261, 1.539, 0, 0.073, 0.05, "x");
  }
  hose(blue, 0.047, [
    [1.27, 1.539, 0],
    [1.62, 1.538, 0],
    [1.768, 1.42, 0],
    [1.768, 1.045, 0],
    [1.71, 0.925, 0],
    [1.59, 0.895, 0],
  ]);
  hose(blue, 0.043, [
    [-1.27, 1.539, 0],
    [-1.56, 1.536, -0.01],
    [-1.69, 1.39, -0.08],
    [-1.68, 1.23, -0.346],
    [-1.61, 1.19, -0.7],
  ]);
  return finish();
}
