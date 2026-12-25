import{D as De,A as Ee,S as Ae,a as ce,r as ae}from"./dailyStore.MboajcIZ.js";import{g as V,f as ne,a as Ie,b as ue,s as _e,c as we,r as Ce,d as Te,e as $,h as Le,i as Me,t as Pe,j as Be,k as ze,l as Ne,n as He}from"./headerAuth.zmBLKeHp.js";const E=["yass","yarp","yads","yapp"],M=["t1","t2","t3"],ie={easy:"t1",medium:"t2",hard:"t3"};function oe(e,t){if(e==="yarp"){const i=t.perfect??t.moves<=t.optimal;return{done:!0,perfect:i,score:t.score,detail:i?"Optimal":`${t.moves}/${t.optimal} · ${ne(t.elapsedSec)}`}}if(e==="yads"){const i=t.perfect??t.moves<=t.optimal;return{done:!0,perfect:i,score:t.score,detail:i?"Under Par":`${t.moves}m · ${ne(t.elapsedSec)}`}}const c=t.perfect??(t.moves===0&&(t.resets??0)===0);return{done:!0,perfect:c,score:t.score,detail:c?"Flawless":ne(t.elapsedSec)}}function qe(){return{t1:null,t2:null,t3:null}}function be(e){const t={},c=(i,a)=>(t[i]||(t[i]={}),t[i][a]||(t[i][a]=qe()),t[i][a]);if(e.cloudCalendarDays){for(const[i,a]of Object.entries(e.cloudCalendarDays))if(!(!a||!/^\d{4}-\d{2}-\d{2}$/.test(i)))for(const l of["yarp","yads","yapp"]){const r=a[l];if(!r)continue;const p=c(i,l);for(const o of["easy","medium","hard"]){const u=r[o];u&&typeof u.score=="number"&&(p[ie[o]]=oe(l,u))}}}if(e.backfillDocs)for(const i of e.backfillDocs){if(!/^\d{4}-\d{2}-\d{2}$/.test(i.dateKey))continue;const a=c(i.dateKey,i.gameId);for(const l of["easy","medium","hard"]){const r=i.tiers[l],p=ie[l];r&&!a[p]&&(a[p]=oe(i.gameId,r))}}if(e.localStorage!==null){const i=e.localStorage??(typeof localStorage<"u"?localStorage:null);if(i&&e.todayKey){let a=e.todayKey;for(let l=0;l<45;l++){for(const r of["yarp","yads","yapp"]){const o=new De(r,{storage:i}).getDayCompletions(a);for(const u of["easy","medium","hard"]){const g=o[u];if(!g)continue;const A=c(a,r),m=ie[u];A[m]||(A[m]=oe(r,g))}}a=V(a)}}}if(e.yassDotdDocs)for(const i of e.yassDotdDocs){if(!i.date||!/^\d{4}-\d{2}-\d{2}$/.test(i.date)||!i.completedSuits)continue;const a=i.completedSuits;if(!a[1]&&!a[2]&&!a[4])continue;const l=c(i.date,"yass");a[1]&&!l.t1&&(l.t1={done:!0,perfect:!1,score:0,detail:"Won"}),a[2]&&!l.t2&&(l.t2={done:!0,perfect:!1,score:0,detail:"Won"}),a[4]&&!l.t3&&(l.t3={done:!0,perfect:!1,score:0,detail:"Won"})}if(e.todayKey&&e.yassTodayScores&&M.some(a=>!!e.yassTodayScores?.[a])){const a=c(e.todayKey,"yass");for(const l of M){const r=e.yassTodayScores[l];r&&(a[l]={done:!0,perfect:!1,score:r.score,detail:r.detail||"Won"})}}return t}function pe(e,t){const c=[];let i=0,a=!1,l=0;for(const[m,k]of Object.entries(e)){let w=0;for(const N of E){const C=k[N];if(!C)continue;let I=0;for(const T of M)C[T]?.done&&(I+=1);I>0&&(w+=1,i+=I)}w>0&&(c.push(m),w>l&&(l=w),w>=4&&(a=!0))}c.sort();const r=new Set(c);let p=0;const o=V(t);let u=r.has(t)?t:r.has(o)?o:"";for(;u&&r.has(u);)p+=1,u=V(u);let g=0,A=0;for(let m=0;m<c.length;m++){const k=c[m];m>0&&V(k)===c[m-1]?A+=1:A=1,A>g&&(g=A)}return{currentStreak:p,bestStreak:g,totalWins:i,activeDays:c.length,hasQuadDay:a,maxGamesInOneDay:l}}function We(e){const t=new Map;for(const a of e.perGameBoards){const l=`${a.gameId}_${a.tierKey}`;for(const r of a.entries){if(!r.uid)continue;let p=t.get(r.uid);p||(p={uid:r.uid,displayName:r.displayName||"Player",avatar:r.avatar||"",isCreator:!!r.isCreator,puzzles:new Map,games:new Set},t.set(r.uid,p)),!p.avatar&&r.avatar&&(p.avatar=r.avatar),r.isCreator&&(p.isCreator=!0);const o=Math.max(0,Math.round(r.score||0)),u=p.puzzles.get(l)??0;o>u&&p.puzzles.set(l,o),p.games.add(a.gameId)}}const c=[],i=new Set;for(const a of t.values()){i.add(a.uid);let l=0;for(const r of a.puzzles.values())l+=r;c.push({rank:0,uid:a.uid,displayName:a.displayName,avatar:a.avatar,studioPts:l,winsCount:a.puzzles.size,gamesPlayed:E.filter(r=>a.games.has(r)),isCurrentUser:!!(e.currentUid&&a.uid===e.currentUid),isCreator:a.isCreator})}if(e.serverStudioRows)for(const a of e.serverStudioRows)!a.uid||i.has(a.uid)||c.push({rank:0,uid:a.uid,displayName:a.displayName||"Player",avatar:a.avatar||"",studioPts:a.studioPts,winsCount:a.winsCount,gamesPlayed:E.filter(l=>a.gamesPlayed.includes(l)),isCurrentUser:!!(e.currentUid&&a.uid===e.currentUid),isCreator:!!a.isCreator});return c.sort((a,l)=>l.studioPts-a.studioPts||l.winsCount-a.winsCount),c.map((a,l)=>({...a,rank:l+1}))}function Ge(e){return e==="playful"||e==="difficulty"||e==="milestone"||e==="skill"||e==="daily"?e:"milestone"}function Ue(e){switch(e){case"difficulty":return"shield";case"skill":return"compass";case"daily":return"crown";case"playful":return"bolt";default:return"grid"}}function he(e){const t={},c=`${e.todayKey}T12:00:00Z`,i=o=>!!e.earnedWebIds[o];e.stats.bestStreak>=3&&!i("studio_streak_3")&&(t.studio_streak_3=c),e.stats.bestStreak>=7&&!i("studio_streak_7")&&(t.studio_streak_7=c),e.stats.bestStreak>=14&&!i("studio_streak_14")&&(t.studio_streak_14=c),e.stats.maxGamesInOneDay>=2&&!i("studio_polymath")&&(t.studio_polymath=c),e.stats.maxGamesInOneDay>=3&&!i("studio_hat_trick")&&(t.studio_hat_trick=c),e.stats.hasQuadDay&&!i("studio_quad_sweep")&&(t.studio_quad_sweep=c),e.stats.totalWins>=10&&!i("studio_10_dailies")&&(t.studio_10_dailies=c),e.stats.totalWins>=50&&!i("studio_50_dailies")&&(t.studio_50_dailies=c);const a={...e.earnedWebIds,...t},l=o=>{if(!a[o]){if(o==="studio_streak_3")return{current:e.stats.currentStreak,target:3,label:`${e.stats.currentStreak}/3 days`};if(o==="studio_streak_7")return{current:e.stats.currentStreak,target:7,label:`${e.stats.currentStreak}/7 days`};if(o==="studio_streak_14")return{current:e.stats.currentStreak,target:14,label:`${e.stats.currentStreak}/14 days`};if(o==="studio_10_dailies")return{current:e.stats.totalWins,target:10,label:`${e.stats.totalWins}/10 wins`};if(o==="studio_50_dailies")return{current:e.stats.totalWins,target:50,label:`${e.stats.totalWins}/50 wins`}}},r=e.yassCatalog.slice().sort((o,u)=>(o.order??999)-(u.order??999)||o.id.localeCompare(u.id)).map(o=>{const u=Ge(o.category),g=e.yassProgress[o.id];return{id:`yass_${o.id}`,scope:"yass",name:o.name,category:u,criteria:o.description||"Earn in Y.A.S.S.",flavor:o.achievedDescription||o.description||"Earned in Y.A.S.S.",motif:Ue(u),earnedAt:g?.unlocked?g.unlockedAt||c:void 0}});return{items:[...Ee.map(o=>({...o,earnedAt:a[o.id],progress:l(o.id)})),...r],newlyDerivedStudioIds:t}}const S={yass:{name:"Y.A.S.S.",color:"#4f46e5",href:"/play/",icon:"/img/yass/icon-256.webp",tiers:["1-Suit","2-Suit","4-Suit"]},yarp:{name:"Y.A.R.P.",color:"#0284c7",href:"/yarp/",icon:"/img/yarp/icon.svg",tiers:["Easy","Medium","Hard"]},yads:{name:"Y.A.D.S.",color:"#0f766e",href:"/yads/",icon:"/img/yads/icon.svg",tiers:["Easy","Medium","Hard"]},yapp:{name:"Y.A.P.P.",color:"#d97706",href:"/yapp/",icon:"/img/yapp/icon.svg",tiers:["Easy","Medium","Hard"]}};function K(e){return String(e).padStart(2,"0")}function je(e){const[t,c,i]=e.split("-").map(Number);return new Date(t,c-1,i).toLocaleDateString("en-US",{weekday:"short",month:"short",day:"numeric"})}function ye(e){if(!e)return"Earned";const t=new Date(e);return Number.isNaN(t.getTime())?"Earned":t.toLocaleDateString("en-US",{month:"short",day:"numeric"})}function Re(e,t){return new Date(e,t,1).toLocaleDateString("en-US",{month:"long",year:"numeric"})}function U(e){if(!e)return 0;let t=0;for(const c of M)e[c]?.done&&(t+=1);return t}function xe(){const e=(window.location.hash||"").replace("#","").toLowerCase();return e==="calendar"||e==="trophies"||e==="standings"?e:"standings"}function Ye(e){const t=Ie(),c=ue(t),[i,a]=t.split("-").map(Number),l=new Ae;let r=xe(),p="all",o=i,u=a-1,g=t,A="all",m=null,k="all",w=0,N=!1,C=!1,I=null,T=!1,_=null,j=!0,Z=!1,re=!0,R={yass:{t1:[],t2:[],t3:[]},yarp:{t1:[],t2:[],t3:[]},yads:{t1:[],t2:[],t3:[]},yapp:{t1:[],t2:[],t3:[]}},J=[],H=be({todayKey:t}),x=pe(H,t),q=he({earnedWebIds:l.getState().earnedIds,stats:x,yassCatalog:[],yassProgress:{},todayKey:t}).items,X=0;async function ee(){const d=++X,n=_?.uid??null;j=!0,Z=!!n,v();const[y,s]=await Promise.all([we({dateKey:t,currentUid:n}),n?Ne({uid:n,year:String(i)}):Promise.resolve(null)]);if(d!==X)return;R=y.boards,re=y.yassRequiresAuth,j=!1,Z=!1;const b=[];for(const h of E)for(const f of M)b.push({gameId:h,tierKey:f,entries:R[h][f]});J=We({serverStudioRows:y.studioRows,perGameBoards:b,currentUid:n});const D={};if(n)for(const h of M){const f=R.yass[h].find(L=>L.uid===n);f&&(D[h]={score:f.score,detail:f.detail})}H=be({todayKey:t,cloudCalendarDays:s?.calendarDays,backfillDocs:s?.backfillDocs,yassDotdDocs:s?.yassDotdDocs,yassTodayScores:D}),x=pe(H,t);const B={...l.getState().earnedIds,...s?.cloudEarnedIds??{}},z=he({earnedWebIds:B,stats:x,yassCatalog:s?.yassCatalog??[],yassProgress:s?.yassProgress??{},todayKey:t});if(q=z.items,n){const h={};for(const[f,L]of Object.entries({...B,...z.newlyDerivedStudioIds}))s?.cloudEarnedIds?.[f]||(h[f]=L);Object.keys(h).length>0&&He(n,{...B,...h})}v()}async function Q(d){if(!C){C=!0,I=null,v();try{d==="apple"?await Le():await Me(),T=!1,Pe("sign_in_success",{game_id:"hub",provider:d})}catch(n){const y=n instanceof Error?n.message:"Sign-in cancelled";y.includes("popup-closed-by-user")||(I=y)}finally{C=!1,v()}}}_e((d,n)=>{const y=_?.uid??null;N=n,_=d,Be(d?.uid??null,{provider:d?.provider}),n&&(d?.uid??null)!==y||n&&j&&X===0?ee():v()}),ee();function fe(){const d=H[t],n=q.filter(b=>!!b.earnedAt).length,y=E.reduce((b,D)=>b+U(d?.[D]),0),s=new Date(`${t}T12:00:00`).toLocaleDateString("en-US",{weekday:"long",month:"short",day:"numeric"});return`
      <header class="hub-top">
        <div class="hub-title-row">
          <div>
            <h1>Stats</h1>
            <span class="hub-date-sub">Daily #${c} · ${s} · ${y} of 12 puzzles done</span>
          </div>
          <div class="hub-stats-inline">
            <span title="Shared streak across all 4 games"><strong>🔥 ${x.currentStreak}</strong> streak</span>
            <span class="hub-sep">·</span>
            <span title="Total official daily puzzles won"><strong>${x.totalWins}</strong> wins</span>
            <span class="hub-sep">·</span>
            <span title="Trophies earned across all games"><strong>${n}/${q.length}</strong> trophies</span>
          </div>
        </div>

        <div class="hub-today-games">
          ${E.map(b=>{const D=S[b],Y=U(d?.[b]);return`
              <a class="hub-today-chip ${Y===3?"is-complete":""}" href="${D.href}">
                <img src="${D.icon}" alt="" width="22" height="22" />
                <strong>${D.name}</strong>
                <div class="hub-chip-pips" aria-label="${Y} of 3 complete">
                  ${M.map(z=>`<span class="hub-pip ${d?.[b]?.[z]?"done":""}" style="--gcol:${D.color};"></span>`).join("")}
                </div>
              </a>
            `}).join("")}
        </div>
      </header>
    `}function le(d){return!N||_?"":`
      <div class="hub-signin-banner">
        <span>${d}</span>
        <button type="button" class="hub-signin-btn" id="btnHubSignIn">Sign In</button>
      </div>
    `}function ge(){const n=Te()==="nonprod"?" · nonprod":"",y=M[w]??"t1";return`
      <div class="hub-filter-bar" role="group" aria-label="Standings view">
        ${["all",...E].map(s=>{const b=s==="all"?"All Games":S[s].name;return`<button type="button" class="hub-pill ${k===s?"active":""}" data-standings-filter="${s}">${b}</button>`}).join("")}
      </div>

      ${k==="all"?`
        <div class="hub-card">
          <div class="hub-section-head">
            <h2>Combined Standings${n}</h2>
            <span class="hub-muted-mono">Total daily points</span>
          </div>
          ${j?'<div class="hub-empty-msg">Loading standings…</div>':J.length===0?'<div class="hub-empty-msg">No verified scores yet today. Complete any Daily puzzle to claim #1.</div>':`
                  <div class="hub-lb-list">
                    ${J.slice(0,30).map(s=>`
                          <div class="hub-lb-row ${s.isCurrentUser?"is-me":""}">
                            <div class="hub-lb-rank">${s.rank}</div>
                            ${s.avatar?`<img class="hub-lb-avatar-img" src="${$(s.avatar)}" alt="" width="32" height="32" referrerpolicy="no-referrer" />`:`<div class="hub-lb-avatar">${$(s.displayName.slice(0,2).toUpperCase())}</div>`}
                            <div class="hub-lb-info">
                              <div class="hub-lb-name">
                                ${$(s.displayName)}
                                ${s.isCreator?'<span class="hub-lab-badge">LAB</span>':""}
                              </div>
                              <div class="hub-lb-dots">
                                ${E.map(b=>`<span class="hub-lb-dot ${s.gamesPlayed.includes(b)?"on":""}" style="--gcol:${S[b].color};" title="${S[b].name}"></span>`).join("")}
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
            <h2>${S[k].name}</h2>
            <div class="hub-tier-tabs">
              ${S[k].tiers.map((s,b)=>`<button type="button" class="hub-tier-tab ${w===b?"active":""}" data-standings-tier="${b}">${s}</button>`).join("")}
            </div>
          </div>
          ${k==="yass"&&re?`<div class="hub-empty-msg">
                   Sign in to view today’s Y.A.S.S. Deal of the Day standings.
                   <div style="margin-top:10px;"><button type="button" class="hub-signin-btn" id="btnYassBoardSignIn">Sign In</button></div>
                 </div>`:j?'<div class="hub-empty-msg">Loading standings…</div>':R[k][y].length===0?`<div class="hub-empty-msg">No verified scores on ${S[k].tiers[w]} yet today.</div>`:`
                    <div class="hub-lb-list">
                      ${R[k][y].slice(0,25).map((s,b)=>`
                            <div class="hub-lb-row ${!!(_&&s.uid===_.uid)?"is-me":""}">
                              <div class="hub-lb-rank">${b+1}</div>
                              ${s.avatar?`<img class="hub-lb-avatar-img" src="${$(s.avatar)}" alt="" width="32" height="32" referrerpolicy="no-referrer" />`:`<div class="hub-lb-avatar" style="background:${S[k].color};">${$(s.displayName.slice(0,2).toUpperCase())}</div>`}
                              <div class="hub-lb-info">
                                <div class="hub-lb-name">
                                  ${$(s.displayName)}
                                  ${s.isCreator?'<span class="hub-lab-badge">LAB</span>':""}
                                </div>
                                <div class="hub-lb-detail">${$(s.detail)}</div>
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
    `}function me(){const d=new Date(o,u+1,0).getDate(),n=new Date(o,u,1).getDay(),y=o===i&&u===a-1,s=[];for(let h=0;h<n;h++)s.push('<div class="hub-cal-empty"></div>');for(let h=1;h<=d;h++){const f=`${o}-${K(u+1)}-${K(h)}`,L=f>t,F=f===t,te=f===g,W=H[f];let P="",G=!1;if(!L&&W)if(p==="all")G=E.filter(O=>U(W[O])>0).length===4,P=`
            <div class="hub-quad-dots">
              ${E.map(O=>`<span class="hub-qdot ${U(W[O])>0?"on":"off"}" style="--gcol:${S[O].color};"></span>`).join("")}
            </div>
          `;else{const se=W[p];G=U(se)===3,P=`
            <div class="hub-tier-dots">
              ${M.map(de=>`<span class="hub-tdot ${se?.[de]?"on":"off"}" style="--gcol:${S[p].color};"></span>`).join("")}
            </div>
          `}s.push(`
        <button
          type="button"
          class="hub-cal-cell ${F?"is-today":""} ${te?"is-selected":""} ${L?"is-future":""} ${G?"is-full":""}"
          data-cal-date="${f}"
          ${L?"disabled":""}
        >
          <span class="hub-cal-num">${h}</span>
          ${P}
        </button>
      `)}const b=H[g],D=g===t,Y=p==="all"?[...E]:[p],B=ue(g),z=Y.map(h=>{const f=S[h],L=b?.[h],F=U(L);return!D&&F===0&&p==="all"?"":`
          <div class="hub-day-game">
            <div class="hub-day-game-head">
              <div class="hub-day-game-id">
                <img src="${f.icon}" alt="" width="20" height="20" />
                <strong>${f.name}</strong>
              </div>
              ${D&&F<3?`<a class="hub-play-link" href="${f.href}">Play →</a>`:F===3?'<span class="hub-all3-pill">3/3 ★</span>':""}
            </div>
            <div class="hub-day-tiers">
              ${M.map((te,W)=>{const P=L?.[te],G=f.tiers[W];return P?`
                  <div class="hub-tier-slot ${P.perfect?"perf":"done"}" style="--gcol:${f.color};">
                    <span class="hub-ts-name">${G}</span>
                    ${P.score>0?`<span class="hub-ts-score">${P.score.toLocaleString()}</span>`:'<span class="hub-ts-score">✓</span>'}
                    <span class="hub-ts-detail">${$(P.detail)}</span>
                  </div>
                `:`
                    <div class="hub-tier-slot empty">
                      <span class="hub-ts-name">${G}</span>
                      <span class="hub-ts-detail">${D?"Open":"—"}</span>
                    </div>
                  `}).join("")}
            </div>
          </div>
        `}).filter(Boolean).join("");return`
      ${le("Sign in to sync your 4-game calendar and streaks across devices.")}
      <div class="hub-filter-bar" role="group" aria-label="Filter calendar by game">
        ${["all",...E].map(h=>{const f=h==="all"?"All Games":S[h].name;return`<button type="button" class="hub-pill ${p===h?"active":""}" data-cal-filter="${h}">${f}</button>`}).join("")}
      </div>

      <div class="hub-cal-grid-wrap">
        <div class="hub-card">
          <div class="hub-cal-nav">
            <button type="button" class="hub-nav-btn" id="btnPrevMonth" aria-label="Previous month">‹</button>
            <h2>${Re(o,u)}</h2>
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
              ${E.map(h=>`<span><i style="background:${S[h].color};"></i>${S[h].name}</span>`).join("")}
            </div>
          `:""}
        </div>

        <div class="hub-card">
          <div class="hub-day-card-head">
            <h3>${je(g)}</h3>
            <span class="hub-muted-mono">${B>0?`#${B}`:""}</span>
          </div>

          ${Z?'<div class="hub-day-empty">Syncing history…</div>':z?`<div class="hub-day-games">${z}</div>`:'<div class="hub-day-empty">Not played</div>'}
        </div>
      </div>
    `}function $e(){const d=q.filter(s=>!s.earnedAt&&s.progress).slice(0,2),n=q.filter(s=>A==="all"?!0:s.scope===A),y=n.filter(s=>!!s.earnedAt).length;return`
      ${le("Sign in to include your Y.A.S.S. trophies and sync across devices.")}
      ${d.length>0?`
        <div class="hub-upnext-row">
          ${d.map(s=>{const b=s.progress?Math.min(96,Math.max(8,Math.round(s.progress.current/s.progress.target*100))):0;return`
                <button type="button" class="hub-almost-item" data-inspect-trophy="${s.id}">
                  <div class="hub-almost-coin">${ae(s,!1,44)}</div>
                  <div class="hub-almost-copy">
                    <div class="hub-almost-top">
                      <strong>${$(s.name)}</strong>
                      <span>${$(s.progress?.label??"")}</span>
                    </div>
                    <div class="hub-prog-bar"><div class="hub-prog-fill" style="width:${b}%;background:${ce[s.category]};"></div></div>
                  </div>
                </button>
              `}).join("")}
        </div>
      `:""}

      <div class="hub-filter-bar" role="group" aria-label="Filter trophies">
        ${["all","studio",...E].map(s=>{const b=s==="all"?"All":s==="studio"?"Studio":S[s].name;return`<button type="button" class="hub-pill ${A===s?"active":""}" data-trophy-filter="${s}">${b}</button>`}).join("")}
        <span class="hub-filter-count">${y}/${n.length}</span>
      </div>

      ${n.length===0?`<div class="hub-card"><div class="hub-empty-msg">${A==="yass"&&!_?"Sign in to load your Y.A.S.S. trophies.":"No trophies in this category yet."}</div></div>`:`
        <div class="hub-trophy-grid">
          ${n.map(s=>{const b=!!s.earnedAt;return`
                <button type="button" class="hub-trophy-tile ${b?"earned":"locked"}" data-inspect-trophy="${s.id}">
                  <div class="hub-trophy-svg">${ae(s,b,64)}</div>
                  <div class="hub-trophy-name">${$(s.name)}</div>
                  <div class="hub-trophy-sub">${b?ye(s.earnedAt):"Locked"}</div>
                </button>
              `}).join("")}
        </div>
      `}
    `}function Se(){if(!m)return"";const d=m,n=!!d.earnedAt,y=d.scope==="studio"?"Studio":S[d.scope].name;return`
      <div class="hub-modal-backdrop" id="hubTrophyBackdrop" role="dialog" aria-modal="true" aria-label="Achievement details">
        <div class="hub-modal-card">
          <button type="button" class="hub-modal-close" id="btnCloseInspect" aria-label="Close">✕</button>
          <div class="hub-inspect-coin">${ae(d,n,128)}</div>
          <span class="tag">${y}</span>
          <h2>${$(d.name)}</h2>
          <p class="hub-inspect-desc">${$(n?d.flavor:d.criteria)}</p>
          ${n?`<div class="hub-inspect-earned">Earned ${ye(d.earnedAt)}</div>`:d.progress?`<div class="hub-inspect-prog">
                     <span>${$(d.progress.label)}</span>
                     <div class="hub-prog-bar"><div class="hub-prog-fill" style="width:${Math.min(96,Math.max(8,Math.round(d.progress.current/d.progress.target*100)))}%;background:${ce[d.category]};"></div></div>
                   </div>`:'<div class="hub-inspect-locked">Locked</div>'}
        </div>
      </div>
    `}function ke(){return T?`
      <div class="hub-modal-backdrop" id="hubSignInBackdrop" role="dialog" aria-modal="true" aria-label="Sign in">
        <div class="hub-modal-card">
          <button type="button" class="hub-modal-close" id="btnCloseSignIn" aria-label="Close">✕</button>
          <h2>Sign In</h2>
          <p class="hub-inspect-desc">Syncs your 4-game calendar, shared streaks, and trophies across devices.</p>
          ${I?`<div class="hub-auth-err">${$(I)}</div>`:""}
          <div class="hub-auth-btns">
            <button type="button" class="hub-auth-btn apple" id="btnHubApple" ${C?"disabled":""}>Sign in with Apple</button>
            <button type="button" class="hub-auth-btn google" id="btnHubGoogle" ${C?"disabled":""}>Sign in with Google</button>
          </div>
        </div>
      </div>
    `:""}function v(){if(Ce({user:_?{name:_.name,photoUrl:_.photoUrl,nameIsGenerated:_.nameIsGenerated}:null,authResolved:N,onSignIn:()=>{I=null,T=!0,v()},onOpenProfile:()=>{window.location.href="/yarp/"},onSignOut:async()=>{await ze()}}),N&&!_){e.innerHTML=`
        <div class="hub-shell wrap">
          <div class="hub-card" style="max-width:420px;margin:28px auto;text-align:center;padding:28px 22px;">
            <h1 style="margin:0 0 8px;font-size:1.55rem;">Stats</h1>
            <p class="hub-inspect-desc" style="margin-bottom:18px;">
              Sign in to view your 4-game standings, completion calendar, shared streaks, and trophies.
            </p>
            ${I?`<div class="hub-auth-err">${$(I)}</div>`:""}
            <div class="hub-auth-btns">
              <button type="button" class="hub-auth-btn apple" id="btnHubApple" ${C?"disabled":""}>Sign in with Apple</button>
              <button type="button" class="hub-auth-btn google" id="btnHubGoogle" ${C?"disabled":""}>Sign in with Google</button>
            </div>
          </div>
        </div>
      `,e.querySelector("#btnHubApple")?.addEventListener("click",()=>Q("apple")),e.querySelector("#btnHubGoogle")?.addEventListener("click",()=>Q("google"));return}e.innerHTML=`
      <div class="hub-shell wrap">
        ${fe()}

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
    `,e.querySelectorAll("[data-hub-tab]").forEach(n=>{n.addEventListener("click",()=>{const y=n.dataset.hubTab;r=y,window.history.replaceState(null,"",`#${y}`),v()})});const d=()=>{I=null,T=!0,v()};e.querySelector("#btnHubSignIn")?.addEventListener("click",d),e.querySelector("#btnYassBoardSignIn")?.addEventListener("click",d),e.querySelector("#btnCloseSignIn")?.addEventListener("click",()=>{T=!1,v()}),e.querySelector("#hubSignInBackdrop")?.addEventListener("click",n=>{n.target.id==="hubSignInBackdrop"&&(T=!1,v())}),e.querySelector("#btnHubApple")?.addEventListener("click",()=>Q("apple")),e.querySelector("#btnHubGoogle")?.addEventListener("click",()=>Q("google")),e.querySelectorAll("[data-cal-filter]").forEach(n=>{n.addEventListener("click",()=>{p=n.dataset.calFilter,v()})}),e.querySelector("#btnPrevMonth")?.addEventListener("click",()=>{u===0?(o-=1,u=11):u-=1;const n=new Date(o,u+1,0).getDate();g=`${o}-${K(u+1)}-${K(n)}`,v()}),e.querySelector("#btnNextMonth")?.addEventListener("click",()=>{o===i&&u===a-1||(u===11?(o+=1,u=0):u+=1,g=o===i&&u===a-1?t:`${o}-${K(u+1)}-01`,v())}),e.querySelectorAll("[data-cal-date]").forEach(n=>{n.addEventListener("click",()=>{const y=n.dataset.calDate;y&&(g=y,v())})}),e.querySelectorAll("[data-trophy-filter]").forEach(n=>{n.addEventListener("click",()=>{A=n.dataset.trophyFilter,v()})}),e.querySelectorAll("[data-inspect-trophy]").forEach(n=>{n.addEventListener("click",()=>{const y=n.dataset.inspectTrophy;m=q.find(s=>s.id===y)??null,v()})}),e.querySelector("#btnCloseInspect")?.addEventListener("click",()=>{m=null,v()}),e.querySelector("#hubTrophyBackdrop")?.addEventListener("click",n=>{n.target.id==="hubTrophyBackdrop"&&(m=null,v())}),e.querySelectorAll("[data-standings-filter]").forEach(n=>{n.addEventListener("click",()=>{k=n.dataset.standingsFilter,w=0,v()})}),e.querySelectorAll("[data-standings-tier]").forEach(n=>{n.addEventListener("click",()=>{w=Number(n.dataset.standingsTier)||0,v()})})}window.addEventListener("keydown",d=>{d.key==="Escape"&&(m?(m=null,v()):T&&(T=!1,v()))}),v()}const ve=document.getElementById("dailyHubRoot");ve&&Ye(ve);
