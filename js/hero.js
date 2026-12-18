/* Lorong toko data: bintang dan gerak berlapis saat digulir (dari versi lama) */
(function () {
  var track = document.getElementById("home");
  var main = document.getElementById("hero-main");
  var cue = document.getElementById("hero-scroll-cue");
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var layers = {};
  Array.prototype.forEach.call(document.querySelectorAll("[data-hs]"), function (node) {
    layers[node.getAttribute("data-hs")] = node;
  });
  if (!track) return;

  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function easeOut(t) { return 1 - Math.pow(1 - clamp01(t), 3); }

  /* bintang acak dengan seed tetap supaya posisinya selalu sama */
  (function makeStars() {
    var box = layers.stars;
    if (!box) return;
    var seed = 7;
    function rnd() { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }
    var frag = document.createDocumentFragment();
    var total = window.innerWidth < 700 ? 70 : 130;
    for (var i = 0; i < total; i++) {
      var star = document.createElement("i");
      var size = rnd() < 0.12 ? 2.2 : rnd() < 0.5 ? 1.5 : 1;
      star.style.cssText = "left:" + (rnd() * 100).toFixed(2) + "%;top:" + (rnd() * 78).toFixed(2) + "%;width:" + size + "px;height:" + size + "px;" +
        "--d:" + (3 + rnd() * 4).toFixed(1) + "s;--dl:" + (-rnd() * 6).toFixed(1) + "s;--o:" + (0.5 + rnd() * 0.5).toFixed(2);
      frag.appendChild(star);
    }
    box.appendChild(frag);
  })();

  function put(node, y, scale, opacity) {
    if (!node) return;
    node.style.transform = "translate3d(0," + y.toFixed(1) + "px,0) scale(" + scale.toFixed(4) + ")";
    if (opacity !== undefined) node.style.opacity = opacity.toFixed(3);
  }

  var smooth = window.scrollY;
  function frame() {
    var target = window.scrollY;
    smooth += (target - smooth) * 0.14;
    if (Math.abs(target - smooth) < 0.15) smooth = target;
    var viewport = window.innerHeight || 1;
    var trackHeight = Math.max(1, track.offsetHeight - viewport);
    var heroP = clamp01((smooth - track.offsetTop) / trackHeight);
    var p = reduce ? 0 : heroP;

    put(layers.glow, p * 20, 1 + p * 0.03);
    put(layers.moon, p * 60, 1);
    put(layers.stars, p * 38, 1 + p * 0.03);
    put(layers.castle, p * 10, 1 + p * 0.35);
    put(layers.mist1, p * 30, 1 + p * 0.2, 0.9 + p * 0.1);
    put(layers.ground, 0, 1 + p * 1.0);
    put(layers.wfar, 0, 1 + p * 0.7);
    put(layers.wmid, 0, 1 + p * 1.3);
    put(layers.mist2, p * 40, 1 + p * 0.3);
    put(layers.wnear, 0, 1 + p * 2.2, 1 - clamp01((p - 0.55) / 0.4));
    if (layers.castle) layers.castle.style.setProperty("--lit", (0.5 + easeOut(p) * 0.5).toFixed(3));

    if (main && !reduce) {
      var fade = heroP > 0.45 ? 1 - clamp01((heroP - 0.45) / 0.35) : 1;
      main.style.transform = "translate3d(0," + (-heroP * 90).toFixed(1) + "px,0) scale(" + (1 + heroP * 0.05).toFixed(3) + ")";
      main.style.opacity = fade.toFixed(3);
      main.style.pointerEvents = fade < 0.2 ? "none" : "";
    }
    if (cue) cue.style.opacity = heroP > 0.06 ? "0" : "1";
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
