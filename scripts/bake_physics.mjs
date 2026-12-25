/* Real falling objects, simulated once with Rapier and saved to src/physics.json, so the Studio and the render
 * play exactly the same fall every time. src/components/Physics.tsx plays it back.
 *
 * Only needed when you change a fall below:
 *   npm i --no-save @dimforge/rapier2d-compat@0.21.0
 *   npm run physics        then  npm run physics:sounds
 *
 * Units are screen pixels, y points down and times are frames at 60 fps. */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const lib = process.env.RAPIER ? pathToFileURL(process.env.RAPIER).href : "@dimforge/rapier2d-compat";
const mod = await import(lib).catch(() => {
  console.error("Rapier is missing. Run: npm i --no-save @dimforge/rapier2d-compat@0.21.0");
  process.exit(1);
});
const R = mod.default ?? mod;
await R.init();

const PX = 100; // pixels in a metre
let seed = 7;
const rnd = (a = 0, b = 1) => {
  seed = (seed * 16807) % 2147483647;
  return a + (b - a) * ((seed - 1) / 2147483646);
};
const list = (n, make) => Array.from({ length: n }, (_, i) => make(i));

/** Something that never moves. */
const wall = (world, x, y, w, h, { friction = 0.7, bounce = 0.1 } = {}) =>
  world.createCollider(
    R.ColliderDesc.cuboid(w / 2 / PX, h / 2 / PX)
      .setTranslation(x / PX, y / PX)
      .setFriction(friction)
      .setRestitution(bounce),
  );
/** A solid outline, such as a rock. Dents are filled in. */
const shape = (world, points, { friction = 0.2, bounce = 0.55 } = {}) =>
  world.createCollider(
    R.ColliderDesc.convexHull(new Float32Array(points.flat().map((v) => v / PX)))
      .setFriction(friction)
      .setRestitution(bounce),
  );

/** `things` are balls {at, x, y, r} or boxes {at, x, y, w, h}. `at` is the frame each one appears.
 *  vx and vy are in metres per second. Anything that falls below `floor` is dropped. */
function run({ frames, gravity, floor, build, things, onFrame }) {
  const world = new R.World({ x: 0, y: gravity });
  world.timestep = 1 / 60;
  build(world);
  const bodies = things.map(() => null),
    speed = things.map(() => 0),
    hits = [],
    out = [];
  for (let f = 0; f <= frames; f++) {
    onFrame?.(world, f);
    things.forEach((t, i) => {
      if (f !== t.at) return;
      const b = world.createRigidBody(
        R.RigidBodyDesc.dynamic()
          .setTranslation(t.x / PX, t.y / PX)
          .setRotation(t.rot ?? 0)
          .setLinvel(t.vx ?? 0, t.vy ?? 0)
          .setAngvel(t.spin ?? 0)
          .setCcdEnabled(true),
      );
      world.createCollider(
        (t.r ? R.ColliderDesc.ball(t.r / PX) : R.ColliderDesc.cuboid(t.w / 2 / PX, t.h / 2 / PX))
          .setRestitution(t.bounce ?? 0.1)
          .setFriction(t.friction ?? 0.6),
        b,
      );
      bodies[i] = b;
    });
    world.step();
    // a sudden loss of falling speed is a hit: [frame, how hard, which thing]
    bodies.forEach((b, i) => {
      if (!b) return;
      const v = b.linvel().y,
        lost = speed[i] - v;
      if (lost > 2.2 && speed[i] > 2) hits.push([f, Math.round(lost * 10) / 10, i]);
      speed[i] = v;
    });
    // every second frame is enough; playback fills in the rest
    if (f % 2 === 0)
      out.push(
        bodies.map((b) => {
          if (!b) return null;
          const p = b.translation();
          return p.y * PX > floor ? null : [Math.round(p.x * PX), Math.round(p.y * PX), Math.round((b.rotation() * 1800) / Math.PI) / 10];
        }),
      );
  }
  return { size: things.map((t) => (t.r ? [t.r] : [t.w, t.h])), hits, frames: out };
}

/* 1. A bag of marbles emptied over a rock. The origin is the ground under the rock. */
export const ROCK = [
  [-256, 0],
  [-276, -128],
  [-192, -276],
  [-44, -372],
  [116, -340],
  [236, -224],
  [272, -80],
  [240, 0],
];
const marbles = run({
  frames: 150,
  gravity: 16,
  floor: 600,
  build: (w) => {
    wall(w, 0, 100, 5000, 200, { bounce: 0.5, friction: 0.3 });
    shape(w, ROCK);
  },
  things: list(46, (i) => ({
    at: Math.floor(i * 0.9),
    x: rnd(-330, 330),
    y: rnd(-1180, -860),
    vx: rnd(-2, 2),
    vy: rnd(6, 11),
    r: rnd(24, 46),
    spin: rnd(-8, 8),
    bounce: 0.6,
    friction: 0.25,
  })),
});

/* 2. Money that rains down and fills the bottom of a 1920x1080 frame. The origin is the top left corner. */
const money = run({
  frames: 190,
  gravity: 24,
  floor: 1400,
  build: (w) => {
    wall(w, 960, 1180, 4000, 200);
    wall(w, -110, 0, 200, 6000);
    wall(w, 2030, 0, 200, 6000);
  },
  things: list(118, (i) => ({
    at: Math.floor(i * 0.82),
    x: rnd(40, 1880),
    y: rnd(-420, -120),
    vy: rnd(9, 14),
    rot: rnd(-0.7, 0.7),
    spin: rnd(-3, 3),
    w: 136,
    h: 58,
    bounce: 0.05,
    friction: 0.8,
  })),
});

/* 3. A pile on a trapdoor. At frame OPEN the doors drop and only the bricks on the ledge stay.
 *    The origin is the middle of the platform's top. Change OPEN to match your spoken word. */
const OPEN = 120;
let doors = [];
const trapdoor = run({
  frames: OPEN + 100,
  gravity: 18,
  floor: 620,
  build: (w) => {
    wall(w, 191, 20, 130, 40, { friction: 1 });
    doors = [wall(w, -169, 20, 150, 40), wall(w, 16, 20, 220, 40)];
    wall(w, -294, -310, 20, 900);
    wall(w, 286, -310, 20, 900);
  },
  things: list(20, (i) => {
    const col = i < 18 ? i % 3 : 3,
      row = i < 18 ? Math.floor(i / 3) : i - 18;
    return {
      at: 4 + row * 7 + col * 2,
      x: -189 + col * 122 + (col < 3 ? (row % 2) * 10 - 5 : 14),
      y: -890 - row * 10,
      vy: 9,
      w: 112,
      h: 48,
      bounce: 0.02,
      friction: 0.9,
    };
  }),
  onFrame: (w, f) => {
    if (f === OPEN) {
      doors.forEach((d) => w.removeCollider(d, true));
      doors = [];
    }
  },
});

const file = path.join(root, "src/physics.json");
fs.writeFileSync(file, JSON.stringify({ marbles, money, trapdoor: { ...trapdoor, open: OPEN } }));
const left = trapdoor.frames.at(-1).filter(Boolean).length;
console.log(
  `marbles ${marbles.hits.length} hits | money ${money.hits.length} hits | trapdoor opens at frame ${OPEN}, ${left} of 20 bricks stay | ${Math.round(fs.statSync(file).size / 1024)} KB`,
);
