import{h as Re,m as rt,g as Ge,a as _e,D as ot,S as dt,J as ct,s as pt,p as D,f as ue,b as Ae,c as De,w as ht,e as ut,q as yt,C as ft,i as bt,j as vt,l as gt,v as mt,y as _,k as Ie,n as St,o as wt,u as kt,x as $t,d as Ct,A as Le,G as Ne,F as qe,H as xt,I as Et}from"./rng.DftYbMxk.js";const te={easy:{tier:"easy",label:"Easy",shortLabel:"5×5",size:5,waypoints:6,walls:5,parSec:45,baseScore:6e3,cleanBonus:3e3,speedBonus:1500,desc:"5×5 grid · 6 waypoints"},medium:{tier:"medium",label:"Medium",shortLabel:"6×6",size:6,waypoints:8,walls:9,parSec:75,baseScore:1e4,cleanBonus:4500,speedBonus:2e3,desc:"6×6 grid · 8 waypoints"},hard:{tier:"hard",label:"Hard",shortLabel:"7×7",size:7,waypoints:10,walls:14,parSec:120,baseScore:15e3,cleanBonus:6e3,speedBonus:2500,desc:"7×7 grid · 10 waypoints"}};function Fe(a){return Re(`yapp-daily-v1:${a}`)}function j(a,e){return a<e?`${a}-${e}`:`${e}-${a}`}function fe(a){const e=new Set;for(const[s,i]of a)e.add(j(s,i));return e}function je(a,e,s){const i=Math.floor(a/s),r=a%s,p=Math.floor(e/s),h=e%s;return Math.abs(i-p)+Math.abs(r-h)===1}function Ce(a,e){const s=Math.floor(a/e),i=a%e,r=[];return s>0&&r.push((s-1)*e+i),s<e-1&&r.push((s+1)*e+i),i>0&&r.push(s*e+(i-1)),i<e-1&&r.push(s*e+(i+1)),r}function Mt(a,e){const s=a*a,i=[];for(let h=0;h<a;h++)if(h%2===0)for(let u=0;u<a;u++)i.push(h*a+u);else for(let u=a-1;u>=0;u--)i.push(h*a+u);const r=new Int16Array(s);for(let h=0;h<s;h++)r[i[h]]=h;const p=s*24;for(let h=0;h<p;h++)if(e()<.5){const t=i[0],y=Ce(t,a).filter(E=>E!==i[1]);if(y.length===0)continue;const m=y[Math.floor(e()*y.length)],v=r[m];let f=0,w=v-1;for(;f<w;){const E=i[f];i[f]=i[w],i[w]=E,r[i[f]]=f,r[i[w]]=w,f++,w--}}else{const t=i[s-1],y=Ce(t,a).filter(E=>E!==i[s-2]);if(y.length===0)continue;const m=y[Math.floor(e()*y.length)];let f=r[m]+1,w=s-1;for(;f<w;){const E=i[f];i[f]=i[w],i[w]=E,r[i[f]]=f,r[i[w]]=w,f++,w--}}return e()<.5&&i.reverse(),i}function Ve(a,e,s){if(e<=0||e>=a.length-1)return!1;const i=a[e-1],r=a[e],p=a[e+1],h=Math.floor(r/s)-Math.floor(i/s),u=r%s-i%s,t=Math.floor(p/s)-Math.floor(r/s),y=p%s-r%s;return h!==t||u!==y}function Pt(a,e){let s=0;for(let i=1;i<a.length-1;i++)Ve(a,i,e)&&s++;return s}function We(a,e,s){const i=te[e],r=i.size,p=r*r,h=rt(Re(`yapp:${e}:${a}:${s}`)),u=Mt(r,h),t=new Int16Array(p);for(let b=0;b<p;b++)t[u[b]]=b;const y=i.waypoints,m=new Set([0,p-1]),v=[0];for(let b=1;b<y-1;b++){const S=Math.round(b*(p-1)/(y-1));let M=S,B=-1e9;const I=r>=7?2:1;for(let U=-I;U<=I;U++){const A=S+U;if(A<=1||A>=p-2||m.has(A)||m.has(A-1)||m.has(A+1))continue;const R=Ve(u,A,r)?2.4:0,z=Math.abs(U)*.65,g=R-z+h()*.3;g>B&&(B=g,M=A)}m.add(M),v.push(M)}v.push(p-1),v.sort((b,S)=>b-S);const f=v.map((b,S)=>({num:S+1,cell:u[b]})),w=new Set;for(let b=0;b<p-1;b++)w.add(j(u[b],u[b+1]));const E=[];for(let b=0;b<r;b++)for(let S=0;S<r;S++){const M=b*r+S;if(S+1<r){const B=M+1;if(!w.has(j(M,B))){const I=Math.abs(t[M]-t[B]);E.push({a:M,b:B,score:I+h()*3.5})}}if(b+1<r){const B=M+r;if(!w.has(j(M,B))){const I=Math.abs(t[M]-t[B]);E.push({a:M,b:B,score:I+h()*3.5})}}}E.sort((b,S)=>S.score-b.score);const N=new Uint8Array(p),P=[];for(const b of E){if(P.length>=i.walls)break;N[b.a]>=2||N[b.b]>=2||(P.push([b.a,b.b]),N[b.a]++,N[b.b]++)}if(P.length<i.walls){const b=fe(P);for(const S of E){if(P.length>=i.walls)break;b.has(j(S.a,S.b))||(P.push([S.a,S.b]),b.add(j(S.a,S.b)))}}const C=Pt(u,r),x=Math.floor(u[0]/r),V=u[0]%r,T=x>0&&x<r-1&&V>0&&V<r-1?2.5:0,Q=C+T+P.length*.4;return{board:{seed:a,tier:e,size:r,totalCells:p,waypoints:f,walls:P,solution:u},quality:Q}}function Ye(a,e){let s=We(a,e,0);for(let i=1;i<4;i++){const r=We(a,e,i);r.quality>s.quality&&(s=r)}return s.board}function Ue(a,e){if(!Array.isArray(e)||e.length===0)return{valid:!1,solved:!1,reason:"Empty path"};if(e.length!==a.totalCells)return{valid:!1,solved:!1,reason:"Path does not cover every cell"};const s=fe(a.walls),i=new Map;for(const u of a.waypoints)i.set(u.cell,u.num);const r=new Uint8Array(a.totalCells);let p=1;for(let u=0;u<e.length;u++){const t=e[u];if(!Number.isInteger(t)||t<0||t>=a.totalCells)return{valid:!1,solved:!1,reason:`Invalid cell index at step ${u}`};if(r[t])return{valid:!1,solved:!1,reason:`Revisited cell ${t}`};if(r[t]=1,u>0){const m=e[u-1];if(!je(m,t,a.size))return{valid:!1,solved:!1,reason:`Non-adjacent step ${m} -> ${t}`};if(s.has(j(m,t)))return{valid:!1,solved:!1,reason:`Wall crossed between ${m} and ${t}`}}const y=i.get(t);if(y!==void 0){if(y!==p)return{valid:!1,solved:!1,reason:`Visited waypoint ${y} out of order (expected ${p})`};p++}}if(e[0]!==a.waypoints[0].cell)return{valid:!1,solved:!1,reason:"Path must start on waypoint 1"};const h=a.waypoints[a.waypoints.length-1];return e[e.length-1]!==h.cell?{valid:!1,solved:!1,reason:`Path must end on waypoint ${h.num}`}:p!==a.waypoints.length+1?{valid:!1,solved:!1,reason:"Missing waypoints"}:{valid:!0,solved:!0}}function Je(a,e){const s=new Map;for(const r of a.waypoints)s.set(r.cell,r.num);let i=0;for(const r of e){const p=s.get(r);p!==void 0&&p===i+1&&(i=p)}return i+1}function Bt(a,e){if(e.length===0||e.length>=a.totalCells)return[];const s=e[e.length-1],i=a.waypoints[a.waypoints.length-1].cell;if(s===i)return[];const r=fe(a.walls),p=new Set(e),h=new Map;for(const v of a.waypoints)h.set(v.cell,v.num);const u=Je(a,e),t=a.waypoints.length,y=Ce(s,a.size).sort((v,f)=>v-f),m=[];for(const v of y){if(p.has(v)||r.has(j(s,v)))continue;const f=h.get(v);f!==void 0&&(f!==u||f===t&&e.length+1<a.totalCells)||m.push(v)}return m}function ze(a){const e=te[a.tier],s=Math.max(1,Math.floor(a.elapsedSec)),i=Math.max(0,Math.floor(a.backtracks)),r=Math.max(0,Math.floor(a.resets)),p=i===0&&r===0,h=i*180+r*450,u=Math.max(0,e.cleanBonus-h),t=Math.max(8,Math.floor(e.parSec*.45)),y=Math.max(0,s-t),m=e.speedBonus/(e.parSec*2.2),v=Math.max(0,Math.round(e.speedBonus-y*m));return{total:e.baseScore+u+v,base:e.baseScore,cleanBonus:u,speedBonus:v,flawless:p}}function Tt(a){const e=te[a.tier],s=a.backtracks===0&&a.resets===0?" · Flawless ★":"";return[a.mode==="daily"?`Y.A.P.P. Daily #${a.puzzleNumber} (${e.label} ${e.shortLabel})`:`Y.A.P.P. Free Play (${e.label} ${e.shortLabel} · #${a.seed})`,`⚡ ${a.elapsedText}${s} · ${a.score.toLocaleString()} pts`,"🟦🟧🟨 Continuous Path Cleared","yetanother.games/yapp"].join(`
`)}const He="yapp_free_session_v1",we="ttl_signed_in_hint_v1",ke="yapp_daily_started_v1",ye="yapp_daily_wip_v1",Ke="yapp_active_daily_tier_v1";class At{constructor(e={}){this.signedInUser=null,this.authResolved=!1,this.path=[],this.backtracks=0,this.resets=0,this.startedAtMs=0,this.elapsedSec=0,this.solved=!1,this.dailyPendingStart=!1,this.lockedCompletion=null,this.earlyFinishNotice=!1,this.now=e.now??(()=>Date.now()),this.dateKey=e.dateKey??Ge(new Date(this.now())),this.puzzleNumber=_e(this.dateKey),this.storage=e&&"storage"in e?e.storage??null:typeof localStorage<"u"?localStorage:null,this.session=e&&"session"in e?e.session??null:typeof sessionStorage<"u"?sessionStorage:null,this.dailyStore=new ot("yapp",{storage:this.storage,now:this.now}),this.studioStore=new dt({storage:this.storage,now:this.now});const s=Math.floor(this.now()%899999)+1e5;this.freeSeeds={easy:s+13,medium:s+29,hard:s+47},this.tier=e.initialTier??this.pickInitialDailyTier();const i=this.readSignInHint(),r=this.loadFreeSession();e.urlSeed&&Number.isFinite(e.urlSeed)&&e.urlSeed>0?(this.mode="free",this.freeSeeds[this.tier]=Math.floor(e.urlSeed)):e.initialMode?this.mode=e.initialMode:i?this.mode="daily":r?(this.mode="free",this.tier=r.tier,this.freeSeeds[r.tier]=r.seed):this.mode="daily",this.board=this.buildActiveBoard(),this.wallSet=fe(this.board.walls),this.wpByCell=this.buildWaypointMap(this.board),this.loadBoardState(!1),this.mode==="free"&&!e.urlSeed&&r&&r.tier===this.tier&&r.seed===this.board.seed&&this.restoreFreeSnapshot(r)}buildWaypointMap(e){const s=new Map;for(const i of e.waypoints)s.set(i.cell,i.num);return s}readSignInHint(){if(!this.storage)return!1;try{return this.storage.getItem(we)==="1"}catch{return!1}}writeSignInHint(e){if(this.storage)try{e?this.storage.setItem(we,"1"):this.storage.removeItem(we)}catch{}}dailyStartKey(e=this.tier){return`${this.dateKey}:${e}`}readDailyStartMs(e=this.tier){if(!this.storage)return null;try{const s=this.storage.getItem(ke);if(!s)return null;const r=JSON.parse(s)[this.dailyStartKey(e)];return typeof r=="number"&&Number.isFinite(r)?r:null}catch{return null}}writeDailyStartMs(e,s=this.tier){if(this.storage)try{const i=this.storage.getItem(ke),r=i?JSON.parse(i):{};r[this.dailyStartKey(s)]=e,this.storage.setItem(ke,JSON.stringify(r))}catch{}}readActiveDailyTier(){if(!this.session)return null;try{const e=this.session.getItem(Ke);if(!e)return null;const s=JSON.parse(e);if(s.dateKey===this.dateKey&&(s.tier==="easy"||s.tier==="medium"||s.tier==="hard"))return s.tier}catch{}return null}saveActiveDailyTier(e){if(this.session)try{this.session.setItem(Ke,JSON.stringify({dateKey:this.dateKey,tier:e}))}catch{}}pickInitialDailyTier(){const e=this.dailyStore.getDayCompletions(this.dateKey),s=this.readActiveDailyTier();if(s&&!e[s])return s;for(const i of["easy","medium","hard"])if(!e[i]&&this.readDailyStartMs(i)!==null)return i;return e.easy?e.medium?"hard":"medium":"easy"}readDailyWip(e=this.tier){if(!this.storage)return null;try{const s=this.storage.getItem(ye);if(!s)return null;const r=JSON.parse(s)[this.dailyStartKey(e)];if(r&&Array.isArray(r.path))return{path:r.path.filter(p=>Number.isInteger(p)),backtracks:typeof r.backtracks=="number"?r.backtracks:0,resets:typeof r.resets=="number"?r.resets:0}}catch{}return null}saveDailyWip(e=this.tier){if(!(!this.storage||this.mode!=="daily"||this.solved||this.dailyPendingStart))try{const s=this.storage.getItem(ye),i=s?JSON.parse(s):{};i[this.dailyStartKey(e)]={path:this.path.slice(),backtracks:this.backtracks,resets:this.resets},this.storage.setItem(ye,JSON.stringify(i))}catch{}}clearDailyWip(e=this.tier){if(this.storage)try{const s=this.storage.getItem(ye);if(!s)return;const i=JSON.parse(s);delete i[this.dailyStartKey(e)],this.storage.setItem(ye,JSON.stringify(i))}catch{}}persistActiveProgress(){this.mode==="daily"?this.saveDailyWip(this.tier):this.saveFreeSession()}loadFreeSession(){if(!this.session)return null;try{const e=this.session.getItem(He);if(!e)return null;const s=JSON.parse(e);return(s.tier==="easy"||s.tier==="medium"||s.tier==="hard")&&typeof s.seed=="number"&&Array.isArray(s.path)?{tier:s.tier,seed:s.seed,path:s.path.filter(i=>Number.isInteger(i)),backtracks:s.backtracks??0,resets:s.resets??0,elapsedSec:s.elapsedSec??0,solved:!!s.solved}:null}catch{return null}}saveFreeSession(){if(!(!this.session||this.mode!=="free"))try{const e={tier:this.tier,seed:this.board.seed,path:this.path.slice(),backtracks:this.backtracks,resets:this.resets,elapsedSec:this.elapsedSec,solved:this.solved};this.session.setItem(He,JSON.stringify(e))}catch{}}restoreFreeSnapshot(e){e.path.length>0&&e.path[0]===this.board.waypoints[0].cell&&(this.path=e.path.slice()),this.backtracks=e.backtracks,this.resets=e.resets,this.elapsedSec=e.elapsedSec,this.startedAtMs=this.now()-e.elapsedSec*1e3,this.solved=e.solved&&Ue(this.board,this.path).solved}buildActiveBoard(){const e=this.mode==="daily"?Fe(this.dateKey):this.freeSeeds[this.tier];return Ye(e,this.tier)}loadBoardState(e=!1){this.board=this.buildActiveBoard(),this.wallSet=fe(this.board.walls),this.wpByCell=this.buildWaypointMap(this.board),this.earlyFinishNotice=!1;const s=this.mode==="daily"?this.dailyStore.getCompletion(this.dateKey,this.tier):null;if(s&&(this.signedInUser||!this.authResolved)){this.lockedCompletion=s,this.solved=!0,this.dailyPendingStart=!1,this.backtracks=s.moves,this.resets=s.resets,this.elapsedSec=s.elapsedSec,this.path=Array.isArray(s.finalPath)&&s.finalPath.length===this.board.totalCells?s.finalPath.slice():this.board.solution.slice();return}if(this.lockedCompletion=null,this.path=[this.board.waypoints[0].cell],this.backtracks=0,this.resets=0,this.solved=!1,this.mode==="daily"){const i=this.readDailyStartMs(this.tier),r=!!(this.signedInUser||!this.authResolved&&this.readSignInHint());if(i!==null&&r){this.dailyPendingStart=!1,this.startedAtMs=i,this.elapsedSec=Math.max(0,Math.floor((this.now()-i)/1e3));const p=this.readDailyWip(this.tier);p&&p.path.length>0&&p.path[0]===this.board.waypoints[0].cell&&(this.path=p.path.slice(),this.backtracks=p.backtracks,this.resets=p.resets)}else this.dailyPendingStart=!0,this.startedAtMs=0,this.elapsedSec=0}else{if(this.dailyPendingStart=!1,this.startedAtMs=0,this.elapsedSec=0,e){const i=this.loadFreeSession();i&&i.tier===this.tier&&i.seed===this.board.seed&&this.restoreFreeSnapshot(i)}this.saveFreeSession()}}isDailyGated(){return this.mode==="daily"&&!this.signedInUser}isBoardBlocked(){return this.isDailyGated()||this.mode==="daily"&&this.dailyPendingStart}startDailyAttempt(){if(this.mode!=="daily"||!this.signedInUser||!this.dailyPendingStart||this.solved)return!1;const e=this.readDailyStartMs(this.tier),s=e??this.now();return e===null&&this.writeDailyStartMs(s,this.tier),this.dailyPendingStart=!1,this.startedAtMs=s,this.elapsedSec=Math.max(0,Math.floor((this.now()-s)/1e3)),this.saveActiveDailyTier(this.tier),this.saveDailyWip(this.tier),!0}setSignedInUser(e){const s=this.signedInUser?.uid??null,i=e?.uid??null;this.authResolved=!0,this.signedInUser=e,this.writeSignInHint(!!e),s!==i&&this.mode==="daily"&&this.loadBoardState(!1)}hydrateCloudCompletions(e){let s=!1;for(const i of["easy","medium","hard"]){const r=e[i];r&&(this.dailyStore.getCompletion(this.dateKey,i)||(this.dailyStore.saveCompletion(r),this.mode==="daily"&&this.tier===i&&(s=!0)))}s&&this.loadBoardState(!1)}setMode(e){return e===this.mode?!1:(this.mode=e,this.loadBoardState(e==="free"),!0)}openDailyTier(e){this.mode="daily",e&&(this.tier=e),this.saveActiveDailyTier(this.tier),this.loadBoardState(!1)}setTier(e){return e===this.tier?!1:(this.tier=e,this.mode==="daily"&&this.saveActiveDailyTier(e),this.loadBoardState(this.mode==="free"),!0)}newFreePuzzle(){this.mode="free",this.freeSeeds[this.tier]=(this.freeSeeds[this.tier]*1664525+1013904223>>>0)%899999+1e5,this.loadBoardState(!1)}clearPath(){return this.isBoardBlocked()||this.mode==="daily"&&this.lockedCompletion||this.path.length<=1&&!this.solved?!1:(this.solved?(this.resets=0,this.backtracks=0,this.startedAtMs=0,this.elapsedSec=0,this.solved=!1):this.resets+=1,this.path=[this.board.waypoints[0].cell],this.earlyFinishNotice=!1,this.persistActiveProgress(),!0)}undoStep(){return this.solved||this.isBoardBlocked()||this.path.length<=1?!1:(this.path.pop(),this.backtracks+=1,this.earlyFinishNotice=!1,this.persistActiveProgress(),!0)}tickElapsed(){return!this.solved&&!this.isBoardBlocked()&&this.startedAtMs>0&&(this.elapsedSec=Math.max(0,Math.floor((this.now()-this.startedAtMs)/1e3))),this.elapsedSec}getNextExpectedWaypoint(){return Je(this.board,this.path)}getLegalNextCells(){return this.solved||this.isBoardBlocked()?[]:Bt(this.board,this.path)}getYesterdaySolution(){const e=ct(this.dateKey),s=Ye(Fe(e),this.tier);return{dateKey:e,board:s}}stepTo(e,s){const i={changed:!1,action:"noop",wonNow:!1,newlyEarned:[]};if(this.solved||this.isBoardBlocked()||e<0||e>=this.board.totalCells)return i;const r=this.path[this.path.length-1];if(e===r)return i;if(this.path.length>=2&&e===this.path[this.path.length-2])return this.path.pop(),this.backtracks+=1,this.earlyFinishNotice=!1,this.persistActiveProgress(),{changed:!0,action:"retract",wonNow:!1,newlyEarned:[]};const p=this.path.indexOf(e);if(p!==-1)return s?.allowTrim?(this.path=this.path.slice(0,p+1),this.backtracks+=1,this.earlyFinishNotice=!1,this.persistActiveProgress(),{changed:!0,action:"trim",wonNow:!1,newlyEarned:[]}):i;if(je(r,e,this.board.size))return this.tryAdvanceSingle(e);if(s?.allowCornerBridge){const h=this.board.size,u=Math.floor(r/h),t=r%h,y=Math.floor(e/h),m=e%h;if(Math.abs(u-y)===1&&Math.abs(t-m)===1){const v=u*h+m,f=y*h+t,w=P=>{if(this.path.includes(P)||this.wallSet.has(j(r,P))||this.wallSet.has(j(P,e)))return!1;const C=this.getNextExpectedWaypoint(),x=this.wpByCell.get(P);if(x!==void 0&&x!==C)return!1;const V=x===C?C+1:C,T=this.wpByCell.get(e);return!(T!==void 0&&T!==V)},E=w(v),N=w(f);if(E!==N){const P=E?v:f,C=this.tryAdvanceSingle(P);return C.changed&&!C.wonNow?this.tryAdvanceSingle(e):C}}}return i}tryAdvanceSingle(e){const s={changed:!1,action:"noop",wonNow:!1,newlyEarned:[]},i=this.path[this.path.length-1];if(this.wallSet.has(j(i,e)))return s;const r=this.board.waypoints[this.board.waypoints.length-1];if(i===r.cell)return s;const p=this.getNextExpectedWaypoint(),h=this.wpByCell.get(e);if(h!==void 0&&h!==p)return{changed:!1,action:"blocked_waypoint",wonNow:!1,newlyEarned:[]};this.mode==="free"&&this.startedAtMs===0&&(this.startedAtMs=this.now()),this.path.push(e);const u=h===r.num;return this.path.length===this.board.totalCells&&u&&Ue(this.board,this.path).solved?(this.earlyFinishNotice=!1,this.finalizeWin(h)):u&&this.path.length<this.board.totalCells?(this.earlyFinishNotice=!0,this.persistActiveProgress(),{changed:!0,action:"early_finish",hitWaypoint:h,wonNow:!1,newlyEarned:[]}):(this.earlyFinishNotice=!1,this.persistActiveProgress(),{changed:!0,action:"advance",hitWaypoint:h,wonNow:!1,newlyEarned:[]})}finalizeWin(e){this.solved=!0,this.tickElapsed();const s=Math.max(1,this.elapsedSec),i=ze({elapsedSec:s,backtracks:this.backtracks,resets:this.resets,tier:this.tier});let r=[];if(this.mode==="daily"&&this.signedInUser&&!this.lockedCompletion){const p={dateKey:this.dateKey,tier:this.tier,moves:this.backtracks,optimal:0,elapsedSec:s,resets:this.resets,score:i.total,completedAt:new Date(this.now()).toISOString(),finalPath:this.path.slice()};this.dailyStore.saveCompletion(p),this.clearDailyWip(this.tier),this.lockedCompletion=p;const h=this.getSweepCount()===3;r=this.studioStore.recordDailyCompletion({gameId:"yapp",dateKey:this.dateKey,tier:this.tier,moves:this.backtracks,optimal:0,elapsedSec:s,resets:this.resets,undos:this.backtracks,isTripleSweep:h}).newlyEarned}return this.saveFreeSession(),{changed:!0,action:"advance",hitWaypoint:e,wonNow:!0,flawless:i.flawless,newlyEarned:r}}getScorePreview(){const e=this.lockedCompletion?.elapsedSec??Math.max(1,this.elapsedSec),s=this.lockedCompletion?.moves??this.backtracks,i=this.lockedCompletion?.resets??this.resets;return ze({elapsedSec:e,backtracks:s,resets:i,tier:this.tier})}getStudioState(){return this.studioStore.getState()}getDayCompletions(){return this.dailyStore.getDayCompletions(this.dateKey)}getSweepCount(){const e=this.dailyStore.getDayCompletions(this.dateKey);return(e.easy?1:0)+(e.medium?1:0)+(e.hard?1:0)}getNextUnfinishedDailyTier(){const e=this.getDayCompletions();for(const s of["easy","medium","hard"])if(!e[s])return s;return null}getSpec(){return te[this.tier]}}const Dt='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>';function xe(a,e){const s=Math.floor(a/e);return{x:a%e*100+50,y:s*100+50}}function It(a,e){return a.length===0?"":a.map((s,i)=>{const{x:r,y:p}=xe(s,e);return`${i===0?"M":"L"} ${r} ${p}`}).join(" ")}function $e(a){const{board:e,path:s,solved:i,nextExpectedWp:r,hintCell:p,blockedCell:h,interactive:u,gradId:t}=a,y=e.size,m=y*100,v=7,f=100-v*2,w=y>=7?14:16,E=new Set(s),N=s[s.length-1]??-1,P=new Map;for(const g of e.waypoints)P.set(g.cell,g.num);const C=e.waypoints.length,x=y>=7?38:y===6?42:46,V=x+14,T=Math.max(8,Math.round(x*.24)),Q=y>=7?26:28,b=y>=7?26:28,S=y>=7?12:13,M=[];for(let g=0;g<e.totalCells;g++){const L=Math.floor(g/y),q=g%y,H=["yapp-cell-rect",E.has(g)?"visited":"",g===N&&!i?"head":"",p===g?"hint-target":"",h===g?"blocked-flash":""].filter(Boolean).join(" ");M.push(`<rect class="${H}" x="${q*100+v}" y="${L*100+v}" width="${f}" height="${f}" rx="${w}" ${u?`data-cell="${g}"`:""} />`)}const B=It(s,y),I=s.length>=2?`
        <path class="yapp-ribbon-glow" d="${B}" stroke-width="${V}" />
        <path class="yapp-ribbon-core ${i?"is-solved":""}" d="${B}" stroke="url(#${t})" stroke-width="${x}" />
        <path class="yapp-ribbon-sheen" d="${B}" stroke-width="${T}" />
      `:"";let U="";if(!i&&N>=0){const g=xe(N,y);U=`<circle class="yapp-head-halo" cx="${g.x}" cy="${g.y}" r="${Q+9}" />`}const A=e.walls.map(([g,L])=>{const q=Math.floor(g/y),H=g%y;if(L-g===1){const G=(H+1)*100,ie=q*100+8,ne=(q+1)*100-8;return`
          <line class="yapp-wall-shadow" x1="${G}" y1="${ie}" x2="${G}" y2="${ne}" stroke-width="${S+6}" />
          <line class="yapp-wall-bar" x1="${G}" y1="${ie}" x2="${G}" y2="${ne}" stroke-width="${S}" />
        `}const F=(q+1)*100,W=H*100+8,Z=(H+1)*100-8;return`
        <line class="yapp-wall-shadow" x1="${W}" y1="${F}" x2="${Z}" y2="${F}" stroke-width="${S+6}" />
        <line class="yapp-wall-bar" x1="${W}" y1="${F}" x2="${Z}" y2="${F}" stroke-width="${S}" />
      `}).join(""),R=e.waypoints.map(g=>{const{x:L,y:q}=xe(g.cell,y),H=E.has(g.cell),F=!i&&g.num===r,W=g.num===C;return`
        <g>
          <circle class="${["yapp-wp-circle",i?"solved-node":H?"visited":F?"next-target":"",W&&!i?"final-goal":""].filter(Boolean).join(" ")}" cx="${L}" cy="${q}" r="${Q}" />
          <text class="${`yapp-wp-text ${i?"solved-node":""}`}" x="${L}" y="${q}" font-size="${b}">${g.num}</text>
        </g>
      `}).join(""),z=u?Array.from({length:e.totalCells},(g,L)=>{const q=Math.floor(L/y);return`<rect x="${L%y*100}" y="${q*100}" width="100" height="100" fill="transparent" data-hit-cell="${L}" />`}).join(""):"";return`
    <svg class="yapp-svg" viewBox="0 0 ${m} ${m}" role="img" aria-label="Y.A.P.P. ${y} by ${y} continuous path puzzle">
      <defs>
        <linearGradient id="${t}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ea580c" />
          <stop offset="52%" stop-color="#f59e0b" />
          <stop offset="100%" stop-color="#fde047" />
        </linearGradient>
      </defs>
      <g class="yapp-layer-cells">${M.join("")}</g>
      <g class="yapp-layer-ribbon">${I}</g>
      <g class="yapp-layer-head">${U}</g>
      <g class="yapp-layer-walls">${A}</g>
      <g class="yapp-layer-nodes">${R}</g>
      ${z?`<g class="yapp-layer-hits">${z}</g>`:""}
    </svg>
  `}function Lt(a){const e=new URLSearchParams(window.location.search),s=e.get("seed"),i=e.get("tier"),r=i==="easy"||i==="medium"||i==="hard"?i:"easy",p=s?Number(s):null,h=Ge(),u=_e(h),t=new At({dateKey:h,initialTier:r,urlSeed:p&&Number.isFinite(p)&&p>0?p:null});let y=!1,m=!1,v=null,f=null,w=[],E=!1,N=!0,P=0,C=null,x=!1,V=!1,T=!1,Q="",b="robohash",S={},M=!1,B=null,I=!1,U="yapp",A=!1,R=0,z=!1,g=[],L=null,q=!1,H=null,F=null,W=!1,Z=0,G=null,ie=null,ne=null,be=null,ce=!1,K=1,le=null,J=!1,ee=-1;function re(){le!==null&&(window.clearInterval(le),le=null)}function Y(l=!1){const d=F!==null||W;Z++,F=null,W=!1,d&&(l?o():(a.querySelectorAll(".hint-target").forEach(n=>n.classList.remove("hint-target")),a.querySelector("#btnHint")?.classList.remove("is-hinting")))}async function Ee(){if(t.solved||t.isBoardBlocked())return;if(W){Y(!0);return}const l=t.getLegalNextCells();if(l.length===0){D.play("undo"),G="Dead end from here — drag back or tap an earlier square to re-route.",ie!==null&&window.clearTimeout(ie),ie=window.setTimeout(()=>{G=null,ie=null,o()},2800),o();return}const d=++Z;W=!0,G=null,D.play("select");for(let n=0;n<l.length;n++)if(d!==Z||(F=l[n],o(),await new Promise(c=>window.setTimeout(c,950)),d!==Z))return;d===Z&&(F=null,W=!1,o())}function Xe(l){l.length!==0&&(g=[...g,...l],L!==null&&window.clearTimeout(L),L=window.setTimeout(()=>{g=[],L=null,o()},4600))}function Me(){t.startDailyAttempt()&&(D.play("select"),q=!0,H!==null&&window.clearTimeout(H),H=window.setTimeout(()=>{q=!1,H=null,document.getElementById("yappClock")?.classList.remove("timer-flash")},1150),o())}async function Qe(){if(!f)return;Q=f.name,b=Et(f.photoUrl),B=null,M=!1,T=!0,o();const l=await Promise.all(Ne.map(async d=>[d,await qe(f.uid,d)]));S=Object.fromEntries(l),o()}async function pe(l=!1){const d=++P;N=!0,o();const n=await kt({gameId:"yapp",dateKey:h,tier:t.tier,currentUid:t.signedInUser?.uid??null,forceServer:l});d===P&&(w=n.entries,E=n.live,N=!1,o())}pt(async(l,d)=>{if(y=d,f=l,t.setSignedInUser(l?{uid:l.uid,email:l.email,name:l.name,photoUrl:l.photoUrl,nameIsGenerated:l.nameIsGenerated,photoIsGenerated:l.photoIsGenerated,provider:l.provider}:null),l){const n=await $t(l.uid,"yapp",h);t.hydrateCloudCompletions(n),!e.get("seed")&&t.mode==="free"&&t.path.length<=1&&t.setMode("daily")}else T=!1;await pe()});function Ze(l,d){if(J=!1,ee=-1,x=!0,D.play(l?"perfect":"win"),Xe(d),t.mode==="daily"&&t.signedInUser?.uid){const n=t.tier;C="Posting verified score...",o(),mt({gameId:"yapp",dateKey:h,tier:n,movesLog:t.path.slice(),elapsedSec:t.lockedCompletion?.elapsedSec??t.elapsedSec,undos:t.backtracks,resets:t.resets}).then(async c=>{C=c.ok?c.alreadyLocked?"Official Daily already recorded.":`Posted to Daily Board${c.rank?` · Rank #${c.rank}`:""}`:`Saved locally (${c.error??"offline"})`,await pe(!0)})}}function oe(l,d){Y(!1);const n=t.stepTo(l,d);if(!n.changed){n.action==="blocked_waypoint"&&(D.play("undo"),ne=l,be!==null&&window.clearTimeout(be),be=window.setTimeout(()=>{ne=null,be=null,me()},380),me());return}if(n.wonNow){Ze(!!n.flawless,n.newlyEarned),o();return}n.action==="retract"||n.action==="trim"?D.play("retract"):n.hitWaypoint!==void 0?D.playWaypoint(n.hitWaypoint):D.play("step"),J?me():o()}function me(){const l=a.querySelector("#yappBoardWrap");if(!l){o();return}const d=l.querySelector(".yapp-svg");if(d){const ae=$e({board:t.board,path:t.path,solved:t.solved,nextExpectedWp:t.getNextExpectedWaypoint(),hintCell:F,blockedCell:ne,interactive:!t.solved&&!t.isBoardBlocked(),gradId:"yappRibbonGrad"}),de=document.createElement("template");de.innerHTML=ae.trim();const ge=de.content.firstElementChild;ge&&d.replaceWith(ge)}const n=a.querySelector("#yappCellsVal");n&&(n.textContent=`${t.path.length}/${t.board.totalCells}`);const c=a.querySelector("#yappTrimsVal");c&&(c.textContent=String(t.backtracks));const k=a.querySelector("#yappProgressFill");if(k){const ae=Math.round(t.path.length/t.board.totalCells*100);k.style.width=`${ae}%`}const $=a.querySelector("#yappNoticeSlot");if($){const ae=t.board.totalCells-t.path.length,de=t.earlyFinishNotice?`Fill all ${ae} remaining ${ae===1?"square":"squares"} before finishing on #${t.board.waypoints.length} — drag back to re-route.`:G??"";$.innerHTML=de?`<div class="yapp-notice-pill">${de}</div>`:""}const O=a.querySelector("#btnUndo");O&&(O.disabled=t.solved||t.isBoardBlocked()||t.path.length<=1);const se=a.querySelector("#btnClear");se&&(se.disabled=t.isBoardBlocked()||t.solved&&t.mode==="daily"||t.path.length<=1&&!t.solved)}function Pe(l,d){const n=a.querySelector("#yappBoardWrap .yapp-svg");if(!n)return null;const c=n.getBoundingClientRect();if(c.width<=0||c.height<=0)return null;const k=(l-c.left)/c.width,$=(d-c.top)/c.height;if(k<0||k>=1||$<0||$>=1)return null;const O=Math.floor(k*t.board.size),se=Math.floor($*t.board.size);return O<0||O>=t.board.size||se<0||se>=t.board.size?null:se*t.board.size+O}function et(){if(!I)return"";const l=t.getStudioState(),d=U==="yapp"?Ct("yapp"):Le;return`
      <div class="yapp-modal-backdrop" id="cabinetBackdrop" role="dialog" aria-modal="true" aria-label="Three Ten Labs Achievements">
        <div class="yapp-modal-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <span class="tag">Three Ten Trophy Cabinet</span>
              <h2 style="margin:4px 0 0;font-size:1.25rem;">${d.filter(c=>!!l.earnedIds[c.id]).length}/${d.length} Earned · ${l.currentStreak}-day Studio Streak</h2>
            </div>
            <button type="button" class="yp-pill" id="btnCloseCabinet" aria-label="Close achievements">✕</button>
          </div>
          <div class="yp-mode-tabs" style="margin-top:14px;">
            <button type="button" class="yp-mode-tab ${U==="yapp"?"active":""}" id="cabTabYapp">Y.A.P.P. & Studio</button>
            <button type="button" class="yp-mode-tab ${U==="all"?"active":""}" id="cabTabAll">All Three Ten (${Le.length})</button>
          </div>
          <div class="yapp-cab-grid">
            ${d.map(c=>{const k=!!l.earnedIds[c.id];return`
                  <div class="yapp-cab-item ${k?"earned":""}">
                    ${Ie(c,k,54)}
                    <div class="yapp-cab-name">${_(c.name)}</div>
                    <div class="yapp-cab-desc">${_(k?c.flavor:c.criteria)}</div>
                  </div>
                `}).join("")}
          </div>
        </div>
      </div>
    `}function tt(){return!T||!f?"":`
      <div class="yapp-modal-backdrop" id="profileBackdrop" role="dialog" aria-modal="true" aria-label="Edit Three Ten Profile">
        <div class="yapp-modal-card" style="max-width:440px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px;">
            <div>
              <span class="tag">Shared Account</span>
              <h2 style="margin:4px 0 0;font-size:1.2rem;">Edit Leaderboard Profile</h2>
            </div>
            <button type="button" class="yp-pill" id="btnCloseProfile" aria-label="Close profile">✕</button>
          </div>
          <label style="display:block;font-size:0.82rem;font-weight:700;margin-bottom:6px;" for="yappHandleInput">Leaderboard Name</label>
          <input id="yappHandleInput" type="text" maxlength="25" value="${_(Q)}" style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid var(--line-strong);font-size:0.95rem;margin-bottom:4px;" />
          <div style="font-size:0.78rem;color:var(--muted);margin-bottom:14px;">Shared across Y.A.S.S., Y.A.R.P., Y.A.D.S., and Y.A.P.P. leaderboards.</div>

          <div style="font-size:0.82rem;font-weight:700;margin-bottom:8px;">Avatar Style</div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px;">
            ${Ne.map(l=>{const d=S[l]??f.photoUrl,n=b===l;return`
                <button type="button" data-avatar-style="${l}" style="padding:8px 6px;border-radius:12px;border:2px solid ${n?"#101b33":"var(--line)"};background:${n?"#fef9c3":"var(--paper-2)"};cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;">
                  <img src="${_(d)}" alt="${l}" width="44" height="44" style="border-radius:50%;" />
                  <span style="font-size:0.7rem;font-weight:700;text-transform:capitalize;">${l}</span>
                </button>
              `}).join("")}
          </div>

          ${B?`<div style="color:#b91c1c;font-size:0.82rem;font-weight:700;margin-bottom:10px;">${_(B)}</div>`:""}
          <div style="display:flex;justify-content:flex-end;gap:8px;">
            <button type="button" class="yp-pill" id="btnCancelProfile">Cancel</button>
            <button type="button" class="yp-btn yp-btn-amber" id="btnSaveProfile" ${M?"disabled":""}>${M?"Saving...":"Save Profile"}</button>
          </div>
        </div>
      </div>
    `}function st(){return g.length===0?"":`
      <div class="yapp-toast-stack" aria-live="polite">
        ${g.map(l=>`
              <div class="yapp-toast">
                ${Ie(l,!0,40)}
                <div>
                  <div style="font-size:0.68rem;font-family:var(--font-mono);color:#fde047;text-transform:uppercase;letter-spacing:0.1em;font-weight:800;">Achievement Unlocked</div>
                  <div style="font-weight:800;font-size:0.9rem;">${_(l.name)}</div>
                </div>
              </div>
            `).join("")}
      </div>
    `}function at(){const l=t.isDailyGated(),d=t.mode==="daily"&&!l&&y&&t.dailyPendingStart&&!t.solved,n=t.getSpec();if(l&&y)return`
        <div class="yapp-board-overlay">
          <div class="yapp-overlay-card">
            <div class="yapp-overlay-kicker">Official Daily #${u}</div>
            <h3>Sign in for the Daily Board</h3>
            <p>Daily scores lock on your first solve and share your Y.A.S.S. handle &amp; avatar across all Three Ten leaderboards.</p>
            ${v?`<div style="color:#fca5a5;font-size:0.8rem;margin-bottom:10px;">${_(v)}</div>`:""}
            <div class="yapp-overlay-actions" style="flex-direction:column;">
              <button type="button" class="yp-btn yp-btn-dark" id="btnSignInApple" ${m?"disabled":""}>Sign in with Apple</button>
              <button type="button" class="yp-btn yp-btn-light" id="btnSignInGoogle" ${m?"disabled":""}>Sign in with Google</button>
              <button type="button" class="yp-btn" id="btnSwitchFreeGate">Play Free Practice Instead</button>
            </div>
          </div>
        </div>
      `;if(d)return`
        <div class="yapp-board-overlay">
          <div class="yapp-overlay-card">
            <div class="yapp-overlay-kicker">Daily #${u} · ${n.label} ${n.shortLabel}</div>
            <h3>Ready to trace?</h3>
            <p>${n.waypoints} waypoints · ${n.walls} barrier walls. Your clock holds at 0:00 until you start.</p>
            <div class="yapp-overlay-actions">
              <button type="button" class="yp-btn yp-btn-amber" id="btnStartDaily" style="width:100%;padding:12px 18px;font-size:0.95rem;">Start ${n.label} Daily →</button>
            </div>
          </div>
        </div>
      `;if(t.solved&&x){const c=t.getScorePreview(),k=t.lockedCompletion?.elapsedSec??t.elapsedSec,$=t.lockedCompletion?.moves??t.backtracks,O=t.mode==="daily"?t.getNextUnfinishedDailyTier():null;return`
        <div class="yapp-board-overlay">
          <div class="yapp-overlay-card">
            <div class="yapp-overlay-kicker">${c.flawless?"★ FLAWLESS SINGLE STROKE!":"CIRCUIT COMPLETE!"}</div>
            <div class="yapp-overlay-score">${c.total.toLocaleString()} pts</div>
            <div class="yapp-overlay-meta">
              Time ${ue(k)} · ${$===0?"0 Trims":`${$} ${$===1?"Trim":"Trims"}`}
            </div>
            ${C?`<div class="yapp-overlay-status">${_(C)}</div>`:""}
            <div class="yapp-overlay-actions">
              ${t.mode==="daily"&&O?`<button type="button" class="yp-btn yp-btn-amber" id="btnNextDaily">Play ${te[O].label} →</button>`:t.mode==="free"?'<button type="button" class="yp-btn yp-btn-amber" id="btnNewFreeWin">Next Board →</button>':""}
              <button type="button" class="yp-btn" id="btnCopyShare">${V?"Copied!":"Copy Result"}</button>
              <button type="button" class="yp-btn" id="btnDismissVictory">View Board</button>
            </div>
          </div>
        </div>
      `}return""}function it(){if(t.mode!=="daily")return"";const l=t.getYesterdaySolution(),d=te[t.tier],n=l.board.solution.slice(0,Math.max(1,Math.min(K,l.board.totalCells)));return`
      <div class="yp-card">
        <div class="yp-card-head" style="margin-bottom:${ce?"8px":"0"};">
          <div>
            <h2>Yesterday’s Solution</h2>
            <div style="font-size:0.76rem;color:var(--muted);">${l.dateKey} · ${d.label} ${d.shortLabel}</div>
          </div>
          <button type="button" class="yp-pill" id="btnToggleYest">${ce?"Hide":"Replay"}</button>
        </div>
        ${ce?`
              <div class="yp-yest-box">
                <div class="yp-yest-svg-wrap">
                  ${$e({board:l.board,path:n,solved:n.length===l.board.totalCells,nextExpectedWp:l.board.waypoints.length+1,hintCell:null,blockedCell:null,interactive:!1,gradId:"yappYestGrad"})}
                </div>
                <div class="yp-yest-controls">
                  <button type="button" class="yp-stage-btn" id="btnYestPlay">${le!==null?"⏸ Pause":"▶ Play"}</button>
                  <span style="font-family:var(--font-mono);font-size:0.75rem;color:#cbd5e1;">${n.length}/${l.board.totalCells}</span>
                  <button type="button" class="yp-stage-btn" id="btnYestFull">Full</button>
                </div>
              </div>
            `:""}
      </div>
    `}function nt(){if(t.mode==="free")return`
        <div class="yp-card yp-free-hook">
          <div style="font-family:var(--font-mono);font-size:0.68rem;letter-spacing:0.12em;text-transform:uppercase;color:#fbbf24;font-weight:800;">Free Play · Unranked</div>
          <h2 style="margin:4px 0 0;font-size:1.05rem;color:#fff;">Ready for Daily #${u}?</h2>
          <p>Practice unlimited random boards here — then switch to Official Daily to compete on today’s global leaderboard.</p>
          <button type="button" class="yp-btn yp-btn-amber" id="btnHookToDaily" style="width:100%;">Play Daily #${u} →</button>
        </div>
      `;const l=t.getSpec();return`
      <div class="yp-card">
        <div class="yp-card-head">
          <div>
            <h2>Daily Standings</h2>
            <div style="font-size:0.76rem;color:var(--muted);">Daily #${u} · ${l.label} ${l.shortLabel}</div>
          </div>
          <span class="tag">${E?"Live":"Local"}</span>
        </div>
        ${N?'<div style="font-size:0.84rem;color:var(--muted);padding:12px 0;text-align:center;">Loading standings...</div>':w.length===0?`<div style="font-size:0.84rem;color:var(--muted);padding:12px 0;text-align:center;">No verified clears on ${l.label} yet today — claim Rank #1!</div>`:`
                <div class="yp-lb-list">
                  ${w.slice(0,12).map(d=>`
                        <div class="yp-lb-row ${d.isCurrentUser?"is-me":""}">
                          <div class="yp-lb-rank">#${d.rank}</div>
                          <img class="yp-lb-avatar" src="${_(d.avatar||"/img/yapp/icon.svg")}" alt="" width="28" height="28" />
                          <div style="min-width:0;">
                            <div class="yp-lb-name">${_(d.displayName)}${d.isCreator?'<span class="yp-creator-tag">LAB</span>':""}</div>
                            <div class="yp-lb-detail">${_(d.detail)}</div>
                          </div>
                          <div class="yp-lb-score">${d.score.toLocaleString()}</div>
                        </div>
                      `).join("")}
                </div>
              `}
      </div>
    `}function o(){ut({user:f?{name:f.name,photoUrl:f.photoUrl,nameIsGenerated:f.nameIsGenerated}:null,onOpenProfile:Qe,onSignIn:()=>{v=null,t.openDailyTier(),o()},onSignOut:async()=>{await yt(),C=null,x=!1,o()}});const l=t.getSpec(),d=t.getDayCompletions(),n=t.getSweepCount(),c=t.getStudioState(),k=!!(t.signedInUser||!y),$=t.isBoardBlocked(),O=t.isDailyGated(),se=t.mode==="daily"&&!O&&y&&t.dailyPendingStart&&!t.solved,ae=t.lockedCompletion?.elapsedSec??t.elapsedSec,de=t.lockedCompletion?.moves??t.backtracks,ge=Math.round(t.path.length/t.board.totalCells*100),Be=t.board.totalCells-t.path.length,Te=t.earlyFinishNotice?`Fill all ${Be} remaining ${Be===1?"square":"squares"} before finishing on #${t.board.waypoints.length} — drag back to re-route.`:G??"";a.innerHTML=`
      <header class="yapp-header">
        <div class="yapp-brand">
          <div class="ttl-switcher-wrap">
            <button type="button" class="ttl-switcher-trigger" id="btnGameSwitcher" aria-haspopup="menu" aria-expanded="${z?"true":"false"}" title="Switch Three Ten Labs game">
              <img class="yapp-brand-icon" src="/img/yapp/icon.svg" alt="Y.A.P.P." width="52" height="52" />
              <div>
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>04 / Daily Path Puzzle</span>
                <h1 class="ttl-switcher-title">Y.A.P.P. ${ft}</h1>
              </div>
            </button>
            ${bt("yapp",z)}
          </div>
          <p>Yet Another Path Puzzle · Trace one continuous line through 1–${l.waypoints}, dodge walls, and fill every square.</p>
        </div>

        <div class="yapp-header-actions">
          <button type="button" class="yp-pill" id="btnOpenTutorial" title="Animated How to Play guide">? <span class="yp-pill-label">How to Play</span></button>
          <button type="button" class="yp-pill" id="btnOpenCabinet" title="Three Ten Achievements">🏆 <span>${Object.keys(c.earnedIds).length}</span></button>
          <button type="button" class="yp-pill" id="btnMute" aria-label="${D.isMuted()?"Unmute sound":"Mute sound"}" title="${D.isMuted()?"Unmute sound":"Mute sound"}">
            ${vt(D.isMuted())}
          </button>
        </div>
      </header>

      <!-- Mobile Above-the-Board Mode & Difficulty Switcher (shown <= 960px) -->
      <div class="ttl-mobile-switch" aria-label="Puzzle mode and difficulty">
        <div class="ttl-ms-top">
          <div class="ttl-ms-modes">
            <button type="button" class="ttl-ms-mode ${t.mode==="daily"?"active":""}" data-mode="daily">${t.signedInUser?"":"🔒 "}Daily #${u}</button>
            <button type="button" class="ttl-ms-mode ${t.mode==="free"?"active":""}" data-mode="free">Free Play</button>
          </div>
          <span class="ttl-ms-meta">${t.mode==="daily"?`Sweep ${n}/3`:`Seed ${t.board.seed}`}</span>
        </div>
        <div class="ttl-ms-tiers">
          ${["easy","medium","hard"].map(X=>{const he=t.mode==="daily"&&k?d[X]:null;return`
                <button type="button" class="ttl-ms-tier ${t.tier===X?"active":""} ${he?"done":""}" data-tier="${X}">
                  <span>${te[X].label}</span>
                  ${he?"<span>✓</span>":`<span style="opacity:0.7;">${te[X].shortLabel}</span>`}
                </button>
              `}).join("")}
        </div>
      </div>

      <div class="yapp-shell">
        <section class="yapp-stage" aria-label="Y.A.P.P. continuous path puzzle board">
          <div class="yapp-goal-strip">
            <span><strong>Trace 1 → ${l.waypoints}</strong> in order · <strong>Fill every square</strong> · <strong>Drag back</strong> anytime to erase</span>
          </div>

          <div class="yapp-stage-bar">
            <div class="yapp-metrics">
              <div class="yapp-metric">
                <span class="yapp-metric-label">Cells</span>
                <span class="yapp-metric-val amber" id="yappCellsVal">${t.path.length}/${t.board.totalCells}</span>
              </div>
              <div class="yapp-metric">
                <span class="yapp-metric-label">Trims</span>
                <span class="yapp-metric-val" id="yappTrimsVal">${de}</span>
              </div>
              <div class="yapp-metric">
                <span class="yapp-metric-label">Time</span>
                <span class="yapp-metric-val ${q?"timer-flash":""}" id="yappClock">${ue(ae)}</span>
              </div>
            </div>
            <div class="yapp-stage-actions">
              <button type="button" class="yp-stage-btn ${W?"is-hinting":""}" id="btnHint" ${t.solved||$?"disabled":""} title="${W?"Stop hint (Key H)":"Highlight legal next squares (Key H)"}">${Dt} ${W?"Stop":"Hint"}</button>
              <button type="button" class="yp-stage-btn" id="btnUndo" ${t.solved||$||t.path.length<=1?"disabled":""}>↶ Step</button>
              <button type="button" class="yp-stage-btn" id="btnClear" ${$||t.solved&&t.mode==="daily"||t.path.length<=1&&!t.solved?"disabled":""}>↺ Clear</button>
            </div>
          </div>

          <div id="yappNoticeSlot">${Te?`<div class="yapp-notice-pill">${Te}</div>`:""}</div>

          <div class="yapp-board-wrap ${se||O&&y?"is-masked":""}" id="yappBoardWrap">
            ${$e({board:t.board,path:t.path,solved:t.solved,nextExpectedWp:t.getNextExpectedWaypoint(),hintCell:F,blockedCell:ne,interactive:!t.solved&&!$,gradId:"yappRibbonGrad"})}
            ${at()}
          </div>

          <div class="yapp-progress-bar" aria-hidden="true">
            <div class="yapp-progress-fill" id="yappProgressFill" style="width:${ge}%;"></div>
          </div>

          <div class="yapp-board-foot">
            <span>Drag across squares · Tap earlier square to trim · Arrow keys / WASD</span>
            ${t.solved&&!x?'<button type="button" class="yp-stage-btn" id="btnShowResult">Show Score Summary</button>':t.mode==="free"?'<button type="button" class="yp-stage-btn" id="btnNewFreeFoot">New Free Board →</button>':`<span>Next Daily in <strong id="yappCountdown" style="color:#fde68a;font-family:var(--font-mono);">${Ae(De())}</strong></span>`}
          </div>
        </section>

        <aside class="yapp-side">
          <div class="yp-card yp-card-mode-desktop">
            <div class="yp-mode-tabs">
              <button type="button" class="yp-mode-tab ${t.mode==="daily"?"active":""}" data-mode="daily">${t.signedInUser?"":"🔒 "}Daily #${u}</button>
              <button type="button" class="yp-mode-tab ${t.mode==="free"?"active":""}" data-mode="free">Free Play</button>
            </div>

            <div class="yp-tier-grid">
              ${["easy","medium","hard"].map(X=>{const he=te[X],Se=t.mode==="daily"&&k?d[X]:null;return`
                    <button type="button" class="yp-tier-btn ${t.tier===X?"active":""} ${Se?"done":""}" data-tier="${X}">
                      <span class="yp-tier-name">${he.label}</span>
                      <span class="yp-tier-sub">${Se?`✓ ${ue(Se.elapsedSec)}`:he.shortLabel}</span>
                    </button>
                  `}).join("")}
            </div>

            <div class="yp-meta-row">
              ${t.mode==="daily"?`<span>Daily Sweep <strong>${n}/3</strong></span><span>Streak <strong>${c.currentStreak}d</strong></span>`:`<span>Seed <strong>#${t.board.seed}</strong></span><button type="button" class="yp-pill" id="btnNewFreeSide" style="padding:4px 10px;font-size:0.76rem;">New Board</button>`}
            </div>
          </div>

          ${nt()}
          ${it()}
        </aside>
      </div>

      ${et()}
      ${tt()}
      ${gt({gameId:"yapp",open:A,step:R})}
      ${st()}
    `,lt()}function lt(){const l=a.querySelector("#yappBoardWrap");l&&(l.addEventListener("contextmenu",n=>{n.preventDefault(),J=!1,ee=-1}),l.addEventListener("pointerdown",n=>{if(n.button!==0||t.solved||t.isBoardBlocked())return;const c=Pe(n.clientX,n.clientY);if(c===null)return;n.preventDefault(),Y(!1);const k=t.path[t.path.length-1],$=t.path.indexOf(c);c===k?(J=!0,ee=n.pointerId):$!==-1?(J=!0,ee=n.pointerId,oe(c,{allowTrim:!0})):(J=!0,ee=n.pointerId,oe(c,{allowTrim:!1,allowCornerBridge:!0}))})),a.querySelector("#btnHint")?.addEventListener("click",Ee),a.querySelector("#btnUndo")?.addEventListener("click",()=>{Y(!1),t.undoStep()&&(D.play("retract"),o())}),a.querySelector("#btnClear")?.addEventListener("click",()=>{Y(!1),t.clearPath()&&(D.play("undo"),o())}),a.querySelector("#btnStartDaily")?.addEventListener("click",Me),a.querySelector("#btnShowResult")?.addEventListener("click",()=>{x=!0,o()}),a.querySelector("#btnDismissVictory")?.addEventListener("click",()=>{x=!1,o()}),a.querySelector("#btnNextDaily")?.addEventListener("click",()=>{const n=t.getNextUnfinishedDailyTier();n&&(Y(!1),C=null,x=!1,t.setTier(n),o(),pe(!0))});const d=()=>{Y(!1),C=null,x=!1,t.newFreePuzzle(),window.history.replaceState({},"","/yapp/"),o()};a.querySelector("#btnNewFreeWin")?.addEventListener("click",d),a.querySelector("#btnNewFreeFoot")?.addEventListener("click",d),a.querySelector("#btnNewFreeSide")?.addEventListener("click",d),a.querySelector("#btnCopyShare")?.addEventListener("click",async()=>{const n=t.getScorePreview(),c=t.lockedCompletion?.elapsedSec??t.elapsedSec,k=t.lockedCompletion?.moves??t.backtracks,$=Tt({puzzleNumber:u,tier:t.tier,mode:t.mode,seed:t.board.seed,elapsedText:ue(c),backtracks:k,resets:t.lockedCompletion?.resets??t.resets,score:n.total});try{await navigator.clipboard.writeText($),V=!0,o(),window.setTimeout(()=>{V=!1,o()},1800)}catch{}}),a.querySelectorAll("[data-mode]").forEach(n=>{n.addEventListener("click",()=>{Y(!1),re(),n.dataset.mode==="daily"?t.setMode("daily")&&(C=null,x=!1,window.history.replaceState({},"","/yapp/"),o(),pe(!0)):t.setMode("free")&&(x=!1,o())})}),a.querySelectorAll("[data-tier]").forEach(n=>{n.addEventListener("click",()=>{Y(!1),re(),K=1,t.setTier(n.dataset.tier)&&(C=null,x=!1,o(),t.mode==="daily"&&pe(!0))})}),a.querySelector("#btnHookToDaily")?.addEventListener("click",()=>{Y(!1),t.openDailyTier(),C=null,x=!1,o(),pe(!0)}),a.querySelector("#btnSwitchFreeGate")?.addEventListener("click",()=>{Y(!1),t.setMode("free"),o()}),a.querySelector("#btnToggleYest")?.addEventListener("click",()=>{if(ce=!ce,re(),ce){K=1;const n=t.getYesterdaySolution().board.totalCells;le=window.setInterval(()=>{K++,K>=n&&(K=n,re()),o()},120)}o()}),a.querySelector("#btnYestPlay")?.addEventListener("click",()=>{if(le!==null){re(),o();return}const n=t.getYesterdaySolution().board.totalCells;K>=n&&(K=1),le=window.setInterval(()=>{K++,K>=n&&(K=n,re()),o()},120),o()}),a.querySelector("#btnYestFull")?.addEventListener("click",()=>{re(),K=t.getYesterdaySolution().board.totalCells,o()}),a.querySelector("#btnGameSwitcher")?.addEventListener("click",n=>{n.stopPropagation(),z=!z,o()}),a.querySelector("#btnMute")?.addEventListener("click",()=>{D.toggleMute(),o()}),a.querySelector("#btnOpenTutorial")?.addEventListener("click",()=>{R=0,A=!0,o()}),a.querySelector("#btnCloseTutorial")?.addEventListener("click",()=>{A=!1,o()}),a.querySelector("#btnTutDone")?.addEventListener("click",()=>{A=!1,o()}),a.querySelector("#btnTutPrev")?.addEventListener("click",()=>{R=Math.max(0,R-1),o()}),a.querySelector("#btnTutNext")?.addEventListener("click",()=>{R=Math.min(2,R+1),o()}),a.querySelectorAll("[data-tut-step]").forEach(n=>{n.addEventListener("click",()=>{R=Number(n.dataset.tutStep),o()})}),a.querySelector("#tutorialBackdrop")?.addEventListener("click",n=>{n.target.id==="tutorialBackdrop"&&(A=!1,o())}),a.querySelector("#btnOpenCabinet")?.addEventListener("click",()=>{I=!0,o()}),a.querySelector("#btnCloseCabinet")?.addEventListener("click",()=>{I=!1,o()}),a.querySelector("#cabinetBackdrop")?.addEventListener("click",n=>{n.target.id==="cabinetBackdrop"&&(I=!1,o())}),a.querySelector("#cabTabYapp")?.addEventListener("click",()=>{U="yapp",o()}),a.querySelector("#cabTabAll")?.addEventListener("click",()=>{U="all",o()}),a.querySelector("#btnSignInApple")?.addEventListener("click",async()=>{m=!0,v=null,o();try{await St()}catch(n){v=n instanceof Error?n.message:"Apple sign-in cancelled."}finally{m=!1,o()}}),a.querySelector("#btnSignInGoogle")?.addEventListener("click",async()=>{m=!0,v=null,o();try{await wt()}catch(n){v=n instanceof Error?n.message:"Google sign-in cancelled."}finally{m=!1,o()}}),a.querySelector("#btnCloseProfile")?.addEventListener("click",()=>{T=!1,o()}),a.querySelector("#btnCancelProfile")?.addEventListener("click",()=>{T=!1,o()}),a.querySelector("#profileBackdrop")?.addEventListener("click",n=>{n.target.id==="profileBackdrop"&&(T=!1,o())}),a.querySelector("#yappHandleInput")?.addEventListener("input",n=>{Q=n.target.value}),a.querySelectorAll("[data-avatar-style]").forEach(n=>{n.addEventListener("click",()=>{b=n.dataset.avatarStyle,o()})}),a.querySelector("#btnSaveProfile")?.addEventListener("click",async()=>{if(f){M=!0,B=null,o();try{const n=S[b]??await qe(f.uid,b),c=await xt(f,{name:Q,photoUrl:n});f=c,t.setSignedInUser({uid:c.uid,email:c.email,name:c.name,photoUrl:c.photoUrl,nameIsGenerated:c.nameIsGenerated,photoIsGenerated:c.photoIsGenerated,provider:c.provider}),T=!1,o()}catch(n){B=n instanceof Error?n.message:"Unable to save profile."}finally{M=!1,o()}}})}window.addEventListener("pointermove",l=>{if(!J||l.pointerId!==ee)return;if(l.pointerType==="mouse"&&l.buttons===0){J=!1,ee=-1;return}const d=Pe(l.clientX,l.clientY);d!==null&&oe(d,{allowTrim:!1,allowCornerBridge:!0})});const ve=l=>{l&&l.pointerId!==ee||J&&(J=!1,ee=-1)};window.addEventListener("pointerup",ve),window.addEventListener("pointercancel",ve),window.addEventListener("blur",()=>ve()),document.addEventListener("visibilitychange",()=>{document.hidden&&ve()}),window.addEventListener("click",l=>{z&&!l.target?.closest(".ttl-switcher-wrap")&&(z=!1,o())}),window.addEventListener("keydown",l=>{if(l.target?.tagName==="INPUT"){l.key==="Escape"&&T&&(T=!1,o());return}if(z&&l.key==="Escape"){z=!1,o();return}if(A&&l.key==="Escape"){A=!1,o();return}if(T&&l.key==="Escape"){T=!1,o();return}if(I&&l.key==="Escape"){I=!1,o();return}if(t.dailyPendingStart&&!t.isDailyGated()&&y){(l.key==="Enter"||l.key===" ")&&(l.preventDefault(),Me());return}if(t.isBoardBlocked())return;const d=l.key.toLowerCase(),n=t.path[t.path.length-1],c=t.board.size,k=Math.floor(n/c),$=n%c;l.key==="ArrowUp"||d==="w"?(l.preventDefault(),k>0&&oe((k-1)*c+$)):l.key==="ArrowDown"||d==="s"?(l.preventDefault(),k<c-1&&oe((k+1)*c+$)):l.key==="ArrowLeft"||d==="a"?(l.preventDefault(),$>0&&oe(k*c+($-1))):l.key==="ArrowRight"||d==="d"?(l.preventDefault(),$<c-1&&oe(k*c+($+1))):d==="h"?Ee():d==="z"||l.key==="Backspace"?(Y(!1),t.undoStep()&&(D.play("retract"),o())):d==="r"?(Y(!1),t.clearPath()&&(D.play("undo"),o())):l.key==="Escape"&&(W||F!==null)&&Y(!0)}),window.setInterval(()=>{const l=t.tickElapsed(),d=document.getElementById("yappClock");d&&!t.solved&&!t.isBoardBlocked()&&(d.textContent=ue(l));const n=document.getElementById("yappCountdown");n&&(n.textContent=Ae(De()))},500),ht({mountedDateKey:h,isMidAttempt:()=>!t.solved&&!t.isBoardBlocked()&&t.path.length>1}),o()}const Oe=document.getElementById("yapp-app");Oe&&Lt(Oe);
