const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");
const scoreEl = document.getElementById("score");
const livesEl = document.getElementById("lives");
const levelEl = document.getElementById("level");
const goalEl = document.getElementById("goal");

ctx.imageSmoothingEnabled = false;

const WORLD = {
  width: canvas.width,
  height: canvas.height,
  gravity: 0.34,
  moveSpeed: 2.16,
  climbSpeed: 2.4,
  jumpSpeed: 5.35,
  hammerDuration: 360,
  baseThrowDelay: 108,
  minThrowDelay: 38,
  baseBarrelSpeed: 1.64,
  barrelMaxSpeed: 2.08,
  baseDropChance: 0.3,
};

const MAPS = [
  {
    playerStartX: 88,
    bossX: 212,
    bossGirder: 4,
    paulineX: 548,
    paulineGirder: 5,
    hammerSpawns: [
      { x: 770, girderIndex: 0 },
      { x: 120, girderIndex: 2 },
    ],
    nodeLayout: [
      { x: 820, girderIndex: 0 },
      { x: 525, girderIndex: 1 },
      { x: 178, girderIndex: 2 },
      { x: 610, girderIndex: 3 },
      { x: 360, girderIndex: 4 },
    ],
    barrelDropLadders: [1, 3, 6, 9, 10],
    girders: [
      { x1: 38, y1: 660, x2: 930, y2: 640, thickness: 18 },
      { x1: 18, y1: 540, x2: 900, y2: 565, thickness: 18 },
      { x1: 55, y1: 420, x2: 944, y2: 394, thickness: 18 },
      { x1: 18, y1: 290, x2: 900, y2: 316, thickness: 18 },
      { x1: 52, y1: 180, x2: 935, y2: 154, thickness: 18 },
      { x1: 378, y1: 96, x2: 635, y2: 96, thickness: 18 },
    ],
    ladders: [
      { x: 178, topGirder: 1, bottomGirder: 0, broken: false },
      { x: 440, topGirder: 1, bottomGirder: 0, broken: false },
      { x: 700, topGirder: 1, bottomGirder: 0, broken: false },
      { x: 270, topGirder: 2, bottomGirder: 1, broken: false },
      { x: 600, topGirder: 2, bottomGirder: 1, broken: false },
      { x: 785, topGirder: 2, bottomGirder: 1, broken: true },
      { x: 165, topGirder: 3, bottomGirder: 2, broken: false },
      { x: 360, topGirder: 3, bottomGirder: 2, broken: false },
      { x: 745, topGirder: 3, bottomGirder: 2, broken: false },
      { x: 460, topGirder: 4, bottomGirder: 3, broken: false },
      { x: 840, topGirder: 4, bottomGirder: 3, broken: false },
      { x: 515, topGirder: 5, bottomGirder: 4, broken: false },
      { x: 640, topGirder: 5, bottomGirder: 4, broken: false },
    ],
  },
  {
    playerStartX: 120,
    bossX: 735,
    bossGirder: 4,
    paulineX: 214,
    paulineGirder: 5,
    hammerSpawns: [
      { x: 170, girderIndex: 1 },
      { x: 735, girderIndex: 0 },
    ],
    nodeLayout: [
      { x: 130, girderIndex: 0 },
      { x: 790, girderIndex: 1 },
      { x: 260, girderIndex: 2 },
      { x: 720, girderIndex: 3 },
      { x: 430, girderIndex: 4 },
    ],
    barrelDropLadders: [0, 2, 5, 8, 11],
    girders: [
      { x1: 46, y1: 650, x2: 918, y2: 670, thickness: 18 },
      { x1: 28, y1: 550, x2: 930, y2: 520, thickness: 18 },
      { x1: 58, y1: 428, x2: 930, y2: 450, thickness: 18 },
      { x1: 34, y1: 320, x2: 924, y2: 292, thickness: 18 },
      { x1: 48, y1: 188, x2: 920, y2: 210, thickness: 18 },
      { x1: 170, y1: 98, x2: 470, y2: 98, thickness: 18 },
    ],
    ladders: [
      { x: 170, topGirder: 1, bottomGirder: 0, broken: false },
      { x: 420, topGirder: 1, bottomGirder: 0, broken: false },
      { x: 730, topGirder: 1, bottomGirder: 0, broken: false },
      { x: 285, topGirder: 2, bottomGirder: 1, broken: false },
      { x: 640, topGirder: 2, bottomGirder: 1, broken: true },
      { x: 835, topGirder: 2, bottomGirder: 1, broken: false },
      { x: 185, topGirder: 3, bottomGirder: 2, broken: false },
      { x: 470, topGirder: 3, bottomGirder: 2, broken: false },
      { x: 720, topGirder: 3, bottomGirder: 2, broken: false },
      { x: 270, topGirder: 4, bottomGirder: 3, broken: false },
      { x: 580, topGirder: 4, bottomGirder: 3, broken: false },
      { x: 290, topGirder: 5, bottomGirder: 4, broken: false },
    ],
  },
  {
    playerStartX: 790,
    bossX: 230,
    bossGirder: 4,
    paulineX: 700,
    paulineGirder: 5,
    hammerSpawns: [
      { x: 100, girderIndex: 0 },
      { x: 820, girderIndex: 2 },
    ],
    nodeLayout: [
      { x: 120, girderIndex: 0 },
      { x: 390, girderIndex: 1 },
      { x: 770, girderIndex: 2 },
      { x: 190, girderIndex: 3 },
      { x: 610, girderIndex: 4 },
    ],
    barrelDropLadders: [2, 4, 7, 9, 10],
    girders: [
      { x1: 44, y1: 658, x2: 928, y2: 644, thickness: 18 },
      { x1: 32, y1: 558, x2: 920, y2: 532, thickness: 18 },
      { x1: 46, y1: 438, x2: 938, y2: 462, thickness: 18 },
      { x1: 26, y1: 316, x2: 918, y2: 286, thickness: 18 },
      { x1: 42, y1: 186, x2: 920, y2: 208, thickness: 18 },
      { x1: 540, y1: 98, x2: 850, y2: 98, thickness: 18 },
    ],
    ladders: [
      { x: 150, topGirder: 1, bottomGirder: 0, broken: false },
      { x: 470, topGirder: 1, bottomGirder: 0, broken: false },
      { x: 760, topGirder: 1, bottomGirder: 0, broken: false },
      { x: 250, topGirder: 2, bottomGirder: 1, broken: false },
      { x: 630, topGirder: 2, bottomGirder: 1, broken: false },
      { x: 845, topGirder: 2, bottomGirder: 1, broken: true },
      { x: 150, topGirder: 3, bottomGirder: 2, broken: false },
      { x: 420, topGirder: 3, bottomGirder: 2, broken: false },
      { x: 720, topGirder: 3, bottomGirder: 2, broken: false },
      { x: 510, topGirder: 4, bottomGirder: 3, broken: false },
      { x: 800, topGirder: 4, bottomGirder: 3, broken: false },
      { x: 680, topGirder: 5, bottomGirder: 4, broken: false },
    ],
  },
];

const pixelSprites = {
  marioRun1: [
    "....RRRR....",
    "...RWWWWR...",
    "...RWWWWB...",
    "...BBBBBB...",
    "..BBUBBBB...",
    "..UBBRRBB...",
    "...BRRRB....",
    "..BBRBBRR...",
    "..BB.BB.B...",
    "...B.BB.BB..",
    "..BB....BB..",
  ],
  marioRun2: [
    "....RRRR....",
    "...RWWWWR...",
    "...RWWWWB...",
    "...BBBBBB...",
    "..BBUBBBB...",
    "..UBBRRBB...",
    "...BRRRB....",
    "..BBRBBRR...",
    "...BB.BB.B..",
    "..BB..BB.B..",
    ".BB....BB...",
  ],
  marioClimb1: [
    "....RRRR....",
    "...RWWWWR...",
    "...RWWWWB...",
    "...BBBBBB...",
    "..BBUBBBB...",
    "...BRRRB....",
    "..BBRBBRR...",
    "...BRRRB....",
    "..BB.BB.B...",
    "...B.BB.B...",
    "..BB....BB..",
  ],
  marioClimb2: [
    "....RRRR....",
    "...RWWWWR...",
    "...RWWWWB...",
    "...BBBBBB...",
    "..BBUBBBB...",
    "...BRRRB....",
    "..BBRBBRR...",
    "...BRRRB....",
    "...B.BB.B...",
    "..BB.BB.BB..",
    ".BB......BB.",
  ],
  marioHammer1: [
    "....RRRR....MMMMMM..",
    "...RWWWWR...MMMMMM..",
    "...RWWWWB.....MM....",
    "...BBBBBB.....MM....",
    "..BBUBBBB.....MM....",
    "..UBBRRBB.....MM....",
    "...BRRRB......MM....",
    "..BBRBBRR...........",
    "..BB.BB.BB..........",
    "...B.BB.B...........",
    "..BB....BB..........",
  ],
  marioHammer2: [
    "..MMMMMM....RRRR....",
    "..MMMMMM...RWWWWR...",
    "....MM.....BWWWWR...",
    "....MM.....BBBBBB...",
    "....MM....BBBBUBB...",
    "....MM....BBRRBBU...",
    "....MM.....BRRRB....",
    "..........RRBBRBB...",
    "..........BB.BB.BB..",
    "...........B.BB.B...",
    "..........BB....BB..",
  ],
  pauline1: [
    "....OOOO....",
    "...ORRRRO...",
    "...OWWWWO...",
    "...PWWWWP...",
    "..PPPPPPPP..",
    "..PPWWWWPP..",
    "...PPPPPP...",
    "...PP..PP...",
    "..PP....PP..",
    "..P......P..",
  ],
  pauline2: [
    "....OOOO....",
    "...ORRRRO...",
    "...OWWWWO...",
    "...PWWWWP...",
    "..PPPPPPPP..",
    "..PPWWWWPP..",
    "...PPPPPP...",
    "....PPPP....",
    "...PP..PP...",
    "..PP....PP..",
  ],
  bowser1: [
    "....MMMMMMMM....",
    "..MMMMMMMMMMMM..",
    ".MMMWWMMMMWWMMM.",
    ".MMMMMMMMMMMMMM.",
    "MMMMMYYYYYYMMMM.",
    "MMMMYYYYYYYYMMMM",
    "MMMMYYYYYYYYMMMM",
    ".MMMMYYYYYYMMMM.",
    ".MMMMMMMMMMMMMM.",
    "..MMMM....MMMM..",
    ".MMM........MMM.",
    "MM............MM",
  ],
  bowser2: [
    "....MMMMMMMM....",
    "..MMMMMMMMMMMM..",
    ".MMMWWMMMMWWMMM.",
    ".MMMMMMMMMMMMMM.",
    "MMMMMYYYYYYMMMM.",
    "MMMMYYYYYYYYMMMM",
    ".MMMYYYYYYYYMMM.",
    "..MMMMYYYYMMMM..",
    ".MMMMMMMMMMMMM..",
    "..MMMM....MMMM..",
    ".MMM........MMM.",
    "MM............MM",
  ],
  barrelVertical: [
    "...YYYY...",
    "..YOOOOY..",
    "..YOOOOY..",
    "..YOOOOY..",
    "..YOOOOY..",
    "..YOOOOY..",
    "..YOOOOY..",
    "...YYYY...",
    "...BBBB...",
    "...BBBB...",
  ],
  barrelA: [
    "..YYYY..",
    ".YOOOOY.",
    "YOOBBOOY",
    "YOOBBOOY",
    ".YOOOOY.",
    "..YYYY..",
  ],
  barrelB: [
    "..YYYY..",
    ".YOBBOY.",
    "YOOBBOOY",
    "YOOBBOOY",
    ".YOBBOY.",
    "..YYYY..",
  ],
  hammer: [
    "..RRRR..",
    ".RRRRRR.",
    ".RRRRRR.",
    "..RRRR..",
    "...RR...",
    "...RR...",
    "...RR...",
    "...RR...",
    "..OOOO..",
  ],
  oil: [
    "..RRR..",
    ".ROOOR.",
    ".ROOOR.",
    ".ROOOR.",
    "..BBB..",
    "..B.B..",
  ],
  nodeOn: [
    "..CC..",
    ".CCCC.",
    "CCGGCC",
    ".CCCC.",
    "..CC..",
  ],
  nodeOff: [
    "..MM..",
    ".MMMM.",
    "MM..MM",
    ".MMMM.",
    "..MM..",
  ],
};

const palette = {
  ".": null,
  B: "#244dff",
  U: "#112a9c",
  W: "#ffe7cf",
  R: "#d83442",
  O: "#ff8a60",
  P: "#ff77df",
  Y: "#ffb132",
  G: "#48a442",
  H: "#efe2c0",
  T: "#fff4e0",
  S: "#e8d4a7",
  C: "#57e3ff",
  M: "#b72b62",
};

const keys = {
  ArrowLeft: false,
  ArrowRight: false,
  ArrowUp: false,
  ArrowDown: false,
  Space: false,
};

let frameTick = 0;
let level = 1;
let score = 0;
let gameOver = false;
let win = false;
let barrels = [];
let hammer = null;
let nodes = [];
let player = createPlayer();
let boss = createBoss();
let pauline = createPauline();

function activeMap() {
  return MAPS[(level - 1) % MAPS.length];
}

function createPlayer() {
  return {
    x: 88,
    y: 0,
    width: 44,
    height: 44,
    vx: 0,
    vy: 0,
    direction: "right",
    onGirder: 0,
    climbing: false,
    ladderId: -1,
    jumpQueued: false,
    lives: 3,
    invincible: 0,
    hammerTimer: 0,
    animFrame: 0,
  };
}

function createBoss() {
  const map = activeMap();
  return {
    x: map.bossX,
    y: girderYAt(map.bossGirder, map.bossX) - 96,
    throwTimer: 70,
    armFrame: 0,
    animFrame: 0,
  };
}

function createPauline() {
  const map = activeMap();
  return {
    x: map.paulineX,
    y: girderYAt(map.paulineGirder, map.paulineX) - 40,
    rescued: false,
    animFrame: 0,
  };
}

function currentMoveSpeed() {
  return WORLD.moveSpeed + Math.min(0.28, (level - 1) * 0.015);
}

function currentJumpSpeed() {
  return Math.max(4.8, WORLD.jumpSpeed - (level - 1) * 0.03);
}

function currentThrowDelay() {
  return Math.max(WORLD.minThrowDelay, WORLD.baseThrowDelay - (level - 1) * 7);
}

function currentBarrelSpeed() {
  return Math.min(
    WORLD.barrelMaxSpeed,
    WORLD.baseBarrelSpeed + (level - 1) * 0.045
  );
}

function currentDropChance() {
  return Math.min(0.78, WORLD.baseDropChance + (level - 1) * 0.03);
}

function requiredNodeCount() {
  return Math.min(activeMap().nodeLayout.length, 3 + Math.floor(level / 2));
}

function updateHud() {
  scoreEl.innerText = score;
  livesEl.innerText = player.lives;
  levelEl.innerText = level;
  const done = nodes.filter((node) => !node.active).length;
  goalEl.innerText = `${done}/${nodes.length}`;
}

function addScore(points) {
  score += points;
  updateHud();
}

function girderYAt(index, x) {
  const g = activeMap().girders[index];
  const t = (x - g.x1) / (g.x2 - g.x1 || 1);
  return g.y1 + (g.y2 - g.y1) * t;
}

function girderSlope(index) {
  const g = activeMap().girders[index];
  return (g.y2 - g.y1) / (g.x2 - g.x1 || 1);
}

function clampToGirderRange(index, x) {
  const g = activeMap().girders[index];
  return Math.max(g.x1 + 10, Math.min(g.x2 - 10, x));
}

function snapPlayerToGirder(index) {
  player.onGirder = index;
  player.x = clampToGirderRange(index, player.x);
  player.y = girderYAt(index, player.x + player.width / 2) - player.height;
}

function playerFeetY() {
  return player.y + player.height;
}

function createHammer() {
  const spawnPool = activeMap().hammerSpawns;
  const spawn = spawnPool[Math.floor(Math.random() * spawnPool.length)];
  return {
    active: true,
    x: spawn.x,
    y: girderYAt(spawn.girderIndex, spawn.x) - 34,
    girderIndex: spawn.girderIndex,
  };
}

function createNodes() {
  return activeMap().nodeLayout.slice(0, requiredNodeCount()).map((node) => ({
    ...node,
    y: girderYAt(node.girderIndex, node.x) - 20,
    active: true,
  }));
}

function nearbyLadder(requireBottom = false) {
  const feetY = playerFeetY();
  const ladders = activeMap().ladders;
  for (let i = 0; i < ladders.length; i++) {
    const ladder = ladders[i];
    const bottomY = girderYAt(ladder.bottomGirder, ladder.x);
    const topY = girderYAt(ladder.topGirder, ladder.x);
    const nearX = Math.abs(player.x + player.width / 2 - ladder.x) <= 15;
    const nearBottom = Math.abs(feetY - bottomY) <= 12;
    const nearTop = Math.abs(feetY - topY) <= 12;
    const between = feetY <= bottomY + 4 && feetY >= topY - 4;

    if (nearX && (requireBottom ? nearBottom : nearBottom || nearTop || between)) {
      return { ladder, id: i, bottomY, topY };
    }
  }
  return null;
}

function startClimbing(ladderInfo) {
  player.climbing = true;
  player.ladderId = ladderInfo.id;
  player.vx = 0;
  player.vy = 0;
  player.x = ladderInfo.ladder.x - player.width / 2;
}

function stopClimbing(targetGirder) {
  player.climbing = false;
  player.ladderId = -1;
  player.onGirder = targetGirder;
  snapPlayerToGirder(targetGirder);
}

function updateClimbing() {
  const ladderInfo = nearbyLadder();
  if (!ladderInfo) {
    player.climbing = false;
    player.ladderId = -1;
    return;
  }

  player.x = ladderInfo.ladder.x - player.width / 2;
  if (keys.ArrowUp) {
    player.y -= WORLD.climbSpeed;
  } else if (keys.ArrowDown) {
    player.y += WORLD.climbSpeed;
  }

  const topStandY = ladderInfo.topY - player.height;
  const bottomStandY = ladderInfo.bottomY - player.height;

  if (player.y <= topStandY) {
    player.y = topStandY;
    stopClimbing(ladderInfo.ladder.topGirder);
  } else if (player.y >= bottomStandY) {
    player.y = bottomStandY;
    stopClimbing(ladderInfo.ladder.bottomGirder);
  }
}

function handlePlayerMovement() {
  if (player.climbing) {
    updateClimbing();
    return;
  }

  const moveSpeed = currentMoveSpeed();
  if (keys.ArrowLeft) {
    player.vx = -moveSpeed;
    player.direction = "left";
  } else if (keys.ArrowRight) {
    player.vx = moveSpeed;
    player.direction = "right";
  } else {
    player.vx = 0;
  }

  player.x = clampToGirderRange(player.onGirder, player.x + player.vx);

  if (keys.ArrowUp) {
    const ladderInfo = nearbyLadder(true);
    if (ladderInfo) {
      startClimbing(ladderInfo);
      updateClimbing();
      return;
    }
  }

  if (keys.ArrowDown) {
    const ladderInfo = nearbyLadder();
    if (
      ladderInfo &&
      Math.abs(playerFeetY() - ladderInfo.topY) <= 12 &&
      player.onGirder === ladderInfo.ladder.topGirder
    ) {
      startClimbing(ladderInfo);
      updateClimbing();
      return;
    }
  }

  if (player.jumpQueued && player.vy === 0) {
    player.vy = -currentJumpSpeed();
  }
  player.jumpQueued = false;

  player.vy += WORLD.gravity;
  player.y += player.vy;

  let landed = false;
  const girders = activeMap().girders;
  for (let i = 0; i < girders.length; i++) {
    const g = girders[i];
    const centerX = player.x + player.width / 2;
    if (centerX < g.x1 || centerX > g.x2) {
      continue;
    }

    const standY = girderYAt(i, centerX) - player.height;
    if (player.vy >= 0 && player.y >= standY - 4 && player.y <= standY + 8) {
      player.y = standY;
      player.vy = 0;
      player.onGirder = i;
      landed = true;
      break;
    }
  }

  if (!landed && player.y > WORLD.height) {
    loseLife();
  }
}

function spawnBarrel() {
  const size = 30 + Math.min(14, level * 2);
  const routeSign = Math.random() < 0.5 ? -1 : 1;
  const spawnX = boss.x + 92;
  barrels.push({
    x: spawnX,
    y: girderYAt(activeMap().bossGirder, spawnX) - size + 2,
    width: size,
    height: size,
    girderIndex: activeMap().bossGirder,
    routeSign,
    direction: routeSign,
    vy: 0,
    falling: false,
    driftX: (Math.random() - 0.5) * 1.1,
    animFrame: 0,
  });
}

function maybeSpawnBarrel() {
  boss.throwTimer -= 1;
  if (boss.throwTimer > 0 || gameOver || win) {
    return;
  }

  boss.throwTimer = currentThrowDelay();
  boss.armFrame = 10;
  spawnBarrel();
}

function updateBarrels() {
  maybeSpawnBarrel();
  const dropSet = new Set(activeMap().barrelDropLadders);
  const ladders = activeMap().ladders;

  for (let i = 0; i < barrels.length; i++) {
    const barrel = barrels[i];
    barrel.animFrame += 1;

    if (barrel.falling) {
      barrel.vy += WORLD.gravity * 0.75;
      barrel.y += barrel.vy;
      barrel.x += barrel.driftX;

      const targetGirder = barrel.girderIndex - 1;
      if (targetGirder < 0) {
        barrels.splice(i, 1);
        i -= 1;
        continue;
      }

      const landingY =
        girderYAt(targetGirder, barrel.x + barrel.width / 2) - barrel.height;
      if (barrel.y >= landingY) {
        barrel.y = landingY;
        barrel.falling = false;
        barrel.vy = 0;
        barrel.girderIndex = targetGirder;
        barrel.routeSign = Math.random() < 0.5 ? -1 : 1;
        barrel.direction = barrel.routeSign;
        barrel.driftX = (Math.random() - 0.5) * 1.3;
      }
      continue;
    }

    const slopeDirection = girderSlope(barrel.girderIndex) > 0 ? 1 : -1;
    barrel.direction = slopeDirection * barrel.routeSign;
    barrel.x += currentBarrelSpeed() * barrel.direction;
    barrel.y =
      girderYAt(barrel.girderIndex, barrel.x + barrel.width / 2) - barrel.height;

    const dropLadderId = ladders.findIndex((ladder, id) => {
      return (
        dropSet.has(id) &&
        ladder.bottomGirder === barrel.girderIndex &&
        Math.abs(barrel.x + barrel.width / 2 - ladder.x) < 11
      );
    });

    if (dropLadderId !== -1 && Math.random() < currentDropChance()) {
      barrel.falling = true;
      barrel.vy = 1.4;
      barrel.driftX = (Math.random() - 0.5) * 1.8;
      continue;
    }

    const girder = activeMap().girders[barrel.girderIndex];
    if (barrel.x < girder.x1 - 12 || barrel.x + barrel.width > girder.x2 + 12) {
      if (barrel.girderIndex === 0) {
        barrels.splice(i, 1);
        i -= 1;
      } else {
        barrel.falling = true;
        barrel.vy = 1.7;
        barrel.routeSign = Math.random() < 0.5 ? -1 : 1;
        barrel.driftX = (Math.random() - 0.5) * 2.1;
      }
    }
  }
}

function updateHammer() {
  if (!hammer || !hammer.active) {
    return;
  }

  if (
    player.onGirder === hammer.girderIndex &&
    Math.abs(player.x - hammer.x) < 26 &&
    Math.abs(player.y - hammer.y) < 26
  ) {
    player.hammerTimer = WORLD.hammerDuration;
    hammer.active = false;
    addScore(300);
  }
}

function updateNodes() {
  for (const node of nodes) {
    if (
      node.active &&
      player.onGirder === node.girderIndex &&
      Math.abs(player.x - node.x) < 24 &&
      Math.abs(player.y - node.y) < 24
    ) {
      node.active = false;
      addScore(250);
      updateHud();
    }
  }
}

function updateAnimationState() {
  frameTick += 1;
  if (player.invincible > 0) {
    player.invincible -= 1;
  }
  if (player.hammerTimer > 0) {
    player.hammerTimer -= 1;
  }
  player.animFrame = Math.floor(frameTick / 8) % 2;
  boss.animFrame = Math.floor(frameTick / 14) % 2;
  pauline.animFrame = Math.floor(frameTick / 18) % 2;
}

function allNodesCleared() {
  return nodes.every((node) => !node.active);
}

function checkBarrelInteractions() {
  const px = player.x + player.width / 2;
  const py = player.y + player.height / 2;

  for (let i = 0; i < barrels.length; i++) {
    const barrel = barrels[i];
    const bx = barrel.x + barrel.width / 2;
    const by = barrel.y + barrel.height / 2;
    const hit =
      Math.abs(px - bx) < 18 + barrel.width * 0.18 &&
      Math.abs(py - by) < 16 + barrel.height * 0.2;

    if (player.hammerTimer > 0 && hit) {
      barrels.splice(i, 1);
      addScore(500);
      i -= 1;
      continue;
    }

    if (hit && player.invincible === 0) {
      loseLife();
      return;
    }
  }
}

function advanceLevel() {
  level += 1;
  win = true;
  pauline.rescued = true;
  addScore(1500 + level * 150);
  setTimeout(() => {
    win = false;
    pauline.rescued = false;
    boss = createBoss();
    pauline = createPauline();
    resetRound();
  }, 900);
}

function checkWin() {
  if (!allNodesCleared()) {
    return;
  }

  const px = player.x + player.width / 2;
  const py = player.y + player.height / 2;
  const tx = pauline.x + 18;
  const ty = pauline.y + 18;

  if (Math.abs(px - tx) < 28 && Math.abs(py - ty) < 34) {
    advanceLevel();
  }
}

function loseLife() {
  if (player.invincible > 0) {
    return;
  }

  player.lives -= 1;
  updateHud();
  if (player.lives <= 0) {
    gameOver = true;
    return;
  }
  resetRound();
}

function resetRound() {
  const map = activeMap();
  barrels = [];
  hammer = createHammer();
  nodes = createNodes();
  player.x = map.playerStartX;
  player.vx = 0;
  player.vy = 0;
  player.direction = "right";
  player.climbing = false;
  player.ladderId = -1;
  player.jumpQueued = false;
  player.invincible = Math.max(player.invincible, 90);
  snapPlayerToGirder(0);
  boss.throwTimer = 80;
  updateHud();
}

function resetGame() {
  level = 1;
  score = 0;
  gameOver = false;
  win = false;
  frameTick = 0;
  player = createPlayer();
  boss = createBoss();
  pauline = createPauline();
  resetRound();
}

function update() {
  updateAnimationState();

  if (gameOver || win) {
    if (boss.armFrame > 0) {
      boss.armFrame -= 1;
    }
    return;
  }

  if (boss.armFrame > 0) {
    boss.armFrame -= 1;
  }

  handlePlayerMovement();
  updateBarrels();
  updateHammer();
  updateNodes();
  checkBarrelInteractions();
  checkWin();
}

function drawPixelSprite(sprite, x, y, scale, flip = false) {
  for (let row = 0; row < sprite.length; row++) {
    const cols = sprite[row];
    for (let col = 0; col < cols.length; col++) {
      const px = flip ? cols.length - 1 - col : col;
      const color = palette[cols[px]];
      if (!color) continue;
      ctx.fillStyle = color;
      ctx.fillRect(x + col * scale, y + row * scale, scale, scale);
    }
  }
}

function drawGirder(g) {
  ctx.strokeStyle = "#ff3fb4";
  ctx.lineWidth = 16;
  ctx.lineCap = "butt";
  ctx.beginPath();
  ctx.moveTo(g.x1, g.y1);
  ctx.lineTo(g.x2, g.y2);
  ctx.stroke();

  const dx = g.x2 - g.x1;
  const dy = g.y2 - g.y1;
  const len = Math.hypot(dx, dy);
  const ux = dx / len;
  const uy = dy / len;
  const nx = -uy;
  const ny = ux;

  for (let t = 0; t < len; t += 26) {
    const px = g.x1 + ux * t;
    const py = g.y1 + uy * t;
    ctx.fillStyle = "#120012";
    ctx.beginPath();
    ctx.moveTo(px - ux * 7 - nx * 1, py - uy * 7 - ny * 1);
    ctx.lineTo(px + ux * 7 - nx * 1, py + uy * 7 - ny * 1);
    ctx.lineTo(px - nx * 9, py - ny * 9);
    ctx.closePath();
    ctx.fill();
  }
}

function drawLadder(ladder) {
  const x = ladder.x;
  const topY = girderYAt(ladder.topGirder, x) + 2;
  const bottomY = girderYAt(ladder.bottomGirder, x) - 2;
  ctx.fillStyle = "#57e3ff";
  ctx.fillRect(x - 7, topY, 4, bottomY - topY);
  ctx.fillRect(x + 7, topY, 4, bottomY - topY);

  const gapStart = ladder.broken ? topY + (bottomY - topY) * 0.42 : -1;
  const gapEnd = ladder.broken ? gapStart + 24 : -1;
  for (let y = topY + 8; y < bottomY - 4; y += 13) {
    if (ladder.broken && y > gapStart && y < gapEnd) continue;
    ctx.fillRect(x - 8, y, 20, 4);
  }
}

function drawBackground() {
  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = "rgba(255, 255, 255, 0.03)";
  for (let y = 0; y < canvas.height; y += 8) {
    ctx.fillRect(0, y, canvas.width, 1);
  }
}

function drawHud() {
  ctx.fillStyle = "#ffffff";
  ctx.font = "18px 'Courier New', monospace";
  ctx.fillText(`SCORE ${String(score).padStart(5, "0")}`, 20, 24);
  ctx.fillText(`LEVEL ${level}`, 430, 24);
  ctx.fillText(`LIVES ${player.lives}`, 780, 24);
}

function drawOilDrum() {
  drawPixelSprite(pixelSprites.oil, 44, girderYAt(activeMap().bossGirder, 60) + 8, 5);
}

function drawBoss() {
  const sprite = boss.animFrame === 0 ? pixelSprites.bowser1 : pixelSprites.bowser2;
  drawPixelSprite(sprite, boss.x - 6, boss.y + 8, 6.2);
  if (boss.armFrame > 0) {
    ctx.fillStyle = "#ffb132";
    ctx.fillRect(boss.x + 106, boss.y + 86, 16, 16);
  }
}

function drawPaulineSprite() {
  const sprite = pauline.animFrame === 0 ? pixelSprites.pauline1 : pixelSprites.pauline2;
  drawPixelSprite(sprite, pauline.x - 6, pauline.y - 4, 4.8);
}

function drawHammerSprite() {
  if (!hammer || !hammer.active) return;
  drawPixelSprite(pixelSprites.hammer, hammer.x - 2, hammer.y - 2, 7);
}

function drawNodes() {
  nodes.forEach((node) => {
    drawPixelSprite(
      node.active ? pixelSprites.nodeOn : pixelSprites.nodeOff,
      node.x,
      node.y,
      5
    );
  });
}

function drawSingleBarrel(barrel) {
  const scale = Math.max(2.8, barrel.width / 10);
  let sprite;
  if (!barrel.falling && barrel.girderIndex === activeMap().bossGirder) {
    sprite = pixelSprites.barrelVertical;
  } else {
    sprite = barrel.animFrame % 10 < 5 ? pixelSprites.barrelA : pixelSprites.barrelB;
  }
  drawPixelSprite(sprite, barrel.x, barrel.y, scale);
}

function drawBarrels() {
  barrels.forEach(drawSingleBarrel);
}

function drawPlayer() {
  const blink = player.invincible > 0 && player.invincible % 8 < 4;
  if (blink) return;

  let sprite;
  if (player.climbing) {
    sprite = player.animFrame === 0 ? pixelSprites.marioClimb1 : pixelSprites.marioClimb2;
  } else if (player.hammerTimer > 0) {
    sprite =
      player.direction === "left"
        ? pixelSprites.marioHammer2
        : pixelSprites.marioHammer1;
  } else {
    sprite = player.animFrame === 0 ? pixelSprites.marioRun1 : pixelSprites.marioRun2;
  }

  const hammerBlink = player.hammerTimer > 0 && player.hammerTimer < 80 && frameTick % 10 < 5;
  if (!hammerBlink) {
    drawPixelSprite(
      sprite,
      player.x - 4,
      player.y - 2,
      4.6,
      player.direction === "left" && player.hammerTimer === 0
    );
  }
}

function drawTopScene() {
  drawPixelSprite(pixelSprites.barrelVertical, 44, 78, 5.5);
  drawPixelSprite(pixelSprites.barrelVertical, 96, 78, 5.5);
  drawBoss();
  drawPaulineSprite();
}

function drawMessages() {
  if (!win && !gameOver) return;

  ctx.fillStyle = "#000000";
  ctx.fillRect(240, 260, 480, 110);
  ctx.strokeStyle = win ? "#ffe45c" : "#57e3ff";
  ctx.lineWidth = 3;
  ctx.strokeRect(240, 260, 480, 110);
  ctx.fillStyle = win ? "#ffe45c" : "#ff4f75";
  ctx.font = "28px 'Courier New', monospace";
  ctx.fillText(win ? `LEVEL ${level - 1} CLEARED` : "GAME OVER", 320, 302);
  ctx.fillStyle = "#ffffff";
  ctx.font = "16px 'Courier New', monospace";
  ctx.fillText(
    win ? "New map and higher danger incoming..." : "Press R to restart the tower",
    268,
    342
  );
}

function drawObjectiveHint() {
  if (allNodesCleared()) {
    ctx.fillStyle = "#ffe45c";
    ctx.font = "16px 'Courier New', monospace";
    ctx.fillText("GO TO PAULINE!", 420, 68);
    return;
  }

  ctx.fillStyle = "#57e3ff";
  ctx.font = "15px 'Courier New', monospace";
  ctx.fillText("ACTIVATE ALL NODES BEFORE RESCUING", 288, 68);
}

function draw() {
  drawBackground();
  activeMap().girders.forEach(drawGirder);
  activeMap().ladders.forEach(drawLadder);
  drawTopScene();
  drawOilDrum();
  drawHammerSprite();
  drawNodes();
  drawBarrels();
  drawPlayer();
  drawHud();
  drawObjectiveHint();
  drawMessages();
}

function gameLoop() {
  update();
  draw();
  requestAnimationFrame(gameLoop);
}

window.addEventListener("keydown", (event) => {
  if (event.code in keys) {
    keys[event.code] = true;
  }

  if (["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown", "Space", "KeyR"].includes(event.code)) {
    event.preventDefault();
  }

  if (event.code === "Space") {
    player.jumpQueued = true;
  }

  if (event.code === "KeyR") {
    resetGame();
  }
});

window.addEventListener("keyup", (event) => {
  if (event.code in keys) {
    keys[event.code] = false;
  }
});

resetGame();
gameLoop();
