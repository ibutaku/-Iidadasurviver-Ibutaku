class Enemy {
  constructor(
    x,
    y,
    hp,
    speed,
    EXP,
    name,
    Score,
    colour = "#ffffff",
    size = 30,
    dropOreCertain = false,
    dropOreQuantity = 1
  ) {
    this.x = x;
    this.y = y;
    this.hp = hp;
    this.speed = speed;
    this.EXP = EXP;
    this.dead = false;
    this.maxHp = hp;
    this.name = name;
    this.score = Score;
    this.Isdie = false;
    this.colour = colour;
    this.size = size;
    this.dropOreCertain = dropOreCertain;
    this.dropOreQuantity = dropOreQuantity;
    this.isRevived = false;
  }
  display() {
    let margin = W / 2 + this.size;
    if (
      this.x < player.x - margin ||
      this.x > player.x + margin ||
      this.y < player.y - margin ||
      this.y > player.y + margin
    ) {
      return;
    }
    fill(this.colour);
    circle(this.x, this.y, this.size);
    if (this.maxHp > this.hp) {
      let wid = max(0, (this.hp / this.maxHp) * 30);
      strokeWeight(4);
      stroke("#555555");
      line(this.x - 15, this.y - 22, this.x + 15, this.y - 22);
      stroke("#00ff00");
      line(this.x - 15, this.y - 22, this.x - 15 + wid, this.y - 22);
      stroke(0);
      strokeWeight(1);
    }
  }
  update() {
    let cfg = modeConfigs[gameMode];
    let dx = player.x - this.x;
    let dy = player.y - this.y;
    let dSq = dx * dx + dy * dy;
    if (dSq > 0) {
      let d = sqrt(dSq);
      this.x += (dx / d) * this.speed;
      this.y += (dy / d) * this.speed;
    }

    dx = player.x - this.x;
    dy = player.y - this.y;
    dSq = dx * dx + dy * dy;
    let hitDist = 15 + this.size / 2;
      if (dSq <= hitDist ** 2 && player.invincibilityTime == 0) {
        let dmgStep = 6;
        let dmgInc = 5;
        let dmgBase = 10;
        switch(gameMode){
          case "extra":
            dmgStep = 2;
            dmgInc = 10;
            break;
          case "hell":
            dmgStep = 1;
            dmgInc = 30;
            dmgBase = 40;
        }
      let damage =
        player.level >= cfg.rushLevel
          ? dmgBase + floor((player.level - cfg.rushLevel) / dmgStep + 1) * dmgInc
          : dmgBase;

      // ★ EXTRAモード限定：10秒（600フレーム）ごとに1.02倍 ＋ Lv.45以降はレベルごとに1.22倍
      if (gameMode === "extra"|| gameMode === "hell") {
        let timeSteps = floor(timers.game / 300);
        damage *= pow(gameMode === "hell" ? 1.18 : 1.08, timeSteps)

        if (player.level >= 45) {
          damage *= pow(1.25, player.level - 44);
        }
      }
      player.hp -= floor(damage);
      player.invincibilityTime = 45;
    }
    if (dSq > (W * 0.8) ** 2) {
      let angle = random(TWO_PI);
      this.x = player.x + (sin(angle) * W) / sqrt(2);
      this.y = player.y + (cos(angle) * W) / sqrt(2);
    }
    if (this.hp <= 0) {
      this.hp = 0;
      this.dead = true;
      let scoreMult = 1;
      let oreMult = 1;
      // ギャンブラー固有パッシブ判定（復活個体は無限増殖防止のため対象外）
      if (player.gamblerPassive && !this.isRevived) {
        if (random() < 0.75) {
          // 75% 大当たり：スコア5倍＆ジュエル（鉱石）出現率4.5倍
          scoreMult = 5;
          oreMult = 4.5;
        } else {
          // 25% ハズレ：HP4倍の強化個体が2体に分裂して復活
          for (let k = 0; k < 2; k++) {
            let angle = random(TWO_PI);
            let revived = new Enemy(
              this.x + cos(angle) * 20,
              this.y + sin(angle) * 20,
              this.maxHp * 4,
              this.speed,
              this.EXP,
              this.name,
              this.score,
              "#ff00ff",
              this.size,
              this.dropOreCertain,
              this.dropOreQuantity
            );
            revived.isRevived = true;
            enemies.push(revived);
            if (enemies.length >= cfg.maxEnemies) break;
          }
        }
      }
      if(player.berserkerPassive){
        player.power *= 1.0005
      }

      expOrbs.push(new ExpOrb(this.x, this.y, this.EXP));
      score += this.score * scoreMult;

      if (this.name === "split" && enemies.length < cfg.maxEnemies) {
        let m = enemyTypes.mini;
        for (let i = 0; i < 5; i++) {
          let angle = random(TWO_PI);
          enemies.push(
            new Enemy(
              this.x + cos(angle) * 25,
              this.y + sin(angle) * 25,
              m.hp * enemyScale.hp,
              m.speed * cfg.enemySpeedScale,
              m.EXP * enemyScale.EXP,
              m.name,
              m.score * cfg.scoreScale,
              m.colour,
              m.size,
              m.dropOreCertain,
              m.dropOreQuantity
            )
          );
        }
      }

      // 撃破時のアイテムドロップ処理
      if (this.dropOreCertain) {
        if (this.name === "rare") {
          items.push({
            x: this.x,
            y: this.y,
            following: false,
            type: "magnet",
            dead: false,
          });
        }
        for (let i = 0; i < this.dropOreQuantity; i++) {
          items.push({
            x: this.x + random(-10, 10),
            y: this.y + random(-10, 10),
            following: false,
            type: "ore",
            dead: false,
          });
        }
      } else {
        let oreChance =
          (0.01 + jewelUpgrades[1].level * jewelUpgrades[1].value) *
          cfg.oreChanceScale *
          player.oreChanceScale *
          oreMult;
        if (random() <= 0.005) {
          items.push({
            x: this.x,
            y: this.y,
            following: false,
            type: "magnet",
            dead: false,
          });
        } else if (random() <= oreChance) {
          items.push({
            x: this.x,
            y: this.y,
            following: false,
            type: "ore",
            dead: false,
          });
        }
      }
    }
  }
}

class Bullet {
  constructor(x, y, vx, vy, speed, damage, penetrate) {
    this.x = x;
    this.y = y;
    this.vx = vx;
    this.vy = vy;
    this.speed = speed;
    this.damage = damage;
    this.penetrate = penetrate;
    this.dead = false;
    this.hitEnemies = new Set();
  }
  update() {
    this.x += this.vx * this.speed;
    this.y += this.vy * this.speed;
    this.isGoOffScreen();
    this.collideEnemy();
  }
  display() {
    circle(this.x, this.y, 10);
  }
  isGoOffScreen() {
    let left = player.x - W / 2;
    let right = player.x + W / 2;
    let top = player.y - W / 2;
    let bottom = player.y + W / 2;
    if (
      this.x <= left ||
      this.x >= right ||
      this.y <= top ||
      this.y >= bottom
    ) {
      this.dead = true;
    }
  }
  collideEnemy() {
    for (let enemy of getNearbyEnemies(this.x, this.y)) {
      if (enemy.Isdie || this.hitEnemies.has(enemy)) continue;

      let dx = enemy.x - this.x;
      let dy = enemy.y - this.y;
      let d = dx * dx + dy * dy;
      if (d <= 400) {
        this.hitEnemies.add(enemy);
        enemy.hp -= this.damage;
        totalDamage += this.damage;
        if (enemy.hp <= 0) {
          enemy.Isdie = true;
        }

        if (this.penetrate > 0) {
          this.penetrate -= 1;
        } else {
          this.dead = true;
          break;
        }
      }
    }
  }
}

class ExpOrb {
  constructor(x, y, quality) {
    this.x = x;
    this.y = y;
    this.quality = quality;
    this.speed = 15;
    this.following = false;
    this.dead = false;
  }
  update() {
    let dx = player.x - this.x;
    let dy = player.y - this.y;
    let dSq = dx * dx + dy * dy;

    if (this.following) {
      if (dSq < 400) {
        player.EXP += this.quality * player.increaseEXP;
        this.dead = true;
      } else {
        let d = sqrt(dSq);
        this.x += (dx / d) * this.speed;
        this.y += (dy / d) * this.speed;
      }
    } else {
      if (dSq < player.collectRange * player.collectRange) {
        this.following = true;
      }
    }
  }
  display() {
    let margin = W / 2 + 10;
    if (
      this.x < player.x - margin ||
      this.x > player.x + margin ||
      this.y < player.y - margin ||
      this.y > player.y + margin
    ) {
      return;
    }
    circle(this.x, this.y, 10);
  }
}

class PoisonGas {
  constructor(x, y, radius, damage, duration, interval) {
    this.x = x;
    this.y = y;
    this.radius = radius;
    this.damage = damage;
    this.life = duration;
    this.interval = interval;
    this.dead = false;
    this.timer = 0;
  }
  update() {
    if (this.life <= 0) {
      this.dead = true;
      return;
    } else {
      this.timer++;
      this.life--;
    }
    if (this.timer % this.interval === 0) {
      let maxHitDist=this.radius + 30;
      for (let enemy of getEnemiesInRadius(this.x, this.y, maxHitDist)) {
        let hitDist = this.radius + enemy.size/2;
        let hitDistSq = hitDist * hitDist;
        if (enemy.Isdie) continue;
        let dx = enemy.x - this.x;
        let dy = enemy.y - this.y;
        if (dx * dx + dy * dy <= hitDistSq) {
          totalDamage += this.damage;
          enemy.hp -= this.damage;
          if (enemy.hp <= 0) {
            enemy.Isdie = true;
          }
        }
      }
    }
  }
  display() {
    if (this.dead) return;
    let margin = W / 2 + this.radius;
    if (
      this.x < player.x - margin ||
      this.x > player.x + margin ||
      this.y < player.y - margin ||
      this.y > player.y + margin
    ) {
      return;
    }
    if (!this.dead) {
      circle(this.x, this.y, this.radius * 2);
    }
  }
}

class Laser {
  constructor(startX, startY, endX, endY, damage, wid) {
    this.sX = startX;
    this.sY = startY;
    this.eX = endX;
    this.eY = endY;
    this.damage = damage;
    this.wid = wid;
    this.limit = 45;
    this.dead = false;
    this.timer = 3;
    this.hitCounts = new Map();
  }
  display() {
    stroke("#ff0000");
    strokeWeight(this.wid);
    line(this.sX, this.sY, this.eX, this.eY);
    stroke("#ff8090");
    strokeWeight((this.wid / 6) * 5);
    line(this.sX, this.sY, this.eX, this.eY);
  }
  update() {
    this.limit--;
    this.timer--;
    if (this.limit <= 0) {
      this.dead = true;
      return;
    }
    if (this.timer <= 0) {
      this.timer = 6;
      this.collideEnemy();
    }
  }
  collideEnemy() {
    let lx = this.eX - this.sX;
    let ly = this.eY - this.sY;
    let lenSq = lx * lx + ly * ly;
    if (lenSq === 0) return;
    let halfWid = this.wid / 2;
    let margin = W / 2 + 50; // ★ 画面外はるか遠くの敵はスキップ
    for (let enemy of enemies) {
      if (enemy.Isdie) continue;
      if (
        enemy.x < player.x - margin ||
        enemy.x > player.x + margin ||
        enemy.y < player.y - margin ||
        enemy.y > player.y + margin
      ) {
        continue;
      }
      let count = this.hitCounts.get(enemy) || 0;
      if (count >= 3) continue;
      let ex = enemy.x - this.sX;
      let ey = enemy.y - this.sY;
      let t = (ex * lx + ey * ly) / lenSq;
      if (t < 0) t = 0;
      if (t > 1) t = 1;
      let closestX = this.sX + t * lx;
      let closestY = this.sY + t * ly;
      let dx = enemy.x - closestX;
      let dy = enemy.y - closestY;
      let enemyRadius = enemy.size / 2;
      let hitDist = halfWid + enemyRadius;
      if (dx * dx + dy * dy <= hitDist * hitDist) {
        enemy.hp -= this.damage;
        totalDamage+=this.damage;
        this.hitCounts.set(enemy, count + 1);
        if (enemy.hp <= 0) {
          enemy.Isdie = true;
        }
      }
    }
  }
}

class Slash {
  constructor(damage, radius = 150) {
    this.damage = damage;
    this.radius = radius;
    this.duration = 12; // 12F（0.2秒）でちょうど1周
    this.timer = 0;
    this.angle = random(TWO_PI);
    this.dead = false;
  }

  update() {
    this.timer++;
    this.angle += TWO_PI / this.duration; // 1Fあたり30度回転

    // 1周完了した瞬間に半径150以内の敵へ一括ダメージ
    if (this.timer >= this.duration) {
      for (let enemy of getEnemiesInRadius(player.x, player.y, this.radius + 30)) {
        if (enemy.Isdie) continue;
        let dx = enemy.x - player.x;
        let dy = enemy.y - player.y;
        let hitDist = this.radius + enemy.size / 2;
        if (dx * dx + dy * dy <= hitDist * hitDist) {
          enemy.hp -= this.damage;
          totalDamage += this.damage;
          if (enemy.hp <= 0) {
            enemy.Isdie = true;
          }
        }
      }
      this.dead = true;
    }
  }

  display() {
    push();
    translate(player.x, player.y);
    rotate(this.angle);

    fill("#40e0ff");
    stroke("#ffffff");
    strokeWeight(2.5);

    let maxAngle = PI / 2.2;
    let maxThick = 34;
    let tipExtend = 55;
    let baseRadius = this.radius - tipExtend;
    let sideWidth = 80;

    beginShape();
    for (let a = -maxAngle; a <= maxAngle; a += 0.04) {
      let taper = cos((a / maxAngle) * HALF_PI);
      let rx = baseRadius + tipExtend * pow(taper, 1.3);
      vertex(cos(a) * rx, sin(a) * sideWidth);
    }
    for (let a = maxAngle; a >= -maxAngle; a -= 0.04) {
      let taper = cos((a / maxAngle) * HALF_PI);
      let rx = baseRadius + tipExtend * pow(taper, 1.3) - maxThick * taper;
      vertex(cos(a) * rx, sin(a) * sideWidth);
    }
    endShape(CLOSE);
    pop();
  }
}
