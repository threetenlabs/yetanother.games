import{a as G,b as O,e as v,h as u,l as Y,j as H,f as w}from"./i18n.CQabuhGa.js";import{D as N,S as V}from"./dailyStore.MboajcIZ.js";const P="ttl_puzzles_muted_v1";class K{constructor(){this.ctx=null,this.muted=typeof localStorage<"u"&&localStorage.getItem(P)==="1"}isMuted(){return this.muted}toggleMute(){return this.muted=!this.muted,typeof localStorage<"u"&&localStorage.setItem(P,this.muted?"1":"0"),this.muted}getCtx(){if(this.muted||typeof window>"u")return null;if(!this.ctx){const s=window.AudioContext||window.webkitAudioContext;s&&(this.ctx=new s)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}tone(s,t,l="triangle",o=.06,a=0,i){const c=this.getCtx();if(!c)return;const d=c.currentTime+a,r=c.createOscillator(),n=c.createGain();r.type=l,r.frequency.setValueAtTime(s,d),i!==void 0&&r.frequency.exponentialRampToValueAtTime(Math.max(24,i),d+t),n.gain.setValueAtTime(1e-4,d),n.gain.linearRampToValueAtTime(o,d+.008),n.gain.exponentialRampToValueAtTime(1e-4,d+t),r.connect(n),n.connect(c.destination),r.start(d),r.stop(d+t+.02)}play(s){if(!this.muted)switch(s){case"select":this.tone(540,.055,"sine",.045,0,620);break;case"slide":this.tone(240,.09,"triangle",.05,0,420);break;case"bump":this.tone(175,.08,"triangle",.075,.07,82),this.tone(680,.045,"sine",.03,.075,440);break;case"undo":this.tone(360,.07,"sine",.045,0,240);break;case"win":this.tone(440,.14,"triangle",.065,0),this.tone(554.37,.14,"triangle",.065,.08),this.tone(659.25,.24,"sine",.07,.16);break;case"perfect":this.tone(523.25,.14,"triangle",.07,0),this.tone(659.25,.14,"triangle",.07,.08),this.tone(783.99,.16,"triangle",.07,.16),this.tone(1046.5,.34,"sine",.08,.24);break;case"tile":this.tone(320,.045,"triangle",.07,0,150),this.tone(920,.03,"sine",.035,.005,620);break;case"collect":this.tone(660,.08,"sine",.045,0,880);break;case"gong":this.tone(196,.42,"sine",.09,0,185),this.tone(392,.32,"triangle",.055,.01,384),this.tone(587.33,.24,"sine",.04,.025,580);break;case"step":this.tone(420,.042,"sine",.032,0,490);break;case"retract":this.tone(330,.045,"sine",.03,0,265);break}}playWaypoint(s){if(this.muted)return;const t=[392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51],l=t[Math.max(0,Math.min(t.length-1,s-1))];this.tone(l,.14,"triangle",.06,0,l*1.015),this.tone(l*2,.08,"sine",.024,.01)}}const fe=new K;function U(e){if(e.currentDateKey===e.mountedDateKey)return{action:"none"};const s=O(e.currentDateKey);return e.isMidAttempt?{action:"banner",newDateKey:e.currentDateKey,newPuzzleNumber:s}:{action:"reload",newDateKey:e.currentDateKey,newPuzzleNumber:s}}function pe(e){let s=null,t=!1;function l(c,d){if(s===d)return;s=d,document.getElementById("ttlRolloverBar")?.remove();const r=document.createElement("div");r.id="ttlRolloverBar",r.className="ttl-rollover-bar",r.setAttribute("role","status"),r.innerHTML=`
      <span>New <strong>Daily #${c}</strong> is live! Finish up or load today’s board.</span>
      <div class="ttl-rollover-actions">
        <button type="button" class="ttl-rollover-btn primary" id="ttlRolloverNow">Load Daily #${c} →</button>
        <button type="button" class="ttl-rollover-btn" id="ttlRolloverDismiss" aria-label="Dismiss">✕</button>
      </div>
    `,document.body.appendChild(r),r.querySelector("#ttlRolloverNow")?.addEventListener("click",()=>{window.location.reload()}),r.querySelector("#ttlRolloverDismiss")?.addEventListener("click",()=>{r.remove()})}function o(){if(t||document.hidden)return;const c=G(),d=U({mountedDateKey:e.mountedDateKey,currentDateKey:c,isMidAttempt:e.isMidAttempt()});d.action==="reload"?(t=!0,window.location.reload()):d.action==="banner"&&l(d.newPuzzleNumber,d.newDateKey)}const a=()=>{document.hidden||o()};document.addEventListener("visibilitychange",a),window.addEventListener("focus",o),window.addEventListener("pageshow",o);const i=window.setInterval(o,15e3);return()=>{document.removeEventListener("visibilitychange",a),window.removeEventListener("focus",o),window.removeEventListener("pageshow",o),window.clearInterval(i),document.getElementById("ttlRolloverBar")?.remove()}}function me(e){if(typeof window>"u"||typeof document>"u")return()=>{};const s=e.blurGraceMs??1e3;let t=null;const l=()=>{t!==null&&(window.clearTimeout(t),t=null)},o=()=>{document.hidden&&(l(),e.shouldPause()&&e.onPause("visibility"))},a=()=>{l(),e.shouldPause()&&(t=window.setTimeout(()=>{t=null,!document.hasFocus()&&e.shouldPause()&&e.onPause("blur")},s))},i=()=>{l()};return document.addEventListener("visibilitychange",o),window.addEventListener("blur",a),window.addEventListener("focus",i),()=>{l(),document.removeEventListener("visibilitychange",o),window.removeEventListener("blur",a),window.removeEventListener("focus",i)}}const j=[{id:"yass",num:"01",name:"Y.A.S.S.",taglineKey:"game_yass_sub",href:"/play/",icon:"/img/yass/icon-256.webp"},{id:"yarp",num:"02",name:"Y.A.R.P.",taglineKey:"game_yarp_sub",href:"/yarp/",icon:"/img/yarp/icon.svg"},{id:"yads",num:"03",name:"Y.A.D.S.",taglineKey:"game_yads_sub",href:"/yads/",icon:"/img/yads/icon.svg"},{id:"yapp",num:"04",name:"Y.A.P.P.",taglineKey:"game_yapp_sub",href:"/yapp/",icon:"/img/yapp/icon.svg"}];function be(e){return e?'<svg class="ttl-sound-svg" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>':'<svg class="ttl-sound-svg" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>'}function we(e,s){return s?`
    <div class="ttl-switcher-menu" id="ttlSwitcherMenu" role="menu" aria-label="Switch Three Ten Labs game">
      <div class="ttl-switcher-kicker">Yet Another Games</div>
      ${j.map(t=>{const l=t.id===e,o=t.icon?`<img class="ttl-sw-icon" src="${t.icon}" alt="" width="30" height="30" />`:`<span class="ttl-sw-icon placeholder">${t.num}</span>`;if(!t.href)return`
            <div class="ttl-sw-item disabled" role="menuitem" aria-disabled="true">
              ${o}
              <div class="ttl-sw-copy">
                <div class="ttl-sw-name">${t.name}</div>
                <div class="ttl-sw-sub">${v(u(t.taglineKey))}</div>
              </div>
              <span class="ttl-sw-badge">${v(u("soon"))}</span>
            </div>
          `;const a=Y(H(),t.href);return`
          <a class="ttl-sw-item ${l?"current":""}" href="${a}" role="menuitem" ${l?'aria-current="page"':""}>
            ${o}
            <div class="ttl-sw-copy">
              <div class="ttl-sw-name">${t.name}</div>
              <div class="ttl-sw-sub">${v(u(t.taglineKey))}</div>
            </div>
            ${l?`<span class="ttl-sw-badge active">${v(u("playing"))}</span>`:'<span class="ttl-sw-arrow" aria-hidden="true">→</span>'}
          </a>
        `}).join("")}
    </div>
  `:""}const Se='<svg class="ttl-sw-chev" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="5 7.5 10 12.5 15 7.5"/></svg>',W='<svg class="ttl-guide-svg" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',$e='<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>',ke='<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>',q='<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M16.36 12.76c-.02-2.06 1.68-3.05 1.76-3.1-.96-1.4-2.45-1.59-2.98-1.61-1.26-.13-2.47.75-3.11.75-.64 0-1.63-.73-2.68-.71-1.38.02-2.66.8-3.37 2.04-1.44 2.5-.37 6.2 1.03 8.23.69.99 1.5 2.11 2.58 2.07 1.04-.04 1.43-.67 2.68-.67 1.25 0 1.61.67 2.7.65 1.12-.02 1.82-1.01 2.5-2.01.79-1.15 1.11-2.27 1.13-2.33-.02-.01-2.22-.85-2.24-3.31zM14.3 6.32c.57-.69.96-1.65.85-2.61-.82.03-1.82.55-2.41 1.24-.53.61-.99 1.59-.86 2.53.92.07 1.85-.47 2.42-1.16z"/></svg>',F='<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29A7.25 7.25 0 0 1 4.89 12c0-.8.14-1.57.38-2.29V6.62H1.29A11.99 11.99 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>',J='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.6-3.6 4.4-5.4 8-5.4s6.4 1.8 8 5.4"/></svg>';function Ce(e,s){const t=e==="apple"?q:e==="google"?F:J,l=e==="apple"?"Apple":e==="google"?"Google":"Account",o=s.trim();return`
    <div class="ttl-account-strip">
      <span class="ttl-account-badge">${t}<span>${l}</span></span>
      <span class="ttl-account-email" title="${v(o||l)}">${o?v(o):v(u("signed_in_with",{provider:l}))}</span>
    </div>
  `}function Te(e,s){return e?s==="prod"?u("global"):`${u("global")} · ${s}`:u("offline")}function Le(){return`${W}<span class="ttl-guide-full">${v(u("how_to_play"))}</span><span class="ttl-guide-short">${v(u("guide"))}</span>`}function Ae(e){if(!e)return"";const s=e.isDaily?u("switch_daily_title"):u("switch_free_title"),t=e.isDaily?u("switch_daily_body",{tier:e.currentTierLabel}):u("switch_free_body");return`
    <div class="ttl-confirm-backdrop" id="switchConfirmBackdrop" role="dialog" aria-modal="true" aria-labelledby="ttlConfirmTitle">
      <div class="ttl-confirm-card">
        <h2 id="ttlConfirmTitle">${v(s)}</h2>
        <p>${v(t)}</p>
        <div class="ttl-confirm-actions">
          <button type="button" class="ttl-confirm-btn primary" id="btnConfirmKeepPlaying">${v(u("keep_playing"))}</button>
          <button type="button" class="ttl-confirm-btn secondary" id="btnConfirmProceed">${v(e.actionLabel)}</button>
        </div>
      </div>
    </div>
  `}function Me(e,s){const t=v(e);return`<span class="ttl-stable-label"><span${s?"":' class="is-off" aria-hidden="true"'}>🔒 ${t}</span><span${s?' class="is-off" aria-hidden="true"':""}>${t}</span></span>`}const A='<svg viewBox="0 0 24 24" width="52%" height="52%" aria-hidden="true"><path fill="currentColor" d="M12 1.8l3.09 6.26 6.91 1-5 4.87 1.18 6.88L12 17.56l-6.18 3.25L7 13.93 2 9.06l6.91-1L12 1.8z"/></svg>',Z='<svg viewBox="0 0 24 24" width="50%" height="50%" aria-hidden="true"><circle cx="12" cy="12" r="6.2" fill="currentColor"/></svg>',$='<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><path d="M12 3C16.2 3 19.5 6.1 19.5 10C19.5 12.7 17.5 14.8 14.9 15.5C17.5 16.7 18.8 18.8 17.9 21.2C15.8 20 13.7 19.4 12 19.4C10.3 19.4 8.2 20 6.1 21.2C5.2 18.8 6.5 16.7 9.1 15.5C6.5 14.8 4.5 12.7 4.5 10C4.5 6.1 7.8 3 12 3Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="9.2" cy="9.6" r="1.4" fill="currentColor"/><circle cx="14.8" cy="9.6" r="1.4" fill="currentColor"/><path d="M8.5 13.2Q12 15.4 15.5 13.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',k='<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="8.5" y="8.5" width="7" height="7" rx="1" fill="currentColor"/></svg>',C='<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><rect x="6.5" y="3.5" width="4" height="7.5" rx="2" fill="currentColor"/><rect x="6.5" y="13" width="4" height="7.5" rx="2" fill="currentColor"/><rect x="13.5" y="3.5" width="4" height="7.5" rx="2" fill="currentColor"/><rect x="13.5" y="13" width="4" height="7.5" rx="2" fill="currentColor"/></svg>',_='<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><path fill="currentColor" d="M12 2.5L20.5 12L12 21.5L3.5 12L12 2.5Z"/><circle cx="12" cy="12" r="3.2" fill="#fbf8f0"/></svg>',E='<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><path fill="currentColor" d="M12 3.5C14.2 7.2 14.8 10.6 12 15C9.2 10.6 9.8 7.2 12 3.5Z"/><path fill="currentColor" opacity="0.82" d="M12 15C15 11.4 18.2 10 20.5 11.2C18.6 14.8 15.6 16.8 12 16.8C8.4 16.8 5.4 14.8 3.5 11.2C5.8 10 9 11.4 12 15Z"/><path d="M7.5 19.2H16.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',Q=[{kicker:"Step 1 of 3 · The Goal",title:"Land the red ★ puck on the red ★ target",body:"Swipe any puck (or tap a dot) to slide it. Pucks never stop mid-grid—they glide straight until they hit a dark wall or another puck.",stageHtml:`
      <div class="tut-stage tut-yarp-stage">
        <div class="tut-yarp-grid">
          <div class="tut-ycell"></div><div class="tut-ycell"></div><div class="tut-ycell"></div><div class="tut-ycell"></div>
          <div class="tut-ycell"></div><div class="tut-ycell"></div><div class="tut-ycell"></div><div class="tut-ycell tut-wr"></div>
          <div class="tut-ycell"></div><div class="tut-ycell"></div><div class="tut-ycell"></div><div class="tut-ycell"></div>
          <div class="tut-ycell"></div><div class="tut-ycell"></div><div class="tut-ycell"></div><div class="tut-ycell"></div>
          <div class="tut-puck tut-p-red anim-yarp-slide">${A}</div>
        </div>
      </div>
    `},{kicker:"Step 2 of 3 · Bumpers",title:"Move other pucks to act as stoppers",body:"Slide the blue, green, or amber pucks into position first so the red ★ puck hits them, stops in the right lane, and shoots straight onto the red ★ target.",stageHtml:`
      <div class="tut-stage tut-yarp-stage">
        <div class="tut-yarp-grid">
          <div class="tut-ycell"></div><div class="tut-ycell tut-goal"><span class="tut-goal-ring">${A}</span></div><div class="tut-ycell"></div><div class="tut-ycell"></div>
          <div class="tut-ycell"></div><div class="tut-ycell"></div><div class="tut-ycell"></div><div class="tut-ycell"></div>
          <div class="tut-ycell"></div><div class="tut-ycell"></div><div class="tut-ycell tut-wb"></div><div class="tut-ycell"></div>
          <div class="tut-ycell"></div><div class="tut-ycell"></div><div class="tut-ycell"></div><div class="tut-ycell"></div>
          <div class="tut-puck tut-p-blue anim-yarp-bank-blue">${Z}</div>
          <div class="tut-puck tut-p-red anim-yarp-bank-red">${A}</div>
        </div>
      </div>
    `},{kicker:"Step 3 of 3 · Scoring",title:"Find the shortest route (Optimal)",body:"Every board has an exact shortest path. Match Optimal with fewer undos and a fast clock for top Daily scores.",stageHtml:`
      <div class="tut-stage tut-score-stage">
        <div class="tut-score-card">
          <span class="tut-score-tag">★ {{OPTIMAL}}</span>
          <div class="tut-score-nums">
            <div><small>{{MOVES}}</small><b>6</b></div>
            <div class="tut-eq">=</div>
            <div><small>{{OPTIMAL}}</small><b class="red">6</b></div>
          </div>
        </div>
      </div>
    `}],X=[{kicker:"Step 1 of 3 · The Goal",title:"Stack descending in different colors",body:"Clear every tile off the table. Drag numbered tiles onto a higher number of a different color (like Blue 6 on Red 7). Valid runs move together, and Free Cells hold 1 spare card each.",stageHtml:`
      <div class="tut-stage tut-yads-stage">
        <div class="tut-yads-demo-stack">
          <div class="tut-dcol">
            <div class="tut-dtile ink"><div class="th"><span>8</span><span class="ts">${_}</span></div><div class="tm">${_}</div></div>
            <div class="tut-dtile red"><div class="th"><span>7</span><span class="ts">${k}</span></div><div class="tm">${k}</div></div>
          </div>
          <div class="tut-dcol">
            <div class="tut-dtile blue anim-yads-stack"><div class="th"><span>6</span><span class="ts">${C}</span></div><div class="tm">${C}</div></div>
          </div>
        </div>
      </div>
    `},{kicker:"Step 2 of 3 · Sealing Dragons",title:"Uncover all 4 matching Dragons to lock them",body:"Dragons cannot stack on numbers. When all 4 matching Dragons are uncovered and a Free Cell is open (or holds one), tap the glowing LOCK button to seal all 4 permanently into one Free Cell.",stageHtml:`
      <div class="tut-stage tut-yads-stage">
        <div class="tut-dragon-demo">
          <div class="tut-dragon-top">
            <div class="tut-dfree anim-yads-seal-slot">
              <span class="tut-dfree-empty">FREE</span>
              <span class="tut-dfree-locked"><span style="width:20px;height:20px;display:block;">${$}</span><b>中 LOCKED</b></span>
            </div>
            <div class="tut-dlock-btn anim-yads-lock-btn">中 LOCK</div>
          </div>
          <div class="tut-dragon-row">
            <div class="tut-dtile sm drg anim-yads-fly-1"><div class="th"><span>中</span></div><div class="tm">${$}</div></div>
            <div class="tut-dtile sm drg anim-yads-fly-2"><div class="th"><span>中</span></div><div class="tm">${$}</div></div>
            <div class="tut-dtile sm drg anim-yads-fly-3"><div class="th"><span>中</span></div><div class="tm">${$}</div></div>
            <div class="tut-dtile sm drg anim-yads-fly-4"><div class="th"><span>中</span></div><div class="tm">${$}</div></div>
          </div>
        </div>
      </div>
    `},{kicker:"Step 3 of 3 · Clearing the Table",title:"1–9 & Lotus clear automatically",body:"Once uncovered, the Lotus and safe 1–9 cards glide up to the top slots automatically. Double-tap any tile for a quick move, or use Hint to preview productive moves.",stageHtml:`
      <div class="tut-stage tut-yads-stage">
        <div class="tut-collect-demo">
          <div class="tut-collect-top">
            <div class="tut-fslot lotus"><span style="width:22px;height:22px;display:block;">${E}</span><small>Lotus</small></div>
            <div class="tut-fslot red"><span style="width:20px;height:20px;display:block;">${k}</span><small>1 → 9</small></div>
            <div class="tut-fslot blue"><span style="width:20px;height:20px;display:block;">${C}</span><small>1 → 9</small></div>
          </div>
          <div class="tut-collect-from">
            <div class="tut-dtile sm flower anim-yads-glide-lotus"><div class="th"><span>✦</span></div><div class="tm">${E}</div></div>
            <div class="tut-dtile sm red anim-yads-glide-one"><div class="th"><span>1</span></div><div class="tm">${k}</div></div>
            <div class="tut-dtile sm blue anim-yads-glide-two"><div class="th"><span>1</span></div><div class="tm">${C}</div></div>
          </div>
        </div>
      </div>
    `}],ee=[{kicker:"Step 1 of 3 · The Goal",title:"Draw one unbroken line from 1 to the end",body:"Press on circle 1 and drag horizontally or vertically (no diagonals) through every numbered circle in exact order: 1 → 2 → 3 → …",stageHtml:`
      <div class="tut-stage tut-yapp-stage">
        <svg class="tut-yapp-svg" viewBox="0 0 180 120" aria-hidden="true">
          <g class="tut-yapp-cells">
            <rect x="12" y="10" width="46" height="46" rx="8" />
            <rect x="67" y="10" width="46" height="46" rx="8" />
            <rect x="122" y="10" width="46" height="46" rx="8" />
            <rect x="12" y="64" width="46" height="46" rx="8" />
            <rect x="67" y="64" width="46" height="46" rx="8" />
            <rect x="122" y="64" width="46" height="46" rx="8" />
          </g>
          <path class="tut-yapp-ribbon anim-yapp-trace" d="M 35 33 L 90 33 L 145 33 L 145 87 L 90 87 L 35 87" />
          <g class="tut-yapp-node"><circle cx="35" cy="33" r="14" /><text x="35" y="38">1</text></g>
          <g class="tut-yapp-node"><circle cx="145" cy="33" r="14" /><text x="145" y="38">2</text></g>
          <g class="tut-yapp-node"><circle cx="35" cy="87" r="14" /><text x="35" y="92">3</text></g>
        </svg>
      </div>
    `},{kicker:"Step 2 of 3 · Every Square Counts",title:"Go around walls & fill every empty square",body:"Thick dark bars block passage between squares. Your path cannot cross itself, and every single square on the grid must be filled before landing on the final number.",stageHtml:`
      <div class="tut-stage tut-yapp-stage">
        <svg class="tut-yapp-svg" viewBox="0 0 180 120" aria-hidden="true">
          <g class="tut-yapp-cells">
            <rect x="12" y="10" width="46" height="46" rx="8" />
            <rect x="67" y="10" width="46" height="46" rx="8" />
            <rect x="122" y="10" width="46" height="46" rx="8" />
            <rect x="12" y="64" width="46" height="46" rx="8" />
            <rect x="67" y="64" width="46" height="46" rx="8" />
            <rect x="122" y="64" width="46" height="46" rx="8" />
          </g>
          <line class="tut-yapp-wall" x1="62.5" y1="8" x2="62.5" y2="58" />
          <path class="tut-yapp-ribbon anim-yapp-detour" d="M 35 33 L 35 87 L 90 87 L 90 33 L 145 33 L 145 87" />
          <g class="tut-yapp-node"><circle cx="35" cy="33" r="14" /><text x="35" y="38">1</text></g>
          <g class="tut-yapp-node"><circle cx="90" cy="33" r="14" /><text x="90" y="38">2</text></g>
          <g class="tut-yapp-node"><circle cx="145" cy="87" r="14" /><text x="145" y="92">3</text></g>
        </svg>
      </div>
    `},{kicker:"Step 3 of 3 · Editing & Scoring",title:"Drag backward anytime to re-route",body:"Slide backward along your line—or tap any earlier square—to trim back cleanly. Solving in one smooth stroke (0 trims) earns top Daily leaderboard points.",stageHtml:`
      <div class="tut-stage tut-score-stage">
        <div class="tut-score-card">
          <span class="tut-score-tag">★ 0 {{TRIMS}}</span>
          <div class="tut-score-nums">
            <div><small>{{CELLS}}</small><b>100%</b></div>
            <div><small>{{TRIMS}}</small><b class="red">0</b></div>
          </div>
        </div>
      </div>
    `}];function xe(e){if(!e.open)return"";const s=e.gameId==="yarp"?Q:e.gameId==="yads"?X:ee,t=Math.max(0,Math.min(s.length-1,e.step)),l=s[t],o=t===s.length-1,a=`tut_${e.gameId}_${t+1}_title`,i=`tut_${e.gameId}_${t+1}_body`,c=u(a),d=u(i),r=`${t+1} / ${s.length}`,n=`${u("how_to_play")} ${e.gameId.toUpperCase()}`,y=l.stageHtml.replaceAll("{{MOVES}}",v(u("moves").toUpperCase())).replaceAll("{{OPTIMAL}}",v(u("optimal").toUpperCase())).replaceAll("{{TRIMS}}",v(u("trims").toUpperCase())).replaceAll("{{CELLS}}",v(u("cells").toUpperCase()));return`
    <div class="ttl-tut-backdrop" id="tutorialBackdrop" role="dialog" aria-modal="true" aria-label="${v(n)}">
      <div class="ttl-tut-card">
        <div class="ttl-tut-head">
          <div>
            <span class="tag">${r}</span>
            <h2>${v(c)}</h2>
          </div>
          <button type="button" class="ttl-tut-close" id="btnCloseTutorial" aria-label="${v(u("close"))}">✕</button>
        </div>

        ${y}

        <p class="ttl-tut-body">${v(d)}</p>

        <div class="ttl-tut-foot">
          <div class="ttl-tut-dots" aria-hidden="true">
            ${s.map((f,h)=>`<button type="button" class="ttl-tut-dot ${h===t?"active":""}" data-tut-step="${h}" aria-label="${h+1}"></button>`).join("")}
          </div>
          <div class="ttl-tut-nav">
            ${t>0?`<button type="button" class="ttl-tut-btn" id="btnTutPrev">← ${v(u("back"))}</button>`:""}
            <button type="button" class="ttl-tut-btn primary" id="${o?"btnTutDone":"btnTutNext"}">
              ${v(o?u("play_now"):`${u("next")} →`)}
            </button>
          </div>
        </div>
      </div>
    </div>
  `}const S={easy:"Easy",medium:"Medium",hard:"Hard"},M=["easy","medium","hard"],te=["🔴","🔵","🟢","🟡"],se={red:"🔴",green:"🟢",white:"⚪"},D={easy:["red"],medium:["red","green"],hard:["red","green","white"]},le='<svg class="ttl-share-svg" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>';function x(e,s){return e==="yarp"||e==="yads"?s.moves<=s.optimal:s.moves===0&&s.resets===0}function ae(e){if(!e||e.length===0)return"";const s=16,l=e.slice(0,s).map(o=>te[o]??"⚪").join("");return e.length>s?`${l}…⭐`:`${l}⭐`}function ie(e,s){const t=D[e];return`🐉 ${(s&&s.length===t.length?s:t).map(o=>se[o]).join("")}`}function oe(e,s,t=0){const l=Math.max(1,e-1);if(s&&s.length===l)return`${s.map(c=>c<=0?"🟨":c===1?"🟧":"🟥").join("")}⚡`;if(t===0)return`${"🟨".repeat(l)}⚡`;const o=Math.min(l,t),a=Math.max(0,l-o);return`${"🟨".repeat(a)}${"🟧".repeat(o)}⚡`}function B(e){const s=S[e.tier];if(e.gameId==="yarp"){const d=e.moves<=e.optimal,r=e.mode==="daily"?`Y.A.R.P. #${e.puzzleNumber} · ${s}`:`Y.A.R.P. · ${s}`,n=ae(e.movePucks),y=`${e.moves}/${e.optimal}${d?" ★":""} · ${w(e.elapsedSec)} · ${e.score.toLocaleString()} pts`,f=e.mode==="daily"?"yetanother.games/yarp":`https://yetanother.games/yarp/?seed=${encodeURIComponent(e.seed)}&tier=${e.tier}`;return n?[r,n,y,f].join(`
`):[r,y,f].join(`
`)}if(e.gameId==="yads"){const d=e.moves<=e.parMoves,r=e.mode==="daily"?`Y.A.D.S. #${e.puzzleNumber} · ${s}`:`Y.A.D.S. · ${s}`,n=ie(e.tier,e.dragonOrder),y=`${e.moves} moves${d?" ★":""} · ${w(e.elapsedSec)} · ${e.score.toLocaleString()} pts`,f=e.mode==="daily"?"yetanother.games/yads":`https://yetanother.games/yads/?seed=${encodeURIComponent(e.seed)}&tier=${e.tier}`;return[r,n,y,f].join(`
`)}const t=e.backtracks===0&&e.resets===0,l=e.mode==="daily"?`Y.A.P.P. #${e.puzzleNumber} · ${s}`:`Y.A.P.P. · ${s}`,o=oe(e.waypoints,e.legTrims,e.backtracks),a=t?"★":`· ${e.backtracks} ${e.backtracks===1?"trim":"trims"}`,i=`${w(e.elapsedSec)} ${a} · ${e.score.toLocaleString()} pts`,c=e.mode==="daily"?"yetanother.games/yapp":`https://yetanother.games/yapp/?seed=${encodeURIComponent(String(e.seed))}&tier=${e.tier}`;return[l,o,i,c].join(`
`)}function Pe(e,s,t){const o=[{gameId:"yarp",label:"Y.A.R.P."},{gameId:"yads",label:"Y.A.D.S."},{gameId:"yapp",label:"Y.A.P.P."}].map(({gameId:n,label:y})=>{const h=new N(n,void 0).getDayCompletions(e);let g=0,p=0,m=0;for(const L of M){const b=h[L];b&&(g+=1,x(n,b)&&(p+=1),m+=b.score)}return{gameId:n,label:y,tiers:h,completedCount:g,perfectCount:p,totalScore:m}}),i=new V(void 0).getState().currentStreak,c=o.reduce((n,y)=>n+y.completedCount,0),d=o.filter(n=>n.completedCount>0).length,r=o.reduce((n,y)=>n+y.totalScore,0);return{dateKey:e,puzzleNumber:s,streak:i,games:o,totalTiersCompleted:c,gamesPlayedCount:d,totalScore:r}}function R(e){const s=e.streak>=2?` 🔥${e.streak}`:"",t=[`Yet Another Games #${e.puzzleNumber}${s}`];for(const l of e.games){const o=l.gameId==="yarp"?"🟦":l.gameId==="yapp"?"🟨":"🟩",a=l.gameId==="yapp"?"🟧":"🟩",i=M.map(c=>{const d=l.tiers[c];return d?x(l.gameId,d)?o:a:"⬜"}).join("");t.push(`${l.label}  ${i}`)}return t.push(`${e.totalScore.toLocaleString()} pts · yetanother.games`),t.join(`
`)}function T(e,s,t,l,o,a){e.beginPath(),e.moveTo(s+a,t),e.arcTo(s+l,t,s+l,t+o,a),e.arcTo(s+l,t+o,s,t+o,a),e.arcTo(s,t+o,s,t,a),e.arcTo(s,t,s+l,t,a),e.closePath()}function I(e,s,t,l,o){e.beginPath();for(let a=0;a<10;a++){const i=a%2===0?l:o,c=Math.PI/5*a-Math.PI/2,d=s+Math.cos(c)*i,r=t+Math.sin(c)*i;a===0?e.moveTo(d,r):e.lineTo(d,r)}e.closePath()}function ne(e,s,t,l){e.width=1080,e.height=640;const i=e.getContext("2d");if(!i)return;const c='"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',d='"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';if(s==="today"&&l){he(i,1080,640,l,d,c);return}const n={yarp:{bg:"#131823",accent:"#38bdf8",border:"rgba(148,163,184,0.2)",name:"Y.A.R.P."},yads:{bg:"#0f2d25",accent:"#f6c963",border:"rgba(246,201,99,0.22)",name:"Y.A.D.S."},yapp:{bg:"#101b30",accent:"#fbbf24",border:"rgba(251,191,36,0.22)",name:"Y.A.P.P."}}[t.gameId];i.fillStyle=n.bg,i.fillRect(0,0,1080,640),T(i,36,36,1008,568,26),i.strokeStyle=n.border,i.lineWidth=2,i.stroke(),i.fillStyle="#ffffff",i.font=`800 44px ${d}`,i.textAlign="left",i.textBaseline="middle",i.fillText(n.name,80,112);const y=t.mode==="daily"?`#${t.puzzleNumber} · ${S[t.tier]}`:`${S[t.tier]}`;i.textAlign="right",i.font=`700 28px ${c}`,i.fillStyle=n.accent,i.fillText(y,1e3,112);const f=t.gameId==="yarp"?t.moves<=t.optimal:t.gameId==="yads"?t.moves<=t.parMoves:t.backtracks===0&&t.resets===0;i.textAlign="left",i.font=`800 76px ${c}`,i.fillStyle="#ffffff",i.fillText(`${t.score.toLocaleString()} pts`,80,224);const h=t.gameId==="yarp"?`${t.moves}/${t.optimal} moves${f?" ★":""}  ·  ${w(t.elapsedSec)}`:t.gameId==="yads"?`${t.moves} moves${re(t.moves,t.parMoves)}  ·  ${w(t.elapsedSec)}`:`${w(t.elapsedSec)}  ·  ${f?"Flawless ★":`${t.backtracks} ${t.backtracks===1?"trim":"trims"}`}`;i.font=`600 28px ${c}`,i.fillStyle="#cbd5e1",i.fillText(h,80,294),t.gameId==="yarp"?de(i,80,360,920,140,t):t.gameId==="yads"?ce(i,80,360,920,140,t,d):ue(i,80,360,920,140,t,c),i.textAlign="right",i.font=`700 24px ${c}`,i.fillStyle="#94a3b8",i.fillText(`yetanother.games/${t.gameId}`,1e3,560)}function re(e,s){return e<=s?" ★":""}function de(e,s,t,l,o,a){const c=(a.movePucks&&a.movePucks.length>0?a.movePucks:[1,2,0]).slice(0,12),d=["#d93829","#1f64a8","#15803d","#d97706"],r=c.length+1,n=r>10?22:28,y=r>10?14:20,f=r*(n*2)+(r-1)*y;let h=s+(l-f)/2+n;const g=t+o/2;e.strokeStyle="rgba(148, 163, 184, 0.3)",e.lineWidth=4,e.beginPath(),e.moveTo(h,g),e.lineTo(h+(r-1)*(n*2+y),g),e.stroke();for(const p of c){if(e.beginPath(),e.arc(h,g,n,0,Math.PI*2),e.fillStyle=d[p]??"#64748b",e.fill(),e.fillStyle="#ffffff",p===0)I(e,h,g,n*.54,n*.25),e.fill();else if(p===1)e.beginPath(),e.arc(h,g,n*.3,0,Math.PI*2),e.fill();else if(p===2){const m=n*.52;e.fillRect(h-m/2,g-m/2,m,m)}else e.beginPath(),e.moveTo(h,g-n*.36),e.lineTo(h+n*.36,g+n*.3),e.lineTo(h-n*.36,g+n*.3),e.closePath(),e.fill();h+=n*2+y}e.beginPath(),e.arc(h,g,n+2,0,Math.PI*2),e.strokeStyle="#f6c963",e.lineWidth=3,e.stroke(),e.fillStyle="#f6c963",I(e,h,g,n*.56,n*.26),e.fill()}function ce(e,s,t,l,o,a,i){const c=D[a.tier],r=(a.dragonOrder&&a.dragonOrder.length===c.length?a.dragonOrder:c).map(m=>m==="red"?{glyph:"中",bg:"#7f1d1d",fg:"#fecaca",border:"#ef4444"}:m==="green"?{glyph:"發",bg:"#14532d",fg:"#bbf7d0",border:"#22c55e"}:{glyph:"白",bg:"#334155",fg:"#f8fafc",border:"#cbd5e1"}),n=104,y=104,f=36,h=r.length*n+(r.length-1)*f;let g=s+(l-h)/2;const p=t+(o-y)/2;for(const m of r)T(e,g,p,n,y,18),e.fillStyle=m.bg,e.fill(),e.strokeStyle=m.border,e.lineWidth=2.5,e.stroke(),e.textAlign="center",e.textBaseline="middle",e.fillStyle=m.fg,e.font=`800 44px ${i}`,e.fillText(m.glyph,g+n/2,p+y/2+2),g+=n+f}function ue(e,s,t,l,o,a,i){const c=Math.max(2,a.waypoints),d=c-1,r=a.legTrims&&a.legTrims.length===d?a.legTrims:Array(d).fill(0),n=40,f=(l-n*2)/d,h=t+o/2,g=c>=10?22:26;for(let p=0;p<d;p++){const m=s+n+p*f,L=s+n+(p+1)*f,b=r[p]??0;e.save(),e.lineWidth=b===0?10:7,e.lineCap="round",b===0?e.strokeStyle="#fbbf24":b===1?(e.strokeStyle="#fb923c",e.setLineDash([12,8])):(e.strokeStyle="#f87171",e.setLineDash([8,8])),e.beginPath(),e.moveTo(m+g-4,h),e.lineTo(L-g+4,h),e.stroke(),e.restore()}for(let p=0;p<c;p++){const m=s+n+p*f;e.beginPath(),e.arc(m,h,g,0,Math.PI*2),e.fillStyle="#1e293b",e.fill(),e.strokeStyle="#fbbf24",e.lineWidth=3.5,e.stroke(),e.textAlign="center",e.textBaseline="middle",e.font=`800 ${c>=10?19:22}px ${i}`,e.fillStyle="#fef3c7",e.fillText(String(p+1),m,h+1)}}function he(e,s,t,l,o,a){e.fillStyle="#131823",e.fillRect(0,0,s,t),T(e,36,36,s-72,t-72,26),e.strokeStyle="rgba(148, 163, 184, 0.22)",e.lineWidth=2,e.stroke(),e.textAlign="left",e.textBaseline="middle",e.font=`800 38px ${o}`,e.fillStyle="#ffffff",e.fillText("Yet Another Games",80,108);const i=`#${l.puzzleNumber}${l.streak>=2?` · 🔥${l.streak}`:""}`;e.textAlign="right",e.font=`700 28px ${a}`,e.fillStyle="#f6c963",e.fillText(i,s-80,108);const c={yarp:{perf:"#38bdf8",clear:"#22c55e"},yads:{perf:"#f6c963",clear:"#34d399"},yapp:{perf:"#fbbf24",clear:"#fb923c"}};let d=186;for(const r of l.games){const n=c[r.gameId];e.textAlign="left",e.font=`800 32px ${o}`,e.fillStyle="#ffffff",e.fillText(r.label,80,d+42);let y=360;for(const f of M){const h=r.tiers[f],g=h?x(r.gameId,h):!1;T(e,y,d+16,92,52,12),h?(e.fillStyle=g?n.perf:n.clear,e.fill(),e.fillStyle="#0f172a"):(e.fillStyle="rgba(255, 255, 255, 0.06)",e.fill(),e.fillStyle="#64748b"),e.textAlign="center",e.font=`800 20px ${a}`,e.fillText(h?g?`${S[f][0]} ★`:`${S[f][0]} ✓`:S[f][0],y+46,d+43),y+=108}e.textAlign="right",e.font=`700 28px ${a}`,e.fillStyle=r.completedCount>0?"#f8fafc":"#475569",e.fillText(r.completedCount>0?`${r.totalScore.toLocaleString()} pts`:"—",s-80,d+43),d+=110}e.textAlign="left",e.font=`800 28px ${a}`,e.fillStyle="#f6c963",e.fillText(`${l.totalScore.toLocaleString()} pts`,80,560),e.textAlign="right",e.font=`700 24px ${a}`,e.fillStyle="#94a3b8",e.fillText("yetanother.games",s-80,560)}function z(){return typeof navigator<"u"&&typeof navigator.share=="function"}function _e(e){if(!e.open||!e.input)return"";const s=e.input.mode==="daily"&&!!(e.summary&&e.summary.totalTiersCompleted>=2),t=s?e.scope:"puzzle",l=t==="today"&&e.summary?R(e.summary):B(e.input),o=z();return`
    <div class="ttl-share-backdrop" id="ttlShareBackdrop" role="dialog" aria-modal="true" aria-labelledby="ttlShareTitle">
      <div class="ttl-share-modal">
        <div class="ttl-share-head">
          <h2 id="ttlShareTitle">${v(u("share"))}</h2>
          <button type="button" class="ttl-share-close" id="btnCloseShare" aria-label="${v(u("close"))}">✕</button>
        </div>

        ${s?`
          <div class="ttl-share-tabs" role="tablist">
            <button type="button" class="ttl-share-tab ${t==="puzzle"?"active":""}" data-share-scope="puzzle" role="tab">
              ${v(u("this_puzzle"))}
            </button>
            <button type="button" class="ttl-share-tab ${t==="today"?"active":""}" data-share-scope="today" role="tab">
              ${v(u("todays_card"))}
            </button>
          </div>
        `:""}

        <pre class="ttl-share-text" id="ttlShareTextPreview">${v(l)}</pre>

        <div class="ttl-share-actions">
          ${o?`
                <button type="button" class="ttl-share-btn primary" id="btnShareNative">${le} ${v(u("share"))}</button>
                <button type="button" class="ttl-share-btn secondary" id="btnShareCopyText">${v(e.copied?u("copied"):u("copy"))}</button>
              `:`
                <button type="button" class="ttl-share-btn primary" id="btnShareCopyText">${v(e.copied?u("copied"):u("copy_result"))}</button>
                <button type="button" class="ttl-share-btn secondary" id="btnShareImage">${v(e.savedImage?u("saved_png"):u("save_image"))}</button>
              `}
        </div>
      </div>
    </div>
  `}function ve(e,s){const t=e.toDataURL("image/png"),l=document.createElement("a");l.href=t,l.download=s,document.body.appendChild(l),l.click(),l.remove()}function Ee(e){if(!e.open||!e.input)return;const t=e.input.mode==="daily"&&!!(e.summary&&e.summary.totalTiersCompleted>=2)?e.scope:"puzzle",l=t==="today"&&e.summary?R(e.summary):B(e.input),o=t==="today"?`yetanother-daily-${e.input.puzzleNumber}.png`:`${e.input.gameId}-${e.input.mode==="daily"?`daily-${e.input.puzzleNumber}`:"free"}-${e.input.tier}.png`;e.root.querySelector("#btnCloseShare")?.addEventListener("click",e.onClose),e.root.querySelector("#ttlShareBackdrop")?.addEventListener("click",a=>{a.target.id==="ttlShareBackdrop"&&e.onClose()}),e.root.querySelectorAll("[data-share-scope]").forEach(a=>{a.addEventListener("click",()=>{const i=a.dataset.shareScope==="today"?"today":"puzzle";i!==t&&e.onScopeChange(i)})}),e.root.querySelector("#btnShareCopyText")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(l),e.onTrackShare(),e.onCopied()}catch{const a=document.createElement("textarea");a.value=l,a.style.position="fixed",a.style.opacity="0",document.body.appendChild(a),a.select();try{document.execCommand("copy"),e.onTrackShare(),e.onCopied()}catch{}a.remove()}}),e.root.querySelector("#btnShareNative")?.addEventListener("click",async()=>{if(z())try{await navigator.share({text:l}),e.onTrackShare()}catch{}}),e.root.querySelector("#btnShareImage")?.addEventListener("click",()=>{const a=document.createElement("canvas");ne(a,t,e.input,e.summary),ve(a,o),e.onTrackShare(),e.onSavedImage()})}function Ie(e){let s=2166136261;for(let t=0;t<e.length;t++)s^=e.charCodeAt(t),s=Math.imul(s,16777619);return s>>>0}function De(e){let s=e>>>0;return function(){s|=0,s=s+1831565813|0;let t=Math.imul(s^s>>>15,1|s);return t=t+Math.imul(t^t>>>7,61|t)^t,((t^t>>>14)>>>0)/4294967296}}function Be(e="FREE"){const s="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let t=`${e}-`;for(let l=0;l<5;l++)t+=s[Math.floor(Math.random()*s.length)];return t}export{Se as C,$e as P,le as S,pe as a,ke as b,we as c,Le as d,be as e,Me as f,Te as g,Ie as h,xe as i,_e as j,Ae as k,Ce as l,De as m,Pe as n,Ee as o,fe as p,Be as r,me as w};
