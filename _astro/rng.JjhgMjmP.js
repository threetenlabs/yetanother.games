import{a as G,b as O,e as v,f as w}from"./headerAuth.D0EFXSdv.js";import{t as u,l as Y,g as N}from"./i18n.BGj8OeOC.js";import{D as H,S as K}from"./dailyStore.MboajcIZ.js";const E="ttl_puzzles_muted_v1";class V{constructor(){this.ctx=null,this.muted=typeof localStorage<"u"&&localStorage.getItem(E)==="1"}isMuted(){return this.muted}toggleMute(){return this.muted=!this.muted,typeof localStorage<"u"&&localStorage.setItem(E,this.muted?"1":"0"),this.muted}getCtx(){if(this.muted||typeof window>"u")return null;if(!this.ctx){const s=window.AudioContext||window.webkitAudioContext;s&&(this.ctx=new s)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}tone(s,e,l="triangle",o=.06,i=0,a){const c=this.getCtx();if(!c)return;const d=c.currentTime+i,r=c.createOscillator(),n=c.createGain();r.type=l,r.frequency.setValueAtTime(s,d),a!==void 0&&r.frequency.exponentialRampToValueAtTime(Math.max(24,a),d+e),n.gain.setValueAtTime(1e-4,d),n.gain.linearRampToValueAtTime(o,d+.008),n.gain.exponentialRampToValueAtTime(1e-4,d+e),r.connect(n),n.connect(c.destination),r.start(d),r.stop(d+e+.02)}play(s){if(!this.muted)switch(s){case"select":this.tone(540,.055,"sine",.045,0,620);break;case"slide":this.tone(240,.09,"triangle",.05,0,420);break;case"bump":this.tone(175,.08,"triangle",.075,.07,82),this.tone(680,.045,"sine",.03,.075,440);break;case"undo":this.tone(360,.07,"sine",.045,0,240);break;case"win":this.tone(440,.14,"triangle",.065,0),this.tone(554.37,.14,"triangle",.065,.08),this.tone(659.25,.24,"sine",.07,.16);break;case"perfect":this.tone(523.25,.14,"triangle",.07,0),this.tone(659.25,.14,"triangle",.07,.08),this.tone(783.99,.16,"triangle",.07,.16),this.tone(1046.5,.34,"sine",.08,.24);break;case"tile":this.tone(320,.045,"triangle",.07,0,150),this.tone(920,.03,"sine",.035,.005,620);break;case"collect":this.tone(660,.08,"sine",.045,0,880);break;case"gong":this.tone(196,.42,"sine",.09,0,185),this.tone(392,.32,"triangle",.055,.01,384),this.tone(587.33,.24,"sine",.04,.025,580);break;case"step":this.tone(420,.042,"sine",.032,0,490);break;case"retract":this.tone(330,.045,"sine",.03,0,265);break}}playWaypoint(s){if(this.muted)return;const e=[392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51],l=e[Math.max(0,Math.min(e.length-1,s-1))];this.tone(l,.14,"triangle",.06,0,l*1.015),this.tone(l*2,.08,"sine",.024,.01)}}const pt=new V;function W(t){if(t.currentDateKey===t.mountedDateKey)return{action:"none"};const s=O(t.currentDateKey);return t.isMidAttempt?{action:"banner",newDateKey:t.currentDateKey,newPuzzleNumber:s}:{action:"reload",newDateKey:t.currentDateKey,newPuzzleNumber:s}}function mt(t){let s=null,e=!1;function l(c,d){if(s===d)return;s=d,document.getElementById("ttlRolloverBar")?.remove();const r=document.createElement("div");r.id="ttlRolloverBar",r.className="ttl-rollover-bar",r.setAttribute("role","status"),r.innerHTML=`
      <span>New <strong>Daily #${c}</strong> is live! Finish up or load today’s board.</span>
      <div class="ttl-rollover-actions">
        <button type="button" class="ttl-rollover-btn primary" id="ttlRolloverNow">Load Daily #${c} →</button>
        <button type="button" class="ttl-rollover-btn" id="ttlRolloverDismiss" aria-label="Dismiss">✕</button>
      </div>
    `,document.body.appendChild(r),r.querySelector("#ttlRolloverNow")?.addEventListener("click",()=>{window.location.reload()}),r.querySelector("#ttlRolloverDismiss")?.addEventListener("click",()=>{r.remove()})}function o(){if(e||document.hidden)return;const c=G(),d=W({mountedDateKey:t.mountedDateKey,currentDateKey:c,isMidAttempt:t.isMidAttempt()});d.action==="reload"?(e=!0,window.location.reload()):d.action==="banner"&&l(d.newPuzzleNumber,d.newDateKey)}const i=()=>{document.hidden||o()};document.addEventListener("visibilitychange",i),window.addEventListener("focus",o),window.addEventListener("pageshow",o);const a=window.setInterval(o,15e3);return()=>{document.removeEventListener("visibilitychange",i),window.removeEventListener("focus",o),window.removeEventListener("pageshow",o),window.clearInterval(a),document.getElementById("ttlRolloverBar")?.remove()}}function bt(t){if(typeof window>"u"||typeof document>"u")return()=>{};const s=t.blurGraceMs??1e3;let e=null;const l=()=>{e!==null&&(window.clearTimeout(e),e=null)},o=()=>{document.hidden&&(l(),t.shouldPause()&&t.onPause("visibility"))},i=()=>{l(),t.shouldPause()&&(e=window.setTimeout(()=>{e=null,!document.hasFocus()&&t.shouldPause()&&t.onPause("blur")},s))},a=()=>{l()};return document.addEventListener("visibilitychange",o),window.addEventListener("blur",i),window.addEventListener("focus",a),()=>{l(),document.removeEventListener("visibilitychange",o),window.removeEventListener("blur",i),window.removeEventListener("focus",a)}}const j=[{id:"yass",num:"01",name:"Y.A.S.S.",taglineKey:"game_yass_sub",href:"/play/",icon:"/img/yass/icon-256.webp"},{id:"yarp",num:"02",name:"Y.A.R.P.",taglineKey:"game_yarp_sub",href:"/yarp/",icon:"/img/yarp/icon.svg"},{id:"yads",num:"03",name:"Y.A.D.S.",taglineKey:"game_yads_sub",href:"/yads/",icon:"/img/yads/icon.svg"},{id:"yapp",num:"04",name:"Y.A.P.P.",taglineKey:"game_yapp_sub",href:"/yapp/",icon:"/img/yapp/icon.svg"}];function wt(t){return t?'<svg class="ttl-sound-svg" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>':'<svg class="ttl-sound-svg" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>'}function St(t,s){return s?`
    <div class="ttl-switcher-menu" id="ttlSwitcherMenu" role="menu" aria-label="Switch Three Ten Labs game">
      <div class="ttl-switcher-kicker">Yet Another Games</div>
      ${j.map(e=>{const l=e.id===t,o=e.icon?`<img class="ttl-sw-icon" src="${e.icon}" alt="" width="30" height="30" />`:`<span class="ttl-sw-icon placeholder">${e.num}</span>`;if(!e.href)return`
            <div class="ttl-sw-item disabled" role="menuitem" aria-disabled="true">
              ${o}
              <div class="ttl-sw-copy">
                <div class="ttl-sw-name">${e.name}</div>
                <div class="ttl-sw-sub">${v(u(e.taglineKey))}</div>
              </div>
              <span class="ttl-sw-badge">${v(u("soon"))}</span>
            </div>
          `;const i=Y(N(),e.href);return`
          <a class="ttl-sw-item ${l?"current":""}" href="${i}" role="menuitem" ${l?'aria-current="page"':""}>
            ${o}
            <div class="ttl-sw-copy">
              <div class="ttl-sw-name">${e.name}</div>
              <div class="ttl-sw-sub">${v(u(e.taglineKey))}</div>
            </div>
            ${l?`<span class="ttl-sw-badge active">${v(u("playing"))}</span>`:'<span class="ttl-sw-arrow" aria-hidden="true">→</span>'}
          </a>
        `}).join("")}
    </div>
  `:""}const kt='<svg class="ttl-sw-chev" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="5 7.5 10 12.5 15 7.5"/></svg>',q='<svg class="ttl-guide-svg" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',$t='<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>',Ct='<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>',U='<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><path d="M16.36 12.76c-.02-2.06 1.68-3.05 1.76-3.1-.96-1.4-2.45-1.59-2.98-1.61-1.26-.13-2.47.75-3.11.75-.64 0-1.63-.73-2.68-.71-1.38.02-2.66.8-3.37 2.04-1.44 2.5-.37 6.2 1.03 8.23.69.99 1.5 2.11 2.58 2.07 1.04-.04 1.43-.67 2.68-.67 1.25 0 1.61.67 2.7.65 1.12-.02 1.82-1.01 2.5-2.01.79-1.15 1.11-2.27 1.13-2.33-.02-.01-2.22-.85-2.24-3.31zM14.3 6.32c.57-.69.96-1.65.85-2.61-.82.03-1.82.55-2.41 1.24-.53.61-.99 1.59-.86 2.53.92.07 1.85-.47 2.42-1.16z"/></svg>',F='<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58v3h3.86c2.26-2.09 3.56-5.17 3.56-8.82z"/><path fill="#34A853" d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.86-3c-1.08.72-2.45 1.16-4.07 1.16-3.13 0-5.78-2.11-6.73-4.96H1.29v3.09C3.26 21.3 7.31 24 12 24z"/><path fill="#FBBC05" d="M5.27 14.29A7.25 7.25 0 0 1 4.89 12c0-.8.14-1.57.38-2.29V6.62H1.29A11.99 11.99 0 0 0 0 12c0 1.94.46 3.77 1.29 5.38l3.98-3.09z"/><path fill="#EA4335" d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.98 3.09c.95-2.85 3.6-4.96 6.73-4.96z"/></svg>',J='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="8" r="4"/><path d="M4 20c1.6-3.6 4.4-5.4 8-5.4s6.4 1.8 8 5.4"/></svg>';function Tt(t,s){const e=t==="apple"?U:t==="google"?F:J,l=t==="apple"?"Apple":t==="google"?"Google":"Account",o=s.trim();return`
    <div class="ttl-account-strip">
      <span class="ttl-account-badge">${e}<span>${l}</span></span>
      <span class="ttl-account-email" title="${v(o||l)}">${o?v(o):v(u("signed_in_with",{provider:l}))}</span>
    </div>
  `}function Lt(t,s){return t?s==="prod"?u("global"):`${u("global")} · ${s}`:u("offline")}function At(){return`${q}<span class="ttl-guide-full">${v(u("how_to_play"))}</span><span class="ttl-guide-short">${v(u("guide"))}</span>`}function xt(t){if(!t)return"";const s=t.isDaily?u("switch_daily_title"):u("switch_free_title"),e=t.isDaily?u("switch_daily_body",{tier:t.currentTierLabel}):u("switch_free_body");return`
    <div class="ttl-confirm-backdrop" id="switchConfirmBackdrop" role="dialog" aria-modal="true" aria-labelledby="ttlConfirmTitle">
      <div class="ttl-confirm-card">
        <h2 id="ttlConfirmTitle">${v(s)}</h2>
        <p>${v(e)}</p>
        <div class="ttl-confirm-actions">
          <button type="button" class="ttl-confirm-btn primary" id="btnConfirmKeepPlaying">${v(u("keep_playing"))}</button>
          <button type="button" class="ttl-confirm-btn secondary" id="btnConfirmProceed">${v(t.actionLabel)}</button>
        </div>
      </div>
    </div>
  `}const A='<svg viewBox="0 0 24 24" width="52%" height="52%" aria-hidden="true"><path fill="currentColor" d="M12 1.8l3.09 6.26 6.91 1-5 4.87 1.18 6.88L12 17.56l-6.18 3.25L7 13.93 2 9.06l6.91-1L12 1.8z"/></svg>',Z='<svg viewBox="0 0 24 24" width="50%" height="50%" aria-hidden="true"><circle cx="12" cy="12" r="6.2" fill="currentColor"/></svg>',k='<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><path d="M12 3C16.2 3 19.5 6.1 19.5 10C19.5 12.7 17.5 14.8 14.9 15.5C17.5 16.7 18.8 18.8 17.9 21.2C15.8 20 13.7 19.4 12 19.4C10.3 19.4 8.2 20 6.1 21.2C5.2 18.8 6.5 16.7 9.1 15.5C6.5 14.8 4.5 12.7 4.5 10C4.5 6.1 7.8 3 12 3Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="9.2" cy="9.6" r="1.4" fill="currentColor"/><circle cx="14.8" cy="9.6" r="1.4" fill="currentColor"/><path d="M8.5 13.2Q12 15.4 15.5 13.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',$='<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="8.5" y="8.5" width="7" height="7" rx="1" fill="currentColor"/></svg>',C='<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><rect x="6.5" y="3.5" width="4" height="7.5" rx="2" fill="currentColor"/><rect x="6.5" y="13" width="4" height="7.5" rx="2" fill="currentColor"/><rect x="13.5" y="3.5" width="4" height="7.5" rx="2" fill="currentColor"/><rect x="13.5" y="13" width="4" height="7.5" rx="2" fill="currentColor"/></svg>',P='<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><path fill="currentColor" d="M12 2.5L20.5 12L12 21.5L3.5 12L12 2.5Z"/><circle cx="12" cy="12" r="3.2" fill="#fbf8f0"/></svg>',_='<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><path fill="currentColor" d="M12 3.5C14.2 7.2 14.8 10.6 12 15C9.2 10.6 9.8 7.2 12 3.5Z"/><path fill="currentColor" opacity="0.82" d="M12 15C15 11.4 18.2 10 20.5 11.2C18.6 14.8 15.6 16.8 12 16.8C8.4 16.8 5.4 14.8 3.5 11.2C5.8 10 9 11.4 12 15Z"/><path d="M7.5 19.2H16.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',Q=[{kicker:"Step 1 of 3 · The Goal",title:"Land the red ★ puck on the red ★ target",body:"Swipe any puck (or tap a dot) to slide it. Pucks never stop mid-grid—they glide straight until they hit a dark wall or another puck.",stageHtml:`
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
    `},{kicker:"Step 3 of 3 · Scoring",title:"Find the shortest route (Optimal)",body:"Every board has an exact shortest solution. Matching Optimal with fewer undos earns top Daily points—and Yesterday’s Optimal unlocks at midnight ET.",stageHtml:`
      <div class="tut-stage tut-score-stage">
        <div class="tut-score-card">
          <span class="tut-score-tag">★ OPTIMAL SOLUTION</span>
          <div class="tut-score-nums">
            <div><small>MOVES</small><b>6</b></div>
            <div class="tut-eq">=</div>
            <div><small>OPTIMAL</small><b class="red">6</b></div>
            <div><small>TIERS</small><b>E · M · H</b></div>
          </div>
          <div class="tut-score-sub">Yesterday's Optimal unlocks each day at midnight ET so you can learn new bank-shot lines.</div>
        </div>
      </div>
    `}],X=[{kicker:"Step 1 of 3 · The Goal",title:"Stack descending in different colors",body:"Clear every tile off the table. Drag numbered tiles onto a higher number of a different color (like Blue 6 on Red 7). Valid runs move together, and Free Cells hold 1 spare card each.",stageHtml:`
      <div class="tut-stage tut-yads-stage">
        <div class="tut-yads-demo-stack">
          <div class="tut-dcol">
            <div class="tut-dtile ink"><div class="th"><span>8</span><span class="ts">${P}</span></div><div class="tm">${P}</div></div>
            <div class="tut-dtile red"><div class="th"><span>7</span><span class="ts">${$}</span></div><div class="tm">${$}</div></div>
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
              <span class="tut-dfree-locked"><span style="width:20px;height:20px;display:block;">${k}</span><b>中 LOCKED</b></span>
            </div>
            <div class="tut-dlock-btn anim-yads-lock-btn">中 LOCK</div>
          </div>
          <div class="tut-dragon-row">
            <div class="tut-dtile sm drg anim-yads-fly-1"><div class="th"><span>中</span></div><div class="tm">${k}</div></div>
            <div class="tut-dtile sm drg anim-yads-fly-2"><div class="th"><span>中</span></div><div class="tm">${k}</div></div>
            <div class="tut-dtile sm drg anim-yads-fly-3"><div class="th"><span>中</span></div><div class="tm">${k}</div></div>
            <div class="tut-dtile sm drg anim-yads-fly-4"><div class="th"><span>中</span></div><div class="tm">${k}</div></div>
          </div>
        </div>
      </div>
    `},{kicker:"Step 3 of 3 · Clearing the Table",title:"1–9 & Lotus clear automatically",body:"Once uncovered, the Lotus and safe 1–9 cards glide up to the top slots automatically. Double-tap any tile for a quick move, or use Hint to preview productive moves.",stageHtml:`
      <div class="tut-stage tut-yads-stage">
        <div class="tut-collect-demo">
          <div class="tut-collect-top">
            <div class="tut-fslot lotus"><span style="width:22px;height:22px;display:block;">${_}</span><small>Lotus</small></div>
            <div class="tut-fslot red"><span style="width:20px;height:20px;display:block;">${$}</span><small>1 → 9</small></div>
            <div class="tut-fslot blue"><span style="width:20px;height:20px;display:block;">${C}</span><small>1 → 9</small></div>
          </div>
          <div class="tut-collect-from">
            <div class="tut-dtile sm flower anim-yads-glide-lotus"><div class="th"><span>✦</span></div><div class="tm">${_}</div></div>
            <div class="tut-dtile sm red anim-yads-glide-one"><div class="th"><span>1</span></div><div class="tm">${$}</div></div>
            <div class="tut-dtile sm blue anim-yads-glide-two"><div class="th"><span>1</span></div><div class="tm">${C}</div></div>
          </div>
        </div>
      </div>
    `}],tt=[{kicker:"Step 1 of 3 · The Goal",title:"Draw one unbroken line from 1 to the end",body:"Press on circle 1 and drag horizontally or vertically (no diagonals) through every numbered circle in exact order: 1 → 2 → 3 → …",stageHtml:`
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
          <span class="tut-score-tag">★ FLAWLESS SINGLE STROKE</span>
          <div class="tut-score-nums">
            <div><small>GRIDS</small><b>5×5 · 6×6 · 7×7</b></div>
            <div><small>BACKTRACKS</small><b class="red">0</b></div>
          </div>
          <div class="tut-score-sub">Yesterday's Solution unlocks each day at midnight ET so you can inspect tricky routes.</div>
        </div>
      </div>
    `}];function Mt(t){if(!t.open)return"";const s=t.gameId==="yarp"?Q:t.gameId==="yads"?X:tt,e=Math.max(0,Math.min(s.length-1,t.step)),l=s[e],o=e===s.length-1,i=`tut_${t.gameId}_${e+1}_title`,a=`tut_${t.gameId}_${e+1}_body`,c=u(i),d=u(a),r=`${e+1} / ${s.length}`,n=`${u("how_to_play")} ${t.gameId.toUpperCase()}`;return`
    <div class="ttl-tut-backdrop" id="tutorialBackdrop" role="dialog" aria-modal="true" aria-label="${v(n)}">
      <div class="ttl-tut-card">
        <div class="ttl-tut-head">
          <div>
            <span class="tag">${r}</span>
            <h2>${v(c)}</h2>
          </div>
          <button type="button" class="ttl-tut-close" id="btnCloseTutorial" aria-label="${v(u("close"))}">✕</button>
        </div>

        ${l.stageHtml}

        <p class="ttl-tut-body">${v(d)}</p>

        <div class="ttl-tut-foot">
          <div class="ttl-tut-dots" aria-hidden="true">
            ${s.map((y,g)=>`<button type="button" class="ttl-tut-dot ${g===e?"active":""}" data-tut-step="${g}" aria-label="${g+1}"></button>`).join("")}
          </div>
          <div class="ttl-tut-nav">
            ${e>0?`<button type="button" class="ttl-tut-btn" id="btnTutPrev">← ${v(u("back"))}</button>`:""}
            <button type="button" class="ttl-tut-btn primary" id="${o?"btnTutDone":"btnTutNext"}">
              ${v(o?u("play_now"):`${u("next")} →`)}
            </button>
          </div>
        </div>
      </div>
    </div>
  `}const S={easy:"Easy",medium:"Medium",hard:"Hard"},x=["easy","medium","hard"],et=["🔴","🔵","🟢","🟡"],st={red:"🔴",green:"🟢",white:"⚪"},D={easy:["red"],medium:["red","green"],hard:["red","green","white"]},lt='<svg class="ttl-share-svg" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 12v7a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-7"/><polyline points="16 6 12 2 8 6"/><line x1="12" y1="2" x2="12" y2="15"/></svg>';function M(t,s){return t==="yarp"||t==="yads"?s.moves<=s.optimal:s.moves===0&&s.resets===0}function it(t){if(!t||t.length===0)return"";const s=16,l=t.slice(0,s).map(o=>et[o]??"⚪").join("");return t.length>s?`${l}…⭐`:`${l}⭐`}function at(t,s){const e=D[t];return`🐉 ${(s&&s.length===e.length?s:e).map(o=>st[o]).join("")}`}function ot(t,s,e=0){const l=Math.max(1,t-1);if(s&&s.length===l)return`${s.map(c=>c<=0?"🟨":c===1?"🟧":"🟥").join("")}⚡`;if(e===0)return`${"🟨".repeat(l)}⚡`;const o=Math.min(l,e),i=Math.max(0,l-o);return`${"🟨".repeat(i)}${"🟧".repeat(o)}⚡`}function B(t){const s=S[t.tier];if(t.gameId==="yarp"){const d=t.moves<=t.optimal,r=t.mode==="daily"?`Y.A.R.P. #${t.puzzleNumber} · ${s}`:`Y.A.R.P. · ${s}`,n=it(t.movePucks),y=`${t.moves}/${t.optimal}${d?" ★":""} · ${w(t.elapsedSec)} · ${t.score.toLocaleString()} pts`,g=t.mode==="daily"?"yetanother.games/yarp":`https://yetanother.games/yarp/?seed=${encodeURIComponent(t.seed)}&tier=${t.tier}`;return n?[r,n,y,g].join(`
`):[r,y,g].join(`
`)}if(t.gameId==="yads"){const d=t.moves<=t.parMoves,r=t.mode==="daily"?`Y.A.D.S. #${t.puzzleNumber} · ${s}`:`Y.A.D.S. · ${s}`,n=at(t.tier,t.dragonOrder),y=`${t.moves} moves${d?" ★":""} · ${w(t.elapsedSec)} · ${t.score.toLocaleString()} pts`,g=t.mode==="daily"?"yetanother.games/yads":`https://yetanother.games/yads/?seed=${encodeURIComponent(t.seed)}&tier=${t.tier}`;return[r,n,y,g].join(`
`)}const e=t.backtracks===0&&t.resets===0,l=t.mode==="daily"?`Y.A.P.P. #${t.puzzleNumber} · ${s}`:`Y.A.P.P. · ${s}`,o=ot(t.waypoints,t.legTrims,t.backtracks),i=e?"★":`· ${t.backtracks} ${t.backtracks===1?"trim":"trims"}`,a=`${w(t.elapsedSec)} ${i} · ${t.score.toLocaleString()} pts`,c=t.mode==="daily"?"yetanother.games/yapp":`https://yetanother.games/yapp/?seed=${encodeURIComponent(String(t.seed))}&tier=${t.tier}`;return[l,o,a,c].join(`
`)}function Et(t,s,e){const o=[{gameId:"yarp",label:"Y.A.R.P."},{gameId:"yads",label:"Y.A.D.S."},{gameId:"yapp",label:"Y.A.P.P."}].map(({gameId:n,label:y})=>{const h=new H(n,void 0).getDayCompletions(t);let f=0,p=0,m=0;for(const L of x){const b=h[L];b&&(f+=1,M(n,b)&&(p+=1),m+=b.score)}return{gameId:n,label:y,tiers:h,completedCount:f,perfectCount:p,totalScore:m}}),a=new K(void 0).getState().currentStreak,c=o.reduce((n,y)=>n+y.completedCount,0),d=o.filter(n=>n.completedCount>0).length,r=o.reduce((n,y)=>n+y.totalScore,0);return{dateKey:t,puzzleNumber:s,streak:a,games:o,totalTiersCompleted:c,gamesPlayedCount:d,totalScore:r}}function R(t){const s=t.streak>=2?` 🔥${t.streak}`:"",e=[`Yet Another Games #${t.puzzleNumber}${s}`];for(const l of t.games){const o=l.gameId==="yarp"?"🟦":l.gameId==="yapp"?"🟨":"🟩",i=l.gameId==="yapp"?"🟧":"🟩",a=x.map(c=>{const d=l.tiers[c];return d?M(l.gameId,d)?o:i:"⬜"}).join("");e.push(`${l.label}  ${a}`)}return e.push(`${t.totalScore.toLocaleString()} pts · yetanother.games`),e.join(`
`)}function T(t,s,e,l,o,i){t.beginPath(),t.moveTo(s+i,e),t.arcTo(s+l,e,s+l,e+o,i),t.arcTo(s+l,e+o,s,e+o,i),t.arcTo(s,e+o,s,e,i),t.arcTo(s,e,s+l,e,i),t.closePath()}function I(t,s,e,l,o){t.beginPath();for(let i=0;i<10;i++){const a=i%2===0?l:o,c=Math.PI/5*i-Math.PI/2,d=s+Math.cos(c)*a,r=e+Math.sin(c)*a;i===0?t.moveTo(d,r):t.lineTo(d,r)}t.closePath()}function nt(t,s,e,l){t.width=1080,t.height=640;const a=t.getContext("2d");if(!a)return;const c='"JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace',d='"Plus Jakarta Sans", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif';if(s==="today"&&l){ht(a,1080,640,l,d,c);return}const n={yarp:{bg:"#131823",accent:"#38bdf8",border:"rgba(148,163,184,0.2)",name:"Y.A.R.P."},yads:{bg:"#0f2d25",accent:"#f6c963",border:"rgba(246,201,99,0.22)",name:"Y.A.D.S."},yapp:{bg:"#101b30",accent:"#fbbf24",border:"rgba(251,191,36,0.22)",name:"Y.A.P.P."}}[e.gameId];a.fillStyle=n.bg,a.fillRect(0,0,1080,640),T(a,36,36,1008,568,26),a.strokeStyle=n.border,a.lineWidth=2,a.stroke(),a.fillStyle="#ffffff",a.font=`800 44px ${d}`,a.textAlign="left",a.textBaseline="middle",a.fillText(n.name,80,112);const y=e.mode==="daily"?`#${e.puzzleNumber} · ${S[e.tier]}`:`${S[e.tier]}`;a.textAlign="right",a.font=`700 28px ${c}`,a.fillStyle=n.accent,a.fillText(y,1e3,112);const g=e.gameId==="yarp"?e.moves<=e.optimal:e.gameId==="yads"?e.moves<=e.parMoves:e.backtracks===0&&e.resets===0;a.textAlign="left",a.font=`800 76px ${c}`,a.fillStyle="#ffffff",a.fillText(`${e.score.toLocaleString()} pts`,80,224);const h=e.gameId==="yarp"?`${e.moves}/${e.optimal} moves${g?" ★":""}  ·  ${w(e.elapsedSec)}`:e.gameId==="yads"?`${e.moves} moves${rt(e.moves,e.parMoves)}  ·  ${w(e.elapsedSec)}`:`${w(e.elapsedSec)}  ·  ${g?"Flawless ★":`${e.backtracks} ${e.backtracks===1?"trim":"trims"}`}`;a.font=`600 28px ${c}`,a.fillStyle="#cbd5e1",a.fillText(h,80,294),e.gameId==="yarp"?dt(a,80,360,920,140,e):e.gameId==="yads"?ct(a,80,360,920,140,e,d):ut(a,80,360,920,140,e,c),a.textAlign="right",a.font=`700 24px ${c}`,a.fillStyle="#94a3b8",a.fillText(`yetanother.games/${e.gameId}`,1e3,560)}function rt(t,s){return t<=s?" ★":""}function dt(t,s,e,l,o,i){const c=(i.movePucks&&i.movePucks.length>0?i.movePucks:[1,2,0]).slice(0,12),d=["#d93829","#1f64a8","#15803d","#d97706"],r=c.length+1,n=r>10?22:28,y=r>10?14:20,g=r*(n*2)+(r-1)*y;let h=s+(l-g)/2+n;const f=e+o/2;t.strokeStyle="rgba(148, 163, 184, 0.3)",t.lineWidth=4,t.beginPath(),t.moveTo(h,f),t.lineTo(h+(r-1)*(n*2+y),f),t.stroke();for(const p of c){if(t.beginPath(),t.arc(h,f,n,0,Math.PI*2),t.fillStyle=d[p]??"#64748b",t.fill(),t.fillStyle="#ffffff",p===0)I(t,h,f,n*.54,n*.25),t.fill();else if(p===1)t.beginPath(),t.arc(h,f,n*.3,0,Math.PI*2),t.fill();else if(p===2){const m=n*.52;t.fillRect(h-m/2,f-m/2,m,m)}else t.beginPath(),t.moveTo(h,f-n*.36),t.lineTo(h+n*.36,f+n*.3),t.lineTo(h-n*.36,f+n*.3),t.closePath(),t.fill();h+=n*2+y}t.beginPath(),t.arc(h,f,n+2,0,Math.PI*2),t.strokeStyle="#f6c963",t.lineWidth=3,t.stroke(),t.fillStyle="#f6c963",I(t,h,f,n*.56,n*.26),t.fill()}function ct(t,s,e,l,o,i,a){const c=D[i.tier],r=(i.dragonOrder&&i.dragonOrder.length===c.length?i.dragonOrder:c).map(m=>m==="red"?{glyph:"中",bg:"#7f1d1d",fg:"#fecaca",border:"#ef4444"}:m==="green"?{glyph:"發",bg:"#14532d",fg:"#bbf7d0",border:"#22c55e"}:{glyph:"白",bg:"#334155",fg:"#f8fafc",border:"#cbd5e1"}),n=104,y=104,g=36,h=r.length*n+(r.length-1)*g;let f=s+(l-h)/2;const p=e+(o-y)/2;for(const m of r)T(t,f,p,n,y,18),t.fillStyle=m.bg,t.fill(),t.strokeStyle=m.border,t.lineWidth=2.5,t.stroke(),t.textAlign="center",t.textBaseline="middle",t.fillStyle=m.fg,t.font=`800 44px ${a}`,t.fillText(m.glyph,f+n/2,p+y/2+2),f+=n+g}function ut(t,s,e,l,o,i,a){const c=Math.max(2,i.waypoints),d=c-1,r=i.legTrims&&i.legTrims.length===d?i.legTrims:Array(d).fill(0),n=40,g=(l-n*2)/d,h=e+o/2,f=c>=10?22:26;for(let p=0;p<d;p++){const m=s+n+p*g,L=s+n+(p+1)*g,b=r[p]??0;t.save(),t.lineWidth=b===0?10:7,t.lineCap="round",b===0?t.strokeStyle="#fbbf24":b===1?(t.strokeStyle="#fb923c",t.setLineDash([12,8])):(t.strokeStyle="#f87171",t.setLineDash([8,8])),t.beginPath(),t.moveTo(m+f-4,h),t.lineTo(L-f+4,h),t.stroke(),t.restore()}for(let p=0;p<c;p++){const m=s+n+p*g;t.beginPath(),t.arc(m,h,f,0,Math.PI*2),t.fillStyle="#1e293b",t.fill(),t.strokeStyle="#fbbf24",t.lineWidth=3.5,t.stroke(),t.textAlign="center",t.textBaseline="middle",t.font=`800 ${c>=10?19:22}px ${a}`,t.fillStyle="#fef3c7",t.fillText(String(p+1),m,h+1)}}function ht(t,s,e,l,o,i){t.fillStyle="#131823",t.fillRect(0,0,s,e),T(t,36,36,s-72,e-72,26),t.strokeStyle="rgba(148, 163, 184, 0.22)",t.lineWidth=2,t.stroke(),t.textAlign="left",t.textBaseline="middle",t.font=`800 38px ${o}`,t.fillStyle="#ffffff",t.fillText("Yet Another Games",80,108);const a=`#${l.puzzleNumber}${l.streak>=2?` · 🔥${l.streak}`:""}`;t.textAlign="right",t.font=`700 28px ${i}`,t.fillStyle="#f6c963",t.fillText(a,s-80,108);const c={yarp:{perf:"#38bdf8",clear:"#22c55e"},yads:{perf:"#f6c963",clear:"#34d399"},yapp:{perf:"#fbbf24",clear:"#fb923c"}};let d=186;for(const r of l.games){const n=c[r.gameId];t.textAlign="left",t.font=`800 32px ${o}`,t.fillStyle="#ffffff",t.fillText(r.label,80,d+42);let y=360;for(const g of x){const h=r.tiers[g],f=h?M(r.gameId,h):!1;T(t,y,d+16,92,52,12),h?(t.fillStyle=f?n.perf:n.clear,t.fill(),t.fillStyle="#0f172a"):(t.fillStyle="rgba(255, 255, 255, 0.06)",t.fill(),t.fillStyle="#64748b"),t.textAlign="center",t.font=`800 20px ${i}`,t.fillText(h?f?`${S[g][0]} ★`:`${S[g][0]} ✓`:S[g][0],y+46,d+43),y+=108}t.textAlign="right",t.font=`700 28px ${i}`,t.fillStyle=r.completedCount>0?"#f8fafc":"#475569",t.fillText(r.completedCount>0?`${r.totalScore.toLocaleString()} pts`:"—",s-80,d+43),d+=110}t.textAlign="left",t.font=`800 28px ${i}`,t.fillStyle="#f6c963",t.fillText(`${l.totalScore.toLocaleString()} pts`,80,560),t.textAlign="right",t.font=`700 24px ${i}`,t.fillStyle="#94a3b8",t.fillText("yetanother.games",s-80,560)}function z(){return typeof navigator<"u"&&typeof navigator.share=="function"}function Pt(t){if(!t.open||!t.input)return"";const s=t.input.mode==="daily"&&!!(t.summary&&t.summary.totalTiersCompleted>=2),e=s?t.scope:"puzzle",l=e==="today"&&t.summary?R(t.summary):B(t.input),o=z();return`
    <div class="ttl-share-backdrop" id="ttlShareBackdrop" role="dialog" aria-modal="true" aria-labelledby="ttlShareTitle">
      <div class="ttl-share-modal">
        <div class="ttl-share-head">
          <h2 id="ttlShareTitle">${v(u("share"))}</h2>
          <button type="button" class="ttl-share-close" id="btnCloseShare" aria-label="${v(u("close"))}">✕</button>
        </div>

        ${s?`
          <div class="ttl-share-tabs" role="tablist">
            <button type="button" class="ttl-share-tab ${e==="puzzle"?"active":""}" data-share-scope="puzzle" role="tab">
              ${v(u("this_puzzle"))}
            </button>
            <button type="button" class="ttl-share-tab ${e==="today"?"active":""}" data-share-scope="today" role="tab">
              ${v(u("todays_card"))}
            </button>
          </div>
        `:""}

        <pre class="ttl-share-text" id="ttlShareTextPreview">${v(l)}</pre>

        <div class="ttl-share-actions">
          ${o?`
                <button type="button" class="ttl-share-btn primary" id="btnShareNative">${lt} ${v(u("share"))}</button>
                <button type="button" class="ttl-share-btn secondary" id="btnShareCopyText">${v(t.copied?u("copied"):u("copy"))}</button>
              `:`
                <button type="button" class="ttl-share-btn primary" id="btnShareCopyText">${v(t.copied?u("copied"):u("copy_result"))}</button>
                <button type="button" class="ttl-share-btn secondary" id="btnShareImage">${v(t.savedImage?u("saved_png"):u("save_image"))}</button>
              `}
        </div>
      </div>
    </div>
  `}function vt(t,s){const e=t.toDataURL("image/png"),l=document.createElement("a");l.href=e,l.download=s,document.body.appendChild(l),l.click(),l.remove()}function _t(t){if(!t.open||!t.input)return;const e=t.input.mode==="daily"&&!!(t.summary&&t.summary.totalTiersCompleted>=2)?t.scope:"puzzle",l=e==="today"&&t.summary?R(t.summary):B(t.input),o=e==="today"?`yetanother-daily-${t.input.puzzleNumber}.png`:`${t.input.gameId}-${t.input.mode==="daily"?`daily-${t.input.puzzleNumber}`:"free"}-${t.input.tier}.png`;t.root.querySelector("#btnCloseShare")?.addEventListener("click",t.onClose),t.root.querySelector("#ttlShareBackdrop")?.addEventListener("click",i=>{i.target.id==="ttlShareBackdrop"&&t.onClose()}),t.root.querySelectorAll("[data-share-scope]").forEach(i=>{i.addEventListener("click",()=>{const a=i.dataset.shareScope==="today"?"today":"puzzle";a!==e&&t.onScopeChange(a)})}),t.root.querySelector("#btnShareCopyText")?.addEventListener("click",async()=>{try{await navigator.clipboard.writeText(l),t.onTrackShare(),t.onCopied()}catch{const i=document.createElement("textarea");i.value=l,i.style.position="fixed",i.style.opacity="0",document.body.appendChild(i),i.select();try{document.execCommand("copy"),t.onTrackShare(),t.onCopied()}catch{}i.remove()}}),t.root.querySelector("#btnShareNative")?.addEventListener("click",async()=>{if(z())try{await navigator.share({text:l}),t.onTrackShare()}catch{}}),t.root.querySelector("#btnShareImage")?.addEventListener("click",()=>{const i=document.createElement("canvas");nt(i,e,t.input,t.summary),vt(i,o),t.onTrackShare(),t.onSavedImage()})}function It(t){let s=2166136261;for(let e=0;e<t.length;e++)s^=t.charCodeAt(e),s=Math.imul(s,16777619);return s>>>0}function Dt(t){let s=t>>>0;return function(){s|=0,s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Bt(t="FREE"){const s="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let e=`${t}-`;for(let l=0;l<5;l++)e+=s[Math.floor(Math.random()*s.length)];return e}export{kt as C,$t as P,lt as S,mt as a,Ct as b,St as c,At as d,wt as e,Lt as f,Mt as g,It as h,Pt as i,xt as j,Tt as k,Et as l,Dt as m,_t as n,pt as p,Bt as r,bt as w};
