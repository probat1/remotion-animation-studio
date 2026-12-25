import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Actor } from "./components/Actor";
import { LOOKS } from "./components/PuppetCharacter";
import { Castle, Downs, Meadow, SkyV } from "./components/Scenery";
import { CameraKey, Cut, Fx, Grade, Rig, V, VTitle } from "./kit";
import { C, lerp } from "./theme";

/* The planned camera (`cam` on Rig) and the acting (`gaze` on Actor), one move per shot. It has no voice, so the
 * frames are typed in; in a real video take them from spoken words with wf() and cutAt(). */
const Field: React.FC<{ d: number; cam: CameraKey[]; children: React.ReactNode }> = ({ d, cam, children }) => (
  <Rig
    d={d}
    cam={cam}
    far={<SkyV sky="golden" sun={[800, 620, 90]} clouds={4} />}
    mid={
      <V>
        <Downs y={1180} c="#8E9A5B" seed="cam" />
      </V>
    }
    fore={
      <V>
        <Castle x={860} y={1370} s={0.7} />
        <Meadow y={1330} c="#6E9450" c2="#557A40" tuft="#84AC5F" flowers />
        {children}
      </V>
    }
    fx={<Fx kind="motes" count={20} />}
  />
);

/** Pull back: from the face to the whole place. */
const PullBack: React.FC = () => (
  <>
    <Field
      d={150}
      cam={[
        [0, 540, 1000, 1.45],
        [24, 540, 960, 1, 90],
      ]}
    >
      <Actor
        id="king"
        look={LOOKS.king}
        x={420}
        y={1760}
        scale={2.2}
        expression={[
          [0, "smile"],
          [70, "grin"],
        ]}
        gaze={[
          [0, [0, 0]],
          [30, [0.9, -0.3]],
          [92, [0, 0]],
        ]}
        pose={[
          [0, "idle"],
          [100, "present"],
        ]}
      />
    </Field>
    <VTitle at={60} text="PULL BACK" y={300} />
  </>
);

/** Follow: the camera walks along, so the walker stays in the picture. */
const Follow: React.FC = () => {
  const x = lerp(useCurrentFrame(), [0, 150], [330, 750], (t) => t);
  return (
    <>
      <Field
        d={150}
        cam={[
          [0, 370, 1000, 1.2],
          [0, 710, 1000, 1.2, 150, (t) => t],
        ]}
      >
        <Actor
          id="walker"
          look={LOOKS.townswoman}
          x={x}
          y={1700}
          scale={1.9}
          walking
          walkRate={3}
          expression="smile"
          gaze={[
            [0, [0.8, 0]],
            [70, [0, -0.6]],
          ]}
        />
      </Field>
      <VTitle at={8} text="FOLLOW" y={300} />
    </>
  );
};

/** Jump in: fast, on the one frame that matters, then stop. */
const JumpIn: React.FC = () => (
  <>
    <Field
      d={130}
      cam={[
        [0, 540, 960, 1],
        [60, 540, 1010, 1.35, 14],
      ]}
    >
      <Actor
        id="jumper"
        look={LOOKS.king}
        x={540}
        y={1760}
        scale={2.2}
        expression={[
          [0, "smile"],
          [66, "shock"],
        ]}
        gaze={[
          [0, [-0.8, 0.5]],
          [58, [0, 0]],
        ]}
        pose={[
          [0, "idle"],
          [66, "cheer"],
        ]}
      />
    </Field>
    <VTitle at={60} text="JUMP IN" y={300} color={C.capGold} />
  </>
);

/** Hold: the camera rests while the people do the work, and they never react on the same frame. */
const Hold: React.FC = () => (
  <>
    <Field d={170} cam={[[0, 540, 960, 1]]}>
      <Actor
        id="left"
        look={LOOKS.king}
        x={300}
        y={1760}
        scale={2}
        expression={[
          [0, "neutral"],
          [70, "worried"],
        ]}
        gaze={[
          [0, [0, 0]],
          [30, [0.9, 0]],
          [100, [0, 0]],
        ]}
        pose={[
          [0, "idle"],
          [104, "shrug"],
        ]}
      />
      <Actor
        id="right"
        look={LOOKS.townswoman}
        x={780}
        y={1760}
        scale={2}
        facing={-1}
        expression={[
          [0, "neutral"],
          [80, "worried"],
        ]}
        gaze={[
          [0, [0, 0]],
          [40, [0.9, 0]],
          [110, [0, 0]],
        ]}
        pose={[
          [0, "idle"],
          [114, "shrug"],
        ]}
      />
    </Field>
    <VTitle at={8} text="HOLD STILL" y={300} />
  </>
);

const SHOTS: Array<[React.FC, number]> = [
  [PullBack, 150],
  [Follow, 150],
  [JumpIn, 130],
  [Hold, 170],
];
export const CAMERA_FRAMES = SHOTS.reduce((n, [, d]) => n + d, 0);

export const CameraDemo: React.FC = () => (
  <AbsoluteFill style={{ background: C.stage }}>
    {SHOTS.map(([Shot, d], i) => {
      const from = SHOTS.slice(0, i).reduce((n, [, x]) => n + x, 0);
      return (
        <Cut key={i} from={from} to={from + d}>
          <Shot />
        </Cut>
      );
    })}
    <Grade />
  </AbsoluteFill>
);
