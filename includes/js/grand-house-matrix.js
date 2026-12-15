(function () {
  if (window.__ghMatrixStarted) return;
  window.__ghMatrixStarted = true;
  var canvas = document.createElement('canvas');
  canvas.id = 'gh-matrix-rain';
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;z-index:0;pointer-events:none;opacity:.24;';
  function mount() {
    if (!document.body || document.getElementById('gh-matrix-rain')) return;
    document.body.insertBefore(canvas, document.body.firstChild);
    Array.prototype.forEach.call(document.body.children, function (el) {
      if (el !== canvas) {
        if (!el.style.position) el.style.position = 'relative';
        if (!el.style.zIndex) el.style.zIndex = '1';
      }
    });
    start();
  }
  var ctx = canvas.getContext && canvas.getContext('2d');
  if (!ctx) return;
  var fontSize = 14, columns = 0, drops = [];
  var chars = '01アイウエオカキクケコサシスセソタチツテトナニヌネノ{}[]<>/\\';
  function resize() {
    var dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    columns = Math.ceil(window.innerWidth / fontSize);
    drops = Array.from({length: columns}, function () { return Math.random() * -80; });
  }
  function draw() {
    ctx.fillStyle = 'rgba(0,0,0,0.075)';
    ctx.fillRect(0, 0, window.innerWidth, window.innerHeight);
    ctx.font = fontSize + 'px monospace';
    for (var i = 0; i < drops.length; i++) {
      var ch = chars.charAt(Math.floor(Math.random() * chars.length));
      ctx.fillStyle = Math.random() > .965 ? 'rgba(190,250,255,.9)' : 'rgba(35,190,235,.58)';
      ctx.fillText(ch, i * fontSize, drops[i] * fontSize);
      if (drops[i] * fontSize > window.innerHeight && Math.random() > .978) drops[i] = 0;
      drops[i] += .32 + Math.random() * .32;
    }
    window.requestAnimationFrame(draw);
  }
  function start() { resize(); window.addEventListener('resize', resize); draw(); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mount);
  else mount();
})();
