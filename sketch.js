let W = 100;
const CELL_SIZE = 60;
let grid = new Map();
let gameModes = ["normal", "hard", "extra","hell"];
let gameModeIndex = 0;
let gameMode = "normal";
let gameSpeed = 1;
let player = { x: 0, y: 0 };
let items = [];
let jewel = 0;
let coin = 0;
let crystal = 0;
let runCoin = 0;    // ★追加：今回の獲得コイン
let runJewel = 0;   // ★追加：今回の獲得ジュエル
let runCrystal = 0; // ★追加：今回の獲得クリスタル
let score = 0;
let enemyScale = { hp: 1, EXP: 1 };
let LevelUps = [];
let timers = { bullet: 0, addEnemies: 200, game: 0, poisonGas: 0, laser: 0 ,phoenix: 0 ,slash: 0};
let gameState = "home";
let shopState = 0;
let shopStates = ["coin", "jewel", "gas", "laser", "gacha", "chara"];
let gachaResult = null;
let charaPage = 0; // ★追加：キャラ一覧の現在ページ
let charaFilters = ["ALL", "N", "R", "SR", "SSR", "UNLOCKED"]; // ★追加：絞り込み順
let charaFilterIndex = 0; // ★追加
let timesPerAdd = 1;
let interval = 240;
let enemies = [];
let bullets = [];
let expOrbs = [];
let poisonGases = [];
let lasers = [];
let slashes = [];
let decorations = [];
let generated = new Set();
let totalDamage = 0;
let currentDPS = 0;
let lastDamage1s = 0; 
let specialPityCount = 0; // ★追加：スペシャルガチャのSSR連続未排出回数
function setup() {
  pixelDensity(1);
  W = Math.min(windowWidth, windowHeight);
  let cnv = createCanvas(W, W);
  cnv.drop((file) => {
    if (file.subtype === "json" || file.name.endsWith(".json")) {
      importSaveData(file.data);
    }
  });
  loadAllSaveData();
  generateDecorations();
}

function draw() {
  let cfg = modeConfigs[gameMode];
  background(cfg.bgColor);
  if (gameState === "home") {
    drawHome();
  } else {
    drawGame();
  }
  if (gameState === "playing") {
    for (let i = 0; i < gameSpeed; i++) {
      updateGame();
      if (gameState !== "playing") break; // レベルアップやゲームオーバーになったら止める
    }
  }
  if (gameState === "levelUP") {
    drawLevelUP();
  }
  if (gameState === "gameOver") {
    drawGameOver();
  }
  if (gameState === "gameClear") {
    drawGameClear();
  }
  if(gameState === "phoenix"){
    if(timers.phoenix>=45){
      for(let enemy of enemies){
        enemy.hp=0
      }
      gameState="playing"
      player.hp=player.maxHp*0.3
      return;
    }
    timers.phoenix++;
  }
}

function updateGame() {
  let cfg = modeConfigs[gameMode];
  timers.bullet++;
  timers.addEnemies++;
  timers.game++;
  timers.poisonGas++;
  timers.laser++;
  timers.slash++; // ★追加
  addEnemy();
  addBullet();
  addGas();
  addLaser();
  addSlash(); // ★追加
  generateDecorations();
  updatePlayer();
  for (let enemy of enemies) {
    enemy.update();
  }
  updateGrid();
  if (timers.game % 2 === 0) {
    for (let e1 of enemies) {
      let gx = floor(e1.x / CELL_SIZE);
      let gy = floor(e1.y / CELL_SIZE);
      for (let ox = -1; ox <= 1; ox++) {
        for (let oy = -1; oy <= 1; oy++) {
          let cell = grid.get((gx + ox) + "," + (gy + oy));
          if (!cell) continue;
          for (let e2 of cell) {
            if (e1 === e2) continue;
            let minDist = (e1.size + e2.size) * 0.45;
            let dx = e2.x - e1.x;
            let dy = e2.y - e1.y;
            let dSq = dx * dx + dy * dy;
            if (dSq > 0 && dSq < minDist * minDist) {
              let d = sqrt(dSq);
              let overlap = min((minDist - d) * 0.12, 1.5);
              let nx = dx / d;
              let ny = dy / d;
              e1.x -= nx * overlap;
              e1.y -= ny * overlap;
              e2.x += nx * overlap;
              e2.y += ny * overlap;
            }
          }
        }
      }
    }
  }
  for (let poisonGas of poisonGases) {
    poisonGas.update();
  }
  for (let bullet of bullets) {
    bullet.update();
  }
  for (let laser of lasers) {
    laser.update();
  }
  for (let slash of slashes) { // ★追加
    slash.update();
  }
  for (let expOrb of expOrbs) {
    expOrb.update();
  }
  for (let item of items) {
    if (item.following) {
      let dir = createVector(player.x - item.x, player.y - item.y);
      dir.normalize();
      item.x += dir.x * 15;
      item.y += dir.y * 15;
      let dx = item.x - player.x;
      let dy = item.y - player.y;
      if (dx ** 2 + dy ** 2 < 400) {
        if (item.type == "magnet") {
          for (let expOrb of expOrbs) {
            expOrb.following = true;
            expOrb.speed = 20;
          }
          for (let item of items) {
            if (item.type !== "magnet") {
              item.following = true;
            }
          }
        } else if (item.type == "ore") {
          jewel += cfg.oreJewel;
          runJewel += cfg.oreJewel
          localStorage.setItem("jewel", jewel);
        }
        item.dead = true;
      }
    } else {
      let dx = item.x - player.x;
      let dy = item.y - player.y;
      if (dx ** 2 + dy ** 2 < player.collectRange ** 2) {
        item.following = true;
      }
    }
  }
  enemies = enemies.filter((enemy) => !enemy.dead);
  bullets = bullets.filter((bullet) => !bullet.dead);
  slashes = slashes.filter((slash) => !slash.dead);
  expOrbs = expOrbs.filter((expOrb) => !expOrb.dead);
  items = items.filter((item) => !item.dead);
  poisonGases = poisonGases.filter((poisonGas) => !poisonGas.dead);
  lasers = lasers.filter((laser) => !laser.dead);
  if (player.EXP >= player.nextExp) {
    setLevelUp();
  }
  let intervalStep =
    player.level >= cfg.rushLevel
      ? cfg.intervalStepRush
      : cfg.intervalStepNormal;
  if (timers.game % intervalStep == 0) {
    interval -= 18;
    if (interval <= 6) {
      interval = 6;
      timesPerAdd += 0.9;
    }
  }
  if (timers.game % 6000 == 0) {
    score += cfg.timeBonusScore;
  }
  if (timers.game % 120 == 0) {
    currentDPS = totalDamage - lastDamage1s;
    lastDamage1s = totalDamage; 
  }
  let berserkInterval = cfg.berserkInterval;
  let berserkHpScale = cfg.berserkHpScale;
  if (gameMode === "hard") {
    if (player.level >= 40) {
      berserkInterval = 160;
      berserkHpScale = 1.14;
    } else if (player.level >= 34) {
      berserkInterval = 240;
      berserkHpScale = 1.09;
    }
  } else if (gameMode === "extra" && player.level >= 40) {
    berserkInterval = 80;
    berserkHpScale = 1.16;
  }
  if (player.level >= cfg.berserkLevel && timers.game % berserkInterval == 0) {
    enemyScale.hp *= berserkHpScale;
    timesPerAdd += cfg.berserkAddInc;
  } 
  // ▼ 回復処理
  if (player.phoenixPassive) {
    if (timers.game % 10 == 0) {
      player.hp = min(player.maxHp, player.hp + player.regen * 0.1);
    }
    if (timers.game % 450 == 0) {
      player.hp = min(player.maxHp, player.hp + player.maxHp * 0.05);
    }
  } else {
    if (timers.game % 1800 == 0) {
      player.hp = min(player.maxHp, player.hp + player.regen);
    }
  }
  if (player.hp <= 0 && gameState !== "gameOver") {
    if(player.phoenixPassive&&!player.phoenixRevived){
      player.phoenixRevived=true;
      gameState = "phoenix"
      player.hp = 1;
      player.invincibilityTime = 120;
      timers.phoenix = 0;
    }else{
      gameState = "gameOver";
      let gainCoin = floor((score / 100) * player.coinScale);
      coin += gainCoin;
      runCoin += gainCoin;
      localStorage.setItem("coin", coin);
    }
  }
}

function setLevelUp() {
  let cfg = modeConfigs[gameMode];
  gameState = "levelUP";
  player.level++;
  player.EXP -= player.nextExp;
  if (player.EXP < 0) player.EXP = 0;
  if (player.godPassive) {
    player.power *= 1.08;
  }
  score += floor(player.level * 40 * pow(cfg.scoreScale, 1.5));
    if (cfg.milestones) {
    let m = cfg.milestones.find((item) => item.level === player.level);
    if (m) {
      enemyScale.hp *= m.hpMult;
      enemyScale.EXP *= m.expMult;
      for (let enemy of enemies) {
        enemy.hp *= m.hpMult;
        enemy.maxHp *= m.hpMult;
        enemy.EXP *= m.expMult;
      }
    }
  }
  if (gameMode === "normal" && player.level >= 45) {
    gameState = "gameClear";
    let baseCoin = floor((score / 100) * player.coinScale);
    let clearBonusCoin = 5000;
    let clearBonusJewel = 50;
    coin += baseCoin + clearBonusCoin;
    runCoin += baseCoin + clearBonusCoin;
    jewel += clearBonusJewel;
    runJewel += clearBonusJewel;
    localStorage.setItem("coin", coin);
    localStorage.setItem("jewel", jewel);
    return;
  }else if(gameMode === "hard" && player.level >= 65){
    gameState = "gameClear";
    let baseCoin = floor((score / 100) * player.coinScale);
    let clearBonusCoin = 50000;
    let clearBonusJewel = 1000;
    coin += baseCoin + clearBonusCoin;
    runCoin += baseCoin + clearBonusCoin;
    jewel += clearBonusJewel;
    runJewel += clearBonusJewel;
    localStorage.setItem("coin", coin);
    localStorage.setItem("jewel", jewel);
    return;
  }
  if (gameMode === "extra") {
    if (player.level >= 10 && player.level % 5 === 0) {
      crystal += 5;
      runCrystal += 5;
      localStorage.setItem("crystal", crystal);
    } else if (player.level >= 20) {
      crystal += 1;
      runCrystal += 1;
      localStorage.setItem("crystal", crystal);
    }
  }else if(gameMode ==="hell"){
    if (player.level >= 3 && player.level % 3 === 0) {
      crystal += 10;
      runCrystal += 10;
      localStorage.setItem("crystal", crystal);
    } else if (player.level >= 7) {
      crystal += 5;
      runCrystal += 5;
      localStorage.setItem("crystal", crystal);
    }
  }
  LevelUps = shuffle(getAvailableUpgrades()).slice(0, 3);
  player.nextExp = player.nextExp * 1.348;
  if (player.level >= cfg.rushLevel) {
    enemyScale.hp *= 1.26;
    enemyScale.EXP *= 1.105;
    timesPerAdd += 0.85;
  } else {
    enemyScale.hp *= 1.105;
    enemyScale.EXP *= 1.075;
    if (player.level % 3 == 2) {
      timesPerAdd++;
    }
  }
}

function drawGame() {
  push();
  let moveX = player.drawX - player.x;
  let moveY = player.drawY - player.y;
  translate(moveX, moveY);
  drawDecoration();
  // ▼ 1. 枠線なしで軽いグループ（装飾・毒ガス・経験値オーブ・弾）
  noStroke();
  fill("#af00afcf");
  for (let poisonGas of poisonGases) {
    poisonGas.display();
  }
  fill("#00ffff");
  for (let expOrb of expOrbs) {
    expOrb.display();
  }
  fill("#ffff40"); // ★ ノーマル敵(白)と被らない明るい黄色
  for (let bullet of bullets) {
    bullet.display();
  }

  // ▼ 2. 枠線ありで視認性を保つグループ（敵・アイテム・プレイヤー）
  strokeWeight(1);
  stroke(0);
  drawEnemies();
  for (let item of items) {
    stroke(0);
    switch (item.type) {
      case "magnet":
        fill("#aaaaaa");
        rect(item.x - 10, item.y - 3, 20, 6);
        fill("#d90000");
        rect(item.x - 10, item.y - 3, 10, 6);
        fill("#0000d9");
        rect(item.x, item.y - 3, 10, 6);
        break;
      case "ore":
        fill("#bf00df");
        circle(item.x, item.y, 15);
        noStroke();
        fill("#ffffffaf");
        circle(item.x + 2, item.y - 2, 2.5);
        break;
    }
  }
  for (let laser of lasers) {
    laser.display();
  }
  for (let slash of slashes) { // ★追加
    slash.display();
  }
  drawPlayer();
  if(gameState==="phoenix"){
    drawPhoenixRevive();
  }
  pop();
  drawHPBar();
  
}

function addEnemy() {
  let cfg = modeConfigs[gameMode];
  if (enemies.length >= cfg.maxEnemies) {
    return;
  }
  if (timers.addEnemies >= interval) {
    timers.addEnemies = 0;
    for (let i = 0; i < timesPerAdd; i++) {
      let type = pickEnemyType();
      let angle = random(TWO_PI);
      let x = (sin(angle) * W) / sqrt(2);
      let y = (cos(angle) * W) / sqrt(2);
      enemies.push(
        new Enemy(
          x + player.x,
          y + player.y,
          type.hp * enemyScale.hp,
          type.speed * cfg.enemySpeedScale,
          type.EXP * enemyScale.EXP,
          type.name,
          type.score * cfg.scoreScale,
          type.colour,
          type.size,
          type.dropOreCertain,
          type.dropOreQuantity
        )
      );
    }
  }
}

function pickEnemyType() {
  let cfg = modeConfigs[gameMode];
  if (cfg.useExtraTable) {
    let total = extraSpawnTable.reduce((sum, item) => sum + item.weight, 0);
    let r = random(total);
    for (let item of extraSpawnTable) {
      if (r < item.weight) return enemyTypes[item.type];
      r -= item.weight;
    }
  }
  let currentTable = spawnTable.find((table) => player.level >= table.minLevel);
  if (!currentTable) return enemyTypes.normal;
  let total = 0;
  for (let item of currentTable.weights) {
    total += item.weight;
  }
  let r = random(total);
  for (let item of currentTable.weights) {
    if (r < item.weight) {
      return enemyTypes[item.type];
    }
    r -= item.weight;
  }
  return enemyTypes.normal;
}

function generateDecorations() {
  let startX = floor((player.x - W) / 100) * 100;
  let endX = floor((player.x + W) / 100) * 100;
  let startY = floor((player.y - W) / 100) * 100;
  let endY = floor((player.y + W) / 100) * 100;
  for (let x = startX; x <= endX; x += 100) {
    for (let y = startY; y <= endY; y += 100) {
      let keyGenerate = x + "," + y;
      if (!generated.has(keyGenerate)) {
        generated.add(keyGenerate);
        if (random() < 0.5) {
          decorations.push({
            x: x + random(-50, 50),
            y: y + random(-50, 50),
            type: floor(random(3)),
            colorNumber: floor(random(7)),
          });
        }
      }
    }
  }
}

function updatePlayer() {
  if (player.invincibilityTime > 0) {
    player.invincibilityTime--;
  }
  if (keyIsDown(UP_ARROW)) {
    player.y -= player.speed;
  } else if (keyIsDown(DOWN_ARROW)) {
    player.y += player.speed;
  }
  if (keyIsDown(LEFT_ARROW)) {
    player.x -= player.speed;
  } else if (keyIsDown(RIGHT_ARROW)) {
    player.x += player.speed;
  }
}

function drawPlayer() {
  strokeWeight(1);
  if (player.invincibilityTime % 8 > 4) {
    noStroke();
    fill(modeConfigs[gameMode].bgColor);
    circle(player.x, player.y, 30);
    stroke(0, 0, 0, 100);
    let c = color(player.charaColor);
    c.setAlpha(100);
    fill(c);
  } else {
    stroke(0);
    fill(player.charaColor);
  }
  circle(player.x, player.y, 30);
}

function drawDecoration() {
  strokeWeight(1);
  let left = player.x - W / 2;
  let right = player.x + W / 2;
  let top = player.y - W / 2;
  let bottom = player.y + W / 2;
  for (let d of decorations) {
    if (d.x >= left && d.x <= right && d.y >= top && d.y <= bottom) {
      stroke(0);
      switch (d.type) {
        case 0:
          fill("#dadada");
          ellipse(d.x, d.y, 10, 5);
          break;
        case 1:
          fill("#0adf0a");
          triangle(d.x - 5, d.y, d.x + 5, d.y, d.x - 5, d.y - 15);
          triangle(d.x - 5, d.y, d.x + 5, d.y, d.x + 5, d.y - 15);
          break;
        case 2: {
          let wid = 7;
          let colors = [
            "#ff0000",
            "#0000ff",
            "#ffffff",
            "#00ffff",
            "#ff8fff",
            "#ffb000",
            "#ff00ff",
          ];
          fill(colors[d.colorNumber]);
          for (let i = 0; i < 5; i++) {
            let x = (sin((i * PI * 4) / 5) * wid) / 2;
            let y = (cos((i * PI * 4) / 5) * wid) / 2;
            circle(d.x + x, d.y - y, wid);
          }
          fill("#ffff00");
          circle(d.x, d.y, wid);
          break;
        }
      }
    }
  }
}

function addBullet() {
  if (timers.bullet >= player.intervalBullet) {
    timers.bullet = 0;
    let d = (W * W) / 2.25;
    let vx = 0;
    let vy = 0;
    for (let enemy of enemies) {
      let dx = enemy.x - player.x;
      let dy = enemy.y - player.y;
      let range = dx * dx + dy * dy;
      if (range < d) {
        d = range;
        vx = dx;
        vy = dy;
      }
    }
    if (d < (W * W) / 2.25) {
      let baseAngle = atan2(vy, vx);
      let spread =
        player.bulletQuantity >= 30
          ? TWO_PI / player.bulletQuantity
          : radians(12);
      for (let i = 0; i < player.bulletQuantity; i++) {
        let offset = (i - (player.bulletQuantity - 1) / 2) * spread;
        let angle = baseAngle + offset;
        bullets.push(
          new Bullet(
            player.x,
            player.y,
            cos(angle),
            sin(angle),
            player.bulletSpeed,
            player.power * player.bulletDamageScale,
            player.penetrate
          )
        );
      }
    }
  }
}

function addGas() {
  if (timers.poisonGas >= player.intervalGas) {
    if (jewelUpgrades[5].level < 1 && !player.unlockGas) return;
    timers.poisonGas = 0;
    let x = random(player.x - W / 2, player.x + W / 2);
    let y = random(player.y - W / 2, player.y + W / 2);
    let r = player.gasRadius;
    let damage = player.power * 0.1 * player.gasScale;
    poisonGases.push(new PoisonGas(x, y, r, damage, player.gasDuration, 3));
  }
}

function addLaser() {
  if (timers.laser >= player.laserInterval) {
    if (jewelUpgrades[6].level < 1 && !player.unlockLaser) return;
    timers.laser = 0;
    let damage = player.power * 3.6 * player.laserScale;
    let qty = player.laserQuantity || 1;
    for (let i = 0; i < qty; i++) {
      let angle = random(TWO_PI);
      let sx = player.x + cos(angle) * W * 2;
      let sy = player.y + sin(angle) * W * 2;
      let ex = player.x + cos(angle - PI) * W * 2;
      let ey = player.y + sin(angle - PI) * W * 2;
      lasers.push(new Laser(sx, sy, ex, ey, damage, player.laserWidth));
    }
  }
}

function addSlash() {
  if (!player.slashPassive) return;
  if (timers.slash >= 150) {
    timers.slash = 0;
    let damage =
      player.power *
      player.bulletDamageScale *
      player.gasScale *
      player.laserScale;
    slashes.push(new Slash(damage, 180));
  }
}

function getAvailableUpgrades() {
  return upgrades.filter(
    (upgrade) => !upgrade.available || upgrade.available()
  );
}

function keyPressed() {
  if (gameState === "levelUP") {
    if (keyCode >= 49 && keyCode <= 51) {
      LevelUps[keyCode - 49].effects();
      gameState = "playing";
    }
  }
  if (gameState === "gameOver" || gameState === "gameClear") {
    if (key === "r" || key === "R") {
      resetPlayer();
    } else if (key === "h" || key === "H") {
      gameState = "home";
    }
  } else if (gameState === "playing") {
    if (key === "f" || key === "F") {
      gameSpeed = (gameSpeed % 3) + 1; // 1 → 2 → 3 → 1 とループ
    }
  } else if (gameState == "home") {
    if (key === RIGHT_ARROW) {
      shopState++;
      shopState %= shopStates.length;
    }
    if (key === LEFT_ARROW) {
      shopState += shopStates.length - 1;
      shopState %= shopStates.length;
    }
    if (keyCode >= 49 && keyCode <= 56) {
      let index = keyCode - 49;
      switch (shopStates[shopState]) {
        case "coin": {
          let upgrade = permanentUpgrades[index];
          if (upgrade.level >= upgrade.limit) {
            return;
          }
          if (coin >= upgrade.price) {
            coin -= upgrade.price;
            upgrade.level++;
            upgrade.price += 100 + floor(upgrade.level / 5) * 100;
            localStorage.setItem("coin", coin);
            localStorage.setItem(
              "permanentUpgrades",
              JSON.stringify(permanentUpgrades)
            );
          }
          break;
        }
        case "jewel": {
          let upgrade = jewelUpgrades[index];
          if (!upgrade || upgrade.level >= upgrade.limit) {
            return;
          }
          if (jewel >= upgrade.price) {
            jewel -= upgrade.price;
            upgrade.level++;
            upgrade.price +=
              upgrade.add + floor(upgrade.level / 5) * upgrade.add;
            localStorage.setItem("jewel", jewel);
            localStorage.setItem(
              "jewelUpgrades",
              JSON.stringify(jewelUpgrades)
            );
          }
          break;
        }
        case "gas": {
          if (jewelUpgrades[5].level < 1) return;
          let upgrade = gasUpgrades[index];
          if (!upgrade || upgrade.level >= upgrade.limit) {
            return;
          }
          if (jewel >= upgrade.price) {
            jewel -= upgrade.price;
            upgrade.level++;
            upgrade.price +=
              upgrade.add + floor(upgrade.level / 5) * upgrade.add;
            localStorage.setItem("jewel", jewel);
            localStorage.setItem("gasUpgrades", JSON.stringify(gasUpgrades));
          }
          break;
        }
        case "laser": {
          if (jewelUpgrades[6].level < 1) return; // レーザー未解放なら買えない
          let upgrade = laserUpgrades[index];
          if (!upgrade || upgrade.level >= upgrade.limit) {
            return;
          }
          if (jewel >= upgrade.price) {
            jewel -= upgrade.price;
            upgrade.level++;
            upgrade.price +=
              upgrade.add + floor(upgrade.level / 5) * upgrade.add;
            localStorage.setItem("jewel", jewel);
            localStorage.setItem(
              "laserUpgrades",
              JSON.stringify(laserUpgrades)
            );
          }
          break;
        }
        case "gacha": {
          let types = ["normal", "rare", "special"];
          if (index >= 0 && index <= 2) {
            let t = types[index];
            if (keyIsDown(SHIFT) && isGachaCompleted(t)) {
              rollGachaMax(t);
            } else {
              rollGacha(t, 1);
            }
          } else if (index >= 3 && index <= 5) {
            rollGacha(types[index - 3], 10);
          }
          break;
        }
        case "chara": {
          let list = getFilteredCharacters();
          let target = list[charaPage * 8 + index];
          if (target && target.chara.unlocked) {
            selectedCharIndex = target.originalIndex;
            saveCharacterData();
          }
          break;
        }
      }
    }
    if (key === "s" || key === "S") {
      resetPlayer();
    } else if (key === "m" || key === "M") {
      gameModeIndex = (gameModeIndex + 1) % gameModes.length;
      gameMode = gameModes[gameModeIndex];
    } else if (key === "e" || key === "E") {
      exportSaveData();
    }
    if (shopStates[shopState] === "chara") {
      let list = getFilteredCharacters();
      let maxPage = max(0, ceil(list.length / 8) - 1);
      if (key === "d" || key === "D" || keyCode === DOWN_ARROW) {
        charaPage = (charaPage + 1) % (maxPage + 1);
      } else if (key === "a" || key === "A" || keyCode === UP_ARROW) {
        charaPage = (charaPage + maxPage) % (maxPage + 1);
      } else if (key === "q" || key === "Q") {
        charaFilterIndex = (charaFilterIndex + 1) % charaFilters.length;
        charaPage = 0; // フィルター変更時は1ページ目に戻す
      }
    }
  }
}
function windowResized() {
  W = Math.min(windowWidth, windowHeight);
  resizeCanvas(W, W);

  player.drawX = W / 2;
  player.drawY = W / 2;
}

function resetPlayer() {
  let cfg = modeConfigs[gameMode];
  let chara = characterTemplates[selectedCharIndex];
  let base = chara.base || {};
  let per = chara.perTotsu || {};

  // 倍率系（未記入は 1.0 基準）
  const cScale = (statKey) =>
    (base[statKey] !== undefined ? base[statKey] : 1.0) +
    (per[statKey] || 0) * chara.totsu;

  // 加算系（未記入は 0 基準）
  const cAdd = (statKey) =>
    (base[statKey] || 0) + (per[statKey] || 0) * chara.totsu;

  player = {
    x: 0,
    y: 0,
    drawX: W / 2,
    drawY: W / 2,
    charaColor: chara.color,
    unlockGas: !!base.unlockGas,
    unlockLaser: !!base.unlockLaser,
    gamblerPassive: !!base.gamblerPassive,
    phoenixPassive: !!base.phoenixPassive,
    berserkerPassive: !!base.berserkerPassive,
    phoenixRevived: false,
    godPassive: !!base.godPassive,
    slashPassive: !!base.slashPassive, // ★追加
    speed:
      1.2 *
      (1 + permanentUpgrades[4].level * permanentUpgrades[4].value) *
      cScale("speedScale"),
    hp:
      100 *
      (1 + permanentUpgrades[1].level * permanentUpgrades[1].value) *
      cScale("hpScale"),
    maxHp:
      100 *
      (1 + permanentUpgrades[1].level * permanentUpgrades[1].value) *
      cScale("hpScale"),
    invincibilityTime: 0,
    intervalGas: max(
      10,
      480 /
        ((1 + gasUpgrades[3].level * gasUpgrades[3].value) *
          cScale("gasIntervalScale"))
    ),
    gasDuration:
      240 *
      (1 + gasUpgrades[2].level * gasUpgrades[2].value) *
      cScale("gasDurationScale"),
    gasRadius:
      70 *
      (1 + gasUpgrades[1].level * gasUpgrades[1].value) *
      cScale("gasRadiusScale"),
    gasScale:
      (1 + gasUpgrades[0].level * gasUpgrades[0].value) * cScale("gasScale"),
    intervalBullet: max(
      3,
      75 /
        ((1 + permanentUpgrades[3].level * permanentUpgrades[3].value) *
          cfg.statScale *
          cScale("atkSpeedScale"))
    ),
    bulletQuantity: 1 + jewelUpgrades[3].level + floor(cAdd("addBullet")),
    bulletSpeed:
      3.5 *
      (1 + jewelUpgrades[0].level * jewelUpgrades[0].value) *
      cScale("bulletSpeedScale"),
    power:
      20 *
      (1 + permanentUpgrades[0].level * permanentUpgrades[0].value) *
      cfg.statScale *
      cScale("powerScale"),
    EXP: 0,
    nextExp: 50 * cfg.nextExpScale,
    level: 1,
    increaseEXP:
      (1 + permanentUpgrades[2].level * permanentUpgrades[2].value) *
      cScale("expScale"),
    collectRange:
      (W / 6) *
      (1 + permanentUpgrades[6].level * permanentUpgrades[6].value) *
      cScale("collectScale"),
    bulletDamageScale:
      (1 + jewelUpgrades[2].level * jewelUpgrades[2].value) *
      cScale("bulletDamageScale"),
    penetrate: jewelUpgrades[4].level + floor(cAdd("addPenetrate")),
    laserInterval: max(
      30,
      510 /
        ((1 + laserUpgrades[2].level * laserUpgrades[2].value) *
          cScale("laserIntervalScale"))
    ),
    laserScale:
      (1 + laserUpgrades[0].level * laserUpgrades[0].value) *
      cScale("laserScale"),
    laserWidth:
      90 *
      (1 + laserUpgrades[1].level * laserUpgrades[1].value) *
      cScale("laserWidthScale"),
    laserQuantity: 1 + laserUpgrades[3].level,
    regen:
      permanentUpgrades[7].level * permanentUpgrades[7].value +
      cAdd("addRegen"),
    coinScale:
      (1 + permanentUpgrades[5].level * permanentUpgrades[5].value) *
      cScale("coinScale"),
    oreChanceScale: cScale("oreChanceScale"),
  };
  score = 0;
  enemyScale = { hp: cfg.enemyHpScale, EXP: cfg.enemyExpScale };
  LevelUps = [];
  timers = { bullet: 0, addEnemies: 200, game: 0, poisonGas: 0, laser: 0 ,phoenix: 0,slash: 0,};
  gameState = "playing";
  timesPerAdd = cfg.timesPerAdd;
  interval = cfg.interval;
  items = [];
  enemies = [];
  bullets = [];
  expOrbs = [];
  poisonGases = [];
  lasers = [];
  slashes = [];
  totalDamage = 0;
  currentDPS = 0;
  lastDamage1s = 0; 
  runCoin = 0;
  runJewel = 0;
  runCrystal = 0;
}

function updateGrid() {
  grid.clear();
  for (let enemy of enemies) {
    let gx = floor(enemy.x / CELL_SIZE);
    let gy = floor(enemy.y / CELL_SIZE);
    let cellKey = gx + "," + gy;
    if (!grid.has(cellKey)) {
      grid.set(cellKey, []);
    }
    grid.get(cellKey).push(enemy);
  }
}

function getNearbyEnemies(x, y) {
  let gx = floor(x / CELL_SIZE);
  let gy = floor(y / CELL_SIZE);
  let nearby = [];
  for (let dx = -1; dx <= 1; dx++) {
    for (let dy = -1; dy <= 1; dy++) {
      let cellKey = gx + dx + "," + (gy + dy);
      if (grid.has(cellKey)) {
        for (let e of grid.get(cellKey)) {
          nearby.push(e);
        }
      }
    }
  }
  return nearby;
}

// 指定した座標(x, y)から半径(radius)が覆うグリッドの敵だけを取得する関数
function getEnemiesInRadius(x, y, radius) {
  let minGx = floor((x - radius) / CELL_SIZE);
  let maxGx = floor((x + radius) / CELL_SIZE);
  let minGy = floor((y - radius) / CELL_SIZE);
  let maxGy = floor((y + radius) / CELL_SIZE);

  let nearby = [];
  for (let gx = minGx; gx <= maxGx; gx++) {
    for (let gy = minGy; gy <= maxGy; gy++) {
      let cellKey = gx + "," + gy;
      if (grid.has(cellKey)) {
        for (let e of grid.get(cellKey)) {
          nearby.push(e);
        }
      }
    }
  }
  return nearby;
}

function rollGacha(type, count = 1) {
  let singleCost = type === "normal" ? 25000 : type === "rare" ? 2000 : 100;
  let totalCost = singleCost * count;

  if (type === "normal") {
    if (coin < totalCost) return;
    coin -= totalCost;
    localStorage.setItem("coin", coin);
  } else if (type === "rare") {
    if (jewel < totalCost) return;
    jewel -= totalCost;
    localStorage.setItem("jewel", jewel);
  } else if (type === "special") {
    if (crystal < totalCost) return;
    crystal -= totalCost;
    localStorage.setItem("crystal", crystal);
  }

    let results = [];
  for (let i = 0; i < count; i++) {
    let r = random();
    // ★ スペシャルガチャのSSR確率計算（10回連続外れ以降、1回ごとに+5%）
    let ssrRate = 0.1 + max(0, specialPityCount - 9) * 0.05;
    let targetRarity =
      type === "normal"
        ? r < 0.1 ? "R" : "N"
        : type === "rare"
        ? r < 0.1 ? "SR" : "R"
        : r < ssrRate ? "SSR" : "SR";

    // ★ カウントの更新と保存
    if (type === "special") {
      if (targetRarity === "SSR") {
        specialPityCount = 0;
      } else {
        specialPityCount++;
      }
      localStorage.setItem("specialPityCount", specialPityCount);
    }

    let pool = characterTemplates.filter((c) => c.rarity === targetRarity);
    if (pool.length === 0) continue;
    let picked = random(pool);

    let statusText = "";
    let bonusText = "";

    if (!picked.unlocked) {
      picked.unlocked = true;
      picked.totsu = 0;
      statusText = "NEW! 解放！";
    } else if (picked.totsu < picked.maxTotsu) {
      picked.totsu++;
      statusText = `限界突破 (${picked.totsu}/${picked.maxTotsu}凸)`;
    } else {
      statusText = "完凸済み変換";
      if (type === "normal") {
        let gain = picked.rarity === "R" ? 500 : 150;
        jewel += gain;
        bonusText = `Jewel +${gain}`;
      } else if (type === "rare") {
        let gain = picked.rarity === "SR" ? 5 : 1;
        crystal += gain;
        bonusText = `Crystal +${gain}`;
      } else if (type === "special") {
        let gain = picked.rarity === "SSR" ? 80 : 25;
        crystal += gain;
        bonusText = `Crystal +${gain}`;
      }
    }

    results.push({
      chara: picked,
      statusText: statusText,
      bonusText: bonusText,
    });
  }

  localStorage.setItem("jewel", jewel);
  localStorage.setItem("crystal", crystal);
  saveCharacterData();
  gachaResult = results;
}
// 指定したガチャから排出される全キャラが解放＆完凸済みか判定
function isGachaCompleted(type) {
  let targetRarities =
    type === "normal"
      ? ["N", "R"]
      : type === "rare"
      ? ["R", "SR"]
      : ["SR", "SSR"];

  let pool = characterTemplates.filter((c) =>
    targetRarities.includes(c.rarity)
  );
  return pool.length > 0 && pool.every((c) => c.unlocked && c.totsu >= c.maxTotsu);
}

// 排出キャラ全員が完凸済みのとき専用：買える限り一括変換
function rollGachaMax(type) {
  if (!isGachaCompleted(type)) return;

  let singleCost = type === "normal" ? 25000 : type === "rare" ? 2000 : 100;
  let maxCount =
    type === "normal"
      ? floor(coin / singleCost)
      : type === "rare"
      ? floor(jewel / singleCost)
      : floor(crystal / singleCost);

  if (maxCount <= 0) return;

  let totalCost = singleCost * maxCount;
  if (type === "normal") coin -= totalCost;
  else if (type === "rare") jewel -= totalCost;
  else crystal -= totalCost;

  let totalGainJewel = 0;
  let totalGainCrystal = 0;

  for (let i = 0; i < maxCount; i++) {
    let r = random();
    let targetRarity =
      type === "normal"
        ? r < 0.1 ? "R" : "N"
        : type === "rare"
        ? r < 0.1 ? "SR" : "R"
        : r < 0.1 ? "SSR" : "SR";

    if (type === "normal") {
      totalGainJewel += targetRarity === "R" ? 500 : 150;
    } else if (type === "rare") {
      totalGainCrystal += targetRarity === "SR" ? 5 : 1;
    } else if (type === "special") {
      totalGainCrystal += targetRarity === "SSR" ? 80 : 25;
    }
  }

  jewel += totalGainJewel;
  crystal += totalGainCrystal;

  localStorage.setItem("coin", coin);
  localStorage.setItem("jewel", jewel);
  localStorage.setItem("crystal", crystal);

  // 一括変換用の専用結果オブジェクトをセット
  gachaResult = {
    isBulk: true,
    count: maxCount,
    gainJewel: totalGainJewel,
    gainCrystal: totalGainCrystal,
  };
}

function getFilteredCharacters() {
  let currentFilter = charaFilters[charaFilterIndex];
  return characterTemplates
    .map((c, idx) => ({ chara: c, originalIndex: idx }))
    .filter((item) => {
      if (currentFilter === "ALL") return true;
      if (currentFilter === "UNLOCKED") return item.chara.unlocked;
      return item.chara.rarity === currentFilter;
    });
}

function drawEnemies() {
  let visibleDamagedEnemies = [];
  let margin = W / 2 + 50;

  for (let enemy of enemies) {
    if (
      enemy.x < player.x - margin ||
      enemy.x > player.x + margin ||
      enemy.y < player.y - margin ||
      enemy.y > player.y + margin
    ) {
      continue;
    }
    fill(enemy.colour);
    circle(enemy.x, enemy.y, enemy.size);
    if (enemy.maxHp > enemy.hp) {
      visibleDamagedEnemies.push(enemy);
    }
  }

  if (visibleDamagedEnemies.length > 0) {
    strokeWeight(4);
    stroke("#555555");
    for (let enemy of visibleDamagedEnemies) {
      line(enemy.x - 15, enemy.y - 22, enemy.x + 15, enemy.y - 22);
    }
    stroke("#00ff00");
    for (let enemy of visibleDamagedEnemies) {
      let wid = max(0, (enemy.hp / enemy.maxHp) * 30);
      line(enemy.x - 15, enemy.y - 22, enemy.x - 15 + wid, enemy.y - 22);
    }
    strokeWeight(1);
    stroke(0);
  }
}

function drawPhoenixRevive(){
  background("#ffcf0050");
  noFill();
  stroke("#ffcf00");
  strokeWeight((W / 580) * 40);
  circle(player.x, player.y,W/45/0.707*timers.phoenix);
}
