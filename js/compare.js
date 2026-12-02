(function () {
  var data = window.JICHANGYUN_DATA;
  if (!data) return;

  var rootPrefix = document.body.getAttribute("data-root") || "";
  var selectEl = document.getElementById("compare-add-select");
  var addBtn = document.getElementById("compare-add-btn");
  var resetBtn = document.getElementById("compare-reset-btn");
  var chipsEl = document.getElementById("compare-chips");
  var tableWrap = document.getElementById("compare-table-wrap");
  var emptyEl = document.getElementById("compare-empty");

  if (!selectEl || !chipsEl || !tableWrap) return;

  var defaultIds = ["breezenet", "yinxingren", "feiv"];
  var selectedIds = defaultIds.slice();

  data.airports.forEach(function (a) {
    var opt = document.createElement("option");
    opt.value = a.id;
    opt.textContent = a.name + "（" + a.startingPriceLabel + "）";
    selectEl.appendChild(opt);
  });

  function render() {
    chipsEl.innerHTML = selectedIds
      .map(function (id) {
        var airport = data.airports.find(function (a) { return a.id === id; });
        if (!airport) return "";
        return (
          '<span class="chip">' +
          airport.name +
          ' <button type="button" data-remove-id="' +
          airport.id +
          '" aria-label="移除 ' +
          airport.name +
          '">×</button></span>'
        );
      })
      .join("");

    chipsEl.querySelectorAll("[data-remove-id]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var rid = btn.getAttribute("data-remove-id");
        selectedIds = selectedIds.filter(function (item) { return item !== rid; });
        render();
      });
    });

    if (selectedIds.length < 2) {
      tableWrap.style.display = "none";
      if (emptyEl) {
        emptyEl.style.display = "block";
        emptyEl.innerHTML =
          selectedIds.length === 0
            ? "<strong>尚未选择任何机场品牌：</strong>请在上方下拉菜单中选择 2 至 4 家机场加入横向对比。"
            : "<strong>已选择 1 家机场：</strong>请再添加至少 1 家机场（最多支持 4 家）即可生成完整横向对比表。";
      }
      return;
    }

    if (emptyEl) emptyEl.style.display = "none";
    tableWrap.style.display = "block";

    var chosen = selectedIds
      .map(function (id) {
        return data.airports.find(function (a) { return a.id === id; });
      })
      .filter(Boolean);

    var rows = [
      { label: "计费周期", fn: function (a) { return a.billingType; } },
      { label: "起步价格", fn: function (a) { return a.startingPriceLabel; } },
      { label: "套餐流量", fn: function (a) { return a.trafficLabel; } },
      { label: "每 GB 成本估算", fn: function (a) { return a.unitCostLabel; } },
      { label: "线路架构", fn: function (a) { return a.lineArchitecture; } },
      { label: "节点地区", fn: function (a) { return a.regions.join("、"); } },
      { label: "支持协议", fn: function (a) { return a.protocols.join("、"); } },
      { label: "设备限制", fn: function (a) { return a.deviceLimit; } },
      { label: "AI 工具支持", fn: function (a) { return a.aiSupport; } },
      { label: "流媒体支持", fn: function (a) { return a.streamingSupport; } },
      { label: "优惠码", fn: function (a) { return a.couponCode ? "<code>" + a.couponCode + "</code>" : "暂无"; } },
      { label: "主要优点", fn: function (a) { return "<ul>" + a.advantages.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>"; } },
      { label: "注意事项与缺点", fn: function (a) { return "<ul>" + a.disadvantages.map(function (x) { return "<li>" + x + "</li>"; }).join("") + "</ul>"; } },
      { label: "核验状态", fn: function (a) { return "参考源公开参数整理（核验于 " + a.lastVerified + "，未进行实测）"; } },
      {
        label: "官网与站内详情",
        fn: function (a) {
          return (
            '<a class="btn btn-primary btn-sm" href="' + a.affiliateUrl + '" target="_blank" rel="sponsored noopener noreferrer">直达官网</a><br />' +
            '<a href="' + rootPrefix + "airport/" + a.slug + '/index.html">参数档案</a> · ' +
            '<a href="' + rootPrefix + "review/" + a.slug + '/index.html">独立评测</a>'
          );
        }
      }
    ];

    var headHtml =
      "<thead><tr><th>比较维度</th>" +
      chosen.map(function (a) { return "<th>" + a.name + "</th>"; }).join("") +
      "</tr></thead>";

    var bodyHtml =
      "<tbody>" +
      rows
        .map(function (r) {
          return (
            "<tr><td><strong>" +
            r.label +
            "</strong></td>" +
            chosen.map(function (a) { return "<td>" + r.fn(a) + "</td>"; }).join("") +
            "</tr>"
          );
        })
        .join("") +
      "</tbody>";

    tableWrap.innerHTML = "<table>" + headHtml + bodyHtml + "</table>";
  }

  if (addBtn) {
    addBtn.addEventListener("click", function () {
      var val = selectEl.value;
      if (!val) return;
      if (selectedIds.indexOf(val) !== -1) {
        alert("该机场已在当前对比列表中。");
        return;
      }
      if (selectedIds.length >= 4) {
        alert("最多同时比较 4 家机场，请先移除一个品牌再添加。");
        return;
      }
      selectedIds.push(val);
      render();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", function () {
      selectedIds = defaultIds.slice();
      render();
    });
  }

  render();
})();
