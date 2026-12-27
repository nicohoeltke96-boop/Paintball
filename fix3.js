// Nachbesserung: Controller am Handy sicher erkennen
(function () {
  // Als App vom Home-Bildschirm gibt iOS den Controller erst frei, wenn die Seite aktiv ist. Ein Textfeld mit Tastatur macht sie aktiv.
  var APP = navigator.standalone === true || matchMedia('(display-mode:standalone),(display-mode:fullscreen)').matches && HANDY, sig = 0, box = document.createElement('div'), tip = document.createElement('input'), dia = document.createElement('small'), pickOld = pick;
  tip.id = 'tip'; tip.type = 'text'; tip.autocomplete = 'off'; tip.setAttribute('autocorrect', 'off'); tip.setAttribute('aria-label', 'Hier tippen, damit der Controller erkannt wird'); tip.placeholder = 'Hier tippen'; box.id = 'tipbox'; box.hidden = true; box.appendChild(tip); box.appendChild(dia); $('wm').after(box);
  tip.addEventListener('input', function () { tip.value = ''; });
  function zu() { if (!box.hidden) { box.hidden = true; tip.blur(); scrollTo(0, 0); } }
  pick = function (kind) { pickOld(kind); if (APP && kind === 'pad' && scr === 'wer' && pend === 'pad') { box.hidden = false; } };
  var seen = {}, listOld = padList, claimOld = claimPads, since = 0, tick = 0, css = document.createElement('style');
  css.textContent = 'body.handy .zur{top:calc(env(safe-area-inset-top) + 8px)}@media(orientation:portrait){body.handy #s-wer h2{font-size:42px}body.handy #wm{font-size:20px;line-height:1.4;padding:0 6px}}#s-wer>*{flex-shrink:0}#tipbox{display:flex;flex-direction:column;align-items:center;gap:8px}#tip{font:700 22px/1.2 inherit;font-family:inherit;font-size:22px;width:min(300px,80vw);padding:14px;border:0;border-radius:8px;background:#F9D51C;color:#17130E;text-align:center}#tip::placeholder{color:#17130E;opacity:1}#tipbox small{font-size:15px;opacity:.75}@media(orientation:landscape){body.handy #s-wer:has(#tipbox:not([hidden])) #wl{display:none}}#neu{margin-top:12px;background:#F9D51C;color:#17130E}';
  document.head.appendChild(css);
  addEventListener('gamepadconnected', function (e) { sig++; seen[e.gamepad.index] = e.gamepad; });
  addEventListener('gamepaddisconnected', function (e) { delete seen[e.gamepad.index]; });
  padList = function () { var L = listOld(); Object.keys(seen).forEach(function (k) { if (!L[k] && seen[k].connected) L[k] = seen[k]; }); return L; };
  claimPads = function () {
    if (mode === 'lobby' && scr === 'wer' && pend === 'pad' && !linked(step)) {
      if (!since) since = Date.now(); var L = padList(), k = -1, n = 0;
      L.forEach(function (g, i) { if (g && g.connected) { n++; if (k < 0 && padIdx.indexOf(i) < 0) k = i; } });
      if (k >= 0) { lastPad[k] = { any: true, x: true, op: true, c: true, dir: 0, at: 0 }; since = 0; zu(); takePad(step, k); }
      else if (++tick % 20 === 0) {
        var s = Math.floor((Date.now() - since) / 1000), m = $('wm'); dia.textContent = 'Version 3 · App ' + (APP ? 'ja' : 'nein') + ' · Feld ' + (document.activeElement === tip ? 'an' : 'aus') + ' · aktiv ' + (document.hasFocus() ? 'ja' : 'nein') + ' · Signale ' + sig + ' · ' + s + ' s';
        if (APP && !padBlocked) { m.textContent = 'Tippe in das gelbe Feld, bis die Tastatur aufgeht. Drück dann X am Controller.'; box.hidden = false; return claimOld(); }
        m.textContent = padBlocked ? 'Dieser Browser gibt den Controller nicht frei.' : 'Drück am Controller die X-Taste. Noch kein Controller gefunden (' + s + ' s).' + (s > 7 ? ' Tippe auf „Neu laden“ und drück dann wieder X.' : '');
        if (s > 7 && !padBlocked) { var b = document.createElement('button'); b.id = 'neu'; b.textContent = 'Neu laden'; b.onclick = function () { location.reload(); }; m.appendChild(document.createElement('br')); m.appendChild(b); }
      }
    } else { since = 0; zu(); }
    claimOld();
  };
  ['touchend', 'pageshow', 'focus'].forEach(function (k) { addEventListener(k, function () { try { window.focus(); navigator.getGamepads(); } catch (e) {} }, { passive: true }); });
  document.addEventListener('visibilitychange', function () { if (!document.hidden) try { window.focus(); navigator.getGamepads(); } catch (e) {} });
})();
