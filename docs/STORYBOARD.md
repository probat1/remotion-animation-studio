# Storyboard format

A storyboard is one JSON file. It has a few settings and a list of scenes. Check it at any time, without rendering:

```
npm run validate -- examples/my-video.json
```

The rules live in [src/storyboard/schema.ts](../src/storyboard/schema.ts). The two files in [examples](../examples) are good starting points.

## Settings

| Field | Values | If left out |
| --- | --- | --- |
| `title` | Name of the video, up to 80 characters | required |
| `format` | `wide` (1920x1080) or `vertical` (1080x1920) | `wide` |
| `palette` | `gold`, `indigo`, `crimson`, `dawn` | `indigo` |
| `music` | `true` or `false` | `true` |
| `sounds` | `true` or `false` | `true` |
| `voice` | A Gemini voice such as `Puck`, or a Microsoft voice whose name ends in `Neural` | `Puck` |
| `voiceStyle` | How a Gemini voice should read, up to 300 characters | warm, lively, slightly brisk |
| `captions` | `true` or `false`. Shows the spoken words | `true` |
| `scenes` | The list of scenes, in order | required |

The length of the video is the sum of the scenes. You never set it yourself.

## Every scene

| Field | Values | If left out |
| --- | --- | --- |
| `id` | Lowercase words with dashes, different for every scene | required |
| `type` | `title`, `text-visual`, `list`, `comparison`, `diagram`, `outro` | required |
| `duration` | 2 to 20 seconds | required |
| `motion` | `push-in`, `pull-out`, `pan-left`, `pan-right`, `hold` | `push-in` |
| `transition` | `flash`, `cut`, `fade`, `wipe`, `iris`. It plays at the start of the scene | `flash` |
| `background` | `rays`, `sky` or a set from the list below | `rays` |
| `say` | What the voice says, up to 400 characters | silent |

Put stars around a word in a heading to make it gold: `"Why every LED needs a *resistor*"`.

A scene must be long enough to read: half a second plus one second for every 25 letters. The checker tells you when it is not.

## Voiceover

1. Write `say` for the scenes that need it. Do not read the screen aloud: the text shows the main point, and the voice explains it.
2. Run `npm run voice -- examples/my-video.json`. To use a recording of your own, add `--from my-voice.wav` and leave about a second of silence between scenes.
3. Listen in `npm run dev`.

A scene gets longer when its voice needs more time than `duration`. If you change a `say` text, that scene goes silent until you run the command again; `npm run validate` tells you which scenes have no voice. Add `--again` to record the same words once more. The audio lands in `public/voice` and is not committed.

## Scene types

Fields marked ? are optional. Numbers are the most characters allowed.

| Type | Fields |
| --- | --- |
| `title` | `heading` (44), `sub`? (70), `visual`?, `pose`?, `expression`? |
| `text-visual` | `heading` (36), `body` (150), `visual`, `side`? (`left` or `right`, for the picture in the wide format), `pose`?, `expression`? |
| `list` | `heading` (40), `items`: 2 to 5 of { `text` (50), `visual`? } |
| `comparison` | `heading` (40), `left` and `right`: { `label` (22), `visual`, `points`? (up to 3, 28 each), `verdict`? (`good`, `bad` or `none`) } |
| `diagram` | `heading` (40), `nodes`: 2 to 5 of { `label` (18), `visual` }, `loop`? (`true` draws an arrow back to the start), `caption`? (80) |
| `outro` | `heading` (44), `sub`? (70), `visual`?, `pose`?, `expression`? |

`pose` and `expression` only matter when the picture is a character.

- Poses: `idle` `wave` `point` `shrug` `think` `hips` `present` `cheer` `handsUp` `accuse`
- Expressions: `neutral` `smile` `smirk` `grin` `shock` `worried` `angry` `sad` `focused` `squint`

## Pictures

`visual` takes any name below.

![Every storyboard picture with its name](images/storyboard-pictures.jpg)

`battery` `resistor` `led` `ledOff` `ledBurnt` `capacitor` `switch` `transistor` `microcontroller` `breadboard` `tick` `cross` `question` `warning` `star` `lightbulb` `heart` `thumb` `eye` `clock` `mapPin` `lock` `mail` `bell` `play` `cursor` `trend` `barChart` `pieChart` `coin` `radioactive` `poison` `fire` `snowflake` `shield` `gear` `person` `people` `boom` `sleep` `dizzy` `laptop` `computer` `phone` `gears` `magnet` `compass` `microscope` `telescope` `flask` `testTubes` `books` `openBook` `pencil` `calculator` `headphones` `server` `robotArm` `satelliteDish` `globe` `trafficLight` `hourglass` `alarmClock` `trophy` `medal` `gift` `cash` `moneyBag` `gold` `key` `safe` `coffee` `toolbox` `plant` `stopSign` `camera` `radio` `television` `fridge` `bed` `scales` `pills` `skull` `pizza` `burger` `football` `dumbbell` `waterDrop` `flame` `crystal` `palm` `earth` `moon` `sun` `redPlanet` `ringedPlanet` `rocket` `satellite` `blackHole` `dog` `cat` `bee` `butterfly` `fish` `penguin` `elephant` `dinosaur` `rabbit` `car` `bus` `bicycle` `airplane` `train` `drone` `ship` `house` `factory` `powerPlant` `skyscraper` `school` `hospital`

### Characters

Modern people: `suit` `casual` `jumpsuit` `detective` `detective2` `cop` `trooper` `guard` `womanA` `womanB` `womanC` `womanD` `womanE` `judge` `politician` `scientist` `tourist` `judge2` `judge3` `judge4` `judge5` `judge6` `judge7` `judge8` `lawyer` `lawyer2` `lawyer3` `lawyer4` `lawyer5` `courtArtist` `jurorMan` `jurorWoman` `bailiff` `detective3` `detective4` `detective5` `sleuth` `cop2` `cop3` `cop4` `securityGuard` `agent` `prisoner` `burglar` `firefighter` `firefighter2` `paramedic` `soldier` `soldier2` `general` `pilot` `aviator` `shipCaptain` `doctor` `doctor2` `doctor3` `surgeon` `nurse` `nurse2` `dentist` `scientist2` `madScientist` `professor` `astronaut` `astronaut2` `teacher` `teacher2` `student` `student2` `graduate` `businesswoman` `businessman` `tycoon` `officeWorker` `reporter` `reporter2` `photographer` `influencer` `programmer` `gamer` `mechanic` `builder` `builder2` `plumber` `farmer2` `gardener` `mailCarrier` `chef` `chef2` `waiter` `barista` `butcher` `painter` `musician` `rocker` `singer` `magician` `clown` `spaceTourist` `athlete` `footballer` `runner` `coach` `boxer` `cyclist` `teen` `teen2` `hipster` `punkGirl` `dad` `mum` `grandma` `grandma2` `grandpa` `grandpa2` `boy` `boy2` `girl` `girl2` `girl3` `toddler` `hijabWoman` `sariWoman` `kimonoWoman` `bride` `groom` `hiker` `beachGuy` `rainyDay` `partyGuest` `fan`

History and royalty: `celt` `villager` `roman` `saxon` `viking` `craftsman` `king` `knight` `lord` `bishop` `bishop2` `monk` `monk2` `monk3` `hooded` `hooded2` `townswoman` `townsman` `gentleman` `gentleman2` `gentleman3` `statesman` `worker` `workerWoman` `pharaoh` `labourer` `labourer2` `labourer3` `boatman` `ancientBaker` `archaeologist` `archaeologist2` `stonemason` `stonemason2` `sultan` `shah` `merchant` `merchantWoman` `merchant2` `emperor` `emperor2` `cityWoman` `cityMan` `desertRider` `caliph` `adviser` `emperor3` `emperor4` `emperor5` `gladiator` `gladiator2` `lionHunter` `senator` `senator2` `romanWoman` `romanWoman2` `citizen` `sailor` `knight2` `bishop3` `naturalist` `featherKing` `featherQueen` `jungleVillager` `jungleWoman` `jungleVillager2` `jungleWarrior` `featherKing2` `snakeWarrior` `explorer` `warriorQueen` `king2` `youngWarrior` `clansman` `clanswoman` `clansman2` `monk4` `farmer` `queen` `queen2` `queen3` `king3` `king4` `princess` `prince` `jester` `plateKnight` `plateKnight2` `samurai` `ninja` `swordMaster` `pirate` `pirate2` `pirate3` `cowboy` `cowgirl` `sheriff` `goldMiner` `victorianLady` `victorianGent` `flapper` `gangster` `suffragist` `inventor` `railwayMan` `hoplite` `philosopher` `caveman` `cavewoman` `steppeArcher` `forestArcher` `mountainVillager` `mariachi` `nun` `vicar`

Fantasy, robots and animals: `wizard` `wizard2` `witch` `witch2` `vampire` `vampireQueen` `patchMonster` `mummy` `zombie` `skeleton` `angel` `imp` `fairy` `elf` `workshopElf` `goblin` `dwarf` `giftGiver` `superhero` `superheroine` `villain` `rocketGirl` `goldStatue` `marbleStatue` `robot` `robot2` `robot3` `alien` `alien2` `catPerson` `catDetective` `dogPerson` `dogCop` `bearPerson` `pandaPerson` `foxPerson` `foxLady` `rabbitPerson` `lionKing` `lionJudge` `pigPerson` `frogPerson` `mousePerson` `wolfPerson`

Pictures of them all are in the [README](../README.md).

## Sets

`Classroom` `HospitalRoom` `Kitchen` `LivingRoom` `ThroneRoom` `ScienceLab` `Museum` `SpaceshipBridge` `CityStreet` `Beach` `Farm` `Desert` `NightLot` `Campus` `LibraryInterior` `NightAlley` `Highway` `DeepForest` `Office` `Bedroom` `Bar` `LakePark` `Courtroom` `Suburb`

## A picture is missing?

1. Draw it as an SVG component in `src/components`, centred on its origin. Copy the way `Electronics.tsx` does it.
2. Add its name and its box, `[left, top, width, height]`, to `src/storyboard/pictures.ts`.
3. Add the drawing to `DRAWINGS` in `src/scenes/Picture.tsx`.
4. Add the name to this page. `npm run check` fails if you forget.
