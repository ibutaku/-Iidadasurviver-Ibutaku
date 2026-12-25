let permanentUpgrades = [
  {
    name: "攻撃力+5%",
    level: 0,
    value: 0.05,
    price: 1000,
    baseprice: 1000,
    limit: 9999,
  },
  {
    name: "最大HP+5%",
    level: 0,
    value: 0.05,
    price: 1000,
    baseprice: 1000,
    limit: 9999,
  },
  {
    name: "獲得経験値+5%",
    level: 0,
    value: 0.05,
    price: 1000,
    baseprice: 1000,
    limit: 9999,
  },
  {
    name: "攻撃速度+4%",
    level: 0,
    value: 0.04,
    price: 1000,
    baseprice: 1000,
    limit: 9999,
  },
  {
    name: "移動速度+7%",
    level: 0,
    value: 0.07,
    price: 1000,
    baseprice: 1000,
    limit: 30,
  },
  {
    name: "獲得コイン+5%",
    level: 0,
    value: 0.05,
    price: 1000,
    baseprice: 1000,
    limit: 9999,
  },
  {
    name: "収集範囲+10%",
    level: 0,
    value: 0.1,
    price: 1000,
    baseprice: 1000,
    limit: 9999,
  },
  {
    name: "自動回復",
    level: 0,
    value: 1,
    price: 5000,
    baseprice: 5000,
    limit: 5,
  },
];

let upgrades = [
  {
    name: "移動速度上昇",
    effects() {
      player.speed += 0.5;
    },
  },
  {
    name: "攻撃力上昇",
    effects() {
      player.power *= 1.3;
    },
  },
  {
    name: "弾数+1",
    effects() {
      player.bulletQuantity++;
    },
  },
  {
    name: "最大HP上昇",
    effects() {
      let gap = player.maxHp;
      player.maxHp = player.maxHp * 1.25;
      player.hp += player.maxHp - gap;
    },
  },
  {
    name: "獲得経験値+30％",
    effects() {
      player.increaseEXP *= 1.3;
    },
  },
  {
    name: "攻撃速度上昇",
    available() {
      return player.intervalBullet > 3;
    },
    effects() {
      if (player.intervalBullet > 30) {
        player.intervalBullet -= 18;
      } else {
        player.intervalBullet /= 1.6;
      }
      if (player.intervalBullet <= 3) {
        player.intervalBullet = 3;
      }
    },
  },
];
let jewelUpgrades = [
  {
    name: "弾速+25%",
    level: 0,
    value: 0.25,
    price: 50,
    baseprice: 50,
    add: 20,
    limit: 10,
  },
  {
    name: "鉱石出現率+0.4%",
    level: 0,
    value: 0.004,
    price: 100,
    baseprice: 100,
    add: 100,
    limit: 15,
  },
  {
    name: "弾ダメージ+20%",
    level: 0,
    value: 0.2,
    price: 150,
    baseprice: 150,
    add: 50,
    limit: 15,
  },
  {
    name: "初期弾数",
    level: 0,
    value: 0.2,
    price: 300,
    baseprice: 300,
    add: 100,
    limit: 30,
  },
  {
    name: "貫通弾",
    level: 0,
    value: 1,
    price: 800,
    baseprice: 800,
    add: 200,
    limit: 5,
  },
  {
    name: "毒ガス",
    level: 0,
    value: 1,
    price: 3000,
    baseprice: 3000,
    add: 3000,
    limit: 1,
  },
  {
    name: "レーザー",
    level: 0,
    value: 1,
    price: 4000,
    baseprice: 4000,
    add: 4000,
    limit: 1,
  },
];

let gasUpgrades = [
  {
    name: "ガス威力+15%",
    level: 0,
    value: 0.15,
    price: 500,
    baseprice: 500,
    add: 100,
    limit: 9999,
  },
  {
    name: "ガス範囲+20%",
    level: 0,
    value: 0.2,
    price: 700,
    baseprice: 700,
    add: 150,
    limit: 9999,
  },
  {
    name: "持続時間+10%",
    level: 0,
    value: 0.1,
    price: 800,
    baseprice: 800,
    add: 100,
    limit: 10,
  },
  {
    name: "発生間隔-20%",
    level: 0,
    value: 0.2,
    price: 1000,
    baseprice: 1000,
    add: 200,
    limit: 20,
  },
];

let laserUpgrades = [
  {
    name: "レーザー威力+15%",
    level: 0,
    value: 0.15,
    price: 800,
    baseprice: 800,
    add: 100,
    limit: 9999,
  },
  {
    name: "レーザー太さ+20%",
    level: 0,
    value: 0.2,
    price: 1200,
    baseprice: 1200,
    add: 200,
    limit: 40,
  },
  {
    name: "発射間隔-12%",
    level: 0,
    value: 0.12,
    price: 1600,
    baseprice: 1600,
    add: 200,
    limit: 10,
  },
  {
    name: "本数+1",
    level: 0,
    value: 1,
    price: 4000,
    baseprice: 4000,
    add: 2000,
    limit: 4,
  },
];
