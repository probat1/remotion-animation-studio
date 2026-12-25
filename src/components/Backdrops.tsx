import React from "react";
import { random, useCurrentFrame } from "remotion";
import { FPS, H, Palette, W } from "../theme";

/** Full-frame SVG canvas that lets art bleed past the edges (for pans). */
export const Svg: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0, overflow: "visible", ...style }}>
    {children}
  </svg>
);

let gid = 0;
const useId = (p: string) => React.useMemo(() => `${p}-${gid++}`, [p]);

/* ------------------------------------------------------------------ sky */
export const Sky: React.FC<{
  pal: Palette;
  stars?: number;
  moon?: [number, number] | null;
  sun?: [number, number] | null;
  horizon?: number;
}> = ({ pal, stars = 70, moon = null, sun = null, horizon = 760 }) => {
  const frame = useCurrentFrame();
  const id = useId("sky");
  return (
    <Svg>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={pal.sky[0]} />
          <stop offset="0.62" stopColor={pal.sky[1]} />
          <stop offset="1" stopColor={pal.sky[2]} />
        </linearGradient>
        <radialGradient id={`${id}-m`}>
          <stop offset="0" stopColor={pal.glow} stopOpacity={0.55} />
          <stop offset="1" stopColor={pal.glow} stopOpacity={0} />
        </radialGradient>
      </defs>
      <rect x={-600} y={-300} width={W + 1200} height={horizon + 300} fill={`url(#${id})`} />
      {/* Below the horizon too: the camera moves the ground more than the sky, which would open a black gap. */}
      <rect x={-600} y={horizon - 1} width={W + 1200} height={400} fill={pal.sky[2]} />
      {Array.from({ length: stars }).map((_, i) => {
        const x = random(`st-x-${i}`) * (W + 1000) - 500;
        const y = random(`st-y-${i}`) * horizon * 0.7;
        const tw = 0.35 + 0.65 * Math.abs(Math.sin((frame / FPS) * (0.6 + random(`st-t-${i}`) * 1.6) + i));
        return <circle key={i} cx={x} cy={y} r={0.8 + random(`st-r-${i}`) * 1.6} fill="#FFFFFF" opacity={tw * 0.8} />;
      })}
      {moon ? (
        <g>
          <circle cx={moon[0]} cy={moon[1]} r={210} fill={`url(#${id}-m)`} />
          <circle cx={moon[0]} cy={moon[1]} r={56} fill="#FFF4DA" />
          <circle cx={moon[0] + 16} cy={moon[1] - 10} r={10} fill="#EFE1C0" />
          <circle cx={moon[0] - 18} cy={moon[1] + 16} r={7} fill="#EFE1C0" />
        </g>
      ) : null}
      {sun ? (
        <g>
          <circle cx={sun[0]} cy={sun[1]} r={340} fill={`url(#${id}-m)`} />
          <circle cx={sun[0]} cy={sun[1]} r={90} fill="#FFE2A8" />
        </g>
      ) : null}
    </Svg>
  );
};

/* ------------------------------------------------------------------ skyline */
export const Skyline: React.FC<{ color: string; y?: number; seed?: string; windowColor?: string; lit?: number; tall?: number }> = ({
  color,
  y = 760,
  seed = "sky",
  windowColor = "#FFD27A",
  lit = 0.25,
  tall = 1,
}) => {
  const els: React.ReactNode[] = [];
  let x = -700;
  let i = 0;
  while (x < W + 700) {
    const w = 70 + random(`${seed}-w-${i}`) * 120;
    const h = (120 + random(`${seed}-h-${i}`) * 300) * tall;
    els.push(<rect key={`b${i}`} x={x} y={y - h} width={w} height={h + 400} fill={color} />);
    if (random(`${seed}-ant-${i}`) > 0.75)
      els.push(<rect key={`a${i}`} x={x + w / 2 - 2} y={y - h - 40} width={4} height={40} fill={color} />);
    for (let r = 0; r < Math.floor(h / 34); r++) {
      for (let c = 0; c < Math.floor(w / 26); c++) {
        if (random(`${seed}-win-${i}-${r}-${c}`) < lit)
          els.push(
            <rect
              key={`w${i}-${r}-${c}`}
              x={x + 10 + c * 26}
              y={y - h + 16 + r * 34}
              width={12}
              height={16}
              fill={windowColor}
              opacity={0.75}
            />,
          );
      }
    }
    x += w + 6;
    i++;
  }
  return <Svg>{els}</Svg>;
};

/* ------------------------------------------------------------------ forest */
export const Pines: React.FC<{
  color: string;
  y: number;
  seed?: string;
  size?: number;
  density?: number;
  shade?: string;
  span?: [number, number];
}> = ({ color, y, seed = "pine", size = 1, density = 1, shade, span = [-700, W + 700] }) => {
  const els: React.ReactNode[] = [];
  const step = 70 / density;
  let i = 0;
  for (let x = span[0]; x < span[1]; x += step * (0.6 + random(`${seed}-s-${i}`) * 0.8)) {
    const h = (180 + random(`${seed}-h-${i}`) * 200) * size;
    const w = h * 0.42;
    const yy = y + random(`${seed}-y-${i}`) * 30;
    els.push(
      <g key={i}>
        <rect x={x - 6 * size} y={yy - 30 * size} width={12 * size} height={40 * size} fill={shade ?? color} />
        <path
          d={`M ${x} ${yy - h} L ${x + w / 2} ${yy - h * 0.55} L ${x + w * 0.3} ${yy - h * 0.55} L ${x + w * 0.62} ${yy - h * 0.12} L ${x + w * 0.38} ${yy - h * 0.12} L ${x + w * 0.75} ${yy + 4} L ${x - w * 0.75} ${yy + 4} L ${x - w * 0.38} ${yy - h * 0.12} L ${x - w * 0.62} ${yy - h * 0.12} L ${x - w * 0.3} ${yy - h * 0.55} L ${x - w / 2} ${yy - h * 0.55} Z`}
          fill={color}
        />
        {shade ? (
          <path
            d={`M ${x} ${yy - h} L ${x + w / 2} ${yy - h * 0.55} L ${x + w * 0.3} ${yy - h * 0.55} L ${x + w * 0.62} ${yy - h * 0.12} L ${x + w * 0.38} ${yy - h * 0.12} L ${x + w * 0.75} ${yy + 4} L ${x} ${yy + 4} Z`}
            fill={shade}
          />
        ) : null}
      </g>,
    );
    i++;
  }
  return <Svg>{els}</Svg>;
};

export const Mountains: React.FC<{ color: string; y: number; snow?: string; seed?: string; height?: number }> = ({
  color,
  y,
  snow,
  seed = "mt",
  height = 380,
}) => {
  const pts: string[] = [];
  const caps: React.ReactNode[] = [];
  let x = -800;
  let i = 0;
  pts.push(`${x},${y + 200}`);
  while (x < W + 800) {
    const peakH = height * (0.5 + random(`${seed}-${i}`) * 0.5);
    const w = 260 + random(`${seed}-w-${i}`) * 260;
    pts.push(`${x + w / 2},${y - peakH}`);
    if (snow) {
      const px = x + w / 2;
      const py = y - peakH;
      caps.push(
        <path
          key={i}
          d={`M ${px} ${py} L ${px + w * 0.16} ${py + peakH * 0.22} L ${px + w * 0.05} ${py + peakH * 0.18} L ${px - w * 0.04} ${py + peakH * 0.26} L ${px - w * 0.16} ${py + peakH * 0.22} Z`}
          fill={snow}
        />,
      );
    }
    pts.push(`${x + w},${y - peakH * 0.25}`);
    x += w;
    i++;
  }
  pts.push(`${x},${y + 200}`);
  return (
    <Svg>
      <polygon points={pts.join(" ")} fill={color} />
      {caps}
    </Svg>
  );
};

/* ------------------------------------------------------------------ ground & road */
export const Ground: React.FC<{ color: string; y: number; color2?: string }> = ({ color, y, color2 }) => (
  <Svg>
    <rect x={-800} y={y} width={W + 1600} height={H - y + 400} fill={color} />
    {color2 ? <rect x={-800} y={y} width={W + 1600} height={10} fill={color2} /> : null}
  </Svg>
);

export const Road: React.FC<{ y: number; h?: number; color?: string; lineColor?: string; speed?: number; wet?: boolean }> = ({
  y,
  h = 220,
  color = "#26232B",
  lineColor = "#E9D9A6",
  speed = 0,
  wet,
}) => {
  const frame = useCurrentFrame();
  const off = (((frame * speed) % 220) + 220) % 220;
  return (
    <Svg>
      <rect x={-800} y={y} width={W + 1600} height={h} fill={color} />
      <rect x={-800} y={y} width={W + 1600} height={8} fill="#000" opacity={0.25} />
      {Array.from({ length: 22 }).map((_, i) => (
        <rect key={i} x={-800 + i * 220 - off} y={y + h / 2 - 5} width={110} height={10} rx={3} fill={lineColor} opacity={0.85} />
      ))}
      {wet ? <rect x={-800} y={y + 20} width={W + 1600} height={h - 40} fill="#FFFFFF" opacity={0.04} /> : null}
    </Svg>
  );
};

/* ------------------------------------------------------------------ lights */
export const StreetLamp: React.FC<{
  x: number;
  y: number;
  h?: number;
  color?: string;
  glow?: string;
  on?: number;
  cone?: boolean;
  flicker?: boolean;
}> = ({ x, y, h = 520, color = "#1A1620", glow = "#FFD27A", on = 1, cone = true, flicker }) => {
  const frame = useCurrentFrame();
  const id = useId("lamp");
  const fl = flicker ? (random(`fl-${Math.floor(frame / 3)}-${x}`) > 0.92 ? 0.35 : 1) : 1;
  const o = on * fl;
  return (
    <Svg>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={glow} stopOpacity={0.5 * o} />
          <stop offset="1" stopColor={glow} stopOpacity={0} />
        </linearGradient>
        <radialGradient id={`${id}-g`}>
          <stop offset="0" stopColor={glow} stopOpacity={0.8 * o} />
          <stop offset="1" stopColor={glow} stopOpacity={0} />
        </radialGradient>
      </defs>
      {cone ? <path d={`M ${x + 46} ${y - h + 22} L ${x + 260} ${y + 10} L ${x - 168} ${y + 10} Z`} fill={`url(#${id})`} /> : null}
      {cone ? <ellipse cx={x + 46} cy={y + 8} rx={230} ry={30} fill={glow} opacity={0.16 * o} /> : null}
      <rect x={x - 8} y={y - h} width={16} height={h} fill={color} />
      <path d={`M ${x} ${y - h} Q ${x + 10} ${y - h - 30} ${x + 46} ${y - h - 10}`} stroke={color} strokeWidth={12} fill="none" />
      <path d={`M ${x + 22} ${y - h - 6} L ${x + 70} ${y - h - 6} L ${x + 60} ${y - h + 18} L ${x + 32} ${y - h + 18} Z`} fill={color} />
      <ellipse cx={x + 46} cy={y - h + 20} rx={16} ry={6} fill={glow} opacity={o} />
      <circle cx={x + 46} cy={y - h + 22} r={70} fill={`url(#${id}-g)`} />
      <rect x={x - 18} y={y - 10} width={36} height={14} fill={color} />
    </Svg>
  );
};

export const LightCone: React.FC<{ x: number; y: number; w: number; h: number; color: string; opacity?: number; angle?: number }> = ({
  x,
  y,
  w,
  h,
  color,
  opacity = 0.35,
  angle = 0,
}) => {
  const id = useId("cone");
  return (
    <Svg>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color} stopOpacity={opacity} />
          <stop offset="1" stopColor={color} stopOpacity={0} />
        </linearGradient>
      </defs>
      <path
        d={`M ${x - 14} ${y} L ${x + 14} ${y} L ${x + w / 2} ${y + h} L ${x - w / 2} ${y + h} Z`}
        fill={`url(#${id})`}
        transform={`rotate(${angle} ${x} ${y})`}
      />
    </Svg>
  );
};

/* ------------------------------------------------------------------ architecture */
export const BrickWall: React.FC<{ x: number; y: number; w: number; h: number; color: string; mortar?: string; seed?: string }> = ({
  x,
  y,
  w,
  h,
  color,
  mortar = "#00000033",
  seed = "brick",
}) => {
  const id = useId("brick");
  return (
    <Svg>
      <defs>
        <pattern id={id} width={60} height={32} patternUnits="userSpaceOnUse" x={x} y={y}>
          <rect width={60} height={32} fill={color} />
          <path d="M 0 15 L 60 15 M 0 31 L 60 31 M 30 0 L 30 15 M 0 16 L 0 31 M 60 16 L 60 31" stroke={mortar} strokeWidth={3} />
        </pattern>
      </defs>
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id})`} />
      {Array.from({ length: 16 }).map((_, i) => (
        <rect
          key={i}
          x={x + random(`${seed}-x${i}`) * (w - 60)}
          y={y + Math.floor(random(`${seed}-y${i}`) * (h / 16)) * 16}
          width={28}
          height={13}
          fill="#000"
          opacity={0.08}
        />
      ))}
    </Svg>
  );
};

export const Room: React.FC<{ wall: string; wall2?: string; floor: string; floorY?: number; wainscot?: string; stripes?: boolean }> = ({
  wall,
  wall2,
  floor,
  floorY = 820,
  wainscot,
  stripes,
}) => {
  const id = useId("room");
  return (
    <Svg>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={wall2 ?? wall} />
          <stop offset="1" stopColor={wall} />
        </linearGradient>
      </defs>
      <rect x={-800} y={-300} width={W + 1600} height={floorY + 300} fill={`url(#${id})`} />
      {stripes
        ? Array.from({ length: 40 }).map((_, i) => (
            <rect key={i} x={-800 + i * 90} y={-300} width={34} height={floorY + 300} fill="#000" opacity={0.04} />
          ))
        : null}
      {wainscot ? <rect x={-800} y={floorY - 220} width={W + 1600} height={220} fill={wainscot} /> : null}
      {wainscot ? <rect x={-800} y={floorY - 226} width={W + 1600} height={10} fill="#000" opacity={0.18} /> : null}
      <rect x={-800} y={floorY} width={W + 1600} height={H - floorY + 400} fill={floor} />
      <rect x={-800} y={floorY} width={W + 1600} height={14} fill="#000" opacity={0.25} />
      {Array.from({ length: 30 }).map((_, i) => (
        <rect key={`f${i}`} x={-800 + i * 140} y={floorY + 14} width={2} height={H - floorY} fill="#000" opacity={0.08} />
      ))}
    </Svg>
  );
};

export const WindowFrame: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  outside: string;
  frame?: string;
  blinds?: number;
  moon?: boolean;
  open?: number;
  glow?: string;
}> = ({ x, y, w, h, outside, frame = "#E9E1D2", blinds = 0, moon, open = 0, glow }) => {
  const slats = Math.floor(h / 18);
  return (
    <Svg>
      <rect x={x - 14} y={y - 14} width={w + 28} height={h + 28} rx={4} fill={frame} />
      <rect x={x} y={y} width={w} height={h} fill={outside} />
      {moon ? <circle cx={x + w * 0.7} cy={y + h * 0.3} r={Math.min(w, h) * 0.12} fill="#FFF4DA" /> : null}
      {glow ? <rect x={x} y={y} width={w} height={h} fill={glow} opacity={0.25} /> : null}
      <rect x={x} y={y + h / 2 - 4 - open * h * 0.45} width={w} height={8} fill={frame} />
      <rect x={x + w / 2 - 4} y={y} width={8} height={h} fill={frame} />
      {blinds > 0
        ? Array.from({ length: Math.ceil(slats * blinds) }).map((_, i) => (
            <rect key={i} x={x - 4} y={y + i * 18} width={w + 8} height={15} fill="#E6DCC6" stroke="#B9AD94" strokeWidth={1} />
          ))
        : null}
      {blinds > 0 ? <rect x={x - 6} y={y + Math.ceil(slats * blinds) * 18 - 4} width={w + 12} height={8} fill="#B9AD94" /> : null}
      <rect x={x - 22} y={y + h + 10} width={w + 44} height={14} rx={3} fill={frame} />
    </Svg>
  );
};

export const Bookshelf: React.FC<{ x: number; y: number; w: number; h: number; seed?: string; wood?: string }> = ({
  x,
  y,
  w,
  h,
  seed = "shelf",
  wood = "#5A3A28",
}) => {
  const rows = Math.floor(h / 120);
  const els: React.ReactNode[] = [];
  const cols = ["#8C2F2B", "#2F4E7A", "#C9A36B", "#3F6B4A", "#6B4A7A", "#B8612F", "#E9DCC2", "#3A3A44"];
  for (let r = 0; r < rows; r++) {
    let bx = x + 14;
    let k = 0;
    while (bx < x + w - 30) {
      const bw = 14 + random(`${seed}-bw-${r}-${k}`) * 18;
      const bh = 70 + random(`${seed}-bh-${r}-${k}`) * 36;
      const lean = random(`${seed}-l-${r}-${k}`) > 0.94 ? 8 : 0;
      els.push(
        <rect
          key={`${r}-${k}`}
          x={bx}
          y={y + r * 120 + 116 - bh}
          width={bw}
          height={bh}
          fill={cols[Math.floor(random(`${seed}-c-${r}-${k}`) * cols.length)]}
          transform={lean ? `rotate(${lean} ${bx} ${y + r * 120 + 116})` : undefined}
        />,
      );
      bx += bw + 2;
      k++;
    }
  }
  return (
    <Svg>
      <rect x={x} y={y} width={w} height={h} fill={wood} />
      <rect x={x + 10} y={y + 6} width={w - 20} height={h - 12} fill="#2A1C14" />
      {els}
      {Array.from({ length: rows + 1 }).map((_, r) => (
        <rect key={`s${r}`} x={x} y={y + r * 120 + 116} width={w} height={12} fill={wood} />
      ))}
    </Svg>
  );
};

/** Generic house/building facade with windows; used for sorority, apartments, library, precinct. */
export const Facade: React.FC<{
  x: number;
  y: number;
  w: number;
  h: number;
  color: string;
  shade?: string;
  roof?: string;
  rows?: number;
  cols?: number;
  litSeed?: string;
  lit?: number;
  windowLit?: string;
  windowDark?: string;
  door?: boolean;
  columns?: boolean;
  sign?: string;
  signColor?: string;
  gable?: boolean;
  brick?: boolean;
  blinds?: number[];
}> = ({
  x,
  y,
  w,
  h,
  color,
  shade,
  roof,
  rows = 3,
  cols = 5,
  litSeed = "fac",
  lit = 0.5,
  windowLit = "#FFD27A",
  windowDark = "#1D2236",
  door = true,
  columns,
  sign,
  signColor = "#F3E6C8",
  gable,
  brick,
  blinds,
}) => {
  const els: React.ReactNode[] = [];
  const ww = (w - 80) / cols;
  const wh = (h - 120) / rows;
  for (let r = 0; r < rows; r++)
    for (let c = 0; c < cols; c++) {
      if (door && r === rows - 1 && c === Math.floor(cols / 2)) continue;
      const on = random(`${litSeed}-${r}-${c}`) < lit;
      const wx = x + 40 + c * ww + ww * 0.18;
      const wy = y + 50 + r * wh + wh * 0.15;
      const idx = r * cols + c;
      const bl = blinds ? blinds[idx % blinds.length] : 0;
      els.push(
        <g key={`${r}-${c}`}>
          <rect x={wx - 6} y={wy - 6} width={ww * 0.64 + 12} height={wh * 0.62 + 12} fill={shade ?? "#00000040"} />
          <rect x={wx} y={wy} width={ww * 0.64} height={wh * 0.62} fill={on ? windowLit : windowDark} />
          {bl > 0 ? <rect x={wx} y={wy} width={ww * 0.64} height={wh * 0.62 * bl} fill="#E6DCC6" /> : null}
          {bl > 0
            ? Array.from({ length: Math.floor((wh * 0.62 * bl) / 10) }).map((_, k) => (
                <rect key={k} x={wx} y={wy + k * 10 + 8} width={ww * 0.64} height={2} fill="#B9AD94" />
              ))
            : null}
          <rect x={wx + ww * 0.32 - 2} y={wy} width={4} height={wh * 0.62} fill={shade ?? "#00000040"} />
        </g>,
      );
    }
  return (
    <Svg>
      <rect x={x} y={y} width={w} height={h} fill={color} />
      {brick ? (
        <g opacity={0.25}>
          {Array.from({ length: Math.floor(h / 26) }).map((_, i) => (
            <rect key={i} x={x} y={y + i * 26} width={w} height={2} fill="#000" />
          ))}
        </g>
      ) : null}
      {gable ? (
        <path d={`M ${x - 30} ${y} L ${x + w / 2} ${y - h * 0.35} L ${x + w + 30} ${y} Z`} fill={roof ?? shade ?? "#2A1D24"} />
      ) : (
        <rect x={x - 16} y={y - 24} width={w + 32} height={28} fill={roof ?? shade ?? "#2A1D24"} />
      )}
      {els}
      {door ? (
        <g>
          <rect x={x + w / 2 - 46} y={y + h - 150} width={92} height={150} fill={shade ?? "#3A2418"} />
          <rect x={x + w / 2 - 36} y={y + h - 140} width={72} height={140} fill="#4A2E1E" />
          <circle cx={x + w / 2 + 22} cy={y + h - 70} r={5} fill="#D9B35A" />
        </g>
      ) : null}
      {columns
        ? [0.3, 0.42, 0.58, 0.7].map((f, i) => <rect key={i} x={x + w * f - 12} y={y + h - 230} width={24} height={230} fill="#F2EDE2" />)
        : null}
      {sign ? (
        <g>
          <rect x={x + w / 2 - sign.length * 13 - 20} y={y + 10} width={sign.length * 26 + 40} height={46} fill="#00000055" />
          <text
            x={x + w / 2}
            y={y + 44}
            textAnchor="middle"
            fontFamily="Anton, Impact, sans-serif"
            fontSize={30}
            letterSpacing={6}
            fill={signColor}
          >
            {sign}
          </text>
        </g>
      ) : null}
    </Svg>
  );
};

export const Fence: React.FC<{ y: number; color: string }> = ({ y, color }) => (
  <Svg>
    <rect x={-800} y={y - 70} width={W + 1600} height={8} fill={color} />
    <rect x={-800} y={y - 30} width={W + 1600} height={8} fill={color} />
    {Array.from({ length: 70 }).map((_, i) => (
      <rect key={i} x={-800 + i * 54} y={y - 90} width={10} height={90} fill={color} />
    ))}
  </Svg>
);

export const Lake: React.FC<{ y: number; color: string; color2: string; sparkle?: string }> = ({
  y,
  color,
  color2,
  sparkle = "#FFFFFF",
}) => {
  const frame = useCurrentFrame();
  const id = useId("lake");
  const ph = ((frame % 120) / 120) * Math.PI * 2; // 2 s seamless ripple loop
  return (
    <Svg>
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={color2} />
          <stop offset="1" stopColor={color} />
        </linearGradient>
      </defs>
      <rect x={-800} y={y} width={W + 1600} height={H - y + 400} fill={`url(#${id})`} />
      {Array.from({ length: 36 }).map((_, i) => {
        const rx = -700 + random(`lk-x-${i}`) * (W + 1400);
        const ry = y + 20 + random(`lk-y-${i}`) * (H - y);
        const o = 0.15 + 0.35 * Math.abs(Math.sin(ph + i));
        return (
          <rect
            key={i}
            x={rx + Math.sin(ph + i) * 12}
            y={ry}
            width={60 + random(`lk-w-${i}`) * 90}
            height={3}
            rx={2}
            fill={sparkle}
            opacity={o}
          />
        );
      })}
    </Svg>
  );
};

export const PoliceTape: React.FC<{ y: number; progress: number; angle?: number; text?: string }> = ({
  y,
  progress,
  angle = -4,
  text = "POLICE LINE  DO NOT CROSS",
}) => {
  const len = (W + 400) * progress;
  return (
    <Svg>
      <g transform={`rotate(${angle} ${W / 2} ${y})`}>
        <rect x={-200} y={y - 30} width={len} height={60} fill="#F4C21B" />
        <rect x={-200} y={y - 30} width={len} height={6} fill="#1A1A1A" />
        <rect x={-200} y={y + 24} width={len} height={6} fill="#1A1A1A" />
        <clipPath id={`tape-${y}`}>
          <rect x={-200} y={y - 30} width={len} height={60} />
        </clipPath>
        <g clipPath={`url(#tape-${y})`}>
          {Array.from({ length: 5 }).map((_, i) => (
            <text
              key={i}
              x={-160 + i * 520}
              y={y + 12}
              fontFamily="Anton, Impact, sans-serif"
              fontSize={32}
              letterSpacing={4}
              fill="#1A1A1A"
            >
              {text}
            </text>
          ))}
        </g>
      </g>
    </Svg>
  );
};
