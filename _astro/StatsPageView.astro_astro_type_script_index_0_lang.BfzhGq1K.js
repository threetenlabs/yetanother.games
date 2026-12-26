import{D as Tt,A as Mt,S as Pt,a as ft,r as ot}from"./dailyStore.MboajcIZ.js";import{g as J,f as lt,a as zt,b as gt,s as Bt,t as rt,c as Ht,d as qt,e as n,h as c,i as Et,l as dt,j as X,r as Wt,k as jt,m as Nt,n as Rt,o as ct,p as Gt,L as xt,q as Ut,u as Ot,v as Kt,w as Yt}from"./i18n.CQabuhGa.js";import{r as Ft}from"./headerAuth.DG3O0Lhg.js";const D=["yass","yarp","yads","yapp"],P=["t1","t2","t3"],ut={easy:"t1",medium:"t2",hard:"t3"};function bt(t,s){if(t==="yarp"){const o=s.perfect??s.moves<=s.optimal;return{done:!0,perfect:o,score:s.score,detail:o?"Optimal":`${s.moves}/${s.optimal} · ${lt(s.elapsedSec)}`}}if(t==="yads"){const o=s.perfect??s.moves<=s.optimal;return{done:!0,perfect:o,score:s.score,detail:o?"Under Par":`${s.moves}m · ${lt(s.elapsedSec)}`}}const p=s.perfect??(s.moves===0&&(s.resets??0)===0);return{done:!0,perfect:p,score:s.score,detail:p?"Flawless":lt(s.elapsedSec)}}function Qt(){return{t1:null,t2:null,t3:null}}function mt(t){const s={},p=(o,a)=>(s[o]||(s[o]={}),s[o][a]||(s[o][a]=Qt()),s[o][a]);if(t.cloudCalendarDays){for(const[o,a]of Object.entries(t.cloudCalendarDays))if(!(!a||!/^\d{4}-\d{2}-\d{2}$/.test(o)))for(const d of["yarp","yads","yapp"]){const r=a[d];if(!r)continue;const v=p(o,d);for(const l of["easy","medium","hard"]){const b=r[l];b&&typeof b.score=="number"&&(v[ut[l]]=bt(d,b))}}}if(t.backfillDocs)for(const o of t.backfillDocs){if(!/^\d{4}-\d{2}-\d{2}$/.test(o.dateKey))continue;const a=p(o.dateKey,o.gameId);for(const d of["easy","medium","hard"]){const r=o.tiers[d],v=ut[d];r&&!a[v]&&(a[v]=bt(o.gameId,r))}}if(t.localStorage!==null){const o=t.localStorage??(typeof localStorage<"u"?localStorage:null);if(o&&t.todayKey){let a=t.todayKey;for(let d=0;d<45;d++){for(const r of["yarp","yads","yapp"]){const l=new Tt(r,{storage:o}).getDayCompletions(a);for(const b of["easy","medium","hard"]){const m=l[b];if(!m)continue;const I=p(a,r),$=ut[b];I[$]||(I[$]=bt(r,m))}}a=J(a)}}}if(t.yassDotdDocs)for(const o of t.yassDotdDocs){if(!o.date||!/^\d{4}-\d{2}-\d{2}$/.test(o.date)||!o.completedSuits)continue;const a=o.completedSuits;if(!a[1]&&!a[2]&&!a[4])continue;const d=p(o.date,"yass");a[1]&&!d.t1&&(d.t1={done:!0,perfect:!1,score:0,detail:"Won"}),a[2]&&!d.t2&&(d.t2={done:!0,perfect:!1,score:0,detail:"Won"}),a[4]&&!d.t3&&(d.t3={done:!0,perfect:!1,score:0,detail:"Won"})}if(t.todayKey&&t.yassTodayScores&&P.some(a=>!!t.yassTodayScores?.[a])){const a=p(t.todayKey,"yass");for(const d of P){const r=t.yassTodayScores[d];r&&(a[d]={done:!0,perfect:!1,score:r.score,detail:r.detail||"Won"})}}return s}function $t(t,s){const p=[];let o=0,a=!1,d=0;for(const[$,k]of Object.entries(t)){let w=0;for(const q of D){const T=k[q];if(!T)continue;let A=0;for(const M of P)T[M]?.done&&(A+=1);A>0&&(w+=1,o+=A)}w>0&&(p.push($),w>d&&(d=w),w>=4&&(a=!0))}p.sort();const r=new Set(p);let v=0;const l=J(s);let b=r.has(s)?s:r.has(l)?l:"";for(;b&&r.has(b);)v+=1,b=J(b);let m=0,I=0;for(let $=0;$<p.length;$++){const k=p[$];$>0&&J(k)===p[$-1]?I+=1:I=1,I>m&&(m=I)}return{currentStreak:v,bestStreak:m,totalWins:o,activeDays:p.length,hasQuadDay:a,maxGamesInOneDay:d}}function Vt(t){const s=new Map;for(const a of t.perGameBoards){const d=`${a.gameId}_${a.tierKey}`;for(const r of a.entries){if(!r.uid)continue;let v=s.get(r.uid);v||(v={uid:r.uid,displayName:r.displayName||"Player",avatar:r.avatar||"",isCreator:!!r.isCreator,puzzles:new Map,games:new Set},s.set(r.uid,v)),!v.avatar&&r.avatar&&(v.avatar=r.avatar),r.isCreator&&(v.isCreator=!0);const l=Math.max(0,Math.round(r.score||0)),b=v.puzzles.get(d)??0;l>b&&v.puzzles.set(d,l),v.games.add(a.gameId)}}const p=[],o=new Set;for(const a of s.values()){o.add(a.uid);let d=0;for(const r of a.puzzles.values())d+=r;p.push({rank:0,uid:a.uid,displayName:a.displayName,avatar:a.avatar,studioPts:d,winsCount:a.puzzles.size,gamesPlayed:D.filter(r=>a.games.has(r)),isCurrentUser:!!(t.currentUid&&a.uid===t.currentUid),isCreator:a.isCreator})}if(t.serverStudioRows)for(const a of t.serverStudioRows)!a.uid||o.has(a.uid)||p.push({rank:0,uid:a.uid,displayName:a.displayName||"Player",avatar:a.avatar||"",studioPts:a.studioPts,winsCount:a.winsCount,gamesPlayed:D.filter(d=>a.gamesPlayed.includes(d)),isCurrentUser:!!(t.currentUid&&a.uid===t.currentUid),isCreator:!!a.isCreator});return p.sort((a,d)=>d.studioPts-a.studioPts||d.winsCount-a.winsCount),p.map((a,d)=>({...a,rank:d+1}))}function Zt(t){return t==="playful"||t==="difficulty"||t==="milestone"||t==="skill"||t==="daily"?t:"milestone"}function Jt(t){switch(t){case"difficulty":return"shield";case"skill":return"compass";case"daily":return"crown";case"playful":return"bolt";default:return"grid"}}function St(t){const s={},p=`${t.todayKey}T12:00:00Z`,o=l=>!!t.earnedWebIds[l];t.stats.bestStreak>=3&&!o("studio_streak_3")&&(s.studio_streak_3=p),t.stats.bestStreak>=7&&!o("studio_streak_7")&&(s.studio_streak_7=p),t.stats.bestStreak>=14&&!o("studio_streak_14")&&(s.studio_streak_14=p),t.stats.maxGamesInOneDay>=2&&!o("studio_polymath")&&(s.studio_polymath=p),t.stats.maxGamesInOneDay>=3&&!o("studio_hat_trick")&&(s.studio_hat_trick=p),t.stats.hasQuadDay&&!o("studio_quad_sweep")&&(s.studio_quad_sweep=p),t.stats.totalWins>=10&&!o("studio_10_dailies")&&(s.studio_10_dailies=p),t.stats.totalWins>=50&&!o("studio_50_dailies")&&(s.studio_50_dailies=p);const a={...t.earnedWebIds,...s},d=l=>{if(!a[l]){if(l==="studio_streak_3")return{current:t.stats.currentStreak,target:3,label:`${t.stats.currentStreak}/3 days`};if(l==="studio_streak_7")return{current:t.stats.currentStreak,target:7,label:`${t.stats.currentStreak}/7 days`};if(l==="studio_streak_14")return{current:t.stats.currentStreak,target:14,label:`${t.stats.currentStreak}/14 days`};if(l==="studio_10_dailies")return{current:t.stats.totalWins,target:10,label:`${t.stats.totalWins}/10 wins`};if(l==="studio_50_dailies")return{current:t.stats.totalWins,target:50,label:`${t.stats.totalWins}/50 wins`}}},r=t.yassCatalog.slice().sort((l,b)=>(l.order??999)-(b.order??999)||l.id.localeCompare(b.id)).map(l=>{const b=Zt(l.category),m=t.yassProgress[l.id];return{id:`yass_${l.id}`,scope:"yass",name:l.name,category:b,criteria:l.description||"Earn in Y.A.S.S.",flavor:l.achievedDescription||l.description||"Earned in Y.A.S.S.",motif:Jt(b),earnedAt:m?.unlocked?m.unlockedAt||p:void 0}});return{items:[...Mt.map(l=>({...l,earnedAt:a[l.id],progress:d(l.id)})),...r],newlyDerivedStudioIds:s}}const _={yass:{name:"Y.A.S.S.",color:"#4f46e5",href:"/play/",icon:"/img/yass/icon-256.webp",tiers:["1-Suit","2-Suit","4-Suit"]},yarp:{name:"Y.A.R.P.",color:"#0284c7",href:"/yarp/",icon:"/img/yarp/icon.svg",tiers:["Easy","Medium","Hard"]},yads:{name:"Y.A.D.S.",color:"#0f766e",href:"/yads/",icon:"/img/yads/icon.svg",tiers:["Easy","Medium","Hard"]},yapp:{name:"Y.A.P.P.",color:"#d97706",href:"/yapp/",icon:"/img/yapp/icon.svg",tiers:["Easy","Medium","Hard"]}};function V(t){return String(t).padStart(2,"0")}function Xt(t){return Et(t,{weekday:"short",month:"short",day:"numeric"})}function _t(t){if(!t)return c("stats_earned",{date:""}).trim();const s=new Date(t);return Number.isNaN(s.getTime())?c("stats_earned",{date:""}).trim():s.toLocaleDateString(xt[X()].bcp47,{month:"short",day:"numeric"})}function te(t,s){return Gt(t,s)}function pt(t){return t==="yass"?_.yass.tiers:[ct("easy"),ct("medium"),ct("hard")]}function x(t){if(!t)return 0;let s=0;for(const p of P)t[p]?.done&&(s+=1);return s}function ee(){const t=(window.location.hash||"").replace("#","").toLowerCase();return t==="calendar"||t==="trophies"||t==="standings"?t:"standings"}function se(t){const s=zt(),p=gt(s),[o,a]=s.split("-").map(Number),d=new Pt;let r=ee(),v="all",l=o,b=a-1,m=s,I="all",$=null,k="all",w=0,q=!1,T=!1,A=null,M=!1,L=null,U=!0,tt=!1,ht=!0,O={yass:{t1:[],t2:[],t3:[]},yarp:{t1:[],t2:[],t3:[]},yads:{t1:[],t2:[],t3:[]},yapp:{t1:[],t2:[],t3:[]}},et=[],W=mt({todayKey:s}),K=$t(W,s),j=St({earnedWebIds:d.getState().earnedIds,stats:K,yassCatalog:[],yassProgress:{},todayKey:s}).items,st=0;async function at(){const u=++st,i=L?.uid??null;U=!0,tt=!!i,g();const[f,e]=await Promise.all([qt({dateKey:s,currentUid:i}),i?Kt({uid:i,year:String(o)}):Promise.resolve(null)]);if(u!==st)return;O=f.boards,ht=f.yassRequiresAuth,U=!1,tt=!1;const h=[];for(const C of D)for(const y of P)h.push({gameId:C,tierKey:y,entries:O[C][y]});et=Vt({serverStudioRows:f.studioRows,perGameBoards:h,currentUid:i});const E={};if(i)for(const C of P){const y=O.yass[C].find(S=>S.uid===i);y&&(E[C]={score:y.score,detail:y.detail})}W=mt({todayKey:s,cloudCalendarDays:e?.calendarDays,backfillDocs:e?.backfillDocs,yassDotdDocs:e?.yassDotdDocs,yassTodayScores:E}),K=$t(W,s);const B={...d.getState().earnedIds,...e?.cloudEarnedIds??{}},H=St({earnedWebIds:B,stats:K,yassCatalog:e?.yassCatalog??[],yassProgress:e?.yassProgress??{},todayKey:s});if(j=H.items,i){const C={};for(const[y,S]of Object.entries({...B,...H.newlyDerivedStudioIds}))e?.cloudEarnedIds?.[y]||(C[y]=S);Object.keys(C).length>0&&Yt(i,{...B,...C})}g()}async function Z(u){if(!T){T=!0,A=null,g();try{u==="apple"?await Nt():await Rt(),M=!1,rt("sign_in_completed",{game_id:"stats",provider:u})}catch(i){const f=i instanceof Error?i.message:"Sign-in cancelled";f.includes("popup-closed-by-user")||(A=f)}finally{T=!1,g()}}}Bt((u,i)=>{const f=L?.uid??null;q=i,L=u,Ut(u?.uid??null,{provider:u?.provider}),i&&(u?.uid??null)!==f||i&&U&&st===0?at():g()}),rt("game_viewed",{game_id:"stats",tab:r}),at();function Dt(){const u=W[s],i=j.filter(h=>!!h.earnedAt).length,f=D.reduce((h,E)=>h+x(u?.[E]),0),e=Et(s,{weekday:"long",month:"short",day:"numeric"});return`
      <header class="hub-top">
        <div class="hub-title-row">
          <div>
            <h1>${n(c("stats_title"))}</h1>
            <span class="hub-date-sub">${n(c("daily_num",{n:p}))} · ${n(e)} · ${n(c("stats_puzzles_done",{done:f,total:12}))}</span>
          </div>
          <div class="hub-stats-inline">
            <span><strong>🔥 ${K.currentStreak}</strong> ${n(c("stats_streak"))}</span>
            <span class="hub-sep">·</span>
            <span><strong>${K.totalWins}</strong> ${n(c("stats_wins"))}</span>
            <span class="hub-sep">·</span>
            <span><strong>${i}/${j.length}</strong> ${n(c("stats_trophies_lbl"))}</span>
          </div>
        </div>

        <div class="hub-today-games">
          ${D.map(h=>{const E=_[h],Y=x(u?.[h]);return`
              <a class="hub-today-chip ${Y===3?"is-complete":""}" href="${dt(X(),E.href)}">
                <img src="${E.icon}" alt="" width="22" height="22" />
                <strong>${E.name}</strong>
                <div class="hub-chip-pips" aria-label="${Y} of 3 complete">
                  ${P.map(H=>`<span class="hub-pip ${u?.[h]?.[H]?"done":""}" style="--gcol:${E.color};"></span>`).join("")}
                </div>
              </a>
            `}).join("")}
        </div>
      </header>
    `}function yt(u){return!q||L?"":`
      <div class="hub-signin-banner">
        <span>${u}</span>
        <button type="button" class="hub-signin-btn" id="btnHubSignIn">Sign In</button>
      </div>
    `}function It(){const i=Wt()==="nonprod"?" · nonprod":"",f=P[w]??"t1";return`
      <div class="hub-filter-bar" role="group" aria-label="${n(c("stats_standings"))}">
        ${["all",...D].map(e=>{const h=e==="all"?c("stats_all_games"):_[e].name;return`<button type="button" class="hub-pill ${k===e?"active":""}" data-standings-filter="${e}">${n(h)}</button>`}).join("")}
      </div>

      ${k==="all"?`
        <div class="hub-card">
          <div class="hub-section-head">
            <h2>${n(c("stats_combined"))}${i}</h2>
            <span class="hub-muted-mono">${n(c("stats_total_pts"))}</span>
          </div>
          ${U?`<div class="hub-empty-msg">${n(c("loading_standings"))}</div>`:et.length===0?`<div class="hub-empty-msg">${n(c("no_clears_yet"))}</div>`:`
                  <div class="hub-lb-list">
                    ${et.slice(0,30).map(e=>`
                          <div class="hub-lb-row ${e.isCurrentUser?"is-me":""}">
                            <div class="hub-lb-rank">${e.rank}</div>
                            ${e.avatar?`<img class="hub-lb-avatar-img" src="${n(e.avatar)}" alt="" width="32" height="32" referrerpolicy="no-referrer" />`:`<div class="hub-lb-avatar">${n(e.displayName.slice(0,2).toUpperCase())}</div>`}
                            <div class="hub-lb-info">
                              <div class="hub-lb-name">
                                ${n(e.displayName)}
                                ${e.isCreator?'<span class="hub-lab-badge">LAB</span>':""}
                              </div>
                              <div class="hub-lb-dots">
                                ${D.map(h=>`<span class="hub-lb-dot ${e.gamesPlayed.includes(h)?"on":""}" style="--gcol:${_[h].color};" title="${_[h].name}"></span>`).join("")}
                                <span class="hub-lb-puzzles">${n(c("stats_puzzles_count",{done:e.winsCount,total:12}))}</span>
                              </div>
                            </div>
                            <div class="hub-lb-score">
                              <strong>${e.studioPts.toLocaleString()}</strong>
                            </div>
                          </div>
                        `).join("")}
                  </div>
                `}
        </div>
      `:`
        <div class="hub-card">
          <div class="hub-section-head">
            <h2>${_[k].name}</h2>
            <div class="hub-tier-tabs">
              ${pt(k).map((e,h)=>`<button type="button" class="hub-tier-tab ${w===h?"active":""}" data-standings-tier="${h}">${n(e)}</button>`).join("")}
            </div>
          </div>
          ${k==="yass"&&ht?`<div class="hub-empty-msg">
                   ${n(c("stats_yass_signin"))}
                   <div style="margin-top:10px;"><button type="button" class="hub-signin-btn" id="btnYassBoardSignIn">${n(c("sign_in"))}</button></div>
                 </div>`:U?`<div class="hub-empty-msg">${n(c("loading_standings"))}</div>`:O[k][f].length===0?`<div class="hub-empty-msg">${n(c("stats_no_scores_tier",{tier:pt(k)[w]}))}</div>`:`
                    <div class="hub-lb-list">
                      ${O[k][f].slice(0,25).map((e,h)=>`
                            <div class="hub-lb-row ${!!(L&&e.uid===L.uid)?"is-me":""}">
                              <div class="hub-lb-rank">${h+1}</div>
                              ${e.avatar?`<img class="hub-lb-avatar-img" src="${n(e.avatar)}" alt="" width="32" height="32" referrerpolicy="no-referrer" />`:`<div class="hub-lb-avatar" style="background:${_[k].color};">${n(e.displayName.slice(0,2).toUpperCase())}</div>`}
                              <div class="hub-lb-info">
                                <div class="hub-lb-name">
                                  ${n(e.displayName)}
                                  ${e.isCreator?'<span class="hub-lab-badge">LAB</span>':""}
                                </div>
                                <div class="hub-lb-detail">${n(e.detail)}</div>
                              </div>
                              <div class="hub-lb-score">
                                <strong>${e.score.toLocaleString()}</strong>
                              </div>
                            </div>
                          `).join("")}
                    </div>
                  `}
        </div>
      `}
    `}function At(){const u=new Date(l,b+1,0).getDate(),i=new Date(l,b,1).getDay(),f=l===o&&b===a-1,e=[];for(let y=0;y<i;y++)e.push('<div class="hub-cal-empty"></div>');for(let y=1;y<=u;y++){const S=`${l}-${V(b+1)}-${V(y)}`,N=S>s,F=S===s,nt=S===m,R=W[S];let z="",G=!1;if(!N&&R)if(v==="all")G=D.filter(Q=>x(R[Q])>0).length===4,z=`
            <div class="hub-quad-dots">
              ${D.map(Q=>`<span class="hub-qdot ${x(R[Q])>0?"on":"off"}" style="--gcol:${_[Q].color};"></span>`).join("")}
            </div>
          `;else{const it=R[v];G=x(it)===3,z=`
            <div class="hub-tier-dots">
              ${P.map(vt=>`<span class="hub-tdot ${it?.[vt]?"on":"off"}" style="--gcol:${_[v].color};"></span>`).join("")}
            </div>
          `}e.push(`
        <button
          type="button"
          class="hub-cal-cell ${F?"is-today":""} ${nt?"is-selected":""} ${N?"is-future":""} ${G?"is-full":""}"
          data-cal-date="${S}"
          ${N?"disabled":""}
        >
          <span class="hub-cal-num">${y}</span>
          ${z}
        </button>
      `)}const h=W[m],E=m===s,Y=v==="all"?[...D]:[v],B=gt(m),H=Y.map(y=>{const S=_[y],N=h?.[y],F=x(N);return!E&&F===0&&v==="all"?"":`
          <div class="hub-day-game">
            <div class="hub-day-game-head">
              <div class="hub-day-game-id">
                <img src="${S.icon}" alt="" width="20" height="20" />
                <strong>${S.name}</strong>
              </div>
              ${E&&F<3?`<a class="hub-play-link" href="${dt(X(),S.href)}">${n(c("play"))} →</a>`:F===3?'<span class="hub-all3-pill">3/3 ★</span>':""}
            </div>
            <div class="hub-day-tiers">
              ${P.map((nt,R)=>{const z=N?.[nt],G=pt(y)[R];return z?`
                  <div class="hub-tier-slot ${z.perfect?"perf":"done"}" style="--gcol:${S.color};">
                    <span class="hub-ts-name">${n(G)}</span>
                    ${z.score>0?`<span class="hub-ts-score">${z.score.toLocaleString()}</span>`:'<span class="hub-ts-score">✓</span>'}
                    <span class="hub-ts-detail">${n(z.detail)}</span>
                  </div>
                `:`
                    <div class="hub-tier-slot empty">
                      <span class="hub-ts-name">${n(G)}</span>
                      <span class="hub-ts-detail">${n(E?c("stats_open"):"—")}</span>
                    </div>
                  `}).join("")}
            </div>
          </div>
        `}).filter(Boolean).join(""),C=jt().map(y=>`<span>${n(y)}</span>`).join("");return`
      ${yt(c("stats_signin_title"))}
      <div class="hub-filter-bar" role="group" aria-label="${n(c("stats_calendar"))}">
        ${["all",...D].map(y=>{const S=y==="all"?c("stats_all_games"):_[y].name;return`<button type="button" class="hub-pill ${v===y?"active":""}" data-cal-filter="${y}">${n(S)}</button>`}).join("")}
      </div>

      <div class="hub-cal-grid-wrap">
        <div class="hub-card">
          <div class="hub-cal-nav">
            <button type="button" class="hub-nav-btn" id="btnPrevMonth" aria-label="${n(c("back"))}">‹</button>
            <h2>${n(te(l,b))}</h2>
            <button type="button" class="hub-nav-btn" id="btnNextMonth" ${f?"disabled":""} aria-label="${n(c("next"))}">›</button>
          </div>

          <div class="hub-cal-dow">
            ${C}
          </div>
          <div class="hub-cal-grid">
            ${e.join("")}
          </div>

          ${v==="all"?`
            <div class="hub-cal-legend">
              ${D.map(y=>`<span><i style="background:${_[y].color};"></i>${_[y].name}</span>`).join("")}
            </div>
          `:""}
        </div>

        <div class="hub-card">
          <div class="hub-day-card-head">
            <h3>${n(Xt(m))}</h3>
            <span class="hub-muted-mono">${B>0?`#${B}`:""}</span>
          </div>

          ${tt?`<div class="hub-day-empty">${n(c("stats_syncing"))}</div>`:H?`<div class="hub-day-games">${H}</div>`:`<div class="hub-day-empty">${n(c("stats_not_played"))}</div>`}
        </div>
      </div>
    `}function Ct(){const u=j.filter(e=>!e.earnedAt&&e.progress).slice(0,2),i=j.filter(e=>I==="all"?!0:e.scope===I),f=i.filter(e=>!!e.earnedAt).length;return`
      ${yt("Sign in to include your Y.A.S.S. trophies and sync across devices.")}
      ${u.length>0?`
        <div class="hub-upnext-row">
          ${u.map(e=>{const h=e.progress?Math.min(96,Math.max(8,Math.round(e.progress.current/e.progress.target*100))):0;return`
                <button type="button" class="hub-almost-item" data-inspect-trophy="${e.id}">
                  <div class="hub-almost-coin">${ot(e,!1,44)}</div>
                  <div class="hub-almost-copy">
                    <div class="hub-almost-top">
                      <strong>${n(e.name)}</strong>
                      <span>${n(e.progress?.label??"")}</span>
                    </div>
                    <div class="hub-prog-bar"><div class="hub-prog-fill" style="width:${h}%;background:${ft[e.category]};"></div></div>
                  </div>
                </button>
              `}).join("")}
        </div>
      `:""}

      <div class="hub-filter-bar" role="group" aria-label="${n(c("stats_trophies"))}">
        ${["all","studio",...D].map(e=>{const h=e==="all"?c("stats_all_filter"):e==="studio"?c("stats_studio"):_[e].name;return`<button type="button" class="hub-pill ${I===e?"active":""}" data-trophy-filter="${e}">${n(h)}</button>`}).join("")}
        <span class="hub-filter-count">${f}/${i.length}</span>
      </div>

      ${i.length===0?`<div class="hub-card"><div class="hub-empty-msg">${n(c("stats_locked"))}</div></div>`:`
        <div class="hub-trophy-grid">
          ${i.map(e=>{const h=!!e.earnedAt;return`
                <button type="button" class="hub-trophy-tile ${h?"earned":"locked"}" data-inspect-trophy="${e.id}">
                  <div class="hub-trophy-svg">${ot(e,h,64)}</div>
                  <div class="hub-trophy-name">${n(e.name)}</div>
                  <div class="hub-trophy-sub">${n(h?_t(e.earnedAt):c("stats_locked"))}</div>
                </button>
              `}).join("")}
        </div>
      `}
    `}function wt(){if(!$)return"";const u=$,i=!!u.earnedAt,f=u.scope==="studio"?"Studio":_[u.scope].name;return`
      <div class="hub-modal-backdrop" id="hubTrophyBackdrop" role="dialog" aria-modal="true" aria-label="Achievement details">
        <div class="hub-modal-card">
          <button type="button" class="hub-modal-close" id="btnCloseInspect" aria-label="Close">✕</button>
          <div class="hub-inspect-coin">${ot(u,i,128)}</div>
          <span class="tag">${f}</span>
          <h2>${n(u.name)}</h2>
          <p class="hub-inspect-desc">${n(i?u.flavor:u.criteria)}</p>
          ${i?`<div class="hub-inspect-earned">Earned ${_t(u.earnedAt)}</div>`:u.progress?`<div class="hub-inspect-prog">
                     <span>${n(u.progress.label)}</span>
                     <div class="hub-prog-bar"><div class="hub-prog-fill" style="width:${Math.min(96,Math.max(8,Math.round(u.progress.current/u.progress.target*100)))}%;background:${ft[u.category]};"></div></div>
                   </div>`:'<div class="hub-inspect-locked">Locked</div>'}
        </div>
      </div>
    `}function Lt(){return M?`
      <div class="hub-modal-backdrop" id="hubSignInBackdrop" role="dialog" aria-modal="true" aria-label="Sign in">
        <div class="hub-modal-card">
          <button type="button" class="hub-modal-close" id="btnCloseSignIn" aria-label="Close">✕</button>
          <h2>Sign In</h2>
          <p class="hub-inspect-desc">Syncs your 4-game calendar, shared streaks, and trophies across devices.</p>
          ${A?`<div class="hub-auth-err">${n(A)}</div>`:""}
          <div class="hub-auth-btns">
            <button type="button" class="hub-auth-btn apple" id="btnHubApple" ${T?"disabled":""}>Sign in with Apple</button>
            <button type="button" class="hub-auth-btn google" id="btnHubGoogle" ${T?"disabled":""}>Sign in with Google</button>
          </div>
        </div>
      </div>
    `:""}function g(){if(Ft({user:L?{name:L.name,photoUrl:L.photoUrl,nameIsGenerated:L.nameIsGenerated}:null,authResolved:q,onSignIn:()=>{A=null,M=!0,g()},onOpenProfile:()=>{window.location.href=dt(X(),"/yarp/")},onSignOut:async()=>{await Ot()}}),q&&!L){t.innerHTML=`
        <div class="hub-shell wrap">
          <div class="hub-card" style="max-width:420px;margin:28px auto;text-align:center;padding:28px 22px;">
            <h1 style="margin:0 0 8px;font-size:1.55rem;">${n(c("stats_title"))}</h1>
            <p class="hub-inspect-desc" style="margin-bottom:18px;">
              ${n(c("stats_signin_title"))}
            </p>
            ${A?`<div class="hub-auth-err">${n(A)}</div>`:""}
            <div class="hub-auth-btns">
              <button type="button" class="hub-auth-btn apple" id="btnHubApple" ${T?"disabled":""}>${n(c("sign_in_apple"))}</button>
              <button type="button" class="hub-auth-btn google" id="btnHubGoogle" ${T?"disabled":""}>${n(c("sign_in_google"))}</button>
            </div>
          </div>
        </div>
      `,t.querySelector("#btnHubApple")?.addEventListener("click",()=>Z("apple")),t.querySelector("#btnHubGoogle")?.addEventListener("click",()=>Z("google"));return}t.innerHTML=`
      <div class="hub-shell wrap">
        ${Dt()}

        <div class="hub-tabs" role="tablist" aria-label="${n(c("stats_title"))}">
          <button type="button" class="hub-tab ${r==="standings"?"active":""}" data-hub-tab="standings" role="tab">${n(c("stats_standings"))}</button>
          <button type="button" class="hub-tab ${r==="calendar"?"active":""}" data-hub-tab="calendar" role="tab">${n(c("stats_calendar"))}</button>
          <button type="button" class="hub-tab ${r==="trophies"?"active":""}" data-hub-tab="trophies" role="tab">${n(c("stats_trophies"))}</button>
        </div>

        <div class="hub-panel">
          ${r==="standings"?It():r==="calendar"?At():Ct()}
        </div>
      </div>
      ${wt()}
      ${Lt()}
    `,t.querySelectorAll("[data-hub-tab]").forEach(i=>{i.addEventListener("click",()=>{const f=i.dataset.hubTab;r=f,window.history.replaceState(null,"",`#${f}`),rt("stats_tab_viewed",{game_id:"stats",tab:f}),g()})});const u=()=>{A=null,M=!0,g()};t.querySelector("#btnHubSignIn")?.addEventListener("click",u),t.querySelector("#btnYassBoardSignIn")?.addEventListener("click",u),t.querySelector("#btnCloseSignIn")?.addEventListener("click",()=>{M=!1,g()}),t.querySelector("#hubSignInBackdrop")?.addEventListener("click",i=>{i.target.id==="hubSignInBackdrop"&&(M=!1,g())}),t.querySelector("#btnHubApple")?.addEventListener("click",()=>Z("apple")),t.querySelector("#btnHubGoogle")?.addEventListener("click",()=>Z("google")),t.querySelectorAll("[data-cal-filter]").forEach(i=>{i.addEventListener("click",()=>{v=i.dataset.calFilter,g()})}),t.querySelector("#btnPrevMonth")?.addEventListener("click",()=>{b===0?(l-=1,b=11):b-=1;const i=new Date(l,b+1,0).getDate();m=`${l}-${V(b+1)}-${V(i)}`,g()}),t.querySelector("#btnNextMonth")?.addEventListener("click",()=>{l===o&&b===a-1||(b===11?(l+=1,b=0):b+=1,m=l===o&&b===a-1?s:`${l}-${V(b+1)}-01`,g())}),t.querySelectorAll("[data-cal-date]").forEach(i=>{i.addEventListener("click",()=>{const f=i.dataset.calDate;f&&(m=f,g())})}),t.querySelectorAll("[data-trophy-filter]").forEach(i=>{i.addEventListener("click",()=>{I=i.dataset.trophyFilter,g()})}),t.querySelectorAll("[data-inspect-trophy]").forEach(i=>{i.addEventListener("click",()=>{const f=i.dataset.inspectTrophy;$=j.find(e=>e.id===f)??null,g()})}),t.querySelector("#btnCloseInspect")?.addEventListener("click",()=>{$=null,g()}),t.querySelector("#hubTrophyBackdrop")?.addEventListener("click",i=>{i.target.id==="hubTrophyBackdrop"&&($=null,g())}),t.querySelectorAll("[data-standings-filter]").forEach(i=>{i.addEventListener("click",()=>{k=i.dataset.standingsFilter,w=0,g()})}),t.querySelectorAll("[data-standings-tier]").forEach(i=>{i.addEventListener("click",()=>{w=Number(i.dataset.standingsTier)||0,g()})})}window.addEventListener("keydown",u=>{u.key==="Escape"&&($?($=null,g()):M&&(M=!1,g()))}),Ht(()=>{g()}),g()}const kt=document.getElementById("dailyHubRoot");kt&&se(kt);
