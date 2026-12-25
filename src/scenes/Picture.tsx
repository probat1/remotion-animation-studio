import React from "react";
import { useCurrentFrame } from "remotion";
import * as Buildings from "../components/Buildings";
import * as Electronics from "../components/Electronics";
import * as Everyday from "../components/Everyday";
import * as Icons from "../components/Icons";
import * as MoreAnimals from "../components/MoreAnimals";
import * as MoreVehicles from "../components/MoreVehicles";
import * as Nature from "../components/Nature";
import { Expression, LOOKS, POSES, PuppetCharacter, mixPose } from "../components/PuppetCharacter";
import * as Space from "../components/Space";
import { Box, PICTURES, PictureName } from "../storyboard/pictures";
import { COMIC_SNAP, breathe, sp } from "../theme";

/* =============================================================================
 * Picture: draws anything a storyboard can name, scaled to fit a given space.
 * ========================================================================== */
/** The drawing behind each name. TypeScript complains if one is missing. */
const DRAWINGS: Record<PictureName, React.FC> = {
  battery: Electronics.Battery,
  resistor: Electronics.Resistor,
  led: Electronics.Led,
  ledOff: () => <Electronics.Led on={false} />,
  ledBurnt: () => <Electronics.Led burnt />,
  capacitor: Electronics.Capacitor,
  switch: Electronics.Switch,
  transistor: Electronics.Transistor,
  microcontroller: Electronics.Microcontroller,
  breadboard: Electronics.Breadboard,
  tick: Icons.TickIcon,
  cross: Icons.CrossIcon,
  question: Icons.QuestionIcon,
  warning: Icons.ExclaimIcon,
  star: Icons.StarIcon,
  lightbulb: Icons.LightbulbIcon,
  heart: Icons.HeartIcon,
  thumb: Icons.ThumbIcon,
  eye: Icons.EyeIcon,
  clock: Icons.ClockIcon,
  mapPin: Icons.MapPin,
  lock: Icons.LockIcon,
  mail: Icons.MailIcon,
  bell: Icons.BellIcon,
  play: Icons.PlayIcon,
  cursor: Icons.CursorIcon,
  trend: Icons.TrendArrow,
  barChart: Icons.BarChartIcon,
  pieChart: Icons.PieIcon,
  coin: Icons.CoinIcon,
  radioactive: Icons.RadioactiveIcon,
  poison: Icons.PoisonIcon,
  fire: Icons.FlameIcon,
  snowflake: Icons.SnowflakeIcon,
  shield: Icons.ShieldIcon,
  gear: Icons.GearIcon,
  person: Icons.PersonIcon,
  people: Icons.PeopleGrid,
  boom: Icons.BoomIcon,
  sleep: Icons.Zzz,
  dizzy: Icons.DizzyStars,
  laptop: Everyday.LaptopOpen,
  computer: Everyday.DesktopComputer,
  phone: Everyday.BigPhone,
  gears: Everyday.Gears,
  magnet: Everyday.Magnet,
  compass: Everyday.Compass,
  microscope: Everyday.Microscope,
  telescope: Everyday.Telescope,
  flask: Everyday.Flask,
  testTubes: Everyday.TestTubes,
  books: Everyday.BookStack,
  openBook: Everyday.OpenBook,
  pencil: Everyday.Pencil,
  calculator: Everyday.Calculator,
  headphones: Everyday.Headphones,
  server: Everyday.ServerRack,
  robotArm: Everyday.RobotArm,
  satelliteDish: Everyday.SatelliteDish,
  globe: Everyday.DeskGlobe,
  trafficLight: Everyday.TrafficLight,
  hourglass: Everyday.Hourglass,
  alarmClock: Everyday.AlarmClock,
  trophy: Everyday.Trophy,
  medal: Everyday.Medal,
  gift: Everyday.GiftBox,
  cash: Everyday.CashStack,
  moneyBag: Everyday.MoneyBag,
  gold: Everyday.GoldBars,
  key: Everyday.KeyGold,
  safe: Everyday.BankSafe,
  coffee: Everyday.CoffeeCup,
  toolbox: Everyday.Toolbox,
  plant: Everyday.PottedPlant,
  stopSign: Everyday.StopSign,
  camera: Everyday.PhotoCamera,
  radio: Everyday.Radio,
  television: Everyday.Television,
  fridge: Everyday.Fridge,
  bed: Everyday.BunkBed,
  scales: Everyday.JusticeScales,
  pills: Everyday.PillBottle,
  skull: Everyday.Skull,
  pizza: Everyday.PizzaSlice,
  burger: Everyday.Burger,
  football: Everyday.SoccerBall,
  dumbbell: Everyday.Dumbbell,
  waterDrop: Nature.WaterDrop,
  flame: Nature.Flame,
  crystal: Nature.Crystal,
  palm: Nature.Palm,
  earth: Space.Earth,
  moon: Space.MoonBall,
  sun: Space.SunBall,
  redPlanet: Space.RedPlanet,
  ringedPlanet: Space.RingedPlanet,
  rocket: Space.Rocket,
  satellite: Space.Satellite,
  blackHole: Space.BlackHole,
  dog: MoreAnimals.Dog,
  cat: MoreAnimals.HouseCat,
  bee: MoreAnimals.Bee,
  butterfly: MoreAnimals.Butterfly,
  fish: MoreAnimals.Fish,
  penguin: MoreAnimals.Penguin,
  elephant: MoreAnimals.Elephant,
  dinosaur: MoreAnimals.Dinosaur,
  rabbit: MoreAnimals.Rabbit,
  car: MoreVehicles.FamilyCar,
  bus: MoreVehicles.Bus,
  bicycle: MoreVehicles.Bicycle,
  airplane: MoreVehicles.Airliner,
  train: MoreVehicles.BulletTrain,
  drone: MoreVehicles.Drone,
  ship: MoreVehicles.CargoShip,
  house: Buildings.Cottage,
  factory: Buildings.Factory,
  powerPlant: Buildings.PowerPlant,
  skyscraper: Buildings.Skyscraper,
  school: Buildings.School,
  hospital: Buildings.Hospital,
};
/** With both arms up, whatever the character holds would swing out of the picture. */
const HANDS_UP = ["cheer", "handsUp"];
/** Room for a character with a tall hat and something in each hand. */
const CHARACTER: Box = [-150, -470, 300, 485];

export interface PictureProps {
  name: string;
  /** Centre of the space, and its size. The drawing keeps its proportions. */
  x: number;
  y: number;
  w: number;
  h: number;
  /** Frame on which it pops in. */
  at?: number;
  pose?: string;
  expression?: Expression;
}

export const Picture: React.FC<PictureProps> = ({ name, x, y, w, h, at = 0, pose, expression = "smile" }) => {
  const frame = useCurrentFrame();
  if (frame < at) return null;
  const drawing = name in PICTURES ? (name as PictureName) : null;
  const [left, top, bw, bh] = drawing ? PICTURES[drawing] : CHARACTER;
  const pop = sp(frame, at, COMIC_SNAP);
  const fit = Math.min(w / bw, h / bh) * Math.max(0.001, pop);
  // Objects float a little so the frame is never still. Characters breathe on their own.
  const float = drawing ? breathe(frame, 0.3, h * 0.012) : 0;
  const Drawing = drawing && DRAWINGS[drawing];
  return (
    <g transform={`translate(${x} ${y + float}) scale(${fit}) translate(${-left - bw / 2} ${-top - bh / 2})`}>
      {Drawing ? (
        <Drawing />
      ) : (
        <PuppetCharacter
          id={name}
          look={LOOKS[name]}
          x={0}
          y={0}
          expression={expression}
          {...(pose && HANDS_UP.includes(pose) ? { hold: "none", holdLeft: "none" } : {})}
          {...(pose ? { poseAt: (f: number) => mixPose(POSES.idle, POSES[pose], sp(f, at + 8, COMIC_SNAP)) } : {})}
        />
      )}
    </g>
  );
};
