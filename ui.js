function drawHome() {
  background("#ffffa0");
  noStroke();
  fill("#d28451");
  rect(0, (W / 40) * 7, W, W / 12 + W / 20);
  fill(0, 0, 0, 100);
  rect((W / 3) * 2, W / 5, (W / 12) * 3, W / 12, W / 36);
  fill(255);
  textSize(40);
  textAlign(CENTER, CENTER);
  stroke(255);
  stroke(0);
  strokeWeight(1.5);
  triangle(
    W / 100,
    (W / 40) * 7 + W / 15,
    W / 18,
    (W / 40) * 7 + W / 100,
    W / 18,
    (W / 40) * 7 + (W / 15) * 2 - W / 100
  );
  triangle(
    W - W / 100,
    (W / 40) * 7 + W / 15,
    W - W / 18,
    (W / 40) * 7 + W / 100,
    W - W / 18,
    (W / 40) * 7 + (W / 15) * 2 - W / 100
  );
  strokeWeight(3);
  text("ダダサバイバー風", W / 2, W / 10);
  let tabTitles = {
    coin: "コイン強化",
    jewel: "ジュエル強化",
    gas: "毒ガス強化",
    laser: "レーザー強化",
    gacha: "ガチャ",
    chara: "キャラ編成",
  };
  text(tabTitles[shopStates[shopState]] || "ショップ", W / 3, (W / 120) * 29);

  noStroke();
  text("ダダサバイバー風", W / 2, W / 10);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize((W / 580) * 18);
  let cfg = modeConfigs[gameMode];
  fill(cfg.labelColor);
  text(cfg.label, W / 2, W * 0.895);
  textSize((W / 580) * 26);
  fill(0);
  text("Press S to Start", W / 2, W * 0.955);
  switch (shopStates[shopState]) {
    case "coin":
      drawCoinshop();
      break;
    case "jewel":
      drawJewelshop();
      break;
    case "gas":
      drawGasshop();
      break;
    case "laser":
      drawLasershop();
      break;
    case "gacha":
      drawGachashop()
      break;
    case "chara":
      drawCharashop();
      break;
  }
}

function drawGameOver() {
  noStroke();
  fill(0, 0, 0, 170);
  rect(0, 0, W, W);
  fill(255, 0, 0);
  textAlign(CENTER, CENTER);
  textSize(W * 0.08);
  text("GAME OVER", W / 2, W * 0.25);

  fill(255);
  textSize(W * 0.036);
  text("Level : " + player.level, W / 2, W * 0.37);
  text("Score : " + score.toLocaleString(), W / 2, W * 0.43);

  fill("#ffd700");
  text(
    "獲得: +" + runCoin.toLocaleString() + " Coin  /  +" + runJewel.toLocaleString() + " Jewel  /  +" + runCrystal.toLocaleString() + " Crystal",
    W / 2,
    W * 0.49
  );

  fill("#ffaa50");
  textSize(W * 0.034);
  text("Total Damage : " + floor(totalDamage).toLocaleString(), W / 2, W * 0.56);
  let avgDPS = timers.game > 0 ? floor((totalDamage / timers.game) * 60) : 0;
  text("DPS : " + avgDPS.toLocaleString(), W / 2, W * 0.62);

  fill(255);
  textSize(W * 0.035);
  text("Press R to Restart", W / 2, W * 0.72);
  text("Press H to Go Home", W / 2, W * 0.78);
}

function drawGameClear() {
  noStroke();
  fill(0, 0, 0, 170);
  rect(0, 0, W, W);

  fill("#ffd700");
  textAlign(CENTER, CENTER);
  textSize(W * 0.08);
  text("STAGE CLEAR!", W / 2, W * 0.25);

  fill(255);
  textSize(W * 0.036);
  text("Mode : " + currentMode.toUpperCase() + " (Lv." + player.level + ")", W / 2, W * 0.37);
  text("Score : " + score.toLocaleString(), W / 2, W * 0.43);

  fill("#ffaa50");
  textSize(W * 0.034);
  text("Total Damage : " + floor(totalDamage).toLocaleString(), W / 2, W * 0.50);
  let avgDPS = timers.game > 0 ? floor((totalDamage / timers.game) * 60) : 0;
  text("DPS : " + avgDPS.toLocaleString(), W / 2, W * 0.56);

  fill("#55ffff");
  textSize(W * 0.035);
  text(
    "獲得: +" + runCoin.toLocaleString() + " Coin  /  +" + runJewel.toLocaleString() + " Jewel  /  +" + runCrystal.toLocaleString() + " Crystal",
    W / 2,
    W * 0.64
  );

  fill(255);
  textSize(W * 0.035);
  text("Press R to Restart", W / 2, W * 0.74);
  text("Press H to Go Home", W / 2, W * 0.80);
}

function drawLevelUP() {
  background(0, 0, 0, 160);
  strokeWeight(5);
  textSize(18);
  textAlign(CENTER, CENTER);
  let cardY = W / 5;
  let cardW = W / 4;
  let cardH = (W / 5) * 3;
  for (let [i, levelup] of LevelUps.entries()) {
    let cardX = W / 16 + (W / 16) * 5 * i;
    fill("#ffffd0");
    stroke("#ff6060");
    rect(cardX, cardY, cardW, cardH, W / 20);
    noStroke();
    fill(0);
    text(levelup.name, cardX + cardW / 2, cardY + cardH / 5);
    text(
      "Press " + (i + 1) + " key",
      cardX + cardW / 2,
      cardY + (cardH / 5) * 4
    );
  }
  strokeWeight(1);
}

function drawHPBar() {
  noStroke();
  fill(0, 0, 0, 150);
  rect(0, 0, W, 82);
  let hpWidth = map(player.hp, 0, player.maxHp, 0, W / 2.9);
  let expWidth = map(player.EXP, 0, player.nextExp, 0, W / 2.9);
  stroke(0);
  strokeWeight(1);
  noFill();
  rect(5, 30, W / 2.9, 20);
  rect(5, 5, W / 2.9, 20);
  fill("#00ff00");
  rect(5, 5, hpWidth, 20);
  fill("#00ffff");
  rect(5, 30, expWidth, 20);
  fill(255);
  noStroke();
  textSize((W / 58) * 2);
  textAlign(LEFT, CENTER);
  text("Lv." + player.level, (W / 11) * 5, 15);
  text("Score: " + score, (W / 11) * 5, 40);
  text("Enemy:" + enemies.length, (W / 4) * 3, 15);
  text("Speed: x" + gameSpeed + " (F)", (W / 4) * 3, 40);

  fill("#ffff80");
  text("DPS(1s): " + formatJPNumber(currentDPS), 8, 67);
}

function drawCoinshop() {
  stroke("#c0c030");
  fill("#ffff00");
  circle((W / 3) * 2 + (W / 80) * 3, (W / 120) * 29, W / 20);
  textSize((W / 60) * 2);
  fill("#c0c030");
  noStroke();
  text("C", (W / 3) * 2 + (W / 80) * 3, (W / 120) * 29);
  textSize(18);
  fill(255);
  textAlign(LEFT, CENTER);
  text(coin, (W / 3) * 2 + W / 14, (W / 120) * 29);
  textAlign(CENTER, CENTER);
  strokeWeight(3);
  fill(255);
  textSize((W / 580) * 13);
  for (let i = 0; i < 4; i++) {
    stroke(0);
    let rectX = W / 20 + ((W / 16) * 3 + W / 20) * i;
    let rectY = W / 3;
    fill(255);
    rect(rectX, rectY, (W / 16) * 3, W / 4, W / 20);
    fill(0);
    noStroke();
    text(permanentUpgrades[i].name, rectX + (W / 32) * 3, rectY + W / 25);
    text(
      "レベル :" + permanentUpgrades[i].level,
      rectX + (W / 32) * 3,
      rectY + (W / 25) * 2
    );
    let priceText =
      permanentUpgrades[i].level >= permanentUpgrades[i].limit
        ? "MAX"
        : permanentUpgrades[i].price + "coin";
    text(priceText, rectX + (W / 32) * 3, rectY + (W / 25) * 3);
    text(i + 1 + "Key to Buy", rectX + (W / 32) * 3, rectY + (W / 25) * 4);
  }

  for (let i = 0; i < min(permanentUpgrades.length - 4, 4); i++) {
    let rectX = W / 20 + ((W / 16) * 3 + W / 20) * i;
    let rectY = W / 3 + (W / 32) * 9;
    stroke(0);
    let I = i + 4;
    fill(255);
    rect(rectX, rectY, (W / 16) * 3, W / 4, W / 20);
    fill(0);
    noStroke();
    text(permanentUpgrades[I].name, rectX + (W / 32) * 3, rectY + W / 25);
    text(
      "レベル :" + permanentUpgrades[I].level,
      rectX + (W / 32) * 3,
      rectY + (W / 25) * 2
    );
    let priceText =
      permanentUpgrades[I].level >= permanentUpgrades[I].limit
        ? "MAX"
        : permanentUpgrades[I].price + "coin";
    text(priceText, rectX + (W / 32) * 3, rectY + (W / 25) * 3);
    text(I + 1 + "Key to Buy", rectX + (W / 32) * 3, rectY + (W / 25) * 4);
  }
}

function drawJewelshop() {
  fill("#bf30df");
  circle((W / 3) * 2 + (W / 80) * 3, (W / 120) * 29, W / 20);
  fill("#ffffffaf");
  circle(
    (W / 3) * 2 + (W / 80) * 3 + W / 116,
    (W / 120) * 29 - W / 116,
    W / 100
  );
  textSize(18);
  fill(255);
  textAlign(LEFT, CENTER);
  text(jewel, (W / 3) * 2 + W / 14, (W / 120) * 29);
  textAlign(CENTER, CENTER);

  strokeWeight(3);
  fill(255);
  textSize((W / 580) * 13);
  for (let i = 0; i < 4; i++) {
    stroke(0);
    let rectX = W / 20 + ((W / 16) * 3 + W / 20) * i;
    let rectY = W / 3;
    fill(255);
    rect(rectX, rectY, (W / 16) * 3, W / 4, W / 20);
    fill(0);
    noStroke();
    text(jewelUpgrades[i].name, rectX + (W / 32) * 3, rectY + W / 25);
    text(
      "レベル :" + jewelUpgrades[i].level,
      rectX + (W / 32) * 3,
      rectY + (W / 25) * 2
    );
    let priceText =
      jewelUpgrades[i].level >= jewelUpgrades[i].limit
        ? "MAX"
        : jewelUpgrades[i].price + "jewel";
    text(priceText, rectX + (W / 32) * 3, rectY + (W / 25) * 3);
    text(i + 1 + "Key to Buy", rectX + (W / 32) * 3, rectY + (W / 25) * 4);
  }
  for (let i = 0; i < min(jewelUpgrades.length - 4, 4); i++) {
    let rectX = W / 20 + ((W / 16) * 3 + W / 20) * i;
    let rectY = W / 3 + (W / 32) * 9;
    stroke(0);
    let I = i + 4;
    fill(255);
    rect(rectX, rectY, (W / 16) * 3, W / 4, W / 20);
    fill(0);
    noStroke();
    text(jewelUpgrades[I].name, rectX + (W / 32) * 3, rectY + W / 25);
    text(
      "レベル :" + jewelUpgrades[I].level,
      rectX + (W / 32) * 3,
      rectY + (W / 25) * 2
    );
    let priceText =
      jewelUpgrades[I].level >= jewelUpgrades[I].limit
        ? "MAX"
        : jewelUpgrades[I].price + "jewel";
    text(priceText, rectX + (W / 32) * 3, rectY + (W / 25) * 3);
    text(I + 1 + "Key to Buy", rectX + (W / 32) * 3, rectY + (W / 25) * 4);
  }
}

function drawGasshop() {
  // 右上のジュエル表示
  fill("#bf30df");
  circle((W / 3) * 2 + (W / 80) * 3, (W / 120) * 29, W / 20);
  fill("#ffffffaf");
  circle(
    (W / 3) * 2 + (W / 80) * 3 + W / 116,
    (W / 120) * 29 - W / 116,
    W / 100
  );
  textSize(18);
  fill(255);
  textAlign(LEFT, CENTER);
  text(jewel, (W / 3) * 2 + W / 14, (W / 120) * 29);
  textAlign(CENTER, CENTER);
  // 未解放のときのロック表示
  if (jewelUpgrades[5].level < 1) {
    fill("#ffffff");
    stroke(0);
    textSize((W / 580) * 50);
    text("closing", W / 2, W / 2);
    return;
  }
  strokeWeight(3);
  textSize((W / 580) * 13);
  for (let i = 0; i < gasUpgrades.length; i++) {
    stroke(0);
    let rectX = W / 20 + ((W / 16) * 3 + W / 20) * i;
    let rectY = W / 3;
    fill(255);
    rect(rectX, rectY, (W / 16) * 3, W / 4, W / 20);
    fill(0);
    noStroke();
    text(gasUpgrades[i].name, rectX + (W / 32) * 3, rectY + W / 25);
    text(
      "レベル :" + gasUpgrades[i].level,
      rectX + (W / 32) * 3,
      rectY + (W / 25) * 2
    );
    let priceText =
      gasUpgrades[i].level >= gasUpgrades[i].limit
        ? "MAX"
        : gasUpgrades[i].price + "jewel";
    text(priceText, rectX + (W / 32) * 3, rectY + (W / 25) * 3);
    text(i + 1 + "Key to Buy", rectX + (W / 32) * 3, rectY + (W / 25) * 4);
  }
}
function drawLasershop() {
  fill("#bf30df");
  circle((W / 3) * 2 + (W / 80) * 3, (W / 120) * 29, W / 20);
  fill("#ffffffaf");
  circle(
    (W / 3) * 2 + (W / 80) * 3 + W / 116,
    (W / 120) * 29 - W / 116,
    W / 100
  );
  textSize(18);
  fill(255);
  textAlign(LEFT, CENTER);
  text(jewel, (W / 3) * 2 + W / 14, (W / 120) * 29);
  textAlign(CENTER, CENTER);
  if (jewelUpgrades[6].level < 1) {
    fill("#ffffff");
    stroke(0);
    textSize((W / 580) * 50);
    text("closing", W / 2, W / 2);
    return;
  }

  strokeWeight(3);
  textSize((W / 580) * 13);
  for (let i = 0; i < laserUpgrades.length; i++) {
    stroke(0);
    let rectX = W / 20 + ((W / 16) * 3 + W / 20) * i;
    let rectY = W / 3;
    fill(255);
    rect(rectX, rectY, (W / 16) * 3, W / 4, W / 20);
    fill(0);
    noStroke();
    text(laserUpgrades[i].name, rectX + (W / 32) * 3, rectY + W / 25);
    text(
      "レベル :" + laserUpgrades[i].level,
      rectX + (W / 32) * 3,
      rectY + (W / 25) * 2
    );
    let priceText =
      laserUpgrades[i].level >= laserUpgrades[i].limit
        ? "MAX"
        : laserUpgrades[i].price + "jewel";
    text(priceText, rectX + (W / 32) * 3, rectY + (W / 25) * 3);
    text(i + 1 + "Key to Buy", rectX + (W / 32) * 3, rectY + (W / 25) * 4);
  }
}

function drawGachashop() {
  let currentSsrPercent = min(100, round((0.1 + max(0, specialPityCount - 9) * 0.05) * 100));
  let specialRateText =
    currentSsrPercent > 10
      ? `SR: ${100 - currentSsrPercent}% / SSR: ${currentSsrPercent}% (UP!)`
      : "SR: 90% / SSR: 10%";

  // 右上のクリスタル所持数表示
  drawCrystalIcon((W / 3) * 2 + (W / 80) * 3, (W / 120) * 29, W / 20);
  textSize(18);
  fill(255);
  noStroke();
  textAlign(LEFT, CENTER);
  text(crystal, (W / 3) * 2 + W / 14, (W / 120) * 29);
  // 3種類のガチャカード（単発 1〜3 / 10連 4〜6）
    let gachas = [
    {
      type: "normal",
      title: "ノーマルガチャ",
      singleCost: "1回: 25,000 Coin",
      tenCost: "10連: 250,000 Coin",
      rates: "N: 90% / R: 10%",
      canSingle: coin >= 25000,
      canTen: coin >= 250000,
      accent: "#e6b800",
    },
    {
      type: "rare",
      title: "レアガチャ",
      singleCost: "1回: 2,000 Jewel",
      tenCost: "10連: 20,000 Jewel",
      rates: "R: 90% / SR: 10%",
      canSingle: jewel >= 2000,
      canTen: jewel >= 20000,
      accent: "#bf30df",
    },
    {
      type: "special",
      title: "スペシャルガチャ",
      singleCost: "1回: 100 Crystal",
      tenCost: "10連: 1,000 Crystal",
      rates: specialRateText,
      canSingle: crystal >= 100,
      canTen: crystal >= 1000,
      accent: "#00bfff",
    },
  ];

  textAlign(CENTER, CENTER);
  let cardW = W * 0.28;
  let cardH = W * 0.26;
  let cardY = W * 0.315;

  for (let i = 0; i < gachas.length; i++) {
    let g = gachas[i];
    let cardX = W * 0.04 + (cardW + W * 0.04) * i;
    let completed = isGachaCompleted(g.type);
    
    strokeWeight(3);
    stroke(g.accent);
    fill(g.canSingle ? 255 : 210);
    rect(cardX, cardY, cardW, cardH, W / 25);

    noStroke();
    fill(0);
    textSize((W / 580) * 15);
    text(g.title, cardX + cardW / 2, cardY + cardH * 0.16);

    textSize((W / 580) * 10.5);
    fill("#555555");
    text(g.rates, cardX + cardW / 2, cardY + cardH * 0.33);
    // 単発ガイド（1〜3キー）
    textSize((W / 580) * 11);
    fill(g.canSingle ? "#d90000" : "#888888");
    text(`[${i + 1}] ${g.singleCost}`, cardX + cardW / 2, cardY + cardH * 0.52);

    // 10連ガイド（4〜6キー）
    fill(g.canTen ? "#0055cc" : "#888888");
    text(`[${i + 4}] ${g.tenCost}`, cardX + cardW / 2, cardY + cardH * 0.70);

    // ★ 全員完凸済みの場合のみ一括変換ガイドを表示
    if (completed) {
      textSize((W / 580) * 10);
      fill(g.canSingle ? "#008833" : "#888888");
      text(`[Shift+${i + 1}] 買える限り一括変換`, cardX + cardW / 2, cardY + cardH * 0.88);
    }
  }

  // 下半分：ガチャ結果表示エリア（単発・10連両対応）
  let resX = W * 0.04;
  let resY = W * 0.595;
  let resW = W * 0.92;
  let resH = W * 0.265;

  strokeWeight(2);
  stroke(0);
  fill(255, 255, 255, 230);
  rect(resX, resY, resW, resH, W / 30);
  noStroke();
  if (!gachaResult || (!gachaResult.isBulk && gachaResult.length === 0)) {
    fill(100);
    textSize((W / 580) * 15);
    text("1〜3キーで単発 / 4〜6キーで10連ガチャ！", W / 2, resY + resH / 2);
  } else if (gachaResult.isBulk) {
    // ▼ 全員完凸済みの一括変換結果表示
    textAlign(CENTER, CENTER);
    fill("#008833");
    textSize((W / 580) * 18);
    text(`★ 全員完凸ボーナス：${gachaResult.count.toLocaleString()}回 一括変換！`, W / 2, resY + resH * 0.35);
    fill("#d9005b");
    textSize((W / 580) * 20);
    let rewardText = [];
    if (gachaResult.gainJewel > 0) rewardText.push(`Jewel +${gachaResult.gainJewel.toLocaleString()}`);
    if (gachaResult.gainCrystal > 0) rewardText.push(`Crystal +${gachaResult.gainCrystal.toLocaleString()}`);
    text(`獲得: ${rewardText.join("  /  ")}`, W / 2, resY + resH * 0.68);
  } else if (gachaResult.length === 1) {
    // ▼ 単発時の大きく見やすい表示
    let item = gachaResult[0];
    let c = item.chara;

    stroke(0);
    strokeWeight(2);
    fill(c.color);
    circle(resX + resW * 0.16, resY + resH * 0.5, W * 0.09);

    noStroke();
    textAlign(LEFT, CENTER);
    let textLeft = resX + resW * 0.3;

    fill(0);
    textSize((W / 580) * 20);
    text(`[${c.rarity}] ${c.name}`, textLeft, resY + resH * 0.28);

    fill("#d9005b");
    textSize((W / 580) * 15);
    text(item.statusText, textLeft, resY + resH * 0.55);

    fill("#333333");
    textSize((W / 580) * 13);
    let subText = item.bonusText ? item.bonusText : c.desc;
    text(subText, textLeft, resY + resH * 0.8);
  } else {
    // ▼ 10連時の2列×5行コンパクト一覧表示
    let colW = resW / 2;
    let rowH = (resH - W * 0.02) / 5;

    for (let i = 0; i < gachaResult.length; i++) {
      let item = gachaResult[i];
      let c = item.chara;
      let col = floor(i / 5);
      let row = i % 5;

      let itemX = resX + col * colW + W * 0.025;
      let itemY = resY + W * 0.01 + row * rowH + rowH / 2;

      // キャラ色ドット
      stroke(0);
      strokeWeight(1);
      fill(c.color);
      circle(itemX + W * 0.01, itemY, W * 0.022);

      // キャラ名＋結果テキスト
      noStroke();
      textAlign(LEFT, CENTER);
      textSize((W / 580) * 11);

      // SSRは赤紫、それ以外は黒で強調
      fill(c.rarity === "SSR" ? "#d9005b" : 0);
      let resultLabel = item.bonusText ? item.bonusText : item.statusText;
      text(`[${c.rarity}] ${c.name} (${resultLabel})`, itemX + W * 0.03, itemY);
    }
  }
}

function drawCrystalIcon(x, y, size) {
  push();
  let rX = size * 0.42;
  let rY = size * 0.58;
  stroke("#005577");
  strokeWeight(1.5);
  fill("#00e5ff");
  beginShape();
  vertex(x, y - rY);
  vertex(x + rX, y - rY * 0.4);
  vertex(x + rX, y + rY * 0.4);
  vertex(x, y + rY);
  vertex(x - rX, y + rY * 0.4);
  vertex(x - rX, y - rY * 0.4);
  endShape(CLOSE);

  noStroke();
  fill("#b0ffff");
  beginShape();
  vertex(x, y - rY * 0.55);
  vertex(x + rX * 0.5, y - rY * 0.2);
  vertex(x + rX * 0.5, y + rY * 0.2);
  vertex(x, y + rY * 0.55);
  vertex(x - rX * 0.5, y + rY * 0.2);
  vertex(x - rX * 0.5, y - rY * 0.2);
  endShape(CLOSE);
  pop();
}
function drawCharashop() {
  // 2. 右上の暗い枠のど真ん中に「解放数」を配置（100/100になってもはみ出さないサイズ）
  let unlockedCount = characterTemplates.filter((c) => c.unlocked).length;
  textSize((W / 580) * 14);
  fill(255);
  noStroke();
  textAlign(CENTER, CENTER);
  text(
    `解放: ${unlockedCount}/${characterTemplates.length}`,
    (W / 3) * 2 + W / 8,
    W / 5 + W / 24
  );

  // 1. 操作ガイド＆フィルター・ページ表示バー（茶色の帯の下に離して配置）
  let list = getFilteredCharacters();
  let maxPage = max(1, ceil(list.length / 8));
  if (charaPage >= maxPage) charaPage = 0;
  let currentFilter = charaFilters[charaFilterIndex];

  fill(0);
  textSize((W / 580) * 13);
  text(
    `絞り込み(Q): ${currentFilter}   |   ページ(A/D): ${charaPage + 1} / ${maxPage}`,
    W / 2,
    W * 0.328
  );

  // 4列 × 2段（1ページ最大8体）のキャラカード描画
  let cardW = (W / 16) * 3;
  let cardH = W * 0.2;
  for (let i = 0; i < 8; i++) {
    let item = list[charaPage * 8 + i];
    if (!item) break;

    let c = item.chara;
    let isSelected = item.originalIndex === selectedCharIndex;
    let col = i % 4;
    let row = floor(i / 4);
    let rectX = W / 20 + (cardW + W / 20) * col;
    let rectY = W * 0.35 + (cardH + W * 0.02) * row;

    // 選択中のキャラは赤枠、解放済みは黒枠、未解放はグレー背景
    strokeWeight(isSelected ? 4 : 2);
    stroke(isSelected ? "#ff2020" : c.unlocked ? 0 : 140);
    fill(c.unlocked ? 255 : 195);
    rect(rectX, rectY, cardW, cardH, W / 25);

    // キャラアイコン（未解放ならシルエット風）
    strokeWeight(1.5);
    stroke(c.unlocked ? 0 : 120);
    fill(c.unlocked ? c.color : 130);
    circle(rectX + cardW / 2, rectY + cardH * 0.3, W * 0.045);

    noStroke();
    textAlign(CENTER, CENTER);

    // レアリティ＆名前
    fill(c.unlocked ? 0 : 90);
    textSize((W / 580) * 11);
    text(`[${c.rarity}] ${c.name}`, rectX + cardW / 2, rectY + cardH * 0.62);

    // 凸数またはロック表示
    if (c.unlocked) {
      fill(isSelected ? "#d90000" : "#0055cc");
      textSize((W / 580) * 11);
      let statusLabel = isSelected
        ? `★装備中 (${c.totsu}/${c.maxTotsu}凸)`
        : `${c.totsu}/${c.maxTotsu}凸 (${i + 1}Key)`;
      text(statusLabel, rectX + cardW / 2, rectY + cardH * 0.84);
    } else {
      fill(100);
      textSize((W / 580) * 11);
      text("未解放 (ガチャ)", rectX + cardW / 2, rectY + cardH * 0.84);
    }
  }

  // 下部：現在選択中（装備中）キャラの詳細ステータスバー
  let eq = characterTemplates[selectedCharIndex] || characterTemplates[0];
  let boxX = W * 0.05;
  let boxY = W * 0.785;
  let boxW = W * 0.9;
  let boxH = W * 0.082;

  strokeWeight(2);
  stroke("#ff2020");
  fill(255, 255, 255, 235);
  rect(boxX, boxY, boxW, boxH, W / 40);

  noStroke();
  textAlign(LEFT, CENTER);
  fill(0);
  textSize((W / 580) * 13);
  text(
    `装備中: [${eq.rarity}] ${eq.name} (${eq.totsu}/${eq.maxTotsu}凸)`,
    boxX + W * 0.03,
    boxY + boxH * 0.32
  );
  fill("#333333");
  textSize((W / 580) * 11.5);
  text(eq.desc, boxX + W * 0.03, boxY + boxH * 0.72);
}

function formatJPNumber(num) {
  if (num >= 1e16) return (num / 1e16).toFixed(2) + "京";
  if (num >= 1e12) return (num / 1e12).toFixed(2) + "兆";
  if (num >= 1e8) return (num / 1e8).toFixed(2) + "億";
  if (num >= 1e4) return (num / 1e4).toFixed(1) + "万";
  return num.toLocaleString();
}
