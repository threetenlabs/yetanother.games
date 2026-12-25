import{h as Xe,m as yt,D as ft,S as mt,p as N,w as vt,a as gt,b as bt,C as St,P as wt,d as kt,e as $t,f as Mt,k as Ct,c as xt,i as Et,j as qe,g as Pt,A as Fe}from"./rng.DDeNOew1.js";import{g as Qe,a as Ze,w as At,s as _t,f as fe,b as We,c as Ue,h as Bt,t as M,n as j,r as Tt,d as Dt,e as It,k as Lt,j as Nt,l as qt,m as Ft,G as Ye,p as Ge,u as Wt,q as Ut}from"./analytics.BJgV70RY.js";const se={easy:{tier:"easy",label:"Easy",shortLabel:"5×5",size:5,waypoints:6,walls:5,parSec:45,baseScore:6e3,cleanBonus:3e3,speedBonus:1500,desc:"5×5 grid · 6 waypoints"},medium:{tier:"medium",label:"Medium",shortLabel:"6×6",size:6,waypoints:8,walls:9,parSec:75,baseScore:1e4,cleanBonus:4500,speedBonus:2e3,desc:"6×6 grid · 8 waypoints"},hard:{tier:"hard",label:"Hard",shortLabel:"7×7",size:7,waypoints:10,walls:14,parSec:120,baseScore:15e3,cleanBonus:6e3,speedBonus:2500,desc:"7×7 grid · 10 waypoints"}};function ze(a){return Xe(`yapp-daily-v1:${a}`)}function V(a,t){return a<t?`${a}-${t}`:`${t}-${a}`}function ge(a){const t=new Set;for(const[s,i]of a)t.add(V(s,i));return t}function et(a,t,s){const i=Math.floor(a/s),l=a%s,c=Math.floor(t/s),h=t%s;return Math.abs(i-c)+Math.abs(l-h)===1}function Ee(a,t){const s=Math.floor(a/t),i=a%t,l=[];return s>0&&l.push((s-1)*t+i),s<t-1&&l.push((s+1)*t+i),i>0&&l.push(s*t+(i-1)),i<t-1&&l.push(s*t+(i+1)),l}function Yt(a,t){const s=a*a,i=[];for(let h=0;h<a;h++)if(h%2===0)for(let u=0;u<a;u++)i.push(h*a+u);else for(let u=a-1;u>=0;u--)i.push(h*a+u);const l=new Int16Array(s);for(let h=0;h<s;h++)l[i[h]]=h;const c=s*24;for(let h=0;h<c;h++)if(t()<.5){const e=i[0],y=Ee(e,a).filter(E=>E!==i[1]);if(y.length===0)continue;const w=y[Math.floor(t()*y.length)],g=l[w];let f=0,$=g-1;for(;f<$;){const E=i[f];i[f]=i[$],i[$]=E,l[i[f]]=f,l[i[$]]=$,f++,$--}}else{const e=i[s-1],y=Ee(e,a).filter(E=>E!==i[s-2]);if(y.length===0)continue;const w=y[Math.floor(t()*y.length)];let f=l[w]+1,$=s-1;for(;f<$;){const E=i[f];i[f]=i[$],i[$]=E,l[i[f]]=f,l[i[$]]=$,f++,$--}}return t()<.5&&i.reverse(),i}function tt(a,t,s){if(t<=0||t>=a.length-1)return!1;const i=a[t-1],l=a[t],c=a[t+1],h=Math.floor(l/s)-Math.floor(i/s),u=l%s-i%s,e=Math.floor(c/s)-Math.floor(l/s),y=c%s-l%s;return h!==e||u!==y}function Gt(a,t){let s=0;for(let i=1;i<a.length-1;i++)tt(a,i,t)&&s++;return s}function Oe(a,t,s){const i=se[t],l=i.size,c=l*l,h=yt(Xe(`yapp:${t}:${a}:${s}`)),u=Yt(l,h),e=new Int16Array(c);for(let v=0;v<c;v++)e[u[v]]=v;const y=i.waypoints,w=new Set([0,c-1]),g=[0];for(let v=1;v<y-1;v++){const k=Math.round(v*(c-1)/(y-1));let A=k,B=-1e9;const I=l>=7?2:1;for(let G=-I;G<=I;G++){const D=k+G;if(D<=1||D>=c-2||w.has(D)||w.has(D-1)||w.has(D+1))continue;const R=tt(u,D,l)?2.4:0,z=Math.abs(G)*.65,b=R-z+h()*.3;b>B&&(B=b,A=D)}w.add(A),g.push(A)}g.push(c-1),g.sort((v,k)=>v-k);const f=g.map((v,k)=>({num:k+1,cell:u[v]})),$=new Set;for(let v=0;v<c-1;v++)$.add(V(u[v],u[v+1]));const E=[];for(let v=0;v<l;v++)for(let k=0;k<l;k++){const A=v*l+k;if(k+1<l){const B=A+1;if(!$.has(V(A,B))){const I=Math.abs(e[A]-e[B]);E.push({a:A,b:B,score:I+h()*3.5})}}if(v+1<l){const B=A+l;if(!$.has(V(A,B))){const I=Math.abs(e[A]-e[B]);E.push({a:A,b:B,score:I+h()*3.5})}}}E.sort((v,k)=>k.score-v.score);const F=new Uint8Array(c),_=[];for(const v of E){if(_.length>=i.walls)break;F[v.a]>=2||F[v.b]>=2||(_.push([v.a,v.b]),F[v.a]++,F[v.b]++)}if(_.length<i.walls){const v=ge(_);for(const k of E){if(_.length>=i.walls)break;v.has(V(k.a,k.b))||(_.push([k.a,k.b]),v.add(V(k.a,k.b)))}}const C=Gt(u,l),x=Math.floor(u[0]/l),J=u[0]%l,T=x>0&&x<l-1&&J>0&&J<l-1?2.5:0,Z=C+T+_.length*.4;return{board:{seed:a,tier:t,size:l,totalCells:c,waypoints:f,walls:_,solution:u},quality:Z}}function Ke(a,t){let s=Oe(a,t,0);for(let i=1;i<4;i++){const l=Oe(a,t,i);l.quality>s.quality&&(s=l)}return s.board}function Re(a,t){if(!Array.isArray(t)||t.length===0)return{valid:!1,solved:!1,reason:"Empty path"};if(t.length!==a.totalCells)return{valid:!1,solved:!1,reason:"Path does not cover every cell"};const s=ge(a.walls),i=new Map;for(const u of a.waypoints)i.set(u.cell,u.num);const l=new Uint8Array(a.totalCells);let c=1;for(let u=0;u<t.length;u++){const e=t[u];if(!Number.isInteger(e)||e<0||e>=a.totalCells)return{valid:!1,solved:!1,reason:`Invalid cell index at step ${u}`};if(l[e])return{valid:!1,solved:!1,reason:`Revisited cell ${e}`};if(l[e]=1,u>0){const w=t[u-1];if(!et(w,e,a.size))return{valid:!1,solved:!1,reason:`Non-adjacent step ${w} -> ${e}`};if(s.has(V(w,e)))return{valid:!1,solved:!1,reason:`Wall crossed between ${w} and ${e}`}}const y=i.get(e);if(y!==void 0){if(y!==c)return{valid:!1,solved:!1,reason:`Visited waypoint ${y} out of order (expected ${c})`};c++}}if(t[0]!==a.waypoints[0].cell)return{valid:!1,solved:!1,reason:"Path must start on waypoint 1"};const h=a.waypoints[a.waypoints.length-1];return t[t.length-1]!==h.cell?{valid:!1,solved:!1,reason:`Path must end on waypoint ${h.num}`}:c!==a.waypoints.length+1?{valid:!1,solved:!1,reason:"Missing waypoints"}:{valid:!0,solved:!0}}function st(a,t){const s=new Map;for(const l of a.waypoints)s.set(l.cell,l.num);let i=0;for(const l of t){const c=s.get(l);c!==void 0&&c===i+1&&(i=c)}return i+1}function zt(a,t){if(t.length===0||t.length>=a.totalCells)return[];const s=t[t.length-1],i=a.waypoints[a.waypoints.length-1].cell;if(s===i)return[];const l=ge(a.walls),c=new Set(t),h=new Map;for(const g of a.waypoints)h.set(g.cell,g.num);const u=st(a,t),e=a.waypoints.length,y=Ee(s,a.size).sort((g,f)=>g-f),w=[];for(const g of y){if(c.has(g)||l.has(V(s,g)))continue;const f=h.get(g);f!==void 0&&(f!==u||f===e&&t.length+1<a.totalCells)||w.push(g)}return w}function He(a){const t=se[a.tier],s=Math.max(1,Math.floor(a.elapsedSec)),i=Math.max(0,Math.floor(a.backtracks)),l=Math.max(0,Math.floor(a.resets)),c=i===0&&l===0,h=i*180+l*450,u=Math.max(0,t.cleanBonus-h),e=Math.max(8,Math.floor(t.parSec*.45)),y=Math.max(0,s-e),w=t.speedBonus/(t.parSec*2.2),g=Math.max(0,Math.round(t.speedBonus-y*w));return{total:t.baseScore+u+g,base:t.baseScore,cleanBonus:u,speedBonus:g,flawless:c}}function Ot(a){const t=se[a.tier],s=a.backtracks===0&&a.resets===0?" · Flawless ★":"";return[a.mode==="daily"?`Y.A.P.P. Daily #${a.puzzleNumber} (${t.label} ${t.shortLabel})`:`Y.A.P.P. Free Play (${t.label} ${t.shortLabel} · #${a.seed})`,`⚡ ${a.elapsedText}${s} · ${a.score.toLocaleString()} pts`,"🟦🟧🟨 Continuous Path Cleared","yetanother.games/yapp"].join(`
`)}const je="yapp_free_session_v1",Me="ttl_signed_in_hint_v1",Ce="yapp_daily_started_v1",ve="yapp_daily_wip_v1",Ve="yapp_active_daily_tier_v1";class Kt{constructor(t={}){this.signedInUser=null,this.authResolved=!1,this.path=[],this.backtracks=0,this.resets=0,this.startedAtMs=0,this.accumulatedMs=0,this.elapsedSec=0,this.solved=!1,this.paused=!1,this.dailyPendingStart=!1,this.lockedCompletion=null,this.earlyFinishNotice=!1,this.now=t.now??(()=>Date.now()),this.dateKey=t.dateKey??Qe(new Date(this.now())),this.puzzleNumber=Ze(this.dateKey),this.storage=t&&"storage"in t?t.storage??null:typeof localStorage<"u"?localStorage:null,this.session=t&&"session"in t?t.session??null:typeof sessionStorage<"u"?sessionStorage:null,this.dailyStore=new ft("yapp",{storage:this.storage,now:this.now}),this.studioStore=new mt({storage:this.storage,now:this.now});const s=Math.floor(this.now()%899999)+1e5;this.freeSeeds={easy:s+13,medium:s+29,hard:s+47},this.tier=t.initialTier??this.pickInitialDailyTier();const i=this.readSignInHint(),l=this.loadFreeSession();t.urlSeed&&Number.isFinite(t.urlSeed)&&t.urlSeed>0?(this.mode="free",this.freeSeeds[this.tier]=Math.floor(t.urlSeed)):t.initialMode?this.mode=t.initialMode:i?this.mode="daily":l?(this.mode="free",this.tier=l.tier,this.freeSeeds[l.tier]=l.seed):this.mode="daily",this.board=this.buildActiveBoard(),this.wallSet=ge(this.board.walls),this.wpByCell=this.buildWaypointMap(this.board),this.loadBoardState(!1),this.mode==="free"&&!t.urlSeed&&l&&l.tier===this.tier&&l.seed===this.board.seed&&this.restoreFreeSnapshot(l)}buildWaypointMap(t){const s=new Map;for(const i of t.waypoints)s.set(i.cell,i.num);return s}readSignInHint(){if(!this.storage)return!1;try{return this.storage.getItem(Me)==="1"}catch{return!1}}writeSignInHint(t){if(this.storage)try{t?this.storage.setItem(Me,"1"):this.storage.removeItem(Me)}catch{}}dailyStartKey(t=this.tier){return`${this.dateKey}:${t}`}readDailyStartMs(t=this.tier){if(!this.storage)return null;try{const s=this.storage.getItem(Ce);if(!s)return null;const l=JSON.parse(s)[this.dailyStartKey(t)];return typeof l=="number"&&Number.isFinite(l)?l:null}catch{return null}}writeDailyStartMs(t,s=this.tier){if(this.storage)try{const i=this.storage.getItem(Ce),l=i?JSON.parse(i):{};l[this.dailyStartKey(s)]=t,this.storage.setItem(Ce,JSON.stringify(l))}catch{}}readActiveDailyTier(){if(!this.session)return null;try{const t=this.session.getItem(Ve);if(!t)return null;const s=JSON.parse(t);if(s.dateKey===this.dateKey&&(s.tier==="easy"||s.tier==="medium"||s.tier==="hard"))return s.tier}catch{}return null}saveActiveDailyTier(t){if(this.session)try{this.session.setItem(Ve,JSON.stringify({dateKey:this.dateKey,tier:t}))}catch{}}pickInitialDailyTier(){const t=this.dailyStore.getDayCompletions(this.dateKey),s=this.readActiveDailyTier();if(s&&!t[s])return s;for(const i of["easy","medium","hard"])if(!t[i]&&this.readDailyStartMs(i)!==null)return i;return t.easy?t.medium?"hard":"medium":"easy"}readDailyWip(t=this.tier){if(!this.storage)return null;try{const s=this.storage.getItem(ve);if(!s)return null;const l=JSON.parse(s)[this.dailyStartKey(t)];if(l&&Array.isArray(l.path))return{path:l.path.filter(c=>Number.isInteger(c)),backtracks:typeof l.backtracks=="number"?l.backtracks:0,resets:typeof l.resets=="number"?l.resets:0,accumulatedMs:typeof l.accumulatedMs=="number"?l.accumulatedMs:void 0,runningSinceMs:typeof l.runningSinceMs=="number"?l.runningSinceMs:void 0}}catch{}return null}saveDailyWip(t=this.tier){if(!(!this.storage||this.mode!=="daily"||this.solved||this.dailyPendingStart))try{const s=this.storage.getItem(ve),i=s?JSON.parse(s):{};i[this.dailyStartKey(t)]={path:this.path.slice(),backtracks:this.backtracks,resets:this.resets,accumulatedMs:this.accumulatedMs,runningSinceMs:this.paused?0:this.startedAtMs},this.storage.setItem(ve,JSON.stringify(i))}catch{}}clearDailyWip(t=this.tier){if(this.storage)try{const s=this.storage.getItem(ve);if(!s)return;const i=JSON.parse(s);delete i[this.dailyStartKey(t)],this.storage.setItem(ve,JSON.stringify(i))}catch{}}persistActiveProgress(){this.mode==="daily"?this.saveDailyWip(this.tier):this.saveFreeSession()}loadFreeSession(){if(!this.session)return null;try{const t=this.session.getItem(je);if(!t)return null;const s=JSON.parse(t);return(s.tier==="easy"||s.tier==="medium"||s.tier==="hard")&&typeof s.seed=="number"&&Array.isArray(s.path)?{tier:s.tier,seed:s.seed,path:s.path.filter(i=>Number.isInteger(i)),backtracks:s.backtracks??0,resets:s.resets??0,elapsedSec:s.elapsedSec??0,solved:!!s.solved}:null}catch{return null}}saveFreeSession(){if(!(!this.session||this.mode!=="free"))try{const t={tier:this.tier,seed:this.board.seed,path:this.path.slice(),backtracks:this.backtracks,resets:this.resets,elapsedSec:this.elapsedSec,solved:this.solved};this.session.setItem(je,JSON.stringify(t))}catch{}}restoreFreeSnapshot(t){t.path.length>0&&t.path[0]===this.board.waypoints[0].cell&&(this.path=t.path.slice()),this.backtracks=t.backtracks,this.resets=t.resets,this.elapsedSec=t.elapsedSec,this.accumulatedMs=t.elapsedSec*1e3,this.startedAtMs=t.path.length>1?this.now():0,this.solved=t.solved&&Re(this.board,this.path).solved}buildActiveBoard(){const t=this.mode==="daily"?ze(this.dateKey):this.freeSeeds[this.tier];return Ke(t,this.tier)}loadBoardState(t=!1){this.board=this.buildActiveBoard(),this.wallSet=ge(this.board.walls),this.wpByCell=this.buildWaypointMap(this.board),this.earlyFinishNotice=!1;const s=this.mode==="daily"?this.dailyStore.getCompletion(this.dateKey,this.tier):null;if(s&&(this.signedInUser||!this.authResolved)){this.lockedCompletion=s,this.solved=!0,this.dailyPendingStart=!1,this.backtracks=s.moves,this.resets=s.resets,this.elapsedSec=s.elapsedSec,this.path=Array.isArray(s.finalPath)&&s.finalPath.length===this.board.totalCells?s.finalPath.slice():this.board.solution.slice();return}if(this.lockedCompletion=null,this.path=[this.board.waypoints[0].cell],this.backtracks=0,this.resets=0,this.solved=!1,this.paused=!1,this.accumulatedMs=0,this.mode==="daily"){const i=this.readDailyStartMs(this.tier),l=!!(this.signedInUser||!this.authResolved&&this.readSignInHint());if(i!==null&&l){this.dailyPendingStart=!1;const c=this.readDailyWip(this.tier);c&&typeof c.accumulatedMs=="number"?(this.accumulatedMs=c.accumulatedMs,c.runningSinceMs&&c.runningSinceMs>0?(this.startedAtMs=c.runningSinceMs,this.paused=!1):(this.startedAtMs=0,this.paused=!0)):(this.accumulatedMs=0,this.startedAtMs=i),this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3)),c&&c.path.length>0&&c.path[0]===this.board.waypoints[0].cell&&(this.path=c.path.slice(),this.backtracks=c.backtracks,this.resets=c.resets)}else this.dailyPendingStart=!0,this.startedAtMs=0,this.elapsedSec=0}else{if(this.dailyPendingStart=!1,this.startedAtMs=0,this.elapsedSec=0,t){const i=this.loadFreeSession();i&&i.tier===this.tier&&i.seed===this.board.seed&&this.restoreFreeSnapshot(i)}this.saveFreeSession()}}isDailyGated(){return this.mode==="daily"&&!this.signedInUser}isBoardBlocked(){return this.isDailyGated()||this.mode==="daily"&&this.dailyPendingStart||this.paused}canPause(){return!this.solved&&!this.isDailyGated()&&!(this.mode==="daily"&&this.dailyPendingStart)&&!this.paused&&(this.startedAtMs>0||this.accumulatedMs>0)}pause(){return this.canPause()?(this.startedAtMs>0&&(this.accumulatedMs+=Math.max(0,this.now()-this.startedAtMs),this.startedAtMs=0),this.paused=!0,this.elapsedSec=Math.max(0,Math.floor(this.accumulatedMs/1e3)),this.persistActiveProgress(),!0):!1}resume(){return!this.paused||this.solved||this.isDailyGated()||this.mode==="daily"&&this.dailyPendingStart?!1:(this.paused=!1,this.startedAtMs=this.now(),this.persistActiveProgress(),!0)}getActiveElapsedMs(){return this.startedAtMs>0&&!this.paused&&!this.solved?this.accumulatedMs+Math.max(0,this.now()-this.startedAtMs):this.accumulatedMs}startDailyAttempt(){if(this.mode!=="daily"||!this.signedInUser||!this.dailyPendingStart||this.solved)return!1;const t=this.readDailyStartMs(this.tier),s=t??this.now();return t===null&&this.writeDailyStartMs(s,this.tier),this.dailyPendingStart=!1,this.paused=!1,this.accumulatedMs=0,this.startedAtMs=s,this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3)),this.saveActiveDailyTier(this.tier),this.saveDailyWip(this.tier),!0}setSignedInUser(t){const s=this.signedInUser?.uid??null,i=t?.uid??null;this.authResolved=!0,this.signedInUser=t,this.writeSignInHint(!!t),s!==i&&this.mode==="daily"&&this.loadBoardState(!1)}hydrateCloudCompletions(t){let s=!1;for(const i of["easy","medium","hard"]){const l=t[i];l&&(this.dailyStore.getCompletion(this.dateKey,i)||(this.dailyStore.saveCompletion(l),this.mode==="daily"&&this.tier===i&&(s=!0)))}s&&this.loadBoardState(!1)}setMode(t){return t===this.mode?!1:(this.mode=t,this.loadBoardState(t==="free"),!0)}openDailyTier(t){this.mode="daily",t&&(this.tier=t),this.saveActiveDailyTier(this.tier),this.loadBoardState(!1)}setTier(t){return t===this.tier?!1:(this.tier=t,this.mode==="daily"&&this.saveActiveDailyTier(t),this.loadBoardState(this.mode==="free"),!0)}newFreePuzzle(){this.mode="free",this.freeSeeds[this.tier]=(this.freeSeeds[this.tier]*1664525+1013904223>>>0)%899999+1e5,this.loadBoardState(!1)}clearPath(){return this.isBoardBlocked()||this.mode==="daily"&&this.lockedCompletion||this.path.length<=1&&!this.solved?!1:(this.solved?(this.resets=0,this.backtracks=0,this.startedAtMs=0,this.accumulatedMs=0,this.elapsedSec=0,this.solved=!1):this.resets+=1,this.path=[this.board.waypoints[0].cell],this.earlyFinishNotice=!1,this.persistActiveProgress(),!0)}undoStep(){return this.solved||this.isBoardBlocked()||this.path.length<=1?!1:(this.path.pop(),this.backtracks+=1,this.earlyFinishNotice=!1,this.persistActiveProgress(),!0)}tickElapsed(){return!this.solved&&!this.isBoardBlocked()&&(this.startedAtMs>0||this.accumulatedMs>0)&&(this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3))),this.elapsedSec}getNextExpectedWaypoint(){return st(this.board,this.path)}getLegalNextCells(){return this.solved||this.isBoardBlocked()?[]:zt(this.board,this.path)}getYesterdaySolution(){const t=At(this.dateKey),s=Ke(ze(t),this.tier);return{dateKey:t,board:s}}stepTo(t,s){const i={changed:!1,action:"noop",wonNow:!1,newlyEarned:[]};if(this.solved||this.isBoardBlocked()||t<0||t>=this.board.totalCells)return i;const l=this.path[this.path.length-1];if(t===l)return i;if(this.path.length>=2&&t===this.path[this.path.length-2])return this.path.pop(),this.backtracks+=1,this.earlyFinishNotice=!1,this.persistActiveProgress(),{changed:!0,action:"retract",wonNow:!1,newlyEarned:[]};const c=this.path.indexOf(t);if(c!==-1)return s?.allowTrim?(this.path=this.path.slice(0,c+1),this.backtracks+=1,this.earlyFinishNotice=!1,this.persistActiveProgress(),{changed:!0,action:"trim",wonNow:!1,newlyEarned:[]}):i;if(et(l,t,this.board.size))return this.tryAdvanceSingle(t);if(s?.allowCornerBridge){const h=this.board.size,u=Math.floor(l/h),e=l%h,y=Math.floor(t/h),w=t%h;if(Math.abs(u-y)===1&&Math.abs(e-w)===1){const g=u*h+w,f=y*h+e,$=_=>{if(this.path.includes(_)||this.wallSet.has(V(l,_))||this.wallSet.has(V(_,t)))return!1;const C=this.getNextExpectedWaypoint(),x=this.wpByCell.get(_);if(x!==void 0&&x!==C)return!1;const J=x===C?C+1:C,T=this.wpByCell.get(t);return!(T!==void 0&&T!==J)},E=$(g),F=$(f);if(E!==F){const _=E?g:f,C=this.tryAdvanceSingle(_);return C.changed&&!C.wonNow?this.tryAdvanceSingle(t):C}}}return i}tryAdvanceSingle(t){const s={changed:!1,action:"noop",wonNow:!1,newlyEarned:[]},i=this.path[this.path.length-1];if(this.wallSet.has(V(i,t)))return s;const l=this.board.waypoints[this.board.waypoints.length-1];if(i===l.cell)return s;const c=this.getNextExpectedWaypoint(),h=this.wpByCell.get(t);if(h!==void 0&&h!==c)return{changed:!1,action:"blocked_waypoint",wonNow:!1,newlyEarned:[]};this.mode==="free"&&this.startedAtMs===0&&(this.startedAtMs=this.now()),this.path.push(t);const u=h===l.num;return this.path.length===this.board.totalCells&&u&&Re(this.board,this.path).solved?(this.earlyFinishNotice=!1,this.finalizeWin(h)):u&&this.path.length<this.board.totalCells?(this.earlyFinishNotice=!0,this.persistActiveProgress(),{changed:!0,action:"early_finish",hitWaypoint:h,wonNow:!1,newlyEarned:[]}):(this.earlyFinishNotice=!1,this.persistActiveProgress(),{changed:!0,action:"advance",hitWaypoint:h,wonNow:!1,newlyEarned:[]})}finalizeWin(t){const s=this.accumulatedMs+(this.startedAtMs>0?Math.max(0,this.now()-this.startedAtMs):0);this.accumulatedMs=s,this.elapsedSec=s>0?Math.max(1,Math.floor(s/1e3)):1,this.solved=!0;const i=Math.max(1,this.elapsedSec),l=He({elapsedSec:i,backtracks:this.backtracks,resets:this.resets,tier:this.tier});let c=[];if(this.mode==="daily"&&this.signedInUser&&!this.lockedCompletion){const h={dateKey:this.dateKey,tier:this.tier,moves:this.backtracks,optimal:0,elapsedSec:i,resets:this.resets,score:l.total,completedAt:new Date(this.now()).toISOString(),finalPath:this.path.slice()};this.dailyStore.saveCompletion(h),this.clearDailyWip(this.tier),this.lockedCompletion=h;const u=this.getSweepCount()===3;c=this.studioStore.recordDailyCompletion({gameId:"yapp",dateKey:this.dateKey,tier:this.tier,moves:this.backtracks,optimal:0,elapsedSec:i,resets:this.resets,undos:this.backtracks,isTripleSweep:u}).newlyEarned}return this.saveFreeSession(),{changed:!0,action:"advance",hitWaypoint:t,wonNow:!0,flawless:l.flawless,newlyEarned:c}}getScorePreview(){const t=this.lockedCompletion?.elapsedSec??Math.max(1,this.elapsedSec),s=this.lockedCompletion?.moves??this.backtracks,i=this.lockedCompletion?.resets??this.resets;return He({elapsedSec:t,backtracks:s,resets:i,tier:this.tier})}getStudioState(){return this.studioStore.getState()}getDayCompletions(){return this.dailyStore.getDayCompletions(this.dateKey)}getSweepCount(){const t=this.dailyStore.getDayCompletions(this.dateKey);return(t.easy?1:0)+(t.medium?1:0)+(t.hard?1:0)}getNextUnfinishedDailyTier(){const t=this.getDayCompletions();for(const s of["easy","medium","hard"])if(!t[s])return s;return null}getSpec(){return se[this.tier]}}const Rt='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>';function Pe(a,t){const s=Math.floor(a/t);return{x:a%t*100+50,y:s*100+50}}function Ht(a,t){return a.length===0?"":a.map((s,i)=>{const{x:l,y:c}=Pe(s,t);return`${i===0?"M":"L"} ${l} ${c}`}).join(" ")}function xe(a){const{board:t,path:s,solved:i,nextExpectedWp:l,hintCell:c,blockedCell:h,interactive:u,gradId:e}=a,y=t.size,w=y*100,g=7,f=100-g*2,$=y>=7?14:16,E=new Set(s),F=s[s.length-1]??-1,_=new Map;for(const b of t.waypoints)_.set(b.cell,b.num);const C=t.waypoints.length,x=y>=7?38:y===6?42:46,J=x+14,T=Math.max(8,Math.round(x*.24)),Z=y>=7?26:28,v=y>=7?26:28,k=y>=7?12:13,A=[];for(let b=0;b<t.totalCells;b++){const q=Math.floor(b/y),W=b%y,O=["yapp-cell-rect",E.has(b)?"visited":"",b===F&&!i?"head":"",c===b?"hint-target":"",h===b?"blocked-flash":""].filter(Boolean).join(" ");A.push(`<rect class="${O}" x="${W*100+g}" y="${q*100+g}" width="${f}" height="${f}" rx="${$}" ${u?`data-cell="${b}"`:""} />`)}const B=Ht(s,y),I=s.length>=2?`
        <path class="yapp-ribbon-glow" d="${B}" stroke-width="${J}" />
        <path class="yapp-ribbon-core ${i?"is-solved":""}" d="${B}" stroke="url(#${e})" stroke-width="${x}" />
        <path class="yapp-ribbon-sheen" d="${B}" stroke-width="${T}" />
      `:"";let G="";if(!i&&F>=0){const b=Pe(F,y);G=`<circle class="yapp-head-halo" cx="${b.x}" cy="${b.y}" r="${Z+9}" />`}const D=t.walls.map(([b,q])=>{const W=Math.floor(b/y),O=b%y;if(q-b===1){const H=(O+1)*100,ne=W*100+8,re=(W+1)*100-8;return`
          <line class="yapp-wall-shadow" x1="${H}" y1="${ne}" x2="${H}" y2="${re}" stroke-width="${k+6}" />
          <line class="yapp-wall-bar" x1="${H}" y1="${ne}" x2="${H}" y2="${re}" stroke-width="${k}" />
        `}const U=(W+1)*100,Y=O*100+8,ee=(O+1)*100-8;return`
        <line class="yapp-wall-shadow" x1="${Y}" y1="${U}" x2="${ee}" y2="${U}" stroke-width="${k+6}" />
        <line class="yapp-wall-bar" x1="${Y}" y1="${U}" x2="${ee}" y2="${U}" stroke-width="${k}" />
      `}).join(""),R=t.waypoints.map(b=>{const{x:q,y:W}=Pe(b.cell,y),O=E.has(b.cell),U=!i&&b.num===l,Y=b.num===C;return`
        <g>
          <circle class="${["yapp-wp-circle",i?"solved-node":O?"visited":U?"next-target":"",Y&&!i?"final-goal":""].filter(Boolean).join(" ")}" cx="${q}" cy="${W}" r="${Z}" />
          <text class="${`yapp-wp-text ${i?"solved-node":""}`}" x="${q}" y="${W}" font-size="${v}">${b.num}</text>
        </g>
      `}).join(""),z=u?Array.from({length:t.totalCells},(b,q)=>{const W=Math.floor(q/y);return`<rect x="${q%y*100}" y="${W*100}" width="100" height="100" fill="transparent" data-hit-cell="${q}" />`}).join(""):"";return`
    <svg class="yapp-svg" viewBox="0 0 ${w} ${w}" role="img" aria-label="Y.A.P.P. ${y} by ${y} continuous path puzzle">
      <defs>
        <linearGradient id="${e}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ea580c" />
          <stop offset="52%" stop-color="#f59e0b" />
          <stop offset="100%" stop-color="#fde047" />
        </linearGradient>
      </defs>
      <g class="yapp-layer-cells">${A.join("")}</g>
      <g class="yapp-layer-ribbon">${I}</g>
      <g class="yapp-layer-head">${G}</g>
      <g class="yapp-layer-walls">${D}</g>
      <g class="yapp-layer-nodes">${R}</g>
      ${z?`<g class="yapp-layer-hits">${z}</g>`:""}
    </svg>
  `}function jt(a){const t=new URLSearchParams(window.location.search),s=t.get("seed"),i=t.get("tier"),l=i==="easy"||i==="medium"||i==="hard"?i:"easy",c=s?Number(s):null,h=Qe(),u=Ze(h),e=new Kt({dateKey:h,initialTier:l,urlSeed:c&&Number.isFinite(c)&&c>0?c:null});let y=!1,w=!1,g=null,f=null,$=[],E=!1,F=!0,_=0,C=null,x=!1,J=!1,T=!1,Z="",v="robohash",k={},A=!1,B=null,I=!1,G="yapp",D=!1,R=0,z=!1,b=[],q=null,W=!1,O=null,U=null,Y=!1,ee=0,H=null,ne=null,re=null,be=null,he=!1,K=1,le=null,X=!1,te=-1,Ae=!1,_e=!1,Be=null,oe=0;function at(){return`${e.mode}:${e.tier}:${e.board.seed}`}function we(){const r=at();Be!==r&&(Be=r,M("game_started",{game_id:"yapp",mode:e.mode,tier:e.tier,date_key:h,seed:e.board.seed}))}function de(){le!==null&&(window.clearInterval(le),le=null)}function L(r=!1){const d=U!==null||Y;ee++,U=null,Y=!1,d&&(r?o():(a.querySelectorAll(".hint-target").forEach(n=>n.classList.remove("hint-target")),a.querySelector("#btnHint")?.classList.remove("is-hinting")))}async function Te(){if(e.solved||e.isBoardBlocked())return;if(Y){L(!0);return}const r=e.getLegalNextCells();if(r.length===0){N.play("undo"),H="Dead end from here — drag back or tap an earlier square to re-route.",ne!==null&&window.clearTimeout(ne),ne=window.setTimeout(()=>{H=null,ne=null,o()},2800),o();return}const d=++ee;Y=!0,H=null,oe+=1,M("hint_used",{game_id:"yapp",mode:e.mode,tier:e.tier,move_count:Math.max(0,e.path.length-1)}),N.play("select");for(let n=0;n<r.length;n++)if(d!==ee||(U=r[n],o(),await new Promise(p=>window.setTimeout(p,950)),d!==ee))return;d===ee&&(U=null,Y=!1,o())}function it(r){r.length!==0&&(b=[...b,...r],q!==null&&window.clearTimeout(q),q=window.setTimeout(()=>{b=[],q=null,o()},4600))}function De(){e.startDailyAttempt()&&(oe=0,we(),N.play("select"),W=!0,O!==null&&window.clearTimeout(O),O=window.setTimeout(()=>{W=!1,O=null,document.getElementById("yappClock")?.classList.remove("timer-flash")},1150),o())}async function nt(){if(!f)return;Z=f.name,v=Ut(f.photoUrl),B=null,A=!1,T=!0,o();const r=await Promise.all(Ye.map(async d=>[d,await Ge(f.uid,d)]));k=Object.fromEntries(r),o()}async function ue(r=!1){const d=++_;F=!0,o();const n=await Nt({gameId:"yapp",dateKey:h,tier:e.tier,currentUid:e.signedInUser?.uid??null,forceServer:r});d===_&&($=n.entries,E=n.live,F=!1,o())}_t(async(r,d)=>{if(y=d,f=r,qt(r?.uid??null,{provider:r?.provider}),e.setSignedInUser(r?{uid:r.uid,email:r.email,name:r.name,photoUrl:r.photoUrl,nameIsGenerated:r.nameIsGenerated,photoIsGenerated:r.photoIsGenerated,provider:r.provider}:null),r){const n=await Ft(r.uid,"yapp",h);e.hydrateCloudCompletions(n),!t.get("seed")&&e.mode==="free"&&e.path.length<=1&&e.setMode("daily")}else T=!1;!Ae&&d&&(Ae=!0,M("game_viewed",{game_id:"yapp",mode:e.mode,tier:e.tier,signed_in:!!r})),await ue()});function rt(r,d){X=!1,te=-1,x=!0,N.play(r?"perfect":"win"),it(d);const n=e.getScorePreview(),p=e.lockedCompletion?.elapsedSec??e.elapsedSec,S=e.lockedCompletion?.moves??e.backtracks;M("game_completed",{game_id:"yapp",mode:e.mode,tier:e.tier,date_key:h,moves:S,par:0,elapsed_sec:p,undos:S,resets:e.lockedCompletion?.resets??e.resets,hints_used:oe,score:n.total,is_optimal:r,is_triple_sweep:e.mode==="daily"&&e.getSweepCount()===3,is_deal_of_the_day:e.mode==="daily"});for(const m of d)M("achievement_unlocked",{game_id:"yapp",achievement_id:m.id,scope:m.scope,studio_streak:e.getStudioState().currentStreak});if(e.mode==="daily"&&e.signedInUser?.uid){const m=e.tier;C="Posting verified score...",o(),Lt({gameId:"yapp",dateKey:h,tier:m,movesLog:e.path.slice(),elapsedSec:e.lockedCompletion?.elapsedSec??e.elapsedSec,undos:e.backtracks,resets:e.resets}).then(async P=>{M("score_submitted",{game_id:"yapp",tier:m,rank:P.rank??0,score:P.score??n.total,already_locked:!!P.alreadyLocked,ok:P.ok}),C=P.ok?P.alreadyLocked?"Official Daily already recorded.":`Posted to Daily Board${P.rank?` · Rank #${P.rank}`:""}`:`Saved locally (${P.error??"offline"})`,await ue(!0)})}}function ce(r,d){L(!1);const n=e.stepTo(r,d);if(!n.changed){n.action==="blocked_waypoint"&&(N.play("undo"),re=r,be!==null&&window.clearTimeout(be),be=window.setTimeout(()=>{re=null,be=null,ke()},380),ke());return}if(n.wonNow){we(),rt(!!n.flawless,n.newlyEarned),o();return}n.action==="advance"&&we(),n.action==="retract"||n.action==="trim"?N.play("retract"):n.hitWaypoint!==void 0?N.playWaypoint(n.hitWaypoint):N.play("step"),X?ke():o()}function ke(){const r=a.querySelector("#yappBoardWrap");if(!r){o();return}const d=r.querySelector(".yapp-svg");if(d){const ie=xe({board:e.board,path:e.path,solved:e.solved,nextExpectedWp:e.getNextExpectedWaypoint(),hintCell:U,blockedCell:re,interactive:!e.solved&&!e.isBoardBlocked(),gradId:"yappRibbonGrad"}),pe=document.createElement("template");pe.innerHTML=ie.trim();const Se=pe.content.firstElementChild;Se&&d.replaceWith(Se)}const n=a.querySelector("#yappCellsVal");n&&(n.textContent=`${e.path.length}/${e.board.totalCells}`);const p=a.querySelector("#yappTrimsVal");p&&(p.textContent=String(e.backtracks));const S=a.querySelector("#yappProgressFill");if(S){const ie=Math.round(e.path.length/e.board.totalCells*100);S.style.width=`${ie}%`}const m=a.querySelector("#yappNoticeSlot");if(m){const ie=e.board.totalCells-e.path.length,pe=e.earlyFinishNotice?`Fill all ${ie} remaining ${ie===1?"square":"squares"} before finishing on #${e.board.waypoints.length} — drag back to re-route.`:H??"";m.innerHTML=pe?`<div class="yapp-notice-pill">${pe}</div>`:""}const P=a.querySelector("#btnUndo");P&&(P.disabled=e.solved||e.isBoardBlocked()||e.path.length<=1);const ae=a.querySelector("#btnClear");ae&&(ae.disabled=e.isBoardBlocked()||e.solved&&e.mode==="daily"||e.path.length<=1&&!e.solved)}function Ie(r,d){const n=a.querySelector("#yappBoardWrap .yapp-svg");if(!n)return null;const p=n.getBoundingClientRect();if(p.width<=0||p.height<=0)return null;const S=(r-p.left)/p.width,m=(d-p.top)/p.height;if(S<0||S>=1||m<0||m>=1)return null;const P=Math.floor(S*e.board.size),ae=Math.floor(m*e.board.size);return P<0||P>=e.board.size||ae<0||ae>=e.board.size?null:ae*e.board.size+P}function lt(){if(!I)return"";const r=e.getStudioState(),d=G==="yapp"?Pt("yapp"):Fe;return`
      <div class="yapp-modal-backdrop" id="cabinetBackdrop" role="dialog" aria-modal="true" aria-label="Three Ten Labs Achievements">
        <div class="yapp-modal-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <span class="tag">Three Ten Trophy Cabinet</span>
              <h2 style="margin:4px 0 0;font-size:1.25rem;">${d.filter(p=>!!r.earnedIds[p.id]).length}/${d.length} Earned · ${r.currentStreak}-day Studio Streak</h2>
            </div>
            <button type="button" class="yp-pill" id="btnCloseCabinet" aria-label="Close achievements">✕</button>
          </div>
          <div class="yp-mode-tabs" style="margin-top:14px;">
            <button type="button" class="yp-mode-tab ${G==="yapp"?"active":""}" id="cabTabYapp">Y.A.P.P. & Studio</button>
            <button type="button" class="yp-mode-tab ${G==="all"?"active":""}" id="cabTabAll">All Three Ten (${Fe.length})</button>
          </div>
          <div class="yapp-cab-grid">
            ${d.map(p=>{const S=!!r.earnedIds[p.id];return`
                  <div class="yapp-cab-item ${S?"earned":""}">
                    ${qe(p,S,54)}
                    <div class="yapp-cab-name">${j(p.name)}</div>
                    <div class="yapp-cab-desc">${j(S?p.flavor:p.criteria)}</div>
                  </div>
                `}).join("")}
          </div>
        </div>
      </div>
    `}function ot(){return!T||!f?"":`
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
          <input id="yappHandleInput" type="text" maxlength="25" value="${j(Z)}" style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid var(--line-strong);font-size:0.95rem;margin-bottom:4px;" />
          <div style="font-size:0.78rem;color:var(--muted);margin-bottom:14px;">Shared across Y.A.S.S., Y.A.R.P., Y.A.D.S., and Y.A.P.P. leaderboards.</div>

          <div style="font-size:0.82rem;font-weight:700;margin-bottom:8px;">Avatar Style</div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px;">
            ${Ye.map(r=>{const d=k[r]??f.photoUrl,n=v===r;return`
                <button type="button" data-avatar-style="${r}" style="padding:8px 6px;border-radius:12px;border:2px solid ${n?"#101b33":"var(--line)"};background:${n?"#fef9c3":"var(--paper-2)"};cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;">
                  <img src="${j(d)}" alt="${r}" width="44" height="44" style="border-radius:50%;" />
                  <span style="font-size:0.7rem;font-weight:700;text-transform:capitalize;">${r}</span>
                </button>
              `}).join("")}
          </div>

          ${B?`<div style="color:#b91c1c;font-size:0.82rem;font-weight:700;margin-bottom:10px;">${j(B)}</div>`:""}
          <div style="display:flex;justify-content:flex-end;gap:8px;">
            <button type="button" class="yp-pill" id="btnCancelProfile">Cancel</button>
            <button type="button" class="yp-btn yp-btn-amber" id="btnSaveProfile" ${A?"disabled":""}>${A?"Saving...":"Save Profile"}</button>
          </div>
        </div>
      </div>
    `}function dt(){return b.length===0?"":`
      <div class="yapp-toast-stack" aria-live="polite">
        ${b.map(r=>`
              <div class="yapp-toast">
                ${qe(r,!0,40)}
                <div>
                  <div style="font-size:0.68rem;font-family:var(--font-mono);color:#fde047;text-transform:uppercase;letter-spacing:0.1em;font-weight:800;">Achievement Unlocked</div>
                  <div style="font-weight:800;font-size:0.9rem;">${j(r.name)}</div>
                </div>
              </div>
            `).join("")}
      </div>
    `}function ct(){const r=e.isDailyGated(),d=e.mode==="daily"&&!r&&y&&e.dailyPendingStart&&!e.solved,n=e.getSpec();if(r&&y)return _e||(_e=!0,M("dotd_cta_shown",{game_id:"yapp",tier:e.tier})),`
        <div class="yapp-board-overlay">
          <div class="yapp-overlay-card">
            <div class="yapp-overlay-kicker">Official Daily #${u}</div>
            <h3>Sign in for the Daily Board</h3>
            <p>Daily scores lock on your first solve and share your Y.A.S.S. handle &amp; avatar across all Three Ten leaderboards.</p>
            ${g?`<div style="color:#fca5a5;font-size:0.8rem;margin-bottom:10px;">${j(g)}</div>`:""}
            <div class="yapp-overlay-actions" style="flex-direction:column;">
              <button type="button" class="yp-btn yp-btn-dark" id="btnSignInApple" ${w?"disabled":""}>Sign in with Apple</button>
              <button type="button" class="yp-btn yp-btn-light" id="btnSignInGoogle" ${w?"disabled":""}>Sign in with Google</button>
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
      `;if(e.paused&&!e.solved)return`
        <div class="ttl-pause-overlay">
          <div class="ttl-pause-box">
            <span class="tag"><span class="status-dot" aria-hidden="true"></span>${e.mode==="daily"?`Daily #${u} · ${n.label}`:`Free Play · ${n.label}`}</span>
            <h2>Game Paused</h2>
            <p>Your timer is stopped at <strong>${fe(e.elapsedSec)}</strong>. Tap below to continue your path.</p>
            <button type="button" class="ttl-pause-resume-btn" id="btnResumeGame">${xt} Resume Grid</button>
          </div>
        </div>
      `;if(e.solved&&x){const p=e.getScorePreview(),S=e.lockedCompletion?.elapsedSec??e.elapsedSec,m=e.lockedCompletion?.moves??e.backtracks,P=e.mode==="daily"?e.getNextUnfinishedDailyTier():null;return`
        <div class="yapp-board-overlay">
          <div class="yapp-overlay-card">
            <div class="yapp-overlay-kicker">${p.flawless?"★ FLAWLESS SINGLE STROKE!":"CIRCUIT COMPLETE!"}</div>
            <div class="yapp-overlay-score">${p.total.toLocaleString()} pts</div>
            <div class="yapp-overlay-meta">
              Time ${fe(S)} · ${m===0?"0 Trims":`${m} ${m===1?"Trim":"Trims"}`}
            </div>
            ${C?`<div class="yapp-overlay-status">${j(C)}</div>`:""}
            <div class="yapp-overlay-actions">
              ${e.mode==="daily"&&P?`<button type="button" class="yp-btn yp-btn-amber" id="btnNextDaily">Play ${se[P].label} →</button>`:e.mode==="free"?'<button type="button" class="yp-btn yp-btn-amber" id="btnNewFreeWin">Next Board →</button>':""}
              <button type="button" class="yp-btn" id="btnCopyShare">${J?"Copied!":"Copy Result"}</button>
              <button type="button" class="yp-btn" id="btnDismissVictory">View Board</button>
            </div>
          </div>
        </div>
      `}return""}function pt(){if(e.mode!=="daily")return"";const r=e.getYesterdaySolution(),d=se[e.tier],n=r.board.solution.slice(0,Math.max(1,Math.min(K,r.board.totalCells)));return`
      <div class="yp-card">
        <div class="yp-card-head" style="margin-bottom:${he?"8px":"0"};">
          <div>
            <h2>Yesterday’s Solution</h2>
            <div style="font-size:0.76rem;color:var(--muted);">${r.dateKey} · ${d.label} ${d.shortLabel}</div>
          </div>
          <button type="button" class="yp-pill" id="btnToggleYest">${he?"Hide":"Replay"}</button>
        </div>
        ${he?`
              <div class="yp-yest-box">
                <div class="yp-yest-svg-wrap">
                  ${xe({board:r.board,path:n,solved:n.length===r.board.totalCells,nextExpectedWp:r.board.waypoints.length+1,hintCell:null,blockedCell:null,interactive:!1,gradId:"yappYestGrad"})}
                </div>
                <div class="yp-yest-controls">
                  <button type="button" class="yp-stage-btn" id="btnYestPlay">${le!==null?"⏸ Pause":"▶ Play"}</button>
                  <span style="font-family:var(--font-mono);font-size:0.75rem;color:#cbd5e1;">${n.length}/${r.board.totalCells}</span>
                  <button type="button" class="yp-stage-btn" id="btnYestFull">Full</button>
                </div>
              </div>
            `:""}
      </div>
    `}function ht(){if(e.mode==="free")return`
        <div class="yp-card yp-free-hook">
          <div style="font-family:var(--font-mono);font-size:0.68rem;letter-spacing:0.12em;text-transform:uppercase;color:#fbbf24;font-weight:800;">Free Play · Unranked</div>
          <h2 style="margin:4px 0 0;font-size:1.05rem;color:#fff;">Ready for Daily #${u}?</h2>
          <p>Practice unlimited random boards here — then switch to Official Daily to compete on today’s global leaderboard.</p>
          <button type="button" class="yp-btn yp-btn-amber" id="btnHookToDaily" style="width:100%;">Play Daily #${u} →</button>
        </div>
      `;const r=e.getSpec();return`
      <div class="yp-card">
        <div class="yp-card-head">
          <div>
            <h2>Daily Standings</h2>
            <div style="font-size:0.76rem;color:var(--muted);">Daily #${u} · ${r.label} ${r.shortLabel}</div>
          </div>
          <span class="tag">${Et(E,Tt())}</span>
        </div>
        ${F?'<div style="font-size:0.84rem;color:var(--muted);padding:12px 0;text-align:center;">Loading standings...</div>':$.length===0?`<div style="font-size:0.84rem;color:var(--muted);padding:12px 0;text-align:center;">No verified clears on ${r.label} yet today — claim Rank #1!</div>`:`
                <div class="yp-lb-list">
                  ${$.slice(0,12).map(d=>`
                        <div class="yp-lb-row ${d.isCurrentUser?"is-me":""}">
                          <div class="yp-lb-rank">#${d.rank}</div>
                          <img class="yp-lb-avatar" src="${j(d.avatar||"/img/yapp/icon.svg")}" alt="" width="28" height="28" />
                          <div style="min-width:0;">
                            <div class="yp-lb-name">${j(d.displayName)}${d.isCreator?'<span class="yp-creator-tag">LAB</span>':""}</div>
                            <div class="yp-lb-detail">${j(d.detail)}</div>
                          </div>
                          <div class="yp-lb-score">${d.score.toLocaleString()}</div>
                        </div>
                      `).join("")}
                </div>
              `}
      </div>
    `}function o(){bt({user:f?{name:f.name,photoUrl:f.photoUrl,nameIsGenerated:f.nameIsGenerated}:null,onOpenProfile:nt,onSignIn:()=>{g=null,e.openDailyTier(),o()},onSignOut:async()=>{await Bt(),C=null,x=!1,o()}});const r=e.getSpec(),d=e.getDayCompletions(),n=e.getSweepCount(),p=e.getStudioState(),S=!!(e.signedInUser||!y),m=e.isBoardBlocked(),P=e.isDailyGated(),ae=e.mode==="daily"&&!P&&y&&e.dailyPendingStart&&!e.solved,ie=e.lockedCompletion?.elapsedSec??e.elapsedSec,pe=e.lockedCompletion?.moves??e.backtracks,Se=Math.round(e.path.length/e.board.totalCells*100),Le=e.board.totalCells-e.path.length,Ne=e.earlyFinishNotice?`Fill all ${Le} remaining ${Le===1?"square":"squares"} before finishing on #${e.board.waypoints.length} — drag back to re-route.`:H??"";a.innerHTML=`
      <header class="yapp-header">
        <div class="yapp-brand">
          <div class="ttl-switcher-wrap">
            <button type="button" class="ttl-switcher-trigger" id="btnGameSwitcher" aria-haspopup="menu" aria-expanded="${z?"true":"false"}" title="Switch Three Ten Labs game">
              <img class="yapp-brand-icon" src="/img/yapp/icon.svg" alt="Y.A.P.P." width="52" height="52" />
              <div>
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>04 / Daily Path Puzzle</span>
                <h1 class="ttl-switcher-title">Y.A.P.P. ${St}</h1>
              </div>
            </button>
            ${kt("yapp",z)}
          </div>
          <p>Yet Another Path Puzzle · Draw one unbroken line from 1 to ${r.waypoints} without crossing walls, visiting every square.</p>
        </div>

        <div class="yapp-header-actions">
          <button type="button" class="yp-pill" id="btnOpenTutorial" title="Animated How to Play guide">${$t()}</button>
          <button type="button" class="yp-pill" id="btnOpenCabinet" title="Three Ten Achievements">🏆 <span>${Object.keys(p.earnedIds).length}</span></button>
          <button type="button" class="yp-pill" id="btnMute" aria-label="${N.isMuted()?"Unmute sound":"Mute sound"}" title="${N.isMuted()?"Unmute sound":"Mute sound"}">
            ${Mt(N.isMuted())}
          </button>
        </div>
      </header>

      <!-- Mobile Above-the-Board Mode & Difficulty Switcher (shown <= 960px) -->
      <div class="ttl-mobile-switcher" aria-label="Puzzle mode and difficulty">
        <div class="ttl-ms-top">
          <div class="ttl-ms-modes">
            <button type="button" class="ttl-ms-mode ${e.mode==="daily"?"active":""}" data-mode="daily">${e.signedInUser?"":"🔒 "}Daily #${u}</button>
            <button type="button" class="ttl-ms-mode ${e.mode==="free"?"active":""}" data-mode="free">Free Play</button>
          </div>
          <span class="ttl-ms-meta">${e.mode==="daily"?`Sweep ${n}/3`:`Seed ${e.board.seed}`}</span>
        </div>
        <div class="ttl-ms-tiers">
          ${["easy","medium","hard"].map(Q=>{const me=e.mode==="daily"&&S?d[Q]:null;return`
                <button type="button" class="ttl-ms-tier ${e.tier===Q?"active":""} ${me?"done":""}" data-tier="${Q}">
                  <span>${se[Q].label}</span>
                  ${me?"<span>✓</span>":`<span style="opacity:0.7;">${se[Q].shortLabel}</span>`}
                </button>
              `}).join("")}
        </div>
      </div>

      <div class="yapp-shell">
        <section class="yapp-stage" aria-label="Y.A.P.P. continuous path puzzle board">
          <div class="yapp-goal-strip">
            <span><strong>Goal:</strong> Connect <strong>1 → ${r.waypoints}</strong> in one unbroken line · <strong>Fill every square</strong> · Drag back to erase</span>
          </div>

          <div class="yapp-stage-bar">
            <div class="yapp-metrics">
              <div class="yapp-metric">
                <span class="yapp-metric-label">Cells</span>
                <span class="yapp-metric-val amber" id="yappCellsVal">${e.path.length}/${e.board.totalCells}</span>
              </div>
              <div class="yapp-metric">
                <span class="yapp-metric-label">Trims</span>
                <span class="yapp-metric-val" id="yappTrimsVal">${pe}</span>
              </div>
              <div class="yapp-metric">
                <span class="yapp-metric-label">Time</span>
                <span class="ttl-time-row">
                  <span class="yapp-metric-val ${W?"timer-flash":""}" id="yappClock">${fe(ie)}</span>
                  ${e.canPause()?`<button type="button" class="ttl-pause-mini-btn" id="btnPauseGame" aria-label="Pause timer" title="Pause game">${wt}</button>`:""}
                </span>
              </div>
            </div>
            <div class="yapp-stage-actions">
              <button type="button" class="yp-stage-btn ${Y?"is-hinting":""}" id="btnHint" ${e.solved||m?"disabled":""} title="${Y?"Stop hint (Key H)":"Highlight legal next squares (Key H)"}">${Rt} ${Y?"Stop":"Hint"}</button>
              <button type="button" class="yp-stage-btn" id="btnUndo" ${e.solved||m||e.path.length<=1?"disabled":""}>↶ Step</button>
              <button type="button" class="yp-stage-btn" id="btnClear" ${m||e.solved&&e.mode==="daily"||e.path.length<=1&&!e.solved?"disabled":""}>↺ Clear</button>
            </div>
          </div>

          <div id="yappNoticeSlot">${Ne?`<div class="yapp-notice-pill">${Ne}</div>`:""}</div>

          <div class="yapp-board-wrap ${ae||P&&y||e.paused?"is-masked":""}" id="yappBoardWrap">
            ${xe({board:e.board,path:e.path,solved:e.solved,nextExpectedWp:e.getNextExpectedWaypoint(),hintCell:U,blockedCell:re,interactive:!e.solved&&!m,gradId:"yappRibbonGrad"})}
            ${ct()}
          </div>

          <div class="yapp-progress-bar" aria-hidden="true">
            <div class="yapp-progress-fill" id="yappProgressFill" style="width:${Se}%;"></div>
          </div>

          <div class="yapp-board-foot">
            <span>Drag across squares · Tap earlier square to trim · Arrow keys / WASD</span>
            ${e.solved&&!x?'<button type="button" class="yp-stage-btn" id="btnShowResult">Show Score Summary</button>':e.mode==="free"?'<button type="button" class="yp-stage-btn" id="btnNewFreeFoot">New Free Board →</button>':`<span>Next Daily in <strong id="yappCountdown" style="color:#fde68a;font-family:var(--font-mono);">${We(Ue())}</strong></span>`}
          </div>
        </section>

        <aside class="yapp-side">
          <div class="yp-card yp-card-mode-desktop">
            <div class="yp-mode-tabs">
              <button type="button" class="yp-mode-tab ${e.mode==="daily"?"active":""}" data-mode="daily">${e.signedInUser?"":"🔒 "}Daily #${u}</button>
              <button type="button" class="yp-mode-tab ${e.mode==="free"?"active":""}" data-mode="free">Free Play</button>
            </div>

            <div class="yp-tier-grid">
              ${["easy","medium","hard"].map(Q=>{const me=se[Q],$e=e.mode==="daily"&&S?d[Q]:null;return`
                    <button type="button" class="yp-tier-btn ${e.tier===Q?"active":""} ${$e?"done":""}" data-tier="${Q}">
                      <span class="yp-tier-name">${me.label}</span>
                      <span class="yp-tier-sub">${$e?`✓ ${fe($e.elapsedSec)}`:me.shortLabel}</span>
                    </button>
                  `}).join("")}
            </div>

            <div class="yp-meta-row">
              ${e.mode==="daily"?`<span>Daily Sweep <strong>${n}/3</strong></span><span>Streak <strong>${p.currentStreak}d</strong></span>`:`<span>Seed <strong>#${e.board.seed}</strong></span><button type="button" class="yp-pill" id="btnNewFreeSide" style="padding:4px 10px;font-size:0.76rem;">New Board</button>`}
            </div>
          </div>

          ${ht()}
          ${pt()}
        </aside>
      </div>

      ${lt()}
      ${ot()}
      ${Ct({gameId:"yapp",open:D,step:R})}
      ${dt()}
    `,ut()}function ut(){const r=a.querySelector("#yappBoardWrap");r&&(r.addEventListener("contextmenu",n=>{n.preventDefault(),X=!1,te=-1}),r.addEventListener("pointerdown",n=>{if(n.button!==0||e.solved||e.isBoardBlocked())return;const p=Ie(n.clientX,n.clientY);if(p===null)return;n.preventDefault(),L(!1);const S=e.path[e.path.length-1],m=e.path.indexOf(p);p===S?(X=!0,te=n.pointerId):m!==-1?(X=!0,te=n.pointerId,ce(p,{allowTrim:!0})):(X=!0,te=n.pointerId,ce(p,{allowTrim:!1,allowCornerBridge:!0}))})),a.querySelector("#btnPauseGame")?.addEventListener("click",()=>{ye(),L(!1),e.pause()&&o()}),a.querySelector("#btnResumeGame")?.addEventListener("click",()=>{e.resume()&&o()}),a.querySelector("#btnHint")?.addEventListener("click",Te),a.querySelector("#btnUndo")?.addEventListener("click",()=>{L(!1),e.undoStep()&&(N.play("retract"),o())}),a.querySelector("#btnClear")?.addEventListener("click",()=>{L(!1);const n=Math.max(0,e.path.length-1),p=e.elapsedSec;e.clearPath()&&(M("game_restarted",{game_id:"yapp",mode:e.mode,tier:e.tier,moves_before_reset:n,elapsed_sec:p}),N.play("undo"),o())}),a.querySelector("#btnStartDaily")?.addEventListener("click",De),a.querySelector("#btnShowResult")?.addEventListener("click",()=>{x=!0,o()}),a.querySelector("#btnDismissVictory")?.addEventListener("click",()=>{x=!1,o()}),a.querySelector("#btnNextDaily")?.addEventListener("click",()=>{const n=e.getNextUnfinishedDailyTier();n&&(L(!1),C=null,x=!1,e.setTier(n),o(),ue(!0))});const d=()=>{const n=e.solved,p=Math.max(0,e.path.length-1);L(!1),C=null,x=!1,oe=0,e.newFreePuzzle(),M("game_new_free_deal",{game_id:"yapp",tier:e.tier,prev_solved:n,prev_moves:p}),window.history.replaceState({},"","/yapp/"),o()};a.querySelector("#btnNewFreeWin")?.addEventListener("click",d),a.querySelector("#btnNewFreeFoot")?.addEventListener("click",d),a.querySelector("#btnNewFreeSide")?.addEventListener("click",d),a.querySelector("#btnCopyShare")?.addEventListener("click",async()=>{const n=e.getScorePreview(),p=e.lockedCompletion?.elapsedSec??e.elapsedSec,S=e.lockedCompletion?.moves??e.backtracks,m=Ot({puzzleNumber:u,tier:e.tier,mode:e.mode,seed:e.board.seed,elapsedText:fe(p),backtracks:S,resets:e.lockedCompletion?.resets??e.resets,score:n.total});try{await navigator.clipboard.writeText(m),M("share_game",{game_id:"yapp",mode:e.mode,tier:e.tier,score:n.total}),J=!0,o(),window.setTimeout(()=>{J=!1,o()},1800)}catch{}}),a.querySelectorAll("[data-mode]").forEach(n=>{n.addEventListener("click",()=>{L(!1),de();const p=e.mode;n.dataset.mode==="daily"?e.setMode("daily")&&(oe=0,M("mode_changed",{game_id:"yapp",from_mode:p,to_mode:"daily",tier:e.tier}),C=null,x=!1,window.history.replaceState({},"","/yapp/"),o(),ue(!0)):e.setMode("free")&&(oe=0,M("mode_changed",{game_id:"yapp",from_mode:p,to_mode:"free",tier:e.tier}),x=!1,o())})}),a.querySelectorAll("[data-tier]").forEach(n=>{n.addEventListener("click",()=>{L(!1),de(),K=1;const p=e.tier,S=n.dataset.tier;e.setTier(S)&&(oe=0,M("tier_changed",{game_id:"yapp",mode:e.mode,from_tier:p,to_tier:S}),C=null,x=!1,o(),e.mode==="daily"&&ue(!0))})}),a.querySelector("#btnHookToDaily")?.addEventListener("click",()=>{L(!1),e.openDailyTier(),C=null,x=!1,o(),ue(!0)}),a.querySelector("#btnSwitchFreeGate")?.addEventListener("click",()=>{L(!1),e.setMode("free"),o()}),a.querySelector("#btnToggleYest")?.addEventListener("click",()=>{if(he=!he,de(),he){M("yesterday_solution_opened",{game_id:"yapp",tier:e.tier}),K=1;const n=e.getYesterdaySolution().board.totalCells;le=window.setInterval(()=>{K++,K>=n&&(K=n,de()),o()},120)}o()}),a.querySelector("#btnYestPlay")?.addEventListener("click",()=>{if(le!==null){de(),o();return}const n=e.getYesterdaySolution().board.totalCells;K>=n&&(K=1),le=window.setInterval(()=>{K++,K>=n&&(K=n,de()),o()},120),o()}),a.querySelector("#btnYestFull")?.addEventListener("click",()=>{de(),K=e.getYesterdaySolution().board.totalCells,o()}),a.querySelector("#btnGameSwitcher")?.addEventListener("click",n=>{n.stopPropagation(),z=!z,o()}),a.querySelector("#btnMute")?.addEventListener("click",()=>{N.toggleMute(),o()}),a.querySelectorAll(".ttl-switcher-menu a").forEach(n=>{n.addEventListener("click",()=>{M("game_switched",{from_game:"yapp",to_game:n.getAttribute("href")||"unknown",source:"switcher"})})}),a.querySelector("#btnOpenTutorial")?.addEventListener("click",()=>{R=0,D=!0,M("tutorial_opened",{game_id:"yapp",step_reached:1}),o()}),a.querySelector("#btnCloseTutorial")?.addEventListener("click",()=>{D=!1,o()}),a.querySelector("#btnTutDone")?.addEventListener("click",()=>{D=!1,M("tutorial_completed",{game_id:"yapp",step_reached:3}),o()}),a.querySelector("#btnTutPrev")?.addEventListener("click",()=>{R=Math.max(0,R-1),o()}),a.querySelector("#btnTutNext")?.addEventListener("click",()=>{R=Math.min(2,R+1),o()}),a.querySelectorAll("[data-tut-step]").forEach(n=>{n.addEventListener("click",()=>{R=Number(n.dataset.tutStep),o()})}),a.querySelector("#tutorialBackdrop")?.addEventListener("click",n=>{n.target.id==="tutorialBackdrop"&&(D=!1,o())}),a.querySelector("#btnOpenCabinet")?.addEventListener("click",()=>{I=!0,o()}),a.querySelector("#btnCloseCabinet")?.addEventListener("click",()=>{I=!1,o()}),a.querySelector("#cabinetBackdrop")?.addEventListener("click",n=>{n.target.id==="cabinetBackdrop"&&(I=!1,o())}),a.querySelector("#cabTabYapp")?.addEventListener("click",()=>{G="yapp",o()}),a.querySelector("#cabTabAll")?.addEventListener("click",()=>{G="all",o()}),a.querySelector("#btnSignInApple")?.addEventListener("click",async()=>{M("dotd_cta_tapped",{game_id:"yapp",provider:"apple"}),w=!0,g=null,o();try{await Dt(),M("sign_in_completed",{game_id:"yapp",provider:"apple"})}catch(n){const p=n instanceof Error?n.message:"Apple sign-in cancelled.";M("sign_in_failed",{game_id:"yapp",provider:"apple",error_code:p}),g=p}finally{w=!1,o()}}),a.querySelector("#btnSignInGoogle")?.addEventListener("click",async()=>{M("dotd_cta_tapped",{game_id:"yapp",provider:"google"}),w=!0,g=null,o();try{await It(),M("sign_in_completed",{game_id:"yapp",provider:"google"})}catch(n){const p=n instanceof Error?n.message:"Google sign-in cancelled.";M("sign_in_failed",{game_id:"yapp",provider:"google",error_code:p}),g=p}finally{w=!1,o()}}),a.querySelector("#btnCloseProfile")?.addEventListener("click",()=>{T=!1,o()}),a.querySelector("#btnCancelProfile")?.addEventListener("click",()=>{T=!1,o()}),a.querySelector("#profileBackdrop")?.addEventListener("click",n=>{n.target.id==="profileBackdrop"&&(T=!1,o())}),a.querySelector("#yappHandleInput")?.addEventListener("input",n=>{Z=n.target.value}),a.querySelectorAll("[data-avatar-style]").forEach(n=>{n.addEventListener("click",()=>{v=n.dataset.avatarStyle,o()})}),a.querySelector("#btnSaveProfile")?.addEventListener("click",async()=>{if(f){A=!0,B=null,o();try{const n=k[v]??await Ge(f.uid,v),p=f.name,S=f.photoUrl,m=await Wt(f,{name:Z,photoUrl:n});M("profile_updated",{game_id:"yapp",changed_name:m.name!==p,changed_avatar:m.photoUrl!==S}),f=m,e.setSignedInUser({uid:m.uid,email:m.email,name:m.name,photoUrl:m.photoUrl,nameIsGenerated:m.nameIsGenerated,photoIsGenerated:m.photoIsGenerated,provider:m.provider}),T=!1,o()}catch(n){B=n instanceof Error?n.message:"Unable to save profile."}finally{A=!1,o()}}})}window.addEventListener("pointermove",r=>{if(!X||r.pointerId!==te)return;if(r.pointerType==="mouse"&&r.buttons===0){X=!1,te=-1;return}const d=Ie(r.clientX,r.clientY);d!==null&&ce(d,{allowTrim:!1,allowCornerBridge:!0})});const ye=r=>{r&&r.pointerId!==te||X&&(X=!1,te=-1)};window.addEventListener("pointerup",ye),window.addEventListener("pointercancel",ye),window.addEventListener("blur",()=>ye()),document.addEventListener("visibilitychange",()=>{document.hidden&&ye()}),window.addEventListener("click",r=>{z&&!r.target?.closest(".ttl-switcher-wrap")&&(z=!1,o())}),window.addEventListener("keydown",r=>{if(r.target?.tagName==="INPUT"){r.key==="Escape"&&T&&(T=!1,o());return}if(z&&r.key==="Escape"){z=!1,o();return}if(D&&r.key==="Escape"){D=!1,o();return}if(T&&r.key==="Escape"){T=!1,o();return}if(I&&r.key==="Escape"){I=!1,o();return}if(e.paused&&!e.solved){(r.key==="Enter"||r.key===" "||r.key==="Escape")&&(r.preventDefault(),e.resume()&&o());return}if(e.dailyPendingStart&&!e.isDailyGated()&&y){(r.key==="Enter"||r.key===" ")&&(r.preventDefault(),De());return}if(e.isBoardBlocked())return;const d=r.key.toLowerCase(),n=e.path[e.path.length-1],p=e.board.size,S=Math.floor(n/p),m=n%p;r.key==="ArrowUp"||d==="w"?(r.preventDefault(),S>0&&ce((S-1)*p+m)):r.key==="ArrowDown"||d==="s"?(r.preventDefault(),S<p-1&&ce((S+1)*p+m)):r.key==="ArrowLeft"||d==="a"?(r.preventDefault(),m>0&&ce(S*p+(m-1))):r.key==="ArrowRight"||d==="d"?(r.preventDefault(),m<p-1&&ce(S*p+(m+1))):d==="h"?Te():d==="z"||r.key==="Backspace"?(L(!1),e.undoStep()&&(N.play("retract"),o())):d==="r"?(L(!1),e.clearPath()&&(N.play("undo"),o())):r.key==="Escape"&&(Y||U!==null)&&L(!0)}),window.setInterval(()=>{const r=e.tickElapsed(),d=document.getElementById("yappClock");d&&!e.solved&&!e.isBoardBlocked()&&(d.textContent=fe(r));const n=document.getElementById("yappCountdown");n&&(n.textContent=We(Ue()))},500),vt({shouldPause:()=>e.canPause()&&!D&&!T&&!I&&!w,onPause:()=>{ye(),L(!1),e.pause()&&o()}}),gt({mountedDateKey:h,isMidAttempt:()=>!e.solved&&!e.isBoardBlocked()&&e.path.length>1}),o()}const Je=document.getElementById("yapp-app");Je&&jt(Je);
