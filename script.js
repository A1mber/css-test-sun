document.addEventListener("DOMContentLoaded", function () {
  // 点击筛选按钮：切换对应弹窗，并同步按钮激活状态（图标变白）
  document.querySelectorAll(".filter-btn").forEach(function (btn) {
    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var column = btn.getAttribute("data-column");
      var dropdown = document.getElementById("dropdown-" + column);

      // 关闭其他弹窗 + 取消其他按钮的激活状态
      document.querySelectorAll(".filter-dropdown.is-open").forEach(function (d) {
        if (d !== dropdown) d.classList.remove("is-open");
      });
      document.querySelectorAll(".filter-btn.is-active").forEach(function (b) {
        if (b !== btn) b.classList.remove("is-active");
      });

      // 切换当前弹窗和按钮激活状态
      dropdown.classList.toggle("is-open");
      btn.classList.toggle("is-active");
    });
  });

  // 阻止弹窗内部点击冒泡
  document.querySelectorAll(".filter-dropdown").forEach(function (dropdown) {
    dropdown.addEventListener("click", function (e) {
      e.stopPropagation();
    });
  });

  // 点击外部：关闭所有弹窗 + 取消所有按钮激活状态
  document.addEventListener("click", function () {
    document.querySelectorAll(".filter-dropdown.is-open").forEach(function (d) {
      d.classList.remove("is-open");
    });
    document.querySelectorAll(".filter-btn.is-active").forEach(function (b) {
      b.classList.remove("is-active");
    });
  });

  // 搜索框实时过滤
  document.querySelectorAll(".search-input").forEach(function (input) {
    input.addEventListener("input", function () {
      var keyword = input.value.trim().toLowerCase();
      var items = input.closest(".filter-dropdown").querySelectorAll(".filter-item");
      items.forEach(function (item) {
        var text = item.textContent.toLowerCase();
        item.style.display = text.includes(keyword) ? "" : "none";
      });
    });
  });
});
