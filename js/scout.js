(function () {
  function initScout() {
    var stage = document.getElementById("scout-stage");
    var scout = document.getElementById("scout-actor");
    var tent = document.getElementById("camp-tent");
    var fire = document.getElementById("camp-fire");
    var scoutBubble = document.getElementById("scout-bubble");
    var statueBubble = document.getElementById("statue-bubble");
    var forestLayer = document.getElementById("forest-layer");
    var statuesLayer = document.getElementById("statues-layer");
    var marker = document.getElementById("click-marker");
    var hint = document.querySelector(".stage-hint");

    if (!stage || !scout) return;

    var DEFAULT_HINT = "點草地或方向鍵移動｜按住 Shift 加速｜碰觸或點雕像前往各分頁";
    var SPRINT_HINT = "⚡ 加速中（放開 Shift 恢復步行）";
    if (hint) hint.textContent = DEFAULT_HINT;

    // ===== 森林樹木與灌木像素圖 =====
    var PINE_PATHS =
      '<path fill="#1F2D4A" d="M7,0h2v1h-2z M5,1h1v1h-1z M10,1h1v1h-1z M4,2h1v1h-1z M11,2h1v1h-1z M4,3h1v1h-1z M11,3h1v1h-1z M3,4h1v1h-1z M12,4h1v1h-1z M3,5h1v1h-1z M12,5h1v1h-1z M5,6h1v1h-1z M10,6h1v1h-1z M3,7h1v1h-1z M12,7h1v1h-1z M3,8h1v1h-1z M12,8h1v1h-1z M2,9h1v1h-1z M13,9h1v1h-1z M2,10h1v1h-1z M13,10h1v1h-1z M1,11h1v1h-1z M14,11h1v1h-1z M4,12h1v1h-1z M11,12h1v1h-1z M2,13h1v1h-1z M13,13h1v1h-1z M1,14h1v1h-1z M14,14h1v1h-1z M1,15h1v1h-1z M14,15h1v1h-1z M0,16h1v1h-1z M15,16h1v1h-1z M1,17h5v1h-5z M9,17h6v1h-6z M9,18h1v1h-1z M9,19h1v1h-1z M9,20h1v1h-1z M5,21h6v1h-6z"/>' +
      '<path fill="#679458" d="M6,1h4v1h-4z M7,2h1v1h-1z M5,3h3v1h-3z M6,6h4v1h-4z M5,7h3v1h-3z M4,8h3v1h-3z M3,9h4v1h-4z M6,12h2v1h-2z M4,13h4v1h-4z M3,14h5v1h-5z M3,15h2v1h-2z"/>' +
      '<path fill="#8AB870" d="M5,2h2v1h-2z M5,4h3v1h-3z"/>' +
      '<path fill="#446D45" d="M8,2h3v1h-3z M8,3h2v1h-2z M4,4h1v1h-1z M8,4h1v1h-1z M4,5h5v1h-5z M4,7h1v1h-1z M8,7h1v1h-1z M7,8h2v1h-2z M7,9h2v1h-2z M3,10h6v1h-6z M3,11h3v1h-3z M5,12h1v1h-1z M8,12h3v1h-3z M3,13h1v1h-1z M8,13h1v1h-1z M2,14h1v1h-1z M8,14h2v1h-2z M2,15h1v1h-1z M5,15h5v1h-5z M2,16h3v1h-3z"/>' +
      '<path fill="#2E4D36" d="M10,3h1v1h-1z M9,4h3v1h-3z M9,5h3v1h-3z M9,7h3v1h-3z M9,8h3v1h-3z M9,9h4v1h-4z M9,10h4v1h-4z M2,11h1v1h-1z M6,11h8v1h-8z M9,13h4v1h-4z M10,14h4v1h-4z M10,15h4v1h-4z M1,16h1v1h-1z M5,16h10v1h-10z"/>' +
      '<path fill="#593E2D" d="M6,17h1v1h-1z M6,18h1v1h-1z M6,19h1v1h-1z M6,20h1v1h-1z"/>' +
      '<path fill="#7D5940" d="M7,17h2v1h-2z M7,18h2v1h-2z M7,19h2v1h-2z M7,20h2v1h-2z"/>';

    var RTREE_PATHS =
      '<path fill="#1F2D4A" d="M4,1h8v1h-8z M1,2h1v1h-1z M14,2h1v1h-1z M1,3h1v1h-1z M14,3h1v1h-1z M0,4h1v1h-1z M15,4h1v1h-1z M0,5h1v1h-1z M15,5h1v1h-1z M0,6h1v1h-1z M15,6h1v1h-1z M0,7h1v1h-1z M15,7h1v1h-1z M0,8h1v1h-1z M15,8h1v1h-1z M0,9h1v1h-1z M15,9h1v1h-1z M1,10h1v1h-1z M14,10h1v1h-1z M1,11h1v1h-1z M14,11h1v1h-1z M1,12h1v1h-1z M14,12h1v1h-1z M1,13h1v1h-1z M14,13h1v1h-1z M2,14h4v1h-4z M9,14h5v1h-5z M9,15h1v1h-1z M9,16h1v1h-1z M9,17h1v1h-1z M9,18h1v1h-1z M5,19h6v1h-6z"/>' +
      '<path fill="#679458" d="M2,2h2v1h-2z M9,2h1v1h-1z M2,3h8v1h-8z M1,4h1v1h-1z M6,4h4v1h-4z M1,5h1v1h-1z M6,5h4v1h-4z M1,6h2v1h-2z M5,6h5v1h-5z M1,7h2v1h-2z M5,7h5v1h-5z M1,8h9v1h-9z M2,9h4v1h-4z M2,10h4v1h-4z"/>' +
      '<path fill="#8AB870" d="M4,2h5v1h-5z M2,4h4v1h-4z M2,5h4v1h-4z M3,6h2v1h-2z M3,7h2v1h-2z"/>' +
      '<path fill="#446D45" d="M10,2h4v1h-4z M10,3h4v1h-4z M10,4h5v1h-5z M10,5h5v1h-5z M10,6h2v1h-2z M10,7h2v1h-2z M10,8h2v1h-2z M1,9h1v1h-1z M6,9h4v1h-4z M6,10h4v1h-4z M2,11h8v1h-8z M2,12h8v1h-8z M3,13h2v1h-2z"/>' +
      '<path fill="#2E4D36" d="M12,6h3v1h-3z M12,7h3v1h-3z M12,8h3v1h-3z M10,9h5v1h-5z M10,10h4v1h-4z M10,11h4v1h-4z M10,12h4v1h-4z M2,13h1v1h-1z M5,13h9v1h-9z"/>' +
      '<path fill="#593E2D" d="M6,14h1v1h-1z M6,15h1v1h-1z M6,16h1v1h-1z M6,17h1v1h-1z M6,18h1v1h-1z"/>' +
      '<path fill="#7D5940" d="M7,14h2v1h-2z M7,15h2v1h-2z M7,16h2v1h-2z M7,17h2v1h-2z M7,18h2v1h-2z"/>';

    var BUSH_PATHS =
      '<path fill="#1F2D4A" d="M3,0h6v1h-6z M1,1h1v1h-1z M10,1h1v1h-1z M0,2h1v1h-1z M11,2h1v1h-1z M0,3h1v1h-1z M11,3h1v1h-1z M0,4h1v1h-1z M11,4h1v1h-1z M0,5h1v1h-1z M11,5h1v1h-1z M1,6h10v1h-10z"/>' +
      '<path fill="#679458" d="M2,1h1v1h-1z M6,1h4v1h-4z M2,2h1v1h-1z M5,2h1v1h-1z"/>' +
      '<path fill="#8AB870" d="M3,1h3v1h-3z M3,2h2v1h-2z"/>' +
      '<path fill="#446D45" d="M1,2h1v1h-1z M6,2h5v1h-5z M1,3h7v1h-7z M1,4h7v1h-7z M2,5h2v1h-2z"/>' +
      '<path fill="#2E4D36" d="M8,3h3v1h-3z M8,4h3v1h-3z M1,5h1v1h-1z M4,5h7v1h-7z"/>';

    // ===== 七座分類雕像設定（bubbleSide 控制對話框在雕像左側或右側） =====
    var STATUES = [
      {
        id: "history",
        title: "歷史起源",
        bubbleSide: "left",
        svg:
          '<path fill="#1F2D4A" d="M6,3h6v1h-6z M5,4h1v1h-1z M12,4h1v1h-1z M5,5h1v1h-1z M12,5h1v1h-1z M5,6h1v1h-1z M12,6h1v1h-1z M5,7h1v1h-1z M12,7h1v1h-1z M2,8h14v1h-14z M2,10h14v1h-14z M4,11h1v1h-1z M13,11h1v1h-1z M4,12h1v1h-1z M13,12h1v1h-1z M4,13h1v1h-1z M13,13h1v1h-1z M2,14h14v1h-14z M2,15h1v1h-1z M15,15h1v1h-1z M2,16h14v1h-14z M3,17h1v1h-1z M14,17h1v1h-1z M3,18h1v1h-1z M14,18h1v1h-1z M3,19h1v1h-1z M14,19h1v1h-1z M3,20h1v1h-1z M14,20h1v1h-1z M2,21h14v1h-14z M1,22h1v1h-1z M16,22h1v1h-1z M1,23h1v1h-1z M16,23h1v1h-1z M1,24h16v1h-16z"/>' +
          '<path fill="#E8E6E1" d="M6,4h1v1h-1z M6,5h3v1h-3z M3,9h6v1h-6z M6,11h1v1h-1z M6,12h2v1h-2z M11,15h4v1h-4z M7,18h4v1h-4z M2,22h6v1h-6z"/>' +
          '<path fill="#7E91AB" d="M7,4h5v1h-5z M10,5h2v1h-2z M10,6h2v1h-2z M11,11h2v1h-2z M10,12h3v1h-3z M10,13h3v1h-3z M11,17h3v1h-3z M12,18h2v1h-2z M12,19h2v1h-2z M11,20h3v1h-3z"/>' +
          '<path fill="#A8B7C9" d="M9,5h1v1h-1z M6,6h4v1h-4z M7,17h4v1h-4z M7,20h4v1h-4z"/>' +
          '<path fill="#C9983A" d="M6,7h2v1h-2z M10,7h2v1h-2z M7,11h1v1h-1z M10,11h1v1h-1z M6,18h1v1h-1z M11,18h1v1h-1z M6,19h6v1h-6z"/>' +
          '<path fill="#E8C36A" d="M8,7h2v1h-2z M8,11h2v1h-2z M8,12h2v1h-2z"/>' +
          '<path fill="#ACA9A6" d="M2,9h1v1h-1z M9,9h2v1h-2z M15,9h1v1h-1z M8,22h2v1h-2z M2,23h8v1h-8z"/>' +
          '<path fill="#76706E" d="M11,9h4v1h-4z M10,22h6v1h-6z M10,23h6v1h-6z"/>' +
          '<path fill="#C8CFD8" d="M5,11h1v1h-1z M5,12h1v1h-1z M5,13h5v1h-5z M4,17h3v1h-3z M4,18h2v1h-2z M4,19h2v1h-2z M4,20h3v1h-3z"/>' +
          '<path fill="#DCE5F5" d="M3,15h8v1h-8z"/>',
        links: [
          { label: "羅伯特·貝登堡", href: "Baden-Powell.html" },
          { label: "白浪島露營", href: "whitewave.html" },
          { label: "發展壯大", href: "strong.html" }
        ]
      },
      {
        id: "taiwan",
        title: "我國童軍",
        bubbleSide: "right",
        svg:
          '<path fill="#1F2D4A" d="M8,2h2v1h-2z M6,3h1v1h-1z M11,3h1v1h-1z M6,4h1v1h-1z M11,4h1v1h-1z M5,5h1v1h-1z M12,5h1v1h-1z M3,6h3v1h-3z M12,6h3v1h-3z M2,7h1v1h-1z M5,7h1v1h-1z M12,7h1v1h-1z M15,7h1v1h-1z M2,8h1v1h-1z M5,8h1v1h-1z M12,8h1v1h-1z M15,8h1v1h-1z M2,9h1v1h-1z M5,9h1v1h-1z M12,9h1v1h-1z M15,9h1v1h-1z M3,10h3v1h-3z M12,10h3v1h-3z M6,11h1v1h-1z M11,11h1v1h-1z M6,12h1v1h-1z M11,12h1v1h-1z M5,13h2v1h-2z M11,13h2v1h-2z M2,14h14v1h-14z M2,15h1v1h-1z M15,15h1v1h-1z M2,16h14v1h-14z M3,17h1v1h-1z M14,17h1v1h-1z M3,18h1v1h-1z M14,18h1v1h-1z M3,19h1v1h-1z M14,19h1v1h-1z M3,20h1v1h-1z M14,20h1v1h-1z M2,21h14v1h-14z M1,22h1v1h-1z M16,22h1v1h-1z M1,23h1v1h-1z M16,23h1v1h-1z M1,24h16v1h-16z"/>' +
          '<path fill="#E8C36A" d="M7,3h4v1h-4z M9,4h2v1h-2z M6,5h1v1h-1z M9,5h1v1h-1z M6,6h1v1h-1z M9,6h1v1h-1z M6,7h1v1h-1z M9,7h1v1h-1z M13,7h2v1h-2z M3,8h2v1h-2z M6,8h4v1h-4z M3,9h2v1h-2z M7,11h4v1h-4z M7,12h4v1h-4z"/>' +
          '<path fill="#F5DDA0" d="M7,4h2v1h-2z M7,5h2v1h-2z M7,6h2v1h-2z M3,7h2v1h-2z M7,7h2v1h-2z"/>' +
          '<path fill="#C9983A" d="M10,5h2v1h-2z M10,6h2v1h-2z M10,7h2v1h-2z M10,8h2v1h-2z M13,8h2v1h-2z M13,9h2v1h-2z M7,13h4v1h-4z"/>' +
          '<path fill="#82A3D9" d="M6,9h1v1h-1z M11,9h1v1h-1z M6,10h6v1h-6z M6,18h1v1h-1z M11,18h1v1h-1z M6,19h6v1h-6z"/>' +
          '<path fill="#DCE5F5" d="M7,9h4v1h-4z M3,15h8v1h-8z"/>' +
          '<path fill="#E8E6E1" d="M11,15h4v1h-4z M7,18h4v1h-4z M2,22h6v1h-6z"/>' +
          '<path fill="#C8CFD8" d="M4,17h3v1h-3z M4,18h2v1h-2z M4,19h2v1h-2z M4,20h3v1h-3z"/>' +
          '<path fill="#A8B7C9" d="M7,17h4v1h-4z M7,20h4v1h-4z"/>' +
          '<path fill="#7E91AB" d="M11,17h3v1h-3z M12,18h2v1h-2z M12,19h2v1h-2z M11,20h3v1h-3z"/>' +
          '<path fill="#ACA9A6" d="M8,22h2v1h-2z M2,23h8v1h-8z"/>' +
          '<path fill="#76706E" d="M10,22h6v1h-6z M10,23h6v1h-6z"/>',
        links: [
          { label: "我國童軍發展", href: "ROC.html" },
          { label: "童軍徽", href: "marker.html" },
          { label: "諾言、規律、銘言", href: "word.html" },
          { label: "三大制度", href: "3rule.html" }
        ]
      },
      {
        id: "ranks",
        title: "年齡階級",
        bubbleSide: "right",
        svg:
          '<path fill="#1F2D4A" d="M4,2h10v1h-10z M3,3h1v1h-1z M14,3h1v1h-1z M3,4h1v1h-1z M14,4h1v1h-1z M3,5h1v1h-1z M14,5h1v1h-1z M3,6h1v1h-1z M14,6h1v1h-1z M3,7h1v1h-1z M14,7h1v1h-1z M3,8h1v1h-1z M14,8h1v1h-1z M3,9h1v1h-1z M14,9h1v1h-1z M3,10h1v1h-1z M14,10h1v1h-1z M4,11h1v1h-1z M13,11h1v1h-1z M5,12h1v1h-1z M12,12h1v1h-1z M7,13h4v1h-4z M2,14h14v1h-14z M2,15h1v1h-1z M15,15h1v1h-1z M2,16h14v1h-14z M3,17h1v1h-1z M14,17h1v1h-1z M3,18h1v1h-1z M14,18h1v1h-1z M3,19h1v1h-1z M14,19h1v1h-1z M3,20h1v1h-1z M14,20h1v1h-1z M2,21h14v1h-14z M1,22h1v1h-1z M16,22h1v1h-1z M1,23h1v1h-1z M16,23h1v1h-1z M1,24h16v1h-16z"/>' +
          '<path fill="#E8E6E1" d="M4,3h4v1h-4z M4,4h2v1h-2z M4,5h4v1h-4z M4,6h2v1h-2z M4,7h4v1h-4z M4,8h2v1h-2z M4,9h4v1h-4z M11,15h4v1h-4z M7,18h4v1h-4z M2,22h6v1h-6z"/>' +
          '<path fill="#E8C36A" d="M8,3h2v1h-2z"/>' +
          '<path fill="#C8CFD8" d="M10,3h1v1h-1z M8,5h3v1h-3z M8,7h3v1h-3z M8,9h3v1h-3z M4,10h2v1h-2z M4,17h3v1h-3z M4,18h2v1h-2z M4,19h2v1h-2z M4,20h3v1h-3z"/>' +
          '<path fill="#7E91AB" d="M11,3h3v1h-3z M12,4h2v1h-2z M11,5h3v1h-3z M12,6h2v1h-2z M11,7h3v1h-3z M12,8h2v1h-2z M11,9h3v1h-3z M12,10h2v1h-2z M6,12h6v1h-6z M11,17h3v1h-3z M12,18h2v1h-2z M12,19h2v1h-2z M11,20h3v1h-3z"/>' +
          '<path fill="#E07A5F" d="M6,4h6v1h-6z"/>' +
          '<path fill="#F2B86B" d="M6,6h6v1h-6z"/>' +
          '<path fill="#679458" d="M6,8h6v1h-6z M6,18h1v1h-1z M11,18h1v1h-1z M6,19h6v1h-6z"/>' +
          '<path fill="#D9453A" d="M6,10h6v1h-6z"/>' +
          '<path fill="#A8B7C9" d="M5,11h8v1h-8z M7,17h4v1h-4z M7,20h4v1h-4z"/>' +
          '<path fill="#DCE5F5" d="M3,15h8v1h-8z"/>' +
          '<path fill="#ACA9A6" d="M8,22h2v1h-2z M2,23h8v1h-8z"/>' +
          '<path fill="#76706E" d="M10,22h6v1h-6z M10,23h6v1h-6z"/>',
        links: [
          { label: "稚齡童軍", href: "baby.html" },
          { label: "幼童軍", href: "kid.html" },
          { label: "童軍", href: "normal.html" },
          { label: "羅浮童軍", href: "rover.html" }
        ]
      },
      {
        id: "events",
        title: "大型活動",
        bubbleSide: "left",
        svg:
          '<path fill="#E07A5F" d="M8,1h2v1h-2z M7,2h4v1h-4z M6,3h1v1h-1z M11,3h1v1h-1z M6,4h1v1h-1z M11,4h1v1h-1z M6,18h1v1h-1z M11,18h1v1h-1z M6,19h6v1h-6z"/>' +
          '<path fill="#F2B86B" d="M7,3h4v1h-4z M7,4h1v1h-1z M10,4h1v1h-1z"/>' +
          '<path fill="#FFF0C2" d="M8,4h2v1h-2z"/>' +
          '<path fill="#1F2D4A" d="M4,5h10v1h-10z M4,6h1v1h-1z M13,6h1v1h-1z M4,7h1v1h-1z M13,7h1v1h-1z M1,8h1v1h-1z M6,8h6v1h-6z M16,8h1v1h-1z M1,9h1v1h-1z M6,9h1v1h-1z M11,9h1v1h-1z M16,9h1v1h-1z M1,10h1v1h-1z M6,10h1v1h-1z M11,10h1v1h-1z M16,10h1v1h-1z M1,11h1v1h-1z M6,11h1v1h-1z M11,11h1v1h-1z M16,11h1v1h-1z M1,12h1v1h-1z M6,12h1v1h-1z M11,12h1v1h-1z M16,12h1v1h-1z M1,13h1v1h-1z M6,13h1v1h-1z M11,13h1v1h-1z M16,13h1v1h-1z M2,14h14v1h-14z M2,15h1v1h-1z M15,15h1v1h-1z M2,16h14v1h-14z M3,17h1v1h-1z M14,17h1v1h-1z M3,18h1v1h-1z M14,18h1v1h-1z M3,19h1v1h-1z M14,19h1v1h-1z M3,20h1v1h-1z M14,20h1v1h-1z M2,21h14v1h-14z M1,22h1v1h-1z M16,22h1v1h-1z M1,23h1v1h-1z M16,23h1v1h-1z M1,24h16v1h-16z"/>' +
          '<path fill="#ACA9A6" d="M5,6h1v1h-1z M5,7h5v1h-5z M8,22h2v1h-2z M2,23h8v1h-8z"/>' +
          '<path fill="#E8E6E1" d="M6,6h4v1h-4z M7,9h2v1h-2z M7,10h2v1h-2z M7,11h2v1h-2z M7,12h2v1h-2z M7,13h2v1h-2z M11,15h4v1h-4z M7,18h4v1h-4z M2,22h6v1h-6z"/>' +
          '<path fill="#76706E" d="M10,6h3v1h-3z M10,7h3v1h-3z M10,22h6v1h-6z M10,23h6v1h-6z"/>' +
          '<path fill="#82A3D9" d="M2,8h4v1h-4z M2,9h4v1h-4z"/>' +
          '<path fill="#679458" d="M12,8h4v1h-4z M12,9h4v1h-4z"/>' +
          '<path fill="#A8B7C9" d="M9,9h1v1h-1z M9,10h1v1h-1z M9,11h1v1h-1z M9,12h1v1h-1z M9,13h1v1h-1z M7,17h4v1h-4z M7,20h4v1h-4z"/>' +
          '<path fill="#7E91AB" d="M10,9h1v1h-1z M10,10h1v1h-1z M10,11h1v1h-1z M10,12h1v1h-1z M10,13h1v1h-1z M11,17h3v1h-3z M12,18h2v1h-2z M12,19h2v1h-2z M11,20h3v1h-3z"/>' +
          '<path fill="#DCE5F5" d="M2,10h4v1h-4z M3,15h8v1h-8z"/>' +
          '<path fill="#8AB870" d="M12,10h4v1h-4z"/>' +
          '<path fill="#C8CFD8" d="M4,17h3v1h-3z M4,18h2v1h-2z M4,19h2v1h-2z M4,20h3v1h-3z"/>',
        links: [
          { label: "世界童軍大露營", href: "worldcamp.html" },
          { label: "全國高中童軍大露營", href: "highschoolcamp.html" },
          { label: "全國中小學童軍大露營", href: "juniorcamp.html" }
        ]
      },
      {
        id: "songs",
        title: "知名歌曲",
        bubbleSide: "right",
        svg:
          '<path fill="#1F2D4A" d="M6,2h7v1h-7z M5,3h1v1h-1z M13,3h1v1h-1z M5,4h1v1h-1z M13,4h1v1h-1z M4,5h1v1h-1z M7,5h5v1h-5z M14,5h1v1h-1z M4,6h1v1h-1z M7,6h1v1h-1z M11,6h1v1h-1z M14,6h1v1h-1z M4,7h1v1h-1z M7,7h1v1h-1z M11,7h1v1h-1z M14,7h1v1h-1z M4,8h1v1h-1z M7,8h1v1h-1z M11,8h1v1h-1z M14,8h1v1h-1z M4,9h1v1h-1z M7,9h1v1h-1z M11,9h1v1h-1z M14,9h1v1h-1z M7,10h1v1h-1z M14,10h1v1h-1z M2,11h1v1h-1z M7,11h1v1h-1z M9,11h1v1h-1z M14,11h1v1h-1z M2,12h1v1h-1z M7,12h1v1h-1z M9,12h1v1h-1z M14,12h1v1h-1z M3,13h4v1h-4z M10,13h4v1h-4z M2,14h14v1h-14z M2,15h1v1h-1z M15,15h1v1h-1z M2,16h14v1h-14z M3,17h1v1h-1z M14,17h1v1h-1z M3,18h1v1h-1z M14,18h1v1h-1z M3,19h1v1h-1z M14,19h1v1h-1z M3,20h1v1h-1z M14,20h1v1h-1z M2,21h14v1h-14z M1,22h1v1h-1z M16,22h1v1h-1z M1,23h1v1h-1z M16,23h1v1h-1z M1,24h16v1h-16z"/>' +
          '<path fill="#E8C36A" d="M6,3h7v1h-7z M6,4h7v1h-7z M5,5h2v1h-2z M5,6h2v1h-2z M5,7h2v1h-2z M5,8h2v1h-2z M5,9h2v1h-2z M3,10h1v1h-1z M6,10h1v1h-1z M10,10h1v1h-1z M13,10h1v1h-1z M3,11h4v1h-4z M10,11h4v1h-4z M3,12h4v1h-4z M10,12h4v1h-4z"/>' +
          '<path fill="#C9983A" d="M12,5h2v1h-2z M12,6h2v1h-2z M12,7h2v1h-2z M12,8h2v1h-2z M12,9h2v1h-2z"/>' +
          '<path fill="#FFF0C2" d="M4,10h2v1h-2z M11,10h2v1h-2z"/>' +
          '<path fill="#DCE5F5" d="M3,15h8v1h-8z"/>' +
          '<path fill="#E8E6E1" d="M11,15h4v1h-4z M7,18h4v1h-4z M2,22h6v1h-6z"/>' +
          '<path fill="#C8CFD8" d="M4,17h3v1h-3z M4,18h2v1h-2z M4,19h2v1h-2z M4,20h3v1h-3z"/>' +
          '<path fill="#A8B7C9" d="M7,17h4v1h-4z M7,20h4v1h-4z"/>' +
          '<path fill="#7E91AB" d="M11,17h3v1h-3z M12,18h2v1h-2z M12,19h2v1h-2z M11,20h3v1h-3z"/>' +
          '<path fill="#82A3D9" d="M6,18h1v1h-1z M11,18h1v1h-1z M6,19h6v1h-6z"/>' +
          '<path fill="#ACA9A6" d="M8,22h2v1h-2z M2,23h8v1h-8z"/>' +
          '<path fill="#76706E" d="M10,22h6v1h-6z M10,23h6v1h-6z"/>',
        links: [
          { label: "前往歌曲頁面", href: "song.html" }
        ]
      },
      {
        id: "creator",
        title: "製作團隊",
        bubbleSide: "left",
        svg:
          '<path fill="#1F2D4A" d="M10,4h3v1h-3z M4,5h3v1h-3z M9,5h1v1h-1z M13,5h1v1h-1z M3,6h1v1h-1z M7,6h1v1h-1z M9,6h2v1h-2z M12,6h2v1h-2z M3,7h2v1h-2z M6,7h2v1h-2z M9,7h1v1h-1z M13,7h1v1h-1z M3,8h1v1h-1z M7,8h1v1h-1z M9,8h5v1h-5z M3,9h6v1h-6z M15,9h1v1h-1z M1,10h1v1h-1z M8,10h1v1h-1z M15,10h1v1h-1z M1,11h1v1h-1z M8,11h1v1h-1z M15,11h1v1h-1z M1,12h1v1h-1z M8,12h1v1h-1z M15,12h1v1h-1z M1,13h1v1h-1z M8,13h1v1h-1z M15,13h1v1h-1z M2,14h14v1h-14z M2,15h1v1h-1z M15,15h1v1h-1z M2,16h14v1h-14z M3,17h1v1h-1z M14,17h1v1h-1z M3,18h1v1h-1z M14,18h1v1h-1z M3,19h1v1h-1z M14,19h1v1h-1z M3,20h1v1h-1z M14,20h1v1h-1z M2,21h14v1h-14z M1,22h1v1h-1z M16,22h1v1h-1z M1,23h1v1h-1z M16,23h1v1h-1z M1,24h16v1h-16z"/>' +
          '<path fill="#DCE5F5" d="M10,5h3v1h-3z M11,6h1v1h-1z M10,7h3v1h-3z M3,15h8v1h-8z"/>' +
          '<path fill="#E8E6E1" d="M4,6h3v1h-3z M5,7h1v1h-1z M4,8h3v1h-3z M11,15h4v1h-4z M7,18h4v1h-4z M2,22h6v1h-6z"/>' +
          '<path fill="#C8CFD8" d="M9,9h1v1h-1z M13,9h2v1h-2z M9,10h1v1h-1z M13,10h2v1h-2z M9,11h6v1h-6z M9,12h1v1h-1z M14,12h1v1h-1z M9,13h1v1h-1z M14,13h1v1h-1z M4,17h3v1h-3z M4,18h2v1h-2z M4,19h2v1h-2z M4,20h3v1h-3z"/>' +
          '<path fill="#E8C36A" d="M10,9h3v1h-3z M10,10h3v1h-3z"/>' +
          '<path fill="#A8B7C9" d="M2,10h1v1h-1z M6,10h2v1h-2z M2,11h1v1h-1z M6,11h2v1h-2z M2,12h6v1h-6z M2,13h6v1h-6z M7,17h4v1h-4z M6,18h1v1h-1z M11,18h1v1h-1z M6,19h6v1h-6z M7,20h4v1h-4z"/>' +
          '<path fill="#82A3D9" d="M3,10h3v1h-3z M3,11h3v1h-3z"/>' +
          '<path fill="#7E91AB" d="M10,12h4v1h-4z M10,13h4v1h-4z M11,17h3v1h-3z M12,18h2v1h-2z M12,19h2v1h-2z M11,20h3v1h-3z"/>' +
          '<path fill="#ACA9A6" d="M8,22h2v1h-2z M2,23h8v1h-8z"/>' +
          '<path fill="#76706E" d="M10,22h6v1h-6z M10,23h6v1h-6z"/>',
        links: [{ label: "前往製作團隊頁", href: "creator.html" }]
      },
      {
        id: "reference",
        title: "參考文獻",
        bubbleSide: "right",
        svg:
          '<path fill="#C9983A" d="M4,4h4v1h-4z M10,4h4v1h-4z"/>' +
          '<path fill="#1F2D4A" d="M2,5h14v1h-14z M1,6h1v1h-1z M16,6h1v1h-1z M1,7h1v1h-1z M16,7h1v1h-1z M1,8h1v1h-1z M16,8h1v1h-1z M1,9h1v1h-1z M16,9h1v1h-1z M1,10h1v1h-1z M16,10h1v1h-1z M1,11h1v1h-1z M16,11h1v1h-1z M2,12h9v1h-9z M13,12h3v1h-3z M11,13h2v1h-2z M2,14h14v1h-14z M2,15h1v1h-1z M15,15h1v1h-1z M2,16h14v1h-14z M3,17h1v1h-1z M14,17h1v1h-1z M3,18h1v1h-1z M14,18h1v1h-1z M3,19h1v1h-1z M14,19h1v1h-1z M3,20h1v1h-1z M14,20h1v1h-1z M2,21h14v1h-14z M1,22h1v1h-1z M16,22h1v1h-1z M1,23h1v1h-1z M16,23h1v1h-1z M1,24h16v1h-16z"/>' +
          '<path fill="#E8E6E1" d="M2,6h6v1h-6z M2,7h1v1h-1z M7,7h1v1h-1z M2,8h6v1h-6z M2,9h1v1h-1z M7,9h1v1h-1z M2,10h6v1h-6z M2,11h1v1h-1z M6,11h2v1h-2z M11,15h4v1h-4z M7,18h4v1h-4z M2,22h6v1h-6z"/>' +
          '<path fill="#ACA9A6" d="M8,6h2v1h-2z M8,7h2v1h-2z M8,8h2v1h-2z M8,9h2v1h-2z M8,10h2v1h-2z M8,11h2v1h-2z M8,22h2v1h-2z M2,23h8v1h-8z"/>' +
          '<path fill="#DCE5F5" d="M10,6h6v1h-6z M10,7h1v1h-1z M15,7h1v1h-1z M10,8h6v1h-6z M10,9h1v1h-1z M15,9h1v1h-1z M10,10h6v1h-6z M10,11h1v1h-1z M14,11h2v1h-2z M3,15h8v1h-8z"/>' +
          '<path fill="#A8B7C9" d="M3,7h4v1h-4z M3,9h4v1h-4z M3,11h3v1h-3z M7,17h4v1h-4z M7,20h4v1h-4z"/>' +
          '<path fill="#7E91AB" d="M11,7h4v1h-4z M11,9h4v1h-4z M13,11h1v1h-1z M11,17h3v1h-3z M6,18h1v1h-1z M11,18h3v1h-3z M6,19h8v1h-8z M11,20h3v1h-3z"/>' +
          '<path fill="#E07A5F" d="M11,11h2v1h-2z M11,12h2v1h-2z"/>' +
          '<path fill="#C8CFD8" d="M4,17h3v1h-3z M4,18h2v1h-2z M4,19h2v1h-2z M4,20h3v1h-3z"/>' +
          '<path fill="#76706E" d="M10,22h6v1h-6z M10,23h6v1h-6z"/>',
        links: [{ label: "前往參考文獻頁", href: "reference.html" }]
      }
    ];

    // ===== 建立森林 =====
    var forestItems = [];
    function buildForest() {
      if (!forestLayer) return;
      forestLayer.innerHTML = "";
      var layout = [
        [4, 34, "pine", 64, 88], [11, 33, "round", 62, 78], [18, 35, "pine", 58, 80],
        [27, 33, "round", 60, 74], [34, 34, "pine", 56, 76], [42, 32, "pine", 54, 74],
        [58, 32, "pine", 54, 74], [66, 34, "round", 60, 74], [74, 33, "pine", 58, 80],
        [82, 35, "round", 62, 78], [90, 33, "pine", 66, 90], [97, 36, "round", 60, 76],
        [3, 50, "round", 64, 80], [5, 62, "pine", 66, 90], [3, 77, "pine", 68, 94],
        [7, 94, "round", 74, 92], [16, 98, "bush", 52, 30], [97, 50, "pine", 64, 88],
        [95, 63, "round", 64, 80], [97, 78, "pine", 68, 94], [93, 94, "round", 74, 92],
        [84, 98, "bush", 52, 30], [14, 38, "bush", 44, 26], [38, 37, "bush", 40, 24],
        [62, 37, "bush", 40, 24], [86, 38, "bush", 44, 26], [11, 84, "bush", 46, 26],
        [89, 84, "bush", 46, 26], [44, 97, "bush", 42, 24], [56, 97, "bush", 42, 24]
      ];
      layout.forEach(function (item) {
        var el = document.createElement("div");
        el.className = "forest-item";
        el.style.left = item[0] + "%";
        el.style.top = item[1] + "%";
        el.style.width = item[3] + "px";
        el.style.height = item[4] + "px";
        var vb = item[2] === "pine" ? "0 0 16 22" : item[2] === "round" ? "0 0 16 20" : "0 0 12 7";
        var paths = item[2] === "pine" ? PINE_PATHS : item[2] === "round" ? RTREE_PATHS : BUSH_PATHS;
        el.innerHTML = '<svg viewBox="' + vb + '" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">' + paths + "</svg>";
        forestLayer.appendChild(el);
        forestItems.push(el);
      });

      var tufts = [
        [29, 43, "#FFFFFF"], [35, 51, null], [64, 43, "#FFF0C2"], [69, 53, null],
        [18, 56, "#DCE5F5"], [23, 76, null], [35, 81, "#FFF0C2"], [65, 82, "#FFFFFF"],
        [77, 77, null], [82, 56, "#DCE5F5"], [40, 89, null], [60, 90, "#FFF0C2"],
        [48, 49, null], [54, 88, "#FFFFFF"], [12, 46, "#FFF0C2"], [88, 46, "#FFFFFF"]
      ];
      tufts.forEach(function (t) {
        var g = document.createElement("div");
        g.className = "grass-deco";
        g.style.left = t[0] + "%";
        g.style.top = t[1] + "%";
        var flower = t[2] ? '<rect x="3" y="1" width="2" height="2" fill="' + t[2] + '"/>' : "";
        g.innerHTML =
          '<svg width="16" height="12" viewBox="0 0 8 6" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">' +
          '<rect x="1" y="3" width="1" height="3" fill="#446D45"/><rect x="2" y="2" width="1" height="4" fill="#679458"/>' +
          '<rect x="5" y="3" width="1" height="3" fill="#446D45"/><rect x="4" y="2" width="1" height="4" fill="#8AB870"/>' +
          flower + "</svg>";
        forestLayer.appendChild(g);
      });
    }

    // ===== 七座雕像與泡泡 =====
    var statueElements = {};
    var statueMap = {};
    var pinnedStatueId = null;
    var hoverStatueId = null;
    var nearStatueId = null;
    var dismissedNearId = null;
    var activeStatueId = null;
    var hoverCloseTimer = null;

    function buildStatues() {
      if (!statuesLayer) return;
      statuesLayer.innerHTML = "";
      STATUES.forEach(function (st) {
        statueMap[st.id] = st;
        var el = document.createElement("div");
        el.className = "camp-statue statue-" + st.id;
        el.dataset.statueId = st.id;
        el.setAttribute("role", "button");
        el.setAttribute("tabindex", "0");
        el.setAttribute("aria-label", st.title + "雕像");
        el.innerHTML =
          '<div class="statue-shadow"></div>' +
          '<svg viewBox="0 0 18 25" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">' + st.svg + "</svg>" +
          '<div class="statue-label">' + st.title + "</div>";

        el.addEventListener("mouseenter", function () {
          clearTimeout(hoverCloseTimer);
          hoverStatueId = st.id;
          syncStatueBubble();
        });
        el.addEventListener("mouseleave", scheduleHoverClear);
        el.addEventListener("click", function (e) {
          e.stopPropagation();
          hideScoutBubble();
          pinnedStatueId = st.id;
          dismissedNearId = null;
          syncStatueBubble();
          var pos = getStatuePos(st.id);
          if (pos) walkTo(pos.x, pos.y + 34, null, false);
        });
        statuesLayer.appendChild(el);
        statueElements[st.id] = el;
      });
    }

    function scheduleHoverClear() {
      clearTimeout(hoverCloseTimer);
      hoverCloseTimer = setTimeout(function () {
        hoverStatueId = null;
        syncStatueBubble();
      }, 220);
    }

    if (statueBubble) {
      statueBubble.addEventListener("mouseenter", function () { clearTimeout(hoverCloseTimer); });
      statueBubble.addEventListener("mouseleave", scheduleHoverClear);
      statueBubble.addEventListener("click", function (e) { e.stopPropagation(); });
    }

    function getStatuePos(id) {
      var el = statueElements[id];
      if (!el) return null;
      var sRect = stage.getBoundingClientRect();
      var r = el.getBoundingClientRect();
      return { x: r.left - sRect.left + r.width / 2, y: r.bottom - sRect.top, top: r.top - sRect.top };
    }

    function positionStatueBubble(id) {
      if (!statueBubble) return;
      var el = statueElements[id];
      var st = statueMap[id];
      if (!el || !st) return;

      var sRect = stage.getBoundingClientRect();
      var r = el.getBoundingClientRect();
      var w = stage.clientWidth || window.innerWidth;
      var h = stage.clientHeight || 600;
      var bw = statueBubble.offsetWidth || 180;
      var bh = statueBubble.offsetHeight || 120;
      var gap = 14;

      var top = (r.top - sRect.top) + (r.height - bh) / 2;
      var left;

      if (st.bubbleSide === "left") {
        // 出現在該雕像左側
        left = (r.left - sRect.left) - bw - gap;
      } else {
        // 出現在該雕像右側
        left = (r.right - sRect.left) + gap;
      }

      top = clamp(top, 58, Math.max(58, h - bh - 12));
      left = clamp(left, 12, Math.max(12, w - bw - 12));

      statueBubble.style.left = Math.round(left) + "px";
      statueBubble.style.top = Math.round(top) + "px";
    }

    function renderStatueBubbleContent(id) {
      var st = statueMap[id];
      if (!st || !statueBubble) return;
      statueBubble.innerHTML = "";
      var head = document.createElement("div");
      head.className = "statue-bubble-head";
      var title = document.createElement("p");
      title.className = "statue-bubble-title";
      title.textContent = st.title;
      var closeBtn = document.createElement("button");
      closeBtn.type = "button";
      closeBtn.className = "statue-bubble-close";
      closeBtn.setAttribute("aria-label", "關閉");
      closeBtn.textContent = "×";
      closeBtn.addEventListener("click", function (e) {
        e.stopPropagation();
        pinnedStatueId = null;
        hoverStatueId = null;
        if (nearStatueId === id) dismissedNearId = id;
        syncStatueBubble();
      });
      head.appendChild(title);
      head.appendChild(closeBtn);
      statueBubble.appendChild(head);

      var list = document.createElement("div");
      list.className = "statue-bubble-links";
      st.links.forEach(function (lk) {
        var a = document.createElement("a");
        a.className = "statue-link";
        a.href = lk.href;
        a.textContent = "▸ " + lk.label;
        list.appendChild(a);
      });
      statueBubble.appendChild(list);
    }

    function syncStatueBubble() {
      if (!statueBubble) return;
      var nextId = pinnedStatueId || hoverStatueId || (nearStatueId !== dismissedNearId ? nearStatueId : null);
      Object.keys(statueElements).forEach(function (id) {
        statueElements[id].classList.toggle("is-active", id === nextId);
      });
      if (!nextId) {
        activeStatueId = null;
        statueBubble.classList.remove("visible");
        return;
      }
      if (activeStatueId !== nextId) {
        activeStatueId = nextId;
        renderStatueBubbleContent(nextId);
      }
      hideScoutBubble();
      statueBubble.classList.add("visible");
      positionStatueBubble(nextId);
    }

    // 取得整座雕像「含名牌 (.statue-label)」的實體阻擋範圍
    function getStatueSolidBox(statueEl) {
      var sRect = stage.getBoundingClientRect();
      var r = statueEl.getBoundingClientRect();
      var left = r.left - sRect.left;
      var right = r.right - sRect.left;
      var top = r.top - sRect.top;
      var bottom = r.bottom - sRect.top;

      // 把名牌的範圍也併入實體框（避免名牌凸出雕像寬度或高度時可穿越）
      var label = statueEl.querySelector(".statue-label");
      if (label) {
        var lr = label.getBoundingClientRect();
        left = Math.min(left, lr.left - sRect.left);
        right = Math.max(right, lr.right - sRect.left);
        top = Math.min(top, lr.top - sRect.top);
        bottom = Math.max(bottom, lr.bottom - sRect.top);
      }

      // 從頭頂往下保留一點視覺空間，讓名牌與身體整塊都是實體
      return {
        left: left + 2,
        right: right - 2,
        top: top + 12,
        bottom: bottom
      };
    }

    // 判斷角色腳底點 (x, y) 是否進入任一雕像（含名牌）的實體範圍
    function getBlockedStatueId(x, y) {
      var halfW = 16; // 小童軍左右碰撞半徑
      var footH = 14; // 小童軍腳底前後厚度
      for (var i = 0; i < STATUES.length; i++) {
        var st = STATUES[i];
        var el = statueElements[st.id];
        if (!el) continue;
        var box = getStatueSolidBox(el);
        var hit = !(
          x + halfW <= box.left ||
          x - halfW >= box.right ||
          y <= box.top ||
          y - footH >= box.bottom
        );
        if (hit) return st.id;
      }
      return null;
    }

    // 防卡死：如果角色不小心已經在雕像實體裡面，自動推到最近的外側邊緣
    function pushOutOfStatues() {
      var halfW = 16;
      var footH = 14;
      var b = getBounds();

      for (var i = 0; i < STATUES.length; i++) {
        var el = statueElements[STATUES[i].id];
        if (!el) continue;
        var box = getStatueSolidBox(el);

        var overlapLeft = (currentX + halfW) - box.left;
        var overlapRight = box.right - (currentX - halfW);
        var overlapTop = currentY - box.top;
        var overlapBottom = box.bottom - (currentY - footH);

        if (overlapLeft > 0 && overlapRight > 0 && overlapTop > 0 && overlapBottom > 0) {
          var minOverlap = Math.min(overlapLeft, overlapRight, overlapTop, overlapBottom);
          if (minOverlap === overlapLeft) currentX = box.left - halfW - 1;
          else if (minOverlap === overlapRight) currentX = box.right + halfW + 1;
          else if (minOverlap === overlapTop) currentY = box.top - 1;
          else currentY = box.bottom + footH + 1;

          currentX = clamp(currentX, b.minX, b.maxX);
          currentY = clamp(currentY, b.minY, b.maxY);
        }
      }
    }

    // 判斷角色是否「碰觸到或緊貼」某座雕像（含名牌），用來跳出對話框
    function isTouchingStatue(statueEl) {
      var box = getStatueSolidBox(statueEl);
      var halfW = 24;
      var footH = 20;
      return !(
        currentX + halfW < box.left ||
        currentX - halfW > box.right ||
        currentY < box.top - 6 ||
        currentY - footH > box.bottom + 6
      );
    }

    function checkStatueProximity() {
      var touchingId = null;
      for (var i = 0; i < STATUES.length; i++) {
        var st = STATUES[i];
        var el = statueElements[st.id];
        if (el && isTouchingStatue(el)) {
          touchingId = st.id;
          break;
        }
      }

      if (touchingId) {
        nearStatueId = touchingId;
      } else {
        if (nearStatueId && dismissedNearId === nearStatueId) {
          dismissedNearId = null;
        }
        nearStatueId = null;
      }

      syncStatueBubble();
    }

    // ===== 移動參數（按住 Shift 加速） =====
    var SPEED = 220;
    var SPRINT_MULTIPLIER = 1.75;
    var PAD_X = 44;
    var PAD_BOTTOM = 16;

    var TENT_LINES = ["「4人帳」其實是四個人肩貼肩、不放行李的極限容量", " 拔營釘的時候記得要先輕輕轉一下"];
    var FIRE_LINES = ["營火燒著～營火燒著～快快來！快快來！", "願君安睡到天明"];
    var SCOUT_LINES = ["我是看了《天外奇蹟》才想當童軍的喔", "按住 Shift 可以跑步喔！"];
    var tentIdx = 0, fireIdx = 0, scoutIdx = 0;
	  
	  // 營火連續點擊計數與「消防隊」成就（表現方式與 secret.html 相同）
    var fireClickCount = 0;
    var achToast = document.getElementById("ach-toast");
    var achToastTimer = null;
    var FIRE_EXTINGUISHED_LINES = ["營火已經熄滅了"];

    function getAchievements() {
      try {
        var raw = localStorage.getItem("achievements");
        var list = raw ? JSON.parse(raw) : [];
        return Array.isArray(list) ? list : [];
      } catch (e) {
        return [];
      }
    }

    function showAchievementToast() {
      if (!achToast) return;
      achToast.classList.add("is-show");
      if (achToastTimer) clearTimeout(achToastTimer);
      achToastTimer = setTimeout(function () {
        achToast.classList.remove("is-show");
      }, 3600);
    }

    function unlockAchievement(id) {
      var list = getAchievements();
      var isNew = list.indexOf(id) === -1;
      if (isNew) {
        list.push(id);
        try {
          localStorage.setItem("achievements", JSON.stringify(list));
        } catch (err) {}
        showAchievementToast();
      }
    }

    // 頁面載入時若已達成過「消防隊」，直接維持熄滅狀態
    var fireExtinguished = getAchievements().indexOf("fire_brigade") !== -1;
    if (fireExtinguished && fire) {
      fire.classList.remove("is-boosted");
      fire.classList.add("is-extinguished");
    }

    function handleFireClick() {
      if (fireExtinguished) {
        showScoutBubble(FIRE_EXTINGUISHED_LINES[0]);
        return;
      }
      fireClickCount++;
      if (fireClickCount >= 10) {
        fireExtinguished = true;
        fire.classList.remove("is-boosted");
        fire.classList.add("is-extinguished");
        unlockAchievement("fire_brigade");
        showScoutBubble(FIRE_EXTINGUISHED_LINES[0]);
      } else {
        fire.classList.toggle("is-boosted");
        showScoutBubble(FIRE_LINES[fireIdx % FIRE_LINES.length]);
        fireIdx++;
      }
    }

    var currentX = 0, currentY = 0, targetX = 0, targetY = 0;
    var moving = false, lastTime = 0, rafId = null, pendingAction = null, scoutBubbleTimer = null;
    var keys = { up: false, down: false, left: false, right: false, shift: false };

    function clamp(val, min, max) { return Math.max(min, Math.min(max, val)); }

    function getBounds() {
      var w = stage.clientWidth || window.innerWidth;
      var h = stage.clientHeight || 600;
      var maxX = Math.max(PAD_X, w - PAD_X);
      var maxY = Math.max(180, h - PAD_BOTTOM);
      var minY = Math.min(Math.max(170, Math.round(h * 0.35)), maxY);
      return { w: w, h: h, minX: PAD_X, maxX: maxX, minY: minY, maxY: maxY };
    }

    function updateSprintUI(isMovingNow) {
      var sprinting = isMovingNow && keys.shift;
      scout.classList.toggle("is-running", sprinting);
      if (hint) {
        hint.textContent = sprinting ? SPRINT_HINT : DEFAULT_HINT;
        hint.classList.toggle("is-sprinting", sprinting);
      }
    }

    function updateDepth() {
      var sRect = stage.getBoundingClientRect();
      if (tent) tent.style.zIndex = Math.round(tent.getBoundingClientRect().bottom - sRect.top);
      if (fire) fire.style.zIndex = Math.round(fire.getBoundingClientRect().bottom - sRect.top);
      Object.keys(statueElements).forEach(function (id) {
        var el = statueElements[id];
        el.style.zIndex = Math.round(el.getBoundingClientRect().bottom - sRect.top);
      });
      forestItems.forEach(function (el) {
        el.style.zIndex = Math.round(el.getBoundingClientRect().bottom - sRect.top);
      });
      scout.style.zIndex = Math.round(currentY);
    }

    function updateScoutBubblePosition() {
      if (!scoutBubble) return;
      var b = getBounds();
      var actorH = scout.offsetHeight || 100;
      scoutBubble.style.left = clamp(currentX, 110, Math.max(110, b.w - 110)) + "px";
      scoutBubble.style.top = Math.max(108, currentY - actorH - 10) + "px";
    }

    function render() {
      pushOutOfStatues();
      scout.style.left = currentX + "px";
      scout.style.top = currentY + "px";
      updateDepth();
      updateScoutBubblePosition();
      checkStatueProximity();
    }

    function showScoutBubble(text) {
      if (!scoutBubble) return;
      pinnedStatueId = null;
      syncStatueBubble();
      scoutBubble.textContent = text;
      updateScoutBubblePosition();
      scoutBubble.classList.add("visible");
      clearTimeout(scoutBubbleTimer);
      scoutBubbleTimer = setTimeout(function () { scoutBubble.classList.remove("visible"); }, 4500);
    }

    function hideScoutBubble() {
      if (!scoutBubble) return;
      scoutBubble.classList.remove("visible");
      clearTimeout(scoutBubbleTimer);
    }

    function triggerJump() {
      scout.classList.remove("is-jumping");
      void scout.offsetWidth;
      scout.classList.add("is-jumping");
      setTimeout(function () { scout.classList.remove("is-jumping"); }, 380);
    }

    function ensureLoop() {
      if (rafId !== null) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    }

    function tick(now) {
      var dt = Math.max(0, Math.min((now - lastTime) / 1000, 0.05));
      lastTime = now;
      var activeSpeed = keys.shift ? SPEED * SPRINT_MULTIPLIER : SPEED;

      var kx = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
      var ky = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
      var b = getBounds();

      if (kx !== 0 || ky !== 0) {
        if (moving) {
          moving = false;
          pendingAction = null;
          if (marker) marker.classList.remove("visible");
        }
        if (pinnedStatueId) {
          var pEl = statueElements[pinnedStatueId];
          if (!pEl || !isTouchingStatue(pEl)) pinnedStatueId = null;
        }
        var len = Math.hypot(kx, ky);
        var nextX = clamp(currentX + (kx / len) * activeSpeed * dt, b.minX, b.maxX);
        var nextY = clamp(currentY + (ky / len) * activeSpeed * dt, b.minY, b.maxY);
        // X 軸、Y 軸分開檢查：撞到雕像時會停在邊緣，不會穿越，也能沿著邊緣滑動
        if (!getBlockedStatueId(nextX, currentY)) currentX = nextX;
        if (!getBlockedStatueId(currentX, nextY)) currentY = nextY;
        if (kx < 0) scout.classList.add("face-left");
        else if (kx > 0) scout.classList.remove("face-left");
        scout.classList.add("is-walking");
        updateSprintUI(true);
        render();
        rafId = requestAnimationFrame(tick);
        return;
      }

      if (moving) {
        var dx = targetX - currentX;
        var dy = targetY - currentY;
        var dist = Math.hypot(dx, dy);
        var maxMove = activeSpeed * dt;
        if (dist <= maxMove) {
          currentX = targetX;
          currentY = targetY;
          moving = false;
          scout.classList.remove("is-walking");
          updateSprintUI(false);
          if (marker) marker.classList.remove("visible");
          render();
          if (typeof pendingAction === "function") {
            var action = pendingAction;
            pendingAction = null;
            action();
          }
          rafId = null;
          return;
        }
        var stepX = clamp(currentX + (dx / dist) * maxMove, b.minX, b.maxX);
        var stepY = clamp(currentY + (dy / dist) * maxMove, b.minY, b.maxY);
        var canMoveX = !getBlockedStatueId(stepX, currentY);
        var canMoveY = !getBlockedStatueId(currentX, stepY);
        if (canMoveX) currentX = stepX;
        if (canMoveY) currentY = stepY;
        // 如果兩個方向都被雕像擋住，就停止自動行走，避免原地踏步
        if (!canMoveX && !canMoveY) {
          moving = false;
          scout.classList.remove("is-walking");
          updateSprintUI(false);
          if (marker) marker.classList.remove("visible");
          render();
          if (typeof pendingAction === "function") {
            var blockedAction = pendingAction;
            pendingAction = null;
            blockedAction();
          }
          rafId = null;
          return;
        }
        scout.classList.add("is-walking");
        updateSprintUI(true);
        render();
        rafId = requestAnimationFrame(tick);
        return;
      }

      scout.classList.remove("is-walking");
      updateSprintUI(false);
      rafId = null;
    }

    function walkTo(rawX, rawY, onArrive, showMarker) {
      var b = getBounds();
      targetX = clamp(rawX, b.minX, b.maxX);
      targetY = clamp(rawY, b.minY, b.maxY);
      pendingAction = onArrive || null;
      if (targetX < currentX - 2) scout.classList.add("face-left");
      else if (targetX > currentX + 2) scout.classList.remove("face-left");

      if (Math.hypot(targetX - currentX, targetY - currentY) <= 6) {
        moving = false;
        scout.classList.remove("is-walking");
        updateSprintUI(false);
        if (marker) marker.classList.remove("visible");
        if (typeof pendingAction === "function") {
          var action = pendingAction;
          pendingAction = null;
          action();
        }
        return;
      }
      if (marker && showMarker) {
        marker.style.left = targetX + "px";
        marker.style.top = targetY + "px";
        marker.classList.add("visible");
      } else if (marker) {
        marker.classList.remove("visible");
      }
      moving = true;
      scout.classList.add("is-walking");
      ensureLoop();
    }

    function interactNearest() {
      if (nearStatueId && nearStatueId !== dismissedNearId) {
        pinnedStatueId = nearStatueId;
        syncStatueBubble();
        var firstLink = statueBubble ? statueBubble.querySelector(".statue-link") : null;
        if (firstLink) firstLink.focus();
        return;
      }
      var sRect = stage.getBoundingClientRect();
      var fireDist = Infinity, tentDist = Infinity, fireCenterX = 0;
      if (fire) {
        var fRect = fire.getBoundingClientRect();
        fireCenterX = fRect.left - sRect.left + fRect.width / 2;
        fireDist = Math.hypot(currentX - fireCenterX, currentY - (fRect.bottom - sRect.top));
      }
      if (tent) {
        var tRect = tent.getBoundingClientRect();
        tentDist = Math.hypot(currentX - (tRect.left - sRect.left + tRect.width / 2), currentY - (tRect.bottom - sRect.top));
      }
      if (fireDist <= 115 && fireDist <= tentDist) {
        if (currentX > fireCenterX) scout.classList.add("face-left");
        else scout.classList.remove("face-left");
        handleFireClick();
      } else if (tentDist <= 130) {
        showScoutBubble(TENT_LINES[tentIdx % TENT_LINES.length]);
        tentIdx++;
      } else {
        triggerJump();
        showScoutBubble(SCOUT_LINES[scoutIdx % SCOUT_LINES.length]);
        scoutIdx++;
      }
    }

    function getDirectionKey(e) {
      var k = e.key ? e.key.toLowerCase() : "";
      if (k === "arrowup" || k === "up" || k === "w") return "up";
      if (k === "arrowdown" || k === "down" || k === "s") return "down";
      if (k === "arrowleft" || k === "left" || k === "a") return "left";
      if (k === "arrowright" || k === "right" || k === "d") return "right";
      return null;
    }

    function isInUI(target) {
      if (!target || !target.closest) return false;
      return Boolean(target.closest("input, textarea, select, [contenteditable='true'], #site-navbar"));
    }

    window.addEventListener("keydown", function (e) {
      keys.shift = Boolean(e.shiftKey || e.key === "Shift");
      if (e.ctrlKey || e.metaKey || e.altKey) return;
      if (isInUI(e.target)) return;

      if (e.key === "Escape") {
        pinnedStatueId = null;
        hoverStatueId = null;
        if (nearStatueId) dismissedNearId = nearStatueId;
        syncStatueBubble();
        return;
      }

      var dir = getDirectionKey(e);
      if (dir) {
        e.preventDefault();
        if (!keys.up && !keys.down && !keys.left && !keys.right) hideScoutBubble();
        keys[dir] = true;
        ensureLoop();
        return;
      }

      if (e.key === " " || e.key === "Spacebar" || e.key === "Enter") {
        if (e.repeat) return;
        if (e.target && e.target.closest && e.target.closest("a, button, .camp-statue")) return;
        e.preventDefault();
        interactNearest();
      }
    });

    window.addEventListener("keyup", function (e) {
      if (e.key === "Shift") keys.shift = false;
      else keys.shift = Boolean(e.shiftKey);
      var dir = getDirectionKey(e);
      if (dir) keys[dir] = false;
      if (!keys.shift) updateSprintUI(moving || keys.up || keys.down || keys.left || keys.right);
    });

    window.addEventListener("blur", function () {
      keys.up = false; keys.down = false; keys.left = false; keys.right = false; keys.shift = false;
      updateSprintUI(false);
    });

    stage.addEventListener("click", function (e) {
      var rect = stage.getBoundingClientRect();
      pinnedStatueId = null;
      syncStatueBubble();
      hideScoutBubble();
      walkTo(e.clientX - rect.left, e.clientY - rect.top, null, true);
    });

    if (tent) {
      tent.addEventListener("click", function (e) {
        e.stopPropagation();
        var sRect = stage.getBoundingClientRect();
        var tRect = tent.getBoundingClientRect();
        pinnedStatueId = null; syncStatueBubble(); hideScoutBubble();
        walkTo(tRect.left - sRect.left + tRect.width / 2, tRect.bottom - sRect.top + 38, function () {
          showScoutBubble(TENT_LINES[tentIdx % TENT_LINES.length]); tentIdx++;
        }, false);
      });
    }

    if (fire) {
      fire.addEventListener("click", function (e) {
        e.stopPropagation();
        var sRect = stage.getBoundingClientRect();
        var fRect = fire.getBoundingClientRect();
        var fireCenterX = fRect.left - sRect.left + fRect.width / 2;
        var sideOffset = currentX > fireCenterX ? (fRect.width / 2 + 34) : -(fRect.width / 2 + 34);
        pinnedStatueId = null; syncStatueBubble(); hideScoutBubble();
        walkTo(fireCenterX + sideOffset, fRect.bottom - sRect.top + 12, function () {
          if (currentX > fireCenterX) scout.classList.add("face-left");
          else scout.classList.remove("face-left");
          handleFireClick();
        }, false);
      });
    }

    scout.addEventListener("click", function (e) {
      e.stopPropagation();
      triggerJump();
      showScoutBubble(SCOUT_LINES[scoutIdx % SCOUT_LINES.length]); scoutIdx++;
    });

    window.addEventListener("resize", function () {
      var b = getBounds();
      currentX = clamp(currentX, b.minX, b.maxX);
      currentY = clamp(currentY, b.minY, b.maxY);
      targetX = clamp(targetX, b.minX, b.maxX);
      targetY = clamp(targetY, b.minY, b.maxY);
      render();
      if (activeStatueId) positionStatueBubble(activeStatueId);
    });

    buildForest();
    buildStatues();
    var initBounds = getBounds();
    currentX = clamp(initBounds.w / 2 - 4, initBounds.minX, initBounds.maxX);
    currentY = clamp(Math.round(initBounds.h * 0.78), initBounds.minY, initBounds.maxY);
    targetX = currentX; targetY = currentY;
    render();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initScout);
  } else {
    initScout();
  }
})();