(function () {
  var rootPrefix = document.body.getAttribute("data-root") || "";

  // Mobile nav toggle
  var menuBtn = document.getElementById("mobile-menu-btn");
  var navEl = document.getElementById("primary-nav");
  if (menuBtn && navEl) {
    menuBtn.addEventListener("click", function () {
      var expanded = menuBtn.getAttribute("aria-expanded") === "true";
      menuBtn.setAttribute("aria-expanded", String(!expanded));
      navEl.classList.toggle("open");
    });
  }

  // Search Modal
  var openSearchBtns = document.querySelectorAll("[data-open-search]");
  var backdrop = document.getElementById("search-modal");
  var input = document.getElementById("site-search-input");
  var resultsBox = document.getElementById("site-search-results");
  var closeBtn = document.getElementById("search-close-btn");

  function renderResults(query) {
    if (!resultsBox || !window.JICHANGYUN_DATA) return;
    var q = (query || "").trim().toLowerCase();
    var items = window.JICHANGYUN_DATA.searchIndex;
    var filtered = !q
      ? items.slice(0, 8)
      : items.filter(function (item) {
          return (
            item.title.toLowerCase().indexOf(q) !== -1 ||
            item.keywords.toLowerCase().indexOf(q) !== -1 ||
            item.type.toLowerCase().indexOf(q) !== -1
          );
        });

    if (filtered.length === 0) {
      resultsBox.innerHTML =
        '<p style="padding:12px;color:#64748b;margin:0;">未找到匹配的站内页面，请尝试“机场推荐”、“按量”、“IEPL”或“Windows”等关键词。</p>';
      return;
    }

    resultsBox.innerHTML = filtered
      .slice(0, 12)
      .map(function (item) {
        return (
          '<a class="search-item" href="' +
          rootPrefix +
          item.url +
          '">' +
          '<span class="search-item-title">' +
          item.title +
          "</span>" +
          '<span class="search-item-meta">' +
          item.type +
          " · " +
          item.url +
          "</span>" +
          "</a>"
        );
      })
      .join("");
  }

  function openModal() {
    if (!backdrop) return;
    backdrop.classList.add("open");
    renderResults(input ? input.value : "");
    if (input) {
      setTimeout(function () {
        input.focus();
      }, 30);
    }
  }

  function closeModal() {
    if (!backdrop) return;
    backdrop.classList.remove("open");
  }

  openSearchBtns.forEach(function (btn) {
    btn.addEventListener("click", openModal);
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", closeModal);
  }

  if (backdrop) {
    backdrop.addEventListener("click", function (e) {
      if (e.target === backdrop) closeModal();
    });
  }

  if (input) {
    input.addEventListener("input", function () {
      renderResults(input.value);
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeModal();
  });
})();
