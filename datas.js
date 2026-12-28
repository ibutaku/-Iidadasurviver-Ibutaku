const modeConfigs = {
  normal: {
    label: "MODE: NORMAL (Press M)",
    labelColor: "#0055cc",
    bgColor: "#6fff6f",
    statScale: 1.0,
    nextExpScale: 1.0,
    enemyHpScale: 1.0,
    enemyExpScale: 1.0,
    enemySpeedScale: 1.0,
    scoreScale: 1.0,
    timeBonusScore: 500,
    oreJewel: 1,
    oreChanceScale: 1.0,
    timesPerAdd: 1,
    interval: 240,
    maxEnemies: 1000,
    berserkLevel: 32,
    rushLevel: 36,
    useExtraTable: false,
    intervalStepNormal: 2500,
    intervalStepRush: 1200,
    berserkInterval: 480,
    berserkHpScale: 1.05,
    berserkAddInc: 0.35,
  },
  hard: {
    label: "MODE: HARD (Press M)",
    labelColor: "#ff1010",
    bgColor: "#6fff6f",
    statScale: 1.7,
    nextExpScale: 1.4,
    enemyHpScale: 2.0,
    enemyExpScale: 1.0,
    enemySpeedScale: 1.0,
    scoreScale: 4.0,
    timeBonusScore: 1250,
    oreJewel: 2,
    oreChanceScale: 2.5,
    timesPerAdd: 2,
    interval: 149,
    maxEnemies: 1000,
    berserkLevel: 22,
    rushLevel: 24,
    useExtraTable: false,
    intervalStepNormal: 1200,
    intervalStepRush: 600,
    berserkInterval: 480,
    berserkHpScale: 1.05,
    berserkAddInc: 0.35,
      hard: {
    label: "MODE: HARD (Press M)",
    labelColor: "#ff1010",
    bgColor: "#6fff6f",
    statScale: 1.7,
    nextExpScale: 1.4,
    enemyHpScale: 2.0,
    enemyExpScale: 1.0,
    enemySpeedScale: 1.25, // 1.0 → 1.25 に引き上げ
    scoreScale: 4.0,
    timeBonusScore: 1250,
    oreJewel: 2,
    oreChanceScale: 2.5,
    timesPerAdd: 2,
    interval: 149,
    maxEnemies: 1000,
    berserkLevel: 22,
    rushLevel: 24,
    useExtraTable: false,
    intervalStepNormal: 1200,
    intervalStepRush: 600,
    berserkInterval: 480,
    berserkHpScale: 1.05,
    berserkAddInc: 0.35,
    milestones: [
      { level: 28, hpMult: 2.5, expMult: 1.2 },
      { level: 38, hpMult: 4.0, expMult: 1.3 },
      { level: 47, hpMult: 8.0, expMult: 1.5 },
      { level: 55, hpMult: 15.0, expMult: 1.6 },
      { level: 60, hpMult: 30.0, expMult: 1.8 },
    ],
  },
  extra: {
    label: "MODE: EXTRA (Press M)",
    labelColor: "#c000ff",
    bgColor: "#622458",
    statScale: 2,
    nextExpScale: 7.0,
    enemyHpScale: 14.0,
    enemyExpScale: 1.1,
    enemySpeedScale: 1.5,
    scoreScale: 15.0,
    timeBonusScore: 4000,
    oreJewel: 3,
    oreChanceScale: 5.8,
    timesPerAdd: 6,
    interval: 60,
    maxEnemies: 1200,
    berserkLevel: 4,
    rushLevel: 8,
    useExtraTable: true,
    intervalStepNormal: 400,
    intervalStepRush: 300,
    berserkInterval: 150,
    berserkHpScale: 1.055,
    berserkAddInc: 0.7,
    milestones: [
      { level: 38, hpMult: 1, expMult: 2.8 },
      { level: 45, hpMult: 10, expMult: 5.7 },
      { level: 52, hpMult: 12, expMult: 10.0 },
      { level: 53, hpMult: 20, expMult: 15.0 },
      { level: 59, hpMult: 50, expMult: 17.5 },
      { level: 65, hpMult: 100, expMult: 17.5 },
      { level: 70, hpMult: 100, expMult: 17.5 },
      { level: 75, hpMult: 200, expMult: 1.5 },
      { level: 85, hpMult: 900, expMult: 1.5 },
      { level: 100, hpMult: 1000, expMult: 30.0 },],
  },
  hell: {
    label: "MODE: HELL (Press M)",
    labelColor: "#c02020",
    bgColor: "#a00403",
    statScale: 1.4,
    nextExpScale: 35,
    enemyHpScale: 2500,
    enemyExpScale: 1.3,
    enemySpeedScale: 1.9,
    scoreScale: 40.0,
    timeBonusScore: 10000,
    oreJewel: 9,
    oreChanceScale: 12,
    timesPerAdd: 12,
    interval: 20,
    maxEnemies: 1300,
    berserkLevel: 3,
    rushLevel: 4,
    useExtraTable: true,
    intervalStepNormal: 1000,
    intervalStepRush: 200,
    berserkInterval: 60,
    berserkHpScale: 1.08,
    berserkAddInc: 1.4,
    milestones: [
      { level: 10, hpMult: 5, expMult: 1.4 },
      { level: 20, hpMult: 25, expMult: 1.9 },
      { level: 30, hpMult: 50, expMult: 2.2 },
      { level: 40, hpMult: 200, expMult: 4.0 },
    ],
  },
};
const enemyTypes = {
  normal: {
    hp: 100,
    EXP: 10,
    speed: 1.1,
    name: "normal",
    score: 100,
    colour: "#ffffff",
    size: 30,
    dropOreCertain:false,
    dropOreQuantity:1,
  },
  fast: {
    hp: 35,
    EXP: 13.5,
    speed: 1.9,
    name: "fast",
    score: 200,
    colour: "#ffba00",
    size: 30,
    dropOreCertain:false,
    dropOreQuantity:1,
  },
  tank: {
    hp: 200,
    EXP: 17.6,
    speed: 0.9,
    name: "tank",
    score: 250,
    colour: "#00afff",
    size: 30,
    dropOreCertain:false,
    dropOreQuantity:1,
  },
  rare: {
    hp: 10,
    EXP: 25,
    speed: 2.0,
    name: "rare",
    score: 750,
    colour: "#ef20bf",
    size: 40,
    dropOreCertain:true,
    dropOreQuantity:2,
  },
  split: {
    hp: 120,
    EXP: 13,
    speed: 1,
    name: "split",
    score: 150,
    colour: "#00f67a",
    size: 36,
    dropOreCertain:false,
    dropOreQuantity:1,
  },
  mini: {
    hp: 30,
    EXP: 6,
    speed: 3,
    name: "mini",
    score: 60,
    colour: "#30ffc0",
    size: 20,
    dropOreCertain:false,
    dropOreQuantity:1,
  },
  superTank: {
    hp: 1200,
    EXP: 30,
    speed: 0.5,
    name: "superTank",
    score: 900,
    colour: "#30309f",
    size: 50,
    dropOreCertain:true,
    dropOreQuantity:3,
  },
};

const extraSpawnTable = [
  { type: "normal", weight: 22 },
  { type: "fast", weight: 22 },
  { type: "tank", weight: 26 },
  { type: "split", weight: 32 },
  { type: "rare", weight: 14 },
  { type: "superTank", weight: 2 },
];
// レベルごとの出現テーブル（minLevelが高い順に並べる）
const spawnTable = [
  {
    minLevel:44,
    weights:[
  { type: "normal", weight: 27 },
  { type: "fast", weight: 32 },
  { type: "tank", weight: 12 },
  { type: "split", weight: 32 },
  { type: "rare", weight: 14 },
  { type: "superTank", weight: 1 },]
  },
  {
    minLevel: 22,
    weights: [
      { type: "normal", weight: 50 },
      { type: "fast", weight: 20 },
      { type: "tank", weight: 40 },
      { type: "rare", weight: 2 },
      { type: "split", weight: 25 },
    ],
  },
  {
    minLevel: 12,
    weights: [
      { type: "normal", weight: 50 },
      { type: "fast", weight: 28 },
      { type: "tank", weight: 35 },
      { type: "rare", weight: 1.5 },
      { type: "split", weight: 28 },
    ],
  },
  {
    minLevel: 5,
    weights: [
      { type: "normal", weight: 50 },
      { type: "fast", weight: 24 },
      { type: "tank", weight: 24 },
      { type: "rare", weight: 1.2 },
      { type: "split", weight: 1 },
    ],
  },
  {
    minLevel: 2,
    weights: [
      { type: "normal", weight: 60 },
      { type: "fast", weight: 20 },
      { type: "tank", weight: 20 },
    ],
  },
  {
    minLevel: 1,
    weights: [{ type: "normal", weight: 100 }],
  },
];
const characterTemplates = [
  // ==========================================
  // 【全項目入りの記入例（コピペ・参照用）】
  // 変えたい項目だけ書けばOK！書かない項目は自動で等倍(1.0) or 0 になります
  // ==========================================

  // ==========================================
  // ▼ ここから実際のキャラクター定義（必要最小限の記述でOK！）
  // ==========================================
  {
    id: "normal",
    name: "スタンダード",
    rarity: "N",
    unlocked: true,
    totsu: 0,
    maxTotsu: 10,
    color: "#ffff00",
    desc: "標準型（凸で全基礎ステ+5%）",
    base: {},
    perTotsu: {
      powerScale: 0.05,
      atkSpeedScale: 0.05,
      hpScale: 0.05,
      speedScale: 0.05,
      expScale: 0.05,
      coinScale: 0.05,
    },
  },
    {
    id: "ordinaryPerson",
    name: "ただの一般人",
    rarity: "N",
    unlocked: false,
    totsu: 0,
    maxTotsu: 30,
    color: "#404040",
    desc: "特別な力は何もない。なぜ戦場に来たのか本人も分かっていない。",
    base: {
      powerScale: 0.6,
      atkSpeedScale: 0.7,
      hpScale: 0.7,
      speedScale: 0.4,
      expScale: 0.5,
    },
    perTotsu: {
      powerScale: 0.12,
      atkSpeedScale: 0.12,
      hpScale: 0.11,
      speedScale: 0.05,
      expScale: 0.1,
      bulletDamageScale: 0.015
    },
  },
  {
    id: "speedster",
    name: "スピードスター",
    rarity: "N",
    unlocked: false,
    totsu: 0,
    maxTotsu: 8,
    color: "#00afff",
    desc: "移動速度が高く、収集範囲が広い。HPは低い",
    base: { speedScale: 1.35, collectScale: 1.3,hpScale: 0.8,},
    perTotsu: { speedScale: 0.08, collectScale: 0.1, expScale: 0.06 },
  },
  {
    id: "tank",
    name: "重戦車",
    rarity: "N",
    unlocked: false,
    totsu: 0,
    maxTotsu: 8,
    color: "#106fbf",
    desc: "攻撃力、体力が高い。自動回復、足は遅い",
    base: {
      powerScale: 1.2,         // 攻撃力倍率
      hpScale: 1.3,            // 最大HP倍率
      speedScale: 0.6,
      addRegen: 2,
    },
    perTotsu: {
      powerScale: 0.1,         // 攻撃力倍率
      hpScale: 0.15,            // 最大HP倍率
      speedScale: 0.01,
      addRegen: 1
    },
  },
    // --- N レアリティ ---
  {
    id: "apprenticeKnight",
    name: "見習い騎士",
    rarity: "N",
    unlocked: false,
    totsu: 0,
    maxTotsu: 8,
    color: "#70a0ff",
    desc: "攻守のバランスが良い騎士（初期自動回復+1）",
    base: {
      powerScale: 1.15,
      hpScale: 1.2,
      addRegen: 1,
    },
    perTotsu: {
      powerScale: 0.08,
      hpScale: 0.1,
      addRegen: 0.5,
    },
  },
  {
    id: "hunter",
    name: "狩人",
    rarity: "N",
    unlocked: false,
    totsu: 0,
    maxTotsu: 8,
    color: "#40b050",
    desc: "弾速と機動力に優れた森の狩人",
    base: {
      speedScale: 1.2,
      bulletSpeedScale: 1.4,
      collectScale: 1.25,
    },
    perTotsu: {
      speedScale: 0.05,
      bulletSpeedScale: 0.1,
      bulletDamageScale: 0.08,
    },
  },
  {
    id: "sweeper",
    name: "掃除屋",
    rarity: "N",
    unlocked: false,
    totsu: 0,
    maxTotsu: 8,
    color: "#80d0b0",
    desc: "広い収集範囲と軽快な足取りで戦場のドロップを回収する",
    base: {
      collectScale: 2.4,
      speedScale: 1.25,
      coinScale: 1.15,
    },
    perTotsu: {
      collectScale: 0.25,
      speedScale: 0.05,
      coinScale: 0.08,
    },
  },
  {
    id: "shieldBearer",
    name: "鉄壁の盾兵",
    rarity: "N",
    unlocked: false,
    totsu: 0,
    maxTotsu: 8,
    color: "#507090",
    desc: "高いHPと自動回復で耐え抜く守備型。移動は遅い",
    base: {
      hpScale: 1.45,
      speedScale: 0.75,
      addRegen: 2,
    },
    perTotsu: {
      hpScale: 0.15,
      addRegen: 1,
      powerScale: 0.05,
    },
  },
  {
    id: "apprenticeGunner",
    name: "見習い砲手",
    rarity: "N",
    unlocked: false,
    totsu: 0,
    maxTotsu: 8,
    color: "#d08040",
    desc: "初期貫通+1と高い弾ダメージを持つ砲撃の卵",
    base: {
      bulletDamageScale: 1.25,
      addPenetrate: 1,
      atkSpeedScale: 0.9,
    },
    perTotsu: {
      bulletDamageScale: 0.1,
      addPenetrate: 0.5,
      powerScale: 0.06,
    },
  },
  {
    id: "richKid",
    name: "小金持ち",
    rarity: "N",
    unlocked: false,
    totsu: 0,
    maxTotsu: 10,
    color: "#f0d050",
    desc: "戦闘力は控えめだが、最初からコイン獲得量が多い",
    base: {
      coinScale: 1.3,
      collectScale: 1.3,
      powerScale: 0.9,
    },
    perTotsu: {
      coinScale: 0.1,
      collectScale: 0.1,
      expScale: 0.05,
    },
  },
    // --- R レアリティ ---
  {
    id: "ninja",
    name: "忍者",
    rarity: "R",
    unlocked: false,
    totsu: 0,
    maxTotsu: 6,
    color: "#303060",
    desc: "神速の移動と手裏剣連射で翻弄する。HPは低い",
    base: {
      speedScale: 1.55,
      atkSpeedScale: 1.8,
      bulletSpeedScale: 1.5,
      hpScale: 0.7,
      addBullet: 1,
    },
    perTotsu: {
      speedScale: 0.08,
      atkSpeedScale: 0.15,
      bulletDamageScale: 0.12,
      addBullet: 0.5,
    },
  },
  {
    id: "heavyInfantry",
    name: "重装歩兵",
    rarity: "R",
    unlocked: false,
    totsu: 0,
    maxTotsu: 6,
    color: "#607080",
    desc: "高い耐久力と貫通攻撃で敵陣を押し切る盾役",
    base: {
      hpScale: 1.6,
      powerScale: 1.25,
      speedScale: 0.75,
      addPenetrate: 2,
      addRegen: 3,
    },
    perTotsu: {
      hpScale: 0.2,
      powerScale: 0.12,
      addPenetrate: 1,
      addRegen: 1,
    },
  },
  {
    id: "shotgunner",
    name: "ショットガンナー",
    rarity: "R",
    unlocked: false,
    totsu: 0,
    maxTotsu: 6,
    color: "#c06020",
    desc: "初期弾数+4の扇状弾幕で近距離の敵を吹き飛ばす。連射は遅い",
    base: {
      addBullet: 4,
      bulletDamageScale: 1.3,
      atkSpeedScale: 0.65,
      bulletSpeedScale: 0.85,
      hpScale: 1.15,
    },
    perTotsu: {
      addBullet: 1,
      bulletDamageScale: 0.15,
      atkSpeedScale: 0.06,
    },
  },
  {
    id: "gasResearcher",
    name: "ガス研究者",
    rarity: "R",
    unlocked: false,
    totsu: 0,
    maxTotsu: 6,
    color: "#9040b0",
    desc: "毒ガス初期解放。自作の薬品で広範囲に毒を散布する",
    base: {
      unlockGas: true,
      gasScale: 1.2,
      gasRadiusScale: 1.35,
      bulletDamageScale: 0.85,
    },
    perTotsu: {
      gasScale: 0.15,
      gasRadiusScale: 0.12,
      gasDurationScale: 0.1,
    },
  },
  {
    id: "magnetist",
    name: "磁気学者",
    rarity: "R",
    unlocked: false,
    totsu: 0,
    maxTotsu: 6,
    color: "#3090ff",
    desc: "強力な磁場で画面中の経験値とアイテムを吸い寄せる",
    base: {
      collectScale: 3.2,
      expScale: 1.4,
      speedScale: 1.15,
    },
    perTotsu: {
      collectScale: 0.35,
      expScale: 0.12,
      coinScale: 0.1,
    },
  },
  {
    id: "assaultTrooper",
    name: "突撃兵",
    rarity: "R",
    unlocked: false,
    totsu: 0,
    maxTotsu: 6,
    color: "#d04040",
    desc: "高い機動力と連射力を兼ね備えた前線アタッカー",
    base: {
      speedScale: 1.35,
      atkSpeedScale: 1.6,
      powerScale: 1.15,
      bulletSpeedScale: 1.3,
    },
    perTotsu: {
      powerScale: 0.12,
      atkSpeedScale: 0.12,
      speedScale: 0.05,
    },
  },
  {
    id: "highEXP",
    name: "天才肌",
    rarity: "R",
    unlocked: false,
    totsu: 0,
    maxTotsu: 10,
    color: "#cfcfcf",
    desc: "獲得経験値特化。それだけ。",
    base: {
      expScale: 3.8, 
    },
    perTotsu: {
      expScale: 0.7,
    },
  },
  {
    id: "atkSpeed",
    name: "速射の達人",
    rarity: "R",
    unlocked: false,
    totsu: 0,
    maxTotsu: 6,
    color: "#8f8f8f",
    desc: "攻撃速度特化。次〇大介かな？",
    base: {
      atkSpeedScale: 5, 
    },
    perTotsu: {
      expScale: 0.4,
    },
  },
  {
    id: "machineGun",
    name: "機関銃使い",
    rarity: "R",
    unlocked: false,
    totsu: 0,
    maxTotsu: 6,
    color: "#af0000",
    desc: "弾ダメージ、攻撃速度、弾速が高い。弾数+1。足は遅い",
    base: {
      bulletSpeedScale: 1.3,   // 弾速倍率
      bulletDamageScale: 1.4,  // 弾ダメージ倍率
      atkSpeedScale: 2.0,      // 攻撃速度倍率
      addBullet: 2,
      speedScale: 0.7,
    },
    perTotsu: {
      bulletSpeedScale: 0.15,   // 弾速倍率
      bulletDamageScale: 0.2,  // 弾ダメージ倍率
      atkSpeedScale: 0.3,      // 攻撃速度倍率
      addBullet: 1,
      speedScale: 0.01,
    },
  },
    // --- SR レアリティ ---
    {
    id: "gambler",
    name: "ギャンブラー",
    rarity: "SR",
    unlocked: false,
    totsu: 0,
    maxTotsu: 6,
    color: "#ffaa00",
    desc: "撃破時75%でジュエル率5倍＆スコア4.5倍！25%でHP4倍の敵が2体復活する",
    base: {
      gamblerPassive: true,
      speedScale: 1.15,
      collectScale: 1.5,
    },
    perTotsu: {
      powerScale: 0.12,
      atkSpeedScale: 0.1,
      collectScale: 0.2,
      oreChanceScale:0.01
    },
  },
  {
    id: "plagueDoctor",
    name: "疫病医師",
    rarity: "SR",
    unlocked: false,
    totsu: 0,
    maxTotsu: 6,
    color: "#4a1560",
    desc: "毒ガス特化。高威力・超広範囲・高速発生の猛毒で画面を覆う",
    base: {
      unlockGas: true,
      gasScale: 2.2,
      gasRadiusScale: 1.7,
      gasDurationScale: 1.5,
      gasIntervalScale: 1.6,
      speedScale: 1.15,
      bulletDamageScale: 0.7,
    },
    perTotsu: {
      gasScale: 0.35,
      gasRadiusScale: 0.15,
      gasDurationScale: 0.15,
      gasIntervalScale: 0.15,
    },
  },
  {
    id: "prismMage",
    name: "プリズムメイジ",
    rarity: "SR",
    unlocked: false,
    totsu: 0,
    maxTotsu: 6,
    color: "#ff50b0",
    desc: "レーザー初期解放。極太レーザーを高頻度で薙ぎ払う光線術師",
    base: {
      unlockLaser: true,
      laserScale: 1.6,
      laserWidthScale: 1.8,
      laserIntervalScale: 1.5,
      bulletDamageScale: 0.8,
    },
    perTotsu: {
      laserScale: 0.25,
      laserWidthScale: 0.2,
      laserIntervalScale: 0.15,
    },
  },
  {
    id: "merchantKing",
    name: "豪商",
    rarity: "SR",
    unlocked: false,
    totsu: 0,
    maxTotsu: 6,
    color: "#ffd700",
    desc: "圧倒的なコイン獲得倍率を誇る富の支配者。耐久力も少し高い",
    base: {
      coinScale: 2.2,
      oreChanceScale: 1.4,
      expScale: 1.5,
      collectScale: 2.0,
      hpScale: 1.2,
    },
    perTotsu: {
      coinScale: 0.3,
      oreChanceScale: 0.2,
      expScale: 0.15,
      collectScale: 0.2,
    },
  },
  {
    id: "archmage",
    name: "大魔導士",
    rarity: "SR",
    unlocked: false,
    totsu: 0,
    maxTotsu: 6,
    color: "#6030d0",
    desc: "毒ガス＆レーザーを初期解放。魔法攻撃を自在に操る",
    base: {
      unlockGas: true,
      unlockLaser: true,
      gasScale: 1.4,
      laserScale: 1.4,
      powerScale: 1.25,
      hpScale: 0.85,
    },
    perTotsu: {
      gasScale: 0.2,
      laserScale: 0.2,
      powerScale: 0.12,
    },
  },
  {
    id: "mobileFortress",
    name: "重装要塞",
    rarity: "SR",
    unlocked: false,
    totsu: 0,
    maxTotsu: 6,
    color: "#405060",
    desc: "圧倒的なHPと超回復で敵の群れを押し潰す移動要塞",
    base: {
      hpScale: 2.5,
      powerScale: 1.4,
      speedScale: 0.65,
      addRegen: 10,
      addPenetrate: 3,
      addBullet: 2,
    },
    perTotsu: {
      hpScale: 0.35,
      powerScale: 0.15,
      addRegen: 3,
      addPenetrate: 1,
    },
  },
    {
    id: "laserMaster",
    name: "レーザーマスター",
    rarity: "SR",
    unlocked: false,
    totsu: 0,
    maxTotsu: 5,
    color: "#00ffff",
    desc: "レーザー初期解放＆高威力・高回転の光線で焼き払う達人",
    base: {
      unlockLaser: true,
      laserScale: 1.9,
      laserWidthScale: 1.3,
      laserIntervalScale: 1.5,
    },
    perTotsu: {
      laserScale: 0.3,
      laserIntervalScale: 0.15,
    },
  },
  {
    id: "battery",
    name: "自立思考固定砲台",
    rarity: "SR",
    unlocked: false,
    totsu: 0,
    maxTotsu: 6,
    color: "#ff80ff",
    desc: "動けない。ほかは強い",
    base: {
      powerScale: 1.3,         // 攻撃力倍率
      atkSpeedScale: 2.0,      // 攻撃速度倍率
      hpScale: 1.2,            // 最大HP倍率
      speedScale: 0.0,         // 移動速度倍率
      expScale: 1.2,           // 獲得経験値倍率
      collectScale: 6.0,       // 収集範囲倍率
      bulletSpeedScale: 2.0,   // 弾速倍率
      bulletDamageScale: 1.5,  // 弾ダメージ倍率
      addBullet: 4,            // 初期弾数
      addPenetrate: 2,         // 初期貫通数
    },
    perTotsu: {
      powerScale: 0.2,         // 攻撃力倍率
      atkSpeedScale: 0.1,      // 攻撃速度倍率
      expScale: 0.01,           // 獲得経験値倍率
      collectScale: 0.5,       // 収集範囲倍率
      bulletSpeedScale: 0.01,   // 弾速倍率
      bulletDamageScale: 0.3,  // 弾ダメージ倍率
      addBullet: 1,            // 初期弾数
      addPenetrate: 1,         // 初期貫通数
    },
  },
    {
    id: "sniper",
    name: "スナイパー",
    rarity: "SR",
    unlocked: false,
    totsu: 0,
    maxTotsu: 6,
    color: "#206030",
    desc: "弾速・弾ダメージ・貫通力が非常に高い狙撃手。連射は遅め",
    base: {
      bulletSpeedScale: 2.6,
      bulletDamageScale: 2.6,
      atkSpeedScale: 0.5,
      addPenetrate: 6,
      collectScale: 1.2,
    },
    perTotsu: {
      bulletSpeedScale: 0.2,
      bulletDamageScale: 0.4,
      addPenetrate: 2,
      atkSpeedScale: 0.05,
    },
  },
  {
    id: "treasureHunter",
    name: "トレジャーハンター",
    rarity: "SR",
    unlocked: false,
    totsu: 0,
    maxTotsu: 6,
    color: "#e9df20",
    desc: "経験値、コイン、ジュエル獲得量増加。範囲も広い",
    base: {
      expScale: 1.7,           // 獲得経験値倍率
      coinScale: 1.5,          // 獲得コイン倍率
      collectScale: 1.5,       // 収集範囲倍率
      oreChanceScale: 1.6,     // 鉱石ドロップ確率倍率
      },
    perTotsu: {
      expScale: 0.2,           // 獲得経験値倍率
      coinScale: 0.2,          // 獲得コイン倍率
      collectScale: 0.4,       // 収集範囲倍率
      oreChanceScale: 0.5,     // 鉱石ドロップ確率倍率
    },
  },
  {
    id: "almightyGod",
    name: "全知全能の神",
    rarity: "SSR",
    unlocked: false,
    totsu: 0,
    maxTotsu: 10,
    color: "#fff080",
    desc: "全武器初期解放＆全能力大幅上昇の超越者",
    base: {
      godPassive: true,
      unlockGas: true,
      unlockLaser: true,
      powerScale: 2.1,           // 1.7 → 2.1（基礎攻撃を少し底上げ）
      atkSpeedScale: 2.0,        // 1.8 → 2.0
      hpScale: 1.7,              // 1.5 → 1.7
      speedScale: 1.25,          // 1.2 → 1.25
      expScale: 1.8,             // 1.7 → 1.8
      coinScale: 1.5,            // 1.4 → 1.5
      oreChanceScale: 1.4,       // 1.3 → 1.4
      collectScale: 1.6,         // 1.5 → 1.6
      bulletSpeedScale: 1.5,     // 1.4 → 1.5
      bulletDamageScale: 2.2,    // 2.0 → 2.2
      addBullet: 6,              // 5 → 6
      addPenetrate: 4,           // 3 → 4
      addRegen: 5,               // 3 → 5
      gasScale: 2.2,             // 1.5 → 2.2
      gasRadiusScale: 1.35,      // 1.2 → 1.35
      gasDurationScale: 1.3,     // 1.2 → 1.3
      gasIntervalScale: 1.4,     // 1.2 → 1.4
      laserScale: 2.2,           // 1.5 → 2.2
      laserWidthScale: 1.35,     // 1.2 → 1.35
      laserIntervalScale: 1.4,   // 1.2 → 1.4
    },
    perTotsu: {
      bulletDamageScale: 0.2,
      powerScale: 0.2,        // 1凸ごとに全火力 +15%
      atkSpeedScale: 0.2,
      hpScale: 0.2,
      speedScale: 0.05,
      expScale: 0.4,
      coinScale: 0.25,
      oreChanceScale: 0.15,
      collectScale: 0.2,
      gasScale: 0.2,
      laserScale: 0.2,
      addRegen: 1,
      addBullet: 1,
      addPenetrate: 1,
    },
  },
  {
    id: "berserker",
    name: "バーサーカー",
    rarity: "SSR",
    unlocked: false,
    totsu: 0,
    maxTotsu: 10,
    color: "#e01010",
    desc: "攻撃力・移動速度が高い代わりに、耐久力を捨てた。敵を倒すごとに火力アップ",
    base: {
      berserkerPassive: true, // バーサーカーの固有能力
      powerScale: 3.2,
      atkSpeedScale: 2.1,
      hpScale: 0.01,
      speedScale: 1.5,
      bulletSpeedScale: 1.4,
      bulletDamageScale: 3.2,
      addBullet: 3,
      addPenetrate: 5,
      gasScale: 2.0,
      laserScale: 2.0,
    },
    perTotsu: {
      powerScale: 0.4,        // 1凸ごとに全火力 +15%
      atkSpeedScale: 0.3,
      speedScale: 0.03,
      bulletDamageScale: 0.35,
      gasScale: 0.3,
      laserScale: 0.3,
      addBullet: 1,
      addPenetrate: 1,         
    },
  },
    // ==========================================
  // ▼ 規格外SSRキャラ 4体
  // ==========================================
    {
    id: "bulletLord",
    name: "弾幕の魔王",
    rarity: "SSR",
    unlocked: false,
    totsu: 0,
    maxTotsu: 10,
    color: "#ff3070",
    desc: "圧倒的弾数で画面を埋め尽くす弾幕の支配者。移動は少し遅い",
    base: {
      powerScale: 2.0,
      atkSpeedScale: 2.5,
      bulletDamageScale: 2.1,
      bulletSpeedScale: 1.3,
      addBullet: 24,
      addPenetrate: 4,
      speedScale: 0.85,
      hpScale: 1.3,
    },
    perTotsu: {
      powerScale: 0.16,
      bulletDamageScale: 0.18,
      addBullet: 3,
      addPenetrate: 1,
      hpScale: 0.1,
    },
  },
  {
    id: "omegaSniper",
    name: "終末の狙撃手",
    rarity: "SSR",
    unlocked: false,
    totsu: 0,
    maxTotsu: 9,
    color: "#00ff88",
    desc: "一撃が必殺の超火力・超貫通スナイパー。連射は控えめ",
    base: {
      powerScale: 2.3,
      bulletDamageScale: 3.4,
      bulletSpeedScale: 3.0,
      atkSpeedScale: 0.85,
      addBullet: 2,
      addPenetrate: 12,
      collectScale: 1.5,
    },
    perTotsu: {
      powerScale: 0.24,
      bulletDamageScale: 0.38,
      bulletSpeedScale: 0.2,
      addPenetrate: 3,
      atkSpeedScale: 0.08,
    },
  },
  {
    id: "venomDragon",
    name: "災厄の毒竜",
    rarity: "SSR",
    unlocked: false,
    totsu: 0,
    maxTotsu: 9,
    color: "#9000d0",
    desc: "毒ガス初期解放＆極限強化。画面全体を猛毒の海に変える",
    base: {
      unlockGas: true,
      powerScale: 1.8,
      gasScale: 5.5,
      gasRadiusScale: 2.2,
      gasDurationScale: 1.8,
      gasIntervalScale: 2.8,
      hpScale: 1.8,
      addRegen: 5,
      bulletDamageScale: 1.2,
    },
    perTotsu: {
      powerScale: 0.2,
      gasScale: 1.1,
      gasRadiusScale: 0.15,
      gasIntervalScale: 0.25,
      hpScale: 0.15,
      addRegen: 2,
    },
  },
    {
    id: "lightningBlade",
    name: "光速の剣聖",
    rarity: "SSR",
    unlocked: false,
    totsu: 0,
    maxTotsu: 9,
    color: "#40e0ff",
    desc: "神速の機動力と超高速連撃で敵陣を切り裂くスピードアタッカー",
    base: {
      speedScale: 2.3,
      powerScale: 2.4,
      atkSpeedScale: 4.5,
      bulletSpeedScale: 2.2,
      bulletDamageScale: 2.2,
      collectScale: 3.0,
      addBullet: 6,
      addPenetrate: 6,
      hpScale: 1.2,
    },
    perTotsu: {
      speedScale: 0.12,
      powerScale: 0.22,
      bulletDamageScale: 0.22,
      collectScale: 0.25,
      addBullet: 1,
      addPenetrate: 1,
    },
  },
    {
    id: "phoenix",
    name: "不死鳥",
    rarity: "SSR",
    unlocked: false,
    totsu: 0,
    maxTotsu: 10,
    color: "#ff6600",
    desc: "圧倒的な最大HPと超再生力を誇る不滅の霊鳥。一度倒れても復活する。",
    base: {
      hpScale: 4.0,
      phoenixPassive: true,
      addRegen: 80,
      speedScale: 1.3,
      powerScale: 1.4,
      atkSpeedScale: 1.4,
      unlockGas: true,
      gasScale: 2.2,
      gasIntervalScale: 1.6,
      collectScale: 1.5,
    },
    perTotsu: {
      hpScale: 1.0,
      addRegen: 15,
      powerScale: 0.12,
      gasScale: 0.3,
      speedScale: 0.03,
    },
  },
{
    id: "zaibatsu",
    name: "財閥",
    rarity: "SSR",
    unlocked: false,
    totsu: 0,
    maxTotsu: 9,
    color: "#ff6600",
    desc: "世界の富のほとんどを占める財閥。会社なので移動は遅い。",
    base: {
      hpScale: 2.0,
      addRegen: 15,
      speedScale: 0.3,
      powerScale: 1.6,
      atkSpeedScale: 0.8,
      bulletDamageScale: 2.0,  // 弾ダメージ倍率
      addBullet: 10,            // 初期弾数（固定値加算：+1 など）
      addPenetrate: 4,         // 初期貫通数（固定値加算：+1 など）
      unlockGas: true,
      gasScale: 2.1,
      gasIntervalScale: 1.2,
      unlockLaser: true,      // trueならショップ未解放でもレーザー使用可能
      laserScale: 1.9,         // レーザー威力倍率
      collectScale: 2.5,
      expScale: 1.3,           // 獲得経験値倍率
      coinScale: 6.4,          // 獲得コイン倍率
      oreChanceScale: 2.4,     // 鉱石ドロップ確率倍率
    },
    perTotsu: {
      hpScale: 0.4,
      addRegen: 2,
      bulletDamageScale: 0.15,
      powerScale: 0.16,
      gasScale: 0.2,
      speedScale: -0.01,
      laserScale: 0.25,         // レーザー威力倍率
      collectScale: 0.3,
      expScale: 0.4,           // 獲得経験値倍率
      coinScale: 0.8,          // 獲得コイン倍率
      oreChanceScale: 0.3, 
    },
  },
];
let selectedCharIndex = 0;
/*
  {
    id: "sample",
    name: "サンプルキャラ",
    rarity: "SSR", // "N" | "R" | "SR" | "SSR"
    unlocked: false,
    totsu: 0,
    maxTotsu: 5,
    color: "#ffffff",
    desc: "説明文を1行で書く",
    // ▼ 初期ボーナス（未記入なら 倍率系=1.0 / 加算系=0 / 解放系=false）
    base: {
      powerScale: 1.0,         // 攻撃力倍率
      atkSpeedScale: 1.0,      // 攻撃速度倍率（大きいほど連射が速い）
      hpScale: 1.0,            // 最大HP倍率
      speedScale: 1.0,         // 移動速度倍率
      expScale: 1.0,           // 獲得経験値倍率
      coinScale: 1.0,          // 獲得コイン倍率
      oreChanceScale: 1.0,     // 鉱石ドロップ確率倍率
      collectScale: 1.0,       // 収集範囲倍率
      bulletSpeedScale: 1.0,   // 弾速倍率
      bulletDamageScale: 1.0,  // 弾ダメージ倍率
      addBullet: 0,            // 初期弾数（固定値加算：+1 など）
      addPenetrate: 0,         // 初期貫通数（固定値加算：+1 など）
      addRegen: 0,   　　　　　//　初期回復（固定値加算：+1 など）
      unlockGas: false,        // trueならショップ未解放でも毒ガス使用可能
      gasScale: 1.0,           // 毒ガス威力倍率
      gasRadiusScale: 1.0,     // 毒ガス範囲倍率
      gasDurationScale: 1.0,   // 毒ガス持続時間倍率
      gasIntervalScale: 1.0,   // 毒ガス発生速度倍率（大きいほど高頻度）
      unlockLaser: false,      // trueならショップ未解放でもレーザー使用可能
      laserScale: 1.0,         // レーザー威力倍率
      laserWidthScale: 1.0,    // レーザー太さ倍率
      laserIntervalScale: 1.0, // レーザー発射速度倍率（大きいほど高頻度）
      phoenixPassive: true,    // 不死鳥の固有能力
      bersrekerPassive: true,  // バーサーカーの固有能力
    },
    // ▼ 1凸ごとの増加量（未記入ならすべて 0）
    perTotsu: {
      powerScale: 0.05,        // 1凸ごとに攻撃力+5%
      atkSpeedScale: 0.05,
      hpScale: 0.05,
      speedScale: 0.05,
      expScale: 0.05,
      coinScale: 0.05,
      collectScale: 0.05,
      bulletSpeedScale: 0.05,
      bulletDamageScale: 0.05,
      addBullet: 0,            // 1凸ごとに弾数+1 なら 1
      addPenetrate: 0,
      gasScale: 0.1,
      gasRadiusScale: 0.05,
      gasDurationScale: 0.05,
      gasIntervalScale: 0.05,
      laserScale: 0.1,
      laserWidthScale: 0.05,
      laserIntervalScale: 0.05,
    },
  },
  */
