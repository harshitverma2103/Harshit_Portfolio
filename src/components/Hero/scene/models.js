// Repro, the bugs and the workstation, modelled in code.
import * as T from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
export { T };
export const C = {
  cream: "#FFF3DE",
  white: "#FFFFFF",
  cobalt: "#1F45E8",
  orange: "#FF6F1F",
  yellow: "#FFC93C",
  lav: "#B49BFF",
  ink: "#1E1C28",
  red: "#FF5A4D",
  blue2: "#6E8BFF",
  glass: "#CFE0FF",
};
const cache = {};
export const mat = (c, o = {}) => {
  const k = c + JSON.stringify(o);
  return (
    cache[k] ||
    (cache[k] = new T.MeshPhysicalMaterial({
      color: c,
      roughness: 0.42,
      clearcoat: 0.35,
      clearcoatRoughness: 0.35,
      ...o,
    }))
  );
};
const glow = (c) => mat(c, { emissive: c, emissiveIntensity: 0.95, roughness: 0.5 });
export const mesh = (g, m, p = [0, 0, 0], r = [0, 0, 0], s = 1) => {
  const o = new T.Mesh(g, m);
  o.position.set(...p);
  o.rotation.set(...r);
  Array.isArray(s) ? o.scale.set(...s) : o.scale.setScalar(s);
  o.castShadow = o.receiveShadow = true;
  return o;
};
export const box = (w, h, d, r, c, p, rot) =>
  mesh(
    new RoundedBoxGeometry(w, h, d, 6, Math.min(r, w / 2, h / 2, d / 2) * 0.999),
    typeof c == "string" ? mat(c) : c,
    p,
    rot,
  );
export const ball = (r, c, p, s) =>
  mesh(new T.SphereGeometry(r, 40, 28), typeof c == "string" ? mat(c) : c, p, [0, 0, 0], s);
export const tube = (pts, r, c) =>
  mesh(
    new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))), 36, r, 16),
    typeof c == "string" ? mat(c) : c,
  );
export const cyl = (a, b, h, c, p, r) =>
  mesh(new T.CylinderGeometry(a, b, h, 48), typeof c == "string" ? mat(c) : c, p, r);
const grp = (...k) => {
  const g = new T.Group();
  g.add(...k.filter(Boolean));
  return g;
};
const rr = (w, h, r) => {
  const s = new T.Shape(),
    x = -w / 2,
    y = -h / 2;
  s.moveTo(x + r, y);
  s.lineTo(x + w - r, y);
  s.absarc(x + w - r, y + r, r, -Math.PI / 2, 0);
  s.lineTo(x + w, y + h - r);
  s.absarc(x + w - r, y + h - r, r, 0, Math.PI / 2);
  s.lineTo(x + r, y + h);
  s.absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI);
  s.lineTo(x, y + r);
  s.absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5);
  const q = s.getPoints(16).filter((p, i, a) => !i || p.distanceTo(a[i - 1]) > 1e-4);
  if (q[0].distanceTo(q[q.length - 1]) < 1e-4) q.pop();
  return new T.Shape(q);
};
const slab = (w, h, r, d, b, c, p) =>
  mesh(
    new T.ExtrudeGeometry(rr(w, h, r), {
      depth: d,
      bevelSize: b,
      bevelThickness: b,
      bevelSegments: 8,
      curveSegments: 24,
    }),
    typeof c == "string" ? mat(c) : c,
    p,
  );
export function lens() {
  return grp(
    mesh(new T.TorusGeometry(0.5, 0.095, 20, 64), mat(C.orange)),
    mesh(
      new T.CylinderGeometry(0.47, 0.47, 0.04, 48),
      new T.MeshPhysicalMaterial({
        color: C.glass,
        transparent: true,
        opacity: 0.35,
        roughness: 0.05,
        clearcoat: 1,
      }),
      [0, 0, 0],
      [Math.PI / 2, 0, 0],
    ),
    cyl(0.075, 0.075, 0.22, C.yellow, [0, -0.66, 0]),
    cyl(0.105, 0.12, 0.6, C.cobalt, [0, -1.02, 0]),
  );
}
const EY = {
  idle: (g) =>
    [-0.4, 0.4].forEach((x) =>
      g.add(
        mesh(
          new T.CapsuleGeometry(0.105, 0.2, 8, 20),
          glow("#FFD75E"),
          [x, 0, 0],
          [0, 0, 0],
          [1, 1, 0.4],
        ),
      ),
    ),
  pass: (g) =>
    [-0.4, 0.4].forEach((x) =>
      g.add(mesh(new T.TorusGeometry(0.17, 0.06, 12, 30, Math.PI), glow("#FFD75E"), [x, -0.08, 0])),
    ),
  curious: (g) => {
    g.add(
      ball(0.2, glow("#FFD75E"), [-0.4, 0, 0], [1, 1, 0.3]),
      mesh(
        new T.CapsuleGeometry(0.06, 0.18, 8, 16),
        glow("#FFD75E"),
        [0.4, -0.02, 0],
        [0, 0, 1.57],
      ),
    );
  },
  focus: (g) =>
    [-0.4, 0.4].forEach((x, i) =>
      g.add(
        mesh(
          new T.CapsuleGeometry(0.07, 0.22, 8, 16),
          glow("#FFD75E"),
          [x, 0, 0],
          [0, 0, 1.57 + (i ? 0.18 : -0.18)],
        ),
      ),
    ),
  fail: (g) =>
    [-0.4, 0.4].forEach((x) =>
      [0.78, -0.78].forEach((r) =>
        g.add(
          mesh(new T.CapsuleGeometry(0.05, 0.28, 8, 16), glow("#FF8A3D"), [x, 0, 0], [0, 0, r]),
        ),
      ),
    ),
};
export function setEyes(rep, m) {
  const e = rep.userData.eyes;
  e.clear();
  EY[m](e);
}
// arm: list of points from shoulder to hand
export function makeRepro({
  eyes = "idle",
  R = [
    [0.62, 1.75, 0],
    [1.05, 1.5, 0.25],
    [1.2, 1.75, 0.6],
  ],
  L = [
    [-0.62, 1.75, 0],
    [-1, 1.35, 0.1],
    [-0.95, 0.95, 0.3],
  ],
  hold = "lens",
  holdRot = [0, 0, -0.25],
  tilt = [0, 0, 0],
} = {}) {
  const g = new T.Group(),
    head = new T.Group(),
    e = new T.Group();
  // legs and boots
  [-0.33, 0.33].forEach((x) =>
    g.add(
      cyl(0.2, 0.22, 0.6, C.cobalt, [x, 0.42, 0]),
      box(0.5, 0.36, 0.74, 0.18, C.orange, [x, 0.17, 0.1]),
    ),
  );
  // jumpsuit and open coat
  const prof = [
    [0.02, 0.5],
    [0.66, 0.52],
    [0.68, 0.8],
    [0.6, 1.3],
    [0.5, 1.75],
    [0.34, 2],
    [0.02, 2.04],
  ].map((p) => new T.Vector2(...p));
  g.add(
    mesh(
      new T.LatheGeometry(new T.SplineCurve(prof).getPoints(40), 56),
      mat(C.cobalt),
      [0, 0, 0],
      [0, 0, 0],
      [1, 1, 0.86],
    ),
  );
  const cp = [
      [0.86, 0.42],
      [0.9, 0.46],
      [0.82, 0.9],
      [0.7, 1.4],
      [0.58, 1.8],
      [0.36, 2.06],
    ],
    inn = cp.map(([r, y]) => [r - 0.07, y]).reverse();
  const coat = new T.LatheGeometry(
    [
      ...new T.SplineCurve(cp.map((p) => new T.Vector2(...p))).getPoints(36),
      ...new T.SplineCurve(inn.map((p) => new T.Vector2(...p))).getPoints(36),
    ],
    72,
    0.42,
    Math.PI * 2 - 0.84,
  );
  g.add(mesh(coat, mat(C.white, { side: T.DoubleSide }), [0, 0, 0], [0, 0, 0], [1, 1, 0.9]));
  [-1, 1].forEach((s) => {
    const pts = [
      [s * 0.2, 2.02, 0.3],
      [s * 0.25, 1.8, 0.47],
      [s * 0.31, 1.4, 0.6],
      [s * 0.36, 0.9, 0.71],
      [s * 0.37, 0.46, 0.76],
    ];
    g.add(tube(pts, 0.055, C.white));
  });
  [1.55, 1.25, 0.95].forEach((y) =>
    g.add(ball(0.05, C.yellow, [0, y, 0.5 + (1.55 - y) * 0.13], [1, 1, 0.5])),
  );
  g.add(
    box(0.3, 0.36, 0.07, 0.035, C.yellow, [0.56, 1.2, 0.56], [-0.1, 0.66, 0]),
    tube(
      [
        [0.5, 1.2, 0.65],
        [0.55, 1.14, 0.63],
        [0.63, 1.27, 0.56],
      ],
      0.022,
      C.ink,
    ),
  );
  // arms
  for (const pts of [L, R]) {
    g.add(tube(pts, 0.205, C.white), ball(0.205, C.white, pts[0]));
    const h = pts[pts.length - 1],
      q = pts[pts.length - 2],
      d = new T.Vector3(...h).sub(new T.Vector3(...q)).normalize();
    const cuff = mesh(new T.TorusGeometry(0.17, 0.075, 14, 32), mat(C.lav), h);
    cuff.quaternion.setFromUnitVectors(new T.Vector3(0, 0, 1), d);
    const hp = new T.Vector3(...h).addScaledVector(d, 0.2);
    g.add(
      cuff,
      ball(0.25, C.orange, hp.toArray()),
      ball(
        0.1,
        C.orange,
        hp
          .clone()
          .add(new T.Vector3(pts === R ? -0.2 : 0.2, 0.12, 0.08))
          .toArray(),
      ),
    );
    if (pts === R && hold) {
      const o = lens();
      const w = new T.Group();
      w.add(o);
      o.position.y = 1.02;
      w.position.copy(hp).add(new T.Vector3(0, 0, 0.12));
      w.rotation.set(...holdRot);
      g.add(w);
      g.userData.held = w;
    }
  }
  // head
  head.add(box(2.35, 1.95, 1.9, 0.86, C.white));
  head.add(
    slab(1.32, 0.62, 0.31, 0.2, 0.2, C.lav, [0, -0.02, 0.62]),
    slab(
      1.3,
      0.6,
      0.3,
      0.2,
      0.13,
      mat("#17151F", { roughness: 0.12, clearcoat: 1, clearcoatRoughness: 0.04 }),
      [0, -0.02, 0.76],
    ),
  );
  [-1, 1].forEach((s) =>
    head.add(
      cyl(0.42, 0.42, 0.26, C.orange, [s * 1.2, -0.02, 0], [0, 0, Math.PI / 2]),
      mesh(
        new T.TorusGeometry(0.36, 0.07, 14, 40),
        mat(C.yellow),
        [s * 1.33, -0.02, 0],
        [0, Math.PI / 2, 0],
      ),
    ),
  );
  const ant = new T.Group();
  ant.add(cyl(0.045, 0.06, 0.36, C.ink, [0, 1.08, 0]), ball(0.15, C.orange, [0, 1.36, 0]));
  head.add(ant);
  e.position.set(0, -0.02, 1.1);
  head.add(e);
  head.position.y = 2.85;
  head.rotation.set(...tilt);
  g.add(head);
  g.userData = { ...g.userData, head, eyes: e, ant };
  EY[eyes](e);
  return g;
}
const BC = { null: C.orange, flaky: C.lav, edge: C.yellow, race: C.red, regress: C.blue2 };
export function makeBug(id = "null") {
  const g = new T.Group(),
    c = BC[id],
    f = id == "flaky";
  g.add(
    ball(0.62, c, [0, 0, -0.12], [f ? 0.72 : 1, 0.74, id == "regress" ? 1.35 : 1.12]),
    ball(0.4, C.ink, [0, 0.04, 0.66], [1.1, 0.95, 0.9]),
  );
  if (id == "regress")
    [-0.55, -0.2, 0.14].forEach((z) =>
      g.add(
        mesh(
          new T.TorusGeometry(0.6, 0.05, 12, 48),
          mat(C.cobalt),
          [0, 0, z - 0.1],
          [0, 0, 0],
          [0.99, 0.75, 1].map((v) => v * (z == -0.55 ? 0.86 : 1)),
        ),
      ),
    );
  else if (!f)
    g.add(
      mesh(
        new T.TorusGeometry(0.625, 0.022, 8, 60),
        mat(C.ink),
        [0, 0, -0.12],
        [0, Math.PI / 2, 0],
        [1.12, 0.745, 1],
      ),
    );
  if (id == "edge")
    [
      [0.3, 0.35, 0.1],
      [-0.3, 0.35, 0.1],
      [0.36, 0.27, -0.38],
      [-0.36, 0.27, -0.38],
    ].forEach((p) => g.add(ball(0.12, C.ink, p, [1, 0.6, 1])));
  if (id == "null")
    [
      [0.3, 0.36, -0.12],
      [-0.3, 0.36, -0.12],
    ].forEach((p) =>
      g.add(mesh(new T.TorusGeometry(0.12, 0.035, 10, 28), mat(C.white), p, [-1.2, p[0] * 1.6, 0])),
    );
  if (id == "race")
    [-0.24, 0.24].forEach((x) =>
      g.add(
        tube(
          [
            [x * 1.1, 0.33, 0.36],
            [x * 1.3, 0.44, -0.1],
            [x * 1.1, 0.3, -0.58],
          ],
          0.035,
          C.white,
        ),
      ),
    );
  if (f)
    [-1, 1].forEach((s) =>
      g.add(
        mesh(
          new T.SphereGeometry(0.5, 32, 20),
          mat("#ffffff", { transparent: true, opacity: 0.78 }),
          [s * 0.55, 0.42, -0.3],
          [0.15, s * -0.5, s * 0.45],
          [1.05, 0.1, 0.62],
        ),
      ),
    );
  [-1, 1].forEach((s) => {
    g.add(
      ball(0.17, C.white, [s * 0.2, 0.2, 0.93]),
      ball(0.085, C.ink, [s * 0.19, 0.22, 1.07]),
      tube(
        [
          [s * 0.14, 0.36, 0.7],
          [s * 0.22, 0.66, 0.8],
          [s * 0.4, 0.74, 0.95],
        ],
        0.03,
        C.ink,
      ),
      ball(0.065, c, [s * 0.4, 0.74, 0.95]),
    );
    [0.32, -0.08, -0.48].forEach((z) =>
      g.add(
        tube(
          [
            [s * 0.42, -0.12, z],
            [s * 0.8, 0.06, z * 1.15],
            [s * 0.98, -0.42, z * 1.3],
          ],
          0.05,
          C.ink,
        ),
      ),
    );
  });
  return g;
}
export function screen(draw, w = 640, h = 400) {
  const c = document.createElement("canvas");
  c.width = w;
  c.height = h;
  draw(c.getContext("2d"), w, h);
  const t = new T.CanvasTexture(c);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8;
  return t;
}
export function monitor(w, h, tex, c = C.white) {
  const g = grp(
    box(w, h, 0.16, 0.08, c),
    mesh(
      new T.PlaneGeometry(w - 0.18, h - 0.18),
      new T.MeshBasicMaterial({ map: tex, toneMapped: false }),
      [0, 0, 0.084],
    ),
    cyl(0.08, 0.08, 0.6, C.ink, [0, -h / 2 - 0.22, -0.05]),
    cyl(0.42, 0.46, 0.07, C.ink, [0, -h / 2 - 0.5, 0]),
  );
  return g;
}
export const codeTex = () =>
  screen((x, w, h) => {
    x.fillStyle = "#17151F";
    x.fillRect(0, 0, w, h);
    x.lineCap = "round";
    x.lineWidth = 16;
    [
      ["#C3AEFF", 60, 250],
      ["#FFD75E", 110, 420],
      ["#6E8BFF", 110, 340],
      ["#FF8A3D", 160, 500],
      ["#C3AEFF", 160, 390],
      ["#6E8BFF", 110, 280],
      ["#FFD75E", 60, 130],
    ].forEach(([c, a, b], i) => {
      x.strokeStyle = c;
      x.beginPath();
      x.moveTo(a, 55 + i * 48);
      x.lineTo(b, 55 + i * 48);
      x.stroke();
    });
  });
export const listTex = () =>
  screen((x, w, h) => {
    x.fillStyle = "#FFFAF2";
    x.fillRect(0, 0, w, h);
    for (let i = 0; i < 4; i++) {
      const y = 70 + i * 88;
      x.fillStyle = i == 2 ? "#FF5A4D" : "#12A067";
      x.beginPath();
      x.arc(80, y, 30, 0, 7);
      x.fill();
      x.strokeStyle = "#fff";
      x.lineWidth = 9;
      x.lineCap = "round";
      x.beginPath();
      if (i == 2) {
        x.moveTo(69, y - 11);
        x.lineTo(91, y + 11);
        x.moveTo(91, y - 11);
        x.lineTo(69, y + 11);
      } else {
        x.moveTo(66, y + 1);
        x.lineTo(76, y + 12);
        x.lineTo(95, y - 11);
      }
      x.stroke();
      x.strokeStyle = i == 2 ? "#FFB9B2" : "#D9CBFF";
      x.lineWidth = 22;
      x.beginPath();
      x.moveTo(150, y);
      x.lineTo([520, 430, 560, 380][i], y);
      x.stroke();
    }
  });
export const bugTex = () =>
  screen((x, w, h) => {
    x.fillStyle = "#1F45E8";
    x.fillRect(0, 0, w, h);
    x.strokeStyle = "#FFD75E";
    x.lineWidth = 12;
    x.beginPath();
    x.arc(w / 2, h / 2, 130, 0, 7);
    x.stroke();
    [
      [0, -1],
      [0, 1],
      [1, 0],
      [-1, 0],
    ].forEach(([a, b]) => {
      x.beginPath();
      x.moveTo(w / 2 + a * 95, h / 2 + b * 95);
      x.lineTo(w / 2 + a * 165, h / 2 + b * 165);
      x.stroke();
    });
    x.fillStyle = "#FF6F1F";
    x.beginPath();
    x.ellipse(w / 2, h / 2 + 10, 50, 62, 0, 0, 7);
    x.fill();
    x.fillStyle = "#17151F";
    x.beginPath();
    x.arc(w / 2, h / 2 - 52, 32, 0, 7);
    x.fill();
  });
export function jar(id) {
  const b = makeBug(id);
  b.scale.setScalar(0.27);
  b.position.set(0, 0.36, 0);
  const g = grp(
    mesh(
      new T.CylinderGeometry(0.36, 0.36, 0.8, 40),
      new T.MeshPhysicalMaterial({
        color: "#E9F0FF",
        transparent: true,
        opacity: 0.32,
        roughness: 0.05,
        clearcoat: 1,
        depthWrite: false,
      }),
      [0, 0.42, 0],
    ),
    cyl(0.38, 0.38, 0.05, C.white, [0, 0.03, 0]),
    cyl(0.4, 0.4, 0.2, C.cobalt, [0, 0.9, 0]),
    b,
  );
  return g;
}
export function mug() {
  return grp(
    cyl(0.24, 0.21, 0.46, C.yellow, [0, 0.23, 0]),
    cyl(0.2, 0.2, 0.01, "#5A2E16", [0, 0.462, 0]),
    mesh(new T.TorusGeometry(0.14, 0.045, 12, 30), mat(C.yellow), [0.26, 0.24, 0]),
  );
}
export function plant() {
  const g = grp(cyl(0.34, 0.26, 0.5, C.lav, [0, 0.25, 0]));
  for (let i = 0; i < 7; i++) {
    const a = (i / 7) * 6.28;
    g.add(
      mesh(
        new T.SphereGeometry(0.2, 24, 16),
        mat("#17966A"),
        [Math.cos(a) * 0.22, 0.85 + 0.1 * (i % 2), Math.sin(a) * 0.22],
        [Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.5],
        [0.65, 2, 0.45],
      ),
    );
  }
  return g;
}
export function keyboard(c = C.white) {
  const g = grp(box(1.9, 0.12, 0.7, 0.06, c));
  for (let r = 0; r < 3; r++)
    for (let i = 0; i < 9; i++)
      g.add(
        box(
          0.16,
          0.09,
          0.16,
          0.035,
          (r * 9 + i) % 7 == 3 ? C.orange : (r + i) % 5 == 0 ? C.lav : C.cream,
          [-0.8 + i * 0.2, 0.09, -0.2 + r * 0.2],
        ),
      );
  return g;
}
export function workstation() {
  const g = new T.Group();
  g.add(
    box(8.4, 0.3, 2.1, 0.15, C.orange, [0, 1.5, 0]),
    box(1.7, 1.35, 1.7, 0.12, C.cobalt, [-3.05, 0.68, 0]),
    box(1.7, 1.35, 1.7, 0.12, C.cobalt, [3.05, 0.68, 0]),
  );
  [-3.05, 3.05].forEach((x) =>
    [0.98, 0.4].forEach((y) =>
      g.add(
        box(1.42, 0.46, 0.1, 0.05, C.blue2, [x, y, 0.86]),
        box(0.44, 0.09, 0.1, 0.045, C.yellow, [x, y, 0.94]),
      ),
    ),
  );
  const put = (o, p, ry = 0, s = 1) => {
    o.position.set(...p);
    o.rotation.y = ry;
    o.scale.setScalar(s);
    g.add(o);
    return o;
  };
  put(monitor(2.5, 1.6, listTex()), [-2.35, 2.98, -0.2], 0.28);
  put(monitor(2.5, 1.6, bugTex()), [2.35, 2.98, -0.2], -0.28);
  const m3 = put(monitor(1.9, 1.25, codeTex(), C.lav), [3.3, 4.55, -0.75], -0.35);
  const m4 = put(
    monitor(
      1.5,
      1.05,
      screen((x, w, h) => {
        x.fillStyle = "#FFC93C";
        x.fillRect(0, 0, w, h);
        x.fillStyle = "#1E1C28";
        [90, 150, 120, 210, 250, 300].forEach((v, i) => {
          x.beginPath();
          x.roundRect(80 + i * 85, 350 - v, 52, v, 14);
          x.fill();
        });
      }),
      C.orange,
    ),
    [-3.45, 4.5, -0.75],
    0.35,
  );
  [m3, m4].forEach((m) => {
    m.children[2].visible = m.children[3].visible = false;
  });
  g.add(
    tube(
      [
        [3.3, 4.5, -0.85],
        [3.1, 3.6, -1.1],
        [2.6, 1.7, -0.85],
      ],
      0.07,
      C.ink,
    ),
    tube(
      [
        [-3.45, 4.5, -0.85],
        [-3.2, 3.6, -1.1],
        [-2.7, 1.7, -0.85],
      ],
      0.07,
      C.ink,
    ),
  );
  put(jar("edge"), [-3.75, 1.65, 0.35], 0.6, 1.05);
  put(jar("race"), [3.85, 1.65, 0.4], -0.6, 0.95);
  put(mug(), [1.55, 1.65, 0.62], -0.5);
  put(keyboard(), [-1.9, 1.72, 0.62], 0.12, 0.85);
  return g;
}
export function rig(renderer, scene) {
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.VSMShadowMap;
  renderer.toneMapping = T.NeutralToneMapping;
  renderer.toneMappingExposure = 1.12;
  const pm = new T.PMREMGenerator(renderer);
  scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.58;
  const k = new T.DirectionalLight("#FFF1DC", 2.5);
  k.position.set(-5, 9, 8);
  k.castShadow = true;
  k.shadow.mapSize.set(2048, 2048);
  Object.assign(k.shadow.camera, { left: -7, right: 7, top: 8, bottom: -3, near: 1, far: 28 });
  k.shadow.radius = 7;
  k.shadow.blurSamples = 18;
  k.shadow.bias = -0.0005;
  k.shadow.normalBias = 0.03;
  const r = new T.DirectionalLight("#A98BFF", 2.2);
  r.position.set(6, 4, -6);
  const f = new T.DirectionalLight("#FFB37A", 0.5);
  f.position.set(6, 1, 6);
  scene.add(k, r, f);
}

export function frame(o, w, h, { az = 0, el = 0.12, pad = 1.04 } = {}) {
  const cam = new T.PerspectiveCamera(24, w / h, 0.1, 100),
    b = new T.Box3().setFromObject(o),
    c = b.getCenter(new T.Vector3()),
    z = b.getSize(new T.Vector3()),
    d = (Math.max(z.y, z.x / (w / h)) * pad) / 2 / Math.tan((12 * Math.PI) / 180) + z.z / 2;
  cam.position.set(c.x + Math.sin(az) * d, c.y + Math.sin(el) * d, c.z + Math.cos(az) * d);
  cam.lookAt(c);
  return { cam, c };
}
export const floor = (y) => {
  const m = new T.Mesh(
    new T.PlaneGeometry(40, 40),
    new T.ShadowMaterial({ opacity: 0.2, color: "#2A1466" }),
  );
  m.rotation.x = -Math.PI / 2;
  m.position.y = y;
  m.receiveShadow = true;
  return m;
};
export function heroScene() {
  const g = new T.Group(),
    w = workstation(),
    r = makeRepro({
      eyes: "idle",
      R: [
        [0.62, 1.75, 0],
        [1.15, 1.45, 0.35],
        [1.35, 1.8, 0.75],
      ],
      L: [
        [-0.62, 1.75, 0],
        [-1.1, 1.6, 0.2],
        [-1.35, 2.15, 0.4],
      ],
      tilt: [0.02, -0.12, 0.04],
    });
  r.position.z = 1.75;
  r.scale.setScalar(1.18);
  const p = plant();
  p.position.set(-4.75, 0, 0.5);
  p.scale.setScalar(1.35);
  g.add(w, r, p);
  g.userData.repro = r;
  return g;
}
export const HERO = [2000, 1110, { el: 0.1, pad: 1.05 }];
