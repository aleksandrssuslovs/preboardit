/* Preboardit cookie consent + Google Analytics (loads only after "Accept") */
(function () {
  var GA_ID = "G-ZZCB35PLKW", KEY = "pb_consent";
  function get() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function set(v) { try { localStorage.setItem(KEY, v); } catch (e) {} }
  function loadGA() {
    if (window.__pbGA) return; window.__pbGA = 1;
    var s = document.createElement("script"); s.async = true;
    s.src = "https://www.googletagmanager.com/gtag/js?id=" + GA_ID; document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag("js", new Date()); gtag("config", GA_ID, { anonymize_ip: true });
  }
  function banner() {
    var b = document.createElement("div");
    b.id = "pb-consent";
    b.setAttribute("role", "dialog"); b.setAttribute("aria-label", "Cookie consent");
    b.style.cssText = "position:fixed;left:16px;right:16px;bottom:16px;z-index:9999;max-width:560px;margin:0 auto;" +
      "background:#0B1220;color:#e2e8f0;border:1px solid rgba(255,255,255,.12);border-radius:14px;padding:16px 18px;" +
      "font:14px/1.5 'DM Sans',system-ui,sans-serif;box-shadow:0 12px 40px rgba(0,0,0,.35)";
    b.innerHTML = 'We use analytics cookies to understand how the site is used. No ads, no tracking across sites. ' +
      '<a href="/privacy/" style="color:#93c5fd">Privacy policy</a>' +
      '<div style="display:flex;gap:10px;margin-top:12px;flex-wrap:wrap">' +
      '<button id="pb-acc" style="background:#2563eb;color:#fff;border:0;border-radius:9px;padding:9px 16px;font-weight:600;cursor:pointer">Accept</button>' +
      '<button id="pb-rej" style="background:transparent;color:#e2e8f0;border:1px solid rgba(255,255,255,.25);border-radius:9px;padding:9px 16px;font-weight:600;cursor:pointer">Decline</button></div>';
    document.body.appendChild(b);
    document.getElementById("pb-acc").onclick = function () { set("yes"); b.remove(); loadGA(); };
    document.getElementById("pb-rej").onclick = function () { set("no"); b.remove(); };
  }
  window.pbCookieSettings = function () { set(""); var o = document.getElementById("pb-consent"); if (!o) banner(); };
  var c = get();
  if (c === "yes") loadGA();
  else if (c !== "no") {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", banner); else banner();
  }
})();

/* mobile menu: close after a tap on a link or outside */
document.addEventListener("click",function(e){document.querySelectorAll("details.mm[open]").forEach(function(d){if(!d.contains(e.target)||e.target.closest(".mp a"))d.open=false})});
