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
  function close(){const b=document.getElementById("girdhara-cookie-banner");if(b)b.remove()}
  function show(){
    close();
    const b=document.createElement("section");b.id="girdhara-cookie-banner";
    b.setAttribute("role","dialog");b.setAttribute("aria-label","Cookie preferences");
    b.innerHTML='<div><strong>કૂકી પસંદગી / Cookie choices</strong><p>આ વેબસાઇટ પસંદગી યાદ રાખવા local storage વાપરે છે. તમે મંજૂરી આપો ત્યારે જ Google Analytics શરૂ થશે. તમે પસંદગી પછી બદલી શકો છો.</p></div><div class="girdhara-cookie-actions"><button type="button" data-choice="yes">મંજૂરી આપો / Accept</button><button type="button" data-choice="no">ના / Reject</button></div>';
    document.body.appendChild(b);
    b.querySelector('[data-choice="yes"]').addEventListener("click",()=>{save("accepted");loadAnalytics();close()});
    b.querySelector('[data-choice="no"]').addEventListener("click",()=>{save("rejected");close()});
  }
  const settings=document.createElement("button");
  settings.id="girdhara-cookie-settings";settings.type="button";
  settings.textContent="Cookie Settings";settings.addEventListener("click",show);
  document.addEventListener("DOMContentLoaded",()=>{
    document.body.appendChild(settings);
    if(choice()==="accepted")loadAnalytics();
    else if(!choice())show();
  });
})();
