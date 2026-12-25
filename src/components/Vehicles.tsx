import React from "react";
import { useCurrentFrame } from "remotion";
import { FPS } from "../theme";

/* Side-view vehicles. Origin = ground point under the car's center. Facing +x. */

const Wheel: React.FC<{ x: number; r: number; spin: number; hub?: string }> = ({ x, r, spin, hub = "#C9CED6" }) => (
  <g transform={`translate(${x} ${-r})`}>
    <circle r={r} fill="#16161A" />
    <circle r={r * 0.62} fill="#2A2A30" />
    <g transform={`rotate(${spin})`}>
      <circle r={r * 0.5} fill={hub} />
      {[0, 72, 144, 216, 288].map((a) => (
        <rect key={a} x={-2.5} y={-r * 0.46} width={5} height={r * 0.32} fill="#8A9099" transform={`rotate(${a})`} />
      ))}
      <circle r={r * 0.14} fill="#6A7078" />
    </g>
  </g>
);

export interface CarProps {
  x: number;
  y: number;
  scale?: number;
  facing?: 1 | -1;
  /** wheel rotations per second */
  wheelRps?: number;
  headlights?: boolean;
  color?: string;
  shade?: string;
  bounce?: boolean;
  missingSeat?: boolean;
  doorOpen?: number;
  hoodOpen?: number;
  tilt?: number;
  children?: React.ReactNode;
}

export const CompactCar: React.FC<CarProps> = ({
  x,
  y,
  scale = 1,
  facing = 1,
  wheelRps = 0,
  headlights,
  color = "#C8A46A",
  shade = "#A88650",
  bounce,
  missingSeat,
  doorOpen = 0,
  tilt = 0,
  children,
}) => {
  const frame = useCurrentFrame();
  const spin = (frame / FPS) * wheelRps * 360;
  const by = bounce ? Math.sin(frame * 0.9) * 1.6 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale}) rotate(${tilt})`}>
      <ellipse cx={0} cy={4} rx={250} ry={18} fill="#000" opacity={0.32} />
      {headlights ? <path d="M 225 -88 L 760 -170 L 760 20 Z" fill="#FFF2C0" opacity={0.22} /> : null}
      <g transform={`translate(0 ${by})`}>
        {/* body */}
        <path d="M -235 -40 Q -250 -110 -170 -150 Q -100 -250 20 -250 Q 130 -250 180 -150 Q 240 -128 240 -60 L 240 -40 Z" fill={color} />
        <path d="M -235 -40 Q -244 -80 -220 -104 L 236 -104 Q 240 -80 240 -40 Z" fill={shade} opacity={0.55} />
        {/* windows */}
        <path d="M -128 -150 Q -78 -230 10 -232 L 14 -150 Z" fill="#273248" />
        <path d="M 34 -150 L 30 -232 Q 110 -228 150 -150 Z" fill="#273248" />
        {/* interior: driver seat only; passenger seat missing */}
        <g opacity={0.95}>
          <path d="M -88 -150 L -70 -205 L -52 -205 L -58 -150 Z" fill="#4A2E22" />
          {missingSeat ? null : <path d="M 70 -150 L 86 -205 L 104 -205 L 98 -150 Z" fill="#4A2E22" />}
        </g>
        <path d="M -128 -150 Q -78 -230 10 -232 L 14 -222 Q -60 -218 -100 -160 Z" fill="#FFFFFF" opacity={0.08} />
        <rect x={14} y={-234} width={20} height={86} fill={color} />
        {/* door */}
        <g transform={`translate(14 -150) rotate(${-doorOpen * 40}) translate(-14 150)`}>
          <path d="M -96 -150 L 120 -150 L 118 -56 L -96 -56 Z" fill="none" stroke={shade} strokeWidth={4} />
          <rect x={86} y={-128} width={22} height={6} rx={3} fill="#E5E5E5" />
        </g>
        {/* fenders */}
        <path d="M -220 -40 Q -220 -130 -140 -130 Q -70 -130 -64 -40 Z" fill={shade} />
        <path d="M 70 -40 Q 76 -130 146 -130 Q 222 -130 226 -40 Z" fill={shade} />
        {/* bumpers & lights */}
        <rect x={-260} y={-54} width={40} height={12} rx={6} fill="#D8DDE3" />
        <rect x={222} y={-54} width={40} height={12} rx={6} fill="#D8DDE3" />
        <ellipse cx={214} cy={-100} rx={14} ry={18} fill={headlights ? "#FFF6CC" : "#E6E0CC"} />
        <ellipse cx={-226} cy={-86} rx={8} ry={14} fill="#B8302A" />
        <rect x={-40} y={-48} width={20} height={6} fill="#000" opacity={0.25} />
        <Wheel x={-142} r={42} spin={spin} />
        <Wheel x={148} r={42} spin={spin} />
        {children}
      </g>
    </g>
  );
};

export const PoliceCar: React.FC<CarProps & { lightsHz?: number; lightsOn?: boolean; label?: string }> = ({
  x,
  y,
  scale = 1,
  facing = 1,
  wheelRps = 0,
  headlights,
  lightsHz = 2,
  lightsOn = true,
  color = "#F2F2F2",
  shade = "#1E2A44",
  doorOpen = 0,
  children,
  label = "POLICE",
}) => {
  const frame = useCurrentFrame();
  const spin = (frame / FPS) * wheelRps * 360;
  const phase = Math.floor((frame / FPS) * lightsHz * 2) % 2;
  const red = lightsOn && phase === 0;
  const blue = lightsOn && phase === 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale})`}>
      <ellipse cx={0} cy={4} rx={300} ry={18} fill="#000" opacity={0.32} />
      {headlights ? <path d="M 280 -80 L 820 -150 L 820 20 Z" fill="#FFF2C0" opacity={0.2} /> : null}
      {lightsOn ? (
        <>
          <circle cx={-30} cy={-218} r={90} fill="#FF2A2A" opacity={red ? 0.32 : 0.04} />
          <circle cx={40} cy={-218} r={90} fill="#2A6BFF" opacity={blue ? 0.32 : 0.04} />
        </>
      ) : null}
      <path
        d="M -300 -40 L -300 -110 Q -290 -130 -230 -134 L -150 -140 Q -110 -205 -40 -208 L 80 -208 Q 140 -204 180 -140 L 280 -132 Q 300 -128 300 -100 L 300 -40 Z"
        fill={color}
      />
      <path d="M -300 -40 L -300 -96 L 300 -96 L 300 -40 Z" fill={shade} />
      <path d="M -136 -140 Q -100 -196 -40 -196 L 14 -196 L 14 -140 Z" fill="#273248" />
      <path d="M 30 -140 L 30 -196 L 80 -196 Q 130 -194 162 -140 Z" fill="#273248" />
      <g transform={`translate(30 -140) rotate(${-doorOpen * 35}) translate(-30 140)`}>
        <path d="M 22 -140 L 170 -140 L 170 -46 L 22 -46 Z" fill="none" stroke="#9AA4B5" strokeWidth={3} />
      </g>
      <text x={-140} y={-58} fontFamily="Anton, Impact, sans-serif" fontSize={34} letterSpacing={4} fill="#FFFFFF">
        {label}
      </text>
      {/* lightbar */}
      <rect x={-70} y={-226} width={150} height={20} rx={6} fill="#2A2A30" />
      <rect x={-66} y={-224} width={70} height={16} rx={5} fill={red ? "#FF3B30" : "#6A1A1A"} />
      <rect x={6} y={-224} width={70} height={16} rx={5} fill={blue ? "#3F8CFF" : "#1A2A5A"} />
      <rect x={-320} y={-56} width={40} height={14} rx={6} fill="#C9CED6" />
      <rect x={282} y={-56} width={40} height={14} rx={6} fill="#C9CED6" />
      <ellipse cx={292} cy={-106} rx={10} ry={12} fill={headlights ? "#FFF6CC" : "#DCD8C8"} />
      <Wheel x={-180} r={44} spin={spin} />
      <Wheel x={186} r={44} spin={spin} />
      {children}
    </g>
  );
};

export const Convertible: React.FC<CarProps> = ({
  x,
  y,
  scale = 1,
  facing = 1,
  wheelRps = 0,
  color = "#C8322E",
  shade = "#9E2522",
  headlights,
}) => {
  const frame = useCurrentFrame();
  const spin = (frame / FPS) * wheelRps * 360;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale})`}>
      <ellipse cx={0} cy={4} rx={320} ry={18} fill="#000" opacity={0.3} />
      {headlights ? <path d="M 300 -80 L 820 -150 L 820 20 Z" fill="#FFF2C0" opacity={0.2} /> : null}
      <path
        d="M -320 -40 L -320 -110 Q -300 -128 -200 -130 L -60 -132 L -20 -176 L 10 -176 L -10 -132 L 290 -124 Q 320 -118 320 -90 L 320 -40 Z"
        fill={color}
      />
      <path d="M -320 -40 L -320 -84 L 320 -84 L 320 -40 Z" fill={shade} />
      <path d="M -150 -132 Q -150 -170 -110 -172 L -80 -172 L -80 -132 Z" fill="#3A2A22" />
      <rect x={-340} y={-56} width={40} height={12} rx={6} fill="#D8DDE3" />
      <rect x={302} y={-56} width={40} height={12} rx={6} fill="#D8DDE3" />
      <Wheel x={-200} r={42} spin={spin} />
      <Wheel x={200} r={42} spin={spin} />
    </g>
  );
};

export const Van: React.FC<CarProps> = ({ x, y, scale = 1, facing = 1, wheelRps = 0, color = "#E07A2E", shade = "#B85F1F" }) => {
  const frame = useCurrentFrame();
  const spin = (frame / FPS) * wheelRps * 360;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale})`}>
      <ellipse cx={0} cy={4} rx={300} ry={18} fill="#000" opacity={0.3} />
      <path d="M -290 -40 L -290 -280 Q -290 -296 -270 -296 L 200 -296 Q 240 -296 262 -240 L 296 -140 L 296 -40 Z" fill={color} />
      <rect x={-290} y={-120} width={586} height={34} fill="#F2EDE2" />
      <path d="M 200 -270 Q 236 -268 252 -228 L 270 -170 L 190 -170 L 190 -270 Z" fill="#273248" />
      <rect x={-250} y={-260} width={120} height={80} rx={8} fill="#273248" />
      <rect x={-100} y={-260} width={120} height={80} rx={8} fill="#273248" />
      <path d="M -290 -40 L -290 -70 L 296 -70 L 296 -40 Z" fill={shade} />
      <Wheel x={-190} r={44} spin={spin} />
      <Wheel x={190} r={44} spin={spin} />
    </g>
  );
};

export const SemiTruck: React.FC<CarProps> = ({ x, y, scale = 1, facing = 1, wheelRps = 0, color = "#3A5A8C" }) => {
  const frame = useCurrentFrame();
  const spin = (frame / FPS) * wheelRps * 360;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale * facing} ${scale})`}>
      <rect x={-900} y={-430} width={1000} height={360} fill="#D9D4C8" />
      <rect x={-900} y={-430} width={1000} height={20} fill="#BDB6A6" />
      <rect x={-880} y={-120} width={960} height={40} fill="#8A8476" />
      <path d="M 110 -70 L 110 -360 Q 110 -380 130 -380 L 260 -380 Q 300 -380 310 -330 L 340 -200 L 340 -70 Z" fill={color} />
      <rect x={140} y={-350} width={120} height={110} rx={10} fill="#273248" />
      <rect x={300} y={-160} width={44} height={70} fill="#C9CED6" />
      {[-780, -660, 160, 280].map((wx) => (
        <Wheel key={wx} x={wx} r={52} spin={spin} />
      ))}
    </g>
  );
};
