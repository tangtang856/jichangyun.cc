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
      ? items.slice(0, 10)
      : items.filter(function (item) {
          return (
            item.title.toLowerCase().indexOf(q) !== -1 ||
            item.keywords.toLowerCase().indexOf(q) !== -1 ||
            item.type.toLowerCase().indexOf(q) !== -1
          );
        });

    if (filtered.length === 0) {
      resultsBox.innerHTML =
        '<p style="padding:12px;color:#64748b;margin:0;">未找到匹配的站内页面，请尝试“微风”、“隐形人”、“IEPL”或“Windows”等关键词。</p>';
      return;
    }

    resultsBox.innerHTML = filtered
      .slice(0, 14)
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
  if (closeBtn) closeBtn.addEventListener("click", closeModal);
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

  // One-click coupon code copy + toast
  function showToast(msg) {
    var toast = document.getElementById("jcy-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "jcy-toast";
      toast.className = "toast-msg";
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(window.__jcyToastTimer);
    window.__jcyToastTimer = setTimeout(function () {
      toast.classList.remove("show");
    }, 2400);
  }

  document.addEventListener("click", function (e) {
    var btn = e.target.closest ? e.target.closest("[data-copy-coupon]") : null;
    if (!btn) return;
    var code = btn.getAttribute("data-copy-coupon");
    if (!code) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(code).catch(function () {});
    }
    showToast("已复制优惠码：" + code + "（结账时粘贴使用）");
  });

  // Dynamic Country / Region Node Console (Homepage Hero)
  var nrc = document.getElementById("node-region-console");
  if (nrc) {
    var REGIONS = {
      hk: {
        country: "中国香港 HK",
        ping: "参考 10–22 ms",
        title: "中国香港 HK · 沙田 / 柴湾 Mega-i BGP 参考节点",
        badge: "14 家机场全覆盖",
        desc: "亚太超低延迟核心主力（参考 10–22 ms / 最高 995 Mbps），适合日常网页、涉外办公与港台流媒体；使用 ChatGPT / Claude 建议切出香港。",
        brands: [
          { name: "微风网络", url: "review/breezenet/index.html" },
          { name: "隐形人", url: "review/yinxingren/index.html" },
          { name: "闪跃", url: "review/flashleap/index.html" },
          { name: "飞猫云", url: "review/feimaoyun/index.html" }
        ]
      },
      jp: {
        country: "日本 JP",
        ping: "参考 30–52 ms",
        title: "日本 JP · 东京 Equinix TY8 原生参考节点",
        badge: "14 家机场全覆盖",
        desc: "AI 生产力与日区流媒体黄金区域（参考 30–52 ms / 最高 983 Mbps），稳定适配 ChatGPT Plus / Claude、动画疯及日服游戏联机。",
        brands: [
          { name: "隐形人", url: "review/yinxingren/index.html" },
          { name: "微风网络", url: "review/breezenet/index.html" },
          { name: "跨界", url: "review/kuajiecloud/index.html" },
          { name: "灵猫", url: "review/lingmao/index.html" }
        ]
      },
      sg: {
        country: "新加坡 SG",
        ping: "参考 35–59 ms",
        title: "新加坡 SG · 裕廊西 Global Switch 骨干节点",
        badge: "14 家机场全覆盖",
        desc: "东南亚 TikTok 电商与全量 AI 模型常用出口（参考 35–59 ms / 最高 937 Mbps），适合固定 Rule 规则分流防止频繁断连降智。",
        brands: [
          { name: "闪跃 FlashLeap", url: "review/flashleap/index.html" },
          { name: "隐形人", url: "review/yinxingren/index.html" },
          { name: "无忧", url: "review/wuyou/index.html" },
          { name: "全球云", url: "review/quanqiuyun/index.html" }
        ]
      },
      tw: {
        country: "中国台湾 TW",
        ping: "参考 15–32 ms",
        title: "中国台湾 TW · 台北是方电讯（Chief）参考落地",
        badge: "14 家机场全覆盖",
        desc: "繁中内容与版权流媒体专属区域（参考 15–32 ms / 最高 964 Mbps），支持 Bilibili 港澳台限定番剧与巴哈姆特动画疯。",
        brands: [
          { name: "微风网络", url: "review/breezenet/index.html" },
          { name: "飞猫云", url: "review/feimaoyun/index.html" },
          { name: "暮光网络", url: "review/muguang/index.html" },
          { name: "灵动云", url: "review/lingdongcloud/index.html" }
        ]
      },
      us: {
        country: "美国 US",
        ping: "参考 115–146 ms",
        title: "美国 US · 洛杉矶 One Wilshire 跨太平洋枢纽",
        badge: "14 家机场全覆盖",
        desc: "全功能 AI 与美区账号生态核心节点（参考 115–146 ms / 最高 911 Mbps），适用于 Claude、Gemini、美区 Apple ID 及 PayPal 核验。",
        brands: [
          { name: "隐形人 (双ISP)", url: "review/yinxingren/index.html" },
          { name: "飞猫云", url: "review/feimaoyun/index.html" },
          { name: "梯子云", url: "review/laddercloud/index.html" },
          { name: "飞V", url: "review/feiv/index.html" }
        ]
      },
      gb: {
        country: "英国 GB",
        ping: "参考 129–160 ms",
        title: "英国 GB · 伦敦 Telehouse 欧洲参考数据中心",
        badge: "6 家收录支持",
        desc: "欧区本地合规访问与跨国贸易常用（参考 129–160 ms），公开档案明确包含英国节点的品牌为微风、灵猫、跨界、隐形人、梯子云与浪网。",
        brands: [
          { name: "微风网络", url: "review/breezenet/index.html" },
          { name: "灵猫", url: "review/lingmao/index.html" },
          { name: "跨界", url: "review/kuajiecloud/index.html" },
          { name: "隐形人", url: "review/yinxingren/index.html" }
        ]
      },
      kr: {
        country: "韩国 KR",
        ping: "参考 33–35 ms",
        title: "韩国 KR · 首尔 LG Uplus / SK Broadband 核心节点",
        badge: "2 家收录支持",
        desc: "韩区流媒体与韩服手游直连低延迟优选（参考 33–35 ms / 最高 941 Mbps），公开档案明确列出韩国节点的品牌为飞猫云与隐形人。",
        brands: [
          { name: "飞猫云", url: "review/feimaoyun/index.html" },
          { name: "隐形人", url: "review/yinxingren/index.html" }
        ]
      },
      de: {
        country: "德国 DE",
        ping: "参考 134–160 ms",
        title: "德国 DE · 法兰克福欧洲跨国骨干参考机房",
        badge: "2 家收录支持",
        desc: "欧洲大陆合规业务与学术文献检索首选（参考 134–160 ms），公开档案明确收录德国节点的品牌为暮光网络与浪网 WaveNet。",
        brands: [
          { name: "暮光网络", url: "review/muguang/index.html" },
          { name: "浪网 WaveNet", url: "review/wavenet/index.html" }
        ]
      }
    };

    var tiles = Array.prototype.slice.call(nrc.querySelectorAll(".nrc-tile[data-region]"));
    var countryEl = document.getElementById("nrc-active-country");
    var pingEl = document.getElementById("nrc-active-ping");
    var titleEl = document.getElementById("nrc-detail-title");
    var badgeEl = document.getElementById("nrc-detail-badge");
    var descEl = document.getElementById("nrc-detail-desc");
    var brandsEl = document.getElementById("nrc-detail-brands");
    var modePill = document.getElementById("nrc-mode-pill");

    var keys = ["hk", "jp", "sg", "tw", "us", "gb", "kr", "de"];
    var idx = 0;
    var pinned = false;
    var hovered = false;

    function selectRegion(key, byUser) {
      var data = REGIONS[key];
      if (!data) return;
      idx = Math.max(0, keys.indexOf(key));
      tiles.forEach(function (t) {
        var active = t.getAttribute("data-region") === key;
        t.classList.toggle("active", active);
        t.setAttribute("aria-selected", active ? "true" : "false");
      });
      if (countryEl) countryEl.textContent = data.country;
      if (pingEl) pingEl.textContent = data.ping;
      if (titleEl) titleEl.textContent = data.title;
      if (badgeEl) badgeEl.textContent = data.badge;
      if (descEl) descEl.textContent = data.desc;
      if (brandsEl) {
        brandsEl.innerHTML =
          data.brands
            .map(function (b) {
              return '<a class="nrc-brand-chip" href="' + rootPrefix + b.url + '">' + b.name + "</a>";
            })
            .join("") +
          '<a href="' +
          rootPrefix +
          'compare/index.html" style="font-size:0.76rem;font-weight:700;margin-left:auto;">全站对比 →</a>';
      }
      if (byUser && modePill) {
        modePill.textContent = "已锁定 · " + data.country;
      }
    }

    tiles.forEach(function (t) {
      t.addEventListener("click", function () {
        pinned = true;
        selectRegion(t.getAttribute("data-region"), true);
      });
    });

    nrc.addEventListener("mouseenter", function () {
      hovered = true;
    });
    nrc.addEventListener("mouseleave", function () {
      hovered = false;
    });

    setInterval(function () {
      if (pinned || hovered) return;
      idx = (idx + 1) % keys.length;
      selectRegion(keys[idx], false);
    }, 3400);
  }

  // Generic copy handler for contact channels (Gmail / Telegram)
  document.addEventListener("click", function (e) {
    var copyBtn = e.target.closest ? e.target.closest("[data-copy-text]") : null;
    if (!copyBtn) return;
    var val = copyBtn.getAttribute("data-copy-text");
    var label = copyBtn.getAttribute("data-copy-label") || "内容";
    if (!val) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(val).catch(function () {});
    }
    showToast("已复制" + label + "：" + val);
  });

  // Contact Us Modal ([data-open-contact])
  function ensureContactModal() {
    var existing = document.getElementById("contact-modal");
    if (existing) return existing;
    var modal = document.createElement("div");
    modal.id = "contact-modal";
    modal.className = "search-backdrop";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "contact-dialog-title");
    modal.innerHTML =
      '<div class="contact-dialog">' +
        '<div class="contact-modal-head">' +
          '<div>' +
            '<h2 id="contact-dialog-title" class="contact-modal-title">联络我们 · 商务合作与资料勘误</h2>' +
            '<p class="contact-modal-sub">机场品牌收录与评测更新 · 推广商务合作 · 教程错误反馈</p>' +
          '</div>' +
          '<button id="contact-close-btn" type="button" class="btn btn-outline btn-sm">关闭</button>' +
        '</div>' +
        '<div class="contact-modal-body">' +
          '<div class="contact-channel-grid">' +
            '<div class="contact-channel-card">' +
              '<div class="contact-channel-top">' +
                '<span class="icon-badge contact-icon-gmail" aria-hidden="true"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/></svg></span>' +
                '<span class="badge badge-warn">官方邮箱</span>' +
              '</div>' +
              '<div><strong style="color:var(--text-heading);font-size:0.95rem;">Gmail 电子邮箱</strong></div>' +
              '<div class="contact-handle">xintangtang888@gmail.com</div>' +
              '<div class="contact-channel-actions">' +
                '<a class="btn btn-sm contact-btn-gmail" href="mailto:xintangtang888@gmail.com?subject=%E6%9C%BA%E5%9C%BA%E4%BA%91%E5%90%88%E4%BD%9C%E4%B8%8E%E5%92%A8%E8%AF%A2">发送 Gmail</a>' +
                '<button type="button" class="btn btn-outline btn-sm" data-copy-text="xintangtang888@gmail.com" data-copy-label="Gmail 邮箱">复制邮箱</button>' +
              '</div>' +
            '</div>' +
            '<div class="contact-channel-card">' +
              '<div class="contact-channel-top">' +
                '<span class="icon-badge contact-icon-tg" aria-hidden="true"><svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 2L11 13"/><path d="M22 2l-7 20-4-9-9-4 20-7z"/></svg></span>' +
                '<span class="badge badge-blue">即时沟通</span>' +
              '</div>' +
              '<div><strong style="color:var(--text-heading);font-size:0.95rem;">Telegram 官方号</strong></div>' +
              '<div class="contact-handle">@xintangtang</div>' +
              '<div class="contact-channel-actions">' +
                '<a class="btn btn-sm contact-btn-tg" href="https://t.me/xintangtang" target="_blank" rel="noopener noreferrer">联系 Telegram</a>' +
                '<button type="button" class="btn btn-outline btn-sm" data-copy-text="@xintangtang" data-copy-label="Telegram 账号">复制账号</button>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<p style="margin:0;font-size:0.82rem;color:var(--text-muted);line-height:1.6;">受理说明：支持品牌测速档案提交、套餐价格变动勘误与站内推广商务对接；通常于 24 小时内予以回复。本站为独立技术资讯门户，不直接代销套餐或处理第三方账户售后。</p>' +
        '</div>' +
        '<div class="contact-modal-foot">' +
          '<span>机场云编辑与商务对接团队 · jichangyun.cc</span>' +
          '<a href="' + rootPrefix + 'contact/index.html" style="font-weight:700;">查看完整联系页面 →</a>' +
        '</div>' +
      '</div>';
    document.body.appendChild(modal);

    var closeEl = modal.querySelector("#contact-close-btn");
    if (closeEl) {
      closeEl.addEventListener("click", function () {
        modal.classList.remove("open");
      });
    }
    modal.addEventListener("click", function (ev) {
      if (ev.target === modal) modal.classList.remove("open");
    });
    return modal;
  }

  document.addEventListener("click", function (e) {
    var openContact = e.target.closest ? e.target.closest("[data-open-contact]") : null;
    if (!openContact) return;
    var modal = ensureContactModal();
    modal.classList.add("open");
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      var cm = document.getElementById("contact-modal");
      if (cm) cm.classList.remove("open");
    }
  });
})();
