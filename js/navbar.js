(function () {
  // 確保導覽列與下拉選單永遠在最上層，不被 .stage-hint 等元件遮住
  if (!document.getElementById("navbar-zindex-fix")) {
    const fixStyle = document.createElement("style");
    fixStyle.id = "navbar-zindex-fix";
    fixStyle.textContent = `
      #site-navbar {
        position: sticky;
        top: 0;
        z-index: 9990;
      }
      .scout-navbar {
        z-index: 9990 !important;
      }
      .scout-navbar .dropdown-menu {
        z-index: 9999 !important;
      }
    `;
    document.head.appendChild(fixStyle);
  }

  const navbarHTML = `
  <nav class="navbar navbar-expand-lg navbar-light scout-navbar sticky-top">
    <a class="navbar-brand" href="index.html">童軍探索</a>
    <button class="navbar-toggler" type="button" data-toggle="collapse"
      data-target="#navbarSupportedContent1" aria-controls="navbarSupportedContent1"
      aria-expanded="false" aria-label="Toggle navigation">
      <span class="navbar-toggler-icon"></span>
    </button>

    <div class="collapse navbar-collapse" id="navbarSupportedContent1">
      <ul class="navbar-nav mr-auto">
        <li class="nav-item">
          <a class="nav-link" href="index.html">首頁</a>
        </li>

        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" id="navbarDropdown1"
            role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
            歷史起源
          </a>
          <div class="dropdown-menu" aria-labelledby="navbarDropdown1">
            <a class="dropdown-item" href="Baden-Powell.html">羅伯特·貝登堡</a>
            <a class="dropdown-item" href="whitewave.html">白浪島露營</a>
            <a class="dropdown-item" href="strong.html">發展壯大</a>
          </div>
        </li>

        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" id="navbarDropdown2"
            role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
            我國童軍
          </a>
          <div class="dropdown-menu" aria-labelledby="navbarDropdown2">
            <a class="dropdown-item" href="ROC.html">我國童軍發展</a>
            <a class="dropdown-item" href="marker.html">童軍徽</a>
            <a class="dropdown-item" href="word.html">諾言、規律、銘言</a>
            <a class="dropdown-item" href="3rule.html">三大制度</a>
          </div>
        </li>

        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" id="navbarDropdown3"
            role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
            年齡階級
          </a>
          <div class="dropdown-menu" aria-labelledby="navbarDropdown3">
            <a class="dropdown-item" href="baby.html">稚齡童軍</a>
            <a class="dropdown-item" href="kid.html">幼童軍</a>
            <a class="dropdown-item" href="normal.html">童軍</a>
            <a class="dropdown-item" href="rover.html">羅浮童軍</a>
          </div>
        </li>

        <li class="nav-item dropdown">
          <a class="nav-link dropdown-toggle" href="#" id="navbarDropdown4"
            role="button" data-toggle="dropdown" aria-haspopup="true" aria-expanded="false">
            大型活動
          </a>
          <div class="dropdown-menu" aria-labelledby="navbarDropdown4">
            <a class="dropdown-item" href="worldcamp.html">世界童軍大露營</a>
            <a class="dropdown-item" href="highschoolcamp.html">全國高中童軍大露營</a>
            <a class="dropdown-item" href="juniorcamp.html">全國中小學童軍大露營</a>
          </div>
        </li>

        <li class="nav-item">
          <a class="nav-link" href="song.html">知名歌曲</a>
        </li>

        <li class="nav-item">
          <a class="nav-link" href="creator.html">製作團隊</a>
        </li>
        <li class="nav-item">
          <a class="nav-link" href="reference.html">參考文獻</a>
        </li>
      </ul>
    </div>
  </nav>`;

  const mount = document.getElementById("site-navbar");
  if (!mount) return;
  mount.innerHTML = navbarHTML;

  const currentPage = decodeURIComponent(window.location.pathname.split("/").pop()) || "index.html";
  mount.querySelectorAll(".nav-link").forEach(function (link) {
    if (link.getAttribute("href") === currentPage) {
      link.parentElement.classList.add("active");
    }
  });
  mount.querySelectorAll(".dropdown-item").forEach(function (item) {
    if (item.getAttribute("href") === currentPage) {
      item.classList.add("active");
      const toggle = item.closest(".dropdown").querySelector(".nav-link");
      if (toggle) toggle.parentElement.classList.add("active");
    }
  });
})();