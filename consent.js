/* Girdhara Natural cookie preferences and consent-based analytics. */
(() => {
  "use strict";
  const KEY="girdhara_cookie_consent_v1", ID="G-M1YCXSK21G";
  const choice=()=>{try{return localStorage.getItem(KEY)}catch(_){return null}};
  const save=v=>{try{localStorage.setItem(KEY,v)}catch(_){}};
  function loadAnalytics(){
    if(window.__girdharaAnalyticsLoaded)return;
    window.__girdharaAnalyticsLoaded=true;
    window.dataLayer=window.dataLayer||[];
    window.gtag=function(){window.dataLayer.push(arguments)};
    window.gtag("consent","default",{analytics_storage:"granted"});
    window.gtag("js",new Date());
    window.gtag("config",ID,{anonymize_ip:true});
    const s=document.createElement("script");s.async=true;
    s.src="https://www.googletagmanager.com/gtag/js?id="+encodeURIComponent(ID);
    document.head.appendChild(s);
  }
  let settingsButton=null;
  function close(){const b=document.getElementById("girdhara-cookie-banner");if(b)b.remove();if(settingsButton)settingsButton.hidden=false}
  function setConsent(allowed){save(allowed?"accepted":"rejected");if(typeof window.gtag==="function")window.gtag("consent","update",{analytics_storage:allowed?"granted":"denied"});if(allowed)loadAnalytics()}
  function show(){
    close();
    if(settingsButton)settingsButton.hidden=true;
    const b=document.createElement("section");b.id="girdhara-cookie-banner";
    b.setAttribute("role","dialog");b.setAttribute("aria-label","Cookie preferences");
    b.innerHTML='<div><strong>કૂકી પસંદગી / Cookie choices</strong><p>આ વેબસાઇટ પસંદગી યાદ રાખવા local storage વાપરે છે. તમે મંજૂરી આપો ત્યારે જ Google Analytics શરૂ થશે. તમે પસંદગી પછી બદલી શકો છો.</p></div><div class="girdhara-cookie-actions"><button type="button" data-choice="yes">મંજૂરી આપો / Accept</button><button type="button" data-choice="no">ના / Reject</button></div>';
    document.body.appendChild(b);
    b.querySelector('[data-choice="yes"]').addEventListener("click",()=>{setConsent(true);close()});
    b.querySelector('[data-choice="no"]').addEventListener("click",()=>{setConsent(false);close()});
  }
  settingsButton=document.createElement("button");
  settingsButton.id="girdhara-cookie-settings";settingsButton.type="button";
  settingsButton.textContent="Cookie Settings";settingsButton.addEventListener("click",show);
  document.addEventListener("DOMContentLoaded",()=>{
    document.body.appendChild(settingsButton);
    if(choice()==="accepted")loadAnalytics();
    else if(!choice())show();
  });
})();
