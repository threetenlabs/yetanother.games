import{m as Ze,h as et,S as tt,r as st,D as at,p as B,w as it,a as rt,C as ot,A as ne,b as lt,c as nt,d as Pe,e as dt}from"./rng.p9PR4FWA.js";import{f as se,g as ct,w as pt,a as yt,s as ut,b as xe,c as Ue,h as Oe,t as L,k as ht,d as vt,e as mt,i as ft,j as gt,l as bt,m as St,n as ue,G as qe,o as Ne,r as kt,v as $t,p as Ke,u as wt,q as Pt}from"./analytics.BJgV70RY.js";const h=8,de=[{index:0,name:"Up",dr:-1,dc:0,wallBit:1,oppBit:4},{index:1,name:"Right",dr:0,dc:1,wallBit:2,oppBit:8},{index:2,name:"Down",dr:1,dc:0,wallBit:4,oppBit:1},{index:3,name:"Left",dr:0,dc:-1,wallBit:8,oppBit:2}],x={easy:{label:"Easy",minOptimal:4,maxOptimal:5,multiplier:1,timeDecay:90},medium:{label:"Medium",minOptimal:6,maxOptimal:7,multiplier:1.5,timeDecay:160},hard:{label:"Hard",minOptimal:8,maxOptimal:11,multiplier:2,timeDecay:260}},Re=[{id:0,name:"Target",symbol:"★",key:"1",color:"#f43f5e"},{id:1,name:"Cyan",symbol:"2",key:"2",color:"#38bdf8"},{id:2,name:"Emerald",symbol:"3",key:"3",color:"#10b981"},{id:3,name:"Amber",symbol:"4",key:"4",color:"#f59e0b"}];function te(a){return`YARP-${a}`}function Se(a,t,s,n){const l=de[n];let d=t[s],u=Math.floor(d/h),e=d%h;for(;!(a[d]&l.wallBit);){const m=u+l.dr,$=e+l.dc;if(m<0||m>=h||$<0||$>=h)break;const _=m*h+$;if(t[0]===_||t[1]===_||t[2]===_||t[3]===_)break;u=m,e=$,d=_}return d}function Lt(a,t,s,n=11){if(t[0]===s)return[];const l=(C,E,g,O)=>C<<18|E<<12|g<<6|O,d=l(t[0],t[1],t[2],t[3]),u=new Set([d]),e=[d],m=[-1],$=[-1],_=[-1],S=[-1],K=[-1],N=[0];let f=0;const k=[0,0,0,0];for(;f<e.length;){const C=e[f],E=N[f];if(E>=n){f++;continue}k[0]=C>>>18&63,k[1]=C>>>12&63,k[2]=C>>>6&63,k[3]=C&63;for(let g=0;g<4;g++){const O=k[g];for(let U=0;U<4;U++){const I=Se(a,k,g,U);if(I===O)continue;const F=g===0?I:k[0],R=g===1?I:k[1],ve=g===2?I:k[2],G=g===3?I:k[3],ae=l(F,R,ve,G);if(u.has(ae))continue;u.add(ae);const ie=e.length;if(e.push(ae),m.push(f),$.push(g),_.push(U),S.push(O),K.push(I),N.push(E+1),g===0&&I===s){const re=[];let Y=ie;for(;Y>0;)re.push({puck:$[Y],dir:_[Y],from:S[Y],to:K[Y]}),Y=m[Y];return re.reverse(),re}if(u.size>55e3)return null}}f++}return null}function ke(a,t){const s=x[t];for(let n=0;n<120;n++){const l=Ze(et(`${a}::yarp-v1::${t}::${n}`)),d=new Uint8Array(h*h),u=(f,k,C,E,g,O)=>{d[f*h+k]|=C;const U=f+g,I=k+O;U>=0&&U<h&&I>=0&&I<h&&(d[U*h+I]|=E)};for(let f=0;f<h;f++)d[f]|=1,d[(h-1)*h+f]|=4,d[f*h]|=8,d[f*h+(h-1)]|=2;const e=new Set;let m=0;for(;e.size<7&&m<60;){m++;const f=1+Math.floor(l()*(h-2)),k=1+Math.floor(l()*(h-2)),C=f*h+k;if(e.has(C))continue;e.add(C);const E=l()<.5?de[0]:de[2],g=l()<.5?de[1]:de[3];u(f,k,E.wallBit,E.oppBit,E.dr,E.dc),u(f,k,g.wallBit,g.oppBit,g.dr,g.dc)}for(let f=0;f<4;f++){const k=1+Math.floor(l()*(h-3));f===0?u(0,k,2,8,0,1):f===1?u(h-1,k,2,8,0,1):f===2?u(k,0,4,1,1,0):u(k,h-1,4,1,1,0)}const $=Array.from(e),_=$[Math.floor(l()*$.length)],S=[];for(;S.length<4;){const f=Math.floor(l()*(h*h));f===_||S.includes(f)||S.push(f)}const K=[S[0],S[1],S[2],S[3]],N=Lt(d,K,_,s.maxOptimal);if(N&&N.length>=s.minOptimal&&N.length<=s.maxOptimal){const f=new Set(N.map(k=>k.puck)).size;if(t==="easy"||f>=2)return{seed:a,tier:t,size:h,walls:d,startPositions:K,goal:_,optimalMoves:N}}}return ke(`${a}-fb`,"easy")}function _t(a){const t=x[a.tier],s=Math.max(0,a.moves-a.optimal),n=4e3,l=Math.round(5e3*Math.exp(-s*.32)),d=Math.round(3e3*Math.exp(-Math.max(0,a.elapsedSec)/t.timeDecay)),u=Math.min(1200,Math.max(0,a.resets)*150),e=Math.max(1e3,n+l+d-u),m=Math.round(e*t.multiplier);return{baseScore:n,moveBonus:l,timeBonus:d,resetPenalty:u,tierMultiplier:t.multiplier,total:m,overOptimal:s,isPerfect:s===0}}function Ct(a){const t=a.board.optimalMoves.length,s=a.moves-t,n=x[a.board.tier].label;if(a.isDaily){const l=a.dayCompletions?["easy","medium","hard"].map(d=>{const u=a.dayCompletions?.[d];return u?u.moves===u.optimal?"🟦":"🟩":"⬜"}).join(""):s===0?"🟦":"🟩";return[`Y.A.R.P. Daily #${a.puzzleNumber} (${n})`,`${s===0?"★ OPTIMAL!":`+${s} over optimal`} · ${a.moves}/${t} moves · ${se(a.elapsedSec)}`,`Score: ${a.score.toLocaleString()} · Sweep: ${l}`,"https://yetanother.games/yarp/"].join(`
`)}return[`Y.A.R.P. Challenge · ${a.board.seed} (${n})`,`${s===0?"★ OPTIMAL!":`+${s} over optimal`} · ${a.moves}/${t} moves · ${se(a.elapsedSec)}`,`Beat my run: https://yetanother.games/yarp/?seed=${encodeURIComponent(a.board.seed)}&tier=${a.board.tier}`].join(`
`)}const Ye="ttl_yarp_free_session_v1",Le="ttl_signed_in_hint_v1",Et="ttl_yarp_daily_wip_v1_",Fe="ttl_yarp_active_daily_tier_v1";function _e(a){return a==="medium"||a==="hard"?a:"easy"}class Mt{constructor(t){this.signedInUser=null,this.selectedPuck=0,this.moveLog=[],this.undoStack=[],this.resets=0,this.solved=!1,this.dailyPendingStart=!1,this.lockedCompletion=null,this.freeSolvedScore=null,this.freeSolvedSec=0,this.elapsedSec=0,this.dateKey=t.dateKey,this.store=t.store,this.local="localStorage"in t?t.localStorage??null:typeof localStorage<"u"?localStorage:null,this.session="sessionStorage"in t?t.sessionStorage??null:typeof sessionStorage<"u"?sessionStorage:null,this.now=t.now??(()=>Date.now()),this.studio=t.studio??new tt({storage:this.local,now:this.now}),this.seedFactory=t.seedFactory??(()=>st("YARP"));const s=t.sharedSeed||null,n=s?null:this.loadSavedFreeSession(),l=this.readSessionHint();this.mode=s?"free":l?"daily":"free",this.tier=s?_e(t.sharedTier):this.mode==="daily"?this.pickInitialDailyTier():n?.tier??"easy";const d=this.mode==="daily"?te(this.dateKey):s??n?.seed??this.seedFactory();this.board=ke(d,this.tier),this.positions=[...this.board.startPositions],this.startMs=this.now(),this.loadBoard(d)}isDailyGated(){return this.mode==="daily"&&!this.signedInUser}isBoardBlocked(){return this.isDailyGated()||this.dailyPendingStart}startDailyAttempt(){if(this.mode!=="daily"||!this.signedInUser||this.solved||!this.dailyPendingStart)return!1;const t=this.store.getOrStartWip(this.dateKey,this.tier);return this.dailyPendingStart=!1,this.startMs=t.startedAtMs,this.resets=t.resets,this.elapsedSec=Math.max(0,Math.floor((this.now()-this.startMs)/1e3)),this.saveActiveDailyTier(this.tier),this.persistCurrentProgress(),!0}pickInitialDailyTier(){const t=this.store.getDayCompletions(this.dateKey),s=this.readActiveDailyTier();if(s&&!t[s])return s;for(const n of["easy","medium","hard"])if(!t[n]&&this.store.getWip(this.dateKey,n))return n;return t.easy?t.medium?"hard":"medium":"easy"}getDayCompletions(){return this.store.getDayCompletions(this.dateKey)}getStats(){return this.store.getStats()}getStudioState(){return this.studio.getState()}readSessionHint(){if(!this.local)return!1;try{return this.local.getItem(Le)==="1"}catch{return!1}}writeSessionHint(t){if(this.local)try{t?this.local.setItem(Le,"1"):this.local.removeItem(Le)}catch{}}readActiveDailyTier(){if(!this.session)return null;try{const t=this.session.getItem(Fe);if(!t)return null;const s=JSON.parse(t);if(s.dateKey===this.dateKey&&s.tier)return _e(s.tier)}catch{}return null}saveActiveDailyTier(t){if(this.session)try{this.session.setItem(Fe,JSON.stringify({dateKey:this.dateKey,tier:t}))}catch{}}dailyWipKey(t=this.tier){return`${Et}${this.dateKey}_${t}`}loadDailyWipProgress(t=this.tier){if(!this.local)return null;try{const s=this.local.getItem(this.dailyWipKey(t));if(!s)return null;const n=JSON.parse(s);if(n.seed&&Array.isArray(n.moveLog))return{seed:n.seed,tier:t,moveLog:n.moveLog,selectedPuck:typeof n.selectedPuck=="number"?n.selectedPuck:0,resets:typeof n.resets=="number"?n.resets:0}}catch{}return null}clearDailyWipProgress(t=this.tier){if(this.local)try{this.local.removeItem(this.dailyWipKey(t))}catch{}}persistCurrentProgress(){if(this.mode==="daily"){if(!this.local||this.solved||this.dailyPendingStart||this.isDailyGated())return;try{const t={seed:this.board.seed,tier:this.tier,moveLog:this.moveLog.map(s=>({puck:s.puck,dir:s.dir})),selectedPuck:this.selectedPuck,resets:this.resets};this.local.setItem(this.dailyWipKey(this.tier),JSON.stringify(t))}catch{}}else this.saveFreeSession(this.board.seed,this.tier)}replaySavedMoves(t){const s=[...this.board.startPositions],n=[],l=[];let d=0;for(const u of t.moveLog){if(u.puck<0||u.puck>3||u.dir<0||u.dir>3)break;const e=s[u.puck],m=Se(this.board.walls,s,u.puck,u.dir);if(m===e)break;l.push({positions:[...s],moveLog:n.slice(),selectedPuck:d}),s[u.puck]=m,d=u.puck,n.push({puck:u.puck,dir:u.dir,from:e,to:m})}this.positions=s,this.moveLog=n,this.undoStack=l,this.selectedPuck=t.selectedPuck>=0&&t.selectedPuck<=3?t.selectedPuck:d}loadSavedFreeSession(){if(!this.session)return null;try{const t=this.session.getItem(Ye);if(!t)return null;const s=JSON.parse(t);if(s.seed)return{seed:s.seed,tier:_e(s.tier),moveLog:Array.isArray(s.moveLog)?s.moveLog:[],selectedPuck:typeof s.selectedPuck=="number"?s.selectedPuck:0,resets:typeof s.resets=="number"?s.resets:0,startedAtMs:typeof s.startedAtMs=="number"?s.startedAtMs:0}}catch{}return null}saveFreeSession(t,s){if(this.session)try{const n={seed:t,tier:s,moveLog:this.moveLog.map(l=>({puck:l.puck,dir:l.dir})),selectedPuck:this.selectedPuck,resets:this.resets,startedAtMs:this.startMs};this.session.setItem(Ye,JSON.stringify(n))}catch{}}loadBoard(t){if(this.board=ke(t,this.tier),this.positions=[...this.board.startPositions],this.selectedPuck=0,this.moveLog=[],this.undoStack=[],this.freeSolvedScore=null,this.freeSolvedSec=0,this.mode==="daily")if(!!!(this.signedInUser||this.readSessionHint()))this.lockedCompletion=null,this.solved=!1,this.dailyPendingStart=!1,this.elapsedSec=0,this.resets=0;else{const n=this.store.getCompletion(this.dateKey,this.tier);if(n)if(this.lockedCompletion=n,this.solved=!0,this.dailyPendingStart=!1,this.elapsedSec=n.elapsedSec,this.resets=n.resets,n.finalPositions&&n.finalPositions.length===4)this.positions=[...n.finalPositions];else{const l=[...this.board.startPositions];l[0]=this.board.goal,this.positions=l}else if(this.signedInUser){this.lockedCompletion=null,this.solved=!1;const l=this.store.getWip(this.dateKey,this.tier);if(l){this.dailyPendingStart=!1,this.startMs=l.startedAtMs,this.resets=l.resets,this.elapsedSec=Math.max(0,Math.floor((this.now()-this.startMs)/1e3));const d=this.loadDailyWipProgress(this.tier);d&&d.seed===this.board.seed&&d.moveLog.length>0&&this.replaySavedMoves(d)}else this.dailyPendingStart=!0,this.startMs=this.now(),this.resets=0,this.elapsedSec=0}else{this.lockedCompletion=null,this.solved=!1;const l=this.store.getWip(this.dateKey,this.tier);if(this.dailyPendingStart=!l,l){this.startMs=l.startedAtMs,this.resets=l.resets,this.elapsedSec=Math.max(0,Math.floor((this.now()-this.startMs)/1e3));const d=this.loadDailyWipProgress(this.tier);d&&d.seed===this.board.seed&&d.moveLog.length>0&&this.replaySavedMoves(d)}else this.elapsedSec=0,this.resets=0}}else{this.lockedCompletion=null,this.solved=!1,this.dailyPendingStart=!1,this.resets=0,this.startMs=this.now(),this.elapsedSec=0;const s=this.loadSavedFreeSession();s&&s.seed===this.board.seed&&s.tier===this.tier&&s.moveLog.length>0&&(this.replaySavedMoves(s),this.resets=s.resets,s.startedAtMs&&s.startedAtMs>0&&(this.startMs=s.startedAtMs,this.elapsedSec=Math.max(0,Math.floor((this.now()-this.startMs)/1e3)))),this.saveFreeSession(this.board.seed,this.tier)}}setSignedInUser(t){const s=this.signedInUser?.uid??this.signedInUser?.name??null,n=t?.uid??t?.name??null;this.signedInUser=t,this.writeSessionHint(!!t),s!==n&&this.mode==="daily"&&this.loadBoard(te(this.dateKey))}hydrateCloudCompletions(t){let s=!1;for(const n of["easy","medium","hard"]){const l=t[n];l&&!this.store.getCompletion(this.dateKey,n)&&(this.store.saveCompletion(l),s=!0)}s&&this.mode==="daily"&&this.loadBoard(te(this.dateKey))}signInPreview(t,s="Helf"){this.setSignedInUser({uid:`test_${s}`,name:s,provider:t})}signOutPreview(){this.setSignedInUser(null)}setMode(t){if(t===this.mode)return!1;if(this.mode=t,t==="daily")this.tier=this.pickInitialDailyTier(),this.loadBoard(te(this.dateKey));else{const s=this.loadSavedFreeSession();s?(this.tier=s.tier,this.loadBoard(s.seed)):this.loadBoard(this.seedFactory())}return!0}setTier(t){if(t===this.tier)return!1;this.tier=t,this.mode==="daily"&&this.saveActiveDailyTier(t);const s=this.mode==="daily"?te(this.dateKey):this.seedFactory();return this.loadBoard(s),!0}dealNewFreeBoard(t){this.mode="free",this.loadBoard(t??this.seedFactory())}openDailyTier(t){this.mode="daily",this.tier=t??this.pickInitialDailyTier(),this.saveActiveDailyTier(this.tier),this.loadBoard(te(this.dateKey))}selectPuck(t){return this.isBoardBlocked()||t<0||t>3||this.selectedPuck===t?!1:(this.selectedPuck=t,!0)}slide(t,s){if(this.solved||this.isBoardBlocked())return{moved:!1,solvedNow:!1,isPerfect:!1,puck:t,newlyEarned:[]};const n=this.positions[t],l=Se(this.board.walls,this.positions,t,s);if(l===n)return{moved:!1,solvedNow:!1,isPerfect:!1,puck:t,newlyEarned:[]};if(this.undoStack.push({positions:[...this.positions],moveLog:this.moveLog.slice(),selectedPuck:this.selectedPuck}),this.positions[t]=l,this.selectedPuck=t,this.moveLog.push({puck:t,dir:s,from:n,to:l}),this.positions[0]===this.board.goal){this.solved=!0,this.elapsedSec=Math.max(1,Math.floor((this.now()-this.startMs)/1e3));const d=_t({moves:this.moveLog.length,optimal:this.board.optimalMoves.length,elapsedSec:this.elapsedSec,resets:this.resets,tier:this.tier});let u=[];if(this.mode==="daily"){const e=!!this.store.getCompletion(this.dateKey,this.tier),m={dateKey:this.dateKey,tier:this.tier,moves:this.moveLog.length,optimal:this.board.optimalMoves.length,elapsedSec:this.elapsedSec,resets:this.resets,score:d.total,completedAt:new Date(this.now()).toISOString(),finalPositions:[...this.positions]};if(this.store.saveCompletion(m),this.clearDailyWipProgress(this.tier),this.lockedCompletion=this.store.getCompletion(this.dateKey,this.tier)??m,!e){const $=this.store.getDayCompletions(this.dateKey),_=!!($.easy&&$.medium&&$.hard);u=this.studio.recordDailyCompletion({gameId:"yarp",dateKey:this.dateKey,tier:this.tier,moves:m.moves,optimal:m.optimal,elapsedSec:m.elapsedSec,resets:m.resets,isTripleSweep:_}).newlyEarned}}else this.freeSolvedScore=d.total,this.freeSolvedSec=this.elapsedSec;return{moved:!0,solvedNow:!0,isPerfect:d.isPerfect,puck:t,newlyEarned:u}}return this.persistCurrentProgress(),{moved:!0,solvedNow:!1,isPerfect:!1,puck:t,newlyEarned:[]}}undo(){if(this.solved||this.isBoardBlocked()||this.undoStack.length===0)return!1;const t=this.undoStack.pop();return this.positions=t.positions,this.moveLog=t.moveLog,this.selectedPuck=t.selectedPuck,this.persistCurrentProgress(),!0}resetSameBoard(){if(this.isBoardBlocked()||this.solved&&this.mode==="daily"||!this.solved&&this.moveLog.length===0)return!1;if(this.mode==="daily"){const t=this.store.incrementWipReset(this.dateKey,this.tier);this.resets=t.resets}else this.solved?(this.solved=!1,this.freeSolvedScore=null,this.freeSolvedSec=0,this.startMs=this.now(),this.elapsedSec=0,this.resets=0):this.resets+=1;return this.positions=[...this.board.startPositions],this.selectedPuck=0,this.moveLog=[],this.undoStack=[],this.persistCurrentProgress(),!0}tickElapsed(){return!this.solved&&!this.isBoardBlocked()&&(this.elapsedSec=Math.max(0,Math.floor((this.now()-this.startMs)/1e3))),this.elapsedSec}getDestinations(){const t=new Map,s=new Set;if(this.solved||this.isBoardBlocked())return{destMap:t,trailSet:s};for(const n of de){const l=Se(this.board.walls,this.positions,this.selectedPuck,n.index);if(l===this.positions[this.selectedPuck])continue;t.set(l,n.index);let d=Math.floor(this.positions[this.selectedPuck]/h),u=this.positions[this.selectedPuck]%h;const e=Math.floor(l/h),m=l%h;for(;d!==e||u!==m;){d+=n.dr,u+=n.dc;const $=d*h+u;$!==l&&s.add($)}}return{destMap:t,trailSet:s}}}const he=['<svg class="yarp-shape-svg is-star" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 1.8l3.09 6.26 6.91 1-5 4.87 1.18 6.88L12 17.56l-6.18 3.25L7 13.93 2 9.06l6.91-1L12 1.8z"/></svg>','<svg class="yarp-shape-svg" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="6.2" fill="currentColor"/></svg>','<svg class="yarp-shape-svg" viewBox="0 0 24 24" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="1.6" fill="currentColor"/></svg>','<svg class="yarp-shape-svg" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 5.2L19.4 18H4.6L12 5.2z"/></svg>'];function Bt(a){const t=new at("yarp"),s=ct(),n=pt(s),l=yt(s),d=Math.max(1,l-1),u=new URLSearchParams(window.location.search),e=new Mt({dateKey:s,store:t,sharedSeed:u.get("seed"),sharedTier:u.get("tier")});let m=!1,$=!1,_=null,S=null,K=[],N=!0,f=!1,k=0,C=null,E=!1,g=!1,O="",U="robohash",I={},F=!1,R=null;async function ve(){if(!S)return;O=S.name,U=Pt(S.photoUrl),R=null,F=!1,g=!0,o();const i=await Promise.all(qe.map(async c=>[c,await Ke(S.uid,c)]));I=Object.fromEntries(i),o()}async function G(i=!1){const c=++k;N=!0,o();const y=await gt({gameId:"yarp",dateKey:s,tier:e.tier,currentUid:e.signedInUser?.uid??null,forceServer:i});c===k&&(K=y.entries,f=y.live,N=!1,o())}ut(async(i,c)=>{if(m=c,S=i,bt(i?.uid??null,{provider:i?.provider}),e.setSignedInUser(i?{uid:i.uid,email:i.email,name:i.name,photoUrl:i.photoUrl,nameIsGenerated:i.nameIsGenerated,photoIsGenerated:i.photoIsGenerated,provider:i.provider}:null),i){const y=await St(i.uid,"yarp",s);e.hydrateCloudCompletions(y),!u.get("seed")&&e.mode==="free"&&e.moveLog.length===0&&e.setMode("daily")}else g=!1;!ae&&c&&(ae=!0,L("game_viewed",{game_id:"yarp",mode:e.mode,tier:e.tier,signed_in:!!i})),e.isDailyGated()&&c&&!ie&&(ie=!0,L("dotd_cta_shown",{game_id:"yarp",tier:e.tier})),await G()});let ae=!1,ie=!1,re=null;function Y(){return`${e.mode}:${e.tier}:${e.board.seed}`}function Ce(){const i=Y();re!==i&&(re=i,L("game_started",{game_id:"yarp",mode:e.mode,tier:e.tier,date_key:s,seed:e.board.seed}))}let $e=null,me=null,Ee=0,Me=0,we=!1,fe=null;function Be(){e.startDailyAttempt()&&(Ce(),B.play("select"),we=!0,fe!==null&&window.clearTimeout(fe),fe=window.setTimeout(()=>{we=!1,fe=null;const i=document.getElementById("yarpClock");i&&i.classList.remove("timer-flash")},1150),o())}let oe=!1,ce="easy",D=null,A=0,V=!1,pe=null,J=!1,X=!1,Q=0,z=!1,Z=[],ge=null;function ze(i){i.length!==0&&(Z=[...Z,...i],ge!==null&&window.clearTimeout(ge),ge=window.setTimeout(()=>{Z=[],ge=null,o()},4600))}function We(){if(!g||!S)return"";const i=I[U]||S.photoUrl;return`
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
              <div class="yarp-profile-preview-name">${ue(O||S.name)}</div>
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
              value="${ue(O)}"
              placeholder="3–25 characters"
            />
            <button class="y-btn" id="btnRandomHandle" type="button" title="Generate a random handle">Random</button>
          </div>
          ${R?`<div class="yarp-field-error">${ue(R)}</div>`:'<div class="yarp-field-note">3–25 characters. We never pull your real name or photo from Apple or Google.</div>'}

          <div class="yarp-field-label" style="margin-top:14px;">Avatar Style</div>
          <div class="yarp-avatar-grid">
            ${qe.map(c=>{const y=I[c]||"";return`
                <button
                  type="button"
                  class="yarp-avatar-choice ${U===c?"active":""}"
                  data-avatar-style="${c}"
                >
                  ${y?`<img src="${y}" alt="${Ne[c]}" width="48" height="48" referrerpolicy="no-referrer" />`:'<span class="yarp-avatar-placeholder"></span>'}
                  <span>${Ne[c]}</span>
                </button>
              `}).join("")}
          </div>

          <div class="yarp-profile-actions">
            <button class="y-btn" id="btnCancelProfile" type="button">Cancel</button>
            <button class="y-btn y-btn-primary" id="btnSaveProfile" type="button" ${F?"disabled":""}>
              ${F?"Saving...":"Save Profile"}
            </button>
          </div>
        </div>
      </div>
    `}function He(){if(!J)return"";const i=e.getStudioState();return`
      <div class="yarp-modal-backdrop" id="cabinetBackdrop" role="dialog" aria-modal="true" aria-label="Three Ten Labs Achievements">
        <div class="yarp-modal-card" style="max-width:520px;">
          <div class="yarp-modal-head">
            <div>
              <span class="tag">Three Ten Trophy Cabinet · ${ne.filter(y=>!!i.earnedIds[y.id]).length}/${ne.length}</span>
              <h2>Achievements</h2>
            </div>
            <button class="y-btn" id="btnCloseCabinet" style="padding:5px 10px;">Close</button>
          </div>
          <div class="yarp-ach-list">
            ${ne.map(y=>{const P=!!i.earnedIds[y.id];return`
                <div class="yarp-ach-row ${P?"earned":"locked"}">
                  <div class="yarp-ach-token">${Pe(y,P,50)}</div>
                  <div>
                    <div class="yarp-ach-name">
                      <span>${y.name}</span>
                      ${y.scope==="studio"?'<span class="yarp-scope-pill">All Games</span>':""}
                    </div>
                    <div class="yarp-ach-desc">${P?y.flavor:y.criteria}</div>
                  </div>
                </div>
              `}).join("")}
          </div>
        </div>
      </div>
    `}function je(){if(Z.length===0)return"";const i=Z[0],c=Z.length>1?` (+${Z.length-1} more)`:"";return`
      <div class="yarp-toast" role="status" aria-live="polite">
        <div class="yarp-ach-token">${Pe(i,!0,42)}</div>
        <div>
          <div class="yarp-toast-kicker">Achievement Unlocked${c}</div>
          <div class="yarp-toast-title">${i.name}</div>
          <div class="yarp-toast-sub">${i.flavor}</div>
        </div>
      </div>
    `}function ee(){pe!==null&&(window.clearTimeout(pe),pe=null),V=!1}function De(i){ee(),ce=i,D=ke(te(n),i),A=0}function Ve(){if(!D)return[0,1,2,3];const i=[...D.startPositions],c=Math.min(A,D.optimalMoves.length);for(let y=0;y<c;y++){const P=D.optimalMoves[y];i[P.puck]=P.to}return i}function Je(){if(!D)return;if(V){ee(),o();return}A>=D.optimalMoves.length&&(A=0),V=!0,o();const i=()=>{if(!(!V||!D)){if(A>=D.optimalMoves.length){V=!1,o();return}A+=1,B.play("bump"),o(),A<D.optimalMoves.length?pe=window.setTimeout(i,580):(V=!1,o())}};pe=window.setTimeout(i,320)}function Xe(){if(!oe||!D)return"";const i=Ve(),c=D.optimalMoves.length,y=A>0?D.optimalMoves[A-1].puck:0,P=t.getCompletion(n,ce);return`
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
              ${Array.from({length:h*h},(r,p)=>{const M=Math.floor(p/h),q=p%h,b=D.walls[p];return`<div class="${["yarp-cell",(M+q)%2===1?"alt":"",b&1?"wt":"",b&2?"wr":"",b&4?"wb":"",b&8?"wl":"",p===D.goal?"goal":""].filter(Boolean).join(" ")}">${p===D.goal?`<div class="yarp-goal-beacon">${he[0]}</div>`:""}</div>`}).join("")}

              <div class="yarp-pucks">
                ${i.map((r,p)=>{const M=Math.floor(r/h),q=r%h;return`
                      <div
                        class="yarp-puck puck-${p} ${y===p&&A>0?"selected":""}"
                        style="left:${q*12.5}%;top:${M*12.5}%;pointer-events:none;"
                      >
                        <div class="yarp-puck-disc">${he[p]}</div>
                      </div>
                    `}).join("")}
              </div>
            </div>

            <div class="yarp-modal-controls">
              <div style="display:flex;gap:6px;">
                <button class="y-stage-btn" id="btnYPrev" ${A===0?"disabled":""}>◀ Prev</button>
                <button class="y-stage-btn" id="btnYPlay">${V?"❚❚ Pause":A>=c?"↺ Replay":"▶ Play"}</button>
                <button class="y-stage-btn" id="btnYNext" ${A>=c?"disabled":""}>Next ▶</button>
              </div>
              <span class="yarp-step-status">Move ${A} / ${c}</span>
            </div>
          </div>

          <div class="yarp-yesterday-you">
            ${P?`Your Daily #${d} (${x[ce].label}): <strong>${P.moves} moves</strong> (${P.moves===P.optimal?"★ Optimal!":`+${P.moves-P.optimal} over optimal`}) in <strong>${se(P.elapsedSec)}</strong>.`:`Optimal for Daily #${d} (${x[ce].label}) was <strong>${c} moves</strong>. Step through to learn the bank-shot line!`}
          </div>
        </div>
      </div>
    `}function le(i,c){const y=e.slide(i,c);if(y.moved){if(Ce(),$e=y.puck,B.play("slide"),B.play("bump"),y.solvedNow){E=!0,B.play(y.isPerfect?"perfect":"win"),ze(y.newlyEarned);const P=e.getDayCompletions(),r=!!(P.easy&&P.medium&&P.hard),p=e.lockedCompletion?e.lockedCompletion.moves:e.moveLog.length,M=e.lockedCompletion?e.lockedCompletion.elapsedSec:e.freeSolvedSec,q=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0;L("game_completed",{game_id:"yarp",mode:e.mode,tier:e.tier,date_key:s,moves:p,par:e.board.optimalMoves.length,elapsed_sec:M,undos:0,resets:e.resets,hints_used:0,score:q,is_optimal:y.isPerfect,is_triple_sweep:e.mode==="daily"&&r,is_deal_of_the_day:e.mode==="daily"});for(const b of y.newlyEarned)L("achievement_unlocked",{game_id:"yarp",achievement_id:b.id,scope:b.scope,studio_streak:e.getStudioState().currentStreak});if(e.mode==="daily"&&e.signedInUser?.uid){const b=e.tier;C="Posting verified score...",o(),ht({gameId:"yarp",dateKey:s,tier:b,movesLog:e.moveLog.map(T=>({puck:T.puck,dir:T.dir})),elapsedSec:e.lockedCompletion?.elapsedSec??e.elapsedSec,resets:e.resets}).then(async T=>{L("score_submitted",{game_id:"yarp",tier:b,rank:T.rank??0,score:T.score??q,already_locked:!!T.alreadyLocked,ok:T.ok}),C=T.ok?T.rank?`Posted to Daily Board · Rank #${T.rank}`:"Posted to Daily Board":`Saved locally (${T.error||"offline"})`,e.tier===b&&(await G(!0),T.ok&&K.length===0&&window.setTimeout(()=>{e.tier===b&&G(!0)},400))})}}o(),window.setTimeout(()=>{$e=null},180)}}function o(){const i=e.getDayCompletions(),c=e.getStats(),{destMap:y,trailSet:P}=e.getDestinations(),r=e.board.optimalMoves.length,p=e.lockedCompletion?e.lockedCompletion.moves:e.moveLog.length,M=e.lockedCompletion?e.lockedCompletion.elapsedSec:e.solved?e.freeSolvedSec:e.elapsedSec,q=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0,b=e.isDailyGated(),T=e.dailyPendingStart&&!b,Ae=e.isBoardBlocked(),W=e.solved&&p===r,be=e.mode==="daily"&&e.signedInUser?i.easy?i.medium?i.hard?null:"hard":"medium":"easy":null;rt({user:e.signedInUser?{name:e.signedInUser.name,photoUrl:e.signedInUser.photoUrl,nameIsGenerated:e.signedInUser.nameIsGenerated}:null,onSignIn:()=>{_=null,e.openDailyTier(),o()},onOpenProfile:()=>ve(),onSignOut:async()=>{await Oe()}});const Te=!!(e.signedInUser||!m&&e.mode==="daily"),Ie=Te?Object.values(i).filter(Boolean).length:0;a.innerHTML=`
      <div class="yarp-head">
        <div class="yarp-head-title">
          <div class="ttl-switcher-wrap">
            <button type="button" class="ttl-switcher-trigger" id="btnGameSwitcher" aria-haspopup="menu" aria-expanded="${z?"true":"false"}" title="Switch Three Ten Labs game">
              <img class="yarp-head-icon" src="/img/yarp/icon.svg" alt="Y.A.R.P. icon" width="46" height="46" />
              <div>
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>02 / Daily Puzzle</span>
                <div class="ttl-switcher-title-row"><h1>Y.A.R.P.</h1>${ot}</div>
              </div>
            </button>
            ${lt("yarp",z)}
          </div>
          <p class="yarp-subtitle">Get the red ★ puck onto the red ★ goal. Pucks slide until they hit a wall or another puck—use the other three as bumpers.</p>
        </div>
        <div class="yarp-head-tools">
          <button class="y-btn" id="btnOpenTutorial">? How to Play</button>
          ${e.mode==="free"?'<button class="y-btn" id="btnNewFree">New Board</button>':""}
          <button class="y-btn" id="btnMute" aria-label="${B.isMuted()?"Unmute sound":"Mute sound"}" title="${B.isMuted()?"Sound off":"Sound on"}">${nt(B.isMuted())}</button>
        </div>
      </div>

      <div class="ttl-mobile-switcher" aria-label="Mode and difficulty">
        <div class="ttl-ms-top">
          <div class="ttl-ms-modes" role="tablist">
            <button type="button" class="ttl-ms-mode ${e.mode==="daily"?"active":""}" data-mode="daily">${e.signedInUser?"":"🔒 "}Daily #${l}</button>
            <button type="button" class="ttl-ms-mode ${e.mode==="free"?"active":""}" data-mode="free">Free Play</button>
          </div>
          <span class="ttl-ms-meta">${e.mode==="daily"?`Sweep ${Ie}/3`:`Seed ${e.board.seed}`}</span>
        </div>
        <div class="ttl-ms-tiers">
          ${["easy","medium","hard"].map(v=>{const w=e.mode==="daily"&&Te?i[v]:null;return`
                <button type="button" class="ttl-ms-tier ${e.tier===v?"active":""} ${w?"done":""}" data-tier="${v}">
                  <span>${x[v].label}</span>
                  ${w?"<span>✓</span>":""}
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
                <span class="yarp-metric-val">${p}</span>
              </div>
              <div class="yarp-metric">
                <span class="yarp-metric-label">Optimal</span>
                <span class="yarp-metric-val accent">${r}</span>
              </div>
              <div class="yarp-metric">
                <span class="yarp-metric-label">Time</span>
                <span class="yarp-metric-val ${we?"timer-flash":""}" id="yarpClock">${se(M)}</span>
              </div>
            </div>
            <div class="yarp-stage-actions">
              <button class="y-stage-btn" id="btnUndo" ${e.solved||Ae||e.undoStack.length===0?"disabled":""}>↶ Undo</button>
              <button class="y-stage-btn" id="btnReset" ${Ae||e.solved&&e.mode==="daily"||e.moveLog.length===0&&!e.solved?"disabled":""}>↺ Reset</button>
            </div>
          </div>

          <div class="yarp-board-frame ${T||b&&m?"is-masked":""}" id="yarpBoard">
            ${Array.from({length:h*h},(v,w)=>{const H=Math.floor(w/h),ye=w%h,j=e.board.walls[w];return`<div class="${["yarp-cell",(H+ye)%2===1?"alt":"",j&1?"wt":"",j&2?"wr":"",j&4?"wb":"",j&8?"wl":"",w===e.board.goal?"goal":"",y.has(w)?"dest":"",P.has(w)?"trail":""].filter(Boolean).join(" ")}" ${y.has(w)?`data-dest="${y.get(w)}"`:""}>${w===e.board.goal?`<div class="yarp-goal-beacon">${he[0]}</div>`:""}</div>`}).join("")}

            <div class="yarp-pucks">
              ${e.positions.map((v,w)=>{const H=Math.floor(v/h),ye=v%h,j=Re[w];return`
                    <div
                      class="yarp-puck puck-${w} ${e.selectedPuck===w?"selected":""} ${$e===w?"bumping":""}"
                      data-puck="${w}"
                      style="left:${ye*12.5}%;top:${H*12.5}%;"
                      role="button"
                      aria-label="Select ${j.name} puck"
                    >
                      <div class="yarp-puck-disc">${he[w]}</div>
                    </div>
                  `}).join("")}
            </div>
          </div>

          <div class="yarp-board-foot">
            <div class="yarp-puck-bar">
              ${Re.map((v,w)=>`
                  <button
                    class="yarp-pick-btn ${e.selectedPuck===v.id?"sel":""}"
                    data-pick="${v.id}"
                    title="${v.name} puck (Key ${v.key})"
                  >${he[w]}</button>
                `).join("")}
            </div>
            <span class="yarp-hint-text yarp-hint-desktop">Swipe any puck · Click target dot · Keys 1–4 + Arrows</span>
            <span class="yarp-hint-text yarp-hint-touch">Swipe any puck · Tap a dot</span>
          </div>

          ${b&&m?`
            <div class="yarp-gate-overlay">
              <div class="yarp-gate-box">
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>Daily #${l}</span>
                <h2>Sign in for the Daily</h2>
                <p>
                  Same three boards for everyone, one official solve per tier, ranked on the global board.
                  Sign in with your Y.A.S.S. account to carry your handle onto Y.A.R.P.
                </p>
                ${_?`<p style="color:#c83e2b;font-size:0.8rem;margin:-6px 0 12px;">${_}</p>`:""}
                <div class="yarp-auth-stack">
                  <button class="yarp-auth-btn yarp-auth-apple" id="btnSignInApple" ${$||!m?"disabled":""}>${$?"Signing in...":"Sign in with Apple"}</button>
                  <button class="yarp-auth-btn yarp-auth-google" id="btnSignInGoogle" ${$||!m?"disabled":""}>${$?"Signing in...":"Sign in with Google"}</button>
                  <button class="y-btn" id="btnGoFreeFromGate">Play Free Play without signing in</button>
                </div>
                <div class="yarp-gate-foot">Free Play never requires an account. We never sell your data.</div>
              </div>
            </div>
          `:T&&m?`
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
          `:e.solved&&E?`
            <div class="yarp-victory-overlay">
              <div class="yarp-victory-box ${W?"perfect":""}">
                <span class="tag" style="color:${W?"#f6c963":"#7dd3fc"};">
                  ${W?"★ Optimal Solution!":`Solved (+${p-r} over optimal)`}
                </span>
                <div class="yarp-score-big">${q.toLocaleString()} pts</div>
                <div class="yarp-victory-meta">
                  <span>Moves ${p}/${r}</span>
                  <span>Time ${se(M)}</span>
                  <span>${e.resets===0?"Clean":`${e.resets} reset${e.resets===1?"":"s"}`}</span>
                </div>
                ${C&&e.mode==="daily"?`<div class="yarp-victory-status">${ue(C)}</div>`:""}
                <div class="yarp-victory-actions">
                  ${be?`<button class="y-btn y-btn-cyan" id="btnVictoryNextDaily">Play ${x[be].label} →</button>`:e.mode==="free"?'<button class="y-btn y-btn-cyan" id="btnVictoryNextFree">New Board →</button>':""}
                  <button class="y-dark-btn" id="btnVictoryCopy">Copy Result</button>
                  ${e.mode==="free"&&!W?'<button class="y-dark-btn" id="btnVictoryRetry">↺ Retry Same Board</button>':""}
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
              ${["easy","medium","hard"].map(v=>{const w=!!(e.signedInUser||!m&&e.mode==="daily"),H=e.mode==="daily"&&w?i[v]:null,ye=x[v].label,j=H?`✓ ${H.moves}/${H.optimal}`:`${x[v].minOptimal}–${x[v].maxOptimal} moves`;return`
                    <button class="yarp-tier-btn ${e.tier===v?"active":""} ${H?"done":""}" data-tier="${v}">
                      <span class="yarp-tier-name">${ye}</span>
                      <span class="yarp-tier-sub">${j}</span>
                    </button>
                  `}).join("")}
            </div>

            <div class="yarp-daily-foot">
              ${e.mode==="daily"?`<span>Sweep: <strong>${e.signedInUser||!m?Object.values(i).filter(Boolean).length:0}/3</strong></span>
                     <span class="mono">Next in <strong id="yarpCountdown">${xe(Ue())}</strong></span>`:`<span class="mono">Seed: <strong>${e.board.seed}</strong></span>
                     <span>No sign-in required</span>`}
            </div>

            ${e.mode==="daily"?`<div class="yarp-yesterday-link">
                     <span style="font-size:0.78rem;color:var(--muted);">Curious how yesterday's solved?</span>
                     <button class="y-btn" id="btnOpenYesterday" style="padding:5px 10px;font-size:0.78rem;">Yesterday's Optimal</button>
                   </div>`:""}
          </div>

          ${e.solved?`
            <div class="yarp-card yarp-result-card ${W?"perfect":""}">
              <span class="tag" style="color:${W?"#f6c963":"#7dd3fc"};">
                ${W?"★ Optimal Solution!":`Solved (+${p-r} over optimal)`}
              </span>
              <div class="yarp-score-big">${q.toLocaleString()} pts</div>
              <div class="yarp-result-meta">
                <span>Moves: ${p}/${r}</span>
                <span>Time: ${se(M)}</span>
                <span>${e.resets===0?"Clean (0 resets)":`${e.resets} reset${e.resets===1?"":"s"}`}</span>
              </div>
              ${C&&e.mode==="daily"?`<div style="font-size:0.76rem;color:#93c5fd;margin:-4px 0 10px;">${C}</div>`:""}
              <div class="yarp-result-actions">
                <button class="y-btn y-btn-cyan" id="btnCopyShare">Copy Result</button>
                ${be?`<button class="y-dark-btn" id="btnNextDaily">Play ${x[be].label} →</button>`:e.mode==="free"?`${W?"":'<button class="y-dark-btn" id="btnRetryFree">↺ Retry Same Board</button>'}
                         <button class="y-dark-btn" id="btnNextFree">New Board →</button>`:""}
              </div>
            </div>
          `:""}

          ${e.mode==="daily"?`
          <div class="yarp-card">
            <div class="yarp-card-head">
              <h3>Daily #${l} · ${x[e.tier].label}</h3>
              <span class="tag">${f?`Global · ${kt()}`:"Offline"}</span>
            </div>
            <div class="yarp-lb-list">
              ${N?'<p style="margin:4px 0;font-size:0.84rem;color:var(--muted);">Loading standings...</p>':f?K.length===0?`<p style="margin:4px 0;font-size:0.84rem;color:var(--muted);">No finishes on today's ${x[e.tier].label} board yet—be the first!</p>`:K.map(v=>`
                          <div class="yarp-lb-row ${v.isCurrentUser?"me":""}">
                            <div class="yarp-lb-rank ${v.rank<=3?`r${v.rank}`:""}">${v.rank}</div>
                            <div class="yarp-lb-player">
                              ${v.avatar?`<img class="yarp-lb-avatar" src="${v.avatar}" alt="" width="24" height="24" referrerpolicy="no-referrer" />`:""}
                              <div>
                                <div class="yarp-lb-name-line">
                                  <span>${ue(v.displayName)}</span>
                                  ${v.isCreator?'<span class="yarp-creator-pill">Creator</span>':""}
                                </div>
                                <div class="yarp-lb-detail">${v.detail}</div>
                              </div>
                            </div>
                            <div class="yarp-lb-score">${v.score.toLocaleString()}</div>
                          </div>
                        `).join(""):'<p style="margin:4px 0;font-size:0.82rem;color:var(--muted);">Leaderboard activates once <code>puzzleLeaderboards</code> rules &amp; <code>functions:puzzles</code> are deployed.</p>'}
            </div>
          </div>`:`
          <div class="yarp-card ttl-free-hook">
            <div class="yarp-card-head" style="margin-bottom:2px;">
              <h3>Free Play (Unranked)</h3>
              <span class="tag">Seed ${e.board.seed}</span>
            </div>
            <p>Practice unlimited boards at your own pace. Ready to post a verified score on today's global board? <strong>Daily #${l}</strong> has 3 fresh tiers (${Ie}/3 done).</p>
            <div class="ttl-free-hook-actions">
              <button class="y-btn y-btn-primary" data-mode="daily">Play Daily #${l} →</button>
              <button class="y-btn" id="btnShareLink">Copy Challenge Link</button>
            </div>
          </div>`}

          <div class="yarp-card">
            <div class="yarp-card-head">
              <h3>Your Daily Stats</h3>
              <button class="y-btn" id="btnOpenCabinet" style="padding:4px 9px;font-size:0.74rem;">
                Badges ${ne.filter(v=>!!e.getStudioState().earnedIds[v.id]).length}/${ne.length}
              </button>
            </div>
            <div class="yarp-stats-grid">
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${c.currentStreak}</div><div class="yarp-stat-lbl">Streak</div></div>
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${c.totalSolved}</div><div class="yarp-stat-lbl">Solved</div></div>
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${c.perfectSolves}</div><div class="yarp-stat-lbl">Optimal</div></div>
              <div class="yarp-stat-cell"><div class="yarp-stat-num">${c.tripleSweeps}</div><div class="yarp-stat-lbl">Sweeps</div></div>
            </div>
            <div class="yarp-token-strip" id="tokenStrip" title="Click to view all achievements">
              ${ne.slice(0,6).map(v=>{const w=!!e.getStudioState().earnedIds[v.id];return`<span class="yarp-mini-token" title="${v.name}: ${w?v.flavor:v.criteria}">${Pe(v,w,38)}</span>`}).join("")}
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
      ${dt({gameId:"yarp",open:X,step:Q})}
      ${je()}
    `,Qe()}function Qe(){a.querySelectorAll("[data-puck]").forEach(r=>{const p=Number(r.dataset.puck);r.addEventListener("pointerdown",M=>{M.stopPropagation(),!(e.solved||e.isBoardBlocked())&&(me=p,Ee=M.clientX,Me=M.clientY,e.selectPuck(p)&&(B.play("select"),o()))})}),a.querySelectorAll("[data-pick]").forEach(r=>{r.addEventListener("click",()=>{e.selectPuck(Number(r.dataset.pick))&&(B.play("select"),o())})}),a.querySelectorAll("[data-dest]").forEach(r=>{r.addEventListener("click",()=>{le(e.selectedPuck,Number(r.dataset.dest))})}),a.querySelector("#btnUndo")?.addEventListener("click",()=>{e.undo()&&(B.play("undo"),o())}),a.querySelector("#btnReset")?.addEventListener("click",()=>{const r=e.moveLog.length,p=e.elapsedSec;e.resetSameBoard()&&(L("game_restarted",{game_id:"yarp",mode:e.mode,tier:e.tier,moves_before_reset:r,elapsed_sec:p}),B.play("undo"),o())}),a.querySelector("#btnGameSwitcher")?.addEventListener("click",r=>{r.stopPropagation(),z=!z,o()}),a.querySelectorAll(".ttl-switcher-menu a").forEach(r=>{r.addEventListener("click",()=>{L("game_switched",{from_game:"yarp",to_game:r.getAttribute("href")||"unknown",source:"switcher"})})}),a.querySelector("#btnMute")?.addEventListener("click",()=>{B.toggleMute(),o()}),a.querySelector("#btnStartDaily")?.addEventListener("click",()=>{Be()}),a.querySelector("#btnQuickSignIn")?.addEventListener("click",()=>{_=null,e.openDailyTier(),o()}),a.querySelector("#btnSignInApple")?.addEventListener("click",async()=>{L("dotd_cta_tapped",{game_id:"yarp",provider:"apple"}),$=!0,_=null,o();try{await vt(),L("sign_in_completed",{game_id:"yarp",provider:"apple"})}catch(r){const p=r instanceof Error?r.message:"Apple sign-in failed.";L("sign_in_failed",{game_id:"yarp",provider:"apple",error_code:p}),_=p}finally{$=!1,o()}}),a.querySelector("#btnSignInGoogle")?.addEventListener("click",async()=>{L("dotd_cta_tapped",{game_id:"yarp",provider:"google"}),$=!0,_=null,o();try{await mt(),L("sign_in_completed",{game_id:"yarp",provider:"google"})}catch(r){const p=r instanceof Error?r.message:"Google sign-in failed.";L("sign_in_failed",{game_id:"yarp",provider:"google",error_code:p}),_=p}finally{$=!1,o()}}),a.querySelector("#btnOpenProfile")?.addEventListener("click",()=>{ve()}),a.querySelector("#btnCloseProfile")?.addEventListener("click",()=>{g=!1,o()}),a.querySelector("#btnCancelProfile")?.addEventListener("click",()=>{g=!1,o()}),a.querySelector("#profileBackdrop")?.addEventListener("click",r=>{r.target.id==="profileBackdrop"&&(g=!1,o())}),a.querySelector("#inputProfileName")?.addEventListener("input",r=>{O=r.target.value,R=null;const p=a.querySelector(".yarp-profile-preview-name");p&&(p.textContent=O.trim()||S?.name||"")}),a.querySelector("#btnRandomHandle")?.addEventListener("click",()=>{O=ft(),R=null,o()}),a.querySelectorAll("[data-avatar-style]").forEach(r=>{r.addEventListener("click",()=>{U=r.dataset.avatarStyle,o()})}),a.querySelector("#btnSaveProfile")?.addEventListener("click",async()=>{if(!S||F)return;const r=$t(O);if(!r.ok){R=r.error,o();return}F=!0,R=null,o();try{const p=I[U]||await Ke(S.uid,U),M=S.name,q=S.photoUrl,b=await wt(S,{name:r.value,photoUrl:p});L("profile_updated",{game_id:"yarp",changed_name:b.name!==M,changed_avatar:b.photoUrl!==q}),S=b,e.setSignedInUser({uid:b.uid,email:b.email,name:b.name,photoUrl:b.photoUrl,nameIsGenerated:b.nameIsGenerated,photoIsGenerated:b.photoIsGenerated,provider:b.provider}),g=!1,o()}catch(p){R=p instanceof Error?p.message:"Unable to save profile."}finally{F=!1,o()}}),a.querySelector("#btnSignOut")?.addEventListener("click",async()=>{await Oe()}),a.querySelector("#btnGoFreeFromGate")?.addEventListener("click",()=>{e.setMode("free"),o()}),a.querySelector("#btnOpenTutorial")?.addEventListener("click",()=>{Q=0,X=!0,L("tutorial_opened",{game_id:"yarp",step_reached:1}),o()}),a.querySelector("#btnCloseTutorial")?.addEventListener("click",()=>{X=!1,o()}),a.querySelector("#btnTutDone")?.addEventListener("click",()=>{X=!1,L("tutorial_completed",{game_id:"yarp",step_reached:3}),o()}),a.querySelector("#btnTutPrev")?.addEventListener("click",()=>{Q=Math.max(0,Q-1),o()}),a.querySelector("#btnTutNext")?.addEventListener("click",()=>{Q=Math.min(2,Q+1),o()}),a.querySelectorAll("[data-tut-step]").forEach(r=>{r.addEventListener("click",()=>{Q=Number(r.dataset.tutStep),o()})}),a.querySelector("#tutorialBackdrop")?.addEventListener("click",r=>{r.target.id==="tutorialBackdrop"&&(X=!1,o())}),a.querySelectorAll("[data-mode]").forEach(r=>{r.addEventListener("click",()=>{const p=e.mode;r.dataset.mode==="daily"?e.setMode("daily")&&(L("mode_changed",{game_id:"yarp",from_mode:p,to_mode:"daily",tier:e.tier}),e.isDailyGated()&&!ie&&(ie=!0,L("dotd_cta_shown",{game_id:"yarp",tier:e.tier})),C=null,E=!1,window.history.replaceState({},"","/yarp/"),o(),G(!0)):e.setMode("free")&&(L("mode_changed",{game_id:"yarp",from_mode:p,to_mode:"free",tier:e.tier}),E=!1,o())})}),a.querySelectorAll("[data-tier]").forEach(r=>{r.addEventListener("click",()=>{const p=e.tier,M=r.dataset.tier;e.setTier(M)&&(L("tier_changed",{game_id:"yarp",mode:e.mode,from_tier:p,to_tier:M}),C=null,E=!1,o(),G(!0))})});const i=()=>{const r=e.solved,p=e.moveLog.length;E=!1,e.dealNewFreeBoard(),L("game_new_free_deal",{game_id:"yarp",tier:e.tier,prev_solved:r,prev_moves:p}),o()};a.querySelector("#btnNewFree")?.addEventListener("click",i),a.querySelector("#btnNextFree")?.addEventListener("click",i),a.querySelector("#btnVictoryNextFree")?.addEventListener("click",i),a.querySelector("#btnShareLink")?.addEventListener("click",r=>{const p=`${window.location.origin}/yarp/?seed=${encodeURIComponent(e.board.seed)}&tier=${e.tier}`;navigator.clipboard?.writeText(p),r.currentTarget.textContent="✓ Link Copied"});const c=r=>{const p=e.getDayCompletions(),M=e.lockedCompletion?e.lockedCompletion.moves:e.moveLog.length,q=e.lockedCompletion?e.lockedCompletion.elapsedSec:e.freeSolvedSec,b=e.lockedCompletion?e.lockedCompletion.score:e.freeSolvedScore??0,T=Ct({isDaily:e.mode==="daily",puzzleNumber:l,board:e.board,moves:M,elapsedSec:q,score:b,dayCompletions:p});navigator.clipboard?.writeText(T),L("share_game",{game_id:"yarp",mode:e.mode,tier:e.tier,score:b}),r.currentTarget.textContent="✓ Copied!"};a.querySelector("#btnCopyShare")?.addEventListener("click",c),a.querySelector("#btnVictoryCopy")?.addEventListener("click",c);const y=()=>{E=!1,C=null,e.openDailyTier(),o(),G(!0)};a.querySelector("#btnNextDaily")?.addEventListener("click",y),a.querySelector("#btnVictoryNextDaily")?.addEventListener("click",y);const P=()=>{e.resetSameBoard()&&(E=!1,B.play("undo"),o())};a.querySelector("#btnRetryFree")?.addEventListener("click",P),a.querySelector("#btnVictoryRetry")?.addEventListener("click",P),a.querySelector("#btnDismissVictory")?.addEventListener("click",()=>{E=!1,o()}),a.querySelector("#btnOpenYesterday")?.addEventListener("click",()=>{oe=!0,De(e.tier),L("yesterday_solution_opened",{game_id:"yarp",tier:e.tier}),o()}),a.querySelector("#btnCloseYesterday")?.addEventListener("click",()=>{ee(),oe=!1,o()}),a.querySelector("#yesterdayBackdrop")?.addEventListener("click",r=>{r.target.id==="yesterdayBackdrop"&&(ee(),oe=!1,o())}),a.querySelectorAll("[data-ytier]").forEach(r=>{r.addEventListener("click",()=>{De(r.dataset.ytier),o()})}),a.querySelector("#btnYPrev")?.addEventListener("click",()=>{ee(),A>0&&(A-=1,B.play("undo"),o())}),a.querySelector("#btnYNext")?.addEventListener("click",()=>{ee(),D&&A<D.optimalMoves.length&&(A+=1,B.play("bump"),o())}),a.querySelector("#btnYPlay")?.addEventListener("click",Je),a.querySelector("#btnOpenCabinet")?.addEventListener("click",()=>{J=!0,o()}),a.querySelector("#tokenStrip")?.addEventListener("click",()=>{J=!0,o()}),a.querySelector("#btnCloseCabinet")?.addEventListener("click",()=>{J=!1,o()}),a.querySelector("#cabinetBackdrop")?.addEventListener("click",r=>{r.target.id==="cabinetBackdrop"&&(J=!1,o())})}window.addEventListener("click",i=>{z&&!i.target?.closest(".ttl-switcher-wrap")&&(z=!1,o())}),window.addEventListener("pointerup",i=>{if(me===null)return;const c=i.clientX-Ee,y=i.clientY-Me,P=me;if(me=null,Math.hypot(c,y)<20)return;const r=Math.abs(c)>Math.abs(y)?c>0?1:3:y>0?2:0;le(P,r)}),window.addEventListener("keydown",i=>{if(i.target?.tagName==="INPUT"){i.key==="Escape"&&g&&(g=!1,o());return}if(z){i.key==="Escape"&&(z=!1,o());return}if(X){i.key==="Escape"&&(X=!1,o());return}if(g){i.key==="Escape"&&(g=!1,o());return}if(J){i.key==="Escape"&&(J=!1,o());return}if(oe){i.key==="Escape"&&(ee(),oe=!1,o());return}if(e.dailyPendingStart&&!e.isDailyGated()&&m){(i.key==="Enter"||i.key===" ")&&(i.preventDefault(),Be());return}if(e.isBoardBlocked())return;if(["1","2","3","4"].includes(i.key)){e.selectPuck(Number(i.key)-1)&&(B.play("select"),o());return}const c=i.key.toLowerCase();i.key==="ArrowUp"||c==="w"?(i.preventDefault(),le(e.selectedPuck,0)):i.key==="ArrowRight"||c==="d"?(i.preventDefault(),le(e.selectedPuck,1)):i.key==="ArrowDown"||c==="s"?(i.preventDefault(),le(e.selectedPuck,2)):i.key==="ArrowLeft"||c==="a"?(i.preventDefault(),le(e.selectedPuck,3)):c==="z"?e.undo()&&(B.play("undo"),o()):c==="r"&&e.resetSameBoard()&&(B.play("undo"),o())}),window.setInterval(()=>{const i=e.tickElapsed(),c=document.getElementById("yarpClock");c&&!e.solved&&!e.isBoardBlocked()&&(c.textContent=se(i));const y=document.getElementById("yarpCountdown");y&&(y.textContent=xe(Ue()))},500),it({mountedDateKey:s,isMidAttempt:()=>!e.solved&&!e.isBoardBlocked()&&e.moveLog.length>0}),o()}const Ge=document.getElementById("yarp-root");Ge&&Bt(Ge);
