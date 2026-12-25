import{h as et,m as gt,D as vt,S as bt,p as N,w as St,a as wt,b as kt,C as $t,P as Mt,d as Ct,e as Pt,f as xt,k as Et,l as At,c as _t,i as Bt,j as Ue,g as Dt,A as Ye}from"./rng.KAZnwIqP.js";import{g as tt,a as st,w as Tt,s as It,f as fe,b as Ge,c as ze,h as Lt,t as M,n as j,r as Nt,d as qt,e as Ft,j as Wt,k as Ut,l as Yt,m as Gt,G as Ke,p as Oe,u as zt,q as Kt}from"./analytics.BN3pzeuF.js";const V={easy:{tier:"easy",label:"Easy",shortLabel:"5×5",size:5,waypoints:6,walls:5,parSec:45,baseScore:6e3,cleanBonus:3e3,speedBonus:1500,desc:"5×5 grid · 6 waypoints"},medium:{tier:"medium",label:"Medium",shortLabel:"6×6",size:6,waypoints:8,walls:9,parSec:75,baseScore:1e4,cleanBonus:4500,speedBonus:2e3,desc:"6×6 grid · 8 waypoints"},hard:{tier:"hard",label:"Hard",shortLabel:"7×7",size:7,waypoints:10,walls:14,parSec:120,baseScore:15e3,cleanBonus:6e3,speedBonus:2500,desc:"7×7 grid · 10 waypoints"}};function Re(s){return et(`yapp-daily-v1:${s}`)}function J(s,t){return s<t?`${s}-${t}`:`${t}-${s}`}function be(s){const t=new Set;for(const[a,i]of s)t.add(J(a,i));return t}function at(s,t,a){const i=Math.floor(s/a),l=s%a,p=Math.floor(t/a),u=t%a;return Math.abs(i-p)+Math.abs(l-u)===1}function _e(s,t){const a=Math.floor(s/t),i=s%t,l=[];return a>0&&l.push((a-1)*t+i),a<t-1&&l.push((a+1)*t+i),i>0&&l.push(a*t+(i-1)),i<t-1&&l.push(a*t+(i+1)),l}function Ot(s,t){const a=s*s,i=[];for(let u=0;u<s;u++)if(u%2===0)for(let h=0;h<s;h++)i.push(u*s+h);else for(let h=s-1;h>=0;h--)i.push(u*s+h);const l=new Int16Array(a);for(let u=0;u<a;u++)l[i[u]]=u;const p=a*24;for(let u=0;u<p;u++)if(t()<.5){const e=i[0],y=_e(e,s).filter(x=>x!==i[1]);if(y.length===0)continue;const w=y[Math.floor(t()*y.length)],S=l[w];let m=0,$=S-1;for(;m<$;){const x=i[m];i[m]=i[$],i[$]=x,l[i[m]]=m,l[i[$]]=$,m++,$--}}else{const e=i[a-1],y=_e(e,s).filter(x=>x!==i[a-2]);if(y.length===0)continue;const w=y[Math.floor(t()*y.length)];let m=l[w]+1,$=a-1;for(;m<$;){const x=i[m];i[m]=i[$],i[$]=x,l[i[m]]=m,l[i[$]]=$,m++,$--}}return t()<.5&&i.reverse(),i}function it(s,t,a){if(t<=0||t>=s.length-1)return!1;const i=s[t-1],l=s[t],p=s[t+1],u=Math.floor(l/a)-Math.floor(i/a),h=l%a-i%a,e=Math.floor(p/a)-Math.floor(l/a),y=p%a-l%a;return u!==e||h!==y}function Rt(s,t){let a=0;for(let i=1;i<s.length-1;i++)it(s,i,t)&&a++;return a}function He(s,t,a){const i=V[t],l=i.size,p=l*l,u=gt(et(`yapp:${t}:${s}:${a}`)),h=Ot(l,u),e=new Int16Array(p);for(let g=0;g<p;g++)e[h[g]]=g;const y=i.waypoints,w=new Set([0,p-1]),S=[0];for(let g=1;g<y-1;g++){const k=Math.round(g*(p-1)/(y-1));let A=k,B=-1e9;const I=l>=7?2:1;for(let Y=-I;Y<=I;Y++){const T=k+Y;if(T<=1||T>=p-2||w.has(T)||w.has(T-1)||w.has(T+1))continue;const R=it(h,T,l)?2.4:0,G=Math.abs(Y)*.65,b=R-G+u()*.3;b>B&&(B=b,A=T)}w.add(A),S.push(A)}S.push(p-1),S.sort((g,k)=>g-k);const m=S.map((g,k)=>({num:k+1,cell:h[g]})),$=new Set;for(let g=0;g<p-1;g++)$.add(J(h[g],h[g+1]));const x=[];for(let g=0;g<l;g++)for(let k=0;k<l;k++){const A=g*l+k;if(k+1<l){const B=A+1;if(!$.has(J(A,B))){const I=Math.abs(e[A]-e[B]);x.push({a:A,b:B,score:I+u()*3.5})}}if(g+1<l){const B=A+l;if(!$.has(J(A,B))){const I=Math.abs(e[A]-e[B]);x.push({a:A,b:B,score:I+u()*3.5})}}}x.sort((g,k)=>k.score-g.score);const F=new Uint8Array(p),_=[];for(const g of x){if(_.length>=i.walls)break;F[g.a]>=2||F[g.b]>=2||(_.push([g.a,g.b]),F[g.a]++,F[g.b]++)}if(_.length<i.walls){const g=be(_);for(const k of x){if(_.length>=i.walls)break;g.has(J(k.a,k.b))||(_.push([k.a,k.b]),g.add(J(k.a,k.b)))}}const C=Rt(h,l),P=Math.floor(h[0]/l),X=h[0]%l,D=P>0&&P<l-1&&X>0&&X<l-1?2.5:0,ee=C+D+_.length*.4;return{board:{seed:s,tier:t,size:l,totalCells:p,waypoints:m,walls:_,solution:h},quality:ee}}function je(s,t){let a=He(s,t,0);for(let i=1;i<4;i++){const l=He(s,t,i);l.quality>a.quality&&(a=l)}return a.board}function Ve(s,t){if(!Array.isArray(t)||t.length===0)return{valid:!1,solved:!1,reason:"Empty path"};if(t.length!==s.totalCells)return{valid:!1,solved:!1,reason:"Path does not cover every cell"};const a=be(s.walls),i=new Map;for(const h of s.waypoints)i.set(h.cell,h.num);const l=new Uint8Array(s.totalCells);let p=1;for(let h=0;h<t.length;h++){const e=t[h];if(!Number.isInteger(e)||e<0||e>=s.totalCells)return{valid:!1,solved:!1,reason:`Invalid cell index at step ${h}`};if(l[e])return{valid:!1,solved:!1,reason:`Revisited cell ${e}`};if(l[e]=1,h>0){const w=t[h-1];if(!at(w,e,s.size))return{valid:!1,solved:!1,reason:`Non-adjacent step ${w} -> ${e}`};if(a.has(J(w,e)))return{valid:!1,solved:!1,reason:`Wall crossed between ${w} and ${e}`}}const y=i.get(e);if(y!==void 0){if(y!==p)return{valid:!1,solved:!1,reason:`Visited waypoint ${y} out of order (expected ${p})`};p++}}if(t[0]!==s.waypoints[0].cell)return{valid:!1,solved:!1,reason:"Path must start on waypoint 1"};const u=s.waypoints[s.waypoints.length-1];return t[t.length-1]!==u.cell?{valid:!1,solved:!1,reason:`Path must end on waypoint ${u.num}`}:p!==s.waypoints.length+1?{valid:!1,solved:!1,reason:"Missing waypoints"}:{valid:!0,solved:!0}}function nt(s,t){const a=new Map;for(const l of s.waypoints)a.set(l.cell,l.num);let i=0;for(const l of t){const p=a.get(l);p!==void 0&&p===i+1&&(i=p)}return i+1}function Ht(s,t){if(t.length===0||t.length>=s.totalCells)return[];const a=t[t.length-1],i=s.waypoints[s.waypoints.length-1].cell;if(a===i)return[];const l=be(s.walls),p=new Set(t),u=new Map;for(const S of s.waypoints)u.set(S.cell,S.num);const h=nt(s,t),e=s.waypoints.length,y=_e(a,s.size).sort((S,m)=>S-m),w=[];for(const S of y){if(p.has(S)||l.has(J(a,S)))continue;const m=u.get(S);m!==void 0&&(m!==h||m===e&&t.length+1<s.totalCells)||w.push(S)}return w}function Je(s){const t=V[s.tier],a=Math.max(1,Math.floor(s.elapsedSec)),i=Math.max(0,Math.floor(s.backtracks)),l=Math.max(0,Math.floor(s.resets)),p=i===0&&l===0,u=i*180+l*450,h=Math.max(0,t.cleanBonus-u),e=Math.max(8,Math.floor(t.parSec*.45)),y=Math.max(0,a-e),w=t.speedBonus/(t.parSec*2.2),S=Math.max(0,Math.round(t.speedBonus-y*w));return{total:t.baseScore+h+S,base:t.baseScore,cleanBonus:h,speedBonus:S,flawless:p}}function jt(s){const t=V[s.tier],a=s.backtracks===0&&s.resets===0?" · Flawless ★":"";return[s.mode==="daily"?`Y.A.P.P. Daily #${s.puzzleNumber} (${t.label} ${t.shortLabel})`:`Y.A.P.P. Free Play (${t.label} ${t.shortLabel} · #${s.seed})`,`⚡ ${s.elapsedText}${a} · ${s.score.toLocaleString()} pts`,"🟦🟧🟨 Continuous Path Cleared","yetanother.games/yapp"].join(`
`)}const Xe="yapp_free_session_v1",xe="ttl_signed_in_hint_v1",Ee="yapp_daily_started_v1",ve="yapp_daily_wip_v1",Qe="yapp_active_daily_tier_v1";class Vt{constructor(t={}){this.signedInUser=null,this.authResolved=!1,this.path=[],this.backtracks=0,this.resets=0,this.startedAtMs=0,this.accumulatedMs=0,this.elapsedSec=0,this.solved=!1,this.paused=!1,this.dailyPendingStart=!1,this.lockedCompletion=null,this.earlyFinishNotice=!1,this.now=t.now??(()=>Date.now()),this.dateKey=t.dateKey??tt(new Date(this.now())),this.puzzleNumber=st(this.dateKey),this.storage=t&&"storage"in t?t.storage??null:typeof localStorage<"u"?localStorage:null,this.session=t&&"session"in t?t.session??null:typeof sessionStorage<"u"?sessionStorage:null,this.dailyStore=new vt("yapp",{storage:this.storage,now:this.now}),this.studioStore=new bt({storage:this.storage,now:this.now});const a=Math.floor(this.now()%899999)+1e5;this.freeSeeds={easy:a+13,medium:a+29,hard:a+47},this.tier=t.initialTier??this.pickInitialDailyTier();const i=this.readSignInHint(),l=this.loadFreeSession();t.urlSeed&&Number.isFinite(t.urlSeed)&&t.urlSeed>0?(this.mode="free",this.freeSeeds[this.tier]=Math.floor(t.urlSeed)):t.initialMode?this.mode=t.initialMode:i?this.mode="daily":l?(this.mode="free",this.tier=l.tier,this.freeSeeds[l.tier]=l.seed):this.mode="daily",this.board=this.buildActiveBoard(),this.wallSet=be(this.board.walls),this.wpByCell=this.buildWaypointMap(this.board),this.loadBoardState(!1),this.mode==="free"&&!t.urlSeed&&l&&l.tier===this.tier&&l.seed===this.board.seed&&this.restoreFreeSnapshot(l)}buildWaypointMap(t){const a=new Map;for(const i of t.waypoints)a.set(i.cell,i.num);return a}readSignInHint(){if(!this.storage)return!1;try{return this.storage.getItem(xe)==="1"}catch{return!1}}writeSignInHint(t){if(this.storage)try{t?this.storage.setItem(xe,"1"):this.storage.removeItem(xe)}catch{}}dailyStartKey(t=this.tier){return`${this.dateKey}:${t}`}readDailyStartMs(t=this.tier){if(!this.storage)return null;try{const a=this.storage.getItem(Ee);if(!a)return null;const l=JSON.parse(a)[this.dailyStartKey(t)];return typeof l=="number"&&Number.isFinite(l)?l:null}catch{return null}}writeDailyStartMs(t,a=this.tier){if(this.storage)try{const i=this.storage.getItem(Ee),l=i?JSON.parse(i):{};l[this.dailyStartKey(a)]=t,this.storage.setItem(Ee,JSON.stringify(l))}catch{}}readActiveDailyTier(){if(!this.session)return null;try{const t=this.session.getItem(Qe);if(!t)return null;const a=JSON.parse(t);if(a.dateKey===this.dateKey&&(a.tier==="easy"||a.tier==="medium"||a.tier==="hard"))return a.tier}catch{}return null}saveActiveDailyTier(t){if(this.session)try{this.session.setItem(Qe,JSON.stringify({dateKey:this.dateKey,tier:t}))}catch{}}pickInitialDailyTier(){const t=this.dailyStore.getDayCompletions(this.dateKey),a=this.readActiveDailyTier();if(a&&!t[a])return a;for(const i of["easy","medium","hard"])if(!t[i]&&this.readDailyStartMs(i)!==null)return i;return t.easy?t.medium?"hard":"medium":"easy"}readDailyWip(t=this.tier){if(!this.storage)return null;try{const a=this.storage.getItem(ve);if(!a)return null;const l=JSON.parse(a)[this.dailyStartKey(t)];if(l&&Array.isArray(l.path))return{path:l.path.filter(p=>Number.isInteger(p)),backtracks:typeof l.backtracks=="number"?l.backtracks:0,resets:typeof l.resets=="number"?l.resets:0,accumulatedMs:typeof l.accumulatedMs=="number"?l.accumulatedMs:void 0,runningSinceMs:typeof l.runningSinceMs=="number"?l.runningSinceMs:void 0}}catch{}return null}saveDailyWip(t=this.tier){if(!(!this.storage||this.mode!=="daily"||this.solved||this.dailyPendingStart))try{const a=this.storage.getItem(ve),i=a?JSON.parse(a):{};i[this.dailyStartKey(t)]={path:this.path.slice(),backtracks:this.backtracks,resets:this.resets,accumulatedMs:this.accumulatedMs,runningSinceMs:this.paused?0:this.startedAtMs},this.storage.setItem(ve,JSON.stringify(i))}catch{}}clearDailyWip(t=this.tier){if(this.storage)try{const a=this.storage.getItem(ve);if(!a)return;const i=JSON.parse(a);delete i[this.dailyStartKey(t)],this.storage.setItem(ve,JSON.stringify(i))}catch{}}persistActiveProgress(){this.mode==="daily"?this.saveDailyWip(this.tier):this.saveFreeSession()}loadFreeSession(){if(!this.session)return null;try{const t=this.session.getItem(Xe);if(!t)return null;const a=JSON.parse(t);return(a.tier==="easy"||a.tier==="medium"||a.tier==="hard")&&typeof a.seed=="number"&&Array.isArray(a.path)?{tier:a.tier,seed:a.seed,path:a.path.filter(i=>Number.isInteger(i)),backtracks:a.backtracks??0,resets:a.resets??0,elapsedSec:a.elapsedSec??0,solved:!!a.solved}:null}catch{return null}}saveFreeSession(){if(!(!this.session||this.mode!=="free"))try{const t={tier:this.tier,seed:this.board.seed,path:this.path.slice(),backtracks:this.backtracks,resets:this.resets,elapsedSec:this.elapsedSec,solved:this.solved};this.session.setItem(Xe,JSON.stringify(t))}catch{}}restoreFreeSnapshot(t){t.path.length>0&&t.path[0]===this.board.waypoints[0].cell&&(this.path=t.path.slice()),this.backtracks=t.backtracks,this.resets=t.resets,this.elapsedSec=t.elapsedSec,this.accumulatedMs=t.elapsedSec*1e3,this.startedAtMs=t.path.length>1?this.now():0,this.solved=t.solved&&Ve(this.board,this.path).solved}buildActiveBoard(){const t=this.mode==="daily"?Re(this.dateKey):this.freeSeeds[this.tier];return je(t,this.tier)}loadBoardState(t=!1){this.board=this.buildActiveBoard(),this.wallSet=be(this.board.walls),this.wpByCell=this.buildWaypointMap(this.board),this.earlyFinishNotice=!1;const a=this.mode==="daily"?this.dailyStore.getCompletion(this.dateKey,this.tier):null;if(a&&(this.signedInUser||!this.authResolved)){this.lockedCompletion=a,this.solved=!0,this.dailyPendingStart=!1,this.backtracks=a.moves,this.resets=a.resets,this.elapsedSec=a.elapsedSec,this.path=Array.isArray(a.finalPath)&&a.finalPath.length===this.board.totalCells?a.finalPath.slice():this.board.solution.slice();return}if(this.lockedCompletion=null,this.path=[this.board.waypoints[0].cell],this.backtracks=0,this.resets=0,this.solved=!1,this.paused=!1,this.accumulatedMs=0,this.mode==="daily"){const i=this.readDailyStartMs(this.tier),l=!!(this.signedInUser||!this.authResolved&&this.readSignInHint());if(i!==null&&l){this.dailyPendingStart=!1;const p=this.readDailyWip(this.tier);p&&typeof p.accumulatedMs=="number"?(this.accumulatedMs=p.accumulatedMs,p.runningSinceMs&&p.runningSinceMs>0?(this.startedAtMs=p.runningSinceMs,this.paused=!1):(this.startedAtMs=0,this.paused=!0)):(this.accumulatedMs=0,this.startedAtMs=i),this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3)),p&&p.path.length>0&&p.path[0]===this.board.waypoints[0].cell&&(this.path=p.path.slice(),this.backtracks=p.backtracks,this.resets=p.resets)}else this.dailyPendingStart=!0,this.startedAtMs=0,this.elapsedSec=0}else{if(this.dailyPendingStart=!1,this.startedAtMs=0,this.elapsedSec=0,t){const i=this.loadFreeSession();i&&i.tier===this.tier&&i.seed===this.board.seed&&this.restoreFreeSnapshot(i)}this.saveFreeSession()}}isDailyGated(){return this.mode==="daily"&&!this.signedInUser}isBoardBlocked(){return this.isDailyGated()||this.mode==="daily"&&this.dailyPendingStart||this.paused}canPause(){return!this.solved&&!this.isDailyGated()&&!(this.mode==="daily"&&this.dailyPendingStart)&&!this.paused&&(this.startedAtMs>0||this.accumulatedMs>0)}hasInProgressAttempt(){return this.solved||this.isDailyGated()||this.mode==="daily"&&this.dailyPendingStart?!1:this.mode==="daily"?this.startedAtMs>0||this.accumulatedMs>0||this.path.length>1:this.path.length>1}pause(){return this.canPause()?(this.startedAtMs>0&&(this.accumulatedMs+=Math.max(0,this.now()-this.startedAtMs),this.startedAtMs=0),this.paused=!0,this.elapsedSec=Math.max(0,Math.floor(this.accumulatedMs/1e3)),this.persistActiveProgress(),!0):!1}resume(){return!this.paused||this.solved||this.isDailyGated()||this.mode==="daily"&&this.dailyPendingStart?!1:(this.paused=!1,this.startedAtMs=this.now(),this.persistActiveProgress(),!0)}getActiveElapsedMs(){return this.startedAtMs>0&&!this.paused&&!this.solved?this.accumulatedMs+Math.max(0,this.now()-this.startedAtMs):this.accumulatedMs}startDailyAttempt(){if(this.mode!=="daily"||!this.signedInUser||!this.dailyPendingStart||this.solved)return!1;const t=this.readDailyStartMs(this.tier),a=t??this.now();return t===null&&this.writeDailyStartMs(a,this.tier),this.dailyPendingStart=!1,this.paused=!1,this.accumulatedMs=0,this.startedAtMs=a,this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3)),this.saveActiveDailyTier(this.tier),this.saveDailyWip(this.tier),!0}setSignedInUser(t){const a=this.signedInUser?.uid??null,i=t?.uid??null;this.authResolved=!0,this.signedInUser=t,this.writeSignInHint(!!t),a!==i&&this.mode==="daily"&&this.loadBoardState(!1)}hydrateCloudCompletions(t){let a=!1;for(const i of["easy","medium","hard"]){const l=t[i];l&&(this.dailyStore.getCompletion(this.dateKey,i)||(this.dailyStore.saveCompletion(l),this.mode==="daily"&&this.tier===i&&(a=!0)))}a&&this.loadBoardState(!1)}setMode(t){return t===this.mode?!1:(this.mode==="daily"&&this.hasInProgressAttempt()&&!this.paused&&this.pause(),this.mode=t,this.loadBoardState(t==="free"),!0)}openDailyTier(t){this.mode="daily",t&&(this.tier=t),this.saveActiveDailyTier(this.tier),this.loadBoardState(!1)}setTier(t){return t===this.tier?!1:(this.mode==="daily"&&this.hasInProgressAttempt()&&!this.paused&&this.pause(),this.tier=t,this.mode==="daily"&&this.saveActiveDailyTier(t),this.loadBoardState(this.mode==="free"),!0)}newFreePuzzle(){this.mode="free",this.freeSeeds[this.tier]=(this.freeSeeds[this.tier]*1664525+1013904223>>>0)%899999+1e5,this.loadBoardState(!1)}clearPath(){return this.isBoardBlocked()||this.mode==="daily"&&this.lockedCompletion||this.path.length<=1&&!this.solved?!1:(this.solved?(this.resets=0,this.backtracks=0,this.startedAtMs=0,this.accumulatedMs=0,this.elapsedSec=0,this.solved=!1):this.resets+=1,this.path=[this.board.waypoints[0].cell],this.earlyFinishNotice=!1,this.persistActiveProgress(),!0)}undoStep(){return this.solved||this.isBoardBlocked()||this.path.length<=1?!1:(this.path.pop(),this.backtracks+=1,this.earlyFinishNotice=!1,this.persistActiveProgress(),!0)}tickElapsed(){return!this.solved&&!this.isBoardBlocked()&&(this.startedAtMs>0||this.accumulatedMs>0)&&(this.elapsedSec=Math.max(0,Math.floor(this.getActiveElapsedMs()/1e3))),this.elapsedSec}getNextExpectedWaypoint(){return nt(this.board,this.path)}getLegalNextCells(){return this.solved||this.isBoardBlocked()?[]:Ht(this.board,this.path)}getYesterdaySolution(){const t=Tt(this.dateKey),a=je(Re(t),this.tier);return{dateKey:t,board:a}}stepTo(t,a){const i={changed:!1,action:"noop",wonNow:!1,newlyEarned:[]};if(this.solved||this.isBoardBlocked()||t<0||t>=this.board.totalCells)return i;const l=this.path[this.path.length-1];if(t===l)return i;if(this.path.length>=2&&t===this.path[this.path.length-2])return this.path.pop(),this.backtracks+=1,this.earlyFinishNotice=!1,this.persistActiveProgress(),{changed:!0,action:"retract",wonNow:!1,newlyEarned:[]};const p=this.path.indexOf(t);if(p!==-1)return a?.allowTrim?(this.path=this.path.slice(0,p+1),this.backtracks+=1,this.earlyFinishNotice=!1,this.persistActiveProgress(),{changed:!0,action:"trim",wonNow:!1,newlyEarned:[]}):i;if(at(l,t,this.board.size))return this.tryAdvanceSingle(t);if(a?.allowCornerBridge){const u=this.board.size,h=Math.floor(l/u),e=l%u,y=Math.floor(t/u),w=t%u;if(Math.abs(h-y)===1&&Math.abs(e-w)===1){const S=h*u+w,m=y*u+e,$=_=>{if(this.path.includes(_)||this.wallSet.has(J(l,_))||this.wallSet.has(J(_,t)))return!1;const C=this.getNextExpectedWaypoint(),P=this.wpByCell.get(_);if(P!==void 0&&P!==C)return!1;const X=P===C?C+1:C,D=this.wpByCell.get(t);return!(D!==void 0&&D!==X)},x=$(S),F=$(m);if(x!==F){const _=x?S:m,C=this.tryAdvanceSingle(_);return C.changed&&!C.wonNow?this.tryAdvanceSingle(t):C}}}return i}tryAdvanceSingle(t){const a={changed:!1,action:"noop",wonNow:!1,newlyEarned:[]},i=this.path[this.path.length-1];if(this.wallSet.has(J(i,t)))return a;const l=this.board.waypoints[this.board.waypoints.length-1];if(i===l.cell)return a;const p=this.getNextExpectedWaypoint(),u=this.wpByCell.get(t);if(u!==void 0&&u!==p)return{changed:!1,action:"blocked_waypoint",wonNow:!1,newlyEarned:[]};this.mode==="free"&&this.startedAtMs===0&&(this.startedAtMs=this.now()),this.path.push(t);const h=u===l.num;return this.path.length===this.board.totalCells&&h&&Ve(this.board,this.path).solved?(this.earlyFinishNotice=!1,this.finalizeWin(u)):h&&this.path.length<this.board.totalCells?(this.earlyFinishNotice=!0,this.persistActiveProgress(),{changed:!0,action:"early_finish",hitWaypoint:u,wonNow:!1,newlyEarned:[]}):(this.earlyFinishNotice=!1,this.persistActiveProgress(),{changed:!0,action:"advance",hitWaypoint:u,wonNow:!1,newlyEarned:[]})}finalizeWin(t){const a=this.accumulatedMs+(this.startedAtMs>0?Math.max(0,this.now()-this.startedAtMs):0);this.accumulatedMs=a,this.elapsedSec=a>0?Math.max(1,Math.floor(a/1e3)):1,this.solved=!0;const i=Math.max(1,this.elapsedSec),l=Je({elapsedSec:i,backtracks:this.backtracks,resets:this.resets,tier:this.tier});let p=[];if(this.mode==="daily"&&this.signedInUser&&!this.lockedCompletion){const u={dateKey:this.dateKey,tier:this.tier,moves:this.backtracks,optimal:0,elapsedSec:i,resets:this.resets,score:l.total,completedAt:new Date(this.now()).toISOString(),finalPath:this.path.slice()};this.dailyStore.saveCompletion(u),this.clearDailyWip(this.tier),this.lockedCompletion=u;const h=this.getSweepCount()===3;p=this.studioStore.recordDailyCompletion({gameId:"yapp",dateKey:this.dateKey,tier:this.tier,moves:this.backtracks,optimal:0,elapsedSec:i,resets:this.resets,undos:this.backtracks,isTripleSweep:h}).newlyEarned}return this.saveFreeSession(),{changed:!0,action:"advance",hitWaypoint:t,wonNow:!0,flawless:l.flawless,newlyEarned:p}}getScorePreview(){const t=this.lockedCompletion?.elapsedSec??Math.max(1,this.elapsedSec),a=this.lockedCompletion?.moves??this.backtracks,i=this.lockedCompletion?.resets??this.resets;return Je({elapsedSec:t,backtracks:a,resets:i,tier:this.tier})}getStudioState(){return this.studioStore.getState()}getDayCompletions(){return this.dailyStore.getDayCompletions(this.dateKey)}getSweepCount(){const t=this.dailyStore.getDayCompletions(this.dateKey);return(t.easy?1:0)+(t.medium?1:0)+(t.hard?1:0)}getNextUnfinishedDailyTier(){const t=this.getDayCompletions();for(const a of["easy","medium","hard"])if(!t[a])return a;return null}getSpec(){return V[this.tier]}}const Jt='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>';function Be(s,t){const a=Math.floor(s/t);return{x:s%t*100+50,y:a*100+50}}function Xt(s,t){return s.length===0?"":s.map((a,i)=>{const{x:l,y:p}=Be(a,t);return`${i===0?"M":"L"} ${l} ${p}`}).join(" ")}function Ae(s){const{board:t,path:a,solved:i,nextExpectedWp:l,hintCell:p,blockedCell:u,interactive:h,gradId:e}=s,y=t.size,w=y*100,S=7,m=100-S*2,$=y>=7?14:16,x=new Set(a),F=a[a.length-1]??-1,_=new Map;for(const b of t.waypoints)_.set(b.cell,b.num);const C=t.waypoints.length,P=y>=7?38:y===6?42:46,X=P+14,D=Math.max(8,Math.round(P*.24)),ee=y>=7?26:28,g=y>=7?26:28,k=y>=7?12:13,A=[];for(let b=0;b<t.totalCells;b++){const q=Math.floor(b/y),W=b%y,U=["yapp-cell-rect",x.has(b)?"visited":"",b===F&&!i?"head":"",p===b?"hint-target":"",u===b?"blocked-flash":""].filter(Boolean).join(" ");A.push(`<rect class="${U}" x="${W*100+S}" y="${q*100+S}" width="${m}" height="${m}" rx="${$}" ${h?`data-cell="${b}"`:""} />`)}const B=Xt(a,y),I=a.length>=2?`
        <path class="yapp-ribbon-glow" d="${B}" stroke-width="${X}" />
        <path class="yapp-ribbon-core ${i?"is-solved":""}" d="${B}" stroke="url(#${e})" stroke-width="${P}" />
        <path class="yapp-ribbon-sheen" d="${B}" stroke-width="${D}" />
      `:"";let Y="";if(!i&&F>=0){const b=Be(F,y);Y=`<circle class="yapp-head-halo" cx="${b.x}" cy="${b.y}" r="${ee+9}" />`}const T=t.walls.map(([b,q])=>{const W=Math.floor(b/y),U=b%y;if(q-b===1){const z=(U+1)*100,K=W*100+8,ie=(W+1)*100-8;return`
          <line class="yapp-wall-shadow" x1="${z}" y1="${K}" x2="${z}" y2="${ie}" stroke-width="${k+6}" />
          <line class="yapp-wall-bar" x1="${z}" y1="${K}" x2="${z}" y2="${ie}" stroke-width="${k}" />
        `}const H=(W+1)*100,se=U*100+8,ae=(U+1)*100-8;return`
        <line class="yapp-wall-shadow" x1="${se}" y1="${H}" x2="${ae}" y2="${H}" stroke-width="${k+6}" />
        <line class="yapp-wall-bar" x1="${se}" y1="${H}" x2="${ae}" y2="${H}" stroke-width="${k}" />
      `}).join(""),R=t.waypoints.map(b=>{const{x:q,y:W}=Be(b.cell,y),U=x.has(b.cell),H=!i&&b.num===l,se=b.num===C;return`
        <g>
          <circle class="${["yapp-wp-circle",i?"solved-node":U?"visited":H?"next-target":"",se&&!i?"final-goal":""].filter(Boolean).join(" ")}" cx="${q}" cy="${W}" r="${ee}" />
          <text class="${`yapp-wp-text ${i?"solved-node":""}`}" x="${q}" y="${W}" font-size="${g}">${b.num}</text>
        </g>
      `}).join(""),G=h?Array.from({length:t.totalCells},(b,q)=>{const W=Math.floor(q/y);return`<rect x="${q%y*100}" y="${W*100}" width="100" height="100" fill="transparent" data-hit-cell="${q}" />`}).join(""):"";return`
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
      <g class="yapp-layer-head">${Y}</g>
      <g class="yapp-layer-walls">${T}</g>
      <g class="yapp-layer-nodes">${R}</g>
      ${G?`<g class="yapp-layer-hits">${G}</g>`:""}
    </svg>
  `}function Qt(s){const t=new URLSearchParams(window.location.search),a=t.get("seed"),i=t.get("tier"),l=i==="easy"||i==="medium"||i==="hard"?i:"easy",p=a?Number(a):null,u=tt(),h=st(u),e=new Vt({dateKey:u,initialTier:l,urlSeed:p&&Number.isFinite(p)&&p>0?p:null});let y=!1,w=!1,S=null,m=null,$=[],x=!1,F=!0,_=0,C=null,P=!1,X=!1,D=!1,ee="",g="robohash",k={},A=!1,B=null,I=!1,Y="yapp",T=!1,R=0,G=!1,b=null;function q(r,c,n){if(!e.hasInProgressAttempt()){n();return}const d=e.paused;d||e.pause(),b={isDaily:e.mode==="daily",currentTierLabel:V[e.tier].label,destLabel:r,actionLabel:c,wasPaused:d,onConfirm:n},o()}function W(){if(!b)return;const r=!b.wasPaused;b=null,r&&e.resume(),o()}let U=[],H=null,se=!1,ae=null,z=null,K=!1,ie=0,me=null,Se=null,we=null,ke=null,he=!1,O=1,le=null,Q=!1,te=-1,De=!1,Te=!1,Ie=null,oe=0;function rt(){return`${e.mode}:${e.tier}:${e.board.seed}`}function Me(){const r=rt();Ie!==r&&(Ie=r,M("game_started",{game_id:"yapp",mode:e.mode,tier:e.tier,date_key:u,seed:e.board.seed}))}function de(){le!==null&&(window.clearInterval(le),le=null)}function L(r=!1){const c=z!==null||K;ie++,z=null,K=!1,c&&(r?o():(s.querySelectorAll(".hint-target").forEach(n=>n.classList.remove("hint-target")),s.querySelector("#btnHint")?.classList.remove("is-hinting")))}async function Le(){if(e.solved||e.isBoardBlocked())return;if(K){L(!0);return}const r=e.getLegalNextCells();if(r.length===0){N.play("undo"),me="Dead end from here — drag back or tap an earlier square to re-route.",Se!==null&&window.clearTimeout(Se),Se=window.setTimeout(()=>{me=null,Se=null,o()},2800),o();return}const c=++ie;K=!0,me=null,oe+=1,M("hint_used",{game_id:"yapp",mode:e.mode,tier:e.tier,move_count:Math.max(0,e.path.length-1)}),N.play("select");for(let n=0;n<r.length;n++)if(c!==ie||(z=r[n],o(),await new Promise(d=>window.setTimeout(d,950)),c!==ie))return;c===ie&&(z=null,K=!1,o())}function lt(r){r.length!==0&&(U=[...U,...r],H!==null&&window.clearTimeout(H),H=window.setTimeout(()=>{U=[],H=null,o()},4600))}function Ne(){e.startDailyAttempt()&&(oe=0,Me(),N.play("select"),se=!0,ae!==null&&window.clearTimeout(ae),ae=window.setTimeout(()=>{se=!1,ae=null,document.getElementById("yappClock")?.classList.remove("timer-flash")},1150),o())}async function ot(){if(!m)return;ee=m.name,g=Kt(m.photoUrl),B=null,A=!1,D=!0,o();const r=await Promise.all(Ke.map(async c=>[c,await Oe(m.uid,c)]));k=Object.fromEntries(r),o()}async function ue(r=!1){const c=++_;F=!0,o();const n=await Ut({gameId:"yapp",dateKey:u,tier:e.tier,currentUid:e.signedInUser?.uid??null,forceServer:r});c===_&&($=n.entries,x=n.live,F=!1,o())}It(async(r,c)=>{if(y=c,m=r,Yt(r?.uid??null,{provider:r?.provider}),e.setSignedInUser(r?{uid:r.uid,email:r.email,name:r.name,photoUrl:r.photoUrl,nameIsGenerated:r.nameIsGenerated,photoIsGenerated:r.photoIsGenerated,provider:r.provider}:null),r){const n=await Gt(r.uid,"yapp",u);e.hydrateCloudCompletions(n),!t.get("seed")&&e.mode==="free"&&e.path.length<=1&&e.setMode("daily")}else D=!1;!De&&c&&(De=!0,M("game_viewed",{game_id:"yapp",mode:e.mode,tier:e.tier,signed_in:!!r})),await ue()});function dt(r,c){Q=!1,te=-1,P=!0,N.play(r?"perfect":"win"),lt(c);const n=e.getScorePreview(),d=e.lockedCompletion?.elapsedSec??e.elapsedSec,v=e.lockedCompletion?.moves??e.backtracks;M("game_completed",{game_id:"yapp",mode:e.mode,tier:e.tier,date_key:u,moves:v,par:0,elapsed_sec:d,undos:v,resets:e.lockedCompletion?.resets??e.resets,hints_used:oe,score:n.total,is_optimal:r,is_triple_sweep:e.mode==="daily"&&e.getSweepCount()===3,is_deal_of_the_day:e.mode==="daily"});for(const f of c)M("achievement_unlocked",{game_id:"yapp",achievement_id:f.id,scope:f.scope,studio_streak:e.getStudioState().currentStreak});if(e.mode==="daily"&&e.signedInUser?.uid){const f=e.tier;C="Posting verified score...",o(),Wt({gameId:"yapp",dateKey:u,tier:f,movesLog:e.path.slice(),elapsedSec:e.lockedCompletion?.elapsedSec??e.elapsedSec,undos:e.backtracks,resets:e.resets}).then(async E=>{M("score_submitted",{game_id:"yapp",tier:f,rank:E.rank??0,score:E.score??n.total,already_locked:!!E.alreadyLocked,ok:E.ok}),C=E.ok?E.alreadyLocked?"Official Daily already recorded.":`Posted to Daily Board${E.rank?` · Rank #${E.rank}`:""}`:`Saved locally (${E.error??"offline"})`,await ue(!0)})}}function ce(r,c){L(!1);const n=e.stepTo(r,c);if(!n.changed){n.action==="blocked_waypoint"&&(N.play("undo"),we=r,ke!==null&&window.clearTimeout(ke),ke=window.setTimeout(()=>{we=null,ke=null,Ce()},380),Ce());return}if(n.wonNow){Me(),dt(!!n.flawless,n.newlyEarned),o();return}n.action==="advance"&&Me(),n.action==="retract"||n.action==="trim"?N.play("retract"):n.hitWaypoint!==void 0?N.playWaypoint(n.hitWaypoint):N.play("step"),Q?Ce():o()}function Ce(){const r=s.querySelector("#yappBoardWrap");if(!r){o();return}const c=r.querySelector(".yapp-svg");if(c){const re=Ae({board:e.board,path:e.path,solved:e.solved,nextExpectedWp:e.getNextExpectedWaypoint(),hintCell:z,blockedCell:we,interactive:!e.solved&&!e.isBoardBlocked(),gradId:"yappRibbonGrad"}),pe=document.createElement("template");pe.innerHTML=re.trim();const $e=pe.content.firstElementChild;$e&&c.replaceWith($e)}const n=s.querySelector("#yappCellsVal");n&&(n.textContent=`${e.path.length}/${e.board.totalCells}`);const d=s.querySelector("#yappTrimsVal");d&&(d.textContent=String(e.backtracks));const v=s.querySelector("#yappProgressFill");if(v){const re=Math.round(e.path.length/e.board.totalCells*100);v.style.width=`${re}%`}const f=s.querySelector("#yappNoticeSlot");if(f){const re=e.board.totalCells-e.path.length,pe=e.earlyFinishNotice?`Fill all ${re} remaining ${re===1?"square":"squares"} before finishing on #${e.board.waypoints.length} — drag back to re-route.`:me??"";f.innerHTML=pe?`<div class="yapp-notice-pill">${pe}</div>`:""}const E=s.querySelector("#btnUndo");E&&(E.disabled=e.solved||e.isBoardBlocked()||e.path.length<=1);const ne=s.querySelector("#btnClear");ne&&(ne.disabled=e.isBoardBlocked()||e.solved&&e.mode==="daily"||e.path.length<=1&&!e.solved)}function qe(r,c){const n=s.querySelector("#yappBoardWrap .yapp-svg");if(!n)return null;const d=n.getBoundingClientRect();if(d.width<=0||d.height<=0)return null;const v=(r-d.left)/d.width,f=(c-d.top)/d.height;if(v<0||v>=1||f<0||f>=1)return null;const E=Math.floor(v*e.board.size),ne=Math.floor(f*e.board.size);return E<0||E>=e.board.size||ne<0||ne>=e.board.size?null:ne*e.board.size+E}function ct(){if(!I)return"";const r=e.getStudioState(),c=Y==="yapp"?Dt("yapp"):Ye;return`
      <div class="yapp-modal-backdrop" id="cabinetBackdrop" role="dialog" aria-modal="true" aria-label="Three Ten Labs Achievements">
        <div class="yapp-modal-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <span class="tag">Three Ten Trophy Cabinet</span>
              <h2 style="margin:4px 0 0;font-size:1.25rem;">${c.filter(d=>!!r.earnedIds[d.id]).length}/${c.length} Earned · ${r.currentStreak}-day Studio Streak</h2>
            </div>
            <button type="button" class="yp-pill" id="btnCloseCabinet" aria-label="Close achievements">✕</button>
          </div>
          <div class="yp-mode-tabs" style="margin-top:14px;">
            <button type="button" class="yp-mode-tab ${Y==="yapp"?"active":""}" id="cabTabYapp">Y.A.P.P. & Studio</button>
            <button type="button" class="yp-mode-tab ${Y==="all"?"active":""}" id="cabTabAll">All Three Ten (${Ye.length})</button>
          </div>
          <div class="yapp-cab-grid">
            ${c.map(d=>{const v=!!r.earnedIds[d.id];return`
                  <div class="yapp-cab-item ${v?"earned":""}">
                    ${Ue(d,v,54)}
                    <div class="yapp-cab-name">${j(d.name)}</div>
                    <div class="yapp-cab-desc">${j(v?d.flavor:d.criteria)}</div>
                  </div>
                `}).join("")}
          </div>
        </div>
      </div>
    `}function pt(){return!D||!m?"":`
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
          <input id="yappHandleInput" type="text" maxlength="25" value="${j(ee)}" style="width:100%;padding:10px 12px;border-radius:10px;border:1px solid var(--line-strong);font-size:0.95rem;margin-bottom:4px;" />
          <div style="font-size:0.78rem;color:var(--muted);margin-bottom:14px;">Shared across Y.A.S.S., Y.A.R.P., Y.A.D.S., and Y.A.P.P. leaderboards.</div>

          <div style="font-size:0.82rem;font-weight:700;margin-bottom:8px;">Avatar Style</div>
          <div style="display:grid;grid-template-columns:repeat(4,1fr);gap:8px;margin-bottom:14px;">
            ${Ke.map(r=>{const c=k[r]??m.photoUrl,n=g===r;return`
                <button type="button" data-avatar-style="${r}" style="padding:8px 6px;border-radius:12px;border:2px solid ${n?"#101b33":"var(--line)"};background:${n?"#fef9c3":"var(--paper-2)"};cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:4px;">
                  <img src="${j(c)}" alt="${r}" width="44" height="44" style="border-radius:50%;" />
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
    `}function ht(){return U.length===0?"":`
      <div class="yapp-toast-stack" aria-live="polite">
        ${U.map(r=>`
              <div class="yapp-toast">
                ${Ue(r,!0,40)}
                <div>
                  <div style="font-size:0.68rem;font-family:var(--font-mono);color:#fde047;text-transform:uppercase;letter-spacing:0.1em;font-weight:800;">Achievement Unlocked</div>
                  <div style="font-weight:800;font-size:0.9rem;">${j(r.name)}</div>
                </div>
              </div>
            `).join("")}
      </div>
    `}function ut(){const r=e.isDailyGated(),c=e.mode==="daily"&&!r&&y&&e.dailyPendingStart&&!e.solved,n=e.getSpec();if(r&&y)return Te||(Te=!0,M("dotd_cta_shown",{game_id:"yapp",tier:e.tier})),`
        <div class="yapp-board-overlay">
          <div class="yapp-overlay-card">
            <div class="yapp-overlay-kicker">Daily #${h}</div>
            <h3>Sign in for the Daily</h3>
            <p>One ranked solve per tier. Shares your handle across Yet Another Games.</p>
            ${S?`<div style="color:#fca5a5;font-size:0.8rem;margin-bottom:10px;">${j(S)}</div>`:""}
            <div class="yapp-overlay-actions" style="flex-direction:column;">
              <button type="button" class="yp-btn yp-btn-dark" id="btnSignInApple" ${w?"disabled":""}>Sign in with Apple</button>
              <button type="button" class="yp-btn yp-btn-light" id="btnSignInGoogle" ${w?"disabled":""}>Sign in with Google</button>
              <button type="button" class="yp-btn" id="btnSwitchFreeGate">Play Free Play</button>
            </div>
          </div>
        </div>
      `;if(c)return`
        <div class="yapp-board-overlay">
          <div class="yapp-overlay-card">
            <div class="yapp-overlay-kicker">Daily #${h} · ${n.label}</div>
            <h3>${n.shortLabel} Grid</h3>
            <p>${n.waypoints} waypoints · ${n.walls} walls</p>
            <div class="yapp-overlay-actions">
              <button type="button" class="yp-btn yp-btn-amber" id="btnStartDaily" style="width:100%;padding:12px 18px;font-size:0.95rem;">Start ${n.label} Daily</button>
            </div>
          </div>
        </div>
      `;if(e.paused&&!e.solved&&!b)return`
        <div class="ttl-pause-overlay">
          <div class="ttl-pause-box">
            <span class="tag"><span class="status-dot" aria-hidden="true"></span>${e.mode==="daily"?`Daily #${h} · ${n.label}`:`Free Play · ${n.label}`}</span>
            <h2>Paused</h2>
            <p><strong>${fe(e.elapsedSec)}</strong></p>
            <button type="button" class="ttl-pause-resume-btn" id="btnResumeGame">${_t} Resume</button>
          </div>
        </div>
      `;if(e.solved&&P){const d=e.getScorePreview(),v=e.lockedCompletion?.elapsedSec??e.elapsedSec,f=e.lockedCompletion?.moves??e.backtracks,E=e.mode==="daily"?e.getNextUnfinishedDailyTier():null;return`
        <div class="yapp-board-overlay">
          <div class="yapp-overlay-card">
            <div class="yapp-overlay-kicker">${d.flawless?"★ FLAWLESS SINGLE STROKE!":"CIRCUIT COMPLETE!"}</div>
            <div class="yapp-overlay-score">${d.total.toLocaleString()} pts</div>
            <div class="yapp-overlay-meta">
              Time ${fe(v)} · ${f===0?"0 Trims":`${f} ${f===1?"Trim":"Trims"}`}
            </div>
            ${C?`<div class="yapp-overlay-status">${j(C)}</div>`:""}
            <div class="yapp-overlay-actions">
              ${e.mode==="daily"&&E?`<button type="button" class="yp-btn yp-btn-amber" id="btnNextDaily">Play ${V[E].label} →</button>`:e.mode==="free"?'<button type="button" class="yp-btn yp-btn-amber" id="btnNewFreeWin">Next Board →</button>':""}
              <button type="button" class="yp-btn" id="btnCopyShare">${X?"Copied!":"Copy Result"}</button>
              <button type="button" class="yp-btn" id="btnDismissVictory">View Board</button>
            </div>
          </div>
        </div>
      `}return""}function yt(){if(e.mode!=="daily")return"";const r=e.getYesterdaySolution(),c=V[e.tier],n=r.board.solution.slice(0,Math.max(1,Math.min(O,r.board.totalCells)));return`
      <div class="yp-card">
        <div class="yp-card-head" style="margin-bottom:${he?"8px":"0"};">
          <div>
            <h2>Yesterday’s Solution</h2>
            <div style="font-size:0.76rem;color:var(--muted);">${r.dateKey} · ${c.label} ${c.shortLabel}</div>
          </div>
          <button type="button" class="yp-pill" id="btnToggleYest">${he?"Hide":"Replay"}</button>
        </div>
        ${he?`
              <div class="yp-yest-box">
                <div class="yp-yest-svg-wrap">
                  ${Ae({board:r.board,path:n,solved:n.length===r.board.totalCells,nextExpectedWp:r.board.waypoints.length+1,hintCell:null,blockedCell:null,interactive:!1,gradId:"yappYestGrad"})}
                </div>
                <div class="yp-yest-controls">
                  <button type="button" class="yp-stage-btn" id="btnYestPlay">${le!==null?"⏸ Pause":"▶ Play"}</button>
                  <span style="font-family:var(--font-mono);font-size:0.75rem;color:#cbd5e1;">${n.length}/${r.board.totalCells}</span>
                  <button type="button" class="yp-stage-btn" id="btnYestFull">Full</button>
                </div>
              </div>
            `:""}
      </div>
    `}function ft(){if(e.mode==="free")return`
        <div class="yp-card yp-free-hook">
          <div style="font-family:var(--font-mono);font-size:0.68rem;letter-spacing:0.12em;text-transform:uppercase;color:#fbbf24;font-weight:800;">Free Play</div>
          <h2 style="margin:4px 0 0;font-size:1.05rem;color:#fff;">Daily #${h}</h2>
          <p>Unranked practice. Switch to the Daily to post on today’s global board.</p>
          <button type="button" class="yp-btn yp-btn-amber" id="btnHookToDaily" style="width:100%;">Play Daily #${h} →</button>
        </div>
      `;const r=e.getSpec();return`
      <div class="yp-card">
        <div class="yp-card-head">
          <div>
            <h2>Daily Standings</h2>
            <div style="font-size:0.76rem;color:var(--muted);">Daily #${h} · ${r.label} ${r.shortLabel}</div>
          </div>
          <span class="tag">${Bt(x,Nt())}</span>
        </div>
        ${F?'<div style="font-size:0.84rem;color:var(--muted);padding:12px 0;text-align:center;">Loading standings...</div>':$.length===0?`<div style="font-size:0.84rem;color:var(--muted);padding:12px 0;text-align:center;">No verified clears on ${r.label} yet today — claim Rank #1!</div>`:`
                <div class="yp-lb-list">
                  ${$.slice(0,12).map(c=>`
                        <div class="yp-lb-row ${c.isCurrentUser?"is-me":""}">
                          <div class="yp-lb-rank">#${c.rank}</div>
                          <img class="yp-lb-avatar" src="${j(c.avatar||"/img/yapp/icon.svg")}" alt="" width="28" height="28" />
                          <div style="min-width:0;">
                            <div class="yp-lb-name">${j(c.displayName)}${c.isCreator?'<span class="yp-creator-tag">LAB</span>':""}</div>
                            <div class="yp-lb-detail">${j(c.detail)}</div>
                          </div>
                          <div class="yp-lb-score">${c.score.toLocaleString()}</div>
                        </div>
                      `).join("")}
                </div>
              `}
      </div>
    `}function o(){kt({user:m?{name:m.name,photoUrl:m.photoUrl,nameIsGenerated:m.nameIsGenerated}:null,onOpenProfile:ot,onSignIn:()=>{S=null,e.openDailyTier(),o()},onSignOut:async()=>{await Lt(),C=null,P=!1,o()}});const r=e.getSpec(),c=e.getDayCompletions(),n=e.getSweepCount(),d=e.getStudioState(),v=!!(e.signedInUser||!y),f=e.isBoardBlocked(),E=e.isDailyGated(),ne=e.mode==="daily"&&!E&&y&&e.dailyPendingStart&&!e.solved,re=e.lockedCompletion?.elapsedSec??e.elapsedSec,pe=e.lockedCompletion?.moves??e.backtracks,$e=Math.round(e.path.length/e.board.totalCells*100),Fe=e.board.totalCells-e.path.length,We=e.earlyFinishNotice?`Fill all ${Fe} remaining ${Fe===1?"square":"squares"} before finishing on #${e.board.waypoints.length} — drag back to re-route.`:me??"";s.innerHTML=`
      <header class="yapp-header">
        <div class="yapp-brand">
          <div class="ttl-switcher-wrap">
            <button type="button" class="ttl-switcher-trigger" id="btnGameSwitcher" aria-haspopup="menu" aria-expanded="${G?"true":"false"}" title="Switch Three Ten Labs game">
              <img class="yapp-brand-icon" src="/img/yapp/icon.svg" alt="Y.A.P.P." width="52" height="52" />
              <div>
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>04 / Daily Path Puzzle</span>
                <h1 class="ttl-switcher-title">Y.A.P.P. ${$t}</h1>
              </div>
            </button>
            ${Ct("yapp",G)}
          </div>
          <p>Yet Another Path Puzzle · Draw one unbroken line from 1 to ${r.waypoints} without crossing walls, visiting every square.</p>
        </div>

        <div class="yapp-header-actions">
          <button type="button" class="yp-pill" id="btnOpenTutorial" title="Animated How to Play guide">${Pt()}</button>
          <button type="button" class="yp-pill" id="btnOpenCabinet" title="Three Ten Achievements">🏆 <span>${Object.keys(d.earnedIds).length}</span></button>
          <button type="button" class="yp-pill" id="btnMute" aria-label="${N.isMuted()?"Unmute sound":"Mute sound"}" title="${N.isMuted()?"Unmute sound":"Mute sound"}">
            ${xt(N.isMuted())}
          </button>
        </div>
      </header>

      <!-- Mobile Above-the-Board Mode & Difficulty Switcher (shown <= 960px) -->
      <div class="ttl-mobile-switcher" aria-label="Puzzle mode and difficulty">
        <div class="ttl-ms-top">
          <div class="ttl-ms-modes">
            <button type="button" class="ttl-ms-mode ${e.mode==="daily"?"active":""}" data-mode="daily">${e.signedInUser?"":"🔒 "}Daily #${h}</button>
            <button type="button" class="ttl-ms-mode ${e.mode==="free"?"active":""}" data-mode="free">Free Play</button>
          </div>
          <span class="ttl-ms-meta">${e.mode==="daily"?`Sweep ${n}/3`:`Seed ${e.board.seed}`}</span>
        </div>
        <div class="ttl-ms-tiers">
          ${["easy","medium","hard"].map(Z=>{const ge=e.mode==="daily"&&v?c[Z]:null;return`
                <button type="button" class="ttl-ms-tier ${e.tier===Z?"active":""} ${ge?"done":""}" data-tier="${Z}">
                  <span>${V[Z].label}</span>
                  ${ge?"<span>✓</span>":`<span style="opacity:0.7;">${V[Z].shortLabel}</span>`}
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
                  <span class="yapp-metric-val ${se?"timer-flash":""}" id="yappClock">${fe(re)}</span>
                  ${e.canPause()?`<button type="button" class="ttl-pause-mini-btn" id="btnPauseGame" aria-label="Pause timer" title="Pause game">${Mt}</button>`:""}
                </span>
              </div>
            </div>
            <div class="yapp-stage-actions">
              <button type="button" class="yp-stage-btn ${K?"is-hinting":""}" id="btnHint" ${e.solved||f?"disabled":""} title="${K?"Stop hint (Key H)":"Highlight legal next squares (Key H)"}">${Jt} ${K?"Stop":"Hint"}</button>
              <button type="button" class="yp-stage-btn" id="btnUndo" ${e.solved||f||e.path.length<=1?"disabled":""}>↶ Step</button>
              <button type="button" class="yp-stage-btn" id="btnClear" ${f||e.solved&&e.mode==="daily"||e.path.length<=1&&!e.solved?"disabled":""}>↺ Clear</button>
            </div>
          </div>

          <div id="yappNoticeSlot">${We?`<div class="yapp-notice-pill">${We}</div>`:""}</div>

          <div class="yapp-board-wrap ${ne||E&&y||e.paused?"is-masked":""}" id="yappBoardWrap">
            ${Ae({board:e.board,path:e.path,solved:e.solved,nextExpectedWp:e.getNextExpectedWaypoint(),hintCell:z,blockedCell:we,interactive:!e.solved&&!f,gradId:"yappRibbonGrad"})}
            ${ut()}
          </div>

          <div class="yapp-progress-bar" aria-hidden="true">
            <div class="yapp-progress-fill" id="yappProgressFill" style="width:${$e}%;"></div>
          </div>

          <div class="yapp-board-foot">
            <span>Drag across squares · Tap earlier square to trim · Arrow keys / WASD</span>
            ${e.solved&&!P?'<button type="button" class="yp-stage-btn" id="btnShowResult">Show Score Summary</button>':e.mode==="free"?'<button type="button" class="yp-stage-btn" id="btnNewFreeFoot">New Free Board →</button>':`<span>Next Daily in <strong id="yappCountdown" style="color:#fde68a;font-family:var(--font-mono);">${Ge(ze())}</strong></span>`}
          </div>
        </section>

        <aside class="yapp-side">
          <div class="yp-card yp-card-mode-desktop">
            <div class="yp-mode-tabs">
              <button type="button" class="yp-mode-tab ${e.mode==="daily"?"active":""}" data-mode="daily">${e.signedInUser?"":"🔒 "}Daily #${h}</button>
              <button type="button" class="yp-mode-tab ${e.mode==="free"?"active":""}" data-mode="free">Free Play</button>
            </div>

            <div class="yp-tier-grid">
              ${["easy","medium","hard"].map(Z=>{const ge=V[Z],Pe=e.mode==="daily"&&v?c[Z]:null;return`
                    <button type="button" class="yp-tier-btn ${e.tier===Z?"active":""} ${Pe?"done":""}" data-tier="${Z}">
                      <span class="yp-tier-name">${ge.label}</span>
                      <span class="yp-tier-sub">${Pe?`✓ ${fe(Pe.elapsedSec)}`:ge.shortLabel}</span>
                    </button>
                  `}).join("")}
            </div>

            <div class="yp-meta-row">
              ${e.mode==="daily"?`<span>Daily Sweep <strong>${n}/3</strong></span><span>Streak <strong>${d.currentStreak}d</strong></span>`:`<span>Seed <strong>#${e.board.seed}</strong></span><button type="button" class="yp-pill" id="btnNewFreeSide" style="padding:4px 10px;font-size:0.76rem;">New Board</button>`}
            </div>
          </div>

          ${ft()}
          ${yt()}
        </aside>
      </div>

      ${ct()}
      ${pt()}
      ${Et({gameId:"yapp",open:T,step:R})}
      ${At(b)}
      ${ht()}
    `,mt()}function mt(){const r=s.querySelector("#yappBoardWrap");r&&(r.addEventListener("contextmenu",n=>{n.preventDefault(),Q=!1,te=-1}),r.addEventListener("pointerdown",n=>{if(n.button!==0||e.solved||e.isBoardBlocked())return;const d=qe(n.clientX,n.clientY);if(d===null)return;n.preventDefault(),L(!1);const v=e.path[e.path.length-1],f=e.path.indexOf(d);d===v?(Q=!0,te=n.pointerId):f!==-1?(Q=!0,te=n.pointerId,ce(d,{allowTrim:!0})):(Q=!0,te=n.pointerId,ce(d,{allowTrim:!1,allowCornerBridge:!0}))})),s.querySelector("#btnPauseGame")?.addEventListener("click",()=>{ye(),L(!1),e.pause()&&o()}),s.querySelector("#btnResumeGame")?.addEventListener("click",()=>{e.resume()&&o()}),s.querySelector("#btnHint")?.addEventListener("click",Le),s.querySelector("#btnUndo")?.addEventListener("click",()=>{L(!1),e.undoStep()&&(N.play("retract"),o())}),s.querySelector("#btnClear")?.addEventListener("click",()=>{L(!1);const n=Math.max(0,e.path.length-1),d=e.elapsedSec;e.clearPath()&&(M("game_restarted",{game_id:"yapp",mode:e.mode,tier:e.tier,moves_before_reset:n,elapsed_sec:d}),N.play("undo"),o())}),s.querySelector("#btnStartDaily")?.addEventListener("click",Ne),s.querySelector("#btnShowResult")?.addEventListener("click",()=>{P=!0,o()}),s.querySelector("#btnDismissVictory")?.addEventListener("click",()=>{P=!1,o()}),s.querySelector("#btnNextDaily")?.addEventListener("click",()=>{const n=e.getNextUnfinishedDailyTier();n&&(L(!1),C=null,P=!1,e.setTier(n),o(),ue(!0))});const c=()=>{q("a new board","New Free Board",()=>{const d=e.solved,v=Math.max(0,e.path.length-1);L(!1),C=null,P=!1,oe=0,e.newFreePuzzle(),M("game_new_free_deal",{game_id:"yapp",tier:e.tier,prev_solved:d,prev_moves:v}),window.history.replaceState({},"","/yapp/"),o()})};s.querySelector("#btnNewFreeWin")?.addEventListener("click",c),s.querySelector("#btnNewFreeFoot")?.addEventListener("click",c),s.querySelector("#btnNewFreeSide")?.addEventListener("click",c),s.querySelector("#btnCopyShare")?.addEventListener("click",async()=>{const n=e.getScorePreview(),d=e.lockedCompletion?.elapsedSec??e.elapsedSec,v=e.lockedCompletion?.moves??e.backtracks,f=jt({puzzleNumber:h,tier:e.tier,mode:e.mode,seed:e.board.seed,elapsedText:fe(d),backtracks:v,resets:e.lockedCompletion?.resets??e.resets,score:n.total});try{await navigator.clipboard.writeText(f),M("share_game",{game_id:"yapp",mode:e.mode,tier:e.tier,score:n.total}),X=!0,o(),window.setTimeout(()=>{X=!1,o()},1800)}catch{}}),s.querySelector("#btnConfirmKeepPlaying")?.addEventListener("click",W),s.querySelector("#switchConfirmBackdrop")?.addEventListener("click",n=>{n.target.id==="switchConfirmBackdrop"&&W()}),s.querySelector("#btnConfirmProceed")?.addEventListener("click",()=>{const n=b?.onConfirm;b=null,n?.()}),s.querySelectorAll("[data-mode]").forEach(n=>{n.addEventListener("click",()=>{L(!1),de();const d=e.mode,v=n.dataset.mode;if(v===d)return;const f=v==="daily"?`Daily #${h}`:"Free Play";q(f,`Switch to ${f}`,()=>{v==="daily"?e.setMode("daily")&&(oe=0,M("mode_changed",{game_id:"yapp",from_mode:d,to_mode:"daily",tier:e.tier}),C=null,P=!1,window.history.replaceState({},"","/yapp/"),o(),ue(!0)):e.setMode("free")&&(oe=0,M("mode_changed",{game_id:"yapp",from_mode:d,to_mode:"free",tier:e.tier}),P=!1,o())})})}),s.querySelectorAll("[data-tier]").forEach(n=>{n.addEventListener("click",()=>{L(!1),de(),O=1;const d=e.tier,v=n.dataset.tier;if(v===d)return;const f=V[v].label;q(f,`Switch to ${f}`,()=>{e.setTier(v)&&(oe=0,M("tier_changed",{game_id:"yapp",mode:e.mode,from_tier:d,to_tier:v}),C=null,P=!1,o(),e.mode==="daily"&&ue(!0))})})}),s.querySelector("#btnHookToDaily")?.addEventListener("click",()=>{L(!1),q(`Daily #${h}`,`Switch to Daily #${h}`,()=>{e.openDailyTier(),C=null,P=!1,o(),ue(!0)})}),s.querySelector("#btnSwitchFreeGate")?.addEventListener("click",()=>{L(!1),e.setMode("free"),o()}),s.querySelector("#btnToggleYest")?.addEventListener("click",()=>{if(he=!he,de(),he){M("yesterday_solution_opened",{game_id:"yapp",tier:e.tier}),O=1;const n=e.getYesterdaySolution().board.totalCells;le=window.setInterval(()=>{O++,O>=n&&(O=n,de()),o()},120)}o()}),s.querySelector("#btnYestPlay")?.addEventListener("click",()=>{if(le!==null){de(),o();return}const n=e.getYesterdaySolution().board.totalCells;O>=n&&(O=1),le=window.setInterval(()=>{O++,O>=n&&(O=n,de()),o()},120),o()}),s.querySelector("#btnYestFull")?.addEventListener("click",()=>{de(),O=e.getYesterdaySolution().board.totalCells,o()}),s.querySelector("#btnGameSwitcher")?.addEventListener("click",n=>{n.stopPropagation(),G=!G,o()}),s.querySelector("#btnMute")?.addEventListener("click",()=>{N.toggleMute(),o()}),s.querySelectorAll(".ttl-switcher-menu a").forEach(n=>{n.addEventListener("click",()=>{M("game_switched",{from_game:"yapp",to_game:n.getAttribute("href")||"unknown",source:"switcher"})})}),s.querySelector("#btnOpenTutorial")?.addEventListener("click",()=>{R=0,T=!0,M("tutorial_opened",{game_id:"yapp",step_reached:1}),o()}),s.querySelector("#btnCloseTutorial")?.addEventListener("click",()=>{T=!1,o()}),s.querySelector("#btnTutDone")?.addEventListener("click",()=>{T=!1,M("tutorial_completed",{game_id:"yapp",step_reached:3}),o()}),s.querySelector("#btnTutPrev")?.addEventListener("click",()=>{R=Math.max(0,R-1),o()}),s.querySelector("#btnTutNext")?.addEventListener("click",()=>{R=Math.min(2,R+1),o()}),s.querySelectorAll("[data-tut-step]").forEach(n=>{n.addEventListener("click",()=>{R=Number(n.dataset.tutStep),o()})}),s.querySelector("#tutorialBackdrop")?.addEventListener("click",n=>{n.target.id==="tutorialBackdrop"&&(T=!1,o())}),s.querySelector("#btnOpenCabinet")?.addEventListener("click",()=>{I=!0,o()}),s.querySelector("#btnCloseCabinet")?.addEventListener("click",()=>{I=!1,o()}),s.querySelector("#cabinetBackdrop")?.addEventListener("click",n=>{n.target.id==="cabinetBackdrop"&&(I=!1,o())}),s.querySelector("#cabTabYapp")?.addEventListener("click",()=>{Y="yapp",o()}),s.querySelector("#cabTabAll")?.addEventListener("click",()=>{Y="all",o()}),s.querySelector("#btnSignInApple")?.addEventListener("click",async()=>{M("dotd_cta_tapped",{game_id:"yapp",provider:"apple"}),w=!0,S=null,o();try{await qt(),M("sign_in_completed",{game_id:"yapp",provider:"apple"})}catch(n){const d=n instanceof Error?n.message:"Apple sign-in cancelled.";M("sign_in_failed",{game_id:"yapp",provider:"apple",error_code:d}),S=d}finally{w=!1,o()}}),s.querySelector("#btnSignInGoogle")?.addEventListener("click",async()=>{M("dotd_cta_tapped",{game_id:"yapp",provider:"google"}),w=!0,S=null,o();try{await Ft(),M("sign_in_completed",{game_id:"yapp",provider:"google"})}catch(n){const d=n instanceof Error?n.message:"Google sign-in cancelled.";M("sign_in_failed",{game_id:"yapp",provider:"google",error_code:d}),S=d}finally{w=!1,o()}}),s.querySelector("#btnCloseProfile")?.addEventListener("click",()=>{D=!1,o()}),s.querySelector("#btnCancelProfile")?.addEventListener("click",()=>{D=!1,o()}),s.querySelector("#profileBackdrop")?.addEventListener("click",n=>{n.target.id==="profileBackdrop"&&(D=!1,o())}),s.querySelector("#yappHandleInput")?.addEventListener("input",n=>{ee=n.target.value}),s.querySelectorAll("[data-avatar-style]").forEach(n=>{n.addEventListener("click",()=>{g=n.dataset.avatarStyle,o()})}),s.querySelector("#btnSaveProfile")?.addEventListener("click",async()=>{if(m){A=!0,B=null,o();try{const n=k[g]??await Oe(m.uid,g),d=m.name,v=m.photoUrl,f=await zt(m,{name:ee,photoUrl:n});M("profile_updated",{game_id:"yapp",changed_name:f.name!==d,changed_avatar:f.photoUrl!==v}),m=f,e.setSignedInUser({uid:f.uid,email:f.email,name:f.name,photoUrl:f.photoUrl,nameIsGenerated:f.nameIsGenerated,photoIsGenerated:f.photoIsGenerated,provider:f.provider}),D=!1,o()}catch(n){B=n instanceof Error?n.message:"Unable to save profile."}finally{A=!1,o()}}})}window.addEventListener("pointermove",r=>{if(!Q||r.pointerId!==te)return;if(r.pointerType==="mouse"&&r.buttons===0){Q=!1,te=-1;return}const c=qe(r.clientX,r.clientY);c!==null&&ce(c,{allowTrim:!1,allowCornerBridge:!0})});const ye=r=>{r&&r.pointerId!==te||Q&&(Q=!1,te=-1)};window.addEventListener("pointerup",ye),window.addEventListener("pointercancel",ye),window.addEventListener("blur",()=>ye()),document.addEventListener("visibilitychange",()=>{document.hidden&&ye()}),window.addEventListener("click",r=>{G&&!r.target?.closest(".ttl-switcher-wrap")&&(G=!1,o())}),window.addEventListener("keydown",r=>{if(r.target?.tagName==="INPUT"){r.key==="Escape"&&D&&(D=!1,o());return}if(G&&r.key==="Escape"){G=!1,o();return}if(T&&r.key==="Escape"){T=!1,o();return}if(D&&r.key==="Escape"){D=!1,o();return}if(I&&r.key==="Escape"){I=!1,o();return}if(b){r.key==="Escape"&&W();return}if(e.paused&&!e.solved){(r.key==="Enter"||r.key===" "||r.key==="Escape")&&(r.preventDefault(),e.resume()&&o());return}if(e.dailyPendingStart&&!e.isDailyGated()&&y){(r.key==="Enter"||r.key===" ")&&(r.preventDefault(),Ne());return}if(e.isBoardBlocked())return;const c=r.key.toLowerCase(),n=e.path[e.path.length-1],d=e.board.size,v=Math.floor(n/d),f=n%d;r.key==="ArrowUp"||c==="w"?(r.preventDefault(),v>0&&ce((v-1)*d+f)):r.key==="ArrowDown"||c==="s"?(r.preventDefault(),v<d-1&&ce((v+1)*d+f)):r.key==="ArrowLeft"||c==="a"?(r.preventDefault(),f>0&&ce(v*d+(f-1))):r.key==="ArrowRight"||c==="d"?(r.preventDefault(),f<d-1&&ce(v*d+(f+1))):c==="h"?Le():c==="z"||r.key==="Backspace"?(L(!1),e.undoStep()&&(N.play("retract"),o())):c==="r"?(L(!1),e.clearPath()&&(N.play("undo"),o())):r.key==="Escape"&&(K||z!==null)&&L(!0)}),window.setInterval(()=>{const r=e.tickElapsed(),c=document.getElementById("yappClock");c&&!e.solved&&!e.isBoardBlocked()&&(c.textContent=fe(r));const n=document.getElementById("yappCountdown");n&&(n.textContent=Ge(ze()))},500),St({shouldPause:()=>e.canPause()&&!b&&!T&&!D&&!I&&!w,onPause:()=>{ye(),L(!1),e.pause()&&o()}}),wt({mountedDateKey:u,isMidAttempt:()=>!e.solved&&!e.isBoardBlocked()&&e.path.length>1}),o()}const Ze=document.getElementById("yapp-app");Ze&&Qt(Ze);
