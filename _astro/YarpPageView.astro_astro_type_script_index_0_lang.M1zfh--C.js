import{S as yt,D as mt,A as ue,r as Be}from"./dailyStore.MboajcIZ.js";import{a as vt,g as ft,b as gt,s as bt,f as he,o as Ye,p as ze,r as St,e as C,d as kt,t as _,u as $t,h as wt,i as Mt,q as Pt,k as We,v as Lt,j as _t,w as Ct,G as He,x as Ve,y as Et,z as je,A as Bt,B as Dt}from"./headerAuth.D0EFXSdv.js";import{m as At,h as It,r as xt,p as B,w as Tt,a as qt,C as Ut,P as Ot,b as Nt,S as Je,c as Gt,d as Rt,e as Ft,f as Kt,g as Yt,i as zt,j as Wt,k as Ht,l as Xe,n as Vt}from"./rng.JjhgMjmP.js";import{s as jt,t as O,b as Qe,l as Ze,g as et}from"./i18n.BGj8OeOC.js";const h=8,ye=[{index:0,name:"Up",dr:-1,dc:0,wallBit:1,oppBit:4},{index:1,name:"Right",dr:0,dc:1,wallBit:2,oppBit:8},{index:2,name:"Down",dr:1,dc:0,wallBit:4,oppBit:1},{index:3,name:"Left",dr:0,dc:-1,wallBit:8,oppBit:2}],q={easy:{label:"Easy",minOptimal:4,maxOptimal:5,multiplier:1,timeDecay:90},medium:{label:"Medium",minOptimal:6,maxOptimal:7,multiplier:1.5,timeDecay:160},hard:{label:"Hard",minOptimal:8,maxOptimal:11,multiplier:2,timeDecay:260}},tt=[{id:0,name:"Target",symbol:"★",key:"1",color:"#f43f5e"},{id:1,name:"Cyan",symbol:"2",key:"2",color:"#38bdf8"},{id:2,name:"Emerald",symbol:"3",key:"3",color:"#10b981"},{id:3,name:"Amber",symbol:"4",key:"4",color:"#f59e0b"}];function de(r){return`YARP-${r}`}function Me(r,t,s,n){const l=ye[n];let d=t[s],y=Math.floor(d/h),e=d%h;for(;!(r[d]&l.wallBit);){const f=y+l.dr,g=e+l.dc;if(f<0||f>=h||g<0||g>=h)break;const M=f*h+g;if(t[0]===M||t[1]===M||t[2]===M||t[3]===M)break;y=f,e=g,d=M}return d}function Jt(r,t,s,n=11){if(t[0]===s)return[];const l=(N,E,$,D)=>N<<18|E<<12|$<<6|D,d=l(t[0],t[1],t[2],t[3]),y=new Set([d]),e=[d],f=[-1],g=[-1],M=[-1],S=[-1],F=[-1],Y=[0];let v=0;const w=[0,0,0,0];for(;v<e.length;){const N=e[v],E=Y[v];if(E>=n){v++;continue}w[0]=N>>>18&63,w[1]=N>>>12&63,w[2]=N>>>6&63,w[3]=N&63;for(let $=0;$<4;$++){const D=w[$];for(let R=0;R<4;R++){const x=Me(r,w,$,R);if(x===D)continue;const ae=$===0?x:w[0],G=$===1?x:w[1],H=$===2?x:w[2],V=$===3?x:w[3],j=l(ae,G,H,V);if(y.has(j))continue;y.add(j);const J=e.length;if(e.push(j),f.push(v),g.push($),M.push(R),S.push(D),F.push(x),Y.push(E+1),$===0&&x===s){const K=[];let z=J;for(;z>0;)K.push({puck:g[z],dir:M[z],from:S[z],to:F[z]}),z=f[z];return K.reverse(),K}if(y.size>55e3)return null}}v++}return null}function Pe(r,t){const s=q[t];for(let n=0;n<120;n++){const l=At(It(`${r}::yarp-v1::${t}::${n}`)),d=new Uint8Array(h*h),y=(v,w,N,E,$,D)=>{d[v*h+w]|=N;const R=v+$,x=w+D;R>=0&&R<h&&x>=0&&x<h&&(d[R*h+x]|=E)};for(let v=0;v<h;v++)d[v]|=1,d[(h-1)*h+v]|=4,d[v*h]|=8,d[v*h+(h-1)]|=2;const e=new Set;let f=0;for(;e.size<7&&f<60;){f++;const v=1+Math.floor(l()*(h-2)),w=1+Math.floor(l()*(h-2)),N=v*h+w;if(e.has(N))continue;e.add(N);const E=l()<.5?ye[0]:ye[2],$=l()<.5?ye[1]:ye[3];y(v,w,E.wallBit,E.oppBit,E.dr,E.dc),y(v,w,$.wallBit,$.oppBit,$.dr,$.dc)}for(let v=0;v<4;v++){const w=1+Math.floor(l()*(h-3));v===0?y(0,w,2,8,0,1):v===1?y(h-1,w,2,8,0,1):v===2?y(w,0,4,1,1,0):y(w,h-1,4,1,1,0)}const g=Array.from(e),M=g[Math.floor(l()*g.length)],S=[];for(;S.length<4;){const v=Math.floor(l()*(h*h));v===M||S.includes(v)||S.push(v)}const F=[S[0],S[1],S[2],S[3]],Y=Jt(d,F,M,s.maxOptimal);if(Y&&Y.length>=s.minOptimal&&Y.length<=s.maxOptimal){const v=new Set(Y.map(w=>w.puck)).size;if(t==="easy"||v>=2)return{seed:r,tier:t,size:h,walls:d,startPositions:F,goal:M,optimalMoves:Y}}}return Pe(`${r}-fb`,"easy")}function Xt(r){const t=q[r.tier],s=Math.max(0,r.moves-r.optimal),n=4e3,l=Math.round(5e3*Math.exp(-s*.32)),d=Math.round(3e3*Math.exp(-Math.max(0,r.elapsedSec)/t.timeDecay)),y=Math.max(0,r.undos??0),e=Math.min(1400,Math.max(0,r.resets)*150+y*100),f=Math.max(1e3,n+l+d-e),g=Math.round(f*t.multiplier);return{baseScore:n,moveBonus:l,timeBonus:d,resetPenalty:e,tierMultiplier:t.multiplier,total:g,overOptimal:s,isPerfect:s===0}}const st="ttl_yarp_free_session_v1",De="ttl_signed_in_hint_v1",Qt="ttl_yarp_daily_wip_v1_",at="ttl_yarp_active_daily_tier_v1";function Ae(r){return r==="medium"||r==="hard"?r:"easy"}class Zt{constructor(t){this.signedInUser=null,this.selectedPuck=0,this.moveLog=[],this.totalMoves=0,this.undoStack=[],this.undos=0,this.resets=0,this.solved=!1,this.paused=!1,this.dailyPendingStart=!1,this.lockedCompletion=null,this.freeSolvedScore=null,this.freeSolvedSec=0,this.accumulatedMs=0,this.elapsedSec=0,this.dateKey=t.dateKey,this.store=t.store,this.local="localStorage"in t?t.localStorage??null:typeof localStorage<"u"?localStorage:null,this.session="sessionStorage"in t?t.sessionStorage??null:typeof sessionStorage<"u"?sessionStorage:null,this.now=t.now??(()=>Date.now()),this.studio=t.studio??new yt({storage:this.local,now:this.now}),this.seedFactory=t.seedFactory??(()=>xt("YARP"));const s=t.sharedSeed||null,n=s?null:this.loadSavedFreeSession(),l=this.readSessionHint();this.mode=s?"free":l?"daily":"free",this.tier=s?Ae(t.sharedTier):this.mode==="daily"?this.pickInitialDailyTier():n?.tier??"easy";const d=this.mode==="daily"?de(this.dateKey):s??n?.seed??this.seedFactory();this.board=Pe(d,this.tier),this.positions=[...this.board.startPositions],this.startMs=this.now(),this.loadBoard(d)}isDailyGated(){return this.mode==="daily"&&!this.signedInUser}isBoardBlocked(){return this.isDailyGated()||this.dailyPendingStart||this.paused}canPause(){return this.solved||this.isDailyGated()||this.dailyPendingStart||this.paused?!1:this.mode==="daily"?this.startMs>0:this.moveLog.length>0}hasInProgressAttempt(){return this.solved||this.isDailyGated()||this.dailyPendingStart?!1:this.mode==="daily"?this.startMs>0||this.accumulatedMs>0||this.moveLog.length>0:this.moveLog.length>0}pause(){return this.canPause()?(this.startMs>0&&(this.accumulatedMs+=Math.max(0,this.now()-this.startMs),this.startMs=0),this.paused=!0,this.elapsedSec=Math.max(0,Math.floor(this.accumulatedMs/1e3)),this.persistCurrentProgress(),!0):!1}resume(){return!this.paused||this.solved||this.isDailyGated()||this.dailyPendingStart?!1:(this.paused=!1,this.startMs=this.now(),this.persistCurrentProgress(),!0)}getActiveElapsedMs(){return this.startMs>0&&!this.paused&&!this.solved?this.accumulatedMs+Math.max(0,this.now()-this.startMs):this.accumulatedMs}startDailyAttempt(){if(this.mode!=="daily"||!this.signedInUser||this.solved||!this.dailyPendingStart)return!1;const t=this.store.getOrStartWip(this.dateKey,this.tier);return this.dailyPendingStart=!1,this.paused=!1,this.accumulatedMs=0,this.startMs=t.startedAtMs,this.resets=t.resets,this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3)),this.saveActiveDailyTier(this.tier),this.persistCurrentProgress(),!0}pickInitialDailyTier(){const t=this.store.getDayCompletions(this.dateKey),s=this.readActiveDailyTier();if(s&&!t[s])return s;for(const n of["easy","medium","hard"])if(!t[n]&&this.store.getWip(this.dateKey,n))return n;return t.easy?t.medium?"hard":"medium":"easy"}getDayCompletions(){return this.store.getDayCompletions(this.dateKey)}getStats(){return this.store.getStats()}getStudioState(){return this.studio.getState()}readSessionHint(){if(!this.local)return!1;try{return this.local.getItem(De)==="1"}catch{return!1}}writeSessionHint(t){if(this.local)try{t?this.local.setItem(De,"1"):this.local.removeItem(De)}catch{}}readActiveDailyTier(){if(!this.session)return null;try{const t=this.session.getItem(at);if(!t)return null;const s=JSON.parse(t);if(s.dateKey===this.dateKey&&s.tier)return Ae(s.tier)}catch{}return null}saveActiveDailyTier(t){if(this.session)try{this.session.setItem(at,JSON.stringify({dateKey:this.dateKey,tier:t}))}catch{}}dailyWipKey(t=this.tier){return`${Qt}${this.dateKey}_${t}`}loadDailyWipProgress(t=this.tier){if(!this.local)return null;try{const s=this.local.getItem(this.dailyWipKey(t));if(!s)return null;const n=JSON.parse(s);if(n.seed&&Array.isArray(n.moveLog))return{seed:n.seed,tier:t,moveLog:n.moveLog,selectedPuck:typeof n.selectedPuck=="number"?n.selectedPuck:0,undos:typeof n.undos=="number"?n.undos:0,totalMoves:typeof n.totalMoves=="number"?n.totalMoves:void 0,resets:typeof n.resets=="number"?n.resets:0,accumulatedMs:typeof n.accumulatedMs=="number"?n.accumulatedMs:void 0,runningSinceMs:typeof n.runningSinceMs=="number"?n.runningSinceMs:void 0}}catch{}return null}clearDailyWipProgress(t=this.tier){if(this.local)try{this.local.removeItem(this.dailyWipKey(t))}catch{}}persistCurrentProgress(){if(this.mode==="daily"){if(!this.local||this.solved||this.dailyPendingStart||this.isDailyGated())return;try{const t={seed:this.board.seed,tier:this.tier,moveLog:this.moveLog.map(s=>({puck:s.puck,dir:s.dir})),selectedPuck:this.selectedPuck,undos:this.undos,totalMoves:this.totalMoves,resets:this.resets,accumulatedMs:this.accumulatedMs,runningSinceMs:this.paused?0:this.startMs};this.local.setItem(this.dailyWipKey(this.tier),JSON.stringify(t))}catch{}}else this.saveFreeSession(this.board.seed,this.tier)}replaySavedMoves(t){const s=[...this.board.startPositions],n=[],l=[];let d=0;for(const y of t.moveLog){if(y.puck<0||y.puck>3||y.dir<0||y.dir>3)break;const e=s[y.puck],f=Me(this.board.walls,s,y.puck,y.dir);if(f===e)break;l.push({positions:[...s],moveLog:n.slice(),selectedPuck:d}),s[y.puck]=f,d=y.puck,n.push({puck:y.puck,dir:y.dir,from:e,to:f})}this.positions=s,this.moveLog=n,this.undoStack=l,this.undos=t.undos??0,this.totalMoves=typeof t.totalMoves=="number"?Math.max(n.length,t.totalMoves):n.length+this.undos,this.selectedPuck=t.selectedPuck>=0&&t.selectedPuck<=3?t.selectedPuck:d}loadSavedFreeSession(){if(!this.session)return null;try{const t=this.session.getItem(st);if(!t)return null;const s=JSON.parse(t);if(s.seed)return{seed:s.seed,tier:Ae(s.tier),moveLog:Array.isArray(s.moveLog)?s.moveLog:[],selectedPuck:typeof s.selectedPuck=="number"?s.selectedPuck:0,undos:typeof s.undos=="number"?s.undos:0,totalMoves:typeof s.totalMoves=="number"?s.totalMoves:void 0,resets:typeof s.resets=="number"?s.resets:0,startedAtMs:typeof s.startedAtMs=="number"?s.startedAtMs:0,accumulatedMs:typeof s.accumulatedMs=="number"?s.accumulatedMs:void 0,runningSinceMs:typeof s.runningSinceMs=="number"?s.runningSinceMs:void 0}}catch{}return null}saveFreeSession(t,s){if(this.session)try{const n={seed:t,tier:s,moveLog:this.moveLog.map(l=>({puck:l.puck,dir:l.dir})),selectedPuck:this.selectedPuck,undos:this.undos,totalMoves:this.totalMoves,resets:this.resets,startedAtMs:this.startMs,accumulatedMs:this.accumulatedMs,runningSinceMs:this.paused?0:this.startMs};this.session.setItem(st,JSON.stringify(n))}catch{}}loadBoard(t){if(this.board=Pe(t,this.tier),this.positions=[...this.board.startPositions],this.selectedPuck=0,this.moveLog=[],this.totalMoves=0,this.undoStack=[],this.undos=0,this.paused=!1,this.accumulatedMs=0,this.freeSolvedScore=null,this.freeSolvedSec=0,this.mode==="daily")if(!!!(this.signedInUser||this.readSessionHint()))this.lockedCompletion=null,this.solved=!1,this.dailyPendingStart=!1,this.elapsedSec=0,this.resets=0;else{const n=this.store.getCompletion(this.dateKey,this.tier);if(n)if(this.lockedCompletion=n,this.solved=!0,this.dailyPendingStart=!1,this.elapsedSec=n.elapsedSec,this.resets=n.resets,n.finalPositions&&n.finalPositions.length===4)this.positions=[...n.finalPositions];else{const l=[...this.board.startPositions];l[0]=this.board.goal,this.positions=l}else if(this.signedInUser){this.lockedCompletion=null,this.solved=!1;const l=this.store.getWip(this.dateKey,this.tier);if(l){this.dailyPendingStart=!1,this.resets=l.resets;const d=this.loadDailyWipProgress(this.tier);d&&d.seed===this.board.seed&&typeof d.accumulatedMs=="number"?(this.accumulatedMs=d.accumulatedMs,d.runningSinceMs&&d.runningSinceMs>0?(this.startMs=d.runningSinceMs,this.paused=!1):(this.startMs=0,this.paused=!0)):(this.accumulatedMs=0,this.startMs=l.startedAtMs),this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3)),d&&d.seed===this.board.seed&&d.moveLog.length>0&&this.replaySavedMoves(d)}else this.dailyPendingStart=!0,this.startMs=this.now(),this.resets=0,this.elapsedSec=0}else{this.lockedCompletion=null,this.solved=!1;const l=this.store.getWip(this.dateKey,this.tier);if(this.dailyPendingStart=!l,l){this.startMs=l.startedAtMs,this.resets=l.resets,this.elapsedSec=Math.max(0,Math.floor((this.now()-this.startMs)/1e3));const d=this.loadDailyWipProgress(this.tier);d&&d.seed===this.board.seed&&d.moveLog.length>0&&this.replaySavedMoves(d)}else this.elapsedSec=0,this.resets=0}}else{this.lockedCompletion=null,this.solved=!1,this.dailyPendingStart=!1,this.resets=0,this.startMs=this.now(),this.elapsedSec=0;const s=this.loadSavedFreeSession();s&&s.seed===this.board.seed&&s.tier===this.tier&&s.moveLog.length>0&&(this.replaySavedMoves(s),this.resets=s.resets,s.startedAtMs&&s.startedAtMs>0&&(this.startMs=s.startedAtMs,this.elapsedSec=Math.max(0,Math.floor((this.now()-this.startMs)/1e3)))),this.saveFreeSession(this.board.seed,this.tier)}}setSignedInUser(t){const s=this.signedInUser?.uid??this.signedInUser?.name??null,n=t?.uid??t?.name??null;this.signedInUser=t,this.writeSessionHint(!!t),s!==n&&this.mode==="daily"&&this.loadBoard(de(this.dateKey))}hydrateCloudCompletions(t){let s=!1;for(const n of["easy","medium","hard"]){const l=t[n];l&&!this.store.getCompletion(this.dateKey,n)&&(this.store.saveCompletion(l),s=!0)}s&&this.mode==="daily"&&this.loadBoard(de(this.dateKey))}signInPreview(t,s="Helf"){this.setSignedInUser({uid:`test_${s}`,name:s,provider:t})}signOutPreview(){this.setSignedInUser(null)}setMode(t){if(t===this.mode)return!1;if(this.mode==="daily"&&this.hasInProgressAttempt()&&!this.paused&&this.pause(),this.mode=t,t==="daily")this.tier=this.pickInitialDailyTier(),this.loadBoard(de(this.dateKey));else{const s=this.loadSavedFreeSession();s?(this.tier=s.tier,this.loadBoard(s.seed)):this.loadBoard(this.seedFactory())}return!0}setTier(t){if(t===this.tier)return!1;this.mode==="daily"&&this.hasInProgressAttempt()&&!this.paused&&this.pause(),this.tier=t,this.mode==="daily"&&this.saveActiveDailyTier(t);const s=this.mode==="daily"?de(this.dateKey):this.seedFactory();return this.loadBoard(s),!0}dealNewFreeBoard(t){this.mode="free",this.loadBoard(t??this.seedFactory())}openDailyTier(t){this.mode="daily",this.tier=t??this.pickInitialDailyTier(),this.saveActiveDailyTier(this.tier),this.loadBoard(de(this.dateKey))}selectPuck(t){return this.isBoardBlocked()||t<0||t>3||this.selectedPuck===t?!1:(this.selectedPuck=t,!0)}slide(t,s){if(this.solved||this.isBoardBlocked())return{moved:!1,solvedNow:!1,isPerfect:!1,puck:t,newlyEarned:[]};const n=this.positions[t],l=Me(this.board.walls,this.positions,t,s);if(l===n)return{moved:!1,solvedNow:!1,isPerfect:!1,puck:t,newlyEarned:[]};if(this.undoStack.push({positions:[...this.positions],moveLog:this.moveLog.slice(),selectedPuck:this.selectedPuck}),this.positions[t]=l,this.selectedPuck=t,this.moveLog.push({puck:t,dir:s,from:n,to:l}),this.totalMoves+=1,this.positions[0]===this.board.goal){this.solved=!0;const d=this.accumulatedMs+(this.startMs>0?Math.max(0,this.now()-this.startMs):0);this.accumulatedMs=d,this.elapsedSec=Math.max(1,Math.floor(d/1e3));const y=Xt({moves:this.moveLog.length,optimal:this.board.optimalMoves.length,elapsedSec:this.elapsedSec,resets:this.resets,undos:this.undos,tier:this.tier});let e=[];if(this.mode==="daily"){const f=!!this.store.getCompletion(this.dateKey,this.tier),g={dateKey:this.dateKey,tier:this.tier,moves:this.moveLog.length,optimal:this.board.optimalMoves.length,elapsedSec:this.elapsedSec,resets:this.resets,score:y.total,completedAt:new Date(this.now()).toISOString(),finalPositions:[...this.positions],movePucks:this.moveLog.map(M=>M.puck)};if(this.store.saveCompletion(g),this.clearDailyWipProgress(this.tier),this.lockedCompletion=this.store.getCompletion(this.dateKey,this.tier)??g,!f){const M=this.store.getDayCompletions(this.dateKey),S=!!(M.easy&&M.medium&&M.hard);e=this.studio.recordDailyCompletion({gameId:"yarp",dateKey:this.dateKey,tier:this.tier,moves:g.moves,optimal:g.optimal,elapsedSec:g.elapsedSec,resets:g.resets,isTripleSweep:S}).newlyEarned}}else this.freeSolvedScore=y.total,this.freeSolvedSec=this.elapsedSec;return{moved:!0,solvedNow:!0,isPerfect:y.isPerfect,puck:t,newlyEarned:e}}return this.persistCurrentProgress(),{moved:!0,solvedNow:!1,isPerfect:!1,puck:t,newlyEarned:[]}}undo(){if(this.solved||this.isBoardBlocked()||this.undoStack.length===0)return!1;const t=this.undoStack.pop();return this.positions=t.positions,this.moveLog=t.moveLog,this.selectedPuck=t.selectedPuck,this.undos+=1,this.totalMoves+=1,this.persistCurrentProgress(),!0}resetSameBoard(){if(this.isBoardBlocked()||this.solved&&this.mode==="daily"||!this.solved&&this.moveLog.length===0)return!1;if(this.mode==="daily"){const t=this.store.incrementWipReset(this.dateKey,this.tier);this.resets=t.resets}else this.solved?(this.solved=!1,this.freeSolvedScore=null,this.freeSolvedSec=0,this.startMs=this.now(),this.accumulatedMs=0,this.elapsedSec=0,this.resets=0,this.undos=0,this.totalMoves=0):this.resets+=1;return this.positions=[...this.board.startPositions],this.selectedPuck=0,this.moveLog=[],this.undoStack=[],this.persistCurrentProgress(),!0}tickElapsed(){return!this.solved&&!this.isBoardBlocked()&&(this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3))),this.elapsedSec}getDestinations(){const t=new Map,s=new Set;if(this.solved||this.isBoardBlocked())return{destMap:t,trailSet:s};for(const n of ye){const l=Me(this.board.walls,this.positions,this.selectedPuck,n.index);if(l===this.positions[this.selectedPuck])continue;t.set(l,n.index);let d=Math.floor(this.positions[this.selectedPuck]/h),y=this.positions[this.selectedPuck]%h;const e=Math.floor(l/h),f=l%h;for(;d!==e||y!==f;){d+=n.dr,y+=n.dc;const g=d*h+y;g!==l&&s.add(g)}}return{destMap:t,trailSet:s}}}const ge=['<svg class="yarp-shape-svg is-star" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1.8l3.09 6.26 6.91 1-5 4.87 1.18 6.88L12 17.56l-6.18 3.25L7 13.93 2 9.06l6.91-1L12 1.8z"/></svg>','<svg class="yarp-shape-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6.2" fill="currentColor"/></svg>','<svg class="yarp-shape-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1.6" fill="currentColor"/></svg>','<svg class="yarp-shape-svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 5.2L19.4 18H4.6L12 5.2z"/></svg>'];function es(r){const t=new mt("yarp"),s=vt(),n=ft(s),l=gt(s),d=Math.max(1,l-1),y=new URLSearchParams(window.location.search),e=new Zt({dateKey:s,store:t,sharedSeed:y.get("seed"),sharedTier:y.get("tier")});let f=!1,g=!1,M=null,S=null,F=[],Y=null,v=!0,w=!1,N=0,E=null,$=!1,D=!1,R="puzzle",x=!1,ae=!1,G=!1,H="",V="robohash",j={},J=!1,K=null;async function z(){if(!S)return;H=S.name,V=Dt(S.photoUrl),K=null,J=!1,G=!0,i();const a=await Promise.all(He.map(async p=>[p,await je(S.uid,p)]));j=Object.fromEntries(a),i()}async function ce(a=!1){const p=++N;v=!0,i();const u=await Lt({gameId:"yarp",dateKey:s,tier:e.tier,currentUid:e.signedInUser?.uid??null,forceServer:a});p===N&&(F=u.entries,Y=u.stats??null,w=u.live,v=!1,i())}function Ie(){if(!e.solved)return null;const a=e.lockedCompletion?e.lockedCompletion.moves:e.moveLog.length,p=e.lockedCompletion?e.lockedCompletion.elapsedSec:e.freeSolvedSec,u=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0,k=e.lockedCompletion?.movePucks&&e.lockedCompletion.movePucks.length>0?e.lockedCompletion.movePucks:e.moveLog.map(c=>c.puck),o=F.find(c=>c.isCurrentUser)?.rank??null;return{gameId:"yarp",mode:e.mode,puzzleNumber:l,dateKey:s,tier:e.tier,seed:e.board.seed,moves:a,optimal:e.board.optimalMoves.length,elapsedSec:p,resets:e.lockedCompletion?e.lockedCompletion.resets:e.resets,score:u,movePucks:k,dayCompletions:e.getDayCompletions(),community:e.mode==="daily"?{rank:o,stats:Y}:void 0}}bt(async(a,p)=>{if(f=p,S=a,_t(a?.uid??null,{provider:a?.provider}),e.setSignedInUser(a?{uid:a.uid,email:a.email,name:a.name,photoUrl:a.photoUrl,nameIsGenerated:a.nameIsGenerated,photoIsGenerated:a.photoIsGenerated,provider:a.provider}:null),a){const u=await Ct(a.uid,"yarp",s);e.hydrateCloudCompletions(u),!y.get("seed")&&e.mode==="free"&&e.moveLog.length===0&&e.setMode("daily")}else G=!1;!xe&&p&&(xe=!0,_("game_viewed",{game_id:"yarp",mode:e.mode,tier:e.tier,signed_in:!!a})),e.isDailyGated()&&p&&!be&&(be=!0,_("dotd_cta_shown",{game_id:"yarp",tier:e.tier})),await ce()});let xe=!1,be=!1,Te=null;function rt(){return`${e.mode}:${e.tier}:${e.board.seed}`}function qe(){const a=rt();Te!==a&&(Te=a,_("game_started",{game_id:"yarp",mode:e.mode,tier:e.tier,date_key:s,seed:e.board.seed}))}let Le=null,Se=null,Ue=0,Oe=0,_e=!1,ke=null;function Ne(){e.startDailyAttempt()&&(qe(),B.play("select"),_e=!0,ke!==null&&window.clearTimeout(ke),ke=window.setTimeout(()=>{_e=!1,ke=null;const a=document.getElementById("yarpClock");a&&a.classList.remove("timer-flash")},1150),i())}let ie=!1,me="easy",A=null,I=0,re=!1,ve=null,X=!1,Q=!1,oe=0,Z=!1,W=null;function Ce(a,p,u){if(!e.hasInProgressAttempt()){u();return}const k=e.paused;k||e.pause(),W={isDaily:e.mode==="daily",currentTierLabel:q[e.tier].label,destLabel:a,actionLabel:p,wasPaused:k,onConfirm:u},i()}function Ee(){if(!W)return;const a=!W.wasPaused;W=null,a&&e.resume(),i()}let ne=[],$e=null;function ot(a){a.length!==0&&(ne=[...ne,...a],$e!==null&&window.clearTimeout($e),$e=window.setTimeout(()=>{ne=[],$e=null,i()},4600))}function nt(){if(!G||!S)return"";const a=j[V]||S.photoUrl;return`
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
              <div class="yarp-profile-preview-name">${C(H||S.name)}</div>
              <div class="yarp-profile-hint">Shared across Yet Another Games leaderboards.</div>
            </div>
          </div>

          ${Ht(S.provider,S.email)}

          <label class="yarp-field-label" for="inputProfileName">Leaderboard Handle</label>
          <div class="yarp-name-row">
            <input
              id="inputProfileName"
              class="yarp-text-input"
              type="text"
              maxlength="25"
              autocomplete="off"
              value="${C(H)}"
              placeholder="3–25 characters"
            />
            <button class="y-btn" id="btnRandomHandle" type="button" title="Generate a random handle">Random</button>
          </div>
          ${K?`<div class="yarp-field-error">${C(K)}</div>`:'<div class="yarp-field-note">3–25 characters. We never pull your real name or photo from Apple or Google.</div>'}

          <div class="yarp-field-label" style="margin-top:14px;">Avatar Style</div>
          <div class="yarp-avatar-grid">
            ${He.map(p=>{const u=j[p]||"";return`
                <button
                  type="button"
                  class="yarp-avatar-choice ${V===p?"active":""}"
                  data-avatar-style="${p}"
                >
                  ${u?`<img src="${u}" alt="${Ve[p]}" width="48" height="48" referrerpolicy="no-referrer" />`:'<span class="yarp-avatar-placeholder"></span>'}
                  <span>${Ve[p]}</span>
                </button>
              `}).join("")}
          </div>

          <div class="yarp-profile-actions">
            <button class="y-btn" id="btnCancelProfile" type="button">Cancel</button>
            <button class="y-btn y-btn-primary" id="btnSaveProfile" type="button" ${J?"disabled":""}>
              ${J?"Saving...":"Save Profile"}
            </button>
          </div>
        </div>
      </div>
    `}function lt(){if(!X)return"";const a=e.getStudioState();return`
      <div class="yarp-modal-backdrop" id="cabinetBackdrop" role="dialog" aria-modal="true" aria-label="Three Ten Labs Achievements">
        <div class="yarp-modal-card" style="max-width:520px;">
          <div class="yarp-modal-head">
            <div>
              <span class="tag">Three Ten Trophy Cabinet · ${ue.filter(u=>!!a.earnedIds[u.id]).length}/${ue.length}</span>
              <h2>Achievements</h2>
            </div>
            <button class="y-btn" id="btnCloseCabinet" style="padding:5px 10px;">Close</button>
          </div>
          <div style="margin:-4px 0 12px;text-align:right;">
            <a href="${Ze(et(),"/stats/")}#trophies" style="font-size:0.8rem;font-weight:700;text-decoration:none;color:var(--cyan-ink);">View Full Stats &amp; Trophies →</a>
          </div>
          <div class="yarp-ach-list">
            ${ue.map(u=>{const k=!!a.earnedIds[u.id];return`
                <div class="yarp-ach-row ${k?"earned":"locked"}">
                  <div class="yarp-ach-token">${Be(u,k,50)}</div>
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
    `}function dt(){if(ne.length===0)return"";const a=ne[0],p=ne.length>1?` (+${ne.length-1} more)`:"";return`
      <div class="yarp-toast" role="status" aria-live="polite">
        <div class="yarp-ach-token">${Be(a,!0,42)}</div>
        <div>
          <div class="yarp-toast-kicker">Achievement Unlocked${p}</div>
          <div class="yarp-toast-title">${a.name}</div>
          <div class="yarp-toast-sub">${a.flavor}</div>
        </div>
      </div>
    `}function le(){ve!==null&&(window.clearTimeout(ve),ve=null),re=!1}function Ge(a){le(),me=a,A=Pe(de(n),a),I=0}function ct(){if(!A)return[0,1,2,3];const a=[...A.startPositions],p=Math.min(I,A.optimalMoves.length);for(let u=0;u<p;u++){const k=A.optimalMoves[u];a[k.puck]=k.to}return a}function pt(){if(!A)return;if(re){le(),i();return}I>=A.optimalMoves.length&&(I=0),re=!0,i();const a=()=>{if(!(!re||!A)){if(I>=A.optimalMoves.length){re=!1,i();return}I+=1,B.play("bump"),i(),I<A.optimalMoves.length?ve=window.setTimeout(a,580):(re=!1,i())}};ve=window.setTimeout(a,320)}function ut(){if(!ie||!A)return"";const a=ct(),p=A.optimalMoves.length,u=I>0?A.optimalMoves[I-1].puck:0,k=t.getCompletion(n,me);return`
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
              <button class="yarp-tier-btn ${me===o?"active":""}" data-ytier="${o}">
                <span class="yarp-tier-name">${q[o].label}</span>
              </button>
            `).join("")}
          </div>

          <div class="yarp-modal-board-wrap">
            <div class="yarp-board-frame">
              ${Array.from({length:h*h},(o,c)=>{const b=Math.floor(c/h),T=c%h,P=A.walls[c];return`<div class="${["yarp-cell",(b+T)%2===1?"alt":"",P&1?"wt":"",P&2?"wr":"",P&4?"wb":"",P&8?"wl":"",c===A.goal?"goal":""].filter(Boolean).join(" ")}">${c===A.goal?`<div class="yarp-goal-beacon">${ge[0]}</div>`:""}</div>`}).join("")}

              <div class="yarp-pucks">
                ${a.map((o,c)=>{const b=Math.floor(o/h),T=o%h;return`
                      <div
                        class="yarp-puck puck-${c} ${u===c&&I>0?"selected":""}"
                        style="left:${T*12.5}%;top:${b*12.5}%;pointer-events:none;"
                      >
                        <div class="yarp-puck-disc">${ge[c]}</div>
                      </div>
                    `}).join("")}
              </div>
            </div>

            <div class="yarp-modal-controls">
              <div style="display:flex;gap:6px;">
                <button class="y-stage-btn" id="btnYPrev" ${I===0?"disabled":""}>◀ Prev</button>
                <button class="y-stage-btn" id="btnYPlay">${re?"❚❚ Pause":I>=p?"↺ Replay":"▶ Play"}</button>
                <button class="y-stage-btn" id="btnYNext" ${I>=p?"disabled":""}>Next ▶</button>
              </div>
              <span class="yarp-step-status">Move ${I} / ${p}</span>
            </div>
          </div>

          <div class="yarp-yesterday-you">
            ${k?`Your Daily #${d} (${q[me].label}): <strong>${k.moves} moves</strong> (${k.moves===k.optimal?"★ Optimal!":`+${k.moves-k.optimal} over optimal`}) in <strong>${he(k.elapsedSec)}</strong>.`:`Optimal for Daily #${d} (${q[me].label}) was <strong>${p} moves</strong>. Step through to learn the bank-shot line!`}
          </div>
        </div>
      </div>
    `}function pe(a,p){const u=e.slide(a,p);if(u.moved){if(qe(),Le=u.puck,B.play("slide"),B.play("bump"),u.solvedNow){$=!0,B.play(u.isPerfect?"perfect":"win"),ot(u.newlyEarned);const k=e.getDayCompletions(),o=!!(k.easy&&k.medium&&k.hard),c=e.lockedCompletion?e.lockedCompletion.moves:e.moveLog.length,b=e.lockedCompletion?e.lockedCompletion.elapsedSec:e.freeSolvedSec,T=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0;_("game_completed",{game_id:"yarp",mode:e.mode,tier:e.tier,date_key:s,moves:c,par:e.board.optimalMoves.length,elapsed_sec:b,undos:e.undos,resets:e.resets,hints_used:0,score:T,is_optimal:u.isPerfect,is_triple_sweep:e.mode==="daily"&&o,is_deal_of_the_day:e.mode==="daily"});for(const P of u.newlyEarned)_("achievement_unlocked",{game_id:"yarp",achievement_id:P.id,scope:P.scope,studio_streak:e.getStudioState().currentStreak});if(e.mode==="daily"&&e.signedInUser?.uid){const P=e.tier;E="Posting verified score...",i(),$t({gameId:"yarp",dateKey:s,tier:P,movesLog:e.moveLog.map(U=>({puck:U.puck,dir:U.dir})),elapsedSec:e.lockedCompletion?.elapsedSec??e.elapsedSec,undos:e.undos,resets:e.resets}).then(async U=>{_("score_submitted",{game_id:"yarp",tier:P,rank:U.rank??0,score:U.score??T,already_locked:!!U.alreadyLocked,ok:U.ok}),E=U.ok?U.rank?`Posted to Daily Board · Rank #${U.rank}`:"Posted to Daily Board":`Saved locally (${U.error||"offline"})`,e.tier===P&&(await ce(!0),U.ok&&F.length===0&&window.setTimeout(()=>{e.tier===P&&ce(!0)},400))})}}i(),window.setTimeout(()=>{Le=null},180)}}function i(){const a=e.getDayCompletions(),p=e.getStats(),{destMap:u,trailSet:k}=e.getDestinations(),o=e.board.optimalMoves.length,c=e.lockedCompletion?e.lockedCompletion.moves:e.moveLog.length,b=e.lockedCompletion?e.lockedCompletion.elapsedSec:e.solved?e.freeSolvedSec:e.elapsedSec,T=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0,P=e.isDailyGated(),U=e.dailyPendingStart&&!P,Re=e.isBoardBlocked(),ee=e.solved&&c===o,we=e.mode==="daily"&&e.signedInUser?a.easy?a.medium?a.hard?null:"hard":"medium":"easy":null;St({user:e.signedInUser?{name:e.signedInUser.name,photoUrl:e.signedInUser.photoUrl,nameIsGenerated:e.signedInUser.nameIsGenerated}:null,authResolved:f,onSignIn:()=>{M=null,e.openDailyTier(),i()},onOpenProfile:()=>z(),onSignOut:async()=>{await We()}});const Fe=!!(e.signedInUser||!f&&e.mode==="daily"),Ke=Fe?Object.values(a).filter(Boolean).length:0;r.innerHTML=`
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
          <button class="y-btn" id="btnOpenTutorial">${Rt()}</button>
          ${e.mode==="free"?'<button class="y-btn" id="btnNewFree">New Board</button>':""}
          <button class="y-btn" id="btnMute" aria-label="${B.isMuted()?"Unmute sound":"Mute sound"}" title="${B.isMuted()?"Sound off":"Sound on"}">${Ft(B.isMuted())}</button>
        </div>
      </div>

      <div class="ttl-mobile-switcher" aria-label="Mode and difficulty">
        <div class="ttl-ms-top">
          <div class="ttl-ms-modes" role="tablist">
            <button type="button" class="ttl-ms-mode ${e.mode==="daily"?"active":""}" data-mode="daily">${e.signedInUser?"":"🔒 "}${C(O("daily_num",{n:l}))}</button>
            <button type="button" class="ttl-ms-mode ${e.mode==="free"?"active":""}" data-mode="free">${C(O("free_play"))}</button>
          </div>
          <span class="ttl-ms-meta">${e.mode==="daily"?`${Ke}/3`:`${e.board.seed}`}</span>
        </div>
        <div class="ttl-ms-tiers">
          ${["easy","medium","hard"].map(m=>{const L=e.mode==="daily"&&Fe?a[m]:null;return`
                <button type="button" class="ttl-ms-tier ${e.tier===m?"active":""} ${L?"done":""}" data-tier="${m}">
                  <span>${C(Qe(m))}</span>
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
                <span class="yarp-metric-label">${C(O("moves"))}</span>
                <span class="yarp-metric-val">${c}</span>
              </div>
              <div class="yarp-metric">
                <span class="yarp-metric-label">${C(O("optimal"))}</span>
                <span class="yarp-metric-val accent">${o}</span>
              </div>
              <div class="yarp-metric">
                <span class="yarp-metric-label">${C(O("time"))}</span>
                <span class="ttl-time-row">
                  <span class="yarp-metric-val ${_e?"timer-flash":""}" id="yarpClock">${he(b)}</span>
                  ${e.canPause()?`<button type="button" class="ttl-pause-mini-btn light" id="btnPauseGame" aria-label="${C(O("pause"))}" title="${C(O("pause"))}">${Ot}</button>`:""}
                </span>
              </div>
            </div>
            <div class="yarp-stage-actions">
              <button class="y-stage-btn" id="btnUndo" ${e.solved||Re||e.undoStack.length===0?"disabled":""}>↶ ${C(O("undo"))}</button>
              <button class="y-stage-btn" id="btnReset" ${Re||e.solved&&e.mode==="daily"||e.moveLog.length===0&&!e.solved?"disabled":""}>↺ ${C(O("reset"))}</button>
            </div>
          </div>

          <div class="yarp-board-frame ${U||P&&f||e.paused?"is-masked":""}" id="yarpBoard">
            ${Array.from({length:h*h},(m,L)=>{const te=Math.floor(L/h),fe=L%h,se=e.board.walls[L];return`<div class="${["yarp-cell",(te+fe)%2===1?"alt":"",se&1?"wt":"",se&2?"wr":"",se&4?"wb":"",se&8?"wl":"",L===e.board.goal?"goal":"",u.has(L)?"dest":"",k.has(L)?"trail":""].filter(Boolean).join(" ")}" ${u.has(L)?`data-dest="${u.get(L)}"`:""}>${L===e.board.goal?`<div class="yarp-goal-beacon">${ge[0]}</div>`:""}</div>`}).join("")}

            <div class="yarp-pucks">
              ${e.positions.map((m,L)=>{const te=Math.floor(m/h),fe=m%h,se=tt[L];return`
                    <div
                      class="yarp-puck puck-${L} ${e.selectedPuck===L?"selected":""} ${Le===L?"bumping":""}"
                      data-puck="${L}"
                      style="left:${fe*12.5}%;top:${te*12.5}%;"
                      role="button"
                      aria-label="Select ${se.name} puck"
                    >
                      <div class="yarp-puck-disc">${ge[L]}</div>
                    </div>
                  `}).join("")}
            </div>
          </div>

          <div class="yarp-board-foot">
            <div class="yarp-puck-bar">
              ${tt.map((m,L)=>`
                  <button
                    class="yarp-pick-btn ${e.selectedPuck===m.id?"sel":""}"
                    data-pick="${m.id}"
                    title="${m.name} puck (Key ${m.key})"
                  >${ge[L]}</button>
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
          `:U&&f?`
            <div class="yarp-start-overlay">
              <div class="yarp-start-box">
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>Daily #${l} · ${q[e.tier].label}</span>
                <h2>Optimal: ${o} moves</h2>
                <button class="y-btn y-btn-primary yarp-start-cta" id="btnStartDaily">Start ${q[e.tier].label} Daily</button>
              </div>
            </div>
          `:e.paused&&!e.solved&&!W?`
            <div class="ttl-pause-overlay">
              <div class="ttl-pause-box">
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>${e.mode==="daily"?`Daily #${l} · ${q[e.tier].label}`:`Free Play · ${q[e.tier].label}`}</span>
                <h2>${C(O("paused"))}</h2>
                <p><strong>${he(b)}</strong></p>
                <button type="button" class="ttl-pause-resume-btn" id="btnResumeGame">${Nt} ${C(O("resume"))}</button>
              </div>
            </div>
          `:e.solved&&$?`
            <div class="yarp-victory-overlay">
              <div class="yarp-victory-box ${ee?"perfect":""}">
                <span class="tag" style="color:${ee?"#f6c963":"#7dd3fc"};">
                  ${ee?"★ Optimal Solution!":`Solved (+${c-o} over optimal)`}
                </span>
                <div class="yarp-score-big">${T.toLocaleString()} pts</div>
                <div class="yarp-victory-meta">
                  <span>Path ${c}/${o}</span>
                  <span>Time ${he(b)}</span>
                  <span>${e.undos===0&&e.resets===0?"Clean":[e.undos>0?`${e.undos} undo${e.undos===1?"":"s"}`:"",e.resets>0?`${e.resets} reset${e.resets===1?"":"s"}`:""].filter(Boolean).join(" · ")}</span>
                </div>
                ${E&&e.mode==="daily"?`<div class="yarp-victory-status">${C(E)}</div>`:""}
                <div class="yarp-victory-actions">
                  ${we?`<button class="y-btn y-btn-cyan" id="btnVictoryNextDaily">Play ${q[we].label} →</button>`:e.mode==="free"?'<button class="y-btn y-btn-cyan" id="btnVictoryNextFree">New Board →</button>':""}
                  <button class="y-dark-btn ttl-inline-share-btn" id="btnVictoryCopy">${Je} ${C(O("share_result"))}</button>
                  ${e.mode==="free"&&!ee?'<button class="y-dark-btn" id="btnVictoryRetry">↺ Retry Same Board</button>':""}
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
                ${e.signedInUser?"":"🔒 "}${C(O("daily_num",{n:l}))}
              </button>
              <button class="yarp-mode-tab ${e.mode==="free"?"active":""}" data-mode="free" role="tab">${C(O("free_play"))}</button>
            </div>

            <div class="yarp-tier-grid">
              ${["easy","medium","hard"].map(m=>{const L=!!(e.signedInUser||!f&&e.mode==="daily"),te=e.mode==="daily"&&L?a[m]:null,fe=Qe(m),se=te?`✓ ${te.moves}/${te.optimal}`:`${q[m].minOptimal}–${q[m].maxOptimal}`;return`
                    <button class="yarp-tier-btn ${e.tier===m?"active":""} ${te?"done":""}" data-tier="${m}">
                      <span class="yarp-tier-name">${C(fe)}</span>
                      <span class="yarp-tier-sub">${se}</span>
                    </button>
                  `}).join("")}
            </div>

            <div class="yarp-daily-foot">
              ${e.mode==="daily"?`<span>Sweep: <strong>${e.signedInUser||!f?Object.values(a).filter(Boolean).length:0}/3</strong></span>
                     <span class="mono">Next in <strong id="yarpCountdown">${Ye(ze())}</strong></span>`:`<span class="mono">Seed: <strong>${e.board.seed}</strong></span>
                     <span>No sign-in required</span>`}
            </div>

            ${e.mode==="daily"?`<div class="yarp-yesterday-link">
                     <span style="font-size:0.8rem;font-weight:600;color:var(--ink);">Yesterday’s Optimal</span>
                     <button class="y-btn" id="btnOpenYesterday" style="padding:5px 10px;font-size:0.78rem;">Replay</button>
                   </div>`:""}
          </div>

          ${e.solved?`
            <div class="yarp-card yarp-result-card ${ee?"perfect":""}">
              <span class="tag" style="color:${ee?"#f6c963":"#7dd3fc"};">
                ${ee?"★ Optimal Solution!":`Solved (+${c-o} over optimal)`}
              </span>
              <div class="yarp-score-big">${T.toLocaleString()} pts</div>
              <div class="yarp-result-meta">
                <span>Moves: ${c}/${o}</span>
                <span>Time: ${he(b)}</span>
                <span>${e.resets===0?"Clean (0 resets)":`${e.resets} reset${e.resets===1?"":"s"}`}</span>
              </div>
              ${E&&e.mode==="daily"?`<div style="font-size:0.76rem;color:#93c5fd;margin:-4px 0 10px;">${E}</div>`:""}
              <div class="yarp-result-actions">
                <button class="y-btn y-btn-cyan ttl-inline-share-btn" id="btnCopyShare">${Je} ${C(O("share_result"))}</button>
                ${we?`<button class="y-dark-btn" id="btnNextDaily">Play ${q[we].label} →</button>`:e.mode==="free"?`${ee?"":'<button class="y-dark-btn" id="btnRetryFree">↺ Retry Same Board</button>'}
                         <button class="y-dark-btn" id="btnNextFree">New Board →</button>`:""}
              </div>
            </div>
          `:""}

          ${e.mode==="daily"?`
          <div class="yarp-card">
            <div class="yarp-card-head">
              <h3>Daily #${l} · ${q[e.tier].label}</h3>
              <span class="tag">${Kt(w,kt())}</span>
            </div>
            <div class="yarp-lb-list">
              ${v?'<p style="margin:4px 0;font-size:0.84rem;color:var(--muted);">Loading standings...</p>':w?F.length===0?`<p style="margin:4px 0;font-size:0.84rem;color:var(--muted);">No finishes on today's ${q[e.tier].label} board yet—be the first!</p>`:F.map(m=>`
                          <div class="yarp-lb-row ${m.isCurrentUser?"me":""}">
                            <div class="yarp-lb-rank ${m.rank<=3?`r${m.rank}`:""}">${m.rank}</div>
                            <div class="yarp-lb-player">
                              ${m.avatar?`<img class="yarp-lb-avatar" src="${m.avatar}" alt="" width="24" height="24" referrerpolicy="no-referrer" />`:""}
                              <div>
                                <div class="yarp-lb-name-line">
                                  <span>${C(m.displayName)}</span>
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
            <p>Unranked practice. Daily #${l} (${Ke}/3 done) posts to the global board.</p>
            <div class="ttl-free-hook-actions">
              <button class="y-btn y-btn-primary" data-mode="daily">Play Daily #${l} →</button>
              <button class="y-btn" id="btnShareLink">Copy Challenge Link</button>
            </div>
          </div>`}

          <div class="yarp-card">
            <div class="yarp-card-head">
              <h3>Your Daily Stats</h3>
              <button class="y-btn" id="btnOpenCabinet" style="padding:4px 9px;font-size:0.74rem;">
                Badges ${ue.filter(m=>!!e.getStudioState().earnedIds[m.id]).length}/${ue.length}
              </button>
            </div>
            <div class="yarp-stats-grid">
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${p.currentStreak}</div><div class="yarp-stat-lbl">Streak</div></div>
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${p.totalSolved}</div><div class="yarp-stat-lbl">Solved</div></div>
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${p.perfectSolves}</div><div class="yarp-stat-lbl">Optimal</div></div>
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${p.tripleSweeps}</div><div class="yarp-stat-lbl">Sweeps</div></div>
            </div>
            <div class="yarp-token-strip" id="tokenStrip" title="Click to view all achievements">
              ${ue.slice(0,6).map(m=>{const L=!!e.getStudioState().earnedIds[m.id];return`<span class="yarp-mini-token" title="${m.name}: ${L?m.flavor:m.criteria}">${Be(m,L,38)}</span>`}).join("")}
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
      ${Yt({gameId:"yarp",open:Q,step:oe})}
      ${zt({open:D,scope:R,input:D?Ie():null,summary:D?Xe(s,l):null,copied:x,savedImage:ae})}
      ${Wt(W)}
      ${dt()}
    `,ht()}function ht(){r.querySelectorAll("[data-puck]").forEach(o=>{const c=Number(o.dataset.puck);o.addEventListener("pointerdown",b=>{b.stopPropagation(),!(e.solved||e.isBoardBlocked())&&(Se=c,Ue=b.clientX,Oe=b.clientY,e.selectPuck(c)&&(B.play("select"),i()))})}),r.querySelectorAll("[data-pick]").forEach(o=>{o.addEventListener("click",()=>{e.selectPuck(Number(o.dataset.pick))&&(B.play("select"),i())})}),r.querySelectorAll("[data-dest]").forEach(o=>{o.addEventListener("click",()=>{pe(e.selectedPuck,Number(o.dataset.dest))})}),r.querySelector("#btnPauseGame")?.addEventListener("click",()=>{e.pause()&&i()}),r.querySelector("#btnResumeGame")?.addEventListener("click",()=>{e.resume()&&i()}),r.querySelector("#btnUndo")?.addEventListener("click",()=>{e.undo()&&(B.play("undo"),i())}),r.querySelector("#btnReset")?.addEventListener("click",()=>{const o=e.moveLog.length,c=e.elapsedSec;e.resetSameBoard()&&(_("game_restarted",{game_id:"yarp",mode:e.mode,tier:e.tier,moves_before_reset:o,elapsed_sec:c}),B.play("undo"),i())}),r.querySelector("#btnGameSwitcher")?.addEventListener("click",o=>{o.stopPropagation(),Z=!Z,i()}),r.querySelectorAll(".ttl-switcher-menu a").forEach(o=>{o.addEventListener("click",()=>{_("game_switched",{from_game:"yarp",to_game:o.getAttribute("href")||"unknown",source:"switcher"})})}),r.querySelector("#btnMute")?.addEventListener("click",()=>{B.toggleMute(),i()}),r.querySelector("#btnStartDaily")?.addEventListener("click",()=>{Ne()}),r.querySelector("#btnQuickSignIn")?.addEventListener("click",()=>{M=null,e.openDailyTier(),i()}),r.querySelector("#btnSignInApple")?.addEventListener("click",async()=>{_("dotd_cta_tapped",{game_id:"yarp",provider:"apple"}),g=!0,M=null,i();try{await wt(),_("sign_in_completed",{game_id:"yarp",provider:"apple"})}catch(o){const c=o instanceof Error?o.message:"Apple sign-in failed.";_("sign_in_failed",{game_id:"yarp",provider:"apple",error_code:c}),M=c}finally{g=!1,i()}}),r.querySelector("#btnSignInGoogle")?.addEventListener("click",async()=>{_("dotd_cta_tapped",{game_id:"yarp",provider:"google"}),g=!0,M=null,i();try{await Mt(),_("sign_in_completed",{game_id:"yarp",provider:"google"})}catch(o){const c=o instanceof Error?o.message:"Google sign-in failed.";_("sign_in_failed",{game_id:"yarp",provider:"google",error_code:c}),M=c}finally{g=!1,i()}}),r.querySelector("#btnOpenProfile")?.addEventListener("click",()=>{z()}),r.querySelector("#btnCloseProfile")?.addEventListener("click",()=>{G=!1,i()}),r.querySelector("#btnCancelProfile")?.addEventListener("click",()=>{G=!1,i()}),r.querySelector("#profileBackdrop")?.addEventListener("click",o=>{o.target.id==="profileBackdrop"&&(G=!1,i())}),r.querySelector("#inputProfileName")?.addEventListener("input",o=>{H=o.target.value,K=null;const c=r.querySelector(".yarp-profile-preview-name");c&&(c.textContent=H.trim()||S?.name||"")}),r.querySelector("#btnRandomHandle")?.addEventListener("click",()=>{H=Pt(),K=null,i()}),r.querySelectorAll("[data-avatar-style]").forEach(o=>{o.addEventListener("click",()=>{V=o.dataset.avatarStyle,i()})}),r.querySelector("#btnSaveProfile")?.addEventListener("click",async()=>{if(!S||J)return;const o=Et(H);if(!o.ok){K=o.error,i();return}J=!0,K=null,i();try{const c=j[V]||await je(S.uid,V),b=S.name,T=S.photoUrl,P=await Bt(S,{name:o.value,photoUrl:c});_("profile_updated",{game_id:"yarp",changed_name:P.name!==b,changed_avatar:P.photoUrl!==T}),S=P,e.setSignedInUser({uid:P.uid,email:P.email,name:P.name,photoUrl:P.photoUrl,nameIsGenerated:P.nameIsGenerated,photoIsGenerated:P.photoIsGenerated,provider:P.provider}),G=!1,i()}catch(c){K=c instanceof Error?c.message:"Unable to save profile."}finally{J=!1,i()}}),r.querySelector("#btnSignOut")?.addEventListener("click",async()=>{await We()}),r.querySelector("#btnGoFreeFromGate")?.addEventListener("click",()=>{e.setMode("free"),i()}),r.querySelector("#btnOpenTutorial")?.addEventListener("click",()=>{oe=0,Q=!0,_("tutorial_opened",{game_id:"yarp",step_reached:1}),i()}),r.querySelector("#btnCloseTutorial")?.addEventListener("click",()=>{Q=!1,i()}),r.querySelector("#btnTutDone")?.addEventListener("click",()=>{Q=!1,_("tutorial_completed",{game_id:"yarp",step_reached:3}),i()}),r.querySelector("#btnTutPrev")?.addEventListener("click",()=>{oe=Math.max(0,oe-1),i()}),r.querySelector("#btnTutNext")?.addEventListener("click",()=>{oe=Math.min(2,oe+1),i()}),r.querySelectorAll("[data-tut-step]").forEach(o=>{o.addEventListener("click",()=>{oe=Number(o.dataset.tutStep),i()})}),r.querySelector("#tutorialBackdrop")?.addEventListener("click",o=>{o.target.id==="tutorialBackdrop"&&(Q=!1,i())}),r.querySelector("#btnConfirmKeepPlaying")?.addEventListener("click",Ee),r.querySelector("#switchConfirmBackdrop")?.addEventListener("click",o=>{o.target.id==="switchConfirmBackdrop"&&Ee()}),r.querySelector("#btnConfirmProceed")?.addEventListener("click",()=>{const o=W?.onConfirm;W=null,o?.()}),r.querySelectorAll("[data-mode]").forEach(o=>{o.addEventListener("click",()=>{const c=e.mode,b=o.dataset.mode;if(b===c)return;const T=b==="daily"?`Daily #${l}`:"Free Play";Ce(T,`Switch to ${T}`,()=>{b==="daily"?e.setMode("daily")&&(_("mode_changed",{game_id:"yarp",from_mode:c,to_mode:"daily",tier:e.tier}),e.isDailyGated()&&!be&&(be=!0,_("dotd_cta_shown",{game_id:"yarp",tier:e.tier})),E=null,$=!1,window.history.replaceState({},"",Ze(et(),"/yarp/")),i(),ce(!0)):e.setMode("free")&&(_("mode_changed",{game_id:"yarp",from_mode:c,to_mode:"free",tier:e.tier}),$=!1,i())})})}),r.querySelectorAll("[data-tier]").forEach(o=>{o.addEventListener("click",()=>{const c=e.tier,b=o.dataset.tier;if(b===c)return;const T=q[b].label;Ce(T,`Switch to ${T}`,()=>{e.setTier(b)&&(_("tier_changed",{game_id:"yarp",mode:e.mode,from_tier:c,to_tier:b}),E=null,$=!1,i(),ce(!0))})})});const a=()=>{Ce("a new board","Deal New Board",()=>{const c=e.solved,b=e.moveLog.length;$=!1,e.dealNewFreeBoard(),_("game_new_free_deal",{game_id:"yarp",tier:e.tier,prev_solved:c,prev_moves:b}),i()})};r.querySelector("#btnNewFree")?.addEventListener("click",a),r.querySelector("#btnNextFree")?.addEventListener("click",a),r.querySelector("#btnVictoryNextFree")?.addEventListener("click",a),r.querySelector("#btnShareLink")?.addEventListener("click",o=>{const c=`${window.location.origin}/yarp/?seed=${encodeURIComponent(e.board.seed)}&tier=${e.tier}`;navigator.clipboard?.writeText(c),o.currentTarget.textContent="✓ Link Copied"});const p=()=>{e.solved&&(R="puzzle",x=!1,ae=!1,D=!0,i())};if(r.querySelector("#btnCopyShare")?.addEventListener("click",p),r.querySelector("#btnVictoryCopy")?.addEventListener("click",p),D){const o=Ie(),c=Xe(s,l);Vt({root:r,open:D,scope:R,input:o,summary:c,onClose:()=>{D=!1,i()},onScopeChange:b=>{R=b,x=!1,ae=!1,i()},onCopied:()=>{x=!0,i(),window.setTimeout(()=>{D&&(x=!1,i())},1800)},onSavedImage:()=>{ae=!0,i(),window.setTimeout(()=>{D&&(ae=!1,i())},1800)},onTrackShare:()=>{const b=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0;_("share_game",{game_id:"yarp",mode:e.mode,tier:e.tier,score:b})}})}const u=()=>{$=!1,E=null,e.openDailyTier(),i(),ce(!0)};r.querySelector("#btnNextDaily")?.addEventListener("click",u),r.querySelector("#btnVictoryNextDaily")?.addEventListener("click",u);const k=()=>{e.resetSameBoard()&&($=!1,B.play("undo"),i())};r.querySelector("#btnRetryFree")?.addEventListener("click",k),r.querySelector("#btnVictoryRetry")?.addEventListener("click",k),r.querySelector("#btnDismissVictory")?.addEventListener("click",()=>{$=!1,i()}),r.querySelector("#btnOpenYesterday")?.addEventListener("click",()=>{ie=!0,Ge(e.tier),_("yesterday_solution_opened",{game_id:"yarp",tier:e.tier}),i()}),r.querySelector("#btnCloseYesterday")?.addEventListener("click",()=>{le(),ie=!1,i()}),r.querySelector("#yesterdayBackdrop")?.addEventListener("click",o=>{o.target.id==="yesterdayBackdrop"&&(le(),ie=!1,i())}),r.querySelectorAll("[data-ytier]").forEach(o=>{o.addEventListener("click",()=>{Ge(o.dataset.ytier),i()})}),r.querySelector("#btnYPrev")?.addEventListener("click",()=>{le(),I>0&&(I-=1,B.play("undo"),i())}),r.querySelector("#btnYNext")?.addEventListener("click",()=>{le(),A&&I<A.optimalMoves.length&&(I+=1,B.play("bump"),i())}),r.querySelector("#btnYPlay")?.addEventListener("click",pt),r.querySelector("#btnOpenCabinet")?.addEventListener("click",()=>{X=!0,i()}),r.querySelector("#tokenStrip")?.addEventListener("click",()=>{X=!0,i()}),r.querySelector("#btnCloseCabinet")?.addEventListener("click",()=>{X=!1,i()}),r.querySelector("#cabinetBackdrop")?.addEventListener("click",o=>{o.target.id==="cabinetBackdrop"&&(X=!1,i())})}window.addEventListener("click",a=>{Z&&!a.target?.closest(".ttl-switcher-wrap")&&(Z=!1,i())}),window.addEventListener("pointerup",a=>{if(Se===null)return;const p=a.clientX-Ue,u=a.clientY-Oe,k=Se;if(Se=null,Math.hypot(p,u)<20)return;const o=Math.abs(p)>Math.abs(u)?p>0?1:3:u>0?2:0;pe(k,o)}),window.addEventListener("keydown",a=>{if(a.target?.tagName==="INPUT"){a.key==="Escape"&&G&&(G=!1,i());return}if(Z){a.key==="Escape"&&(Z=!1,i());return}if(Q){a.key==="Escape"&&(Q=!1,i());return}if(G){a.key==="Escape"&&(G=!1,i());return}if(X){a.key==="Escape"&&(X=!1,i());return}if(ie){a.key==="Escape"&&(le(),ie=!1,i());return}if(D){a.key==="Escape"&&(D=!1,i());return}if(W){a.key==="Escape"&&Ee();return}if(e.paused&&!e.solved){(a.key==="Enter"||a.key===" "||a.key==="Escape")&&(a.preventDefault(),e.resume()&&i());return}if(e.dailyPendingStart&&!e.isDailyGated()&&f){(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),Ne());return}if(e.isBoardBlocked())return;if(["1","2","3","4"].includes(a.key)){e.selectPuck(Number(a.key)-1)&&(B.play("select"),i());return}const p=a.key.toLowerCase();a.key==="ArrowUp"||p==="w"?(a.preventDefault(),pe(e.selectedPuck,0)):a.key==="ArrowRight"||p==="d"?(a.preventDefault(),pe(e.selectedPuck,1)):a.key==="ArrowDown"||p==="s"?(a.preventDefault(),pe(e.selectedPuck,2)):a.key==="ArrowLeft"||p==="a"?(a.preventDefault(),pe(e.selectedPuck,3)):p==="z"?e.undo()&&(B.play("undo"),i()):p==="r"&&e.resetSameBoard()&&(B.play("undo"),i())}),window.setInterval(()=>{const a=e.tickElapsed(),p=document.getElementById("yarpClock");p&&!e.solved&&!e.isBoardBlocked()&&(p.textContent=he(a));const u=document.getElementById("yarpCountdown");u&&(u.textContent=Ye(ze()))},500),Tt({shouldPause:()=>e.canPause()&&!W&&!Q&&!G&&!X&&!ie&&!g,onPause:()=>{e.pause()&&i()}}),qt({mountedDateKey:s,isMidAttempt:()=>!e.solved&&!e.isBoardBlocked()&&e.moveLog.length>0}),jt(()=>{i()}),i()}const it=document.getElementById("yarp-root");it&&es(it);
