import{w as yt}from"./stageScrollLock.DaSNUj-X.js";import{S as mt,D as vt,A as ue,r as De}from"./dailyStore.MboajcIZ.js";import{a as ft,g as gt,b as bt,s as St,f as he,x as Ye,y as We,c as kt,e as o,h as n,o as W,r as $t,t as B,A as wt,m as _t,n as Mt,z as Pt,u as He,B as Lt,q as Et,C as Ct,G as je,D as Ve,l as Je,j as Xe,E as Bt,F as Qe,H as At,I as Dt}from"./i18n.CQabuhGa.js";import{m as It,h as xt,r as Tt,p as T,w as qt,a as Ut,P as Ot,b as Nt,S as Ze,c as Ft,d as Gt,e as Kt,f as Rt,g as zt,i as Yt,j as Wt,k as Ht,l as jt,n as et,o as Vt}from"./rng.C4KscGp5.js";import{r as Jt}from"./headerAuth.D1LJ9EeD.js";const m=8,ye=[{index:0,name:"Up",dr:-1,dc:0,wallBit:1,oppBit:4},{index:1,name:"Right",dr:0,dc:1,wallBit:2,oppBit:8},{index:2,name:"Down",dr:1,dc:0,wallBit:4,oppBit:1},{index:3,name:"Left",dr:0,dc:-1,wallBit:8,oppBit:2}],ie={easy:{label:"Easy",minOptimal:4,maxOptimal:5,multiplier:1,timeDecay:90},medium:{label:"Medium",minOptimal:6,maxOptimal:7,multiplier:1.5,timeDecay:160},hard:{label:"Hard",minOptimal:8,maxOptimal:11,multiplier:2,timeDecay:260}},tt=[{id:0,name:"Target",symbol:"★",key:"1",color:"#f43f5e"},{id:1,name:"Cyan",symbol:"2",key:"2",color:"#38bdf8"},{id:2,name:"Emerald",symbol:"3",key:"3",color:"#10b981"},{id:3,name:"Amber",symbol:"4",key:"4",color:"#f59e0b"}];function de(i){return`YARP-${i}`}function Me(i,t,s,d){const c=ye[d];let p=t[s],v=Math.floor(p/m),e=p%m;for(;!(i[p]&c.wallBit);){const S=v+c.dr,k=e+c.dc;if(S<0||S>=m||k<0||k>=m)break;const P=S*m+k;if(t[0]===P||t[1]===P||t[2]===P||t[3]===P)break;v=S,e=k,p=P}return p}function Xt(i,t,s,d=11){if(t[0]===s)return[];const c=(O,D,w,q)=>O<<18|D<<12|w<<6|q,p=c(t[0],t[1],t[2],t[3]),v=new Set([p]),e=[p],S=[-1],k=[-1],P=[-1],$=[-1],G=[-1],R=[0];let g=0;const M=[0,0,0,0];for(;g<e.length;){const O=e[g],D=R[g];if(D>=d){g++;continue}M[0]=O>>>18&63,M[1]=O>>>12&63,M[2]=O>>>6&63,M[3]=O&63;for(let w=0;w<4;w++){const q=M[w];for(let F=0;F<4;F++){const U=Me(i,M,w,F);if(U===q)continue;const re=w===0?U:M[0],N=w===1?U:M[1],H=w===2?U:M[2],V=w===3?U:M[3],J=c(re,N,H,V);if(v.has(J))continue;v.add(J);const X=e.length;if(e.push(J),S.push(g),k.push(w),P.push(F),$.push(q),G.push(U),R.push(D+1),w===0&&U===s){const K=[];let z=X;for(;z>0;)K.push({puck:k[z],dir:P[z],from:$[z],to:G[z]}),z=S[z];return K.reverse(),K}if(v.size>55e3)return null}}g++}return null}function Pe(i,t){const s=ie[t];for(let d=0;d<120;d++){const c=It(xt(`${i}::yarp-v1::${t}::${d}`)),p=new Uint8Array(m*m),v=(g,M,O,D,w,q)=>{p[g*m+M]|=O;const F=g+w,U=M+q;F>=0&&F<m&&U>=0&&U<m&&(p[F*m+U]|=D)};for(let g=0;g<m;g++)p[g]|=1,p[(m-1)*m+g]|=4,p[g*m]|=8,p[g*m+(m-1)]|=2;const e=new Set;let S=0;for(;e.size<7&&S<60;){S++;const g=1+Math.floor(c()*(m-2)),M=1+Math.floor(c()*(m-2)),O=g*m+M;if(e.has(O))continue;e.add(O);const D=c()<.5?ye[0]:ye[2],w=c()<.5?ye[1]:ye[3];v(g,M,D.wallBit,D.oppBit,D.dr,D.dc),v(g,M,w.wallBit,w.oppBit,w.dr,w.dc)}for(let g=0;g<4;g++){const M=1+Math.floor(c()*(m-3));g===0?v(0,M,2,8,0,1):g===1?v(m-1,M,2,8,0,1):g===2?v(M,0,4,1,1,0):v(M,m-1,4,1,1,0)}const k=Array.from(e),P=k[Math.floor(c()*k.length)],$=[];for(;$.length<4;){const g=Math.floor(c()*(m*m));g===P||$.includes(g)||$.push(g)}const G=[$[0],$[1],$[2],$[3]],R=Xt(p,G,P,s.maxOptimal);if(R&&R.length>=s.minOptimal&&R.length<=s.maxOptimal){const g=new Set(R.map(M=>M.puck)).size;if(t==="easy"||g>=2)return{seed:i,tier:t,size:m,walls:p,startPositions:G,goal:P,optimalMoves:R}}}return Pe(`${i}-fb`,"easy")}function Qt(i){const t=ie[i.tier],s=Math.max(0,i.moves-i.optimal),d=4e3,c=Math.round(5e3*Math.exp(-s*.32)),p=Math.round(3e3*Math.exp(-Math.max(0,i.elapsedSec)/t.timeDecay)),v=Math.max(0,i.undos??0),e=Math.min(1400,Math.max(0,i.resets)*150+v*100),S=Math.max(1e3,d+c+p-e),k=Math.round(S*t.multiplier);return{baseScore:d,moveBonus:c,timeBonus:p,resetPenalty:e,tierMultiplier:t.multiplier,total:k,overOptimal:s,isPerfect:s===0}}const st="ttl_yarp_free_session_v1",Ie="ttl_signed_in_hint_v1",Zt="ttl_yarp_daily_wip_v1_",at="ttl_yarp_active_daily_tier_v1";function xe(i){return i==="medium"||i==="hard"?i:"easy"}class es{constructor(t){this.signedInUser=null,this.selectedPuck=0,this.moveLog=[],this.totalMoves=0,this.undoStack=[],this.undos=0,this.resets=0,this.freeAttempts=0,this.solved=!1,this.paused=!1,this.dailyPendingStart=!1,this.lockedCompletion=null,this.freeSolvedScore=null,this.freeSolvedSec=0,this.accumulatedMs=0,this.elapsedSec=0,this.dateKey=t.dateKey,this.store=t.store,this.local="localStorage"in t?t.localStorage??null:typeof localStorage<"u"?localStorage:null,this.session="sessionStorage"in t?t.sessionStorage??null:typeof sessionStorage<"u"?sessionStorage:null,this.now=t.now??(()=>Date.now()),this.studio=t.studio??new mt({storage:this.local,now:this.now}),this.seedFactory=t.seedFactory??(()=>Tt("YARP"));const s=t.sharedSeed||null,d=s?null:this.loadSavedFreeSession(),c=this.readSessionHint();this.mode=s?"free":c?"daily":"free",this.tier=s?xe(t.sharedTier):this.mode==="daily"?this.pickInitialDailyTier():d?.tier??"easy";const p=this.mode==="daily"?de(this.dateKey):s??d?.seed??this.seedFactory();this.board=Pe(p,this.tier),this.positions=[...this.board.startPositions],this.startMs=this.now(),this.loadBoard(p)}isDailyGated(){return this.mode==="daily"&&!this.signedInUser}isBoardBlocked(){return this.isDailyGated()||this.dailyPendingStart||this.paused}canShowFreeOptimal(){return this.mode==="free"&&this.freeAttempts>=3}canPause(){return this.solved||this.isDailyGated()||this.dailyPendingStart||this.paused?!1:this.mode==="daily"?this.startMs>0:this.moveLog.length>0}hasInProgressAttempt(){return this.solved||this.isDailyGated()||this.dailyPendingStart?!1:this.mode==="daily"?this.startMs>0||this.accumulatedMs>0||this.moveLog.length>0:this.moveLog.length>0}pause(){return this.canPause()?(this.startMs>0&&(this.accumulatedMs+=Math.max(0,this.now()-this.startMs),this.startMs=0),this.paused=!0,this.elapsedSec=Math.max(0,Math.floor(this.accumulatedMs/1e3)),this.persistCurrentProgress(),!0):!1}resume(){return!this.paused||this.solved||this.isDailyGated()||this.dailyPendingStart?!1:(this.paused=!1,this.startMs=this.now(),this.persistCurrentProgress(),!0)}getActiveElapsedMs(){return this.startMs>0&&!this.paused&&!this.solved?this.accumulatedMs+Math.max(0,this.now()-this.startMs):this.accumulatedMs}startDailyAttempt(){if(this.mode!=="daily"||!this.signedInUser||this.solved||!this.dailyPendingStart)return!1;const t=this.store.getOrStartWip(this.dateKey,this.tier);return this.dailyPendingStart=!1,this.paused=!1,this.accumulatedMs=0,this.startMs=t.startedAtMs,this.resets=t.resets,this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3)),this.saveActiveDailyTier(this.tier),this.persistCurrentProgress(),!0}pickInitialDailyTier(){const t=this.store.getDayCompletions(this.dateKey),s=this.readActiveDailyTier();if(s&&!t[s])return s;for(const d of["easy","medium","hard"])if(!t[d]&&this.store.getWip(this.dateKey,d))return d;return t.easy?t.medium?"hard":"medium":"easy"}getDayCompletions(){return this.store.getDayCompletions(this.dateKey)}getStats(){return this.store.getStats()}getStudioState(){return this.studio.getState()}readSessionHint(){if(!this.local)return!1;try{return this.local.getItem(Ie)==="1"}catch{return!1}}writeSessionHint(t){if(this.local)try{t?this.local.setItem(Ie,"1"):this.local.removeItem(Ie)}catch{}}readActiveDailyTier(){if(!this.session)return null;try{const t=this.session.getItem(at);if(!t)return null;const s=JSON.parse(t);if(s.dateKey===this.dateKey&&s.tier)return xe(s.tier)}catch{}return null}saveActiveDailyTier(t){if(this.session)try{this.session.setItem(at,JSON.stringify({dateKey:this.dateKey,tier:t}))}catch{}}dailyWipKey(t=this.tier){return`${Zt}${this.dateKey}_${t}`}loadDailyWipProgress(t=this.tier){if(!this.local)return null;try{const s=this.local.getItem(this.dailyWipKey(t));if(!s)return null;const d=JSON.parse(s);if(d.seed&&Array.isArray(d.moveLog))return{seed:d.seed,tier:t,moveLog:d.moveLog,selectedPuck:typeof d.selectedPuck=="number"?d.selectedPuck:0,undos:typeof d.undos=="number"?d.undos:0,totalMoves:typeof d.totalMoves=="number"?d.totalMoves:void 0,resets:typeof d.resets=="number"?d.resets:0,accumulatedMs:typeof d.accumulatedMs=="number"?d.accumulatedMs:void 0,runningSinceMs:typeof d.runningSinceMs=="number"?d.runningSinceMs:void 0}}catch{}return null}clearDailyWipProgress(t=this.tier){if(this.local)try{this.local.removeItem(this.dailyWipKey(t))}catch{}}persistCurrentProgress(){if(this.mode==="daily"){if(!this.local||this.solved||this.dailyPendingStart||this.isDailyGated())return;try{const t={seed:this.board.seed,tier:this.tier,moveLog:this.moveLog.map(s=>({puck:s.puck,dir:s.dir})),selectedPuck:this.selectedPuck,undos:this.undos,totalMoves:this.totalMoves,resets:this.resets,accumulatedMs:this.accumulatedMs,runningSinceMs:this.paused?0:this.startMs};this.local.setItem(this.dailyWipKey(this.tier),JSON.stringify(t))}catch{}}else this.saveFreeSession(this.board.seed,this.tier)}replaySavedMoves(t){const s=[...this.board.startPositions],d=[],c=[];let p=0;for(const v of t.moveLog){if(v.puck<0||v.puck>3||v.dir<0||v.dir>3)break;const e=s[v.puck],S=Me(this.board.walls,s,v.puck,v.dir);if(S===e)break;c.push({positions:[...s],moveLog:d.slice(),selectedPuck:p}),s[v.puck]=S,p=v.puck,d.push({puck:v.puck,dir:v.dir,from:e,to:S})}this.positions=s,this.moveLog=d,this.undoStack=c,this.undos=t.undos??0,this.totalMoves=typeof t.totalMoves=="number"?Math.max(d.length,t.totalMoves):d.length+this.undos,this.selectedPuck=t.selectedPuck>=0&&t.selectedPuck<=3?t.selectedPuck:p}loadSavedFreeSession(){if(!this.session)return null;try{const t=this.session.getItem(st);if(!t)return null;const s=JSON.parse(t);if(s.seed)return{seed:s.seed,tier:xe(s.tier),moveLog:Array.isArray(s.moveLog)?s.moveLog:[],selectedPuck:typeof s.selectedPuck=="number"?s.selectedPuck:0,undos:typeof s.undos=="number"?s.undos:0,totalMoves:typeof s.totalMoves=="number"?s.totalMoves:void 0,resets:typeof s.resets=="number"?s.resets:0,freeAttempts:typeof s.freeAttempts=="number"?s.freeAttempts:0,startedAtMs:typeof s.startedAtMs=="number"?s.startedAtMs:0,accumulatedMs:typeof s.accumulatedMs=="number"?s.accumulatedMs:void 0,runningSinceMs:typeof s.runningSinceMs=="number"?s.runningSinceMs:void 0}}catch{}return null}saveFreeSession(t,s){if(this.session)try{const d={seed:t,tier:s,moveLog:this.moveLog.map(c=>({puck:c.puck,dir:c.dir})),selectedPuck:this.selectedPuck,undos:this.undos,totalMoves:this.totalMoves,resets:this.resets,freeAttempts:this.freeAttempts,startedAtMs:this.startMs,accumulatedMs:this.accumulatedMs,runningSinceMs:this.paused?0:this.startMs};this.session.setItem(st,JSON.stringify(d))}catch{}}loadBoard(t){if(this.board=Pe(t,this.tier),this.positions=[...this.board.startPositions],this.selectedPuck=0,this.moveLog=[],this.totalMoves=0,this.undoStack=[],this.undos=0,this.freeAttempts=0,this.paused=!1,this.accumulatedMs=0,this.freeSolvedScore=null,this.freeSolvedSec=0,this.mode==="daily")if(!!!(this.signedInUser||this.readSessionHint()))this.lockedCompletion=null,this.solved=!1,this.dailyPendingStart=!1,this.elapsedSec=0,this.resets=0;else{const d=this.store.getCompletion(this.dateKey,this.tier);if(d)if(this.lockedCompletion=d,this.solved=!0,this.dailyPendingStart=!1,this.elapsedSec=d.elapsedSec,this.resets=d.resets,d.finalPositions&&d.finalPositions.length===4)this.positions=[...d.finalPositions];else{const c=[...this.board.startPositions];c[0]=this.board.goal,this.positions=c}else if(this.signedInUser){this.lockedCompletion=null,this.solved=!1;const c=this.store.getWip(this.dateKey,this.tier);if(c){this.dailyPendingStart=!1,this.resets=c.resets;const p=this.loadDailyWipProgress(this.tier);p&&p.seed===this.board.seed&&typeof p.accumulatedMs=="number"?(this.accumulatedMs=p.accumulatedMs,p.runningSinceMs&&p.runningSinceMs>0?(this.startMs=p.runningSinceMs,this.paused=!1):(this.startMs=0,this.paused=!0)):(this.accumulatedMs=0,this.startMs=c.startedAtMs),this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3)),p&&p.seed===this.board.seed&&p.moveLog.length>0&&this.replaySavedMoves(p)}else this.dailyPendingStart=!0,this.startMs=this.now(),this.resets=0,this.elapsedSec=0}else{this.lockedCompletion=null,this.solved=!1;const c=this.store.getWip(this.dateKey,this.tier);if(this.dailyPendingStart=!c,c){this.startMs=c.startedAtMs,this.resets=c.resets,this.elapsedSec=Math.max(0,Math.floor((this.now()-this.startMs)/1e3));const p=this.loadDailyWipProgress(this.tier);p&&p.seed===this.board.seed&&p.moveLog.length>0&&this.replaySavedMoves(p)}else this.elapsedSec=0,this.resets=0}}else{this.lockedCompletion=null,this.solved=!1,this.dailyPendingStart=!1,this.resets=0,this.startMs=this.now(),this.elapsedSec=0;const s=this.loadSavedFreeSession();s&&s.seed===this.board.seed&&s.tier===this.tier&&(this.freeAttempts=s.freeAttempts??0,s.moveLog.length>0&&(this.replaySavedMoves(s),this.resets=s.resets,s.startedAtMs&&s.startedAtMs>0&&(this.startMs=s.startedAtMs,this.elapsedSec=Math.max(0,Math.floor((this.now()-this.startMs)/1e3))))),this.saveFreeSession(this.board.seed,this.tier)}}setSignedInUser(t){const s=this.signedInUser?.uid??this.signedInUser?.name??null,d=t?.uid??t?.name??null;this.signedInUser=t,this.writeSessionHint(!!t),s!==d&&this.mode==="daily"&&this.loadBoard(de(this.dateKey))}hydrateCloudCompletions(t){let s=!1;for(const d of["easy","medium","hard"]){const c=t[d];c&&!this.store.getCompletion(this.dateKey,d)&&(this.store.saveCompletion(c),s=!0)}s&&this.mode==="daily"&&this.loadBoard(de(this.dateKey))}signInPreview(t,s="Helf"){this.setSignedInUser({uid:`test_${s}`,name:s,provider:t})}signOutPreview(){this.setSignedInUser(null)}setMode(t){if(t===this.mode)return!1;if(this.mode==="daily"&&this.hasInProgressAttempt()&&!this.paused&&this.pause(),this.mode=t,t==="daily")this.tier=this.pickInitialDailyTier(),this.loadBoard(de(this.dateKey));else{const s=this.loadSavedFreeSession();s?(this.tier=s.tier??this.tier,this.loadBoard(s.seed)):this.loadBoard(this.seedFactory())}return!0}setTier(t){if(t===this.tier)return!1;this.mode==="daily"&&this.hasInProgressAttempt()&&!this.paused&&this.pause(),this.tier=t,this.mode==="daily"&&this.saveActiveDailyTier(t);const s=this.mode==="daily"?de(this.dateKey):this.seedFactory();return this.loadBoard(s),!0}dealNewFreeBoard(t){this.mode="free",this.loadBoard(t??this.seedFactory())}openDailyTier(t){this.mode="daily",this.tier=t??this.pickInitialDailyTier(),this.saveActiveDailyTier(this.tier),this.loadBoard(de(this.dateKey))}selectPuck(t){return this.isBoardBlocked()||t<0||t>3||this.selectedPuck===t?!1:(this.selectedPuck=t,!0)}slide(t,s){if(this.solved||this.isBoardBlocked())return{moved:!1,solvedNow:!1,isPerfect:!1,puck:t,newlyEarned:[]};const d=this.positions[t],c=Me(this.board.walls,this.positions,t,s);if(c===d)return{moved:!1,solvedNow:!1,isPerfect:!1,puck:t,newlyEarned:[]};if(this.undoStack.push({positions:[...this.positions],moveLog:this.moveLog.slice(),selectedPuck:this.selectedPuck}),this.positions[t]=c,this.selectedPuck=t,this.moveLog.push({puck:t,dir:s,from:d,to:c}),this.totalMoves+=1,this.positions[0]===this.board.goal){this.solved=!0;const p=this.accumulatedMs+(this.startMs>0?Math.max(0,this.now()-this.startMs):0);this.accumulatedMs=p,this.elapsedSec=Math.max(1,Math.floor(p/1e3));const v=Qt({moves:this.moveLog.length,optimal:this.board.optimalMoves.length,elapsedSec:this.elapsedSec,resets:this.resets,undos:this.undos,tier:this.tier});let e=[];if(this.mode==="daily"){const S=!!this.store.getCompletion(this.dateKey,this.tier),k={dateKey:this.dateKey,tier:this.tier,moves:this.moveLog.length,optimal:this.board.optimalMoves.length,elapsedSec:this.elapsedSec,resets:this.resets,score:v.total,completedAt:new Date(this.now()).toISOString(),finalPositions:[...this.positions],movePucks:this.moveLog.map(P=>P.puck)};if(this.store.saveCompletion(k),this.clearDailyWipProgress(this.tier),this.lockedCompletion=this.store.getCompletion(this.dateKey,this.tier)??k,!S){const P=this.store.getDayCompletions(this.dateKey),$=!!(P.easy&&P.medium&&P.hard);e=this.studio.recordDailyCompletion({gameId:"yarp",dateKey:this.dateKey,tier:this.tier,moves:k.moves,optimal:k.optimal,elapsedSec:k.elapsedSec,resets:k.resets,isTripleSweep:$}).newlyEarned}}else this.freeSolvedScore=v.total,this.freeSolvedSec=this.elapsedSec;return{moved:!0,solvedNow:!0,isPerfect:v.isPerfect,puck:t,newlyEarned:e}}return this.persistCurrentProgress(),{moved:!0,solvedNow:!1,isPerfect:!1,puck:t,newlyEarned:[]}}undo(){if(this.solved||this.isBoardBlocked()||this.undoStack.length===0)return!1;const t=this.undoStack.pop();return this.positions=t.positions,this.moveLog=t.moveLog,this.selectedPuck=t.selectedPuck,this.undos+=1,this.totalMoves+=1,this.persistCurrentProgress(),!0}resetSameBoard(){if(this.isBoardBlocked()||this.solved&&this.mode==="daily"||!this.solved&&this.moveLog.length===0)return!1;if(this.mode==="daily"){const t=this.store.incrementWipReset(this.dateKey,this.tier);this.resets=t.resets}else this.solved?(this.freeAttempts+=1,this.solved=!1,this.freeSolvedScore=null,this.freeSolvedSec=0,this.startMs=this.now(),this.accumulatedMs=0,this.elapsedSec=0,this.resets=0,this.undos=0,this.totalMoves=0):(this.resets+=1,this.freeAttempts+=1);return this.positions=[...this.board.startPositions],this.selectedPuck=0,this.moveLog=[],this.undoStack=[],this.persistCurrentProgress(),!0}tickElapsed(){return!this.solved&&!this.isBoardBlocked()&&(this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3))),this.elapsedSec}getDestinations(){const t=new Map,s=new Set;if(this.solved||this.isBoardBlocked())return{destMap:t,trailSet:s};for(const d of ye){const c=Me(this.board.walls,this.positions,this.selectedPuck,d.index);if(c===this.positions[this.selectedPuck])continue;t.set(c,d.index);let p=Math.floor(this.positions[this.selectedPuck]/m),v=this.positions[this.selectedPuck]%m;const e=Math.floor(c/m),S=c%m;for(;p!==e||v!==S;){p+=d.dr,v+=d.dc;const k=p*m+v;k!==c&&s.add(k)}}return{destMap:t,trailSet:s}}}const fe=['<svg class="yarp-shape-svg is-star" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1.8l3.09 6.26 6.91 1-5 4.87 1.18 6.88L12 17.56l-6.18 3.25L7 13.93 2 9.06l6.91-1L12 1.8z"/></svg>','<svg class="yarp-shape-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6.2" fill="currentColor"/></svg>','<svg class="yarp-shape-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1.6" fill="currentColor"/></svg>','<svg class="yarp-shape-svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 5.2L19.4 18H4.6L12 5.2z"/></svg>'];function ts(i){yt(i,i.closest(".yarp-page")??i,".yarp-stage");const t=new vt("yarp"),s=ft(),d=gt(s),c=bt(s),p=Math.max(1,c-1),v=new URLSearchParams(window.location.search),e=new es({dateKey:s,store:t,sharedSeed:v.get("seed"),sharedTier:v.get("tier")});let S=!1,k=!1,P=null,$=null,G=[],R=null,g=!0,M=!1,O=0,D=null,w=!1,q=!1,F="puzzle",U=!1,re=!1,N=!1,H="",V="robohash",J={},X=!1,K=null;async function z(){if(!$)return;H=$.name,V=Dt($.photoUrl),K=null,X=!1,N=!0,r();const a=await Promise.all(je.map(async h=>[h,await Qe($.uid,h)]));J=Object.fromEntries(a),r()}async function ce(a=!1){const h=++O;g=!0,r();const u=await Lt({gameId:"yarp",dateKey:s,tier:e.tier,currentUid:e.signedInUser?.uid??null,forceServer:a});h===O&&(G=u.entries,R=u.stats??null,M=u.live,g=!1,r())}function Te(){if(!e.solved)return null;const a=e.lockedCompletion?e.lockedCompletion.moves:e.moveLog.length,h=e.lockedCompletion?e.lockedCompletion.elapsedSec:e.freeSolvedSec,u=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0,E=e.lockedCompletion?.movePucks&&e.lockedCompletion.movePucks.length>0?e.lockedCompletion.movePucks:e.moveLog.map(l=>l.puck),C=G.find(l=>l.isCurrentUser)?.rank??null;return{gameId:"yarp",mode:e.mode,puzzleNumber:c,dateKey:s,tier:e.tier,seed:e.board.seed,moves:a,optimal:e.board.optimalMoves.length,elapsedSec:h,resets:e.lockedCompletion?e.lockedCompletion.resets:e.resets,score:u,movePucks:E,dayCompletions:e.getDayCompletions(),community:e.mode==="daily"?{rank:C,stats:R}:void 0}}St(async(a,h)=>{if(S=h,$=a,Et(a?.uid??null,{provider:a?.provider}),e.setSignedInUser(a?{uid:a.uid,email:a.email,name:a.name,photoUrl:a.photoUrl,nameIsGenerated:a.nameIsGenerated,photoIsGenerated:a.photoIsGenerated,provider:a.provider}:null),a){const u=await Ct(a.uid,"yarp",s);e.hydrateCloudCompletions(u),!v.get("seed")&&e.mode==="free"&&e.moveLog.length===0&&e.setMode("daily")}else N=!1;!qe&&h&&(qe=!0,B("game_viewed",{game_id:"yarp",mode:e.mode,tier:e.tier,signed_in:!!a})),e.isDailyGated()&&h&&!ge&&(ge=!0,B("dotd_cta_shown",{game_id:"yarp",tier:e.tier})),await ce()});let qe=!1,ge=!1,Ue=null;function rt(){return`${e.mode}:${e.tier}:${e.board.seed}`}function Oe(){const a=rt();Ue!==a&&(Ue=a,B("game_started",{game_id:"yarp",mode:e.mode,tier:e.tier,date_key:s,seed:e.board.seed}))}let Le=null,be=null,Ne=0,Fe=0,Ee=!1,Se=null;function Ge(){e.startDailyAttempt()&&(Oe(),T.play("select"),Ee=!0,Se!==null&&window.clearTimeout(Se),Se=window.setTimeout(()=>{Ee=!1,Se=null;const a=document.getElementById("yarpClock");a&&a.classList.remove("timer-flash")},1150),r())}let Q=!1,Ce="yesterday",ke="easy",I=null,x=0,oe=!1,me=null,Z=!1,ee=!1,ne=0,Y=null;function Be(a,h,u){if(!e.hasInProgressAttempt()){u();return}const E=e.paused;E||e.pause(),Y={isDaily:e.mode==="daily",currentTierLabel:ie[e.tier].label,destLabel:a,actionLabel:h,wasPaused:E,onConfirm:u},r()}function Ae(){if(!Y)return;const a=!Y.wasPaused;Y=null,a&&e.resume(),r()}let le=[],$e=null;function ot(a){a.length!==0&&(le=[...le,...a],$e!==null&&window.clearTimeout($e),$e=window.setTimeout(()=>{le=[],$e=null,r()},4600))}function nt(){if(!N||!$)return"";const a=J[V]||$.photoUrl;return`
      <div class="yarp-modal-backdrop" id="profileBackdrop" role="dialog" aria-modal="true" aria-label="${o(n("profile_title"))}">
        <div class="yarp-modal-card" style="max-width:440px;">
          <div class="yarp-modal-head">
            <div>
              <span class="tag">${o(n("profile_kicker"))}</span>
              <h2>${o(n("profile_title"))}</h2>
            </div>
            <button class="y-btn" id="btnCloseProfile" style="padding:5px 10px;">${o(n("close"))}</button>
          </div>

          <div class="yarp-profile-hero">
            ${a?`<img class="yarp-profile-avatar-lg" src="${a}" alt="" width="64" height="64" referrerpolicy="no-referrer" />`:'<div class="yarp-profile-avatar-lg"></div>'}
            <div>
              <div class="yarp-profile-preview-name">${o(H||$.name)}</div>
              <div class="yarp-profile-hint">${o(n("profile_shared_hint"))}</div>
            </div>
          </div>

          ${jt($.provider,$.email)}

          <label class="yarp-field-label" for="inputProfileName">${o(n("profile_handle_label"))}</label>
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
            <button class="y-btn" id="btnRandomHandle" type="button">${o(n("profile_random"))}</button>
          </div>
          ${K?`<div class="yarp-field-error">${o(K)}</div>`:`<div class="yarp-field-note">${o(n("profile_note"))}</div>`}

          <div class="yarp-field-label" style="margin-top:14px;">${o(n("profile_avatar_style"))}</div>
          <div class="yarp-avatar-grid">
            ${je.map(h=>{const u=J[h]||"";return`
                <button
                  type="button"
                  class="yarp-avatar-choice ${V===h?"active":""}"
                  data-avatar-style="${h}"
                >
                  ${u?`<img src="${u}" alt="${Ve[h]}" width="48" height="48" referrerpolicy="no-referrer" />`:'<span class="yarp-avatar-placeholder"></span>'}
                  <span>${Ve[h]}</span>
                </button>
              `}).join("")}
          </div>

          <div class="yarp-profile-actions">
            <button class="y-btn" id="btnCancelProfile" type="button">${o(n("cancel"))}</button>
            <button class="y-btn y-btn-primary" id="btnSaveProfile" type="button" ${X?"disabled":""}>
              ${o(X?n("saving"):n("profile_save"))}
            </button>
          </div>
        </div>
      </div>
    `}function lt(){if(!Z)return"";const a=e.getStudioState(),h=ue.filter(u=>!!a.earnedIds[u.id]).length;return`
      <div class="yarp-modal-backdrop" id="cabinetBackdrop" role="dialog" aria-modal="true" aria-label="Three Ten Labs Achievements">
        <div class="yarp-modal-card" style="max-width:520px;">
          <div class="yarp-modal-head">
            <div>
              <span class="tag">${o(n("achievements"))} · ${h}/${ue.length}</span>
              <h2>${o(n("achievements"))}</h2>
            </div>
            <button class="y-btn" id="btnCloseCabinet" style="padding:5px 10px;">${o(n("close"))}</button>
          </div>
          <div style="margin:-4px 0 12px;text-align:right;">
            <a href="${Je(Xe(),"/stats/")}#trophies" style="font-size:0.8rem;font-weight:700;text-decoration:none;color:var(--cyan-ink);">${o(n("view_full_stats"))}</a>
          </div>
          <div class="yarp-ach-list">
            ${ue.map(u=>{const E=!!a.earnedIds[u.id];return`
                <div class="yarp-ach-row ${E?"earned":"locked"}">
                  <div class="yarp-ach-token">${De(u,E,50)}</div>
                  <div>
                    <div class="yarp-ach-name">
                      <span>${u.name}</span>
                      ${u.scope==="studio"?'<span class="yarp-scope-pill">All Games</span>':""}
                    </div>
                    <div class="yarp-ach-desc">${E?u.flavor:u.criteria}</div>
                  </div>
                </div>
              `}).join("")}
          </div>
        </div>
      </div>
    `}function dt(){if(le.length===0)return"";const a=le[0],h=le.length>1?` (+${le.length-1} more)`:"";return`
      <div class="yarp-toast" role="status" aria-live="polite">
        <div class="yarp-ach-token">${De(a,!0,42)}</div>
        <div>
          <div class="yarp-toast-kicker">Achievement Unlocked${h}</div>
          <div class="yarp-toast-title">${a.name}</div>
          <div class="yarp-toast-sub">${a.flavor}</div>
        </div>
      </div>
    `}function te(){me!==null&&(window.clearTimeout(me),me=null),oe=!1}function Ke(a){te(),ke=a,I=Pe(de(d),a),x=0}function ct(){if(!I)return[0,1,2,3];const a=[...I.startPositions],h=Math.min(x,I.optimalMoves.length);for(let u=0;u<h;u++){const E=I.optimalMoves[u];a[E.puck]=E.to}return a}function pt(){if(!I)return;if(oe){te(),r();return}x>=I.optimalMoves.length&&(x=0),oe=!0,r();const a=()=>{if(!(!oe||!I)){if(x>=I.optimalMoves.length){oe=!1,r();return}x+=1,T.play("bump"),r(),x<I.optimalMoves.length?me=window.setTimeout(a,580):(oe=!1,r())}};me=window.setTimeout(a,320)}function ut(){if(!Q||!I)return"";const a=Ce==="free",h=ct(),u=I.optimalMoves.length,E=x>0?I.optimalMoves[x-1].puck:0,C=a?null:t.getCompletion(d,ke);return`
      <div class="yarp-modal-backdrop" id="yesterdayBackdrop" role="dialog" aria-modal="true" aria-label="${o(a?n("optimal_solution"):n("yesterday_optimal"))}">
        <div class="yarp-modal-card">
          <div class="yarp-modal-head">
            <div>
              <span class="tag">${a?`${o(n("free_play"))} · ${o(W(e.tier))} · ${e.board.seed}`:`${o(n("daily_num",{n:p}))} · ${d}`}</span>
              <h2>${o(a?n("optimal_solution"):n("yesterday_optimal"))}</h2>
            </div>
            <button class="y-btn" id="btnCloseYesterday" style="padding:5px 10px;">${o(n("close"))}</button>
          </div>

          ${a?"":`
          <div class="yarp-tier-grid">
            ${["easy","medium","hard"].map(l=>`
              <button class="yarp-tier-btn ${ke===l?"active":""}" data-ytier="${l}">
                <span class="yarp-tier-name">${o(W(l))}</span>
              </button>
            `).join("")}
          </div>`}

          <div class="yarp-modal-board-wrap">
            <div class="yarp-board-frame">
              ${Array.from({length:m*m},(l,y)=>{const _=Math.floor(y/m),A=y%m,b=I.walls[y];return`<div class="${["yarp-cell",(_+A)%2===1?"alt":"",b&1?"wt":"",b&2?"wr":"",b&4?"wb":"",b&8?"wl":"",y===I.goal?"goal":""].filter(Boolean).join(" ")}">${y===I.goal?`<div class="yarp-goal-beacon">${fe[0]}</div>`:""}</div>`}).join("")}

              <div class="yarp-pucks">
                ${h.map((l,y)=>{const _=Math.floor(l/m),A=l%m;return`
                      <div
                        class="yarp-puck puck-${y} ${E===y&&x>0?"selected":""}"
                        style="left:${A*12.5}%;top:${_*12.5}%;pointer-events:none;"
                      >
                        <div class="yarp-puck-disc">${fe[y]}</div>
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
            ${a?o(n("free_optimal_note",{n:u})):C?`Your Daily #${p} (${o(W(ke))}): <strong>${C.moves}</strong> (${C.moves===C.optimal?"★ Optimal!":`+${C.moves-C.optimal}`}) · <strong>${he(C.elapsedSec)}</strong>.`:o(n("free_optimal_note",{n:u}))}
          </div>
        </div>
      </div>
    `}function pe(a,h){const u=e.slide(a,h);if(u.moved){if(Oe(),Le=u.puck,T.play("slide"),T.play("bump"),u.solvedNow){w=!0,T.play(u.isPerfect?"perfect":"win"),ot(u.newlyEarned);const E=e.getDayCompletions(),C=!!(E.easy&&E.medium&&E.hard),l=e.lockedCompletion?e.lockedCompletion.moves:e.moveLog.length,y=e.lockedCompletion?e.lockedCompletion.elapsedSec:e.freeSolvedSec,_=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0;B("game_completed",{game_id:"yarp",mode:e.mode,tier:e.tier,date_key:s,moves:l,par:e.board.optimalMoves.length,elapsed_sec:y,undos:e.undos,resets:e.resets,hints_used:0,score:_,is_optimal:u.isPerfect,is_triple_sweep:e.mode==="daily"&&C,is_deal_of_the_day:e.mode==="daily"});for(const A of u.newlyEarned)B("achievement_unlocked",{game_id:"yarp",achievement_id:A.id,scope:A.scope,studio_streak:e.getStudioState().currentStreak});if(e.mode==="daily"&&e.signedInUser?.uid){const A=e.tier;D=n("score_posting"),r(),wt({gameId:"yarp",dateKey:s,tier:A,movesLog:e.moveLog.map(b=>({puck:b.puck,dir:b.dir})),elapsedSec:e.lockedCompletion?.elapsedSec??e.elapsedSec,undos:e.undos,resets:e.resets}).then(async b=>{B("score_submitted",{game_id:"yarp",tier:A,rank:b.rank??0,score:b.score??_,already_locked:!!b.alreadyLocked,ok:b.ok}),!b.ok&&b.error&&console.warn("[yarp] score submit failed:",b.error),D=b.ok?b.alreadyLocked?n("score_recorded"):b.rank?n("score_posted_rank",{rank:b.rank}):n("score_posted"):n("score_sync_retry"),r(),e.tier===A&&(await ce(!0),b.ok&&G.length===0&&window.setTimeout(()=>{e.tier===A&&ce(!0)},400))})}}r(),window.setTimeout(()=>{Le=null},180)}}function r(){const a=e.getDayCompletions(),h=e.getStats(),{destMap:u,trailSet:E}=e.getDestinations(),C=e.board.optimalMoves.length,l=e.lockedCompletion?e.lockedCompletion.moves:e.moveLog.length,y=e.lockedCompletion?e.lockedCompletion.elapsedSec:e.solved?e.freeSolvedSec:e.elapsedSec,_=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0,A=e.isDailyGated(),b=e.dailyPendingStart&&!A,we=e.isBoardBlocked(),j=e.solved&&l===C,_e=e.mode==="daily"&&e.signedInUser?a.easy?a.medium?a.hard?null:"hard":"medium":"easy":null;Jt({user:e.signedInUser?{name:e.signedInUser.name,photoUrl:e.signedInUser.photoUrl,nameIsGenerated:e.signedInUser.nameIsGenerated}:null,authResolved:S,onSignIn:()=>{P=null,e.openDailyTier(),r()},onOpenProfile:()=>z(),onSignOut:async()=>{await He()}});const Re=!!(e.signedInUser||!S&&e.mode==="daily"),ze=Re?Object.values(a).filter(Boolean).length:0;i.innerHTML=`
      <div class="yarp-head ttl-game-head">
        <div class="yarp-head-title">
          <div class="ttl-game-title">
              <img class="yarp-head-icon" src="/img/yarp/icon.svg" alt="Y.A.R.P. icon" width="46" height="46" />
              <div>
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>02 / Daily Puzzle</span>
                <h1>Y.A.R.P.</h1>
              </div>
            </div>
          <p class="yarp-subtitle">Goal: land the red ★ puck on the red ★ target. Pucks slide until they hit a wall or another puck—park the other pucks as bumpers.</p>
        </div>
        <div class="yarp-head-tools ttl-game-tools">
          <button class="y-btn" id="btnOpenTutorial" aria-label="${o(n("how_to_play"))}">${Ft()}</button>
          ${e.mode==="free"?`<button class="y-btn" id="btnNewFree">${Gt("New","Board")}</button>`:""}
          <button class="y-btn" id="btnMute" aria-label="${T.isMuted()?"Unmute sound":"Mute sound"}" title="${T.isMuted()?"Sound off":"Sound on"}">${Kt(T.isMuted())}</button>
        </div>
      </div>

      <div class="ttl-mobile-switcher" aria-label="Mode and difficulty">
        <div class="ttl-ms-top">
          <div class="ttl-ms-modes" role="tablist">
            <button type="button" class="ttl-ms-mode ${e.mode==="daily"?"active":""}" data-mode="daily">${Rt(n("daily_num",{n:c}),!e.signedInUser)}</button>
            <button type="button" class="ttl-ms-mode ${e.mode==="free"?"active":""}" data-mode="free">${o(n("free_play"))}</button>
          </div>
          <span class="ttl-ms-meta">${e.mode==="daily"?`${ze}/3`:`${e.board.seed}`}</span>
        </div>
        <div class="ttl-ms-tiers">
          ${["easy","medium","hard"].map(f=>{const L=e.mode==="daily"&&Re?a[f]:null;return`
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
                <span class="yarp-metric-label">${o(n("moves"))}</span>
                <span class="yarp-metric-val is-count">${l}</span>
              </div>
              <div class="yarp-metric">
                <span class="yarp-metric-label">${o(n("optimal"))}</span>
                <span class="yarp-metric-val accent is-count">${C}</span>
              </div>
              <div class="yarp-metric">
                <span class="yarp-metric-label">${o(n("time"))}</span>
                <span class="ttl-time-row">
                  <span class="yarp-metric-val is-clock ${Ee?"timer-flash":""}" id="yarpClock">${he(y)}</span>
                  ${e.canPause()?`<button type="button" class="ttl-pause-mini-btn light" id="btnPauseGame" aria-label="${o(n("pause"))}" title="${o(n("pause"))}">${Ot}</button>`:'<span class="ttl-pause-slot" aria-hidden="true"></span>'}
                </span>
              </div>
            </div>
            <div class="yarp-stage-actions">
              ${e.canShowFreeOptimal()&&!we?`<button class="y-stage-btn" id="btnShowFreeOptimal">★ ${o(n("show_optimal"))}</button>`:""}
              <button class="y-stage-btn" id="btnUndo" ${e.solved||we||e.undoStack.length===0?"disabled":""}>↶ ${o(n("undo"))}</button>
              <button class="y-stage-btn" id="btnReset" ${we||e.solved&&e.mode==="daily"||e.moveLog.length===0&&!e.solved?"disabled":""}>↺ ${o(n("reset"))}</button>
            </div>
          </div>

          <div class="yarp-board-frame ${b||A&&S||e.paused?"is-masked":""}" id="yarpBoard">
            ${Array.from({length:m*m},(f,L)=>{const se=Math.floor(L/m),ve=L%m,ae=e.board.walls[L];return`<div class="${["yarp-cell",(se+ve)%2===1?"alt":"",ae&1?"wt":"",ae&2?"wr":"",ae&4?"wb":"",ae&8?"wl":"",L===e.board.goal?"goal":"",u.has(L)?"dest":"",E.has(L)?"trail":""].filter(Boolean).join(" ")}" ${u.has(L)?`data-dest="${u.get(L)}"`:""}>${L===e.board.goal?`<div class="yarp-goal-beacon">${fe[0]}</div>`:""}</div>`}).join("")}

            <div class="yarp-pucks">
              ${e.positions.map((f,L)=>{const se=Math.floor(f/m),ve=f%m,ae=tt[L];return`
                    <div
                      class="yarp-puck puck-${L} ${e.selectedPuck===L?"selected":""} ${Le===L?"bumping":""}"
                      data-puck="${L}"
                      style="left:${ve*12.5}%;top:${se*12.5}%;"
                      role="button"
                      aria-label="Select ${ae.name} puck"
                    >
                      <div class="yarp-puck-disc">${fe[L]}</div>
                    </div>
                  `}).join("")}
            </div>
          </div>

          <div class="yarp-board-foot">
            <div class="yarp-puck-bar">
              ${tt.map((f,L)=>`
                  <button
                    class="yarp-pick-btn ${e.selectedPuck===f.id?"sel":""}"
                    data-pick="${f.id}"
                    title="${f.name} puck (Key ${f.key})"
                  >${fe[L]}</button>
                `).join("")}
            </div>
            <span class="yarp-hint-text yarp-hint-desktop">Swipe any puck · Click target dot · Keys 1–4 + Arrows</span>
            <span class="yarp-hint-text yarp-hint-touch">Swipe any puck · Tap a dot</span>
          </div>

          ${A&&S?`
            <div class="yarp-gate-overlay">
              <div class="yarp-gate-box">
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>${o(n("daily_num",{n:c}))}</span>
                <h2>${o(n("sign_in_for_daily"))}</h2>
                <p>${o(n("daily_gate_sub"))}</p>
                ${P?`<p style="color:#c83e2b;font-size:0.8rem;margin:-6px 0 12px;">${P}</p>`:""}
                <div class="yarp-auth-stack">
                  <button class="yarp-auth-btn yarp-auth-apple" id="btnSignInApple" ${k||!S?"disabled":""}>${o(k?n("signing_in"):n("sign_in_apple"))}</button>
                  <button class="yarp-auth-btn yarp-auth-google" id="btnSignInGoogle" ${k||!S?"disabled":""}>${o(k?n("signing_in"):n("sign_in_google"))}</button>
                  <button class="y-btn" id="btnGoFreeFromGate">${o(n("play_free_instead"))}</button>
                </div>
              </div>
            </div>
          `:b&&S?`
            <div class="yarp-start-overlay">
              <div class="yarp-start-box">
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>${o(n("daily_num",{n:c}))} · ${o(W(e.tier))}</span>
                <h2>${o(n("optimal"))}: ${C}</h2>
                <button class="y-btn y-btn-primary yarp-start-cta" id="btnStartDaily">${o(n("start_daily",{tier:W(e.tier)}))}</button>
              </div>
            </div>
          `:e.paused&&!e.solved&&!Y?`
            <div class="ttl-pause-overlay">
              <div class="ttl-pause-box">
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>${e.mode==="daily"?`Daily #${c} · ${ie[e.tier].label}`:`Free Play · ${ie[e.tier].label}`}</span>
                <h2>${o(n("paused"))}</h2>
                <p><strong>${he(y)}</strong></p>
                <button type="button" class="ttl-pause-resume-btn" id="btnResumeGame">${Nt} ${o(n("resume"))}</button>
              </div>
            </div>
          `:e.solved&&w?`
            <div class="yarp-victory-overlay">
              <div class="yarp-victory-box ${j?"perfect":""}">
                <span class="tag" style="color:${j?"#f6c963":"#7dd3fc"};">
                  ${j?"★ Optimal Solution!":`Solved (+${l-C} over optimal)`}
                </span>
                <div class="yarp-score-big">${_.toLocaleString()} pts</div>
                <div class="yarp-victory-meta">
                  <span>Path ${l}/${C}</span>
                  <span>Time ${he(y)}</span>
                  <span>${e.undos===0&&e.resets===0?"Clean":[e.undos>0?`${e.undos} undo${e.undos===1?"":"s"}`:"",e.resets>0?`${e.resets} reset${e.resets===1?"":"s"}`:""].filter(Boolean).join(" · ")}</span>
                </div>
                ${D&&e.mode==="daily"?`<div class="yarp-victory-status">${o(D)}</div>`:""}
                <div class="yarp-victory-actions">
                  ${_e?`<button class="y-btn y-btn-cyan" id="btnVictoryNextDaily">${o(n("play_tier",{tier:W(_e)}))}</button>`:e.mode==="free"?`<button class="y-btn y-btn-cyan" id="btnVictoryNextFree">${o(n("new_board"))}</button>`:""}
                  <button class="y-dark-btn ttl-inline-share-btn" id="btnVictoryCopy">${Ze} ${o(n("share_result"))}</button>
                  ${e.mode==="free"&&!j?`<button class="y-dark-btn" id="btnVictoryRetry">${o(n("retry_board"))}</button>`:""}
                  ${e.canShowFreeOptimal()&&!j?`<button class="y-dark-btn" id="btnVictoryShowOptimal">★ ${o(n("show_optimal"))}</button>`:""}
                  <button class="y-dark-btn" id="btnDismissVictory">${o(n("view_board"))}</button>
                </div>
              </div>
            </div>
          `:""}
        </section>

        <aside class="yarp-side">
          <div class="yarp-card ttl-desktop-only-switcher">
            <div class="yarp-mode-tabs" role="tablist">
              <button class="yarp-mode-tab ${e.mode==="daily"?"active":""}" data-mode="daily" role="tab">
                ${e.signedInUser?"":"🔒 "}${o(n("daily_num",{n:c}))}
              </button>
              <button class="yarp-mode-tab ${e.mode==="free"?"active":""}" data-mode="free" role="tab">${o(n("free_play"))}</button>
            </div>

            <div class="yarp-tier-grid">
              ${["easy","medium","hard"].map(f=>{const L=!!(e.signedInUser||!S&&e.mode==="daily"),se=e.mode==="daily"&&L?a[f]:null,ve=W(f),ae=se?`✓ ${se.moves}/${se.optimal}`:`${ie[f].minOptimal}–${ie[f].maxOptimal}`;return`
                    <button class="yarp-tier-btn ${e.tier===f?"active":""} ${se?"done":""}" data-tier="${f}">
                      <span class="yarp-tier-name">${o(ve)}</span>
                      <span class="yarp-tier-sub">${ae}</span>
                    </button>
                  `}).join("")}
            </div>

            <div class="yarp-daily-foot">
              ${e.mode==="daily"?`<span>Sweep: <strong>${e.signedInUser||!S?Object.values(a).filter(Boolean).length:0}/3</strong></span>
                     <span class="mono">Next in <strong id="yarpCountdown">${Ye(We())}</strong></span>`:`<span class="mono">Seed: <strong>${e.board.seed}</strong></span>
                     <span>No sign-in required</span>`}
            </div>

            ${e.mode==="daily"?`<div class="yarp-yesterday-link">
                     <span style="font-size:0.8rem;font-weight:600;color:var(--ink);">${o(n("yesterday_optimal"))}</span>
                     <button class="y-btn" id="btnOpenYesterday" style="padding:5px 10px;font-size:0.78rem;">${o(n("replay"))}</button>
                   </div>`:""}
          </div>

          ${e.solved?`
            <div class="yarp-card yarp-result-card ${j?"perfect":""}">
              <span class="tag" style="color:${j?"#f6c963":"#7dd3fc"};">
                ${j?"★ Optimal Solution!":`Solved (+${l-C} over optimal)`}
              </span>
              <div class="yarp-score-big">${_.toLocaleString()} pts</div>
              <div class="yarp-result-meta">
                <span>Moves: ${l}/${C}</span>
                <span>Time: ${he(y)}</span>
                <span>${e.resets===0?"Clean (0 resets)":`${e.resets} reset${e.resets===1?"":"s"}`}</span>
              </div>
              ${D&&e.mode==="daily"?`<div style="font-size:0.76rem;color:#93c5fd;margin:-4px 0 10px;">${D}</div>`:""}
              <div class="yarp-result-actions">
                <button class="y-btn y-btn-cyan ttl-inline-share-btn" id="btnCopyShare">${Ze} ${o(n("share_result"))}</button>
                ${_e?`<button class="y-dark-btn" id="btnNextDaily">${o(n("play_tier",{tier:W(_e)}))}</button>`:e.mode==="free"?`${j?"":`<button class="y-dark-btn" id="btnRetryFree">${o(n("retry_board"))}</button>`}
                         <button class="y-dark-btn" id="btnNextFree">${o(n("new_board"))}</button>`:""}
              </div>
            </div>
          `:""}

          ${e.mode==="daily"?`
          <div class="yarp-card">
            <div class="yarp-card-head">
              <h3>${o(n("daily_num",{n:c}))} · ${o(W(e.tier))}</h3>
              <span class="tag">${zt(M,$t())}</span>
            </div>
            <div class="yarp-lb-list">
              ${g?`<p style="margin:4px 0;font-size:0.84rem;color:var(--muted);">${o(n("loading_standings"))}</p>`:M?G.length===0?`<p style="margin:4px 0;font-size:0.84rem;color:var(--muted);">${o(n("no_clears_yet"))}</p>`:G.map(f=>`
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
              <h3>${o(n("free_play"))}</h3>
              <span class="tag">Seed ${e.board.seed}</span>
            </div>
            <p>${o(n("free_practice_sub",{n:c,done:ze}))}</p>
            <div class="ttl-free-hook-actions">
              <button class="y-btn y-btn-primary" data-mode="daily">${o(n("play_daily_num",{n:c}))}</button>
              <button class="y-btn" id="btnShareLink">${o(n("copy_challenge_link"))}</button>
            </div>
          </div>`}

          <div class="yarp-card">
            <div class="yarp-card-head">
              <h3>${o(n("your_daily_stats"))}</h3>
              <button class="y-btn" id="btnOpenCabinet" style="padding:4px 9px;font-size:0.74rem;">
                ${o(n("badges"))} ${ue.filter(f=>!!e.getStudioState().earnedIds[f.id]).length}/${ue.length}
              </button>
            </div>
            <div class="yarp-stats-grid">
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${h.currentStreak}</div><div class="yarp-stat-lbl">Streak</div></div>
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${h.totalSolved}</div><div class="yarp-stat-lbl">Solved</div></div>
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${h.perfectSolves}</div><div class="yarp-stat-lbl">Optimal</div></div>
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${h.tripleSweeps}</div><div class="yarp-stat-lbl">Sweeps</div></div>
            </div>
            <div class="yarp-token-strip" id="tokenStrip" title="Click to view all achievements">
              ${ue.slice(0,6).map(f=>{const L=!!e.getStudioState().earnedIds[f.id];return`<span class="yarp-mini-token" title="${f.name}: ${L?f.flavor:f.criteria}">${De(f,L,38)}</span>`}).join("")}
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
      ${ut()}
      ${lt()}
      ${nt()}
      ${Yt({gameId:"yarp",open:ee,step:ne})}
      ${Wt({open:q,scope:F,input:q?Te():null,summary:q?et(s,c):null,copied:U,savedImage:re})}
      ${Ht(Y)}
      ${dt()}
    `,ht()}function ht(){i.querySelectorAll("[data-puck]").forEach(l=>{const y=Number(l.dataset.puck);l.addEventListener("pointerdown",_=>{_.stopPropagation(),!(e.solved||e.isBoardBlocked())&&(be=y,Ne=_.clientX,Fe=_.clientY,e.selectPuck(y)&&(T.play("select"),r()))})}),i.querySelectorAll("[data-pick]").forEach(l=>{l.addEventListener("click",()=>{e.selectPuck(Number(l.dataset.pick))&&(T.play("select"),r())})}),i.querySelectorAll("[data-dest]").forEach(l=>{l.addEventListener("click",()=>{pe(e.selectedPuck,Number(l.dataset.dest))})}),i.querySelector("#btnPauseGame")?.addEventListener("click",()=>{e.pause()&&r()}),i.querySelector("#btnResumeGame")?.addEventListener("click",()=>{e.resume()&&r()}),i.querySelector("#btnUndo")?.addEventListener("click",()=>{e.undo()&&(T.play("undo"),r())}),i.querySelector("#btnReset")?.addEventListener("click",()=>{const l=e.moveLog.length,y=e.elapsedSec;e.resetSameBoard()&&(B("game_restarted",{game_id:"yarp",mode:e.mode,tier:e.tier,moves_before_reset:l,elapsed_sec:y}),T.play("undo"),r())}),i.querySelector("#btnMute")?.addEventListener("click",()=>{T.toggleMute(),r()}),i.querySelector("#btnStartDaily")?.addEventListener("click",()=>{Ge()}),i.querySelector("#btnQuickSignIn")?.addEventListener("click",()=>{P=null,e.openDailyTier(),r()}),i.querySelector("#btnSignInApple")?.addEventListener("click",async()=>{B("dotd_cta_tapped",{game_id:"yarp",provider:"apple"}),k=!0,P=null,r();try{await _t(),B("sign_in_completed",{game_id:"yarp",provider:"apple"})}catch(l){const y=l instanceof Error?l.message:"Apple sign-in failed.";B("sign_in_failed",{game_id:"yarp",provider:"apple",error_code:y}),P=y}finally{k=!1,r()}}),i.querySelector("#btnSignInGoogle")?.addEventListener("click",async()=>{B("dotd_cta_tapped",{game_id:"yarp",provider:"google"}),k=!0,P=null,r();try{await Mt(),B("sign_in_completed",{game_id:"yarp",provider:"google"})}catch(l){const y=l instanceof Error?l.message:"Google sign-in failed.";B("sign_in_failed",{game_id:"yarp",provider:"google",error_code:y}),P=y}finally{k=!1,r()}}),i.querySelector("#btnOpenProfile")?.addEventListener("click",()=>{z()}),i.querySelector("#btnCloseProfile")?.addEventListener("click",()=>{N=!1,r()}),i.querySelector("#btnCancelProfile")?.addEventListener("click",()=>{N=!1,r()}),i.querySelector("#profileBackdrop")?.addEventListener("click",l=>{l.target.id==="profileBackdrop"&&(N=!1,r())}),i.querySelector("#inputProfileName")?.addEventListener("input",l=>{H=l.target.value,K=null;const y=i.querySelector(".yarp-profile-preview-name");y&&(y.textContent=H.trim()||$?.name||"")}),i.querySelector("#btnRandomHandle")?.addEventListener("click",()=>{H=Pt(),K=null,r()}),i.querySelectorAll("[data-avatar-style]").forEach(l=>{l.addEventListener("click",()=>{V=l.dataset.avatarStyle,r()})}),i.querySelector("#btnSaveProfile")?.addEventListener("click",async()=>{if(!$||X)return;const l=Bt(H);if(!l.ok){K=l.error,r();return}X=!0,K=null,r();try{const y=J[V]||await Qe($.uid,V),_=$.name,A=$.photoUrl,b=await At($,{name:l.value,photoUrl:y});B("profile_updated",{game_id:"yarp",changed_name:b.name!==_,changed_avatar:b.photoUrl!==A}),$=b,e.setSignedInUser({uid:b.uid,email:b.email,name:b.name,photoUrl:b.photoUrl,nameIsGenerated:b.nameIsGenerated,photoIsGenerated:b.photoIsGenerated,provider:b.provider}),N=!1,r()}catch(y){K=y instanceof Error?y.message:"Unable to save profile."}finally{X=!1,r()}}),i.querySelector("#btnSignOut")?.addEventListener("click",async()=>{await He()}),i.querySelector("#btnGoFreeFromGate")?.addEventListener("click",()=>{e.setMode("free"),r()}),i.querySelector("#btnOpenTutorial")?.addEventListener("click",()=>{ne=0,ee=!0,B("tutorial_opened",{game_id:"yarp",step_reached:1}),r()}),i.querySelector("#btnCloseTutorial")?.addEventListener("click",()=>{ee=!1,r()}),i.querySelector("#btnTutDone")?.addEventListener("click",()=>{ee=!1,B("tutorial_completed",{game_id:"yarp",step_reached:3}),r()}),i.querySelector("#btnTutPrev")?.addEventListener("click",()=>{ne=Math.max(0,ne-1),r()}),i.querySelector("#btnTutNext")?.addEventListener("click",()=>{ne=Math.min(2,ne+1),r()}),i.querySelectorAll("[data-tut-step]").forEach(l=>{l.addEventListener("click",()=>{ne=Number(l.dataset.tutStep),r()})}),i.querySelector("#tutorialBackdrop")?.addEventListener("click",l=>{l.target.id==="tutorialBackdrop"&&(ee=!1,r())}),i.querySelector("#btnConfirmKeepPlaying")?.addEventListener("click",Ae),i.querySelector("#switchConfirmBackdrop")?.addEventListener("click",l=>{l.target.id==="switchConfirmBackdrop"&&Ae()}),i.querySelector("#btnConfirmProceed")?.addEventListener("click",()=>{const l=Y?.onConfirm;Y=null,l?.()}),i.querySelectorAll("[data-mode]").forEach(l=>{l.addEventListener("click",()=>{const y=e.mode,_=l.dataset.mode;if(_===y)return;const A=_==="daily"?`Daily #${c}`:"Free Play";Be(A,`Switch to ${A}`,()=>{_==="daily"?e.setMode("daily")&&(B("mode_changed",{game_id:"yarp",from_mode:y,to_mode:"daily",tier:e.tier}),e.isDailyGated()&&!ge&&(ge=!0,B("dotd_cta_shown",{game_id:"yarp",tier:e.tier})),D=null,w=!1,window.history.replaceState({},"",Je(Xe(),"/yarp/")),r(),ce(!0)):e.setMode("free")&&(B("mode_changed",{game_id:"yarp",from_mode:y,to_mode:"free",tier:e.tier}),w=!1,r())})})}),i.querySelectorAll("[data-tier]").forEach(l=>{l.addEventListener("click",()=>{const y=e.tier,_=l.dataset.tier;if(_===y)return;const A=ie[_].label;Be(A,`Switch to ${A}`,()=>{e.setTier(_)&&(B("tier_changed",{game_id:"yarp",mode:e.mode,from_tier:y,to_tier:_}),D=null,w=!1,r(),ce(!0))})})});const a=()=>{Be("a new board","Deal New Board",()=>{const y=e.solved,_=e.moveLog.length;w=!1,e.dealNewFreeBoard(),B("game_new_free_deal",{game_id:"yarp",tier:e.tier,prev_solved:y,prev_moves:_}),r()})};i.querySelector("#btnNewFree")?.addEventListener("click",a),i.querySelector("#btnNextFree")?.addEventListener("click",a),i.querySelector("#btnVictoryNextFree")?.addEventListener("click",a),i.querySelector("#btnShareLink")?.addEventListener("click",l=>{const y=`${window.location.origin}/yarp/?seed=${encodeURIComponent(e.board.seed)}&tier=${e.tier}`;navigator.clipboard?.writeText(y),l.currentTarget.textContent="✓ Link Copied"});const h=()=>{e.solved&&(F="puzzle",U=!1,re=!1,q=!0,r())};if(i.querySelector("#btnCopyShare")?.addEventListener("click",h),i.querySelector("#btnVictoryCopy")?.addEventListener("click",h),q){const l=Te(),y=et(s,c);Vt({root:i,open:q,scope:F,input:l,summary:y,onClose:()=>{q=!1,r()},onScopeChange:_=>{F=_,U=!1,re=!1,r()},onCopied:()=>{U=!0,r(),window.setTimeout(()=>{q&&(U=!1,r())},1800)},onSavedImage:()=>{re=!0,r(),window.setTimeout(()=>{q&&(re=!1,r())},1800)},onTrackShare:()=>{const _=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0;B("share_game",{game_id:"yarp",mode:e.mode,tier:e.tier,score:_})}})}const u=()=>{w=!1,D=null,e.openDailyTier(),r(),ce(!0)};i.querySelector("#btnNextDaily")?.addEventListener("click",u),i.querySelector("#btnVictoryNextDaily")?.addEventListener("click",u);const E=()=>{e.resetSameBoard()&&(w=!1,T.play("undo"),r())};i.querySelector("#btnRetryFree")?.addEventListener("click",E),i.querySelector("#btnVictoryRetry")?.addEventListener("click",E),i.querySelector("#btnDismissVictory")?.addEventListener("click",()=>{w=!1,r()}),i.querySelector("#btnOpenYesterday")?.addEventListener("click",()=>{Ce="yesterday",Q=!0,Ke(e.tier),B("yesterday_solution_opened",{game_id:"yarp",tier:e.tier,mode:"daily"}),r()});const C=()=>{e.canShowFreeOptimal()&&(te(),Ce="free",I=e.board,x=0,Q=!0,w=!1,B("yesterday_solution_opened",{game_id:"yarp",tier:e.tier,mode:"free"}),r())};i.querySelector("#btnShowFreeOptimal")?.addEventListener("click",C),i.querySelector("#btnVictoryShowOptimal")?.addEventListener("click",C),i.querySelector("#btnCloseYesterday")?.addEventListener("click",()=>{te(),Q=!1,r()}),i.querySelector("#yesterdayBackdrop")?.addEventListener("click",l=>{l.target.id==="yesterdayBackdrop"&&(te(),Q=!1,r())}),i.querySelectorAll("[data-ytier]").forEach(l=>{l.addEventListener("click",()=>{Ke(l.dataset.ytier),r()})}),i.querySelector("#btnYPrev")?.addEventListener("click",()=>{te(),x>0&&(x-=1,T.play("undo"),r())}),i.querySelector("#btnYNext")?.addEventListener("click",()=>{te(),I&&x<I.optimalMoves.length&&(x+=1,T.play("bump"),r())}),i.querySelector("#btnYPlay")?.addEventListener("click",pt),i.querySelector("#btnOpenCabinet")?.addEventListener("click",()=>{Z=!0,r()}),i.querySelector("#tokenStrip")?.addEventListener("click",()=>{Z=!0,r()}),i.querySelector("#btnCloseCabinet")?.addEventListener("click",()=>{Z=!1,r()}),i.querySelector("#cabinetBackdrop")?.addEventListener("click",l=>{l.target.id==="cabinetBackdrop"&&(Z=!1,r())})}window.addEventListener("pointerup",a=>{if(be===null)return;const h=a.clientX-Ne,u=a.clientY-Fe,E=be;if(be=null,Math.hypot(h,u)<20)return;const C=Math.abs(h)>Math.abs(u)?h>0?1:3:u>0?2:0;pe(E,C)}),window.addEventListener("keydown",a=>{if(a.target?.tagName==="INPUT"){a.key==="Escape"&&N&&(N=!1,r());return}if(ee){a.key==="Escape"&&(ee=!1,r());return}if(N){a.key==="Escape"&&(N=!1,r());return}if(Z){a.key==="Escape"&&(Z=!1,r());return}if(Q){a.key==="Escape"&&(te(),Q=!1,r());return}if(q){a.key==="Escape"&&(q=!1,r());return}if(Y){a.key==="Escape"&&Ae();return}if(e.paused&&!e.solved){(a.key==="Enter"||a.key===" "||a.key==="Escape")&&(a.preventDefault(),e.resume()&&r());return}if(e.dailyPendingStart&&!e.isDailyGated()&&S){(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),Ge());return}if(e.isBoardBlocked())return;if(["1","2","3","4"].includes(a.key)){e.selectPuck(Number(a.key)-1)&&(T.play("select"),r());return}const h=a.key.toLowerCase();a.key==="ArrowUp"||h==="w"?(a.preventDefault(),pe(e.selectedPuck,0)):a.key==="ArrowRight"||h==="d"?(a.preventDefault(),pe(e.selectedPuck,1)):a.key==="ArrowDown"||h==="s"?(a.preventDefault(),pe(e.selectedPuck,2)):a.key==="ArrowLeft"||h==="a"?(a.preventDefault(),pe(e.selectedPuck,3)):h==="z"?e.undo()&&(T.play("undo"),r()):h==="r"&&e.resetSameBoard()&&(T.play("undo"),r())}),window.setInterval(()=>{const a=e.tickElapsed(),h=document.getElementById("yarpClock");h&&!e.solved&&!e.isBoardBlocked()&&(h.textContent=he(a));const u=document.getElementById("yarpCountdown");u&&(u.textContent=Ye(We()))},500),qt({shouldPause:()=>e.canPause()&&!Y&&!ee&&!N&&!Z&&!Q&&!k,onPause:()=>{e.pause()&&r()}}),Ut({mountedDateKey:s,isMidAttempt:()=>!e.solved&&!e.isBoardBlocked()&&e.moveLog.length>0}),kt(()=>{r()}),r()}const it=document.getElementById("yarp-root");it&&ts(it);
