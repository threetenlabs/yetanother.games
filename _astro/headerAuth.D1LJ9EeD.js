import{s as v,c as H,e as n,h as r,l as S,j as $,u as E,q as k,m as _,n as A,t as I}from"./i18n.CQabuhGa.js";const b="ttl_signed_in_hint_v1";function g(e){if(!(typeof document>"u")){e?document.documentElement.dataset.ttlSignedIn="1":delete document.documentElement.dataset.ttlSignedIn;try{e?localStorage.setItem(b,"1"):localStorage.removeItem(b)}catch{}}}let i=!1,y=!1;function B(){if(y||typeof document>"u")return;y=!0;const e=()=>{if(!i)return;i=!1;const t=document.getElementById("ttl-header-auth");t?.querySelector(".ttl-acct-menu")?.setAttribute("hidden",""),t?.querySelector("#ttlHdrProfileBtn")?.setAttribute("aria-expanded","false")};document.addEventListener("click",t=>{t.target?.closest?.("#ttl-header-auth")||e()}),document.addEventListener("keydown",t=>{t.key==="Escape"&&e()})}function L(e){if(typeof document>"u")return;const t=document.getElementById("ttl-header-auth");if(t)if(e.user){g(!0),B();const o=e.user.photoUrl?`<img class="ttl-hdr-avatar" src="${e.user.photoUrl}" alt="" width="24" height="24" referrerpolicy="no-referrer" />`:`<span class="ttl-hdr-initial" aria-hidden="true">${n(Array.from(e.user.name.trim())[0]?.toUpperCase()??"?")}</span>`,a=e.user.nameIsGenerated?`<span class="ttl-hdr-edit-pill">${n(r("edit"))}</span>`:"",s=S($(),"/stats/");t.innerHTML=`
      <span class="ttl-hdr-pill">
        <button type="button" class="ttl-hdr-profile-btn" id="ttlHdrProfileBtn" aria-label="${n(e.user.name)}" aria-haspopup="menu" aria-expanded="${i?"true":"false"}">
          ${o}
          <span class="ttl-hdr-name">${n(e.user.name)}</span>
          ${a}
          <svg class="ttl-acct-chev" viewBox="0 0 20 20" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="5 7.5 10 12.5 15 7.5"/></svg>
        </button>
        <div class="ttl-acct-menu" role="menu" ${i?"":"hidden"}>
          <a class="ttl-acct-item" role="menuitem" href="${s}">${n(r("nav_stats"))}</a>
          ${e.onOpenProfile?`<button type="button" class="ttl-acct-item" role="menuitem" id="ttlHdrEditProfile">${n(r("profile_title"))}</button>`:""}
          <button type="button" class="ttl-acct-item" role="menuitem" id="ttlHdrSignOutBtn">${n(r("sign_out"))}</button>
        </div>
      </span>
    `;const d=t.querySelector(".ttl-acct-menu"),f=t.querySelector("#ttlHdrProfileBtn");f?.addEventListener("click",()=>{i=!i,d?.toggleAttribute("hidden",!i),f.setAttribute("aria-expanded",i?"true":"false")});const m=()=>{i=!1,d?.setAttribute("hidden",""),f?.setAttribute("aria-expanded","false")};t.querySelector("#ttlHdrEditProfile")?.addEventListener("click",()=>{m(),e.onOpenProfile?.()}),t.querySelector("#ttlHdrSignOutBtn")?.addEventListener("click",()=>{m(),e.onSignOut()})}else i=!1,e.authResolved!==!1&&g(!1),t.innerHTML=`
      <button type="button" class="ttl-hdr-signin" id="ttlHdrSignInBtn">${n(r("sign_in"))}</button>
    `,t.querySelector("#ttlHdrSignInBtn")?.addEventListener("click",e.onSignIn)}function M(){if(typeof document>"u")return;let e=null,t=!1,o=!1,a=!1,s=null,d=null;function f(){return d||(d=document.createElement("div"),document.body.appendChild(d)),d}async function m(l){if(!a){a=!0,s=null,c();try{l==="apple"?await _():await A(),o=!1,I("sign_in_completed",{game_id:"hub",provider:l})}catch(u){const h=u instanceof Error?u.message:"Sign-in cancelled";h.includes("popup-closed-by-user")||(s=h)}finally{a=!1,c()}}}function c(){const l=f();if(!o){l.innerHTML="";return}l.innerHTML=`
      <div class="ttl-confirm-backdrop" id="homeAuthBackdrop" role="dialog" aria-modal="true" aria-label="${n(r("sign_in"))}">
        <div class="ttl-confirm-card">
          <h2>${n(r("sign_in"))}</h2>
          <p>${n(r("home_signin_body"))}</p>
          ${s?`<div style="color:#b91c1c;font-size:0.8rem;margin:-8px 0 12px;">${n(s)}</div>`:""}
          <div class="ttl-confirm-actions">
            <button type="button" class="ttl-confirm-btn primary" id="btnHomeApple" ${a?"disabled":""}>${n(r("sign_in_apple"))}</button>
            <button type="button" class="ttl-confirm-btn secondary" id="btnHomeGoogle" ${a?"disabled":""}>${n(r("sign_in_google"))}</button>
            <button type="button" class="ttl-confirm-btn secondary" id="btnHomeCloseAuth" style="border-color:transparent;background:transparent;color:var(--muted);">${n(r("cancel"))}</button>
          </div>
        </div>
      </div>
    `,l.querySelector("#btnHomeApple")?.addEventListener("click",()=>m("apple")),l.querySelector("#btnHomeGoogle")?.addEventListener("click",()=>m("google")),l.querySelector("#btnHomeCloseAuth")?.addEventListener("click",()=>{o=!1,c()}),l.querySelector("#homeAuthBackdrop")?.addEventListener("click",u=>{u.target.id==="homeAuthBackdrop"&&(o=!1,c())})}function p(){L({user:e?{name:e.name,photoUrl:e.photoUrl,nameIsGenerated:e.nameIsGenerated}:null,authResolved:t,onSignIn:()=>{s=null,o=!0,c()},onSignOut:async()=>{await E()}})}v((l,u)=>{e=l,t=u,k(l?.uid??null,{provider:l?.provider}),p()}),H(()=>{p(),o&&c()}),p()}export{M as m,L as r};
