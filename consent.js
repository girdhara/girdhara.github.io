/* Girdhara Natural cookie preferences and consent-based analytics. */
(() => {
  "use strict";
  const KEY = "girdhara_cookie_consent_v1";
  const ID = "G-M1YCXSK21G";
  const choice = () => { try { return localStorage.getItem(KEY); } catch (_) { return null; } };
  const save = (value) => { try { localStorage.setItem(KEY, value); } catch (_) {} };
  let settingsButton = null;

  function loadAnalytics() {
    if (window.__girdharaAnalyticsLoaded) return;
    window.__girdharaAnalyticsLoaded = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function(){ window.dataLayer.push(arguments); };
    window.gtag("consent", "default", { analytics_storage: "granted" });
    window.gtag("js", new Date());
    window.gtag("config", ID, { anonymize_ip: true });
    const script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(ID);
    document.head.appendChild(script);
  }

  function closeBanner() {
    const banner = document.getElementById("girdhara-cookie-banner");
    if (banner) banner.remove();
    if (settingsButton) settingsButton.hidden = false;
  }

  function setConsent(allowed) {
    save(allowed ? "accepted" : "rejected");
    if (typeof window.gtag === "function") {
      window.gtag("consent", "update", { analytics_storage: allowed ? "granted" : "denied" });
    }
    if (allowed) loadAnalytics();
  }

  function showBanner() {
    closeBanner();
    if (settingsButton) settingsButton.hidden = true;
    const banner = document.createElement("section");
    banner.id = "girdhara-cookie-banner";
    banner.setAttribute("role", "dialog");
    banner.setAttribute("aria-label", "Cookie preferences");
    banner.innerHTML = '<div><strong>કૂકી પસંદગી / Cookie choices</strong><p>આ વેબસાઇટ પસંદગી યાદ રાખવા local storage વાપરે છે. તમે મંજૂરી આપો ત્યારે જ Google Analytics શરૂ થશે. તમે પસંદગી પછી બદલી શકો છો.</p></div><div class="girdhara-cookie-actions"><button type="button" data-choice="yes">મંજૂરી આપો / Accept</button><button type="button" data-choice="no">ના / Reject</button></div>';
    document.body.appendChild(banner);
    banner.querySelector('[data-choice="yes"]').addEventListener("click", () => { setConsent(true); closeBanner(); });
    banner.querySelector('[data-choice="no"]').addEventListener("click", () => { setConsent(false); closeBanner(); });
  }

  settingsButton = document.createElement("button");
  settingsButton.id = "girdhara-cookie-settings";
  settingsButton.type = "button";
  settingsButton.textContent = "Cookie Settings";
  settingsButton.addEventListener("click", showBanner);

  document.addEventListener("DOMContentLoaded", () => {
    const css = "#girdhara-cookie-banner{position:fixed;z-index:10000;left:16px;right:16px;bottom:16px;max-width:760px;margin:auto;display:flex;align-items:center;gap:18px;justify-content:space-between;padding:18px 20px;background:#fff;color:#20352b;border:1px solid #d7ded6;border-radius:14px;box-shadow:0 8px 35px #102f2340;font:14px/1.55 sans-serif}#girdhara-cookie-banner p{margin:5px 0 0;color:#46564c}.girdhara-cookie-actions{display:flex;gap:8px;flex-wrap:wrap;flex-shrink:0}.girdhara-cookie-actions button,#girdhara-cookie-settings{border:1px solid #174b36;border-radius:7px;padding:9px 12px;background:#174b36;color:#fff;font:600 13px sans-serif;cursor:pointer}.girdhara-cookie-actions button:last-child{background:#fff;color:#174b36}#girdhara-cookie-settings[hidden]{display:none}#girdhara-cookie-settings{position:fixed;z-index:9998;right:12px;bottom:12px;font-size:11px;padding:7px 10px;opacity:.9}#girdhara-cookie-banner button:focus-visible,#girdhara-cookie-settings:focus-visible{outline:3px solid #d5a34f;outline-offset:3px}@media(max-width:620px){#girdhara-cookie-banner{left:10px;right:10px;bottom:10px;display:block;padding:14px}.girdhara-cookie-actions{margin-top:12px}.girdhara-cookie-actions button{flex:1}#girdhara-cookie-settings{right:8px;bottom:8px}}";
    const style = document.createElement("style");
    style.textContent = css;
    document.head.appendChild(style);
    document.body.appendChild(settingsButton);
    if (choice() === "accepted") loadAnalytics();
    else if (!choice()) showBanner();
  });
})();
