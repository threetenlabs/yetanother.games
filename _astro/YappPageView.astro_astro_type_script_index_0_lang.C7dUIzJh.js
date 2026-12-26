import{D as Et,S as Pt,r as Ve,g as _t,A as Je}from"./dailyStore.MboajcIZ.js";import{a as ht,b as ut,g as Bt,s as Dt,f as Se,o as Xe,p as Qe,r as It,e as M,t as A,d as Lt,h as Nt,i as qt,u as Ft,v as Wt,j as Ut,w as zt,G as Ze,k as Gt,z as et,A as Yt,B as Ot}from"./headerAuth.D0EFXSdv.js";import{h as yt,m as Rt,p as z,w as Ht,a as Kt,C as jt,P as Vt,c as Jt,d as Xt,e as Qt,S as tt,g as Zt,i as es,j as ts,b as ss,f as as,k as is,l as st,n as ns}from"./rng.JjhgMjmP.js";import{s as rs,t as N,b as at,l as Be,g as De}from"./i18n.BGj8OeOC.js";const J={easy:{tier:"easy",label:"Easy",shortLabel:"5×5",size:5,waypoints:6,walls:5,parSec:45,baseScore:6e3,cleanBonus:3e3,speedBonus:1500,desc:"5×5 grid · 6 waypoints"},medium:{tier:"medium",label:"Medium",shortLabel:"6×6",size:6,waypoints:8,walls:9,parSec:75,baseScore:1e4,cleanBonus:4500,speedBonus:2e3,desc:"6×6 grid · 8 waypoints"},hard:{tier:"hard",label:"Hard",shortLabel:"7×7",size:7,waypoints:10,walls:14,parSec:120,baseScore:15e3,cleanBonus:6e3,speedBonus:2500,desc:"7×7 grid · 10 waypoints"}};function it(a){return yt(`yapp-daily-v1:${a}`)}function X(a,t){return a<t?`${a}-${t}`:`${t}-${a}`}function Me(a){const t=new Set;for(const[s,i]of a)t.add(X(s,i));return t}function ft(a,t,s){const i=Math.floor(a/s),l=a%s,c=Math.floor(t/s),h=t%s;return Math.abs(i-c)+Math.abs(l-h)===1}function qe(a,t){const s=Math.floor(a/t),i=a%t,l=[];return s>0&&l.push((s-1)*t+i),s<t-1&&l.push((s+1)*t+i),i>0&&l.push(s*t+(i-1)),i<t-1&&l.push(s*t+(i+1)),l}function ls(a,t){const s=a*a,i=[];for(let h=0;h<a;h++)if(h%2===0)for(let u=0;u<a;u++)i.push(h*a+u);else for(let u=a-1;u>=0;u--)i.push(h*a+u);const l=new Int16Array(s);for(let h=0;h<s;h++)l[i[h]]=h;const c=s*24;for(let h=0;h<c;h++)if(t()<.5){const e=i[0],f=qe(e,a).filter(E=>E!==i[1]);if(f.length===0)continue;const k=f[Math.floor(t()*f.length)],S=l[k];let g=0,x=S-1;for(;g<x;){const E=i[g];i[g]=i[x],i[x]=E,l[i[g]]=g,l[i[x]]=x,g++,x--}}else{const e=i[s-1],f=qe(e,a).filter(E=>E!==i[s-2]);if(f.length===0)continue;const k=f[Math.floor(t()*f.length)];let g=l[k]+1,x=s-1;for(;g<x;){const E=i[g];i[g]=i[x],i[x]=E,l[i[g]]=g,l[i[x]]=x,g++,x--}}return t()<.5&&i.reverse(),i}function mt(a,t,s){if(t<=0||t>=a.length-1)return!1;const i=a[t-1],l=a[t],c=a[t+1],h=Math.floor(l/s)-Math.floor(i/s),u=l%s-i%s,e=Math.floor(c/s)-Math.floor(l/s),f=c%s-l%s;return h!==e||u!==f}function os(a,t){let s=0;for(let i=1;i<a.length-1;i++)mt(a,i,t)&&s++;return s}function nt(a,t,s){const i=J[t],l=i.size,c=l*l,h=Rt(yt(`yapp:${t}:${a}:${s}`)),u=ls(l,h),e=new Int16Array(c);for(let b=0;b<c;b++)e[u[b]]=b;const f=i.waypoints,k=new Set([0,c-1]),S=[0];for(let b=1;b<f-1;b++){const $=Math.round(b*(c-1)/(f-1));let C=$,B=-1e9;const O=l>=7?2:1;for(let j=-O;j<=O;j++){const Y=$+j;if(Y<=1||Y>=c-2||k.has(Y)||k.has(Y-1)||k.has(Y+1))continue;const te=mt(u,Y,l)?2.4:0,H=Math.abs(j)*.65,w=te-H+h()*.3;w>B&&(B=w,C=Y)}k.add(C),S.push(C)}S.push(c-1),S.sort((b,$)=>b-$);const g=S.map((b,$)=>({num:$+1,cell:u[b]})),x=new Set;for(let b=0;b<c-1;b++)x.add(X(u[b],u[b+1]));const E=[];for(let b=0;b<l;b++)for(let $=0;$<l;$++){const C=b*l+$;if($+1<l){const B=C+1;if(!x.has(X(C,B))){const O=Math.abs(e[C]-e[B]);E.push({a:C,b:B,score:O+h()*3.5})}}if(b+1<l){const B=C+l;if(!x.has(X(C,B))){const O=Math.abs(e[C]-e[B]);E.push({a:C,b:B,score:O+h()*3.5})}}}E.sort((b,$)=>$.score-b.score);const R=new Uint8Array(c),P=[];for(const b of E){if(P.length>=i.walls)break;R[b.a]>=2||R[b.b]>=2||(P.push([b.a,b.b]),R[b.a]++,R[b.b]++)}if(P.length<i.walls){const b=Me(P);for(const $ of E){if(P.length>=i.walls)break;b.has(X($.a,$.b))||(P.push([$.a,$.b]),b.add(X($.a,$.b)))}}const G=os(u,l),T=Math.floor(u[0]/l),_=u[0]%l,I=T>0&&T<l-1&&_>0&&_<l-1?2.5:0,ee=G+I+P.length*.4;return{board:{seed:a,tier:t,size:l,totalCells:c,waypoints:g,walls:P,solution:u},quality:ee}}function rt(a,t){let s=nt(a,t,0);for(let i=1;i<4;i++){const l=nt(a,t,i);l.quality>s.quality&&(s=l)}return s.board}function lt(a,t){if(!Array.isArray(t)||t.length===0)return{valid:!1,solved:!1,reason:"Empty path"};if(t.length!==a.totalCells)return{valid:!1,solved:!1,reason:"Path does not cover every cell"};const s=Me(a.walls),i=new Map;for(const u of a.waypoints)i.set(u.cell,u.num);const l=new Uint8Array(a.totalCells);let c=1;for(let u=0;u<t.length;u++){const e=t[u];if(!Number.isInteger(e)||e<0||e>=a.totalCells)return{valid:!1,solved:!1,reason:`Invalid cell index at step ${u}`};if(l[e])return{valid:!1,solved:!1,reason:`Revisited cell ${e}`};if(l[e]=1,u>0){const k=t[u-1];if(!ft(k,e,a.size))return{valid:!1,solved:!1,reason:`Non-adjacent step ${k} -> ${e}`};if(s.has(X(k,e)))return{valid:!1,solved:!1,reason:`Wall crossed between ${k} and ${e}`}}const f=i.get(e);if(f!==void 0){if(f!==c)return{valid:!1,solved:!1,reason:`Visited waypoint ${f} out of order (expected ${c})`};c++}}if(t[0]!==a.waypoints[0].cell)return{valid:!1,solved:!1,reason:"Path must start on waypoint 1"};const h=a.waypoints[a.waypoints.length-1];return t[t.length-1]!==h.cell?{valid:!1,solved:!1,reason:`Path must end on waypoint ${h.num}`}:c!==a.waypoints.length+1?{valid:!1,solved:!1,reason:"Missing waypoints"}:{valid:!0,solved:!0}}function gt(a,t){const s=new Map;for(const l of a.waypoints)s.set(l.cell,l.num);let i=0;for(const l of t){const c=s.get(l);c!==void 0&&c===i+1&&(i=c)}return i+1}function ds(a,t){if(t.length===0||t.length>=a.totalCells)return[];const s=t[t.length-1],i=a.waypoints[a.waypoints.length-1].cell;if(s===i)return[];const l=Me(a.walls),c=new Set(t),h=new Map;for(const S of a.waypoints)h.set(S.cell,S.num);const u=gt(a,t),e=a.waypoints.length,f=qe(s,a.size).sort((S,g)=>S-g),k=[];for(const S of f){if(c.has(S)||l.has(X(s,S)))continue;const g=h.get(S);g!==void 0&&(g!==u||g===e&&t.length+1<a.totalCells)||k.push(S)}return k}function ot(a){const t=J[a.tier],s=Math.max(1,Math.floor(a.elapsedSec)),i=Math.max(0,Math.floor(a.backtracks)),l=Math.max(0,Math.floor(a.resets)),c=i===0&&l===0,h=i*180+l*450,u=Math.max(0,t.cleanBonus-h),e=Math.max(8,Math.floor(t.parSec*.45)),f=Math.max(0,s-e),k=t.speedBonus/(t.parSec*2.2),S=Math.max(0,Math.round(t.speedBonus-f*k));return{total:t.baseScore+u+S,base:t.baseScore,cleanBonus:u,speedBonus:S,flawless:c}}const dt="yapp_free_session_v1",Ie="ttl_signed_in_hint_v1",Le="yapp_daily_started_v1",$e="yapp_daily_wip_v1",ct="yapp_active_daily_tier_v1";class cs{constructor(t={}){this.signedInUser=null,this.authResolved=!1,this.path=[],this.backtracks=0,this.resets=0,this.legTrims=[],this.startedAtMs=0,this.accumulatedMs=0,this.elapsedSec=0,this.solved=!1,this.paused=!1,this.dailyPendingStart=!1,this.lockedCompletion=null,this.earlyFinishNotice=!1,this.now=t.now??(()=>Date.now()),this.dateKey=t.dateKey??ht(new Date(this.now())),this.puzzleNumber=ut(this.dateKey),this.storage=t&&"storage"in t?t.storage??null:typeof localStorage<"u"?localStorage:null,this.session=t&&"session"in t?t.session??null:typeof sessionStorage<"u"?sessionStorage:null,this.dailyStore=new Et("yapp",{storage:this.storage,now:this.now}),this.studioStore=new Pt({storage:this.storage,now:this.now});const s=Math.floor(this.now()%899999)+1e5;this.freeSeeds={easy:s+13,medium:s+29,hard:s+47},this.tier=t.initialTier??this.pickInitialDailyTier();const i=this.readSignInHint(),l=this.loadFreeSession();t.urlSeed&&Number.isFinite(t.urlSeed)&&t.urlSeed>0?(this.mode="free",this.freeSeeds[this.tier]=Math.floor(t.urlSeed)):t.initialMode?this.mode=t.initialMode:i?this.mode="daily":l?(this.mode="free",this.tier=l.tier,this.freeSeeds[l.tier]=l.seed):this.mode="daily",this.board=this.buildActiveBoard(),this.wallSet=Me(this.board.walls),this.wpByCell=this.buildWaypointMap(this.board),this.loadBoardState(!1),this.mode==="free"&&!t.urlSeed&&l&&l.tier===this.tier&&l.seed===this.board.seed&&this.restoreFreeSnapshot(l)}buildWaypointMap(t){const s=new Map;for(const i of t.waypoints)s.set(i.cell,i.num);return s}readSignInHint(){if(!this.storage)return!1;try{return this.storage.getItem(Ie)==="1"}catch{return!1}}writeSignInHint(t){if(this.storage)try{t?this.storage.setItem(Ie,"1"):this.storage.removeItem(Ie)}catch{}}dailyStartKey(t=this.tier){return`${this.dateKey}:${t}`}readDailyStartMs(t=this.tier){if(!this.storage)return null;try{const s=this.storage.getItem(Le);if(!s)return null;const l=JSON.parse(s)[this.dailyStartKey(t)];return typeof l=="number"&&Number.isFinite(l)?l:null}catch{return null}}writeDailyStartMs(t,s=this.tier){if(this.storage)try{const i=this.storage.getItem(Le),l=i?JSON.parse(i):{};l[this.dailyStartKey(s)]=t,this.storage.setItem(Le,JSON.stringify(l))}catch{}}readActiveDailyTier(){if(!this.session)return null;try{const t=this.session.getItem(ct);if(!t)return null;const s=JSON.parse(t);if(s.dateKey===this.dateKey&&(s.tier==="easy"||s.tier==="medium"||s.tier==="hard"))return s.tier}catch{}return null}saveActiveDailyTier(t){if(this.session)try{this.session.setItem(ct,JSON.stringify({dateKey:this.dateKey,tier:t}))}catch{}}pickInitialDailyTier(){const t=this.dailyStore.getDayCompletions(this.dateKey),s=this.readActiveDailyTier();if(s&&!t[s])return s;for(const i of["easy","medium","hard"])if(!t[i]&&this.readDailyStartMs(i)!==null)return i;return t.easy?t.medium?"hard":"medium":"easy"}readDailyWip(t=this.tier){if(!this.storage)return null;try{const s=this.storage.getItem($e);if(!s)return null;const l=JSON.parse(s)[this.dailyStartKey(t)];if(l&&Array.isArray(l.path))return{path:l.path.filter(c=>Number.isInteger(c)),backtracks:typeof l.backtracks=="number"?l.backtracks:0,resets:typeof l.resets=="number"?l.resets:0,legTrims:Array.isArray(l.legTrims)?l.legTrims.filter(c=>Number.isInteger(c)&&c>=0):void 0,accumulatedMs:typeof l.accumulatedMs=="number"?l.accumulatedMs:void 0,runningSinceMs:typeof l.runningSinceMs=="number"?l.runningSinceMs:void 0}}catch{}return null}saveDailyWip(t=this.tier){if(!(!this.storage||this.mode!=="daily"||this.solved||this.dailyPendingStart))try{const s=this.storage.getItem($e),i=s?JSON.parse(s):{};i[this.dailyStartKey(t)]={path:this.path.slice(),backtracks:this.backtracks,resets:this.resets,legTrims:this.legTrims.slice(),accumulatedMs:this.accumulatedMs,runningSinceMs:this.paused?0:this.startedAtMs},this.storage.setItem($e,JSON.stringify(i))}catch{}}clearDailyWip(t=this.tier){if(this.storage)try{const s=this.storage.getItem($e);if(!s)return;const i=JSON.parse(s);delete i[this.dailyStartKey(t)],this.storage.setItem($e,JSON.stringify(i))}catch{}}persistActiveProgress(){this.mode==="daily"?this.saveDailyWip(this.tier):this.saveFreeSession()}loadFreeSession(){if(!this.session)return null;try{const t=this.session.getItem(dt);if(!t)return null;const s=JSON.parse(t);return(s.tier==="easy"||s.tier==="medium"||s.tier==="hard")&&typeof s.seed=="number"&&Array.isArray(s.path)?{tier:s.tier,seed:s.seed,path:s.path.filter(i=>Number.isInteger(i)),backtracks:s.backtracks??0,resets:s.resets??0,legTrims:Array.isArray(s.legTrims)?s.legTrims.filter(i=>Number.isInteger(i)&&i>=0):void 0,elapsedSec:s.elapsedSec??0,solved:!!s.solved}:null}catch{return null}}saveFreeSession(){if(!(!this.session||this.mode!=="free"))try{const t={tier:this.tier,seed:this.board.seed,path:this.path.slice(),backtracks:this.backtracks,resets:this.resets,legTrims:this.legTrims.slice(),elapsedSec:this.elapsedSec,solved:this.solved};this.session.setItem(dt,JSON.stringify(t))}catch{}}restoreFreeSnapshot(t){t.path.length>0&&t.path[0]===this.board.waypoints[0].cell&&(this.path=t.path.slice()),this.backtracks=t.backtracks,this.resets=t.resets;const s=Math.max(1,this.board.waypoints.length-1);this.legTrims=Array.isArray(t.legTrims)&&t.legTrims.length===s?t.legTrims.slice():Array(s).fill(0),this.elapsedSec=t.elapsedSec,this.accumulatedMs=t.elapsedSec*1e3,this.startedAtMs=t.path.length>1?this.now():0,this.solved=t.solved&&lt(this.board,this.path).solved}buildActiveBoard(){const t=this.mode==="daily"?it(this.dateKey):this.freeSeeds[this.tier];return rt(t,this.tier)}loadBoardState(t=!1){this.board=this.buildActiveBoard(),this.wallSet=Me(this.board.walls),this.wpByCell=this.buildWaypointMap(this.board),this.earlyFinishNotice=!1;const s=this.mode==="daily"?this.dailyStore.getCompletion(this.dateKey,this.tier):null;if(s&&(this.signedInUser||!this.authResolved)){this.lockedCompletion=s,this.solved=!0,this.dailyPendingStart=!1,this.backtracks=s.moves,this.resets=s.resets;const i=Math.max(1,this.board.waypoints.length-1);this.legTrims=Array.isArray(s.legTrims)&&s.legTrims.length===i?s.legTrims.slice():Array(i).fill(0),this.elapsedSec=s.elapsedSec,this.path=Array.isArray(s.finalPath)&&s.finalPath.length===this.board.totalCells?s.finalPath.slice():this.board.solution.slice();return}if(this.lockedCompletion=null,this.path=[this.board.waypoints[0].cell],this.backtracks=0,this.resets=0,this.legTrims=Array(Math.max(1,this.board.waypoints.length-1)).fill(0),this.solved=!1,this.paused=!1,this.accumulatedMs=0,this.mode==="daily"){const i=this.readDailyStartMs(this.tier),l=!!(this.signedInUser||!this.authResolved&&this.readSignInHint());if(i!==null&&l){this.dailyPendingStart=!1;const c=this.readDailyWip(this.tier);if(c&&typeof c.accumulatedMs=="number"?(this.accumulatedMs=c.accumulatedMs,c.runningSinceMs&&c.runningSinceMs>0?(this.startedAtMs=c.runningSinceMs,this.paused=!1):(this.startedAtMs=0,this.paused=!0)):(this.accumulatedMs=0,this.startedAtMs=i),this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3)),c&&c.path.length>0&&c.path[0]===this.board.waypoints[0].cell){this.path=c.path.slice(),this.backtracks=c.backtracks,this.resets=c.resets;const h=Math.max(1,this.board.waypoints.length-1);Array.isArray(c.legTrims)&&c.legTrims.length===h&&(this.legTrims=c.legTrims.slice())}}else this.dailyPendingStart=!0,this.startedAtMs=0,this.elapsedSec=0}else{if(this.dailyPendingStart=!1,this.startedAtMs=0,this.elapsedSec=0,t){const i=this.loadFreeSession();i&&i.tier===this.tier&&i.seed===this.board.seed&&this.restoreFreeSnapshot(i)}this.saveFreeSession()}}isDailyGated(){return this.mode==="daily"&&!this.signedInUser}isBoardBlocked(){return this.isDailyGated()||this.mode==="daily"&&this.dailyPendingStart||this.paused}canPause(){return!this.solved&&!this.isDailyGated()&&!(this.mode==="daily"&&this.dailyPendingStart)&&!this.paused&&(this.startedAtMs>0||this.accumulatedMs>0)}hasInProgressAttempt(){return this.solved||this.isDailyGated()||this.mode==="daily"&&this.dailyPendingStart?!1:this.mode==="daily"?this.startedAtMs>0||this.accumulatedMs>0||this.path.length>1:this.path.length>1}pause(){return this.canPause()?(this.startedAtMs>0&&(this.accumulatedMs+=Math.max(0,this.now()-this.startedAtMs),this.startedAtMs=0),this.paused=!0,this.elapsedSec=Math.max(0,Math.floor(this.accumulatedMs/1e3)),this.persistActiveProgress(),!0):!1}resume(){return!this.paused||this.solved||this.isDailyGated()||this.mode==="daily"&&this.dailyPendingStart?!1:(this.paused=!1,this.startedAtMs=this.now(),this.persistActiveProgress(),!0)}getActiveElapsedMs(){return this.startedAtMs>0&&!this.paused&&!this.solved?this.accumulatedMs+Math.max(0,this.now()-this.startedAtMs):this.accumulatedMs}startDailyAttempt(){if(this.mode!=="daily"||!this.signedInUser||!this.dailyPendingStart||this.solved)return!1;const t=this.readDailyStartMs(this.tier),s=t??this.now();return t===null&&this.writeDailyStartMs(s,this.tier),this.dailyPendingStart=!1,this.paused=!1,this.accumulatedMs=0,this.startedAtMs=s,this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3)),this.saveActiveDailyTier(this.tier),this.saveDailyWip(this.tier),!0}setSignedInUser(t){const s=this.signedInUser?.uid??null,i=t?.uid??null;this.authResolved=!0,this.signedInUser=t,this.writeSignInHint(!!t),s!==i&&this.mode==="daily"&&this.loadBoardState(!1)}hydrateCloudCompletions(t){let s=!1;for(const i of["easy","medium","hard"]){const l=t[i];l&&(this.dailyStore.getCompletion(this.dateKey,i)||(this.dailyStore.saveCompletion(l),this.mode==="daily"&&this.tier===i&&(s=!0)))}s&&this.loadBoardState(!1)}setMode(t){return t===this.mode?!1:(this.mode==="daily"&&this.hasInProgressAttempt()&&!this.paused&&this.pause(),this.mode=t,this.loadBoardState(t==="free"),!0)}openDailyTier(t){this.mode="daily",t&&(this.tier=t),this.saveActiveDailyTier(this.tier),this.loadBoardState(!1)}setTier(t){return t===this.tier?!1:(this.mode==="daily"&&this.hasInProgressAttempt()&&!this.paused&&this.pause(),this.tier=t,this.mode==="daily"&&this.saveActiveDailyTier(t),this.loadBoardState(this.mode==="free"),!0)}newFreePuzzle(){this.mode="free",this.freeSeeds[this.tier]=(this.freeSeeds[this.tier]*1664525+1013904223>>>0)%899999+1e5,this.loadBoardState(!1)}clearPath(){return this.isBoardBlocked()||this.mode==="daily"&&this.lockedCompletion||this.path.length<=1&&!this.solved?!1:(this.solved?(this.resets=0,this.backtracks=0,this.legTrims=Array(Math.max(1,this.board.waypoints.length-1)).fill(0),this.startedAtMs=0,this.accumulatedMs=0,this.elapsedSec=0,this.solved=!1):(this.recordLegTrim(),this.resets+=1),this.path=[this.board.waypoints[0].cell],this.earlyFinishNotice=!1,this.persistActiveProgress(),!0)}recordLegTrim(){const t=Math.max(1,this.board.waypoints.length-1);this.legTrims.length!==t&&(this.legTrims=Array(t).fill(0));const s=Math.max(0,Math.min(t-1,this.getNextExpectedWaypoint()-2));this.legTrims[s]=(this.legTrims[s]??0)+1}undoStep(){return this.solved||this.isBoardBlocked()||this.path.length<=1?!1:(this.recordLegTrim(),this.path.pop(),this.backtracks+=1,this.earlyFinishNotice=!1,this.persistActiveProgress(),!0)}tickElapsed(){return!this.solved&&!this.isBoardBlocked()&&(this.startedAtMs>0||this.accumulatedMs>0)&&(this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3))),this.elapsedSec}getNextExpectedWaypoint(){return gt(this.board,this.path)}getLegalNextCells(){return this.solved||this.isBoardBlocked()?[]:ds(this.board,this.path)}getYesterdaySolution(){const t=Bt(this.dateKey),s=rt(it(t),this.tier);return{dateKey:t,board:s}}stepTo(t,s){const i={changed:!1,action:"noop",wonNow:!1,newlyEarned:[]};if(this.solved||this.isBoardBlocked()||t<0||t>=this.board.totalCells)return i;const l=this.path[this.path.length-1];if(t===l)return i;if(this.path.length>=2&&t===this.path[this.path.length-2])return this.recordLegTrim(),this.path.pop(),this.backtracks+=1,this.earlyFinishNotice=!1,this.persistActiveProgress(),{changed:!0,action:"retract",wonNow:!1,newlyEarned:[]};const c=this.path.indexOf(t);if(c!==-1)return s?.allowTrim?(this.recordLegTrim(),this.path=this.path.slice(0,c+1),this.backtracks+=1,this.earlyFinishNotice=!1,this.persistActiveProgress(),{changed:!0,action:"trim",wonNow:!1,newlyEarned:[]}):i;if(ft(l,t,this.board.size))return this.tryAdvanceSingle(t);if(s?.allowCornerBridge){const h=this.board.size,u=Math.floor(l/h),e=l%h,f=Math.floor(t/h),k=t%h;if(Math.abs(u-f)===1&&Math.abs(e-k)===1){const S=u*h+k,g=f*h+e,x=P=>{if(this.path.includes(P)||this.wallSet.has(X(l,P))||this.wallSet.has(X(P,t)))return!1;const G=this.getNextExpectedWaypoint(),T=this.wpByCell.get(P);if(T!==void 0&&T!==G)return!1;const _=T===G?G+1:G,I=this.wpByCell.get(t);return!(I!==void 0&&I!==_)},E=x(S),R=x(g);if(E!==R){const P=E?S:g,G=this.tryAdvanceSingle(P);return G.changed&&!G.wonNow?this.tryAdvanceSingle(t):G}}}return i}tryAdvanceSingle(t){const s={changed:!1,action:"noop",wonNow:!1,newlyEarned:[]},i=this.path[this.path.length-1];if(this.wallSet.has(X(i,t)))return s;const l=this.board.waypoints[this.board.waypoints.length-1];if(i===l.cell)return s;const c=this.getNextExpectedWaypoint(),h=this.wpByCell.get(t);if(h!==void 0&&h!==c)return{changed:!1,action:"blocked_waypoint",wonNow:!1,newlyEarned:[]};this.mode==="free"&&this.startedAtMs===0&&(this.startedAtMs=this.now()),this.path.push(t);const u=h===l.num;return this.path.length===this.board.totalCells&&u&&lt(this.board,this.path).solved?(this.earlyFinishNotice=!1,this.finalizeWin(h)):u&&this.path.length<this.board.totalCells?(this.earlyFinishNotice=!0,this.persistActiveProgress(),{changed:!0,action:"early_finish",hitWaypoint:h,wonNow:!1,newlyEarned:[]}):(this.earlyFinishNotice=!1,this.persistActiveProgress(),{changed:!0,action:"advance",hitWaypoint:h,wonNow:!1,newlyEarned:[]})}finalizeWin(t){const s=this.accumulatedMs+(this.startedAtMs>0?Math.max(0,this.now()-this.startedAtMs):0);this.accumulatedMs=s,this.elapsedSec=s>0?Math.max(1,Math.floor(s/1e3)):1,this.solved=!0;const i=Math.max(1,this.elapsedSec),l=ot({elapsedSec:i,backtracks:this.backtracks,resets:this.resets,tier:this.tier});let c=[];if(this.mode==="daily"&&this.signedInUser&&!this.lockedCompletion){const h={dateKey:this.dateKey,tier:this.tier,moves:this.backtracks,optimal:0,elapsedSec:i,resets:this.resets,score:l.total,completedAt:new Date(this.now()).toISOString(),finalPath:this.path.slice(),legTrims:this.legTrims.slice()};this.dailyStore.saveCompletion(h),this.clearDailyWip(this.tier),this.lockedCompletion=h;const u=this.getSweepCount()===3;c=this.studioStore.recordDailyCompletion({gameId:"yapp",dateKey:this.dateKey,tier:this.tier,moves:this.backtracks,optimal:0,elapsedSec:i,resets:this.resets,undos:this.backtracks,isTripleSweep:u}).newlyEarned}return this.saveFreeSession(),{changed:!0,action:"advance",hitWaypoint:t,wonNow:!0,flawless:l.flawless,newlyEarned:c}}getScorePreview(){const t=this.lockedCompletion?.elapsedSec??Math.max(1,this.elapsedSec),s=this.lockedCompletion?.moves??this.backtracks,i=this.lockedCompletion?.resets??this.resets;return ot({elapsedSec:t,backtracks:s,resets:i,tier:this.tier})}getStudioState(){return this.studioStore.getState()}getDayCompletions(){return this.dailyStore.getDayCompletions(this.dateKey)}getSweepCount(){const t=this.dailyStore.getDayCompletions(this.dateKey);return(t.easy?1:0)+(t.medium?1:0)+(t.hard?1:0)}getNextUnfinishedDailyTier(){const t=this.getDayCompletions();for(const s of["easy","medium","hard"])if(!t[s])return s;return null}getSpec(){return J[this.tier]}}const ps='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>';function Fe(a,t){const s=Math.floor(a/t);return{x:a%t*100+50,y:s*100+50}}function hs(a,t){return a.length===0?"":a.map((s,i)=>{const{x:l,y:c}=Fe(s,t);return`${i===0?"M":"L"} ${l} ${c}`}).join(" ")}function Ne(a){const{board:t,path:s,solved:i,nextExpectedWp:l,hintCell:c,blockedCell:h,interactive:u,gradId:e}=a,f=t.size,k=f*100,S=7,g=100-S*2,x=f>=7?14:16,E=new Set(s),R=s[s.length-1]??-1,P=new Map;for(const w of t.waypoints)P.set(w.cell,w.num);const G=t.waypoints.length,T=f>=7?38:f===6?42:46,_=T+14,I=Math.max(8,Math.round(T*.24)),ee=f>=7?26:28,b=f>=7?26:28,$=f>=7?12:13,C=[];for(let w=0;w<t.totalCells;w++){const D=Math.floor(w/f),L=w%f,q=["yapp-cell-rect",E.has(w)?"visited":"",w===R&&!i?"head":"",c===w?"hint-target":"",h===w?"blocked-flash":""].filter(Boolean).join(" ");C.push(`<rect class="${q}" x="${L*100+S}" y="${D*100+S}" width="${g}" height="${g}" rx="${x}" ${u?`data-cell="${w}"`:""} />`)}const B=hs(s,f),O=s.length>=2?`
        <path class="yapp-ribbon-glow" d="${B}" stroke-width="${_}" />
        <path class="yapp-ribbon-core ${i?"is-solved":""}" d="${B}" stroke="url(#${e})" stroke-width="${T}" />
        <path class="yapp-ribbon-sheen" d="${B}" stroke-width="${I}" />
      `:"";let j="";if(!i&&R>=0){const w=Fe(R,f);j=`<circle class="yapp-head-halo" cx="${w.x}" cy="${w.y}" r="${ee+9}" />`}const Y=t.walls.map(([w,D])=>{const L=Math.floor(w/f),q=w%f;if(D-w===1){const V=(q+1)*100,le=L*100+8,me=(L+1)*100-8;return`
          <line class="yapp-wall-shadow" x1="${V}" y1="${le}" x2="${V}" y2="${me}" stroke-width="${$+6}" />
          <line class="yapp-wall-bar" x1="${V}" y1="${le}" x2="${V}" y2="${me}" stroke-width="${$}" />
        `}const F=(L+1)*100,se=q*100+8,re=(q+1)*100-8;return`
        <line class="yapp-wall-shadow" x1="${se}" y1="${F}" x2="${re}" y2="${F}" stroke-width="${$+6}" />
        <line class="yapp-wall-bar" x1="${se}" y1="${F}" x2="${re}" y2="${F}" stroke-width="${$}" />
      `}).join(""),te=t.waypoints.map(w=>{const{x:D,y:L}=Fe(w.cell,f),q=E.has(w.cell),F=!i&&w.num===l,se=w.num===G;return`
        <g>
          <circle class="${["yapp-wp-circle",i?"solved-node":q?"visited":F?"next-target":"",se&&!i?"final-goal":""].filter(Boolean).join(" ")}" cx="${D}" cy="${L}" r="${ee}" />
          <text class="${`yapp-wp-text ${i?"solved-node":""}`}" x="${D}" y="${L}" font-size="${b}">${w.num}</text>
        </g>
      `}).join(""),H=u?Array.from({length:t.totalCells},(w,D)=>{const L=Math.floor(D/f);return`<rect x="${D%f*100}" y="${L*100}" width="100" height="100" fill="transparent" data-hit-cell="${D}" />`}).join(""):"";return`
    <svg class="yapp-svg" viewBox="0 0 ${k} ${k}" role="img" aria-label="Y.A.P.P. ${f} by ${f} continuous path puzzle">
      <defs>
        <linearGradient id="${e}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ea580c" />
          <stop offset="52%" stop-color="#f59e0b" />
          <stop offset="100%" stop-color="#fde047" />
        </linearGradient>
      </defs>
      <g class="yapp-layer-cells">${C.join("")}</g>
      <g class="yapp-layer-ribbon">${O}</g>
      <g class="yapp-layer-head">${j}</g>
      <g class="yapp-layer-walls">${Y}</g>
      <g class="yapp-layer-nodes">${te}</g>
      ${H?`<g class="yapp-layer-hits">${H}</g>`:""}
    </svg>
  `}function us(a){const t=new URLSearchParams(window.location.search),s=t.get("seed"),i=t.get("tier"),l=i==="easy"||i==="medium"||i==="hard"?i:"easy",c=s?Number(s):null,h=ht(),u=ut(h),e=new cs({dateKey:h,initialTier:l,urlSeed:c&&Number.isFinite(c)&&c>0?c:null});let f=!1,k=!1,S=null,g=null,x=[],E=null,R=!1,P=!0,G=0,T=null,_=!1,I=!1,ee="puzzle",b=!1,$=!1,C=!1,B="",O="robohash",j={},Y=!1,te=null,H=!1,w="yapp",D=!1,L=0,q=!1,F=null;function se(n,d,p){if(!e.hasInProgressAttempt()){p();return}const r=e.paused;r||e.pause(),F={isDaily:e.mode==="daily",currentTierLabel:J[e.tier].label,destLabel:n,actionLabel:d,wasPaused:r,onConfirm:p},o()}function re(){if(!F)return;const n=!F.wasPaused;F=null,n&&e.resume(),o()}let V=[],le=null,me=!1,Ce=null,oe=null,ie=!1,we=0,ke=null,xe=null,Te=null,Ae=null,ge=!1,K=1,de=null,Q=!1,ae=-1,We=!1,Ue=!1,ze=null,ce=0;function vt(){return`${e.mode}:${e.tier}:${e.board.seed}`}function Pe(){const n=vt();ze!==n&&(ze=n,A("game_started",{game_id:"yapp",mode:e.mode,tier:e.tier,date_key:h,seed:e.board.seed}))}function pe(){de!==null&&(window.clearInterval(de),de=null)}function W(n=!1){const d=oe!==null||ie;we++,oe=null,ie=!1,d&&(n?o():(a.querySelectorAll(".hint-target").forEach(p=>p.classList.remove("hint-target")),a.querySelector("#btnHint")?.classList.remove("is-hinting")))}async function Ge(){if(e.solved||e.isBoardBlocked())return;if(ie){W(!0);return}const n=e.getLegalNextCells();if(n.length===0){z.play("undo"),ke="Dead end from here — drag back or tap an earlier square to re-route.",xe!==null&&window.clearTimeout(xe),xe=window.setTimeout(()=>{ke=null,xe=null,o()},2800),o();return}const d=++we;ie=!0,ke=null,ce+=1,A("hint_used",{game_id:"yapp",mode:e.mode,tier:e.tier,move_count:Math.max(0,e.path.length-1)}),z.play("select");for(let p=0;p<n.length;p++)if(d!==we||(oe=n[p],o(),await new Promise(r=>window.setTimeout(r,950)),d!==we))return;d===we&&(oe=null,ie=!1,o())}function bt(n){n.length!==0&&(V=[...V,...n],le!==null&&window.clearTimeout(le),le=window.setTimeout(()=>{V=[],le=null,o()},4600))}function Ye(){e.startDailyAttempt()&&(ce=0,Pe(),z.play("select"),me=!0,Ce!==null&&window.clearTimeout(Ce),Ce=window.setTimeout(()=>{me=!1,Ce=null,document.getElementById("yappClock")?.classList.remove("timer-flash")},1150),o())}async function St(){if(!g)return;B=g.name,O=Ot(g.photoUrl),te=null,Y=!1,C=!0,o();const n=await Promise.all(Ze.map(async d=>[d,await et(g.uid,d)]));j=Object.fromEntries(n),o()}async function he(n=!1){const d=++G;P=!0,o();const p=await Wt({gameId:"yapp",dateKey:h,tier:e.tier,currentUid:e.signedInUser?.uid??null,forceServer:n});d===G&&(x=p.entries,E=p.stats??null,R=p.live,P=!1,o())}function Oe(){if(!e.solved)return null;const n=e.getScorePreview(),d=e.lockedCompletion?.elapsedSec??e.elapsedSec,p=e.lockedCompletion?.moves??e.backtracks,r=e.lockedCompletion?.resets??e.resets,y=e.lockedCompletion?.legTrims&&e.lockedCompletion.legTrims.length>0?e.lockedCompletion.legTrims:e.legTrims,m=x.find(Z=>Z.isCurrentUser)?.rank??null,v=J[e.tier];return{gameId:"yapp",mode:e.mode,puzzleNumber:u,dateKey:h,tier:e.tier,seed:e.board.seed,gridLabel:v.shortLabel,waypoints:e.board.waypoints.length,backtracks:p,resets:r,elapsedSec:d,score:n.total,legTrims:y,dayCompletions:e.getDayCompletions(),community:e.mode==="daily"?{rank:m,stats:E}:void 0}}Dt(async(n,d)=>{if(f=d,g=n,Ut(n?.uid??null,{provider:n?.provider}),e.setSignedInUser(n?{uid:n.uid,email:n.email,name:n.name,photoUrl:n.photoUrl,nameIsGenerated:n.nameIsGenerated,photoIsGenerated:n.photoIsGenerated,provider:n.provider}:null),n){const p=await zt(n.uid,"yapp",h);e.hydrateCloudCompletions(p),!t.get("seed")&&e.mode==="free"&&e.path.length<=1&&e.setMode("daily")}else C=!1;!We&&d&&(We=!0,A("game_viewed",{game_id:"yapp",mode:e.mode,tier:e.tier,signed_in:!!n})),await he()});function wt(n,d){Q=!1,ae=-1,_=!0,z.play(n?"perfect":"win"),bt(d);const p=e.getScorePreview(),r=e.lockedCompletion?.elapsedSec??e.elapsedSec,y=e.lockedCompletion?.moves??e.backtracks;A("game_completed",{game_id:"yapp",mode:e.mode,tier:e.tier,date_key:h,moves:y,par:0,elapsed_sec:r,undos:y,resets:e.lockedCompletion?.resets??e.resets,hints_used:ce,score:p.total,is_optimal:n,is_triple_sweep:e.mode==="daily"&&e.getSweepCount()===3,is_deal_of_the_day:e.mode==="daily"});for(const m of d)A("achievement_unlocked",{game_id:"yapp",achievement_id:m.id,scope:m.scope,studio_streak:e.getStudioState().currentStreak});if(e.mode==="daily"&&e.signedInUser?.uid){const m=e.tier;T="Posting verified score...",o(),Ft({gameId:"yapp",dateKey:h,tier:m,movesLog:e.path.slice(),elapsedSec:e.lockedCompletion?.elapsedSec??e.elapsedSec,undos:e.backtracks,resets:e.resets}).then(async v=>{A("score_submitted",{game_id:"yapp",tier:m,rank:v.rank??0,score:v.score??p.total,already_locked:!!v.alreadyLocked,ok:v.ok}),T=v.ok?v.alreadyLocked?"Official Daily already recorded.":`Posted to Daily Board${v.rank?` · Rank #${v.rank}`:""}`:`Saved locally (${v.error??"offline"})`,await he(!0)})}}function ue(n,d){W(!1);const p=e.stepTo(n,d);if(!p.changed){p.action==="blocked_waypoint"&&(z.play("undo"),Te=n,Ae!==null&&window.clearTimeout(Ae),Ae=window.setTimeout(()=>{Te=null,Ae=null,_e()},380),_e());return}if(p.wonNow){Pe(),wt(!!p.flawless,p.newlyEarned),o();return}p.action==="advance"&&Pe(),p.action==="retract"||p.action==="trim"?z.play("retract"):p.hitWaypoint!==void 0?z.playWaypoint(p.hitWaypoint):z.play("step"),Q?_e():o()}function _e(){const n=a.querySelector("#yappBoardWrap");if(!n){o();return}const d=n.querySelector(".yapp-svg");if(d){const ne=Ne({board:e.board,path:e.path,solved:e.solved,nextExpectedWp:e.getNextExpectedWaypoint(),hintCell:oe,blockedCell:Te,interactive:!e.solved&&!e.isBoardBlocked(),gradId:"yappRibbonGrad"}),ye=document.createElement("template");ye.innerHTML=ne.trim();const Ee=ye.content.firstElementChild;Ee&&d.replaceWith(Ee)}const p=a.querySelector("#yappCellsVal");p&&(p.textContent=`${e.path.length}/${e.board.totalCells}`);const r=a.querySelector("#yappTrimsVal");r&&(r.textContent=String(e.backtracks));const y=a.querySelector("#yappProgressFill");if(y){const ne=Math.round(e.path.length/e.board.totalCells*100);y.style.width=`${ne}%`}const m=a.querySelector("#yappNoticeSlot");if(m){const ne=e.board.totalCells-e.path.length,ye=e.earlyFinishNotice?`Fill all ${ne} remaining ${ne===1?"square":"squares"} before finishing on #${e.board.waypoints.length} — drag back to re-route.`:ke??"";m.innerHTML=ye?`<div class="yapp-notice-pill">${ye}</div>`:""}const v=a.querySelector("#btnUndo");v&&(v.disabled=e.solved||e.isBoardBlocked()||e.path.length<=1);const Z=a.querySelector("#btnClear");Z&&(Z.disabled=e.isBoardBlocked()||e.solved&&e.mode==="daily"||e.path.length<=1&&!e.solved)}function Re(n,d){const p=a.querySelector("#yappBoardWrap .yapp-svg");if(!p)return null;const r=p.getBoundingClientRect();if(r.width<=0||r.height<=0)return null;const y=(n-r.left)/r.width,m=(d-r.top)/r.height;if(y<0||y>=1||m<0||m>=1)return null;const v=Math.floor(y*e.board.size),Z=Math.floor(m*e.board.size);return v<0||v>=e.board.size||Z<0||Z>=e.board.size?null:Z*e.board.size+v}function kt(){if(!H)return"";const n=e.getStudioState(),d=w==="yapp"?_t("yapp"):Je;return`
      <div class="yapp-modal-backdrop" id="cabinetBackdrop" role="dialog" aria-modal="true" aria-label="Three Ten Labs Achievements">
        <div class="yapp-modal-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <span class="tag">Three Ten Trophy Cabinet</span>
              <h2 style="margin:4px 0 0;font-size:1.25rem;">${d.filter(r=>!!n.earnedIds[r.id]).length}/${d.length} Earned · ${n.currentStreak}-day Studio Streak</h2>
            </div>
            <button type="button" class="yp-pill" id="btnCloseCabinet" aria-label="Close achievements">✕</button>
          </div>
          <div style="margin:6px 0 -4px;text-align:right;">
            <a href="${Be(De(),"/stats/")}#trophies" style="font-size:0.8rem;font-weight:700;text-decoration:none;color:var(--cyan-ink);">View Full Stats &amp; Trophies →</a>
          </div>
          <div class="yp-mode-tabs" style="margin-top:14px;">
            <button type="button" class="yp-mode-tab ${w==="yapp"?"active":""}" id="cabTabYapp">Y.A.P.P. & Studio</button>
            <button type="button" class="yp-mode-tab ${w==="all"?"active":""}" id="cabTabAll">All Three Ten (${Je.length})</button>
          </div>
          <div class="yapp-cab-grid">
            ${d.map(r=>{const y=!!n.earnedIds[r.id];return`
                  <div class="yapp-cab-item ${y?"earned":""}">
                    ${Ve(r,y,54)}
                    <div class="yapp-cab-name">${M(r.name)}</div>
                    <div class="yapp-cab-desc">${M(y?r.flavor:r.criteria)}</div>
                  </div>
                `}).join("")}
          </div>
        </div>
      </div>
    `}function $t(){return!C||!g?"":`
      <div class="yapp-modal-backdrop" id="profileBackdrop" role="dialog" aria-modal="true" aria-label="Edit Three Ten Profile">
        <div class="yapp-modal-card" style="max-width:440px;">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;margin-bottom:14px;">
            <div>
              <span class="tag">Shared Account</span>
              <h2 style="margin:4px 0 0;font-size:1.2rem;">Edit Leaderboard Profile</h2>
            </div>
            <button type="button" class="yp-pill" id="btnCloseProfile" aria-label="Close profile">✕</button>
          </div>
          ${is(g.provider,g.email)}
          <label style="display:block;font-size:0.82rem;font-weight:700;margin-bottom:6px;" for="yappHandleInput">Leaderboard Name</label>
          <input id="yappHandleInput" type="text" maxlength="25" value="${M(B)}" style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid var(--line-strong);font-size:0.95rem;margin-bottom:4px;" />
          <div style="font-size:0.78rem;color:var(--muted);margin-bottom:14px;">Shared across Y.A.S.S., Y.A.R.P., Y.A.D.S., and Y.A.P.P. leaderboards.</div>

          <div style="font-size:0.82rem;font-weight:700;margin-bottom:8px;">Avatar Style</div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px;">
            ${Ze.map(n=>{const d=j[n]??g.photoUrl,p=O===n;return`
                <button type="button" data-avatar-style="${n}" style="padding:8px 6px;border-radius:12px;border:2px solid ${p?"#101b33":"var(--line)"};background:${p?"#fef9c3":"var(--paper-2)"};cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;">
                  <img src="${M(d)}" alt="${n}" width="44" height="44" style="border-radius:50%;" />
                  <span style="font-size:0.7rem;font-weight:700;text-transform:capitalize;">${n}</span>
                </button>
              `}).join("")}
          </div>

          ${te?`<div style="color:#b91c1c;font-size:0.82rem;font-weight:700;margin-bottom:10px;">${M(te)}</div>`:""}
          <div style="display:flex;justify-content:flex-end;gap:8px;">
            <button type="button" class="yp-pill" id="btnCancelProfile">Cancel</button>
            <button type="button" class="yp-btn yp-btn-amber" id="btnSaveProfile" ${Y?"disabled":""}>${Y?"Saving...":"Save Profile"}</button>
          </div>
        </div>
      </div>
    `}function Mt(){return V.length===0?"":`
      <div class="yapp-toast-stack" aria-live="polite">
        ${V.map(n=>`
              <div class="yapp-toast">
                ${Ve(n,!0,40)}
                <div>
                  <div style="font-size:0.68rem;font-family:var(--font-mono);color:#fde047;text-transform:uppercase;letter-spacing:0.1em;font-weight:800;">Achievement Unlocked</div>
                  <div style="font-weight:800;font-size:0.9rem;">${M(n.name)}</div>
                </div>
              </div>
            `).join("")}
      </div>
    `}function Ct(){const n=e.isDailyGated(),d=e.mode==="daily"&&!n&&f&&e.dailyPendingStart&&!e.solved,p=e.getSpec();if(n&&f)return Ue||(Ue=!0,A("dotd_cta_shown",{game_id:"yapp",tier:e.tier})),`
        <div class="yapp-board-overlay">
          <div class="yapp-overlay-card">
            <div class="yapp-overlay-kicker">Daily #${u}</div>
            <h3>Sign in for the Daily</h3>
            <p>One ranked solve per tier. Shares your handle across Yet Another Games.</p>
            ${S?`<div style="color:#fca5a5;font-size:0.8rem;margin-bottom:10px;">${M(S)}</div>`:""}
            <div class="yapp-overlay-actions" style="flex-direction:column;">
              <button type="button" class="yp-btn yp-btn-dark" id="btnSignInApple" ${k?"disabled":""}>Sign in with Apple</button>
              <button type="button" class="yp-btn yp-btn-light" id="btnSignInGoogle" ${k?"disabled":""}>Sign in with Google</button>
              <button type="button" class="yp-btn" id="btnSwitchFreeGate">Play Free Play</button>
            </div>
          </div>
        </div>
      `;if(d)return`
        <div class="yapp-board-overlay">
          <div class="yapp-overlay-card">
            <div class="yapp-overlay-kicker">Daily #${u} · ${p.label}</div>
            <h3>${p.shortLabel} Grid</h3>
            <p>${p.waypoints} waypoints · ${p.walls} walls</p>
            <div class="yapp-overlay-actions">
              <button type="button" class="yp-btn yp-btn-amber" id="btnStartDaily" style="width:100%;padding:12px 18px;font-size:0.95rem;">Start ${p.label} Daily</button>
            </div>
          </div>
        </div>
      `;if(e.paused&&!e.solved&&!F)return`
        <div class="ttl-pause-overlay">
          <div class="ttl-pause-box">
            <span class="tag"><span class="status-dot" aria-hidden="true"></span>${e.mode==="daily"?`Daily #${u} · ${p.label}`:`Free Play · ${p.label}`}</span>
            <h2>${M(N("paused"))}</h2>
            <p><strong>${Se(e.elapsedSec)}</strong></p>
            <button type="button" class="ttl-pause-resume-btn" id="btnResumeGame">${ss} ${M(N("resume"))}</button>
          </div>
        </div>
      `;if(e.solved&&_){const r=e.getScorePreview(),y=e.lockedCompletion?.elapsedSec??e.elapsedSec,m=e.lockedCompletion?.moves??e.backtracks,v=e.mode==="daily"?e.getNextUnfinishedDailyTier():null;return`
        <div class="yapp-board-overlay">
          <div class="yapp-overlay-card">
            <div class="yapp-overlay-kicker">${r.flawless?"★ FLAWLESS SINGLE STROKE!":"CIRCUIT COMPLETE!"}</div>
            <div class="yapp-overlay-score">${r.total.toLocaleString()} pts</div>
            <div class="yapp-overlay-meta">
              Time ${Se(y)} · ${m===0?"0 Trims":`${m} ${m===1?"Trim":"Trims"}`}
            </div>
            ${T?`<div class="yapp-overlay-status">${M(T)}</div>`:""}
            <div class="yapp-overlay-actions">
              ${e.mode==="daily"&&v?`<button type="button" class="yp-btn yp-btn-amber" id="btnNextDaily">Play ${J[v].label} →</button>`:e.mode==="free"?'<button type="button" class="yp-btn yp-btn-amber" id="btnNewFreeWin">Next Board →</button>':""}
              <button type="button" class="yp-btn ttl-inline-share-btn" id="btnCopyShare">${tt} ${M(N("share_result"))}</button>
              <button type="button" class="yp-btn" id="btnDismissVictory">${M(N("view_board"))}</button>
            </div>
          </div>
        </div>
      `}return""}function xt(){if(e.mode!=="daily")return"";const n=e.getYesterdaySolution(),d=J[e.tier],p=n.board.solution.slice(0,Math.max(1,Math.min(K,n.board.totalCells)));return`
      <div class="yp-card">
        <div class="yp-card-head" style="margin-bottom:${ge?"8px":"0"};">
          <div>
            <h2>Yesterday’s Solution</h2>
            <div style="font-size:0.76rem;color:var(--muted);">${n.dateKey} · ${d.label} ${d.shortLabel}</div>
          </div>
          <button type="button" class="yp-pill" id="btnToggleYest">${ge?"Hide":"Replay"}</button>
        </div>
        ${ge?`
              <div class="yp-yest-box">
                <div class="yp-yest-svg-wrap">
                  ${Ne({board:n.board,path:p,solved:p.length===n.board.totalCells,nextExpectedWp:n.board.waypoints.length+1,hintCell:null,blockedCell:null,interactive:!1,gradId:"yappYestGrad"})}
                </div>
                <div class="yp-yest-controls">
                  <button type="button" class="yp-stage-btn" id="btnYestPlay">${de!==null?"⏸ Pause":"▶ Play"}</button>
                  <span style="font-family:var(--font-mono);font-size:0.75rem;color:#cbd5e1;">${p.length}/${n.board.totalCells}</span>
                  <button type="button" class="yp-stage-btn" id="btnYestFull">Full</button>
                </div>
              </div>
            `:""}
      </div>
    `}function Tt(){if(e.mode==="free")return`
        <div class="yp-card yp-free-hook">
          <div style="font-family:var(--font-mono);font-size:0.68rem;letter-spacing:0.12em;text-transform:uppercase;color:#fbbf24;font-weight:800;">Free Play</div>
          <h2 style="margin:4px 0 0;font-size:1.05rem;color:#fff;">Daily #${u}</h2>
          <p>Unranked practice. Switch to the Daily to post on today’s global board.</p>
          <button type="button" class="yp-btn yp-btn-amber" id="btnHookToDaily" style="width:100%;">Play Daily #${u} →</button>
        </div>
      `;const n=e.getSpec();return`
      <div class="yp-card">
        <div class="yp-card-head">
          <div>
            <h2>Daily Standings</h2>
            <div style="font-size:0.76rem;color:var(--muted);">Daily #${u} · ${n.label} ${n.shortLabel}</div>
          </div>
          <span class="tag">${as(R,Lt())}</span>
        </div>
        ${P?'<div style="font-size:0.84rem;color:var(--muted);padding:12px 0;text-align:center;">Loading standings...</div>':x.length===0?`<div style="font-size:0.84rem;color:var(--muted);padding:12px 0;text-align:center;">No verified clears on ${n.label} yet today — claim Rank #1!</div>`:`
                <div class="yp-lb-list">
                  ${x.slice(0,12).map(d=>`
                        <div class="yp-lb-row ${d.isCurrentUser?"is-me":""}">
                          <div class="yp-lb-rank">#${d.rank}</div>
                          <img class="yp-lb-avatar" src="${M(d.avatar||"/img/yapp/icon.svg")}" alt="" width="28" height="28" />
                          <div style="min-width:0;">
                            <div class="yp-lb-name">${M(d.displayName)}${d.isCreator?'<span class="yp-creator-tag">LAB</span>':""}</div>
                            <div class="yp-lb-detail">${M(d.detail)}</div>
                          </div>
                          <div class="yp-lb-score">${d.score.toLocaleString()}</div>
                        </div>
                      `).join("")}
                </div>
              `}
      </div>
    `}function o(){It({user:g?{name:g.name,photoUrl:g.photoUrl,nameIsGenerated:g.nameIsGenerated}:null,authResolved:f,onOpenProfile:St,onSignIn:()=>{S=null,e.openDailyTier(),o()},onSignOut:async()=>{await Gt(),T=null,_=!1,o()}});const n=e.getSpec(),d=e.getDayCompletions(),p=e.getSweepCount(),r=e.getStudioState(),y=!!(e.signedInUser||!f),m=e.isBoardBlocked(),v=e.isDailyGated(),Z=e.mode==="daily"&&!v&&f&&e.dailyPendingStart&&!e.solved,ne=e.lockedCompletion?.elapsedSec??e.elapsedSec,ye=e.lockedCompletion?.moves??e.backtracks,Ee=Math.round(e.path.length/e.board.totalCells*100),He=e.board.totalCells-e.path.length,Ke=e.earlyFinishNotice?`Fill all ${He} remaining ${He===1?"square":"squares"} before finishing on #${e.board.waypoints.length} — drag back to re-route.`:ke??"";a.innerHTML=`
      <header class="yapp-header">
        <div class="yapp-brand">
          <div class="ttl-switcher-wrap">
            <button type="button" class="ttl-switcher-trigger" id="btnGameSwitcher" aria-haspopup="menu" aria-expanded="${q?"true":"false"}" title="Switch Three Ten Labs game">
              <img class="yapp-brand-icon" src="/img/yapp/icon.svg" alt="Y.A.P.P." width="52" height="52" />
              <div>
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>04 / Daily Path Puzzle</span>
                <h1 class="ttl-switcher-title">Y.A.P.P. ${jt}</h1>
              </div>
            </button>
            ${Jt("yapp",q)}
          </div>
          <p>Yet Another Path Puzzle · Draw one unbroken line from 1 to ${n.waypoints} without crossing walls, visiting every square.</p>
        </div>

        <div class="yapp-header-actions">
          <button type="button" class="yp-pill" id="btnOpenTutorial" title="Animated How to Play guide">${Xt()}</button>
          <button type="button" class="yp-pill" id="btnOpenCabinet" title="Three Ten Achievements">🏆 <span>${Object.keys(r.earnedIds).length}</span></button>
          <button type="button" class="yp-pill" id="btnMute" aria-label="${z.isMuted()?"Unmute sound":"Mute sound"}" title="${z.isMuted()?"Unmute sound":"Mute sound"}">
            ${Qt(z.isMuted())}
          </button>
        </div>
      </header>

      <!-- Mobile Above-the-Board Mode & Difficulty Switcher (shown <= 960px) -->
      <div class="ttl-mobile-switcher" aria-label="Puzzle mode and difficulty">
        <div class="ttl-ms-top">
          <div class="ttl-ms-modes">
            <button type="button" class="ttl-ms-mode ${e.mode==="daily"?"active":""}" data-mode="daily">${e.signedInUser?"":"🔒 "}${M(N("daily_num",{n:u}))}</button>
            <button type="button" class="ttl-ms-mode ${e.mode==="free"?"active":""}" data-mode="free">${M(N("free_play"))}</button>
          </div>
          <span class="ttl-ms-meta">${e.mode==="daily"?`${p}/3`:`${e.board.seed}`}</span>
        </div>
        <div class="ttl-ms-tiers">
          ${["easy","medium","hard"].map(U=>{const be=e.mode==="daily"&&y?d[U]:null;return`
                <button type="button" class="ttl-ms-tier ${e.tier===U?"active":""} ${be?"done":""}" data-tier="${U}">
                  <span>${M(at(U))}</span>
                  ${be?"<span>✓</span>":`<span style="opacity:0.7;">${J[U].shortLabel}</span>`}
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
                <span class="yapp-metric-label">${M(N("cells"))}</span>
                <span class="yapp-metric-val amber" id="yappCellsVal">${e.path.length}/${e.board.totalCells}</span>
              </div>
              <div class="yapp-metric">
                <span class="yapp-metric-label">${M(N("trims"))}</span>
                <span class="yapp-metric-val" id="yappTrimsVal">${ye}</span>
              </div>
              <div class="yapp-metric">
                <span class="yapp-metric-label">${M(N("time"))}</span>
                <span class="ttl-time-row">
                  <span class="yapp-metric-val ${me?"timer-flash":""}" id="yappClock">${Se(ne)}</span>
                  ${e.canPause()?`<button type="button" class="ttl-pause-mini-btn" id="btnPauseGame" aria-label="${M(N("pause"))}" title="${M(N("pause"))}">${Vt}</button>`:""}
                </span>
              </div>
            </div>
            <div class="yapp-stage-actions">
              <button type="button" class="yp-stage-btn ${ie?"is-hinting":""}" id="btnHint" ${e.solved||m?"disabled":""}>${ps} ${M(ie?N("stop"):N("hint"))}</button>
              <button type="button" class="yp-stage-btn" id="btnUndo" ${e.solved||m||e.path.length<=1?"disabled":""}>↶ ${M(N("step"))}</button>
              <button type="button" class="yp-stage-btn" id="btnClear" ${m||e.solved&&e.mode==="daily"||e.path.length<=1&&!e.solved?"disabled":""}>↺ ${M(N("clear"))}</button>
            </div>
          </div>

          <div id="yappNoticeSlot">${Ke?`<div class="yapp-notice-pill">${Ke}</div>`:""}</div>

          <div class="yapp-board-wrap ${Z||v&&f||e.paused?"is-masked":""}" id="yappBoardWrap">
            ${Ne({board:e.board,path:e.path,solved:e.solved,nextExpectedWp:e.getNextExpectedWaypoint(),hintCell:oe,blockedCell:Te,interactive:!e.solved&&!m,gradId:"yappRibbonGrad"})}
            ${Ct()}
          </div>

          <div class="yapp-progress-bar" aria-hidden="true">
            <div class="yapp-progress-fill" id="yappProgressFill" style="width:${Ee}%;"></div>
          </div>

          <div class="yapp-board-foot">
            <span>Drag across squares · Tap earlier square to trim · Arrow keys / WASD</span>
            ${e.solved&&!_?'<button type="button" class="yp-stage-btn" id="btnShowResult">Show Score Summary</button>':e.mode==="free"?'<button type="button" class="yp-stage-btn" id="btnNewFreeFoot">New Free Board →</button>':`<span>Next Daily in <strong id="yappCountdown" style="color:#fde68a;font-family:var(--font-mono);">${Xe(Qe())}</strong></span>`}
          </div>
        </section>

        <aside class="yapp-side">
          <div class="yp-card yp-card-mode-desktop">
            <div class="yp-mode-tabs">
              <button type="button" class="yp-mode-tab ${e.mode==="daily"?"active":""}" data-mode="daily">${e.signedInUser?"":"🔒 "}${M(N("daily_num",{n:u}))}</button>
              <button type="button" class="yp-mode-tab ${e.mode==="free"?"active":""}" data-mode="free">${M(N("free_play"))}</button>
            </div>

            <div class="yp-tier-grid">
              ${["easy","medium","hard"].map(U=>{const be=J[U],fe=e.mode==="daily"&&y?d[U]:null;return`
                    <button type="button" class="yp-tier-btn ${e.tier===U?"active":""} ${fe?"done":""}" data-tier="${U}">
                      <span class="yp-tier-name">${M(at(U))}</span>
                      <span class="yp-tier-sub">${fe?`✓ ${Se(fe.elapsedSec)}`:be.shortLabel}</span>
                    </button>
                  `}).join("")}
            </div>

            <div class="yp-meta-row">
              ${e.mode==="daily"?`<span>Daily Sweep <strong>${p}/3</strong></span><span>Streak <strong>${r.currentStreak}d</strong></span>`:`<span>Seed <strong>#${e.board.seed}</strong></span><button type="button" class="yp-pill" id="btnNewFreeSide" style="padding:4px 10px;font-size:0.76rem;">New Board</button>`}
            </div>
          </div>

          ${e.solved?(()=>{const U=e.getScorePreview(),be=e.lockedCompletion?.elapsedSec??e.elapsedSec,fe=e.lockedCompletion?.moves??e.backtracks,je=e.mode==="daily"?e.getNextUnfinishedDailyTier():null;return`
                    <div class="yp-card yp-result-card ${U.flawless?"perfect":""}">
                      <span class="tag" style="color:${U.flawless?"#f6c963":"#fbbf24"};">
                        ${U.flawless?"★ Flawless Single Stroke!":"Circuit Complete!"}
                      </span>
                      <div class="yp-result-score">${U.total.toLocaleString()} pts</div>
                      <div class="yp-result-meta">
                        <span>Time ${Se(be)}</span>
                        <span>${fe===0?"0 Trims":`${fe} ${fe===1?"Trim":"Trims"}`}</span>
                      </div>
                      ${T&&e.mode==="daily"?`<div style="font-size:0.76rem;color:#93c5fd;margin:-4px 0 10px;">${M(T)}</div>`:""}
                      <div class="yp-result-actions">
                        <button type="button" class="yp-btn yp-btn-amber ttl-inline-share-btn" id="btnSideShare">${tt} ${M(N("share_result"))}</button>
                        ${e.mode==="daily"&&je?`<button type="button" class="yp-btn" id="btnSideNextDaily">Play ${J[je].label} →</button>`:e.mode==="free"?'<button type="button" class="yp-btn" id="btnSideNewFree">Next Board →</button>':""}
                      </div>
                    </div>
                  `})():""}

          ${Tt()}
          ${xt()}
        </aside>
      </div>

      ${kt()}
      ${$t()}
      ${Zt({gameId:"yapp",open:D,step:L})}
      ${es({open:I,scope:ee,input:I?Oe():null,summary:I?st(h,u):null,copied:b,savedImage:$})}
      ${ts(F)}
      ${Mt()}
    `,At()}function At(){const n=a.querySelector("#yappBoardWrap");n&&(n.addEventListener("contextmenu",r=>{r.preventDefault(),Q=!1,ae=-1}),n.addEventListener("pointerdown",r=>{if(r.button!==0||e.solved||e.isBoardBlocked())return;const y=Re(r.clientX,r.clientY);if(y===null)return;r.preventDefault(),W(!1);const m=e.path[e.path.length-1],v=e.path.indexOf(y);y===m?(Q=!0,ae=r.pointerId):v!==-1?(Q=!0,ae=r.pointerId,ue(y,{allowTrim:!0})):(Q=!0,ae=r.pointerId,ue(y,{allowTrim:!1,allowCornerBridge:!0}))})),a.querySelector("#btnPauseGame")?.addEventListener("click",()=>{ve(),W(!1),e.pause()&&o()}),a.querySelector("#btnResumeGame")?.addEventListener("click",()=>{e.resume()&&o()}),a.querySelector("#btnHint")?.addEventListener("click",Ge),a.querySelector("#btnUndo")?.addEventListener("click",()=>{W(!1),e.undoStep()&&(z.play("retract"),o())}),a.querySelector("#btnClear")?.addEventListener("click",()=>{W(!1);const r=Math.max(0,e.path.length-1),y=e.elapsedSec;e.clearPath()&&(A("game_restarted",{game_id:"yapp",mode:e.mode,tier:e.tier,moves_before_reset:r,elapsed_sec:y}),z.play("undo"),o())}),a.querySelector("#btnStartDaily")?.addEventListener("click",Ye),a.querySelector("#btnShowResult")?.addEventListener("click",()=>{_=!0,o()}),a.querySelector("#btnDismissVictory")?.addEventListener("click",()=>{_=!1,o()}),a.querySelector("#btnNextDaily")?.addEventListener("click",()=>{const r=e.getNextUnfinishedDailyTier();r&&(W(!1),T=null,_=!1,e.setTier(r),o(),he(!0))});const d=()=>{se("a new board","New Free Board",()=>{const y=e.solved,m=Math.max(0,e.path.length-1);W(!1),T=null,_=!1,ce=0,e.newFreePuzzle(),A("game_new_free_deal",{game_id:"yapp",tier:e.tier,prev_solved:y,prev_moves:m}),window.history.replaceState({},"",Be(De(),"/yapp/")),o()})};a.querySelector("#btnNewFreeWin")?.addEventListener("click",d),a.querySelector("#btnNewFreeFoot")?.addEventListener("click",d),a.querySelector("#btnNewFreeSide")?.addEventListener("click",d),a.querySelector("#btnSideNewFree")?.addEventListener("click",d),a.querySelector("#btnSideNextDaily")?.addEventListener("click",()=>{const r=e.getNextUnfinishedDailyTier();r&&(_=!1,T=null,e.openDailyTier(r),o(),he())});const p=()=>{e.solved&&(ee="puzzle",b=!1,$=!1,I=!0,o())};if(a.querySelector("#btnCopyShare")?.addEventListener("click",p),a.querySelector("#btnSideShare")?.addEventListener("click",p),I){const r=Oe(),y=st(h,u);ns({root:a,open:I,scope:ee,input:r,summary:y,onClose:()=>{I=!1,o()},onScopeChange:m=>{ee=m,b=!1,$=!1,o()},onCopied:()=>{b=!0,o(),window.setTimeout(()=>{I&&(b=!1,o())},1800)},onSavedImage:()=>{$=!0,o(),window.setTimeout(()=>{I&&($=!1,o())},1800)},onTrackShare:()=>{const m=e.getScorePreview();A("share_game",{game_id:"yapp",mode:e.mode,tier:e.tier,score:m.total})}})}a.querySelector("#btnConfirmKeepPlaying")?.addEventListener("click",re),a.querySelector("#switchConfirmBackdrop")?.addEventListener("click",r=>{r.target.id==="switchConfirmBackdrop"&&re()}),a.querySelector("#btnConfirmProceed")?.addEventListener("click",()=>{const r=F?.onConfirm;F=null,r?.()}),a.querySelectorAll("[data-mode]").forEach(r=>{r.addEventListener("click",()=>{W(!1),pe();const y=e.mode,m=r.dataset.mode;if(m===y)return;const v=m==="daily"?`Daily #${u}`:"Free Play";se(v,`Switch to ${v}`,()=>{m==="daily"?e.setMode("daily")&&(ce=0,A("mode_changed",{game_id:"yapp",from_mode:y,to_mode:"daily",tier:e.tier}),T=null,_=!1,window.history.replaceState({},"",Be(De(),"/yapp/")),o(),he(!0)):e.setMode("free")&&(ce=0,A("mode_changed",{game_id:"yapp",from_mode:y,to_mode:"free",tier:e.tier}),_=!1,o())})})}),a.querySelectorAll("[data-tier]").forEach(r=>{r.addEventListener("click",()=>{W(!1),pe(),K=1;const y=e.tier,m=r.dataset.tier;if(m===y)return;const v=J[m].label;se(v,`Switch to ${v}`,()=>{e.setTier(m)&&(ce=0,A("tier_changed",{game_id:"yapp",mode:e.mode,from_tier:y,to_tier:m}),T=null,_=!1,o(),e.mode==="daily"&&he(!0))})})}),a.querySelector("#btnHookToDaily")?.addEventListener("click",()=>{W(!1),se(`Daily #${u}`,`Switch to Daily #${u}`,()=>{e.openDailyTier(),T=null,_=!1,o(),he(!0)})}),a.querySelector("#btnSwitchFreeGate")?.addEventListener("click",()=>{W(!1),e.setMode("free"),o()}),a.querySelector("#btnToggleYest")?.addEventListener("click",()=>{if(ge=!ge,pe(),ge){A("yesterday_solution_opened",{game_id:"yapp",tier:e.tier}),K=1;const r=e.getYesterdaySolution().board.totalCells;de=window.setInterval(()=>{K++,K>=r&&(K=r,pe()),o()},120)}o()}),a.querySelector("#btnYestPlay")?.addEventListener("click",()=>{if(de!==null){pe(),o();return}const r=e.getYesterdaySolution().board.totalCells;K>=r&&(K=1),de=window.setInterval(()=>{K++,K>=r&&(K=r,pe()),o()},120),o()}),a.querySelector("#btnYestFull")?.addEventListener("click",()=>{pe(),K=e.getYesterdaySolution().board.totalCells,o()}),a.querySelector("#btnGameSwitcher")?.addEventListener("click",r=>{r.stopPropagation(),q=!q,o()}),a.querySelector("#btnMute")?.addEventListener("click",()=>{z.toggleMute(),o()}),a.querySelectorAll(".ttl-switcher-menu a").forEach(r=>{r.addEventListener("click",()=>{A("game_switched",{from_game:"yapp",to_game:r.getAttribute("href")||"unknown",source:"switcher"})})}),a.querySelector("#btnOpenTutorial")?.addEventListener("click",()=>{L=0,D=!0,A("tutorial_opened",{game_id:"yapp",step_reached:1}),o()}),a.querySelector("#btnCloseTutorial")?.addEventListener("click",()=>{D=!1,o()}),a.querySelector("#btnTutDone")?.addEventListener("click",()=>{D=!1,A("tutorial_completed",{game_id:"yapp",step_reached:3}),o()}),a.querySelector("#btnTutPrev")?.addEventListener("click",()=>{L=Math.max(0,L-1),o()}),a.querySelector("#btnTutNext")?.addEventListener("click",()=>{L=Math.min(2,L+1),o()}),a.querySelectorAll("[data-tut-step]").forEach(r=>{r.addEventListener("click",()=>{L=Number(r.dataset.tutStep),o()})}),a.querySelector("#tutorialBackdrop")?.addEventListener("click",r=>{r.target.id==="tutorialBackdrop"&&(D=!1,o())}),a.querySelector("#btnOpenCabinet")?.addEventListener("click",()=>{H=!0,o()}),a.querySelector("#btnCloseCabinet")?.addEventListener("click",()=>{H=!1,o()}),a.querySelector("#cabinetBackdrop")?.addEventListener("click",r=>{r.target.id==="cabinetBackdrop"&&(H=!1,o())}),a.querySelector("#cabTabYapp")?.addEventListener("click",()=>{w="yapp",o()}),a.querySelector("#cabTabAll")?.addEventListener("click",()=>{w="all",o()}),a.querySelector("#btnSignInApple")?.addEventListener("click",async()=>{A("dotd_cta_tapped",{game_id:"yapp",provider:"apple"}),k=!0,S=null,o();try{await Nt(),A("sign_in_completed",{game_id:"yapp",provider:"apple"})}catch(r){const y=r instanceof Error?r.message:"Apple sign-in cancelled.";A("sign_in_failed",{game_id:"yapp",provider:"apple",error_code:y}),S=y}finally{k=!1,o()}}),a.querySelector("#btnSignInGoogle")?.addEventListener("click",async()=>{A("dotd_cta_tapped",{game_id:"yapp",provider:"google"}),k=!0,S=null,o();try{await qt(),A("sign_in_completed",{game_id:"yapp",provider:"google"})}catch(r){const y=r instanceof Error?r.message:"Google sign-in cancelled.";A("sign_in_failed",{game_id:"yapp",provider:"google",error_code:y}),S=y}finally{k=!1,o()}}),a.querySelector("#btnCloseProfile")?.addEventListener("click",()=>{C=!1,o()}),a.querySelector("#btnCancelProfile")?.addEventListener("click",()=>{C=!1,o()}),a.querySelector("#profileBackdrop")?.addEventListener("click",r=>{r.target.id==="profileBackdrop"&&(C=!1,o())}),a.querySelector("#yappHandleInput")?.addEventListener("input",r=>{B=r.target.value}),a.querySelectorAll("[data-avatar-style]").forEach(r=>{r.addEventListener("click",()=>{O=r.dataset.avatarStyle,o()})}),a.querySelector("#btnSaveProfile")?.addEventListener("click",async()=>{if(g){Y=!0,te=null,o();try{const r=j[O]??await et(g.uid,O),y=g.name,m=g.photoUrl,v=await Yt(g,{name:B,photoUrl:r});A("profile_updated",{game_id:"yapp",changed_name:v.name!==y,changed_avatar:v.photoUrl!==m}),g=v,e.setSignedInUser({uid:v.uid,email:v.email,name:v.name,photoUrl:v.photoUrl,nameIsGenerated:v.nameIsGenerated,photoIsGenerated:v.photoIsGenerated,provider:v.provider}),C=!1,o()}catch(r){te=r instanceof Error?r.message:"Unable to save profile."}finally{Y=!1,o()}}})}window.addEventListener("pointermove",n=>{if(!Q||n.pointerId!==ae)return;if(n.pointerType==="mouse"&&n.buttons===0){Q=!1,ae=-1;return}const d=Re(n.clientX,n.clientY);d!==null&&ue(d,{allowTrim:!1,allowCornerBridge:!0})});const ve=n=>{n&&n.pointerId!==ae||Q&&(Q=!1,ae=-1)};window.addEventListener("pointerup",ve),window.addEventListener("pointercancel",ve),window.addEventListener("blur",()=>ve()),document.addEventListener("visibilitychange",()=>{document.hidden&&ve()}),window.addEventListener("click",n=>{q&&!n.target?.closest(".ttl-switcher-wrap")&&(q=!1,o())}),window.addEventListener("keydown",n=>{if(n.target?.tagName==="INPUT"){n.key==="Escape"&&C&&(C=!1,o());return}if(q&&n.key==="Escape"){q=!1,o();return}if(D&&n.key==="Escape"){D=!1,o();return}if(C&&n.key==="Escape"){C=!1,o();return}if(H&&n.key==="Escape"){H=!1,o();return}if(I){n.key==="Escape"&&(I=!1,o());return}if(F){n.key==="Escape"&&re();return}if(e.paused&&!e.solved){(n.key==="Enter"||n.key===" "||n.key==="Escape")&&(n.preventDefault(),e.resume()&&o());return}if(e.dailyPendingStart&&!e.isDailyGated()&&f){(n.key==="Enter"||n.key===" ")&&(n.preventDefault(),Ye());return}if(e.isBoardBlocked())return;const d=n.key.toLowerCase(),p=e.path[e.path.length-1],r=e.board.size,y=Math.floor(p/r),m=p%r;n.key==="ArrowUp"||d==="w"?(n.preventDefault(),y>0&&ue((y-1)*r+m)):n.key==="ArrowDown"||d==="s"?(n.preventDefault(),y<r-1&&ue((y+1)*r+m)):n.key==="ArrowLeft"||d==="a"?(n.preventDefault(),m>0&&ue(y*r+(m-1))):n.key==="ArrowRight"||d==="d"?(n.preventDefault(),m<r-1&&ue(y*r+(m+1))):d==="h"?Ge():d==="z"||n.key==="Backspace"?(W(!1),e.undoStep()&&(z.play("retract"),o())):d==="r"?(W(!1),e.clearPath()&&(z.play("undo"),o())):n.key==="Escape"&&(ie||oe!==null)&&W(!0)}),window.setInterval(()=>{const n=e.tickElapsed(),d=document.getElementById("yappClock");d&&!e.solved&&!e.isBoardBlocked()&&(d.textContent=Se(n));const p=document.getElementById("yappCountdown");p&&(p.textContent=Xe(Qe()))},500),Ht({shouldPause:()=>e.canPause()&&!F&&!D&&!C&&!H&&!k,onPause:()=>{ve(),W(!1),e.pause()&&o()}}),Kt({mountedDateKey:h,isMidAttempt:()=>!e.solved&&!e.isBoardBlocked()&&e.path.length>1}),rs(()=>{o()}),o()}const pt=document.getElementById("yapp-app");pt&&us(pt);
