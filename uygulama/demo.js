/* Portfolyodaki uygulama demolarının ortak kodu.
   Tek başına açılınca verinin uydurma olduğunu söyler. Sayfanın içindeyken dıştaki sayfanın yerinden oynamasını ve
   kendi oynayan tanıtımın (vitrin.js, tanitimda) tarayıcının Geri geçmişini doldurmasını önler. */
(() => {
  const tr = new URLSearchParams(location.search).get('dil') === 'tr';
  document.documentElement.classList.toggle('gomulu', window.top !== window);
  if (window.top !== window) {
    // focus() ve scrollIntoView() normalde dıştaki sayfayı da kaydırır. Burada yalnız uygulamanın kendi içini kaydırırlar.
    const odakla = HTMLElement.prototype.focus;
    const yol = (r, ust, alt, hiza) => (hiza === 'start' ? r.top - ust : hiza === 'end' ? r.bottom - alt : hiza === 'center' ? (r.top + r.bottom - ust - alt) / 2
      : r.top < ust ? r.top - ust : r.bottom > alt ? Math.min(r.bottom - alt, r.top - ust) : 0);
    const kaydir = (e, hiza, davranis) => {
      const s = getComputedStyle(e), pay = parseFloat(s.scrollMarginTop) || 0; let giden = 0, k = e, sabit = s.position === 'fixed';
      const yer = () => { const r = e.getBoundingClientRect(); return { top: r.top - pay - giden, bottom: r.bottom - giden }; };
      const it = (kutu, d) => { if (Math.abs(d) < 1) return; const once = kutu.scrollTop; kutu.scrollBy({ top: d, behavior: davranis }); if (davranis === 'smooth') giden += Math.max(-once, Math.min(d, kutu.scrollHeight - kutu.clientHeight - once)); };
      while (!sabit && (k = k.parentElement) && k !== document.body && k !== document.documentElement) {
        const c = getComputedStyle(k);
        if (k.scrollHeight > k.clientHeight + 1 && /auto|scroll/.test(c.overflowY)) { const b = k.getBoundingClientRect(); it(k, yol(yer(), b.top - giden + (parseFloat(c.scrollPaddingTop) || 0), b.bottom - giden, hiza)); }
        sabit = c.position === 'fixed';
      }
      if (!sabit) it(document.scrollingElement, yol(yer(), parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0, innerHeight, hiza));
    };
    HTMLElement.prototype.focus = function (o) { odakla.call(this, { ...o, preventScroll: true }); if (!o?.preventScroll) kaydir(this, 'nearest'); };
    Element.prototype.scrollIntoView = function (o) { kaydir(this, (typeof o === 'object' ? o?.block : o === false ? 'end' : null) || 'start', o?.behavior); };
    const ekle = history.pushState;
    history.pushState = function (...a) { return (window.tanitimda ? history.replaceState : ekle).apply(history, a); };
    window.navigation?.addEventListener('navigate', e => {
      if (window.tanitimda && e.hashChange && e.navigationType === 'push' && e.cancelable) { e.preventDefault(); location.replace(e.destination.url); }
    });
    return;
  }
  addEventListener('DOMContentLoaded', () => {
    const a = document.createElement('a');
    a.id = 'demo-notu';
    a.href = tr ? '../../' : '../../en/';
    a.textContent = tr ? 'Demo: bütün veriler uydurma. Portfolyoya dön' : 'Demo: all data is made up. Back to the portfolio';
    a.style.cssText = 'position:fixed;left:50%;bottom:14px;transform:translateX(-50%);z-index:2147483000;padding:10px 18px;border-radius:99px;background:#0d3a43;color:#fff;border:1.5px solid #9fe3d6;font:600 14px/1.3 system-ui,sans-serif;text-decoration:none;box-shadow:0 10px 26px -10px rgba(0,0,0,.6);white-space:nowrap;max-width:94vw';
    document.body.append(a);
  });
})();
