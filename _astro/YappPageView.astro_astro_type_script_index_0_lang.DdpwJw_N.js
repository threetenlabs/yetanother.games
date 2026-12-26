import{w as Et}from"./stageScrollLock.DaSNUj-X.js";import{D as At,S as Pt,r as Je,g as Bt,A as Xe}from"./dailyStore.MboajcIZ.js";import{a as ht,b as ut,g as It,s as Lt,f as we,x as Qe,y as Ze,c as Dt,h as f,e as h,o as me,t as E,r as Nt,m as qt,n as Ft,A as Wt,B as Ut,q as zt,C as Gt,l as Ie,j as Le,G as et,u as Ot,F as tt,H as Yt,I as Rt}from"./i18n.CQabuhGa.js";import{h as yt,m as Ht,p as z,w as Kt,a as jt,C as Vt,P as Jt,c as Xt,d as Qt,e as Zt,f as es,S as st,i as ts,j as ss,k as as,b as is,g as ns,l as rs,n as at,o as ls}from"./rng.D4QsBINW.js";import{r as os}from"./headerAuth.DG3O0Lhg.js";const Z={easy:{tier:"easy",label:"Easy",shortLabel:"5×5",size:5,waypoints:6,walls:5,parSec:45,baseScore:6e3,cleanBonus:3e3,speedBonus:1500,desc:"5×5 grid · 6 waypoints"},medium:{tier:"medium",label:"Medium",shortLabel:"6×6",size:6,waypoints:8,walls:9,parSec:75,baseScore:1e4,cleanBonus:4500,speedBonus:2e3,desc:"6×6 grid · 8 waypoints"},hard:{tier:"hard",label:"Hard",shortLabel:"7×7",size:7,waypoints:10,walls:14,parSec:120,baseScore:15e3,cleanBonus:6e3,speedBonus:2500,desc:"7×7 grid · 10 waypoints"}};function it(a){return yt(`yapp-daily-v1:${a}`)}function J(a,t){return a<t?`${a}-${t}`:`${t}-${a}`}function Me(a){const t=new Set;for(const[s,i]of a)t.add(J(s,i));return t}function ft(a,t,s){const i=Math.floor(a/s),l=a%s,d=Math.floor(t/s),p=t%s;return Math.abs(i-d)+Math.abs(l-p)===1}function Fe(a,t){const s=Math.floor(a/t),i=a%t,l=[];return s>0&&l.push((s-1)*t+i),s<t-1&&l.push((s+1)*t+i),i>0&&l.push(s*t+(i-1)),i<t-1&&l.push(s*t+(i+1)),l}function ds(a,t){const s=a*a,i=[];for(let p=0;p<a;p++)if(p%2===0)for(let u=0;u<a;u++)i.push(p*a+u);else for(let u=a-1;u>=0;u--)i.push(p*a+u);const l=new Int16Array(s);for(let p=0;p<s;p++)l[i[p]]=p;const d=s*24;for(let p=0;p<d;p++)if(t()<.5){const e=i[0],g=Fe(e,a).filter(A=>A!==i[1]);if(g.length===0)continue;const _=g[Math.floor(t()*g.length)],$=l[_];let b=0,T=$-1;for(;b<T;){const A=i[b];i[b]=i[T],i[T]=A,l[i[b]]=b,l[i[T]]=T,b++,T--}}else{const e=i[s-1],g=Fe(e,a).filter(A=>A!==i[s-2]);if(g.length===0)continue;const _=g[Math.floor(t()*g.length)];let b=l[_]+1,T=s-1;for(;b<T;){const A=i[b];i[b]=i[T],i[T]=A,l[i[b]]=b,l[i[T]]=T,b++,T--}}return t()<.5&&i.reverse(),i}function mt(a,t,s){if(t<=0||t>=a.length-1)return!1;const i=a[t-1],l=a[t],d=a[t+1],p=Math.floor(l/s)-Math.floor(i/s),u=l%s-i%s,e=Math.floor(d/s)-Math.floor(l/s),g=d%s-l%s;return p!==e||u!==g}function cs(a,t){let s=0;for(let i=1;i<a.length-1;i++)mt(a,i,t)&&s++;return s}function nt(a,t,s){const i=Z[t],l=i.size,d=l*l,p=Ht(yt(`yapp:${t}:${a}:${s}`)),u=ds(l,p),e=new Int16Array(d);for(let w=0;w<d;w++)e[u[w]]=w;const g=i.waypoints,_=new Set([0,d-1]),$=[0];for(let w=1;w<g-1;w++){const M=Math.round(w*(d-1)/(g-1));let C=M,I=-1e9;const Y=l>=7?2:1;for(let j=-Y;j<=Y;j++){const O=M+j;if(O<=1||O>=d-2||_.has(O)||_.has(O-1)||_.has(O+1))continue;const te=mt(u,O,l)?2.4:0,H=Math.abs(j)*.65,k=te-H+p()*.3;k>I&&(I=k,C=O)}_.add(C),$.push(C)}$.push(d-1),$.sort((w,M)=>w-M);const b=$.map((w,M)=>({num:M+1,cell:u[w]})),T=new Set;for(let w=0;w<d-1;w++)T.add(J(u[w],u[w+1]));const A=[];for(let w=0;w<l;w++)for(let M=0;M<l;M++){const C=w*l+M;if(M+1<l){const I=C+1;if(!T.has(J(C,I))){const Y=Math.abs(e[C]-e[I]);A.push({a:C,b:I,score:Y+p()*3.5})}}if(w+1<l){const I=C+l;if(!T.has(J(C,I))){const Y=Math.abs(e[C]-e[I]);A.push({a:C,b:I,score:Y+p()*3.5})}}}A.sort((w,M)=>M.score-w.score);const R=new Uint8Array(d),P=[];for(const w of A){if(P.length>=i.walls)break;R[w.a]>=2||R[w.b]>=2||(P.push([w.a,w.b]),R[w.a]++,R[w.b]++)}if(P.length<i.walls){const w=Me(P);for(const M of A){if(P.length>=i.walls)break;w.has(J(M.a,M.b))||(P.push([M.a,M.b]),w.add(J(M.a,M.b)))}}const G=cs(u,l),x=Math.floor(u[0]/l),B=u[0]%l,D=x>0&&x<l-1&&B>0&&B<l-1?2.5:0,ee=G+D+P.length*.4;return{board:{seed:a,tier:t,size:l,totalCells:d,waypoints:b,walls:P,solution:u},quality:ee}}function rt(a,t){let s=nt(a,t,0);for(let i=1;i<4;i++){const l=nt(a,t,i);l.quality>s.quality&&(s=l)}return s.board}function lt(a,t){if(!Array.isArray(t)||t.length===0)return{valid:!1,solved:!1,reason:"Empty path"};if(t.length!==a.totalCells)return{valid:!1,solved:!1,reason:"Path does not cover every cell"};const s=Me(a.walls),i=new Map;for(const u of a.waypoints)i.set(u.cell,u.num);const l=new Uint8Array(a.totalCells);let d=1;for(let u=0;u<t.length;u++){const e=t[u];if(!Number.isInteger(e)||e<0||e>=a.totalCells)return{valid:!1,solved:!1,reason:`Invalid cell index at step ${u}`};if(l[e])return{valid:!1,solved:!1,reason:`Revisited cell ${e}`};if(l[e]=1,u>0){const _=t[u-1];if(!ft(_,e,a.size))return{valid:!1,solved:!1,reason:`Non-adjacent step ${_} -> ${e}`};if(s.has(J(_,e)))return{valid:!1,solved:!1,reason:`Wall crossed between ${_} and ${e}`}}const g=i.get(e);if(g!==void 0){if(g!==d)return{valid:!1,solved:!1,reason:`Visited waypoint ${g} out of order (expected ${d})`};d++}}if(t[0]!==a.waypoints[0].cell)return{valid:!1,solved:!1,reason:"Path must start on waypoint 1"};const p=a.waypoints[a.waypoints.length-1];return t[t.length-1]!==p.cell?{valid:!1,solved:!1,reason:`Path must end on waypoint ${p.num}`}:d!==a.waypoints.length+1?{valid:!1,solved:!1,reason:"Missing waypoints"}:{valid:!0,solved:!0}}function gt(a,t){const s=new Map;for(const l of a.waypoints)s.set(l.cell,l.num);let i=0;for(const l of t){const d=s.get(l);d!==void 0&&d===i+1&&(i=d)}return i+1}function ps(a,t){if(t.length===0||t.length>=a.totalCells)return[];const s=t[t.length-1],i=a.waypoints[a.waypoints.length-1].cell;if(s===i)return[];const l=Me(a.walls),d=new Set(t),p=new Map;for(const $ of a.waypoints)p.set($.cell,$.num);const u=gt(a,t),e=a.waypoints.length,g=Fe(s,a.size).sort(($,b)=>$-b),_=[];for(const $ of g){if(d.has($)||l.has(J(s,$)))continue;const b=p.get($);b!==void 0&&(b!==u||b===e&&t.length+1<a.totalCells)||_.push($)}return _}function ot(a){const t=Z[a.tier],s=Math.max(1,Math.floor(a.elapsedSec)),i=Math.max(0,Math.floor(a.backtracks)),l=Math.max(0,Math.floor(a.resets)),d=i===0&&l===0,p=i*180+l*450,u=Math.max(0,t.cleanBonus-p),e=Math.max(8,Math.floor(t.parSec*.45)),g=Math.max(0,s-e),_=t.speedBonus/(t.parSec*2.2),$=Math.max(0,Math.round(t.speedBonus-g*_));return{total:t.baseScore+u+$,base:t.baseScore,cleanBonus:u,speedBonus:$,flawless:d}}const dt="yapp_free_session_v1",De="ttl_signed_in_hint_v1",Ne="yapp_daily_started_v1",_e="yapp_daily_wip_v1",ct="yapp_active_daily_tier_v1";class hs{constructor(t={}){this.signedInUser=null,this.authResolved=!1,this.path=[],this.backtracks=0,this.resets=0,this.legTrims=[],this.startedAtMs=0,this.accumulatedMs=0,this.elapsedSec=0,this.solved=!1,this.paused=!1,this.dailyPendingStart=!1,this.lockedCompletion=null,this.earlyFinishNotice=!1,this.now=t.now??(()=>Date.now()),this.dateKey=t.dateKey??ht(new Date(this.now())),this.puzzleNumber=ut(this.dateKey),this.storage=t&&"storage"in t?t.storage??null:typeof localStorage<"u"?localStorage:null,this.session=t&&"session"in t?t.session??null:typeof sessionStorage<"u"?sessionStorage:null,this.dailyStore=new At("yapp",{storage:this.storage,now:this.now}),this.studioStore=new Pt({storage:this.storage,now:this.now});const s=Math.floor(this.now()%899999)+1e5;this.freeSeeds={easy:s+13,medium:s+29,hard:s+47},this.tier=t.initialTier??this.pickInitialDailyTier();const i=this.readSignInHint(),l=this.loadFreeSession();t.urlSeed&&Number.isFinite(t.urlSeed)&&t.urlSeed>0?(this.mode="free",this.freeSeeds[this.tier]=Math.floor(t.urlSeed)):t.initialMode?this.mode=t.initialMode:i?this.mode="daily":l?(this.mode="free",this.tier=l.tier,this.freeSeeds[l.tier]=l.seed):this.mode="daily",this.board=this.buildActiveBoard(),this.wallSet=Me(this.board.walls),this.wpByCell=this.buildWaypointMap(this.board),this.loadBoardState(!1),this.mode==="free"&&!t.urlSeed&&l&&l.tier===this.tier&&l.seed===this.board.seed&&this.restoreFreeSnapshot(l)}buildWaypointMap(t){const s=new Map;for(const i of t.waypoints)s.set(i.cell,i.num);return s}readSignInHint(){if(!this.storage)return!1;try{return this.storage.getItem(De)==="1"}catch{return!1}}writeSignInHint(t){if(this.storage)try{t?this.storage.setItem(De,"1"):this.storage.removeItem(De)}catch{}}dailyStartKey(t=this.tier){return`${this.dateKey}:${t}`}readDailyStartMs(t=this.tier){if(!this.storage)return null;try{const s=this.storage.getItem(Ne);if(!s)return null;const l=JSON.parse(s)[this.dailyStartKey(t)];return typeof l=="number"&&Number.isFinite(l)?l:null}catch{return null}}writeDailyStartMs(t,s=this.tier){if(this.storage)try{const i=this.storage.getItem(Ne),l=i?JSON.parse(i):{};l[this.dailyStartKey(s)]=t,this.storage.setItem(Ne,JSON.stringify(l))}catch{}}readActiveDailyTier(){if(!this.session)return null;try{const t=this.session.getItem(ct);if(!t)return null;const s=JSON.parse(t);if(s.dateKey===this.dateKey&&(s.tier==="easy"||s.tier==="medium"||s.tier==="hard"))return s.tier}catch{}return null}saveActiveDailyTier(t){if(this.session)try{this.session.setItem(ct,JSON.stringify({dateKey:this.dateKey,tier:t}))}catch{}}pickInitialDailyTier(){const t=this.dailyStore.getDayCompletions(this.dateKey),s=this.readActiveDailyTier();if(s&&!t[s])return s;for(const i of["easy","medium","hard"])if(!t[i]&&this.readDailyStartMs(i)!==null)return i;return t.easy?t.medium?"hard":"medium":"easy"}readDailyWip(t=this.tier){if(!this.storage)return null;try{const s=this.storage.getItem(_e);if(!s)return null;const l=JSON.parse(s)[this.dailyStartKey(t)];if(l&&Array.isArray(l.path))return{path:l.path.filter(d=>Number.isInteger(d)),backtracks:typeof l.backtracks=="number"?l.backtracks:0,resets:typeof l.resets=="number"?l.resets:0,legTrims:Array.isArray(l.legTrims)?l.legTrims.filter(d=>Number.isInteger(d)&&d>=0):void 0,accumulatedMs:typeof l.accumulatedMs=="number"?l.accumulatedMs:void 0,runningSinceMs:typeof l.runningSinceMs=="number"?l.runningSinceMs:void 0}}catch{}return null}saveDailyWip(t=this.tier){if(!(!this.storage||this.mode!=="daily"||this.solved||this.dailyPendingStart))try{const s=this.storage.getItem(_e),i=s?JSON.parse(s):{};i[this.dailyStartKey(t)]={path:this.path.slice(),backtracks:this.backtracks,resets:this.resets,legTrims:this.legTrims.slice(),accumulatedMs:this.accumulatedMs,runningSinceMs:this.paused?0:this.startedAtMs},this.storage.setItem(_e,JSON.stringify(i))}catch{}}clearDailyWip(t=this.tier){if(this.storage)try{const s=this.storage.getItem(_e);if(!s)return;const i=JSON.parse(s);delete i[this.dailyStartKey(t)],this.storage.setItem(_e,JSON.stringify(i))}catch{}}persistActiveProgress(){this.mode==="daily"?this.saveDailyWip(this.tier):this.saveFreeSession()}loadFreeSession(){if(!this.session)return null;try{const t=this.session.getItem(dt);if(!t)return null;const s=JSON.parse(t);return(s.tier==="easy"||s.tier==="medium"||s.tier==="hard")&&typeof s.seed=="number"&&Array.isArray(s.path)?{tier:s.tier,seed:s.seed,path:s.path.filter(i=>Number.isInteger(i)),backtracks:s.backtracks??0,resets:s.resets??0,legTrims:Array.isArray(s.legTrims)?s.legTrims.filter(i=>Number.isInteger(i)&&i>=0):void 0,elapsedSec:s.elapsedSec??0,solved:!!s.solved}:null}catch{return null}}saveFreeSession(){if(!(!this.session||this.mode!=="free"))try{const t={tier:this.tier,seed:this.board.seed,path:this.path.slice(),backtracks:this.backtracks,resets:this.resets,legTrims:this.legTrims.slice(),elapsedSec:this.elapsedSec,solved:this.solved};this.session.setItem(dt,JSON.stringify(t))}catch{}}restoreFreeSnapshot(t){t.path.length>0&&t.path[0]===this.board.waypoints[0].cell&&(this.path=t.path.slice()),this.backtracks=t.backtracks,this.resets=t.resets;const s=Math.max(1,this.board.waypoints.length-1);this.legTrims=Array.isArray(t.legTrims)&&t.legTrims.length===s?t.legTrims.slice():Array(s).fill(0),this.elapsedSec=t.elapsedSec,this.accumulatedMs=t.elapsedSec*1e3,this.startedAtMs=t.path.length>1?this.now():0,this.solved=t.solved&&lt(this.board,this.path).solved}buildActiveBoard(){const t=this.mode==="daily"?it(this.dateKey):this.freeSeeds[this.tier];return rt(t,this.tier)}loadBoardState(t=!1){this.board=this.buildActiveBoard(),this.wallSet=Me(this.board.walls),this.wpByCell=this.buildWaypointMap(this.board),this.earlyFinishNotice=!1;const s=this.mode==="daily"?this.dailyStore.getCompletion(this.dateKey,this.tier):null;if(s&&(this.signedInUser||!this.authResolved)){this.lockedCompletion=s,this.solved=!0,this.dailyPendingStart=!1,this.backtracks=s.moves,this.resets=s.resets;const i=Math.max(1,this.board.waypoints.length-1);this.legTrims=Array.isArray(s.legTrims)&&s.legTrims.length===i?s.legTrims.slice():Array(i).fill(0),this.elapsedSec=s.elapsedSec,this.path=Array.isArray(s.finalPath)&&s.finalPath.length===this.board.totalCells?s.finalPath.slice():this.board.solution.slice();return}if(this.lockedCompletion=null,this.path=[this.board.waypoints[0].cell],this.backtracks=0,this.resets=0,this.legTrims=Array(Math.max(1,this.board.waypoints.length-1)).fill(0),this.solved=!1,this.paused=!1,this.accumulatedMs=0,this.mode==="daily"){const i=this.readDailyStartMs(this.tier),l=!!(this.signedInUser||!this.authResolved&&this.readSignInHint());if(i!==null&&l){this.dailyPendingStart=!1;const d=this.readDailyWip(this.tier);if(d&&typeof d.accumulatedMs=="number"?(this.accumulatedMs=d.accumulatedMs,d.runningSinceMs&&d.runningSinceMs>0?(this.startedAtMs=d.runningSinceMs,this.paused=!1):(this.startedAtMs=0,this.paused=!0)):(this.accumulatedMs=0,this.startedAtMs=i),this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3)),d&&d.path.length>0&&d.path[0]===this.board.waypoints[0].cell){this.path=d.path.slice(),this.backtracks=d.backtracks,this.resets=d.resets;const p=Math.max(1,this.board.waypoints.length-1);Array.isArray(d.legTrims)&&d.legTrims.length===p&&(this.legTrims=d.legTrims.slice())}}else this.dailyPendingStart=!0,this.startedAtMs=0,this.elapsedSec=0}else{if(this.dailyPendingStart=!1,this.startedAtMs=0,this.elapsedSec=0,t){const i=this.loadFreeSession();i&&i.tier===this.tier&&i.seed===this.board.seed&&this.restoreFreeSnapshot(i)}this.saveFreeSession()}}isDailyGated(){return this.mode==="daily"&&!this.signedInUser}isBoardBlocked(){return this.isDailyGated()||this.mode==="daily"&&this.dailyPendingStart||this.paused}canPause(){return!this.solved&&!this.isDailyGated()&&!(this.mode==="daily"&&this.dailyPendingStart)&&!this.paused&&(this.startedAtMs>0||this.accumulatedMs>0)}hasInProgressAttempt(){return this.solved||this.isDailyGated()||this.mode==="daily"&&this.dailyPendingStart?!1:this.mode==="daily"?this.startedAtMs>0||this.accumulatedMs>0||this.path.length>1:this.path.length>1}pause(){return this.canPause()?(this.startedAtMs>0&&(this.accumulatedMs+=Math.max(0,this.now()-this.startedAtMs),this.startedAtMs=0),this.paused=!0,this.elapsedSec=Math.max(0,Math.floor(this.accumulatedMs/1e3)),this.persistActiveProgress(),!0):!1}resume(){return!this.paused||this.solved||this.isDailyGated()||this.mode==="daily"&&this.dailyPendingStart?!1:(this.paused=!1,this.startedAtMs=this.now(),this.persistActiveProgress(),!0)}getActiveElapsedMs(){return this.startedAtMs>0&&!this.paused&&!this.solved?this.accumulatedMs+Math.max(0,this.now()-this.startedAtMs):this.accumulatedMs}startDailyAttempt(){if(this.mode!=="daily"||!this.signedInUser||!this.dailyPendingStart||this.solved)return!1;const t=this.readDailyStartMs(this.tier),s=t??this.now();return t===null&&this.writeDailyStartMs(s,this.tier),this.dailyPendingStart=!1,this.paused=!1,this.accumulatedMs=0,this.startedAtMs=s,this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3)),this.saveActiveDailyTier(this.tier),this.saveDailyWip(this.tier),!0}setSignedInUser(t){const s=this.signedInUser?.uid??null,i=t?.uid??null;this.authResolved=!0,this.signedInUser=t,this.writeSignInHint(!!t),s!==i&&this.mode==="daily"&&this.loadBoardState(!1)}hydrateCloudCompletions(t){let s=!1;for(const i of["easy","medium","hard"]){const l=t[i];l&&(this.dailyStore.getCompletion(this.dateKey,i)||(this.dailyStore.saveCompletion(l),this.mode==="daily"&&this.tier===i&&(s=!0)))}s&&this.loadBoardState(!1)}setMode(t){return t===this.mode?!1:(this.mode==="daily"&&this.hasInProgressAttempt()&&!this.paused&&this.pause(),this.mode=t,this.loadBoardState(t==="free"),!0)}openDailyTier(t){this.mode="daily",t&&(this.tier=t),this.saveActiveDailyTier(this.tier),this.loadBoardState(!1)}setTier(t){return t===this.tier?!1:(this.mode==="daily"&&this.hasInProgressAttempt()&&!this.paused&&this.pause(),this.tier=t,this.mode==="daily"&&this.saveActiveDailyTier(t),this.loadBoardState(this.mode==="free"),!0)}newFreePuzzle(){this.mode="free",this.freeSeeds[this.tier]=(this.freeSeeds[this.tier]*1664525+1013904223>>>0)%899999+1e5,this.loadBoardState(!1)}clearPath(){return this.isBoardBlocked()||this.mode==="daily"&&this.lockedCompletion||this.path.length<=1&&!this.solved?!1:(this.solved?(this.resets=0,this.backtracks=0,this.legTrims=Array(Math.max(1,this.board.waypoints.length-1)).fill(0),this.startedAtMs=0,this.accumulatedMs=0,this.elapsedSec=0,this.solved=!1):(this.recordLegTrim(),this.resets+=1),this.path=[this.board.waypoints[0].cell],this.earlyFinishNotice=!1,this.persistActiveProgress(),!0)}recordLegTrim(){const t=Math.max(1,this.board.waypoints.length-1);this.legTrims.length!==t&&(this.legTrims=Array(t).fill(0));const s=Math.max(0,Math.min(t-1,this.getNextExpectedWaypoint()-2));this.legTrims[s]=(this.legTrims[s]??0)+1}undoStep(){return this.solved||this.isBoardBlocked()||this.path.length<=1?!1:(this.recordLegTrim(),this.path.pop(),this.backtracks+=1,this.earlyFinishNotice=!1,this.persistActiveProgress(),!0)}tickElapsed(){return!this.solved&&!this.isBoardBlocked()&&(this.startedAtMs>0||this.accumulatedMs>0)&&(this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3))),this.elapsedSec}getNextExpectedWaypoint(){return gt(this.board,this.path)}getLegalNextCells(){return this.solved||this.isBoardBlocked()?[]:ps(this.board,this.path)}getYesterdaySolution(){const t=It(this.dateKey),s=rt(it(t),this.tier);return{dateKey:t,board:s}}stepTo(t,s){const i={changed:!1,action:"noop",wonNow:!1,newlyEarned:[]};if(this.solved||this.isBoardBlocked()||t<0||t>=this.board.totalCells)return i;const l=this.path[this.path.length-1];if(t===l)return i;if(this.path.length>=2&&t===this.path[this.path.length-2])return this.recordLegTrim(),this.path.pop(),this.backtracks+=1,this.earlyFinishNotice=!1,this.persistActiveProgress(),{changed:!0,action:"retract",wonNow:!1,newlyEarned:[]};const d=this.path.indexOf(t);if(d!==-1)return s?.allowTrim?(this.recordLegTrim(),this.path=this.path.slice(0,d+1),this.backtracks+=1,this.earlyFinishNotice=!1,this.persistActiveProgress(),{changed:!0,action:"trim",wonNow:!1,newlyEarned:[]}):i;if(ft(l,t,this.board.size))return this.tryAdvanceSingle(t);if(s?.allowCornerBridge){const p=this.board.size,u=Math.floor(l/p),e=l%p,g=Math.floor(t/p),_=t%p;if(Math.abs(u-g)===1&&Math.abs(e-_)===1){const $=u*p+_,b=g*p+e,T=P=>{if(this.path.includes(P)||this.wallSet.has(J(l,P))||this.wallSet.has(J(P,t)))return!1;const G=this.getNextExpectedWaypoint(),x=this.wpByCell.get(P);if(x!==void 0&&x!==G)return!1;const B=x===G?G+1:G,D=this.wpByCell.get(t);return!(D!==void 0&&D!==B)},A=T($),R=T(b);if(A!==R){const P=A?$:b,G=this.tryAdvanceSingle(P);return G.changed&&!G.wonNow?this.tryAdvanceSingle(t):G}}}return i}tryAdvanceSingle(t){const s={changed:!1,action:"noop",wonNow:!1,newlyEarned:[]},i=this.path[this.path.length-1];if(this.wallSet.has(J(i,t)))return s;const l=this.board.waypoints[this.board.waypoints.length-1];if(i===l.cell)return s;const d=this.getNextExpectedWaypoint(),p=this.wpByCell.get(t);if(p!==void 0&&p!==d)return{changed:!1,action:"blocked_waypoint",wonNow:!1,newlyEarned:[]};this.mode==="free"&&this.startedAtMs===0&&(this.startedAtMs=this.now()),this.path.push(t);const u=p===l.num;return this.path.length===this.board.totalCells&&u&&lt(this.board,this.path).solved?(this.earlyFinishNotice=!1,this.finalizeWin(p)):u&&this.path.length<this.board.totalCells?(this.earlyFinishNotice=!0,this.persistActiveProgress(),{changed:!0,action:"early_finish",hitWaypoint:p,wonNow:!1,newlyEarned:[]}):(this.earlyFinishNotice=!1,this.persistActiveProgress(),{changed:!0,action:"advance",hitWaypoint:p,wonNow:!1,newlyEarned:[]})}finalizeWin(t){const s=this.accumulatedMs+(this.startedAtMs>0?Math.max(0,this.now()-this.startedAtMs):0);this.accumulatedMs=s,this.elapsedSec=s>0?Math.max(1,Math.floor(s/1e3)):1,this.solved=!0;const i=Math.max(1,this.elapsedSec),l=ot({elapsedSec:i,backtracks:this.backtracks,resets:this.resets,tier:this.tier});let d=[];if(this.mode==="daily"&&this.signedInUser&&!this.lockedCompletion){const p={dateKey:this.dateKey,tier:this.tier,moves:this.backtracks,optimal:0,elapsedSec:i,resets:this.resets,score:l.total,completedAt:new Date(this.now()).toISOString(),finalPath:this.path.slice(),legTrims:this.legTrims.slice()};this.dailyStore.saveCompletion(p),this.clearDailyWip(this.tier),this.lockedCompletion=p;const u=this.getSweepCount()===3;d=this.studioStore.recordDailyCompletion({gameId:"yapp",dateKey:this.dateKey,tier:this.tier,moves:this.backtracks,optimal:0,elapsedSec:i,resets:this.resets,undos:this.backtracks,isTripleSweep:u}).newlyEarned}return this.saveFreeSession(),{changed:!0,action:"advance",hitWaypoint:t,wonNow:!0,flawless:l.flawless,newlyEarned:d}}getScorePreview(){const t=this.lockedCompletion?.elapsedSec??Math.max(1,this.elapsedSec),s=this.lockedCompletion?.moves??this.backtracks,i=this.lockedCompletion?.resets??this.resets;return ot({elapsedSec:t,backtracks:s,resets:i,tier:this.tier})}getStudioState(){return this.studioStore.getState()}getDayCompletions(){return this.dailyStore.getDayCompletions(this.dateKey)}getSweepCount(){const t=this.dailyStore.getDayCompletions(this.dateKey);return(t.easy?1:0)+(t.medium?1:0)+(t.hard?1:0)}getNextUnfinishedDailyTier(){const t=this.getDayCompletions();for(const s of["easy","medium","hard"])if(!t[s])return s;return null}getSpec(){return Z[this.tier]}}const us='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>';function We(a,t){const s=Math.floor(a/t);return{x:a%t*100+50,y:s*100+50}}function ys(a,t){return a.length===0?"":a.map((s,i)=>{const{x:l,y:d}=We(s,t);return`${i===0?"M":"L"} ${l} ${d}`}).join(" ")}function qe(a){const{board:t,path:s,solved:i,nextExpectedWp:l,hintCell:d,blockedCell:p,interactive:u,gradId:e}=a,g=t.size,_=g*100,$=7,b=100-$*2,T=g>=7?14:16,A=new Set(s),R=s[s.length-1]??-1,P=new Map;for(const k of t.waypoints)P.set(k.cell,k.num);const G=t.waypoints.length,x=g>=7?38:g===6?42:46,B=x+14,D=Math.max(8,Math.round(x*.24)),ee=g>=7?26:28,w=g>=7?26:28,M=g>=7?12:13,C=[];for(let k=0;k<t.totalCells;k++){const L=Math.floor(k/g),N=k%g,q=["yapp-cell-rect",A.has(k)?"visited":"",k===R&&!i?"head":"",d===k?"hint-target":"",p===k?"blocked-flash":""].filter(Boolean).join(" ");C.push(`<rect class="${q}" x="${N*100+$}" y="${L*100+$}" width="${b}" height="${b}" rx="${T}" ${u?`data-cell="${k}"`:""} />`)}const I=ys(s,g),Y=s.length>=2?`
        <path class="yapp-ribbon-glow" d="${I}" stroke-width="${B}" />
        <path class="yapp-ribbon-core ${i?"is-solved":""}" d="${I}" stroke="url(#${e})" stroke-width="${x}" />
        <path class="yapp-ribbon-sheen" d="${I}" stroke-width="${D}" />
      `:"";let j="";if(!i&&R>=0){const k=We(R,g);j=`<circle class="yapp-head-halo" cx="${k.x}" cy="${k.y}" r="${ee+9}" />`}const O=t.walls.map(([k,L])=>{const N=Math.floor(k/g),q=k%g;if(L-k===1){const V=(q+1)*100,le=N*100+8,ge=(N+1)*100-8;return`
          <line class="yapp-wall-shadow" x1="${V}" y1="${le}" x2="${V}" y2="${ge}" stroke-width="${M+6}" />
          <line class="yapp-wall-bar" x1="${V}" y1="${le}" x2="${V}" y2="${ge}" stroke-width="${M}" />
        `}const F=(N+1)*100,se=q*100+8,re=(q+1)*100-8;return`
        <line class="yapp-wall-shadow" x1="${se}" y1="${F}" x2="${re}" y2="${F}" stroke-width="${M+6}" />
        <line class="yapp-wall-bar" x1="${se}" y1="${F}" x2="${re}" y2="${F}" stroke-width="${M}" />
      `}).join(""),te=t.waypoints.map(k=>{const{x:L,y:N}=We(k.cell,g),q=A.has(k.cell),F=!i&&k.num===l,se=k.num===G;return`
        <g>
          <circle class="${["yapp-wp-circle",i?"solved-node":q?"visited":F?"next-target":"",se&&!i?"final-goal":""].filter(Boolean).join(" ")}" cx="${L}" cy="${N}" r="${ee}" />
          <text class="${`yapp-wp-text ${i?"solved-node":""}`}" x="${L}" y="${N}" font-size="${w}">${k.num}</text>
        </g>
      `}).join(""),H=u?Array.from({length:t.totalCells},(k,L)=>{const N=Math.floor(L/g);return`<rect x="${L%g*100}" y="${N*100}" width="100" height="100" fill="transparent" data-hit-cell="${L}" />`}).join(""):"";return`
    <svg class="yapp-svg" viewBox="0 0 ${_} ${_}" role="img" aria-label="Y.A.P.P. ${g} by ${g} continuous path puzzle">
      <defs>
        <linearGradient id="${e}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ea580c" />
          <stop offset="52%" stop-color="#f59e0b" />
          <stop offset="100%" stop-color="#fde047" />
        </linearGradient>
      </defs>
      <g class="yapp-layer-cells">${C.join("")}</g>
      <g class="yapp-layer-ribbon">${Y}</g>
      <g class="yapp-layer-head">${j}</g>
      <g class="yapp-layer-walls">${O}</g>
      <g class="yapp-layer-nodes">${te}</g>
      ${H?`<g class="yapp-layer-hits">${H}</g>`:""}
    </svg>
  `}function fs(a){Et(a,a.closest(".yapp-page")??a,".yapp-stage");const t=new URLSearchParams(window.location.search),s=t.get("seed"),i=t.get("tier"),l=i==="easy"||i==="medium"||i==="hard"?i:"easy",d=s?Number(s):null,p=ht(),u=ut(p),e=new hs({dateKey:p,initialTier:l,urlSeed:d&&Number.isFinite(d)&&d>0?d:null});let g=!1,_=!1,$=null,b=null,T=[],A=null,R=!1,P=!0,G=0,x=null,B=!1,D=!1,ee="puzzle",w=!1,M=!1,C=!1,I="",Y="robohash",j={},O=!1,te=null,H=!1,k="yapp",L=!1,N=0,q=!1,F=null;function se(n,c,y){if(!e.hasInProgressAttempt()){y();return}const r=e.paused;r||e.pause(),F={isDaily:e.mode==="daily",currentTierLabel:Z[e.tier].label,destLabel:n,actionLabel:c,wasPaused:r,onConfirm:y},o()}function re(){if(!F)return;const n=!F.wasPaused;F=null,n&&e.resume(),o()}let V=[],le=null,ge=!1,Ce=null,oe=null,ie=!1,$e=0,ke=null,Te=null,xe=null,Ee=null,ve=!1,K=1,de=null,X=!1,ae=-1,Ue=!1,ze=!1,Ge=null,ce=0;function vt(){return`${e.mode}:${e.tier}:${e.board.seed}`}function Pe(){const n=vt();Ge!==n&&(Ge=n,E("game_started",{game_id:"yapp",mode:e.mode,tier:e.tier,date_key:p,seed:e.board.seed}))}function pe(){de!==null&&(window.clearInterval(de),de=null)}function W(n=!1){const c=oe!==null||ie;$e++,oe=null,ie=!1,c&&(n?o():(a.querySelectorAll(".hint-target").forEach(y=>y.classList.remove("hint-target")),a.querySelector("#btnHint")?.classList.remove("is-hinting")))}async function Oe(){if(e.solved||e.isBoardBlocked())return;if(ie){W(!0);return}const n=e.getLegalNextCells();if(n.length===0){z.play("undo"),ke="Dead end from here — drag back or tap an earlier square to re-route.",Te!==null&&window.clearTimeout(Te),Te=window.setTimeout(()=>{ke=null,Te=null,o()},2800),o();return}const c=++$e;ie=!0,ke=null,ce+=1,E("hint_used",{game_id:"yapp",mode:e.mode,tier:e.tier,move_count:Math.max(0,e.path.length-1)}),z.play("select");for(let y=0;y<n.length;y++)if(c!==$e||(oe=n[y],o(),await new Promise(r=>window.setTimeout(r,950)),c!==$e))return;c===$e&&(oe=null,ie=!1,o())}function bt(n){n.length!==0&&(V=[...V,...n],le!==null&&window.clearTimeout(le),le=window.setTimeout(()=>{V=[],le=null,o()},4600))}function Ye(){e.startDailyAttempt()&&(ce=0,Pe(),z.play("select"),ge=!0,Ce!==null&&window.clearTimeout(Ce),Ce=window.setTimeout(()=>{ge=!1,Ce=null,document.getElementById("yappClock")?.classList.remove("timer-flash")},1150),o())}async function St(){if(!b)return;I=b.name,Y=Rt(b.photoUrl),te=null,O=!1,C=!0,o();const n=await Promise.all(et.map(async c=>[c,await tt(b.uid,c)]));j=Object.fromEntries(n),o()}async function he(n=!1){const c=++G;P=!0,o();const y=await Ut({gameId:"yapp",dateKey:p,tier:e.tier,currentUid:e.signedInUser?.uid??null,forceServer:n});c===G&&(T=y.entries,A=y.stats??null,R=y.live,P=!1,o())}function Re(){if(!e.solved)return null;const n=e.getScorePreview(),c=e.lockedCompletion?.elapsedSec??e.elapsedSec,y=e.lockedCompletion?.moves??e.backtracks,r=e.lockedCompletion?.resets??e.resets,m=e.lockedCompletion?.legTrims&&e.lockedCompletion.legTrims.length>0?e.lockedCompletion.legTrims:e.legTrims,v=T.find(Q=>Q.isCurrentUser)?.rank??null,S=Z[e.tier];return{gameId:"yapp",mode:e.mode,puzzleNumber:u,dateKey:p,tier:e.tier,seed:e.board.seed,gridLabel:S.shortLabel,waypoints:e.board.waypoints.length,backtracks:y,resets:r,elapsedSec:c,score:n.total,legTrims:m,dayCompletions:e.getDayCompletions(),community:e.mode==="daily"?{rank:v,stats:A}:void 0}}Lt(async(n,c)=>{if(g=c,b=n,zt(n?.uid??null,{provider:n?.provider}),e.setSignedInUser(n?{uid:n.uid,email:n.email,name:n.name,photoUrl:n.photoUrl,nameIsGenerated:n.nameIsGenerated,photoIsGenerated:n.photoIsGenerated,provider:n.provider}:null),n){const y=await Gt(n.uid,"yapp",p);e.hydrateCloudCompletions(y),!t.get("seed")&&e.mode==="free"&&e.path.length<=1&&e.setMode("daily")}else C=!1;!Ue&&c&&(Ue=!0,E("game_viewed",{game_id:"yapp",mode:e.mode,tier:e.tier,signed_in:!!n})),await he()});function wt(n,c){X=!1,ae=-1,B=!0,z.play(n?"perfect":"win"),bt(c);const y=e.getScorePreview(),r=e.lockedCompletion?.elapsedSec??e.elapsedSec,m=e.lockedCompletion?.moves??e.backtracks;E("game_completed",{game_id:"yapp",mode:e.mode,tier:e.tier,date_key:p,moves:m,par:0,elapsed_sec:r,undos:m,resets:e.lockedCompletion?.resets??e.resets,hints_used:ce,score:y.total,is_optimal:n,is_triple_sweep:e.mode==="daily"&&e.getSweepCount()===3,is_deal_of_the_day:e.mode==="daily"});for(const v of c)E("achievement_unlocked",{game_id:"yapp",achievement_id:v.id,scope:v.scope,studio_streak:e.getStudioState().currentStreak});if(e.mode==="daily"&&e.signedInUser?.uid){const v=e.tier;x=f("score_posting"),o(),Wt({gameId:"yapp",dateKey:p,tier:v,movesLog:e.path.slice(),elapsedSec:e.lockedCompletion?.elapsedSec??e.elapsedSec,undos:e.backtracks,resets:e.resets}).then(async S=>{E("score_submitted",{game_id:"yapp",tier:v,rank:S.rank??0,score:S.score??y.total,already_locked:!!S.alreadyLocked,ok:S.ok}),!S.ok&&S.error&&console.warn("[yapp] score submit failed:",S.error),x=S.ok?S.alreadyLocked?f("score_recorded"):S.rank?f("score_posted_rank",{rank:S.rank}):f("score_posted"):f("score_sync_retry"),o(),await he(!0)})}}function ue(n,c){W(!1);const y=e.stepTo(n,c);if(!y.changed){y.action==="blocked_waypoint"&&(z.play("undo"),xe=n,Ee!==null&&window.clearTimeout(Ee),Ee=window.setTimeout(()=>{xe=null,Ee=null,Be()},380),Be());return}if(y.wonNow){Pe(),wt(!!y.flawless,y.newlyEarned),o();return}y.action==="advance"&&Pe(),y.action==="retract"||y.action==="trim"?z.play("retract"):y.hitWaypoint!==void 0?z.playWaypoint(y.hitWaypoint):z.play("step"),X?Be():o()}function Be(){const n=a.querySelector("#yappBoardWrap");if(!n){o();return}const c=n.querySelector(".yapp-svg");if(c){const ne=qe({board:e.board,path:e.path,solved:e.solved,nextExpectedWp:e.getNextExpectedWaypoint(),hintCell:oe,blockedCell:xe,interactive:!e.solved&&!e.isBoardBlocked(),gradId:"yappRibbonGrad"}),ye=document.createElement("template");ye.innerHTML=ne.trim();const Ae=ye.content.firstElementChild;Ae&&c.replaceWith(Ae)}const y=a.querySelector("#yappCellsVal");y&&(y.textContent=`${e.path.length}/${e.board.totalCells}`);const r=a.querySelector("#yappTrimsVal");r&&(r.textContent=String(e.backtracks));const m=a.querySelector("#yappProgressFill");if(m){const ne=Math.round(e.path.length/e.board.totalCells*100);m.style.width=`${ne}%`}const v=a.querySelector("#yappNoticeSlot");if(v){const ne=e.board.totalCells-e.path.length,ye=e.earlyFinishNotice?`Fill all ${ne} remaining ${ne===1?"square":"squares"} before finishing on #${e.board.waypoints.length} — drag back to re-route.`:ke??"";v.innerHTML=ye?`<div class="yapp-notice-pill">${ye}</div>`:""}const S=a.querySelector("#btnUndo");S&&(S.disabled=e.solved||e.isBoardBlocked()||e.path.length<=1);const Q=a.querySelector("#btnClear");Q&&(Q.disabled=e.isBoardBlocked()||e.solved&&e.mode==="daily"||e.path.length<=1&&!e.solved)}function He(n,c){const y=a.querySelector("#yappBoardWrap .yapp-svg");if(!y)return null;const r=y.getBoundingClientRect();if(r.width<=0||r.height<=0)return null;const m=(n-r.left)/r.width,v=(c-r.top)/r.height;if(m<0||m>=1||v<0||v>=1)return null;const S=Math.floor(m*e.board.size),Q=Math.floor(v*e.board.size);return S<0||S>=e.board.size||Q<0||Q>=e.board.size?null:Q*e.board.size+S}function $t(){if(!H)return"";const n=e.getStudioState(),c=k==="yapp"?Bt("yapp"):Xe;return`
      <div class="yapp-modal-backdrop" id="cabinetBackdrop" role="dialog" aria-modal="true" aria-label="Three Ten Labs Achievements">
        <div class="yapp-modal-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <span class="tag">Three Ten Trophy Cabinet</span>
              <h2 style="margin:4px 0 0;font-size:1.25rem;">${c.filter(r=>!!n.earnedIds[r.id]).length}/${c.length} Earned · ${n.currentStreak}-day Studio Streak</h2>
            </div>
            <button type="button" class="yp-pill" id="btnCloseCabinet" aria-label="Close achievements">✕</button>
          </div>
          <div style="margin:6px 0 -4px;text-align:right;">
            <a href="${Ie(Le(),"/stats/")}#trophies" style="font-size:0.8rem;font-weight:700;text-decoration:none;color:var(--cyan-ink);">${h(f("view_full_stats"))}</a>
          </div>
          <div class="yp-mode-tabs" style="margin-top:14px;">
            <button type="button" class="yp-mode-tab ${k==="yapp"?"active":""}" id="cabTabYapp">Y.A.P.P. & Studio</button>
            <button type="button" class="yp-mode-tab ${k==="all"?"active":""}" id="cabTabAll">All Three Ten (${Xe.length})</button>
          </div>
          <div class="yapp-cab-grid">
            ${c.map(r=>{const m=!!n.earnedIds[r.id];return`
                  <div class="yapp-cab-item ${m?"earned":""}">
                    ${Je(r,m,54)}
                    <div class="yapp-cab-name">${h(r.name)}</div>
                    <div class="yapp-cab-desc">${h(m?r.flavor:r.criteria)}</div>
                  </div>
                `}).join("")}
          </div>
        </div>
      </div>
    `}function kt(){return!C||!b?"":`
      <div class="yapp-modal-backdrop" id="profileBackdrop" role="dialog" aria-modal="true" aria-label="${h(f("profile_title"))}">
        <div class="yapp-modal-card" style="max-width:440px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px;">
            <div>
              <span class="tag">${h(f("profile_kicker"))}</span>
              <h2 style="margin:4px 0 0;font-size:1.2rem;">${h(f("profile_title"))}</h2>
            </div>
            <button type="button" class="yp-pill" id="btnCloseProfile" aria-label="${h(f("close"))}">✕</button>
          </div>
          ${rs(b.provider,b.email)}
          <label style="display:block;font-size:0.82rem;font-weight:700;margin-bottom:6px;" for="yappHandleInput">${h(f("profile_handle_label"))}</label>
          <input id="yappHandleInput" type="text" maxlength="25" value="${h(I)}" style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid var(--line-strong);font-size:0.95rem;margin-bottom:4px;" />
          <div style="font-size:0.78rem;color:var(--muted);margin-bottom:14px;">${h(f("profile_shared_hint"))}</div>

          <div style="font-size:0.82rem;font-weight:700;margin-bottom:8px;">${h(f("profile_avatar_style"))}</div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px;">
            ${et.map(n=>{const c=j[n]??b.photoUrl;return`
                <button type="button" data-avatar-style="${n}" class="yapp-avatar-choice ${Y===n?"active":""}">
                  <img src="${h(c)}" alt="${n}" width="44" height="44" style="border-radius:50%;" />
                  <span style="font-size:0.7rem;font-weight:700;text-transform:capitalize;">${n}</span>
                </button>
              `}).join("")}
          </div>

          ${te?`<div style="color:#b91c1c;font-size:0.82rem;font-weight:700;margin-bottom:10px;">${h(te)}</div>`:""}
          <div style="display:flex;justify-content:flex-end;gap:8px;">
            <button type="button" class="yp-pill" id="btnCancelProfile">${h(f("cancel"))}</button>
            <button type="button" class="yp-btn yp-btn-amber" id="btnSaveProfile" ${O?"disabled":""}>${h(O?f("saving"):f("profile_save"))}</button>
          </div>
        </div>
      </div>
    `}function _t(){return V.length===0?"":`
      <div class="yapp-toast-stack" aria-live="polite">
        ${V.map(n=>`
              <div class="yapp-toast">
                ${Je(n,!0,40)}
                <div>
                  <div style="font-size:0.68rem;font-family:var(--font-mono);color:#fde047;text-transform:uppercase;letter-spacing:0.1em;font-weight:800;">Achievement Unlocked</div>
                  <div style="font-weight:800;font-size:0.9rem;">${h(n.name)}</div>
                </div>
              </div>
            `).join("")}
      </div>
    `}function Mt(){const n=e.isDailyGated(),c=e.mode==="daily"&&!n&&g&&e.dailyPendingStart&&!e.solved,y=e.getSpec();if(n&&g)return ze||(ze=!0,E("dotd_cta_shown",{game_id:"yapp",tier:e.tier})),`
        <div class="yapp-board-overlay">
          <div class="yapp-overlay-card">
            <div class="yapp-overlay-kicker">${h(f("daily_num",{n:u}))}</div>
            <h3>${h(f("sign_in_for_daily"))}</h3>
            <p>${h(f("daily_gate_sub"))}</p>
            ${$?`<div style="color:#fca5a5;font-size:0.8rem;margin-bottom:10px;">${h($)}</div>`:""}
            <div class="yapp-overlay-actions" style="grid-template-columns:1fr;">
              <button type="button" class="yp-btn yp-btn-dark" id="btnSignInApple" ${_?"disabled":""}>${h(_?f("signing_in"):f("sign_in_apple"))}</button>
              <button type="button" class="yp-btn yp-btn-light" id="btnSignInGoogle" ${_?"disabled":""}>${h(_?f("signing_in"):f("sign_in_google"))}</button>
              <button type="button" class="yp-btn" id="btnSwitchFreeGate">${h(f("play_free_instead"))}</button>
            </div>
          </div>
        </div>
      `;if(c)return`
        <div class="yapp-board-overlay">
          <div class="yapp-overlay-card">
            <div class="yapp-overlay-kicker">${h(f("daily_num",{n:u}))} · ${h(me(e.tier))}</div>
            <h3>${y.shortLabel}</h3>
            <p>${y.waypoints} waypoints · ${y.walls} walls</p>
            <div class="yapp-overlay-actions">
              <button type="button" class="yp-btn yp-btn-amber" id="btnStartDaily" style="width:100%;padding:12px 18px;font-size:0.95rem;">${h(f("start_daily",{tier:me(e.tier)}))}</button>
            </div>
          </div>
        </div>
      `;if(e.paused&&!e.solved&&!F)return`
        <div class="ttl-pause-overlay">
          <div class="ttl-pause-box">
            <span class="tag"><span class="status-dot" aria-hidden="true"></span>${e.mode==="daily"?`Daily #${u} · ${y.label}`:`Free Play · ${y.label}`}</span>
            <h2>${h(f("paused"))}</h2>
            <p><strong>${we(e.elapsedSec)}</strong></p>
            <button type="button" class="ttl-pause-resume-btn" id="btnResumeGame">${is} ${h(f("resume"))}</button>
          </div>
        </div>
      `;if(e.solved&&B){const r=e.getScorePreview(),m=e.lockedCompletion?.elapsedSec??e.elapsedSec,v=e.lockedCompletion?.moves??e.backtracks,S=e.mode==="daily"?e.getNextUnfinishedDailyTier():null;return`
        <div class="yapp-board-overlay">
          <div class="yapp-overlay-card">
            <div class="yapp-overlay-kicker">${r.flawless?"★ FLAWLESS SINGLE STROKE!":"CIRCUIT COMPLETE!"}</div>
            <div class="yapp-overlay-score">${r.total.toLocaleString()} pts</div>
            <div class="yapp-overlay-meta">
              Time ${we(m)} · ${v===0?"0 Trims":`${v} ${v===1?"Trim":"Trims"}`}
            </div>
            ${x?`<div class="yapp-overlay-status">${h(x)}</div>`:""}
            <div class="yapp-overlay-actions">
              ${e.mode==="daily"&&S?`<button type="button" class="yp-btn yp-btn-amber" id="btnNextDaily">${h(f("play_tier",{tier:me(S)}))}</button>`:e.mode==="free"?`<button type="button" class="yp-btn yp-btn-amber" id="btnNewFreeWin">${h(f("next_board"))}</button>`:""}
              <button type="button" class="yp-btn ttl-inline-share-btn" id="btnCopyShare">${st} ${h(f("share_result"))}</button>
              <button type="button" class="yp-btn" id="btnDismissVictory">${h(f("view_board"))}</button>
            </div>
          </div>
        </div>
      `}return""}function Ct(){if(e.mode!=="daily")return"";const n=e.getYesterdaySolution(),c=Z[e.tier],y=n.board.solution.slice(0,Math.max(1,Math.min(K,n.board.totalCells)));return`
      <div class="yp-card">
        <div class="yp-card-head" style="margin-bottom:${ve?"8px":"0"};">
          <div>
            <h2>${h(f("yesterday_solution"))}</h2>
            <div style="font-size:0.76rem;color:var(--muted);">${n.dateKey} · ${h(me(e.tier))} ${c.shortLabel}</div>
          </div>
          <button type="button" class="yp-pill" id="btnToggleYest">${h(ve?f("hide"):f("replay"))}</button>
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
    `}function Tt(){if(e.mode==="free")return`
        <div class="yp-card yp-free-hook">
          <div style="font-family:var(--font-mono);font-size:0.68rem;letter-spacing:0.12em;text-transform:uppercase;color:#fbbf24;font-weight:800;">${h(f("free_play"))}</div>
          <h2 style="margin:4px 0 0;font-size:1.05rem;color:#fff;">${h(f("daily_num",{n:u}))}</h2>
          <p>${h(f("free_practice_sub",{n:u,done:e.getSweepCount()}))}</p>
          <button type="button" class="yp-btn yp-btn-amber" id="btnHookToDaily" style="width:100%;">${h(f("play_daily_num",{n:u}))}</button>
        </div>
      `;const n=e.getSpec();return`
      <div class="yp-card">
        <div class="yp-card-head">
          <div>
            <h2>${h(f("stats_standings"))}</h2>
            <div style="font-size:0.76rem;color:var(--muted);">${h(f("daily_num",{n:u}))} · ${h(me(e.tier))} ${n.shortLabel}</div>
          </div>
          <span class="tag">${ns(R,Nt())}</span>
        </div>
        ${P?`<div style="font-size:0.84rem;color:var(--muted);padding:12px 0;text-align:center;">${h(f("loading_standings"))}</div>`:T.length===0?`<div style="font-size:0.84rem;color:var(--muted);padding:12px 0;text-align:center;">${h(f("no_clears_yet"))}</div>`:`
                <div class="yp-lb-list">
                  ${T.slice(0,12).map(c=>`
                        <div class="yp-lb-row ${c.isCurrentUser?"is-me":""}">
                          <div class="yp-lb-rank">#${c.rank}</div>
                          <img class="yp-lb-avatar" src="${h(c.avatar||"/img/yapp/icon.svg")}" alt="" width="28" height="28" />
                          <div style="min-width:0;">
                            <div class="yp-lb-name">${h(c.displayName)}${c.isCreator?'<span class="yp-creator-tag">LAB</span>':""}</div>
                            <div class="yp-lb-detail">${h(c.detail)}</div>
                          </div>
                          <div class="yp-lb-score">${c.score.toLocaleString()}</div>
                        </div>
                      `).join("")}
                </div>
              `}
      </div>
    `}function o(){os({user:b?{name:b.name,photoUrl:b.photoUrl,nameIsGenerated:b.nameIsGenerated}:null,authResolved:g,onOpenProfile:St,onSignIn:()=>{$=null,e.openDailyTier(),o()},onSignOut:async()=>{await Ot(),x=null,B=!1,o()}});const n=e.getSpec(),c=e.getDayCompletions(),y=e.getSweepCount(),r=e.getStudioState(),m=!!(e.signedInUser||!g),v=e.isBoardBlocked(),S=e.isDailyGated(),Q=e.mode==="daily"&&!S&&g&&e.dailyPendingStart&&!e.solved,ne=e.lockedCompletion?.elapsedSec??e.elapsedSec,ye=e.lockedCompletion?.moves??e.backtracks,Ae=Math.round(e.path.length/e.board.totalCells*100),Ke=e.board.totalCells-e.path.length,je=e.earlyFinishNotice?`Fill all ${Ke} remaining ${Ke===1?"square":"squares"} before finishing on #${e.board.waypoints.length} — drag back to re-route.`:ke??"";a.innerHTML=`
      <header class="yapp-header">
        <div class="yapp-brand">
          <div class="ttl-switcher-wrap">
            <button type="button" class="ttl-switcher-trigger" id="btnGameSwitcher" aria-haspopup="menu" aria-expanded="${q?"true":"false"}" title="Switch Three Ten Labs game">
              <img class="yapp-brand-icon" src="/img/yapp/icon.svg" alt="Y.A.P.P." width="52" height="52" />
              <div>
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>04 / Daily Path Puzzle</span>
                <h1 class="ttl-switcher-title">Y.A.P.P. ${Vt}</h1>
              </div>
            </button>
            ${Xt("yapp",q)}
          </div>
          <p>Yet Another Path Puzzle · Draw one unbroken line from 1 to ${n.waypoints} without crossing walls, visiting every square.</p>
        </div>

        <div class="yapp-header-actions">
          <button type="button" class="yp-pill" id="btnOpenTutorial" title="Animated How to Play guide">${Qt()}</button>
          <button type="button" class="yp-pill" id="btnOpenCabinet" title="Three Ten Achievements">🏆 <span>${Object.keys(r.earnedIds).length}</span></button>
          <button type="button" class="yp-pill" id="btnMute" aria-label="${z.isMuted()?"Unmute sound":"Mute sound"}" title="${z.isMuted()?"Unmute sound":"Mute sound"}">
            ${Zt(z.isMuted())}
          </button>
        </div>
      </header>

      <!-- Mobile Above-the-Board Mode & Difficulty Switcher (shown <= 960px) -->
      <div class="ttl-mobile-switcher" aria-label="Puzzle mode and difficulty">
        <div class="ttl-ms-top">
          <div class="ttl-ms-modes">
            <button type="button" class="ttl-ms-mode ${e.mode==="daily"?"active":""}" data-mode="daily">${es(f("daily_num",{n:u}),!e.signedInUser)}</button>
            <button type="button" class="ttl-ms-mode ${e.mode==="free"?"active":""}" data-mode="free">${h(f("free_play"))}</button>
          </div>
          <span class="ttl-ms-meta">${e.mode==="daily"?`${y}/3`:`${e.board.seed}`}</span>
        </div>
        <div class="ttl-ms-tiers">
          ${["easy","medium","hard"].map(U=>{const Se=e.mode==="daily"&&m?c[U]:null;return`
                <button type="button" class="ttl-ms-tier ${e.tier===U?"active":""} ${Se?"done":""}" data-tier="${U}">
                  <span>${h(me(U))}</span>
                  ${Se?"<span>✓</span>":`<span style="opacity:0.7;">${Z[U].shortLabel}</span>`}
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
                <span class="yapp-metric-label">${h(f("cells"))}</span>
                <span class="yapp-metric-val amber" id="yappCellsVal">${e.path.length}/${e.board.totalCells}</span>
              </div>
              <div class="yapp-metric">
                <span class="yapp-metric-label">${h(f("trims"))}</span>
                <span class="yapp-metric-val" id="yappTrimsVal">${ye}</span>
              </div>
              <div class="yapp-metric">
                <span class="yapp-metric-label">${h(f("time"))}</span>
                <span class="ttl-time-row">
                  <span class="yapp-metric-val ${ge?"timer-flash":""}" id="yappClock">${we(ne)}</span>
                  ${e.canPause()?`<button type="button" class="ttl-pause-mini-btn" id="btnPauseGame" aria-label="${h(f("pause"))}" title="${h(f("pause"))}">${Jt}</button>`:'<span class="ttl-pause-slot" aria-hidden="true"></span>'}
                </span>
              </div>
            </div>
            <div class="yapp-stage-actions">
              <button type="button" class="yp-stage-btn ${ie?"is-hinting":""}" id="btnHint" ${e.solved||v?"disabled":""}>${us} ${h(ie?f("stop"):f("hint"))}</button>
              <button type="button" class="yp-stage-btn" id="btnUndo" ${e.solved||v||e.path.length<=1?"disabled":""}>↶ ${h(f("step"))}</button>
              <button type="button" class="yp-stage-btn" id="btnClear" ${v||e.solved&&e.mode==="daily"||e.path.length<=1&&!e.solved?"disabled":""}>↺ ${h(f("clear"))}</button>
            </div>
          </div>

          <div id="yappNoticeSlot">${je?`<div class="yapp-notice-pill">${je}</div>`:""}</div>

          <div class="yapp-board-wrap ${Q||S&&g||e.paused?"is-masked":""}" id="yappBoardWrap">
            ${qe({board:e.board,path:e.path,solved:e.solved,nextExpectedWp:e.getNextExpectedWaypoint(),hintCell:oe,blockedCell:xe,interactive:!e.solved&&!v,gradId:"yappRibbonGrad"})}
            ${Mt()}
          </div>

          <div class="yapp-progress-bar" aria-hidden="true">
            <div class="yapp-progress-fill" id="yappProgressFill" style="width:${Ae}%;"></div>
          </div>

          <div class="yapp-board-foot">
            <span>Drag across squares · Tap earlier square to trim · Arrow keys / WASD</span>
            ${e.solved&&!B?'<button type="button" class="yp-stage-btn" id="btnShowResult">Show Score Summary</button>':e.mode==="free"?'<button type="button" class="yp-stage-btn" id="btnNewFreeFoot">New Free Board →</button>':`<span>Next Daily in <strong id="yappCountdown" style="color:#fde68a;font-family:var(--font-mono);">${Qe(Ze())}</strong></span>`}
          </div>
        </section>

        <aside class="yapp-side">
          <div class="yp-card yp-card-mode-desktop">
            <div class="yp-mode-tabs">
              <button type="button" class="yp-mode-tab ${e.mode==="daily"?"active":""}" data-mode="daily">${e.signedInUser?"":"🔒 "}${h(f("daily_num",{n:u}))}</button>
              <button type="button" class="yp-mode-tab ${e.mode==="free"?"active":""}" data-mode="free">${h(f("free_play"))}</button>
            </div>

            <div class="yp-tier-grid">
              ${["easy","medium","hard"].map(U=>{const Se=Z[U],fe=e.mode==="daily"&&m?c[U]:null;return`
                    <button type="button" class="yp-tier-btn ${e.tier===U?"active":""} ${fe?"done":""}" data-tier="${U}">
                      <span class="yp-tier-name">${h(me(U))}</span>
                      <span class="yp-tier-sub">${fe?`✓ ${we(fe.elapsedSec)}`:Se.shortLabel}</span>
                    </button>
                  `}).join("")}
            </div>

            <div class="yp-meta-row">
              ${e.mode==="daily"?`<span>Daily Sweep <strong>${y}/3</strong></span><span>Streak <strong>${r.currentStreak}d</strong></span>`:`<span>Seed <strong>#${e.board.seed}</strong></span><button type="button" class="yp-pill" id="btnNewFreeSide" style="padding:4px 10px;font-size:0.76rem;">New Board</button>`}
            </div>
          </div>

          ${e.solved?(()=>{const U=e.getScorePreview(),Se=e.lockedCompletion?.elapsedSec??e.elapsedSec,fe=e.lockedCompletion?.moves??e.backtracks,Ve=e.mode==="daily"?e.getNextUnfinishedDailyTier():null;return`
                    <div class="yp-card yp-result-card ${U.flawless?"perfect":""}">
                      <span class="tag" style="color:${U.flawless?"#f6c963":"#fbbf24"};">
                        ${U.flawless?"★ Flawless Single Stroke!":"Circuit Complete!"}
                      </span>
                      <div class="yp-result-score">${U.total.toLocaleString()} pts</div>
                      <div class="yp-result-meta">
                        <span>Time ${we(Se)}</span>
                        <span>${fe===0?"0 Trims":`${fe} ${fe===1?"Trim":"Trims"}`}</span>
                      </div>
                      ${x&&e.mode==="daily"?`<div style="font-size:0.76rem;color:#93c5fd;margin:-4px 0 10px;">${h(x)}</div>`:""}
                      <div class="yp-result-actions">
                        <button type="button" class="yp-btn yp-btn-amber ttl-inline-share-btn" id="btnSideShare">${st} ${h(f("share_result"))}</button>
                        ${e.mode==="daily"&&Ve?`<button type="button" class="yp-btn" id="btnSideNextDaily">Play ${Z[Ve].label} →</button>`:e.mode==="free"?'<button type="button" class="yp-btn" id="btnSideNewFree">Next Board →</button>':""}
                      </div>
                    </div>
                  `})():""}

          ${Tt()}
          ${Ct()}
        </aside>
      </div>

      ${$t()}
      ${kt()}
      ${ts({gameId:"yapp",open:L,step:N})}
      ${ss({open:D,scope:ee,input:D?Re():null,summary:D?at(p,u):null,copied:w,savedImage:M})}
      ${as(F)}
      ${_t()}
    `,xt()}function xt(){const n=a.querySelector("#yappBoardWrap");n&&(n.addEventListener("contextmenu",r=>{r.preventDefault(),X=!1,ae=-1}),n.addEventListener("pointerdown",r=>{if(r.button!==0||e.solved||e.isBoardBlocked())return;const m=He(r.clientX,r.clientY);if(m===null)return;r.preventDefault(),W(!1);const v=e.path[e.path.length-1],S=e.path.indexOf(m);m===v?(X=!0,ae=r.pointerId):S!==-1?(X=!0,ae=r.pointerId,ue(m,{allowTrim:!0})):(X=!0,ae=r.pointerId,ue(m,{allowTrim:!1,allowCornerBridge:!0}))})),a.querySelector("#btnPauseGame")?.addEventListener("click",()=>{be(),W(!1),e.pause()&&o()}),a.querySelector("#btnResumeGame")?.addEventListener("click",()=>{e.resume()&&o()}),a.querySelector("#btnHint")?.addEventListener("click",Oe),a.querySelector("#btnUndo")?.addEventListener("click",()=>{W(!1),e.undoStep()&&(z.play("retract"),o())}),a.querySelector("#btnClear")?.addEventListener("click",()=>{W(!1);const r=Math.max(0,e.path.length-1),m=e.elapsedSec;e.clearPath()&&(E("game_restarted",{game_id:"yapp",mode:e.mode,tier:e.tier,moves_before_reset:r,elapsed_sec:m}),z.play("undo"),o())}),a.querySelector("#btnStartDaily")?.addEventListener("click",Ye),a.querySelector("#btnShowResult")?.addEventListener("click",()=>{B=!0,o()}),a.querySelector("#btnDismissVictory")?.addEventListener("click",()=>{B=!1,o()}),a.querySelector("#btnNextDaily")?.addEventListener("click",()=>{const r=e.getNextUnfinishedDailyTier();r&&(W(!1),x=null,B=!1,e.setTier(r),o(),he(!0))});const c=()=>{se("a new board","New Free Board",()=>{const m=e.solved,v=Math.max(0,e.path.length-1);W(!1),x=null,B=!1,ce=0,e.newFreePuzzle(),E("game_new_free_deal",{game_id:"yapp",tier:e.tier,prev_solved:m,prev_moves:v}),window.history.replaceState({},"",Ie(Le(),"/yapp/")),o()})};a.querySelector("#btnNewFreeWin")?.addEventListener("click",c),a.querySelector("#btnNewFreeFoot")?.addEventListener("click",c),a.querySelector("#btnNewFreeSide")?.addEventListener("click",c),a.querySelector("#btnSideNewFree")?.addEventListener("click",c),a.querySelector("#btnSideNextDaily")?.addEventListener("click",()=>{const r=e.getNextUnfinishedDailyTier();r&&(B=!1,x=null,e.openDailyTier(r),o(),he())});const y=()=>{e.solved&&(ee="puzzle",w=!1,M=!1,D=!0,o())};if(a.querySelector("#btnCopyShare")?.addEventListener("click",y),a.querySelector("#btnSideShare")?.addEventListener("click",y),D){const r=Re(),m=at(p,u);ls({root:a,open:D,scope:ee,input:r,summary:m,onClose:()=>{D=!1,o()},onScopeChange:v=>{ee=v,w=!1,M=!1,o()},onCopied:()=>{w=!0,o(),window.setTimeout(()=>{D&&(w=!1,o())},1800)},onSavedImage:()=>{M=!0,o(),window.setTimeout(()=>{D&&(M=!1,o())},1800)},onTrackShare:()=>{const v=e.getScorePreview();E("share_game",{game_id:"yapp",mode:e.mode,tier:e.tier,score:v.total})}})}a.querySelector("#btnConfirmKeepPlaying")?.addEventListener("click",re),a.querySelector("#switchConfirmBackdrop")?.addEventListener("click",r=>{r.target.id==="switchConfirmBackdrop"&&re()}),a.querySelector("#btnConfirmProceed")?.addEventListener("click",()=>{const r=F?.onConfirm;F=null,r?.()}),a.querySelectorAll("[data-mode]").forEach(r=>{r.addEventListener("click",()=>{W(!1),pe();const m=e.mode,v=r.dataset.mode;if(v===m)return;const S=v==="daily"?`Daily #${u}`:"Free Play";se(S,`Switch to ${S}`,()=>{v==="daily"?e.setMode("daily")&&(ce=0,E("mode_changed",{game_id:"yapp",from_mode:m,to_mode:"daily",tier:e.tier}),x=null,B=!1,window.history.replaceState({},"",Ie(Le(),"/yapp/")),o(),he(!0)):e.setMode("free")&&(ce=0,E("mode_changed",{game_id:"yapp",from_mode:m,to_mode:"free",tier:e.tier}),B=!1,o())})})}),a.querySelectorAll("[data-tier]").forEach(r=>{r.addEventListener("click",()=>{W(!1),pe(),K=1;const m=e.tier,v=r.dataset.tier;if(v===m)return;const S=Z[v].label;se(S,`Switch to ${S}`,()=>{e.setTier(v)&&(ce=0,E("tier_changed",{game_id:"yapp",mode:e.mode,from_tier:m,to_tier:v}),x=null,B=!1,o(),e.mode==="daily"&&he(!0))})})}),a.querySelector("#btnHookToDaily")?.addEventListener("click",()=>{W(!1),se(`Daily #${u}`,`Switch to Daily #${u}`,()=>{e.openDailyTier(),x=null,B=!1,o(),he(!0)})}),a.querySelector("#btnSwitchFreeGate")?.addEventListener("click",()=>{W(!1),e.setMode("free"),o()}),a.querySelector("#btnToggleYest")?.addEventListener("click",()=>{if(ve=!ve,pe(),ve){E("yesterday_solution_opened",{game_id:"yapp",tier:e.tier}),K=1;const r=e.getYesterdaySolution().board.totalCells;de=window.setInterval(()=>{K++,K>=r&&(K=r,pe()),o()},120)}o()}),a.querySelector("#btnYestPlay")?.addEventListener("click",()=>{if(de!==null){pe(),o();return}const r=e.getYesterdaySolution().board.totalCells;K>=r&&(K=1),de=window.setInterval(()=>{K++,K>=r&&(K=r,pe()),o()},120),o()}),a.querySelector("#btnYestFull")?.addEventListener("click",()=>{pe(),K=e.getYesterdaySolution().board.totalCells,o()}),a.querySelector("#btnGameSwitcher")?.addEventListener("click",r=>{r.stopPropagation(),q=!q,o()}),a.querySelector("#btnMute")?.addEventListener("click",()=>{z.toggleMute(),o()}),a.querySelectorAll(".ttl-switcher-menu a").forEach(r=>{r.addEventListener("click",()=>{E("game_switched",{from_game:"yapp",to_game:r.getAttribute("href")||"unknown",source:"switcher"})})}),a.querySelector("#btnOpenTutorial")?.addEventListener("click",()=>{N=0,L=!0,E("tutorial_opened",{game_id:"yapp",step_reached:1}),o()}),a.querySelector("#btnCloseTutorial")?.addEventListener("click",()=>{L=!1,o()}),a.querySelector("#btnTutDone")?.addEventListener("click",()=>{L=!1,E("tutorial_completed",{game_id:"yapp",step_reached:3}),o()}),a.querySelector("#btnTutPrev")?.addEventListener("click",()=>{N=Math.max(0,N-1),o()}),a.querySelector("#btnTutNext")?.addEventListener("click",()=>{N=Math.min(2,N+1),o()}),a.querySelectorAll("[data-tut-step]").forEach(r=>{r.addEventListener("click",()=>{N=Number(r.dataset.tutStep),o()})}),a.querySelector("#tutorialBackdrop")?.addEventListener("click",r=>{r.target.id==="tutorialBackdrop"&&(L=!1,o())}),a.querySelector("#btnOpenCabinet")?.addEventListener("click",()=>{H=!0,o()}),a.querySelector("#btnCloseCabinet")?.addEventListener("click",()=>{H=!1,o()}),a.querySelector("#cabinetBackdrop")?.addEventListener("click",r=>{r.target.id==="cabinetBackdrop"&&(H=!1,o())}),a.querySelector("#cabTabYapp")?.addEventListener("click",()=>{k="yapp",o()}),a.querySelector("#cabTabAll")?.addEventListener("click",()=>{k="all",o()}),a.querySelector("#btnSignInApple")?.addEventListener("click",async()=>{E("dotd_cta_tapped",{game_id:"yapp",provider:"apple"}),_=!0,$=null,o();try{await qt(),E("sign_in_completed",{game_id:"yapp",provider:"apple"})}catch(r){const m=r instanceof Error?r.message:"Apple sign-in cancelled.";E("sign_in_failed",{game_id:"yapp",provider:"apple",error_code:m}),$=m}finally{_=!1,o()}}),a.querySelector("#btnSignInGoogle")?.addEventListener("click",async()=>{E("dotd_cta_tapped",{game_id:"yapp",provider:"google"}),_=!0,$=null,o();try{await Ft(),E("sign_in_completed",{game_id:"yapp",provider:"google"})}catch(r){const m=r instanceof Error?r.message:"Google sign-in cancelled.";E("sign_in_failed",{game_id:"yapp",provider:"google",error_code:m}),$=m}finally{_=!1,o()}}),a.querySelector("#btnCloseProfile")?.addEventListener("click",()=>{C=!1,o()}),a.querySelector("#btnCancelProfile")?.addEventListener("click",()=>{C=!1,o()}),a.querySelector("#profileBackdrop")?.addEventListener("click",r=>{r.target.id==="profileBackdrop"&&(C=!1,o())}),a.querySelector("#yappHandleInput")?.addEventListener("input",r=>{I=r.target.value}),a.querySelectorAll("[data-avatar-style]").forEach(r=>{r.addEventListener("click",()=>{Y=r.dataset.avatarStyle,o()})}),a.querySelector("#btnSaveProfile")?.addEventListener("click",async()=>{if(b){O=!0,te=null,o();try{const r=j[Y]??await tt(b.uid,Y),m=b.name,v=b.photoUrl,S=await Yt(b,{name:I,photoUrl:r});E("profile_updated",{game_id:"yapp",changed_name:S.name!==m,changed_avatar:S.photoUrl!==v}),b=S,e.setSignedInUser({uid:S.uid,email:S.email,name:S.name,photoUrl:S.photoUrl,nameIsGenerated:S.nameIsGenerated,photoIsGenerated:S.photoIsGenerated,provider:S.provider}),C=!1,o()}catch(r){te=r instanceof Error?r.message:"Unable to save profile."}finally{O=!1,o()}}})}window.addEventListener("pointermove",n=>{if(!X||n.pointerId!==ae)return;if(n.pointerType==="mouse"&&n.buttons===0){X=!1,ae=-1;return}const c=He(n.clientX,n.clientY);c!==null&&ue(c,{allowTrim:!1,allowCornerBridge:!0})});const be=n=>{n&&n.pointerId!==ae||X&&(X=!1,ae=-1)};window.addEventListener("pointerup",be),window.addEventListener("pointercancel",be),window.addEventListener("blur",()=>be()),document.addEventListener("visibilitychange",()=>{document.hidden&&be()}),window.addEventListener("click",n=>{q&&!n.target?.closest(".ttl-switcher-wrap")&&(q=!1,o())}),window.addEventListener("keydown",n=>{if(n.target?.tagName==="INPUT"){n.key==="Escape"&&C&&(C=!1,o());return}if(q&&n.key==="Escape"){q=!1,o();return}if(L&&n.key==="Escape"){L=!1,o();return}if(C&&n.key==="Escape"){C=!1,o();return}if(H&&n.key==="Escape"){H=!1,o();return}if(D){n.key==="Escape"&&(D=!1,o());return}if(F){n.key==="Escape"&&re();return}if(e.paused&&!e.solved){(n.key==="Enter"||n.key===" "||n.key==="Escape")&&(n.preventDefault(),e.resume()&&o());return}if(e.dailyPendingStart&&!e.isDailyGated()&&g){(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),Ye());return}if(e.isBoardBlocked())return;const c=n.key.toLowerCase(),y=e.path[e.path.length-1],r=e.board.size,m=Math.floor(y/r),v=y%r;n.key==="ArrowUp"||c==="w"?(n.preventDefault(),m>0&&ue((m-1)*r+v)):n.key==="ArrowDown"||c==="s"?(n.preventDefault(),m<r-1&&ue((m+1)*r+v)):n.key==="ArrowLeft"||c==="a"?(n.preventDefault(),v>0&&ue(m*r+(v-1))):n.key==="ArrowRight"||c==="d"?(n.preventDefault(),v<r-1&&ue(m*r+(v+1))):c==="h"?Oe():c==="z"||n.key==="Backspace"?(W(!1),e.undoStep()&&(z.play("retract"),o())):c==="r"?(W(!1),e.clearPath()&&(z.play("undo"),o())):n.key==="Escape"&&(ie||oe!==null)&&W(!0)}),window.setInterval(()=>{const n=e.tickElapsed(),c=document.getElementById("yappClock");c&&!e.solved&&!e.isBoardBlocked()&&(c.textContent=we(n));const y=document.getElementById("yappCountdown");y&&(y.textContent=Qe(Ze()))},500),Kt({shouldPause:()=>e.canPause()&&!F&&!L&&!C&&!H&&!_,onPause:()=>{be(),W(!1),e.pause()&&o()}}),jt({mountedDateKey:p,isMidAttempt:()=>!e.solved&&!e.isBoardBlocked()&&e.path.length>1}),Dt(()=>{o()}),o()}const pt=document.getElementById("yapp-app");pt&&fs(pt);
