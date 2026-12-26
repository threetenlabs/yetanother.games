import{S as yt,D as mt,A as he,r as De}from"./dailyStore.MboajcIZ.js";import{a as vt,g as ft,b as gt,s as bt,f as ye,x as Ye,y as We,c as St,e as l,h as c,o as de,r as kt,t as C,A as $t,m as wt,n as Mt,z as _t,u as He,B as Pt,q as Lt,C as Et,G as je,D as Ve,l as Je,j as Xe,E as Ct,F as Qe,H as Bt,I as Dt}from"./i18n.yZmioEQM.js";import{m as It,h as At,r as xt,p as D,w as Tt,a as qt,C as Ut,P as Ot,b as Nt,S as Ze,c as Gt,d as Kt,e as Ft,f as Rt,g as zt,i as Yt,j as Wt,k as Ht,l as et,n as jt}from"./rng.BQqMyxLf.js";import{r as Vt}from"./headerAuth.BVFdTIbs.js";const m=8,me=[{index:0,name:"Up",dr:-1,dc:0,wallBit:1,oppBit:4},{index:1,name:"Right",dr:0,dc:1,wallBit:2,oppBit:8},{index:2,name:"Down",dr:1,dc:0,wallBit:4,oppBit:1},{index:3,name:"Left",dr:0,dc:-1,wallBit:8,oppBit:2}],z={easy:{label:"Easy",minOptimal:4,maxOptimal:5,multiplier:1,timeDecay:90},medium:{label:"Medium",minOptimal:6,maxOptimal:7,multiplier:1.5,timeDecay:160},hard:{label:"Hard",minOptimal:8,maxOptimal:11,multiplier:2,timeDecay:260}},tt=[{id:0,name:"Target",symbol:"★",key:"1",color:"#f43f5e"},{id:1,name:"Cyan",symbol:"2",key:"2",color:"#38bdf8"},{id:2,name:"Emerald",symbol:"3",key:"3",color:"#10b981"},{id:3,name:"Amber",symbol:"4",key:"4",color:"#f59e0b"}];function ce(r){return`YARP-${r}`}function _e(r,t,s,o){const d=me[o];let p=t[s],v=Math.floor(p/m),e=p%m;for(;!(r[p]&d.wallBit);){const b=v+d.dr,S=e+d.dc;if(b<0||b>=m||S<0||S>=m)break;const P=b*m+S;if(t[0]===P||t[1]===P||t[2]===P||t[3]===P)break;v=b,e=S,p=P}return p}function Jt(r,t,s,o=11){if(t[0]===s)return[];const d=(O,B,M,I)=>O<<18|B<<12|M<<6|I,p=d(t[0],t[1],t[2],t[3]),v=new Set([p]),e=[p],b=[-1],S=[-1],P=[-1],$=[-1],K=[-1],R=[0];let g=0;const _=[0,0,0,0];for(;g<e.length;){const O=e[g],B=R[g];if(B>=o){g++;continue}_[0]=O>>>18&63,_[1]=O>>>12&63,_[2]=O>>>6&63,_[3]=O&63;for(let M=0;M<4;M++){const I=_[M];for(let G=0;G<4;G++){const T=_e(r,_,M,G);if(T===I)continue;const ae=M===0?T:_[0],N=M===1?T:_[1],H=M===2?T:_[2],j=M===3?T:_[3],V=d(ae,N,H,j);if(v.has(V))continue;v.add(V);const J=e.length;if(e.push(V),b.push(g),S.push(M),P.push(G),$.push(I),K.push(T),R.push(B+1),M===0&&T===s){const F=[];let Y=J;for(;Y>0;)F.push({puck:S[Y],dir:P[Y],from:$[Y],to:K[Y]}),Y=b[Y];return F.reverse(),F}if(v.size>55e3)return null}}g++}return null}function Pe(r,t){const s=z[t];for(let o=0;o<120;o++){const d=It(At(`${r}::yarp-v1::${t}::${o}`)),p=new Uint8Array(m*m),v=(g,_,O,B,M,I)=>{p[g*m+_]|=O;const G=g+M,T=_+I;G>=0&&G<m&&T>=0&&T<m&&(p[G*m+T]|=B)};for(let g=0;g<m;g++)p[g]|=1,p[(m-1)*m+g]|=4,p[g*m]|=8,p[g*m+(m-1)]|=2;const e=new Set;let b=0;for(;e.size<7&&b<60;){b++;const g=1+Math.floor(d()*(m-2)),_=1+Math.floor(d()*(m-2)),O=g*m+_;if(e.has(O))continue;e.add(O);const B=d()<.5?me[0]:me[2],M=d()<.5?me[1]:me[3];v(g,_,B.wallBit,B.oppBit,B.dr,B.dc),v(g,_,M.wallBit,M.oppBit,M.dr,M.dc)}for(let g=0;g<4;g++){const _=1+Math.floor(d()*(m-3));g===0?v(0,_,2,8,0,1):g===1?v(m-1,_,2,8,0,1):g===2?v(_,0,4,1,1,0):v(_,m-1,4,1,1,0)}const S=Array.from(e),P=S[Math.floor(d()*S.length)],$=[];for(;$.length<4;){const g=Math.floor(d()*(m*m));g===P||$.includes(g)||$.push(g)}const K=[$[0],$[1],$[2],$[3]],R=Jt(p,K,P,s.maxOptimal);if(R&&R.length>=s.minOptimal&&R.length<=s.maxOptimal){const g=new Set(R.map(_=>_.puck)).size;if(t==="easy"||g>=2)return{seed:r,tier:t,size:m,walls:p,startPositions:K,goal:P,optimalMoves:R}}}return Pe(`${r}-fb`,"easy")}function Xt(r){const t=z[r.tier],s=Math.max(0,r.moves-r.optimal),o=4e3,d=Math.round(5e3*Math.exp(-s*.32)),p=Math.round(3e3*Math.exp(-Math.max(0,r.elapsedSec)/t.timeDecay)),v=Math.max(0,r.undos??0),e=Math.min(1400,Math.max(0,r.resets)*150+v*100),b=Math.max(1e3,o+d+p-e),S=Math.round(b*t.multiplier);return{baseScore:o,moveBonus:d,timeBonus:p,resetPenalty:e,tierMultiplier:t.multiplier,total:S,overOptimal:s,isPerfect:s===0}}const st="ttl_yarp_free_session_v1",Ie="ttl_signed_in_hint_v1",Qt="ttl_yarp_daily_wip_v1_",at="ttl_yarp_active_daily_tier_v1";function Ae(r){return r==="medium"||r==="hard"?r:"easy"}class Zt{constructor(t){this.signedInUser=null,this.selectedPuck=0,this.moveLog=[],this.totalMoves=0,this.undoStack=[],this.undos=0,this.resets=0,this.solved=!1,this.paused=!1,this.dailyPendingStart=!1,this.lockedCompletion=null,this.freeSolvedScore=null,this.freeSolvedSec=0,this.accumulatedMs=0,this.elapsedSec=0,this.dateKey=t.dateKey,this.store=t.store,this.local="localStorage"in t?t.localStorage??null:typeof localStorage<"u"?localStorage:null,this.session="sessionStorage"in t?t.sessionStorage??null:typeof sessionStorage<"u"?sessionStorage:null,this.now=t.now??(()=>Date.now()),this.studio=t.studio??new yt({storage:this.local,now:this.now}),this.seedFactory=t.seedFactory??(()=>xt("YARP"));const s=t.sharedSeed||null,o=s?null:this.loadSavedFreeSession(),d=this.readSessionHint();this.mode=s?"free":d?"daily":"free",this.tier=s?Ae(t.sharedTier):this.mode==="daily"?this.pickInitialDailyTier():o?.tier??"easy";const p=this.mode==="daily"?ce(this.dateKey):s??o?.seed??this.seedFactory();this.board=Pe(p,this.tier),this.positions=[...this.board.startPositions],this.startMs=this.now(),this.loadBoard(p)}isDailyGated(){return this.mode==="daily"&&!this.signedInUser}isBoardBlocked(){return this.isDailyGated()||this.dailyPendingStart||this.paused}canPause(){return this.solved||this.isDailyGated()||this.dailyPendingStart||this.paused?!1:this.mode==="daily"?this.startMs>0:this.moveLog.length>0}hasInProgressAttempt(){return this.solved||this.isDailyGated()||this.dailyPendingStart?!1:this.mode==="daily"?this.startMs>0||this.accumulatedMs>0||this.moveLog.length>0:this.moveLog.length>0}pause(){return this.canPause()?(this.startMs>0&&(this.accumulatedMs+=Math.max(0,this.now()-this.startMs),this.startMs=0),this.paused=!0,this.elapsedSec=Math.max(0,Math.floor(this.accumulatedMs/1e3)),this.persistCurrentProgress(),!0):!1}resume(){return!this.paused||this.solved||this.isDailyGated()||this.dailyPendingStart?!1:(this.paused=!1,this.startMs=this.now(),this.persistCurrentProgress(),!0)}getActiveElapsedMs(){return this.startMs>0&&!this.paused&&!this.solved?this.accumulatedMs+Math.max(0,this.now()-this.startMs):this.accumulatedMs}startDailyAttempt(){if(this.mode!=="daily"||!this.signedInUser||this.solved||!this.dailyPendingStart)return!1;const t=this.store.getOrStartWip(this.dateKey,this.tier);return this.dailyPendingStart=!1,this.paused=!1,this.accumulatedMs=0,this.startMs=t.startedAtMs,this.resets=t.resets,this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3)),this.saveActiveDailyTier(this.tier),this.persistCurrentProgress(),!0}pickInitialDailyTier(){const t=this.store.getDayCompletions(this.dateKey),s=this.readActiveDailyTier();if(s&&!t[s])return s;for(const o of["easy","medium","hard"])if(!t[o]&&this.store.getWip(this.dateKey,o))return o;return t.easy?t.medium?"hard":"medium":"easy"}getDayCompletions(){return this.store.getDayCompletions(this.dateKey)}getStats(){return this.store.getStats()}getStudioState(){return this.studio.getState()}readSessionHint(){if(!this.local)return!1;try{return this.local.getItem(Ie)==="1"}catch{return!1}}writeSessionHint(t){if(this.local)try{t?this.local.setItem(Ie,"1"):this.local.removeItem(Ie)}catch{}}readActiveDailyTier(){if(!this.session)return null;try{const t=this.session.getItem(at);if(!t)return null;const s=JSON.parse(t);if(s.dateKey===this.dateKey&&s.tier)return Ae(s.tier)}catch{}return null}saveActiveDailyTier(t){if(this.session)try{this.session.setItem(at,JSON.stringify({dateKey:this.dateKey,tier:t}))}catch{}}dailyWipKey(t=this.tier){return`${Qt}${this.dateKey}_${t}`}loadDailyWipProgress(t=this.tier){if(!this.local)return null;try{const s=this.local.getItem(this.dailyWipKey(t));if(!s)return null;const o=JSON.parse(s);if(o.seed&&Array.isArray(o.moveLog))return{seed:o.seed,tier:t,moveLog:o.moveLog,selectedPuck:typeof o.selectedPuck=="number"?o.selectedPuck:0,undos:typeof o.undos=="number"?o.undos:0,totalMoves:typeof o.totalMoves=="number"?o.totalMoves:void 0,resets:typeof o.resets=="number"?o.resets:0,accumulatedMs:typeof o.accumulatedMs=="number"?o.accumulatedMs:void 0,runningSinceMs:typeof o.runningSinceMs=="number"?o.runningSinceMs:void 0}}catch{}return null}clearDailyWipProgress(t=this.tier){if(this.local)try{this.local.removeItem(this.dailyWipKey(t))}catch{}}persistCurrentProgress(){if(this.mode==="daily"){if(!this.local||this.solved||this.dailyPendingStart||this.isDailyGated())return;try{const t={seed:this.board.seed,tier:this.tier,moveLog:this.moveLog.map(s=>({puck:s.puck,dir:s.dir})),selectedPuck:this.selectedPuck,undos:this.undos,totalMoves:this.totalMoves,resets:this.resets,accumulatedMs:this.accumulatedMs,runningSinceMs:this.paused?0:this.startMs};this.local.setItem(this.dailyWipKey(this.tier),JSON.stringify(t))}catch{}}else this.saveFreeSession(this.board.seed,this.tier)}replaySavedMoves(t){const s=[...this.board.startPositions],o=[],d=[];let p=0;for(const v of t.moveLog){if(v.puck<0||v.puck>3||v.dir<0||v.dir>3)break;const e=s[v.puck],b=_e(this.board.walls,s,v.puck,v.dir);if(b===e)break;d.push({positions:[...s],moveLog:o.slice(),selectedPuck:p}),s[v.puck]=b,p=v.puck,o.push({puck:v.puck,dir:v.dir,from:e,to:b})}this.positions=s,this.moveLog=o,this.undoStack=d,this.undos=t.undos??0,this.totalMoves=typeof t.totalMoves=="number"?Math.max(o.length,t.totalMoves):o.length+this.undos,this.selectedPuck=t.selectedPuck>=0&&t.selectedPuck<=3?t.selectedPuck:p}loadSavedFreeSession(){if(!this.session)return null;try{const t=this.session.getItem(st);if(!t)return null;const s=JSON.parse(t);if(s.seed)return{seed:s.seed,tier:Ae(s.tier),moveLog:Array.isArray(s.moveLog)?s.moveLog:[],selectedPuck:typeof s.selectedPuck=="number"?s.selectedPuck:0,undos:typeof s.undos=="number"?s.undos:0,totalMoves:typeof s.totalMoves=="number"?s.totalMoves:void 0,resets:typeof s.resets=="number"?s.resets:0,startedAtMs:typeof s.startedAtMs=="number"?s.startedAtMs:0,accumulatedMs:typeof s.accumulatedMs=="number"?s.accumulatedMs:void 0,runningSinceMs:typeof s.runningSinceMs=="number"?s.runningSinceMs:void 0}}catch{}return null}saveFreeSession(t,s){if(this.session)try{const o={seed:t,tier:s,moveLog:this.moveLog.map(d=>({puck:d.puck,dir:d.dir})),selectedPuck:this.selectedPuck,undos:this.undos,totalMoves:this.totalMoves,resets:this.resets,startedAtMs:this.startMs,accumulatedMs:this.accumulatedMs,runningSinceMs:this.paused?0:this.startMs};this.session.setItem(st,JSON.stringify(o))}catch{}}loadBoard(t){if(this.board=Pe(t,this.tier),this.positions=[...this.board.startPositions],this.selectedPuck=0,this.moveLog=[],this.totalMoves=0,this.undoStack=[],this.undos=0,this.paused=!1,this.accumulatedMs=0,this.freeSolvedScore=null,this.freeSolvedSec=0,this.mode==="daily")if(!!!(this.signedInUser||this.readSessionHint()))this.lockedCompletion=null,this.solved=!1,this.dailyPendingStart=!1,this.elapsedSec=0,this.resets=0;else{const o=this.store.getCompletion(this.dateKey,this.tier);if(o)if(this.lockedCompletion=o,this.solved=!0,this.dailyPendingStart=!1,this.elapsedSec=o.elapsedSec,this.resets=o.resets,o.finalPositions&&o.finalPositions.length===4)this.positions=[...o.finalPositions];else{const d=[...this.board.startPositions];d[0]=this.board.goal,this.positions=d}else if(this.signedInUser){this.lockedCompletion=null,this.solved=!1;const d=this.store.getWip(this.dateKey,this.tier);if(d){this.dailyPendingStart=!1,this.resets=d.resets;const p=this.loadDailyWipProgress(this.tier);p&&p.seed===this.board.seed&&typeof p.accumulatedMs=="number"?(this.accumulatedMs=p.accumulatedMs,p.runningSinceMs&&p.runningSinceMs>0?(this.startMs=p.runningSinceMs,this.paused=!1):(this.startMs=0,this.paused=!0)):(this.accumulatedMs=0,this.startMs=d.startedAtMs),this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3)),p&&p.seed===this.board.seed&&p.moveLog.length>0&&this.replaySavedMoves(p)}else this.dailyPendingStart=!0,this.startMs=this.now(),this.resets=0,this.elapsedSec=0}else{this.lockedCompletion=null,this.solved=!1;const d=this.store.getWip(this.dateKey,this.tier);if(this.dailyPendingStart=!d,d){this.startMs=d.startedAtMs,this.resets=d.resets,this.elapsedSec=Math.max(0,Math.floor((this.now()-this.startMs)/1e3));const p=this.loadDailyWipProgress(this.tier);p&&p.seed===this.board.seed&&p.moveLog.length>0&&this.replaySavedMoves(p)}else this.elapsedSec=0,this.resets=0}}else{this.lockedCompletion=null,this.solved=!1,this.dailyPendingStart=!1,this.resets=0,this.startMs=this.now(),this.elapsedSec=0;const s=this.loadSavedFreeSession();s&&s.seed===this.board.seed&&s.tier===this.tier&&s.moveLog.length>0&&(this.replaySavedMoves(s),this.resets=s.resets,s.startedAtMs&&s.startedAtMs>0&&(this.startMs=s.startedAtMs,this.elapsedSec=Math.max(0,Math.floor((this.now()-this.startMs)/1e3)))),this.saveFreeSession(this.board.seed,this.tier)}}setSignedInUser(t){const s=this.signedInUser?.uid??this.signedInUser?.name??null,o=t?.uid??t?.name??null;this.signedInUser=t,this.writeSessionHint(!!t),s!==o&&this.mode==="daily"&&this.loadBoard(ce(this.dateKey))}hydrateCloudCompletions(t){let s=!1;for(const o of["easy","medium","hard"]){const d=t[o];d&&!this.store.getCompletion(this.dateKey,o)&&(this.store.saveCompletion(d),s=!0)}s&&this.mode==="daily"&&this.loadBoard(ce(this.dateKey))}signInPreview(t,s="Helf"){this.setSignedInUser({uid:`test_${s}`,name:s,provider:t})}signOutPreview(){this.setSignedInUser(null)}setMode(t){if(t===this.mode)return!1;if(this.mode==="daily"&&this.hasInProgressAttempt()&&!this.paused&&this.pause(),this.mode=t,t==="daily")this.tier=this.pickInitialDailyTier(),this.loadBoard(ce(this.dateKey));else{const s=this.loadSavedFreeSession();s?(this.tier=s.tier,this.loadBoard(s.seed)):this.loadBoard(this.seedFactory())}return!0}setTier(t){if(t===this.tier)return!1;this.mode==="daily"&&this.hasInProgressAttempt()&&!this.paused&&this.pause(),this.tier=t,this.mode==="daily"&&this.saveActiveDailyTier(t);const s=this.mode==="daily"?ce(this.dateKey):this.seedFactory();return this.loadBoard(s),!0}dealNewFreeBoard(t){this.mode="free",this.loadBoard(t??this.seedFactory())}openDailyTier(t){this.mode="daily",this.tier=t??this.pickInitialDailyTier(),this.saveActiveDailyTier(this.tier),this.loadBoard(ce(this.dateKey))}selectPuck(t){return this.isBoardBlocked()||t<0||t>3||this.selectedPuck===t?!1:(this.selectedPuck=t,!0)}slide(t,s){if(this.solved||this.isBoardBlocked())return{moved:!1,solvedNow:!1,isPerfect:!1,puck:t,newlyEarned:[]};const o=this.positions[t],d=_e(this.board.walls,this.positions,t,s);if(d===o)return{moved:!1,solvedNow:!1,isPerfect:!1,puck:t,newlyEarned:[]};if(this.undoStack.push({positions:[...this.positions],moveLog:this.moveLog.slice(),selectedPuck:this.selectedPuck}),this.positions[t]=d,this.selectedPuck=t,this.moveLog.push({puck:t,dir:s,from:o,to:d}),this.totalMoves+=1,this.positions[0]===this.board.goal){this.solved=!0;const p=this.accumulatedMs+(this.startMs>0?Math.max(0,this.now()-this.startMs):0);this.accumulatedMs=p,this.elapsedSec=Math.max(1,Math.floor(p/1e3));const v=Xt({moves:this.moveLog.length,optimal:this.board.optimalMoves.length,elapsedSec:this.elapsedSec,resets:this.resets,undos:this.undos,tier:this.tier});let e=[];if(this.mode==="daily"){const b=!!this.store.getCompletion(this.dateKey,this.tier),S={dateKey:this.dateKey,tier:this.tier,moves:this.moveLog.length,optimal:this.board.optimalMoves.length,elapsedSec:this.elapsedSec,resets:this.resets,score:v.total,completedAt:new Date(this.now()).toISOString(),finalPositions:[...this.positions],movePucks:this.moveLog.map(P=>P.puck)};if(this.store.saveCompletion(S),this.clearDailyWipProgress(this.tier),this.lockedCompletion=this.store.getCompletion(this.dateKey,this.tier)??S,!b){const P=this.store.getDayCompletions(this.dateKey),$=!!(P.easy&&P.medium&&P.hard);e=this.studio.recordDailyCompletion({gameId:"yarp",dateKey:this.dateKey,tier:this.tier,moves:S.moves,optimal:S.optimal,elapsedSec:S.elapsedSec,resets:S.resets,isTripleSweep:$}).newlyEarned}}else this.freeSolvedScore=v.total,this.freeSolvedSec=this.elapsedSec;return{moved:!0,solvedNow:!0,isPerfect:v.isPerfect,puck:t,newlyEarned:e}}return this.persistCurrentProgress(),{moved:!0,solvedNow:!1,isPerfect:!1,puck:t,newlyEarned:[]}}undo(){if(this.solved||this.isBoardBlocked()||this.undoStack.length===0)return!1;const t=this.undoStack.pop();return this.positions=t.positions,this.moveLog=t.moveLog,this.selectedPuck=t.selectedPuck,this.undos+=1,this.totalMoves+=1,this.persistCurrentProgress(),!0}resetSameBoard(){if(this.isBoardBlocked()||this.solved&&this.mode==="daily"||!this.solved&&this.moveLog.length===0)return!1;if(this.mode==="daily"){const t=this.store.incrementWipReset(this.dateKey,this.tier);this.resets=t.resets}else this.solved?(this.solved=!1,this.freeSolvedScore=null,this.freeSolvedSec=0,this.startMs=this.now(),this.accumulatedMs=0,this.elapsedSec=0,this.resets=0,this.undos=0,this.totalMoves=0):this.resets+=1;return this.positions=[...this.board.startPositions],this.selectedPuck=0,this.moveLog=[],this.undoStack=[],this.persistCurrentProgress(),!0}tickElapsed(){return!this.solved&&!this.isBoardBlocked()&&(this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3))),this.elapsedSec}getDestinations(){const t=new Map,s=new Set;if(this.solved||this.isBoardBlocked())return{destMap:t,trailSet:s};for(const o of me){const d=_e(this.board.walls,this.positions,this.selectedPuck,o.index);if(d===this.positions[this.selectedPuck])continue;t.set(d,o.index);let p=Math.floor(this.positions[this.selectedPuck]/m),v=this.positions[this.selectedPuck]%m;const e=Math.floor(d/m),b=d%m;for(;p!==e||v!==b;){p+=o.dr,v+=o.dc;const S=p*m+v;S!==d&&s.add(S)}}return{destMap:t,trailSet:s}}}const be=['<svg class="yarp-shape-svg is-star" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1.8l3.09 6.26 6.91 1-5 4.87 1.18 6.88L12 17.56l-6.18 3.25L7 13.93 2 9.06l6.91-1L12 1.8z"/></svg>','<svg class="yarp-shape-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6.2" fill="currentColor"/></svg>','<svg class="yarp-shape-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1.6" fill="currentColor"/></svg>','<svg class="yarp-shape-svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 5.2L19.4 18H4.6L12 5.2z"/></svg>'];function es(r){const t=new mt("yarp"),s=vt(),o=ft(s),d=gt(s),p=Math.max(1,d-1),v=new URLSearchParams(window.location.search),e=new Zt({dateKey:s,store:t,sharedSeed:v.get("seed"),sharedTier:v.get("tier")});let b=!1,S=!1,P=null,$=null,K=[],R=null,g=!0,_=!1,O=0,B=null,M=!1,I=!1,G="puzzle",T=!1,ae=!1,N=!1,H="",j="robohash",V={},J=!1,F=null;async function Y(){if(!$)return;H=$.name,j=Dt($.photoUrl),F=null,J=!1,N=!0,i();const a=await Promise.all(je.map(async h=>[h,await Qe($.uid,h)]));V=Object.fromEntries(a),i()}async function pe(a=!1){const h=++O;g=!0,i();const y=await Pt({gameId:"yarp",dateKey:s,tier:e.tier,currentUid:e.signedInUser?.uid??null,forceServer:a});h===O&&(K=y.entries,R=y.stats??null,_=y.live,g=!1,i())}function xe(){if(!e.solved)return null;const a=e.lockedCompletion?e.lockedCompletion.moves:e.moveLog.length,h=e.lockedCompletion?e.lockedCompletion.elapsedSec:e.freeSolvedSec,y=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0,w=e.lockedCompletion?.movePucks&&e.lockedCompletion.movePucks.length>0?e.lockedCompletion.movePucks:e.moveLog.map(u=>u.puck),n=K.find(u=>u.isCurrentUser)?.rank??null;return{gameId:"yarp",mode:e.mode,puzzleNumber:d,dateKey:s,tier:e.tier,seed:e.board.seed,moves:a,optimal:e.board.optimalMoves.length,elapsedSec:h,resets:e.lockedCompletion?e.lockedCompletion.resets:e.resets,score:y,movePucks:w,dayCompletions:e.getDayCompletions(),community:e.mode==="daily"?{rank:n,stats:R}:void 0}}bt(async(a,h)=>{if(b=h,$=a,Lt(a?.uid??null,{provider:a?.provider}),e.setSignedInUser(a?{uid:a.uid,email:a.email,name:a.name,photoUrl:a.photoUrl,nameIsGenerated:a.nameIsGenerated,photoIsGenerated:a.photoIsGenerated,provider:a.provider}:null),a){const y=await Et(a.uid,"yarp",s);e.hydrateCloudCompletions(y),!v.get("seed")&&e.mode==="free"&&e.moveLog.length===0&&e.setMode("daily")}else N=!1;!Te&&h&&(Te=!0,C("game_viewed",{game_id:"yarp",mode:e.mode,tier:e.tier,signed_in:!!a})),e.isDailyGated()&&h&&!Se&&(Se=!0,C("dotd_cta_shown",{game_id:"yarp",tier:e.tier})),await pe()});let Te=!1,Se=!1,qe=null;function rt(){return`${e.mode}:${e.tier}:${e.board.seed}`}function Ue(){const a=rt();qe!==a&&(qe=a,C("game_started",{game_id:"yarp",mode:e.mode,tier:e.tier,date_key:s,seed:e.board.seed}))}let Le=null,ke=null,Oe=0,Ne=0,Ee=!1,$e=null;function Ge(){e.startDailyAttempt()&&(Ue(),D.play("select"),Ee=!0,$e!==null&&window.clearTimeout($e),$e=window.setTimeout(()=>{Ee=!1,$e=null;const a=document.getElementById("yarpClock");a&&a.classList.remove("timer-flash")},1150),i())}let ie=!1,ve="easy",A=null,x=0,re=!1,fe=null,X=!1,Q=!1,ne=0,Z=!1,W=null;function Ce(a,h,y){if(!e.hasInProgressAttempt()){y();return}const w=e.paused;w||e.pause(),W={isDaily:e.mode==="daily",currentTierLabel:z[e.tier].label,destLabel:a,actionLabel:h,wasPaused:w,onConfirm:y},i()}function Be(){if(!W)return;const a=!W.wasPaused;W=null,a&&e.resume(),i()}let oe=[],we=null;function nt(a){a.length!==0&&(oe=[...oe,...a],we!==null&&window.clearTimeout(we),we=window.setTimeout(()=>{oe=[],we=null,i()},4600))}function ot(){if(!N||!$)return"";const a=V[j]||$.photoUrl;return`
      <div class="yarp-modal-backdrop" id="profileBackdrop" role="dialog" aria-modal="true" aria-label="${l(c("profile_title"))}">
        <div class="yarp-modal-card" style="max-width:440px;">
          <div class="yarp-modal-head">
            <div>
              <span class="tag">${l(c("profile_kicker"))}</span>
              <h2>${l(c("profile_title"))}</h2>
            </div>
            <button class="y-btn" id="btnCloseProfile" style="padding:5px 10px;">${l(c("close"))}</button>
          </div>

          <div class="yarp-profile-hero">
            ${a?`<img class="yarp-profile-avatar-lg" src="${a}" alt="" width="64" height="64" referrerpolicy="no-referrer" />`:'<div class="yarp-profile-avatar-lg"></div>'}
            <div>
              <div class="yarp-profile-preview-name">${l(H||$.name)}</div>
              <div class="yarp-profile-hint">${l(c("profile_shared_hint"))}</div>
            </div>
          </div>

          ${Ht($.provider,$.email)}

          <label class="yarp-field-label" for="inputProfileName">${l(c("profile_handle_label"))}</label>
          <div class="yarp-name-row">
            <input
              id="inputProfileName"
              class="yarp-text-input"
              type="text"
              maxlength="25"
              autocomplete="off"
              value="${l(H)}"
              placeholder="3–25"
            />
            <button class="y-btn" id="btnRandomHandle" type="button">${l(c("profile_random"))}</button>
          </div>
          ${F?`<div class="yarp-field-error">${l(F)}</div>`:`<div class="yarp-field-note">${l(c("profile_note"))}</div>`}

          <div class="yarp-field-label" style="margin-top:14px;">${l(c("profile_avatar_style"))}</div>
          <div class="yarp-avatar-grid">
            ${je.map(h=>{const y=V[h]||"";return`
                <button
                  type="button"
                  class="yarp-avatar-choice ${j===h?"active":""}"
                  data-avatar-style="${h}"
                >
                  ${y?`<img src="${y}" alt="${Ve[h]}" width="48" height="48" referrerpolicy="no-referrer" />`:'<span class="yarp-avatar-placeholder"></span>'}
                  <span>${Ve[h]}</span>
                </button>
              `}).join("")}
          </div>

          <div class="yarp-profile-actions">
            <button class="y-btn" id="btnCancelProfile" type="button">${l(c("cancel"))}</button>
            <button class="y-btn y-btn-primary" id="btnSaveProfile" type="button" ${J?"disabled":""}>
              ${l(J?c("saving"):c("profile_save"))}
            </button>
          </div>
        </div>
      </div>
    `}function lt(){if(!X)return"";const a=e.getStudioState(),h=he.filter(y=>!!a.earnedIds[y.id]).length;return`
      <div class="yarp-modal-backdrop" id="cabinetBackdrop" role="dialog" aria-modal="true" aria-label="Three Ten Labs Achievements">
        <div class="yarp-modal-card" style="max-width:520px;">
          <div class="yarp-modal-head">
            <div>
              <span class="tag">${l(c("achievements"))} · ${h}/${he.length}</span>
              <h2>${l(c("achievements"))}</h2>
            </div>
            <button class="y-btn" id="btnCloseCabinet" style="padding:5px 10px;">${l(c("close"))}</button>
          </div>
          <div style="margin:-4px 0 12px;text-align:right;">
            <a href="${Je(Xe(),"/stats/")}#trophies" style="font-size:0.8rem;font-weight:700;text-decoration:none;color:var(--cyan-ink);">${l(c("view_full_stats"))}</a>
          </div>
          <div class="yarp-ach-list">
            ${he.map(y=>{const w=!!a.earnedIds[y.id];return`
                <div class="yarp-ach-row ${w?"earned":"locked"}">
                  <div class="yarp-ach-token">${De(y,w,50)}</div>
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
    `}function dt(){if(oe.length===0)return"";const a=oe[0],h=oe.length>1?` (+${oe.length-1} more)`:"";return`
      <div class="yarp-toast" role="status" aria-live="polite">
        <div class="yarp-ach-token">${De(a,!0,42)}</div>
        <div>
          <div class="yarp-toast-kicker">Achievement Unlocked${h}</div>
          <div class="yarp-toast-title">${a.name}</div>
          <div class="yarp-toast-sub">${a.flavor}</div>
        </div>
      </div>
    `}function le(){fe!==null&&(window.clearTimeout(fe),fe=null),re=!1}function Ke(a){le(),ve=a,A=Pe(ce(o),a),x=0}function ct(){if(!A)return[0,1,2,3];const a=[...A.startPositions],h=Math.min(x,A.optimalMoves.length);for(let y=0;y<h;y++){const w=A.optimalMoves[y];a[w.puck]=w.to}return a}function pt(){if(!A)return;if(re){le(),i();return}x>=A.optimalMoves.length&&(x=0),re=!0,i();const a=()=>{if(!(!re||!A)){if(x>=A.optimalMoves.length){re=!1,i();return}x+=1,D.play("bump"),i(),x<A.optimalMoves.length?fe=window.setTimeout(a,580):(re=!1,i())}};fe=window.setTimeout(a,320)}function ut(){if(!ie||!A)return"";const a=ct(),h=A.optimalMoves.length,y=x>0?A.optimalMoves[x-1].puck:0,w=t.getCompletion(o,ve);return`
      <div class="yarp-modal-backdrop" id="yesterdayBackdrop" role="dialog" aria-modal="true" aria-label="Yesterday's Optimal Solution">
        <div class="yarp-modal-card">
          <div class="yarp-modal-head">
            <div>
              <span class="tag">Daily #${p} · ${o}</span>
              <h2>Yesterday's Optimal Solution</h2>
            </div>
            <button class="y-btn" id="btnCloseYesterday" style="padding:5px 10px;">Close</button>
          </div>

          <div class="yarp-tier-grid">
            ${["easy","medium","hard"].map(n=>`
              <button class="yarp-tier-btn ${ve===n?"active":""}" data-ytier="${n}">
                <span class="yarp-tier-name">${z[n].label}</span>
              </button>
            `).join("")}
          </div>

          <div class="yarp-modal-board-wrap">
            <div class="yarp-board-frame">
              ${Array.from({length:m*m},(n,u)=>{const k=Math.floor(u/m),q=u%m,L=A.walls[u];return`<div class="${["yarp-cell",(k+q)%2===1?"alt":"",L&1?"wt":"",L&2?"wr":"",L&4?"wb":"",L&8?"wl":"",u===A.goal?"goal":""].filter(Boolean).join(" ")}">${u===A.goal?`<div class="yarp-goal-beacon">${be[0]}</div>`:""}</div>`}).join("")}

              <div class="yarp-pucks">
                ${a.map((n,u)=>{const k=Math.floor(n/m),q=n%m;return`
                      <div
                        class="yarp-puck puck-${u} ${y===u&&x>0?"selected":""}"
                        style="left:${q*12.5}%;top:${k*12.5}%;pointer-events:none;"
                      >
                        <div class="yarp-puck-disc">${be[u]}</div>
                      </div>
                    `}).join("")}
              </div>
            </div>

            <div class="yarp-modal-controls">
              <div style="display:flex;gap:6px;">
                <button class="y-stage-btn" id="btnYPrev" ${x===0?"disabled":""}>◀ Prev</button>
                <button class="y-stage-btn" id="btnYPlay">${re?"❚❚ Pause":x>=h?"↺ Replay":"▶ Play"}</button>
                <button class="y-stage-btn" id="btnYNext" ${x>=h?"disabled":""}>Next ▶</button>
              </div>
              <span class="yarp-step-status">Move ${x} / ${h}</span>
            </div>
          </div>

          <div class="yarp-yesterday-you">
            ${w?`Your Daily #${p} (${z[ve].label}): <strong>${w.moves} moves</strong> (${w.moves===w.optimal?"★ Optimal!":`+${w.moves-w.optimal} over optimal`}) in <strong>${ye(w.elapsedSec)}</strong>.`:`Optimal for Daily #${p} (${z[ve].label}) was <strong>${h} moves</strong>. Step through to learn the bank-shot line!`}
          </div>
        </div>
      </div>
    `}function ue(a,h){const y=e.slide(a,h);if(y.moved){if(Ue(),Le=y.puck,D.play("slide"),D.play("bump"),y.solvedNow){M=!0,D.play(y.isPerfect?"perfect":"win"),nt(y.newlyEarned);const w=e.getDayCompletions(),n=!!(w.easy&&w.medium&&w.hard),u=e.lockedCompletion?e.lockedCompletion.moves:e.moveLog.length,k=e.lockedCompletion?e.lockedCompletion.elapsedSec:e.freeSolvedSec,q=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0;C("game_completed",{game_id:"yarp",mode:e.mode,tier:e.tier,date_key:s,moves:u,par:e.board.optimalMoves.length,elapsed_sec:k,undos:e.undos,resets:e.resets,hints_used:0,score:q,is_optimal:y.isPerfect,is_triple_sweep:e.mode==="daily"&&n,is_deal_of_the_day:e.mode==="daily"});for(const L of y.newlyEarned)C("achievement_unlocked",{game_id:"yarp",achievement_id:L.id,scope:L.scope,studio_streak:e.getStudioState().currentStreak});if(e.mode==="daily"&&e.signedInUser?.uid){const L=e.tier;B="Posting verified score...",i(),$t({gameId:"yarp",dateKey:s,tier:L,movesLog:e.moveLog.map(U=>({puck:U.puck,dir:U.dir})),elapsedSec:e.lockedCompletion?.elapsedSec??e.elapsedSec,undos:e.undos,resets:e.resets}).then(async U=>{C("score_submitted",{game_id:"yarp",tier:L,rank:U.rank??0,score:U.score??q,already_locked:!!U.alreadyLocked,ok:U.ok}),B=U.ok?U.rank?`Posted to Daily Board · Rank #${U.rank}`:"Posted to Daily Board":`Saved locally (${U.error||"offline"})`,e.tier===L&&(await pe(!0),U.ok&&K.length===0&&window.setTimeout(()=>{e.tier===L&&pe(!0)},400))})}}i(),window.setTimeout(()=>{Le=null},180)}}function i(){const a=e.getDayCompletions(),h=e.getStats(),{destMap:y,trailSet:w}=e.getDestinations(),n=e.board.optimalMoves.length,u=e.lockedCompletion?e.lockedCompletion.moves:e.moveLog.length,k=e.lockedCompletion?e.lockedCompletion.elapsedSec:e.solved?e.freeSolvedSec:e.elapsedSec,q=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0,L=e.isDailyGated(),U=e.dailyPendingStart&&!L,Fe=e.isBoardBlocked(),ee=e.solved&&u===n,Me=e.mode==="daily"&&e.signedInUser?a.easy?a.medium?a.hard?null:"hard":"medium":"easy":null;Vt({user:e.signedInUser?{name:e.signedInUser.name,photoUrl:e.signedInUser.photoUrl,nameIsGenerated:e.signedInUser.nameIsGenerated}:null,authResolved:b,onSignIn:()=>{P=null,e.openDailyTier(),i()},onOpenProfile:()=>Y(),onSignOut:async()=>{await He()}});const Re=!!(e.signedInUser||!b&&e.mode==="daily"),ze=Re?Object.values(a).filter(Boolean).length:0;r.innerHTML=`
      <div class="yarp-head">
        <div class="yarp-head-title">
          <div class="ttl-switcher-wrap">
            <button type="button" class="ttl-switcher-trigger" id="btnGameSwitcher" aria-haspopup="menu" aria-expanded="${Z?"true":"false"}" title="Switch Three Ten Labs game">
              <img class="yarp-head-icon" src="/img/yarp/icon.svg" alt="Y.A.R.P. icon" width="46" height="46" />
              <div>
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>02 / Daily Puzzle</span>
                <div class="ttl-switcher-title-row"><h1>Y.A.R.P.</h1>${Ut}</div>
              </div>
            </button>
            ${Gt("yarp",Z)}
          </div>
          <p class="yarp-subtitle">Goal: land the red ★ puck on the red ★ target. Pucks slide until they hit a wall or another puck—park the other pucks as bumpers.</p>
        </div>
        <div class="yarp-head-tools">
          <button class="y-btn" id="btnOpenTutorial">${Kt()}</button>
          ${e.mode==="free"?'<button class="y-btn" id="btnNewFree">New Board</button>':""}
          <button class="y-btn" id="btnMute" aria-label="${D.isMuted()?"Unmute sound":"Mute sound"}" title="${D.isMuted()?"Sound off":"Sound on"}">${Ft(D.isMuted())}</button>
        </div>
      </div>

      <div class="ttl-mobile-switcher" aria-label="Mode and difficulty">
        <div class="ttl-ms-top">
          <div class="ttl-ms-modes" role="tablist">
            <button type="button" class="ttl-ms-mode ${e.mode==="daily"?"active":""}" data-mode="daily">${e.signedInUser?"":"🔒 "}${l(c("daily_num",{n:d}))}</button>
            <button type="button" class="ttl-ms-mode ${e.mode==="free"?"active":""}" data-mode="free">${l(c("free_play"))}</button>
          </div>
          <span class="ttl-ms-meta">${e.mode==="daily"?`${ze}/3`:`${e.board.seed}`}</span>
        </div>
        <div class="ttl-ms-tiers">
          ${["easy","medium","hard"].map(f=>{const E=e.mode==="daily"&&Re?a[f]:null;return`
                <button type="button" class="ttl-ms-tier ${e.tier===f?"active":""} ${E?"done":""}" data-tier="${f}">
                  <span>${l(de(f))}</span>
                  ${E?"<span>✓</span>":""}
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
                <span class="yarp-metric-label">${l(c("moves"))}</span>
                <span class="yarp-metric-val">${u}</span>
              </div>
              <div class="yarp-metric">
                <span class="yarp-metric-label">${l(c("optimal"))}</span>
                <span class="yarp-metric-val accent">${n}</span>
              </div>
              <div class="yarp-metric">
                <span class="yarp-metric-label">${l(c("time"))}</span>
                <span class="ttl-time-row">
                  <span class="yarp-metric-val ${Ee?"timer-flash":""}" id="yarpClock">${ye(k)}</span>
                  ${e.canPause()?`<button type="button" class="ttl-pause-mini-btn light" id="btnPauseGame" aria-label="${l(c("pause"))}" title="${l(c("pause"))}">${Ot}</button>`:""}
                </span>
              </div>
            </div>
            <div class="yarp-stage-actions">
              <button class="y-stage-btn" id="btnUndo" ${e.solved||Fe||e.undoStack.length===0?"disabled":""}>↶ ${l(c("undo"))}</button>
              <button class="y-stage-btn" id="btnReset" ${Fe||e.solved&&e.mode==="daily"||e.moveLog.length===0&&!e.solved?"disabled":""}>↺ ${l(c("reset"))}</button>
            </div>
          </div>

          <div class="yarp-board-frame ${U||L&&b||e.paused?"is-masked":""}" id="yarpBoard">
            ${Array.from({length:m*m},(f,E)=>{const te=Math.floor(E/m),ge=E%m,se=e.board.walls[E];return`<div class="${["yarp-cell",(te+ge)%2===1?"alt":"",se&1?"wt":"",se&2?"wr":"",se&4?"wb":"",se&8?"wl":"",E===e.board.goal?"goal":"",y.has(E)?"dest":"",w.has(E)?"trail":""].filter(Boolean).join(" ")}" ${y.has(E)?`data-dest="${y.get(E)}"`:""}>${E===e.board.goal?`<div class="yarp-goal-beacon">${be[0]}</div>`:""}</div>`}).join("")}

            <div class="yarp-pucks">
              ${e.positions.map((f,E)=>{const te=Math.floor(f/m),ge=f%m,se=tt[E];return`
                    <div
                      class="yarp-puck puck-${E} ${e.selectedPuck===E?"selected":""} ${Le===E?"bumping":""}"
                      data-puck="${E}"
                      style="left:${ge*12.5}%;top:${te*12.5}%;"
                      role="button"
                      aria-label="Select ${se.name} puck"
                    >
                      <div class="yarp-puck-disc">${be[E]}</div>
                    </div>
                  `}).join("")}
            </div>
          </div>

          <div class="yarp-board-foot">
            <div class="yarp-puck-bar">
              ${tt.map((f,E)=>`
                  <button
                    class="yarp-pick-btn ${e.selectedPuck===f.id?"sel":""}"
                    data-pick="${f.id}"
                    title="${f.name} puck (Key ${f.key})"
                  >${be[E]}</button>
                `).join("")}
            </div>
            <span class="yarp-hint-text yarp-hint-desktop">Swipe any puck · Click target dot · Keys 1–4 + Arrows</span>
            <span class="yarp-hint-text yarp-hint-touch">Swipe any puck · Tap a dot</span>
          </div>

          ${L&&b?`
            <div class="yarp-gate-overlay">
              <div class="yarp-gate-box">
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>${l(c("daily_num",{n:d}))}</span>
                <h2>${l(c("sign_in_for_daily"))}</h2>
                <p>${l(c("daily_gate_sub"))}</p>
                ${P?`<p style="color:#c83e2b;font-size:0.8rem;margin:-6px 0 12px;">${P}</p>`:""}
                <div class="yarp-auth-stack">
                  <button class="yarp-auth-btn yarp-auth-apple" id="btnSignInApple" ${S||!b?"disabled":""}>${l(S?c("signing_in"):c("sign_in_apple"))}</button>
                  <button class="yarp-auth-btn yarp-auth-google" id="btnSignInGoogle" ${S||!b?"disabled":""}>${l(S?c("signing_in"):c("sign_in_google"))}</button>
                  <button class="y-btn" id="btnGoFreeFromGate">${l(c("play_free_instead"))}</button>
                </div>
              </div>
            </div>
          `:U&&b?`
            <div class="yarp-start-overlay">
              <div class="yarp-start-box">
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>${l(c("daily_num",{n:d}))} · ${l(de(e.tier))}</span>
                <h2>${l(c("optimal"))}: ${n}</h2>
                <button class="y-btn y-btn-primary yarp-start-cta" id="btnStartDaily">${l(c("start_daily",{tier:de(e.tier)}))}</button>
              </div>
            </div>
          `:e.paused&&!e.solved&&!W?`
            <div class="ttl-pause-overlay">
              <div class="ttl-pause-box">
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>${e.mode==="daily"?`Daily #${d} · ${z[e.tier].label}`:`Free Play · ${z[e.tier].label}`}</span>
                <h2>${l(c("paused"))}</h2>
                <p><strong>${ye(k)}</strong></p>
                <button type="button" class="ttl-pause-resume-btn" id="btnResumeGame">${Nt} ${l(c("resume"))}</button>
              </div>
            </div>
          `:e.solved&&M?`
            <div class="yarp-victory-overlay">
              <div class="yarp-victory-box ${ee?"perfect":""}">
                <span class="tag" style="color:${ee?"#f6c963":"#7dd3fc"};">
                  ${ee?"★ Optimal Solution!":`Solved (+${u-n} over optimal)`}
                </span>
                <div class="yarp-score-big">${q.toLocaleString()} pts</div>
                <div class="yarp-victory-meta">
                  <span>Path ${u}/${n}</span>
                  <span>Time ${ye(k)}</span>
                  <span>${e.undos===0&&e.resets===0?"Clean":[e.undos>0?`${e.undos} undo${e.undos===1?"":"s"}`:"",e.resets>0?`${e.resets} reset${e.resets===1?"":"s"}`:""].filter(Boolean).join(" · ")}</span>
                </div>
                ${B&&e.mode==="daily"?`<div class="yarp-victory-status">${l(B)}</div>`:""}
                <div class="yarp-victory-actions">
                  ${Me?`<button class="y-btn y-btn-cyan" id="btnVictoryNextDaily">${l(c("play_tier",{tier:de(Me)}))}</button>`:e.mode==="free"?`<button class="y-btn y-btn-cyan" id="btnVictoryNextFree">${l(c("new_board"))}</button>`:""}
                  <button class="y-dark-btn ttl-inline-share-btn" id="btnVictoryCopy">${Ze} ${l(c("share_result"))}</button>
                  ${e.mode==="free"&&!ee?`<button class="y-dark-btn" id="btnVictoryRetry">${l(c("retry_board"))}</button>`:""}
                  <button class="y-dark-btn" id="btnDismissVictory">${l(c("view_board"))}</button>
                </div>
              </div>
            </div>
          `:""}
        </section>

        <aside class="yarp-side">
          <div class="yarp-card ttl-desktop-only-switcher">
            <div class="yarp-mode-tabs" role="tablist">
              <button class="yarp-mode-tab ${e.mode==="daily"?"active":""}" data-mode="daily" role="tab">
                ${e.signedInUser?"":"🔒 "}${l(c("daily_num",{n:d}))}
              </button>
              <button class="yarp-mode-tab ${e.mode==="free"?"active":""}" data-mode="free" role="tab">${l(c("free_play"))}</button>
            </div>

            <div class="yarp-tier-grid">
              ${["easy","medium","hard"].map(f=>{const E=!!(e.signedInUser||!b&&e.mode==="daily"),te=e.mode==="daily"&&E?a[f]:null,ge=de(f),se=te?`✓ ${te.moves}/${te.optimal}`:`${z[f].minOptimal}–${z[f].maxOptimal}`;return`
                    <button class="yarp-tier-btn ${e.tier===f?"active":""} ${te?"done":""}" data-tier="${f}">
                      <span class="yarp-tier-name">${l(ge)}</span>
                      <span class="yarp-tier-sub">${se}</span>
                    </button>
                  `}).join("")}
            </div>

            <div class="yarp-daily-foot">
              ${e.mode==="daily"?`<span>Sweep: <strong>${e.signedInUser||!b?Object.values(a).filter(Boolean).length:0}/3</strong></span>
                     <span class="mono">Next in <strong id="yarpCountdown">${Ye(We())}</strong></span>`:`<span class="mono">Seed: <strong>${e.board.seed}</strong></span>
                     <span>No sign-in required</span>`}
            </div>

            ${e.mode==="daily"?`<div class="yarp-yesterday-link">
                     <span style="font-size:0.8rem;font-weight:600;color:var(--ink);">${l(c("yesterday_optimal"))}</span>
                     <button class="y-btn" id="btnOpenYesterday" style="padding:5px 10px;font-size:0.78rem;">${l(c("replay"))}</button>
                   </div>`:""}
          </div>

          ${e.solved?`
            <div class="yarp-card yarp-result-card ${ee?"perfect":""}">
              <span class="tag" style="color:${ee?"#f6c963":"#7dd3fc"};">
                ${ee?"★ Optimal Solution!":`Solved (+${u-n} over optimal)`}
              </span>
              <div class="yarp-score-big">${q.toLocaleString()} pts</div>
              <div class="yarp-result-meta">
                <span>Moves: ${u}/${n}</span>
                <span>Time: ${ye(k)}</span>
                <span>${e.resets===0?"Clean (0 resets)":`${e.resets} reset${e.resets===1?"":"s"}`}</span>
              </div>
              ${B&&e.mode==="daily"?`<div style="font-size:0.76rem;color:#93c5fd;margin:-4px 0 10px;">${B}</div>`:""}
              <div class="yarp-result-actions">
                <button class="y-btn y-btn-cyan ttl-inline-share-btn" id="btnCopyShare">${Ze} ${l(c("share_result"))}</button>
                ${Me?`<button class="y-dark-btn" id="btnNextDaily">${l(c("play_tier",{tier:de(Me)}))}</button>`:e.mode==="free"?`${ee?"":`<button class="y-dark-btn" id="btnRetryFree">${l(c("retry_board"))}</button>`}
                         <button class="y-dark-btn" id="btnNextFree">${l(c("new_board"))}</button>`:""}
              </div>
            </div>
          `:""}

          ${e.mode==="daily"?`
          <div class="yarp-card">
            <div class="yarp-card-head">
              <h3>${l(c("daily_num",{n:d}))} · ${l(de(e.tier))}</h3>
              <span class="tag">${Rt(_,kt())}</span>
            </div>
            <div class="yarp-lb-list">
              ${g?`<p style="margin:4px 0;font-size:0.84rem;color:var(--muted);">${l(c("loading_standings"))}</p>`:_?K.length===0?`<p style="margin:4px 0;font-size:0.84rem;color:var(--muted);">${l(c("no_clears_yet"))}</p>`:K.map(f=>`
                          <div class="yarp-lb-row ${f.isCurrentUser?"me":""}">
                            <div class="yarp-lb-rank ${f.rank<=3?`r${f.rank}`:""}">${f.rank}</div>
                            <div class="yarp-lb-player">
                              ${f.avatar?`<img class="yarp-lb-avatar" src="${f.avatar}" alt="" width="24" height="24" referrerpolicy="no-referrer" />`:""}
                              <div>
                                <div class="yarp-lb-name-line">
                                  <span>${l(f.displayName)}</span>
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
              <h3>${l(c("free_play"))}</h3>
              <span class="tag">Seed ${e.board.seed}</span>
            </div>
            <p>${l(c("free_practice_sub",{n:d,done:ze}))}</p>
            <div class="ttl-free-hook-actions">
              <button class="y-btn y-btn-primary" data-mode="daily">${l(c("play_daily_num",{n:d}))}</button>
              <button class="y-btn" id="btnShareLink">${l(c("copy_challenge_link"))}</button>
            </div>
          </div>`}

          <div class="yarp-card">
            <div class="yarp-card-head">
              <h3>${l(c("your_daily_stats"))}</h3>
              <button class="y-btn" id="btnOpenCabinet" style="padding:4px 9px;font-size:0.74rem;">
                ${l(c("badges"))} ${he.filter(f=>!!e.getStudioState().earnedIds[f.id]).length}/${he.length}
              </button>
            </div>
            <div class="yarp-stats-grid">
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${h.currentStreak}</div><div class="yarp-stat-lbl">Streak</div></div>
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${h.totalSolved}</div><div class="yarp-stat-lbl">Solved</div></div>
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${h.perfectSolves}</div><div class="yarp-stat-lbl">Optimal</div></div>
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${h.tripleSweeps}</div><div class="yarp-stat-lbl">Sweeps</div></div>
            </div>
            <div class="yarp-token-strip" id="tokenStrip" title="Click to view all achievements">
              ${he.slice(0,6).map(f=>{const E=!!e.getStudioState().earnedIds[f.id];return`<span class="yarp-mini-token" title="${f.name}: ${E?f.flavor:f.criteria}">${De(f,E,38)}</span>`}).join("")}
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
      ${ot()}
      ${zt({gameId:"yarp",open:Q,step:ne})}
      ${Yt({open:I,scope:G,input:I?xe():null,summary:I?et(s,d):null,copied:T,savedImage:ae})}
      ${Wt(W)}
      ${dt()}
    `,ht()}function ht(){r.querySelectorAll("[data-puck]").forEach(n=>{const u=Number(n.dataset.puck);n.addEventListener("pointerdown",k=>{k.stopPropagation(),!(e.solved||e.isBoardBlocked())&&(ke=u,Oe=k.clientX,Ne=k.clientY,e.selectPuck(u)&&(D.play("select"),i()))})}),r.querySelectorAll("[data-pick]").forEach(n=>{n.addEventListener("click",()=>{e.selectPuck(Number(n.dataset.pick))&&(D.play("select"),i())})}),r.querySelectorAll("[data-dest]").forEach(n=>{n.addEventListener("click",()=>{ue(e.selectedPuck,Number(n.dataset.dest))})}),r.querySelector("#btnPauseGame")?.addEventListener("click",()=>{e.pause()&&i()}),r.querySelector("#btnResumeGame")?.addEventListener("click",()=>{e.resume()&&i()}),r.querySelector("#btnUndo")?.addEventListener("click",()=>{e.undo()&&(D.play("undo"),i())}),r.querySelector("#btnReset")?.addEventListener("click",()=>{const n=e.moveLog.length,u=e.elapsedSec;e.resetSameBoard()&&(C("game_restarted",{game_id:"yarp",mode:e.mode,tier:e.tier,moves_before_reset:n,elapsed_sec:u}),D.play("undo"),i())}),r.querySelector("#btnGameSwitcher")?.addEventListener("click",n=>{n.stopPropagation(),Z=!Z,i()}),r.querySelectorAll(".ttl-switcher-menu a").forEach(n=>{n.addEventListener("click",()=>{C("game_switched",{from_game:"yarp",to_game:n.getAttribute("href")||"unknown",source:"switcher"})})}),r.querySelector("#btnMute")?.addEventListener("click",()=>{D.toggleMute(),i()}),r.querySelector("#btnStartDaily")?.addEventListener("click",()=>{Ge()}),r.querySelector("#btnQuickSignIn")?.addEventListener("click",()=>{P=null,e.openDailyTier(),i()}),r.querySelector("#btnSignInApple")?.addEventListener("click",async()=>{C("dotd_cta_tapped",{game_id:"yarp",provider:"apple"}),S=!0,P=null,i();try{await wt(),C("sign_in_completed",{game_id:"yarp",provider:"apple"})}catch(n){const u=n instanceof Error?n.message:"Apple sign-in failed.";C("sign_in_failed",{game_id:"yarp",provider:"apple",error_code:u}),P=u}finally{S=!1,i()}}),r.querySelector("#btnSignInGoogle")?.addEventListener("click",async()=>{C("dotd_cta_tapped",{game_id:"yarp",provider:"google"}),S=!0,P=null,i();try{await Mt(),C("sign_in_completed",{game_id:"yarp",provider:"google"})}catch(n){const u=n instanceof Error?n.message:"Google sign-in failed.";C("sign_in_failed",{game_id:"yarp",provider:"google",error_code:u}),P=u}finally{S=!1,i()}}),r.querySelector("#btnOpenProfile")?.addEventListener("click",()=>{Y()}),r.querySelector("#btnCloseProfile")?.addEventListener("click",()=>{N=!1,i()}),r.querySelector("#btnCancelProfile")?.addEventListener("click",()=>{N=!1,i()}),r.querySelector("#profileBackdrop")?.addEventListener("click",n=>{n.target.id==="profileBackdrop"&&(N=!1,i())}),r.querySelector("#inputProfileName")?.addEventListener("input",n=>{H=n.target.value,F=null;const u=r.querySelector(".yarp-profile-preview-name");u&&(u.textContent=H.trim()||$?.name||"")}),r.querySelector("#btnRandomHandle")?.addEventListener("click",()=>{H=_t(),F=null,i()}),r.querySelectorAll("[data-avatar-style]").forEach(n=>{n.addEventListener("click",()=>{j=n.dataset.avatarStyle,i()})}),r.querySelector("#btnSaveProfile")?.addEventListener("click",async()=>{if(!$||J)return;const n=Ct(H);if(!n.ok){F=n.error,i();return}J=!0,F=null,i();try{const u=V[j]||await Qe($.uid,j),k=$.name,q=$.photoUrl,L=await Bt($,{name:n.value,photoUrl:u});C("profile_updated",{game_id:"yarp",changed_name:L.name!==k,changed_avatar:L.photoUrl!==q}),$=L,e.setSignedInUser({uid:L.uid,email:L.email,name:L.name,photoUrl:L.photoUrl,nameIsGenerated:L.nameIsGenerated,photoIsGenerated:L.photoIsGenerated,provider:L.provider}),N=!1,i()}catch(u){F=u instanceof Error?u.message:"Unable to save profile."}finally{J=!1,i()}}),r.querySelector("#btnSignOut")?.addEventListener("click",async()=>{await He()}),r.querySelector("#btnGoFreeFromGate")?.addEventListener("click",()=>{e.setMode("free"),i()}),r.querySelector("#btnOpenTutorial")?.addEventListener("click",()=>{ne=0,Q=!0,C("tutorial_opened",{game_id:"yarp",step_reached:1}),i()}),r.querySelector("#btnCloseTutorial")?.addEventListener("click",()=>{Q=!1,i()}),r.querySelector("#btnTutDone")?.addEventListener("click",()=>{Q=!1,C("tutorial_completed",{game_id:"yarp",step_reached:3}),i()}),r.querySelector("#btnTutPrev")?.addEventListener("click",()=>{ne=Math.max(0,ne-1),i()}),r.querySelector("#btnTutNext")?.addEventListener("click",()=>{ne=Math.min(2,ne+1),i()}),r.querySelectorAll("[data-tut-step]").forEach(n=>{n.addEventListener("click",()=>{ne=Number(n.dataset.tutStep),i()})}),r.querySelector("#tutorialBackdrop")?.addEventListener("click",n=>{n.target.id==="tutorialBackdrop"&&(Q=!1,i())}),r.querySelector("#btnConfirmKeepPlaying")?.addEventListener("click",Be),r.querySelector("#switchConfirmBackdrop")?.addEventListener("click",n=>{n.target.id==="switchConfirmBackdrop"&&Be()}),r.querySelector("#btnConfirmProceed")?.addEventListener("click",()=>{const n=W?.onConfirm;W=null,n?.()}),r.querySelectorAll("[data-mode]").forEach(n=>{n.addEventListener("click",()=>{const u=e.mode,k=n.dataset.mode;if(k===u)return;const q=k==="daily"?`Daily #${d}`:"Free Play";Ce(q,`Switch to ${q}`,()=>{k==="daily"?e.setMode("daily")&&(C("mode_changed",{game_id:"yarp",from_mode:u,to_mode:"daily",tier:e.tier}),e.isDailyGated()&&!Se&&(Se=!0,C("dotd_cta_shown",{game_id:"yarp",tier:e.tier})),B=null,M=!1,window.history.replaceState({},"",Je(Xe(),"/yarp/")),i(),pe(!0)):e.setMode("free")&&(C("mode_changed",{game_id:"yarp",from_mode:u,to_mode:"free",tier:e.tier}),M=!1,i())})})}),r.querySelectorAll("[data-tier]").forEach(n=>{n.addEventListener("click",()=>{const u=e.tier,k=n.dataset.tier;if(k===u)return;const q=z[k].label;Ce(q,`Switch to ${q}`,()=>{e.setTier(k)&&(C("tier_changed",{game_id:"yarp",mode:e.mode,from_tier:u,to_tier:k}),B=null,M=!1,i(),pe(!0))})})});const a=()=>{Ce("a new board","Deal New Board",()=>{const u=e.solved,k=e.moveLog.length;M=!1,e.dealNewFreeBoard(),C("game_new_free_deal",{game_id:"yarp",tier:e.tier,prev_solved:u,prev_moves:k}),i()})};r.querySelector("#btnNewFree")?.addEventListener("click",a),r.querySelector("#btnNextFree")?.addEventListener("click",a),r.querySelector("#btnVictoryNextFree")?.addEventListener("click",a),r.querySelector("#btnShareLink")?.addEventListener("click",n=>{const u=`${window.location.origin}/yarp/?seed=${encodeURIComponent(e.board.seed)}&tier=${e.tier}`;navigator.clipboard?.writeText(u),n.currentTarget.textContent="✓ Link Copied"});const h=()=>{e.solved&&(G="puzzle",T=!1,ae=!1,I=!0,i())};if(r.querySelector("#btnCopyShare")?.addEventListener("click",h),r.querySelector("#btnVictoryCopy")?.addEventListener("click",h),I){const n=xe(),u=et(s,d);jt({root:r,open:I,scope:G,input:n,summary:u,onClose:()=>{I=!1,i()},onScopeChange:k=>{G=k,T=!1,ae=!1,i()},onCopied:()=>{T=!0,i(),window.setTimeout(()=>{I&&(T=!1,i())},1800)},onSavedImage:()=>{ae=!0,i(),window.setTimeout(()=>{I&&(ae=!1,i())},1800)},onTrackShare:()=>{const k=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0;C("share_game",{game_id:"yarp",mode:e.mode,tier:e.tier,score:k})}})}const y=()=>{M=!1,B=null,e.openDailyTier(),i(),pe(!0)};r.querySelector("#btnNextDaily")?.addEventListener("click",y),r.querySelector("#btnVictoryNextDaily")?.addEventListener("click",y);const w=()=>{e.resetSameBoard()&&(M=!1,D.play("undo"),i())};r.querySelector("#btnRetryFree")?.addEventListener("click",w),r.querySelector("#btnVictoryRetry")?.addEventListener("click",w),r.querySelector("#btnDismissVictory")?.addEventListener("click",()=>{M=!1,i()}),r.querySelector("#btnOpenYesterday")?.addEventListener("click",()=>{ie=!0,Ke(e.tier),C("yesterday_solution_opened",{game_id:"yarp",tier:e.tier}),i()}),r.querySelector("#btnCloseYesterday")?.addEventListener("click",()=>{le(),ie=!1,i()}),r.querySelector("#yesterdayBackdrop")?.addEventListener("click",n=>{n.target.id==="yesterdayBackdrop"&&(le(),ie=!1,i())}),r.querySelectorAll("[data-ytier]").forEach(n=>{n.addEventListener("click",()=>{Ke(n.dataset.ytier),i()})}),r.querySelector("#btnYPrev")?.addEventListener("click",()=>{le(),x>0&&(x-=1,D.play("undo"),i())}),r.querySelector("#btnYNext")?.addEventListener("click",()=>{le(),A&&x<A.optimalMoves.length&&(x+=1,D.play("bump"),i())}),r.querySelector("#btnYPlay")?.addEventListener("click",pt),r.querySelector("#btnOpenCabinet")?.addEventListener("click",()=>{X=!0,i()}),r.querySelector("#tokenStrip")?.addEventListener("click",()=>{X=!0,i()}),r.querySelector("#btnCloseCabinet")?.addEventListener("click",()=>{X=!1,i()}),r.querySelector("#cabinetBackdrop")?.addEventListener("click",n=>{n.target.id==="cabinetBackdrop"&&(X=!1,i())})}window.addEventListener("click",a=>{Z&&!a.target?.closest(".ttl-switcher-wrap")&&(Z=!1,i())}),window.addEventListener("pointerup",a=>{if(ke===null)return;const h=a.clientX-Oe,y=a.clientY-Ne,w=ke;if(ke=null,Math.hypot(h,y)<20)return;const n=Math.abs(h)>Math.abs(y)?h>0?1:3:y>0?2:0;ue(w,n)}),window.addEventListener("keydown",a=>{if(a.target?.tagName==="INPUT"){a.key==="Escape"&&N&&(N=!1,i());return}if(Z){a.key==="Escape"&&(Z=!1,i());return}if(Q){a.key==="Escape"&&(Q=!1,i());return}if(N){a.key==="Escape"&&(N=!1,i());return}if(X){a.key==="Escape"&&(X=!1,i());return}if(ie){a.key==="Escape"&&(le(),ie=!1,i());return}if(I){a.key==="Escape"&&(I=!1,i());return}if(W){a.key==="Escape"&&Be();return}if(e.paused&&!e.solved){(a.key==="Enter"||a.key===" "||a.key==="Escape")&&(a.preventDefault(),e.resume()&&i());return}if(e.dailyPendingStart&&!e.isDailyGated()&&b){(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),Ge());return}if(e.isBoardBlocked())return;if(["1","2","3","4"].includes(a.key)){e.selectPuck(Number(a.key)-1)&&(D.play("select"),i());return}const h=a.key.toLowerCase();a.key==="ArrowUp"||h==="w"?(a.preventDefault(),ue(e.selectedPuck,0)):a.key==="ArrowRight"||h==="d"?(a.preventDefault(),ue(e.selectedPuck,1)):a.key==="ArrowDown"||h==="s"?(a.preventDefault(),ue(e.selectedPuck,2)):a.key==="ArrowLeft"||h==="a"?(a.preventDefault(),ue(e.selectedPuck,3)):h==="z"?e.undo()&&(D.play("undo"),i()):h==="r"&&e.resetSameBoard()&&(D.play("undo"),i())}),window.setInterval(()=>{const a=e.tickElapsed(),h=document.getElementById("yarpClock");h&&!e.solved&&!e.isBoardBlocked()&&(h.textContent=ye(a));const y=document.getElementById("yarpCountdown");y&&(y.textContent=Ye(We()))},500),Tt({shouldPause:()=>e.canPause()&&!W&&!Q&&!N&&!X&&!ie&&!S,onPause:()=>{e.pause()&&i()}}),qt({mountedDateKey:s,isMidAttempt:()=>!e.solved&&!e.isBoardBlocked()&&e.moveLog.length>0}),St(()=>{i()}),i()}const it=document.getElementById("yarp-root");it&&es(it);
