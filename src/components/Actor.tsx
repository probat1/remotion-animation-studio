import React from "react";
import { useCurrentFrame } from "remotion";
import { BODY_TURN, COMIC_SNAP, EASE_IN_OUT, HEAD_TURN, TIMING, lerp, sp } from "../theme";
import { Expression, POSES, Pose, PuppetCharacter, PuppetProps, mixPose } from "./PuppetCharacter";

type Keys<X> = Array<[number, X]>;
type PoseName = keyof typeof POSES | Pose;
export type ActorProps = Omit<PuppetProps, "pose" | "poseAt" | "expression" | "lookAt"> & {
  /** One pose, or [frame, pose] pairs */
  pose?: PoseName | Keys<PoseName>;
  /** One expression, or [frame, expression] pairs */
  expression?: Expression | Keys<Expression>;
  /** Where the character looks: [frame, [x, y]] pairs. x is 1 the way it faces and -1 behind it, y is 1 down and -1 up. */
  gaze?: Keys<[number, number]>;
};

/** The last value whose frame has been reached: pick(f, [[0, "smile"], [40, "shock"]]). */
export const pick = <X,>(frame: number, keys: Keys<X>): X => keys.reduce((v, [at, x]) => (frame >= at ? x : v), keys[0][1]);

/**
 * A PuppetCharacter that acts. The eyes move first, then the head, then the body,
 * and every change of pose has a small crouch before it and a stretch after it.
 */
export const Actor: React.FC<ActorProps> = ({ pose = "idle", expression = "neutral", gaze, ...p }) => {
  const f = useCurrentFrame();
  const poses = (Array.isArray(pose) ? pose : [[0, pose] as [number, PoseName]]).map(([at, k]): [number, Pose] => [
    at,
    typeof k === "string" ? POSES[k] : k,
  ]);
  /** One gaze axis over time; `move` says how far along a change is. */
  const follow = (axis: 0 | 1, move: (at: number) => number) =>
    gaze ? gaze.slice(1).reduce((v, [at, to]) => v + (to[axis] - v) * move(at), gaze[0][1][axis]) : 0;
  const eyes = (at: number) => lerp(f, [at, at + 4], [0, 1]);
  const head = (at: number) => sp(f, at + TIMING.headAfterEyes, HEAD_TURN);
  const body = (at: number) => sp(f, at + TIMING.bodyAfterEyes, BODY_TURN);
  const squash = poses.slice(1).reduce((v, [at]) => {
    const crouch =
      f < at ? lerp(f, [at - TIMING.crouch, at - 2], [0, 1], EASE_IN_OUT) : Math.exp(-(f - at) / 7) * Math.cos((f - at) * 0.42);
    return v - 0.05 * crouch;
  }, 1);
  const looking: Partial<PuppetProps> = gaze
    ? {
        lookAt: [follow(0, eyes), follow(1, eyes)],
        turn: 8 * follow(0, head),
        nod: 7 * follow(1, head),
        headTilt: (p.headTilt ?? 0) + 4 * follow(0, head),
        tilt: (p.tilt ?? 0) + 1.8 * follow(0, body),
      }
    : {};
  return (
    <PuppetCharacter
      {...p}
      {...looking}
      squash={(p.squash ?? 1) * squash}
      expression={Array.isArray(expression) ? pick(f, expression) : expression}
      poseAt={(k) => poses.slice(1).reduce((v, [at, x]) => mixPose(v, x, sp(k, at, COMIC_SNAP)), poses[0][1])}
    />
  );
};
