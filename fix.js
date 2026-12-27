// Nachbesserung: Controller am Handy sicher erkennen
(function () {
  var seen = {}, listOld = padList, claimOld = claimPads, since = 0, tick = 0, css = document.createElement('style');
  css.textContent = 'body.handy .zur{top:calc(env(safe-area-inset-top) + 8px)}@media(orientation:portrait){body.handy #s-wer h2{font-size:42px}body.handy #wm{font-size:20px;line-height:1.4;padding:0 6px}}#neu{margin-top:12px;background:#F9D51C;color:#17130E}';
  document.head.appendChild(css);
  addEventListener('gamepadconnected', function (e) { seen[e.gamepad.index] = e.gamepad; });
  addEventListener('gamepaddisconnected', function (e) { delete seen[e.gamepad.index]; });
  padList = function () { var L = listOld(); Object.keys(seen).forEach(function (k) { if (!L[k] && seen[k].connected) L[k] = seen[k]; }); return L; };
  claimPads = function () {
    if (mode === 'lobby' && scr === 'wer' && pend === 'pad' && !linked(step)) {
      if (!since) since = Date.now(); var L = padList(), k = -1, n = 0;
      L.forEach(function (g, i) { if (g && g.connected) { n++; if (k < 0 && padIdx.indexOf(i) < 0) k = i; } });
      if (k >= 0) { lastPad[k] = { any: true, x: true, op: true, c: true, dir: 0, at: 0 }; since = 0; takePad(step, k); }
      else if (++tick % 20 === 0) {
        var s = Math.floor((Date.now() - since) / 1000), m = $('wm');
        m.textContent = padBlocked ? 'Dieser Browser gibt den Controller nicht frei.' : 'Drück am Controller die X-Taste. Noch kein Controller gefunden (' + s + ' s).' + (s > 7 ? ' Tippe auf „Neu laden“ und drück dann wieder X.' : '');
        if (s > 7 && !padBlocked) { var b = document.createElement('button'); b.id = 'neu'; b.textContent = 'Neu laden'; b.onclick = function () { location.reload(); }; m.appendChild(document.createElement('br')); m.appendChild(b); }
      }
    } else since = 0;
    claimOld();
  };
  ['touchend', 'pageshow', 'focus'].forEach(function (k) { addEventListener(k, function () { try { window.focus(); navigator.getGamepads(); } catch (e) {} }, { passive: true }); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) try { window.focus(); navigator.getGamepads(); } catch (e) {} });
})();
