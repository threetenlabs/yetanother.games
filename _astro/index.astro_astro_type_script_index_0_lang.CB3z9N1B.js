import{S as ct,D as pt,A as ce,r as _e}from"./dailyStore.MboajcIZ.js";import{a as ut,g as ht,b as yt,s as mt,f as pe,o as Fe,p as Ye,r as vt,d as ft,t as C,u as gt,h as bt,i as St,q as kt,k as ze,v as wt,j as $t,w as Mt,e as ve,G as We,x as He,y as Pt,z as Ve,A as Lt,B as Ct}from"./headerAuth.zmBLKeHp.js";import{m as Et,h as _t,r as Bt,p as _,w as Dt,a as At,C as It,P as xt,b as Tt,S as je,c as qt,d as Ut,e as Ot,f as Nt,g as Gt,i as Kt,j as Rt,k as Ft,l as Je,n as Yt}from"./rng.2Lp37uy4.js";const h=8,ue=[{index:0,name:"Up",dr:-1,dc:0,wallBit:1,oppBit:4},{index:1,name:"Right",dr:0,dc:1,wallBit:2,oppBit:8},{index:2,name:"Down",dr:1,dc:0,wallBit:4,oppBit:1},{index:3,name:"Left",dr:0,dc:-1,wallBit:8,oppBit:2}],B={easy:{label:"Easy",minOptimal:4,maxOptimal:5,multiplier:1,timeDecay:90},medium:{label:"Medium",minOptimal:6,maxOptimal:7,multiplier:1.5,timeDecay:160},hard:{label:"Hard",minOptimal:8,maxOptimal:11,multiplier:2,timeDecay:260}},Xe=[{id:0,name:"Target",symbol:"★",key:"1",color:"#f43f5e"},{id:1,name:"Cyan",symbol:"2",key:"2",color:"#38bdf8"},{id:2,name:"Emerald",symbol:"3",key:"3",color:"#10b981"},{id:3,name:"Amber",symbol:"4",key:"4",color:"#f59e0b"}];function ne(r){return`YARP-${r}`}function $e(r,t,s,n){const l=ue[n];let d=t[s],y=Math.floor(d/h),e=d%h;for(;!(r[d]&l.wallBit);){const f=y+l.dr,g=e+l.dc;if(f<0||f>=h||g<0||g>=h)break;const M=f*h+g;if(t[0]===M||t[1]===M||t[2]===M||t[3]===M)break;y=f,e=g,d=M}return d}function zt(r,t,s,n=11){if(t[0]===s)return[];const l=(U,E,w,D)=>U<<18|E<<12|w<<6|D,d=l(t[0],t[1],t[2],t[3]),y=new Set([d]),e=[d],f=[-1],g=[-1],M=[-1],S=[-1],G=[-1],R=[0];let v=0;const $=[0,0,0,0];for(;v<e.length;){const U=e[v],E=R[v];if(E>=n){v++;continue}$[0]=U>>>18&63,$[1]=U>>>12&63,$[2]=U>>>6&63,$[3]=U&63;for(let w=0;w<4;w++){const D=$[w];for(let N=0;N<4;N++){const x=$e(r,$,w,N);if(x===D)continue;const te=w===0?x:$[0],O=w===1?x:$[1],z=w===2?x:$[2],W=w===3?x:$[3],H=l(te,O,z,W);if(y.has(H))continue;y.add(H);const V=e.length;if(e.push(H),f.push(v),g.push(w),M.push(N),S.push(D),G.push(x),R.push(E+1),w===0&&x===s){const K=[];let F=V;for(;F>0;)K.push({puck:g[F],dir:M[F],from:S[F],to:G[F]}),F=f[F];return K.reverse(),K}if(y.size>55e3)return null}}v++}return null}function Me(r,t){const s=B[t];for(let n=0;n<120;n++){const l=Et(_t(`${r}::yarp-v1::${t}::${n}`)),d=new Uint8Array(h*h),y=(v,$,U,E,w,D)=>{d[v*h+$]|=U;const N=v+w,x=$+D;N>=0&&N<h&&x>=0&&x<h&&(d[N*h+x]|=E)};for(let v=0;v<h;v++)d[v]|=1,d[(h-1)*h+v]|=4,d[v*h]|=8,d[v*h+(h-1)]|=2;const e=new Set;let f=0;for(;e.size<7&&f<60;){f++;const v=1+Math.floor(l()*(h-2)),$=1+Math.floor(l()*(h-2)),U=v*h+$;if(e.has(U))continue;e.add(U);const E=l()<.5?ue[0]:ue[2],w=l()<.5?ue[1]:ue[3];y(v,$,E.wallBit,E.oppBit,E.dr,E.dc),y(v,$,w.wallBit,w.oppBit,w.dr,w.dc)}for(let v=0;v<4;v++){const $=1+Math.floor(l()*(h-3));v===0?y(0,$,2,8,0,1):v===1?y(h-1,$,2,8,0,1):v===2?y($,0,4,1,1,0):y($,h-1,4,1,1,0)}const g=Array.from(e),M=g[Math.floor(l()*g.length)],S=[];for(;S.length<4;){const v=Math.floor(l()*(h*h));v===M||S.includes(v)||S.push(v)}const G=[S[0],S[1],S[2],S[3]],R=zt(d,G,M,s.maxOptimal);if(R&&R.length>=s.minOptimal&&R.length<=s.maxOptimal){const v=new Set(R.map($=>$.puck)).size;if(t==="easy"||v>=2)return{seed:r,tier:t,size:h,walls:d,startPositions:G,goal:M,optimalMoves:R}}}return Me(`${r}-fb`,"easy")}function Wt(r){const t=B[r.tier],s=Math.max(0,r.moves-r.optimal),n=4e3,l=Math.round(5e3*Math.exp(-s*.32)),d=Math.round(3e3*Math.exp(-Math.max(0,r.elapsedSec)/t.timeDecay)),y=Math.max(0,r.undos??0),e=Math.min(1400,Math.max(0,r.resets)*150+y*100),f=Math.max(1e3,n+l+d-e),g=Math.round(f*t.multiplier);return{baseScore:n,moveBonus:l,timeBonus:d,resetPenalty:e,tierMultiplier:t.multiplier,total:g,overOptimal:s,isPerfect:s===0}}const Qe="ttl_yarp_free_session_v1",Be="ttl_signed_in_hint_v1",Ht="ttl_yarp_daily_wip_v1_",Ze="ttl_yarp_active_daily_tier_v1";function De(r){return r==="medium"||r==="hard"?r:"easy"}class Vt{constructor(t){this.signedInUser=null,this.selectedPuck=0,this.moveLog=[],this.totalMoves=0,this.undoStack=[],this.undos=0,this.resets=0,this.solved=!1,this.paused=!1,this.dailyPendingStart=!1,this.lockedCompletion=null,this.freeSolvedScore=null,this.freeSolvedSec=0,this.accumulatedMs=0,this.elapsedSec=0,this.dateKey=t.dateKey,this.store=t.store,this.local="localStorage"in t?t.localStorage??null:typeof localStorage<"u"?localStorage:null,this.session="sessionStorage"in t?t.sessionStorage??null:typeof sessionStorage<"u"?sessionStorage:null,this.now=t.now??(()=>Date.now()),this.studio=t.studio??new ct({storage:this.local,now:this.now}),this.seedFactory=t.seedFactory??(()=>Bt("YARP"));const s=t.sharedSeed||null,n=s?null:this.loadSavedFreeSession(),l=this.readSessionHint();this.mode=s?"free":l?"daily":"free",this.tier=s?De(t.sharedTier):this.mode==="daily"?this.pickInitialDailyTier():n?.tier??"easy";const d=this.mode==="daily"?ne(this.dateKey):s??n?.seed??this.seedFactory();this.board=Me(d,this.tier),this.positions=[...this.board.startPositions],this.startMs=this.now(),this.loadBoard(d)}isDailyGated(){return this.mode==="daily"&&!this.signedInUser}isBoardBlocked(){return this.isDailyGated()||this.dailyPendingStart||this.paused}canPause(){return this.solved||this.isDailyGated()||this.dailyPendingStart||this.paused?!1:this.mode==="daily"?this.startMs>0:this.moveLog.length>0}hasInProgressAttempt(){return this.solved||this.isDailyGated()||this.dailyPendingStart?!1:this.mode==="daily"?this.startMs>0||this.accumulatedMs>0||this.moveLog.length>0:this.moveLog.length>0}pause(){return this.canPause()?(this.startMs>0&&(this.accumulatedMs+=Math.max(0,this.now()-this.startMs),this.startMs=0),this.paused=!0,this.elapsedSec=Math.max(0,Math.floor(this.accumulatedMs/1e3)),this.persistCurrentProgress(),!0):!1}resume(){return!this.paused||this.solved||this.isDailyGated()||this.dailyPendingStart?!1:(this.paused=!1,this.startMs=this.now(),this.persistCurrentProgress(),!0)}getActiveElapsedMs(){return this.startMs>0&&!this.paused&&!this.solved?this.accumulatedMs+Math.max(0,this.now()-this.startMs):this.accumulatedMs}startDailyAttempt(){if(this.mode!=="daily"||!this.signedInUser||this.solved||!this.dailyPendingStart)return!1;const t=this.store.getOrStartWip(this.dateKey,this.tier);return this.dailyPendingStart=!1,this.paused=!1,this.accumulatedMs=0,this.startMs=t.startedAtMs,this.resets=t.resets,this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3)),this.saveActiveDailyTier(this.tier),this.persistCurrentProgress(),!0}pickInitialDailyTier(){const t=this.store.getDayCompletions(this.dateKey),s=this.readActiveDailyTier();if(s&&!t[s])return s;for(const n of["easy","medium","hard"])if(!t[n]&&this.store.getWip(this.dateKey,n))return n;return t.easy?t.medium?"hard":"medium":"easy"}getDayCompletions(){return this.store.getDayCompletions(this.dateKey)}getStats(){return this.store.getStats()}getStudioState(){return this.studio.getState()}readSessionHint(){if(!this.local)return!1;try{return this.local.getItem(Be)==="1"}catch{return!1}}writeSessionHint(t){if(this.local)try{t?this.local.setItem(Be,"1"):this.local.removeItem(Be)}catch{}}readActiveDailyTier(){if(!this.session)return null;try{const t=this.session.getItem(Ze);if(!t)return null;const s=JSON.parse(t);if(s.dateKey===this.dateKey&&s.tier)return De(s.tier)}catch{}return null}saveActiveDailyTier(t){if(this.session)try{this.session.setItem(Ze,JSON.stringify({dateKey:this.dateKey,tier:t}))}catch{}}dailyWipKey(t=this.tier){return`${Ht}${this.dateKey}_${t}`}loadDailyWipProgress(t=this.tier){if(!this.local)return null;try{const s=this.local.getItem(this.dailyWipKey(t));if(!s)return null;const n=JSON.parse(s);if(n.seed&&Array.isArray(n.moveLog))return{seed:n.seed,tier:t,moveLog:n.moveLog,selectedPuck:typeof n.selectedPuck=="number"?n.selectedPuck:0,undos:typeof n.undos=="number"?n.undos:0,totalMoves:typeof n.totalMoves=="number"?n.totalMoves:void 0,resets:typeof n.resets=="number"?n.resets:0,accumulatedMs:typeof n.accumulatedMs=="number"?n.accumulatedMs:void 0,runningSinceMs:typeof n.runningSinceMs=="number"?n.runningSinceMs:void 0}}catch{}return null}clearDailyWipProgress(t=this.tier){if(this.local)try{this.local.removeItem(this.dailyWipKey(t))}catch{}}persistCurrentProgress(){if(this.mode==="daily"){if(!this.local||this.solved||this.dailyPendingStart||this.isDailyGated())return;try{const t={seed:this.board.seed,tier:this.tier,moveLog:this.moveLog.map(s=>({puck:s.puck,dir:s.dir})),selectedPuck:this.selectedPuck,undos:this.undos,totalMoves:this.totalMoves,resets:this.resets,accumulatedMs:this.accumulatedMs,runningSinceMs:this.paused?0:this.startMs};this.local.setItem(this.dailyWipKey(this.tier),JSON.stringify(t))}catch{}}else this.saveFreeSession(this.board.seed,this.tier)}replaySavedMoves(t){const s=[...this.board.startPositions],n=[],l=[];let d=0;for(const y of t.moveLog){if(y.puck<0||y.puck>3||y.dir<0||y.dir>3)break;const e=s[y.puck],f=$e(this.board.walls,s,y.puck,y.dir);if(f===e)break;l.push({positions:[...s],moveLog:n.slice(),selectedPuck:d}),s[y.puck]=f,d=y.puck,n.push({puck:y.puck,dir:y.dir,from:e,to:f})}this.positions=s,this.moveLog=n,this.undoStack=l,this.undos=t.undos??0,this.totalMoves=typeof t.totalMoves=="number"?Math.max(n.length,t.totalMoves):n.length+this.undos,this.selectedPuck=t.selectedPuck>=0&&t.selectedPuck<=3?t.selectedPuck:d}loadSavedFreeSession(){if(!this.session)return null;try{const t=this.session.getItem(Qe);if(!t)return null;const s=JSON.parse(t);if(s.seed)return{seed:s.seed,tier:De(s.tier),moveLog:Array.isArray(s.moveLog)?s.moveLog:[],selectedPuck:typeof s.selectedPuck=="number"?s.selectedPuck:0,undos:typeof s.undos=="number"?s.undos:0,totalMoves:typeof s.totalMoves=="number"?s.totalMoves:void 0,resets:typeof s.resets=="number"?s.resets:0,startedAtMs:typeof s.startedAtMs=="number"?s.startedAtMs:0,accumulatedMs:typeof s.accumulatedMs=="number"?s.accumulatedMs:void 0,runningSinceMs:typeof s.runningSinceMs=="number"?s.runningSinceMs:void 0}}catch{}return null}saveFreeSession(t,s){if(this.session)try{const n={seed:t,tier:s,moveLog:this.moveLog.map(l=>({puck:l.puck,dir:l.dir})),selectedPuck:this.selectedPuck,undos:this.undos,totalMoves:this.totalMoves,resets:this.resets,startedAtMs:this.startMs,accumulatedMs:this.accumulatedMs,runningSinceMs:this.paused?0:this.startMs};this.session.setItem(Qe,JSON.stringify(n))}catch{}}loadBoard(t){if(this.board=Me(t,this.tier),this.positions=[...this.board.startPositions],this.selectedPuck=0,this.moveLog=[],this.totalMoves=0,this.undoStack=[],this.undos=0,this.paused=!1,this.accumulatedMs=0,this.freeSolvedScore=null,this.freeSolvedSec=0,this.mode==="daily")if(!!!(this.signedInUser||this.readSessionHint()))this.lockedCompletion=null,this.solved=!1,this.dailyPendingStart=!1,this.elapsedSec=0,this.resets=0;else{const n=this.store.getCompletion(this.dateKey,this.tier);if(n)if(this.lockedCompletion=n,this.solved=!0,this.dailyPendingStart=!1,this.elapsedSec=n.elapsedSec,this.resets=n.resets,n.finalPositions&&n.finalPositions.length===4)this.positions=[...n.finalPositions];else{const l=[...this.board.startPositions];l[0]=this.board.goal,this.positions=l}else if(this.signedInUser){this.lockedCompletion=null,this.solved=!1;const l=this.store.getWip(this.dateKey,this.tier);if(l){this.dailyPendingStart=!1,this.resets=l.resets;const d=this.loadDailyWipProgress(this.tier);d&&d.seed===this.board.seed&&typeof d.accumulatedMs=="number"?(this.accumulatedMs=d.accumulatedMs,d.runningSinceMs&&d.runningSinceMs>0?(this.startMs=d.runningSinceMs,this.paused=!1):(this.startMs=0,this.paused=!0)):(this.accumulatedMs=0,this.startMs=l.startedAtMs),this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3)),d&&d.seed===this.board.seed&&d.moveLog.length>0&&this.replaySavedMoves(d)}else this.dailyPendingStart=!0,this.startMs=this.now(),this.resets=0,this.elapsedSec=0}else{this.lockedCompletion=null,this.solved=!1;const l=this.store.getWip(this.dateKey,this.tier);if(this.dailyPendingStart=!l,l){this.startMs=l.startedAtMs,this.resets=l.resets,this.elapsedSec=Math.max(0,Math.floor((this.now()-this.startMs)/1e3));const d=this.loadDailyWipProgress(this.tier);d&&d.seed===this.board.seed&&d.moveLog.length>0&&this.replaySavedMoves(d)}else this.elapsedSec=0,this.resets=0}}else{this.lockedCompletion=null,this.solved=!1,this.dailyPendingStart=!1,this.resets=0,this.startMs=this.now(),this.elapsedSec=0;const s=this.loadSavedFreeSession();s&&s.seed===this.board.seed&&s.tier===this.tier&&s.moveLog.length>0&&(this.replaySavedMoves(s),this.resets=s.resets,s.startedAtMs&&s.startedAtMs>0&&(this.startMs=s.startedAtMs,this.elapsedSec=Math.max(0,Math.floor((this.now()-this.startMs)/1e3)))),this.saveFreeSession(this.board.seed,this.tier)}}setSignedInUser(t){const s=this.signedInUser?.uid??this.signedInUser?.name??null,n=t?.uid??t?.name??null;this.signedInUser=t,this.writeSessionHint(!!t),s!==n&&this.mode==="daily"&&this.loadBoard(ne(this.dateKey))}hydrateCloudCompletions(t){let s=!1;for(const n of["easy","medium","hard"]){const l=t[n];l&&!this.store.getCompletion(this.dateKey,n)&&(this.store.saveCompletion(l),s=!0)}s&&this.mode==="daily"&&this.loadBoard(ne(this.dateKey))}signInPreview(t,s="Helf"){this.setSignedInUser({uid:`test_${s}`,name:s,provider:t})}signOutPreview(){this.setSignedInUser(null)}setMode(t){if(t===this.mode)return!1;if(this.mode==="daily"&&this.hasInProgressAttempt()&&!this.paused&&this.pause(),this.mode=t,t==="daily")this.tier=this.pickInitialDailyTier(),this.loadBoard(ne(this.dateKey));else{const s=this.loadSavedFreeSession();s?(this.tier=s.tier,this.loadBoard(s.seed)):this.loadBoard(this.seedFactory())}return!0}setTier(t){if(t===this.tier)return!1;this.mode==="daily"&&this.hasInProgressAttempt()&&!this.paused&&this.pause(),this.tier=t,this.mode==="daily"&&this.saveActiveDailyTier(t);const s=this.mode==="daily"?ne(this.dateKey):this.seedFactory();return this.loadBoard(s),!0}dealNewFreeBoard(t){this.mode="free",this.loadBoard(t??this.seedFactory())}openDailyTier(t){this.mode="daily",this.tier=t??this.pickInitialDailyTier(),this.saveActiveDailyTier(this.tier),this.loadBoard(ne(this.dateKey))}selectPuck(t){return this.isBoardBlocked()||t<0||t>3||this.selectedPuck===t?!1:(this.selectedPuck=t,!0)}slide(t,s){if(this.solved||this.isBoardBlocked())return{moved:!1,solvedNow:!1,isPerfect:!1,puck:t,newlyEarned:[]};const n=this.positions[t],l=$e(this.board.walls,this.positions,t,s);if(l===n)return{moved:!1,solvedNow:!1,isPerfect:!1,puck:t,newlyEarned:[]};if(this.undoStack.push({positions:[...this.positions],moveLog:this.moveLog.slice(),selectedPuck:this.selectedPuck}),this.positions[t]=l,this.selectedPuck=t,this.moveLog.push({puck:t,dir:s,from:n,to:l}),this.totalMoves+=1,this.positions[0]===this.board.goal){this.solved=!0;const d=this.accumulatedMs+(this.startMs>0?Math.max(0,this.now()-this.startMs):0);this.accumulatedMs=d,this.elapsedSec=Math.max(1,Math.floor(d/1e3));const y=Wt({moves:this.moveLog.length,optimal:this.board.optimalMoves.length,elapsedSec:this.elapsedSec,resets:this.resets,undos:this.undos,tier:this.tier});let e=[];if(this.mode==="daily"){const f=!!this.store.getCompletion(this.dateKey,this.tier),g={dateKey:this.dateKey,tier:this.tier,moves:this.moveLog.length,optimal:this.board.optimalMoves.length,elapsedSec:this.elapsedSec,resets:this.resets,score:y.total,completedAt:new Date(this.now()).toISOString(),finalPositions:[...this.positions],movePucks:this.moveLog.map(M=>M.puck)};if(this.store.saveCompletion(g),this.clearDailyWipProgress(this.tier),this.lockedCompletion=this.store.getCompletion(this.dateKey,this.tier)??g,!f){const M=this.store.getDayCompletions(this.dateKey),S=!!(M.easy&&M.medium&&M.hard);e=this.studio.recordDailyCompletion({gameId:"yarp",dateKey:this.dateKey,tier:this.tier,moves:g.moves,optimal:g.optimal,elapsedSec:g.elapsedSec,resets:g.resets,isTripleSweep:S}).newlyEarned}}else this.freeSolvedScore=y.total,this.freeSolvedSec=this.elapsedSec;return{moved:!0,solvedNow:!0,isPerfect:y.isPerfect,puck:t,newlyEarned:e}}return this.persistCurrentProgress(),{moved:!0,solvedNow:!1,isPerfect:!1,puck:t,newlyEarned:[]}}undo(){if(this.solved||this.isBoardBlocked()||this.undoStack.length===0)return!1;const t=this.undoStack.pop();return this.positions=t.positions,this.moveLog=t.moveLog,this.selectedPuck=t.selectedPuck,this.undos+=1,this.totalMoves+=1,this.persistCurrentProgress(),!0}resetSameBoard(){if(this.isBoardBlocked()||this.solved&&this.mode==="daily"||!this.solved&&this.moveLog.length===0)return!1;if(this.mode==="daily"){const t=this.store.incrementWipReset(this.dateKey,this.tier);this.resets=t.resets}else this.solved?(this.solved=!1,this.freeSolvedScore=null,this.freeSolvedSec=0,this.startMs=this.now(),this.accumulatedMs=0,this.elapsedSec=0,this.resets=0,this.undos=0,this.totalMoves=0):this.resets+=1;return this.positions=[...this.board.startPositions],this.selectedPuck=0,this.moveLog=[],this.undoStack=[],this.persistCurrentProgress(),!0}tickElapsed(){return!this.solved&&!this.isBoardBlocked()&&(this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3))),this.elapsedSec}getDestinations(){const t=new Map,s=new Set;if(this.solved||this.isBoardBlocked())return{destMap:t,trailSet:s};for(const n of ue){const l=$e(this.board.walls,this.positions,this.selectedPuck,n.index);if(l===this.positions[this.selectedPuck])continue;t.set(l,n.index);let d=Math.floor(this.positions[this.selectedPuck]/h),y=this.positions[this.selectedPuck]%h;const e=Math.floor(l/h),f=l%h;for(;d!==e||y!==f;){d+=n.dr,y+=n.dc;const g=d*h+y;g!==l&&s.add(g)}}return{destMap:t,trailSet:s}}}const fe=['<svg class="yarp-shape-svg is-star" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1.8l3.09 6.26 6.91 1-5 4.87 1.18 6.88L12 17.56l-6.18 3.25L7 13.93 2 9.06l6.91-1L12 1.8z"/></svg>','<svg class="yarp-shape-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6.2" fill="currentColor"/></svg>','<svg class="yarp-shape-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1.6" fill="currentColor"/></svg>','<svg class="yarp-shape-svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 5.2L19.4 18H4.6L12 5.2z"/></svg>'];function jt(r){const t=new pt("yarp"),s=ut(),n=ht(s),l=yt(s),d=Math.max(1,l-1),y=new URLSearchParams(window.location.search),e=new Vt({dateKey:s,store:t,sharedSeed:y.get("seed"),sharedTier:y.get("tier")});let f=!1,g=!1,M=null,S=null,G=[],R=null,v=!0,$=!1,U=0,E=null,w=!1,D=!1,N="puzzle",x=!1,te=!1,O=!1,z="",W="robohash",H={},V=!1,K=null;async function F(){if(!S)return;z=S.name,W=Ct(S.photoUrl),K=null,V=!1,O=!0,i();const a=await Promise.all(We.map(async p=>[p,await Ve(S.uid,p)]));H=Object.fromEntries(a),i()}async function le(a=!1){const p=++U;v=!0,i();const u=await wt({gameId:"yarp",dateKey:s,tier:e.tier,currentUid:e.signedInUser?.uid??null,forceServer:a});p===U&&(G=u.entries,R=u.stats??null,$=u.live,v=!1,i())}function Ae(){if(!e.solved)return null;const a=e.lockedCompletion?e.lockedCompletion.moves:e.moveLog.length,p=e.lockedCompletion?e.lockedCompletion.elapsedSec:e.freeSolvedSec,u=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0,k=e.lockedCompletion?.movePucks&&e.lockedCompletion.movePucks.length>0?e.lockedCompletion.movePucks:e.moveLog.map(c=>c.puck),o=G.find(c=>c.isCurrentUser)?.rank??null;return{gameId:"yarp",mode:e.mode,puzzleNumber:l,dateKey:s,tier:e.tier,seed:e.board.seed,moves:a,optimal:e.board.optimalMoves.length,elapsedSec:p,resets:e.lockedCompletion?e.lockedCompletion.resets:e.resets,score:u,movePucks:k,dayCompletions:e.getDayCompletions(),community:e.mode==="daily"?{rank:o,stats:R}:void 0}}mt(async(a,p)=>{if(f=p,S=a,$t(a?.uid??null,{provider:a?.provider}),e.setSignedInUser(a?{uid:a.uid,email:a.email,name:a.name,photoUrl:a.photoUrl,nameIsGenerated:a.nameIsGenerated,photoIsGenerated:a.photoIsGenerated,provider:a.provider}:null),a){const u=await Mt(a.uid,"yarp",s);e.hydrateCloudCompletions(u),!y.get("seed")&&e.mode==="free"&&e.moveLog.length===0&&e.setMode("daily")}else O=!1;!Ie&&p&&(Ie=!0,C("game_viewed",{game_id:"yarp",mode:e.mode,tier:e.tier,signed_in:!!a})),e.isDailyGated()&&p&&!ge&&(ge=!0,C("dotd_cta_shown",{game_id:"yarp",tier:e.tier})),await le()});let Ie=!1,ge=!1,xe=null;function tt(){return`${e.mode}:${e.tier}:${e.board.seed}`}function Te(){const a=tt();xe!==a&&(xe=a,C("game_started",{game_id:"yarp",mode:e.mode,tier:e.tier,date_key:s,seed:e.board.seed}))}let Pe=null,be=null,qe=0,Ue=0,Le=!1,Se=null;function Oe(){e.startDailyAttempt()&&(Te(),_.play("select"),Le=!0,Se!==null&&window.clearTimeout(Se),Se=window.setTimeout(()=>{Le=!1,Se=null;const a=document.getElementById("yarpClock");a&&a.classList.remove("timer-flash")},1150),i())}let se=!1,he="easy",A=null,I=0,ae=!1,ye=null,j=!1,J=!1,ie=0,X=!1,Y=null;function Ce(a,p,u){if(!e.hasInProgressAttempt()){u();return}const k=e.paused;k||e.pause(),Y={isDaily:e.mode==="daily",currentTierLabel:B[e.tier].label,destLabel:a,actionLabel:p,wasPaused:k,onConfirm:u},i()}function Ee(){if(!Y)return;const a=!Y.wasPaused;Y=null,a&&e.resume(),i()}let re=[],ke=null;function st(a){a.length!==0&&(re=[...re,...a],ke!==null&&window.clearTimeout(ke),ke=window.setTimeout(()=>{re=[],ke=null,i()},4600))}function at(){if(!O||!S)return"";const a=H[W]||S.photoUrl;return`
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
            ${a?`<img class="yarp-profile-avatar-lg" src="${a}" alt="" width="64" height="64" referrerpolicy="no-referrer" />`:'<div class="yarp-profile-avatar-lg"></div>'}
            <div>
              <div class="yarp-profile-preview-name">${ve(z||S.name)}</div>
              <div class="yarp-profile-hint">Shared across Yet Another Games leaderboards.</div>
            </div>
          </div>

          ${Ft(S.provider,S.email)}

          <label class="yarp-field-label" for="inputProfileName">Leaderboard Handle</label>
          <div class="yarp-name-row">
            <input
              id="inputProfileName"
              class="yarp-text-input"
              type="text"
              maxlength="25"
              autocomplete="off"
              value="${ve(z)}"
              placeholder="3–25 characters"
            />
            <button class="y-btn" id="btnRandomHandle" type="button" title="Generate a random handle">Random</button>
          </div>
          ${K?`<div class="yarp-field-error">${ve(K)}</div>`:'<div class="yarp-field-note">3–25 characters. We never pull your real name or photo from Apple or Google.</div>'}

          <div class="yarp-field-label" style="margin-top:14px;">Avatar Style</div>
          <div class="yarp-avatar-grid">
            ${We.map(p=>{const u=H[p]||"";return`
                <button
                  type="button"
                  class="yarp-avatar-choice ${W===p?"active":""}"
                  data-avatar-style="${p}"
                >
                  ${u?`<img src="${u}" alt="${He[p]}" width="48" height="48" referrerpolicy="no-referrer" />`:'<span class="yarp-avatar-placeholder"></span>'}
                  <span>${He[p]}</span>
                </button>
              `}).join("")}
          </div>

          <div class="yarp-profile-actions">
            <button class="y-btn" id="btnCancelProfile" type="button">Cancel</button>
            <button class="y-btn y-btn-primary" id="btnSaveProfile" type="button" ${V?"disabled":""}>
              ${V?"Saving...":"Save Profile"}
            </button>
          </div>
        </div>
      </div>
    `}function it(){if(!j)return"";const a=e.getStudioState();return`
      <div class="yarp-modal-backdrop" id="cabinetBackdrop" role="dialog" aria-modal="true" aria-label="Three Ten Labs Achievements">
        <div class="yarp-modal-card" style="max-width:520px;">
          <div class="yarp-modal-head">
            <div>
              <span class="tag">Three Ten Trophy Cabinet · ${ce.filter(u=>!!a.earnedIds[u.id]).length}/${ce.length}</span>
              <h2>Achievements</h2>
            </div>
            <button class="y-btn" id="btnCloseCabinet" style="padding:5px 10px;">Close</button>
          </div>
          <div style="margin:-4px 0 12px;text-align:right;">
            <a href="/stats/#trophies" style="font-size:0.8rem;font-weight:700;text-decoration:none;color:var(--cyan-ink);">View Full Stats &amp; Trophies →</a>
          </div>
          <div class="yarp-ach-list">
            ${ce.map(u=>{const k=!!a.earnedIds[u.id];return`
                <div class="yarp-ach-row ${k?"earned":"locked"}">
                  <div class="yarp-ach-token">${_e(u,k,50)}</div>
                  <div>
                    <div class="yarp-ach-name">
                      <span>${u.name}</span>
                      ${u.scope==="studio"?'<span class="yarp-scope-pill">All Games</span>':""}
                    </div>
                    <div class="yarp-ach-desc">${k?u.flavor:u.criteria}</div>
                  </div>
                </div>
              `}).join("")}
          </div>
        </div>
      </div>
    `}function rt(){if(re.length===0)return"";const a=re[0],p=re.length>1?` (+${re.length-1} more)`:"";return`
      <div class="yarp-toast" role="status" aria-live="polite">
        <div class="yarp-ach-token">${_e(a,!0,42)}</div>
        <div>
          <div class="yarp-toast-kicker">Achievement Unlocked${p}</div>
          <div class="yarp-toast-title">${a.name}</div>
          <div class="yarp-toast-sub">${a.flavor}</div>
        </div>
      </div>
    `}function oe(){ye!==null&&(window.clearTimeout(ye),ye=null),ae=!1}function Ne(a){oe(),he=a,A=Me(ne(n),a),I=0}function ot(){if(!A)return[0,1,2,3];const a=[...A.startPositions],p=Math.min(I,A.optimalMoves.length);for(let u=0;u<p;u++){const k=A.optimalMoves[u];a[k.puck]=k.to}return a}function nt(){if(!A)return;if(ae){oe(),i();return}I>=A.optimalMoves.length&&(I=0),ae=!0,i();const a=()=>{if(!(!ae||!A)){if(I>=A.optimalMoves.length){ae=!1,i();return}I+=1,_.play("bump"),i(),I<A.optimalMoves.length?ye=window.setTimeout(a,580):(ae=!1,i())}};ye=window.setTimeout(a,320)}function lt(){if(!se||!A)return"";const a=ot(),p=A.optimalMoves.length,u=I>0?A.optimalMoves[I-1].puck:0,k=t.getCompletion(n,he);return`
      <div class="yarp-modal-backdrop" id="yesterdayBackdrop" role="dialog" aria-modal="true" aria-label="Yesterday's Optimal Solution">
        <div class="yarp-modal-card">
          <div class="yarp-modal-head">
            <div>
              <span class="tag">Daily #${d} · ${n}</span>
              <h2>Yesterday's Optimal Solution</h2>
            </div>
            <button class="y-btn" id="btnCloseYesterday" style="padding:5px 10px;">Close</button>
          </div>

          <div class="yarp-tier-grid">
            ${["easy","medium","hard"].map(o=>`
              <button class="yarp-tier-btn ${he===o?"active":""}" data-ytier="${o}">
                <span class="yarp-tier-name">${B[o].label}</span>
              </button>
            `).join("")}
          </div>

          <div class="yarp-modal-board-wrap">
            <div class="yarp-board-frame">
              ${Array.from({length:h*h},(o,c)=>{const b=Math.floor(c/h),T=c%h,P=A.walls[c];return`<div class="${["yarp-cell",(b+T)%2===1?"alt":"",P&1?"wt":"",P&2?"wr":"",P&4?"wb":"",P&8?"wl":"",c===A.goal?"goal":""].filter(Boolean).join(" ")}">${c===A.goal?`<div class="yarp-goal-beacon">${fe[0]}</div>`:""}</div>`}).join("")}

              <div class="yarp-pucks">
                ${a.map((o,c)=>{const b=Math.floor(o/h),T=o%h;return`
                      <div
                        class="yarp-puck puck-${c} ${u===c&&I>0?"selected":""}"
                        style="left:${T*12.5}%;top:${b*12.5}%;pointer-events:none;"
                      >
                        <div class="yarp-puck-disc">${fe[c]}</div>
                      </div>
                    `}).join("")}
              </div>
            </div>

            <div class="yarp-modal-controls">
              <div style="display:flex;gap:6px;">
                <button class="y-stage-btn" id="btnYPrev" ${I===0?"disabled":""}>◀ Prev</button>
                <button class="y-stage-btn" id="btnYPlay">${ae?"❚❚ Pause":I>=p?"↺ Replay":"▶ Play"}</button>
                <button class="y-stage-btn" id="btnYNext" ${I>=p?"disabled":""}>Next ▶</button>
              </div>
              <span class="yarp-step-status">Move ${I} / ${p}</span>
            </div>
          </div>

          <div class="yarp-yesterday-you">
            ${k?`Your Daily #${d} (${B[he].label}): <strong>${k.moves} moves</strong> (${k.moves===k.optimal?"★ Optimal!":`+${k.moves-k.optimal} over optimal`}) in <strong>${pe(k.elapsedSec)}</strong>.`:`Optimal for Daily #${d} (${B[he].label}) was <strong>${p} moves</strong>. Step through to learn the bank-shot line!`}
          </div>
        </div>
      </div>
    `}function de(a,p){const u=e.slide(a,p);if(u.moved){if(Te(),Pe=u.puck,_.play("slide"),_.play("bump"),u.solvedNow){w=!0,_.play(u.isPerfect?"perfect":"win"),st(u.newlyEarned);const k=e.getDayCompletions(),o=!!(k.easy&&k.medium&&k.hard),c=e.lockedCompletion?e.lockedCompletion.moves:e.moveLog.length,b=e.lockedCompletion?e.lockedCompletion.elapsedSec:e.freeSolvedSec,T=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0;C("game_completed",{game_id:"yarp",mode:e.mode,tier:e.tier,date_key:s,moves:c,par:e.board.optimalMoves.length,elapsed_sec:b,undos:e.undos,resets:e.resets,hints_used:0,score:T,is_optimal:u.isPerfect,is_triple_sweep:e.mode==="daily"&&o,is_deal_of_the_day:e.mode==="daily"});for(const P of u.newlyEarned)C("achievement_unlocked",{game_id:"yarp",achievement_id:P.id,scope:P.scope,studio_streak:e.getStudioState().currentStreak});if(e.mode==="daily"&&e.signedInUser?.uid){const P=e.tier;E="Posting verified score...",i(),gt({gameId:"yarp",dateKey:s,tier:P,movesLog:e.moveLog.map(q=>({puck:q.puck,dir:q.dir})),elapsedSec:e.lockedCompletion?.elapsedSec??e.elapsedSec,undos:e.undos,resets:e.resets}).then(async q=>{C("score_submitted",{game_id:"yarp",tier:P,rank:q.rank??0,score:q.score??T,already_locked:!!q.alreadyLocked,ok:q.ok}),E=q.ok?q.rank?`Posted to Daily Board · Rank #${q.rank}`:"Posted to Daily Board":`Saved locally (${q.error||"offline"})`,e.tier===P&&(await le(!0),q.ok&&G.length===0&&window.setTimeout(()=>{e.tier===P&&le(!0)},400))})}}i(),window.setTimeout(()=>{Pe=null},180)}}function i(){const a=e.getDayCompletions(),p=e.getStats(),{destMap:u,trailSet:k}=e.getDestinations(),o=e.board.optimalMoves.length,c=e.lockedCompletion?e.lockedCompletion.moves:e.moveLog.length,b=e.lockedCompletion?e.lockedCompletion.elapsedSec:e.solved?e.freeSolvedSec:e.elapsedSec,T=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0,P=e.isDailyGated(),q=e.dailyPendingStart&&!P,Ge=e.isBoardBlocked(),Q=e.solved&&c===o,we=e.mode==="daily"&&e.signedInUser?a.easy?a.medium?a.hard?null:"hard":"medium":"easy":null;vt({user:e.signedInUser?{name:e.signedInUser.name,photoUrl:e.signedInUser.photoUrl,nameIsGenerated:e.signedInUser.nameIsGenerated}:null,authResolved:f,onSignIn:()=>{M=null,e.openDailyTier(),i()},onOpenProfile:()=>F(),onSignOut:async()=>{await ze()}});const Ke=!!(e.signedInUser||!f&&e.mode==="daily"),Re=Ke?Object.values(a).filter(Boolean).length:0;r.innerHTML=`
      <div class="yarp-head">
        <div class="yarp-head-title">
          <div class="ttl-switcher-wrap">
            <button type="button" class="ttl-switcher-trigger" id="btnGameSwitcher" aria-haspopup="menu" aria-expanded="${X?"true":"false"}" title="Switch Three Ten Labs game">
              <img class="yarp-head-icon" src="/img/yarp/icon.svg" alt="Y.A.R.P. icon" width="46" height="46" />
              <div>
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>02 / Daily Puzzle</span>
                <div class="ttl-switcher-title-row"><h1>Y.A.R.P.</h1>${It}</div>
              </div>
            </button>
            ${qt("yarp",X)}
          </div>
          <p class="yarp-subtitle">Goal: land the red ★ puck on the red ★ target. Pucks slide until they hit a wall or another puck—park the other pucks as bumpers.</p>
        </div>
        <div class="yarp-head-tools">
          <button class="y-btn" id="btnOpenTutorial">${Ut()}</button>
          ${e.mode==="free"?'<button class="y-btn" id="btnNewFree">New Board</button>':""}
          <button class="y-btn" id="btnMute" aria-label="${_.isMuted()?"Unmute sound":"Mute sound"}" title="${_.isMuted()?"Sound off":"Sound on"}">${Ot(_.isMuted())}</button>
        </div>
      </div>

      <div class="ttl-mobile-switcher" aria-label="Mode and difficulty">
        <div class="ttl-ms-top">
          <div class="ttl-ms-modes" role="tablist">
            <button type="button" class="ttl-ms-mode ${e.mode==="daily"?"active":""}" data-mode="daily">${e.signedInUser?"":"🔒 "}Daily #${l}</button>
            <button type="button" class="ttl-ms-mode ${e.mode==="free"?"active":""}" data-mode="free">Free Play</button>
          </div>
          <span class="ttl-ms-meta">${e.mode==="daily"?`Sweep ${Re}/3`:`Seed ${e.board.seed}`}</span>
        </div>
        <div class="ttl-ms-tiers">
          ${["easy","medium","hard"].map(m=>{const L=e.mode==="daily"&&Ke?a[m]:null;return`
                <button type="button" class="ttl-ms-tier ${e.tier===m?"active":""} ${L?"done":""}" data-tier="${m}">
                  <span>${B[m].label}</span>
                  ${L?"<span>✓</span>":""}
                </button>
              `}).join("")}
        </div>
      </div>

      <div class="yarp-shell">
        <section class="yarp-stage" aria-label="Y.A.R.P. puzzle board">
          <div class="yarp-goal-strip">
            <span><strong>Goal:</strong> slide</span>
            <span class="yarp-mini-chip c-red" aria-hidden="true">★</span>
            <span>onto</span>
            <span class="yarp-mini-chip c-goal" aria-hidden="true">★</span>
            <span>· Pucks stop at walls or</span>
            <span class="yarp-mini-chip c-blue" aria-hidden="true">●</span>
            <span class="yarp-mini-chip c-green" aria-hidden="true">■</span>
            <span class="yarp-mini-chip c-amber" aria-hidden="true">▲</span>
          </div>

          <div class="yarp-stage-bar">
            <div class="yarp-metrics">
              <div class="yarp-metric">
                <span class="yarp-metric-label">Moves</span>
                <span class="yarp-metric-val">${c}</span>
              </div>
              <div class="yarp-metric">
                <span class="yarp-metric-label">Optimal</span>
                <span class="yarp-metric-val accent">${o}</span>
              </div>
              <div class="yarp-metric">
                <span class="yarp-metric-label">Time</span>
                <span class="ttl-time-row">
                  <span class="yarp-metric-val ${Le?"timer-flash":""}" id="yarpClock">${pe(b)}</span>
                  ${e.canPause()?`<button type="button" class="ttl-pause-mini-btn light" id="btnPauseGame" aria-label="Pause timer" title="Pause game">${xt}</button>`:""}
                </span>
              </div>
            </div>
            <div class="yarp-stage-actions">
              <button class="y-stage-btn" id="btnUndo" ${e.solved||Ge||e.undoStack.length===0?"disabled":""}>↶ Undo</button>
              <button class="y-stage-btn" id="btnReset" ${Ge||e.solved&&e.mode==="daily"||e.moveLog.length===0&&!e.solved?"disabled":""}>↺ Reset</button>
            </div>
          </div>

          <div class="yarp-board-frame ${q||P&&f||e.paused?"is-masked":""}" id="yarpBoard">
            ${Array.from({length:h*h},(m,L)=>{const Z=Math.floor(L/h),me=L%h,ee=e.board.walls[L];return`<div class="${["yarp-cell",(Z+me)%2===1?"alt":"",ee&1?"wt":"",ee&2?"wr":"",ee&4?"wb":"",ee&8?"wl":"",L===e.board.goal?"goal":"",u.has(L)?"dest":"",k.has(L)?"trail":""].filter(Boolean).join(" ")}" ${u.has(L)?`data-dest="${u.get(L)}"`:""}>${L===e.board.goal?`<div class="yarp-goal-beacon">${fe[0]}</div>`:""}</div>`}).join("")}

            <div class="yarp-pucks">
              ${e.positions.map((m,L)=>{const Z=Math.floor(m/h),me=m%h,ee=Xe[L];return`
                    <div
                      class="yarp-puck puck-${L} ${e.selectedPuck===L?"selected":""} ${Pe===L?"bumping":""}"
                      data-puck="${L}"
                      style="left:${me*12.5}%;top:${Z*12.5}%;"
                      role="button"
                      aria-label="Select ${ee.name} puck"
                    >
                      <div class="yarp-puck-disc">${fe[L]}</div>
                    </div>
                  `}).join("")}
            </div>
          </div>

          <div class="yarp-board-foot">
            <div class="yarp-puck-bar">
              ${Xe.map((m,L)=>`
                  <button
                    class="yarp-pick-btn ${e.selectedPuck===m.id?"sel":""}"
                    data-pick="${m.id}"
                    title="${m.name} puck (Key ${m.key})"
                  >${fe[L]}</button>
                `).join("")}
            </div>
            <span class="yarp-hint-text yarp-hint-desktop">Swipe any puck · Click target dot · Keys 1–4 + Arrows</span>
            <span class="yarp-hint-text yarp-hint-touch">Swipe any puck · Tap a dot</span>
          </div>

          ${P&&f?`
            <div class="yarp-gate-overlay">
              <div class="yarp-gate-box">
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>Daily #${l}</span>
                <h2>Sign in for the Daily</h2>
                <p>One ranked attempt per tier. Shares your handle across Yet Another Games.</p>
                ${M?`<p style="color:#c83e2b;font-size:0.8rem;margin:-6px 0 12px;">${M}</p>`:""}
                <div class="yarp-auth-stack">
                  <button class="yarp-auth-btn yarp-auth-apple" id="btnSignInApple" ${g||!f?"disabled":""}>${g?"Signing in...":"Sign in with Apple"}</button>
                  <button class="yarp-auth-btn yarp-auth-google" id="btnSignInGoogle" ${g||!f?"disabled":""}>${g?"Signing in...":"Sign in with Google"}</button>
                  <button class="y-btn" id="btnGoFreeFromGate">Play Free Play</button>
                </div>
              </div>
            </div>
          `:q&&f?`
            <div class="yarp-start-overlay">
              <div class="yarp-start-box">
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>Daily #${l} · ${B[e.tier].label}</span>
                <h2>Optimal: ${o} moves</h2>
                <button class="y-btn y-btn-primary yarp-start-cta" id="btnStartDaily">Start ${B[e.tier].label} Daily</button>
              </div>
            </div>
          `:e.paused&&!e.solved&&!Y?`
            <div class="ttl-pause-overlay">
              <div class="ttl-pause-box">
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>${e.mode==="daily"?`Daily #${l} · ${B[e.tier].label}`:`Free Play · ${B[e.tier].label}`}</span>
                <h2>Paused</h2>
                <p><strong>${pe(b)}</strong></p>
                <button type="button" class="ttl-pause-resume-btn" id="btnResumeGame">${Tt} Resume</button>
              </div>
            </div>
          `:e.solved&&w?`
            <div class="yarp-victory-overlay">
              <div class="yarp-victory-box ${Q?"perfect":""}">
                <span class="tag" style="color:${Q?"#f6c963":"#7dd3fc"};">
                  ${Q?"★ Optimal Solution!":`Solved (+${c-o} over optimal)`}
                </span>
                <div class="yarp-score-big">${T.toLocaleString()} pts</div>
                <div class="yarp-victory-meta">
                  <span>Path ${c}/${o}</span>
                  <span>Time ${pe(b)}</span>
                  <span>${e.undos===0&&e.resets===0?"Clean":[e.undos>0?`${e.undos} undo${e.undos===1?"":"s"}`:"",e.resets>0?`${e.resets} reset${e.resets===1?"":"s"}`:""].filter(Boolean).join(" · ")}</span>
                </div>
                ${E&&e.mode==="daily"?`<div class="yarp-victory-status">${ve(E)}</div>`:""}
                <div class="yarp-victory-actions">
                  ${we?`<button class="y-btn y-btn-cyan" id="btnVictoryNextDaily">Play ${B[we].label} →</button>`:e.mode==="free"?'<button class="y-btn y-btn-cyan" id="btnVictoryNextFree">New Board →</button>':""}
                  <button class="y-dark-btn ttl-inline-share-btn" id="btnVictoryCopy">${je} Share Result</button>
                  ${e.mode==="free"&&!Q?'<button class="y-dark-btn" id="btnVictoryRetry">↺ Retry Same Board</button>':""}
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
                ${e.signedInUser?"":"🔒 "}Daily #${l}
              </button>
              <button class="yarp-mode-tab ${e.mode==="free"?"active":""}" data-mode="free" role="tab">Free Play</button>
            </div>

            <div class="yarp-tier-grid">
              ${["easy","medium","hard"].map(m=>{const L=!!(e.signedInUser||!f&&e.mode==="daily"),Z=e.mode==="daily"&&L?a[m]:null,me=B[m].label,ee=Z?`✓ ${Z.moves}/${Z.optimal}`:`${B[m].minOptimal}–${B[m].maxOptimal} moves`;return`
                    <button class="yarp-tier-btn ${e.tier===m?"active":""} ${Z?"done":""}" data-tier="${m}">
                      <span class="yarp-tier-name">${me}</span>
                      <span class="yarp-tier-sub">${ee}</span>
                    </button>
                  `}).join("")}
            </div>

            <div class="yarp-daily-foot">
              ${e.mode==="daily"?`<span>Sweep: <strong>${e.signedInUser||!f?Object.values(a).filter(Boolean).length:0}/3</strong></span>
                     <span class="mono">Next in <strong id="yarpCountdown">${Fe(Ye())}</strong></span>`:`<span class="mono">Seed: <strong>${e.board.seed}</strong></span>
                     <span>No sign-in required</span>`}
            </div>

            ${e.mode==="daily"?`<div class="yarp-yesterday-link">
                     <span style="font-size:0.8rem;font-weight:600;color:var(--ink);">Yesterday’s Optimal</span>
                     <button class="y-btn" id="btnOpenYesterday" style="padding:5px 10px;font-size:0.78rem;">Replay</button>
                   </div>`:""}
          </div>

          ${e.solved?`
            <div class="yarp-card yarp-result-card ${Q?"perfect":""}">
              <span class="tag" style="color:${Q?"#f6c963":"#7dd3fc"};">
                ${Q?"★ Optimal Solution!":`Solved (+${c-o} over optimal)`}
              </span>
              <div class="yarp-score-big">${T.toLocaleString()} pts</div>
              <div class="yarp-result-meta">
                <span>Moves: ${c}/${o}</span>
                <span>Time: ${pe(b)}</span>
                <span>${e.resets===0?"Clean (0 resets)":`${e.resets} reset${e.resets===1?"":"s"}`}</span>
              </div>
              ${E&&e.mode==="daily"?`<div style="font-size:0.76rem;color:#93c5fd;margin:-4px 0 10px;">${E}</div>`:""}
              <div class="yarp-result-actions">
                <button class="y-btn y-btn-cyan ttl-inline-share-btn" id="btnCopyShare">${je} Share Result</button>
                ${we?`<button class="y-dark-btn" id="btnNextDaily">Play ${B[we].label} →</button>`:e.mode==="free"?`${Q?"":'<button class="y-dark-btn" id="btnRetryFree">↺ Retry Same Board</button>'}
                         <button class="y-dark-btn" id="btnNextFree">New Board →</button>`:""}
              </div>
            </div>
          `:""}

          ${e.mode==="daily"?`
          <div class="yarp-card">
            <div class="yarp-card-head">
              <h3>Daily #${l} · ${B[e.tier].label}</h3>
              <span class="tag">${Nt($,ft())}</span>
            </div>
            <div class="yarp-lb-list">
              ${v?'<p style="margin:4px 0;font-size:0.84rem;color:var(--muted);">Loading standings...</p>':$?G.length===0?`<p style="margin:4px 0;font-size:0.84rem;color:var(--muted);">No finishes on today's ${B[e.tier].label} board yet—be the first!</p>`:G.map(m=>`
                          <div class="yarp-lb-row ${m.isCurrentUser?"me":""}">
                            <div class="yarp-lb-rank ${m.rank<=3?`r${m.rank}`:""}">${m.rank}</div>
                            <div class="yarp-lb-player">
                              ${m.avatar?`<img class="yarp-lb-avatar" src="${m.avatar}" alt="" width="24" height="24" referrerpolicy="no-referrer" />`:""}
                              <div>
                                <div class="yarp-lb-name-line">
                                  <span>${ve(m.displayName)}</span>
                                  ${m.isCreator?'<span class="yarp-creator-pill">Creator</span>':""}
                                </div>
                                <div class="yarp-lb-detail">${m.detail}</div>
                              </div>
                            </div>
                            <div class="yarp-lb-score">${m.score.toLocaleString()}</div>
                          </div>
                        `).join(""):'<p style="margin:4px 0;font-size:0.82rem;color:var(--muted);">Leaderboard activates once <code>puzzleLeaderboards</code> rules &amp; <code>functions:puzzles</code> are deployed.</p>'}
            </div>
          </div>`:`
          <div class="yarp-card ttl-free-hook">
            <div class="yarp-card-head" style="margin-bottom:2px;">
              <h3>Free Play</h3>
              <span class="tag">Seed ${e.board.seed}</span>
            </div>
            <p>Unranked practice. Daily #${l} (${Re}/3 done) posts to the global board.</p>
            <div class="ttl-free-hook-actions">
              <button class="y-btn y-btn-primary" data-mode="daily">Play Daily #${l} →</button>
              <button class="y-btn" id="btnShareLink">Copy Challenge Link</button>
            </div>
          </div>`}

          <div class="yarp-card">
            <div class="yarp-card-head">
              <h3>Your Daily Stats</h3>
              <button class="y-btn" id="btnOpenCabinet" style="padding:4px 9px;font-size:0.74rem;">
                Badges ${ce.filter(m=>!!e.getStudioState().earnedIds[m.id]).length}/${ce.length}
              </button>
            </div>
            <div class="yarp-stats-grid">
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${p.currentStreak}</div><div class="yarp-stat-lbl">Streak</div></div>
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${p.totalSolved}</div><div class="yarp-stat-lbl">Solved</div></div>
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${p.perfectSolves}</div><div class="yarp-stat-lbl">Optimal</div></div>
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${p.tripleSweeps}</div><div class="yarp-stat-lbl">Sweeps</div></div>
            </div>
            <div class="yarp-token-strip" id="tokenStrip" title="Click to view all achievements">
              ${ce.slice(0,6).map(m=>{const L=!!e.getStudioState().earnedIds[m.id];return`<span class="yarp-mini-token" title="${m.name}: ${L?m.flavor:m.criteria}">${_e(m,L,38)}</span>`}).join("")}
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
      ${lt()}
      ${it()}
      ${at()}
      ${Gt({gameId:"yarp",open:J,step:ie})}
      ${Kt({open:D,scope:N,input:D?Ae():null,summary:D?Je(s,l):null,copied:x,savedImage:te})}
      ${Rt(Y)}
      ${rt()}
    `,dt()}function dt(){r.querySelectorAll("[data-puck]").forEach(o=>{const c=Number(o.dataset.puck);o.addEventListener("pointerdown",b=>{b.stopPropagation(),!(e.solved||e.isBoardBlocked())&&(be=c,qe=b.clientX,Ue=b.clientY,e.selectPuck(c)&&(_.play("select"),i()))})}),r.querySelectorAll("[data-pick]").forEach(o=>{o.addEventListener("click",()=>{e.selectPuck(Number(o.dataset.pick))&&(_.play("select"),i())})}),r.querySelectorAll("[data-dest]").forEach(o=>{o.addEventListener("click",()=>{de(e.selectedPuck,Number(o.dataset.dest))})}),r.querySelector("#btnPauseGame")?.addEventListener("click",()=>{e.pause()&&i()}),r.querySelector("#btnResumeGame")?.addEventListener("click",()=>{e.resume()&&i()}),r.querySelector("#btnUndo")?.addEventListener("click",()=>{e.undo()&&(_.play("undo"),i())}),r.querySelector("#btnReset")?.addEventListener("click",()=>{const o=e.moveLog.length,c=e.elapsedSec;e.resetSameBoard()&&(C("game_restarted",{game_id:"yarp",mode:e.mode,tier:e.tier,moves_before_reset:o,elapsed_sec:c}),_.play("undo"),i())}),r.querySelector("#btnGameSwitcher")?.addEventListener("click",o=>{o.stopPropagation(),X=!X,i()}),r.querySelectorAll(".ttl-switcher-menu a").forEach(o=>{o.addEventListener("click",()=>{C("game_switched",{from_game:"yarp",to_game:o.getAttribute("href")||"unknown",source:"switcher"})})}),r.querySelector("#btnMute")?.addEventListener("click",()=>{_.toggleMute(),i()}),r.querySelector("#btnStartDaily")?.addEventListener("click",()=>{Oe()}),r.querySelector("#btnQuickSignIn")?.addEventListener("click",()=>{M=null,e.openDailyTier(),i()}),r.querySelector("#btnSignInApple")?.addEventListener("click",async()=>{C("dotd_cta_tapped",{game_id:"yarp",provider:"apple"}),g=!0,M=null,i();try{await bt(),C("sign_in_completed",{game_id:"yarp",provider:"apple"})}catch(o){const c=o instanceof Error?o.message:"Apple sign-in failed.";C("sign_in_failed",{game_id:"yarp",provider:"apple",error_code:c}),M=c}finally{g=!1,i()}}),r.querySelector("#btnSignInGoogle")?.addEventListener("click",async()=>{C("dotd_cta_tapped",{game_id:"yarp",provider:"google"}),g=!0,M=null,i();try{await St(),C("sign_in_completed",{game_id:"yarp",provider:"google"})}catch(o){const c=o instanceof Error?o.message:"Google sign-in failed.";C("sign_in_failed",{game_id:"yarp",provider:"google",error_code:c}),M=c}finally{g=!1,i()}}),r.querySelector("#btnOpenProfile")?.addEventListener("click",()=>{F()}),r.querySelector("#btnCloseProfile")?.addEventListener("click",()=>{O=!1,i()}),r.querySelector("#btnCancelProfile")?.addEventListener("click",()=>{O=!1,i()}),r.querySelector("#profileBackdrop")?.addEventListener("click",o=>{o.target.id==="profileBackdrop"&&(O=!1,i())}),r.querySelector("#inputProfileName")?.addEventListener("input",o=>{z=o.target.value,K=null;const c=r.querySelector(".yarp-profile-preview-name");c&&(c.textContent=z.trim()||S?.name||"")}),r.querySelector("#btnRandomHandle")?.addEventListener("click",()=>{z=kt(),K=null,i()}),r.querySelectorAll("[data-avatar-style]").forEach(o=>{o.addEventListener("click",()=>{W=o.dataset.avatarStyle,i()})}),r.querySelector("#btnSaveProfile")?.addEventListener("click",async()=>{if(!S||V)return;const o=Pt(z);if(!o.ok){K=o.error,i();return}V=!0,K=null,i();try{const c=H[W]||await Ve(S.uid,W),b=S.name,T=S.photoUrl,P=await Lt(S,{name:o.value,photoUrl:c});C("profile_updated",{game_id:"yarp",changed_name:P.name!==b,changed_avatar:P.photoUrl!==T}),S=P,e.setSignedInUser({uid:P.uid,email:P.email,name:P.name,photoUrl:P.photoUrl,nameIsGenerated:P.nameIsGenerated,photoIsGenerated:P.photoIsGenerated,provider:P.provider}),O=!1,i()}catch(c){K=c instanceof Error?c.message:"Unable to save profile."}finally{V=!1,i()}}),r.querySelector("#btnSignOut")?.addEventListener("click",async()=>{await ze()}),r.querySelector("#btnGoFreeFromGate")?.addEventListener("click",()=>{e.setMode("free"),i()}),r.querySelector("#btnOpenTutorial")?.addEventListener("click",()=>{ie=0,J=!0,C("tutorial_opened",{game_id:"yarp",step_reached:1}),i()}),r.querySelector("#btnCloseTutorial")?.addEventListener("click",()=>{J=!1,i()}),r.querySelector("#btnTutDone")?.addEventListener("click",()=>{J=!1,C("tutorial_completed",{game_id:"yarp",step_reached:3}),i()}),r.querySelector("#btnTutPrev")?.addEventListener("click",()=>{ie=Math.max(0,ie-1),i()}),r.querySelector("#btnTutNext")?.addEventListener("click",()=>{ie=Math.min(2,ie+1),i()}),r.querySelectorAll("[data-tut-step]").forEach(o=>{o.addEventListener("click",()=>{ie=Number(o.dataset.tutStep),i()})}),r.querySelector("#tutorialBackdrop")?.addEventListener("click",o=>{o.target.id==="tutorialBackdrop"&&(J=!1,i())}),r.querySelector("#btnConfirmKeepPlaying")?.addEventListener("click",Ee),r.querySelector("#switchConfirmBackdrop")?.addEventListener("click",o=>{o.target.id==="switchConfirmBackdrop"&&Ee()}),r.querySelector("#btnConfirmProceed")?.addEventListener("click",()=>{const o=Y?.onConfirm;Y=null,o?.()}),r.querySelectorAll("[data-mode]").forEach(o=>{o.addEventListener("click",()=>{const c=e.mode,b=o.dataset.mode;if(b===c)return;const T=b==="daily"?`Daily #${l}`:"Free Play";Ce(T,`Switch to ${T}`,()=>{b==="daily"?e.setMode("daily")&&(C("mode_changed",{game_id:"yarp",from_mode:c,to_mode:"daily",tier:e.tier}),e.isDailyGated()&&!ge&&(ge=!0,C("dotd_cta_shown",{game_id:"yarp",tier:e.tier})),E=null,w=!1,window.history.replaceState({},"","/yarp/"),i(),le(!0)):e.setMode("free")&&(C("mode_changed",{game_id:"yarp",from_mode:c,to_mode:"free",tier:e.tier}),w=!1,i())})})}),r.querySelectorAll("[data-tier]").forEach(o=>{o.addEventListener("click",()=>{const c=e.tier,b=o.dataset.tier;if(b===c)return;const T=B[b].label;Ce(T,`Switch to ${T}`,()=>{e.setTier(b)&&(C("tier_changed",{game_id:"yarp",mode:e.mode,from_tier:c,to_tier:b}),E=null,w=!1,i(),le(!0))})})});const a=()=>{Ce("a new board","Deal New Board",()=>{const c=e.solved,b=e.moveLog.length;w=!1,e.dealNewFreeBoard(),C("game_new_free_deal",{game_id:"yarp",tier:e.tier,prev_solved:c,prev_moves:b}),i()})};r.querySelector("#btnNewFree")?.addEventListener("click",a),r.querySelector("#btnNextFree")?.addEventListener("click",a),r.querySelector("#btnVictoryNextFree")?.addEventListener("click",a),r.querySelector("#btnShareLink")?.addEventListener("click",o=>{const c=`${window.location.origin}/yarp/?seed=${encodeURIComponent(e.board.seed)}&tier=${e.tier}`;navigator.clipboard?.writeText(c),o.currentTarget.textContent="✓ Link Copied"});const p=()=>{e.solved&&(N="puzzle",x=!1,te=!1,D=!0,i())};if(r.querySelector("#btnCopyShare")?.addEventListener("click",p),r.querySelector("#btnVictoryCopy")?.addEventListener("click",p),D){const o=Ae(),c=Je(s,l);Yt({root:r,open:D,scope:N,input:o,summary:c,onClose:()=>{D=!1,i()},onScopeChange:b=>{N=b,x=!1,te=!1,i()},onCopied:()=>{x=!0,i(),window.setTimeout(()=>{D&&(x=!1,i())},1800)},onSavedImage:()=>{te=!0,i(),window.setTimeout(()=>{D&&(te=!1,i())},1800)},onTrackShare:()=>{const b=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0;C("share_game",{game_id:"yarp",mode:e.mode,tier:e.tier,score:b})}})}const u=()=>{w=!1,E=null,e.openDailyTier(),i(),le(!0)};r.querySelector("#btnNextDaily")?.addEventListener("click",u),r.querySelector("#btnVictoryNextDaily")?.addEventListener("click",u);const k=()=>{e.resetSameBoard()&&(w=!1,_.play("undo"),i())};r.querySelector("#btnRetryFree")?.addEventListener("click",k),r.querySelector("#btnVictoryRetry")?.addEventListener("click",k),r.querySelector("#btnDismissVictory")?.addEventListener("click",()=>{w=!1,i()}),r.querySelector("#btnOpenYesterday")?.addEventListener("click",()=>{se=!0,Ne(e.tier),C("yesterday_solution_opened",{game_id:"yarp",tier:e.tier}),i()}),r.querySelector("#btnCloseYesterday")?.addEventListener("click",()=>{oe(),se=!1,i()}),r.querySelector("#yesterdayBackdrop")?.addEventListener("click",o=>{o.target.id==="yesterdayBackdrop"&&(oe(),se=!1,i())}),r.querySelectorAll("[data-ytier]").forEach(o=>{o.addEventListener("click",()=>{Ne(o.dataset.ytier),i()})}),r.querySelector("#btnYPrev")?.addEventListener("click",()=>{oe(),I>0&&(I-=1,_.play("undo"),i())}),r.querySelector("#btnYNext")?.addEventListener("click",()=>{oe(),A&&I<A.optimalMoves.length&&(I+=1,_.play("bump"),i())}),r.querySelector("#btnYPlay")?.addEventListener("click",nt),r.querySelector("#btnOpenCabinet")?.addEventListener("click",()=>{j=!0,i()}),r.querySelector("#tokenStrip")?.addEventListener("click",()=>{j=!0,i()}),r.querySelector("#btnCloseCabinet")?.addEventListener("click",()=>{j=!1,i()}),r.querySelector("#cabinetBackdrop")?.addEventListener("click",o=>{o.target.id==="cabinetBackdrop"&&(j=!1,i())})}window.addEventListener("click",a=>{X&&!a.target?.closest(".ttl-switcher-wrap")&&(X=!1,i())}),window.addEventListener("pointerup",a=>{if(be===null)return;const p=a.clientX-qe,u=a.clientY-Ue,k=be;if(be=null,Math.hypot(p,u)<20)return;const o=Math.abs(p)>Math.abs(u)?p>0?1:3:u>0?2:0;de(k,o)}),window.addEventListener("keydown",a=>{if(a.target?.tagName==="INPUT"){a.key==="Escape"&&O&&(O=!1,i());return}if(X){a.key==="Escape"&&(X=!1,i());return}if(J){a.key==="Escape"&&(J=!1,i());return}if(O){a.key==="Escape"&&(O=!1,i());return}if(j){a.key==="Escape"&&(j=!1,i());return}if(se){a.key==="Escape"&&(oe(),se=!1,i());return}if(D){a.key==="Escape"&&(D=!1,i());return}if(Y){a.key==="Escape"&&Ee();return}if(e.paused&&!e.solved){(a.key==="Enter"||a.key===" "||a.key==="Escape")&&(a.preventDefault(),e.resume()&&i());return}if(e.dailyPendingStart&&!e.isDailyGated()&&f){(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),Oe());return}if(e.isBoardBlocked())return;if(["1","2","3","4"].includes(a.key)){e.selectPuck(Number(a.key)-1)&&(_.play("select"),i());return}const p=a.key.toLowerCase();a.key==="ArrowUp"||p==="w"?(a.preventDefault(),de(e.selectedPuck,0)):a.key==="ArrowRight"||p==="d"?(a.preventDefault(),de(e.selectedPuck,1)):a.key==="ArrowDown"||p==="s"?(a.preventDefault(),de(e.selectedPuck,2)):a.key==="ArrowLeft"||p==="a"?(a.preventDefault(),de(e.selectedPuck,3)):p==="z"?e.undo()&&(_.play("undo"),i()):p==="r"&&e.resetSameBoard()&&(_.play("undo"),i())}),window.setInterval(()=>{const a=e.tickElapsed(),p=document.getElementById("yarpClock");p&&!e.solved&&!e.isBoardBlocked()&&(p.textContent=pe(a));const u=document.getElementById("yarpCountdown");u&&(u.textContent=Fe(Ye()))},500),Dt({shouldPause:()=>e.canPause()&&!Y&&!J&&!O&&!j&&!se&&!g,onPause:()=>{e.pause()&&i()}}),At({mountedDateKey:s,isMidAttempt:()=>!e.solved&&!e.isBoardBlocked()&&e.moveLog.length>0}),i()}const et=document.getElementById("yarp-root");et&&jt(et);
