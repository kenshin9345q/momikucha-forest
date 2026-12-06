const canvas = document.querySelector("#game");
const ctx = canvas.getContext("2d");
const areaNameEl = document.querySelector("#areaName");
const scoreEl = document.querySelector("#scoreValue");
const breathBar = document.querySelector("#stiffnessBar");
const startPanel = document.querySelector("#startPanel");
const startButton = document.querySelector("#startButton");
const soundButton = document.querySelector("#soundButton");
const eventToast = document.querySelector("#eventToast");
const directionButtons = document.querySelectorAll(".direction-button");
const breathButton = document.querySelector("#braceButton");
const diaryDialog = document.querySelector("#diaryDialog");
const diaryTitle = document.querySelector("#diaryTitle");
const diaryList = document.querySelector("#diaryList");
const diaryClosing = document.querySelector("#diaryClosing");
const againButton = document.querySelector("#againButton");
let assetsCanRedraw = false;
const assetVersion = "forms-opaque-3";

const imageFiles = {
  bgRiver: "assets/backgrounds/river.webp",
  bgMeadow: "assets/backgrounds/meadow.webp",
  bgForest: "assets/backgrounds/forest.webp",
  bgNight: "assets/backgrounds/night.webp",
  bgMorning: "assets/backgrounds/morning.webp",
  visionRiver: "assets/visions/river.webp",
  visionMeadow: "assets/visions/meadow.webp",
  visionForest: "assets/visions/forest.webp",
  visionNight: "assets/visions/night.webp",
  visionMorning: "assets/visions/morning.webp",
  girl: "assets/salarywoman-stage-1.png",
  playerStage1: "assets/salarywoman-stage-1.png",
  playerStage2: "assets/salarywoman-stage-2.png",
  playerStage3: "assets/salarywoman-stage-3.png",
  playerStage4: "assets/salarywoman-stage-4.png",
  playerStage5: "assets/salarywoman-stage-5.png",
  playerStage6: "assets/salarywoman-stage-6.png",
  playerStage7: "assets/salarywoman-stage-7.png",
  playerStage8: "assets/salarywoman-stage-8.png",
  playerStage9: "assets/salarywoman-stage-9.png",
  playerStage10: "assets/salarywoman-stage-10.png",
  formButterfly: "assets/salarywoman-form-butterfly.png",
  formLadybug: "assets/salarywoman-form-ladybug.png",
  formFirefly: "assets/salarywoman-form-firefly.png",
  formBubble: "assets/salarywoman-form-bubble.png",
  formMoonMoth: "assets/salarywoman-form-moon-moth.png",
  formDandelion: "assets/salarywoman-form-dandelion.png",
  formClover: "assets/salarywoman-form-clover.png",
  formAcorn: "assets/salarywoman-form-acorn.png",
  formFlower: "assets/salarywoman-form-flower.png",
  formLeaf: "assets/salarywoman-form-leaf.png",
  formMoss: "assets/salarywoman-form-moss.png",
  formDragonfly: "assets/salarywoman-form-dragonfly.png",
  formFish: "assets/salarywoman-form-fish.png",
  formFrog: "assets/salarywoman-form-frog.png",
  formSnail: "assets/salarywoman-form-snail.png",
  formGoldfish: "assets/salarywoman-form-goldfish.png",
  formRaindrop: "assets/salarywoman-form-raindrop.png",
  formSunbeam: "assets/salarywoman-form-sunbeam.png",
  formSporecloud: "assets/salarywoman-form-sporecloud.png",
  formFern: "assets/salarywoman-form-fern.png",
  formWindribbon: "assets/salarywoman-form-windribbon.png",
  formPetaltornado: "assets/salarywoman-form-petaltornado.png",
  formSeedpod: "assets/salarywoman-form-seedpod.png",
  formGrasswhirl: "assets/salarywoman-form-grasswhirl.png",
  formMoonbubble: "assets/salarywoman-form-moonbubble.png",
  formFlowerbell: "assets/salarywoman-form-flowerbell.png",
  formPollen: "assets/salarywoman-form-pollen.png",
  formWatersplash: "assets/salarywoman-form-watersplash.png",
  formMorninglight: "assets/salarywoman-form-morninglight.png",
  formFeather: "assets/salarywoman-form-feather.png",
  formTinyplanet: "assets/salarywoman-form-tinyplanet.png",
  formWhirlpool: "assets/salarywoman-form-whirlpool.png",
  greenLeaf: "assets/green-leaf.png",
  yellowLeaf: "assets/yellow-leaf.png",
  petal: "assets/petal.png",
  bubble: "assets/bubble.png",
  sunbeam: "assets/sunbeam.png",
  feather: "assets/feather.png",
  acorn: "assets/acorn.png",
  mossStone: "assets/moss-stone.png",
  wind: "assets/wind.png",
  waterGrass: "assets/water-grass.png",
  spore: "assets/spore.png",
  fireflies: "assets/fireflies.png",
  whiteFlower: "assets/white-flower.png",
  leafHat: "assets/leaf-hat.png",
  flowerCrown: "assets/flower-crown.png",
  petalSwirl: "assets/petal-swirl.png",
  bubbleCluster: "assets/bubble-cluster.png",
  dandelion: "assets/dandelion.png",
  fireflyRibbon: "assets/firefly-ribbon.png",
  moonbeam: "assets/moonbeam.png",
  rainSparkle: "assets/rain-sparkle.png",
  seedPod: "assets/seed-pod.png",
  acornShower: "assets/acorn-shower.png",
  fern: "assets/fern.png",
  softWind: "assets/soft-wind.png",
  mossPuff: "assets/moss-puff.png",
  mushroomSpores: "assets/mushroom-spores.png",
  streamSplash: "assets/stream-splash.png",
  clover: "assets/clover.png",
  flowerBunch: "assets/flower-bunch.png",
  grassWhirl: "assets/grass-whirl.png",
  waterFish: "assets/water-fish.png",
  butterfly: "assets/butterfly.png",
  dragonfly: "assets/dragonfly.png",
  tinyFish: "assets/tiny-fish.png",
  fireflyFriends: "assets/firefly-friends.png",
  ladybug: "assets/ladybug.png",
  snailLeaf: "assets/snail-leaf.png",
  moonMoth: "assets/moon-moth.png",
  lilyFrog: "assets/lily-frog.png",
  goldfish: "assets/goldfish.png",
  pollinator: "assets/pollinator.png",
  seedCreature: "assets/seed-creature.png",
  glowTadpole: "assets/glow-tadpole.png",
  obsLeaf: "assets/observations/leaf.png",
  obsBubble: "assets/observations/bubble.png",
  obsMossStone: "assets/observations/moss-stone.png",
  obsFeather: "assets/observations/feather.png",
  obsAcorn: "assets/observations/acorn.png",
  obsFlower: "assets/observations/flower.png",
  obsPetal: "assets/observations/petal.png",
  obsSunbeam: "assets/observations/sunbeam.png",
  obsWind: "assets/observations/wind.png",
  obsWaterGrass: "assets/observations/water-grass.png",
  obsFireflies: "assets/observations/fireflies.png",
};

const images = Object.fromEntries(
  Object.entries(imageFiles).map(([key, src]) => {
    const image = new Image();
    image.addEventListener("load", () => {
      if (assetsCanRedraw && !state.running) draw();
    });
    image.src = `${src}?v=${assetVersion}`;
    return [key, image];
  }),
);

const areas = [
  {
    name: "川のうで",
    bg: "bgRiver",
    vision: "visionRiver",
    audio: "river",
    sky: ["#c7e2dc", "#77b3bc"],
    water: "#6caebd",
    bank: "#8db36f",
    gifts: ["葉っぱの帽子", "泡の群れ", "川の光", "水の小魚", "小魚のきらめき", "流れる花びら", "月の泡", "黄色い葉っぱ", "大きな雨粒"],
    rushes: ["水しぶき", "草の渦", "小さな渦", "泡の群れ", "金魚の流れ", "光るおたま", "やわらかい渦潮", "水しぶきの王冠"],
    diary: "川のうでに、葉っぱと泡ごとすうっと運ばれた。",
  },
  {
    name: "ひらけた草原",
    bg: "bgMeadow",
    vision: "visionMeadow",
    audio: "meadow",
    sky: ["#becdc0", "#77956f"],
    water: "#6f987e",
    bank: "#5f7f58",
    gifts: ["花冠", "花びらの渦", "雨のきらめき", "小さな羽根", "クローバーの束", "白い花束", "たんぽぽの綿毛", "白い蝶", "てんとう虫", "白い花ベル", "花粉の光"],
    rushes: ["やわらかい風", "草の渦", "たんぽぽの綿毛", "花びらの渦", "花蜂の通り道", "花びら竜巻", "風のリボン"],
    diary: "ひらけた草原では、草の先が光を抱えたまま体に触れてきた。",
  },
  {
    name: "苔の森",
    bg: "bgForest",
    vision: "visionForest",
    audio: "forest",
    sky: ["#d7dec1", "#8cae86"],
    water: "#83a989",
    bank: "#6f8d63",
    gifts: ["苔の玉", "きのこ胞子", "シダの葉", "種のさや", "胞子の雲", "クローバーの束", "葉っぱのかたつむり", "葉っぱのかえる", "小さな自然惑星"],
    rushes: ["苔のふくらみ", "胞子の雲", "シダの葉", "草の渦", "種の子", "大きなシダ", "草の大渦"],
    diary: "苔の森で、胞子と苔にゆっくり方向を変えてもらった。",
  },
  {
    name: "夜の流れ",
    bg: "bgNight",
    vision: "visionNight",
    audio: "night",
    sky: ["#33475d", "#526b68"],
    water: "#426c78",
    bank: "#294841",
    gifts: ["蛍のリボン", "月光のかけら", "月の泡", "星の光", "泡の群れ", "水の小魚", "月の蛾", "蛍の友だち", "月の大泡", "星のからだ"],
    rushes: ["夜風の渦", "蛍の流れ", "しずかな波", "月の泡", "光るおたま", "夜の風リボン"],
    diary: "夜の流れで、蛍と月光が背景ごと体を明るくした。",
  },
  {
    name: "朝の草むら",
    bg: "bgMorning",
    vision: "visionMorning",
    audio: "morning",
    sky: ["#f3cf8b", "#dbe4bd"],
    water: "#8bc5bd",
    bank: "#a9bd73",
    gifts: ["朝の光", "白い花束", "黄色い葉っぱ", "どんぐりの雨", "花びらの渦", "クローバーの束", "月の泡", "白い蝶", "青いトンボ", "朝日のまる", "小さな羽根", "小さな自然惑星"],
    rushes: ["水しぶき", "やわらかい風", "金色の葉っぱ", "どんぐりの雨", "花蜂の通り道", "風のリボン", "水しぶきの王冠"],
    diary: "朝の草むらで、明るいものに何度もぶつかって笑った。",
  },
];

const state = {
  running: false,
  finished: false,
  width: 0,
  height: 0,
  dpr: 1,
  time: 0,
  last: 0,
  areaIndex: 0,
  areaTime: 0,
  totalTime: 0,
  flowSpeed: 118,
  score: 0,
  stage: 1,
  form: null,
  formTimer: 0,
  combo: 0,
  comboTimer: 0,
  intentX: 0,
  intentY: 0,
  breath: 0.55,
  breathing: false,
  breathPulse: 0,
  tumble: 0,
  nextSpawn: 0,
  objects: [],
  particles: [],
  found: [],
  bumps: [],
  places: [],
  toastTimer: 0,
  effects: {},
};

const ambience = {
  tracks: {},
  transformChime: null,
  enabled: true,
  started: false,
  current: "",
  lastTransformSound: 0,
};

const ambienceFiles = {
  river: "assets/audio/river.mp3",
  meadow: "assets/audio/meadow.mp3",
  forest: "assets/audio/forest.mp3",
  night: "assets/audio/night-crickets.mp3",
  morning: "assets/audio/meadow.mp3",
};

const ambienceVolumes = {
  river: 0.48,
  meadow: 0.28,
  forest: 0.38,
  night: 0.24,
  morning: 0.12,
};

const transformSoundEnabled = true;

const player = {
  x: 0,
  y: 0,
  vx: 0,
  vy: 0,
  wobble: 0,
  invulnerable: 0,
};

function resize() {
  state.dpr = Math.min(window.devicePixelRatio || 1, 2);
  state.width = Math.max(320, Math.floor(window.innerWidth));
  state.height = Math.max(560, Math.floor(window.innerHeight));
  canvas.width = Math.floor(state.width * state.dpr);
  canvas.height = Math.floor(state.height * state.dpr);
  ctx.setTransform(state.dpr, 0, 0, state.dpr, 0, 0);
  player.x = state.width * 0.5;
  player.y = state.height * 0.58;
}

function resetGame() {
  state.running = false;
  state.finished = false;
  state.time = 0;
  state.last = 0;
  state.areaIndex = 0;
  state.areaTime = 0;
  state.totalTime = 0;
  state.flowSpeed = 118;
  state.score = 0;
  state.stage = 1;
  state.form = null;
  state.formTimer = 0;
  state.combo = 0;
  state.comboTimer = 0;
  state.intentX = 0;
  state.intentY = 0;
  state.breath = 0.55;
  state.breathing = false;
  state.breathPulse = 0;
  state.tumble = 0;
  state.nextSpawn = 0.4;
  state.objects = [];
  state.particles = [];
  state.found = [];
  state.bumps = [];
  state.places = [areas[0].name];
  state.toastTimer = 0;
  state.effects = {};
  player.x = state.width * 0.5;
  player.y = state.height * 0.58;
  player.vx = 0;
  player.vy = 0;
  player.wobble = 0;
  player.invulnerable = 0;
  areaNameEl.textContent = areas[0].name;
  scoreEl.textContent = "0";
  breathBar.style.width = "55%";
  eventToast.classList.remove("is-visible");
  ambience.current = "";
  updateAmbienceButton();
}

function startGame() {
  resetGame();
  startPanel.hidden = true;
  state.running = true;
  startAmbience();
  requestAnimationFrame(loop);
}

function loop(now) {
  if (!state.running) return;
  const dt = Math.min((now - (state.last || now)) / 1000, 0.033);
  state.last = now;
  update(dt);
  draw();
  if (state.running) requestAnimationFrame(loop);
}

function update(dt) {
  const area = areas[state.areaIndex];
  state.time += dt;
  player.invulnerable = Math.max(0, player.invulnerable - dt);

  const isBreathing = state.breathing || state.breathPulse > 0;
  state.breath = clamp(state.breath + (isBreathing ? -0.18 : 0.12) * dt, 0, 1);
  if (state.breath <= 0.02) state.breathing = false;
  if (state.breathPulse > 0) state.breathPulse = Math.max(0, state.breathPulse - dt);
  breathButton.classList.toggle("is-pressed", isBreathing);
  breathBar.style.width = `${Math.round(state.breath * 100)}%`;
  state.comboTimer = Math.max(0, state.comboTimer - dt);
  if (state.comboTimer === 0) state.combo = 0;
  state.formTimer = Math.max(0, state.formTimer - dt);
  if (state.formTimer === 0) state.form = null;
  updateEffects(dt);
  updateMoshStage();
  updateAmbience();

  if (isBreathing && state.breath > 0) {
    player.wobble += dt * 1.2;
    updateParticles(dt, 4);
    updateToast(dt);
    return;
  }

  state.areaTime += dt;
  state.totalTime += dt;
  const slow = 1;
  const speed = state.flowSpeed * slow * (1 + state.areaIndex * 0.04);
  const floaty = state.effects.float > 0;
  const spinning = state.effects.spin > 0;
  const centerPull = floaty || spinning ? 0.58 : 1.08;
  const wildX = (floaty ? Math.sin(state.time * 1.7) * 90 : 0) + (spinning ? Math.sin(state.time * 5.1) * 120 : 0);
  const wildY = (floaty ? -48 + Math.cos(state.time * 1.3) * 46 : 0) + (spinning ? Math.cos(state.time * 4.4) * 96 : 0);
  player.vx += (state.intentX * 235 + wildX + (state.width * 0.5 - player.x) * centerPull) * dt;
  player.vy += (state.intentY * 190 + wildY + (state.height * 0.58 - player.y) * centerPull + Math.sin(state.time * 1.4) * 18) * dt;
  player.vx *= floaty ? 0.985 : 0.965;
  player.vy *= floaty ? 0.985 : 0.965;
  player.x = clamp(player.x + player.vx * dt, state.width * 0.16, state.width * 0.84);
  player.y = clamp(player.y + player.vy * dt, state.height * 0.24, state.height * 0.78);
  state.tumble = Math.max(0, state.tumble - dt);
  player.wobble += dt * (3.2 + Math.hypot(player.vx, player.vy) * 0.025 + state.tumble * 8);

  if (state.areaTime > 14 && state.areaIndex < areas.length - 1) {
    state.areaIndex += 1;
    state.areaTime = 0;
    state.places.push(areas[state.areaIndex].name);
    areaNameEl.textContent = areas[state.areaIndex].name;
    showToast(`${areas[state.areaIndex].name}へ流れついた。`);
  }

  state.nextSpawn -= dt;
  if (state.nextSpawn <= 0) {
    spawnObject(area);
    if (Math.random() < 0.26 + state.areaIndex * 0.025) spawnObject(area);
    state.nextSpawn = 0.55 + Math.random() * 0.34 - state.areaIndex * 0.018;
  }
  for (const item of state.objects) {
    item.x += item.vx * dt * slow + Math.sin(state.time * item.drift + item.seed) * item.sway * dt;
    item.y += item.vy * dt * slow + speed * dt * 0.28 * item.speed;
    item.spin += item.spinSpeed * dt;
  }
  updateParticles(dt, 18);

  state.objects = state.objects.filter((item) => {
    if (item.y > state.height + 110 || item.y < -110 || item.x < -110 || item.x > state.width + 110) return false;
    if (collides(item)) {
      moshItem(item);
      return false;
    }
    return true;
  });

  updateToast(dt);
  updateMoshStage();
  if (state.totalTime > 74) finishGame();
}

function spawnObject(area) {
  const kind = Math.random() < 0.58 ? "gift" : "rush";
  const names = kind === "gift" ? area.gifts : area.rushes;
  const name = names[Math.floor(Math.random() * names.length)];
  const edge = Math.floor(Math.random() * 4);
  const margin = 72;
  let x = 0;
  let y = 0;
  if (edge === 0) {
    x = Math.random() * state.width;
    y = -margin;
  } else if (edge === 1) {
    x = state.width + margin;
    y = Math.random() * state.height * 0.82;
  } else if (edge === 2) {
    x = Math.random() * state.width;
    y = state.height + margin;
  } else {
    x = -margin;
    y = Math.random() * state.height * 0.82;
  }
  const targetX = state.width * (0.2 + Math.random() * 0.6);
  const targetY = state.height * (0.22 + Math.random() * 0.58);
  const angle = Math.atan2(targetY - y, targetX - x);
  const travel = (kind === "gift" ? 86 : 144) + Math.random() * 112 + state.areaIndex * 9;
  state.objects.push({
    kind,
    name,
    x,
    y,
    vx: Math.cos(angle) * travel,
    vy: Math.sin(angle) * travel,
    r: kind === "gift" ? 19 + Math.random() * 9 : 28 + Math.random() * 16,
    speed: kind === "gift" ? 1 + Math.random() * 0.3 : 1.08 + Math.random() * 0.42,
    sway: 28 + Math.random() * 18,
    drift: 1.2 + Math.random() * 1.8,
    spin: Math.random() * Math.PI,
    spinSpeed: (Math.random() - 0.5) * 2.5,
    seed: Math.random() * 100,
  });
}

function collides(item) {
  const dx = item.x - player.x;
  const dy = item.y - player.y;
  const reach = item.kind === "gift" ? 38 : 46;
  return Math.hypot(dx, dy) < item.r + reach;
}

function moshItem(item) {
  if (item.kind === "rush" && player.invulnerable > 0) return;
  if (item.kind === "rush") player.invulnerable = 0.45;
  if (!state.found.includes(item.name)) state.found.push(item.name);
  if (item.kind === "rush" && !state.bumps.includes(item.name)) state.bumps.push(item.name);

  const points = item.kind === "rush" ? 18 : 12;
  state.combo += 1;
  state.comboTimer = 2.7;
  state.score += points + Math.min(12, state.combo * 2);
  scoreEl.textContent = String(state.score);

  const dx = player.x - item.x;
  const dy = player.y - item.y;
  const len = Math.max(1, Math.hypot(dx, dy));
  const push = item.kind === "rush" ? 190 : 80;
  player.vx += (dx / len) * push + item.vx * (item.kind === "rush" ? 0.26 : 0.1);
  player.vy += (dy / len) * push * 0.72 + item.vy * (item.kind === "rush" ? 0.22 : 0.08);
  state.tumble = item.kind === "rush" ? 1.25 : Math.max(state.tumble, 0.45);
  applyForm(item.name);
  applyEffect(item.name);
  surpriseMotion(item.name);
  const verb = item.kind === "rush" ? "にもみくちゃにされた" : "がくっついた";
  showToast(`${item.name}${verb}。 +${points}`);
  burst(item.x, item.y, paletteFor(item.name), item.kind === "rush" ? 24 : 18);
}

function applyForm(name) {
  const form = formFor(name);
  if (!form) return;
  if (state.form && state.form !== form && state.formTimer > 4.2) return;
  const changed = state.form !== form;
  state.form = form;
  state.formTimer = 6.4;
  if (changed) playTransformChime();
}

function formFor(name) {
  if (name.includes("白い蝶")) return "formButterfly";
  if (name.includes("てんとう虫")) return "formLadybug";
  if (name.includes("蛍")) return "formFirefly";
  if (name.includes("大きな雨粒") || name.includes("雨の")) return "formRaindrop";
  if (name.includes("朝日のまる")) return "formMorninglight";
  if (name.includes("朝の光") || name.includes("川の光") || name.includes("星の光") || name.includes("星のからだ")) return "formSunbeam";
  if (name.includes("胞子")) return "formSporecloud";
  if (name.includes("大きなシダ") || name.includes("シダ")) return "formFern";
  if (name.includes("風のリボン") || name.includes("夜の風リボン")) return "formWindribbon";
  if (name.includes("花びら竜巻")) return "formPetaltornado";
  if (name.includes("種のさや") || name.includes("種の子")) return "formSeedpod";
  if (name.includes("草の大渦") || name.includes("草の渦")) return "formGrasswhirl";
  if (name.includes("月の大泡")) return "formMoonbubble";
  if (name.includes("白い花ベル")) return "formFlowerbell";
  if (name.includes("花粉")) return "formPollen";
  if (name.includes("水しぶきの王冠")) return "formWatersplash";
  if (name.includes("小さな羽根")) return "formFeather";
  if (name.includes("小さな自然惑星")) return "formTinyplanet";
  if (name.includes("やわらかい渦潮") || name.includes("小さな渦")) return "formWhirlpool";
  if (name.includes("月の蛾") || name.includes("月光") || name.includes("月の")) return "formMoonMoth";
  if (name.includes("泡")) return "formBubble";
  if (name.includes("綿毛")) return "formDandelion";
  if (name.includes("クローバー")) return "formClover";
  if (name.includes("どんぐり")) return "formAcorn";
  if (name.includes("トンボ") || name.includes("花蜂")) return "formDragonfly";
  if (name.includes("小魚")) return "formFish";
  if (name.includes("かえる") || name.includes("おたま")) return "formFrog";
  if (name.includes("かたつむり")) return "formSnail";
  if (name.includes("金魚")) return "formGoldfish";
  if (name.includes("花") || name.includes("花びら")) return "formFlower";
  if (name.includes("葉っぱ") || name.includes("シダ") || name.includes("金色")) return "formLeaf";
  if (name.includes("苔") || name.includes("胞子") || name.includes("きのこ")) return "formMoss";
  if (name.includes("水しぶき") || name.includes("水の")) return "formFish";
  return null;
}

function surpriseMotion(name) {
  if (name.includes("綿毛") || name.includes("蝶") || name.includes("トンボ") || name.includes("花蜂") || name.includes("小さな羽根") || name.includes("花粉")) {
    state.effects.float = 7;
    player.vx += (Math.random() - 0.5) * 260;
    player.vy -= 230;
    return;
  }
  if (name.includes("渦") || name.includes("風") || name.includes("流れ") || name.includes("リボン") || name.includes("竜巻")) {
    state.effects.spin = 4.8;
    player.vx += (Math.random() - 0.5) * 360;
    player.vy += (Math.random() - 0.5) * 260;
    return;
  }
  if (name.includes("小魚") || name.includes("金魚") || name.includes("おたま") || name.includes("水しぶき") || name.includes("雨粒") || name.includes("波")) {
    player.x = clamp(player.x + (Math.random() - 0.5) * state.width * 0.34, state.width * 0.16, state.width * 0.84);
    player.y = clamp(player.y + (Math.random() - 0.5) * state.height * 0.24, state.height * 0.24, state.height * 0.78);
    state.effects.splashShift = 1.2;
    return;
  }
  if (name.includes("月の蛾") || name.includes("蛍の友だち")) {
    state.effects.glow = 8;
    state.effects.windRibbon = 6;
  }
  if (name.includes("胞子") || name.includes("苔") || name.includes("自然惑星")) {
    state.effects.mossBody = 6;
  }
}

function burst(x, y, colors, count) {
  for (let i = 0; i < count; i++) {
    state.particles.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 80,
      vy: (Math.random() - 0.6) * 80,
      age: 0,
      life: 0.7 + Math.random() * 0.5,
      r: 2 + Math.random() * 4,
      color: colors[i % colors.length],
    });
  }
}

function updateParticles(dt, gravity) {
  for (const p of state.particles) {
    p.age += dt;
    p.x += p.vx * dt;
    p.y += p.vy * dt;
    p.vy += gravity * dt;
  }
  state.particles = state.particles.filter((p) => p.age < p.life);
}

function updateToast(dt) {
  if (state.toastTimer > 0) {
    state.toastTimer -= dt;
    if (state.toastTimer <= 0) eventToast.classList.remove("is-visible");
  }
}

function updateEffects(dt) {
  for (const [key, value] of Object.entries(state.effects)) {
    state.effects[key] = Math.max(0, value - dt);
  }
}

function updateMoshStage() {
  let stage = Math.floor(state.score / 90) + 1;
  stage += Math.floor(state.totalTime / 22);
  stage += Math.min(2, Math.floor(state.found.length / 5));

  if (state.areaIndex === 3) stage = Math.max(stage, 7);
  if (state.areaIndex === 4) stage = Math.max(stage, 8);
  if (state.effects.float > 0) stage = Math.max(stage, 6);
  if (state.effects.glow > 0) stage = Math.max(stage, 7);
  if (state.effects.spin > 0) stage = Math.max(stage, 8);
  if (state.effects.moss > 0 || state.effects.mossBody > 0) stage = Math.max(stage, 7);
  if (state.effects.flowerCrown > 0 && state.effects.bubbles > 0) stage = Math.max(stage, 5);

  state.stage = clamp(stage, 1, 10);
}

function startAmbience() {
  initAmbience();
  ambience.started = true;
  updateAmbience(true);
  updateAmbienceButton();
}

function initAmbience() {
  if (Object.keys(ambience.tracks).length) return;
  for (const [key, src] of Object.entries(ambienceFiles)) {
    const audio = new Audio(src);
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0;
    ambience.tracks[key] = audio;
  }
  ambience.transformChime = new Audio("assets/audio/transform-chime.mp3");
  ambience.transformChime.preload = "auto";
  ambience.transformChime.volume = 0.22;
}

function updateAmbience(force = false) {
  if (!ambience.started) return;
  const next = areas[state.areaIndex]?.audio || "river";
  if (!force && next === ambience.current) return;
  ambience.current = next;
  for (const [key, audio] of Object.entries(ambience.tracks)) {
    const target = ambience.enabled && key === next ? ambienceVolumes[next] || 0.42 : 0;
    fadeAudio(audio, target, key === next);
  }
}

function toggleAmbience() {
  ambience.enabled = !ambience.enabled;
  if (ambience.enabled) {
    startAmbience();
  } else {
    for (const audio of Object.values(ambience.tracks)) fadeAudio(audio, 0, false);
  }
  updateAmbienceButton();
}

function fadeAudio(audio, target, shouldPlay) {
  if (shouldPlay) {
    const play = audio.play();
    if (play && typeof play.catch === "function") play.catch(() => {});
  }
  const step = () => {
    const diff = target - audio.volume;
    if (Math.abs(diff) < 0.015) {
      audio.volume = target;
      if (target === 0) audio.pause();
      return;
    }
    audio.volume = clamp(audio.volume + diff * 0.12, 0, 1);
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

function playTransformChime() {
  if (!transformSoundEnabled) return;
  if (!ambience.enabled || !ambience.transformChime) return;
  if (state.time - ambience.lastTransformSound < 0.72) return;
  ambience.lastTransformSound = state.time;
  ambience.transformChime.currentTime = 0;
  const play = ambience.transformChime.play();
  if (play && typeof play.catch === "function") play.catch(() => {});
}

function updateAmbienceButton() {
  if (!soundButton) return;
  soundButton.classList.toggle("is-muted", !ambience.enabled);
  soundButton.textContent = ambience.enabled ? "音" : "無音";
  soundButton.setAttribute("aria-pressed", String(ambience.enabled));
}

function applyEffect(name) {
  if (name.includes("帽子") || name.includes("葉っぱ") || name.includes("シダ")) state.effects.leafHat = 8;
  if (name.includes("花") || name.includes("クローバー")) state.effects.flowerCrown = 8;
  if (name.includes("泡") || name.includes("しぶき") || name.includes("小魚")) state.effects.bubbles = 7;
  if (name.includes("蛍") || name.includes("月") || name.includes("星") || name.includes("光")) state.effects.glow = 8;
  if (name.includes("風") || name.includes("渦") || name.includes("綿毛")) state.effects.windRibbon = 6;
  if (name.includes("苔") || name.includes("胞子") || name.includes("きのこ") || name.includes("自然惑星")) state.effects.moss = 7;
  if (name.includes("花粉") || name.includes("羽根")) state.effects.float = 6;
}

function paletteFor(name) {
  if (name.includes("夜") || name.includes("蛍") || name.includes("月") || name.includes("星")) return ["#fff6a5", "#b7dff0", "#d9c9ff"];
  if (name.includes("花") || name.includes("びら")) return ["#ffd1d7", "#fff0a8", "#dcefcf"];
  if (name.includes("泡") || name.includes("水") || name.includes("雨")) return ["#d7f6ff", "#ffffff", "#bfe6e9"];
  if (name.includes("葉") || name.includes("草") || name.includes("苔")) return ["#dcefcf", "#a6c985", "#fff4ba"];
  return ["#fff2a8", "#d9f0ea", "#f5c5c7"];
}

function draw() {
  const area = areas[state.areaIndex];
  drawBackground(area);
  drawFlow(area);
  drawObjects();
  drawPlayer();
  drawParticles();
  drawSoftOverlay();
  drawBreathVision();
}

function drawBackground(area) {
  const bg = images[area.bg];
  if (bg && bg.complete && bg.naturalWidth) {
    const local = clamp(state.areaTime / 14, 0, 1);
    const pan = Math.sin(local * Math.PI * 2) * 0.018;
    const sourceHeight = bg.naturalHeight * 0.94;
    const sourceWidth = sourceHeight * (state.width / state.height);
    const sourceX = (bg.naturalWidth - sourceWidth) * 0.5;
    const sourceY = (bg.naturalHeight - sourceHeight) * (0.5 + pan);
    ctx.drawImage(bg, sourceX, sourceY, sourceWidth, sourceHeight, 0, 0, state.width, state.height);
    ctx.fillStyle = "rgba(248, 242, 222, 0.08)";
    ctx.fillRect(0, 0, state.width, state.height);
  } else {
    const g = ctx.createLinearGradient(0, 0, 0, state.height);
    g.addColorStop(0, area.sky[0]);
    g.addColorStop(0.54, area.water);
    g.addColorStop(1, area.sky[1]);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, state.width, state.height);
  }

  if (state.areaIndex === 3) drawNight(area);
  if (state.areaIndex === 4) drawMorning();
}

function drawBank(edge, width, side) {
  ctx.beginPath();
  ctx.moveTo(edge, 0);
  for (let y = 0; y <= state.height + 40; y += 32) {
    const wave = Math.sin(y * 0.012 + state.time * 0.6 + side) * 20;
    ctx.lineTo(edge - side * (width + wave), y);
  }
  ctx.lineTo(edge, state.height);
  ctx.closePath();
  ctx.fill();
}

function drawFlow(area) {
  ctx.strokeStyle = state.areaIndex === 0 ? "rgba(255, 255, 255, 0.34)" : "rgba(255, 255, 255, 0.16)";
  ctx.lineWidth = 2;
  for (let i = 0; i < 18; i++) {
    const y = (i * 76 + state.time * state.flowSpeed * 0.75) % (state.height + 100) - 80;
    const x = state.width * (0.25 + (i % 7) * 0.085) + Math.sin(state.time + i) * 20;
    wobbleLine(x, y, x + 26 + (i % 3) * 24, y + 8, ctx.strokeStyle, 0.7);
  }

  if (state.areaIndex === 1) {
    ctx.strokeStyle = "rgba(68, 90, 96, 0.34)";
    for (let i = 0; i < 72; i++) {
      const x = (i * 43 + state.time * 22) % state.width;
      const y = (i * 71 + state.time * 240) % state.height;
      wobbleLine(x, y, x - 10, y + 28, ctx.strokeStyle, 0.3);
    }
  }
}

function drawObjects() {
  for (const item of state.objects) {
    ctx.save();
    ctx.translate(item.x, item.y);
    ctx.rotate(item.spin);
    if (item.kind === "gift") drawCollectible(item);
    else drawRush(item);
    ctx.restore();
  }
}

function drawCollectible(item) {
  const sprite = spriteFor(item.name, item.kind);
  if (sprite) {
    drawSprite(sprite, item.r * 3.1);
    return;
  }
  ctx.fillStyle = "rgba(255, 237, 139, 0.9)";
  starShape(item.r * 0.82);
}

function drawRush(item) {
  const sprite = spriteFor(item.name, item.kind);
  if (sprite) {
    drawSprite(sprite, item.r * 3.5);
    return;
  }
  ctx.fillStyle = "#bedba9";
  ctx.strokeStyle = "rgba(44, 43, 37, 0.18)";
  ctx.lineWidth = 2;
  if (item.name.includes("渦") || item.name.includes("波")) {
    ctx.strokeStyle = "rgba(46, 70, 82, 0.62)";
    ctx.beginPath();
    for (let a = 0; a < Math.PI * 5; a += 0.25) {
      const r = item.r * a / (Math.PI * 5);
      const x = Math.cos(a) * r;
      const y = Math.sin(a) * r;
      if (a === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
    return;
  }
  ctx.beginPath();
  ctx.ellipse(0, 0, item.r * 0.9, item.r * 0.48, 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

function drawPlayer() {
  const bob = Math.sin(player.wobble) * 5;
  ctx.save();
  ctx.translate(player.x, player.y + bob);
  ctx.rotate(clamp(player.vx * 0.003, -0.32, 0.32) + Math.sin(player.wobble * 0.7) * 0.06 + state.tumble * Math.sin(state.time * 18) * 0.2);

  if (state.breathing || state.breathPulse > 0) {
    ctx.globalAlpha = 0.34;
    ctx.strokeStyle = "#fff7ce";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.arc(0, 0, 58 + Math.sin(state.time * 4) * 4, 0, Math.PI * 2);
    ctx.stroke();
    ctx.globalAlpha = 1;
  }

  if (state.effects.glow > 0) {
    ctx.globalAlpha = 0.24 + Math.sin(state.time * 4) * 0.05;
    ctx.fillStyle = "#fff1a8";
    ctx.beginPath();
    ctx.arc(0, -6, 72, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalAlpha = 1;
  }

  const stage = playerStageImage();
  if (stage.complete && stage.naturalWidth) {
    const h = Math.min(state.form ? 242 : 214, state.height * (state.form ? 0.315 : 0.28));
    const w = h * (stage.naturalWidth / stage.naturalHeight);
    ctx.drawImage(stage, -w / 2, -h * 0.58, w, h);
  } else {
    ctx.fillStyle = "#88b99e";
    ctx.beginPath();
    ctx.ellipse(0, 0, 22, 34, 0, 0, Math.PI * 2);
    ctx.fill();
  }
  drawPlayerEffects();
  ctx.restore();
}

function playerStageImage() {
  if (state.form && images[state.form]) return images[state.form];
  return images[`playerStage${state.stage}`] || images.girl;
}

function drawPlayerEffects() {
  if (state.effects.bubbles > 0) {
    ctx.globalAlpha = 0.72;
    drawOrbitSprites(images.bubbleCluster, 3, 54, 0.82, state.time * 1.6);
    ctx.globalAlpha = 1;
  }
  if (state.effects.windRibbon > 0) {
    ctx.globalAlpha = 0.76;
    drawSpriteAt(images.softWind, -4, 12, 94, Math.sin(state.time * 3) * 0.22);
    ctx.globalAlpha = 1;
  }
  if (state.effects.moss > 0) {
    ctx.globalAlpha = 0.84;
    drawSpriteAt(images.mossPuff, -20, 42, 42, -0.1);
    drawSpriteAt(images.mushroomSpores, 26, 34, 38, 0.2);
    ctx.globalAlpha = 1;
  }
  if (state.effects.leafHat > 0) drawSpriteAt(images.leafHat, -4, -58, 58, -0.16);
  if (state.effects.flowerCrown > 0) drawSpriteAt(images.flowerCrown, 2, -62, 70, 0.08);
  if (state.effects.glow > 0) {
    ctx.globalAlpha = 0.88;
    drawOrbitSprites(images.fireflyRibbon, 2, 66, 0.62, -state.time * 0.9);
    ctx.globalAlpha = 1;
  }
}

function drawSpriteAt(sprite, x, y, size, rotation) {
  if (!sprite || !sprite.complete || !sprite.naturalWidth) return;
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(rotation);
  drawSprite(sprite, size);
  ctx.restore();
}

function drawOrbitSprites(sprite, count, radius, sizeScale, angleBase) {
  for (let i = 0; i < count; i++) {
    const angle = angleBase + (i / count) * Math.PI * 2;
    drawSpriteAt(sprite, Math.cos(angle) * radius * 0.42, Math.sin(angle) * radius * 0.26 - 12, 42 * sizeScale, angle * 0.3);
  }
}

function drawParticles() {
  for (const p of state.particles) {
    ctx.globalAlpha = 1 - p.age / p.life;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawSoftOverlay() {
  const g = ctx.createRadialGradient(state.width / 2, state.height * 0.5, state.width * 0.1, state.width / 2, state.height * 0.5, state.width * 0.82);
  g.addColorStop(0, "rgba(255, 255, 255, 0)");
  g.addColorStop(1, "rgba(55, 48, 34, 0.13)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, state.width, state.height);
}

function drawNight() {
  ctx.fillStyle = "rgba(255, 239, 170, 0.78)";
  for (let i = 0; i < 24; i++) {
    const x = (i * 53 + Math.sin(i) * 20) % state.width;
    const y = (i * 71 + state.time * 20) % state.height;
    ctx.globalAlpha = 0.28 + Math.sin(state.time * 2 + i) * 0.18;
    ctx.beginPath();
    ctx.arc(x, y, 2, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

function drawMorning() {
  ctx.fillStyle = "rgba(255, 221, 142, 0.36)";
  ctx.beginPath();
  ctx.arc(state.width * 0.2, state.height * 0.12, 60, 0, Math.PI * 2);
  ctx.fill();
}

function drawBreathVision() {
  if (!state.breathing && state.breathPulse <= 0) return;
  const amount = state.breathing ? 1 : clamp(state.breathPulse / 2.2, 0, 1);
  const vision = images[areas[state.areaIndex].vision];
  ctx.save();
  ctx.globalAlpha = amount;
  if (vision && vision.complete && vision.naturalWidth) {
    const sourceHeight = vision.naturalHeight;
    const sourceWidth = Math.min(vision.naturalWidth, sourceHeight * (state.width / state.height));
    const sourceX = (vision.naturalWidth - sourceWidth) * 0.5;
    ctx.drawImage(vision, sourceX, 0, sourceWidth, sourceHeight, 0, 0, state.width, state.height);
  } else {
    ctx.fillStyle = "rgba(255, 248, 221, 0.82)";
    ctx.fillRect(0, 0, state.width, state.height);
  }
  ctx.globalAlpha = 0.22 * amount;
  ctx.fillStyle = "#fff6d9";
  ctx.fillRect(0, 0, state.width, state.height);

  drawBreathSelf(amount);

  const bannerY = Math.max(166, state.height * 0.22);
  ctx.globalAlpha = amount;
  ctx.fillStyle = "rgba(255, 251, 235, 0.88)";
  roundRect(state.width * 0.5 - 92, bannerY, 184, 58, 8, ctx.fillStyle);
  ctx.fillStyle = "#2f3329";
  ctx.textAlign = "center";
  ctx.font = "900 18px system-ui, sans-serif";
  ctx.fillText("深呼吸中", state.width * 0.5, bannerY + 24);
  ctx.font = "700 11px system-ui, sans-serif";
  ctx.fillText("いま見えている景色", state.width * 0.5, bannerY + 44);
  ctx.restore();
}

function drawBreathSelf(amount) {
  const self = playerStageImage();
  if (!self || !self.complete || !self.naturalWidth) return;
  ctx.save();
  ctx.globalAlpha = amount;
  const h = Math.min(state.height * 0.48, state.form ? 330 : 290);
  const w = h * (self.naturalWidth / self.naturalHeight);
  const x = state.width * 0.5;
  const y = state.height * 0.58;

  ctx.globalAlpha = 0.24 * amount;
  ctx.fillStyle = "#fff3b5";
  ctx.beginPath();
  ctx.ellipse(x, y + h * 0.08, Math.min(w * 0.52, state.width * 0.34), h * 0.34, 0, 0, Math.PI * 2);
  ctx.fill();

  ctx.globalAlpha = 0.18 * amount;
  ctx.fillStyle = "#fff9e8";
  ctx.beginPath();
  ctx.arc(x, y - h * 0.05, Math.min(w, h) * 0.56, 0, Math.PI * 2);
  ctx.fill();

  ctx.globalAlpha = amount;
  ctx.drawImage(self, x - w / 2, y - h * 0.58, w, h);
  ctx.restore();
}

function nearestVisibleObject() {
  let best = null;
  let bestDistance = Infinity;
  for (const item of state.objects) {
    if (item.y < 40 || item.y > state.height - 90) continue;
    const d = Math.hypot(item.x - player.x, item.y - player.y);
    if (d < bestDistance) {
      best = item;
      bestDistance = d;
    }
  }
  return best;
}

function spriteFor(name, kind) {
  if (name.includes("帽子")) return images.leafHat;
  if (name.includes("花冠")) return images.flowerCrown;
  if (name.includes("花束")) return images.flowerBunch;
  if (name.includes("花びらの渦")) return images.petalSwirl;
  if (name.includes("泡の群れ")) return images.bubbleCluster;
  if (name.includes("綿毛")) return images.dandelion;
  if (name.includes("蛍のリボン") || name.includes("蛍の流れ")) return images.fireflyRibbon;
  if (name.includes("月光")) return images.moonbeam;
  if (name.includes("雨のきらめき")) return images.rainSparkle;
  if (name.includes("種")) return images.seedPod;
  if (name.includes("どんぐりの雨")) return images.acornShower;
  if (name.includes("シダ")) return images.fern;
  if (name.includes("苔の玉") || name.includes("苔のふくらみ")) return images.mossPuff;
  if (name.includes("きのこ")) return images.mushroomSpores;
  if (name.includes("水しぶき")) return images.streamSplash;
  if (name.includes("クローバー")) return images.clover;
  if (name.includes("草の渦") || name.includes("金色")) return images.grassWhirl;
  if (name.includes("水の小魚")) return images.waterFish;
  if (name.includes("白い蝶")) return images.butterfly;
  if (name.includes("青いトンボ")) return images.dragonfly;
  if (name.includes("小魚のきらめき")) return images.tinyFish;
  if (name.includes("蛍の友だち")) return images.fireflyFriends;
  if (name.includes("てんとう虫")) return images.ladybug;
  if (name.includes("かたつむり")) return images.snailLeaf;
  if (name.includes("月の蛾")) return images.moonMoth;
  if (name.includes("かえる")) return images.lilyFrog;
  if (name.includes("金魚")) return images.goldfish;
  if (name.includes("花蜂")) return images.pollinator;
  if (name.includes("種の子")) return images.seedCreature;
  if (name.includes("おたま")) return images.glowTadpole;
  if (name.includes("大きな雨粒") || name.includes("雨の")) return images.rainSparkle;
  if (name.includes("朝日のまる") || name.includes("朝の光") || name.includes("星のからだ")) return images.sunbeam;
  if (name.includes("胞子")) return images.mushroomSpores;
  if (name.includes("大きなシダ")) return images.fern;
  if (name.includes("風のリボン") || name.includes("夜の風リボン")) return images.softWind;
  if (name.includes("花びら竜巻")) return images.petalSwirl;
  if (name.includes("種のさや")) return images.seedPod;
  if (name.includes("草の大渦")) return images.grassWhirl;
  if (name.includes("月の大泡")) return images.moonbeam;
  if (name.includes("白い花ベル")) return images.whiteFlower;
  if (name.includes("花粉")) return images.pollinator;
  if (name.includes("水しぶきの王冠")) return images.streamSplash;
  if (name.includes("小さな自然惑星")) return images.flowerBunch;
  if (name.includes("やわらかい渦潮")) return images.wind;
  if (name.includes("やわらかい風") || name.includes("夜風")) return images.softWind;
  if (name.includes("黄色い葉っぱ")) return images.yellowLeaf;
  if (name.includes("葉っぱ")) return images.greenLeaf;
  if (name.includes("白い花")) return images.whiteFlower;
  if (name.includes("花")) return images.petal;
  if (name.includes("泡") || name.includes("雨つぶ") || name.includes("月")) return images.bubble;
  if (name.includes("蛍")) return images.fireflies;
  if (name.includes("光") || name.includes("星")) return images.sunbeam;
  if (name.includes("風")) return images.wind;
  if (name.includes("羽根")) return images.feather;
  if (name.includes("どんぐり")) return images.acorn;
  if (name.includes("胞子")) return images.spore;
  if (name.includes("苔")) return images.mossStone;
  if (name.includes("草")) return images.waterGrass;
  if (name.includes("渦") || name.includes("波")) return images.wind;
  return kind === "rush" ? images.softWind : images.yellowLeaf;
}

function observationFor(name, kind) {
  if (name.includes("葉っぱ")) return images.obsLeaf;
  if (name.includes("花びら")) return images.obsPetal;
  if (name.includes("花")) return images.obsFlower;
  if (name.includes("泡") || name.includes("雨つぶ") || name.includes("月")) return images.obsBubble;
  if (name.includes("蛍")) return images.obsFireflies;
  if (name.includes("光") || name.includes("星")) return images.obsSunbeam;
  if (name.includes("風") || name.includes("渦") || name.includes("波")) return images.obsWind;
  if (name.includes("羽根")) return images.obsFeather;
  if (name.includes("どんぐり")) return images.obsAcorn;
  if (name.includes("苔")) return images.obsMossStone;
  if (name.includes("草")) return images.obsWaterGrass;
  return kind === "rush" ? images.obsWind : images.obsSunbeam;
}

function drawSprite(sprite, size) {
  if (!sprite.complete || !sprite.naturalWidth) return;
  const ratio = sprite.naturalWidth / sprite.naturalHeight;
  let w = size;
  let h = size;
  if (ratio > 1) h = size / ratio;
  else w = size * ratio;
  ctx.drawImage(sprite, -w / 2, -h / 2, w, h);
}

function roundRect(x, y, w, h, r, fill) {
  ctx.fillStyle = fill;
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
  ctx.fill();
}

function strokeRoundRect(x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.lineTo(x + w - r, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r);
  ctx.lineTo(x + w, y + h - r);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  ctx.lineTo(x + r, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r);
  ctx.lineTo(x, y + r);
  ctx.quadraticCurveTo(x, y, x + r, y);
  ctx.closePath();
  ctx.stroke();
}

function leafShape(r) {
  ctx.beginPath();
  ctx.ellipse(0, 0, r * 0.8, r * 0.4, -0.45, 0, Math.PI * 2);
  ctx.fill();
  wobbleLine(-r * 0.55, r * 0.2, r * 0.55, -r * 0.2, "rgba(65, 94, 52, 0.48)", 0.25);
}

function starShape(r) {
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.42 : r;
    const x = Math.cos(a) * rr;
    const y = Math.sin(a) * rr;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

function finishGame() {
  if (state.finished) return;
  state.finished = true;
  state.running = false;
  areaNameEl.textContent = areas.at(-1).name;
  diaryTitle.textContent = diaryTitleFor();
  diaryList.innerHTML = diaryLines().map((line) => `<li>${line}</li>`).join("");
  diaryClosing.textContent = closingLine();
  try {
    if (typeof diaryDialog.showModal === "function") diaryDialog.showModal();
  } catch (error) {
    diaryDialog.setAttribute("open", "");
  }
  if (!diaryDialog.open) diaryDialog.setAttribute("open", "");
}

function diaryTitleFor() {
  const rich = state.score >= 520 ? "自然に大人気だった日" : "流れに選ばれた日";
  const night = state.places.includes("夜の流れ") ? "夜まで流れた日" : rich;
  return state.bumps.length > 3 ? "たくさんもみくちゃにされた日" : night;
}

function diaryLines() {
  const lines = [];
  for (const place of state.places.slice(0, 5)) {
    const area = areas.find((entry) => entry.name === place);
    if (area) lines.push(area.diary);
  }
  lines.push(`今日のもみくちゃ度は ${state.score}。`);
  if (state.found.length) lines.push(`${joinJapanese(state.found.slice(0, 7))}が、体にくっついたり巻きついたりした。`);
  if (state.bumps.length) lines.push(`${joinJapanese(state.bumps.slice(0, 5))}に運ばれて、行き先が何度も変わった。`);
  if (state.found.length >= 6) lines.push("深呼吸したとき、ゲームはいったん止まり、目の前の景色だけが広がった。");
  return lines.slice(0, 9);
}

function closingLine() {
  if (state.score >= 620) return "最後は、頭にも服にも小さな自然をつけたまま、朝の水面でゆっくり息をした。";
  if (state.bumps.length >= 4) return "最後は少しよろけたけれど、そのよろけ方まで森が覚えていた。";
  return "最後は、まだ流れが続いている音を聞きながら、少しだけ軽くなった。";
}

function showToast(text) {
  eventToast.textContent = text;
  eventToast.classList.add("is-visible");
  state.toastTimer = 2.2;
}

function setIntent(x, y) {
  state.intentX = clamp(x, -1, 1);
  state.intentY = clamp(y, -1, 1);
  updateDirectionButtons();
}

function stopIntent() {
  setIntent(0, 0);
}

function updateDirectionButtons() {
  for (const button of directionButtons) {
    const x = Number(button.dataset.x);
    const y = Number(button.dataset.y);
    const pressed = Math.sign(state.intentX) === x && x !== 0 || Math.sign(state.intentY) === y && y !== 0;
    button.classList.toggle("is-pressed", pressed);
  }
}

function setBreathing(value) {
  if (value && state.breath <= 0.02) return;
  state.breathing = value;
  if (value) state.breathPulse = 1;
  else state.breathPulse = Math.min(state.breathPulse, 0.35);
}

function wobbleLine(x1, y1, x2, y2, color, roughness) {
  ctx.strokeStyle = color;
  ctx.beginPath();
  for (let i = 0; i <= 5; i++) {
    const t = i / 5;
    const n = Math.sin((x1 + y1 * 1.7 + x2 * 2.3 + y2 * 0.9 + i * 31.1) * 0.037);
    const m = Math.cos((x1 * 1.3 + y1 + x2 * 0.7 + y2 * 2.1 + i * 17.3) * 0.041);
    const x = x1 + (x2 - x1) * t + n * roughness;
    const y = y1 + (y2 - y1) * t + m * roughness;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
}

function joinJapanese(items) {
  if (items.length <= 1) return items[0] || "";
  return `${items.slice(0, -1).join("、")}、${items.at(-1)}`;
}

function clamp(value, min, max) {
  return Math.max(min, Math.min(max, value));
}

for (const button of directionButtons) {
  button.addEventListener("pointerdown", (event) => {
    button.setPointerCapture(event.pointerId);
    setIntent(Number(button.dataset.x), Number(button.dataset.y));
  });
  button.addEventListener("pointerup", stopIntent);
  button.addEventListener("pointercancel", stopIntent);
}

breathButton.addEventListener("pointerdown", (event) => {
  breathButton.setPointerCapture(event.pointerId);
  setBreathing(true);
});
breathButton.addEventListener("pointerup", () => setBreathing(false));
breathButton.addEventListener("pointercancel", () => setBreathing(false));
breathButton.addEventListener("lostpointercapture", () => setBreathing(false));
window.addEventListener("pointerup", () => setBreathing(false));
window.addEventListener("blur", () => {
  stopIntent();
  setBreathing(false);
});

window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowLeft") setIntent(-1, 0);
  if (event.key === "ArrowRight") setIntent(1, 0);
  if (event.key === "ArrowUp") setIntent(0, -1);
  if (event.key === "ArrowDown") setIntent(0, 1);
  if (event.key === " ") setBreathing(true);
});
window.addEventListener("keyup", (event) => {
  if (event.key === "ArrowLeft" || event.key === "ArrowRight" || event.key === "ArrowUp" || event.key === "ArrowDown") stopIntent();
  if (event.key === " ") setBreathing(false);
});

startButton.addEventListener("click", startGame);
soundButton.addEventListener("click", toggleAmbience);
againButton.addEventListener("click", () => {
  diaryDialog.close();
  startGame();
});
window.addEventListener("resize", resize);

resize();
resetGame();
draw();
assetsCanRedraw = true;
