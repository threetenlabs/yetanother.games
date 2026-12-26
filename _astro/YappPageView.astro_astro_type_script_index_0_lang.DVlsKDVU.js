import{w as Et}from"./stageScrollLock.DaSNUj-X.js";import{D as Pt,S as Bt,r as Xe,A as Ee,g as It}from"./dailyStore.MboajcIZ.js";import{a as ut,b as yt,g as Lt,s as Dt,f as we,x as Qe,y as Ze,c as Nt,e as qt,h as p,i as f,p as me,t as A,r as Ft,n as Wt,o as Ut,A as zt,B as Yt,u as Gt,C as Ot,l as Ie,k as Le,G as et,F as tt,H as Ht,I as Rt}from"./i18n.BKQRUF7_.js";import{h as ft,m as Kt,p as U,w as jt,a as Vt,P as Jt,c as Xt,d as Qt,e as Zt,f as es,S as st,i as ts,j as ss,k as as,b as is,g as ns,l as rs,n as at,o as ls}from"./rng.BoSTxnVf.js";import{r as os}from"./headerAuth.DYSTFTmR.js";const Z={easy:{tier:"easy",label:"Easy",shortLabel:"5×5",size:5,waypoints:6,walls:5,parSec:45,baseScore:6e3,cleanBonus:3e3,speedBonus:1500,desc:"5×5 grid · 6 waypoints"},medium:{tier:"medium",label:"Medium",shortLabel:"6×6",size:6,waypoints:8,walls:9,parSec:75,baseScore:1e4,cleanBonus:4500,speedBonus:2e3,desc:"6×6 grid · 8 waypoints"},hard:{tier:"hard",label:"Hard",shortLabel:"7×7",size:7,waypoints:10,walls:14,parSec:120,baseScore:15e3,cleanBonus:6e3,speedBonus:2500,desc:"7×7 grid · 10 waypoints"}};function it(a){return ft(`yapp-daily-v1:${a}`)}function V(a,t){return a<t?`${a}-${t}`:`${t}-${a}`}function _e(a){const t=new Set;for(const[s,i]of a)t.add(V(s,i));return t}function mt(a,t,s){const i=Math.floor(a/s),r=a%s,c=Math.floor(t/s),h=t%s;return Math.abs(i-c)+Math.abs(r-h)===1}function Fe(a,t){const s=Math.floor(a/t),i=a%t,r=[];return s>0&&r.push((s-1)*t+i),s<t-1&&r.push((s+1)*t+i),i>0&&r.push(s*t+(i-1)),i<t-1&&r.push(s*t+(i+1)),r}function ds(a,t){const s=a*a,i=[];for(let h=0;h<a;h++)if(h%2===0)for(let u=0;u<a;u++)i.push(h*a+u);else for(let u=a-1;u>=0;u--)i.push(h*a+u);const r=new Int16Array(s);for(let h=0;h<s;h++)r[i[h]]=h;const c=s*24;for(let h=0;h<c;h++)if(t()<.5){const e=i[0],g=Fe(e,a).filter(E=>E!==i[1]);if(g.length===0)continue;const M=g[Math.floor(t()*g.length)],$=r[M];let b=0,x=$-1;for(;b<x;){const E=i[b];i[b]=i[x],i[x]=E,r[i[b]]=b,r[i[x]]=x,b++,x--}}else{const e=i[s-1],g=Fe(e,a).filter(E=>E!==i[s-2]);if(g.length===0)continue;const M=g[Math.floor(t()*g.length)];let b=r[M]+1,x=s-1;for(;b<x;){const E=i[b];i[b]=i[x],i[x]=E,r[i[b]]=b,r[i[x]]=x,b++,x--}}return t()<.5&&i.reverse(),i}function gt(a,t,s){if(t<=0||t>=a.length-1)return!1;const i=a[t-1],r=a[t],c=a[t+1],h=Math.floor(r/s)-Math.floor(i/s),u=r%s-i%s,e=Math.floor(c/s)-Math.floor(r/s),g=c%s-r%s;return h!==e||u!==g}function cs(a,t){let s=0;for(let i=1;i<a.length-1;i++)gt(a,i,t)&&s++;return s}function nt(a,t,s){const i=Z[t],r=i.size,c=r*r,h=Kt(ft(`yapp:${t}:${a}:${s}`)),u=ds(r,h),e=new Int16Array(c);for(let w=0;w<c;w++)e[u[w]]=w;const g=i.waypoints,M=new Set([0,c-1]),$=[0];for(let w=1;w<g-1;w++){const _=Math.round(w*(c-1)/(g-1));let C=_,I=-1e9;const G=r>=7?2:1;for(let K=-G;K<=G;K++){const Y=_+K;if(Y<=1||Y>=c-2||M.has(Y)||M.has(Y-1)||M.has(Y+1))continue;const te=gt(u,Y,r)?2.4:0,H=Math.abs(K)*.65,k=te-H+h()*.3;k>I&&(I=k,C=Y)}M.add(C),$.push(C)}$.push(c-1),$.sort((w,_)=>w-_);const b=$.map((w,_)=>({num:_+1,cell:u[w]})),x=new Set;for(let w=0;w<c-1;w++)x.add(V(u[w],u[w+1]));const E=[];for(let w=0;w<r;w++)for(let _=0;_<r;_++){const C=w*r+_;if(_+1<r){const I=C+1;if(!x.has(V(C,I))){const G=Math.abs(e[C]-e[I]);E.push({a:C,b:I,score:G+h()*3.5})}}if(w+1<r){const I=C+r;if(!x.has(V(C,I))){const G=Math.abs(e[C]-e[I]);E.push({a:C,b:I,score:G+h()*3.5})}}}E.sort((w,_)=>_.score-w.score);const O=new Uint8Array(c),P=[];for(const w of E){if(P.length>=i.walls)break;O[w.a]>=2||O[w.b]>=2||(P.push([w.a,w.b]),O[w.a]++,O[w.b]++)}if(P.length<i.walls){const w=_e(P);for(const _ of E){if(P.length>=i.walls)break;w.has(V(_.a,_.b))||(P.push([_.a,_.b]),w.add(V(_.a,_.b)))}}const z=cs(u,r),T=Math.floor(u[0]/r),B=u[0]%r,N=T>0&&T<r-1&&B>0&&B<r-1?2.5:0,ee=z+N+P.length*.4;return{board:{seed:a,tier:t,size:r,totalCells:c,waypoints:b,walls:P,solution:u},quality:ee}}function rt(a){return`YAPP-${a}`}function ps(a){if(!a)return null;const t=Number(a.trim().replace(/^yapp-/i,""));return Number.isFinite(t)?t:null}function lt(a,t){let s=nt(a,t,0);for(let i=1;i<4;i++){const r=nt(a,t,i);r.quality>s.quality&&(s=r)}return s.board}function ot(a,t){if(!Array.isArray(t)||t.length===0)return{valid:!1,solved:!1,reason:"Empty path"};if(t.length!==a.totalCells)return{valid:!1,solved:!1,reason:"Path does not cover every cell"};const s=_e(a.walls),i=new Map;for(const u of a.waypoints)i.set(u.cell,u.num);const r=new Uint8Array(a.totalCells);let c=1;for(let u=0;u<t.length;u++){const e=t[u];if(!Number.isInteger(e)||e<0||e>=a.totalCells)return{valid:!1,solved:!1,reason:`Invalid cell index at step ${u}`};if(r[e])return{valid:!1,solved:!1,reason:`Revisited cell ${e}`};if(r[e]=1,u>0){const M=t[u-1];if(!mt(M,e,a.size))return{valid:!1,solved:!1,reason:`Non-adjacent step ${M} -> ${e}`};if(s.has(V(M,e)))return{valid:!1,solved:!1,reason:`Wall crossed between ${M} and ${e}`}}const g=i.get(e);if(g!==void 0){if(g!==c)return{valid:!1,solved:!1,reason:`Visited waypoint ${g} out of order (expected ${c})`};c++}}if(t[0]!==a.waypoints[0].cell)return{valid:!1,solved:!1,reason:"Path must start on waypoint 1"};const h=a.waypoints[a.waypoints.length-1];return t[t.length-1]!==h.cell?{valid:!1,solved:!1,reason:`Path must end on waypoint ${h.num}`}:c!==a.waypoints.length+1?{valid:!1,solved:!1,reason:"Missing waypoints"}:{valid:!0,solved:!0}}function vt(a,t){const s=new Map;for(const r of a.waypoints)s.set(r.cell,r.num);let i=0;for(const r of t){const c=s.get(r);c!==void 0&&c===i+1&&(i=c)}return i+1}function hs(a,t){if(t.length===0||t.length>=a.totalCells)return[];const s=t[t.length-1],i=a.waypoints[a.waypoints.length-1].cell;if(s===i)return[];const r=_e(a.walls),c=new Set(t),h=new Map;for(const $ of a.waypoints)h.set($.cell,$.num);const u=vt(a,t),e=a.waypoints.length,g=Fe(s,a.size).sort(($,b)=>$-b),M=[];for(const $ of g){if(c.has($)||r.has(V(s,$)))continue;const b=h.get($);b!==void 0&&(b!==u||b===e&&t.length+1<a.totalCells)||M.push($)}return M}function dt(a){const t=Z[a.tier],s=Math.max(1,Math.floor(a.elapsedSec)),i=Math.max(0,Math.floor(a.backtracks)),r=Math.max(0,Math.floor(a.resets)),c=i===0&&r===0,h=i*180+r*450,u=Math.max(0,t.cleanBonus-h),e=Math.max(8,Math.floor(t.parSec*.45)),g=Math.max(0,s-e),M=t.speedBonus/(t.parSec*2.2),$=Math.max(0,Math.round(t.speedBonus-g*M));return{total:t.baseScore+u+$,base:t.baseScore,cleanBonus:u,speedBonus:$,flawless:c}}const ct="yapp_free_session_v1",De="ttl_signed_in_hint_v1",Ne="yapp_daily_started_v1",Me="yapp_daily_wip_v1",pt="yapp_active_daily_tier_v1";class us{constructor(t={}){this.signedInUser=null,this.authResolved=!1,this.path=[],this.backtracks=0,this.resets=0,this.legTrims=[],this.startedAtMs=0,this.accumulatedMs=0,this.elapsedSec=0,this.solved=!1,this.paused=!1,this.dailyPendingStart=!1,this.lockedCompletion=null,this.earlyFinishNotice=!1,this.now=t.now??(()=>Date.now()),this.dateKey=t.dateKey??ut(new Date(this.now())),this.puzzleNumber=yt(this.dateKey),this.storage=t&&"storage"in t?t.storage??null:typeof localStorage<"u"?localStorage:null,this.session=t&&"session"in t?t.session??null:typeof sessionStorage<"u"?sessionStorage:null,this.dailyStore=new Pt("yapp",{storage:this.storage,now:this.now}),this.studioStore=new Bt({storage:this.storage,now:this.now});const s=Math.floor(this.now()%899999)+1e5;this.freeSeeds={easy:s+13,medium:s+29,hard:s+47},this.tier=t.initialTier??this.pickInitialDailyTier();const i=this.readSignInHint(),r=this.loadFreeSession();t.urlSeed&&Number.isFinite(t.urlSeed)&&t.urlSeed>0?(this.mode="free",this.freeSeeds[this.tier]=Math.floor(t.urlSeed)):t.initialMode?this.mode=t.initialMode:i?this.mode="daily":r?(this.mode="free",this.tier=r.tier,this.freeSeeds[r.tier]=r.seed):this.mode="daily",this.board=this.buildActiveBoard(),this.wallSet=_e(this.board.walls),this.wpByCell=this.buildWaypointMap(this.board),this.loadBoardState(!1),this.mode==="free"&&!t.urlSeed&&r&&r.tier===this.tier&&r.seed===this.board.seed&&this.restoreFreeSnapshot(r)}buildWaypointMap(t){const s=new Map;for(const i of t.waypoints)s.set(i.cell,i.num);return s}readSignInHint(){if(!this.storage)return!1;try{return this.storage.getItem(De)==="1"}catch{return!1}}writeSignInHint(t){if(this.storage)try{t?this.storage.setItem(De,"1"):this.storage.removeItem(De)}catch{}}dailyStartKey(t=this.tier){return`${this.dateKey}:${t}`}readDailyStartMs(t=this.tier){if(!this.storage)return null;try{const s=this.storage.getItem(Ne);if(!s)return null;const r=JSON.parse(s)[this.dailyStartKey(t)];return typeof r=="number"&&Number.isFinite(r)?r:null}catch{return null}}writeDailyStartMs(t,s=this.tier){if(this.storage)try{const i=this.storage.getItem(Ne),r=i?JSON.parse(i):{};r[this.dailyStartKey(s)]=t,this.storage.setItem(Ne,JSON.stringify(r))}catch{}}readActiveDailyTier(){if(!this.session)return null;try{const t=this.session.getItem(pt);if(!t)return null;const s=JSON.parse(t);if(s.dateKey===this.dateKey&&(s.tier==="easy"||s.tier==="medium"||s.tier==="hard"))return s.tier}catch{}return null}saveActiveDailyTier(t){if(this.session)try{this.session.setItem(pt,JSON.stringify({dateKey:this.dateKey,tier:t}))}catch{}}pickInitialDailyTier(){const t=this.dailyStore.getDayCompletions(this.dateKey),s=this.readActiveDailyTier();if(s&&!t[s])return s;for(const i of["easy","medium","hard"])if(!t[i]&&this.readDailyStartMs(i)!==null)return i;return t.easy?t.medium?"hard":"medium":"easy"}readDailyWip(t=this.tier){if(!this.storage)return null;try{const s=this.storage.getItem(Me);if(!s)return null;const r=JSON.parse(s)[this.dailyStartKey(t)];if(r&&Array.isArray(r.path))return{path:r.path.filter(c=>Number.isInteger(c)),backtracks:typeof r.backtracks=="number"?r.backtracks:0,resets:typeof r.resets=="number"?r.resets:0,legTrims:Array.isArray(r.legTrims)?r.legTrims.filter(c=>Number.isInteger(c)&&c>=0):void 0,accumulatedMs:typeof r.accumulatedMs=="number"?r.accumulatedMs:void 0,runningSinceMs:typeof r.runningSinceMs=="number"?r.runningSinceMs:void 0}}catch{}return null}saveDailyWip(t=this.tier){if(!(!this.storage||this.mode!=="daily"||this.solved||this.dailyPendingStart))try{const s=this.storage.getItem(Me),i=s?JSON.parse(s):{};i[this.dailyStartKey(t)]={path:this.path.slice(),backtracks:this.backtracks,resets:this.resets,legTrims:this.legTrims.slice(),accumulatedMs:this.accumulatedMs,runningSinceMs:this.paused?0:this.startedAtMs},this.storage.setItem(Me,JSON.stringify(i))}catch{}}clearDailyWip(t=this.tier){if(this.storage)try{const s=this.storage.getItem(Me);if(!s)return;const i=JSON.parse(s);delete i[this.dailyStartKey(t)],this.storage.setItem(Me,JSON.stringify(i))}catch{}}persistActiveProgress(){this.mode==="daily"?this.saveDailyWip(this.tier):this.saveFreeSession()}loadFreeSession(){if(!this.session)return null;try{const t=this.session.getItem(ct);if(!t)return null;const s=JSON.parse(t);return(s.tier==="easy"||s.tier==="medium"||s.tier==="hard")&&typeof s.seed=="number"&&Array.isArray(s.path)?{tier:s.tier,seed:s.seed,path:s.path.filter(i=>Number.isInteger(i)),backtracks:s.backtracks??0,resets:s.resets??0,legTrims:Array.isArray(s.legTrims)?s.legTrims.filter(i=>Number.isInteger(i)&&i>=0):void 0,elapsedSec:s.elapsedSec??0,solved:!!s.solved}:null}catch{return null}}saveFreeSession(){if(!(!this.session||this.mode!=="free"))try{const t={tier:this.tier,seed:this.board.seed,path:this.path.slice(),backtracks:this.backtracks,resets:this.resets,legTrims:this.legTrims.slice(),elapsedSec:this.elapsedSec,solved:this.solved};this.session.setItem(ct,JSON.stringify(t))}catch{}}restoreFreeSnapshot(t){t.path.length>0&&t.path[0]===this.board.waypoints[0].cell&&(this.path=t.path.slice()),this.backtracks=t.backtracks,this.resets=t.resets;const s=Math.max(1,this.board.waypoints.length-1);this.legTrims=Array.isArray(t.legTrims)&&t.legTrims.length===s?t.legTrims.slice():Array(s).fill(0),this.elapsedSec=t.elapsedSec,this.accumulatedMs=t.elapsedSec*1e3,this.startedAtMs=t.path.length>1?this.now():0,this.solved=t.solved&&ot(this.board,this.path).solved}buildActiveBoard(){const t=this.mode==="daily"?it(this.dateKey):this.freeSeeds[this.tier];return lt(t,this.tier)}loadBoardState(t=!1){this.board=this.buildActiveBoard(),this.wallSet=_e(this.board.walls),this.wpByCell=this.buildWaypointMap(this.board),this.earlyFinishNotice=!1;const s=this.mode==="daily"?this.dailyStore.getCompletion(this.dateKey,this.tier):null;if(s&&(this.signedInUser||!this.authResolved)){this.lockedCompletion=s,this.solved=!0,this.dailyPendingStart=!1,this.backtracks=s.moves,this.resets=s.resets;const i=Math.max(1,this.board.waypoints.length-1);this.legTrims=Array.isArray(s.legTrims)&&s.legTrims.length===i?s.legTrims.slice():Array(i).fill(0),this.elapsedSec=s.elapsedSec,this.path=Array.isArray(s.finalPath)&&s.finalPath.length===this.board.totalCells?s.finalPath.slice():this.board.solution.slice();return}if(this.lockedCompletion=null,this.path=[this.board.waypoints[0].cell],this.backtracks=0,this.resets=0,this.legTrims=Array(Math.max(1,this.board.waypoints.length-1)).fill(0),this.solved=!1,this.paused=!1,this.accumulatedMs=0,this.mode==="daily"){const i=this.readDailyStartMs(this.tier),r=!!(this.signedInUser||!this.authResolved&&this.readSignInHint());if(i!==null&&r){this.dailyPendingStart=!1;const c=this.readDailyWip(this.tier);if(c&&typeof c.accumulatedMs=="number"?(this.accumulatedMs=c.accumulatedMs,c.runningSinceMs&&c.runningSinceMs>0?(this.startedAtMs=c.runningSinceMs,this.paused=!1):(this.startedAtMs=0,this.paused=!0)):(this.accumulatedMs=0,this.startedAtMs=i),this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3)),c&&c.path.length>0&&c.path[0]===this.board.waypoints[0].cell){this.path=c.path.slice(),this.backtracks=c.backtracks,this.resets=c.resets;const h=Math.max(1,this.board.waypoints.length-1);Array.isArray(c.legTrims)&&c.legTrims.length===h&&(this.legTrims=c.legTrims.slice())}}else this.dailyPendingStart=!0,this.startedAtMs=0,this.elapsedSec=0}else{if(this.dailyPendingStart=!1,this.startedAtMs=0,this.elapsedSec=0,t){const i=this.loadFreeSession();i&&i.tier===this.tier&&i.seed===this.board.seed&&this.restoreFreeSnapshot(i)}this.saveFreeSession()}}isDailyGated(){return this.mode==="daily"&&!this.signedInUser}isBoardBlocked(){return this.isDailyGated()||this.mode==="daily"&&this.dailyPendingStart||this.paused}canPause(){return!this.solved&&!this.isDailyGated()&&!(this.mode==="daily"&&this.dailyPendingStart)&&!this.paused&&(this.startedAtMs>0||this.accumulatedMs>0)}hasInProgressAttempt(){return this.solved||this.isDailyGated()||this.mode==="daily"&&this.dailyPendingStart?!1:this.mode==="daily"?this.startedAtMs>0||this.accumulatedMs>0||this.path.length>1:this.path.length>1}pause(){return this.canPause()?(this.startedAtMs>0&&(this.accumulatedMs+=Math.max(0,this.now()-this.startedAtMs),this.startedAtMs=0),this.paused=!0,this.elapsedSec=Math.max(0,Math.floor(this.accumulatedMs/1e3)),this.persistActiveProgress(),!0):!1}resume(){return!this.paused||this.solved||this.isDailyGated()||this.mode==="daily"&&this.dailyPendingStart?!1:(this.paused=!1,this.startedAtMs=this.now(),this.persistActiveProgress(),!0)}getActiveElapsedMs(){return this.startedAtMs>0&&!this.paused&&!this.solved?this.accumulatedMs+Math.max(0,this.now()-this.startedAtMs):this.accumulatedMs}startDailyAttempt(){if(this.mode!=="daily"||!this.signedInUser||!this.dailyPendingStart||this.solved)return!1;const t=this.readDailyStartMs(this.tier),s=t??this.now();return t===null&&this.writeDailyStartMs(s,this.tier),this.dailyPendingStart=!1,this.paused=!1,this.accumulatedMs=0,this.startedAtMs=s,this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3)),this.saveActiveDailyTier(this.tier),this.saveDailyWip(this.tier),!0}setSignedInUser(t){const s=this.signedInUser?.uid??null,i=t?.uid??null;this.authResolved=!0,this.signedInUser=t,this.writeSignInHint(!!t),s!==i&&this.mode==="daily"&&this.loadBoardState(!1)}hydrateCloudCompletions(t){let s=!1;for(const i of["easy","medium","hard"]){const r=t[i];r&&(this.dailyStore.getCompletion(this.dateKey,i)||(this.dailyStore.saveCompletion(r),this.mode==="daily"&&this.tier===i&&(s=!0)))}s&&this.loadBoardState(!1)}setMode(t){return t===this.mode?!1:(this.mode==="daily"&&this.hasInProgressAttempt()&&!this.paused&&this.pause(),this.mode=t,this.loadBoardState(t==="free"),!0)}openDailyTier(t){this.mode="daily",t&&(this.tier=t),this.saveActiveDailyTier(this.tier),this.loadBoardState(!1)}setTier(t){return t===this.tier?!1:(this.mode==="daily"&&this.hasInProgressAttempt()&&!this.paused&&this.pause(),this.tier=t,this.mode==="daily"&&this.saveActiveDailyTier(t),this.loadBoardState(this.mode==="free"),!0)}newFreePuzzle(){this.mode="free",this.freeSeeds[this.tier]=(this.freeSeeds[this.tier]*1664525+1013904223>>>0)%899999+1e5,this.loadBoardState(!1)}clearPath(){return this.isBoardBlocked()||this.mode==="daily"&&this.lockedCompletion||this.path.length<=1&&!this.solved?!1:(this.solved?(this.resets=0,this.backtracks=0,this.legTrims=Array(Math.max(1,this.board.waypoints.length-1)).fill(0),this.startedAtMs=0,this.accumulatedMs=0,this.elapsedSec=0,this.solved=!1):(this.recordLegTrim(),this.resets+=1),this.path=[this.board.waypoints[0].cell],this.earlyFinishNotice=!1,this.persistActiveProgress(),!0)}recordLegTrim(){const t=Math.max(1,this.board.waypoints.length-1);this.legTrims.length!==t&&(this.legTrims=Array(t).fill(0));const s=Math.max(0,Math.min(t-1,this.getNextExpectedWaypoint()-2));this.legTrims[s]=(this.legTrims[s]??0)+1}undoStep(){return this.solved||this.isBoardBlocked()||this.path.length<=1?!1:(this.recordLegTrim(),this.path.pop(),this.backtracks+=1,this.earlyFinishNotice=!1,this.persistActiveProgress(),!0)}tickElapsed(){return!this.solved&&!this.isBoardBlocked()&&(this.startedAtMs>0||this.accumulatedMs>0)&&(this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3))),this.elapsedSec}getNextExpectedWaypoint(){return vt(this.board,this.path)}getLegalNextCells(){return this.solved||this.isBoardBlocked()?[]:hs(this.board,this.path)}getYesterdaySolution(){const t=Lt(this.dateKey),s=lt(it(t),this.tier);return{dateKey:t,board:s}}stepTo(t,s){const i={changed:!1,action:"noop",wonNow:!1,newlyEarned:[]};if(this.solved||this.isBoardBlocked()||t<0||t>=this.board.totalCells)return i;const r=this.path[this.path.length-1];if(t===r)return i;if(this.path.length>=2&&t===this.path[this.path.length-2])return this.recordLegTrim(),this.path.pop(),this.backtracks+=1,this.earlyFinishNotice=!1,this.persistActiveProgress(),{changed:!0,action:"retract",wonNow:!1,newlyEarned:[]};const c=this.path.indexOf(t);if(c!==-1)return s?.allowTrim?(this.recordLegTrim(),this.path=this.path.slice(0,c+1),this.backtracks+=1,this.earlyFinishNotice=!1,this.persistActiveProgress(),{changed:!0,action:"trim",wonNow:!1,newlyEarned:[]}):i;if(mt(r,t,this.board.size))return this.tryAdvanceSingle(t);if(s?.allowCornerBridge){const h=this.board.size,u=Math.floor(r/h),e=r%h,g=Math.floor(t/h),M=t%h;if(Math.abs(u-g)===1&&Math.abs(e-M)===1){const $=u*h+M,b=g*h+e,x=P=>{if(this.path.includes(P)||this.wallSet.has(V(r,P))||this.wallSet.has(V(P,t)))return!1;const z=this.getNextExpectedWaypoint(),T=this.wpByCell.get(P);if(T!==void 0&&T!==z)return!1;const B=T===z?z+1:z,N=this.wpByCell.get(t);return!(N!==void 0&&N!==B)},E=x($),O=x(b);if(E!==O){const P=E?$:b,z=this.tryAdvanceSingle(P);return z.changed&&!z.wonNow?this.tryAdvanceSingle(t):z}}}return i}tryAdvanceSingle(t){const s={changed:!1,action:"noop",wonNow:!1,newlyEarned:[]},i=this.path[this.path.length-1];if(this.wallSet.has(V(i,t)))return s;const r=this.board.waypoints[this.board.waypoints.length-1];if(i===r.cell)return s;const c=this.getNextExpectedWaypoint(),h=this.wpByCell.get(t);if(h!==void 0&&h!==c)return{changed:!1,action:"blocked_waypoint",wonNow:!1,newlyEarned:[]};this.mode==="free"&&this.startedAtMs===0&&(this.startedAtMs=this.now()),this.path.push(t);const u=h===r.num;return this.path.length===this.board.totalCells&&u&&ot(this.board,this.path).solved?(this.earlyFinishNotice=!1,this.finalizeWin(h)):u&&this.path.length<this.board.totalCells?(this.earlyFinishNotice=!0,this.persistActiveProgress(),{changed:!0,action:"early_finish",hitWaypoint:h,wonNow:!1,newlyEarned:[]}):(this.earlyFinishNotice=!1,this.persistActiveProgress(),{changed:!0,action:"advance",hitWaypoint:h,wonNow:!1,newlyEarned:[]})}finalizeWin(t){const s=this.accumulatedMs+(this.startedAtMs>0?Math.max(0,this.now()-this.startedAtMs):0);this.accumulatedMs=s,this.elapsedSec=s>0?Math.max(1,Math.floor(s/1e3)):1,this.solved=!0;const i=Math.max(1,this.elapsedSec),r=dt({elapsedSec:i,backtracks:this.backtracks,resets:this.resets,tier:this.tier});let c=[];if(this.mode==="daily"&&this.signedInUser&&!this.lockedCompletion){const h={dateKey:this.dateKey,tier:this.tier,moves:this.backtracks,optimal:0,elapsedSec:i,resets:this.resets,score:r.total,completedAt:new Date(this.now()).toISOString(),finalPath:this.path.slice(),legTrims:this.legTrims.slice()};this.dailyStore.saveCompletion(h),this.clearDailyWip(this.tier),this.lockedCompletion=h;const u=this.getSweepCount()===3;c=this.studioStore.recordDailyCompletion({gameId:"yapp",dateKey:this.dateKey,tier:this.tier,moves:this.backtracks,optimal:0,elapsedSec:i,resets:this.resets,undos:this.backtracks,isTripleSweep:u}).newlyEarned}return this.saveFreeSession(),{changed:!0,action:"advance",hitWaypoint:t,wonNow:!0,flawless:r.flawless,newlyEarned:c}}getScorePreview(){const t=this.lockedCompletion?.elapsedSec??Math.max(1,this.elapsedSec),s=this.lockedCompletion?.moves??this.backtracks,i=this.lockedCompletion?.resets??this.resets;return dt({elapsedSec:t,backtracks:s,resets:i,tier:this.tier})}getStudioState(){return this.studioStore.getState()}getDayCompletions(){return this.dailyStore.getDayCompletions(this.dateKey)}getSweepCount(){const t=this.dailyStore.getDayCompletions(this.dateKey);return(t.easy?1:0)+(t.medium?1:0)+(t.hard?1:0)}getNextUnfinishedDailyTier(){const t=this.getDayCompletions();for(const s of["easy","medium","hard"])if(!t[s])return s;return null}getSpec(){return Z[this.tier]}}const ys='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>';function We(a,t){const s=Math.floor(a/t);return{x:a%t*100+50,y:s*100+50}}function fs(a,t){return a.length===0?"":a.map((s,i)=>{const{x:r,y:c}=We(s,t);return`${i===0?"M":"L"} ${r} ${c}`}).join(" ")}function qe(a){const{board:t,path:s,solved:i,nextExpectedWp:r,hintCell:c,blockedCell:h,interactive:u,gradId:e}=a,g=t.size,M=g*100,$=7,b=100-$*2,x=g>=7?14:16,E=new Set(s),O=s[s.length-1]??-1,P=new Map;for(const k of t.waypoints)P.set(k.cell,k.num);const z=t.waypoints.length,T=g>=7?38:g===6?42:46,B=T+14,N=Math.max(8,Math.round(T*.24)),ee=g>=7?26:28,w=g>=7?26:28,_=g>=7?12:13,C=[];for(let k=0;k<t.totalCells;k++){const L=Math.floor(k/g),q=k%g,D=["yapp-cell-rect",E.has(k)?"visited":"",k===O&&!i?"head":"",c===k?"hint-target":"",h===k?"blocked-flash":""].filter(Boolean).join(" ");C.push(`<rect class="${D}" x="${q*100+$}" y="${L*100+$}" width="${b}" height="${b}" rx="${x}" ${u?`data-cell="${k}"`:""} />`)}const I=fs(s,g),G=s.length>=2?`
        <path class="yapp-ribbon-glow" d="${I}" stroke-width="${B}" />
        <path class="yapp-ribbon-core ${i?"is-solved":""}" d="${I}" stroke="url(#${e})" stroke-width="${T}" />
        <path class="yapp-ribbon-sheen" d="${I}" stroke-width="${N}" />
      `:"";let K="";if(!i&&O>=0){const k=We(O,g);K=`<circle class="yapp-head-halo" cx="${k.x}" cy="${k.y}" r="${ee+9}" />`}const Y=t.walls.map(([k,L])=>{const q=Math.floor(k/g),D=k%g;if(L-k===1){const J=(D+1)*100,ge=q*100+8,le=(q+1)*100-8;return`
          <line class="yapp-wall-shadow" x1="${J}" y1="${ge}" x2="${J}" y2="${le}" stroke-width="${_+6}" />
          <line class="yapp-wall-bar" x1="${J}" y1="${ge}" x2="${J}" y2="${le}" stroke-width="${_}" />
        `}const j=(q+1)*100,ie=D*100+8,se=(D+1)*100-8;return`
        <line class="yapp-wall-shadow" x1="${ie}" y1="${j}" x2="${se}" y2="${j}" stroke-width="${_+6}" />
        <line class="yapp-wall-bar" x1="${ie}" y1="${j}" x2="${se}" y2="${j}" stroke-width="${_}" />
      `}).join(""),te=t.waypoints.map(k=>{const{x:L,y:q}=We(k.cell,g),D=E.has(k.cell),j=!i&&k.num===r,ie=k.num===z;return`
        <g>
          <circle class="${["yapp-wp-circle",i?"solved-node":D?"visited":j?"next-target":"",ie&&!i?"final-goal":""].filter(Boolean).join(" ")}" cx="${L}" cy="${q}" r="${ee}" />
          <text class="${`yapp-wp-text ${i?"solved-node":""}`}" x="${L}" y="${q}" font-size="${w}">${k.num}</text>
        </g>
      `}).join(""),H=u?Array.from({length:t.totalCells},(k,L)=>{const q=Math.floor(L/g);return`<rect x="${L%g*100}" y="${q*100}" width="100" height="100" fill="transparent" data-hit-cell="${L}" />`}).join(""):"";return`
    <svg class="yapp-svg" viewBox="0 0 ${M} ${M}" role="img" aria-label="Y.A.P.P. ${g} by ${g} continuous path puzzle">
      <defs>
        <linearGradient id="${e}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ea580c" />
          <stop offset="52%" stop-color="#f59e0b" />
          <stop offset="100%" stop-color="#fde047" />
        </linearGradient>
      </defs>
      <g class="yapp-layer-cells">${C.join("")}</g>
      <g class="yapp-layer-ribbon">${G}</g>
      <g class="yapp-layer-head">${K}</g>
      <g class="yapp-layer-walls">${Y}</g>
      <g class="yapp-layer-nodes">${te}</g>
      ${H?`<g class="yapp-layer-hits">${H}</g>`:""}
    </svg>
  `}function ms(a){Et(a,a.closest(".yapp-page")??a,".yapp-stage");const t=new URLSearchParams(window.location.search),s=t.get("seed"),i=t.get("tier"),r=i==="easy"||i==="medium"||i==="hard"?i:"easy",c=ps(s),h=ut(),u=yt(h),e=new us({dateKey:h,initialTier:r,urlSeed:c&&Number.isFinite(c)&&c>0?c:null});let g=!1,M=!1,$=null,b=null,x=[],E=null,O=!1,P=!0,z=0,T=null,B=!1,N=!1,ee="puzzle",w=!1,_=!1,C=!1,I="",G="robohash",K={},Y=!1,te=null,H=!1,k="yapp",L=!1,q=0,D=null;function j(n,d,y){if(!e.hasInProgressAttempt()){y();return}const l=e.paused;l||e.pause(),D={isDaily:e.mode==="daily",currentTierLabel:Z[e.tier].label,destLabel:n,actionLabel:d,wasPaused:l,onConfirm:y},o()}function ie(){if(!D)return;const n=!D.wasPaused;D=null,n&&e.resume(),o()}let se=[],J=null,ge=!1,le=null,oe=null,ne=!1,$e=0,ke=null,Ce=null,xe=null,Te=null,ve=!1,R=1,de=null,X=!1,ae=-1,Ue=!1,ze=!1,Ye=null,ce=0;function bt(){return`${e.mode}:${e.tier}:${e.board.seed}`}function Pe(){const n=bt();Ye!==n&&(Ye=n,A("game_started",{game_id:"yapp",mode:e.mode,tier:e.tier,date_key:h,seed:e.board.seed}))}function pe(){de!==null&&(window.clearInterval(de),de=null)}function F(n=!1){const d=oe!==null||ne;$e++,oe=null,ne=!1,d&&(n?o():(a.querySelectorAll(".hint-target").forEach(y=>y.classList.remove("hint-target")),a.querySelector("#btnHint")?.classList.remove("is-hinting")))}async function Ge(){if(e.solved||e.isBoardBlocked())return;if(ne){F(!0);return}const n=e.getLegalNextCells();if(n.length===0){U.play("undo"),ke="Dead end from here — drag back or tap an earlier square to re-route.",Ce!==null&&window.clearTimeout(Ce),Ce=window.setTimeout(()=>{ke=null,Ce=null,o()},2800),o();return}const d=++$e;ne=!0,ke=null,ce+=1,A("hint_used",{game_id:"yapp",mode:e.mode,tier:e.tier,move_count:Math.max(0,e.path.length-1)}),U.play("select");for(let y=0;y<n.length;y++)if(d!==$e||(oe=n[y],o(),await new Promise(l=>window.setTimeout(l,950)),d!==$e))return;d===$e&&(oe=null,ne=!1,o())}function St(n){n.length!==0&&(se=[...se,...n],J!==null&&window.clearTimeout(J),J=window.setTimeout(()=>{se=[],J=null,o()},4600))}function Oe(){e.startDailyAttempt()&&(ce=0,Pe(),U.play("select"),ge=!0,le!==null&&window.clearTimeout(le),le=window.setTimeout(()=>{ge=!1,le=null,document.getElementById("yappClock")?.classList.remove("timer-flash")},1150),o())}async function wt(){if(!b)return;I=b.name,G=Rt(b.photoUrl),te=null,Y=!1,C=!0,o();const n=await Promise.all(et.map(async d=>[d,await tt(b.uid,d)]));K=Object.fromEntries(n),o()}async function he(n=!1){const d=++z;P=!0,o();const y=await Yt({gameId:"yapp",dateKey:h,tier:e.tier,currentUid:e.signedInUser?.uid??null,forceServer:n});d===z&&(x=y.entries,E=y.stats??null,O=y.live,P=!1,o())}function He(){if(!e.solved)return null;const n=e.getScorePreview(),d=e.lockedCompletion?.elapsedSec??e.elapsedSec,y=e.lockedCompletion?.moves??e.backtracks,l=e.lockedCompletion?.resets??e.resets,m=e.lockedCompletion?.legTrims&&e.lockedCompletion.legTrims.length>0?e.lockedCompletion.legTrims:e.legTrims,v=x.find(Q=>Q.isCurrentUser)?.rank??null,S=Z[e.tier];return{gameId:"yapp",mode:e.mode,puzzleNumber:u,dateKey:h,tier:e.tier,seed:e.board.seed,gridLabel:S.shortLabel,waypoints:e.board.waypoints.length,backtracks:y,resets:l,elapsedSec:d,score:n.total,legTrims:m,dayCompletions:e.getDayCompletions(),community:e.mode==="daily"?{rank:v,stats:E}:void 0}}Dt(async(n,d)=>{if(g=d,b=n,Gt(n?.uid??null,{provider:n?.provider}),e.setSignedInUser(n?{uid:n.uid,email:n.email,name:n.name,photoUrl:n.photoUrl,nameIsGenerated:n.nameIsGenerated,photoIsGenerated:n.photoIsGenerated,provider:n.provider}:null),n){const y=await Ot(n.uid,"yapp",h);e.hydrateCloudCompletions(y),!t.get("seed")&&e.mode==="free"&&e.path.length<=1&&e.setMode("daily")}else C=!1;!Ue&&d&&(Ue=!0,A("game_viewed",{game_id:"yapp",mode:e.mode,tier:e.tier,signed_in:!!n})),await he()});function $t(n,d){X=!1,ae=-1,B=!0,U.play(n?"perfect":"win"),St(d);const y=e.getScorePreview(),l=e.lockedCompletion?.elapsedSec??e.elapsedSec,m=e.lockedCompletion?.moves??e.backtracks;A("game_completed",{game_id:"yapp",mode:e.mode,tier:e.tier,date_key:h,moves:m,par:0,elapsed_sec:l,undos:m,resets:e.lockedCompletion?.resets??e.resets,hints_used:ce,score:y.total,is_optimal:n,is_triple_sweep:e.mode==="daily"&&e.getSweepCount()===3,is_deal_of_the_day:e.mode==="daily"});for(const v of d)A("achievement_unlocked",{game_id:"yapp",achievement_id:v.id,scope:v.scope,studio_streak:e.getStudioState().currentStreak});if(e.mode==="daily"&&e.signedInUser?.uid){const v=e.tier;T=f("score_posting"),o(),zt({gameId:"yapp",dateKey:h,tier:v,movesLog:e.path.slice(),elapsedSec:e.lockedCompletion?.elapsedSec??e.elapsedSec,undos:e.backtracks,resets:e.resets}).then(async S=>{A("score_submitted",{game_id:"yapp",tier:v,rank:S.rank??0,score:S.score??y.total,already_locked:!!S.alreadyLocked,ok:S.ok}),!S.ok&&S.error&&console.warn("[yapp] score submit failed:",S.error),T=S.ok?S.alreadyLocked?f("score_recorded"):S.rank?f("score_posted_rank",{rank:S.rank}):f("score_posted"):f("score_sync_retry"),o(),await he(!0)})}}function ue(n,d){F(!1);const y=e.stepTo(n,d);if(!y.changed){y.action==="blocked_waypoint"&&(U.play("undo"),xe=n,Te!==null&&window.clearTimeout(Te),Te=window.setTimeout(()=>{xe=null,Te=null,Be()},380),Be());return}if(y.wonNow){Pe(),$t(!!y.flawless,y.newlyEarned),o();return}y.action==="advance"&&Pe(),y.action==="retract"||y.action==="trim"?U.play("retract"):y.hitWaypoint!==void 0?U.playWaypoint(y.hitWaypoint):U.play("step"),X?Be():o()}function Be(){const n=a.querySelector("#yappBoardWrap");if(!n){o();return}const d=n.querySelector(".yapp-svg");if(d){const re=qe({board:e.board,path:e.path,solved:e.solved,nextExpectedWp:e.getNextExpectedWaypoint(),hintCell:oe,blockedCell:xe,interactive:!e.solved&&!e.isBoardBlocked(),gradId:"yappRibbonGrad"}),ye=document.createElement("template");ye.innerHTML=re.trim();const Ae=ye.content.firstElementChild;Ae&&d.replaceWith(Ae)}const y=a.querySelector("#yappCellsVal");y&&(y.textContent=`${e.path.length}/${e.board.totalCells}`);const l=a.querySelector("#yappTrimsVal");l&&(l.textContent=String(e.backtracks));const m=a.querySelector("#yappProgressFill");if(m){const re=Math.round(e.path.length/e.board.totalCells*100);m.style.width=`${re}%`}const v=a.querySelector("#yappNoticeSlot");if(v){const re=e.board.totalCells-e.path.length,ye=e.earlyFinishNotice?`Fill all ${re} remaining ${re===1?"square":"squares"} before finishing on #${e.board.waypoints.length} — drag back to re-route.`:ke??"";v.innerHTML=ye?`<div class="yapp-notice-pill">${ye}</div>`:""}const S=a.querySelector("#btnUndo");S&&(S.disabled=e.solved||e.isBoardBlocked()||e.path.length<=1);const Q=a.querySelector("#btnClear");Q&&(Q.disabled=e.isBoardBlocked()||e.solved&&e.mode==="daily"||e.path.length<=1&&!e.solved)}function Re(n,d){const y=a.querySelector("#yappBoardWrap .yapp-svg");if(!y)return null;const l=y.getBoundingClientRect();if(l.width<=0||l.height<=0)return null;const m=(n-l.left)/l.width,v=(d-l.top)/l.height;if(m<0||m>=1||v<0||v>=1)return null;const S=Math.floor(m*e.board.size),Q=Math.floor(v*e.board.size);return S<0||S>=e.board.size||Q<0||Q>=e.board.size?null:Q*e.board.size+S}function kt(){if(!H)return"";const n=e.getStudioState(),d=k==="yapp"?It("yapp"):Ee;return`
      <div class="yapp-modal-backdrop" id="cabinetBackdrop" role="dialog" aria-modal="true" aria-label="Three Ten Labs Achievements">
        <div class="yapp-modal-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <span class="tag">Three Ten Trophy Cabinet</span>
              <h2 style="margin:4px 0 0;font-size:1.25rem;">${d.filter(l=>!!n.earnedIds[l.id]).length}/${d.length} Earned · ${n.currentStreak}-day Studio Streak</h2>
            </div>
            <button type="button" class="yp-pill" id="btnCloseCabinet" aria-label="Close achievements">✕</button>
          </div>
          <div style="margin:6px 0 -4px;text-align:right;">
            <a href="${Ie(Le(),"/stats/")}#trophies" style="font-size:0.8rem;font-weight:700;text-decoration:none;color:var(--cyan-ink);">${p(f("view_full_stats"))}</a>
          </div>
          <div class="yp-mode-tabs" style="margin-top:14px;">
            <button type="button" class="yp-mode-tab ${k==="yapp"?"active":""}" id="cabTabYapp">Y.A.P.P. & Studio</button>
            <button type="button" class="yp-mode-tab ${k==="all"?"active":""}" id="cabTabAll">All Three Ten (${Ee.length})</button>
          </div>
          <div class="yapp-cab-grid">
            ${d.map(l=>{const m=!!n.earnedIds[l.id];return`
                  <div class="yapp-cab-item ${m?"earned":""}">
                    ${Xe(l,m,54)}
                    <div class="yapp-cab-name">${p(l.name)}</div>
                    <div class="yapp-cab-desc">${p(m?l.flavor:l.criteria)}</div>
                  </div>
                `}).join("")}
          </div>
        </div>
      </div>
    `}function Mt(){return!C||!b?"":`
      <div class="yapp-modal-backdrop" id="profileBackdrop" role="dialog" aria-modal="true" aria-label="${p(f("profile_title"))}">
        <div class="yapp-modal-card" style="max-width:440px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px;">
            <div>
              <span class="tag">${p(f("profile_kicker"))}</span>
              <h2 style="margin:4px 0 0;font-size:1.2rem;">${p(f("profile_title"))}</h2>
            </div>
            <button type="button" class="yp-pill" id="btnCloseProfile" aria-label="${p(f("close"))}">✕</button>
          </div>
          ${rs(b.provider,b.email)}
          <label style="display:block;font-size:0.82rem;font-weight:700;margin-bottom:6px;" for="yappHandleInput">${p(f("profile_handle_label"))}</label>
          <input id="yappHandleInput" type="text" maxlength="25" value="${p(I)}" style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid var(--line-strong);font-size:0.95rem;margin-bottom:4px;" />
          <div style="font-size:0.78rem;color:var(--muted);margin-bottom:14px;">${p(f("profile_shared_hint"))}</div>

          <div style="font-size:0.82rem;font-weight:700;margin-bottom:8px;">${p(f("profile_avatar_style"))}</div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px;">
            ${et.map(n=>{const d=K[n]??b.photoUrl;return`
                <button type="button" data-avatar-style="${n}" class="yapp-avatar-choice ${G===n?"active":""}">
                  <img src="${p(d)}" alt="${n}" width="44" height="44" style="border-radius:50%;" />
                  <span style="font-size:0.7rem;font-weight:700;text-transform:capitalize;">${n}</span>
                </button>
              `}).join("")}
          </div>

          ${te?`<div style="color:#b91c1c;font-size:0.82rem;font-weight:700;margin-bottom:10px;">${p(te)}</div>`:""}
          <div style="display:flex;justify-content:flex-end;gap:8px;">
            <button type="button" class="yp-pill" id="btnCancelProfile">${p(f("cancel"))}</button>
            <button type="button" class="yp-btn yp-btn-amber" id="btnSaveProfile" ${Y?"disabled":""}>${p(Y?f("saving"):f("profile_save"))}</button>
          </div>
        </div>
      </div>
    `}function _t(){return se.length===0?"":`
      <div class="yapp-toast-stack" aria-live="polite">
        ${se.map(n=>`
              <div class="yapp-toast">
                ${Xe(n,!0,40)}
                <div>
                  <div style="font-size:0.68rem;font-family:var(--font-mono);color:#fde047;text-transform:uppercase;letter-spacing:0.1em;font-weight:800;">Achievement Unlocked</div>
                  <div style="font-weight:800;font-size:0.9rem;">${p(n.name)}</div>
                </div>
              </div>
            `).join("")}
      </div>
    `}function Ct(){const n=e.isDailyGated(),d=e.mode==="daily"&&!n&&g&&e.dailyPendingStart&&!e.solved,y=e.getSpec();if(n&&g)return ze||(ze=!0,A("dotd_cta_shown",{game_id:"yapp",tier:e.tier})),`
        <div class="yapp-board-overlay">
          <div class="yapp-overlay-card">
            <div class="yapp-overlay-kicker">${p(f("daily_num",{n:u}))}</div>
            <h3>${p(f("sign_in_for_daily"))}</h3>
            <p>${p(f("daily_gate_sub"))}</p>
            ${$?`<div style="color:#fca5a5;font-size:0.8rem;margin-bottom:10px;">${p($)}</div>`:""}
            <div class="yapp-overlay-actions" style="grid-template-columns:1fr;">
              <button type="button" class="yp-btn yp-btn-dark" id="btnSignInApple" ${M?"disabled":""}>${p(M?f("signing_in"):f("sign_in_apple"))}</button>
              <button type="button" class="yp-btn yp-btn-light" id="btnSignInGoogle" ${M?"disabled":""}>${p(M?f("signing_in"):f("sign_in_google"))}</button>
              <button type="button" class="yp-btn" id="btnSwitchFreeGate">${p(f("play_free_instead"))}</button>
            </div>
          </div>
        </div>
      `;if(d)return`
        <div class="yapp-board-overlay">
          <div class="yapp-overlay-card">
            <div class="yapp-overlay-kicker">${p(f("daily_num",{n:u}))} · ${p(me(e.tier))}</div>
            <h3>${y.shortLabel}</h3>
            <p>${y.waypoints} waypoints · ${y.walls} walls</p>
            <div class="yapp-overlay-actions">
              <button type="button" class="yp-btn yp-btn-amber" id="btnStartDaily" style="width:100%;padding:12px 18px;font-size:0.95rem;">${p(f("start_daily",{tier:me(e.tier)}))}</button>
            </div>
          </div>
        </div>
      `;if(e.paused&&!e.solved&&!D)return`
        <div class="ttl-pause-overlay">
          <div class="ttl-pause-box">
            <span class="tag"><span class="status-dot" aria-hidden="true"></span>${e.mode==="daily"?`Daily #${u} · ${y.label}`:`Free Play · ${y.label}`}</span>
            <h2>${p(f("paused"))}</h2>
            <p><strong>${we(e.elapsedSec)}</strong></p>
            <button type="button" class="ttl-pause-resume-btn" id="btnResumeGame">${is} ${p(f("resume"))}</button>
          </div>
        </div>
      `;if(e.solved&&B){const l=e.getScorePreview(),m=e.lockedCompletion?.elapsedSec??e.elapsedSec,v=e.lockedCompletion?.moves??e.backtracks,S=e.mode==="daily"?e.getNextUnfinishedDailyTier():null;return`
        <div class="yapp-board-overlay">
          <div class="yapp-overlay-card">
            <div class="yapp-overlay-kicker">${l.flawless?"★ FLAWLESS SINGLE STROKE!":"CIRCUIT COMPLETE!"}</div>
            <div class="yapp-overlay-score">${l.total.toLocaleString()} pts</div>
            <div class="yapp-overlay-meta">
              Time ${we(m)} · ${v===0?"0 Trims":`${v} ${v===1?"Trim":"Trims"}`}
            </div>
            ${T?`<div class="yapp-overlay-status">${p(T)}</div>`:""}
            <div class="yapp-overlay-actions">
              ${e.mode==="daily"&&S?`<button type="button" class="yp-btn yp-btn-amber" id="btnNextDaily">${p(f("play_tier",{tier:me(S)}))}</button>`:e.mode==="free"?`<button type="button" class="yp-btn yp-btn-amber" id="btnNewFreeWin">${p(f("next_board"))}</button>`:""}
              <button type="button" class="yp-btn ttl-inline-share-btn" id="btnCopyShare">${st} ${p(f("share_result"))}</button>
              <button type="button" class="yp-btn" id="btnDismissVictory">${p(f("view_board"))}</button>
            </div>
          </div>
        </div>
      `}return""}function xt(){if(e.mode!=="daily")return"";const n=e.getYesterdaySolution(),d=Z[e.tier],y=n.board.solution.slice(0,Math.max(1,Math.min(R,n.board.totalCells)));return`
      <div class="yp-card">
        <div class="yp-card-head" style="margin-bottom:${ve?"8px":"0"};">
          <div>
            <h2>${p(f("yesterday_solution"))}</h2>
            <div style="font-size:0.76rem;color:var(--muted);">${n.dateKey} · ${p(me(e.tier))} ${d.shortLabel}</div>
          </div>
          <button type="button" class="yp-pill" id="btnToggleYest">${p(ve?f("hide"):f("replay"))}</button>
        </div>
        ${ve?`
              <div class="yp-yest-box">
                <div class="yp-yest-svg-wrap">
                  ${qe({board:n.board,path:y,solved:y.length===n.board.totalCells,nextExpectedWp:n.board.waypoints.length+1,hintCell:null,blockedCell:null,interactive:!1,gradId:"yappYestGrad"})}
                </div>
                <div class="yp-yest-controls">
                  <button type="button" class="yp-stage-btn" id="btnYestPlay">${de!==null?"⏸ Pause":"▶ Play"}</button>
                  <span style="font-family:var(--font-mono);font-size:0.75rem;color:#cbd5e1;">${y.length}/${n.board.totalCells}</span>
                  <button type="button" class="yp-stage-btn" id="btnYestFull">Full</button>
                </div>
              </div>
            `:""}
      </div>
    `}function Ke(){const n=e.getStudioState().earnedIds,d=Ee.filter(y=>!!n[y.id]).length;return`<button type="button" class="yp-pill" id="btnOpenCabinet" style="padding:4px 9px;font-size:0.74rem;">🏆 ${p(f("badges"))} ${d}/${Ee.length}</button>`}function Tt(){if(e.mode==="free")return`
        <div class="yp-card yp-free-hook">
          <div style="font-family:var(--font-mono);font-size:0.68rem;letter-spacing:0.12em;text-transform:uppercase;color:#fbbf24;font-weight:800;">${p(f("free_play"))}</div>
          <h2 style="margin:4px 0 0;font-size:1.05rem;color:#fff;">${p(f("daily_num",{n:u}))}</h2>
          <p>${p(f("free_practice_sub",{n:u,done:e.getSweepCount()}))}</p>
          <button type="button" class="yp-btn yp-btn-amber" id="btnHookToDaily" style="width:100%;">${p(f("play_daily_num",{n:u}))}</button>
          <div style="margin-top:10px;">${Ke()}</div>
        </div>
      `;const n=e.getSpec();return`
      <div class="yp-card">
        <div class="yp-card-head">
          <div>
            <h2>${p(f("stats_standings"))}</h2>
            <div style="font-size:0.76rem;color:var(--muted);">${p(f("daily_num",{n:u}))} · ${p(me(e.tier))} ${n.shortLabel}</div>
          </div>
          <div class="yp-card-head-tools">
            <span class="tag">${ns(O,Ft())}</span>
            ${Ke()}
          </div>
        </div>
        ${P?`<div style="font-size:0.84rem;color:var(--muted);padding:12px 0;text-align:center;">${p(f("loading_standings"))}</div>`:x.length===0?`<div style="font-size:0.84rem;color:var(--muted);padding:12px 0;text-align:center;">${p(f("no_clears_yet"))}</div>`:`
                <div class="yp-lb-list">
                  ${x.slice(0,12).map(d=>`
                        <div class="yp-lb-row ${d.isCurrentUser?"is-me":""}">
                          <div class="yp-lb-rank">#${d.rank}</div>
                          <img class="yp-lb-avatar" src="${p(d.avatar||"/img/yapp/icon.svg")}" alt="" width="28" height="28" />
                          <div style="min-width:0;">
                            <div class="yp-lb-name">${p(d.displayName)}${d.isCreator?'<span class="yp-creator-tag">LAB</span>':""}</div>
                            <div class="yp-lb-detail">${p(d.detail)}</div>
                          </div>
                          <div class="yp-lb-score">${d.score.toLocaleString()}</div>
                        </div>
                      `).join("")}
                </div>
              `}
      </div>
    `}function o(){os({user:b?{name:b.name,photoUrl:b.photoUrl,nameIsGenerated:b.nameIsGenerated}:null,authResolved:g,onOpenProfile:wt,onSignIn:()=>{$=null,e.openDailyTier(),o()},onSignOut:async()=>{await qt(),T=null,B=!1,o()}});const n=e.getSpec(),d=e.getDayCompletions(),y=e.getSweepCount(),l=e.getStudioState(),m=!!(e.signedInUser||!g),v=e.isBoardBlocked(),S=e.isDailyGated(),Q=e.mode==="daily"&&!S&&g&&e.dailyPendingStart&&!e.solved,re=e.lockedCompletion?.elapsedSec??e.elapsedSec,ye=e.lockedCompletion?.moves??e.backtracks,Ae=Math.round(e.path.length/e.board.totalCells*100),je=e.board.totalCells-e.path.length,Ve=e.earlyFinishNotice?`Fill all ${je} remaining ${je===1?"square":"squares"} before finishing on #${e.board.waypoints.length} — drag back to re-route.`:ke??"";a.innerHTML=`
      <header class="yapp-header ttl-game-head">
        <div class="yapp-brand">
          <div class="ttl-game-title">
              <img class="yapp-brand-icon" src="/img/yapp/icon.svg" alt="Y.A.P.P." width="52" height="52" />
              <div>
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>04 / Daily Path Puzzle</span>
                <h1>Y.A.P.P.</h1>
              </div>
            </div>
          <p>Yet Another Path Puzzle · Draw one unbroken line from 1 to ${n.waypoints} without crossing walls, visiting every square.</p>
        </div>

        <div class="yapp-header-actions ttl-game-tools">
          <button type="button" class="yp-pill" id="btnOpenTutorial" aria-label="${p(f("how_to_play"))}" title="Animated How to Play guide">${Xt()}</button>
          ${e.mode==="free"?`<button type="button" class="yp-pill" id="btnNewFreeHead">${Qt("New","Board")}</button>`:""}
          <button type="button" class="yp-pill" id="btnMute" aria-label="${U.isMuted()?"Unmute sound":"Mute sound"}" title="${U.isMuted()?"Unmute sound":"Mute sound"}">
            ${Zt(U.isMuted())}
          </button>
        </div>
      </header>

      <!-- Mobile Above-the-Board Mode & Difficulty Switcher (shown <= 960px) -->
      <div class="ttl-mobile-switcher" aria-label="Puzzle mode and difficulty">
        <div class="ttl-ms-top">
          <div class="ttl-ms-modes">
            <button type="button" class="ttl-ms-mode ${e.mode==="daily"?"active":""}" data-mode="daily">${es(f("daily_num",{n:u}),!e.signedInUser)}</button>
            <button type="button" class="ttl-ms-mode ${e.mode==="free"?"active":""}" data-mode="free">${p(f("free_play"))}</button>
          </div>
          <span class="ttl-ms-meta">${e.mode==="daily"?`${y}/3`:rt(e.board.seed)}</span>
        </div>
        <div class="ttl-ms-tiers">
          ${["easy","medium","hard"].map(W=>{const Se=e.mode==="daily"&&m?d[W]:null;return`
                <button type="button" class="ttl-ms-tier ${e.tier===W?"active":""} ${Se?"done":""}" data-tier="${W}">
                  <span>${p(me(W))}</span>
                  ${Se?"<span>✓</span>":`<span style="opacity:0.7;">${Z[W].shortLabel}</span>`}
                </button>
              `}).join("")}
        </div>
      </div>

      <div class="yapp-shell">
        <section class="yapp-stage" aria-label="Y.A.P.P. continuous path puzzle board">
          <div class="yapp-goal-strip">
            <span><strong>Goal:</strong> Connect <strong>1 → ${n.waypoints}</strong> in one unbroken line · <strong>Fill every square</strong> · Drag back to erase</span>
          </div>

          <div class="yapp-stage-bar">
            <div class="yapp-metrics">
              <div class="yapp-metric">
                <span class="yapp-metric-label">${p(f("cells"))}</span>
                <span class="yapp-metric-val amber" id="yappCellsVal">${e.path.length}/${e.board.totalCells}</span>
              </div>
              <div class="yapp-metric">
                <span class="yapp-metric-label">${p(f("trims"))}</span>
                <span class="yapp-metric-val" id="yappTrimsVal">${ye}</span>
              </div>
              <div class="yapp-metric">
                <span class="yapp-metric-label">${p(f("time"))}</span>
                <span class="ttl-time-row">
                  <span class="yapp-metric-val ${ge?"timer-flash":""}" id="yappClock">${we(re)}</span>
                  ${e.canPause()?`<button type="button" class="ttl-pause-mini-btn" id="btnPauseGame" aria-label="${p(f("pause"))}" title="${p(f("pause"))}">${Jt}</button>`:'<span class="ttl-pause-slot" aria-hidden="true"></span>'}
                </span>
              </div>
            </div>
            <div class="yapp-stage-actions">
              <button type="button" class="yp-stage-btn ${ne?"is-hinting":""}" id="btnHint" ${e.solved||v?"disabled":""}>${ys} ${p(ne?f("stop"):f("hint"))}</button>
              <button type="button" class="yp-stage-btn" id="btnUndo" ${e.solved||v||e.path.length<=1?"disabled":""}>↶ ${p(f("step"))}</button>
              <button type="button" class="yp-stage-btn" id="btnClear" ${v||e.solved&&e.mode==="daily"||e.path.length<=1&&!e.solved?"disabled":""}>↺ ${p(f("clear"))}</button>
            </div>
          </div>

          <div id="yappNoticeSlot">${Ve?`<div class="yapp-notice-pill">${Ve}</div>`:""}</div>

          <div class="yapp-board-wrap ${Q||S&&g||e.paused?"is-masked":""}" id="yappBoardWrap">
            ${qe({board:e.board,path:e.path,solved:e.solved,nextExpectedWp:e.getNextExpectedWaypoint(),hintCell:oe,blockedCell:xe,interactive:!e.solved&&!v,gradId:"yappRibbonGrad"})}
            ${Ct()}
          </div>

          <div class="yapp-progress-bar" aria-hidden="true">
            <div class="yapp-progress-fill" id="yappProgressFill" style="width:${Ae}%;"></div>
          </div>

          <div class="yapp-board-foot">
            <span>Drag across squares · Tap earlier square to trim · Arrow keys / WASD</span>
            ${e.solved&&!B?'<button type="button" class="yp-stage-btn" id="btnShowResult">Show Score Summary</button>':e.mode==="free"?"":`<span>Next Daily in <strong id="yappCountdown" style="color:#fde68a;font-family:var(--font-mono);">${Qe(Ze())}</strong></span>`}
          </div>
        </section>

        <aside class="yapp-side">
          <div class="yp-card yp-card-mode-desktop">
            <div class="yp-mode-tabs">
              <button type="button" class="yp-mode-tab ${e.mode==="daily"?"active":""}" data-mode="daily">${e.signedInUser?"":"🔒 "}${p(f("daily_num",{n:u}))}</button>
              <button type="button" class="yp-mode-tab ${e.mode==="free"?"active":""}" data-mode="free">${p(f("free_play"))}</button>
            </div>

            <div class="yp-tier-grid">
              ${["easy","medium","hard"].map(W=>{const Se=Z[W],fe=e.mode==="daily"&&m?d[W]:null;return`
                    <button type="button" class="yp-tier-btn ${e.tier===W?"active":""} ${fe?"done":""}" data-tier="${W}">
                      <span class="yp-tier-name">${p(me(W))}</span>
                      <span class="yp-tier-sub">${fe?`✓ ${we(fe.elapsedSec)}`:Se.shortLabel}</span>
                    </button>
                  `}).join("")}
            </div>

            <div class="yp-meta-row">
              ${e.mode==="daily"?`<span>Daily Sweep <strong>${y}/3</strong></span><span>Streak <strong>${l.currentStreak}d</strong></span>`:`<span>Seed <strong>${rt(e.board.seed)}</strong></span>`}
            </div>
          </div>

          ${e.solved?(()=>{const W=e.getScorePreview(),Se=e.lockedCompletion?.elapsedSec??e.elapsedSec,fe=e.lockedCompletion?.moves??e.backtracks,Je=e.mode==="daily"?e.getNextUnfinishedDailyTier():null;return`
                    <div class="yp-card yp-result-card ${W.flawless?"perfect":""}">
                      <span class="tag" style="color:${W.flawless?"#f6c963":"#fbbf24"};">
                        ${W.flawless?"★ Flawless Single Stroke!":"Circuit Complete!"}
                      </span>
                      <div class="yp-result-score">${W.total.toLocaleString()} pts</div>
                      <div class="yp-result-meta">
                        <span>Time ${we(Se)}</span>
                        <span>${fe===0?"0 Trims":`${fe} ${fe===1?"Trim":"Trims"}`}</span>
                      </div>
                      ${T&&e.mode==="daily"?`<div style="font-size:0.76rem;color:#93c5fd;margin:-4px 0 10px;">${p(T)}</div>`:""}
                      <div class="yp-result-actions">
                        <button type="button" class="yp-btn yp-btn-amber ttl-inline-share-btn" id="btnSideShare">${st} ${p(f("share_result"))}</button>
                        ${e.mode==="daily"&&Je?`<button type="button" class="yp-btn" id="btnSideNextDaily">Play ${Z[Je].label} →</button>`:e.mode==="free"?'<button type="button" class="yp-btn" id="btnSideNewFree">Next Board →</button>':""}
                      </div>
                    </div>
                  `})():""}

          ${Tt()}
          ${xt()}
        </aside>
      </div>

      ${kt()}
      ${Mt()}
      ${ts({gameId:"yapp",open:L,step:q})}
      ${ss({open:N,scope:ee,input:N?He():null,summary:N?at(h,u):null,copied:w,savedImage:_})}
      ${as(D)}
      ${_t()}
    `,At()}function At(){const n=a.querySelector("#yappBoardWrap");n&&(n.addEventListener("contextmenu",l=>{l.preventDefault(),X=!1,ae=-1}),n.addEventListener("pointerdown",l=>{if(l.button!==0||e.solved||e.isBoardBlocked())return;const m=Re(l.clientX,l.clientY);if(m===null)return;l.preventDefault(),F(!1);const v=e.path[e.path.length-1],S=e.path.indexOf(m);m===v?(X=!0,ae=l.pointerId):S!==-1?(X=!0,ae=l.pointerId,ue(m,{allowTrim:!0})):(X=!0,ae=l.pointerId,ue(m,{allowTrim:!1,allowCornerBridge:!0}))})),a.querySelector("#btnPauseGame")?.addEventListener("click",()=>{be(),F(!1),e.pause()&&o()}),a.querySelector("#btnResumeGame")?.addEventListener("click",()=>{e.resume()&&o()}),a.querySelector("#btnHint")?.addEventListener("click",Ge),a.querySelector("#btnUndo")?.addEventListener("click",()=>{F(!1),e.undoStep()&&(U.play("retract"),o())}),a.querySelector("#btnClear")?.addEventListener("click",()=>{F(!1);const l=Math.max(0,e.path.length-1),m=e.elapsedSec;e.clearPath()&&(A("game_restarted",{game_id:"yapp",mode:e.mode,tier:e.tier,moves_before_reset:l,elapsed_sec:m}),U.play("undo"),o())}),a.querySelector("#btnStartDaily")?.addEventListener("click",Oe),a.querySelector("#btnShowResult")?.addEventListener("click",()=>{B=!0,o()}),a.querySelector("#btnDismissVictory")?.addEventListener("click",()=>{B=!1,o()}),a.querySelector("#btnNextDaily")?.addEventListener("click",()=>{const l=e.getNextUnfinishedDailyTier();l&&(F(!1),T=null,B=!1,e.setTier(l),o(),he(!0))});const d=()=>{j("a new board","New Free Board",()=>{const m=e.solved,v=Math.max(0,e.path.length-1);F(!1),T=null,B=!1,ce=0,e.newFreePuzzle(),A("game_new_free_deal",{game_id:"yapp",tier:e.tier,prev_solved:m,prev_moves:v}),window.history.replaceState({},"",Ie(Le(),"/yapp/")),o()})};a.querySelector("#btnNewFreeWin")?.addEventListener("click",d),a.querySelector("#btnNewFreeHead")?.addEventListener("click",d),a.querySelector("#btnSideNewFree")?.addEventListener("click",d),a.querySelector("#btnSideNextDaily")?.addEventListener("click",()=>{const l=e.getNextUnfinishedDailyTier();l&&(B=!1,T=null,e.openDailyTier(l),o(),he())});const y=()=>{e.solved&&(ee="puzzle",w=!1,_=!1,N=!0,o())};if(a.querySelector("#btnCopyShare")?.addEventListener("click",y),a.querySelector("#btnSideShare")?.addEventListener("click",y),N){const l=He(),m=at(h,u);ls({root:a,open:N,scope:ee,input:l,summary:m,onClose:()=>{N=!1,o()},onScopeChange:v=>{ee=v,w=!1,_=!1,o()},onCopied:()=>{w=!0,o(),window.setTimeout(()=>{N&&(w=!1,o())},1800)},onSavedImage:()=>{_=!0,o(),window.setTimeout(()=>{N&&(_=!1,o())},1800)},onTrackShare:()=>{const v=e.getScorePreview();A("share_game",{game_id:"yapp",mode:e.mode,tier:e.tier,score:v.total})}})}a.querySelector("#btnConfirmKeepPlaying")?.addEventListener("click",ie),a.querySelector("#switchConfirmBackdrop")?.addEventListener("click",l=>{l.target.id==="switchConfirmBackdrop"&&ie()}),a.querySelector("#btnConfirmProceed")?.addEventListener("click",()=>{const l=D?.onConfirm;D=null,l?.()}),a.querySelectorAll("[data-mode]").forEach(l=>{l.addEventListener("click",()=>{F(!1),pe();const m=e.mode,v=l.dataset.mode;if(v===m)return;const S=v==="daily"?`Daily #${u}`:"Free Play";j(S,`Switch to ${S}`,()=>{v==="daily"?e.setMode("daily")&&(ce=0,A("mode_changed",{game_id:"yapp",from_mode:m,to_mode:"daily",tier:e.tier}),T=null,B=!1,window.history.replaceState({},"",Ie(Le(),"/yapp/")),o(),he(!0)):e.setMode("free")&&(ce=0,A("mode_changed",{game_id:"yapp",from_mode:m,to_mode:"free",tier:e.tier}),B=!1,o())})})}),a.querySelectorAll("[data-tier]").forEach(l=>{l.addEventListener("click",()=>{F(!1),pe(),R=1;const m=e.tier,v=l.dataset.tier;if(v===m)return;const S=Z[v].label;j(S,`Switch to ${S}`,()=>{e.setTier(v)&&(ce=0,A("tier_changed",{game_id:"yapp",mode:e.mode,from_tier:m,to_tier:v}),T=null,B=!1,o(),e.mode==="daily"&&he(!0))})})}),a.querySelector("#btnHookToDaily")?.addEventListener("click",()=>{F(!1),j(`Daily #${u}`,`Switch to Daily #${u}`,()=>{e.openDailyTier(),T=null,B=!1,o(),he(!0)})}),a.querySelector("#btnSwitchFreeGate")?.addEventListener("click",()=>{F(!1),e.setMode("free"),o()}),a.querySelector("#btnToggleYest")?.addEventListener("click",()=>{if(ve=!ve,pe(),ve){A("yesterday_solution_opened",{game_id:"yapp",tier:e.tier}),R=1;const l=e.getYesterdaySolution().board.totalCells;de=window.setInterval(()=>{R++,R>=l&&(R=l,pe()),o()},120)}o()}),a.querySelector("#btnYestPlay")?.addEventListener("click",()=>{if(de!==null){pe(),o();return}const l=e.getYesterdaySolution().board.totalCells;R>=l&&(R=1),de=window.setInterval(()=>{R++,R>=l&&(R=l,pe()),o()},120),o()}),a.querySelector("#btnYestFull")?.addEventListener("click",()=>{pe(),R=e.getYesterdaySolution().board.totalCells,o()}),a.querySelector("#btnMute")?.addEventListener("click",()=>{U.toggleMute(),o()}),a.querySelector("#btnOpenTutorial")?.addEventListener("click",()=>{q=0,L=!0,A("tutorial_opened",{game_id:"yapp",step_reached:1}),o()}),a.querySelector("#btnCloseTutorial")?.addEventListener("click",()=>{L=!1,o()}),a.querySelector("#btnTutDone")?.addEventListener("click",()=>{L=!1,A("tutorial_completed",{game_id:"yapp",step_reached:3}),o()}),a.querySelector("#btnTutPrev")?.addEventListener("click",()=>{q=Math.max(0,q-1),o()}),a.querySelector("#btnTutNext")?.addEventListener("click",()=>{q=Math.min(2,q+1),o()}),a.querySelectorAll("[data-tut-step]").forEach(l=>{l.addEventListener("click",()=>{q=Number(l.dataset.tutStep),o()})}),a.querySelector("#tutorialBackdrop")?.addEventListener("click",l=>{l.target.id==="tutorialBackdrop"&&(L=!1,o())}),a.querySelector("#btnOpenCabinet")?.addEventListener("click",()=>{H=!0,o()}),a.querySelector("#btnCloseCabinet")?.addEventListener("click",()=>{H=!1,o()}),a.querySelector("#cabinetBackdrop")?.addEventListener("click",l=>{l.target.id==="cabinetBackdrop"&&(H=!1,o())}),a.querySelector("#cabTabYapp")?.addEventListener("click",()=>{k="yapp",o()}),a.querySelector("#cabTabAll")?.addEventListener("click",()=>{k="all",o()}),a.querySelector("#btnSignInApple")?.addEventListener("click",async()=>{A("dotd_cta_tapped",{game_id:"yapp",provider:"apple"}),M=!0,$=null,o();try{await Wt(),A("sign_in_completed",{game_id:"yapp",provider:"apple"})}catch(l){const m=l instanceof Error?l.message:"Apple sign-in cancelled.";A("sign_in_failed",{game_id:"yapp",provider:"apple",error_code:m}),$=m}finally{M=!1,o()}}),a.querySelector("#btnSignInGoogle")?.addEventListener("click",async()=>{A("dotd_cta_tapped",{game_id:"yapp",provider:"google"}),M=!0,$=null,o();try{await Ut(),A("sign_in_completed",{game_id:"yapp",provider:"google"})}catch(l){const m=l instanceof Error?l.message:"Google sign-in cancelled.";A("sign_in_failed",{game_id:"yapp",provider:"google",error_code:m}),$=m}finally{M=!1,o()}}),a.querySelector("#btnCloseProfile")?.addEventListener("click",()=>{C=!1,o()}),a.querySelector("#btnCancelProfile")?.addEventListener("click",()=>{C=!1,o()}),a.querySelector("#profileBackdrop")?.addEventListener("click",l=>{l.target.id==="profileBackdrop"&&(C=!1,o())}),a.querySelector("#yappHandleInput")?.addEventListener("input",l=>{I=l.target.value}),a.querySelectorAll("[data-avatar-style]").forEach(l=>{l.addEventListener("click",()=>{G=l.dataset.avatarStyle,o()})}),a.querySelector("#btnSaveProfile")?.addEventListener("click",async()=>{if(b){Y=!0,te=null,o();try{const l=K[G]??await tt(b.uid,G),m=b.name,v=b.photoUrl,S=await Ht(b,{name:I,photoUrl:l});A("profile_updated",{game_id:"yapp",changed_name:S.name!==m,changed_avatar:S.photoUrl!==v}),b=S,e.setSignedInUser({uid:S.uid,email:S.email,name:S.name,photoUrl:S.photoUrl,nameIsGenerated:S.nameIsGenerated,photoIsGenerated:S.photoIsGenerated,provider:S.provider}),C=!1,o()}catch(l){te=l instanceof Error?l.message:"Unable to save profile."}finally{Y=!1,o()}}})}window.addEventListener("pointermove",n=>{if(!X||n.pointerId!==ae)return;if(n.pointerType==="mouse"&&n.buttons===0){X=!1,ae=-1;return}const d=Re(n.clientX,n.clientY);d!==null&&ue(d,{allowTrim:!1,allowCornerBridge:!0})});const be=n=>{n&&n.pointerId!==ae||X&&(X=!1,ae=-1)};window.addEventListener("pointerup",be),window.addEventListener("pointercancel",be),window.addEventListener("blur",()=>be()),document.addEventListener("visibilitychange",()=>{document.hidden&&be()}),window.addEventListener("keydown",n=>{if(n.target?.tagName==="INPUT"){n.key==="Escape"&&C&&(C=!1,o());return}if(L&&n.key==="Escape"){L=!1,o();return}if(C&&n.key==="Escape"){C=!1,o();return}if(H&&n.key==="Escape"){H=!1,o();return}if(N){n.key==="Escape"&&(N=!1,o());return}if(D){n.key==="Escape"&&ie();return}if(e.paused&&!e.solved){(n.key==="Enter"||n.key===" "||n.key==="Escape")&&(n.preventDefault(),e.resume()&&o());return}if(e.dailyPendingStart&&!e.isDailyGated()&&g){(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),Oe());return}if(e.isBoardBlocked())return;const d=n.key.toLowerCase(),y=e.path[e.path.length-1],l=e.board.size,m=Math.floor(y/l),v=y%l;n.key==="ArrowUp"||d==="w"?(n.preventDefault(),m>0&&ue((m-1)*l+v)):n.key==="ArrowDown"||d==="s"?(n.preventDefault(),m<l-1&&ue((m+1)*l+v)):n.key==="ArrowLeft"||d==="a"?(n.preventDefault(),v>0&&ue(m*l+(v-1))):n.key==="ArrowRight"||d==="d"?(n.preventDefault(),v<l-1&&ue(m*l+(v+1))):d==="h"?Ge():d==="z"||n.key==="Backspace"?(F(!1),e.undoStep()&&(U.play("retract"),o())):d==="r"?(F(!1),e.clearPath()&&(U.play("undo"),o())):n.key==="Escape"&&(ne||oe!==null)&&F(!0)}),window.setInterval(()=>{const n=e.tickElapsed(),d=document.getElementById("yappClock");d&&!e.solved&&!e.isBoardBlocked()&&(d.textContent=we(n));const y=document.getElementById("yappCountdown");y&&(y.textContent=Qe(Ze()))},500),jt({shouldPause:()=>e.canPause()&&!D&&!L&&!C&&!H&&!M,onPause:()=>{be(),F(!1),e.pause()&&o()}}),Vt({mountedDateKey:h,isMidAttempt:()=>!e.solved&&!e.isBoardBlocked()&&e.path.length>1}),Nt(()=>{o()}),o()}const ht=document.getElementById("yapp-app");ht&&ms(ht);
