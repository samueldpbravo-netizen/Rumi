(function () {
  var b = document.querySelector(".demo-bar"); if (!b) return;
  try { if (sessionStorage.getItem("rumi-demo-x")) b.hidden = true; } catch (e) {}
  b.querySelector("[data-demo-x]").addEventListener("click", function () {
    b.hidden = true;
    try { sessionStorage.setItem("rumi-demo-x", "1"); } catch (e) {}
  });
})();
["gesturestart", "gesturechange"].forEach(function (n) { document.addEventListener(n, function (e) { e.preventDefault(); }, { passive: false }); });
