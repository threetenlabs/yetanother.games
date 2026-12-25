import{h as Xe,m as yt,D as ft,S as mt,p as I,w as vt,a as gt,C as bt,b as St,c as wt,e as kt,d as qe,g as $t,A as Fe}from"./rng.p9PR4FWA.js";import{g as Qe,a as Ze,w as Ct,s as xt,f as fe,b as We,c as Ue,t as C,h as Et,k as _t,n as j,d as Mt,e as Pt,j as Bt,l as Tt,m as At,G as Ye,p as ze,u as Dt,q as It}from"./analytics.BJgV70RY.js";const se={easy:{tier:"easy",label:"Easy",shortLabel:"5×5",size:5,waypoints:6,walls:5,parSec:45,baseScore:6e3,cleanBonus:3e3,speedBonus:1500,desc:"5×5 grid · 6 waypoints"},medium:{tier:"medium",label:"Medium",shortLabel:"6×6",size:6,waypoints:8,walls:9,parSec:75,baseScore:1e4,cleanBonus:4500,speedBonus:2e3,desc:"6×6 grid · 8 waypoints"},hard:{tier:"hard",label:"Hard",shortLabel:"7×7",size:7,waypoints:10,walls:14,parSec:120,baseScore:15e3,cleanBonus:6e3,speedBonus:2500,desc:"7×7 grid · 10 waypoints"}};function Ke(a){return Xe(`yapp-daily-v1:${a}`)}function V(a,t){return a<t?`${a}-${t}`:`${t}-${a}`}function ve(a){const t=new Set;for(const[s,i]of a)t.add(V(s,i));return t}function et(a,t,s){const i=Math.floor(a/s),l=a%s,h=Math.floor(t/s),p=t%s;return Math.abs(i-h)+Math.abs(l-p)===1}function _e(a,t){const s=Math.floor(a/t),i=a%t,l=[];return s>0&&l.push((s-1)*t+i),s<t-1&&l.push((s+1)*t+i),i>0&&l.push(s*t+(i-1)),i<t-1&&l.push(s*t+(i+1)),l}function Lt(a,t){const s=a*a,i=[];for(let p=0;p<a;p++)if(p%2===0)for(let u=0;u<a;u++)i.push(p*a+u);else for(let u=a-1;u>=0;u--)i.push(p*a+u);const l=new Int16Array(s);for(let p=0;p<s;p++)l[i[p]]=p;const h=s*24;for(let p=0;p<h;p++)if(t()<.5){const e=i[0],y=_e(e,a).filter(_=>_!==i[1]);if(y.length===0)continue;const w=y[Math.floor(t()*y.length)],g=l[w];let f=0,$=g-1;for(;f<$;){const _=i[f];i[f]=i[$],i[$]=_,l[i[f]]=f,l[i[$]]=$,f++,$--}}else{const e=i[s-1],y=_e(e,a).filter(_=>_!==i[s-2]);if(y.length===0)continue;const w=y[Math.floor(t()*y.length)];let f=l[w]+1,$=s-1;for(;f<$;){const _=i[f];i[f]=i[$],i[$]=_,l[i[f]]=f,l[i[$]]=$,f++,$--}}return t()<.5&&i.reverse(),i}function tt(a,t,s){if(t<=0||t>=a.length-1)return!1;const i=a[t-1],l=a[t],h=a[t+1],p=Math.floor(l/s)-Math.floor(i/s),u=l%s-i%s,e=Math.floor(h/s)-Math.floor(l/s),y=h%s-l%s;return p!==e||u!==y}function Nt(a,t){let s=0;for(let i=1;i<a.length-1;i++)tt(a,i,t)&&s++;return s}function Oe(a,t,s){const i=se[t],l=i.size,h=l*l,p=yt(Xe(`yapp:${t}:${a}:${s}`)),u=Lt(l,p),e=new Int16Array(h);for(let v=0;v<h;v++)e[u[v]]=v;const y=i.waypoints,w=new Set([0,h-1]),g=[0];for(let v=1;v<y-1;v++){const k=Math.round(v*(h-1)/(y-1));let P=k,T=-1e9;const L=l>=7?2:1;for(let z=-L;z<=L;z++){const D=k+z;if(D<=1||D>=h-2||w.has(D)||w.has(D-1)||w.has(D+1))continue;const G=tt(u,D,l)?2.4:0,K=Math.abs(z)*.65,b=G-K+p()*.3;b>T&&(T=b,P=D)}w.add(P),g.push(P)}g.push(h-1),g.sort((v,k)=>v-k);const f=g.map((v,k)=>({num:k+1,cell:u[v]})),$=new Set;for(let v=0;v<h-1;v++)$.add(V(u[v],u[v+1]));const _=[];for(let v=0;v<l;v++)for(let k=0;k<l;k++){const P=v*l+k;if(k+1<l){const T=P+1;if(!$.has(V(P,T))){const L=Math.abs(e[P]-e[T]);_.push({a:P,b:T,score:L+p()*3.5})}}if(v+1<l){const T=P+l;if(!$.has(V(P,T))){const L=Math.abs(e[P]-e[T]);_.push({a:P,b:T,score:L+p()*3.5})}}}_.sort((v,k)=>k.score-v.score);const q=new Uint8Array(h),B=[];for(const v of _){if(B.length>=i.walls)break;q[v.a]>=2||q[v.b]>=2||(B.push([v.a,v.b]),q[v.a]++,q[v.b]++)}if(B.length<i.walls){const v=ve(B);for(const k of _){if(B.length>=i.walls)break;v.has(V(k.a,k.b))||(B.push([k.a,k.b]),v.add(V(k.a,k.b)))}}const x=Nt(u,l),E=Math.floor(u[0]/l),J=u[0]%l,A=E>0&&E<l-1&&J>0&&J<l-1?2.5:0,Z=x+A+B.length*.4;return{board:{seed:a,tier:t,size:l,totalCells:h,waypoints:f,walls:B,solution:u},quality:Z}}function He(a,t){let s=Oe(a,t,0);for(let i=1;i<4;i++){const l=Oe(a,t,i);l.quality>s.quality&&(s=l)}return s.board}function Ge(a,t){if(!Array.isArray(t)||t.length===0)return{valid:!1,solved:!1,reason:"Empty path"};if(t.length!==a.totalCells)return{valid:!1,solved:!1,reason:"Path does not cover every cell"};const s=ve(a.walls),i=new Map;for(const u of a.waypoints)i.set(u.cell,u.num);const l=new Uint8Array(a.totalCells);let h=1;for(let u=0;u<t.length;u++){const e=t[u];if(!Number.isInteger(e)||e<0||e>=a.totalCells)return{valid:!1,solved:!1,reason:`Invalid cell index at step ${u}`};if(l[e])return{valid:!1,solved:!1,reason:`Revisited cell ${e}`};if(l[e]=1,u>0){const w=t[u-1];if(!et(w,e,a.size))return{valid:!1,solved:!1,reason:`Non-adjacent step ${w} -> ${e}`};if(s.has(V(w,e)))return{valid:!1,solved:!1,reason:`Wall crossed between ${w} and ${e}`}}const y=i.get(e);if(y!==void 0){if(y!==h)return{valid:!1,solved:!1,reason:`Visited waypoint ${y} out of order (expected ${h})`};h++}}if(t[0]!==a.waypoints[0].cell)return{valid:!1,solved:!1,reason:"Path must start on waypoint 1"};const p=a.waypoints[a.waypoints.length-1];return t[t.length-1]!==p.cell?{valid:!1,solved:!1,reason:`Path must end on waypoint ${p.num}`}:h!==a.waypoints.length+1?{valid:!1,solved:!1,reason:"Missing waypoints"}:{valid:!0,solved:!0}}function st(a,t){const s=new Map;for(const l of a.waypoints)s.set(l.cell,l.num);let i=0;for(const l of t){const h=s.get(l);h!==void 0&&h===i+1&&(i=h)}return i+1}function qt(a,t){if(t.length===0||t.length>=a.totalCells)return[];const s=t[t.length-1],i=a.waypoints[a.waypoints.length-1].cell;if(s===i)return[];const l=ve(a.walls),h=new Set(t),p=new Map;for(const g of a.waypoints)p.set(g.cell,g.num);const u=st(a,t),e=a.waypoints.length,y=_e(s,a.size).sort((g,f)=>g-f),w=[];for(const g of y){if(h.has(g)||l.has(V(s,g)))continue;const f=p.get(g);f!==void 0&&(f!==u||f===e&&t.length+1<a.totalCells)||w.push(g)}return w}function Re(a){const t=se[a.tier],s=Math.max(1,Math.floor(a.elapsedSec)),i=Math.max(0,Math.floor(a.backtracks)),l=Math.max(0,Math.floor(a.resets)),h=i===0&&l===0,p=i*180+l*450,u=Math.max(0,t.cleanBonus-p),e=Math.max(8,Math.floor(t.parSec*.45)),y=Math.max(0,s-e),w=t.speedBonus/(t.parSec*2.2),g=Math.max(0,Math.round(t.speedBonus-y*w));return{total:t.baseScore+u+g,base:t.baseScore,cleanBonus:u,speedBonus:g,flawless:h}}function Ft(a){const t=se[a.tier],s=a.backtracks===0&&a.resets===0?" · Flawless ★":"";return[a.mode==="daily"?`Y.A.P.P. Daily #${a.puzzleNumber} (${t.label} ${t.shortLabel})`:`Y.A.P.P. Free Play (${t.label} ${t.shortLabel} · #${a.seed})`,`⚡ ${a.elapsedText}${s} · ${a.score.toLocaleString()} pts`,"🟦🟧🟨 Continuous Path Cleared","yetanother.games/yapp"].join(`
`)}const je="yapp_free_session_v1",Ce="ttl_signed_in_hint_v1",xe="yapp_daily_started_v1",me="yapp_daily_wip_v1",Ve="yapp_active_daily_tier_v1";class Wt{constructor(t={}){this.signedInUser=null,this.authResolved=!1,this.path=[],this.backtracks=0,this.resets=0,this.startedAtMs=0,this.elapsedSec=0,this.solved=!1,this.dailyPendingStart=!1,this.lockedCompletion=null,this.earlyFinishNotice=!1,this.now=t.now??(()=>Date.now()),this.dateKey=t.dateKey??Qe(new Date(this.now())),this.puzzleNumber=Ze(this.dateKey),this.storage=t&&"storage"in t?t.storage??null:typeof localStorage<"u"?localStorage:null,this.session=t&&"session"in t?t.session??null:typeof sessionStorage<"u"?sessionStorage:null,this.dailyStore=new ft("yapp",{storage:this.storage,now:this.now}),this.studioStore=new mt({storage:this.storage,now:this.now});const s=Math.floor(this.now()%899999)+1e5;this.freeSeeds={easy:s+13,medium:s+29,hard:s+47},this.tier=t.initialTier??this.pickInitialDailyTier();const i=this.readSignInHint(),l=this.loadFreeSession();t.urlSeed&&Number.isFinite(t.urlSeed)&&t.urlSeed>0?(this.mode="free",this.freeSeeds[this.tier]=Math.floor(t.urlSeed)):t.initialMode?this.mode=t.initialMode:i?this.mode="daily":l?(this.mode="free",this.tier=l.tier,this.freeSeeds[l.tier]=l.seed):this.mode="daily",this.board=this.buildActiveBoard(),this.wallSet=ve(this.board.walls),this.wpByCell=this.buildWaypointMap(this.board),this.loadBoardState(!1),this.mode==="free"&&!t.urlSeed&&l&&l.tier===this.tier&&l.seed===this.board.seed&&this.restoreFreeSnapshot(l)}buildWaypointMap(t){const s=new Map;for(const i of t.waypoints)s.set(i.cell,i.num);return s}readSignInHint(){if(!this.storage)return!1;try{return this.storage.getItem(Ce)==="1"}catch{return!1}}writeSignInHint(t){if(this.storage)try{t?this.storage.setItem(Ce,"1"):this.storage.removeItem(Ce)}catch{}}dailyStartKey(t=this.tier){return`${this.dateKey}:${t}`}readDailyStartMs(t=this.tier){if(!this.storage)return null;try{const s=this.storage.getItem(xe);if(!s)return null;const l=JSON.parse(s)[this.dailyStartKey(t)];return typeof l=="number"&&Number.isFinite(l)?l:null}catch{return null}}writeDailyStartMs(t,s=this.tier){if(this.storage)try{const i=this.storage.getItem(xe),l=i?JSON.parse(i):{};l[this.dailyStartKey(s)]=t,this.storage.setItem(xe,JSON.stringify(l))}catch{}}readActiveDailyTier(){if(!this.session)return null;try{const t=this.session.getItem(Ve);if(!t)return null;const s=JSON.parse(t);if(s.dateKey===this.dateKey&&(s.tier==="easy"||s.tier==="medium"||s.tier==="hard"))return s.tier}catch{}return null}saveActiveDailyTier(t){if(this.session)try{this.session.setItem(Ve,JSON.stringify({dateKey:this.dateKey,tier:t}))}catch{}}pickInitialDailyTier(){const t=this.dailyStore.getDayCompletions(this.dateKey),s=this.readActiveDailyTier();if(s&&!t[s])return s;for(const i of["easy","medium","hard"])if(!t[i]&&this.readDailyStartMs(i)!==null)return i;return t.easy?t.medium?"hard":"medium":"easy"}readDailyWip(t=this.tier){if(!this.storage)return null;try{const s=this.storage.getItem(me);if(!s)return null;const l=JSON.parse(s)[this.dailyStartKey(t)];if(l&&Array.isArray(l.path))return{path:l.path.filter(h=>Number.isInteger(h)),backtracks:typeof l.backtracks=="number"?l.backtracks:0,resets:typeof l.resets=="number"?l.resets:0}}catch{}return null}saveDailyWip(t=this.tier){if(!(!this.storage||this.mode!=="daily"||this.solved||this.dailyPendingStart))try{const s=this.storage.getItem(me),i=s?JSON.parse(s):{};i[this.dailyStartKey(t)]={path:this.path.slice(),backtracks:this.backtracks,resets:this.resets},this.storage.setItem(me,JSON.stringify(i))}catch{}}clearDailyWip(t=this.tier){if(this.storage)try{const s=this.storage.getItem(me);if(!s)return;const i=JSON.parse(s);delete i[this.dailyStartKey(t)],this.storage.setItem(me,JSON.stringify(i))}catch{}}persistActiveProgress(){this.mode==="daily"?this.saveDailyWip(this.tier):this.saveFreeSession()}loadFreeSession(){if(!this.session)return null;try{const t=this.session.getItem(je);if(!t)return null;const s=JSON.parse(t);return(s.tier==="easy"||s.tier==="medium"||s.tier==="hard")&&typeof s.seed=="number"&&Array.isArray(s.path)?{tier:s.tier,seed:s.seed,path:s.path.filter(i=>Number.isInteger(i)),backtracks:s.backtracks??0,resets:s.resets??0,elapsedSec:s.elapsedSec??0,solved:!!s.solved}:null}catch{return null}}saveFreeSession(){if(!(!this.session||this.mode!=="free"))try{const t={tier:this.tier,seed:this.board.seed,path:this.path.slice(),backtracks:this.backtracks,resets:this.resets,elapsedSec:this.elapsedSec,solved:this.solved};this.session.setItem(je,JSON.stringify(t))}catch{}}restoreFreeSnapshot(t){t.path.length>0&&t.path[0]===this.board.waypoints[0].cell&&(this.path=t.path.slice()),this.backtracks=t.backtracks,this.resets=t.resets,this.elapsedSec=t.elapsedSec,this.startedAtMs=this.now()-t.elapsedSec*1e3,this.solved=t.solved&&Ge(this.board,this.path).solved}buildActiveBoard(){const t=this.mode==="daily"?Ke(this.dateKey):this.freeSeeds[this.tier];return He(t,this.tier)}loadBoardState(t=!1){this.board=this.buildActiveBoard(),this.wallSet=ve(this.board.walls),this.wpByCell=this.buildWaypointMap(this.board),this.earlyFinishNotice=!1;const s=this.mode==="daily"?this.dailyStore.getCompletion(this.dateKey,this.tier):null;if(s&&(this.signedInUser||!this.authResolved)){this.lockedCompletion=s,this.solved=!0,this.dailyPendingStart=!1,this.backtracks=s.moves,this.resets=s.resets,this.elapsedSec=s.elapsedSec,this.path=Array.isArray(s.finalPath)&&s.finalPath.length===this.board.totalCells?s.finalPath.slice():this.board.solution.slice();return}if(this.lockedCompletion=null,this.path=[this.board.waypoints[0].cell],this.backtracks=0,this.resets=0,this.solved=!1,this.mode==="daily"){const i=this.readDailyStartMs(this.tier),l=!!(this.signedInUser||!this.authResolved&&this.readSignInHint());if(i!==null&&l){this.dailyPendingStart=!1,this.startedAtMs=i,this.elapsedSec=Math.max(0,Math.floor((this.now()-i)/1e3));const h=this.readDailyWip(this.tier);h&&h.path.length>0&&h.path[0]===this.board.waypoints[0].cell&&(this.path=h.path.slice(),this.backtracks=h.backtracks,this.resets=h.resets)}else this.dailyPendingStart=!0,this.startedAtMs=0,this.elapsedSec=0}else{if(this.dailyPendingStart=!1,this.startedAtMs=0,this.elapsedSec=0,t){const i=this.loadFreeSession();i&&i.tier===this.tier&&i.seed===this.board.seed&&this.restoreFreeSnapshot(i)}this.saveFreeSession()}}isDailyGated(){return this.mode==="daily"&&!this.signedInUser}isBoardBlocked(){return this.isDailyGated()||this.mode==="daily"&&this.dailyPendingStart}startDailyAttempt(){if(this.mode!=="daily"||!this.signedInUser||!this.dailyPendingStart||this.solved)return!1;const t=this.readDailyStartMs(this.tier),s=t??this.now();return t===null&&this.writeDailyStartMs(s,this.tier),this.dailyPendingStart=!1,this.startedAtMs=s,this.elapsedSec=Math.max(0,Math.floor((this.now()-s)/1e3)),this.saveActiveDailyTier(this.tier),this.saveDailyWip(this.tier),!0}setSignedInUser(t){const s=this.signedInUser?.uid??null,i=t?.uid??null;this.authResolved=!0,this.signedInUser=t,this.writeSignInHint(!!t),s!==i&&this.mode==="daily"&&this.loadBoardState(!1)}hydrateCloudCompletions(t){let s=!1;for(const i of["easy","medium","hard"]){const l=t[i];l&&(this.dailyStore.getCompletion(this.dateKey,i)||(this.dailyStore.saveCompletion(l),this.mode==="daily"&&this.tier===i&&(s=!0)))}s&&this.loadBoardState(!1)}setMode(t){return t===this.mode?!1:(this.mode=t,this.loadBoardState(t==="free"),!0)}openDailyTier(t){this.mode="daily",t&&(this.tier=t),this.saveActiveDailyTier(this.tier),this.loadBoardState(!1)}setTier(t){return t===this.tier?!1:(this.tier=t,this.mode==="daily"&&this.saveActiveDailyTier(t),this.loadBoardState(this.mode==="free"),!0)}newFreePuzzle(){this.mode="free",this.freeSeeds[this.tier]=(this.freeSeeds[this.tier]*1664525+1013904223>>>0)%899999+1e5,this.loadBoardState(!1)}clearPath(){return this.isBoardBlocked()||this.mode==="daily"&&this.lockedCompletion||this.path.length<=1&&!this.solved?!1:(this.solved?(this.resets=0,this.backtracks=0,this.startedAtMs=0,this.elapsedSec=0,this.solved=!1):this.resets+=1,this.path=[this.board.waypoints[0].cell],this.earlyFinishNotice=!1,this.persistActiveProgress(),!0)}undoStep(){return this.solved||this.isBoardBlocked()||this.path.length<=1?!1:(this.path.pop(),this.backtracks+=1,this.earlyFinishNotice=!1,this.persistActiveProgress(),!0)}tickElapsed(){return!this.solved&&!this.isBoardBlocked()&&this.startedAtMs>0&&(this.elapsedSec=Math.max(0,Math.floor((this.now()-this.startedAtMs)/1e3))),this.elapsedSec}getNextExpectedWaypoint(){return st(this.board,this.path)}getLegalNextCells(){return this.solved||this.isBoardBlocked()?[]:qt(this.board,this.path)}getYesterdaySolution(){const t=Ct(this.dateKey),s=He(Ke(t),this.tier);return{dateKey:t,board:s}}stepTo(t,s){const i={changed:!1,action:"noop",wonNow:!1,newlyEarned:[]};if(this.solved||this.isBoardBlocked()||t<0||t>=this.board.totalCells)return i;const l=this.path[this.path.length-1];if(t===l)return i;if(this.path.length>=2&&t===this.path[this.path.length-2])return this.path.pop(),this.backtracks+=1,this.earlyFinishNotice=!1,this.persistActiveProgress(),{changed:!0,action:"retract",wonNow:!1,newlyEarned:[]};const h=this.path.indexOf(t);if(h!==-1)return s?.allowTrim?(this.path=this.path.slice(0,h+1),this.backtracks+=1,this.earlyFinishNotice=!1,this.persistActiveProgress(),{changed:!0,action:"trim",wonNow:!1,newlyEarned:[]}):i;if(et(l,t,this.board.size))return this.tryAdvanceSingle(t);if(s?.allowCornerBridge){const p=this.board.size,u=Math.floor(l/p),e=l%p,y=Math.floor(t/p),w=t%p;if(Math.abs(u-y)===1&&Math.abs(e-w)===1){const g=u*p+w,f=y*p+e,$=B=>{if(this.path.includes(B)||this.wallSet.has(V(l,B))||this.wallSet.has(V(B,t)))return!1;const x=this.getNextExpectedWaypoint(),E=this.wpByCell.get(B);if(E!==void 0&&E!==x)return!1;const J=E===x?x+1:x,A=this.wpByCell.get(t);return!(A!==void 0&&A!==J)},_=$(g),q=$(f);if(_!==q){const B=_?g:f,x=this.tryAdvanceSingle(B);return x.changed&&!x.wonNow?this.tryAdvanceSingle(t):x}}}return i}tryAdvanceSingle(t){const s={changed:!1,action:"noop",wonNow:!1,newlyEarned:[]},i=this.path[this.path.length-1];if(this.wallSet.has(V(i,t)))return s;const l=this.board.waypoints[this.board.waypoints.length-1];if(i===l.cell)return s;const h=this.getNextExpectedWaypoint(),p=this.wpByCell.get(t);if(p!==void 0&&p!==h)return{changed:!1,action:"blocked_waypoint",wonNow:!1,newlyEarned:[]};this.mode==="free"&&this.startedAtMs===0&&(this.startedAtMs=this.now()),this.path.push(t);const u=p===l.num;return this.path.length===this.board.totalCells&&u&&Ge(this.board,this.path).solved?(this.earlyFinishNotice=!1,this.finalizeWin(p)):u&&this.path.length<this.board.totalCells?(this.earlyFinishNotice=!0,this.persistActiveProgress(),{changed:!0,action:"early_finish",hitWaypoint:p,wonNow:!1,newlyEarned:[]}):(this.earlyFinishNotice=!1,this.persistActiveProgress(),{changed:!0,action:"advance",hitWaypoint:p,wonNow:!1,newlyEarned:[]})}finalizeWin(t){this.solved=!0,this.tickElapsed();const s=Math.max(1,this.elapsedSec),i=Re({elapsedSec:s,backtracks:this.backtracks,resets:this.resets,tier:this.tier});let l=[];if(this.mode==="daily"&&this.signedInUser&&!this.lockedCompletion){const h={dateKey:this.dateKey,tier:this.tier,moves:this.backtracks,optimal:0,elapsedSec:s,resets:this.resets,score:i.total,completedAt:new Date(this.now()).toISOString(),finalPath:this.path.slice()};this.dailyStore.saveCompletion(h),this.clearDailyWip(this.tier),this.lockedCompletion=h;const p=this.getSweepCount()===3;l=this.studioStore.recordDailyCompletion({gameId:"yapp",dateKey:this.dateKey,tier:this.tier,moves:this.backtracks,optimal:0,elapsedSec:s,resets:this.resets,undos:this.backtracks,isTripleSweep:p}).newlyEarned}return this.saveFreeSession(),{changed:!0,action:"advance",hitWaypoint:t,wonNow:!0,flawless:i.flawless,newlyEarned:l}}getScorePreview(){const t=this.lockedCompletion?.elapsedSec??Math.max(1,this.elapsedSec),s=this.lockedCompletion?.moves??this.backtracks,i=this.lockedCompletion?.resets??this.resets;return Re({elapsedSec:t,backtracks:s,resets:i,tier:this.tier})}getStudioState(){return this.studioStore.getState()}getDayCompletions(){return this.dailyStore.getDayCompletions(this.dateKey)}getSweepCount(){const t=this.dailyStore.getDayCompletions(this.dateKey);return(t.easy?1:0)+(t.medium?1:0)+(t.hard?1:0)}getNextUnfinishedDailyTier(){const t=this.getDayCompletions();for(const s of["easy","medium","hard"])if(!t[s])return s;return null}getSpec(){return se[this.tier]}}const Ut='<svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18h6"/><path d="M10 22h4"/><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2z"/></svg>';function Me(a,t){const s=Math.floor(a/t);return{x:a%t*100+50,y:s*100+50}}function Yt(a,t){return a.length===0?"":a.map((s,i)=>{const{x:l,y:h}=Me(s,t);return`${i===0?"M":"L"} ${l} ${h}`}).join(" ")}function Ee(a){const{board:t,path:s,solved:i,nextExpectedWp:l,hintCell:h,blockedCell:p,interactive:u,gradId:e}=a,y=t.size,w=y*100,g=7,f=100-g*2,$=y>=7?14:16,_=new Set(s),q=s[s.length-1]??-1,B=new Map;for(const b of t.waypoints)B.set(b.cell,b.num);const x=t.waypoints.length,E=y>=7?38:y===6?42:46,J=E+14,A=Math.max(8,Math.round(E*.24)),Z=y>=7?26:28,v=y>=7?26:28,k=y>=7?12:13,P=[];for(let b=0;b<t.totalCells;b++){const N=Math.floor(b/y),F=b%y,O=["yapp-cell-rect",_.has(b)?"visited":"",b===q&&!i?"head":"",h===b?"hint-target":"",p===b?"blocked-flash":""].filter(Boolean).join(" ");P.push(`<rect class="${O}" x="${F*100+g}" y="${N*100+g}" width="${f}" height="${f}" rx="${$}" ${u?`data-cell="${b}"`:""} />`)}const T=Yt(s,y),L=s.length>=2?`
        <path class="yapp-ribbon-glow" d="${T}" stroke-width="${J}" />
        <path class="yapp-ribbon-core ${i?"is-solved":""}" d="${T}" stroke="url(#${e})" stroke-width="${E}" />
        <path class="yapp-ribbon-sheen" d="${T}" stroke-width="${A}" />
      `:"";let z="";if(!i&&q>=0){const b=Me(q,y);z=`<circle class="yapp-head-halo" cx="${b.x}" cy="${b.y}" r="${Z+9}" />`}const D=t.walls.map(([b,N])=>{const F=Math.floor(b/y),O=b%y;if(N-b===1){const R=(O+1)*100,ne=F*100+8,re=(F+1)*100-8;return`
          <line class="yapp-wall-shadow" x1="${R}" y1="${ne}" x2="${R}" y2="${re}" stroke-width="${k+6}" />
          <line class="yapp-wall-bar" x1="${R}" y1="${ne}" x2="${R}" y2="${re}" stroke-width="${k}" />
        `}const W=(F+1)*100,U=O*100+8,ee=(O+1)*100-8;return`
        <line class="yapp-wall-shadow" x1="${U}" y1="${W}" x2="${ee}" y2="${W}" stroke-width="${k+6}" />
        <line class="yapp-wall-bar" x1="${U}" y1="${W}" x2="${ee}" y2="${W}" stroke-width="${k}" />
      `}).join(""),G=t.waypoints.map(b=>{const{x:N,y:F}=Me(b.cell,y),O=_.has(b.cell),W=!i&&b.num===l,U=b.num===x;return`
        <g>
          <circle class="${["yapp-wp-circle",i?"solved-node":O?"visited":W?"next-target":"",U&&!i?"final-goal":""].filter(Boolean).join(" ")}" cx="${N}" cy="${F}" r="${Z}" />
          <text class="${`yapp-wp-text ${i?"solved-node":""}`}" x="${N}" y="${F}" font-size="${v}">${b.num}</text>
        </g>
      `}).join(""),K=u?Array.from({length:t.totalCells},(b,N)=>{const F=Math.floor(N/y);return`<rect x="${N%y*100}" y="${F*100}" width="100" height="100" fill="transparent" data-hit-cell="${N}" />`}).join(""):"";return`
    <svg class="yapp-svg" viewBox="0 0 ${w} ${w}" role="img" aria-label="Y.A.P.P. ${y} by ${y} continuous path puzzle">
      <defs>
        <linearGradient id="${e}" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="#ea580c" />
          <stop offset="52%" stop-color="#f59e0b" />
          <stop offset="100%" stop-color="#fde047" />
        </linearGradient>
      </defs>
      <g class="yapp-layer-cells">${P.join("")}</g>
      <g class="yapp-layer-ribbon">${L}</g>
      <g class="yapp-layer-head">${z}</g>
      <g class="yapp-layer-walls">${D}</g>
      <g class="yapp-layer-nodes">${G}</g>
      ${K?`<g class="yapp-layer-hits">${K}</g>`:""}
    </svg>
  `}function zt(a){const t=new URLSearchParams(window.location.search),s=t.get("seed"),i=t.get("tier"),l=i==="easy"||i==="medium"||i==="hard"?i:"easy",h=s?Number(s):null,p=Qe(),u=Ze(p),e=new Wt({dateKey:p,initialTier:l,urlSeed:h&&Number.isFinite(h)&&h>0?h:null});let y=!1,w=!1,g=null,f=null,$=[],_=!1,q=!0,B=0,x=null,E=!1,J=!1,A=!1,Z="",v="robohash",k={},P=!1,T=null,L=!1,z="yapp",D=!1,G=0,K=!1,b=[],N=null,F=!1,O=null,W=null,U=!1,ee=0,R=null,ne=null,re=null,ge=null,he=!1,H=1,le=null,X=!1,te=-1,Pe=!1,Be=!1,Te=null,oe=0;function at(){return`${e.mode}:${e.tier}:${e.board.seed}`}function we(){const r=at();Te!==r&&(Te=r,C("game_started",{game_id:"yapp",mode:e.mode,tier:e.tier,date_key:p,seed:e.board.seed}))}function de(){le!==null&&(window.clearInterval(le),le=null)}function Y(r=!1){const d=W!==null||U;ee++,W=null,U=!1,d&&(r?o():(a.querySelectorAll(".hint-target").forEach(n=>n.classList.remove("hint-target")),a.querySelector("#btnHint")?.classList.remove("is-hinting")))}async function Ae(){if(e.solved||e.isBoardBlocked())return;if(U){Y(!0);return}const r=e.getLegalNextCells();if(r.length===0){I.play("undo"),R="Dead end from here — drag back or tap an earlier square to re-route.",ne!==null&&window.clearTimeout(ne),ne=window.setTimeout(()=>{R=null,ne=null,o()},2800),o();return}const d=++ee;U=!0,R=null,oe+=1,C("hint_used",{game_id:"yapp",mode:e.mode,tier:e.tier,move_count:Math.max(0,e.path.length-1)}),I.play("select");for(let n=0;n<r.length;n++)if(d!==ee||(W=r[n],o(),await new Promise(c=>window.setTimeout(c,950)),d!==ee))return;d===ee&&(W=null,U=!1,o())}function it(r){r.length!==0&&(b=[...b,...r],N!==null&&window.clearTimeout(N),N=window.setTimeout(()=>{b=[],N=null,o()},4600))}function De(){e.startDailyAttempt()&&(oe=0,we(),I.play("select"),F=!0,O!==null&&window.clearTimeout(O),O=window.setTimeout(()=>{F=!1,O=null,document.getElementById("yappClock")?.classList.remove("timer-flash")},1150),o())}async function nt(){if(!f)return;Z=f.name,v=It(f.photoUrl),T=null,P=!1,A=!0,o();const r=await Promise.all(Ye.map(async d=>[d,await ze(f.uid,d)]));k=Object.fromEntries(r),o()}async function ue(r=!1){const d=++B;q=!0,o();const n=await Bt({gameId:"yapp",dateKey:p,tier:e.tier,currentUid:e.signedInUser?.uid??null,forceServer:r});d===B&&($=n.entries,_=n.live,q=!1,o())}xt(async(r,d)=>{if(y=d,f=r,Tt(r?.uid??null,{provider:r?.provider}),e.setSignedInUser(r?{uid:r.uid,email:r.email,name:r.name,photoUrl:r.photoUrl,nameIsGenerated:r.nameIsGenerated,photoIsGenerated:r.photoIsGenerated,provider:r.provider}:null),r){const n=await At(r.uid,"yapp",p);e.hydrateCloudCompletions(n),!t.get("seed")&&e.mode==="free"&&e.path.length<=1&&e.setMode("daily")}else A=!1;!Pe&&d&&(Pe=!0,C("game_viewed",{game_id:"yapp",mode:e.mode,tier:e.tier,signed_in:!!r})),await ue()});function rt(r,d){X=!1,te=-1,E=!0,I.play(r?"perfect":"win"),it(d);const n=e.getScorePreview(),c=e.lockedCompletion?.elapsedSec??e.elapsedSec,S=e.lockedCompletion?.moves??e.backtracks;C("game_completed",{game_id:"yapp",mode:e.mode,tier:e.tier,date_key:p,moves:S,par:0,elapsed_sec:c,undos:S,resets:e.lockedCompletion?.resets??e.resets,hints_used:oe,score:n.total,is_optimal:r,is_triple_sweep:e.mode==="daily"&&e.getSweepCount()===3,is_deal_of_the_day:e.mode==="daily"});for(const m of d)C("achievement_unlocked",{game_id:"yapp",achievement_id:m.id,scope:m.scope,studio_streak:e.getStudioState().currentStreak});if(e.mode==="daily"&&e.signedInUser?.uid){const m=e.tier;x="Posting verified score...",o(),_t({gameId:"yapp",dateKey:p,tier:m,movesLog:e.path.slice(),elapsedSec:e.lockedCompletion?.elapsedSec??e.elapsedSec,undos:e.backtracks,resets:e.resets}).then(async M=>{C("score_submitted",{game_id:"yapp",tier:m,rank:M.rank??0,score:M.score??n.total,already_locked:!!M.alreadyLocked,ok:M.ok}),x=M.ok?M.alreadyLocked?"Official Daily already recorded.":`Posted to Daily Board${M.rank?` · Rank #${M.rank}`:""}`:`Saved locally (${M.error??"offline"})`,await ue(!0)})}}function ce(r,d){Y(!1);const n=e.stepTo(r,d);if(!n.changed){n.action==="blocked_waypoint"&&(I.play("undo"),re=r,ge!==null&&window.clearTimeout(ge),ge=window.setTimeout(()=>{re=null,ge=null,ke()},380),ke());return}if(n.wonNow){we(),rt(!!n.flawless,n.newlyEarned),o();return}n.action==="advance"&&we(),n.action==="retract"||n.action==="trim"?I.play("retract"):n.hitWaypoint!==void 0?I.playWaypoint(n.hitWaypoint):I.play("step"),X?ke():o()}function ke(){const r=a.querySelector("#yappBoardWrap");if(!r){o();return}const d=r.querySelector(".yapp-svg");if(d){const ie=Ee({board:e.board,path:e.path,solved:e.solved,nextExpectedWp:e.getNextExpectedWaypoint(),hintCell:W,blockedCell:re,interactive:!e.solved&&!e.isBoardBlocked(),gradId:"yappRibbonGrad"}),pe=document.createElement("template");pe.innerHTML=ie.trim();const Se=pe.content.firstElementChild;Se&&d.replaceWith(Se)}const n=a.querySelector("#yappCellsVal");n&&(n.textContent=`${e.path.length}/${e.board.totalCells}`);const c=a.querySelector("#yappTrimsVal");c&&(c.textContent=String(e.backtracks));const S=a.querySelector("#yappProgressFill");if(S){const ie=Math.round(e.path.length/e.board.totalCells*100);S.style.width=`${ie}%`}const m=a.querySelector("#yappNoticeSlot");if(m){const ie=e.board.totalCells-e.path.length,pe=e.earlyFinishNotice?`Fill all ${ie} remaining ${ie===1?"square":"squares"} before finishing on #${e.board.waypoints.length} — drag back to re-route.`:R??"";m.innerHTML=pe?`<div class="yapp-notice-pill">${pe}</div>`:""}const M=a.querySelector("#btnUndo");M&&(M.disabled=e.solved||e.isBoardBlocked()||e.path.length<=1);const ae=a.querySelector("#btnClear");ae&&(ae.disabled=e.isBoardBlocked()||e.solved&&e.mode==="daily"||e.path.length<=1&&!e.solved)}function Ie(r,d){const n=a.querySelector("#yappBoardWrap .yapp-svg");if(!n)return null;const c=n.getBoundingClientRect();if(c.width<=0||c.height<=0)return null;const S=(r-c.left)/c.width,m=(d-c.top)/c.height;if(S<0||S>=1||m<0||m>=1)return null;const M=Math.floor(S*e.board.size),ae=Math.floor(m*e.board.size);return M<0||M>=e.board.size||ae<0||ae>=e.board.size?null:ae*e.board.size+M}function lt(){if(!L)return"";const r=e.getStudioState(),d=z==="yapp"?$t("yapp"):Fe;return`
      <div class="yapp-modal-backdrop" id="cabinetBackdrop" role="dialog" aria-modal="true" aria-label="Three Ten Labs Achievements">
        <div class="yapp-modal-card">
          <div style="display:flex;align-items:center;justify-content:space-between;gap:12px;">
            <div>
              <span class="tag">Three Ten Trophy Cabinet</span>
              <h2 style="margin:4px 0 0;font-size:1.25rem;">${d.filter(c=>!!r.earnedIds[c.id]).length}/${d.length} Earned · ${r.currentStreak}-day Studio Streak</h2>
            </div>
            <button type="button" class="yp-pill" id="btnCloseCabinet" aria-label="Close achievements">✕</button>
          </div>
          <div class="yp-mode-tabs" style="margin-top:14px;">
            <button type="button" class="yp-mode-tab ${z==="yapp"?"active":""}" id="cabTabYapp">Y.A.P.P. & Studio</button>
            <button type="button" class="yp-mode-tab ${z==="all"?"active":""}" id="cabTabAll">All Three Ten (${Fe.length})</button>
          </div>
          <div class="yapp-cab-grid">
            ${d.map(c=>{const S=!!r.earnedIds[c.id];return`
                  <div class="yapp-cab-item ${S?"earned":""}">
                    ${qe(c,S,54)}
                    <div class="yapp-cab-name">${j(c.name)}</div>
                    <div class="yapp-cab-desc">${j(S?c.flavor:c.criteria)}</div>
                  </div>
                `}).join("")}
          </div>
        </div>
      </div>
    `}function ot(){return!A||!f?"":`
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

          ${T?`<div style="color:#b91c1c;font-size:0.82rem;font-weight:700;margin-bottom:10px;">${j(T)}</div>`:""}
          <div style="display:flex;justify-content:flex-end;gap:8px;">
            <button type="button" class="yp-pill" id="btnCancelProfile">Cancel</button>
            <button type="button" class="yp-btn yp-btn-amber" id="btnSaveProfile" ${P?"disabled":""}>${P?"Saving...":"Save Profile"}</button>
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
    `}function ct(){const r=e.isDailyGated(),d=e.mode==="daily"&&!r&&y&&e.dailyPendingStart&&!e.solved,n=e.getSpec();if(r&&y)return Be||(Be=!0,C("dotd_cta_shown",{game_id:"yapp",tier:e.tier})),`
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
      `;if(e.solved&&E){const c=e.getScorePreview(),S=e.lockedCompletion?.elapsedSec??e.elapsedSec,m=e.lockedCompletion?.moves??e.backtracks,M=e.mode==="daily"?e.getNextUnfinishedDailyTier():null;return`
        <div class="yapp-board-overlay">
          <div class="yapp-overlay-card">
            <div class="yapp-overlay-kicker">${c.flawless?"★ FLAWLESS SINGLE STROKE!":"CIRCUIT COMPLETE!"}</div>
            <div class="yapp-overlay-score">${c.total.toLocaleString()} pts</div>
            <div class="yapp-overlay-meta">
              Time ${fe(S)} · ${m===0?"0 Trims":`${m} ${m===1?"Trim":"Trims"}`}
            </div>
            ${x?`<div class="yapp-overlay-status">${j(x)}</div>`:""}
            <div class="yapp-overlay-actions">
              ${e.mode==="daily"&&M?`<button type="button" class="yp-btn yp-btn-amber" id="btnNextDaily">Play ${se[M].label} →</button>`:e.mode==="free"?'<button type="button" class="yp-btn yp-btn-amber" id="btnNewFreeWin">Next Board →</button>':""}
              <button type="button" class="yp-btn" id="btnCopyShare">${J?"Copied!":"Copy Result"}</button>
              <button type="button" class="yp-btn" id="btnDismissVictory">View Board</button>
            </div>
          </div>
        </div>
      `}return""}function pt(){if(e.mode!=="daily")return"";const r=e.getYesterdaySolution(),d=se[e.tier],n=r.board.solution.slice(0,Math.max(1,Math.min(H,r.board.totalCells)));return`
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
                  ${Ee({board:r.board,path:n,solved:n.length===r.board.totalCells,nextExpectedWp:r.board.waypoints.length+1,hintCell:null,blockedCell:null,interactive:!1,gradId:"yappYestGrad"})}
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
          <span class="tag">${_?"Live":"Local"}</span>
        </div>
        ${q?'<div style="font-size:0.84rem;color:var(--muted);padding:12px 0;text-align:center;">Loading standings...</div>':$.length===0?`<div style="font-size:0.84rem;color:var(--muted);padding:12px 0;text-align:center;">No verified clears on ${r.label} yet today — claim Rank #1!</div>`:`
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
    `}function o(){gt({user:f?{name:f.name,photoUrl:f.photoUrl,nameIsGenerated:f.nameIsGenerated}:null,onOpenProfile:nt,onSignIn:()=>{g=null,e.openDailyTier(),o()},onSignOut:async()=>{await Et(),x=null,E=!1,o()}});const r=e.getSpec(),d=e.getDayCompletions(),n=e.getSweepCount(),c=e.getStudioState(),S=!!(e.signedInUser||!y),m=e.isBoardBlocked(),M=e.isDailyGated(),ae=e.mode==="daily"&&!M&&y&&e.dailyPendingStart&&!e.solved,ie=e.lockedCompletion?.elapsedSec??e.elapsedSec,pe=e.lockedCompletion?.moves??e.backtracks,Se=Math.round(e.path.length/e.board.totalCells*100),Le=e.board.totalCells-e.path.length,Ne=e.earlyFinishNotice?`Fill all ${Le} remaining ${Le===1?"square":"squares"} before finishing on #${e.board.waypoints.length} — drag back to re-route.`:R??"";a.innerHTML=`
      <header class="yapp-header">
        <div class="yapp-brand">
          <div class="ttl-switcher-wrap">
            <button type="button" class="ttl-switcher-trigger" id="btnGameSwitcher" aria-haspopup="menu" aria-expanded="${K?"true":"false"}" title="Switch Three Ten Labs game">
              <img class="yapp-brand-icon" src="/img/yapp/icon.svg" alt="Y.A.P.P." width="52" height="52" />
              <div>
                <span class="tag"><span class="status-dot" aria-hidden="true"></span>04 / Daily Path Puzzle</span>
                <h1 class="ttl-switcher-title">Y.A.P.P. ${bt}</h1>
              </div>
            </button>
            ${St("yapp",K)}
          </div>
          <p>Yet Another Path Puzzle · Trace one continuous line through 1–${r.waypoints}, dodge walls, and fill every square.</p>
        </div>

        <div class="yapp-header-actions">
          <button type="button" class="yp-pill" id="btnOpenTutorial" title="Animated How to Play guide">? <span class="yp-pill-label">How to Play</span></button>
          <button type="button" class="yp-pill" id="btnOpenCabinet" title="Three Ten Achievements">🏆 <span>${Object.keys(c.earnedIds).length}</span></button>
          <button type="button" class="yp-pill" id="btnMute" aria-label="${I.isMuted()?"Unmute sound":"Mute sound"}" title="${I.isMuted()?"Unmute sound":"Mute sound"}">
            ${wt(I.isMuted())}
          </button>
        </div>
      </header>

      <!-- Mobile Above-the-Board Mode & Difficulty Switcher (shown <= 960px) -->
      <div class="ttl-mobile-switch" aria-label="Puzzle mode and difficulty">
        <div class="ttl-ms-top">
          <div class="ttl-ms-modes">
            <button type="button" class="ttl-ms-mode ${e.mode==="daily"?"active":""}" data-mode="daily">${e.signedInUser?"":"🔒 "}Daily #${u}</button>
            <button type="button" class="ttl-ms-mode ${e.mode==="free"?"active":""}" data-mode="free">Free Play</button>
          </div>
          <span class="ttl-ms-meta">${e.mode==="daily"?`Sweep ${n}/3`:`Seed ${e.board.seed}`}</span>
        </div>
        <div class="ttl-ms-tiers">
          ${["easy","medium","hard"].map(Q=>{const ye=e.mode==="daily"&&S?d[Q]:null;return`
                <button type="button" class="ttl-ms-tier ${e.tier===Q?"active":""} ${ye?"done":""}" data-tier="${Q}">
                  <span>${se[Q].label}</span>
                  ${ye?"<span>✓</span>":`<span style="opacity:0.7;">${se[Q].shortLabel}</span>`}
                </button>
              `}).join("")}
        </div>
      </div>

      <div class="yapp-shell">
        <section class="yapp-stage" aria-label="Y.A.P.P. continuous path puzzle board">
          <div class="yapp-goal-strip">
            <span><strong>Trace 1 → ${r.waypoints}</strong> in order · <strong>Fill every square</strong> · <strong>Drag back</strong> anytime to erase</span>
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
                <span class="yapp-metric-val ${F?"timer-flash":""}" id="yappClock">${fe(ie)}</span>
              </div>
            </div>
            <div class="yapp-stage-actions">
              <button type="button" class="yp-stage-btn ${U?"is-hinting":""}" id="btnHint" ${e.solved||m?"disabled":""} title="${U?"Stop hint (Key H)":"Highlight legal next squares (Key H)"}">${Ut} ${U?"Stop":"Hint"}</button>
              <button type="button" class="yp-stage-btn" id="btnUndo" ${e.solved||m||e.path.length<=1?"disabled":""}>↶ Step</button>
              <button type="button" class="yp-stage-btn" id="btnClear" ${m||e.solved&&e.mode==="daily"||e.path.length<=1&&!e.solved?"disabled":""}>↺ Clear</button>
            </div>
          </div>

          <div id="yappNoticeSlot">${Ne?`<div class="yapp-notice-pill">${Ne}</div>`:""}</div>

          <div class="yapp-board-wrap ${ae||M&&y?"is-masked":""}" id="yappBoardWrap">
            ${Ee({board:e.board,path:e.path,solved:e.solved,nextExpectedWp:e.getNextExpectedWaypoint(),hintCell:W,blockedCell:re,interactive:!e.solved&&!m,gradId:"yappRibbonGrad"})}
            ${ct()}
          </div>

          <div class="yapp-progress-bar" aria-hidden="true">
            <div class="yapp-progress-fill" id="yappProgressFill" style="width:${Se}%;"></div>
          </div>

          <div class="yapp-board-foot">
            <span>Drag across squares · Tap earlier square to trim · Arrow keys / WASD</span>
            ${e.solved&&!E?'<button type="button" class="yp-stage-btn" id="btnShowResult">Show Score Summary</button>':e.mode==="free"?'<button type="button" class="yp-stage-btn" id="btnNewFreeFoot">New Free Board →</button>':`<span>Next Daily in <strong id="yappCountdown" style="color:#fde68a;font-family:var(--font-mono);">${We(Ue())}</strong></span>`}
          </div>
        </section>

        <aside class="yapp-side">
          <div class="yp-card yp-card-mode-desktop">
            <div class="yp-mode-tabs">
              <button type="button" class="yp-mode-tab ${e.mode==="daily"?"active":""}" data-mode="daily">${e.signedInUser?"":"🔒 "}Daily #${u}</button>
              <button type="button" class="yp-mode-tab ${e.mode==="free"?"active":""}" data-mode="free">Free Play</button>
            </div>

            <div class="yp-tier-grid">
              ${["easy","medium","hard"].map(Q=>{const ye=se[Q],$e=e.mode==="daily"&&S?d[Q]:null;return`
                    <button type="button" class="yp-tier-btn ${e.tier===Q?"active":""} ${$e?"done":""}" data-tier="${Q}">
                      <span class="yp-tier-name">${ye.label}</span>
                      <span class="yp-tier-sub">${$e?`✓ ${fe($e.elapsedSec)}`:ye.shortLabel}</span>
                    </button>
                  `}).join("")}
            </div>

            <div class="yp-meta-row">
              ${e.mode==="daily"?`<span>Daily Sweep <strong>${n}/3</strong></span><span>Streak <strong>${c.currentStreak}d</strong></span>`:`<span>Seed <strong>#${e.board.seed}</strong></span><button type="button" class="yp-pill" id="btnNewFreeSide" style="padding:4px 10px;font-size:0.76rem;">New Board</button>`}
            </div>
          </div>

          ${ht()}
          ${pt()}
        </aside>
      </div>

      ${lt()}
      ${ot()}
      ${kt({gameId:"yapp",open:D,step:G})}
      ${dt()}
    `,ut()}function ut(){const r=a.querySelector("#yappBoardWrap");r&&(r.addEventListener("contextmenu",n=>{n.preventDefault(),X=!1,te=-1}),r.addEventListener("pointerdown",n=>{if(n.button!==0||e.solved||e.isBoardBlocked())return;const c=Ie(n.clientX,n.clientY);if(c===null)return;n.preventDefault(),Y(!1);const S=e.path[e.path.length-1],m=e.path.indexOf(c);c===S?(X=!0,te=n.pointerId):m!==-1?(X=!0,te=n.pointerId,ce(c,{allowTrim:!0})):(X=!0,te=n.pointerId,ce(c,{allowTrim:!1,allowCornerBridge:!0}))})),a.querySelector("#btnHint")?.addEventListener("click",Ae),a.querySelector("#btnUndo")?.addEventListener("click",()=>{Y(!1),e.undoStep()&&(I.play("retract"),o())}),a.querySelector("#btnClear")?.addEventListener("click",()=>{Y(!1);const n=Math.max(0,e.path.length-1),c=e.elapsedSec;e.clearPath()&&(C("game_restarted",{game_id:"yapp",mode:e.mode,tier:e.tier,moves_before_reset:n,elapsed_sec:c}),I.play("undo"),o())}),a.querySelector("#btnStartDaily")?.addEventListener("click",De),a.querySelector("#btnShowResult")?.addEventListener("click",()=>{E=!0,o()}),a.querySelector("#btnDismissVictory")?.addEventListener("click",()=>{E=!1,o()}),a.querySelector("#btnNextDaily")?.addEventListener("click",()=>{const n=e.getNextUnfinishedDailyTier();n&&(Y(!1),x=null,E=!1,e.setTier(n),o(),ue(!0))});const d=()=>{const n=e.solved,c=Math.max(0,e.path.length-1);Y(!1),x=null,E=!1,oe=0,e.newFreePuzzle(),C("game_new_free_deal",{game_id:"yapp",tier:e.tier,prev_solved:n,prev_moves:c}),window.history.replaceState({},"","/yapp/"),o()};a.querySelector("#btnNewFreeWin")?.addEventListener("click",d),a.querySelector("#btnNewFreeFoot")?.addEventListener("click",d),a.querySelector("#btnNewFreeSide")?.addEventListener("click",d),a.querySelector("#btnCopyShare")?.addEventListener("click",async()=>{const n=e.getScorePreview(),c=e.lockedCompletion?.elapsedSec??e.elapsedSec,S=e.lockedCompletion?.moves??e.backtracks,m=Ft({puzzleNumber:u,tier:e.tier,mode:e.mode,seed:e.board.seed,elapsedText:fe(c),backtracks:S,resets:e.lockedCompletion?.resets??e.resets,score:n.total});try{await navigator.clipboard.writeText(m),C("share_game",{game_id:"yapp",mode:e.mode,tier:e.tier,score:n.total}),J=!0,o(),window.setTimeout(()=>{J=!1,o()},1800)}catch{}}),a.querySelectorAll("[data-mode]").forEach(n=>{n.addEventListener("click",()=>{Y(!1),de();const c=e.mode;n.dataset.mode==="daily"?e.setMode("daily")&&(oe=0,C("mode_changed",{game_id:"yapp",from_mode:c,to_mode:"daily",tier:e.tier}),x=null,E=!1,window.history.replaceState({},"","/yapp/"),o(),ue(!0)):e.setMode("free")&&(oe=0,C("mode_changed",{game_id:"yapp",from_mode:c,to_mode:"free",tier:e.tier}),E=!1,o())})}),a.querySelectorAll("[data-tier]").forEach(n=>{n.addEventListener("click",()=>{Y(!1),de(),H=1;const c=e.tier,S=n.dataset.tier;e.setTier(S)&&(oe=0,C("tier_changed",{game_id:"yapp",mode:e.mode,from_tier:c,to_tier:S}),x=null,E=!1,o(),e.mode==="daily"&&ue(!0))})}),a.querySelector("#btnHookToDaily")?.addEventListener("click",()=>{Y(!1),e.openDailyTier(),x=null,E=!1,o(),ue(!0)}),a.querySelector("#btnSwitchFreeGate")?.addEventListener("click",()=>{Y(!1),e.setMode("free"),o()}),a.querySelector("#btnToggleYest")?.addEventListener("click",()=>{if(he=!he,de(),he){C("yesterday_solution_opened",{game_id:"yapp",tier:e.tier}),H=1;const n=e.getYesterdaySolution().board.totalCells;le=window.setInterval(()=>{H++,H>=n&&(H=n,de()),o()},120)}o()}),a.querySelector("#btnYestPlay")?.addEventListener("click",()=>{if(le!==null){de(),o();return}const n=e.getYesterdaySolution().board.totalCells;H>=n&&(H=1),le=window.setInterval(()=>{H++,H>=n&&(H=n,de()),o()},120),o()}),a.querySelector("#btnYestFull")?.addEventListener("click",()=>{de(),H=e.getYesterdaySolution().board.totalCells,o()}),a.querySelector("#btnGameSwitcher")?.addEventListener("click",n=>{n.stopPropagation(),K=!K,o()}),a.querySelector("#btnMute")?.addEventListener("click",()=>{I.toggleMute(),o()}),a.querySelectorAll(".ttl-switcher-menu a").forEach(n=>{n.addEventListener("click",()=>{C("game_switched",{from_game:"yapp",to_game:n.getAttribute("href")||"unknown",source:"switcher"})})}),a.querySelector("#btnOpenTutorial")?.addEventListener("click",()=>{G=0,D=!0,C("tutorial_opened",{game_id:"yapp",step_reached:1}),o()}),a.querySelector("#btnCloseTutorial")?.addEventListener("click",()=>{D=!1,o()}),a.querySelector("#btnTutDone")?.addEventListener("click",()=>{D=!1,C("tutorial_completed",{game_id:"yapp",step_reached:3}),o()}),a.querySelector("#btnTutPrev")?.addEventListener("click",()=>{G=Math.max(0,G-1),o()}),a.querySelector("#btnTutNext")?.addEventListener("click",()=>{G=Math.min(2,G+1),o()}),a.querySelectorAll("[data-tut-step]").forEach(n=>{n.addEventListener("click",()=>{G=Number(n.dataset.tutStep),o()})}),a.querySelector("#tutorialBackdrop")?.addEventListener("click",n=>{n.target.id==="tutorialBackdrop"&&(D=!1,o())}),a.querySelector("#btnOpenCabinet")?.addEventListener("click",()=>{L=!0,o()}),a.querySelector("#btnCloseCabinet")?.addEventListener("click",()=>{L=!1,o()}),a.querySelector("#cabinetBackdrop")?.addEventListener("click",n=>{n.target.id==="cabinetBackdrop"&&(L=!1,o())}),a.querySelector("#cabTabYapp")?.addEventListener("click",()=>{z="yapp",o()}),a.querySelector("#cabTabAll")?.addEventListener("click",()=>{z="all",o()}),a.querySelector("#btnSignInApple")?.addEventListener("click",async()=>{C("dotd_cta_tapped",{game_id:"yapp",provider:"apple"}),w=!0,g=null,o();try{await Mt(),C("sign_in_completed",{game_id:"yapp",provider:"apple"})}catch(n){const c=n instanceof Error?n.message:"Apple sign-in cancelled.";C("sign_in_failed",{game_id:"yapp",provider:"apple",error_code:c}),g=c}finally{w=!1,o()}}),a.querySelector("#btnSignInGoogle")?.addEventListener("click",async()=>{C("dotd_cta_tapped",{game_id:"yapp",provider:"google"}),w=!0,g=null,o();try{await Pt(),C("sign_in_completed",{game_id:"yapp",provider:"google"})}catch(n){const c=n instanceof Error?n.message:"Google sign-in cancelled.";C("sign_in_failed",{game_id:"yapp",provider:"google",error_code:c}),g=c}finally{w=!1,o()}}),a.querySelector("#btnCloseProfile")?.addEventListener("click",()=>{A=!1,o()}),a.querySelector("#btnCancelProfile")?.addEventListener("click",()=>{A=!1,o()}),a.querySelector("#profileBackdrop")?.addEventListener("click",n=>{n.target.id==="profileBackdrop"&&(A=!1,o())}),a.querySelector("#yappHandleInput")?.addEventListener("input",n=>{Z=n.target.value}),a.querySelectorAll("[data-avatar-style]").forEach(n=>{n.addEventListener("click",()=>{v=n.dataset.avatarStyle,o()})}),a.querySelector("#btnSaveProfile")?.addEventListener("click",async()=>{if(f){P=!0,T=null,o();try{const n=k[v]??await ze(f.uid,v),c=f.name,S=f.photoUrl,m=await Dt(f,{name:Z,photoUrl:n});C("profile_updated",{game_id:"yapp",changed_name:m.name!==c,changed_avatar:m.photoUrl!==S}),f=m,e.setSignedInUser({uid:m.uid,email:m.email,name:m.name,photoUrl:m.photoUrl,nameIsGenerated:m.nameIsGenerated,photoIsGenerated:m.photoIsGenerated,provider:m.provider}),A=!1,o()}catch(n){T=n instanceof Error?n.message:"Unable to save profile."}finally{P=!1,o()}}})}window.addEventListener("pointermove",r=>{if(!X||r.pointerId!==te)return;if(r.pointerType==="mouse"&&r.buttons===0){X=!1,te=-1;return}const d=Ie(r.clientX,r.clientY);d!==null&&ce(d,{allowTrim:!1,allowCornerBridge:!0})});const be=r=>{r&&r.pointerId!==te||X&&(X=!1,te=-1)};window.addEventListener("pointerup",be),window.addEventListener("pointercancel",be),window.addEventListener("blur",()=>be()),document.addEventListener("visibilitychange",()=>{document.hidden&&be()}),window.addEventListener("click",r=>{K&&!r.target?.closest(".ttl-switcher-wrap")&&(K=!1,o())}),window.addEventListener("keydown",r=>{if(r.target?.tagName==="INPUT"){r.key==="Escape"&&A&&(A=!1,o());return}if(K&&r.key==="Escape"){K=!1,o();return}if(D&&r.key==="Escape"){D=!1,o();return}if(A&&r.key==="Escape"){A=!1,o();return}if(L&&r.key==="Escape"){L=!1,o();return}if(e.dailyPendingStart&&!e.isDailyGated()&&y){(r.key==="Enter"||r.key===" ")&&(r.preventDefault(),De());return}if(e.isBoardBlocked())return;const d=r.key.toLowerCase(),n=e.path[e.path.length-1],c=e.board.size,S=Math.floor(n/c),m=n%c;r.key==="ArrowUp"||d==="w"?(r.preventDefault(),S>0&&ce((S-1)*c+m)):r.key==="ArrowDown"||d==="s"?(r.preventDefault(),S<c-1&&ce((S+1)*c+m)):r.key==="ArrowLeft"||d==="a"?(r.preventDefault(),m>0&&ce(S*c+(m-1))):r.key==="ArrowRight"||d==="d"?(r.preventDefault(),m<c-1&&ce(S*c+(m+1))):d==="h"?Ae():d==="z"||r.key==="Backspace"?(Y(!1),e.undoStep()&&(I.play("retract"),o())):d==="r"?(Y(!1),e.clearPath()&&(I.play("undo"),o())):r.key==="Escape"&&(U||W!==null)&&Y(!0)}),window.setInterval(()=>{const r=e.tickElapsed(),d=document.getElementById("yappClock");d&&!e.solved&&!e.isBoardBlocked()&&(d.textContent=fe(r));const n=document.getElementById("yappCountdown");n&&(n.textContent=We(Ue()))},500),vt({mountedDateKey:p,isMidAttempt:()=>!e.solved&&!e.isBoardBlocked()&&e.path.length>1}),o()}const Je=document.getElementById("yapp-app");Je&&zt(Je);
