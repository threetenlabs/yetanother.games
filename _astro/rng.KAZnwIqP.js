import{g as k,a as C,n as S}from"./analytics.BN3pzeuF.js";const x={playful:"#2e2a55",difficulty:"#8c2232",milestone:"#2d6189",skill:"#387659",daily:"#b08232"},b=[{id:"yarp_first_bank",scope:"yarp",name:"First Ricochet",category:"milestone",criteria:"Complete your first Y.A.R.P. Daily puzzle.",flavor:"Off the wall and right on target.",motif:"target",cartouche:"I"},{id:"yarp_optimal",scope:"yarp",name:"Dead Reckoning",category:"skill",criteria:"Solve any Y.A.R.P. Daily in the exact optimal moves.",flavor:"Not a single wasted slide.",motif:"star"},{id:"yarp_clean_run",scope:"yarp",name:"Measured Twice",category:"skill",criteria:"Solve a Y.A.R.P. Daily with zero resets.",flavor:"Looked ahead before touching a puck.",motif:"compass"},{id:"yarp_hard_clear",scope:"yarp",name:"Heavy Machinery",category:"difficulty",criteria:"Complete a Hard Y.A.R.P. Daily puzzle.",flavor:"Four pucks, zero panic.",motif:"shield",cartouche:"H"},{id:"yarp_hard_optimal",scope:"yarp",name:"Blueprint Perfect",category:"difficulty",criteria:"Solve a Hard Y.A.R.P. Daily in the exact optimal moves.",flavor:"Saw the whole line before move one.",motif:"crown",cartouche:"★"},{id:"yarp_triple_sweep",scope:"yarp",name:"Triple Ricochet",category:"daily",criteria:"Complete Easy, Medium, and Hard Y.A.R.P. Dailies on the same day.",flavor:"Three for three before midnight Eastern.",motif:"triple",cartouche:"3/3"},{id:"yads_first_seal",scope:"yads",name:"First Seal",category:"milestone",criteria:"Complete your first Y.A.D.S. Daily deal.",flavor:"The dragons bow to a steady hand.",motif:"lotus",cartouche:"I"},{id:"yads_under_par",scope:"yads",name:"Master of the Table",category:"skill",criteria:"Clear any Y.A.D.S. Daily deal at or under par moves.",flavor:"Every tile placed with intent.",motif:"star"},{id:"yads_clean_table",scope:"yads",name:"No Takebacks",category:"skill",criteria:"Win a Y.A.D.S. Daily with zero undos and zero restarts.",flavor:"Read the whole tableau before drawing.",motif:"compass"},{id:"yads_speed_clear",scope:"yads",name:"Swift Jade",category:"playful",criteria:"Win a Medium or Hard Y.A.D.S. Daily in under 2 minutes.",flavor:"Tiles clicking like rain on stone.",motif:"bolt",cartouche:"2M"},{id:"yads_dragon_tamer",scope:"yads",name:"Dragon Tamer",category:"difficulty",criteria:"Complete a Hard (3-Dragon) Y.A.D.S. Daily deal.",flavor:"All three imperial seals locked away.",motif:"dragon",cartouche:"3🐉"},{id:"yads_triple_sweep",scope:"yads",name:"Imperial Sweep",category:"daily",criteria:"Complete Easy, Medium, and Hard Y.A.D.S. Dailies on the same day.",flavor:"Cleared every table before midnight Eastern.",motif:"crown",cartouche:"3/3"},{id:"yapp_first_path",scope:"yapp",name:"First Circuit",category:"milestone",criteria:"Complete your first Y.A.P.P. Daily puzzle.",flavor:"One unbroken trace from start to finish.",motif:"path",cartouche:"I"},{id:"yapp_flawless",scope:"yapp",name:"Single Stroke",category:"skill",criteria:"Solve any Y.A.P.P. Daily with zero backtracks and zero resets.",flavor:"Never lifted the pen once.",motif:"star"},{id:"yapp_speed_run",scope:"yapp",name:"Live Wire",category:"playful",criteria:"Complete a Medium or Hard Y.A.P.P. Daily in under 60 seconds.",flavor:"Current finds the path of least resistance.",motif:"bolt",cartouche:"1M"},{id:"yapp_hard_clear",scope:"yapp",name:"Master Drafter",category:"difficulty",criteria:"Complete a Hard (7×7) Y.A.P.P. Daily puzzle.",flavor:"Forty-nine squares, ten waypoints, one line.",motif:"shield",cartouche:"7×7"},{id:"yapp_hard_flawless",scope:"yapp",name:"Copper Perfection",category:"difficulty",criteria:"Solve a Hard (7×7) Y.A.P.P. Daily with zero backtracks and zero resets.",flavor:"Traced the entire blueprint in your head first.",motif:"crown",cartouche:"★"},{id:"yapp_triple_sweep",scope:"yapp",name:"Full Circuit",category:"daily",criteria:"Complete Easy, Medium, and Hard Y.A.P.P. Dailies on the same day.",flavor:"Closed all three loops before midnight Eastern.",motif:"triple",cartouche:"3/3"},{id:"studio_streak_3",scope:"studio",name:"Warming Up",category:"daily",criteria:"Reach a 3-day Three Ten Labs Daily streak across any games.",flavor:"A morning ritual starts taking shape.",motif:"flame",cartouche:"3D"},{id:"studio_streak_7",scope:"studio",name:"Lab Regular",category:"daily",criteria:"Reach a 7-day Three Ten Labs Daily streak across any games.",flavor:"Your bench in the lab stays warm.",motif:"flame",cartouche:"7D"},{id:"studio_polymath",scope:"studio",name:"Cross-Trained",category:"playful",criteria:"Complete a Daily in 2 different Three Ten games on the same day.",flavor:"More than one cartridge in the slot.",motif:"grid",cartouche:"2×"},{id:"studio_hat_trick",scope:"studio",name:"Lab Sweep",category:"daily",criteria:"Complete a Daily in 3 different Three Ten web games on the same day.",flavor:"Ricochet, dragons, and circuits — all in one day.",motif:"crown",cartouche:"3×"},{id:"studio_10_dailies",scope:"studio",name:"Double Digits",category:"milestone",criteria:"Complete 10 Daily puzzles across Three Ten Labs games.",flavor:"Ten clean solves on the ledger.",motif:"tally",cartouche:"10"}],m=Object.fromEntries(b.map(a=>[a.id,a]));function R(a){return b.filter(t=>t.scope===a||t.scope==="studio")}const _={target:'<circle cx="100" cy="96" r="32" fill="none" stroke="currentColor" stroke-width="5"/><circle cx="100" cy="96" r="16" fill="none" stroke="currentColor" stroke-width="4"/><circle cx="100" cy="96" r="6" fill="currentColor"/><path d="M100 52V66M100 126V140M56 96H70M130 96H144" stroke="currentColor" stroke-width="4" stroke-linecap="round"/>',star:'<path d="M100 54L112 82L142 85L119 105L126 135L100 119L74 135L81 105L58 85L88 82Z" fill="currentColor"/>',triple:'<circle cx="72" cy="108" r="14" fill="currentColor"/><circle cx="100" cy="74" r="14" fill="currentColor"/><circle cx="128" cy="108" r="14" fill="currentColor"/><path d="M72 108L100 74L128 108" fill="none" stroke="currentColor" stroke-width="4"/>',flame:'<path d="M100 52C100 52 130 78 130 105C130 122 117 136 100 136C83 136 70 122 70 105C70 92 78 80 86 72C86 84 93 88 96 86C94 72 100 52 100 52Z" fill="currentColor"/>',grid:'<rect x="64" y="60" width="30" height="30" rx="4" fill="currentColor"/><rect x="106" y="60" width="30" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="5"/><rect x="64" y="102" width="30" height="30" rx="4" fill="none" stroke="currentColor" stroke-width="5"/><rect x="106" y="102" width="30" height="30" rx="4" fill="currentColor"/>',bolt:'<path d="M108 52L68 102H98L90 140L132 88H102L108 52Z" fill="currentColor"/>',shield:'<path d="M100 54L134 66V98C134 118 119 132 100 140C81 132 66 118 66 98V66L100 54Z" fill="none" stroke="currentColor" stroke-width="6"/><path d="M100 68L120 75V97C120 110 111 120 100 126C89 120 80 110 80 97V75L100 68Z" fill="currentColor"/>',crown:'<path d="M62 124L70 76L92 98L100 64L108 98L130 76L138 124H62Z" fill="currentColor"/><rect x="62" y="129" width="76" height="8" rx="3" fill="currentColor"/>',compass:'<circle cx="100" cy="96" r="34" fill="none" stroke="currentColor" stroke-width="5"/><polygon points="100,64 111,96 100,104 89,96" fill="currentColor"/><polygon points="100,128 111,96 100,88 89,96" fill="none" stroke="currentColor" stroke-width="3.5"/>',tally:'<path d="M72 64V128M90 64V128M108 64V128M126 64V128M62 114L138 78" stroke="currentColor" stroke-width="7" stroke-linecap="round"/>',dragon:'<path d="M100 52C118 52 132 66 132 84C132 96 123 105 112 108C124 114 130 124 126 136C116 130 107 127 100 127C93 127 84 130 74 136C70 124 76 114 88 108C77 105 68 96 68 84C68 66 82 52 100 52Z" fill="none" stroke="currentColor" stroke-width="5.5"/><circle cx="88" cy="82" r="5" fill="currentColor"/><circle cx="112" cy="82" r="5" fill="currentColor"/><path d="M84 100Q100 110 116 100" fill="none" stroke="currentColor" stroke-width="4.5" stroke-linecap="round"/>',lotus:'<path d="M100 54C112 72 116 90 100 114C84 90 88 72 100 54Z" fill="currentColor"/><path d="M100 114C116 96 132 88 142 94C132 112 118 122 100 122C82 122 68 112 58 94C68 88 84 96 100 114Z" fill="none" stroke="currentColor" stroke-width="5"/><path d="M74 130H126" stroke="currentColor" stroke-width="5" stroke-linecap="round"/>',path:'<path d="M68 124V72H100V124H132V72" fill="none" stroke="currentColor" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/><circle cx="68" cy="124" r="10" fill="currentColor"/><circle cx="100" cy="98" r="8" fill="#f4efe4" stroke="currentColor" stroke-width="5"/><circle cx="132" cy="72" r="10" fill="currentColor"/>'};function O(a,t,e=56){const i=x[a.category],r=t?`color:${i};`:`color:${i};filter:grayscale(1);opacity:0.46;`;return`
    <svg width="${e}" height="${e}" viewBox="0 0 200 200" style="${r}" aria-hidden="true">
      <circle cx="100" cy="100" r="95" fill="${i}"/>
      <circle cx="100" cy="100" r="88" fill="none" stroke="#f4efe4" stroke-width="3" stroke-dasharray="3 6.2"/>
      <circle cx="100" cy="100" r="80" fill="#f4efe4"/>
      <circle cx="100" cy="100" r="74" fill="none" stroke="${i}" stroke-width="1.8" opacity="0.65"/>
      <g>${_[a.motif]}</g>
      ${a.cartouche?`<rect x="74" y="152" width="52" height="22" rx="11" fill="#f4efe4" stroke="${i}" stroke-width="2.2"/>
             <text x="100" y="167.5" text-anchor="middle" font-family="JetBrains Mono, monospace" font-size="13" font-weight="800" fill="${i}">${a.cartouche}</text>`:""}
    </svg>
  `}class z{constructor(t){this.key="ttl_studio_profile_v1",this.storage=t&&"storage"in t?t.storage??null:typeof localStorage<"u"?localStorage:null,this.now=t?.now??(()=>Date.now())}getState(){if(!this.storage)return y();try{const t=this.storage.getItem(this.key);if(!t)return y();const e=JSON.parse(t);return{currentStreak:e.currentStreak??0,bestStreak:e.bestStreak??0,lastActiveDate:e.lastActiveDate??null,totalDailies:e.totalDailies??0,gamesByDate:e.gamesByDate??{},earnedIds:e.earnedIds??{}}}catch{return y()}}saveState(t){if(this.storage)try{this.storage.setItem(this.key,JSON.stringify(t))}catch{}}recordDailyCompletion(t){const e=this.getState(),i=new Date(this.now()).toISOString();e.totalDailies+=1,e.lastActiveDate!==t.dateKey&&(e.lastActiveDate&&D(e.lastActiveDate,t.dateKey)?e.currentStreak+=1:e.currentStreak=1,e.bestStreak=Math.max(e.bestStreak,e.currentStreak),e.lastActiveDate=t.dateKey);const r=new Set(e.gamesByDate[t.dateKey]??[]);r.add(t.gameId),e.gamesByDate[t.dateKey]=Array.from(r);const s=[];if(t.gameId==="yarp")s.push("yarp_first_bank"),t.moves===t.optimal&&s.push("yarp_optimal"),t.resets===0&&s.push("yarp_clean_run"),t.tier==="hard"&&s.push("yarp_hard_clear"),t.tier==="hard"&&t.moves===t.optimal&&s.push("yarp_hard_optimal"),t.isTripleSweep&&s.push("yarp_triple_sweep");else if(t.gameId==="yads")s.push("yads_first_seal"),t.moves<=t.optimal&&s.push("yads_under_par"),t.resets===0&&(t.undos??0)===0&&s.push("yads_clean_table"),(t.tier==="medium"||t.tier==="hard")&&t.elapsedSec<120&&s.push("yads_speed_clear"),t.tier==="hard"&&s.push("yads_dragon_tamer"),t.isTripleSweep&&s.push("yads_triple_sweep");else if(t.gameId==="yapp"){s.push("yapp_first_path");const l=t.resets===0&&(t.undos??t.moves)===0;l&&s.push("yapp_flawless"),(t.tier==="medium"||t.tier==="hard")&&t.elapsedSec<60&&s.push("yapp_speed_run"),t.tier==="hard"&&s.push("yapp_hard_clear"),t.tier==="hard"&&l&&s.push("yapp_hard_flawless"),t.isTripleSweep&&s.push("yapp_triple_sweep")}e.currentStreak>=3&&s.push("studio_streak_3"),e.currentStreak>=7&&s.push("studio_streak_7"),r.size>=2&&s.push("studio_polymath"),r.size>=3&&s.push("studio_hat_trick"),e.totalDailies>=10&&s.push("studio_10_dailies");const n=[];for(const l of s)!e.earnedIds[l]&&m[l]&&(e.earnedIds[l]=i,n.push(m[l]));return this.saveState(e),{state:e,newlyEarned:n}}}function y(){return{currentStreak:0,bestStreak:0,lastActiveDate:null,totalDailies:0,gamesByDate:{},earnedIds:{}}}function D(a,t){const[e,i,r]=a.split("-").map(Number),[s,n,l]=t.split("-").map(Number);return Math.round((Date.UTC(s,n-1,l)-Date.UTC(e,i-1,r))/864e5)===1}const g="ttl_puzzles_muted_v1";class L{constructor(){this.ctx=null,this.muted=typeof localStorage<"u"&&localStorage.getItem(g)==="1"}isMuted(){return this.muted}toggleMute(){return this.muted=!this.muted,typeof localStorage<"u"&&localStorage.setItem(g,this.muted?"1":"0"),this.muted}getCtx(){if(this.muted||typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;t&&(this.ctx=new t)}return this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume().catch(()=>{}),this.ctx}tone(t,e,i="triangle",r=.06,s=0,n){const l=this.getCtx();if(!l)return;const o=l.currentTime+s,d=l.createOscillator(),c=l.createGain();d.type=i,d.frequency.setValueAtTime(t,o),n!==void 0&&d.frequency.exponentialRampToValueAtTime(Math.max(24,n),o+e),c.gain.setValueAtTime(1e-4,o),c.gain.linearRampToValueAtTime(r,o+.008),c.gain.exponentialRampToValueAtTime(1e-4,o+e),d.connect(c),c.connect(l.destination),d.start(o),d.stop(o+e+.02)}play(t){if(!this.muted)switch(t){case"select":this.tone(540,.055,"sine",.045,0,620);break;case"slide":this.tone(240,.09,"triangle",.05,0,420);break;case"bump":this.tone(175,.08,"triangle",.075,.07,82),this.tone(680,.045,"sine",.03,.075,440);break;case"undo":this.tone(360,.07,"sine",.045,0,240);break;case"win":this.tone(440,.14,"triangle",.065,0),this.tone(554.37,.14,"triangle",.065,.08),this.tone(659.25,.24,"sine",.07,.16);break;case"perfect":this.tone(523.25,.14,"triangle",.07,0),this.tone(659.25,.14,"triangle",.07,.08),this.tone(783.99,.16,"triangle",.07,.16),this.tone(1046.5,.34,"sine",.08,.24);break;case"tile":this.tone(320,.045,"triangle",.07,0,150),this.tone(920,.03,"sine",.035,.005,620);break;case"collect":this.tone(660,.08,"sine",.045,0,880);break;case"gong":this.tone(196,.42,"sine",.09,0,185),this.tone(392,.32,"triangle",.055,.01,384),this.tone(587.33,.24,"sine",.04,.025,580);break;case"step":this.tone(420,.042,"sine",.032,0,490);break;case"retract":this.tone(330,.045,"sine",.03,0,265);break}}playWaypoint(t){if(this.muted)return;const e=[392,440,493.88,587.33,659.25,783.99,880,987.77,1174.66,1318.51],i=e[Math.max(0,Math.min(e.length-1,t-1))];this.tone(i,.14,"triangle",.06,0,i*1.015),this.tone(i*2,.08,"sine",.024,.01)}}const Y=new L;function M(a){if(a.currentDateKey===a.mountedDateKey)return{action:"none"};const t=C(a.currentDateKey);return a.isMidAttempt?{action:"banner",newDateKey:a.currentDateKey,newPuzzleNumber:t}:{action:"reload",newDateKey:a.currentDateKey,newPuzzleNumber:t}}function V(a){let t=null,e=!1;function i(l,o){if(t===o)return;t=o,document.getElementById("ttlRolloverBar")?.remove();const d=document.createElement("div");d.id="ttlRolloverBar",d.className="ttl-rollover-bar",d.setAttribute("role","status"),d.innerHTML=`
      <span>New <strong>Daily #${l}</strong> is live! Finish up or load today’s board.</span>
      <div class="ttl-rollover-actions">
        <button type="button" class="ttl-rollover-btn primary" id="ttlRolloverNow">Load Daily #${l} →</button>
        <button type="button" class="ttl-rollover-btn" id="ttlRolloverDismiss" aria-label="Dismiss">✕</button>
      </div>
    `,document.body.appendChild(d),d.querySelector("#ttlRolloverNow")?.addEventListener("click",()=>{window.location.reload()}),d.querySelector("#ttlRolloverDismiss")?.addEventListener("click",()=>{d.remove()})}function r(){if(e||document.hidden)return;const l=k(),o=M({mountedDateKey:a.mountedDateKey,currentDateKey:l,isMidAttempt:a.isMidAttempt()});o.action==="reload"?(e=!0,window.location.reload()):o.action==="banner"&&i(o.newPuzzleNumber,o.newDateKey)}const s=()=>{document.hidden||r()};document.addEventListener("visibilitychange",s),window.addEventListener("focus",r),window.addEventListener("pageshow",r);const n=window.setInterval(r,15e3);return()=>{document.removeEventListener("visibilitychange",s),window.removeEventListener("focus",r),window.removeEventListener("pageshow",r),window.clearInterval(n),document.getElementById("ttlRolloverBar")?.remove()}}class N{constructor(t,e){this.prefix=`ttl_${t}_v1_`,this.storage=e&&"storage"in e?e.storage??null:typeof localStorage<"u"?localStorage:null,this.now=e?.now??(()=>Date.now())}getJson(t,e){if(!this.storage)return e;try{const i=this.storage.getItem(this.prefix+t);return i?JSON.parse(i):e}catch{return e}}setJson(t,e){if(this.storage)try{this.storage.setItem(this.prefix+t,JSON.stringify(e))}catch{}}getCompletion(t,e){return this.getJson(`done_${t}_${e}`,null)}getDayCompletions(t){return{easy:this.getCompletion(t,"easy"),medium:this.getCompletion(t,"medium"),hard:this.getCompletion(t,"hard")}}getWip(t,e){const i=this.getJson(`wip_${t}_${e}`,null);return i&&i.dateKey===t&&i.tier===e?i:null}getOrStartWip(t,e){const i=this.getWip(t,e);if(i)return i;const r={dateKey:t,tier:e,startedAtMs:this.now(),resets:0};return this.setJson(`wip_${t}_${e}`,r),r}incrementWipReset(t,e){const i=this.getOrStartWip(t,e);return i.resets+=1,this.setJson(`wip_${t}_${e}`,i),i}saveCompletion(t){if(this.getCompletion(t.dateKey,t.tier))return this.getStats();this.setJson(`done_${t.dateKey}_${t.tier}`,t),this.storage&&this.storage.removeItem(`${this.prefix}wip_${t.dateKey}_${t.tier}`);const i=this.getStats();i.totalSolved+=1,t.moves===t.optimal&&(i.perfectSolves+=1),i.lastPlayedDate!==t.dateKey&&(i.lastPlayedDate&&$(i.lastPlayedDate,t.dateKey)?i.currentStreak+=1:i.currentStreak=1,i.bestStreak=Math.max(i.bestStreak,i.currentStreak),i.lastPlayedDate=t.dateKey);const r=this.getDayCompletions(t.dateKey);return r.easy&&r.medium&&r.hard&&(i.tripleSweeps+=1),this.setJson("stats",i),i}getStats(){return this.getJson("stats",{totalSolved:0,perfectSolves:0,tripleSweeps:0,currentStreak:0,bestStreak:0,lastPlayedDate:null})}}function $(a,t){const[e,i,r]=a.split("-").map(Number),[s,n,l]=t.split("-").map(Number);return Math.round((Date.UTC(s,n-1,l)-Date.UTC(e,i-1,r))/864e5)===1}function G(a){if(typeof window>"u"||typeof document>"u")return()=>{};const t=a.blurGraceMs??1e3;let e=null;const i=()=>{e!==null&&(window.clearTimeout(e),e=null)},r=()=>{document.hidden&&(i(),a.shouldPause()&&a.onPause("visibility"))},s=()=>{i(),a.shouldPause()&&(e=window.setTimeout(()=>{e=null,!document.hasFocus()&&a.shouldPause()&&a.onPause("blur")},t))},n=()=>{i()};return document.addEventListener("visibilitychange",r),window.addEventListener("blur",s),window.addEventListener("focus",n),()=>{i(),document.removeEventListener("visibilitychange",r),window.removeEventListener("blur",s),window.removeEventListener("focus",n)}}const T=[{id:"yass",num:"01",name:"Y.A.S.S.",tagline:"Spider Solitaire",href:"/play/",icon:"/img/yass/icon-256.webp"},{id:"yarp",num:"02",name:"Y.A.R.P.",tagline:"Ricochet Puzzle",href:"/yarp/",icon:"/img/yarp/icon.svg"},{id:"yads",num:"03",name:"Y.A.D.S.",tagline:"Dragon Solitaire",href:"/yads/",icon:"/img/yads/icon.svg"},{id:"yapp",num:"04",name:"Y.A.P.P.",tagline:"Path Puzzle",href:"/yapp/",icon:"/img/yapp/icon.svg"}];function K(a){return a?'<svg class="ttl-sound-svg" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="22" y1="9" x2="16" y2="15"/><line x1="16" y1="9" x2="22" y2="15"/></svg>':'<svg class="ttl-sound-svg" viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>'}function F(a,t){return t?`
    <div class="ttl-switcher-menu" id="ttlSwitcherMenu" role="menu" aria-label="Switch Three Ten Labs game">
      <div class="ttl-switcher-kicker">Yet Another Games</div>
      ${T.map(e=>{const i=e.id===a,r=e.icon?`<img class="ttl-sw-icon" src="${e.icon}" alt="" width="30" height="30" />`:`<span class="ttl-sw-icon placeholder">${e.num}</span>`;return e.href?`
          <a class="ttl-sw-item ${i?"current":""}" href="${e.href}" role="menuitem" ${i?'aria-current="page"':""}>
            ${r}
            <div class="ttl-sw-copy">
              <div class="ttl-sw-name">${e.name}</div>
              <div class="ttl-sw-sub">${e.tagline}</div>
            </div>
            ${i?'<span class="ttl-sw-badge active">Playing</span>':'<span class="ttl-sw-arrow" aria-hidden="true">→</span>'}
          </a>
        `:`
            <div class="ttl-sw-item disabled" role="menuitem" aria-disabled="true">
              ${r}
              <div class="ttl-sw-copy">
                <div class="ttl-sw-name">${e.name}</div>
                <div class="ttl-sw-sub">${e.tagline}</div>
              </div>
              <span class="ttl-sw-badge">Soon</span>
            </div>
          `}).join("")}
    </div>
  `:""}const J='<svg class="ttl-sw-chev" viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="5 7.5 10 12.5 15 7.5"/></svg>',A='<svg class="ttl-guide-svg" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z"/><path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z"/></svg>',q='<svg viewBox="0 0 24 24" width="13" height="13" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>',U='<svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor" aria-hidden="true"><polygon points="6 4 20 12 6 20 6 4"/></svg>';function W(a,t){return a?t==="prod"?"Global":`Global · ${t}`:"Offline"}function Z(){return`${A}<span class="ttl-guide-full">How to Play</span><span class="ttl-guide-short">Guide</span>`}function j(a){if(!a)return"";const t=a.isDaily?"Switch puzzles?":"Leave current game?",e=a.isDaily?`Your ${a.currentTierLabel} Daily progress and timer will pause so you can finish it later.`:"Your current Free Play progress will be replaced.";return`
    <div class="ttl-confirm-backdrop" id="switchConfirmBackdrop" role="dialog" aria-modal="true" aria-labelledby="ttlConfirmTitle">
      <div class="ttl-confirm-card">
        <h2 id="ttlConfirmTitle">${t}</h2>
        <p>${e}</p>
        <div class="ttl-confirm-actions">
          <button type="button" class="ttl-confirm-btn primary" id="btnConfirmKeepPlaying">Keep Playing</button>
          <button type="button" class="ttl-confirm-btn secondary" id="btnConfirmProceed">${a.actionLabel}</button>
        </div>
      </div>
    </div>
  `}function Q(a){if(typeof document>"u")return;const t=document.getElementById("ttl-header-auth");if(t)if(a.user){const e=a.user.photoUrl?`<img class="ttl-hdr-avatar" src="${a.user.photoUrl}" alt="" width="24" height="24" referrerpolicy="no-referrer" />`:"",i=a.user.nameIsGenerated?'<span class="ttl-hdr-edit-pill">Edit</span>':'<span class="ttl-hdr-edit-icon" aria-hidden="true">✎</span>';t.innerHTML=`
      <span class="ttl-hdr-pill">
        <button type="button" class="ttl-hdr-profile-btn" id="ttlHdrProfileBtn" title="Edit leaderboard handle &amp; avatar">
          ${e}
          <span class="ttl-hdr-name">${S(a.user.name)}</span>
          ${i}
        </button>
        <button type="button" class="ttl-hdr-signout" id="ttlHdrSignOutBtn">Sign out</button>
      </span>
    `,t.querySelector("#ttlHdrProfileBtn")?.addEventListener("click",a.onOpenProfile),t.querySelector("#ttlHdrSignOutBtn")?.addEventListener("click",a.onSignOut)}else t.innerHTML=`
      <button type="button" class="ttl-hdr-signin" id="ttlHdrSignInBtn">Sign in</button>
    `,t.querySelector("#ttlHdrSignInBtn")?.addEventListener("click",a.onSignIn)}const v='<svg viewBox="0 0 24 24" width="52%" height="52%" aria-hidden="true"><path fill="currentColor" d="M12 1.8l3.09 6.26 6.91 1-5 4.87 1.18 6.88L12 17.56l-6.18 3.25L7 13.93 2 9.06l6.91-1L12 1.8z"/></svg>',P='<svg viewBox="0 0 24 24" width="50%" height="50%" aria-hidden="true"><circle cx="12" cy="12" r="6.2" fill="currentColor"/></svg>',u='<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><path d="M12 3C16.2 3 19.5 6.1 19.5 10C19.5 12.7 17.5 14.8 14.9 15.5C17.5 16.7 18.8 18.8 17.9 21.2C15.8 20 13.7 19.4 12 19.4C10.3 19.4 8.2 20 6.1 21.2C5.2 18.8 6.5 16.7 9.1 15.5C6.5 14.8 4.5 12.7 4.5 10C4.5 6.1 7.8 3 12 3Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><circle cx="9.2" cy="9.6" r="1.4" fill="currentColor"/><circle cx="14.8" cy="9.6" r="1.4" fill="currentColor"/><path d="M8.5 13.2Q12 15.4 15.5 13.2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',h='<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="8.5" y="8.5" width="7" height="7" rx="1" fill="currentColor"/></svg>',p='<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><rect x="6.5" y="3.5" width="4" height="7.5" rx="2" fill="currentColor"/><rect x="6.5" y="13" width="4" height="7.5" rx="2" fill="currentColor"/><rect x="13.5" y="3.5" width="4" height="7.5" rx="2" fill="currentColor"/><rect x="13.5" y="13" width="4" height="7.5" rx="2" fill="currentColor"/></svg>',f='<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><path fill="currentColor" d="M12 2.5L20.5 12L12 21.5L3.5 12L12 2.5Z"/><circle cx="12" cy="12" r="3.2" fill="#fbf8f0"/></svg>',w='<svg viewBox="0 0 24 24" width="100%" height="100%" aria-hidden="true"><path fill="currentColor" d="M12 3.5C14.2 7.2 14.8 10.6 12 15C9.2 10.6 9.8 7.2 12 3.5Z"/><path fill="currentColor" opacity="0.82" d="M12 15C15 11.4 18.2 10 20.5 11.2C18.6 14.8 15.6 16.8 12 16.8C8.4 16.8 5.4 14.8 3.5 11.2C5.8 10 9 11.4 12 15Z"/><path d="M7.5 19.2H16.5" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',E=[{kicker:"Step 1 of 3 · The Goal",title:"Land the red ★ puck on the red ★ target",body:"Swipe any puck (or tap a dot) to slide it. Pucks never stop mid-grid—they glide straight until they hit a dark wall or another puck.",stageHtml:`
      <div class="tut-stage tut-yarp-stage">
        <div class="tut-yarp-grid">
          <div class="tut-ycell"></div><div class="tut-ycell"></div><div class="tut-ycell"></div><div class="tut-ycell"></div>
          <div class="tut-ycell"></div><div class="tut-ycell"></div><div class="tut-ycell"></div><div class="tut-ycell tut-wr"></div>
          <div class="tut-ycell"></div><div class="tut-ycell"></div><div class="tut-ycell"></div><div class="tut-ycell"></div>
          <div class="tut-ycell"></div><div class="tut-ycell"></div><div class="tut-ycell"></div><div class="tut-ycell"></div>
          <div class="tut-puck tut-p-red anim-yarp-slide">${v}</div>
        </div>
      </div>
    `},{kicker:"Step 2 of 3 · Bumpers",title:"Move other pucks to act as stoppers",body:"Slide the blue, green, or amber pucks into position first so the red ★ puck hits them, stops in the right lane, and shoots straight onto the red ★ target.",stageHtml:`
      <div class="tut-stage tut-yarp-stage">
        <div class="tut-yarp-grid">
          <div class="tut-ycell"></div><div class="tut-ycell tut-goal"><span class="tut-goal-ring">${v}</span></div><div class="tut-ycell"></div><div class="tut-ycell"></div>
          <div class="tut-ycell"></div><div class="tut-ycell"></div><div class="tut-ycell"></div><div class="tut-ycell"></div>
          <div class="tut-ycell"></div><div class="tut-ycell"></div><div class="tut-ycell tut-wb"></div><div class="tut-ycell"></div>
          <div class="tut-ycell"></div><div class="tut-ycell"></div><div class="tut-ycell"></div><div class="tut-ycell"></div>
          <div class="tut-puck tut-p-blue anim-yarp-bank-blue">${P}</div>
          <div class="tut-puck tut-p-red anim-yarp-bank-red">${v}</div>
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
    `}],H=[{kicker:"Step 1 of 3 · The Goal",title:"Stack descending in different colors",body:"Clear every tile off the table. Drag numbered tiles onto a higher number of a different color (like Blue 6 on Red 7). Valid runs move together, and Free Cells hold 1 spare card each.",stageHtml:`
      <div class="tut-stage tut-yads-stage">
        <div class="tut-yads-demo-stack">
          <div class="tut-dcol">
            <div class="tut-dtile ink"><div class="th"><span>8</span><span class="ts">${f}</span></div><div class="tm">${f}</div></div>
            <div class="tut-dtile red"><div class="th"><span>7</span><span class="ts">${h}</span></div><div class="tm">${h}</div></div>
          </div>
          <div class="tut-dcol">
            <div class="tut-dtile blue anim-yads-stack"><div class="th"><span>6</span><span class="ts">${p}</span></div><div class="tm">${p}</div></div>
          </div>
        </div>
      </div>
    `},{kicker:"Step 2 of 3 · Sealing Dragons",title:"Uncover all 4 matching Dragons to lock them",body:"Dragons cannot stack on numbers. When all 4 matching Dragons are uncovered and a Free Cell is open (or holds one), tap the glowing LOCK button to seal all 4 permanently into one Free Cell.",stageHtml:`
      <div class="tut-stage tut-yads-stage">
        <div class="tut-dragon-demo">
          <div class="tut-dragon-top">
            <div class="tut-dfree anim-yads-seal-slot">
              <span class="tut-dfree-empty">FREE</span>
              <span class="tut-dfree-locked"><span style="width:20px;height:20px;display:block;">${u}</span><b>中 LOCKED</b></span>
            </div>
            <div class="tut-dlock-btn anim-yads-lock-btn">中 LOCK</div>
          </div>
          <div class="tut-dragon-row">
            <div class="tut-dtile sm drg anim-yads-fly-1"><div class="th"><span>中</span></div><div class="tm">${u}</div></div>
            <div class="tut-dtile sm drg anim-yads-fly-2"><div class="th"><span>中</span></div><div class="tm">${u}</div></div>
            <div class="tut-dtile sm drg anim-yads-fly-3"><div class="th"><span>中</span></div><div class="tm">${u}</div></div>
            <div class="tut-dtile sm drg anim-yads-fly-4"><div class="th"><span>中</span></div><div class="tm">${u}</div></div>
          </div>
        </div>
      </div>
    `},{kicker:"Step 3 of 3 · Clearing the Table",title:"1–9 & Lotus clear automatically",body:"Once uncovered, the Lotus and safe 1–9 cards glide up to the top slots automatically. Double-tap any tile for a quick move, or use Hint to preview productive moves.",stageHtml:`
      <div class="tut-stage tut-yads-stage">
        <div class="tut-collect-demo">
          <div class="tut-collect-top">
            <div class="tut-fslot lotus"><span style="width:22px;height:22px;display:block;">${w}</span><small>Lotus</small></div>
            <div class="tut-fslot red"><span style="width:20px;height:20px;display:block;">${h}</span><small>1 → 9</small></div>
            <div class="tut-fslot blue"><span style="width:20px;height:20px;display:block;">${p}</span><small>1 → 9</small></div>
          </div>
          <div class="tut-collect-from">
            <div class="tut-dtile sm flower anim-yads-glide-lotus"><div class="th"><span>✦</span></div><div class="tm">${w}</div></div>
            <div class="tut-dtile sm red anim-yads-glide-one"><div class="th"><span>1</span></div><div class="tm">${h}</div></div>
            <div class="tut-dtile sm blue anim-yads-glide-two"><div class="th"><span>1</span></div><div class="tm">${p}</div></div>
          </div>
        </div>
      </div>
    `}],I=[{kicker:"Step 1 of 3 · The Goal",title:"Draw one unbroken line from 1 to the end",body:"Press on circle 1 and drag horizontally or vertically (no diagonals) through every numbered circle in exact order: 1 → 2 → 3 → …",stageHtml:`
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
    `}];function X(a){if(!a.open)return"";const t=a.gameId==="yarp"?E:a.gameId==="yads"?H:I,e=Math.max(0,Math.min(t.length-1,a.step)),i=t[e],r=e===t.length-1;return`
    <div class="ttl-tut-backdrop" id="tutorialBackdrop" role="dialog" aria-modal="true" aria-label="${a.gameId==="yarp"?"How to Play Y.A.R.P.":a.gameId==="yads"?"How to Play Y.A.D.S.":"How to Play Y.A.P.P."}">
      <div class="ttl-tut-card">
        <div class="ttl-tut-head">
          <div>
            <span class="tag">${i.kicker}</span>
            <h2>${i.title}</h2>
          </div>
          <button type="button" class="ttl-tut-close" id="btnCloseTutorial" aria-label="Close tutorial">✕</button>
        </div>

        ${i.stageHtml}

        <p class="ttl-tut-body">${i.body}</p>

        <div class="ttl-tut-foot">
          <div class="ttl-tut-dots" aria-hidden="true">
            ${t.map((n,l)=>`<button type="button" class="ttl-tut-dot ${l===e?"active":""}" data-tut-step="${l}" aria-label="Slide ${l+1}"></button>`).join("")}
          </div>
          <div class="ttl-tut-nav">
            ${e>0?'<button type="button" class="ttl-tut-btn" id="btnTutPrev">← Back</button>':""}
            <button type="button" class="ttl-tut-btn primary" id="${r?"btnTutDone":"btnTutNext"}">
              ${r?"Got it — Let’s Play!":"Next →"}
            </button>
          </div>
        </div>
      </div>
    </div>
  `}function tt(a){let t=2166136261;for(let e=0;e<a.length;e++)t^=a.charCodeAt(e),t=Math.imul(t,16777619);return t>>>0}function et(a){let t=a>>>0;return function(){t|=0,t=t+1831565813|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function it(a="FREE"){const t="ABCDEFGHJKLMNPQRSTUVWXYZ23456789";let e=`${a}-`;for(let i=0;i<5;i++)e+=t[Math.floor(Math.random()*t.length)];return e}export{b as A,J as C,N as D,q as P,z as S,V as a,Q as b,U as c,F as d,Z as e,K as f,R as g,tt as h,W as i,O as j,X as k,j as l,et as m,Y as p,it as r,G as w};
