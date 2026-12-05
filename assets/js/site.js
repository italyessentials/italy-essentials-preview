// Small site behaviours: "Was this helpful?" and the CMP's privacy choices link.
(function () {
  document.querySelectorAll("[data-helpful]").forEach(function (wrap) {
    var status = wrap.querySelector(".helpful-status");
    var endpoint = wrap.getAttribute("data-endpoint");
    wrap.querySelectorAll("button").forEach(function (btn) {
      btn.addEventListener("click", function () {
        wrap.querySelectorAll("button").forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
        if (endpoint && navigator.sendBeacon) {
          navigator.sendBeacon(endpoint, JSON.stringify({ page: location.pathname, helpful: btn.value }));
        }
        status.textContent = btn.value === "yes"
          ? "Thanks for the feedback."
          : "Thanks. Use Report an error to say what was wrong or missing.";
      });
    });
  });
  document.querySelectorAll("[data-privacy-choices]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var path = btn.getAttribute("data-privacy-choices").split(".");
      var fn = window;
      for (var i = 0; i < path.length && fn; i++) fn = fn[path[i]];
      if (typeof fn === "function") fn();
    });
  });
})();
