import{D as De,A as Ee,S as Ie,r as _e,a as ce,b as se}from"./dailyStore.Ce0GGC_U.js";import{g as Q,f as ae,a as Ae,b as ue,s as Ce,c as Te,r as we,e as S,d as Le,h as Me,t as Pe,i as Ne,j as ze,k as Be}from"./analytics.CaP8v3-S.js";const E=["yass","yarp","yads","yapp"],T=["t1","t2","t3"],ne={easy:"t1",medium:"t2",hard:"t3"},Ue={yass:{t1:5e3,t2:5e3,t3:5e3},yarp:{t1:12e3,t2:18e3,t3:24e3},yads:{t1:15500,t2:19500,t3:25500},yapp:{t1:10500,t2:16500,t3:23500}};function We(e,t,l){const i=Ue[e][t];return!Number.isFinite(l)||l<=0?100:Math.max(100,Math.min(1e3,Math.round(l/i*1e3)))}function ie(e,t){if(e==="yarp"){const i=t.perfect??t.moves<=t.optimal;return{done:!0,perfect:i,score:t.score,detail:i?"Optimal":`${t.moves}/${t.optimal} · ${ae(t.elapsedSec)}`}}if(e==="yads"){const i=t.perfect??t.moves<=t.optimal;return{done:!0,perfect:i,score:t.score,detail:i?"Under Par":`${t.moves}m · ${ae(t.elapsedSec)}`}}const l=t.perfect??(t.moves===0&&(t.resets??0)===0);return{done:!0,perfect:l,score:t.score,detail:l?"Flawless":ae(t.elapsedSec)}}function qe(){return{t1:null,t2:null,t3:null}}function be(e){const t={},l=(i,a)=>(t[i]||(t[i]={}),t[i][a]||(t[i][a]=qe()),t[i][a]);if(e.cloudCalendarDays){for(const[i,a]of Object.entries(e.cloudCalendarDays))if(!(!a||!/^\d{4}-\d{2}-\d{2}$/.test(i)))for(const d of["yarp","yads","yapp"]){const r=a[d];if(!r)continue;const p=l(i,d);for(const o of["easy","medium","hard"]){const u=r[o];u&&typeof u.score=="number"&&(p[ne[o]]=ie(d,u))}}}if(e.backfillDocs)for(const i of e.backfillDocs){if(!/^\d{4}-\d{2}-\d{2}$/.test(i.dateKey))continue;const a=l(i.dateKey,i.gameId);for(const d of["easy","medium","hard"]){const r=i.tiers[d],p=ne[d];r&&!a[p]&&(a[p]=ie(i.gameId,r))}}if(e.localStorage!==null){const i=e.localStorage??(typeof localStorage<"u"?localStorage:null);if(i&&e.todayKey){let a=e.todayKey;for(let d=0;d<45;d++){for(const r of["yarp","yads","yapp"]){const o=new De(r,{storage:i}).getDayCompletions(a);for(const u of["easy","medium","hard"]){const g=o[u];if(!g)continue;const I=l(a,r),m=ne[u];I[m]||(I[m]=ie(r,g))}}a=Q(a)}}}if(e.yassDotdDocs)for(const i of e.yassDotdDocs){if(!i.date||!/^\d{4}-\d{2}-\d{2}$/.test(i.date)||!i.completedSuits)continue;const a=i.completedSuits;if(!a[1]&&!a[2]&&!a[4])continue;const d=l(i.date,"yass");a[1]&&!d.t1&&(d.t1={done:!0,perfect:!1,score:0,detail:"Won"}),a[2]&&!d.t2&&(d.t2={done:!0,perfect:!1,score:0,detail:"Won"}),a[4]&&!d.t3&&(d.t3={done:!0,perfect:!1,score:0,detail:"Won"})}if(e.todayKey&&e.yassTodayScores&&T.some(a=>!!e.yassTodayScores?.[a])){const a=l(e.todayKey,"yass");for(const d of T){const r=e.yassTodayScores[d];r&&(a[d]={done:!0,perfect:!1,score:r.score,detail:r.detail||"Won"})}}return t}function pe(e,t){const l=[];let i=0,a=!1,d=0;for(const[m,k]of Object.entries(e)){let _=0;for(const x of E){const P=k[x];if(!P)continue;let w=0;for(const L of T)P[L]?.done&&(w+=1);w>0&&(_+=1,i+=w)}_>0&&(l.push(m),_>d&&(d=_),_>=4&&(a=!0))}l.sort();const r=new Set(l);let p=0;const o=Q(t);let u=r.has(t)?t:r.has(o)?o:"";for(;u&&r.has(u);)p+=1,u=Q(u);let g=0,I=0;for(let m=0;m<l.length;m++){const k=l[m];m>0&&Q(k)===l[m-1]?I+=1:I=1,I>g&&(g=I)}return{currentStreak:p,bestStreak:g,totalWins:i,activeDays:l.length,hasQuadDay:a,maxGamesInOneDay:d}}function He(e){const t=new Map;for(const a of e.perGameBoards){const d=`${a.gameId}_${a.tierKey}`;for(const r of a.entries){if(!r.uid)continue;let p=t.get(r.uid);p||(p={uid:r.uid,displayName:r.displayName||"Player",avatar:r.avatar||"",isCreator:!!r.isCreator,puzzles:new Map,games:new Set},t.set(r.uid,p)),!p.avatar&&r.avatar&&(p.avatar=r.avatar),r.isCreator&&(p.isCreator=!0);const o=We(a.gameId,a.tierKey,r.score),u=p.puzzles.get(d)??0;o>u&&p.puzzles.set(d,o),p.games.add(a.gameId)}}const l=[],i=new Set;for(const a of t.values()){i.add(a.uid);let d=0;for(const r of a.puzzles.values())d+=r;l.push({rank:0,uid:a.uid,displayName:a.displayName,avatar:a.avatar,studioPts:d,winsCount:a.puzzles.size,gamesPlayed:E.filter(r=>a.games.has(r)),isCurrentUser:!!(e.currentUid&&a.uid===e.currentUid),isCreator:a.isCreator})}if(e.serverStudioRows)for(const a of e.serverStudioRows)!a.uid||i.has(a.uid)||l.push({rank:0,uid:a.uid,displayName:a.displayName||"Player",avatar:a.avatar||"",studioPts:a.studioPts,winsCount:a.winsCount,gamesPlayed:E.filter(d=>a.gamesPlayed.includes(d)),isCurrentUser:!!(e.currentUid&&a.uid===e.currentUid),isCreator:!!a.isCreator});return l.sort((a,d)=>d.studioPts-a.studioPts||d.winsCount-a.winsCount),l.map((a,d)=>({...a,rank:d+1}))}function je(e){return e==="playful"||e==="difficulty"||e==="milestone"||e==="skill"||e==="daily"?e:"milestone"}function Ge(e){switch(e){case"difficulty":return"shield";case"skill":return"compass";case"daily":return"crown";case"playful":return"bolt";default:return"grid"}}function he(e){const t={},l=`${e.todayKey}T12:00:00Z`,i=o=>!!e.earnedWebIds[o];e.stats.bestStreak>=3&&!i("studio_streak_3")&&(t.studio_streak_3=l),e.stats.bestStreak>=7&&!i("studio_streak_7")&&(t.studio_streak_7=l),e.stats.bestStreak>=14&&!i("studio_streak_14")&&(t.studio_streak_14=l),e.stats.maxGamesInOneDay>=2&&!i("studio_polymath")&&(t.studio_polymath=l),e.stats.maxGamesInOneDay>=3&&!i("studio_hat_trick")&&(t.studio_hat_trick=l),e.stats.hasQuadDay&&!i("studio_quad_sweep")&&(t.studio_quad_sweep=l),e.stats.totalWins>=10&&!i("studio_10_dailies")&&(t.studio_10_dailies=l),e.stats.totalWins>=50&&!i("studio_50_dailies")&&(t.studio_50_dailies=l);const a={...e.earnedWebIds,...t},d=o=>{if(!a[o]){if(o==="studio_streak_3")return{current:e.stats.currentStreak,target:3,label:`${e.stats.currentStreak}/3 days`};if(o==="studio_streak_7")return{current:e.stats.currentStreak,target:7,label:`${e.stats.currentStreak}/7 days`};if(o==="studio_streak_14")return{current:e.stats.currentStreak,target:14,label:`${e.stats.currentStreak}/14 days`};if(o==="studio_10_dailies")return{current:e.stats.totalWins,target:10,label:`${e.stats.totalWins}/10 wins`};if(o==="studio_50_dailies")return{current:e.stats.totalWins,target:50,label:`${e.stats.totalWins}/50 wins`}}},r=e.yassCatalog.slice().sort((o,u)=>(o.order??999)-(u.order??999)||o.id.localeCompare(u.id)).map(o=>{const u=je(o.category),g=e.yassProgress[o.id];return{id:`yass_${o.id}`,scope:"yass",name:o.name,category:u,criteria:o.description||"Earn in Y.A.S.S.",flavor:o.achievedDescription||o.description||"Earned in Y.A.S.S.",motif:Ge(u),earnedAt:g?.unlocked?g.unlockedAt||l:void 0}});return{items:[...Ee.map(o=>({...o,earnedAt:a[o.id],progress:d(o.id)})),...r],newlyDerivedStudioIds:t}}const $={yass:{name:"Y.A.S.S.",color:"#4f46e5",href:"/play/",icon:"/img/yass/icon-256.webp",tiers:["1-Suit","2-Suit","4-Suit"]},yarp:{name:"Y.A.R.P.",color:"#0284c7",href:"/yarp/",icon:"/img/yarp/icon.svg",tiers:["Easy","Medium","Hard"]},yads:{name:"Y.A.D.S.",color:"#0f766e",href:"/yads/",icon:"/img/yads/icon.svg",tiers:["Easy","Medium","Hard"]},yapp:{name:"Y.A.P.P.",color:"#d97706",href:"/yapp/",icon:"/img/yapp/icon.svg",tiers:["Easy","Medium","Hard"]}};function O(e){return String(e).padStart(2,"0")}function Re(e){const[t,l,i]=e.split("-").map(Number);return new Date(t,l-1,i).toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})}function ye(e){if(!e)return"Earned";const t=new Date(e);return Number.isNaN(t.getTime())?"Earned":t.toLocaleDateString("en-US",{month:"short",day:"numeric"})}function Fe(e,t){return new Date(e,t,1).toLocaleDateString("en-US",{month:"long",year:"numeric"})}function H(e){if(!e)return 0;let t=0;for(const l of T)e[l]?.done&&(t+=1);return t}function Ye(){const e=(window.location.hash||"").replace("#","").toLowerCase();return e==="calendar"||e==="trophies"||e==="standings"?e:"standings"}function Ke(e){const t=Ae(),l=ue(t),[i,a]=t.split("-").map(Number),d=new Ie;let r=Ye(),p="all",o=i,u=a-1,g=t,I="all",m=null,k="all",_=0,x=!1,P=!1,w=null,L=!1,A=null,j=!0,V=!1,oe=!0,G={yass:{t1:[],t2:[],t3:[]},yarp:{t1:[],t2:[],t3:[]},yads:{t1:[],t2:[],t3:[]},yapp:{t1:[],t2:[],t3:[]}},Z=[],B=be({todayKey:t}),R=pe(B,t),U=he({earnedWebIds:d.getState().earnedIds,stats:R,yassCatalog:[],yassProgress:{},todayKey:t}).items,J=0;async function X(){const c=++J,n=A?.uid??null;j=!0,V=!!n,v();const[y,s]=await Promise.all([Te({dateKey:t,currentUid:n}),n?ze({uid:n,year:String(i)}):Promise.resolve(null)]);if(c!==J)return;G=y.boards,oe=y.yassRequiresAuth,j=!1,V=!1;const b=[];for(const h of E)for(const f of T)b.push({gameId:h,tierKey:f,entries:G[h][f]});Z=He({serverStudioRows:y.studioRows,perGameBoards:b,currentUid:n});const D={};if(n)for(const h of T){const f=G.yass[h].find(C=>C.uid===n);f&&(D[h]={score:f.score,detail:f.detail})}B=be({todayKey:t,cloudCalendarDays:s?.calendarDays,backfillDocs:s?.backfillDocs,yassDotdDocs:s?.yassDotdDocs,yassTodayScores:D}),R=pe(B,t);const N={...d.getState().earnedIds,...s?.cloudEarnedIds??{}},z=he({earnedWebIds:N,stats:R,yassCatalog:s?.yassCatalog??[],yassProgress:s?.yassProgress??{},todayKey:t});if(U=z.items,n){const h={};for(const[f,C]of Object.entries({...N,...z.newlyDerivedStudioIds}))s?.cloudEarnedIds?.[f]||(h[f]=C);Object.keys(h).length>0&&Be(n,{...N,...h})}v()}async function re(c){if(!P){P=!0,w=null,v();try{c==="apple"?await Le():await Me(),L=!1,Pe("sign_in_success",{game_id:"hub",provider:c})}catch(n){const y=n instanceof Error?n.message:"Sign-in cancelled";y.includes("popup-closed-by-user")||(w=y)}finally{P=!1,v()}}}Ce((c,n)=>{const y=A?.uid??null;x=n,A=c,Ne(c?.uid??null,{provider:c?.provider}),n&&(c?.uid??null)!==y||n&&j&&J===0?X():v()}),X();function ve(){const c=B[t],n=U.filter(b=>!!b.earnedAt).length,y=E.reduce((b,D)=>b+H(c?.[D]),0),s=new Date(`${t}T12:00:00`).toLocaleDateString("en-US",{weekday:"long",month:"short",day:"numeric"});return`
      <header class="hub-top">
        <div class="hub-title-row">
          <div>
            <h1>Stats</h1>
            <span class="hub-date-sub">Daily #${l} · ${s} · ${y} of 12 puzzles done</span>
          </div>
          <div class="hub-stats-inline">
            <span title="Shared streak across all 4 games"><strong>🔥 ${R.currentStreak}</strong> streak</span>
            <span class="hub-sep">·</span>
            <span title="Total official daily puzzles won"><strong>${R.totalWins}</strong> wins</span>
            <span class="hub-sep">·</span>
            <span title="Trophies earned across all games"><strong>${n}/${U.length}</strong> trophies</span>
          </div>
        </div>

        <div class="hub-today-games">
          ${E.map(b=>{const D=$[b],F=H(c?.[b]);return`
              <a class="hub-today-chip ${F===3?"is-complete":""}" href="${D.href}">
                <img src="${D.icon}" alt="" width="22" height="22" />
                <strong>${D.name}</strong>
                <div class="hub-chip-pips" aria-label="${F} of 3 complete">
                  ${T.map(z=>`<span class="hub-pip ${c?.[b]?.[z]?"done":""}" style="--gcol:${D.color};"></span>`).join("")}
                </div>
              </a>
            `}).join("")}
        </div>
      </header>
    `}function le(c){return!x||A?"":`
      <div class="hub-signin-banner">
        <span>${c}</span>
        <button type="button" class="hub-signin-btn" id="btnHubSignIn">Sign In</button>
      </div>
    `}function ge(){const n=we()==="nonprod"?" · nonprod":"",y=T[_]??"t1";return`
      <div class="hub-filter-bar" role="group" aria-label="Standings view">
        ${["all",...E].map(s=>{const b=s==="all"?"All Games":$[s].name;return`<button type="button" class="hub-pill ${k===s?"active":""}" data-standings-filter="${s}">${b}</button>`}).join("")}
      </div>

      ${k==="all"?`
        <div class="hub-card">
          <div class="hub-section-head">
            <h2>Combined Standings${n}</h2>
            <span class="hub-muted-mono">Up to 1,000 pts / puzzle</span>
          </div>
          ${j?'<div class="hub-empty-msg">Loading standings…</div>':Z.length===0?'<div class="hub-empty-msg">No verified scores yet today. Complete any Daily puzzle to claim #1.</div>':`
                  <div class="hub-lb-list">
                    ${Z.slice(0,30).map(s=>`
                          <div class="hub-lb-row ${s.isCurrentUser?"is-me":""}">
                            <div class="hub-lb-rank">${s.rank}</div>
                            ${s.avatar?`<img class="hub-lb-avatar-img" src="${S(s.avatar)}" alt="" width="32" height="32" referrerpolicy="no-referrer" />`:`<div class="hub-lb-avatar">${S(s.displayName.slice(0,2).toUpperCase())}</div>`}
                            <div class="hub-lb-info">
                              <div class="hub-lb-name">
                                ${S(s.displayName)}
                                ${s.isCreator?'<span class="hub-lab-badge">LAB</span>':""}
                              </div>
                              <div class="hub-lb-dots">
                                ${E.map(b=>`<span class="hub-lb-dot ${s.gamesPlayed.includes(b)?"on":""}" style="--gcol:${$[b].color};" title="${$[b].name}"></span>`).join("")}
                                <span class="hub-lb-puzzles">${s.winsCount}/12 puzzles</span>
                              </div>
                            </div>
                            <div class="hub-lb-score">
                              <strong>${s.studioPts.toLocaleString()}</strong>
                            </div>
                          </div>
                        `).join("")}
                  </div>
                `}
        </div>
      `:`
        <div class="hub-card">
          <div class="hub-section-head">
            <h2>${$[k].name}</h2>
            <div class="hub-tier-tabs">
              ${$[k].tiers.map((s,b)=>`<button type="button" class="hub-tier-tab ${_===b?"active":""}" data-standings-tier="${b}">${s}</button>`).join("")}
            </div>
          </div>
          ${k==="yass"&&oe?`<div class="hub-empty-msg">
                   Sign in to view today’s Y.A.S.S. Deal of the Day standings.
                   <div style="margin-top:10px;"><button type="button" class="hub-signin-btn" id="btnYassBoardSignIn">Sign In</button></div>
                 </div>`:j?'<div class="hub-empty-msg">Loading standings…</div>':G[k][y].length===0?`<div class="hub-empty-msg">No verified scores on ${$[k].tiers[_]} yet today.</div>`:`
                    <div class="hub-lb-list">
                      ${G[k][y].slice(0,25).map((s,b)=>`
                            <div class="hub-lb-row ${!!(A&&s.uid===A.uid)?"is-me":""}">
                              <div class="hub-lb-rank">${b+1}</div>
                              ${s.avatar?`<img class="hub-lb-avatar-img" src="${S(s.avatar)}" alt="" width="32" height="32" referrerpolicy="no-referrer" />`:`<div class="hub-lb-avatar" style="background:${$[k].color};">${S(s.displayName.slice(0,2).toUpperCase())}</div>`}
                              <div class="hub-lb-info">
                                <div class="hub-lb-name">
                                  ${S(s.displayName)}
                                  ${s.isCreator?'<span class="hub-lab-badge">LAB</span>':""}
                                </div>
                                <div class="hub-lb-detail">${S(s.detail)}</div>
                              </div>
                              <div class="hub-lb-score">
                                <strong>${s.score.toLocaleString()}</strong>
                              </div>
                            </div>
                          `).join("")}
                    </div>
                  `}
        </div>
      `}
    `}function me(){const c=new Date(o,u+1,0).getDate(),n=new Date(o,u,1).getDay(),y=o===i&&u===a-1,s=[];for(let h=0;h<n;h++)s.push('<div class="hub-cal-empty"></div>');for(let h=1;h<=c;h++){const f=`${o}-${O(u+1)}-${O(h)}`,C=f>t,Y=f===t,ee=f===g,W=B[f];let M="",q=!1;if(!C&&W)if(p==="all")q=E.filter(K=>H(W[K])>0).length===4,M=`
            <div class="hub-quad-dots">
              ${E.map(K=>`<span class="hub-qdot ${H(W[K])>0?"on":"off"}" style="--gcol:${$[K].color};"></span>`).join("")}
            </div>
          `;else{const te=W[p];q=H(te)===3,M=`
            <div class="hub-tier-dots">
              ${T.map(de=>`<span class="hub-tdot ${te?.[de]?"on":"off"}" style="--gcol:${$[p].color};"></span>`).join("")}
            </div>
          `}s.push(`
        <button
          type="button"
          class="hub-cal-cell ${Y?"is-today":""} ${ee?"is-selected":""} ${C?"is-future":""} ${q?"is-full":""}"
          data-cal-date="${f}"
          ${C?"disabled":""}
        >
          <span class="hub-cal-num">${h}</span>
          ${M}
        </button>
      `)}const b=B[g],D=g===t,F=p==="all"?[...E]:[p],N=ue(g),z=F.map(h=>{const f=$[h],C=b?.[h],Y=H(C);return!D&&Y===0&&p==="all"?"":`
          <div class="hub-day-game">
            <div class="hub-day-game-head">
              <div class="hub-day-game-id">
                <img src="${f.icon}" alt="" width="20" height="20" />
                <strong>${f.name}</strong>
              </div>
              ${D&&Y<3?`<a class="hub-play-link" href="${f.href}">Play →</a>`:Y===3?'<span class="hub-all3-pill">3/3 ★</span>':""}
            </div>
            <div class="hub-day-tiers">
              ${T.map((ee,W)=>{const M=C?.[ee],q=f.tiers[W];return M?`
                  <div class="hub-tier-slot ${M.perfect?"perf":"done"}" style="--gcol:${f.color};">
                    <span class="hub-ts-name">${q}</span>
                    ${M.score>0?`<span class="hub-ts-score">${M.score.toLocaleString()}</span>`:'<span class="hub-ts-score">✓</span>'}
                    <span class="hub-ts-detail">${S(M.detail)}</span>
                  </div>
                `:`
                    <div class="hub-tier-slot empty">
                      <span class="hub-ts-name">${q}</span>
                      <span class="hub-ts-detail">${D?"Open":"—"}</span>
                    </div>
                  `}).join("")}
            </div>
          </div>
        `}).filter(Boolean).join("");return`
      ${le("Sign in to sync your 4-game calendar and streaks across devices.")}
      <div class="hub-filter-bar" role="group" aria-label="Filter calendar by game">
        ${["all",...E].map(h=>{const f=h==="all"?"All Games":$[h].name;return`<button type="button" class="hub-pill ${p===h?"active":""}" data-cal-filter="${h}">${f}</button>`}).join("")}
      </div>

      <div class="hub-cal-grid-wrap">
        <div class="hub-card">
          <div class="hub-cal-nav">
            <button type="button" class="hub-nav-btn" id="btnPrevMonth" aria-label="Previous month">‹</button>
            <h2>${Fe(o,u)}</h2>
            <button type="button" class="hub-nav-btn" id="btnNextMonth" ${y?"disabled":""} aria-label="Next month">›</button>
          </div>

          <div class="hub-cal-dow">
            <span>S</span><span>M</span><span>T</span><span>W</span><span>T</span><span>F</span><span>S</span>
          </div>
          <div class="hub-cal-grid">
            ${s.join("")}
          </div>

          ${p==="all"?`
            <div class="hub-cal-legend">
              ${E.map(h=>`<span><i style="background:${$[h].color};"></i>${$[h].name}</span>`).join("")}
            </div>
          `:""}
        </div>

        <div class="hub-card">
          <div class="hub-day-card-head">
            <h3>${Re(g)}</h3>
            <span class="hub-muted-mono">${N>0?`#${N}`:""}</span>
          </div>

          ${V?'<div class="hub-day-empty">Syncing history…</div>':z?`<div class="hub-day-games">${z}</div>`:'<div class="hub-day-empty">Not played</div>'}
        </div>
      </div>
    `}function $e(){const c=U.filter(s=>!s.earnedAt&&s.progress).slice(0,2),n=U.filter(s=>I==="all"?!0:s.scope===I),y=n.filter(s=>!!s.earnedAt).length;return`
      ${le("Sign in to include your Y.A.S.S. trophies and sync across devices.")}
      ${c.length>0?`
        <div class="hub-upnext-row">
          ${c.map(s=>{const b=s.progress?Math.min(96,Math.max(8,Math.round(s.progress.current/s.progress.target*100))):0;return`
                <button type="button" class="hub-almost-item" data-inspect-trophy="${s.id}">
                  <div class="hub-almost-coin">${se(s,!1,44)}</div>
                  <div class="hub-almost-copy">
                    <div class="hub-almost-top">
                      <strong>${S(s.name)}</strong>
                      <span>${S(s.progress?.label??"")}</span>
                    </div>
                    <div class="hub-prog-bar"><div class="hub-prog-fill" style="width:${b}%;background:${ce[s.category]};"></div></div>
                  </div>
                </button>
              `}).join("")}
        </div>
      `:""}

      <div class="hub-filter-bar" role="group" aria-label="Filter trophies">
        ${["all","studio",...E].map(s=>{const b=s==="all"?"All":s==="studio"?"Studio":$[s].name;return`<button type="button" class="hub-pill ${I===s?"active":""}" data-trophy-filter="${s}">${b}</button>`}).join("")}
        <span class="hub-filter-count">${y}/${n.length}</span>
      </div>

      ${n.length===0?`<div class="hub-card"><div class="hub-empty-msg">${I==="yass"&&!A?"Sign in to load your Y.A.S.S. trophies.":"No trophies in this category yet."}</div></div>`:`
        <div class="hub-trophy-grid">
          ${n.map(s=>{const b=!!s.earnedAt;return`
                <button type="button" class="hub-trophy-tile ${b?"earned":"locked"}" data-inspect-trophy="${s.id}">
                  <div class="hub-trophy-svg">${se(s,b,64)}</div>
                  <div class="hub-trophy-name">${S(s.name)}</div>
                  <div class="hub-trophy-sub">${b?ye(s.earnedAt):"Locked"}</div>
                </button>
              `}).join("")}
        </div>
      `}
    `}function Se(){if(!m)return"";const c=m,n=!!c.earnedAt,y=c.scope==="studio"?"Studio":$[c.scope].name;return`
      <div class="hub-modal-backdrop" id="hubTrophyBackdrop" role="dialog" aria-modal="true" aria-label="Achievement details">
        <div class="hub-modal-card">
          <button type="button" class="hub-modal-close" id="btnCloseInspect" aria-label="Close">✕</button>
          <div class="hub-inspect-coin">${se(c,n,128)}</div>
          <span class="tag">${y}</span>
          <h2>${S(c.name)}</h2>
          <p class="hub-inspect-desc">${S(n?c.flavor:c.criteria)}</p>
          ${n?`<div class="hub-inspect-earned">Earned ${ye(c.earnedAt)}</div>`:c.progress?`<div class="hub-inspect-prog">
                     <span>${S(c.progress.label)}</span>
                     <div class="hub-prog-bar"><div class="hub-prog-fill" style="width:${Math.min(96,Math.max(8,Math.round(c.progress.current/c.progress.target*100)))}%;background:${ce[c.category]};"></div></div>
                   </div>`:'<div class="hub-inspect-locked">Locked</div>'}
        </div>
      </div>
    `}function ke(){return L?`
      <div class="hub-modal-backdrop" id="hubSignInBackdrop" role="dialog" aria-modal="true" aria-label="Sign in">
        <div class="hub-modal-card">
          <button type="button" class="hub-modal-close" id="btnCloseSignIn" aria-label="Close">✕</button>
          <h2>Sign In</h2>
          <p class="hub-inspect-desc">Syncs your 4-game calendar, shared streaks, and trophies across devices.</p>
          ${w?`<div class="hub-auth-err">${S(w)}</div>`:""}
          <div class="hub-auth-btns">
            <button type="button" class="hub-auth-btn apple" id="btnHubApple" ${P?"disabled":""}>Sign in with Apple</button>
            <button type="button" class="hub-auth-btn google" id="btnHubGoogle" ${P?"disabled":""}>Sign in with Google</button>
          </div>
        </div>
      </div>
    `:""}function v(){_e({user:A?{name:A.name,photoUrl:A.photoUrl,nameIsGenerated:A.nameIsGenerated}:null}),e.innerHTML=`
      <div class="hub-shell wrap">
        ${ve()}

        <div class="hub-tabs" role="tablist" aria-label="Daily Hub sections">
          <button type="button" class="hub-tab ${r==="standings"?"active":""}" data-hub-tab="standings" role="tab">Standings</button>
          <button type="button" class="hub-tab ${r==="calendar"?"active":""}" data-hub-tab="calendar" role="tab">Calendar</button>
          <button type="button" class="hub-tab ${r==="trophies"?"active":""}" data-hub-tab="trophies" role="tab">Trophies</button>
        </div>

        <div class="hub-panel">
          ${r==="standings"?ge():r==="calendar"?me():$e()}
        </div>
      </div>
      ${Se()}
      ${ke()}
    `,e.querySelectorAll("[data-hub-tab]").forEach(n=>{n.addEventListener("click",()=>{const y=n.dataset.hubTab;r=y,window.history.replaceState(null,"",`#${y}`),v()})});const c=()=>{w=null,L=!0,v()};e.querySelector("#btnHubSignIn")?.addEventListener("click",c),e.querySelector("#btnYassBoardSignIn")?.addEventListener("click",c),e.querySelector("#btnCloseSignIn")?.addEventListener("click",()=>{L=!1,v()}),e.querySelector("#hubSignInBackdrop")?.addEventListener("click",n=>{n.target.id==="hubSignInBackdrop"&&(L=!1,v())}),e.querySelector("#btnHubApple")?.addEventListener("click",()=>re("apple")),e.querySelector("#btnHubGoogle")?.addEventListener("click",()=>re("google")),e.querySelectorAll("[data-cal-filter]").forEach(n=>{n.addEventListener("click",()=>{p=n.dataset.calFilter,v()})}),e.querySelector("#btnPrevMonth")?.addEventListener("click",()=>{u===0?(o-=1,u=11):u-=1;const n=new Date(o,u+1,0).getDate();g=`${o}-${O(u+1)}-${O(n)}`,v()}),e.querySelector("#btnNextMonth")?.addEventListener("click",()=>{o===i&&u===a-1||(u===11?(o+=1,u=0):u+=1,g=o===i&&u===a-1?t:`${o}-${O(u+1)}-01`,v())}),e.querySelectorAll("[data-cal-date]").forEach(n=>{n.addEventListener("click",()=>{const y=n.dataset.calDate;y&&(g=y,v())})}),e.querySelectorAll("[data-trophy-filter]").forEach(n=>{n.addEventListener("click",()=>{I=n.dataset.trophyFilter,v()})}),e.querySelectorAll("[data-inspect-trophy]").forEach(n=>{n.addEventListener("click",()=>{const y=n.dataset.inspectTrophy;m=U.find(s=>s.id===y)??null,v()})}),e.querySelector("#btnCloseInspect")?.addEventListener("click",()=>{m=null,v()}),e.querySelector("#hubTrophyBackdrop")?.addEventListener("click",n=>{n.target.id==="hubTrophyBackdrop"&&(m=null,v())}),e.querySelectorAll("[data-standings-filter]").forEach(n=>{n.addEventListener("click",()=>{k=n.dataset.standingsFilter,_=0,v()})}),e.querySelectorAll("[data-standings-tier]").forEach(n=>{n.addEventListener("click",()=>{_=Number(n.dataset.standingsTier)||0,v()})})}window.addEventListener("keydown",c=>{c.key==="Escape"&&(m?(m=null,v()):L&&(L=!1,v()))}),v()}const fe=document.getElementById("dailyHubRoot");fe&&Ke(fe);
