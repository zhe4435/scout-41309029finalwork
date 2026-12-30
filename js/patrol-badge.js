/**
 * js/patrol-badge.js
 * 共用小隊徽章同步模組：
 * 自動讀取 localStorage 中的小隊紀錄，讓 baby / kid / normal 等頁面的
 * 胸口五瓣小花徽章與右上角 HUD 狀態列顯示目前小隊與對應顏色。
 */
(function (window, document) {
  "use strict";

  var PATROL_COLORS = {
    red: {
      name: "烏鴉小隊（紅色）",
      fill: "#D9453A",
      shine: "#FF9B93",
      dark: "#91261F"
    },
    yellow: {
      name: "鷸小隊（黃色）",
      fill: "#E6B800",
      shine: "#FFF299",
      dark: "#A37E00"
    },
    blue: {
      name: "狼小隊（藍色）",
      fill: "#2D6FE8",
      shine: "#85B8FF",
      dark: "#1A479C"
    },
    green: {
      name: "公牛小隊（綠色）",
      fill: "#389E56",
      shine: "#8CE0A4",
      dark: "#1F6634"
    }
  };
  // 自動相容各頁面可能儲存過的 key 名稱
  var STORAGE_KEYS = [
    "scoutPatrolColor",
    "patrolBadgeColor",
    "patrolColor",
    "selectedPatrol",
    "scoutPatrol"
  ];

  // 取得目前儲存的小隊代碼（red / yellow / blue / green）
  function getSavedPatrolKey() {
    try {
      for (var i = 0; i < STORAGE_KEYS.length; i++) {
        var val = window.localStorage.getItem(STORAGE_KEYS[i]);
        if (!val) continue;
        val = String(val).trim().toLowerCase();
        if (PATROL_COLORS[val]) {
          return val;
        }
      }
    } catch (err) {
      // 忽略瀏覽器無痕或禁用 localStorage 的錯誤
    }
    return null;
  }

  // 套用小隊徽章到當前頁面的小人與右上角狀態列
  function applyPatrolBadge(patrolKey) {
    var key = patrolKey || getSavedPatrolKey();

    var badgePin   = document.getElementById("scout-badge-pin");
    var badgeFill  = document.getElementById("scout-badge-fill");
    var badgeShine = document.getElementById("scout-badge-shine");
    var badgeDark  = document.getElementById("scout-badge-dark");

    var textIds   = ["bb-patrol-text", "kid-patrol-text", "norm-patrol-text"];
    var swatchIds = ["bb-patrol-swatch", "kid-patrol-swatch", "norm-patrol-swatch"];

    // 尚未領取任何小隊徽章：保持隱藏，文字顯示尚未領取
    if (!key || !PATROL_COLORS[key]) {
      if (badgePin) badgePin.style.display = "none";
      textIds.forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.textContent = "目前徽章：尚未領取";
      });
      swatchIds.forEach(function (id) {
        var el = document.getElementById(id);
        if (el) el.innerHTML = "";
      });
      return;
    }

    var c = PATROL_COLORS[key];

    // 1. 顯示胸口五瓣小花並上色
    if (badgePin)   badgePin.style.display = "inline";
    if (badgeFill)  badgeFill.setAttribute("fill", c.fill);
    if (badgeShine) badgeShine.setAttribute("fill", c.shine);
    if (badgeDark)  badgeDark.setAttribute("fill", c.dark);

    // 2. 更新右上角 HUD 文字與圓點色塊
    textIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.textContent = "目前徽章：" + c.name;
    });
    swatchIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.innerHTML =
          '<span style="display:inline-block;width:12px;height:12px;' +
          'border-radius:50%;border:2px solid #1F2D4A;background:' + c.fill + ';"></span>';
      }
    });
  }

  // 對外暴露方法，方便白浪島頁面儲存或切換
  window.PatrolBadge = {
    COLORS: PATROL_COLORS,
    set: function (key) {
      if (!PATROL_COLORS[key]) return;
      try {
        window.localStorage.setItem("scoutPatrolColor", key);
      } catch (err) {}
      applyPatrolBadge(key);
    },
    clear: function () {
      try {
        STORAGE_KEYS.forEach(function (k) {
          window.localStorage.removeItem(k);
        });
      } catch (err) {}
      applyPatrolBadge(null);
    },
    refresh: applyPatrolBadge
  };

  // 頁面載入完成後自動執行
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", function () {
      applyPatrolBadge();
    });
  } else {
    applyPatrolBadge();
  }

  // 監聽其他分頁的 localStorage 變動，實現即時同步
  window.addEventListener("storage", function (e) {
    if (STORAGE_KEYS.indexOf(e.key) !== -1) {
      applyPatrolBadge();
    }
  });
})(window, document);