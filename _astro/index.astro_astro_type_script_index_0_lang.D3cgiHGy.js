import{m as st,h as at,S as it,r as rt,D as ot,p as A,w as nt,a as lt,b as dt,C as ct,P as pt,c as ut,A as de,d as ht,e as yt,f as mt,i as vt,j as Ee,k as ft,l as gt}from"./rng.KAZnwIqP.js";import{f as Q,g as bt,w as St,a as kt,s as $t,b as Oe,c as Ne,h as Ke,r as wt,t as E,j as Mt,d as Pt,e as Lt,i as Et,k as Ct,l as _t,m as Dt,n as ye,G as Ge,o as Re,v as Bt,p as Fe,u as At,q as It}from"./analytics.BN3pzeuF.js";const y=8,ce=[{index:0,name:"Up",dr:-1,dc:0,wallBit:1,oppBit:4},{index:1,name:"Right",dr:0,dc:1,wallBit:2,oppBit:8},{index:2,name:"Down",dr:1,dc:0,wallBit:4,oppBit:1},{index:3,name:"Left",dr:0,dc:-1,wallBit:8,oppBit:2}],D={easy:{label:"Easy",minOptimal:4,maxOptimal:5,multiplier:1,timeDecay:90},medium:{label:"Medium",minOptimal:6,maxOptimal:7,multiplier:1.5,timeDecay:160},hard:{label:"Hard",minOptimal:8,maxOptimal:11,multiplier:2,timeDecay:260}},Ye=[{id:0,name:"Target",symbol:"★",key:"1",color:"#f43f5e"},{id:1,name:"Cyan",symbol:"2",key:"2",color:"#38bdf8"},{id:2,name:"Emerald",symbol:"3",key:"3",color:"#10b981"},{id:3,name:"Amber",symbol:"4",key:"4",color:"#f59e0b"}];function ie(i){return`YARP-${i}`}function ke(i,t,s,n){const l=ce[n];let d=t[s],h=Math.floor(d/y),e=d%y;for(;!(i[d]&l.wallBit);){const b=h+l.dr,f=e+l.dc;if(b<0||b>=y||f<0||f>=y)break;const L=b*y+f;if(t[0]===L||t[1]===L||t[2]===L||t[3]===L)break;h=b,e=f,d=L}return d}function Tt(i,t,s,n=11){if(t[0]===s)return[];const l=(C,_,g,O)=>C<<18|_<<12|g<<6|O,d=l(t[0],t[1],t[2],t[3]),h=new Set([d]),e=[d],b=[-1],f=[-1],L=[-1],$=[-1],K=[-1],N=[0];let v=0;const M=[0,0,0,0];for(;v<e.length;){const C=e[v],_=N[v];if(_>=n){v++;continue}M[0]=C>>>18&63,M[1]=C>>>12&63,M[2]=C>>>6&63,M[3]=C&63;for(let g=0;g<4;g++){const O=M[g];for(let U=0;U<4;U++){const q=ke(i,M,g,U);if(q===O)continue;const Y=g===0?q:M[0],G=g===1?q:M[1],ve=g===2?q:M[2],z=g===3?q:M[3],re=l(Y,G,ve,z);if(h.has(re))continue;h.add(re);const oe=e.length;if(e.push(re),b.push(v),f.push(g),L.push(U),$.push(O),K.push(q),N.push(_+1),g===0&&q===s){const ne=[];let F=oe;for(;F>0;)ne.push({puck:f[F],dir:L[F],from:$[F],to:K[F]}),F=b[F];return ne.reverse(),ne}if(h.size>55e3)return null}}v++}return null}function $e(i,t){const s=D[t];for(let n=0;n<120;n++){const l=st(at(`${i}::yarp-v1::${t}::${n}`)),d=new Uint8Array(y*y),h=(v,M,C,_,g,O)=>{d[v*y+M]|=C;const U=v+g,q=M+O;U>=0&&U<y&&q>=0&&q<y&&(d[U*y+q]|=_)};for(let v=0;v<y;v++)d[v]|=1,d[(y-1)*y+v]|=4,d[v*y]|=8,d[v*y+(y-1)]|=2;const e=new Set;let b=0;for(;e.size<7&&b<60;){b++;const v=1+Math.floor(l()*(y-2)),M=1+Math.floor(l()*(y-2)),C=v*y+M;if(e.has(C))continue;e.add(C);const _=l()<.5?ce[0]:ce[2],g=l()<.5?ce[1]:ce[3];h(v,M,_.wallBit,_.oppBit,_.dr,_.dc),h(v,M,g.wallBit,g.oppBit,g.dr,g.dc)}for(let v=0;v<4;v++){const M=1+Math.floor(l()*(y-3));v===0?h(0,M,2,8,0,1):v===1?h(y-1,M,2,8,0,1):v===2?h(M,0,4,1,1,0):h(M,y-1,4,1,1,0)}const f=Array.from(e),L=f[Math.floor(l()*f.length)],$=[];for(;$.length<4;){const v=Math.floor(l()*(y*y));v===L||$.includes(v)||$.push(v)}const K=[$[0],$[1],$[2],$[3]],N=Tt(d,K,L,s.maxOptimal);if(N&&N.length>=s.minOptimal&&N.length<=s.maxOptimal){const v=new Set(N.map(M=>M.puck)).size;if(t==="easy"||v>=2)return{seed:i,tier:t,size:y,walls:d,startPositions:K,goal:L,optimalMoves:N}}}return $e(`${i}-fb`,"easy")}function xt(i){const t=D[i.tier],s=Math.max(0,i.moves-i.optimal),n=4e3,l=Math.round(5e3*Math.exp(-s*.32)),d=Math.round(3e3*Math.exp(-Math.max(0,i.elapsedSec)/t.timeDecay)),h=Math.max(0,i.undos??0),e=Math.min(1400,Math.max(0,i.resets)*150+h*100),b=Math.max(1e3,n+l+d-e),f=Math.round(b*t.multiplier);return{baseScore:n,moveBonus:l,timeBonus:d,resetPenalty:e,tierMultiplier:t.multiplier,total:f,overOptimal:s,isPerfect:s===0}}function qt(i){const t=i.board.optimalMoves.length,s=i.moves-t,n=D[i.board.tier].label;if(i.isDaily){const l=i.dayCompletions?["easy","medium","hard"].map(d=>{const h=i.dayCompletions?.[d];return h?h.moves===h.optimal?"🟦":"🟩":"⬜"}).join(""):s===0?"🟦":"🟩";return[`Y.A.R.P. Daily #${i.puzzleNumber} (${n})`,`${s===0?"★ OPTIMAL!":`+${s} over optimal`} · ${i.moves}/${t} moves · ${Q(i.elapsedSec)}`,`Score: ${i.score.toLocaleString()} · Sweep: ${l}`,"https://yetanother.games/yarp/"].join(`
`)}return[`Y.A.R.P. Challenge · ${i.board.seed} (${n})`,`${s===0?"★ OPTIMAL!":`+${s} over optimal`} · ${i.moves}/${t} moves · ${Q(i.elapsedSec)}`,`Beat my run: https://yetanother.games/yarp/?seed=${encodeURIComponent(i.board.seed)}&tier=${i.board.tier}`].join(`
`)}const ze="ttl_yarp_free_session_v1",Ce="ttl_signed_in_hint_v1",Ut="ttl_yarp_daily_wip_v1_",We="ttl_yarp_active_daily_tier_v1";function _e(i){return i==="medium"||i==="hard"?i:"easy"}class Ot{constructor(t){this.signedInUser=null,this.selectedPuck=0,this.moveLog=[],this.totalMoves=0,this.undoStack=[],this.undos=0,this.resets=0,this.solved=!1,this.paused=!1,this.dailyPendingStart=!1,this.lockedCompletion=null,this.freeSolvedScore=null,this.freeSolvedSec=0,this.accumulatedMs=0,this.elapsedSec=0,this.dateKey=t.dateKey,this.store=t.store,this.local="localStorage"in t?t.localStorage??null:typeof localStorage<"u"?localStorage:null,this.session="sessionStorage"in t?t.sessionStorage??null:typeof sessionStorage<"u"?sessionStorage:null,this.now=t.now??(()=>Date.now()),this.studio=t.studio??new it({storage:this.local,now:this.now}),this.seedFactory=t.seedFactory??(()=>rt("YARP"));const s=t.sharedSeed||null,n=s?null:this.loadSavedFreeSession(),l=this.readSessionHint();this.mode=s?"free":l?"daily":"free",this.tier=s?_e(t.sharedTier):this.mode==="daily"?this.pickInitialDailyTier():n?.tier??"easy";const d=this.mode==="daily"?ie(this.dateKey):s??n?.seed??this.seedFactory();this.board=$e(d,this.tier),this.positions=[...this.board.startPositions],this.startMs=this.now(),this.loadBoard(d)}isDailyGated(){return this.mode==="daily"&&!this.signedInUser}isBoardBlocked(){return this.isDailyGated()||this.dailyPendingStart||this.paused}canPause(){return this.solved||this.isDailyGated()||this.dailyPendingStart||this.paused?!1:this.mode==="daily"?this.startMs>0:this.moveLog.length>0}hasInProgressAttempt(){return this.solved||this.isDailyGated()||this.dailyPendingStart?!1:this.mode==="daily"?this.startMs>0||this.accumulatedMs>0||this.moveLog.length>0:this.moveLog.length>0}pause(){return this.canPause()?(this.startMs>0&&(this.accumulatedMs+=Math.max(0,this.now()-this.startMs),this.startMs=0),this.paused=!0,this.elapsedSec=Math.max(0,Math.floor(this.accumulatedMs/1e3)),this.persistCurrentProgress(),!0):!1}resume(){return!this.paused||this.solved||this.isDailyGated()||this.dailyPendingStart?!1:(this.paused=!1,this.startMs=this.now(),this.persistCurrentProgress(),!0)}getActiveElapsedMs(){return this.startMs>0&&!this.paused&&!this.solved?this.accumulatedMs+Math.max(0,this.now()-this.startMs):this.accumulatedMs}startDailyAttempt(){if(this.mode!=="daily"||!this.signedInUser||this.solved||!this.dailyPendingStart)return!1;const t=this.store.getOrStartWip(this.dateKey,this.tier);return this.dailyPendingStart=!1,this.paused=!1,this.accumulatedMs=0,this.startMs=t.startedAtMs,this.resets=t.resets,this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3)),this.saveActiveDailyTier(this.tier),this.persistCurrentProgress(),!0}pickInitialDailyTier(){const t=this.store.getDayCompletions(this.dateKey),s=this.readActiveDailyTier();if(s&&!t[s])return s;for(const n of["easy","medium","hard"])if(!t[n]&&this.store.getWip(this.dateKey,n))return n;return t.easy?t.medium?"hard":"medium":"easy"}getDayCompletions(){return this.store.getDayCompletions(this.dateKey)}getStats(){return this.store.getStats()}getStudioState(){return this.studio.getState()}readSessionHint(){if(!this.local)return!1;try{return this.local.getItem(Ce)==="1"}catch{return!1}}writeSessionHint(t){if(this.local)try{t?this.local.setItem(Ce,"1"):this.local.removeItem(Ce)}catch{}}readActiveDailyTier(){if(!this.session)return null;try{const t=this.session.getItem(We);if(!t)return null;const s=JSON.parse(t);if(s.dateKey===this.dateKey&&s.tier)return _e(s.tier)}catch{}return null}saveActiveDailyTier(t){if(this.session)try{this.session.setItem(We,JSON.stringify({dateKey:this.dateKey,tier:t}))}catch{}}dailyWipKey(t=this.tier){return`${Ut}${this.dateKey}_${t}`}loadDailyWipProgress(t=this.tier){if(!this.local)return null;try{const s=this.local.getItem(this.dailyWipKey(t));if(!s)return null;const n=JSON.parse(s);if(n.seed&&Array.isArray(n.moveLog))return{seed:n.seed,tier:t,moveLog:n.moveLog,selectedPuck:typeof n.selectedPuck=="number"?n.selectedPuck:0,undos:typeof n.undos=="number"?n.undos:0,totalMoves:typeof n.totalMoves=="number"?n.totalMoves:void 0,resets:typeof n.resets=="number"?n.resets:0,accumulatedMs:typeof n.accumulatedMs=="number"?n.accumulatedMs:void 0,runningSinceMs:typeof n.runningSinceMs=="number"?n.runningSinceMs:void 0}}catch{}return null}clearDailyWipProgress(t=this.tier){if(this.local)try{this.local.removeItem(this.dailyWipKey(t))}catch{}}persistCurrentProgress(){if(this.mode==="daily"){if(!this.local||this.solved||this.dailyPendingStart||this.isDailyGated())return;try{const t={seed:this.board.seed,tier:this.tier,moveLog:this.moveLog.map(s=>({puck:s.puck,dir:s.dir})),selectedPuck:this.selectedPuck,undos:this.undos,totalMoves:this.totalMoves,resets:this.resets,accumulatedMs:this.accumulatedMs,runningSinceMs:this.paused?0:this.startMs};this.local.setItem(this.dailyWipKey(this.tier),JSON.stringify(t))}catch{}}else this.saveFreeSession(this.board.seed,this.tier)}replaySavedMoves(t){const s=[...this.board.startPositions],n=[],l=[];let d=0;for(const h of t.moveLog){if(h.puck<0||h.puck>3||h.dir<0||h.dir>3)break;const e=s[h.puck],b=ke(this.board.walls,s,h.puck,h.dir);if(b===e)break;l.push({positions:[...s],moveLog:n.slice(),selectedPuck:d}),s[h.puck]=b,d=h.puck,n.push({puck:h.puck,dir:h.dir,from:e,to:b})}this.positions=s,this.moveLog=n,this.undoStack=l,this.undos=t.undos??0,this.totalMoves=typeof t.totalMoves=="number"?Math.max(n.length,t.totalMoves):n.length+this.undos,this.selectedPuck=t.selectedPuck>=0&&t.selectedPuck<=3?t.selectedPuck:d}loadSavedFreeSession(){if(!this.session)return null;try{const t=this.session.getItem(ze);if(!t)return null;const s=JSON.parse(t);if(s.seed)return{seed:s.seed,tier:_e(s.tier),moveLog:Array.isArray(s.moveLog)?s.moveLog:[],selectedPuck:typeof s.selectedPuck=="number"?s.selectedPuck:0,undos:typeof s.undos=="number"?s.undos:0,totalMoves:typeof s.totalMoves=="number"?s.totalMoves:void 0,resets:typeof s.resets=="number"?s.resets:0,startedAtMs:typeof s.startedAtMs=="number"?s.startedAtMs:0,accumulatedMs:typeof s.accumulatedMs=="number"?s.accumulatedMs:void 0,runningSinceMs:typeof s.runningSinceMs=="number"?s.runningSinceMs:void 0}}catch{}return null}saveFreeSession(t,s){if(this.session)try{const n={seed:t,tier:s,moveLog:this.moveLog.map(l=>({puck:l.puck,dir:l.dir})),selectedPuck:this.selectedPuck,undos:this.undos,totalMoves:this.totalMoves,resets:this.resets,startedAtMs:this.startMs,accumulatedMs:this.accumulatedMs,runningSinceMs:this.paused?0:this.startMs};this.session.setItem(ze,JSON.stringify(n))}catch{}}loadBoard(t){if(this.board=$e(t,this.tier),this.positions=[...this.board.startPositions],this.selectedPuck=0,this.moveLog=[],this.totalMoves=0,this.undoStack=[],this.undos=0,this.paused=!1,this.accumulatedMs=0,this.freeSolvedScore=null,this.freeSolvedSec=0,this.mode==="daily")if(!!!(this.signedInUser||this.readSessionHint()))this.lockedCompletion=null,this.solved=!1,this.dailyPendingStart=!1,this.elapsedSec=0,this.resets=0;else{const n=this.store.getCompletion(this.dateKey,this.tier);if(n)if(this.lockedCompletion=n,this.solved=!0,this.dailyPendingStart=!1,this.elapsedSec=n.elapsedSec,this.resets=n.resets,n.finalPositions&&n.finalPositions.length===4)this.positions=[...n.finalPositions];else{const l=[...this.board.startPositions];l[0]=this.board.goal,this.positions=l}else if(this.signedInUser){this.lockedCompletion=null,this.solved=!1;const l=this.store.getWip(this.dateKey,this.tier);if(l){this.dailyPendingStart=!1,this.resets=l.resets;const d=this.loadDailyWipProgress(this.tier);d&&d.seed===this.board.seed&&typeof d.accumulatedMs=="number"?(this.accumulatedMs=d.accumulatedMs,d.runningSinceMs&&d.runningSinceMs>0?(this.startMs=d.runningSinceMs,this.paused=!1):(this.startMs=0,this.paused=!0)):(this.accumulatedMs=0,this.startMs=l.startedAtMs),this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3)),d&&d.seed===this.board.seed&&d.moveLog.length>0&&this.replaySavedMoves(d)}else this.dailyPendingStart=!0,this.startMs=this.now(),this.resets=0,this.elapsedSec=0}else{this.lockedCompletion=null,this.solved=!1;const l=this.store.getWip(this.dateKey,this.tier);if(this.dailyPendingStart=!l,l){this.startMs=l.startedAtMs,this.resets=l.resets,this.elapsedSec=Math.max(0,Math.floor((this.now()-this.startMs)/1e3));const d=this.loadDailyWipProgress(this.tier);d&&d.seed===this.board.seed&&d.moveLog.length>0&&this.replaySavedMoves(d)}else this.elapsedSec=0,this.resets=0}}else{this.lockedCompletion=null,this.solved=!1,this.dailyPendingStart=!1,this.resets=0,this.startMs=this.now(),this.elapsedSec=0;const s=this.loadSavedFreeSession();s&&s.seed===this.board.seed&&s.tier===this.tier&&s.moveLog.length>0&&(this.replaySavedMoves(s),this.resets=s.resets,s.startedAtMs&&s.startedAtMs>0&&(this.startMs=s.startedAtMs,this.elapsedSec=Math.max(0,Math.floor((this.now()-this.startMs)/1e3)))),this.saveFreeSession(this.board.seed,this.tier)}}setSignedInUser(t){const s=this.signedInUser?.uid??this.signedInUser?.name??null,n=t?.uid??t?.name??null;this.signedInUser=t,this.writeSessionHint(!!t),s!==n&&this.mode==="daily"&&this.loadBoard(ie(this.dateKey))}hydrateCloudCompletions(t){let s=!1;for(const n of["easy","medium","hard"]){const l=t[n];l&&!this.store.getCompletion(this.dateKey,n)&&(this.store.saveCompletion(l),s=!0)}s&&this.mode==="daily"&&this.loadBoard(ie(this.dateKey))}signInPreview(t,s="Helf"){this.setSignedInUser({uid:`test_${s}`,name:s,provider:t})}signOutPreview(){this.setSignedInUser(null)}setMode(t){if(t===this.mode)return!1;if(this.mode==="daily"&&this.hasInProgressAttempt()&&!this.paused&&this.pause(),this.mode=t,t==="daily")this.tier=this.pickInitialDailyTier(),this.loadBoard(ie(this.dateKey));else{const s=this.loadSavedFreeSession();s?(this.tier=s.tier,this.loadBoard(s.seed)):this.loadBoard(this.seedFactory())}return!0}setTier(t){if(t===this.tier)return!1;this.mode==="daily"&&this.hasInProgressAttempt()&&!this.paused&&this.pause(),this.tier=t,this.mode==="daily"&&this.saveActiveDailyTier(t);const s=this.mode==="daily"?ie(this.dateKey):this.seedFactory();return this.loadBoard(s),!0}dealNewFreeBoard(t){this.mode="free",this.loadBoard(t??this.seedFactory())}openDailyTier(t){this.mode="daily",this.tier=t??this.pickInitialDailyTier(),this.saveActiveDailyTier(this.tier),this.loadBoard(ie(this.dateKey))}selectPuck(t){return this.isBoardBlocked()||t<0||t>3||this.selectedPuck===t?!1:(this.selectedPuck=t,!0)}slide(t,s){if(this.solved||this.isBoardBlocked())return{moved:!1,solvedNow:!1,isPerfect:!1,puck:t,newlyEarned:[]};const n=this.positions[t],l=ke(this.board.walls,this.positions,t,s);if(l===n)return{moved:!1,solvedNow:!1,isPerfect:!1,puck:t,newlyEarned:[]};if(this.undoStack.push({positions:[...this.positions],moveLog:this.moveLog.slice(),selectedPuck:this.selectedPuck}),this.positions[t]=l,this.selectedPuck=t,this.moveLog.push({puck:t,dir:s,from:n,to:l}),this.totalMoves+=1,this.positions[0]===this.board.goal){this.solved=!0;const d=this.accumulatedMs+(this.startMs>0?Math.max(0,this.now()-this.startMs):0);this.accumulatedMs=d,this.elapsedSec=Math.max(1,Math.floor(d/1e3));const h=xt({moves:this.moveLog.length,optimal:this.board.optimalMoves.length,elapsedSec:this.elapsedSec,resets:this.resets,undos:this.undos,tier:this.tier});let e=[];if(this.mode==="daily"){const b=!!this.store.getCompletion(this.dateKey,this.tier),f={dateKey:this.dateKey,tier:this.tier,moves:this.moveLog.length,optimal:this.board.optimalMoves.length,elapsedSec:this.elapsedSec,resets:this.resets,score:h.total,completedAt:new Date(this.now()).toISOString(),finalPositions:[...this.positions]};if(this.store.saveCompletion(f),this.clearDailyWipProgress(this.tier),this.lockedCompletion=this.store.getCompletion(this.dateKey,this.tier)??f,!b){const L=this.store.getDayCompletions(this.dateKey),$=!!(L.easy&&L.medium&&L.hard);e=this.studio.recordDailyCompletion({gameId:"yarp",dateKey:this.dateKey,tier:this.tier,moves:f.moves,optimal:f.optimal,elapsedSec:f.elapsedSec,resets:f.resets,isTripleSweep:$}).newlyEarned}}else this.freeSolvedScore=h.total,this.freeSolvedSec=this.elapsedSec;return{moved:!0,solvedNow:!0,isPerfect:h.isPerfect,puck:t,newlyEarned:e}}return this.persistCurrentProgress(),{moved:!0,solvedNow:!1,isPerfect:!1,puck:t,newlyEarned:[]}}undo(){if(this.solved||this.isBoardBlocked()||this.undoStack.length===0)return!1;const t=this.undoStack.pop();return this.positions=t.positions,this.moveLog=t.moveLog,this.selectedPuck=t.selectedPuck,this.undos+=1,this.totalMoves+=1,this.persistCurrentProgress(),!0}resetSameBoard(){if(this.isBoardBlocked()||this.solved&&this.mode==="daily"||!this.solved&&this.moveLog.length===0)return!1;if(this.mode==="daily"){const t=this.store.incrementWipReset(this.dateKey,this.tier);this.resets=t.resets}else this.solved?(this.solved=!1,this.freeSolvedScore=null,this.freeSolvedSec=0,this.startMs=this.now(),this.accumulatedMs=0,this.elapsedSec=0,this.resets=0,this.undos=0,this.totalMoves=0):this.resets+=1;return this.positions=[...this.board.startPositions],this.selectedPuck=0,this.moveLog=[],this.undoStack=[],this.persistCurrentProgress(),!0}tickElapsed(){return!this.solved&&!this.isBoardBlocked()&&(this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3))),this.elapsedSec}getDestinations(){const t=new Map,s=new Set;if(this.solved||this.isBoardBlocked())return{destMap:t,trailSet:s};for(const n of ce){const l=ke(this.board.walls,this.positions,this.selectedPuck,n.index);if(l===this.positions[this.selectedPuck])continue;t.set(l,n.index);let d=Math.floor(this.positions[this.selectedPuck]/y),h=this.positions[this.selectedPuck]%y;const e=Math.floor(l/y),b=l%y;for(;d!==e||h!==b;){d+=n.dr,h+=n.dc;const f=d*y+h;f!==l&&s.add(f)}}return{destMap:t,trailSet:s}}}const me=['<svg class="yarp-shape-svg is-star" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1.8l3.09 6.26 6.91 1-5 4.87 1.18 6.88L12 17.56l-6.18 3.25L7 13.93 2 9.06l6.91-1L12 1.8z"/></svg>','<svg class="yarp-shape-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6.2" fill="currentColor"/></svg>','<svg class="yarp-shape-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1.6" fill="currentColor"/></svg>','<svg class="yarp-shape-svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 5.2L19.4 18H4.6L12 5.2z"/></svg>'];function Nt(i){const t=new ot("yarp"),s=bt(),n=St(s),l=kt(s),d=Math.max(1,l-1),h=new URLSearchParams(window.location.search),e=new Ot({dateKey:s,store:t,sharedSeed:h.get("seed"),sharedTier:h.get("tier")});let b=!1,f=!1,L=null,$=null,K=[],N=!0,v=!1,M=0,C=null,_=!1,g=!1,O="",U="robohash",q={},Y=!1,G=null;async function ve(){if(!$)return;O=$.name,U=It($.photoUrl),G=null,Y=!1,g=!0,o();const a=await Promise.all(Ge.map(async c=>[c,await Fe($.uid,c)]));q=Object.fromEntries(a),o()}async function z(a=!1){const c=++M;N=!0,o();const u=await Ct({gameId:"yarp",dateKey:s,tier:e.tier,currentUid:e.signedInUser?.uid??null,forceServer:a});c===M&&(K=u.entries,v=u.live,N=!1,o())}$t(async(a,c)=>{if(b=c,$=a,_t(a?.uid??null,{provider:a?.provider}),e.setSignedInUser(a?{uid:a.uid,email:a.email,name:a.name,photoUrl:a.photoUrl,nameIsGenerated:a.nameIsGenerated,photoIsGenerated:a.photoIsGenerated,provider:a.provider}:null),a){const u=await Dt(a.uid,"yarp",s);e.hydrateCloudCompletions(u),!h.get("seed")&&e.mode==="free"&&e.moveLog.length===0&&e.setMode("daily")}else g=!1;!re&&c&&(re=!0,E("game_viewed",{game_id:"yarp",mode:e.mode,tier:e.tier,signed_in:!!a})),e.isDailyGated()&&c&&!oe&&(oe=!0,E("dotd_cta_shown",{game_id:"yarp",tier:e.tier})),await z()});let re=!1,oe=!1,ne=null;function F(){return`${e.mode}:${e.tier}:${e.board.seed}`}function De(){const a=F();ne!==a&&(ne=a,E("game_started",{game_id:"yarp",mode:e.mode,tier:e.tier,date_key:s,seed:e.board.seed}))}let we=null,fe=null,Be=0,Ae=0,Me=!1,ge=null;function Ie(){e.startDailyAttempt()&&(De(),A.play("select"),Me=!0,ge!==null&&window.clearTimeout(ge),ge=window.setTimeout(()=>{Me=!1,ge=null;const a=document.getElementById("yarpClock");a&&a.classList.remove("timer-flash")},1150),o())}let Z=!1,pe="easy",I=null,T=0,ee=!1,ue=null,W=!1,H=!1,te=0,j=!1,R=null;function Pe(a,c,u){if(!e.hasInProgressAttempt()){u();return}const w=e.paused;w||e.pause(),R={isDaily:e.mode==="daily",currentTierLabel:D[e.tier].label,destLabel:a,actionLabel:c,wasPaused:w,onConfirm:u},o()}function Le(){if(!R)return;const a=!R.wasPaused;R=null,a&&e.resume(),o()}let se=[],be=null;function je(a){a.length!==0&&(se=[...se,...a],be!==null&&window.clearTimeout(be),be=window.setTimeout(()=>{se=[],be=null,o()},4600))}function Ve(){if(!g||!$)return"";const a=q[U]||$.photoUrl;return`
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
              <div class="yarp-profile-preview-name">${ye(O||$.name)}</div>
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
              value="${ye(O)}"
              placeholder="3–25 characters"
            />
            <button class="y-btn" id="btnRandomHandle" type="button" title="Generate a random handle">Random</button>
          </div>
          ${G?`<div class="yarp-field-error">${ye(G)}</div>`:'<div class="yarp-field-note">3–25 characters. We never pull your real name or photo from Apple or Google.</div>'}

          <div class="yarp-field-label" style="margin-top:14px;">Avatar Style</div>
          <div class="yarp-avatar-grid">
            ${Ge.map(c=>{const u=q[c]||"";return`
                <button
                  type="button"
                  class="yarp-avatar-choice ${U===c?"active":""}"
                  data-avatar-style="${c}"
                >
                  ${u?`<img src="${u}" alt="${Re[c]}" width="48" height="48" referrerpolicy="no-referrer" />`:'<span class="yarp-avatar-placeholder"></span>'}
                  <span>${Re[c]}</span>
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
    `}function Je(){if(!W)return"";const a=e.getStudioState();return`
      <div class="yarp-modal-backdrop" id="cabinetBackdrop" role="dialog" aria-modal="true" aria-label="Three Ten Labs Achievements">
        <div class="yarp-modal-card" style="max-width:520px;">
          <div class="yarp-modal-head">
            <div>
              <span class="tag">Three Ten Trophy Cabinet · ${de.filter(u=>!!a.earnedIds[u.id]).length}/${de.length}</span>
              <h2>Achievements</h2>
            </div>
            <button class="y-btn" id="btnCloseCabinet" style="padding:5px 10px;">Close</button>
          </div>
          <div class="yarp-ach-list">
            ${de.map(u=>{const w=!!a.earnedIds[u.id];return`
                <div class="yarp-ach-row ${w?"earned":"locked"}">
                  <div class="yarp-ach-token">${Ee(u,w,50)}</div>
                  <div>
                    <div class="yarp-ach-name">
                      <span>${u.name}</span>
                      ${u.scope==="studio"?'<span class="yarp-scope-pill">All Games</span>':""}
                    </div>
                    <div class="yarp-ach-desc">${w?u.flavor:u.criteria}</div>
                  </div>
                </div>
              `}).join("")}
          </div>
        </div>
      </div>
    `}function Xe(){if(se.length===0)return"";const a=se[0],c=se.length>1?` (+${se.length-1} more)`:"";return`
      <div class="yarp-toast" role="status" aria-live="polite">
        <div class="yarp-ach-token">${Ee(a,!0,42)}</div>
        <div>
          <div class="yarp-toast-kicker">Achievement Unlocked${c}</div>
          <div class="yarp-toast-title">${a.name}</div>
          <div class="yarp-toast-sub">${a.flavor}</div>
        </div>
      </div>
    `}function ae(){ue!==null&&(window.clearTimeout(ue),ue=null),ee=!1}function Te(a){ae(),pe=a,I=$e(ie(n),a),T=0}function Qe(){if(!I)return[0,1,2,3];const a=[...I.startPositions],c=Math.min(T,I.optimalMoves.length);for(let u=0;u<c;u++){const w=I.optimalMoves[u];a[w.puck]=w.to}return a}function Ze(){if(!I)return;if(ee){ae(),o();return}T>=I.optimalMoves.length&&(T=0),ee=!0,o();const a=()=>{if(!(!ee||!I)){if(T>=I.optimalMoves.length){ee=!1,o();return}T+=1,A.play("bump"),o(),T<I.optimalMoves.length?ue=window.setTimeout(a,580):(ee=!1,o())}};ue=window.setTimeout(a,320)}function et(){if(!Z||!I)return"";const a=Qe(),c=I.optimalMoves.length,u=T>0?I.optimalMoves[T-1].puck:0,w=t.getCompletion(n,pe);return`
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
              <button class="yarp-tier-btn ${pe===r?"active":""}" data-ytier="${r}">
                <span class="yarp-tier-name">${D[r].label}</span>
              </button>
            `).join("")}
          </div>

          <div class="yarp-modal-board-wrap">
            <div class="yarp-board-frame">
              ${Array.from({length:y*y},(r,p)=>{const k=Math.floor(p/y),B=p%y,S=I.walls[p];return`<div class="${["yarp-cell",(k+B)%2===1?"alt":"",S&1?"wt":"",S&2?"wr":"",S&4?"wb":"",S&8?"wl":"",p===I.goal?"goal":""].filter(Boolean).join(" ")}">${p===I.goal?`<div class="yarp-goal-beacon">${me[0]}</div>`:""}</div>`}).join("")}

              <div class="yarp-pucks">
                ${a.map((r,p)=>{const k=Math.floor(r/y),B=r%y;return`
                      <div
                        class="yarp-puck puck-${p} ${u===p&&T>0?"selected":""}"
                        style="left:${B*12.5}%;top:${k*12.5}%;pointer-events:none;"
                      >
                        <div class="yarp-puck-disc">${me[p]}</div>
                      </div>
                    `}).join("")}
              </div>
            </div>

            <div class="yarp-modal-controls">
              <div style="display:flex;gap:6px;">
                <button class="y-stage-btn" id="btnYPrev" ${T===0?"disabled":""}>◀ Prev</button>
                <button class="y-stage-btn" id="btnYPlay">${ee?"❚❚ Pause":T>=c?"↺ Replay":"▶ Play"}</button>
                <button class="y-stage-btn" id="btnYNext" ${T>=c?"disabled":""}>Next ▶</button>
              </div>
              <span class="yarp-step-status">Move ${T} / ${c}</span>
            </div>
          </div>

          <div class="yarp-yesterday-you">
            ${w?`Your Daily #${d} (${D[pe].label}): <strong>${w.moves} moves</strong> (${w.moves===w.optimal?"★ Optimal!":`+${w.moves-w.optimal} over optimal`}) in <strong>${Q(w.elapsedSec)}</strong>.`:`Optimal for Daily #${d} (${D[pe].label}) was <strong>${c} moves</strong>. Step through to learn the bank-shot line!`}
          </div>
        </div>
      </div>
    `}function le(a,c){const u=e.slide(a,c);if(u.moved){if(De(),we=u.puck,A.play("slide"),A.play("bump"),u.solvedNow){_=!0,A.play(u.isPerfect?"perfect":"win"),je(u.newlyEarned);const w=e.getDayCompletions(),r=!!(w.easy&&w.medium&&w.hard),p=e.lockedCompletion?e.lockedCompletion.moves:e.moveLog.length,k=e.lockedCompletion?e.lockedCompletion.elapsedSec:e.freeSolvedSec,B=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0;E("game_completed",{game_id:"yarp",mode:e.mode,tier:e.tier,date_key:s,moves:p,par:e.board.optimalMoves.length,elapsed_sec:k,undos:e.undos,resets:e.resets,hints_used:0,score:B,is_optimal:u.isPerfect,is_triple_sweep:e.mode==="daily"&&r,is_deal_of_the_day:e.mode==="daily"});for(const S of u.newlyEarned)E("achievement_unlocked",{game_id:"yarp",achievement_id:S.id,scope:S.scope,studio_streak:e.getStudioState().currentStreak});if(e.mode==="daily"&&e.signedInUser?.uid){const S=e.tier;C="Posting verified score...",o(),Mt({gameId:"yarp",dateKey:s,tier:S,movesLog:e.moveLog.map(x=>({puck:x.puck,dir:x.dir})),elapsedSec:e.lockedCompletion?.elapsedSec??e.elapsedSec,undos:e.undos,resets:e.resets}).then(async x=>{E("score_submitted",{game_id:"yarp",tier:S,rank:x.rank??0,score:x.score??B,already_locked:!!x.alreadyLocked,ok:x.ok}),C=x.ok?x.rank?`Posted to Daily Board · Rank #${x.rank}`:"Posted to Daily Board":`Saved locally (${x.error||"offline"})`,e.tier===S&&(await z(!0),x.ok&&K.length===0&&window.setTimeout(()=>{e.tier===S&&z(!0)},400))})}}o(),window.setTimeout(()=>{we=null},180)}}function o(){const a=e.getDayCompletions(),c=e.getStats(),{destMap:u,trailSet:w}=e.getDestinations(),r=e.board.optimalMoves.length,p=e.lockedCompletion?e.lockedCompletion.moves:e.moveLog.length,k=e.lockedCompletion?e.lockedCompletion.elapsedSec:e.solved?e.freeSolvedSec:e.elapsedSec,B=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0,S=e.isDailyGated(),x=e.dailyPendingStart&&!S,xe=e.isBoardBlocked(),V=e.solved&&p===r,Se=e.mode==="daily"&&e.signedInUser?a.easy?a.medium?a.hard?null:"hard":"medium":"easy":null;dt({user:e.signedInUser?{name:e.signedInUser.name,photoUrl:e.signedInUser.photoUrl,nameIsGenerated:e.signedInUser.nameIsGenerated}:null,onSignIn:()=>{L=null,e.openDailyTier(),o()},onOpenProfile:()=>ve(),onSignOut:async()=>{await Ke()}});const qe=!!(e.signedInUser||!b&&e.mode==="daily"),Ue=qe?Object.values(a).filter(Boolean).length:0;i.innerHTML=`
      <div class="yarp-head">
        <div class="yarp-head-title">
          <div class="ttl-switcher-wrap">
            <button type="button" class="ttl-switcher-trigger" id="btnGameSwitcher" aria-haspopup="menu" aria-expanded="${j?"true":"false"}" title="Switch Three Ten Labs game">
              <img class="yarp-head-icon" src="/img/yarp/icon.svg" alt="Y.A.R.P. icon" width="46" height="46" />
              <div>
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>02 / Daily Puzzle</span>
                <div class="ttl-switcher-title-row"><h1>Y.A.R.P.</h1>${ct}</div>
              </div>
            </button>
            ${ht("yarp",j)}
          </div>
          <p class="yarp-subtitle">Goal: land the red ★ puck on the red ★ target. Pucks slide until they hit a wall or another puck—park the other pucks as bumpers.</p>
        </div>
        <div class="yarp-head-tools">
          <button class="y-btn" id="btnOpenTutorial">${yt()}</button>
          ${e.mode==="free"?'<button class="y-btn" id="btnNewFree">New Board</button>':""}
          <button class="y-btn" id="btnMute" aria-label="${A.isMuted()?"Unmute sound":"Mute sound"}" title="${A.isMuted()?"Sound off":"Sound on"}">${mt(A.isMuted())}</button>
        </div>
      </div>

      <div class="ttl-mobile-switcher" aria-label="Mode and difficulty">
        <div class="ttl-ms-top">
          <div class="ttl-ms-modes" role="tablist">
            <button type="button" class="ttl-ms-mode ${e.mode==="daily"?"active":""}" data-mode="daily">${e.signedInUser?"":"🔒 "}Daily #${l}</button>
            <button type="button" class="ttl-ms-mode ${e.mode==="free"?"active":""}" data-mode="free">Free Play</button>
          </div>
          <span class="ttl-ms-meta">${e.mode==="daily"?`Sweep ${Ue}/3`:`Seed ${e.board.seed}`}</span>
        </div>
        <div class="ttl-ms-tiers">
          ${["easy","medium","hard"].map(m=>{const P=e.mode==="daily"&&qe?a[m]:null;return`
                <button type="button" class="ttl-ms-tier ${e.tier===m?"active":""} ${P?"done":""}" data-tier="${m}">
                  <span>${D[m].label}</span>
                  ${P?"<span>✓</span>":""}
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
                  <span class="yarp-metric-val ${Me?"timer-flash":""}" id="yarpClock">${Q(k)}</span>
                  ${e.canPause()?`<button type="button" class="ttl-pause-mini-btn light" id="btnPauseGame" aria-label="Pause timer" title="Pause game">${pt}</button>`:""}
                </span>
              </div>
            </div>
            <div class="yarp-stage-actions">
              <button class="y-stage-btn" id="btnUndo" ${e.solved||xe||e.undoStack.length===0?"disabled":""}>↶ Undo</button>
              <button class="y-stage-btn" id="btnReset" ${xe||e.solved&&e.mode==="daily"||e.moveLog.length===0&&!e.solved?"disabled":""}>↺ Reset</button>
            </div>
          </div>

          <div class="yarp-board-frame ${x||S&&b||e.paused?"is-masked":""}" id="yarpBoard">
            ${Array.from({length:y*y},(m,P)=>{const J=Math.floor(P/y),he=P%y,X=e.board.walls[P];return`<div class="${["yarp-cell",(J+he)%2===1?"alt":"",X&1?"wt":"",X&2?"wr":"",X&4?"wb":"",X&8?"wl":"",P===e.board.goal?"goal":"",u.has(P)?"dest":"",w.has(P)?"trail":""].filter(Boolean).join(" ")}" ${u.has(P)?`data-dest="${u.get(P)}"`:""}>${P===e.board.goal?`<div class="yarp-goal-beacon">${me[0]}</div>`:""}</div>`}).join("")}

            <div class="yarp-pucks">
              ${e.positions.map((m,P)=>{const J=Math.floor(m/y),he=m%y,X=Ye[P];return`
                    <div
                      class="yarp-puck puck-${P} ${e.selectedPuck===P?"selected":""} ${we===P?"bumping":""}"
                      data-puck="${P}"
                      style="left:${he*12.5}%;top:${J*12.5}%;"
                      role="button"
                      aria-label="Select ${X.name} puck"
                    >
                      <div class="yarp-puck-disc">${me[P]}</div>
                    </div>
                  `}).join("")}
            </div>
          </div>

          <div class="yarp-board-foot">
            <div class="yarp-puck-bar">
              ${Ye.map((m,P)=>`
                  <button
                    class="yarp-pick-btn ${e.selectedPuck===m.id?"sel":""}"
                    data-pick="${m.id}"
                    title="${m.name} puck (Key ${m.key})"
                  >${me[P]}</button>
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
                <p>One ranked attempt per tier. Shares your handle across Yet Another Games.</p>
                ${L?`<p style="color:#c83e2b;font-size:0.8rem;margin:-6px 0 12px;">${L}</p>`:""}
                <div class="yarp-auth-stack">
                  <button class="yarp-auth-btn yarp-auth-apple" id="btnSignInApple" ${f||!b?"disabled":""}>${f?"Signing in...":"Sign in with Apple"}</button>
                  <button class="yarp-auth-btn yarp-auth-google" id="btnSignInGoogle" ${f||!b?"disabled":""}>${f?"Signing in...":"Sign in with Google"}</button>
                  <button class="y-btn" id="btnGoFreeFromGate">Play Free Play</button>
                </div>
              </div>
            </div>
          `:x&&b?`
            <div class="yarp-start-overlay">
              <div class="yarp-start-box">
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>Daily #${l} · ${D[e.tier].label}</span>
                <h2>Optimal: ${r} moves</h2>
                <button class="y-btn y-btn-primary yarp-start-cta" id="btnStartDaily">Start ${D[e.tier].label} Daily</button>
              </div>
            </div>
          `:e.paused&&!e.solved&&!R?`
            <div class="ttl-pause-overlay">
              <div class="ttl-pause-box">
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>${e.mode==="daily"?`Daily #${l} · ${D[e.tier].label}`:`Free Play · ${D[e.tier].label}`}</span>
                <h2>Paused</h2>
                <p><strong>${Q(k)}</strong></p>
                <button type="button" class="ttl-pause-resume-btn" id="btnResumeGame">${ut} Resume</button>
              </div>
            </div>
          `:e.solved&&_?`
            <div class="yarp-victory-overlay">
              <div class="yarp-victory-box ${V?"perfect":""}">
                <span class="tag" style="color:${V?"#f6c963":"#7dd3fc"};">
                  ${V?"★ Optimal Solution!":`Solved (+${p-r} over optimal)`}
                </span>
                <div class="yarp-score-big">${B.toLocaleString()} pts</div>
                <div class="yarp-victory-meta">
                  <span>Path ${p}/${r}</span>
                  <span>Time ${Q(k)}</span>
                  <span>${e.undos===0&&e.resets===0?"Clean":[e.undos>0?`${e.undos} undo${e.undos===1?"":"s"}`:"",e.resets>0?`${e.resets} reset${e.resets===1?"":"s"}`:""].filter(Boolean).join(" · ")}</span>
                </div>
                ${C&&e.mode==="daily"?`<div class="yarp-victory-status">${ye(C)}</div>`:""}
                <div class="yarp-victory-actions">
                  ${Se?`<button class="y-btn y-btn-cyan" id="btnVictoryNextDaily">Play ${D[Se].label} →</button>`:e.mode==="free"?'<button class="y-btn y-btn-cyan" id="btnVictoryNextFree">New Board →</button>':""}
                  <button class="y-dark-btn" id="btnVictoryCopy">Copy Result</button>
                  ${e.mode==="free"&&!V?'<button class="y-dark-btn" id="btnVictoryRetry">↺ Retry Same Board</button>':""}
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
              ${["easy","medium","hard"].map(m=>{const P=!!(e.signedInUser||!b&&e.mode==="daily"),J=e.mode==="daily"&&P?a[m]:null,he=D[m].label,X=J?`✓ ${J.moves}/${J.optimal}`:`${D[m].minOptimal}–${D[m].maxOptimal} moves`;return`
                    <button class="yarp-tier-btn ${e.tier===m?"active":""} ${J?"done":""}" data-tier="${m}">
                      <span class="yarp-tier-name">${he}</span>
                      <span class="yarp-tier-sub">${X}</span>
                    </button>
                  `}).join("")}
            </div>

            <div class="yarp-daily-foot">
              ${e.mode==="daily"?`<span>Sweep: <strong>${e.signedInUser||!b?Object.values(a).filter(Boolean).length:0}/3</strong></span>
                     <span class="mono">Next in <strong id="yarpCountdown">${Oe(Ne())}</strong></span>`:`<span class="mono">Seed: <strong>${e.board.seed}</strong></span>
                     <span>No sign-in required</span>`}
            </div>

            ${e.mode==="daily"?`<div class="yarp-yesterday-link">
                     <span style="font-size:0.8rem;font-weight:600;color:var(--ink);">Yesterday’s Optimal</span>
                     <button class="y-btn" id="btnOpenYesterday" style="padding:5px 10px;font-size:0.78rem;">Replay</button>
                   </div>`:""}
          </div>

          ${e.solved?`
            <div class="yarp-card yarp-result-card ${V?"perfect":""}">
              <span class="tag" style="color:${V?"#f6c963":"#7dd3fc"};">
                ${V?"★ Optimal Solution!":`Solved (+${p-r} over optimal)`}
              </span>
              <div class="yarp-score-big">${B.toLocaleString()} pts</div>
              <div class="yarp-result-meta">
                <span>Moves: ${p}/${r}</span>
                <span>Time: ${Q(k)}</span>
                <span>${e.resets===0?"Clean (0 resets)":`${e.resets} reset${e.resets===1?"":"s"}`}</span>
              </div>
              ${C&&e.mode==="daily"?`<div style="font-size:0.76rem;color:#93c5fd;margin:-4px 0 10px;">${C}</div>`:""}
              <div class="yarp-result-actions">
                <button class="y-btn y-btn-cyan" id="btnCopyShare">Copy Result</button>
                ${Se?`<button class="y-dark-btn" id="btnNextDaily">Play ${D[Se].label} →</button>`:e.mode==="free"?`${V?"":'<button class="y-dark-btn" id="btnRetryFree">↺ Retry Same Board</button>'}
                         <button class="y-dark-btn" id="btnNextFree">New Board →</button>`:""}
              </div>
            </div>
          `:""}

          ${e.mode==="daily"?`
          <div class="yarp-card">
            <div class="yarp-card-head">
              <h3>Daily #${l} · ${D[e.tier].label}</h3>
              <span class="tag">${vt(v,wt())}</span>
            </div>
            <div class="yarp-lb-list">
              ${N?'<p style="margin:4px 0;font-size:0.84rem;color:var(--muted);">Loading standings...</p>':v?K.length===0?`<p style="margin:4px 0;font-size:0.84rem;color:var(--muted);">No finishes on today's ${D[e.tier].label} board yet—be the first!</p>`:K.map(m=>`
                          <div class="yarp-lb-row ${m.isCurrentUser?"me":""}">
                            <div class="yarp-lb-rank ${m.rank<=3?`r${m.rank}`:""}">${m.rank}</div>
                            <div class="yarp-lb-player">
                              ${m.avatar?`<img class="yarp-lb-avatar" src="${m.avatar}" alt="" width="24" height="24" referrerpolicy="no-referrer" />`:""}
                              <div>
                                <div class="yarp-lb-name-line">
                                  <span>${ye(m.displayName)}</span>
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
            <p>Unranked practice. Daily #${l} (${Ue}/3 done) posts to the global board.</p>
            <div class="ttl-free-hook-actions">
              <button class="y-btn y-btn-primary" data-mode="daily">Play Daily #${l} →</button>
              <button class="y-btn" id="btnShareLink">Copy Challenge Link</button>
            </div>
          </div>`}

          <div class="yarp-card">
            <div class="yarp-card-head">
              <h3>Your Daily Stats</h3>
              <button class="y-btn" id="btnOpenCabinet" style="padding:4px 9px;font-size:0.74rem;">
                Badges ${de.filter(m=>!!e.getStudioState().earnedIds[m.id]).length}/${de.length}
              </button>
            </div>
            <div class="yarp-stats-grid">
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${c.currentStreak}</div><div class="yarp-stat-lbl">Streak</div></div>
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${c.totalSolved}</div><div class="yarp-stat-lbl">Solved</div></div>
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${c.perfectSolves}</div><div class="yarp-stat-lbl">Optimal</div></div>
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${c.tripleSweeps}</div><div class="yarp-stat-lbl">Sweeps</div></div>
            </div>
            <div class="yarp-token-strip" id="tokenStrip" title="Click to view all achievements">
              ${de.slice(0,6).map(m=>{const P=!!e.getStudioState().earnedIds[m.id];return`<span class="yarp-mini-token" title="${m.name}: ${P?m.flavor:m.criteria}">${Ee(m,P,38)}</span>`}).join("")}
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
      ${et()}
      ${Je()}
      ${Ve()}
      ${ft({gameId:"yarp",open:H,step:te})}
      ${gt(R)}
      ${Xe()}
    `,tt()}function tt(){i.querySelectorAll("[data-puck]").forEach(r=>{const p=Number(r.dataset.puck);r.addEventListener("pointerdown",k=>{k.stopPropagation(),!(e.solved||e.isBoardBlocked())&&(fe=p,Be=k.clientX,Ae=k.clientY,e.selectPuck(p)&&(A.play("select"),o()))})}),i.querySelectorAll("[data-pick]").forEach(r=>{r.addEventListener("click",()=>{e.selectPuck(Number(r.dataset.pick))&&(A.play("select"),o())})}),i.querySelectorAll("[data-dest]").forEach(r=>{r.addEventListener("click",()=>{le(e.selectedPuck,Number(r.dataset.dest))})}),i.querySelector("#btnPauseGame")?.addEventListener("click",()=>{e.pause()&&o()}),i.querySelector("#btnResumeGame")?.addEventListener("click",()=>{e.resume()&&o()}),i.querySelector("#btnUndo")?.addEventListener("click",()=>{e.undo()&&(A.play("undo"),o())}),i.querySelector("#btnReset")?.addEventListener("click",()=>{const r=e.moveLog.length,p=e.elapsedSec;e.resetSameBoard()&&(E("game_restarted",{game_id:"yarp",mode:e.mode,tier:e.tier,moves_before_reset:r,elapsed_sec:p}),A.play("undo"),o())}),i.querySelector("#btnGameSwitcher")?.addEventListener("click",r=>{r.stopPropagation(),j=!j,o()}),i.querySelectorAll(".ttl-switcher-menu a").forEach(r=>{r.addEventListener("click",()=>{E("game_switched",{from_game:"yarp",to_game:r.getAttribute("href")||"unknown",source:"switcher"})})}),i.querySelector("#btnMute")?.addEventListener("click",()=>{A.toggleMute(),o()}),i.querySelector("#btnStartDaily")?.addEventListener("click",()=>{Ie()}),i.querySelector("#btnQuickSignIn")?.addEventListener("click",()=>{L=null,e.openDailyTier(),o()}),i.querySelector("#btnSignInApple")?.addEventListener("click",async()=>{E("dotd_cta_tapped",{game_id:"yarp",provider:"apple"}),f=!0,L=null,o();try{await Pt(),E("sign_in_completed",{game_id:"yarp",provider:"apple"})}catch(r){const p=r instanceof Error?r.message:"Apple sign-in failed.";E("sign_in_failed",{game_id:"yarp",provider:"apple",error_code:p}),L=p}finally{f=!1,o()}}),i.querySelector("#btnSignInGoogle")?.addEventListener("click",async()=>{E("dotd_cta_tapped",{game_id:"yarp",provider:"google"}),f=!0,L=null,o();try{await Lt(),E("sign_in_completed",{game_id:"yarp",provider:"google"})}catch(r){const p=r instanceof Error?r.message:"Google sign-in failed.";E("sign_in_failed",{game_id:"yarp",provider:"google",error_code:p}),L=p}finally{f=!1,o()}}),i.querySelector("#btnOpenProfile")?.addEventListener("click",()=>{ve()}),i.querySelector("#btnCloseProfile")?.addEventListener("click",()=>{g=!1,o()}),i.querySelector("#btnCancelProfile")?.addEventListener("click",()=>{g=!1,o()}),i.querySelector("#profileBackdrop")?.addEventListener("click",r=>{r.target.id==="profileBackdrop"&&(g=!1,o())}),i.querySelector("#inputProfileName")?.addEventListener("input",r=>{O=r.target.value,G=null;const p=i.querySelector(".yarp-profile-preview-name");p&&(p.textContent=O.trim()||$?.name||"")}),i.querySelector("#btnRandomHandle")?.addEventListener("click",()=>{O=Et(),G=null,o()}),i.querySelectorAll("[data-avatar-style]").forEach(r=>{r.addEventListener("click",()=>{U=r.dataset.avatarStyle,o()})}),i.querySelector("#btnSaveProfile")?.addEventListener("click",async()=>{if(!$||Y)return;const r=Bt(O);if(!r.ok){G=r.error,o();return}Y=!0,G=null,o();try{const p=q[U]||await Fe($.uid,U),k=$.name,B=$.photoUrl,S=await At($,{name:r.value,photoUrl:p});E("profile_updated",{game_id:"yarp",changed_name:S.name!==k,changed_avatar:S.photoUrl!==B}),$=S,e.setSignedInUser({uid:S.uid,email:S.email,name:S.name,photoUrl:S.photoUrl,nameIsGenerated:S.nameIsGenerated,photoIsGenerated:S.photoIsGenerated,provider:S.provider}),g=!1,o()}catch(p){G=p instanceof Error?p.message:"Unable to save profile."}finally{Y=!1,o()}}),i.querySelector("#btnSignOut")?.addEventListener("click",async()=>{await Ke()}),i.querySelector("#btnGoFreeFromGate")?.addEventListener("click",()=>{e.setMode("free"),o()}),i.querySelector("#btnOpenTutorial")?.addEventListener("click",()=>{te=0,H=!0,E("tutorial_opened",{game_id:"yarp",step_reached:1}),o()}),i.querySelector("#btnCloseTutorial")?.addEventListener("click",()=>{H=!1,o()}),i.querySelector("#btnTutDone")?.addEventListener("click",()=>{H=!1,E("tutorial_completed",{game_id:"yarp",step_reached:3}),o()}),i.querySelector("#btnTutPrev")?.addEventListener("click",()=>{te=Math.max(0,te-1),o()}),i.querySelector("#btnTutNext")?.addEventListener("click",()=>{te=Math.min(2,te+1),o()}),i.querySelectorAll("[data-tut-step]").forEach(r=>{r.addEventListener("click",()=>{te=Number(r.dataset.tutStep),o()})}),i.querySelector("#tutorialBackdrop")?.addEventListener("click",r=>{r.target.id==="tutorialBackdrop"&&(H=!1,o())}),i.querySelector("#btnConfirmKeepPlaying")?.addEventListener("click",Le),i.querySelector("#switchConfirmBackdrop")?.addEventListener("click",r=>{r.target.id==="switchConfirmBackdrop"&&Le()}),i.querySelector("#btnConfirmProceed")?.addEventListener("click",()=>{const r=R?.onConfirm;R=null,r?.()}),i.querySelectorAll("[data-mode]").forEach(r=>{r.addEventListener("click",()=>{const p=e.mode,k=r.dataset.mode;if(k===p)return;const B=k==="daily"?`Daily #${l}`:"Free Play";Pe(B,`Switch to ${B}`,()=>{k==="daily"?e.setMode("daily")&&(E("mode_changed",{game_id:"yarp",from_mode:p,to_mode:"daily",tier:e.tier}),e.isDailyGated()&&!oe&&(oe=!0,E("dotd_cta_shown",{game_id:"yarp",tier:e.tier})),C=null,_=!1,window.history.replaceState({},"","/yarp/"),o(),z(!0)):e.setMode("free")&&(E("mode_changed",{game_id:"yarp",from_mode:p,to_mode:"free",tier:e.tier}),_=!1,o())})})}),i.querySelectorAll("[data-tier]").forEach(r=>{r.addEventListener("click",()=>{const p=e.tier,k=r.dataset.tier;if(k===p)return;const B=D[k].label;Pe(B,`Switch to ${B}`,()=>{e.setTier(k)&&(E("tier_changed",{game_id:"yarp",mode:e.mode,from_tier:p,to_tier:k}),C=null,_=!1,o(),z(!0))})})});const a=()=>{Pe("a new board","Deal New Board",()=>{const p=e.solved,k=e.moveLog.length;_=!1,e.dealNewFreeBoard(),E("game_new_free_deal",{game_id:"yarp",tier:e.tier,prev_solved:p,prev_moves:k}),o()})};i.querySelector("#btnNewFree")?.addEventListener("click",a),i.querySelector("#btnNextFree")?.addEventListener("click",a),i.querySelector("#btnVictoryNextFree")?.addEventListener("click",a),i.querySelector("#btnShareLink")?.addEventListener("click",r=>{const p=`${window.location.origin}/yarp/?seed=${encodeURIComponent(e.board.seed)}&tier=${e.tier}`;navigator.clipboard?.writeText(p),r.currentTarget.textContent="✓ Link Copied"});const c=r=>{const p=e.getDayCompletions(),k=e.lockedCompletion?e.lockedCompletion.moves:e.moveLog.length,B=e.lockedCompletion?e.lockedCompletion.elapsedSec:e.freeSolvedSec,S=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0,x=qt({isDaily:e.mode==="daily",puzzleNumber:l,board:e.board,moves:k,elapsedSec:B,score:S,dayCompletions:p});navigator.clipboard?.writeText(x),E("share_game",{game_id:"yarp",mode:e.mode,tier:e.tier,score:S}),r.currentTarget.textContent="✓ Copied!"};i.querySelector("#btnCopyShare")?.addEventListener("click",c),i.querySelector("#btnVictoryCopy")?.addEventListener("click",c);const u=()=>{_=!1,C=null,e.openDailyTier(),o(),z(!0)};i.querySelector("#btnNextDaily")?.addEventListener("click",u),i.querySelector("#btnVictoryNextDaily")?.addEventListener("click",u);const w=()=>{e.resetSameBoard()&&(_=!1,A.play("undo"),o())};i.querySelector("#btnRetryFree")?.addEventListener("click",w),i.querySelector("#btnVictoryRetry")?.addEventListener("click",w),i.querySelector("#btnDismissVictory")?.addEventListener("click",()=>{_=!1,o()}),i.querySelector("#btnOpenYesterday")?.addEventListener("click",()=>{Z=!0,Te(e.tier),E("yesterday_solution_opened",{game_id:"yarp",tier:e.tier}),o()}),i.querySelector("#btnCloseYesterday")?.addEventListener("click",()=>{ae(),Z=!1,o()}),i.querySelector("#yesterdayBackdrop")?.addEventListener("click",r=>{r.target.id==="yesterdayBackdrop"&&(ae(),Z=!1,o())}),i.querySelectorAll("[data-ytier]").forEach(r=>{r.addEventListener("click",()=>{Te(r.dataset.ytier),o()})}),i.querySelector("#btnYPrev")?.addEventListener("click",()=>{ae(),T>0&&(T-=1,A.play("undo"),o())}),i.querySelector("#btnYNext")?.addEventListener("click",()=>{ae(),I&&T<I.optimalMoves.length&&(T+=1,A.play("bump"),o())}),i.querySelector("#btnYPlay")?.addEventListener("click",Ze),i.querySelector("#btnOpenCabinet")?.addEventListener("click",()=>{W=!0,o()}),i.querySelector("#tokenStrip")?.addEventListener("click",()=>{W=!0,o()}),i.querySelector("#btnCloseCabinet")?.addEventListener("click",()=>{W=!1,o()}),i.querySelector("#cabinetBackdrop")?.addEventListener("click",r=>{r.target.id==="cabinetBackdrop"&&(W=!1,o())})}window.addEventListener("click",a=>{j&&!a.target?.closest(".ttl-switcher-wrap")&&(j=!1,o())}),window.addEventListener("pointerup",a=>{if(fe===null)return;const c=a.clientX-Be,u=a.clientY-Ae,w=fe;if(fe=null,Math.hypot(c,u)<20)return;const r=Math.abs(c)>Math.abs(u)?c>0?1:3:u>0?2:0;le(w,r)}),window.addEventListener("keydown",a=>{if(a.target?.tagName==="INPUT"){a.key==="Escape"&&g&&(g=!1,o());return}if(j){a.key==="Escape"&&(j=!1,o());return}if(H){a.key==="Escape"&&(H=!1,o());return}if(g){a.key==="Escape"&&(g=!1,o());return}if(W){a.key==="Escape"&&(W=!1,o());return}if(Z){a.key==="Escape"&&(ae(),Z=!1,o());return}if(R){a.key==="Escape"&&Le();return}if(e.paused&&!e.solved){(a.key==="Enter"||a.key===" "||a.key==="Escape")&&(a.preventDefault(),e.resume()&&o());return}if(e.dailyPendingStart&&!e.isDailyGated()&&b){(a.key==="Enter"||a.key===" ")&&(a.preventDefault(),Ie());return}if(e.isBoardBlocked())return;if(["1","2","3","4"].includes(a.key)){e.selectPuck(Number(a.key)-1)&&(A.play("select"),o());return}const c=a.key.toLowerCase();a.key==="ArrowUp"||c==="w"?(a.preventDefault(),le(e.selectedPuck,0)):a.key==="ArrowRight"||c==="d"?(a.preventDefault(),le(e.selectedPuck,1)):a.key==="ArrowDown"||c==="s"?(a.preventDefault(),le(e.selectedPuck,2)):a.key==="ArrowLeft"||c==="a"?(a.preventDefault(),le(e.selectedPuck,3)):c==="z"?e.undo()&&(A.play("undo"),o()):c==="r"&&e.resetSameBoard()&&(A.play("undo"),o())}),window.setInterval(()=>{const a=e.tickElapsed(),c=document.getElementById("yarpClock");c&&!e.solved&&!e.isBoardBlocked()&&(c.textContent=Q(a));const u=document.getElementById("yarpCountdown");u&&(u.textContent=Oe(Ne()))},500),nt({shouldPause:()=>e.canPause()&&!R&&!H&&!g&&!W&&!Z&&!f,onPause:()=>{e.pause()&&o()}}),lt({mountedDateKey:s,isMidAttempt:()=>!e.solved&&!e.isBoardBlocked()&&e.moveLog.length>0}),o()}const He=document.getElementById("yarp-root");He&&Nt(He);
