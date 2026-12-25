import{m as He,h as je,f as te,S as Ve,r as Je,D as Xe,g as Qe,J as Ze,a as et,s as tt,p as C,b as Be,c as De,w as st,e as at,q as Ae,C as it,A as le,i as rt,j as lt,k as ke,l as nt,v as ot,n as dt,o as ct,t as pt,u as ut,x as yt,y as ue,G as Te,z as Ie,B as ht,E as vt,F as xe,H as mt,I as ft}from"./rng.DftYbMxk.js";const u=8,ne=[{index:0,name:"Up",dr:-1,dc:0,wallBit:1,oppBit:4},{index:1,name:"Right",dr:0,dc:1,wallBit:2,oppBit:8},{index:2,name:"Down",dr:1,dc:0,wallBit:4,oppBit:1},{index:3,name:"Left",dr:0,dc:-1,wallBit:8,oppBit:2}],T={easy:{label:"Easy",minOptimal:4,maxOptimal:5,multiplier:1,timeDecay:90},medium:{label:"Medium",minOptimal:6,maxOptimal:7,multiplier:1.5,timeDecay:160},hard:{label:"Hard",minOptimal:8,maxOptimal:11,multiplier:2,timeDecay:260}},Oe=[{id:0,name:"Target",symbol:"★",key:"1",color:"#f43f5e"},{id:1,name:"Cyan",symbol:"2",key:"2",color:"#38bdf8"},{id:2,name:"Emerald",symbol:"3",key:"3",color:"#10b981"},{id:3,name:"Amber",symbol:"4",key:"4",color:"#f59e0b"}];function ee(a){return`YARP-${a}`}function be(a,t,s,o){const n=ne[o];let d=t[s],p=Math.floor(d/u),e=d%u;for(;!(a[d]&n.wallBit);){const v=p+n.dr,S=e+n.dc;if(v<0||v>=u||S<0||S>=u)break;const P=v*u+S;if(t[0]===P||t[1]===P||t[2]===P||t[3]===P)break;p=v,e=S,d=P}return d}function bt(a,t,s,o=11){if(t[0]===s)return[];const n=(E,M,b,x)=>E<<18|M<<12|b<<6|x,d=n(t[0],t[1],t[2],t[3]),p=new Set([d]),e=[d],v=[-1],S=[-1],P=[-1],$=[-1],U=[-1],O=[0];let m=0;const g=[0,0,0,0];for(;m<e.length;){const E=e[m],M=O[m];if(M>=o){m++;continue}g[0]=E>>>18&63,g[1]=E>>>12&63,g[2]=E>>>6&63,g[3]=E&63;for(let b=0;b<4;b++){const x=g[b];for(let I=0;I<4;I++){const A=be(a,g,b,I);if(A===x)continue;const R=b===0?A:g[0],q=b===1?A:g[1],he=b===2?A:g[2],Y=b===3?A:g[3],H=n(R,q,he,Y);if(p.has(H))continue;p.add(H);const se=e.length;if(e.push(H),v.push(m),S.push(b),P.push(I),$.push(x),U.push(A),O.push(M+1),b===0&&A===s){const ae=[];let N=se;for(;N>0;)ae.push({puck:S[N],dir:P[N],from:$[N],to:U[N]}),N=v[N];return ae.reverse(),ae}if(p.size>55e3)return null}}m++}return null}function ge(a,t){const s=T[t];for(let o=0;o<120;o++){const n=He(je(`${a}::yarp-v1::${t}::${o}`)),d=new Uint8Array(u*u),p=(m,g,E,M,b,x)=>{d[m*u+g]|=E;const I=m+b,A=g+x;I>=0&&I<u&&A>=0&&A<u&&(d[I*u+A]|=M)};for(let m=0;m<u;m++)d[m]|=1,d[(u-1)*u+m]|=4,d[m*u]|=8,d[m*u+(u-1)]|=2;const e=new Set;let v=0;for(;e.size<7&&v<60;){v++;const m=1+Math.floor(n()*(u-2)),g=1+Math.floor(n()*(u-2)),E=m*u+g;if(e.has(E))continue;e.add(E);const M=n()<.5?ne[0]:ne[2],b=n()<.5?ne[1]:ne[3];p(m,g,M.wallBit,M.oppBit,M.dr,M.dc),p(m,g,b.wallBit,b.oppBit,b.dr,b.dc)}for(let m=0;m<4;m++){const g=1+Math.floor(n()*(u-3));m===0?p(0,g,2,8,0,1):m===1?p(u-1,g,2,8,0,1):m===2?p(g,0,4,1,1,0):p(g,u-1,4,1,1,0)}const S=Array.from(e),P=S[Math.floor(n()*S.length)],$=[];for(;$.length<4;){const m=Math.floor(n()*(u*u));m===P||$.includes(m)||$.push(m)}const U=[$[0],$[1],$[2],$[3]],O=bt(d,U,P,s.maxOptimal);if(O&&O.length>=s.minOptimal&&O.length<=s.maxOptimal){const m=new Set(O.map(g=>g.puck)).size;if(t==="easy"||m>=2)return{seed:a,tier:t,size:u,walls:d,startPositions:U,goal:P,optimalMoves:O}}}return ge(`${a}-fb`,"easy")}function gt(a){const t=T[a.tier],s=Math.max(0,a.moves-a.optimal),o=4e3,n=Math.round(5e3*Math.exp(-s*.32)),d=Math.round(3e3*Math.exp(-Math.max(0,a.elapsedSec)/t.timeDecay)),p=Math.min(1200,Math.max(0,a.resets)*150),e=Math.max(1e3,o+n+d-p),v=Math.round(e*t.multiplier);return{baseScore:o,moveBonus:n,timeBonus:d,resetPenalty:p,tierMultiplier:t.multiplier,total:v,overOptimal:s,isPerfect:s===0}}function St(a){const t=a.board.optimalMoves.length,s=a.moves-t,o=T[a.board.tier].label;if(a.isDaily){const n=a.dayCompletions?["easy","medium","hard"].map(d=>{const p=a.dayCompletions?.[d];return p?p.moves===p.optimal?"🟦":"🟩":"⬜"}).join(""):s===0?"🟦":"🟩";return[`Y.A.R.P. Daily #${a.puzzleNumber} (${o})`,`${s===0?"★ OPTIMAL!":`+${s} over optimal`} · ${a.moves}/${t} moves · ${te(a.elapsedSec)}`,`Score: ${a.score.toLocaleString()} · Sweep: ${n}`,"https://yetanother.games/yarp/"].join(`
`)}return[`Y.A.R.P. Challenge · ${a.board.seed} (${o})`,`${s===0?"★ OPTIMAL!":`+${s} over optimal`} · ${a.moves}/${t} moves · ${te(a.elapsedSec)}`,`Beat my run: https://yetanother.games/yarp/?seed=${encodeURIComponent(a.board.seed)}&tier=${a.board.tier}`].join(`
`)}const Ue="ttl_yarp_free_session_v1",$e="ttl_signed_in_hint_v1",kt="ttl_yarp_daily_wip_v1_",qe="ttl_yarp_active_daily_tier_v1";function we(a){return a==="medium"||a==="hard"?a:"easy"}class $t{constructor(t){this.signedInUser=null,this.selectedPuck=0,this.moveLog=[],this.undoStack=[],this.resets=0,this.solved=!1,this.dailyPendingStart=!1,this.lockedCompletion=null,this.freeSolvedScore=null,this.freeSolvedSec=0,this.elapsedSec=0,this.dateKey=t.dateKey,this.store=t.store,this.local="localStorage"in t?t.localStorage??null:typeof localStorage<"u"?localStorage:null,this.session="sessionStorage"in t?t.sessionStorage??null:typeof sessionStorage<"u"?sessionStorage:null,this.now=t.now??(()=>Date.now()),this.studio=t.studio??new Ve({storage:this.local,now:this.now}),this.seedFactory=t.seedFactory??(()=>Je("YARP"));const s=t.sharedSeed||null,o=s?null:this.loadSavedFreeSession(),n=this.readSessionHint();this.mode=s?"free":n?"daily":"free",this.tier=s?we(t.sharedTier):this.mode==="daily"?this.pickInitialDailyTier():o?.tier??"easy";const d=this.mode==="daily"?ee(this.dateKey):s??o?.seed??this.seedFactory();this.board=ge(d,this.tier),this.positions=[...this.board.startPositions],this.startMs=this.now(),this.loadBoard(d)}isDailyGated(){return this.mode==="daily"&&!this.signedInUser}isBoardBlocked(){return this.isDailyGated()||this.dailyPendingStart}startDailyAttempt(){if(this.mode!=="daily"||!this.signedInUser||this.solved||!this.dailyPendingStart)return!1;const t=this.store.getOrStartWip(this.dateKey,this.tier);return this.dailyPendingStart=!1,this.startMs=t.startedAtMs,this.resets=t.resets,this.elapsedSec=Math.max(0,Math.floor((this.now()-this.startMs)/1e3)),this.saveActiveDailyTier(this.tier),this.persistCurrentProgress(),!0}pickInitialDailyTier(){const t=this.store.getDayCompletions(this.dateKey),s=this.readActiveDailyTier();if(s&&!t[s])return s;for(const o of["easy","medium","hard"])if(!t[o]&&this.store.getWip(this.dateKey,o))return o;return t.easy?t.medium?"hard":"medium":"easy"}getDayCompletions(){return this.store.getDayCompletions(this.dateKey)}getStats(){return this.store.getStats()}getStudioState(){return this.studio.getState()}readSessionHint(){if(!this.local)return!1;try{return this.local.getItem($e)==="1"}catch{return!1}}writeSessionHint(t){if(this.local)try{t?this.local.setItem($e,"1"):this.local.removeItem($e)}catch{}}readActiveDailyTier(){if(!this.session)return null;try{const t=this.session.getItem(qe);if(!t)return null;const s=JSON.parse(t);if(s.dateKey===this.dateKey&&s.tier)return we(s.tier)}catch{}return null}saveActiveDailyTier(t){if(this.session)try{this.session.setItem(qe,JSON.stringify({dateKey:this.dateKey,tier:t}))}catch{}}dailyWipKey(t=this.tier){return`${kt}${this.dateKey}_${t}`}loadDailyWipProgress(t=this.tier){if(!this.local)return null;try{const s=this.local.getItem(this.dailyWipKey(t));if(!s)return null;const o=JSON.parse(s);if(o.seed&&Array.isArray(o.moveLog))return{seed:o.seed,tier:t,moveLog:o.moveLog,selectedPuck:typeof o.selectedPuck=="number"?o.selectedPuck:0,resets:typeof o.resets=="number"?o.resets:0}}catch{}return null}clearDailyWipProgress(t=this.tier){if(this.local)try{this.local.removeItem(this.dailyWipKey(t))}catch{}}persistCurrentProgress(){if(this.mode==="daily"){if(!this.local||this.solved||this.dailyPendingStart||this.isDailyGated())return;try{const t={seed:this.board.seed,tier:this.tier,moveLog:this.moveLog.map(s=>({puck:s.puck,dir:s.dir})),selectedPuck:this.selectedPuck,resets:this.resets};this.local.setItem(this.dailyWipKey(this.tier),JSON.stringify(t))}catch{}}else this.saveFreeSession(this.board.seed,this.tier)}replaySavedMoves(t){const s=[...this.board.startPositions],o=[],n=[];let d=0;for(const p of t.moveLog){if(p.puck<0||p.puck>3||p.dir<0||p.dir>3)break;const e=s[p.puck],v=be(this.board.walls,s,p.puck,p.dir);if(v===e)break;n.push({positions:[...s],moveLog:o.slice(),selectedPuck:d}),s[p.puck]=v,d=p.puck,o.push({puck:p.puck,dir:p.dir,from:e,to:v})}this.positions=s,this.moveLog=o,this.undoStack=n,this.selectedPuck=t.selectedPuck>=0&&t.selectedPuck<=3?t.selectedPuck:d}loadSavedFreeSession(){if(!this.session)return null;try{const t=this.session.getItem(Ue);if(!t)return null;const s=JSON.parse(t);if(s.seed)return{seed:s.seed,tier:we(s.tier),moveLog:Array.isArray(s.moveLog)?s.moveLog:[],selectedPuck:typeof s.selectedPuck=="number"?s.selectedPuck:0,resets:typeof s.resets=="number"?s.resets:0,startedAtMs:typeof s.startedAtMs=="number"?s.startedAtMs:0}}catch{}return null}saveFreeSession(t,s){if(this.session)try{const o={seed:t,tier:s,moveLog:this.moveLog.map(n=>({puck:n.puck,dir:n.dir})),selectedPuck:this.selectedPuck,resets:this.resets,startedAtMs:this.startMs};this.session.setItem(Ue,JSON.stringify(o))}catch{}}loadBoard(t){if(this.board=ge(t,this.tier),this.positions=[...this.board.startPositions],this.selectedPuck=0,this.moveLog=[],this.undoStack=[],this.freeSolvedScore=null,this.freeSolvedSec=0,this.mode==="daily")if(!!!(this.signedInUser||this.readSessionHint()))this.lockedCompletion=null,this.solved=!1,this.dailyPendingStart=!1,this.elapsedSec=0,this.resets=0;else{const o=this.store.getCompletion(this.dateKey,this.tier);if(o)if(this.lockedCompletion=o,this.solved=!0,this.dailyPendingStart=!1,this.elapsedSec=o.elapsedSec,this.resets=o.resets,o.finalPositions&&o.finalPositions.length===4)this.positions=[...o.finalPositions];else{const n=[...this.board.startPositions];n[0]=this.board.goal,this.positions=n}else if(this.signedInUser){this.lockedCompletion=null,this.solved=!1;const n=this.store.getWip(this.dateKey,this.tier);if(n){this.dailyPendingStart=!1,this.startMs=n.startedAtMs,this.resets=n.resets,this.elapsedSec=Math.max(0,Math.floor((this.now()-this.startMs)/1e3));const d=this.loadDailyWipProgress(this.tier);d&&d.seed===this.board.seed&&d.moveLog.length>0&&this.replaySavedMoves(d)}else this.dailyPendingStart=!0,this.startMs=this.now(),this.resets=0,this.elapsedSec=0}else{this.lockedCompletion=null,this.solved=!1;const n=this.store.getWip(this.dateKey,this.tier);if(this.dailyPendingStart=!n,n){this.startMs=n.startedAtMs,this.resets=n.resets,this.elapsedSec=Math.max(0,Math.floor((this.now()-this.startMs)/1e3));const d=this.loadDailyWipProgress(this.tier);d&&d.seed===this.board.seed&&d.moveLog.length>0&&this.replaySavedMoves(d)}else this.elapsedSec=0,this.resets=0}}else{this.lockedCompletion=null,this.solved=!1,this.dailyPendingStart=!1,this.resets=0,this.startMs=this.now(),this.elapsedSec=0;const s=this.loadSavedFreeSession();s&&s.seed===this.board.seed&&s.tier===this.tier&&s.moveLog.length>0&&(this.replaySavedMoves(s),this.resets=s.resets,s.startedAtMs&&s.startedAtMs>0&&(this.startMs=s.startedAtMs,this.elapsedSec=Math.max(0,Math.floor((this.now()-this.startMs)/1e3)))),this.saveFreeSession(this.board.seed,this.tier)}}setSignedInUser(t){const s=this.signedInUser?.uid??this.signedInUser?.name??null,o=t?.uid??t?.name??null;this.signedInUser=t,this.writeSessionHint(!!t),s!==o&&this.mode==="daily"&&this.loadBoard(ee(this.dateKey))}hydrateCloudCompletions(t){let s=!1;for(const o of["easy","medium","hard"]){const n=t[o];n&&!this.store.getCompletion(this.dateKey,o)&&(this.store.saveCompletion(n),s=!0)}s&&this.mode==="daily"&&this.loadBoard(ee(this.dateKey))}signInPreview(t,s="Helf"){this.setSignedInUser({uid:`test_${s}`,name:s,provider:t})}signOutPreview(){this.setSignedInUser(null)}setMode(t){if(t===this.mode)return!1;if(this.mode=t,t==="daily")this.tier=this.pickInitialDailyTier(),this.loadBoard(ee(this.dateKey));else{const s=this.loadSavedFreeSession();s?(this.tier=s.tier,this.loadBoard(s.seed)):this.loadBoard(this.seedFactory())}return!0}setTier(t){if(t===this.tier)return!1;this.tier=t,this.mode==="daily"&&this.saveActiveDailyTier(t);const s=this.mode==="daily"?ee(this.dateKey):this.seedFactory();return this.loadBoard(s),!0}dealNewFreeBoard(t){this.mode="free",this.loadBoard(t??this.seedFactory())}openDailyTier(t){this.mode="daily",this.tier=t??this.pickInitialDailyTier(),this.saveActiveDailyTier(this.tier),this.loadBoard(ee(this.dateKey))}selectPuck(t){return this.isBoardBlocked()||t<0||t>3||this.selectedPuck===t?!1:(this.selectedPuck=t,!0)}slide(t,s){if(this.solved||this.isBoardBlocked())return{moved:!1,solvedNow:!1,isPerfect:!1,puck:t,newlyEarned:[]};const o=this.positions[t],n=be(this.board.walls,this.positions,t,s);if(n===o)return{moved:!1,solvedNow:!1,isPerfect:!1,puck:t,newlyEarned:[]};if(this.undoStack.push({positions:[...this.positions],moveLog:this.moveLog.slice(),selectedPuck:this.selectedPuck}),this.positions[t]=n,this.selectedPuck=t,this.moveLog.push({puck:t,dir:s,from:o,to:n}),this.positions[0]===this.board.goal){this.solved=!0,this.elapsedSec=Math.max(1,Math.floor((this.now()-this.startMs)/1e3));const d=gt({moves:this.moveLog.length,optimal:this.board.optimalMoves.length,elapsedSec:this.elapsedSec,resets:this.resets,tier:this.tier});let p=[];if(this.mode==="daily"){const e=!!this.store.getCompletion(this.dateKey,this.tier),v={dateKey:this.dateKey,tier:this.tier,moves:this.moveLog.length,optimal:this.board.optimalMoves.length,elapsedSec:this.elapsedSec,resets:this.resets,score:d.total,completedAt:new Date(this.now()).toISOString(),finalPositions:[...this.positions]};if(this.store.saveCompletion(v),this.clearDailyWipProgress(this.tier),this.lockedCompletion=this.store.getCompletion(this.dateKey,this.tier)??v,!e){const S=this.store.getDayCompletions(this.dateKey),P=!!(S.easy&&S.medium&&S.hard);p=this.studio.recordDailyCompletion({gameId:"yarp",dateKey:this.dateKey,tier:this.tier,moves:v.moves,optimal:v.optimal,elapsedSec:v.elapsedSec,resets:v.resets,isTripleSweep:P}).newlyEarned}}else this.freeSolvedScore=d.total,this.freeSolvedSec=this.elapsedSec;return{moved:!0,solvedNow:!0,isPerfect:d.isPerfect,puck:t,newlyEarned:p}}return this.persistCurrentProgress(),{moved:!0,solvedNow:!1,isPerfect:!1,puck:t,newlyEarned:[]}}undo(){if(this.solved||this.isBoardBlocked()||this.undoStack.length===0)return!1;const t=this.undoStack.pop();return this.positions=t.positions,this.moveLog=t.moveLog,this.selectedPuck=t.selectedPuck,this.persistCurrentProgress(),!0}resetSameBoard(){if(this.isBoardBlocked()||this.solved&&this.mode==="daily"||!this.solved&&this.moveLog.length===0)return!1;if(this.mode==="daily"){const t=this.store.incrementWipReset(this.dateKey,this.tier);this.resets=t.resets}else this.solved?(this.solved=!1,this.freeSolvedScore=null,this.freeSolvedSec=0,this.startMs=this.now(),this.elapsedSec=0,this.resets=0):this.resets+=1;return this.positions=[...this.board.startPositions],this.selectedPuck=0,this.moveLog=[],this.undoStack=[],this.persistCurrentProgress(),!0}tickElapsed(){return!this.solved&&!this.isBoardBlocked()&&(this.elapsedSec=Math.max(0,Math.floor((this.now()-this.startMs)/1e3))),this.elapsedSec}getDestinations(){const t=new Map,s=new Set;if(this.solved||this.isBoardBlocked())return{destMap:t,trailSet:s};for(const o of ne){const n=be(this.board.walls,this.positions,this.selectedPuck,o.index);if(n===this.positions[this.selectedPuck])continue;t.set(n,o.index);let d=Math.floor(this.positions[this.selectedPuck]/u),p=this.positions[this.selectedPuck]%u;const e=Math.floor(n/u),v=n%u;for(;d!==e||p!==v;){d+=o.dr,p+=o.dc;const S=d*u+p;S!==n&&s.add(S)}}return{destMap:t,trailSet:s}}}const ye=['<svg class="yarp-shape-svg is-star" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1.8l3.09 6.26 6.91 1-5 4.87 1.18 6.88L12 17.56l-6.18 3.25L7 13.93 2 9.06l6.91-1L12 1.8z"/></svg>','<svg class="yarp-shape-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6.2" fill="currentColor"/></svg>','<svg class="yarp-shape-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1.6" fill="currentColor"/></svg>','<svg class="yarp-shape-svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 5.2L19.4 18H4.6L12 5.2z"/></svg>'];function wt(a){const t=new Xe("yarp"),s=Qe(),o=Ze(s),n=et(s),d=Math.max(1,n-1),p=new URLSearchParams(window.location.search),e=new $t({dateKey:s,store:t,sharedSeed:p.get("seed"),sharedTier:p.get("tier")});let v=!1,S=!1,P=null,$=null,U=[],O=!0,m=!1,g=0,E=null,M=!1,b=!1,x="",I="robohash",A={},R=!1,q=null;async function he(){if(!$)return;x=$.name,I=ft($.photoUrl),q=null,R=!1,b=!0,l();const i=await Promise.all(Te.map(async c=>[c,await xe($.uid,c)]));A=Object.fromEntries(i),l()}async function Y(i=!1){const c=++g;O=!0,l();const y=await ut({gameId:"yarp",dateKey:s,tier:e.tier,currentUid:e.signedInUser?.uid??null,forceServer:i});c===g&&(U=y.entries,m=y.live,O=!1,l())}tt(async(i,c)=>{if(v=c,$=i,e.setSignedInUser(i?{uid:i.uid,email:i.email,name:i.name,photoUrl:i.photoUrl,nameIsGenerated:i.nameIsGenerated,photoIsGenerated:i.photoIsGenerated,provider:i.provider}:null),i){const y=await yt(i.uid,"yarp",s);e.hydrateCloudCompletions(y),!p.get("seed")&&e.mode==="free"&&e.moveLog.length===0&&e.setMode("daily")}else b=!1;await Y()});let H=null,se=null,ae=0,N=0,Se=!1,ve=null;function Pe(){e.startDailyAttempt()&&(C.play("select"),Se=!0,ve!==null&&window.clearTimeout(ve),ve=window.setTimeout(()=>{Se=!1,ve=null;const i=document.getElementById("yarpClock");i&&i.classList.remove("timer-flash")},1150),l())}let ie=!1,oe="easy",B=null,D=0,j=!1,de=null,V=!1,J=!1,X=0,F=!1,Q=[],me=null;function Ke(i){i.length!==0&&(Q=[...Q,...i],me!==null&&window.clearTimeout(me),me=window.setTimeout(()=>{Q=[],me=null,l()},4600))}function Re(){if(!b||!$)return"";const i=A[I]||$.photoUrl;return`
      <div class="yarp-modal-backdrop" id="profileBackdrop" role="dialog" aria-modal="true" aria-label="Edit Three Ten Labs Profile">
        <div class="yarp-modal-card" style="max-width:440px;">
          <div class="yarp-modal-head">
            <div>
              <span class="tag">Three Ten Labs Profile</span>
              <h2>Edit Handle &amp; Avatar</h2>
            </div>
            <button class="y-btn" id="btnCloseProfile" style="padding:5px 10px;">Close</button>
          </div>

          <div class="yarp-profile-hero">
            ${i?`<img class="yarp-profile-avatar-lg" src="${i}" alt="" width="64" height="64" referrerpolicy="no-referrer" />`:'<div class="yarp-profile-avatar-lg"></div>'}
            <div>
              <div class="yarp-profile-preview-name">${ue(x||$.name)}</div>
              <div class="yarp-profile-hint">Shared across Y.A.S.S. and all Three Ten Labs leaderboards.</div>
            </div>
          </div>

          <label class="yarp-field-label" for="inputProfileName">Leaderboard Handle</label>
          <div class="yarp-name-row">
            <input
              id="inputProfileName"
              class="yarp-text-input"
              type="text"
              maxlength="25"
              autocomplete="off"
              value="${ue(x)}"
              placeholder="3–25 characters"
            />
            <button class="y-btn" id="btnRandomHandle" type="button" title="Generate a random handle">Random</button>
          </div>
          ${q?`<div class="yarp-field-error">${ue(q)}</div>`:'<div class="yarp-field-note">3–25 characters. We never pull your real name or photo from Apple or Google.</div>'}

          <div class="yarp-field-label" style="margin-top:14px;">Avatar Style</div>
          <div class="yarp-avatar-grid">
            ${Te.map(c=>{const y=A[c]||"";return`
                <button
                  type="button"
                  class="yarp-avatar-choice ${I===c?"active":""}"
                  data-avatar-style="${c}"
                >
                  ${y?`<img src="${y}" alt="${Ie[c]}" width="48" height="48" referrerpolicy="no-referrer" />`:'<span class="yarp-avatar-placeholder"></span>'}
                  <span>${Ie[c]}</span>
                </button>
              `}).join("")}
          </div>

          <div class="yarp-profile-actions">
            <button class="y-btn" id="btnCancelProfile" type="button">Cancel</button>
            <button class="y-btn y-btn-primary" id="btnSaveProfile" type="button" ${R?"disabled":""}>
              ${R?"Saving...":"Save Profile"}
            </button>
          </div>
        </div>
      </div>
    `}function Ye(){if(!V)return"";const i=e.getStudioState();return`
      <div class="yarp-modal-backdrop" id="cabinetBackdrop" role="dialog" aria-modal="true" aria-label="Three Ten Labs Achievements">
        <div class="yarp-modal-card" style="max-width:520px;">
          <div class="yarp-modal-head">
            <div>
              <span class="tag">Three Ten Trophy Cabinet · ${le.filter(y=>!!i.earnedIds[y.id]).length}/${le.length}</span>
              <h2>Achievements</h2>
            </div>
            <button class="y-btn" id="btnCloseCabinet" style="padding:5px 10px;">Close</button>
          </div>
          <div class="yarp-ach-list">
            ${le.map(y=>{const w=!!i.earnedIds[y.id];return`
                <div class="yarp-ach-row ${w?"earned":"locked"}">
                  <div class="yarp-ach-token">${ke(y,w,50)}</div>
                  <div>
                    <div class="yarp-ach-name">
                      <span>${y.name}</span>
                      ${y.scope==="studio"?'<span class="yarp-scope-pill">All Games</span>':""}
                    </div>
                    <div class="yarp-ach-desc">${w?y.flavor:y.criteria}</div>
                  </div>
                </div>
              `}).join("")}
          </div>
        </div>
      </div>
    `}function Fe(){if(Q.length===0)return"";const i=Q[0],c=Q.length>1?` (+${Q.length-1} more)`:"";return`
      <div class="yarp-toast" role="status" aria-live="polite">
        <div class="yarp-ach-token">${ke(i,!0,42)}</div>
        <div>
          <div class="yarp-toast-kicker">Achievement Unlocked${c}</div>
          <div class="yarp-toast-title">${i.name}</div>
          <div class="yarp-toast-sub">${i.flavor}</div>
        </div>
      </div>
    `}function Z(){de!==null&&(window.clearTimeout(de),de=null),j=!1}function Le(i){Z(),oe=i,B=ge(ee(o),i),D=0}function _e(){if(!B)return[0,1,2,3];const i=[...B.startPositions],c=Math.min(D,B.optimalMoves.length);for(let y=0;y<c;y++){const w=B.optimalMoves[y];i[w.puck]=w.to}return i}function Ge(){if(!B)return;if(j){Z(),l();return}D>=B.optimalMoves.length&&(D=0),j=!0,l();const i=()=>{if(!(!j||!B)){if(D>=B.optimalMoves.length){j=!1,l();return}D+=1,C.play("bump"),l(),D<B.optimalMoves.length?de=window.setTimeout(i,580):(j=!1,l())}};de=window.setTimeout(i,320)}function ze(){if(!ie||!B)return"";const i=_e(),c=B.optimalMoves.length,y=D>0?B.optimalMoves[D-1].puck:0,w=t.getCompletion(o,oe);return`
      <div class="yarp-modal-backdrop" id="yesterdayBackdrop" role="dialog" aria-modal="true" aria-label="Yesterday's Optimal Solution">
        <div class="yarp-modal-card">
          <div class="yarp-modal-head">
            <div>
              <span class="tag">Daily #${d} · ${o}</span>
              <h2>Yesterday's Optimal Solution</h2>
            </div>
            <button class="y-btn" id="btnCloseYesterday" style="padding:5px 10px;">Close</button>
          </div>

          <div class="yarp-tier-grid">
            ${["easy","medium","hard"].map(r=>`
              <button class="yarp-tier-btn ${oe===r?"active":""}" data-ytier="${r}">
                <span class="yarp-tier-name">${T[r].label}</span>
              </button>
            `).join("")}
          </div>

          <div class="yarp-modal-board-wrap">
            <div class="yarp-board-frame">
              ${Array.from({length:u*u},(r,f)=>{const L=Math.floor(f/u),_=f%u,K=B.walls[f];return`<div class="${["yarp-cell",(L+_)%2===1?"alt":"",K&1?"wt":"",K&2?"wr":"",K&4?"wb":"",K&8?"wl":"",f===B.goal?"goal":""].filter(Boolean).join(" ")}">${f===B.goal?`<div class="yarp-goal-beacon">${ye[0]}</div>`:""}</div>`}).join("")}

              <div class="yarp-pucks">
                ${i.map((r,f)=>{const L=Math.floor(r/u),_=r%u;return`
                      <div
                        class="yarp-puck puck-${f} ${y===f&&D>0?"selected":""}"
                        style="left:${_*12.5}%;top:${L*12.5}%;pointer-events:none;"
                      >
                        <div class="yarp-puck-disc">${ye[f]}</div>
                      </div>
                    `}).join("")}
              </div>
            </div>

            <div class="yarp-modal-controls">
              <div style="display:flex;gap:6px;">
                <button class="y-stage-btn" id="btnYPrev" ${D===0?"disabled":""}>◀ Prev</button>
                <button class="y-stage-btn" id="btnYPlay">${j?"❚❚ Pause":D>=c?"↺ Replay":"▶ Play"}</button>
                <button class="y-stage-btn" id="btnYNext" ${D>=c?"disabled":""}>Next ▶</button>
              </div>
              <span class="yarp-step-status">Move ${D} / ${c}</span>
            </div>
          </div>

          <div class="yarp-yesterday-you">
            ${w?`Your Daily #${d} (${T[oe].label}): <strong>${w.moves} moves</strong> (${w.moves===w.optimal?"★ Optimal!":`+${w.moves-w.optimal} over optimal`}) in <strong>${te(w.elapsedSec)}</strong>.`:`Optimal for Daily #${d} (${T[oe].label}) was <strong>${c} moves</strong>. Step through to learn the bank-shot line!`}
          </div>
        </div>
      </div>
    `}function re(i,c){const y=e.slide(i,c);if(y.moved){if(H=y.puck,C.play("slide"),C.play("bump"),y.solvedNow&&(M=!0,C.play(y.isPerfect?"perfect":"win"),Ke(y.newlyEarned),e.mode==="daily"&&e.signedInUser?.uid)){const w=e.tier;E="Posting verified score...",l(),ot({gameId:"yarp",dateKey:s,tier:w,movesLog:e.moveLog.map(r=>({puck:r.puck,dir:r.dir})),elapsedSec:e.lockedCompletion?.elapsedSec??e.elapsedSec,resets:e.resets}).then(async r=>{E=r.ok?r.rank?`Posted to Daily Board · Rank #${r.rank}`:"Posted to Daily Board":`Saved locally (${r.error||"offline"})`,e.tier===w&&(await Y(!0),r.ok&&U.length===0&&window.setTimeout(()=>{e.tier===w&&Y(!0)},400))})}l(),window.setTimeout(()=>{H=null},180)}}function l(){const i=e.getDayCompletions(),c=e.getStats(),{destMap:y,trailSet:w}=e.getDestinations(),r=e.board.optimalMoves.length,f=e.lockedCompletion?e.lockedCompletion.moves:e.moveLog.length,L=e.lockedCompletion?e.lockedCompletion.elapsedSec:e.solved?e.freeSolvedSec:e.elapsedSec,_=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0,K=e.isDailyGated(),ce=e.dailyPendingStart&&!K,Ee=e.isBoardBlocked(),G=e.solved&&f===r,fe=e.mode==="daily"&&e.signedInUser?i.easy?i.medium?i.hard?null:"hard":"medium":"easy":null;at({user:e.signedInUser?{name:e.signedInUser.name,photoUrl:e.signedInUser.photoUrl,nameIsGenerated:e.signedInUser.nameIsGenerated}:null,onSignIn:()=>{P=null,e.openDailyTier(),l()},onOpenProfile:()=>he(),onSignOut:async()=>{await Ae()}});const Me=!!(e.signedInUser||!v&&e.mode==="daily"),Ce=Me?Object.values(i).filter(Boolean).length:0;a.innerHTML=`
      <div class="yarp-head">
        <div class="yarp-head-title">
          <div class="ttl-switcher-wrap">
            <button type="button" class="ttl-switcher-trigger" id="btnGameSwitcher" aria-haspopup="menu" aria-expanded="${F?"true":"false"}" title="Switch Three Ten Labs game">
              <img class="yarp-head-icon" src="/img/yarp/icon.svg" alt="Y.A.R.P. icon" width="46" height="46" />
              <div>
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>02 / Daily Puzzle</span>
                <div class="ttl-switcher-title-row"><h1>Y.A.R.P.</h1>${it}</div>
              </div>
            </button>
            ${rt("yarp",F)}
          </div>
          <p class="yarp-subtitle">Get the red ★ puck onto the red ★ goal. Pucks slide until they hit a wall or another puck—use the other three as bumpers.</p>
        </div>
        <div class="yarp-head-tools">
          <button class="y-btn" id="btnOpenTutorial">? How to Play</button>
          ${e.mode==="free"?'<button class="y-btn" id="btnNewFree">New Board</button>':""}
          <button class="y-btn" id="btnMute" aria-label="${C.isMuted()?"Unmute sound":"Mute sound"}" title="${C.isMuted()?"Sound off":"Sound on"}">${lt(C.isMuted())}</button>
        </div>
      </div>

      <div class="ttl-mobile-switcher" aria-label="Mode and difficulty">
        <div class="ttl-ms-top">
          <div class="ttl-ms-modes" role="tablist">
            <button type="button" class="ttl-ms-mode ${e.mode==="daily"?"active":""}" data-mode="daily">${e.signedInUser?"":"🔒 "}Daily #${n}</button>
            <button type="button" class="ttl-ms-mode ${e.mode==="free"?"active":""}" data-mode="free">Free Play</button>
          </div>
          <span class="ttl-ms-meta">${e.mode==="daily"?`Sweep ${Ce}/3`:`Seed ${e.board.seed}`}</span>
        </div>
        <div class="ttl-ms-tiers">
          ${["easy","medium","hard"].map(h=>{const k=e.mode==="daily"&&Me?i[h]:null;return`
                <button type="button" class="ttl-ms-tier ${e.tier===h?"active":""} ${k?"done":""}" data-tier="${h}">
                  <span>${T[h].label}</span>
                  ${k?"<span>✓</span>":""}
                </button>
              `}).join("")}
        </div>
      </div>

      <div class="yarp-shell">
        <section class="yarp-stage" aria-label="Y.A.R.P. puzzle board">
          <div class="yarp-goal-strip">
            <span>Goal: land</span>
            <span class="yarp-mini-chip c-red" aria-hidden="true">★</span>
            <span>on</span>
            <span class="yarp-mini-chip c-goal" aria-hidden="true">★</span>
            <span>· Use</span>
            <span class="yarp-mini-chip c-blue" aria-hidden="true">●</span>
            <span class="yarp-mini-chip c-green" aria-hidden="true">■</span>
            <span class="yarp-mini-chip c-amber" aria-hidden="true">▲</span>
            <span>as bumpers</span>
          </div>

          <div class="yarp-stage-bar">
            <div class="yarp-metrics">
              <div class="yarp-metric">
                <span class="yarp-metric-label">Moves</span>
                <span class="yarp-metric-val">${f}</span>
              </div>
              <div class="yarp-metric">
                <span class="yarp-metric-label">Optimal</span>
                <span class="yarp-metric-val accent">${r}</span>
              </div>
              <div class="yarp-metric">
                <span class="yarp-metric-label">Time</span>
                <span class="yarp-metric-val ${Se?"timer-flash":""}" id="yarpClock">${te(L)}</span>
              </div>
            </div>
            <div class="yarp-stage-actions">
              <button class="y-stage-btn" id="btnUndo" ${e.solved||Ee||e.undoStack.length===0?"disabled":""}>↶ Undo</button>
              <button class="y-stage-btn" id="btnReset" ${Ee||e.solved&&e.mode==="daily"||e.moveLog.length===0&&!e.solved?"disabled":""}>↺ Reset</button>
            </div>
          </div>

          <div class="yarp-board-frame ${ce||K&&v?"is-masked":""}" id="yarpBoard">
            ${Array.from({length:u*u},(h,k)=>{const z=Math.floor(k/u),pe=k%u,W=e.board.walls[k];return`<div class="${["yarp-cell",(z+pe)%2===1?"alt":"",W&1?"wt":"",W&2?"wr":"",W&4?"wb":"",W&8?"wl":"",k===e.board.goal?"goal":"",y.has(k)?"dest":"",w.has(k)?"trail":""].filter(Boolean).join(" ")}" ${y.has(k)?`data-dest="${y.get(k)}"`:""}>${k===e.board.goal?`<div class="yarp-goal-beacon">${ye[0]}</div>`:""}</div>`}).join("")}

            <div class="yarp-pucks">
              ${e.positions.map((h,k)=>{const z=Math.floor(h/u),pe=h%u,W=Oe[k];return`
                    <div
                      class="yarp-puck puck-${k} ${e.selectedPuck===k?"selected":""} ${H===k?"bumping":""}"
                      data-puck="${k}"
                      style="left:${pe*12.5}%;top:${z*12.5}%;"
                      role="button"
                      aria-label="Select ${W.name} puck"
                    >
                      <div class="yarp-puck-disc">${ye[k]}</div>
                    </div>
                  `}).join("")}
            </div>
          </div>

          <div class="yarp-board-foot">
            <div class="yarp-puck-bar">
              ${Oe.map((h,k)=>`
                  <button
                    class="yarp-pick-btn ${e.selectedPuck===h.id?"sel":""}"
                    data-pick="${h.id}"
                    title="${h.name} puck (Key ${h.key})"
                  >${ye[k]}</button>
                `).join("")}
            </div>
            <span class="yarp-hint-text yarp-hint-desktop">Swipe any puck · Click target dot · Keys 1–4 + Arrows</span>
            <span class="yarp-hint-text yarp-hint-touch">Swipe any puck · Tap a dot</span>
          </div>

          ${K&&v?`
            <div class="yarp-gate-overlay">
              <div class="yarp-gate-box">
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>Daily #${n}</span>
                <h2>Sign in for the Daily</h2>
                <p>
                  Same three boards for everyone, one official solve per tier, ranked on the global board.
                  Sign in with your Y.A.S.S. account to carry your handle onto Y.A.R.P.
                </p>
                ${P?`<p style="color:#c83e2b;font-size:0.8rem;margin:-6px 0 12px;">${P}</p>`:""}
                <div class="yarp-auth-stack">
                  <button class="yarp-auth-btn yarp-auth-apple" id="btnSignInApple" ${S||!v?"disabled":""}>${S?"Signing in...":"Sign in with Apple"}</button>
                  <button class="yarp-auth-btn yarp-auth-google" id="btnSignInGoogle" ${S||!v?"disabled":""}>${S?"Signing in...":"Sign in with Google"}</button>
                  <button class="y-btn" id="btnGoFreeFromGate">Play Free Play without signing in</button>
                </div>
                <div class="yarp-gate-foot">Free Play never requires an account. We never sell your data.</div>
              </div>
            </div>
          `:ce&&v?`
            <div class="yarp-start-overlay">
              <div class="yarp-start-box">
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>Daily #${n} · ${T[e.tier].label}</span>
                <h2>Ready to start?</h2>
                <p>
                  Optimal solution is <strong>${r} moves</strong>.
                  The clock stays at <strong>0:00</strong> until you reveal the board.
                </p>
                <button class="y-btn y-btn-primary yarp-start-cta" id="btnStartDaily">▶ Start ${T[e.tier].label} Daily</button>
                <div class="yarp-gate-foot">One official solve locks in for today's leaderboard · Press Enter or click to begin</div>
              </div>
            </div>
          `:e.solved&&M?`
            <div class="yarp-victory-overlay">
              <div class="yarp-victory-box ${G?"perfect":""}">
                <span class="tag" style="color:${G?"#f6c963":"#7dd3fc"};">
                  ${G?"★ Optimal Solution!":`Solved (+${f-r} over optimal)`}
                </span>
                <div class="yarp-score-big">${_.toLocaleString()} pts</div>
                <div class="yarp-victory-meta">
                  <span>Moves ${f}/${r}</span>
                  <span>Time ${te(L)}</span>
                  <span>${e.resets===0?"Clean":`${e.resets} reset${e.resets===1?"":"s"}`}</span>
                </div>
                ${E&&e.mode==="daily"?`<div class="yarp-victory-status">${ue(E)}</div>`:""}
                <div class="yarp-victory-actions">
                  ${fe?`<button class="y-btn y-btn-cyan" id="btnVictoryNextDaily">Play ${T[fe].label} →</button>`:e.mode==="free"?'<button class="y-btn y-btn-cyan" id="btnVictoryNextFree">New Board →</button>':""}
                  <button class="y-dark-btn" id="btnVictoryCopy">Copy Result</button>
                  ${e.mode==="free"&&!G?'<button class="y-dark-btn" id="btnVictoryRetry">↺ Retry Same Board</button>':""}
                  <button class="y-dark-btn" id="btnDismissVictory">View Board</button>
                </div>
              </div>
            </div>
          `:""}
        </section>

        <aside class="yarp-side">
          <div class="yarp-card ttl-desktop-only-switcher">
            <div class="yarp-mode-tabs" role="tablist">
              <button class="yarp-mode-tab ${e.mode==="daily"?"active":""}" data-mode="daily" role="tab">
                ${e.signedInUser?"":"🔒 "}Daily #${n}
              </button>
              <button class="yarp-mode-tab ${e.mode==="free"?"active":""}" data-mode="free" role="tab">Free Play</button>
            </div>

            <div class="yarp-tier-grid">
              ${["easy","medium","hard"].map(h=>{const k=!!(e.signedInUser||!v&&e.mode==="daily"),z=e.mode==="daily"&&k?i[h]:null,pe=T[h].label,W=z?`✓ ${z.moves}/${z.optimal}`:`${T[h].minOptimal}–${T[h].maxOptimal} moves`;return`
                    <button class="yarp-tier-btn ${e.tier===h?"active":""} ${z?"done":""}" data-tier="${h}">
                      <span class="yarp-tier-name">${pe}</span>
                      <span class="yarp-tier-sub">${W}</span>
                    </button>
                  `}).join("")}
            </div>

            <div class="yarp-daily-foot">
              ${e.mode==="daily"?`<span>Sweep: <strong>${e.signedInUser||!v?Object.values(i).filter(Boolean).length:0}/3</strong></span>
                     <span class="mono">Next in <strong id="yarpCountdown">${Be(De())}</strong></span>`:`<span class="mono">Seed: <strong>${e.board.seed}</strong></span>
                     <span>No sign-in required</span>`}
            </div>

            ${e.mode==="daily"?`<div class="yarp-yesterday-link">
                     <span style="font-size:0.78rem;color:var(--muted);">Curious how yesterday's solved?</span>
                     <button class="y-btn" id="btnOpenYesterday" style="padding:5px 10px;font-size:0.78rem;">Yesterday's Optimal</button>
                   </div>`:""}
          </div>

          ${e.solved?`
            <div class="yarp-card yarp-result-card ${G?"perfect":""}">
              <span class="tag" style="color:${G?"#f6c963":"#7dd3fc"};">
                ${G?"★ Optimal Solution!":`Solved (+${f-r} over optimal)`}
              </span>
              <div class="yarp-score-big">${_.toLocaleString()} pts</div>
              <div class="yarp-result-meta">
                <span>Moves: ${f}/${r}</span>
                <span>Time: ${te(L)}</span>
                <span>${e.resets===0?"Clean (0 resets)":`${e.resets} reset${e.resets===1?"":"s"}`}</span>
              </div>
              ${E&&e.mode==="daily"?`<div style="font-size:0.76rem;color:#93c5fd;margin:-4px 0 10px;">${E}</div>`:""}
              <div class="yarp-result-actions">
                <button class="y-btn y-btn-cyan" id="btnCopyShare">Copy Result</button>
                ${fe?`<button class="y-dark-btn" id="btnNextDaily">Play ${T[fe].label} →</button>`:e.mode==="free"?`${G?"":'<button class="y-dark-btn" id="btnRetryFree">↺ Retry Same Board</button>'}
                         <button class="y-dark-btn" id="btnNextFree">New Board →</button>`:""}
              </div>
            </div>
          `:""}

          ${e.mode==="daily"?`
          <div class="yarp-card">
            <div class="yarp-card-head">
              <h3>Daily #${n} · ${T[e.tier].label}</h3>
              <span class="tag">${m?`Global · ${ht()}`:"Offline"}</span>
            </div>
            <div class="yarp-lb-list">
              ${O?'<p style="margin:4px 0;font-size:0.84rem;color:var(--muted);">Loading standings...</p>':m?U.length===0?`<p style="margin:4px 0;font-size:0.84rem;color:var(--muted);">No finishes on today's ${T[e.tier].label} board yet—be the first!</p>`:U.map(h=>`
                          <div class="yarp-lb-row ${h.isCurrentUser?"me":""}">
                            <div class="yarp-lb-rank ${h.rank<=3?`r${h.rank}`:""}">${h.rank}</div>
                            <div class="yarp-lb-player">
                              ${h.avatar?`<img class="yarp-lb-avatar" src="${h.avatar}" alt="" width="24" height="24" referrerpolicy="no-referrer" />`:""}
                              <div>
                                <div class="yarp-lb-name-line">
                                  <span>${ue(h.displayName)}</span>
                                  ${h.isCreator?'<span class="yarp-creator-pill">Creator</span>':""}
                                </div>
                                <div class="yarp-lb-detail">${h.detail}</div>
                              </div>
                            </div>
                            <div class="yarp-lb-score">${h.score.toLocaleString()}</div>
                          </div>
                        `).join(""):'<p style="margin:4px 0;font-size:0.82rem;color:var(--muted);">Leaderboard activates once <code>puzzleLeaderboards</code> rules &amp; <code>functions:puzzles</code> are deployed.</p>'}
            </div>
          </div>`:`
          <div class="yarp-card ttl-free-hook">
            <div class="yarp-card-head" style="margin-bottom:2px;">
              <h3>Free Play (Unranked)</h3>
              <span class="tag">Seed ${e.board.seed}</span>
            </div>
            <p>Practice unlimited boards at your own pace. Ready to post a verified score on today's global board? <strong>Daily #${n}</strong> has 3 fresh tiers (${Ce}/3 done).</p>
            <div class="ttl-free-hook-actions">
              <button class="y-btn y-btn-primary" data-mode="daily">Play Daily #${n} →</button>
              <button class="y-btn" id="btnShareLink">Copy Challenge Link</button>
            </div>
          </div>`}

          <div class="yarp-card">
            <div class="yarp-card-head">
              <h3>Your Daily Stats</h3>
              <button class="y-btn" id="btnOpenCabinet" style="padding:4px 9px;font-size:0.74rem;">
                Badges ${le.filter(h=>!!e.getStudioState().earnedIds[h.id]).length}/${le.length}
              </button>
            </div>
            <div class="yarp-stats-grid">
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${c.currentStreak}</div><div class="yarp-stat-lbl">Streak</div></div>
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${c.totalSolved}</div><div class="yarp-stat-lbl">Solved</div></div>
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${c.perfectSolves}</div><div class="yarp-stat-lbl">Optimal</div></div>
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${c.tripleSweeps}</div><div class="yarp-stat-lbl">Sweeps</div></div>
            </div>
            <div class="yarp-token-strip" id="tokenStrip" title="Click to view all achievements">
              ${le.slice(0,6).map(h=>{const k=!!e.getStudioState().earnedIds[h.id];return`<span class="yarp-mini-token" title="${h.name}: ${k?h.flavor:h.criteria}">${ke(h,k,38)}</span>`}).join("")}
            </div>
          </div>

          <div class="yarp-card">
            <details class="yarp-rules">
              <summary>How to play Y.A.R.P. <span>+</span></summary>
              <p>
                Your goal is to stop the <strong>red ★ puck</strong> directly on the <strong>red ★ goal</strong>.
                Whenever you slide a puck, it glides all the way until it hits a wall or another puck—so move the
                <strong>blue ●, green ■, and amber ▲</strong> pucks into place first to act as temporary bumpers.
                Daily puzzles reset at midnight ET and require a free Three Ten Labs account; Free Play is open anytime.
              </p>
            </details>
          </div>
        </aside>
      </div>
      ${ze()}
      ${Ye()}
      ${Re()}
      ${nt({gameId:"yarp",open:J,step:X})}
      ${Fe()}
    `,We()}function We(){a.querySelectorAll("[data-puck]").forEach(r=>{const f=Number(r.dataset.puck);r.addEventListener("pointerdown",L=>{L.stopPropagation(),!(e.solved||e.isBoardBlocked())&&(se=f,ae=L.clientX,N=L.clientY,e.selectPuck(f)&&(C.play("select"),l()))})}),a.querySelectorAll("[data-pick]").forEach(r=>{r.addEventListener("click",()=>{e.selectPuck(Number(r.dataset.pick))&&(C.play("select"),l())})}),a.querySelectorAll("[data-dest]").forEach(r=>{r.addEventListener("click",()=>{re(e.selectedPuck,Number(r.dataset.dest))})}),a.querySelector("#btnUndo")?.addEventListener("click",()=>{e.undo()&&(C.play("undo"),l())}),a.querySelector("#btnReset")?.addEventListener("click",()=>{e.resetSameBoard()&&(C.play("undo"),l())}),a.querySelector("#btnGameSwitcher")?.addEventListener("click",r=>{r.stopPropagation(),F=!F,l()}),a.querySelector("#btnMute")?.addEventListener("click",()=>{C.toggleMute(),l()}),a.querySelector("#btnStartDaily")?.addEventListener("click",()=>{Pe()}),a.querySelector("#btnQuickSignIn")?.addEventListener("click",()=>{P=null,e.openDailyTier(),l()}),a.querySelector("#btnSignInApple")?.addEventListener("click",async()=>{S=!0,P=null,l();try{await dt()}catch(r){P=r instanceof Error?r.message:"Apple sign-in failed."}finally{S=!1,l()}}),a.querySelector("#btnSignInGoogle")?.addEventListener("click",async()=>{S=!0,P=null,l();try{await ct()}catch(r){P=r instanceof Error?r.message:"Google sign-in failed."}finally{S=!1,l()}}),a.querySelector("#btnOpenProfile")?.addEventListener("click",()=>{he()}),a.querySelector("#btnCloseProfile")?.addEventListener("click",()=>{b=!1,l()}),a.querySelector("#btnCancelProfile")?.addEventListener("click",()=>{b=!1,l()}),a.querySelector("#profileBackdrop")?.addEventListener("click",r=>{r.target.id==="profileBackdrop"&&(b=!1,l())}),a.querySelector("#inputProfileName")?.addEventListener("input",r=>{x=r.target.value,q=null;const f=a.querySelector(".yarp-profile-preview-name");f&&(f.textContent=x.trim()||$?.name||"")}),a.querySelector("#btnRandomHandle")?.addEventListener("click",()=>{x=pt(),q=null,l()}),a.querySelectorAll("[data-avatar-style]").forEach(r=>{r.addEventListener("click",()=>{I=r.dataset.avatarStyle,l()})}),a.querySelector("#btnSaveProfile")?.addEventListener("click",async()=>{if(!$||R)return;const r=vt(x);if(!r.ok){q=r.error,l();return}R=!0,q=null,l();try{const f=A[I]||await xe($.uid,I),L=await mt($,{name:r.value,photoUrl:f});$=L,e.setSignedInUser({uid:L.uid,email:L.email,name:L.name,photoUrl:L.photoUrl,nameIsGenerated:L.nameIsGenerated,photoIsGenerated:L.photoIsGenerated,provider:L.provider}),b=!1,l()}catch(f){q=f instanceof Error?f.message:"Unable to save profile."}finally{R=!1,l()}}),a.querySelector("#btnSignOut")?.addEventListener("click",async()=>{await Ae()}),a.querySelector("#btnGoFreeFromGate")?.addEventListener("click",()=>{e.setMode("free"),l()}),a.querySelector("#btnOpenTutorial")?.addEventListener("click",()=>{X=0,J=!0,l()}),a.querySelector("#btnCloseTutorial")?.addEventListener("click",()=>{J=!1,l()}),a.querySelector("#btnTutDone")?.addEventListener("click",()=>{J=!1,l()}),a.querySelector("#btnTutPrev")?.addEventListener("click",()=>{X=Math.max(0,X-1),l()}),a.querySelector("#btnTutNext")?.addEventListener("click",()=>{X=Math.min(2,X+1),l()}),a.querySelectorAll("[data-tut-step]").forEach(r=>{r.addEventListener("click",()=>{X=Number(r.dataset.tutStep),l()})}),a.querySelector("#tutorialBackdrop")?.addEventListener("click",r=>{r.target.id==="tutorialBackdrop"&&(J=!1,l())}),a.querySelectorAll("[data-mode]").forEach(r=>{r.addEventListener("click",()=>{r.dataset.mode==="daily"?e.setMode("daily")&&(E=null,M=!1,window.history.replaceState({},"","/yarp/"),l(),Y(!0)):e.setMode("free")&&(M=!1,l())})}),a.querySelectorAll("[data-tier]").forEach(r=>{r.addEventListener("click",()=>{e.setTier(r.dataset.tier)&&(E=null,M=!1,l(),Y(!0))})});const i=()=>{M=!1,e.dealNewFreeBoard(),l()};a.querySelector("#btnNewFree")?.addEventListener("click",i),a.querySelector("#btnNextFree")?.addEventListener("click",i),a.querySelector("#btnVictoryNextFree")?.addEventListener("click",i),a.querySelector("#btnShareLink")?.addEventListener("click",r=>{const f=`${window.location.origin}/yarp/?seed=${encodeURIComponent(e.board.seed)}&tier=${e.tier}`;navigator.clipboard?.writeText(f),r.currentTarget.textContent="✓ Link Copied"});const c=r=>{const f=e.getDayCompletions(),L=e.lockedCompletion?e.lockedCompletion.moves:e.moveLog.length,_=e.lockedCompletion?e.lockedCompletion.elapsedSec:e.freeSolvedSec,K=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0,ce=St({isDaily:e.mode==="daily",puzzleNumber:n,board:e.board,moves:L,elapsedSec:_,score:K,dayCompletions:f});navigator.clipboard?.writeText(ce),r.currentTarget.textContent="✓ Copied!"};a.querySelector("#btnCopyShare")?.addEventListener("click",c),a.querySelector("#btnVictoryCopy")?.addEventListener("click",c);const y=()=>{M=!1,E=null,e.openDailyTier(),l(),Y(!0)};a.querySelector("#btnNextDaily")?.addEventListener("click",y),a.querySelector("#btnVictoryNextDaily")?.addEventListener("click",y);const w=()=>{e.resetSameBoard()&&(M=!1,C.play("undo"),l())};a.querySelector("#btnRetryFree")?.addEventListener("click",w),a.querySelector("#btnVictoryRetry")?.addEventListener("click",w),a.querySelector("#btnDismissVictory")?.addEventListener("click",()=>{M=!1,l()}),a.querySelector("#btnOpenYesterday")?.addEventListener("click",()=>{ie=!0,Le(e.tier),l()}),a.querySelector("#btnCloseYesterday")?.addEventListener("click",()=>{Z(),ie=!1,l()}),a.querySelector("#yesterdayBackdrop")?.addEventListener("click",r=>{r.target.id==="yesterdayBackdrop"&&(Z(),ie=!1,l())}),a.querySelectorAll("[data-ytier]").forEach(r=>{r.addEventListener("click",()=>{Le(r.dataset.ytier),l()})}),a.querySelector("#btnYPrev")?.addEventListener("click",()=>{Z(),D>0&&(D-=1,C.play("undo"),l())}),a.querySelector("#btnYNext")?.addEventListener("click",()=>{Z(),B&&D<B.optimalMoves.length&&(D+=1,C.play("bump"),l())}),a.querySelector("#btnYPlay")?.addEventListener("click",Ge),a.querySelector("#btnOpenCabinet")?.addEventListener("click",()=>{V=!0,l()}),a.querySelector("#tokenStrip")?.addEventListener("click",()=>{V=!0,l()}),a.querySelector("#btnCloseCabinet")?.addEventListener("click",()=>{V=!1,l()}),a.querySelector("#cabinetBackdrop")?.addEventListener("click",r=>{r.target.id==="cabinetBackdrop"&&(V=!1,l())})}window.addEventListener("click",i=>{F&&!i.target?.closest(".ttl-switcher-wrap")&&(F=!1,l())}),window.addEventListener("pointerup",i=>{if(se===null)return;const c=i.clientX-ae,y=i.clientY-N,w=se;if(se=null,Math.hypot(c,y)<20)return;const r=Math.abs(c)>Math.abs(y)?c>0?1:3:y>0?2:0;re(w,r)}),window.addEventListener("keydown",i=>{if(i.target?.tagName==="INPUT"){i.key==="Escape"&&b&&(b=!1,l());return}if(F){i.key==="Escape"&&(F=!1,l());return}if(J){i.key==="Escape"&&(J=!1,l());return}if(b){i.key==="Escape"&&(b=!1,l());return}if(V){i.key==="Escape"&&(V=!1,l());return}if(ie){i.key==="Escape"&&(Z(),ie=!1,l());return}if(e.dailyPendingStart&&!e.isDailyGated()&&v){(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),Pe());return}if(e.isBoardBlocked())return;if(["1","2","3","4"].includes(i.key)){e.selectPuck(Number(i.key)-1)&&(C.play("select"),l());return}const c=i.key.toLowerCase();i.key==="ArrowUp"||c==="w"?(i.preventDefault(),re(e.selectedPuck,0)):i.key==="ArrowRight"||c==="d"?(i.preventDefault(),re(e.selectedPuck,1)):i.key==="ArrowDown"||c==="s"?(i.preventDefault(),re(e.selectedPuck,2)):i.key==="ArrowLeft"||c==="a"?(i.preventDefault(),re(e.selectedPuck,3)):c==="z"?e.undo()&&(C.play("undo"),l()):c==="r"&&e.resetSameBoard()&&(C.play("undo"),l())}),window.setInterval(()=>{const i=e.tickElapsed(),c=document.getElementById("yarpClock");c&&!e.solved&&!e.isBoardBlocked()&&(c.textContent=te(i));const y=document.getElementById("yarpCountdown");y&&(y.textContent=Be(De()))},500),st({mountedDateKey:s,isMidAttempt:()=>!e.solved&&!e.isBoardBlocked()&&e.moveLog.length>0}),l()}const Ne=document.getElementById("yarp-root");Ne&&wt(Ne);
