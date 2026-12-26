function loadAllSaveData() {
  let savedCoin = localStorage.getItem("coin");
  if (savedCoin !== null) {
    coin = Number(savedCoin);
  }
  let savedJewel = localStorage.getItem("jewel");
  if (savedJewel !== null) {
    jewel = Number(savedJewel);
  }
  let savedCrystal = localStorage.getItem("crystal");
  if (savedCrystal !== null) {
    crystal = Number(savedCrystal);
  }
  let savedPity = localStorage.getItem("specialPityCount");
  if (savedPity !== null) {
    specialPityCount = Number(savedPity);
  }


  loadUpgradeData("permanentUpgrades", permanentUpgrades);
  loadUpgradeData("jewelUpgrades", jewelUpgrades);
  loadUpgradeData("gasUpgrades", gasUpgrades);
  loadUpgradeData("laserUpgrades", laserUpgrades);
  loadCharacterData();
}

function loadUpgradeData(storageKey, targetList) {
  let saved = localStorage.getItem(storageKey);
  if (saved !== null) {
    try {
      let loaded = JSON.parse(saved);
      for (let i = 0; i < Math.min(loaded.length, targetList.length); i++) {
        if (typeof loaded[i].level === "number") {
          targetList[i].level = loaded[i].level;
        }
        if (typeof loaded[i].price === "number") {
          targetList[i].price = loaded[i].price;
        }
      }
    } catch (e) {
      console.error(storageKey + " の読み込みに失敗しました:", e);
    }
  }
}

// キャラクターの解放状態・凸数・選択中キャラを保存する関数
function saveCharacterData() {
  let charSave = {};
  for (let c of characterTemplates) {
    charSave[c.id] = {
      unlocked: c.unlocked,
      totsu: c.totsu,
    };
  }
  localStorage.setItem("characterData", JSON.stringify(charSave));
  localStorage.setItem("selectedCharIndex", selectedCharIndex);
}

// キャラクターデータを復元する関数（id紐づけなので後からキャラを増やしても安全）
function loadCharacterData() {
  let savedChars = localStorage.getItem("characterData");
  if (savedChars !== null) {
    try {
      let parsed = JSON.parse(savedChars);
      for (let c of characterTemplates) {
        if (parsed[c.id]) {
          if (typeof parsed[c.id].unlocked === "boolean") {
            c.unlocked = parsed[c.id].unlocked;
          }
          if (typeof parsed[c.id].totsu === "number") {
            c.totsu = constrain(parsed[c.id].totsu, 0, c.maxTotsu);
          }
        }
      }
    } catch (e) {
      console.error("characterData の読み込みに失敗しました:", e);
    }
  }
  let savedIndex = localStorage.getItem("selectedCharIndex");
  if (savedIndex !== null) {
    let idx = Number(savedIndex);
    if (idx >= 0 && idx < characterTemplates.length && characterTemplates[idx].unlocked) {
      selectedCharIndex = idx;
    }
  }
}

function syncUpgradePrices(targetList) {
  for (let upg of targetList) {
    let p = upg.baseprice !== undefined ? upg.baseprice : upg.price;
    let add = upg.add !== undefined ? upg.add : 100;

    for (let lv = 1; lv <= upg.level; lv++) {
      p += add + floor(lv / 5) * add;
    }
    upg.price = p;
  }
}

function exportSaveData() {
  let charSave = {};
  for (let c of characterTemplates) {
    charSave[c.id] = {
      unlocked: c.unlocked,
      totsu: c.totsu,
    };
  }
  let saveData = {
    coin: coin,
    jewel: jewel,
    crystal: crystal,
    permanentUpgrades: permanentUpgrades,
    jewelUpgrades: jewelUpgrades,
    gasUpgrades: gasUpgrades,
    laserUpgrades: laserUpgrades,
    characterData: charSave,
    selectedCharIndex: selectedCharIndex,
    specialPityCount: specialPityCount,
  };
  saveJSON(saveData, "saveData.json");
}

// ドラッグ＆ドロップされたJSONデータを反映＆保存する関数
function importSaveData(data) {
  if (!data || typeof data !== "object") return;

  if (typeof data.coin === "number") {
    coin = data.coin;
    localStorage.setItem("coin", coin);
  }
  if (typeof data.jewel === "number") {
    jewel = data.jewel;
    localStorage.setItem("jewel", jewel);
  }
  if (typeof data.crystal === "number") {
    crystal = data.crystal;
    localStorage.setItem("crystal", crystal);
  }
  if (typeof data.specialPityCount === "number") {
    specialPityCount = max(0, floor(data.specialPityCount));
    localStorage.setItem("specialPityCount", specialPityCount);
  } 
  const applyList = (loaded, target) => {
    if (!Array.isArray(loaded)) return;
    for (let i = 0; i < Math.min(loaded.length, target.length); i++) {
      if (typeof loaded[i].level === "number") {
        target[i].level = constrain(loaded[i].level, 0, target[i].limit);
      }
    }
  };

  applyList(data.permanentUpgrades, permanentUpgrades);
  applyList(data.jewelUpgrades, jewelUpgrades);
  applyList(data.gasUpgrades, gasUpgrades);
  applyList(data.laserUpgrades, laserUpgrades);

  syncUpgradePrices(permanentUpgrades);
  syncUpgradePrices(jewelUpgrades);
  syncUpgradePrices(gasUpgrades);
  syncUpgradePrices(laserUpgrades);

  localStorage.setItem("permanentUpgrades", JSON.stringify(permanentUpgrades));
  localStorage.setItem("jewelUpgrades", JSON.stringify(jewelUpgrades));
  localStorage.setItem("gasUpgrades", JSON.stringify(gasUpgrades));
  localStorage.setItem("laserUpgrades", JSON.stringify(laserUpgrades));

  // キャラクターデータの復元＆保存
  if (data.characterData && typeof data.characterData === "object") {
    for (let c of characterTemplates) {
      let savedC = data.characterData[c.id];
      if (savedC) {
        if (typeof savedC.unlocked === "boolean") {
          c.unlocked = savedC.unlocked;
        }
        if (typeof savedC.totsu === "number") {
          c.totsu = constrain(savedC.totsu, 0, c.maxTotsu);
        }
      }
    }
  }
  if (
    typeof data.selectedCharIndex === "number" &&
    data.selectedCharIndex >= 0 &&
    data.selectedCharIndex < characterTemplates.length &&
    characterTemplates[data.selectedCharIndex].unlocked
  ) {
    selectedCharIndex = data.selectedCharIndex;
  }
  saveCharacterData();
}
