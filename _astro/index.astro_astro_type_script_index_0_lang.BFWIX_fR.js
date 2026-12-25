import{m as Ze,h as et,S as tt,r as st,D as at,p as B,w as it,a as rt,b as ot,C as nt,P as lt,c as dt,A as le,d as ct,e as pt,f as ut,i as ht,j as Me,k as yt}from"./rng.DDeNOew1.js";import{f as X,g as mt,w as vt,a as ft,s as gt,b as Ie,c as Ue,h as Oe,r as bt,t as L,k as St,d as kt,e as $t,i as wt,j as Mt,l as Pt,m as Lt,n as he,G as qe,o as Ne,v as _t,p as Re,u as Et,q as Ct}from"./analytics.BJgV70RY.js";const y=8,de=[{index:0,name:"Up",dr:-1,dc:0,wallBit:1,oppBit:4},{index:1,name:"Right",dr:0,dc:1,wallBit:2,oppBit:8},{index:2,name:"Down",dr:1,dc:0,wallBit:4,oppBit:1},{index:3,name:"Left",dr:0,dc:-1,wallBit:8,oppBit:2}],x={easy:{label:"Easy",minOptimal:4,maxOptimal:5,multiplier:1,timeDecay:90},medium:{label:"Medium",minOptimal:6,maxOptimal:7,multiplier:1.5,timeDecay:160},hard:{label:"Hard",minOptimal:8,maxOptimal:11,multiplier:2,timeDecay:260}},Ke=[{id:0,name:"Target",symbol:"★",key:"1",color:"#f43f5e"},{id:1,name:"Cyan",symbol:"2",key:"2",color:"#38bdf8"},{id:2,name:"Emerald",symbol:"3",key:"3",color:"#10b981"},{id:3,name:"Amber",symbol:"4",key:"4",color:"#f59e0b"}];function ae(a){return`YARP-${a}`}function Se(a,t,s,n){const l=de[n];let d=t[s],h=Math.floor(d/y),e=d%y;for(;!(a[d]&l.wallBit);){const b=h+l.dr,f=e+l.dc;if(b<0||b>=y||f<0||f>=y)break;const M=b*y+f;if(t[0]===M||t[1]===M||t[2]===M||t[3]===M)break;h=b,e=f,d=M}return d}function Bt(a,t,s,n=11){if(t[0]===s)return[];const l=(E,C,g,O)=>E<<18|C<<12|g<<6|O,d=l(t[0],t[1],t[2],t[3]),h=new Set([d]),e=[d],b=[-1],f=[-1],M=[-1],k=[-1],R=[-1],N=[0];let v=0;const $=[0,0,0,0];for(;v<e.length;){const E=e[v],C=N[v];if(C>=n){v++;continue}$[0]=E>>>18&63,$[1]=E>>>12&63,$[2]=E>>>6&63,$[3]=E&63;for(let g=0;g<4;g++){const O=$[g];for(let U=0;U<4;U++){const I=Se(a,$,g,U);if(I===O)continue;const Y=g===0?I:$[0],K=g===1?I:$[1],me=g===2?I:$[2],F=g===3?I:$[3],ie=l(Y,K,me,F);if(h.has(ie))continue;h.add(ie);const re=e.length;if(e.push(ie),b.push(v),f.push(g),M.push(U),k.push(O),R.push(I),N.push(C+1),g===0&&I===s){const oe=[];let G=re;for(;G>0;)oe.push({puck:f[G],dir:M[G],from:k[G],to:R[G]}),G=b[G];return oe.reverse(),oe}if(h.size>55e3)return null}}v++}return null}function ke(a,t){const s=x[t];for(let n=0;n<120;n++){const l=Ze(et(`${a}::yarp-v1::${t}::${n}`)),d=new Uint8Array(y*y),h=(v,$,E,C,g,O)=>{d[v*y+$]|=E;const U=v+g,I=$+O;U>=0&&U<y&&I>=0&&I<y&&(d[U*y+I]|=C)};for(let v=0;v<y;v++)d[v]|=1,d[(y-1)*y+v]|=4,d[v*y]|=8,d[v*y+(y-1)]|=2;const e=new Set;let b=0;for(;e.size<7&&b<60;){b++;const v=1+Math.floor(l()*(y-2)),$=1+Math.floor(l()*(y-2)),E=v*y+$;if(e.has(E))continue;e.add(E);const C=l()<.5?de[0]:de[2],g=l()<.5?de[1]:de[3];h(v,$,C.wallBit,C.oppBit,C.dr,C.dc),h(v,$,g.wallBit,g.oppBit,g.dr,g.dc)}for(let v=0;v<4;v++){const $=1+Math.floor(l()*(y-3));v===0?h(0,$,2,8,0,1):v===1?h(y-1,$,2,8,0,1):v===2?h($,0,4,1,1,0):h($,y-1,4,1,1,0)}const f=Array.from(e),M=f[Math.floor(l()*f.length)],k=[];for(;k.length<4;){const v=Math.floor(l()*(y*y));v===M||k.includes(v)||k.push(v)}const R=[k[0],k[1],k[2],k[3]],N=Bt(d,R,M,s.maxOptimal);if(N&&N.length>=s.minOptimal&&N.length<=s.maxOptimal){const v=new Set(N.map($=>$.puck)).size;if(t==="easy"||v>=2)return{seed:a,tier:t,size:y,walls:d,startPositions:R,goal:M,optimalMoves:N}}}return ke(`${a}-fb`,"easy")}function Dt(a){const t=x[a.tier],s=Math.max(0,a.moves-a.optimal),n=4e3,l=Math.round(5e3*Math.exp(-s*.32)),d=Math.round(3e3*Math.exp(-Math.max(0,a.elapsedSec)/t.timeDecay)),h=Math.max(0,a.undos??0),e=Math.min(1400,Math.max(0,a.resets)*150+h*100),b=Math.max(1e3,n+l+d-e),f=Math.round(b*t.multiplier);return{baseScore:n,moveBonus:l,timeBonus:d,resetPenalty:e,tierMultiplier:t.multiplier,total:f,overOptimal:s,isPerfect:s===0}}function At(a){const t=a.board.optimalMoves.length,s=a.moves-t,n=x[a.board.tier].label;if(a.isDaily){const l=a.dayCompletions?["easy","medium","hard"].map(d=>{const h=a.dayCompletions?.[d];return h?h.moves===h.optimal?"🟦":"🟩":"⬜"}).join(""):s===0?"🟦":"🟩";return[`Y.A.R.P. Daily #${a.puzzleNumber} (${n})`,`${s===0?"★ OPTIMAL!":`+${s} over optimal`} · ${a.moves}/${t} moves · ${X(a.elapsedSec)}`,`Score: ${a.score.toLocaleString()} · Sweep: ${l}`,"https://yetanother.games/yarp/"].join(`
`)}return[`Y.A.R.P. Challenge · ${a.board.seed} (${n})`,`${s===0?"★ OPTIMAL!":`+${s} over optimal`} · ${a.moves}/${t} moves · ${X(a.elapsedSec)}`,`Beat my run: https://yetanother.games/yarp/?seed=${encodeURIComponent(a.board.seed)}&tier=${a.board.tier}`].join(`
`)}const Ge="ttl_yarp_free_session_v1",Pe="ttl_signed_in_hint_v1",Tt="ttl_yarp_daily_wip_v1_",Ye="ttl_yarp_active_daily_tier_v1";function Le(a){return a==="medium"||a==="hard"?a:"easy"}class xt{constructor(t){this.signedInUser=null,this.selectedPuck=0,this.moveLog=[],this.totalMoves=0,this.undoStack=[],this.undos=0,this.resets=0,this.solved=!1,this.paused=!1,this.dailyPendingStart=!1,this.lockedCompletion=null,this.freeSolvedScore=null,this.freeSolvedSec=0,this.accumulatedMs=0,this.elapsedSec=0,this.dateKey=t.dateKey,this.store=t.store,this.local="localStorage"in t?t.localStorage??null:typeof localStorage<"u"?localStorage:null,this.session="sessionStorage"in t?t.sessionStorage??null:typeof sessionStorage<"u"?sessionStorage:null,this.now=t.now??(()=>Date.now()),this.studio=t.studio??new tt({storage:this.local,now:this.now}),this.seedFactory=t.seedFactory??(()=>st("YARP"));const s=t.sharedSeed||null,n=s?null:this.loadSavedFreeSession(),l=this.readSessionHint();this.mode=s?"free":l?"daily":"free",this.tier=s?Le(t.sharedTier):this.mode==="daily"?this.pickInitialDailyTier():n?.tier??"easy";const d=this.mode==="daily"?ae(this.dateKey):s??n?.seed??this.seedFactory();this.board=ke(d,this.tier),this.positions=[...this.board.startPositions],this.startMs=this.now(),this.loadBoard(d)}isDailyGated(){return this.mode==="daily"&&!this.signedInUser}isBoardBlocked(){return this.isDailyGated()||this.dailyPendingStart||this.paused}canPause(){return this.solved||this.isDailyGated()||this.dailyPendingStart||this.paused?!1:this.mode==="daily"?this.startMs>0:this.moveLog.length>0}pause(){return this.canPause()?(this.startMs>0&&(this.accumulatedMs+=Math.max(0,this.now()-this.startMs),this.startMs=0),this.paused=!0,this.elapsedSec=Math.max(0,Math.floor(this.accumulatedMs/1e3)),this.persistCurrentProgress(),!0):!1}resume(){return!this.paused||this.solved||this.isDailyGated()||this.dailyPendingStart?!1:(this.paused=!1,this.startMs=this.now(),this.persistCurrentProgress(),!0)}getActiveElapsedMs(){return this.startMs>0&&!this.paused&&!this.solved?this.accumulatedMs+Math.max(0,this.now()-this.startMs):this.accumulatedMs}startDailyAttempt(){if(this.mode!=="daily"||!this.signedInUser||this.solved||!this.dailyPendingStart)return!1;const t=this.store.getOrStartWip(this.dateKey,this.tier);return this.dailyPendingStart=!1,this.paused=!1,this.accumulatedMs=0,this.startMs=t.startedAtMs,this.resets=t.resets,this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3)),this.saveActiveDailyTier(this.tier),this.persistCurrentProgress(),!0}pickInitialDailyTier(){const t=this.store.getDayCompletions(this.dateKey),s=this.readActiveDailyTier();if(s&&!t[s])return s;for(const n of["easy","medium","hard"])if(!t[n]&&this.store.getWip(this.dateKey,n))return n;return t.easy?t.medium?"hard":"medium":"easy"}getDayCompletions(){return this.store.getDayCompletions(this.dateKey)}getStats(){return this.store.getStats()}getStudioState(){return this.studio.getState()}readSessionHint(){if(!this.local)return!1;try{return this.local.getItem(Pe)==="1"}catch{return!1}}writeSessionHint(t){if(this.local)try{t?this.local.setItem(Pe,"1"):this.local.removeItem(Pe)}catch{}}readActiveDailyTier(){if(!this.session)return null;try{const t=this.session.getItem(Ye);if(!t)return null;const s=JSON.parse(t);if(s.dateKey===this.dateKey&&s.tier)return Le(s.tier)}catch{}return null}saveActiveDailyTier(t){if(this.session)try{this.session.setItem(Ye,JSON.stringify({dateKey:this.dateKey,tier:t}))}catch{}}dailyWipKey(t=this.tier){return`${Tt}${this.dateKey}_${t}`}loadDailyWipProgress(t=this.tier){if(!this.local)return null;try{const s=this.local.getItem(this.dailyWipKey(t));if(!s)return null;const n=JSON.parse(s);if(n.seed&&Array.isArray(n.moveLog))return{seed:n.seed,tier:t,moveLog:n.moveLog,selectedPuck:typeof n.selectedPuck=="number"?n.selectedPuck:0,undos:typeof n.undos=="number"?n.undos:0,totalMoves:typeof n.totalMoves=="number"?n.totalMoves:void 0,resets:typeof n.resets=="number"?n.resets:0,accumulatedMs:typeof n.accumulatedMs=="number"?n.accumulatedMs:void 0,runningSinceMs:typeof n.runningSinceMs=="number"?n.runningSinceMs:void 0}}catch{}return null}clearDailyWipProgress(t=this.tier){if(this.local)try{this.local.removeItem(this.dailyWipKey(t))}catch{}}persistCurrentProgress(){if(this.mode==="daily"){if(!this.local||this.solved||this.dailyPendingStart||this.isDailyGated())return;try{const t={seed:this.board.seed,tier:this.tier,moveLog:this.moveLog.map(s=>({puck:s.puck,dir:s.dir})),selectedPuck:this.selectedPuck,undos:this.undos,totalMoves:this.totalMoves,resets:this.resets,accumulatedMs:this.accumulatedMs,runningSinceMs:this.paused?0:this.startMs};this.local.setItem(this.dailyWipKey(this.tier),JSON.stringify(t))}catch{}}else this.saveFreeSession(this.board.seed,this.tier)}replaySavedMoves(t){const s=[...this.board.startPositions],n=[],l=[];let d=0;for(const h of t.moveLog){if(h.puck<0||h.puck>3||h.dir<0||h.dir>3)break;const e=s[h.puck],b=Se(this.board.walls,s,h.puck,h.dir);if(b===e)break;l.push({positions:[...s],moveLog:n.slice(),selectedPuck:d}),s[h.puck]=b,d=h.puck,n.push({puck:h.puck,dir:h.dir,from:e,to:b})}this.positions=s,this.moveLog=n,this.undoStack=l,this.undos=t.undos??0,this.totalMoves=typeof t.totalMoves=="number"?Math.max(n.length,t.totalMoves):n.length+this.undos,this.selectedPuck=t.selectedPuck>=0&&t.selectedPuck<=3?t.selectedPuck:d}loadSavedFreeSession(){if(!this.session)return null;try{const t=this.session.getItem(Ge);if(!t)return null;const s=JSON.parse(t);if(s.seed)return{seed:s.seed,tier:Le(s.tier),moveLog:Array.isArray(s.moveLog)?s.moveLog:[],selectedPuck:typeof s.selectedPuck=="number"?s.selectedPuck:0,undos:typeof s.undos=="number"?s.undos:0,totalMoves:typeof s.totalMoves=="number"?s.totalMoves:void 0,resets:typeof s.resets=="number"?s.resets:0,startedAtMs:typeof s.startedAtMs=="number"?s.startedAtMs:0,accumulatedMs:typeof s.accumulatedMs=="number"?s.accumulatedMs:void 0,runningSinceMs:typeof s.runningSinceMs=="number"?s.runningSinceMs:void 0}}catch{}return null}saveFreeSession(t,s){if(this.session)try{const n={seed:t,tier:s,moveLog:this.moveLog.map(l=>({puck:l.puck,dir:l.dir})),selectedPuck:this.selectedPuck,undos:this.undos,totalMoves:this.totalMoves,resets:this.resets,startedAtMs:this.startMs,accumulatedMs:this.accumulatedMs,runningSinceMs:this.paused?0:this.startMs};this.session.setItem(Ge,JSON.stringify(n))}catch{}}loadBoard(t){if(this.board=ke(t,this.tier),this.positions=[...this.board.startPositions],this.selectedPuck=0,this.moveLog=[],this.totalMoves=0,this.undoStack=[],this.undos=0,this.paused=!1,this.accumulatedMs=0,this.freeSolvedScore=null,this.freeSolvedSec=0,this.mode==="daily")if(!!!(this.signedInUser||this.readSessionHint()))this.lockedCompletion=null,this.solved=!1,this.dailyPendingStart=!1,this.elapsedSec=0,this.resets=0;else{const n=this.store.getCompletion(this.dateKey,this.tier);if(n)if(this.lockedCompletion=n,this.solved=!0,this.dailyPendingStart=!1,this.elapsedSec=n.elapsedSec,this.resets=n.resets,n.finalPositions&&n.finalPositions.length===4)this.positions=[...n.finalPositions];else{const l=[...this.board.startPositions];l[0]=this.board.goal,this.positions=l}else if(this.signedInUser){this.lockedCompletion=null,this.solved=!1;const l=this.store.getWip(this.dateKey,this.tier);if(l){this.dailyPendingStart=!1,this.resets=l.resets;const d=this.loadDailyWipProgress(this.tier);d&&d.seed===this.board.seed&&typeof d.accumulatedMs=="number"?(this.accumulatedMs=d.accumulatedMs,d.runningSinceMs&&d.runningSinceMs>0?(this.startMs=d.runningSinceMs,this.paused=!1):(this.startMs=0,this.paused=!0)):(this.accumulatedMs=0,this.startMs=l.startedAtMs),this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3)),d&&d.seed===this.board.seed&&d.moveLog.length>0&&this.replaySavedMoves(d)}else this.dailyPendingStart=!0,this.startMs=this.now(),this.resets=0,this.elapsedSec=0}else{this.lockedCompletion=null,this.solved=!1;const l=this.store.getWip(this.dateKey,this.tier);if(this.dailyPendingStart=!l,l){this.startMs=l.startedAtMs,this.resets=l.resets,this.elapsedSec=Math.max(0,Math.floor((this.now()-this.startMs)/1e3));const d=this.loadDailyWipProgress(this.tier);d&&d.seed===this.board.seed&&d.moveLog.length>0&&this.replaySavedMoves(d)}else this.elapsedSec=0,this.resets=0}}else{this.lockedCompletion=null,this.solved=!1,this.dailyPendingStart=!1,this.resets=0,this.startMs=this.now(),this.elapsedSec=0;const s=this.loadSavedFreeSession();s&&s.seed===this.board.seed&&s.tier===this.tier&&s.moveLog.length>0&&(this.replaySavedMoves(s),this.resets=s.resets,s.startedAtMs&&s.startedAtMs>0&&(this.startMs=s.startedAtMs,this.elapsedSec=Math.max(0,Math.floor((this.now()-this.startMs)/1e3)))),this.saveFreeSession(this.board.seed,this.tier)}}setSignedInUser(t){const s=this.signedInUser?.uid??this.signedInUser?.name??null,n=t?.uid??t?.name??null;this.signedInUser=t,this.writeSessionHint(!!t),s!==n&&this.mode==="daily"&&this.loadBoard(ae(this.dateKey))}hydrateCloudCompletions(t){let s=!1;for(const n of["easy","medium","hard"]){const l=t[n];l&&!this.store.getCompletion(this.dateKey,n)&&(this.store.saveCompletion(l),s=!0)}s&&this.mode==="daily"&&this.loadBoard(ae(this.dateKey))}signInPreview(t,s="Helf"){this.setSignedInUser({uid:`test_${s}`,name:s,provider:t})}signOutPreview(){this.setSignedInUser(null)}setMode(t){if(t===this.mode)return!1;if(this.mode=t,t==="daily")this.tier=this.pickInitialDailyTier(),this.loadBoard(ae(this.dateKey));else{const s=this.loadSavedFreeSession();s?(this.tier=s.tier,this.loadBoard(s.seed)):this.loadBoard(this.seedFactory())}return!0}setTier(t){if(t===this.tier)return!1;this.tier=t,this.mode==="daily"&&this.saveActiveDailyTier(t);const s=this.mode==="daily"?ae(this.dateKey):this.seedFactory();return this.loadBoard(s),!0}dealNewFreeBoard(t){this.mode="free",this.loadBoard(t??this.seedFactory())}openDailyTier(t){this.mode="daily",this.tier=t??this.pickInitialDailyTier(),this.saveActiveDailyTier(this.tier),this.loadBoard(ae(this.dateKey))}selectPuck(t){return this.isBoardBlocked()||t<0||t>3||this.selectedPuck===t?!1:(this.selectedPuck=t,!0)}slide(t,s){if(this.solved||this.isBoardBlocked())return{moved:!1,solvedNow:!1,isPerfect:!1,puck:t,newlyEarned:[]};const n=this.positions[t],l=Se(this.board.walls,this.positions,t,s);if(l===n)return{moved:!1,solvedNow:!1,isPerfect:!1,puck:t,newlyEarned:[]};if(this.undoStack.push({positions:[...this.positions],moveLog:this.moveLog.slice(),selectedPuck:this.selectedPuck}),this.positions[t]=l,this.selectedPuck=t,this.moveLog.push({puck:t,dir:s,from:n,to:l}),this.totalMoves+=1,this.positions[0]===this.board.goal){this.solved=!0;const d=this.accumulatedMs+(this.startMs>0?Math.max(0,this.now()-this.startMs):0);this.accumulatedMs=d,this.elapsedSec=Math.max(1,Math.floor(d/1e3));const h=Dt({moves:this.moveLog.length,optimal:this.board.optimalMoves.length,elapsedSec:this.elapsedSec,resets:this.resets,undos:this.undos,tier:this.tier});let e=[];if(this.mode==="daily"){const b=!!this.store.getCompletion(this.dateKey,this.tier),f={dateKey:this.dateKey,tier:this.tier,moves:this.moveLog.length,optimal:this.board.optimalMoves.length,elapsedSec:this.elapsedSec,resets:this.resets,score:h.total,completedAt:new Date(this.now()).toISOString(),finalPositions:[...this.positions]};if(this.store.saveCompletion(f),this.clearDailyWipProgress(this.tier),this.lockedCompletion=this.store.getCompletion(this.dateKey,this.tier)??f,!b){const M=this.store.getDayCompletions(this.dateKey),k=!!(M.easy&&M.medium&&M.hard);e=this.studio.recordDailyCompletion({gameId:"yarp",dateKey:this.dateKey,tier:this.tier,moves:f.moves,optimal:f.optimal,elapsedSec:f.elapsedSec,resets:f.resets,isTripleSweep:k}).newlyEarned}}else this.freeSolvedScore=h.total,this.freeSolvedSec=this.elapsedSec;return{moved:!0,solvedNow:!0,isPerfect:h.isPerfect,puck:t,newlyEarned:e}}return this.persistCurrentProgress(),{moved:!0,solvedNow:!1,isPerfect:!1,puck:t,newlyEarned:[]}}undo(){if(this.solved||this.isBoardBlocked()||this.undoStack.length===0)return!1;const t=this.undoStack.pop();return this.positions=t.positions,this.moveLog=t.moveLog,this.selectedPuck=t.selectedPuck,this.undos+=1,this.totalMoves+=1,this.persistCurrentProgress(),!0}resetSameBoard(){if(this.isBoardBlocked()||this.solved&&this.mode==="daily"||!this.solved&&this.moveLog.length===0)return!1;if(this.mode==="daily"){const t=this.store.incrementWipReset(this.dateKey,this.tier);this.resets=t.resets}else this.solved?(this.solved=!1,this.freeSolvedScore=null,this.freeSolvedSec=0,this.startMs=this.now(),this.accumulatedMs=0,this.elapsedSec=0,this.resets=0,this.undos=0,this.totalMoves=0):this.resets+=1;return this.positions=[...this.board.startPositions],this.selectedPuck=0,this.moveLog=[],this.undoStack=[],this.persistCurrentProgress(),!0}tickElapsed(){return!this.solved&&!this.isBoardBlocked()&&(this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3))),this.elapsedSec}getDestinations(){const t=new Map,s=new Set;if(this.solved||this.isBoardBlocked())return{destMap:t,trailSet:s};for(const n of de){const l=Se(this.board.walls,this.positions,this.selectedPuck,n.index);if(l===this.positions[this.selectedPuck])continue;t.set(l,n.index);let d=Math.floor(this.positions[this.selectedPuck]/y),h=this.positions[this.selectedPuck]%y;const e=Math.floor(l/y),b=l%y;for(;d!==e||h!==b;){d+=n.dr,h+=n.dc;const f=d*y+h;f!==l&&s.add(f)}}return{destMap:t,trailSet:s}}}const ye=['<svg class="yarp-shape-svg is-star" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1.8l3.09 6.26 6.91 1-5 4.87 1.18 6.88L12 17.56l-6.18 3.25L7 13.93 2 9.06l6.91-1L12 1.8z"/></svg>','<svg class="yarp-shape-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6.2" fill="currentColor"/></svg>','<svg class="yarp-shape-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1.6" fill="currentColor"/></svg>','<svg class="yarp-shape-svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 5.2L19.4 18H4.6L12 5.2z"/></svg>'];function It(a){const t=new at("yarp"),s=mt(),n=vt(s),l=ft(s),d=Math.max(1,l-1),h=new URLSearchParams(window.location.search),e=new xt({dateKey:s,store:t,sharedSeed:h.get("seed"),sharedTier:h.get("tier")});let b=!1,f=!1,M=null,k=null,R=[],N=!0,v=!1,$=0,E=null,C=!1,g=!1,O="",U="robohash",I={},Y=!1,K=null;async function me(){if(!k)return;O=k.name,U=Ct(k.photoUrl),K=null,Y=!1,g=!0,o();const i=await Promise.all(qe.map(async c=>[c,await Re(k.uid,c)]));I=Object.fromEntries(i),o()}async function F(i=!1){const c=++$;N=!0,o();const u=await Mt({gameId:"yarp",dateKey:s,tier:e.tier,currentUid:e.signedInUser?.uid??null,forceServer:i});c===$&&(R=u.entries,v=u.live,N=!1,o())}gt(async(i,c)=>{if(b=c,k=i,Pt(i?.uid??null,{provider:i?.provider}),e.setSignedInUser(i?{uid:i.uid,email:i.email,name:i.name,photoUrl:i.photoUrl,nameIsGenerated:i.nameIsGenerated,photoIsGenerated:i.photoIsGenerated,provider:i.provider}:null),i){const u=await Lt(i.uid,"yarp",s);e.hydrateCloudCompletions(u),!h.get("seed")&&e.mode==="free"&&e.moveLog.length===0&&e.setMode("daily")}else g=!1;!ie&&c&&(ie=!0,L("game_viewed",{game_id:"yarp",mode:e.mode,tier:e.tier,signed_in:!!i})),e.isDailyGated()&&c&&!re&&(re=!0,L("dotd_cta_shown",{game_id:"yarp",tier:e.tier})),await F()});let ie=!1,re=!1,oe=null;function G(){return`${e.mode}:${e.tier}:${e.board.seed}`}function _e(){const i=G();oe!==i&&(oe=i,L("game_started",{game_id:"yarp",mode:e.mode,tier:e.tier,date_key:s,seed:e.board.seed}))}let $e=null,ve=null,Ee=0,Ce=0,we=!1,fe=null;function Be(){e.startDailyAttempt()&&(_e(),B.play("select"),we=!0,fe!==null&&window.clearTimeout(fe),fe=window.setTimeout(()=>{we=!1,fe=null;const i=document.getElementById("yarpClock");i&&i.classList.remove("timer-flash")},1150),o())}let Q=!1,ce="easy",D=null,A=0,Z=!1,pe=null,z=!1,W=!1,ee=0,H=!1,te=[],ge=null;function ze(i){i.length!==0&&(te=[...te,...i],ge!==null&&window.clearTimeout(ge),ge=window.setTimeout(()=>{te=[],ge=null,o()},4600))}function We(){if(!g||!k)return"";const i=I[U]||k.photoUrl;return`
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
              <div class="yarp-profile-preview-name">${he(O||k.name)}</div>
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
              value="${he(O)}"
              placeholder="3–25 characters"
            />
            <button class="y-btn" id="btnRandomHandle" type="button" title="Generate a random handle">Random</button>
          </div>
          ${K?`<div class="yarp-field-error">${he(K)}</div>`:'<div class="yarp-field-note">3–25 characters. We never pull your real name or photo from Apple or Google.</div>'}

          <div class="yarp-field-label" style="margin-top:14px;">Avatar Style</div>
          <div class="yarp-avatar-grid">
            ${qe.map(c=>{const u=I[c]||"";return`
                <button
                  type="button"
                  class="yarp-avatar-choice ${U===c?"active":""}"
                  data-avatar-style="${c}"
                >
                  ${u?`<img src="${u}" alt="${Ne[c]}" width="48" height="48" referrerpolicy="no-referrer" />`:'<span class="yarp-avatar-placeholder"></span>'}
                  <span>${Ne[c]}</span>
                </button>
              `}).join("")}
          </div>

          <div class="yarp-profile-actions">
            <button class="y-btn" id="btnCancelProfile" type="button">Cancel</button>
            <button class="y-btn y-btn-primary" id="btnSaveProfile" type="button" ${Y?"disabled":""}>
              ${Y?"Saving...":"Save Profile"}
            </button>
          </div>
        </div>
      </div>
    `}function He(){if(!z)return"";const i=e.getStudioState();return`
      <div class="yarp-modal-backdrop" id="cabinetBackdrop" role="dialog" aria-modal="true" aria-label="Three Ten Labs Achievements">
        <div class="yarp-modal-card" style="max-width:520px;">
          <div class="yarp-modal-head">
            <div>
              <span class="tag">Three Ten Trophy Cabinet · ${le.filter(u=>!!i.earnedIds[u.id]).length}/${le.length}</span>
              <h2>Achievements</h2>
            </div>
            <button class="y-btn" id="btnCloseCabinet" style="padding:5px 10px;">Close</button>
          </div>
          <div class="yarp-ach-list">
            ${le.map(u=>{const P=!!i.earnedIds[u.id];return`
                <div class="yarp-ach-row ${P?"earned":"locked"}">
                  <div class="yarp-ach-token">${Me(u,P,50)}</div>
                  <div>
                    <div class="yarp-ach-name">
                      <span>${u.name}</span>
                      ${u.scope==="studio"?'<span class="yarp-scope-pill">All Games</span>':""}
                    </div>
                    <div class="yarp-ach-desc">${P?u.flavor:u.criteria}</div>
                  </div>
                </div>
              `}).join("")}
          </div>
        </div>
      </div>
    `}function je(){if(te.length===0)return"";const i=te[0],c=te.length>1?` (+${te.length-1} more)`:"";return`
      <div class="yarp-toast" role="status" aria-live="polite">
        <div class="yarp-ach-token">${Me(i,!0,42)}</div>
        <div>
          <div class="yarp-toast-kicker">Achievement Unlocked${c}</div>
          <div class="yarp-toast-title">${i.name}</div>
          <div class="yarp-toast-sub">${i.flavor}</div>
        </div>
      </div>
    `}function se(){pe!==null&&(window.clearTimeout(pe),pe=null),Z=!1}function De(i){se(),ce=i,D=ke(ae(n),i),A=0}function Ve(){if(!D)return[0,1,2,3];const i=[...D.startPositions],c=Math.min(A,D.optimalMoves.length);for(let u=0;u<c;u++){const P=D.optimalMoves[u];i[P.puck]=P.to}return i}function Je(){if(!D)return;if(Z){se(),o();return}A>=D.optimalMoves.length&&(A=0),Z=!0,o();const i=()=>{if(!(!Z||!D)){if(A>=D.optimalMoves.length){Z=!1,o();return}A+=1,B.play("bump"),o(),A<D.optimalMoves.length?pe=window.setTimeout(i,580):(Z=!1,o())}};pe=window.setTimeout(i,320)}function Xe(){if(!Q||!D)return"";const i=Ve(),c=D.optimalMoves.length,u=A>0?D.optimalMoves[A-1].puck:0,P=t.getCompletion(n,ce);return`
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
            ${["easy","medium","hard"].map(r=>`
              <button class="yarp-tier-btn ${ce===r?"active":""}" data-ytier="${r}">
                <span class="yarp-tier-name">${x[r].label}</span>
              </button>
            `).join("")}
          </div>

          <div class="yarp-modal-board-wrap">
            <div class="yarp-board-frame">
              ${Array.from({length:y*y},(r,p)=>{const _=Math.floor(p/y),q=p%y,S=D.walls[p];return`<div class="${["yarp-cell",(_+q)%2===1?"alt":"",S&1?"wt":"",S&2?"wr":"",S&4?"wb":"",S&8?"wl":"",p===D.goal?"goal":""].filter(Boolean).join(" ")}">${p===D.goal?`<div class="yarp-goal-beacon">${ye[0]}</div>`:""}</div>`}).join("")}

              <div class="yarp-pucks">
                ${i.map((r,p)=>{const _=Math.floor(r/y),q=r%y;return`
                      <div
                        class="yarp-puck puck-${p} ${u===p&&A>0?"selected":""}"
                        style="left:${q*12.5}%;top:${_*12.5}%;pointer-events:none;"
                      >
                        <div class="yarp-puck-disc">${ye[p]}</div>
                      </div>
                    `}).join("")}
              </div>
            </div>

            <div class="yarp-modal-controls">
              <div style="display:flex;gap:6px;">
                <button class="y-stage-btn" id="btnYPrev" ${A===0?"disabled":""}>◀ Prev</button>
                <button class="y-stage-btn" id="btnYPlay">${Z?"❚❚ Pause":A>=c?"↺ Replay":"▶ Play"}</button>
                <button class="y-stage-btn" id="btnYNext" ${A>=c?"disabled":""}>Next ▶</button>
              </div>
              <span class="yarp-step-status">Move ${A} / ${c}</span>
            </div>
          </div>

          <div class="yarp-yesterday-you">
            ${P?`Your Daily #${d} (${x[ce].label}): <strong>${P.moves} moves</strong> (${P.moves===P.optimal?"★ Optimal!":`+${P.moves-P.optimal} over optimal`}) in <strong>${X(P.elapsedSec)}</strong>.`:`Optimal for Daily #${d} (${x[ce].label}) was <strong>${c} moves</strong>. Step through to learn the bank-shot line!`}
          </div>
        </div>
      </div>
    `}function ne(i,c){const u=e.slide(i,c);if(u.moved){if(_e(),$e=u.puck,B.play("slide"),B.play("bump"),u.solvedNow){C=!0,B.play(u.isPerfect?"perfect":"win"),ze(u.newlyEarned);const P=e.getDayCompletions(),r=!!(P.easy&&P.medium&&P.hard),p=e.lockedCompletion?e.lockedCompletion.moves:e.moveLog.length,_=e.lockedCompletion?e.lockedCompletion.elapsedSec:e.freeSolvedSec,q=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0;L("game_completed",{game_id:"yarp",mode:e.mode,tier:e.tier,date_key:s,moves:p,par:e.board.optimalMoves.length,elapsed_sec:_,undos:e.undos,resets:e.resets,hints_used:0,score:q,is_optimal:u.isPerfect,is_triple_sweep:e.mode==="daily"&&r,is_deal_of_the_day:e.mode==="daily"});for(const S of u.newlyEarned)L("achievement_unlocked",{game_id:"yarp",achievement_id:S.id,scope:S.scope,studio_streak:e.getStudioState().currentStreak});if(e.mode==="daily"&&e.signedInUser?.uid){const S=e.tier;E="Posting verified score...",o(),St({gameId:"yarp",dateKey:s,tier:S,movesLog:e.moveLog.map(T=>({puck:T.puck,dir:T.dir})),elapsedSec:e.lockedCompletion?.elapsedSec??e.elapsedSec,undos:e.undos,resets:e.resets}).then(async T=>{L("score_submitted",{game_id:"yarp",tier:S,rank:T.rank??0,score:T.score??q,already_locked:!!T.alreadyLocked,ok:T.ok}),E=T.ok?T.rank?`Posted to Daily Board · Rank #${T.rank}`:"Posted to Daily Board":`Saved locally (${T.error||"offline"})`,e.tier===S&&(await F(!0),T.ok&&R.length===0&&window.setTimeout(()=>{e.tier===S&&F(!0)},400))})}}o(),window.setTimeout(()=>{$e=null},180)}}function o(){const i=e.getDayCompletions(),c=e.getStats(),{destMap:u,trailSet:P}=e.getDestinations(),r=e.board.optimalMoves.length,p=e.lockedCompletion?e.lockedCompletion.moves:e.moveLog.length,_=e.lockedCompletion?e.lockedCompletion.elapsedSec:e.solved?e.freeSolvedSec:e.elapsedSec,q=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0,S=e.isDailyGated(),T=e.dailyPendingStart&&!S,Ae=e.isBoardBlocked(),j=e.solved&&p===r,be=e.mode==="daily"&&e.signedInUser?i.easy?i.medium?i.hard?null:"hard":"medium":"easy":null;ot({user:e.signedInUser?{name:e.signedInUser.name,photoUrl:e.signedInUser.photoUrl,nameIsGenerated:e.signedInUser.nameIsGenerated}:null,onSignIn:()=>{M=null,e.openDailyTier(),o()},onOpenProfile:()=>me(),onSignOut:async()=>{await Oe()}});const Te=!!(e.signedInUser||!b&&e.mode==="daily"),xe=Te?Object.values(i).filter(Boolean).length:0;a.innerHTML=`
      <div class="yarp-head">
        <div class="yarp-head-title">
          <div class="ttl-switcher-wrap">
            <button type="button" class="ttl-switcher-trigger" id="btnGameSwitcher" aria-haspopup="menu" aria-expanded="${H?"true":"false"}" title="Switch Three Ten Labs game">
              <img class="yarp-head-icon" src="/img/yarp/icon.svg" alt="Y.A.R.P. icon" width="46" height="46" />
              <div>
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>02 / Daily Puzzle</span>
                <div class="ttl-switcher-title-row"><h1>Y.A.R.P.</h1>${nt}</div>
              </div>
            </button>
            ${ct("yarp",H)}
          </div>
          <p class="yarp-subtitle">Goal: land the red ★ puck on the red ★ target. Pucks slide until they hit a wall or another puck—park the other pucks as bumpers.</p>
        </div>
        <div class="yarp-head-tools">
          <button class="y-btn" id="btnOpenTutorial">${pt()}</button>
          ${e.mode==="free"?'<button class="y-btn" id="btnNewFree">New Board</button>':""}
          <button class="y-btn" id="btnMute" aria-label="${B.isMuted()?"Unmute sound":"Mute sound"}" title="${B.isMuted()?"Sound off":"Sound on"}">${ut(B.isMuted())}</button>
        </div>
      </div>

      <div class="ttl-mobile-switcher" aria-label="Mode and difficulty">
        <div class="ttl-ms-top">
          <div class="ttl-ms-modes" role="tablist">
            <button type="button" class="ttl-ms-mode ${e.mode==="daily"?"active":""}" data-mode="daily">${e.signedInUser?"":"🔒 "}Daily #${l}</button>
            <button type="button" class="ttl-ms-mode ${e.mode==="free"?"active":""}" data-mode="free">Free Play</button>
          </div>
          <span class="ttl-ms-meta">${e.mode==="daily"?`Sweep ${xe}/3`:`Seed ${e.board.seed}`}</span>
        </div>
        <div class="ttl-ms-tiers">
          ${["easy","medium","hard"].map(m=>{const w=e.mode==="daily"&&Te?i[m]:null;return`
                <button type="button" class="ttl-ms-tier ${e.tier===m?"active":""} ${w?"done":""}" data-tier="${m}">
                  <span>${x[m].label}</span>
                  ${w?"<span>✓</span>":""}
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
                <span class="yarp-metric-val">${p}</span>
              </div>
              <div class="yarp-metric">
                <span class="yarp-metric-label">Optimal</span>
                <span class="yarp-metric-val accent">${r}</span>
              </div>
              <div class="yarp-metric">
                <span class="yarp-metric-label">Time</span>
                <span class="ttl-time-row">
                  <span class="yarp-metric-val ${we?"timer-flash":""}" id="yarpClock">${X(_)}</span>
                  ${e.canPause()?`<button type="button" class="ttl-pause-mini-btn light" id="btnPauseGame" aria-label="Pause timer" title="Pause game">${lt}</button>`:""}
                </span>
              </div>
            </div>
            <div class="yarp-stage-actions">
              <button class="y-stage-btn" id="btnUndo" ${e.solved||Ae||e.undoStack.length===0?"disabled":""}>↶ Undo</button>
              <button class="y-stage-btn" id="btnReset" ${Ae||e.solved&&e.mode==="daily"||e.moveLog.length===0&&!e.solved?"disabled":""}>↺ Reset</button>
            </div>
          </div>

          <div class="yarp-board-frame ${T||S&&b||e.paused?"is-masked":""}" id="yarpBoard">
            ${Array.from({length:y*y},(m,w)=>{const V=Math.floor(w/y),ue=w%y,J=e.board.walls[w];return`<div class="${["yarp-cell",(V+ue)%2===1?"alt":"",J&1?"wt":"",J&2?"wr":"",J&4?"wb":"",J&8?"wl":"",w===e.board.goal?"goal":"",u.has(w)?"dest":"",P.has(w)?"trail":""].filter(Boolean).join(" ")}" ${u.has(w)?`data-dest="${u.get(w)}"`:""}>${w===e.board.goal?`<div class="yarp-goal-beacon">${ye[0]}</div>`:""}</div>`}).join("")}

            <div class="yarp-pucks">
              ${e.positions.map((m,w)=>{const V=Math.floor(m/y),ue=m%y,J=Ke[w];return`
                    <div
                      class="yarp-puck puck-${w} ${e.selectedPuck===w?"selected":""} ${$e===w?"bumping":""}"
                      data-puck="${w}"
                      style="left:${ue*12.5}%;top:${V*12.5}%;"
                      role="button"
                      aria-label="Select ${J.name} puck"
                    >
                      <div class="yarp-puck-disc">${ye[w]}</div>
                    </div>
                  `}).join("")}
            </div>
          </div>

          <div class="yarp-board-foot">
            <div class="yarp-puck-bar">
              ${Ke.map((m,w)=>`
                  <button
                    class="yarp-pick-btn ${e.selectedPuck===m.id?"sel":""}"
                    data-pick="${m.id}"
                    title="${m.name} puck (Key ${m.key})"
                  >${ye[w]}</button>
                `).join("")}
            </div>
            <span class="yarp-hint-text yarp-hint-desktop">Swipe any puck · Click target dot · Keys 1–4 + Arrows</span>
            <span class="yarp-hint-text yarp-hint-touch">Swipe any puck · Tap a dot</span>
          </div>

          ${S&&b?`
            <div class="yarp-gate-overlay">
              <div class="yarp-gate-box">
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>Daily #${l}</span>
                <h2>Sign in for the Daily</h2>
                <p>
                  Same three boards for everyone, one official solve per tier, ranked on the global board.
                  Sign in with your Y.A.S.S. account to carry your handle onto Y.A.R.P.
                </p>
                ${M?`<p style="color:#c83e2b;font-size:0.8rem;margin:-6px 0 12px;">${M}</p>`:""}
                <div class="yarp-auth-stack">
                  <button class="yarp-auth-btn yarp-auth-apple" id="btnSignInApple" ${f||!b?"disabled":""}>${f?"Signing in...":"Sign in with Apple"}</button>
                  <button class="yarp-auth-btn yarp-auth-google" id="btnSignInGoogle" ${f||!b?"disabled":""}>${f?"Signing in...":"Sign in with Google"}</button>
                  <button class="y-btn" id="btnGoFreeFromGate">Play Free Play without signing in</button>
                </div>
                <div class="yarp-gate-foot">Free Play never requires an account. We never sell your data.</div>
              </div>
            </div>
          `:T&&b?`
            <div class="yarp-start-overlay">
              <div class="yarp-start-box">
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>Daily #${l} · ${x[e.tier].label}</span>
                <h2>Ready to start?</h2>
                <p>
                  Optimal solution is <strong>${r} moves</strong>.
                  The clock stays at <strong>0:00</strong> until you reveal the board.
                </p>
                <button class="y-btn y-btn-primary yarp-start-cta" id="btnStartDaily">▶ Start ${x[e.tier].label} Daily</button>
                <div class="yarp-gate-foot">One official solve locks in for today's leaderboard · Press Enter or click to begin</div>
              </div>
            </div>
          `:e.paused&&!e.solved?`
            <div class="ttl-pause-overlay">
              <div class="ttl-pause-box">
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>${e.mode==="daily"?`Daily #${l} · ${x[e.tier].label}`:`Free Play · ${x[e.tier].label}`}</span>
                <h2>Game Paused</h2>
                <p>Your timer is stopped at <strong>${X(_)}</strong>. Tap below to pick up right where you left off.</p>
                <button type="button" class="ttl-pause-resume-btn" id="btnResumeGame">${dt} Resume Board</button>
              </div>
            </div>
          `:e.solved&&C?`
            <div class="yarp-victory-overlay">
              <div class="yarp-victory-box ${j?"perfect":""}">
                <span class="tag" style="color:${j?"#f6c963":"#7dd3fc"};">
                  ${j?"★ Optimal Solution!":`Solved (+${p-r} over optimal)`}
                </span>
                <div class="yarp-score-big">${q.toLocaleString()} pts</div>
                <div class="yarp-victory-meta">
                  <span>Path ${p}/${r}</span>
                  <span>Time ${X(_)}</span>
                  <span>${e.undos===0&&e.resets===0?"Clean":[e.undos>0?`${e.undos} undo${e.undos===1?"":"s"}`:"",e.resets>0?`${e.resets} reset${e.resets===1?"":"s"}`:""].filter(Boolean).join(" · ")}</span>
                </div>
                ${E&&e.mode==="daily"?`<div class="yarp-victory-status">${he(E)}</div>`:""}
                <div class="yarp-victory-actions">
                  ${be?`<button class="y-btn y-btn-cyan" id="btnVictoryNextDaily">Play ${x[be].label} →</button>`:e.mode==="free"?'<button class="y-btn y-btn-cyan" id="btnVictoryNextFree">New Board →</button>':""}
                  <button class="y-dark-btn" id="btnVictoryCopy">Copy Result</button>
                  ${e.mode==="free"&&!j?'<button class="y-dark-btn" id="btnVictoryRetry">↺ Retry Same Board</button>':""}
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
              ${["easy","medium","hard"].map(m=>{const w=!!(e.signedInUser||!b&&e.mode==="daily"),V=e.mode==="daily"&&w?i[m]:null,ue=x[m].label,J=V?`✓ ${V.moves}/${V.optimal}`:`${x[m].minOptimal}–${x[m].maxOptimal} moves`;return`
                    <button class="yarp-tier-btn ${e.tier===m?"active":""} ${V?"done":""}" data-tier="${m}">
                      <span class="yarp-tier-name">${ue}</span>
                      <span class="yarp-tier-sub">${J}</span>
                    </button>
                  `}).join("")}
            </div>

            <div class="yarp-daily-foot">
              ${e.mode==="daily"?`<span>Sweep: <strong>${e.signedInUser||!b?Object.values(i).filter(Boolean).length:0}/3</strong></span>
                     <span class="mono">Next in <strong id="yarpCountdown">${Ie(Ue())}</strong></span>`:`<span class="mono">Seed: <strong>${e.board.seed}</strong></span>
                     <span>No sign-in required</span>`}
            </div>

            ${e.mode==="daily"?`<div class="yarp-yesterday-link">
                     <span style="font-size:0.78rem;color:var(--muted);">Curious how yesterday's solved?</span>
                     <button class="y-btn" id="btnOpenYesterday" style="padding:5px 10px;font-size:0.78rem;">Yesterday's Optimal</button>
                   </div>`:""}
          </div>

          ${e.solved?`
            <div class="yarp-card yarp-result-card ${j?"perfect":""}">
              <span class="tag" style="color:${j?"#f6c963":"#7dd3fc"};">
                ${j?"★ Optimal Solution!":`Solved (+${p-r} over optimal)`}
              </span>
              <div class="yarp-score-big">${q.toLocaleString()} pts</div>
              <div class="yarp-result-meta">
                <span>Moves: ${p}/${r}</span>
                <span>Time: ${X(_)}</span>
                <span>${e.resets===0?"Clean (0 resets)":`${e.resets} reset${e.resets===1?"":"s"}`}</span>
              </div>
              ${E&&e.mode==="daily"?`<div style="font-size:0.76rem;color:#93c5fd;margin:-4px 0 10px;">${E}</div>`:""}
              <div class="yarp-result-actions">
                <button class="y-btn y-btn-cyan" id="btnCopyShare">Copy Result</button>
                ${be?`<button class="y-dark-btn" id="btnNextDaily">Play ${x[be].label} →</button>`:e.mode==="free"?`${j?"":'<button class="y-dark-btn" id="btnRetryFree">↺ Retry Same Board</button>'}
                         <button class="y-dark-btn" id="btnNextFree">New Board →</button>`:""}
              </div>
            </div>
          `:""}

          ${e.mode==="daily"?`
          <div class="yarp-card">
            <div class="yarp-card-head">
              <h3>Daily #${l} · ${x[e.tier].label}</h3>
              <span class="tag">${ht(v,bt())}</span>
            </div>
            <div class="yarp-lb-list">
              ${N?'<p style="margin:4px 0;font-size:0.84rem;color:var(--muted);">Loading standings...</p>':v?R.length===0?`<p style="margin:4px 0;font-size:0.84rem;color:var(--muted);">No finishes on today's ${x[e.tier].label} board yet—be the first!</p>`:R.map(m=>`
                          <div class="yarp-lb-row ${m.isCurrentUser?"me":""}">
                            <div class="yarp-lb-rank ${m.rank<=3?`r${m.rank}`:""}">${m.rank}</div>
                            <div class="yarp-lb-player">
                              ${m.avatar?`<img class="yarp-lb-avatar" src="${m.avatar}" alt="" width="24" height="24" referrerpolicy="no-referrer" />`:""}
                              <div>
                                <div class="yarp-lb-name-line">
                                  <span>${he(m.displayName)}</span>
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
              <h3>Free Play (Unranked)</h3>
              <span class="tag">Seed ${e.board.seed}</span>
            </div>
            <p>Practice unlimited boards at your own pace. Ready to post a verified score on today's global board? <strong>Daily #${l}</strong> has 3 fresh tiers (${xe}/3 done).</p>
            <div class="ttl-free-hook-actions">
              <button class="y-btn y-btn-primary" data-mode="daily">Play Daily #${l} →</button>
              <button class="y-btn" id="btnShareLink">Copy Challenge Link</button>
            </div>
          </div>`}

          <div class="yarp-card">
            <div class="yarp-card-head">
              <h3>Your Daily Stats</h3>
              <button class="y-btn" id="btnOpenCabinet" style="padding:4px 9px;font-size:0.74rem;">
                Badges ${le.filter(m=>!!e.getStudioState().earnedIds[m.id]).length}/${le.length}
              </button>
            </div>
            <div class="yarp-stats-grid">
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${c.currentStreak}</div><div class="yarp-stat-lbl">Streak</div></div>
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${c.totalSolved}</div><div class="yarp-stat-lbl">Solved</div></div>
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${c.perfectSolves}</div><div class="yarp-stat-lbl">Optimal</div></div>
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${c.tripleSweeps}</div><div class="yarp-stat-lbl">Sweeps</div></div>
            </div>
            <div class="yarp-token-strip" id="tokenStrip" title="Click to view all achievements">
              ${le.slice(0,6).map(m=>{const w=!!e.getStudioState().earnedIds[m.id];return`<span class="yarp-mini-token" title="${m.name}: ${w?m.flavor:m.criteria}">${Me(m,w,38)}</span>`}).join("")}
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
      ${Xe()}
      ${He()}
      ${We()}
      ${yt({gameId:"yarp",open:W,step:ee})}
      ${je()}
    `,Qe()}function Qe(){a.querySelectorAll("[data-puck]").forEach(r=>{const p=Number(r.dataset.puck);r.addEventListener("pointerdown",_=>{_.stopPropagation(),!(e.solved||e.isBoardBlocked())&&(ve=p,Ee=_.clientX,Ce=_.clientY,e.selectPuck(p)&&(B.play("select"),o()))})}),a.querySelectorAll("[data-pick]").forEach(r=>{r.addEventListener("click",()=>{e.selectPuck(Number(r.dataset.pick))&&(B.play("select"),o())})}),a.querySelectorAll("[data-dest]").forEach(r=>{r.addEventListener("click",()=>{ne(e.selectedPuck,Number(r.dataset.dest))})}),a.querySelector("#btnPauseGame")?.addEventListener("click",()=>{e.pause()&&o()}),a.querySelector("#btnResumeGame")?.addEventListener("click",()=>{e.resume()&&o()}),a.querySelector("#btnUndo")?.addEventListener("click",()=>{e.undo()&&(B.play("undo"),o())}),a.querySelector("#btnReset")?.addEventListener("click",()=>{const r=e.moveLog.length,p=e.elapsedSec;e.resetSameBoard()&&(L("game_restarted",{game_id:"yarp",mode:e.mode,tier:e.tier,moves_before_reset:r,elapsed_sec:p}),B.play("undo"),o())}),a.querySelector("#btnGameSwitcher")?.addEventListener("click",r=>{r.stopPropagation(),H=!H,o()}),a.querySelectorAll(".ttl-switcher-menu a").forEach(r=>{r.addEventListener("click",()=>{L("game_switched",{from_game:"yarp",to_game:r.getAttribute("href")||"unknown",source:"switcher"})})}),a.querySelector("#btnMute")?.addEventListener("click",()=>{B.toggleMute(),o()}),a.querySelector("#btnStartDaily")?.addEventListener("click",()=>{Be()}),a.querySelector("#btnQuickSignIn")?.addEventListener("click",()=>{M=null,e.openDailyTier(),o()}),a.querySelector("#btnSignInApple")?.addEventListener("click",async()=>{L("dotd_cta_tapped",{game_id:"yarp",provider:"apple"}),f=!0,M=null,o();try{await kt(),L("sign_in_completed",{game_id:"yarp",provider:"apple"})}catch(r){const p=r instanceof Error?r.message:"Apple sign-in failed.";L("sign_in_failed",{game_id:"yarp",provider:"apple",error_code:p}),M=p}finally{f=!1,o()}}),a.querySelector("#btnSignInGoogle")?.addEventListener("click",async()=>{L("dotd_cta_tapped",{game_id:"yarp",provider:"google"}),f=!0,M=null,o();try{await $t(),L("sign_in_completed",{game_id:"yarp",provider:"google"})}catch(r){const p=r instanceof Error?r.message:"Google sign-in failed.";L("sign_in_failed",{game_id:"yarp",provider:"google",error_code:p}),M=p}finally{f=!1,o()}}),a.querySelector("#btnOpenProfile")?.addEventListener("click",()=>{me()}),a.querySelector("#btnCloseProfile")?.addEventListener("click",()=>{g=!1,o()}),a.querySelector("#btnCancelProfile")?.addEventListener("click",()=>{g=!1,o()}),a.querySelector("#profileBackdrop")?.addEventListener("click",r=>{r.target.id==="profileBackdrop"&&(g=!1,o())}),a.querySelector("#inputProfileName")?.addEventListener("input",r=>{O=r.target.value,K=null;const p=a.querySelector(".yarp-profile-preview-name");p&&(p.textContent=O.trim()||k?.name||"")}),a.querySelector("#btnRandomHandle")?.addEventListener("click",()=>{O=wt(),K=null,o()}),a.querySelectorAll("[data-avatar-style]").forEach(r=>{r.addEventListener("click",()=>{U=r.dataset.avatarStyle,o()})}),a.querySelector("#btnSaveProfile")?.addEventListener("click",async()=>{if(!k||Y)return;const r=_t(O);if(!r.ok){K=r.error,o();return}Y=!0,K=null,o();try{const p=I[U]||await Re(k.uid,U),_=k.name,q=k.photoUrl,S=await Et(k,{name:r.value,photoUrl:p});L("profile_updated",{game_id:"yarp",changed_name:S.name!==_,changed_avatar:S.photoUrl!==q}),k=S,e.setSignedInUser({uid:S.uid,email:S.email,name:S.name,photoUrl:S.photoUrl,nameIsGenerated:S.nameIsGenerated,photoIsGenerated:S.photoIsGenerated,provider:S.provider}),g=!1,o()}catch(p){K=p instanceof Error?p.message:"Unable to save profile."}finally{Y=!1,o()}}),a.querySelector("#btnSignOut")?.addEventListener("click",async()=>{await Oe()}),a.querySelector("#btnGoFreeFromGate")?.addEventListener("click",()=>{e.setMode("free"),o()}),a.querySelector("#btnOpenTutorial")?.addEventListener("click",()=>{ee=0,W=!0,L("tutorial_opened",{game_id:"yarp",step_reached:1}),o()}),a.querySelector("#btnCloseTutorial")?.addEventListener("click",()=>{W=!1,o()}),a.querySelector("#btnTutDone")?.addEventListener("click",()=>{W=!1,L("tutorial_completed",{game_id:"yarp",step_reached:3}),o()}),a.querySelector("#btnTutPrev")?.addEventListener("click",()=>{ee=Math.max(0,ee-1),o()}),a.querySelector("#btnTutNext")?.addEventListener("click",()=>{ee=Math.min(2,ee+1),o()}),a.querySelectorAll("[data-tut-step]").forEach(r=>{r.addEventListener("click",()=>{ee=Number(r.dataset.tutStep),o()})}),a.querySelector("#tutorialBackdrop")?.addEventListener("click",r=>{r.target.id==="tutorialBackdrop"&&(W=!1,o())}),a.querySelectorAll("[data-mode]").forEach(r=>{r.addEventListener("click",()=>{const p=e.mode;r.dataset.mode==="daily"?e.setMode("daily")&&(L("mode_changed",{game_id:"yarp",from_mode:p,to_mode:"daily",tier:e.tier}),e.isDailyGated()&&!re&&(re=!0,L("dotd_cta_shown",{game_id:"yarp",tier:e.tier})),E=null,C=!1,window.history.replaceState({},"","/yarp/"),o(),F(!0)):e.setMode("free")&&(L("mode_changed",{game_id:"yarp",from_mode:p,to_mode:"free",tier:e.tier}),C=!1,o())})}),a.querySelectorAll("[data-tier]").forEach(r=>{r.addEventListener("click",()=>{const p=e.tier,_=r.dataset.tier;e.setTier(_)&&(L("tier_changed",{game_id:"yarp",mode:e.mode,from_tier:p,to_tier:_}),E=null,C=!1,o(),F(!0))})});const i=()=>{const r=e.solved,p=e.moveLog.length;C=!1,e.dealNewFreeBoard(),L("game_new_free_deal",{game_id:"yarp",tier:e.tier,prev_solved:r,prev_moves:p}),o()};a.querySelector("#btnNewFree")?.addEventListener("click",i),a.querySelector("#btnNextFree")?.addEventListener("click",i),a.querySelector("#btnVictoryNextFree")?.addEventListener("click",i),a.querySelector("#btnShareLink")?.addEventListener("click",r=>{const p=`${window.location.origin}/yarp/?seed=${encodeURIComponent(e.board.seed)}&tier=${e.tier}`;navigator.clipboard?.writeText(p),r.currentTarget.textContent="✓ Link Copied"});const c=r=>{const p=e.getDayCompletions(),_=e.lockedCompletion?e.lockedCompletion.moves:e.moveLog.length,q=e.lockedCompletion?e.lockedCompletion.elapsedSec:e.freeSolvedSec,S=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0,T=At({isDaily:e.mode==="daily",puzzleNumber:l,board:e.board,moves:_,elapsedSec:q,score:S,dayCompletions:p});navigator.clipboard?.writeText(T),L("share_game",{game_id:"yarp",mode:e.mode,tier:e.tier,score:S}),r.currentTarget.textContent="✓ Copied!"};a.querySelector("#btnCopyShare")?.addEventListener("click",c),a.querySelector("#btnVictoryCopy")?.addEventListener("click",c);const u=()=>{C=!1,E=null,e.openDailyTier(),o(),F(!0)};a.querySelector("#btnNextDaily")?.addEventListener("click",u),a.querySelector("#btnVictoryNextDaily")?.addEventListener("click",u);const P=()=>{e.resetSameBoard()&&(C=!1,B.play("undo"),o())};a.querySelector("#btnRetryFree")?.addEventListener("click",P),a.querySelector("#btnVictoryRetry")?.addEventListener("click",P),a.querySelector("#btnDismissVictory")?.addEventListener("click",()=>{C=!1,o()}),a.querySelector("#btnOpenYesterday")?.addEventListener("click",()=>{Q=!0,De(e.tier),L("yesterday_solution_opened",{game_id:"yarp",tier:e.tier}),o()}),a.querySelector("#btnCloseYesterday")?.addEventListener("click",()=>{se(),Q=!1,o()}),a.querySelector("#yesterdayBackdrop")?.addEventListener("click",r=>{r.target.id==="yesterdayBackdrop"&&(se(),Q=!1,o())}),a.querySelectorAll("[data-ytier]").forEach(r=>{r.addEventListener("click",()=>{De(r.dataset.ytier),o()})}),a.querySelector("#btnYPrev")?.addEventListener("click",()=>{se(),A>0&&(A-=1,B.play("undo"),o())}),a.querySelector("#btnYNext")?.addEventListener("click",()=>{se(),D&&A<D.optimalMoves.length&&(A+=1,B.play("bump"),o())}),a.querySelector("#btnYPlay")?.addEventListener("click",Je),a.querySelector("#btnOpenCabinet")?.addEventListener("click",()=>{z=!0,o()}),a.querySelector("#tokenStrip")?.addEventListener("click",()=>{z=!0,o()}),a.querySelector("#btnCloseCabinet")?.addEventListener("click",()=>{z=!1,o()}),a.querySelector("#cabinetBackdrop")?.addEventListener("click",r=>{r.target.id==="cabinetBackdrop"&&(z=!1,o())})}window.addEventListener("click",i=>{H&&!i.target?.closest(".ttl-switcher-wrap")&&(H=!1,o())}),window.addEventListener("pointerup",i=>{if(ve===null)return;const c=i.clientX-Ee,u=i.clientY-Ce,P=ve;if(ve=null,Math.hypot(c,u)<20)return;const r=Math.abs(c)>Math.abs(u)?c>0?1:3:u>0?2:0;ne(P,r)}),window.addEventListener("keydown",i=>{if(i.target?.tagName==="INPUT"){i.key==="Escape"&&g&&(g=!1,o());return}if(H){i.key==="Escape"&&(H=!1,o());return}if(W){i.key==="Escape"&&(W=!1,o());return}if(g){i.key==="Escape"&&(g=!1,o());return}if(z){i.key==="Escape"&&(z=!1,o());return}if(Q){i.key==="Escape"&&(se(),Q=!1,o());return}if(e.paused&&!e.solved){(i.key==="Enter"||i.key===" "||i.key==="Escape")&&(i.preventDefault(),e.resume()&&o());return}if(e.dailyPendingStart&&!e.isDailyGated()&&b){(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),Be());return}if(e.isBoardBlocked())return;if(["1","2","3","4"].includes(i.key)){e.selectPuck(Number(i.key)-1)&&(B.play("select"),o());return}const c=i.key.toLowerCase();i.key==="ArrowUp"||c==="w"?(i.preventDefault(),ne(e.selectedPuck,0)):i.key==="ArrowRight"||c==="d"?(i.preventDefault(),ne(e.selectedPuck,1)):i.key==="ArrowDown"||c==="s"?(i.preventDefault(),ne(e.selectedPuck,2)):i.key==="ArrowLeft"||c==="a"?(i.preventDefault(),ne(e.selectedPuck,3)):c==="z"?e.undo()&&(B.play("undo"),o()):c==="r"&&e.resetSameBoard()&&(B.play("undo"),o())}),window.setInterval(()=>{const i=e.tickElapsed(),c=document.getElementById("yarpClock");c&&!e.solved&&!e.isBoardBlocked()&&(c.textContent=X(i));const u=document.getElementById("yarpCountdown");u&&(u.textContent=Ie(Ue()))},500),it({shouldPause:()=>e.canPause()&&!W&&!g&&!z&&!Q&&!f,onPause:()=>{e.pause()&&o()}}),rt({mountedDateKey:s,isMidAttempt:()=>!e.solved&&!e.isBoardBlocked()&&e.moveLog.length>0}),o()}const Fe=document.getElementById("yarp-root");Fe&&It(Fe);
