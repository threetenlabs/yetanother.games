import{w as mt}from"./stageScrollLock.DaSNUj-X.js";import{S as vt,D as ft,A as he,r as Ie}from"./dailyStore.MboajcIZ.js";import{a as gt,g as bt,b as St,s as kt,f as ye,x as We,y as He,c as $t,h as l,e as o,o as W,r as wt,t as E,A as _t,m as Mt,n as Pt,z as Lt,u as Ve,B as Et,q as Ct,C as At,G as je,D as Je,l as Xe,j as Qe,E as Bt,F as Ze,H as Dt,I as It}from"./i18n.CQabuhGa.js";import{m as xt,h as Tt,r as qt,p as T,w as Ot,a as Ut,C as Nt,P as Ft,b as Gt,S as et,c as Kt,d as Rt,e as zt,f as Yt,g as Wt,i as Ht,j as Vt,k as jt,l as Jt,n as tt,o as Xt}from"./rng.D4QsBINW.js";import{r as Qt}from"./headerAuth.DG3O0Lhg.js";const m=8,me=[{index:0,name:"Up",dr:-1,dc:0,wallBit:1,oppBit:4},{index:1,name:"Right",dr:0,dc:1,wallBit:2,oppBit:8},{index:2,name:"Down",dr:1,dc:0,wallBit:4,oppBit:1},{index:3,name:"Left",dr:0,dc:-1,wallBit:8,oppBit:2}],re={easy:{label:"Easy",minOptimal:4,maxOptimal:5,multiplier:1,timeDecay:90},medium:{label:"Medium",minOptimal:6,maxOptimal:7,multiplier:1.5,timeDecay:160},hard:{label:"Hard",minOptimal:8,maxOptimal:11,multiplier:2,timeDecay:260}},st=[{id:0,name:"Target",symbol:"★",key:"1",color:"#f43f5e"},{id:1,name:"Cyan",symbol:"2",key:"2",color:"#38bdf8"},{id:2,name:"Emerald",symbol:"3",key:"3",color:"#10b981"},{id:3,name:"Amber",symbol:"4",key:"4",color:"#f59e0b"}];function ce(i){return`YARP-${i}`}function Pe(i,t,a,d){const c=me[d];let p=t[a],v=Math.floor(p/m),e=p%m;for(;!(i[p]&c.wallBit);){const S=v+c.dr,k=e+c.dc;if(S<0||S>=m||k<0||k>=m)break;const P=S*m+k;if(t[0]===P||t[1]===P||t[2]===P||t[3]===P)break;v=S,e=k,p=P}return p}function Zt(i,t,a,d=11){if(t[0]===a)return[];const c=(U,D,w,q)=>U<<18|D<<12|w<<6|q,p=c(t[0],t[1],t[2],t[3]),v=new Set([p]),e=[p],S=[-1],k=[-1],P=[-1],$=[-1],G=[-1],R=[0];let g=0;const M=[0,0,0,0];for(;g<e.length;){const U=e[g],D=R[g];if(D>=d){g++;continue}M[0]=U>>>18&63,M[1]=U>>>12&63,M[2]=U>>>6&63,M[3]=U&63;for(let w=0;w<4;w++){const q=M[w];for(let F=0;F<4;F++){const O=Pe(i,M,w,F);if(O===q)continue;const ne=w===0?O:M[0],N=w===1?O:M[1],H=w===2?O:M[2],j=w===3?O:M[3],J=c(ne,N,H,j);if(v.has(J))continue;v.add(J);const X=e.length;if(e.push(J),S.push(g),k.push(w),P.push(F),$.push(q),G.push(O),R.push(D+1),w===0&&O===a){const K=[];let z=X;for(;z>0;)K.push({puck:k[z],dir:P[z],from:$[z],to:G[z]}),z=S[z];return K.reverse(),K}if(v.size>55e3)return null}}g++}return null}function Le(i,t){const a=re[t];for(let d=0;d<120;d++){const c=xt(Tt(`${i}::yarp-v1::${t}::${d}`)),p=new Uint8Array(m*m),v=(g,M,U,D,w,q)=>{p[g*m+M]|=U;const F=g+w,O=M+q;F>=0&&F<m&&O>=0&&O<m&&(p[F*m+O]|=D)};for(let g=0;g<m;g++)p[g]|=1,p[(m-1)*m+g]|=4,p[g*m]|=8,p[g*m+(m-1)]|=2;const e=new Set;let S=0;for(;e.size<7&&S<60;){S++;const g=1+Math.floor(c()*(m-2)),M=1+Math.floor(c()*(m-2)),U=g*m+M;if(e.has(U))continue;e.add(U);const D=c()<.5?me[0]:me[2],w=c()<.5?me[1]:me[3];v(g,M,D.wallBit,D.oppBit,D.dr,D.dc),v(g,M,w.wallBit,w.oppBit,w.dr,w.dc)}for(let g=0;g<4;g++){const M=1+Math.floor(c()*(m-3));g===0?v(0,M,2,8,0,1):g===1?v(m-1,M,2,8,0,1):g===2?v(M,0,4,1,1,0):v(M,m-1,4,1,1,0)}const k=Array.from(e),P=k[Math.floor(c()*k.length)],$=[];for(;$.length<4;){const g=Math.floor(c()*(m*m));g===P||$.includes(g)||$.push(g)}const G=[$[0],$[1],$[2],$[3]],R=Zt(p,G,P,a.maxOptimal);if(R&&R.length>=a.minOptimal&&R.length<=a.maxOptimal){const g=new Set(R.map(M=>M.puck)).size;if(t==="easy"||g>=2)return{seed:i,tier:t,size:m,walls:p,startPositions:G,goal:P,optimalMoves:R}}}return Le(`${i}-fb`,"easy")}function es(i){const t=re[i.tier],a=Math.max(0,i.moves-i.optimal),d=4e3,c=Math.round(5e3*Math.exp(-a*.32)),p=Math.round(3e3*Math.exp(-Math.max(0,i.elapsedSec)/t.timeDecay)),v=Math.max(0,i.undos??0),e=Math.min(1400,Math.max(0,i.resets)*150+v*100),S=Math.max(1e3,d+c+p-e),k=Math.round(S*t.multiplier);return{baseScore:d,moveBonus:c,timeBonus:p,resetPenalty:e,tierMultiplier:t.multiplier,total:k,overOptimal:a,isPerfect:a===0}}const at="ttl_yarp_free_session_v1",xe="ttl_signed_in_hint_v1",ts="ttl_yarp_daily_wip_v1_",it="ttl_yarp_active_daily_tier_v1";function Te(i){return i==="medium"||i==="hard"?i:"easy"}class ss{constructor(t){this.signedInUser=null,this.selectedPuck=0,this.moveLog=[],this.totalMoves=0,this.undoStack=[],this.undos=0,this.resets=0,this.freeAttempts=0,this.solved=!1,this.paused=!1,this.dailyPendingStart=!1,this.lockedCompletion=null,this.freeSolvedScore=null,this.freeSolvedSec=0,this.accumulatedMs=0,this.elapsedSec=0,this.dateKey=t.dateKey,this.store=t.store,this.local="localStorage"in t?t.localStorage??null:typeof localStorage<"u"?localStorage:null,this.session="sessionStorage"in t?t.sessionStorage??null:typeof sessionStorage<"u"?sessionStorage:null,this.now=t.now??(()=>Date.now()),this.studio=t.studio??new vt({storage:this.local,now:this.now}),this.seedFactory=t.seedFactory??(()=>qt("YARP"));const a=t.sharedSeed||null,d=a?null:this.loadSavedFreeSession(),c=this.readSessionHint();this.mode=a?"free":c?"daily":"free",this.tier=a?Te(t.sharedTier):this.mode==="daily"?this.pickInitialDailyTier():d?.tier??"easy";const p=this.mode==="daily"?ce(this.dateKey):a??d?.seed??this.seedFactory();this.board=Le(p,this.tier),this.positions=[...this.board.startPositions],this.startMs=this.now(),this.loadBoard(p)}isDailyGated(){return this.mode==="daily"&&!this.signedInUser}isBoardBlocked(){return this.isDailyGated()||this.dailyPendingStart||this.paused}canShowFreeOptimal(){return this.mode==="free"&&this.freeAttempts>=3}canPause(){return this.solved||this.isDailyGated()||this.dailyPendingStart||this.paused?!1:this.mode==="daily"?this.startMs>0:this.moveLog.length>0}hasInProgressAttempt(){return this.solved||this.isDailyGated()||this.dailyPendingStart?!1:this.mode==="daily"?this.startMs>0||this.accumulatedMs>0||this.moveLog.length>0:this.moveLog.length>0}pause(){return this.canPause()?(this.startMs>0&&(this.accumulatedMs+=Math.max(0,this.now()-this.startMs),this.startMs=0),this.paused=!0,this.elapsedSec=Math.max(0,Math.floor(this.accumulatedMs/1e3)),this.persistCurrentProgress(),!0):!1}resume(){return!this.paused||this.solved||this.isDailyGated()||this.dailyPendingStart?!1:(this.paused=!1,this.startMs=this.now(),this.persistCurrentProgress(),!0)}getActiveElapsedMs(){return this.startMs>0&&!this.paused&&!this.solved?this.accumulatedMs+Math.max(0,this.now()-this.startMs):this.accumulatedMs}startDailyAttempt(){if(this.mode!=="daily"||!this.signedInUser||this.solved||!this.dailyPendingStart)return!1;const t=this.store.getOrStartWip(this.dateKey,this.tier);return this.dailyPendingStart=!1,this.paused=!1,this.accumulatedMs=0,this.startMs=t.startedAtMs,this.resets=t.resets,this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3)),this.saveActiveDailyTier(this.tier),this.persistCurrentProgress(),!0}pickInitialDailyTier(){const t=this.store.getDayCompletions(this.dateKey),a=this.readActiveDailyTier();if(a&&!t[a])return a;for(const d of["easy","medium","hard"])if(!t[d]&&this.store.getWip(this.dateKey,d))return d;return t.easy?t.medium?"hard":"medium":"easy"}getDayCompletions(){return this.store.getDayCompletions(this.dateKey)}getStats(){return this.store.getStats()}getStudioState(){return this.studio.getState()}readSessionHint(){if(!this.local)return!1;try{return this.local.getItem(xe)==="1"}catch{return!1}}writeSessionHint(t){if(this.local)try{t?this.local.setItem(xe,"1"):this.local.removeItem(xe)}catch{}}readActiveDailyTier(){if(!this.session)return null;try{const t=this.session.getItem(it);if(!t)return null;const a=JSON.parse(t);if(a.dateKey===this.dateKey&&a.tier)return Te(a.tier)}catch{}return null}saveActiveDailyTier(t){if(this.session)try{this.session.setItem(it,JSON.stringify({dateKey:this.dateKey,tier:t}))}catch{}}dailyWipKey(t=this.tier){return`${ts}${this.dateKey}_${t}`}loadDailyWipProgress(t=this.tier){if(!this.local)return null;try{const a=this.local.getItem(this.dailyWipKey(t));if(!a)return null;const d=JSON.parse(a);if(d.seed&&Array.isArray(d.moveLog))return{seed:d.seed,tier:t,moveLog:d.moveLog,selectedPuck:typeof d.selectedPuck=="number"?d.selectedPuck:0,undos:typeof d.undos=="number"?d.undos:0,totalMoves:typeof d.totalMoves=="number"?d.totalMoves:void 0,resets:typeof d.resets=="number"?d.resets:0,accumulatedMs:typeof d.accumulatedMs=="number"?d.accumulatedMs:void 0,runningSinceMs:typeof d.runningSinceMs=="number"?d.runningSinceMs:void 0}}catch{}return null}clearDailyWipProgress(t=this.tier){if(this.local)try{this.local.removeItem(this.dailyWipKey(t))}catch{}}persistCurrentProgress(){if(this.mode==="daily"){if(!this.local||this.solved||this.dailyPendingStart||this.isDailyGated())return;try{const t={seed:this.board.seed,tier:this.tier,moveLog:this.moveLog.map(a=>({puck:a.puck,dir:a.dir})),selectedPuck:this.selectedPuck,undos:this.undos,totalMoves:this.totalMoves,resets:this.resets,accumulatedMs:this.accumulatedMs,runningSinceMs:this.paused?0:this.startMs};this.local.setItem(this.dailyWipKey(this.tier),JSON.stringify(t))}catch{}}else this.saveFreeSession(this.board.seed,this.tier)}replaySavedMoves(t){const a=[...this.board.startPositions],d=[],c=[];let p=0;for(const v of t.moveLog){if(v.puck<0||v.puck>3||v.dir<0||v.dir>3)break;const e=a[v.puck],S=Pe(this.board.walls,a,v.puck,v.dir);if(S===e)break;c.push({positions:[...a],moveLog:d.slice(),selectedPuck:p}),a[v.puck]=S,p=v.puck,d.push({puck:v.puck,dir:v.dir,from:e,to:S})}this.positions=a,this.moveLog=d,this.undoStack=c,this.undos=t.undos??0,this.totalMoves=typeof t.totalMoves=="number"?Math.max(d.length,t.totalMoves):d.length+this.undos,this.selectedPuck=t.selectedPuck>=0&&t.selectedPuck<=3?t.selectedPuck:p}loadSavedFreeSession(){if(!this.session)return null;try{const t=this.session.getItem(at);if(!t)return null;const a=JSON.parse(t);if(a.seed)return{seed:a.seed,tier:Te(a.tier),moveLog:Array.isArray(a.moveLog)?a.moveLog:[],selectedPuck:typeof a.selectedPuck=="number"?a.selectedPuck:0,undos:typeof a.undos=="number"?a.undos:0,totalMoves:typeof a.totalMoves=="number"?a.totalMoves:void 0,resets:typeof a.resets=="number"?a.resets:0,freeAttempts:typeof a.freeAttempts=="number"?a.freeAttempts:0,startedAtMs:typeof a.startedAtMs=="number"?a.startedAtMs:0,accumulatedMs:typeof a.accumulatedMs=="number"?a.accumulatedMs:void 0,runningSinceMs:typeof a.runningSinceMs=="number"?a.runningSinceMs:void 0}}catch{}return null}saveFreeSession(t,a){if(this.session)try{const d={seed:t,tier:a,moveLog:this.moveLog.map(c=>({puck:c.puck,dir:c.dir})),selectedPuck:this.selectedPuck,undos:this.undos,totalMoves:this.totalMoves,resets:this.resets,freeAttempts:this.freeAttempts,startedAtMs:this.startMs,accumulatedMs:this.accumulatedMs,runningSinceMs:this.paused?0:this.startMs};this.session.setItem(at,JSON.stringify(d))}catch{}}loadBoard(t){if(this.board=Le(t,this.tier),this.positions=[...this.board.startPositions],this.selectedPuck=0,this.moveLog=[],this.totalMoves=0,this.undoStack=[],this.undos=0,this.freeAttempts=0,this.paused=!1,this.accumulatedMs=0,this.freeSolvedScore=null,this.freeSolvedSec=0,this.mode==="daily")if(!!!(this.signedInUser||this.readSessionHint()))this.lockedCompletion=null,this.solved=!1,this.dailyPendingStart=!1,this.elapsedSec=0,this.resets=0;else{const d=this.store.getCompletion(this.dateKey,this.tier);if(d)if(this.lockedCompletion=d,this.solved=!0,this.dailyPendingStart=!1,this.elapsedSec=d.elapsedSec,this.resets=d.resets,d.finalPositions&&d.finalPositions.length===4)this.positions=[...d.finalPositions];else{const c=[...this.board.startPositions];c[0]=this.board.goal,this.positions=c}else if(this.signedInUser){this.lockedCompletion=null,this.solved=!1;const c=this.store.getWip(this.dateKey,this.tier);if(c){this.dailyPendingStart=!1,this.resets=c.resets;const p=this.loadDailyWipProgress(this.tier);p&&p.seed===this.board.seed&&typeof p.accumulatedMs=="number"?(this.accumulatedMs=p.accumulatedMs,p.runningSinceMs&&p.runningSinceMs>0?(this.startMs=p.runningSinceMs,this.paused=!1):(this.startMs=0,this.paused=!0)):(this.accumulatedMs=0,this.startMs=c.startedAtMs),this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3)),p&&p.seed===this.board.seed&&p.moveLog.length>0&&this.replaySavedMoves(p)}else this.dailyPendingStart=!0,this.startMs=this.now(),this.resets=0,this.elapsedSec=0}else{this.lockedCompletion=null,this.solved=!1;const c=this.store.getWip(this.dateKey,this.tier);if(this.dailyPendingStart=!c,c){this.startMs=c.startedAtMs,this.resets=c.resets,this.elapsedSec=Math.max(0,Math.floor((this.now()-this.startMs)/1e3));const p=this.loadDailyWipProgress(this.tier);p&&p.seed===this.board.seed&&p.moveLog.length>0&&this.replaySavedMoves(p)}else this.elapsedSec=0,this.resets=0}}else{this.lockedCompletion=null,this.solved=!1,this.dailyPendingStart=!1,this.resets=0,this.startMs=this.now(),this.elapsedSec=0;const a=this.loadSavedFreeSession();a&&a.seed===this.board.seed&&a.tier===this.tier&&(this.freeAttempts=a.freeAttempts??0,a.moveLog.length>0&&(this.replaySavedMoves(a),this.resets=a.resets,a.startedAtMs&&a.startedAtMs>0&&(this.startMs=a.startedAtMs,this.elapsedSec=Math.max(0,Math.floor((this.now()-this.startMs)/1e3))))),this.saveFreeSession(this.board.seed,this.tier)}}setSignedInUser(t){const a=this.signedInUser?.uid??this.signedInUser?.name??null,d=t?.uid??t?.name??null;this.signedInUser=t,this.writeSessionHint(!!t),a!==d&&this.mode==="daily"&&this.loadBoard(ce(this.dateKey))}hydrateCloudCompletions(t){let a=!1;for(const d of["easy","medium","hard"]){const c=t[d];c&&!this.store.getCompletion(this.dateKey,d)&&(this.store.saveCompletion(c),a=!0)}a&&this.mode==="daily"&&this.loadBoard(ce(this.dateKey))}signInPreview(t,a="Helf"){this.setSignedInUser({uid:`test_${a}`,name:a,provider:t})}signOutPreview(){this.setSignedInUser(null)}setMode(t){if(t===this.mode)return!1;if(this.mode==="daily"&&this.hasInProgressAttempt()&&!this.paused&&this.pause(),this.mode=t,t==="daily")this.tier=this.pickInitialDailyTier(),this.loadBoard(ce(this.dateKey));else{const a=this.loadSavedFreeSession();a?(this.tier=a.tier??this.tier,this.loadBoard(a.seed)):this.loadBoard(this.seedFactory())}return!0}setTier(t){if(t===this.tier)return!1;this.mode==="daily"&&this.hasInProgressAttempt()&&!this.paused&&this.pause(),this.tier=t,this.mode==="daily"&&this.saveActiveDailyTier(t);const a=this.mode==="daily"?ce(this.dateKey):this.seedFactory();return this.loadBoard(a),!0}dealNewFreeBoard(t){this.mode="free",this.loadBoard(t??this.seedFactory())}openDailyTier(t){this.mode="daily",this.tier=t??this.pickInitialDailyTier(),this.saveActiveDailyTier(this.tier),this.loadBoard(ce(this.dateKey))}selectPuck(t){return this.isBoardBlocked()||t<0||t>3||this.selectedPuck===t?!1:(this.selectedPuck=t,!0)}slide(t,a){if(this.solved||this.isBoardBlocked())return{moved:!1,solvedNow:!1,isPerfect:!1,puck:t,newlyEarned:[]};const d=this.positions[t],c=Pe(this.board.walls,this.positions,t,a);if(c===d)return{moved:!1,solvedNow:!1,isPerfect:!1,puck:t,newlyEarned:[]};if(this.undoStack.push({positions:[...this.positions],moveLog:this.moveLog.slice(),selectedPuck:this.selectedPuck}),this.positions[t]=c,this.selectedPuck=t,this.moveLog.push({puck:t,dir:a,from:d,to:c}),this.totalMoves+=1,this.positions[0]===this.board.goal){this.solved=!0;const p=this.accumulatedMs+(this.startMs>0?Math.max(0,this.now()-this.startMs):0);this.accumulatedMs=p,this.elapsedSec=Math.max(1,Math.floor(p/1e3));const v=es({moves:this.moveLog.length,optimal:this.board.optimalMoves.length,elapsedSec:this.elapsedSec,resets:this.resets,undos:this.undos,tier:this.tier});let e=[];if(this.mode==="daily"){const S=!!this.store.getCompletion(this.dateKey,this.tier),k={dateKey:this.dateKey,tier:this.tier,moves:this.moveLog.length,optimal:this.board.optimalMoves.length,elapsedSec:this.elapsedSec,resets:this.resets,score:v.total,completedAt:new Date(this.now()).toISOString(),finalPositions:[...this.positions],movePucks:this.moveLog.map(P=>P.puck)};if(this.store.saveCompletion(k),this.clearDailyWipProgress(this.tier),this.lockedCompletion=this.store.getCompletion(this.dateKey,this.tier)??k,!S){const P=this.store.getDayCompletions(this.dateKey),$=!!(P.easy&&P.medium&&P.hard);e=this.studio.recordDailyCompletion({gameId:"yarp",dateKey:this.dateKey,tier:this.tier,moves:k.moves,optimal:k.optimal,elapsedSec:k.elapsedSec,resets:k.resets,isTripleSweep:$}).newlyEarned}}else this.freeSolvedScore=v.total,this.freeSolvedSec=this.elapsedSec;return{moved:!0,solvedNow:!0,isPerfect:v.isPerfect,puck:t,newlyEarned:e}}return this.persistCurrentProgress(),{moved:!0,solvedNow:!1,isPerfect:!1,puck:t,newlyEarned:[]}}undo(){if(this.solved||this.isBoardBlocked()||this.undoStack.length===0)return!1;const t=this.undoStack.pop();return this.positions=t.positions,this.moveLog=t.moveLog,this.selectedPuck=t.selectedPuck,this.undos+=1,this.totalMoves+=1,this.persistCurrentProgress(),!0}resetSameBoard(){if(this.isBoardBlocked()||this.solved&&this.mode==="daily"||!this.solved&&this.moveLog.length===0)return!1;if(this.mode==="daily"){const t=this.store.incrementWipReset(this.dateKey,this.tier);this.resets=t.resets}else this.solved?(this.freeAttempts+=1,this.solved=!1,this.freeSolvedScore=null,this.freeSolvedSec=0,this.startMs=this.now(),this.accumulatedMs=0,this.elapsedSec=0,this.resets=0,this.undos=0,this.totalMoves=0):(this.resets+=1,this.freeAttempts+=1);return this.positions=[...this.board.startPositions],this.selectedPuck=0,this.moveLog=[],this.undoStack=[],this.persistCurrentProgress(),!0}tickElapsed(){return!this.solved&&!this.isBoardBlocked()&&(this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3))),this.elapsedSec}getDestinations(){const t=new Map,a=new Set;if(this.solved||this.isBoardBlocked())return{destMap:t,trailSet:a};for(const d of me){const c=Pe(this.board.walls,this.positions,this.selectedPuck,d.index);if(c===this.positions[this.selectedPuck])continue;t.set(c,d.index);let p=Math.floor(this.positions[this.selectedPuck]/m),v=this.positions[this.selectedPuck]%m;const e=Math.floor(c/m),S=c%m;for(;p!==e||v!==S;){p+=d.dr,v+=d.dc;const k=p*m+v;k!==c&&a.add(k)}}return{destMap:t,trailSet:a}}}const ge=['<svg class="yarp-shape-svg is-star" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1.8l3.09 6.26 6.91 1-5 4.87 1.18 6.88L12 17.56l-6.18 3.25L7 13.93 2 9.06l6.91-1L12 1.8z"/></svg>','<svg class="yarp-shape-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6.2" fill="currentColor"/></svg>','<svg class="yarp-shape-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1.6" fill="currentColor"/></svg>','<svg class="yarp-shape-svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 5.2L19.4 18H4.6L12 5.2z"/></svg>'];function as(i){mt(i,i.closest(".yarp-page")??i,".yarp-stage");const t=new ft("yarp"),a=gt(),d=bt(a),c=St(a),p=Math.max(1,c-1),v=new URLSearchParams(window.location.search),e=new ss({dateKey:a,store:t,sharedSeed:v.get("seed"),sharedTier:v.get("tier")});let S=!1,k=!1,P=null,$=null,G=[],R=null,g=!0,M=!1,U=0,D=null,w=!1,q=!1,F="puzzle",O=!1,ne=!1,N=!1,H="",j="robohash",J={},X=!1,K=null;async function z(){if(!$)return;H=$.name,j=It($.photoUrl),K=null,X=!1,N=!0,r();const s=await Promise.all(je.map(async h=>[h,await Ze($.uid,h)]));J=Object.fromEntries(s),r()}async function pe(s=!1){const h=++U;g=!0,r();const u=await Et({gameId:"yarp",dateKey:a,tier:e.tier,currentUid:e.signedInUser?.uid??null,forceServer:s});h===U&&(G=u.entries,R=u.stats??null,M=u.live,g=!1,r())}function qe(){if(!e.solved)return null;const s=e.lockedCompletion?e.lockedCompletion.moves:e.moveLog.length,h=e.lockedCompletion?e.lockedCompletion.elapsedSec:e.freeSolvedSec,u=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0,C=e.lockedCompletion?.movePucks&&e.lockedCompletion.movePucks.length>0?e.lockedCompletion.movePucks:e.moveLog.map(n=>n.puck),A=G.find(n=>n.isCurrentUser)?.rank??null;return{gameId:"yarp",mode:e.mode,puzzleNumber:c,dateKey:a,tier:e.tier,seed:e.board.seed,moves:s,optimal:e.board.optimalMoves.length,elapsedSec:h,resets:e.lockedCompletion?e.lockedCompletion.resets:e.resets,score:u,movePucks:C,dayCompletions:e.getDayCompletions(),community:e.mode==="daily"?{rank:A,stats:R}:void 0}}kt(async(s,h)=>{if(S=h,$=s,Ct(s?.uid??null,{provider:s?.provider}),e.setSignedInUser(s?{uid:s.uid,email:s.email,name:s.name,photoUrl:s.photoUrl,nameIsGenerated:s.nameIsGenerated,photoIsGenerated:s.photoIsGenerated,provider:s.provider}:null),s){const u=await At(s.uid,"yarp",a);e.hydrateCloudCompletions(u),!v.get("seed")&&e.mode==="free"&&e.moveLog.length===0&&e.setMode("daily")}else N=!1;!Oe&&h&&(Oe=!0,E("game_viewed",{game_id:"yarp",mode:e.mode,tier:e.tier,signed_in:!!s})),e.isDailyGated()&&h&&!be&&(be=!0,E("dotd_cta_shown",{game_id:"yarp",tier:e.tier})),await pe()});let Oe=!1,be=!1,Ue=null;function nt(){return`${e.mode}:${e.tier}:${e.board.seed}`}function Ne(){const s=nt();Ue!==s&&(Ue=s,E("game_started",{game_id:"yarp",mode:e.mode,tier:e.tier,date_key:a,seed:e.board.seed}))}let Ee=null,Se=null,Fe=0,Ge=0,Ce=!1,ke=null;function Ke(){e.startDailyAttempt()&&(Ne(),T.play("select"),Ce=!0,ke!==null&&window.clearTimeout(ke),ke=window.setTimeout(()=>{Ce=!1,ke=null;const s=document.getElementById("yarpClock");s&&s.classList.remove("timer-flash")},1150),r())}let Q=!1,Ae="yesterday",$e="easy",I=null,x=0,oe=!1,ve=null,Z=!1,ee=!1,le=0,te=!1,Y=null;function Be(s,h,u){if(!e.hasInProgressAttempt()){u();return}const C=e.paused;C||e.pause(),Y={isDaily:e.mode==="daily",currentTierLabel:re[e.tier].label,destLabel:s,actionLabel:h,wasPaused:C,onConfirm:u},r()}function De(){if(!Y)return;const s=!Y.wasPaused;Y=null,s&&e.resume(),r()}let de=[],we=null;function ot(s){s.length!==0&&(de=[...de,...s],we!==null&&window.clearTimeout(we),we=window.setTimeout(()=>{de=[],we=null,r()},4600))}function lt(){if(!N||!$)return"";const s=J[j]||$.photoUrl;return`
      <div class="yarp-modal-backdrop" id="profileBackdrop" role="dialog" aria-modal="true" aria-label="${o(l("profile_title"))}">
        <div class="yarp-modal-card" style="max-width:440px;">
          <div class="yarp-modal-head">
            <div>
              <span class="tag">${o(l("profile_kicker"))}</span>
              <h2>${o(l("profile_title"))}</h2>
            </div>
            <button class="y-btn" id="btnCloseProfile" style="padding:5px 10px;">${o(l("close"))}</button>
          </div>

          <div class="yarp-profile-hero">
            ${s?`<img class="yarp-profile-avatar-lg" src="${s}" alt="" width="64" height="64" referrerpolicy="no-referrer" />`:'<div class="yarp-profile-avatar-lg"></div>'}
            <div>
              <div class="yarp-profile-preview-name">${o(H||$.name)}</div>
              <div class="yarp-profile-hint">${o(l("profile_shared_hint"))}</div>
            </div>
          </div>

          ${Jt($.provider,$.email)}

          <label class="yarp-field-label" for="inputProfileName">${o(l("profile_handle_label"))}</label>
          <div class="yarp-name-row">
            <input
              id="inputProfileName"
              class="yarp-text-input"
              type="text"
              maxlength="25"
              autocomplete="off"
              value="${o(H)}"
              placeholder="3–25"
            />
            <button class="y-btn" id="btnRandomHandle" type="button">${o(l("profile_random"))}</button>
          </div>
          ${K?`<div class="yarp-field-error">${o(K)}</div>`:`<div class="yarp-field-note">${o(l("profile_note"))}</div>`}

          <div class="yarp-field-label" style="margin-top:14px;">${o(l("profile_avatar_style"))}</div>
          <div class="yarp-avatar-grid">
            ${je.map(h=>{const u=J[h]||"";return`
                <button
                  type="button"
                  class="yarp-avatar-choice ${j===h?"active":""}"
                  data-avatar-style="${h}"
                >
                  ${u?`<img src="${u}" alt="${Je[h]}" width="48" height="48" referrerpolicy="no-referrer" />`:'<span class="yarp-avatar-placeholder"></span>'}
                  <span>${Je[h]}</span>
                </button>
              `}).join("")}
          </div>

          <div class="yarp-profile-actions">
            <button class="y-btn" id="btnCancelProfile" type="button">${o(l("cancel"))}</button>
            <button class="y-btn y-btn-primary" id="btnSaveProfile" type="button" ${X?"disabled":""}>
              ${o(X?l("saving"):l("profile_save"))}
            </button>
          </div>
        </div>
      </div>
    `}function dt(){if(!Z)return"";const s=e.getStudioState(),h=he.filter(u=>!!s.earnedIds[u.id]).length;return`
      <div class="yarp-modal-backdrop" id="cabinetBackdrop" role="dialog" aria-modal="true" aria-label="Three Ten Labs Achievements">
        <div class="yarp-modal-card" style="max-width:520px;">
          <div class="yarp-modal-head">
            <div>
              <span class="tag">${o(l("achievements"))} · ${h}/${he.length}</span>
              <h2>${o(l("achievements"))}</h2>
            </div>
            <button class="y-btn" id="btnCloseCabinet" style="padding:5px 10px;">${o(l("close"))}</button>
          </div>
          <div style="margin:-4px 0 12px;text-align:right;">
            <a href="${Xe(Qe(),"/stats/")}#trophies" style="font-size:0.8rem;font-weight:700;text-decoration:none;color:var(--cyan-ink);">${o(l("view_full_stats"))}</a>
          </div>
          <div class="yarp-ach-list">
            ${he.map(u=>{const C=!!s.earnedIds[u.id];return`
                <div class="yarp-ach-row ${C?"earned":"locked"}">
                  <div class="yarp-ach-token">${Ie(u,C,50)}</div>
                  <div>
                    <div class="yarp-ach-name">
                      <span>${u.name}</span>
                      ${u.scope==="studio"?'<span class="yarp-scope-pill">All Games</span>':""}
                    </div>
                    <div class="yarp-ach-desc">${C?u.flavor:u.criteria}</div>
                  </div>
                </div>
              `}).join("")}
          </div>
        </div>
      </div>
    `}function ct(){if(de.length===0)return"";const s=de[0],h=de.length>1?` (+${de.length-1} more)`:"";return`
      <div class="yarp-toast" role="status" aria-live="polite">
        <div class="yarp-ach-token">${Ie(s,!0,42)}</div>
        <div>
          <div class="yarp-toast-kicker">Achievement Unlocked${h}</div>
          <div class="yarp-toast-title">${s.name}</div>
          <div class="yarp-toast-sub">${s.flavor}</div>
        </div>
      </div>
    `}function se(){ve!==null&&(window.clearTimeout(ve),ve=null),oe=!1}function Re(s){se(),$e=s,I=Le(ce(d),s),x=0}function pt(){if(!I)return[0,1,2,3];const s=[...I.startPositions],h=Math.min(x,I.optimalMoves.length);for(let u=0;u<h;u++){const C=I.optimalMoves[u];s[C.puck]=C.to}return s}function ut(){if(!I)return;if(oe){se(),r();return}x>=I.optimalMoves.length&&(x=0),oe=!0,r();const s=()=>{if(!(!oe||!I)){if(x>=I.optimalMoves.length){oe=!1,r();return}x+=1,T.play("bump"),r(),x<I.optimalMoves.length?ve=window.setTimeout(s,580):(oe=!1,r())}};ve=window.setTimeout(s,320)}function ht(){if(!Q||!I)return"";const s=Ae==="free",h=pt(),u=I.optimalMoves.length,C=x>0?I.optimalMoves[x-1].puck:0,A=s?null:t.getCompletion(d,$e);return`
      <div class="yarp-modal-backdrop" id="yesterdayBackdrop" role="dialog" aria-modal="true" aria-label="${o(s?l("optimal_solution"):l("yesterday_optimal"))}">
        <div class="yarp-modal-card">
          <div class="yarp-modal-head">
            <div>
              <span class="tag">${s?`${o(l("free_play"))} · ${o(W(e.tier))} · ${e.board.seed}`:`${o(l("daily_num",{n:p}))} · ${d}`}</span>
              <h2>${o(s?l("optimal_solution"):l("yesterday_optimal"))}</h2>
            </div>
            <button class="y-btn" id="btnCloseYesterday" style="padding:5px 10px;">${o(l("close"))}</button>
          </div>

          ${s?"":`
          <div class="yarp-tier-grid">
            ${["easy","medium","hard"].map(n=>`
              <button class="yarp-tier-btn ${$e===n?"active":""}" data-ytier="${n}">
                <span class="yarp-tier-name">${o(W(n))}</span>
              </button>
            `).join("")}
          </div>`}

          <div class="yarp-modal-board-wrap">
            <div class="yarp-board-frame">
              ${Array.from({length:m*m},(n,y)=>{const _=Math.floor(y/m),B=y%m,b=I.walls[y];return`<div class="${["yarp-cell",(_+B)%2===1?"alt":"",b&1?"wt":"",b&2?"wr":"",b&4?"wb":"",b&8?"wl":"",y===I.goal?"goal":""].filter(Boolean).join(" ")}">${y===I.goal?`<div class="yarp-goal-beacon">${ge[0]}</div>`:""}</div>`}).join("")}

              <div class="yarp-pucks">
                ${h.map((n,y)=>{const _=Math.floor(n/m),B=n%m;return`
                      <div
                        class="yarp-puck puck-${y} ${C===y&&x>0?"selected":""}"
                        style="left:${B*12.5}%;top:${_*12.5}%;pointer-events:none;"
                      >
                        <div class="yarp-puck-disc">${ge[y]}</div>
                      </div>
                    `}).join("")}
              </div>
            </div>

            <div class="yarp-modal-controls">
              <div style="display:flex;gap:6px;">
                <button class="y-stage-btn" id="btnYPrev" ${x===0?"disabled":""}>◀ Prev</button>
                <button class="y-stage-btn" id="btnYPlay">${oe?"❚❚ Pause":x>=u?"↺ Replay":"▶ Play"}</button>
                <button class="y-stage-btn" id="btnYNext" ${x>=u?"disabled":""}>Next ▶</button>
              </div>
              <span class="yarp-step-status">Move ${x} / ${u}</span>
            </div>
          </div>

          <div class="yarp-yesterday-you">
            ${s?o(l("free_optimal_note",{n:u})):A?`Your Daily #${p} (${o(W($e))}): <strong>${A.moves}</strong> (${A.moves===A.optimal?"★ Optimal!":`+${A.moves-A.optimal}`}) · <strong>${ye(A.elapsedSec)}</strong>.`:o(l("free_optimal_note",{n:u}))}
          </div>
        </div>
      </div>
    `}function ue(s,h){const u=e.slide(s,h);if(u.moved){if(Ne(),Ee=u.puck,T.play("slide"),T.play("bump"),u.solvedNow){w=!0,T.play(u.isPerfect?"perfect":"win"),ot(u.newlyEarned);const C=e.getDayCompletions(),A=!!(C.easy&&C.medium&&C.hard),n=e.lockedCompletion?e.lockedCompletion.moves:e.moveLog.length,y=e.lockedCompletion?e.lockedCompletion.elapsedSec:e.freeSolvedSec,_=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0;E("game_completed",{game_id:"yarp",mode:e.mode,tier:e.tier,date_key:a,moves:n,par:e.board.optimalMoves.length,elapsed_sec:y,undos:e.undos,resets:e.resets,hints_used:0,score:_,is_optimal:u.isPerfect,is_triple_sweep:e.mode==="daily"&&A,is_deal_of_the_day:e.mode==="daily"});for(const B of u.newlyEarned)E("achievement_unlocked",{game_id:"yarp",achievement_id:B.id,scope:B.scope,studio_streak:e.getStudioState().currentStreak});if(e.mode==="daily"&&e.signedInUser?.uid){const B=e.tier;D=l("score_posting"),r(),_t({gameId:"yarp",dateKey:a,tier:B,movesLog:e.moveLog.map(b=>({puck:b.puck,dir:b.dir})),elapsedSec:e.lockedCompletion?.elapsedSec??e.elapsedSec,undos:e.undos,resets:e.resets}).then(async b=>{E("score_submitted",{game_id:"yarp",tier:B,rank:b.rank??0,score:b.score??_,already_locked:!!b.alreadyLocked,ok:b.ok}),!b.ok&&b.error&&console.warn("[yarp] score submit failed:",b.error),D=b.ok?b.alreadyLocked?l("score_recorded"):b.rank?l("score_posted_rank",{rank:b.rank}):l("score_posted"):l("score_sync_retry"),r(),e.tier===B&&(await pe(!0),b.ok&&G.length===0&&window.setTimeout(()=>{e.tier===B&&pe(!0)},400))})}}r(),window.setTimeout(()=>{Ee=null},180)}}function r(){const s=e.getDayCompletions(),h=e.getStats(),{destMap:u,trailSet:C}=e.getDestinations(),A=e.board.optimalMoves.length,n=e.lockedCompletion?e.lockedCompletion.moves:e.moveLog.length,y=e.lockedCompletion?e.lockedCompletion.elapsedSec:e.solved?e.freeSolvedSec:e.elapsedSec,_=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0,B=e.isDailyGated(),b=e.dailyPendingStart&&!B,_e=e.isBoardBlocked(),V=e.solved&&n===A,Me=e.mode==="daily"&&e.signedInUser?s.easy?s.medium?s.hard?null:"hard":"medium":"easy":null;Qt({user:e.signedInUser?{name:e.signedInUser.name,photoUrl:e.signedInUser.photoUrl,nameIsGenerated:e.signedInUser.nameIsGenerated}:null,authResolved:S,onSignIn:()=>{P=null,e.openDailyTier(),r()},onOpenProfile:()=>z(),onSignOut:async()=>{await Ve()}});const ze=!!(e.signedInUser||!S&&e.mode==="daily"),Ye=ze?Object.values(s).filter(Boolean).length:0;i.innerHTML=`
      <div class="yarp-head">
        <div class="yarp-head-title">
          <div class="ttl-switcher-wrap">
            <button type="button" class="ttl-switcher-trigger" id="btnGameSwitcher" aria-haspopup="menu" aria-expanded="${te?"true":"false"}" title="Switch Three Ten Labs game">
              <img class="yarp-head-icon" src="/img/yarp/icon.svg" alt="Y.A.R.P. icon" width="46" height="46" />
              <div>
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>02 / Daily Puzzle</span>
                <div class="ttl-switcher-title-row"><h1>Y.A.R.P.</h1>${Nt}</div>
              </div>
            </button>
            ${Kt("yarp",te)}
          </div>
          <p class="yarp-subtitle">Goal: land the red ★ puck on the red ★ target. Pucks slide until they hit a wall or another puck—park the other pucks as bumpers.</p>
        </div>
        <div class="yarp-head-tools">
          <button class="y-btn" id="btnOpenTutorial">${Rt()}</button>
          ${e.mode==="free"?'<button class="y-btn" id="btnNewFree">New Board</button>':""}
          <button class="y-btn" id="btnMute" aria-label="${T.isMuted()?"Unmute sound":"Mute sound"}" title="${T.isMuted()?"Sound off":"Sound on"}">${zt(T.isMuted())}</button>
        </div>
      </div>

      <div class="ttl-mobile-switcher" aria-label="Mode and difficulty">
        <div class="ttl-ms-top">
          <div class="ttl-ms-modes" role="tablist">
            <button type="button" class="ttl-ms-mode ${e.mode==="daily"?"active":""}" data-mode="daily">${Yt(l("daily_num",{n:c}),!e.signedInUser)}</button>
            <button type="button" class="ttl-ms-mode ${e.mode==="free"?"active":""}" data-mode="free">${o(l("free_play"))}</button>
          </div>
          <span class="ttl-ms-meta">${e.mode==="daily"?`${Ye}/3`:`${e.board.seed}`}</span>
        </div>
        <div class="ttl-ms-tiers">
          ${["easy","medium","hard"].map(f=>{const L=e.mode==="daily"&&ze?s[f]:null;return`
                <button type="button" class="ttl-ms-tier ${e.tier===f?"active":""} ${L?"done":""}" data-tier="${f}">
                  <span>${o(W(f))}</span>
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
                <span class="yarp-metric-label">${o(l("moves"))}</span>
                <span class="yarp-metric-val is-count">${n}</span>
              </div>
              <div class="yarp-metric">
                <span class="yarp-metric-label">${o(l("optimal"))}</span>
                <span class="yarp-metric-val accent is-count">${A}</span>
              </div>
              <div class="yarp-metric">
                <span class="yarp-metric-label">${o(l("time"))}</span>
                <span class="ttl-time-row">
                  <span class="yarp-metric-val is-clock ${Ce?"timer-flash":""}" id="yarpClock">${ye(y)}</span>
                  ${e.canPause()?`<button type="button" class="ttl-pause-mini-btn light" id="btnPauseGame" aria-label="${o(l("pause"))}" title="${o(l("pause"))}">${Ft}</button>`:'<span class="ttl-pause-slot" aria-hidden="true"></span>'}
                </span>
              </div>
            </div>
            <div class="yarp-stage-actions">
              ${e.canShowFreeOptimal()&&!_e?`<button class="y-stage-btn" id="btnShowFreeOptimal">★ ${o(l("show_optimal"))}</button>`:""}
              <button class="y-stage-btn" id="btnUndo" ${e.solved||_e||e.undoStack.length===0?"disabled":""}>↶ ${o(l("undo"))}</button>
              <button class="y-stage-btn" id="btnReset" ${_e||e.solved&&e.mode==="daily"||e.moveLog.length===0&&!e.solved?"disabled":""}>↺ ${o(l("reset"))}</button>
            </div>
          </div>

          <div class="yarp-board-frame ${b||B&&S||e.paused?"is-masked":""}" id="yarpBoard">
            ${Array.from({length:m*m},(f,L)=>{const ae=Math.floor(L/m),fe=L%m,ie=e.board.walls[L];return`<div class="${["yarp-cell",(ae+fe)%2===1?"alt":"",ie&1?"wt":"",ie&2?"wr":"",ie&4?"wb":"",ie&8?"wl":"",L===e.board.goal?"goal":"",u.has(L)?"dest":"",C.has(L)?"trail":""].filter(Boolean).join(" ")}" ${u.has(L)?`data-dest="${u.get(L)}"`:""}>${L===e.board.goal?`<div class="yarp-goal-beacon">${ge[0]}</div>`:""}</div>`}).join("")}

            <div class="yarp-pucks">
              ${e.positions.map((f,L)=>{const ae=Math.floor(f/m),fe=f%m,ie=st[L];return`
                    <div
                      class="yarp-puck puck-${L} ${e.selectedPuck===L?"selected":""} ${Ee===L?"bumping":""}"
                      data-puck="${L}"
                      style="left:${fe*12.5}%;top:${ae*12.5}%;"
                      role="button"
                      aria-label="Select ${ie.name} puck"
                    >
                      <div class="yarp-puck-disc">${ge[L]}</div>
                    </div>
                  `}).join("")}
            </div>
          </div>

          <div class="yarp-board-foot">
            <div class="yarp-puck-bar">
              ${st.map((f,L)=>`
                  <button
                    class="yarp-pick-btn ${e.selectedPuck===f.id?"sel":""}"
                    data-pick="${f.id}"
                    title="${f.name} puck (Key ${f.key})"
                  >${ge[L]}</button>
                `).join("")}
            </div>
            <span class="yarp-hint-text yarp-hint-desktop">Swipe any puck · Click target dot · Keys 1–4 + Arrows</span>
            <span class="yarp-hint-text yarp-hint-touch">Swipe any puck · Tap a dot</span>
          </div>

          ${B&&S?`
            <div class="yarp-gate-overlay">
              <div class="yarp-gate-box">
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>${o(l("daily_num",{n:c}))}</span>
                <h2>${o(l("sign_in_for_daily"))}</h2>
                <p>${o(l("daily_gate_sub"))}</p>
                ${P?`<p style="color:#c83e2b;font-size:0.8rem;margin:-6px 0 12px;">${P}</p>`:""}
                <div class="yarp-auth-stack">
                  <button class="yarp-auth-btn yarp-auth-apple" id="btnSignInApple" ${k||!S?"disabled":""}>${o(k?l("signing_in"):l("sign_in_apple"))}</button>
                  <button class="yarp-auth-btn yarp-auth-google" id="btnSignInGoogle" ${k||!S?"disabled":""}>${o(k?l("signing_in"):l("sign_in_google"))}</button>
                  <button class="y-btn" id="btnGoFreeFromGate">${o(l("play_free_instead"))}</button>
                </div>
              </div>
            </div>
          `:b&&S?`
            <div class="yarp-start-overlay">
              <div class="yarp-start-box">
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>${o(l("daily_num",{n:c}))} · ${o(W(e.tier))}</span>
                <h2>${o(l("optimal"))}: ${A}</h2>
                <button class="y-btn y-btn-primary yarp-start-cta" id="btnStartDaily">${o(l("start_daily",{tier:W(e.tier)}))}</button>
              </div>
            </div>
          `:e.paused&&!e.solved&&!Y?`
            <div class="ttl-pause-overlay">
              <div class="ttl-pause-box">
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>${e.mode==="daily"?`Daily #${c} · ${re[e.tier].label}`:`Free Play · ${re[e.tier].label}`}</span>
                <h2>${o(l("paused"))}</h2>
                <p><strong>${ye(y)}</strong></p>
                <button type="button" class="ttl-pause-resume-btn" id="btnResumeGame">${Gt} ${o(l("resume"))}</button>
              </div>
            </div>
          `:e.solved&&w?`
            <div class="yarp-victory-overlay">
              <div class="yarp-victory-box ${V?"perfect":""}">
                <span class="tag" style="color:${V?"#f6c963":"#7dd3fc"};">
                  ${V?"★ Optimal Solution!":`Solved (+${n-A} over optimal)`}
                </span>
                <div class="yarp-score-big">${_.toLocaleString()} pts</div>
                <div class="yarp-victory-meta">
                  <span>Path ${n}/${A}</span>
                  <span>Time ${ye(y)}</span>
                  <span>${e.undos===0&&e.resets===0?"Clean":[e.undos>0?`${e.undos} undo${e.undos===1?"":"s"}`:"",e.resets>0?`${e.resets} reset${e.resets===1?"":"s"}`:""].filter(Boolean).join(" · ")}</span>
                </div>
                ${D&&e.mode==="daily"?`<div class="yarp-victory-status">${o(D)}</div>`:""}
                <div class="yarp-victory-actions">
                  ${Me?`<button class="y-btn y-btn-cyan" id="btnVictoryNextDaily">${o(l("play_tier",{tier:W(Me)}))}</button>`:e.mode==="free"?`<button class="y-btn y-btn-cyan" id="btnVictoryNextFree">${o(l("new_board"))}</button>`:""}
                  <button class="y-dark-btn ttl-inline-share-btn" id="btnVictoryCopy">${et} ${o(l("share_result"))}</button>
                  ${e.mode==="free"&&!V?`<button class="y-dark-btn" id="btnVictoryRetry">${o(l("retry_board"))}</button>`:""}
                  ${e.canShowFreeOptimal()&&!V?`<button class="y-dark-btn" id="btnVictoryShowOptimal">★ ${o(l("show_optimal"))}</button>`:""}
                  <button class="y-dark-btn" id="btnDismissVictory">${o(l("view_board"))}</button>
                </div>
              </div>
            </div>
          `:""}
        </section>

        <aside class="yarp-side">
          <div class="yarp-card ttl-desktop-only-switcher">
            <div class="yarp-mode-tabs" role="tablist">
              <button class="yarp-mode-tab ${e.mode==="daily"?"active":""}" data-mode="daily" role="tab">
                ${e.signedInUser?"":"🔒 "}${o(l("daily_num",{n:c}))}
              </button>
              <button class="yarp-mode-tab ${e.mode==="free"?"active":""}" data-mode="free" role="tab">${o(l("free_play"))}</button>
            </div>

            <div class="yarp-tier-grid">
              ${["easy","medium","hard"].map(f=>{const L=!!(e.signedInUser||!S&&e.mode==="daily"),ae=e.mode==="daily"&&L?s[f]:null,fe=W(f),ie=ae?`✓ ${ae.moves}/${ae.optimal}`:`${re[f].minOptimal}–${re[f].maxOptimal}`;return`
                    <button class="yarp-tier-btn ${e.tier===f?"active":""} ${ae?"done":""}" data-tier="${f}">
                      <span class="yarp-tier-name">${o(fe)}</span>
                      <span class="yarp-tier-sub">${ie}</span>
                    </button>
                  `}).join("")}
            </div>

            <div class="yarp-daily-foot">
              ${e.mode==="daily"?`<span>Sweep: <strong>${e.signedInUser||!S?Object.values(s).filter(Boolean).length:0}/3</strong></span>
                     <span class="mono">Next in <strong id="yarpCountdown">${We(He())}</strong></span>`:`<span class="mono">Seed: <strong>${e.board.seed}</strong></span>
                     <span>No sign-in required</span>`}
            </div>

            ${e.mode==="daily"?`<div class="yarp-yesterday-link">
                     <span style="font-size:0.8rem;font-weight:600;color:var(--ink);">${o(l("yesterday_optimal"))}</span>
                     <button class="y-btn" id="btnOpenYesterday" style="padding:5px 10px;font-size:0.78rem;">${o(l("replay"))}</button>
                   </div>`:""}
          </div>

          ${e.solved?`
            <div class="yarp-card yarp-result-card ${V?"perfect":""}">
              <span class="tag" style="color:${V?"#f6c963":"#7dd3fc"};">
                ${V?"★ Optimal Solution!":`Solved (+${n-A} over optimal)`}
              </span>
              <div class="yarp-score-big">${_.toLocaleString()} pts</div>
              <div class="yarp-result-meta">
                <span>Moves: ${n}/${A}</span>
                <span>Time: ${ye(y)}</span>
                <span>${e.resets===0?"Clean (0 resets)":`${e.resets} reset${e.resets===1?"":"s"}`}</span>
              </div>
              ${D&&e.mode==="daily"?`<div style="font-size:0.76rem;color:#93c5fd;margin:-4px 0 10px;">${D}</div>`:""}
              <div class="yarp-result-actions">
                <button class="y-btn y-btn-cyan ttl-inline-share-btn" id="btnCopyShare">${et} ${o(l("share_result"))}</button>
                ${Me?`<button class="y-dark-btn" id="btnNextDaily">${o(l("play_tier",{tier:W(Me)}))}</button>`:e.mode==="free"?`${V?"":`<button class="y-dark-btn" id="btnRetryFree">${o(l("retry_board"))}</button>`}
                         <button class="y-dark-btn" id="btnNextFree">${o(l("new_board"))}</button>`:""}
              </div>
            </div>
          `:""}

          ${e.mode==="daily"?`
          <div class="yarp-card">
            <div class="yarp-card-head">
              <h3>${o(l("daily_num",{n:c}))} · ${o(W(e.tier))}</h3>
              <span class="tag">${Wt(M,wt())}</span>
            </div>
            <div class="yarp-lb-list">
              ${g?`<p style="margin:4px 0;font-size:0.84rem;color:var(--muted);">${o(l("loading_standings"))}</p>`:M?G.length===0?`<p style="margin:4px 0;font-size:0.84rem;color:var(--muted);">${o(l("no_clears_yet"))}</p>`:G.map(f=>`
                          <div class="yarp-lb-row ${f.isCurrentUser?"me":""}">
                            <div class="yarp-lb-rank ${f.rank<=3?`r${f.rank}`:""}">${f.rank}</div>
                            <div class="yarp-lb-player">
                              ${f.avatar?`<img class="yarp-lb-avatar" src="${f.avatar}" alt="" width="24" height="24" referrerpolicy="no-referrer" />`:""}
                              <div>
                                <div class="yarp-lb-name-line">
                                  <span>${o(f.displayName)}</span>
                                  ${f.isCreator?'<span class="yarp-creator-pill">Creator</span>':""}
                                </div>
                                <div class="yarp-lb-detail">${f.detail}</div>
                              </div>
                            </div>
                            <div class="yarp-lb-score">${f.score.toLocaleString()}</div>
                          </div>
                        `).join(""):'<p style="margin:4px 0;font-size:0.82rem;color:var(--muted);">Leaderboard activates once <code>puzzleLeaderboards</code> rules &amp; <code>functions:puzzles</code> are deployed.</p>'}
            </div>
          </div>`:`
          <div class="yarp-card ttl-free-hook">
            <div class="yarp-card-head" style="margin-bottom:2px;">
              <h3>${o(l("free_play"))}</h3>
              <span class="tag">Seed ${e.board.seed}</span>
            </div>
            <p>${o(l("free_practice_sub",{n:c,done:Ye}))}</p>
            <div class="ttl-free-hook-actions">
              <button class="y-btn y-btn-primary" data-mode="daily">${o(l("play_daily_num",{n:c}))}</button>
              <button class="y-btn" id="btnShareLink">${o(l("copy_challenge_link"))}</button>
            </div>
          </div>`}

          <div class="yarp-card">
            <div class="yarp-card-head">
              <h3>${o(l("your_daily_stats"))}</h3>
              <button class="y-btn" id="btnOpenCabinet" style="padding:4px 9px;font-size:0.74rem;">
                ${o(l("badges"))} ${he.filter(f=>!!e.getStudioState().earnedIds[f.id]).length}/${he.length}
              </button>
            </div>
            <div class="yarp-stats-grid">
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${h.currentStreak}</div><div class="yarp-stat-lbl">Streak</div></div>
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${h.totalSolved}</div><div class="yarp-stat-lbl">Solved</div></div>
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${h.perfectSolves}</div><div class="yarp-stat-lbl">Optimal</div></div>
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${h.tripleSweeps}</div><div class="yarp-stat-lbl">Sweeps</div></div>
            </div>
            <div class="yarp-token-strip" id="tokenStrip" title="Click to view all achievements">
              ${he.slice(0,6).map(f=>{const L=!!e.getStudioState().earnedIds[f.id];return`<span class="yarp-mini-token" title="${f.name}: ${L?f.flavor:f.criteria}">${Ie(f,L,38)}</span>`}).join("")}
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
      ${ht()}
      ${dt()}
      ${lt()}
      ${Ht({gameId:"yarp",open:ee,step:le})}
      ${Vt({open:q,scope:F,input:q?qe():null,summary:q?tt(a,c):null,copied:O,savedImage:ne})}
      ${jt(Y)}
      ${ct()}
    `,yt()}function yt(){i.querySelectorAll("[data-puck]").forEach(n=>{const y=Number(n.dataset.puck);n.addEventListener("pointerdown",_=>{_.stopPropagation(),!(e.solved||e.isBoardBlocked())&&(Se=y,Fe=_.clientX,Ge=_.clientY,e.selectPuck(y)&&(T.play("select"),r()))})}),i.querySelectorAll("[data-pick]").forEach(n=>{n.addEventListener("click",()=>{e.selectPuck(Number(n.dataset.pick))&&(T.play("select"),r())})}),i.querySelectorAll("[data-dest]").forEach(n=>{n.addEventListener("click",()=>{ue(e.selectedPuck,Number(n.dataset.dest))})}),i.querySelector("#btnPauseGame")?.addEventListener("click",()=>{e.pause()&&r()}),i.querySelector("#btnResumeGame")?.addEventListener("click",()=>{e.resume()&&r()}),i.querySelector("#btnUndo")?.addEventListener("click",()=>{e.undo()&&(T.play("undo"),r())}),i.querySelector("#btnReset")?.addEventListener("click",()=>{const n=e.moveLog.length,y=e.elapsedSec;e.resetSameBoard()&&(E("game_restarted",{game_id:"yarp",mode:e.mode,tier:e.tier,moves_before_reset:n,elapsed_sec:y}),T.play("undo"),r())}),i.querySelector("#btnGameSwitcher")?.addEventListener("click",n=>{n.stopPropagation(),te=!te,r()}),i.querySelectorAll(".ttl-switcher-menu a").forEach(n=>{n.addEventListener("click",()=>{E("game_switched",{from_game:"yarp",to_game:n.getAttribute("href")||"unknown",source:"switcher"})})}),i.querySelector("#btnMute")?.addEventListener("click",()=>{T.toggleMute(),r()}),i.querySelector("#btnStartDaily")?.addEventListener("click",()=>{Ke()}),i.querySelector("#btnQuickSignIn")?.addEventListener("click",()=>{P=null,e.openDailyTier(),r()}),i.querySelector("#btnSignInApple")?.addEventListener("click",async()=>{E("dotd_cta_tapped",{game_id:"yarp",provider:"apple"}),k=!0,P=null,r();try{await Mt(),E("sign_in_completed",{game_id:"yarp",provider:"apple"})}catch(n){const y=n instanceof Error?n.message:"Apple sign-in failed.";E("sign_in_failed",{game_id:"yarp",provider:"apple",error_code:y}),P=y}finally{k=!1,r()}}),i.querySelector("#btnSignInGoogle")?.addEventListener("click",async()=>{E("dotd_cta_tapped",{game_id:"yarp",provider:"google"}),k=!0,P=null,r();try{await Pt(),E("sign_in_completed",{game_id:"yarp",provider:"google"})}catch(n){const y=n instanceof Error?n.message:"Google sign-in failed.";E("sign_in_failed",{game_id:"yarp",provider:"google",error_code:y}),P=y}finally{k=!1,r()}}),i.querySelector("#btnOpenProfile")?.addEventListener("click",()=>{z()}),i.querySelector("#btnCloseProfile")?.addEventListener("click",()=>{N=!1,r()}),i.querySelector("#btnCancelProfile")?.addEventListener("click",()=>{N=!1,r()}),i.querySelector("#profileBackdrop")?.addEventListener("click",n=>{n.target.id==="profileBackdrop"&&(N=!1,r())}),i.querySelector("#inputProfileName")?.addEventListener("input",n=>{H=n.target.value,K=null;const y=i.querySelector(".yarp-profile-preview-name");y&&(y.textContent=H.trim()||$?.name||"")}),i.querySelector("#btnRandomHandle")?.addEventListener("click",()=>{H=Lt(),K=null,r()}),i.querySelectorAll("[data-avatar-style]").forEach(n=>{n.addEventListener("click",()=>{j=n.dataset.avatarStyle,r()})}),i.querySelector("#btnSaveProfile")?.addEventListener("click",async()=>{if(!$||X)return;const n=Bt(H);if(!n.ok){K=n.error,r();return}X=!0,K=null,r();try{const y=J[j]||await Ze($.uid,j),_=$.name,B=$.photoUrl,b=await Dt($,{name:n.value,photoUrl:y});E("profile_updated",{game_id:"yarp",changed_name:b.name!==_,changed_avatar:b.photoUrl!==B}),$=b,e.setSignedInUser({uid:b.uid,email:b.email,name:b.name,photoUrl:b.photoUrl,nameIsGenerated:b.nameIsGenerated,photoIsGenerated:b.photoIsGenerated,provider:b.provider}),N=!1,r()}catch(y){K=y instanceof Error?y.message:"Unable to save profile."}finally{X=!1,r()}}),i.querySelector("#btnSignOut")?.addEventListener("click",async()=>{await Ve()}),i.querySelector("#btnGoFreeFromGate")?.addEventListener("click",()=>{e.setMode("free"),r()}),i.querySelector("#btnOpenTutorial")?.addEventListener("click",()=>{le=0,ee=!0,E("tutorial_opened",{game_id:"yarp",step_reached:1}),r()}),i.querySelector("#btnCloseTutorial")?.addEventListener("click",()=>{ee=!1,r()}),i.querySelector("#btnTutDone")?.addEventListener("click",()=>{ee=!1,E("tutorial_completed",{game_id:"yarp",step_reached:3}),r()}),i.querySelector("#btnTutPrev")?.addEventListener("click",()=>{le=Math.max(0,le-1),r()}),i.querySelector("#btnTutNext")?.addEventListener("click",()=>{le=Math.min(2,le+1),r()}),i.querySelectorAll("[data-tut-step]").forEach(n=>{n.addEventListener("click",()=>{le=Number(n.dataset.tutStep),r()})}),i.querySelector("#tutorialBackdrop")?.addEventListener("click",n=>{n.target.id==="tutorialBackdrop"&&(ee=!1,r())}),i.querySelector("#btnConfirmKeepPlaying")?.addEventListener("click",De),i.querySelector("#switchConfirmBackdrop")?.addEventListener("click",n=>{n.target.id==="switchConfirmBackdrop"&&De()}),i.querySelector("#btnConfirmProceed")?.addEventListener("click",()=>{const n=Y?.onConfirm;Y=null,n?.()}),i.querySelectorAll("[data-mode]").forEach(n=>{n.addEventListener("click",()=>{const y=e.mode,_=n.dataset.mode;if(_===y)return;const B=_==="daily"?`Daily #${c}`:"Free Play";Be(B,`Switch to ${B}`,()=>{_==="daily"?e.setMode("daily")&&(E("mode_changed",{game_id:"yarp",from_mode:y,to_mode:"daily",tier:e.tier}),e.isDailyGated()&&!be&&(be=!0,E("dotd_cta_shown",{game_id:"yarp",tier:e.tier})),D=null,w=!1,window.history.replaceState({},"",Xe(Qe(),"/yarp/")),r(),pe(!0)):e.setMode("free")&&(E("mode_changed",{game_id:"yarp",from_mode:y,to_mode:"free",tier:e.tier}),w=!1,r())})})}),i.querySelectorAll("[data-tier]").forEach(n=>{n.addEventListener("click",()=>{const y=e.tier,_=n.dataset.tier;if(_===y)return;const B=re[_].label;Be(B,`Switch to ${B}`,()=>{e.setTier(_)&&(E("tier_changed",{game_id:"yarp",mode:e.mode,from_tier:y,to_tier:_}),D=null,w=!1,r(),pe(!0))})})});const s=()=>{Be("a new board","Deal New Board",()=>{const y=e.solved,_=e.moveLog.length;w=!1,e.dealNewFreeBoard(),E("game_new_free_deal",{game_id:"yarp",tier:e.tier,prev_solved:y,prev_moves:_}),r()})};i.querySelector("#btnNewFree")?.addEventListener("click",s),i.querySelector("#btnNextFree")?.addEventListener("click",s),i.querySelector("#btnVictoryNextFree")?.addEventListener("click",s),i.querySelector("#btnShareLink")?.addEventListener("click",n=>{const y=`${window.location.origin}/yarp/?seed=${encodeURIComponent(e.board.seed)}&tier=${e.tier}`;navigator.clipboard?.writeText(y),n.currentTarget.textContent="✓ Link Copied"});const h=()=>{e.solved&&(F="puzzle",O=!1,ne=!1,q=!0,r())};if(i.querySelector("#btnCopyShare")?.addEventListener("click",h),i.querySelector("#btnVictoryCopy")?.addEventListener("click",h),q){const n=qe(),y=tt(a,c);Xt({root:i,open:q,scope:F,input:n,summary:y,onClose:()=>{q=!1,r()},onScopeChange:_=>{F=_,O=!1,ne=!1,r()},onCopied:()=>{O=!0,r(),window.setTimeout(()=>{q&&(O=!1,r())},1800)},onSavedImage:()=>{ne=!0,r(),window.setTimeout(()=>{q&&(ne=!1,r())},1800)},onTrackShare:()=>{const _=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0;E("share_game",{game_id:"yarp",mode:e.mode,tier:e.tier,score:_})}})}const u=()=>{w=!1,D=null,e.openDailyTier(),r(),pe(!0)};i.querySelector("#btnNextDaily")?.addEventListener("click",u),i.querySelector("#btnVictoryNextDaily")?.addEventListener("click",u);const C=()=>{e.resetSameBoard()&&(w=!1,T.play("undo"),r())};i.querySelector("#btnRetryFree")?.addEventListener("click",C),i.querySelector("#btnVictoryRetry")?.addEventListener("click",C),i.querySelector("#btnDismissVictory")?.addEventListener("click",()=>{w=!1,r()}),i.querySelector("#btnOpenYesterday")?.addEventListener("click",()=>{Ae="yesterday",Q=!0,Re(e.tier),E("yesterday_solution_opened",{game_id:"yarp",tier:e.tier,mode:"daily"}),r()});const A=()=>{e.canShowFreeOptimal()&&(se(),Ae="free",I=e.board,x=0,Q=!0,w=!1,E("yesterday_solution_opened",{game_id:"yarp",tier:e.tier,mode:"free"}),r())};i.querySelector("#btnShowFreeOptimal")?.addEventListener("click",A),i.querySelector("#btnVictoryShowOptimal")?.addEventListener("click",A),i.querySelector("#btnCloseYesterday")?.addEventListener("click",()=>{se(),Q=!1,r()}),i.querySelector("#yesterdayBackdrop")?.addEventListener("click",n=>{n.target.id==="yesterdayBackdrop"&&(se(),Q=!1,r())}),i.querySelectorAll("[data-ytier]").forEach(n=>{n.addEventListener("click",()=>{Re(n.dataset.ytier),r()})}),i.querySelector("#btnYPrev")?.addEventListener("click",()=>{se(),x>0&&(x-=1,T.play("undo"),r())}),i.querySelector("#btnYNext")?.addEventListener("click",()=>{se(),I&&x<I.optimalMoves.length&&(x+=1,T.play("bump"),r())}),i.querySelector("#btnYPlay")?.addEventListener("click",ut),i.querySelector("#btnOpenCabinet")?.addEventListener("click",()=>{Z=!0,r()}),i.querySelector("#tokenStrip")?.addEventListener("click",()=>{Z=!0,r()}),i.querySelector("#btnCloseCabinet")?.addEventListener("click",()=>{Z=!1,r()}),i.querySelector("#cabinetBackdrop")?.addEventListener("click",n=>{n.target.id==="cabinetBackdrop"&&(Z=!1,r())})}window.addEventListener("click",s=>{te&&!s.target?.closest(".ttl-switcher-wrap")&&(te=!1,r())}),window.addEventListener("pointerup",s=>{if(Se===null)return;const h=s.clientX-Fe,u=s.clientY-Ge,C=Se;if(Se=null,Math.hypot(h,u)<20)return;const A=Math.abs(h)>Math.abs(u)?h>0?1:3:u>0?2:0;ue(C,A)}),window.addEventListener("keydown",s=>{if(s.target?.tagName==="INPUT"){s.key==="Escape"&&N&&(N=!1,r());return}if(te){s.key==="Escape"&&(te=!1,r());return}if(ee){s.key==="Escape"&&(ee=!1,r());return}if(N){s.key==="Escape"&&(N=!1,r());return}if(Z){s.key==="Escape"&&(Z=!1,r());return}if(Q){s.key==="Escape"&&(se(),Q=!1,r());return}if(q){s.key==="Escape"&&(q=!1,r());return}if(Y){s.key==="Escape"&&De();return}if(e.paused&&!e.solved){(s.key==="Enter"||s.key===" "||s.key==="Escape")&&(s.preventDefault(),e.resume()&&r());return}if(e.dailyPendingStart&&!e.isDailyGated()&&S){(s.key==="Enter"||s.key===" ")&&(s.preventDefault(),Ke());return}if(e.isBoardBlocked())return;if(["1","2","3","4"].includes(s.key)){e.selectPuck(Number(s.key)-1)&&(T.play("select"),r());return}const h=s.key.toLowerCase();s.key==="ArrowUp"||h==="w"?(s.preventDefault(),ue(e.selectedPuck,0)):s.key==="ArrowRight"||h==="d"?(s.preventDefault(),ue(e.selectedPuck,1)):s.key==="ArrowDown"||h==="s"?(s.preventDefault(),ue(e.selectedPuck,2)):s.key==="ArrowLeft"||h==="a"?(s.preventDefault(),ue(e.selectedPuck,3)):h==="z"?e.undo()&&(T.play("undo"),r()):h==="r"&&e.resetSameBoard()&&(T.play("undo"),r())}),window.setInterval(()=>{const s=e.tickElapsed(),h=document.getElementById("yarpClock");h&&!e.solved&&!e.isBoardBlocked()&&(h.textContent=ye(s));const u=document.getElementById("yarpCountdown");u&&(u.textContent=We(He()))},500),Ot({shouldPause:()=>e.canPause()&&!Y&&!ee&&!N&&!Z&&!Q&&!k,onPause:()=>{e.pause()&&r()}}),Ut({mountedDateKey:a,isMidAttempt:()=>!e.solved&&!e.isBoardBlocked()&&e.moveLog.length>0}),$t(()=>{r()}),r()}const rt=document.getElementById("yarp-root");rt&&as(rt);
