/* ASTRO 사이트 안에 넣을 때 쓰는 공통 스크립트: 테마 맞추기 · 높이 알리기 · 파일 저장 */
(function () {
  var qs = new URLSearchParams(location.search), root = document.documentElement;
  function setTheme(t) { t = t || "white"; root.setAttribute("data-astro", t); root.setAttribute("data-theme", t === "white" ? "light" : "dark"); }
  setTheme(qs.get("theme"));
  var inFrame = window.parent !== window;
  if (inFrame || qs.get("embed") === "1") root.classList.add("embed");
  if (qs.get("vh")) root.style.setProperty("--pvh", qs.get("vh") + "px");
  window.addEventListener("message", function (e) {
    var d = e.data || {};
    if (d.type === "astro-theme") setTheme(d.theme);
    if (d.type === "astro-vh" && d.vh) root.style.setProperty("--pvh", d.vh + "px");
  });
  var last = 0;
  function report() {
    if (!inFrame) return;
    var h = Math.ceil(Math.max(document.body ? document.body.scrollHeight : 0, root.scrollHeight));
    if (Math.abs(h - last) > 2) { last = h; parent.postMessage({ type: "astro-r3d-h", h: h }, "*"); }
  }
  window.astroReport = report;
  window.addEventListener("load", report);
  document.addEventListener("DOMContentLoaded", function () {
    report();
    if (window.ResizeObserver) { var ro = new ResizeObserver(report); ro.observe(document.body); }
    else setInterval(report, 700);
  });
  // 파일 저장 (Claude 화면용 downloads API 를 브라우저 다운로드로 대신함)
  function save(o) {
    var blob = o.data instanceof Blob ? o.data : new Blob([o.data], { type: "application/octet-stream" });
    var a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = o.filename || "download";
    document.body.appendChild(a); a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 2000);
  }
  if (!window.claude) window.claude = { use: function (n) { return Promise.resolve(n === "downloads" ? { save: function (o) { save(o); return Promise.resolve(); } } : null); } };
  window.astroSave = save;
})();
