import{s as g,c as y,e as n,h as l,u as v,l as H,j as S,q as _,m as I,n as $,t as E}from"./i18n.Bd531c0h.js";const p="ttl_signed_in_hint_v1";function h(t){if(!(typeof document>"u")){t?document.documentElement.dataset.ttlSignedIn="1":delete document.documentElement.dataset.ttlSignedIn;try{t?localStorage.setItem(p,"1"):localStorage.removeItem(p)}catch{}}}function k(t){if(typeof document>"u")return;const o=document.getElementById("ttl-header-auth");if(o)if(t.user){h(!0);const i=t.user.photoUrl?`<img class="ttl-hdr-avatar" src="${t.user.photoUrl}" alt="" width="24" height="24" referrerpolicy="no-referrer" />`:"",r=t.user.nameIsGenerated?`<span class="ttl-hdr-edit-pill">${n(l("edit"))}</span>`:'<span class="ttl-hdr-edit-icon" aria-hidden="true">✎</span>';o.innerHTML=`
      <span class="ttl-hdr-pill">
        <button type="button" class="ttl-hdr-profile-btn" id="ttlHdrProfileBtn" title="${n(l("profile_title"))}">
          ${i}
          <span class="ttl-hdr-name">${n(t.user.name)}</span>
          ${r}
        </button>
        <button type="button" class="ttl-hdr-signout" id="ttlHdrSignOutBtn">${n(l("sign_out"))}</button>
      </span>
    `,o.querySelector("#ttlHdrProfileBtn")?.addEventListener("click",t.onOpenProfile),o.querySelector("#ttlHdrSignOutBtn")?.addEventListener("click",t.onSignOut)}else t.authResolved!==!1&&h(!1),o.innerHTML=`
      <button type="button" class="ttl-hdr-signin" id="ttlHdrSignInBtn">${n(l("sign_in"))}</button>
    `,o.querySelector("#ttlHdrSignInBtn")?.addEventListener("click",t.onSignIn)}function A(){if(typeof document>"u")return;let t=null,o=!1,i=!1,r=!1,d=null,c=null;function b(){return c||(c=document.createElement("div"),document.body.appendChild(c)),c}async function f(e){if(!r){r=!0,d=null,a();try{e==="apple"?await I():await $(),i=!1,E("sign_in_completed",{game_id:"hub",provider:e})}catch(s){const m=s instanceof Error?s.message:"Sign-in cancelled";m.includes("popup-closed-by-user")||(d=m)}finally{r=!1,a()}}}function a(){const e=b();if(!i){e.innerHTML="";return}e.innerHTML=`
      <div class="ttl-confirm-backdrop" id="homeAuthBackdrop" role="dialog" aria-modal="true" aria-label="${n(l("sign_in"))}">
        <div class="ttl-confirm-card">
          <h2>${n(l("sign_in"))}</h2>
          <p>${n(l("home_signin_body"))}</p>
          ${d?`<div style="color:#b91c1c;font-size:0.8rem;margin:-8px 0 12px;">${n(d)}</div>`:""}
          <div class="ttl-confirm-actions">
            <button type="button" class="ttl-confirm-btn primary" id="btnHomeApple" ${r?"disabled":""}>${n(l("sign_in_apple"))}</button>
            <button type="button" class="ttl-confirm-btn secondary" id="btnHomeGoogle" ${r?"disabled":""}>${n(l("sign_in_google"))}</button>
            <button type="button" class="ttl-confirm-btn secondary" id="btnHomeCloseAuth" style="border-color:transparent;background:transparent;color:var(--muted);">${n(l("cancel"))}</button>
          </div>
        </div>
      </div>
    `,e.querySelector("#btnHomeApple")?.addEventListener("click",()=>f("apple")),e.querySelector("#btnHomeGoogle")?.addEventListener("click",()=>f("google")),e.querySelector("#btnHomeCloseAuth")?.addEventListener("click",()=>{i=!1,a()}),e.querySelector("#homeAuthBackdrop")?.addEventListener("click",s=>{s.target.id==="homeAuthBackdrop"&&(i=!1,a())})}function u(){k({user:t?{name:t.name,photoUrl:t.photoUrl,nameIsGenerated:t.nameIsGenerated}:null,authResolved:o,onSignIn:()=>{d=null,i=!0,a()},onOpenProfile:()=>{window.location.href=H(S(),"/stats/")},onSignOut:async()=>{await v()}})}g((e,s)=>{t=e,o=s,_(e?.uid??null,{provider:e?.provider}),u()}),y(()=>{u(),i&&a()}),u()}export{A as m,k as r};
