const lm=()=>{};var kl={};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const nd=function(r){const e=[];let t=0;for(let n=0;n<r.length;n++){let s=r.charCodeAt(n);s<128?e[t++]=s:s<2048?(e[t++]=s>>6|192,e[t++]=s&63|128):(s&64512)===55296&&n+1<r.length&&(r.charCodeAt(n+1)&64512)===56320?(s=65536+((s&1023)<<10)+(r.charCodeAt(++n)&1023),e[t++]=s>>18|240,e[t++]=s>>12&63|128,e[t++]=s>>6&63|128,e[t++]=s&63|128):(e[t++]=s>>12|224,e[t++]=s>>6&63|128,e[t++]=s&63|128)}return e},hm=function(r){const e=[];let t=0,n=0;for(;t<r.length;){const s=r[t++];if(s<128)e[n++]=String.fromCharCode(s);else if(s>191&&s<224){const i=r[t++];e[n++]=String.fromCharCode((s&31)<<6|i&63)}else if(s>239&&s<365){const i=r[t++],o=r[t++],B=r[t++],c=((s&7)<<18|(i&63)<<12|(o&63)<<6|B&63)-65536;e[n++]=String.fromCharCode(55296+(c>>10)),e[n++]=String.fromCharCode(56320+(c&1023))}else{const i=r[t++],o=r[t++];e[n++]=String.fromCharCode((s&15)<<12|(i&63)<<6|o&63)}}return e.join("")},rd={byteToCharMap_:null,charToByteMap_:null,byteToCharMapWebSafe_:null,charToByteMapWebSafe_:null,ENCODED_VALS_BASE:"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",get ENCODED_VALS(){return this.ENCODED_VALS_BASE+"+/="},get ENCODED_VALS_WEBSAFE(){return this.ENCODED_VALS_BASE+"-_."},HAS_NATIVE_SUPPORT:typeof atob=="function",encodeByteArray(r,e){if(!Array.isArray(r))throw Error("encodeByteArray takes an array as a parameter");this.init_();const t=e?this.byteToCharMapWebSafe_:this.byteToCharMap_,n=[];for(let s=0;s<r.length;s+=3){const i=r[s],o=s+1<r.length,B=o?r[s+1]:0,c=s+2<r.length,u=c?r[s+2]:0,h=i>>2,d=(i&3)<<4|B>>4;let g=(B&15)<<2|u>>6,D=u&63;c||(D=64,o||(g=64)),n.push(t[h],t[d],t[g],t[D])}return n.join("")},encodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?btoa(r):this.encodeByteArray(nd(r),e)},decodeString(r,e){return this.HAS_NATIVE_SUPPORT&&!e?atob(r):hm(this.decodeStringToByteArray(r,e))},decodeStringToByteArray(r,e){this.init_();const t=e?this.charToByteMapWebSafe_:this.charToByteMap_,n=[];for(let s=0;s<r.length;){const i=t[r.charAt(s++)],B=s<r.length?t[r.charAt(s)]:0;++s;const u=s<r.length?t[r.charAt(s)]:64;++s;const d=s<r.length?t[r.charAt(s)]:64;if(++s,i==null||B==null||u==null||d==null)throw new fm;const g=i<<2|B>>4;if(n.push(g),u!==64){const D=B<<4&240|u>>2;if(n.push(D),d!==64){const p=u<<6&192|d;n.push(p)}}}return n},init_(){if(!this.byteToCharMap_){this.byteToCharMap_={},this.charToByteMap_={},this.byteToCharMapWebSafe_={},this.charToByteMapWebSafe_={};for(let r=0;r<this.ENCODED_VALS.length;r++)this.byteToCharMap_[r]=this.ENCODED_VALS.charAt(r),this.charToByteMap_[this.byteToCharMap_[r]]=r,this.byteToCharMapWebSafe_[r]=this.ENCODED_VALS_WEBSAFE.charAt(r),this.charToByteMapWebSafe_[this.byteToCharMapWebSafe_[r]]=r,r>=this.ENCODED_VALS_BASE.length&&(this.charToByteMap_[this.ENCODED_VALS_WEBSAFE.charAt(r)]=r,this.charToByteMapWebSafe_[this.ENCODED_VALS.charAt(r)]=r)}}};class fm extends Error{constructor(){super(...arguments),this.name="DecodeBase64StringError"}}const dm=function(r){const e=nd(r);return rd.encodeByteArray(e,!0)},wo=function(r){return dm(r).replace(/\./g,"")},sd=function(r){try{return rd.decodeString(r,!0)}catch(e){console.error("base64Decode failed: ",e)}return null};/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cm(){if(typeof self<"u")return self;if(typeof window<"u")return window;if(typeof global<"u")return global;throw new Error("Unable to locate global object.")}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const pm=()=>Cm().__FIREBASE_DEFAULTS__,gm=()=>{if(typeof process>"u"||typeof kl>"u")return;const r=kl.__FIREBASE_DEFAULTS__;if(r)return JSON.parse(r)},mm=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]|::1)$/i,Em=/^(?:(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)*localhost|127\.0\.0\.1|\[::1\]):(\d{1,5})$/i,Vl=new Set;function Za(r){Vl.has(r)||(Vl.add(r),console.warn(`[@firebase/util] ${r}`))}function _m(r){if(typeof r!="string")return!1;const e=Em.exec(r);if(!e)return!1;const t=Number(e[1]);return t>=1&&t<=65535}function Dm(r){if(!r||typeof r!="object"||Array.isArray(r))return;const e=r;if("forceEnvironment"in e&&(Za("Ignoring `forceEnvironment` in the __FIREBASE_DEFAULTS__ cookie."),delete e.forceEnvironment),"emulatorHosts"in e){const t=typeof location<"u"&&location?location.hostname:document.location?.hostname;if(!t||!mm.test(t))Za(`Ignoring \`emulatorHosts\` in the __FIREBASE_DEFAULTS__ cookie because '${t||"unknown"}' is not a loopback address, so the SDK will connect to production services. Call connect*Emulator() to use the emulators here.`),delete e.emulatorHosts;else if(!e.emulatorHosts||typeof e.emulatorHosts!="object"||Array.isArray(e.emulatorHosts))delete e.emulatorHosts;else{for(const n of Object.keys(e.emulatorHosts)){const s=e.emulatorHosts[n];_m(s)||(Za(`Ignoring \`emulatorHosts.${n}\` in the __FIREBASE_DEFAULTS__ cookie because '${String(s)}' is not a loopback host, so '${n}' will connect to production. Call connect*Emulator() to use an emulator on another host.`),delete e.emulatorHosts[n])}Object.keys(e.emulatorHosts).length===0&&delete e.emulatorHosts}}return Object.keys(e).length>0?e:void 0}const ym=()=>{if(typeof document>"u")return;let r;try{r=document.cookie.match(/__FIREBASE_DEFAULTS__=([^;]+)/)}catch{return}const e=r&&sd(r[1]);return e?Dm(JSON.parse(e)):void 0},ea=()=>{try{return lm()||pm()||gm()||ym()}catch(r){console.info(`Unable to get __FIREBASE_DEFAULTS__ due to: ${r}`);return}},id=r=>ea()?.emulatorHosts?.[r],od=r=>{const e=id(r);if(!e)return;const t=e.lastIndexOf(":");if(t<=0||t+1===e.length)throw new Error(`Invalid host ${e} with no separate hostname and port!`);const n=parseInt(e.substring(t+1),10);return e[0]==="["?[e.substring(1,t-1),n]:[e.substring(0,t),n]},ad=()=>ea()?.config,Bd=r=>ea()?.[`_${r}`];/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wm{constructor(){this.reject=()=>{},this.resolve=()=>{},this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}wrapCallback(e){return(t,n)=>{t?this.reject(t):this.resolve(n),typeof e=="function"&&(this.promise.catch(()=>{}),e.length===1?e(t):e(t,n))}}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Im(r,e){if(r.uid)throw new Error('The "uid" field is no longer supported by mockUserToken. Please use "sub" instead for Firebase Auth User ID.');const t={alg:"none",type:"JWT"},n=e||"demo-project",s=r.iat||0,i=r.sub||r.user_id;if(!i)throw new Error("mockUserToken must contain 'sub' or 'user_id' field!");const o={iss:`https://securetoken.google.com/${n}`,aud:n,iat:s,exp:s+3600,auth_time:s,sub:i,user_id:i,firebase:{sign_in_provider:"custom",identities:{}},...r};return[wo(JSON.stringify(t)),wo(JSON.stringify(o)),""].join(".")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tt(){return typeof navigator<"u"&&typeof navigator.userAgent=="string"?navigator.userAgent:""}function Tm(){return typeof window<"u"&&!!(window.cordova||window.phonegap||window.PhoneGap)&&/ios|iphone|ipod|ipad|android|blackberry|iemobile/i.test(tt())}function Am(){const r=ea()?.forceEnvironment;if(r==="node")return!0;if(r==="browser")return!1;try{return Object.prototype.toString.call(global.process)==="[object process]"}catch{return!1}}function vm(){return typeof navigator<"u"&&navigator.userAgent==="Cloudflare-Workers"}function hc(){const r=typeof chrome=="object"?chrome.runtime:typeof browser=="object"?browser.runtime:void 0;return typeof r=="object"&&r.id!==void 0}function bm(){return typeof navigator=="object"&&navigator.product==="ReactNative"}function Rm(){const r=tt();return r.indexOf("MSIE ")>=0||r.indexOf("Trident/")>=0}function Sm(){return!Am()&&!!navigator.userAgent&&navigator.userAgent.includes("Safari")&&!navigator.userAgent.includes("Chrome")}function fc(){try{return typeof indexedDB=="object"}catch{return!1}}function dc(){return new Promise((r,e)=>{try{let t=!0;const n="validate-browser-context-for-indexeddb-analytics-module",s=self.indexedDB.open(n);s.onsuccess=()=>{s.result.close(),t||self.indexedDB.deleteDatabase(n),r(!0)},s.onupgradeneeded=()=>{t=!1},s.onerror=()=>{e(s.error?.message||"")}}catch(t){e(t)}})}function cd(){return!(typeof navigator>"u"||!navigator.cookieEnabled)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pm="FirebaseError";class yt extends Error{constructor(e,t,n){super(t),this.code=e,this.customData=n,this.name=Pm,Object.setPrototypeOf(this,yt.prototype),Error.captureStackTrace&&Error.captureStackTrace(this,mr.prototype.create)}}class mr{constructor(e,t,n){this.service=e,this.serviceName=t,this.errors=n}create(e,...t){const n=t[0]||{},s=`${this.service}/${e}`,i=this.errors[e],o=i?Nm(i,n):"Error",B=`${this.serviceName}: ${o} (${s}).`;return new yt(s,B,n)}}function Nm(r,e){try{let t=0,n="";for(;t<r.length;){const s=r.indexOf("{$",t);if(s===-1){n+=r.substring(t);break}const i=r.indexOf("}",s+2);if(i===-1){n+=r.substring(t);break}const o=r.substring(s+2,i),B=e[o];n+=r.substring(t,s)+(B!=null?String(B):`<${o}?>`),t=i+1}return n}catch{return r}}function Om(r){for(const e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}function On(r,e){if(r===e)return!0;const t=Object.keys(r),n=Object.keys(e);for(const s of t){if(!n.includes(s))return!1;const i=r[s],o=e[s];if(Ml(i)&&Ml(o)){if(!On(i,o))return!1}else if(i!==o)return!1}for(const s of n)if(!t.includes(s))return!1;return!0}function Ml(r){return r!==null&&typeof r=="object"}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gi(r){const e=[];for(const[t,n]of Object.entries(r))Array.isArray(n)?n.forEach(s=>{e.push(encodeURIComponent(t)+"="+encodeURIComponent(s))}):e.push(encodeURIComponent(t)+"="+encodeURIComponent(n));return e.length?"&"+e.join("&"):""}function Fm(r,e){const t=new Lm(r,e);return t.subscribe.bind(t)}class Lm{constructor(e,t){this.observers=[],this.unsubscribes=[],this.observerCount=0,this.task=Promise.resolve(),this.finalized=!1,this.onNoObservers=t,this.task.then(()=>{e(this)}).catch(n=>{this.error(n)})}next(e){this.forEachObserver(t=>{t.next(e)})}error(e){this.forEachObserver(t=>{t.error(e)}),this.close(e)}complete(){this.forEachObserver(e=>{e.complete()}),this.close()}subscribe(e,t,n){let s;if(e===void 0&&t===void 0&&n===void 0)throw new Error("Missing Observer.");xm(e,["next","error","complete"])?s=e:s={next:e,error:t,complete:n},s.next===void 0&&(s.next=eB),s.error===void 0&&(s.error=eB),s.complete===void 0&&(s.complete=eB);const i=this.unsubscribeOne.bind(this,this.observers.length);return this.finalized&&this.task.then(()=>{try{this.finalError?s.error(this.finalError):s.complete()}catch{}}),this.observers.push(s),i}unsubscribeOne(e){this.observers===void 0||this.observers[e]===void 0||(delete this.observers[e],this.observerCount-=1,this.observerCount===0&&this.onNoObservers!==void 0&&this.onNoObservers(this))}forEachObserver(e){if(!this.finalized)for(let t=0;t<this.observers.length;t++)this.sendOne(t,e)}sendOne(e,t){this.task.then(()=>{if(this.observers!==void 0&&this.observers[e]!==void 0)try{t(this.observers[e])}catch(n){typeof console<"u"&&console.error&&console.error(n)}})}close(e){this.finalized||(this.finalized=!0,e!==void 0&&(this.finalError=e),this.task.then(()=>{this.observers=void 0,this.onNoObservers=void 0}))}}function xm(r,e){if(typeof r!="object"||r===null)return!1;for(const t of e)if(t in r&&typeof r[t]=="function")return!0;return!1}function eB(){}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const km=1e3,Vm=2,Mm=14400*1e3,Gm=.5;function Gl(r,e=km,t=Vm){const n=e*Math.pow(t,r),s=Math.round(Gm*n*(Math.random()-.5)*2);return Math.min(Mm,n+s)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ne(r){return r&&r._delegate?r._delegate:r}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Er(r){try{return(r.startsWith("http://")||r.startsWith("https://")?new URL(r).hostname:r).endsWith(".cloudworkstations.dev")}catch{return!1}}async function Cc(r){return(await fetch(r,{credentials:"include"})).ok}class Pt{constructor(e,t,n){this.name=e,this.instanceFactory=t,this.type=n,this.multipleInstances=!1,this.serviceProps={},this.instantiationMode="LAZY",this.onInstanceCreated=null}setInstantiationMode(e){return this.instantiationMode=e,this}setMultipleInstances(e){return this.multipleInstances=e,this}setServiceProps(e){return this.serviceProps=e,this}setInstanceCreatedCallback(e){return this.onInstanceCreated=e,this}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Xn="[DEFAULT]";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Um{constructor(e,t){this.name=e,this.container=t,this.component=null,this.instances=new Map,this.instancesDeferred=new Map,this.instancesOptions=new Map,this.onInitCallbacks=new Map}get(e){const t=this.normalizeInstanceIdentifier(e);if(!this.instancesDeferred.has(t)){const n=new wm;if(this.instancesDeferred.set(t,n),this.isInitialized(t)||this.shouldAutoInitialize())try{const s=this.getOrInitializeService({instanceIdentifier:t});s&&n.resolve(s)}catch{}}return this.instancesDeferred.get(t).promise}getImmediate(e){const t=this.normalizeInstanceIdentifier(e?.identifier),n=e?.optional??!1;if(this.isInitialized(t)||this.shouldAutoInitialize())try{return this.getOrInitializeService({instanceIdentifier:t})}catch(s){if(n)return null;throw s}else{if(n)return null;throw Error(`Service ${this.name} is not available`)}}getComponent(){return this.component}setComponent(e){if(e.name!==this.name)throw Error(`Mismatching Component ${e.name} for Provider ${this.name}.`);if(this.component)throw Error(`Component for ${this.name} has already been provided`);if(this.component=e,!!this.shouldAutoInitialize()){if(Jm(e))try{this.getOrInitializeService({instanceIdentifier:Xn})}catch{}for(const[t,n]of this.instancesDeferred.entries()){const s=this.normalizeInstanceIdentifier(t);try{const i=this.getOrInitializeService({instanceIdentifier:s});n.resolve(i)}catch{}}}}clearInstance(e=Xn){this.instancesDeferred.delete(e),this.instancesOptions.delete(e),this.instances.delete(e)}async delete(){const e=Array.from(this.instances.values());await Promise.all([...e.filter(t=>"INTERNAL"in t).map(t=>t.INTERNAL.delete()),...e.filter(t=>"_delete"in t).map(t=>t._delete())])}isComponentSet(){return this.component!=null}isInitialized(e=Xn){return this.instances.has(e)}getOptions(e=Xn){return this.instancesOptions.get(e)||{}}initialize(e={}){const{options:t={}}=e,n=this.normalizeInstanceIdentifier(e.instanceIdentifier);if(this.isInitialized(n))throw Error(`${this.name}(${n}) has already been initialized`);if(!this.isComponentSet())throw Error(`Component ${this.name} has not been registered yet`);const s=this.getOrInitializeService({instanceIdentifier:n,options:t});for(const[i,o]of this.instancesDeferred.entries()){const B=this.normalizeInstanceIdentifier(i);n===B&&o.resolve(s)}return s}onInit(e,t){const n=this.normalizeInstanceIdentifier(t),s=this.onInitCallbacks.get(n)??new Set;s.add(e),this.onInitCallbacks.set(n,s);const i=this.instances.get(n);return i&&e(i,n),()=>{s.delete(e)}}invokeOnInitCallbacks(e,t){const n=this.onInitCallbacks.get(t);if(n)for(const s of n)try{s(e,t)}catch{}}getOrInitializeService({instanceIdentifier:e,options:t={}}){let n=this.instances.get(e);if(!n&&this.component&&(n=this.component.instanceFactory(this.container,{instanceIdentifier:Hm(e),options:t}),this.instances.set(e,n),this.instancesOptions.set(e,t),this.invokeOnInitCallbacks(n,e),this.component.onInstanceCreated))try{this.component.onInstanceCreated(this.container,e,n)}catch{}return n||null}normalizeInstanceIdentifier(e=Xn){return this.component?this.component.multipleInstances?e:Xn:e}shouldAutoInitialize(){return!!this.component&&this.component.instantiationMode!=="EXPLICIT"}}function Hm(r){return r===Xn?void 0:r}function Jm(r){return r.instantiationMode==="EAGER"}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jm{constructor(e){this.name=e,this.providers=new Map}addComponent(e){const t=this.getProvider(e.name);if(t.isComponentSet())throw new Error(`Component ${e.name} has already been registered with ${this.name}`);t.setComponent(e)}addOrOverwriteComponent(e){this.getProvider(e.name).isComponentSet()&&this.providers.delete(e.name),this.addComponent(e)}getProvider(e){if(this.providers.has(e))return this.providers.get(e);const t=new Um(e,this);return this.providers.set(e,t),t}getProviders(){return Array.from(this.providers.values())}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ul;(function(r){r.LAZY="LAZY",r.EAGER="EAGER",r.EXPLICIT="EXPLICIT"})(Ul||(Ul={}));var Hl;(function(r){r.PUBLIC="PUBLIC",r.PRIVATE="PRIVATE",r.VERSION="VERSION"})(Hl||(Hl={}));/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var le;(function(r){r[r.DEBUG=0]="DEBUG",r[r.VERBOSE=1]="VERBOSE",r[r.INFO=2]="INFO",r[r.WARN=3]="WARN",r[r.ERROR=4]="ERROR",r[r.SILENT=5]="SILENT"})(le||(le={}));const Km={debug:le.DEBUG,verbose:le.VERBOSE,info:le.INFO,warn:le.WARN,error:le.ERROR,silent:le.SILENT},qm=le.INFO,zm={[le.DEBUG]:"log",[le.VERBOSE]:"log",[le.INFO]:"info",[le.WARN]:"warn",[le.ERROR]:"error"},$m=(r,e,...t)=>{if(e<r.logLevel)return;const n=new Date().toISOString(),s=zm[e];if(s)console[s](`[${n}]  ${r.name}:`,...t);else throw new Error(`Attempted to log a message with an invalid logType (value: ${e})`)};class ta{constructor(e){this.name=e,this._logLevel=qm,this._logHandler=$m,this._userLogHandler=null}get logLevel(){return this._logLevel}set logLevel(e){if(!(e in le))throw new TypeError(`Invalid value "${e}" assigned to \`logLevel\``);this._logLevel=e}setLogLevel(e){this._logLevel=typeof e=="string"?Km[e]:e}get logHandler(){return this._logHandler}set logHandler(e){if(typeof e!="function")throw new TypeError("Value assigned to `logHandler` must be a function");this._logHandler=e}get userLogHandler(){return this._userLogHandler}set userLogHandler(e){this._userLogHandler=e}debug(...e){this._userLogHandler&&this._userLogHandler(this,le.DEBUG,...e),this._logHandler(this,le.DEBUG,...e)}log(...e){this._userLogHandler&&this._userLogHandler(this,le.VERBOSE,...e),this._logHandler(this,le.VERBOSE,...e)}info(...e){this._userLogHandler&&this._userLogHandler(this,le.INFO,...e),this._logHandler(this,le.INFO,...e)}warn(...e){this._userLogHandler&&this._userLogHandler(this,le.WARN,...e),this._logHandler(this,le.WARN,...e)}error(...e){this._userLogHandler&&this._userLogHandler(this,le.ERROR,...e),this._logHandler(this,le.ERROR,...e)}}const Wm=(r,e)=>e.some(t=>r instanceof t);let Jl,jl;function Qm(){return Jl||(Jl=[IDBDatabase,IDBObjectStore,IDBIndex,IDBCursor,IDBTransaction])}function Ym(){return jl||(jl=[IDBCursor.prototype.advance,IDBCursor.prototype.continue,IDBCursor.prototype.continuePrimaryKey])}const ud=new WeakMap,bB=new WeakMap,ld=new WeakMap,tB=new WeakMap,pc=new WeakMap;function Xm(r){const e=new Promise((t,n)=>{const s=()=>{r.removeEventListener("success",i),r.removeEventListener("error",o)},i=()=>{t(vn(r.result)),s()},o=()=>{n(r.error),s()};r.addEventListener("success",i),r.addEventListener("error",o)});return e.then(t=>{t instanceof IDBCursor&&ud.set(t,r)}).catch(()=>{}),pc.set(e,r),e}function Zm(r){if(bB.has(r))return;const e=new Promise((t,n)=>{const s=()=>{r.removeEventListener("complete",i),r.removeEventListener("error",o),r.removeEventListener("abort",o)},i=()=>{t(),s()},o=()=>{n(r.error||new DOMException("AbortError","AbortError")),s()};r.addEventListener("complete",i),r.addEventListener("error",o),r.addEventListener("abort",o)});bB.set(r,e)}let RB={get(r,e,t){if(r instanceof IDBTransaction){if(e==="done")return bB.get(r);if(e==="objectStoreNames")return r.objectStoreNames||ld.get(r);if(e==="store")return t.objectStoreNames[1]?void 0:t.objectStore(t.objectStoreNames[0])}return vn(r[e])},set(r,e,t){return r[e]=t,!0},has(r,e){return r instanceof IDBTransaction&&(e==="done"||e==="store")?!0:e in r}};function eE(r){RB=r(RB)}function tE(r){return r===IDBDatabase.prototype.transaction&&!("objectStoreNames"in IDBTransaction.prototype)?function(e,...t){const n=r.call(nB(this),e,...t);return ld.set(n,e.sort?e.sort():[e]),vn(n)}:Ym().includes(r)?function(...e){return r.apply(nB(this),e),vn(ud.get(this))}:function(...e){return vn(r.apply(nB(this),e))}}function nE(r){return typeof r=="function"?tE(r):(r instanceof IDBTransaction&&Zm(r),Wm(r,Qm())?new Proxy(r,RB):r)}function vn(r){if(r instanceof IDBRequest)return Xm(r);if(tB.has(r))return tB.get(r);const e=nE(r);return e!==r&&(tB.set(r,e),pc.set(e,r)),e}const nB=r=>pc.get(r);function hd(r,e,{blocked:t,upgrade:n,blocking:s,terminated:i}={}){const o=indexedDB.open(r,e),B=vn(o);return n&&o.addEventListener("upgradeneeded",c=>{n(vn(o.result),c.oldVersion,c.newVersion,vn(o.transaction),c)}),t&&o.addEventListener("blocked",c=>t(c.oldVersion,c.newVersion,c)),B.then(c=>{i&&c.addEventListener("close",()=>i()),s&&c.addEventListener("versionchange",u=>s(u.oldVersion,u.newVersion,u))}).catch(()=>{}),B}const rE=["get","getKey","getAll","getAllKeys","count"],sE=["put","add","delete","clear"],rB=new Map;function Kl(r,e){if(!(r instanceof IDBDatabase&&!(e in r)&&typeof e=="string"))return;if(rB.get(e))return rB.get(e);const t=e.replace(/FromIndex$/,""),n=e!==t,s=sE.includes(t);if(!(t in(n?IDBIndex:IDBObjectStore).prototype)||!(s||rE.includes(t)))return;const i=async function(o,...B){const c=this.transaction(o,s?"readwrite":"readonly");let u=c.store;return n&&(u=u.index(B.shift())),(await Promise.all([u[t](...B),s&&c.done]))[0]};return rB.set(e,i),i}eE(r=>({...r,get:(e,t,n)=>Kl(e,t)||r.get(e,t,n),has:(e,t)=>!!Kl(e,t)||r.has(e,t)}));/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class iE{constructor(e){this.container=e}getPlatformInfoString(){return this.container.getProviders().map(t=>{if(oE(t)){const n=t.getImmediate();return`${n.library}/${n.version}`}else return null}).filter(t=>t).join(" ")}}function oE(r){return r.getComponent()?.type==="VERSION"}const SB="@firebase/app",ql="0.16.8";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zt=new ta("@firebase/app"),aE="@firebase/app-compat",BE="@firebase/analytics-compat",cE="@firebase/analytics",uE="@firebase/app-check-compat",lE="@firebase/app-check",hE="@firebase/auth",fE="@firebase/auth-compat",dE="@firebase/crashlytics",CE="@firebase/database",pE="@firebase/data-connect",gE="@firebase/database-compat",mE="@firebase/functions",EE="@firebase/functions-compat",_E="@firebase/installations",DE="@firebase/installations-compat",yE="@firebase/messaging",wE="@firebase/messaging-compat",IE="@firebase/performance",TE="@firebase/performance-compat",AE="@firebase/remote-config",vE="@firebase/remote-config-compat",bE="@firebase/storage",RE="@firebase/storage-compat",SE="@firebase/firestore",PE="@firebase/ai",NE="@firebase/firestore-compat",OE="firebase",FE="13.5.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const PB="[DEFAULT]",LE={[SB]:"fire-core",[aE]:"fire-core-compat",[cE]:"fire-analytics",[BE]:"fire-analytics-compat",[lE]:"fire-app-check",[uE]:"fire-app-check-compat",[hE]:"fire-auth",[fE]:"fire-auth-compat",[dE]:"fire-cls",[CE]:"fire-rtdb",[pE]:"fire-data-connect",[gE]:"fire-rtdb-compat",[mE]:"fire-fn",[EE]:"fire-fn-compat",[_E]:"fire-iid",[DE]:"fire-iid-compat",[yE]:"fire-fcm",[wE]:"fire-fcm-compat",[IE]:"fire-perf",[TE]:"fire-perf-compat",[AE]:"fire-rc",[vE]:"fire-rc-compat",[bE]:"fire-gcs",[RE]:"fire-gcs-compat",[SE]:"fire-fst",[NE]:"fire-fst-compat",[PE]:"fire-vertex","fire-js":"fire-js",[OE]:"fire-js-all"};/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ks=new Map,xE=new Map,NB=new Map;function zl(r,e){try{r.container.addComponent(e)}catch(t){zt.debug(`Component ${e.name} failed to register with FirebaseApp ${r.name}`,t)}}function Lt(r){const e=r.name;if(NB.has(e))return zt.debug(`There were multiple attempts to register component ${e}.`),!1;NB.set(e,r);for(const t of Ks.values())zl(t,r);for(const t of xE.values())zl(t,r);return!0}function Jn(r,e){const t=r.container.getProvider("heartbeat").getImmediate({optional:!0});return t&&t.triggerHeartbeat(),r.container.getProvider(e)}function vt(r){return r==null?!1:r.settings!==void 0}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const kE={"no-app":"No Firebase App '{$appName}' has been created - call initializeApp() first","bad-app-name":"Illegal App name: '{$appName}'","duplicate-app":"Firebase App named '{$appName}' already exists with different {$mismatchedParam}. Existing: '{$oldValue}'. New: '{$newValue}'.","app-deleted":"Firebase App named '{$appName}' already deleted","server-app-deleted":"Firebase Server App has been deleted","no-options":"Need to provide options, when not being deployed to hosting via source.","invalid-app-argument":"firebase.{$appName}() takes either no argument or a Firebase App instance.","invalid-log-argument":"First argument to `onLog` must be null or a function.","idb-open":"Error thrown when opening IndexedDB. Original error: {$originalErrorMessage}.","idb-get":"Error thrown when reading from IndexedDB. Original error: {$originalErrorMessage}.","idb-set":"Error thrown when writing to IndexedDB. Original error: {$originalErrorMessage}.","idb-delete":"Error thrown when deleting from IndexedDB. Original error: {$originalErrorMessage}.","finalization-registry-not-supported":"FirebaseServerApp deleteOnDeref field defined but the JS runtime does not support FinalizationRegistry.","invalid-server-app-environment":"FirebaseServerApp is not for use in browser environments."},Zt=new mr("app","Firebase",kE);/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class VE{constructor(e,t,n){this._isDeleted=!1,this._options={...e},this._config={...t},this._name=t.name,this._automaticDataCollectionEnabled=t.automaticDataCollectionEnabled,this._container=n,this.container.addComponent(new Pt("app",()=>this,"PUBLIC"))}get automaticDataCollectionEnabled(){return this.checkDestroyed(),this._automaticDataCollectionEnabled}set automaticDataCollectionEnabled(e){this.checkDestroyed(),this._automaticDataCollectionEnabled=e}get name(){return this.checkDestroyed(),this._name}get options(){return this.checkDestroyed(),this._options}get config(){return this.checkDestroyed(),this._config}get container(){return this._container}get isDeleted(){return this._isDeleted}set isDeleted(e){this._isDeleted=e}checkDestroyed(){if(this.isDeleted)throw Zt.create("app-deleted",{appName:this._name})}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Zr=FE;function fd(r,e={}){let t=r;typeof e!="object"&&(e={name:e});const n={name:PB,automaticDataCollectionEnabled:!0,...e},s=n.name;if(typeof s!="string"||!s)throw Zt.create("bad-app-name",{appName:String(s)});if(t||(t=ad()),!t)throw Zt.create("no-options");const i=Ks.get(s);if(i)if(On(t,i.options)){if(On(n,i.config))return i;throw Zt.create("duplicate-app",{appName:s,mismatchedParam:"config",oldValue:JSON.stringify(i.config),newValue:JSON.stringify(n)})}else throw Zt.create("duplicate-app",{appName:s,mismatchedParam:"options",oldValue:JSON.stringify(i.options),newValue:JSON.stringify(t)});const o=new jm(s);for(const c of NB.values())o.addComponent(c);const B=new VE(t,n,o);return Ks.set(s,B),B}function mi(r=PB){const e=Ks.get(r);if(!e&&r===PB&&ad())return fd();if(!e)throw Zt.create("no-app",{appName:r});return e}function ME(){return Array.from(Ks.values())}function ht(r,e,t){let n=LE[r]??r;t&&(n+=`-${t}`);const s=n.match(/\s|\//),i=e.match(/\s|\//);if(s||i){const o=[`Unable to register library "${n}" with version "${e}":`];s&&o.push(`library name "${n}" contains illegal characters (whitespace or "/")`),s&&i&&o.push("and"),i&&o.push(`version name "${e}" contains illegal characters (whitespace or "/")`),zt.warn(o.join(" "));return}Lt(new Pt(`${n}-version`,()=>({library:n,version:e}),"VERSION"))}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const GE="firebase-heartbeat-database",UE=1,qs="firebase-heartbeat-store";let sB=null;function dd(){return sB||(sB=hd(GE,UE,{upgrade:(r,e)=>{switch(e){case 0:try{r.createObjectStore(qs)}catch(t){console.warn(t)}}}}).catch(r=>{throw Zt.create("idb-open",{originalErrorMessage:r.message})})),sB}async function HE(r){try{const t=(await dd()).transaction(qs),n=await t.objectStore(qs).get(Cd(r));return await t.done,n}catch(e){if(e instanceof yt)zt.warn(e.message);else{const t=Zt.create("idb-get",{originalErrorMessage:e?.message});zt.warn(t.message)}}}async function $l(r,e){try{const n=(await dd()).transaction(qs,"readwrite");await n.objectStore(qs).put(e,Cd(r)),await n.done}catch(t){if(t instanceof yt)zt.warn(t.message);else{const n=Zt.create("idb-set",{originalErrorMessage:t?.message});zt.warn(n.message)}}}function Cd(r){return`${r.name}!${r.options.appId}`}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const JE=1024,jE=30;class KE{constructor(e){this.container=e,this._heartbeatsCache=null;const t=this.container.getProvider("app").getImmediate();this._storage=new zE(t),this._heartbeatsCachePromise=this._storage.read().then(n=>(this._heartbeatsCache=n,n))}async triggerHeartbeat(){try{const t=this.container.getProvider("platform-logger").getImmediate().getPlatformInfoString(),n=Wl();if(this._heartbeatsCache?.heartbeats==null&&(this._heartbeatsCache=await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null)||this._heartbeatsCache.lastSentHeartbeatDate===n||this._heartbeatsCache.heartbeats.some(s=>s.date===n))return;if(this._heartbeatsCache.heartbeats.push({date:n,agent:t}),this._heartbeatsCache.heartbeats.length>jE){const s=$E(this._heartbeatsCache.heartbeats);this._heartbeatsCache.heartbeats.splice(s,1)}return this._storage.overwrite(this._heartbeatsCache)}catch(e){zt.warn(e)}}async getHeartbeatsHeader(){try{if(this._heartbeatsCache===null&&await this._heartbeatsCachePromise,this._heartbeatsCache?.heartbeats==null||this._heartbeatsCache.heartbeats.length===0)return"";const e=Wl(),{heartbeatsToSend:t,unsentEntries:n}=qE(this._heartbeatsCache.heartbeats),s=wo(JSON.stringify({version:2,heartbeats:t}));return this._heartbeatsCache.lastSentHeartbeatDate=e,n.length>0?(this._heartbeatsCache.heartbeats=n,await this._storage.overwrite(this._heartbeatsCache)):(this._heartbeatsCache.heartbeats=[],this._storage.overwrite(this._heartbeatsCache)),s}catch(e){return zt.warn(e),""}}}function Wl(){return new Date().toISOString().substring(0,10)}function qE(r,e=JE){const t=[];let n=r.slice();for(const s of r){const i=t.find(o=>o.agent===s.agent);if(i){if(i.dates.push(s.date),Ql(t)>e){i.dates.pop();break}}else if(t.push({agent:s.agent,dates:[s.date]}),Ql(t)>e){t.pop();break}n=n.slice(1)}return{heartbeatsToSend:t,unsentEntries:n}}class zE{constructor(e){this.app=e,this._canUseIndexedDBPromise=this.runIndexedDBEnvironmentCheck()}async runIndexedDBEnvironmentCheck(){return fc()?dc().then(()=>!0).catch(()=>!1):!1}async read(){if(await this._canUseIndexedDBPromise){const t=await HE(this.app);return t?.heartbeats?t:{heartbeats:[]}}else return{heartbeats:[]}}async overwrite(e){if(await this._canUseIndexedDBPromise){const n=await this.read();return $l(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:e.heartbeats})}else return}async add(e){if(await this._canUseIndexedDBPromise){const n=await this.read();return $l(this.app,{lastSentHeartbeatDate:e.lastSentHeartbeatDate??n.lastSentHeartbeatDate,heartbeats:[...n.heartbeats,...e.heartbeats]})}else return}}function Ql(r){return wo(JSON.stringify({version:2,heartbeats:r})).length}function $E(r){if(r.length===0)return-1;let e=0,t=r[0].date;for(let n=1;n<r.length;n++)r[n].date<t&&(t=r[n].date,e=n);return e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function WE(r){Lt(new Pt("platform-logger",e=>new iE(e),"PRIVATE")),Lt(new Pt("heartbeat",e=>new KE(e),"PRIVATE")),ht(SB,ql,r),ht(SB,ql,"esm2020"),ht("fire-js","")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const OB="firebase-js-sdk-policy",QE=["https://www.googletagmanager.com/gtag/js","https://apis.google.com/js/api.js","https://www.google.com/recaptcha/api.js","https://www.google.com/recaptcha/enterprise.js"];let $i,pd=!1;function gd(r){if(!QE.some(t=>r.startsWith(t)&&(r.length===t.length||r.charAt(t.length)==="?")))throw new TypeError(`Firebase: Refusing to load untrusted script URL: ${r}`);return r}function YE(){if($i===void 0){$i=null;const r=typeof window<"u"?window.trustedTypes:void 0;if(r?.createPolicy)try{$i=r.createPolicy(OB,{createScriptURL:gd})}catch{pd=!0}}return $i}function md(r,e){gd(e);const t=YE();if(t){r.src=t.createScriptURL(e);return}try{r.src=e}catch(n){throw pd&&zt.error(`Unable to load ${e} because this page requires Trusted Types for scripts but does not allow the "${OB}" Trusted Types policy. To fix this, add "${OB}" to the trusted-types directive of the page's Content-Security-Policy.`),n}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */WE("");const Ed="@firebase/installations",gc="0.6.25";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const _d=1e4,Dd=`w:${gc}`,yd="FIS_v2",XE="https://firebaseinstallations.googleapis.com/v1",ZE=3600*1e3,e_="installations",t_="Installations";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const n_={"missing-app-config-values":'Missing App configuration value: "{$valueName}"',"not-registered":"Firebase Installation is not registered.","installation-not-found":"Firebase Installation not found.","request-failed":'{$requestName} request failed with error "{$serverCode} {$serverStatus}: {$serverMessage}"',"app-offline":"Could not process request. Application offline.","delete-pending-registration":"Can't delete installation while there is a pending registration request."},ur=new mr(e_,t_,n_);function wd(r){return r instanceof yt&&r.code.includes("request-failed")}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Id({projectId:r}){return`${XE}/projects/${r}/installations`}function Td(r){return{token:r.token,requestStatus:2,expiresIn:s_(r.expiresIn),creationTime:Date.now()}}async function Ad(r,e){const n=(await e.json()).error;return ur.create("request-failed",{requestName:r,serverCode:n.code,serverMessage:n.message,serverStatus:n.status})}function vd({apiKey:r}){return new Headers({"Content-Type":"application/json",Accept:"application/json","x-goog-api-key":r})}function r_(r,{refreshToken:e}){const t=vd(r);return t.append("Authorization",i_(e)),t}async function bd(r){const e=await r();return e.status>=500&&e.status<600?r():e}function s_(r){return Number(r.replace("s","000"))}function i_(r){return`${yd} ${r}`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function o_({appConfig:r,heartbeatServiceProvider:e},{fid:t}){const n=Id(r),s=vd(r),i=e.getImmediate({optional:!0});if(i){const u=await i.getHeartbeatsHeader();u&&s.append("x-firebase-client",u)}const o={fid:t,authVersion:yd,appId:r.appId,sdkVersion:Dd},B={method:"POST",headers:s,body:JSON.stringify(o)},c=await bd(()=>fetch(n,B));if(c.ok){const u=await c.json();return{fid:u.fid||t,registrationStatus:2,refreshToken:u.refreshToken,authToken:Td(u.authToken)}}else throw await Ad("Create Installation",c)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Rd(r){return new Promise(e=>{setTimeout(e,r)})}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function a_(r){return btoa(String.fromCharCode(...r)).replace(/\+/g,"-").replace(/\//g,"_")}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const B_=/^[cdef][\w-]{21}$/,FB="";function c_(){try{const r=new Uint8Array(17);(self.crypto||self.msCrypto).getRandomValues(r),r[0]=112+r[0]%16;const t=u_(r);return B_.test(t)?t:FB}catch{return FB}}function u_(r){return a_(r).substr(0,22)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function na(r){return`${r.appName}!${r.appId}`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Sd=new Map;function Pd(r,e){const t=na(r);Nd(t,e),l_(t,e)}function Nd(r,e){const t=Sd.get(r);if(t)for(const n of t)n(e)}function l_(r,e){const t=h_();t&&t.postMessage({key:r,fid:e}),f_()}let nr=null;function h_(){return!nr&&"BroadcastChannel"in self&&(nr=new BroadcastChannel("[Firebase] FID Change"),nr.onmessage=r=>{Nd(r.data.key,r.data.fid)}),nr}function f_(){Sd.size===0&&nr&&(nr.close(),nr=null)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const d_="firebase-installations-database",C_=1,lr="firebase-installations-store";let iB=null;function mc(){return iB||(iB=hd(d_,C_,{upgrade:(r,e)=>{switch(e){case 0:r.createObjectStore(lr)}}})),iB}async function Io(r,e){const t=na(r),s=(await mc()).transaction(lr,"readwrite"),i=s.objectStore(lr),o=await i.get(t);return await i.put(e,t),await s.done,(!o||o.fid!==e.fid)&&Pd(r,e.fid),e}async function Od(r){const e=na(r),n=(await mc()).transaction(lr,"readwrite");await n.objectStore(lr).delete(e),await n.done}async function ra(r,e){const t=na(r),s=(await mc()).transaction(lr,"readwrite"),i=s.objectStore(lr),o=await i.get(t),B=e(o);return B===void 0?await i.delete(t):await i.put(B,t),await s.done,B&&(!o||o.fid!==B.fid)&&Pd(r,B.fid),B}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Ec(r){let e;const t=await ra(r.appConfig,n=>{const s=p_(n),i=g_(r,s);return e=i.registrationPromise,i.installationEntry});return t.fid===FB?{installationEntry:await e}:{installationEntry:t,registrationPromise:e}}function p_(r){const e=r||{fid:c_(),registrationStatus:0};return Fd(e)}function g_(r,e){if(e.registrationStatus===0){if(!navigator.onLine){const s=Promise.reject(ur.create("app-offline"));return{installationEntry:e,registrationPromise:s}}const t={fid:e.fid,registrationStatus:1,registrationTime:Date.now()},n=m_(r,t);return{installationEntry:t,registrationPromise:n}}else return e.registrationStatus===1?{installationEntry:e,registrationPromise:E_(r)}:{installationEntry:e}}async function m_(r,e){try{const t=await o_(r,e);return Io(r.appConfig,t)}catch(t){throw wd(t)&&t.customData.serverCode===409?await Od(r.appConfig):await Io(r.appConfig,{fid:e.fid,registrationStatus:0}),t}}async function E_(r){let e=await Yl(r.appConfig);for(;e.registrationStatus===1;)await Rd(100),e=await Yl(r.appConfig);if(e.registrationStatus===0){const{installationEntry:t,registrationPromise:n}=await Ec(r);return n||t}return e}function Yl(r){return ra(r,e=>{if(!e)throw ur.create("installation-not-found");return Fd(e)})}function Fd(r){return __(r)?{fid:r.fid,registrationStatus:0}:r}function __(r){return r.registrationStatus===1&&r.registrationTime+_d<Date.now()}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function D_({appConfig:r,heartbeatServiceProvider:e},t){const n=y_(r,t),s=r_(r,t),i=e.getImmediate({optional:!0});if(i){const u=await i.getHeartbeatsHeader();u&&s.append("x-firebase-client",u)}const o={installation:{sdkVersion:Dd,appId:r.appId}},B={method:"POST",headers:s,body:JSON.stringify(o)},c=await bd(()=>fetch(n,B));if(c.ok){const u=await c.json();return Td(u)}else throw await Ad("Generate Auth Token",c)}function y_(r,{fid:e}){return`${Id(r)}/${e}/authTokens:generate`}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function _c(r,e=!1){let t;const n=await ra(r.appConfig,i=>{if(!Ld(i))throw ur.create("not-registered");const o=i.authToken;if(!e&&T_(o))return i;if(o.requestStatus===1)return t=w_(r,e),i;{if(!navigator.onLine)throw ur.create("app-offline");const B=v_(i);return t=I_(r,B),B}});return t?await t:n.authToken}async function w_(r,e){let t=await Xl(r.appConfig);for(;t.authToken.requestStatus===1;)await Rd(100),t=await Xl(r.appConfig);const n=t.authToken;return n.requestStatus===0?_c(r,e):n}function Xl(r){return ra(r,e=>{if(!Ld(e))throw ur.create("not-registered");const t=e.authToken;return b_(t)?{...e,authToken:{requestStatus:0}}:e})}async function I_(r,e){try{const t=await D_(r,e),n={...e,authToken:t};return await Io(r.appConfig,n),t}catch(t){if(wd(t)&&(t.customData.serverCode===401||t.customData.serverCode===404))await Od(r.appConfig);else{const n={...e,authToken:{requestStatus:0}};await Io(r.appConfig,n)}throw t}}function Ld(r){return r!==void 0&&r.registrationStatus===2}function T_(r){return r.requestStatus===2&&!A_(r)}function A_(r){const e=Date.now();return e<r.creationTime||r.creationTime+r.expiresIn<e+ZE}function v_(r){const e={requestStatus:1,requestTime:Date.now()};return{...r,authToken:e}}function b_(r){return r.requestStatus===1&&r.requestTime+_d<Date.now()}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function R_(r){const e=r,{installationEntry:t,registrationPromise:n}=await Ec(e);return n?n.catch(console.error):_c(e).catch(console.error),t.fid}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function S_(r,e=!1){const t=r;return await P_(t),(await _c(t,e)).token}async function P_(r){const{registrationPromise:e}=await Ec(r);e&&await e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function N_(r){if(!r||!r.options)throw oB("App Configuration");if(!r.name)throw oB("App Name");const e=["projectId","apiKey","appId"];for(const t of e)if(!r.options[t])throw oB(t);return{appName:r.name,projectId:r.options.projectId,apiKey:r.options.apiKey,appId:r.options.appId}}function oB(r){return ur.create("missing-app-config-values",{valueName:r})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const xd="installations",O_="installations-internal",F_=r=>{const e=r.getProvider("app").getImmediate(),t=N_(e),n=Jn(e,"heartbeat");return{app:e,appConfig:t,heartbeatServiceProvider:n,_delete:()=>Promise.resolve()}},L_=r=>{const e=r.getProvider("app").getImmediate(),t=Jn(e,xd).getImmediate();return{getId:()=>R_(t),getToken:s=>S_(t,s)}};function x_(){Lt(new Pt(xd,F_,"PUBLIC")),Lt(new Pt(O_,L_,"PRIVATE"))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */x_();ht(Ed,gc);ht(Ed,gc,"esm2020");/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const To="analytics",k_="firebase_id",V_="origin",M_=60*1e3,G_="https://firebase.googleapis.com/v1alpha/projects/-/apps/{app-id}/webConfig",kd="https://www.googletagmanager.com/gtag/js";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const et=new ta("@firebase/analytics");/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Vd(r){return Promise.all(r.map(e=>e.catch(t=>t)))}function U_(r,e){const t=document.createElement("script");md(t,`${kd}?l=${r}&id=${e}`),t.async=!0,document.head.appendChild(t)}function H_(r){let e=[];return Array.isArray(window[r])?e=window[r]:window[r]=e,e}async function J_(r,e,t,n,s,i){const o=n[s];try{if(o)await e[o];else{const c=(await Vd(t)).find(u=>u.measurementId===s);c&&await e[c.appId]}}catch(B){et.error(B)}r("config",s,i)}async function j_(r,e,t,n,s){try{let i=[];if(s&&s.send_to){let o=s.send_to;Array.isArray(o)||(o=[o]);const B=await Vd(t);for(const c of o){const u=B.find(d=>d.measurementId===c),h=u&&e[u.appId];if(h)i.push(h);else{i=[];break}}}i.length===0&&(i=Object.values(e)),await Promise.all(i),r("event",n,s||{})}catch(i){et.error(i)}}function K_(r,e,t,n){async function s(i,...o){try{if(i==="event"){const[B,c]=o;await j_(r,e,t,B,c)}else if(i==="config"){const[B,c]=o;await J_(r,e,t,n,B,c)}else if(i==="consent"){const[B,c]=o;r("consent",B,c)}else if(i==="get"){const[B,c,u]=o;r("get",B,c,u)}else if(i==="set"){const[B]=o;r("set",B)}else r(i,...o)}catch(B){et.error(B)}}return s}function q_(r,e,t,n,s){let i=function(...o){window[n].push(arguments)};return window[s]&&typeof window[s]=="function"&&(i=window[s]),window[s]=K_(i,r,e,t),{gtagCore:i,wrappedGtag:window[s]}}function z_(r){const e=window.document.getElementsByTagName("script");for(const t of Object.values(e))if(t.src&&t.src.includes(kd)&&t.src.includes(r))return t;return null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const $_={"already-exists":"A Firebase Analytics instance with the appId {$id}  already exists. Only one Firebase Analytics instance can be created for each appId.","already-initialized":"initializeAnalytics() cannot be called again with different options than those it was initially called with. It can be called again with the same options to return the existing instance, or getAnalytics() can be used to get a reference to the already-initialized instance.","already-initialized-settings":"Firebase Analytics has already been initialized.settings() must be called before initializing any Analytics instanceor it will have no effect.","interop-component-reg-failed":"Firebase Analytics Interop Component failed to instantiate: {$reason}","invalid-analytics-context":"Firebase Analytics is not supported in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","indexeddb-unavailable":"IndexedDB unavailable or restricted in this environment. Wrap initialization of analytics in analytics.isSupported() to prevent initialization in unsupported environments. Details: {$errorInfo}","fetch-throttle":"The config fetch request timed out while in an exponential backoff state. Unix timestamp in milliseconds when fetch request throttling ends: {$throttleEndTimeMillis}.","config-fetch-failed":"Dynamic config fetch failed: [{$httpStatus}] {$responseMessage}","no-api-key":'The "apiKey" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid API key.',"no-app-id":'The "appId" field is empty in the local Firebase config. Firebase Analytics requires this field tocontain a valid app ID.',"no-client-id":'The "client_id" field is empty.'},Rt=new mr("analytics","Analytics",$_);/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const W_=30,Q_=1e3;class Y_{constructor(e={},t=Q_){this.throttleMetadata=e,this.intervalMillis=t}getThrottleMetadata(e){return this.throttleMetadata[e]}setThrottleMetadata(e,t){this.throttleMetadata[e]=t}deleteThrottleMetadata(e){delete this.throttleMetadata[e]}}const Md=new Y_;function X_(r){return new Headers({Accept:"application/json","x-goog-api-key":r})}async function Z_(r){const{appId:e,apiKey:t}=r,n={method:"GET",headers:X_(t)},s=G_.replace("{app-id}",e),i=await fetch(s,n);if(i.status!==200&&i.status!==304){let o="";try{const B=await i.json();B.error?.message&&(o=B.error.message)}catch{}throw Rt.create("config-fetch-failed",{httpStatus:i.status,responseMessage:o})}return i.json()}async function eD(r,e=Md,t){const{appId:n,apiKey:s,measurementId:i}=r.options;if(!n)throw Rt.create("no-app-id");if(!s){if(i)return{measurementId:i,appId:n};throw Rt.create("no-api-key")}const o=e.getThrottleMetadata(n)||{backoffCount:0,throttleEndTimeMillis:Date.now()},B=new rD;return setTimeout(async()=>{B.abort()},M_),Gd({appId:n,apiKey:s,measurementId:i},o,B,e)}async function Gd(r,{throttleEndTimeMillis:e,backoffCount:t},n,s=Md){const{appId:i,measurementId:o}=r;try{await tD(n,e)}catch(B){if(o)return et.warn(`Timed out fetching this Firebase app's measurement ID from the server. Falling back to the measurement ID ${o} provided in the "measurementId" field in the local Firebase config. [${B?.message}]`),{appId:i,measurementId:o};throw B}try{const B=await Z_(r);return s.deleteThrottleMetadata(i),B}catch(B){const c=B;if(!nD(c)){if(s.deleteThrottleMetadata(i),o)return et.warn(`Failed to fetch this Firebase app's measurement ID from the server. Falling back to the measurement ID ${o} provided in the "measurementId" field in the local Firebase config. [${c?.message}]`),{appId:i,measurementId:o};throw B}const u=Number(c?.customData?.httpStatus)===503?Gl(t,s.intervalMillis,W_):Gl(t,s.intervalMillis),h={throttleEndTimeMillis:Date.now()+u,backoffCount:t+1};return s.setThrottleMetadata(i,h),et.debug(`Calling attemptFetch again in ${u} millis`),Gd(r,h,n,s)}}function tD(r,e){return new Promise((t,n)=>{const s=Math.max(e-Date.now(),0),i=setTimeout(t,s);r.addEventListener(()=>{clearTimeout(i),n(Rt.create("fetch-throttle",{throttleEndTimeMillis:e}))})})}function nD(r){if(!(r instanceof yt)||!r.customData)return!1;const e=Number(r.customData.httpStatus);return e===429||e===500||e===503||e===504}class rD{constructor(){this.listeners=[]}addEventListener(e){this.listeners.push(e)}abort(){this.listeners.forEach(e=>e())}}async function sD(r,e,t,n,s){if(s&&s.global){r("event",t,n);return}else{const i=await e,o={...n,send_to:i};r("event",t,o)}}async function iD(r,e,t,n){{const s=await e;r("config",s,{update:!0,user_id:t})}}async function oD(r,e,t,n){if(n&&n.global){const s={};for(const i of Object.keys(t))s[`user_properties.${i}`]=t[i];return r("set",s),Promise.resolve()}else{const s=await e;r("config",s,{update:!0,user_properties:t})}}async function aD(r,e){const t=await r;window[`ga-disable-${t}`]=!1}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function BD(){if(fc())try{await dc()}catch(r){return et.warn(Rt.create("indexeddb-unavailable",{errorInfo:r?.toString()}).message),!1}else return et.warn(Rt.create("indexeddb-unavailable",{errorInfo:"IndexedDB is not available in this environment."}).message),!1;return!0}async function cD(r,e,t,n,s,i,o){const B=eD(r);B.then(g=>{t[g.measurementId]=g.appId,r.options.measurementId&&g.measurementId!==r.options.measurementId&&et.warn(`The measurement ID in the local Firebase config (${r.options.measurementId}) does not match the measurement ID fetched from the server (${g.measurementId}). To ensure analytics events are always sent to the correct Analytics property, update the measurement ID field in the local config or remove it from the local config.`)}).catch(g=>et.error(g)),e.push(B);const c=BD().then(g=>{if(g)return n.getId()}),[u,h]=await Promise.all([B,c]);z_(i)||U_(i,u.measurementId),s("js",new Date);const d=o?.config??{};return d[V_]="firebase",d.update=!0,h!=null&&(d[k_]=h),s("config",u.measurementId,d),u.measurementId}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uD{constructor(e){this.app=e}_delete(){return delete bn[this.app.options.appId],Promise.resolve()}}let bn={},Zl=[];const eh={};let aB="dataLayer",lD="gtag",th,sa,nh=!1;function hD(){const r=[];if(hc()&&r.push("This is a browser extension environment."),cd()||r.push("Cookies are not available."),r.length>0){const e=r.map((n,s)=>`(${s+1}) ${n}`).join(" "),t=Rt.create("invalid-analytics-context",{errorInfo:e});et.warn(t.message)}}function fD(r,e,t){hD();const n=r.options.appId;if(!n)throw Rt.create("no-app-id");if(!r.options.apiKey)if(r.options.measurementId)et.warn(`The "apiKey" field is empty in the local Firebase config. This is needed to fetch the latest measurement ID for this Firebase app. Falling back to the measurement ID ${r.options.measurementId} provided in the "measurementId" field in the local Firebase config.`);else throw Rt.create("no-api-key");if(bn[n]!=null)throw Rt.create("already-exists",{id:n});if(!nh){H_(aB);const{wrappedGtag:i,gtagCore:o}=q_(bn,Zl,eh,aB,lD);sa=i,th=o,nh=!0}return bn[n]=cD(r,Zl,eh,e,th,aB,t),new uD(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function dD(r=mi()){r=Ne(r);const e=Jn(r,To);return e.isInitialized()?e.getImmediate():CD(r)}function CD(r,e={}){const t=Jn(r,To);if(t.isInitialized()){const s=t.getImmediate();if(On(e,t.getOptions()))return s;throw Rt.create("already-initialized")}return t.initialize({options:e})}async function pD(){if(hc()||!cd()||!fc())return!1;try{return await dc()}catch{return!1}}function gD(r,e,t){r=Ne(r),iD(sa,bn[r.app.options.appId],e).catch(n=>et.error(n))}function Dc(r,e,t){r=Ne(r),oD(sa,bn[r.app.options.appId],e,t).catch(n=>et.error(n))}function mD(r,e){r=Ne(r),aD(bn[r.app.options.appId]).catch(t=>et.error(t))}function Ud(r,e,t,n){r=Ne(r),sD(sa,bn[r.app.options.appId],e,t,n).catch(s=>et.error(s))}const rh="@firebase/analytics",sh="0.10.27";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ED(){Lt(new Pt(To,(e,{options:t})=>{const n=e.getProvider("app").getImmediate(),s=e.getProvider("installations-internal").getImmediate();return fD(n,s,t)},"PUBLIC")),Lt(new Pt("analytics-internal",r,"PRIVATE")),ht(rh,sh),ht(rh,sh,"esm2020");function r(e){try{const t=e.getProvider(To).getImmediate();return{logEvent:(n,s,i)=>Ud(t,n,s,i),setUserProperties:(n,s)=>Dc(t,n,s)}}catch(t){throw Rt.create("interop-component-reg-failed",{reason:t})}}}ED();var _D="firebase",DD="13.5.1";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */ht(_D,DD,"app");function Hd(){return{"dependent-sdk-initialized-before-auth":"Another Firebase SDK was initialized and is trying to use Auth before Auth is initialized. Please be sure to call `initializeAuth` or `getAuth` before starting any other Firebase SDK."}}const yD=Hd,Jd=new mr("auth","Firebase",Hd());/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ao=new ta("@firebase/auth");function Fs(r,...e){Ao.logLevel<=le.WARN&&Ao.warn(`Auth (${Zr}): ${r}`,...e)}function uo(r,...e){Ao.logLevel<=le.ERROR&&Ao.error(`Auth (${Zr}): ${r}`,...e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hn(r,...e){throw yc(r,...e)}function St(r,...e){return yc(r,...e)}function zs(r,e,t){const n={...yD(),[e]:t};return new mr("auth","Firebase",n).create(e,{appName:r.name})}function ir(r){return zs(r,"operation-not-supported-in-this-environment","Operations that alter the current user are not supported in conjunction with FirebaseServerApp")}function wD(r,e,t){const n=t;if(!(e instanceof n))throw n.name!==e.constructor.name&&hn(r,"argument-error"),zs(r,"argument-error",`Type of ${e.constructor.name} does not match expected instance.Did you pass a reference from a different Auth SDK?`)}function yc(r,...e){if(typeof r!="string"){const t=e[0],n=[...e.slice(1)];return n[0]&&(n[0].appName=r.name),r._errorFactory.create(t,...n)}return Jd.create(r,...e)}function ne(r,e,...t){if(!r)throw yc(e,...t)}function en(r){const e="INTERNAL ASSERTION FAILED: "+r;throw uo(e),new Error(e)}function hr(r,e){r||en(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function LB(){return typeof self<"u"&&self.location?.href||""}function ID(){return ih()==="http:"||ih()==="https:"}function ih(){return typeof self<"u"&&self.location?.protocol||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function TD(){return typeof navigator<"u"&&navigator&&"onLine"in navigator&&typeof navigator.onLine=="boolean"&&(ID()||hc()||"connection"in navigator)?navigator.onLine:!0}function AD(){if(typeof navigator>"u")return null;const r=navigator;return r.languages&&r.languages[0]||r.language||null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ei{constructor(e,t){this.shortDelay=e,this.longDelay=t,hr(t>e,"Short delay should be less than long delay!"),this.isMobile=Tm()||bm()}get(){return TD()?this.isMobile?this.longDelay:this.shortDelay:Math.min(5e3,this.shortDelay)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function wc(r,e){hr(r.emulator,"Emulator should always be set here");const{url:t}=r.emulator;return e?`${t}${e.startsWith("/")?e.slice(1):e}`:t}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jd{static initialize(e,t,n){this.fetchImpl=e,t&&(this.headersImpl=t),n&&(this.responseImpl=n)}static fetch(){if(this.fetchImpl)return this.fetchImpl;if(typeof self<"u"&&"fetch"in self)return self.fetch;if(typeof globalThis<"u"&&globalThis.fetch)return globalThis.fetch;if(typeof fetch<"u")return fetch;en("Could not find fetch implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static headers(){if(this.headersImpl)return this.headersImpl;if(typeof self<"u"&&"Headers"in self)return self.Headers;if(typeof globalThis<"u"&&globalThis.Headers)return globalThis.Headers;if(typeof Headers<"u")return Headers;en("Could not find Headers implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}static response(){if(this.responseImpl)return this.responseImpl;if(typeof self<"u"&&"Response"in self)return self.Response;if(typeof globalThis<"u"&&globalThis.Response)return globalThis.Response;if(typeof Response<"u")return Response;en("Could not find Response implementation, make sure you call FetchProvider.initialize() with an appropriate polyfill")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const vD={CREDENTIAL_MISMATCH:"custom-token-mismatch",MISSING_CUSTOM_TOKEN:"internal-error",INVALID_IDENTIFIER:"invalid-email",MISSING_CONTINUE_URI:"internal-error",INVALID_PASSWORD:"wrong-password",MISSING_PASSWORD:"missing-password",INVALID_LOGIN_CREDENTIALS:"invalid-credential",EMAIL_EXISTS:"email-already-in-use",PASSWORD_LOGIN_DISABLED:"operation-not-allowed",INVALID_IDP_RESPONSE:"invalid-credential",INVALID_PENDING_TOKEN:"invalid-credential",FEDERATED_USER_ID_ALREADY_LINKED:"credential-already-in-use",MISSING_REQ_TYPE:"internal-error",EMAIL_NOT_FOUND:"user-not-found",RESET_PASSWORD_EXCEED_LIMIT:"too-many-requests",EXPIRED_OOB_CODE:"expired-action-code",INVALID_OOB_CODE:"invalid-action-code",MISSING_OOB_CODE:"internal-error",CREDENTIAL_TOO_OLD_LOGIN_AGAIN:"requires-recent-login",INVALID_ID_TOKEN:"invalid-user-token",TOKEN_EXPIRED:"user-token-expired",USER_NOT_FOUND:"user-token-expired",TOO_MANY_ATTEMPTS_TRY_LATER:"too-many-requests",PASSWORD_DOES_NOT_MEET_REQUIREMENTS:"password-does-not-meet-requirements",INVALID_CODE:"invalid-verification-code",INVALID_SESSION_INFO:"invalid-verification-id",INVALID_TEMPORARY_PROOF:"invalid-credential",MISSING_SESSION_INFO:"missing-verification-id",SESSION_EXPIRED:"code-expired",MISSING_ANDROID_PACKAGE_NAME:"missing-android-pkg-name",UNAUTHORIZED_DOMAIN:"unauthorized-continue-uri",INVALID_OAUTH_CLIENT_ID:"invalid-oauth-client-id",ADMIN_ONLY_OPERATION:"admin-restricted-operation",INVALID_MFA_PENDING_CREDENTIAL:"invalid-multi-factor-session",MFA_ENROLLMENT_NOT_FOUND:"multi-factor-info-not-found",MISSING_MFA_ENROLLMENT_ID:"missing-multi-factor-info",MISSING_MFA_PENDING_CREDENTIAL:"missing-multi-factor-session",SECOND_FACTOR_EXISTS:"second-factor-already-in-use",SECOND_FACTOR_LIMIT_EXCEEDED:"maximum-second-factor-count-exceeded",BLOCKING_FUNCTION_ERROR_RESPONSE:"internal-error",RECAPTCHA_NOT_ENABLED:"recaptcha-not-enabled",MISSING_RECAPTCHA_TOKEN:"missing-recaptcha-token",INVALID_RECAPTCHA_TOKEN:"invalid-recaptcha-token",INVALID_RECAPTCHA_ACTION:"invalid-recaptcha-action",MISSING_CLIENT_TYPE:"missing-client-type",MISSING_RECAPTCHA_VERSION:"missing-recaptcha-version",INVALID_RECAPTCHA_VERSION:"invalid-recaptcha-version",INVALID_REQ_TYPE:"invalid-req-type"};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bD=["/v1/accounts:signInWithCustomToken","/v1/accounts:signInWithEmailLink","/v1/accounts:signInWithIdp","/v1/accounts:signInWithPassword","/v1/accounts:signInWithPhoneNumber","/v1/token"],RD=new Ei(3e4,6e4),Kd=new WeakMap;function SD(r){return r instanceof yt?Kd.get(r):void 0}function Ic(r,e){return r.tenantId&&!e.tenantId?{...e,tenantId:r.tenantId}:e}async function es(r,e,t,n,s={}){return qd(r,s,async()=>{let i={},o={};n&&(e==="GET"?o=n:i={body:JSON.stringify(n)});const B=gi({...o,key:r.config.apiKey}).slice(1),c=await r._getAdditionalHeaders();c["Content-Type"]="application/json",r.languageCode&&(c["X-Firebase-Locale"]=r.languageCode);const u={method:e,headers:c,...i};return vm()||(u.referrerPolicy="strict-origin-when-cross-origin"),r.emulatorConfig&&Er(r.emulatorConfig.host)&&(u.credentials="include"),jd.fetch()(await zd(r,r.config.apiHost,t,B),u)})}async function qd(r,e,t){r._canInitEmulator=!1;const n={...vD,...e};try{const s=new ND(r),i=await Promise.race([t(),s.promise]);s.clearNetworkTimeout();const o=await i.json();if("needConfirmation"in o)throw Wi(r,"account-exists-with-different-credential",o);if(i.ok&&!("errorMessage"in o))return o;{const B=i.ok?o.errorMessage:o.error.message,[c,u]=B.split(" : ");let h;if(c==="FEDERATED_USER_ID_ALREADY_LINKED")h=Wi(r,"credential-already-in-use",o);else if(c==="EMAIL_EXISTS")h=Wi(r,"email-already-in-use",o);else if(c==="USER_DISABLED")h=Wi(r,"user-disabled",o);else{const d=n[c]||c.toLowerCase().replace(/[_\s]+/g,"-");h=u?zs(r,d,u):St(r,d)}throw i.ok||Kd.set(h,i.status),h}}catch(s){if(s instanceof yt)throw s;hn(r,"network-request-failed",{message:String(s)})}}async function PD(r,e,t,n,s={}){const i=await es(r,e,t,n,s);return"mfaPendingCredential"in i&&hn(r,"multi-factor-auth-required",{_serverResponse:i}),i}async function zd(r,e,t,n){const s=`${e}${t}?${n}`,i=r,o=i.config.emulator?wc(r.config,s):`${r.config.apiScheme}://${s}`;return bD.includes(t)&&(await i._persistenceManagerAvailable,i._getPersistenceType()==="COOKIE")?i._getPersistence()._getFinalTarget(o).toString():o}class ND{clearNetworkTimeout(){clearTimeout(this.timer)}constructor(e){this.auth=e,this.timer=null,this.promise=new Promise((t,n)=>{this.timer=setTimeout(()=>n(St(this.auth,"network-request-failed")),RD.get())})}}function Wi(r,e,t){const n={appName:r.name};t.email&&(n.email=t.email),t.phoneNumber&&(n.phoneNumber=t.phoneNumber);const s=St(r,e,n);return s.customData._tokenResponse=t,s}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function OD(r,e){return es(r,"POST","/v1/accounts:delete",e)}async function vo(r,e){return es(r,"POST","/v1/accounts:lookup",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ls(r){if(r)try{const e=new Date(Number(r));if(!isNaN(e.getTime()))return e.toUTCString()}catch{}}async function FD(r,e=!1){const t=Ne(r),n=await t.getIdToken(e),s=Tc(n);ne(s&&s.exp&&s.auth_time&&s.iat,t.auth,"internal-error");const i=typeof s.firebase=="object"?s.firebase:void 0,o=i?.sign_in_provider;return{claims:s,token:n,authTime:Ls(BB(s.auth_time)),issuedAtTime:Ls(BB(s.iat)),expirationTime:Ls(BB(s.exp)),signInProvider:o||null,signInSecondFactor:i?.sign_in_second_factor||null}}function BB(r){return Number(r)*1e3}function Tc(r){const[e,t,n]=r.split(".");if(e===void 0||t===void 0||n===void 0)return uo("JWT malformed, contained fewer than 3 sections"),null;try{const s=sd(t);return s?JSON.parse(s):(uo("Failed to decode base64 JWT payload"),null)}catch(s){return uo("Caught error parsing JWT payload as JSON",s?.toString()),null}}function oh(r){const e=Tc(r);return ne(e,"internal-error"),ne(typeof e.exp<"u","internal-error"),ne(typeof e.iat<"u","internal-error"),Number(e.exp)-Number(e.iat)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function $s(r,e,t=!1){if(t)return e;try{return await e}catch(n){throw Ac(n)&&r.auth.currentUser===r&&await r.auth.signOut(),n}}function Ac(r){return r instanceof yt?r.code==="auth/user-disabled"||r.code==="auth/user-token-expired":!1}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class LD{constructor(e){this.user=e,this.isRunning=!1,this.timerId=null,this.errorBackoff=3e4,this.runId=0}_start(){this.isRunning||(this.isRunning=!0,this.runId++,this.schedule(this.runId))}_stop(){this.isRunning&&(this.isRunning=!1,this.runId++,this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null))}getInterval(e){if(e){const t=this.errorBackoff;return this.errorBackoff=Math.min(this.errorBackoff*2,96e4),t}else{this.errorBackoff=3e4;const n=(this.user.stsTokenManager.expirationTime??0)-Date.now()-3e5;return Math.max(0,n)}}schedule(e,t=!1){if(!this.isRunning||e!==this.runId)return;this.timerId!==null&&(clearTimeout(this.timerId),this.timerId=null);const n=this.getInterval(t);this.timerId=setTimeout(async()=>{this.timerId=null,await this.iteration(e)},n)}isRetryableError(e){if(Ac(e))return!1;const t=e?.code;if(t==="auth/network-request-failed"||t==="auth/too-many-requests"||t==="auth/quota-exceeded"||t==="auth/try-again-later")return!0;const n=SD(e);return n!==void 0&&(n===429||n>=500&&n<600)}async iteration(e){if(!(!this.isRunning||e!==this.runId)){try{await this.user.getIdToken(!0)}catch(t){if(!this.isRunning||e!==this.runId)return;this.isRetryableError(t)?this.schedule(e,!0):this._stop();return}this.schedule(e)}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xB{constructor(e,t){this.createdAt=e,this.lastLoginAt=t,this._initializeTime()}_initializeTime(){this.lastSignInTime=Ls(this.lastLoginAt),this.creationTime=Ls(this.createdAt)}_copy(e){this.createdAt=e.createdAt,this.lastLoginAt=e.lastLoginAt,this._initializeTime()}toJSON(){return{createdAt:this.createdAt,lastLoginAt:this.lastLoginAt}}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function bo(r){const e=r.auth,t=await r.getIdToken(),n=await $s(r,vo(e,{idToken:t}));ne(n?.users.length,e,"internal-error");const s=n.users[0];r._notifyReloadListener(s);const i=s.providerUserInfo?.length?$d(s.providerUserInfo):[],o=kD(r.providerData,i),B=r.isAnonymous,c=!(r.email&&s.passwordHash)&&!o?.length,u=B?c:!1,h={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:o,metadata:new xB(s.createdAt,s.lastLoginAt),isAnonymous:u};Object.assign(r,h)}async function xD(r){const e=Ne(r);await bo(e),await e.auth._persistUserIfCurrent(e),e.auth._notifyListenersIfCurrent(e)}function kD(r,e){return[...r.filter(n=>!e.some(s=>s.providerId===n.providerId)),...e]}function $d(r){return r.map(({providerId:e,...t})=>({providerId:e,uid:t.rawId||"",displayName:t.displayName||null,email:t.email||null,phoneNumber:t.phoneNumber||null,photoURL:t.photoUrl||null}))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function VD(r,e){const t=await qd(r,{},async()=>{const n=gi({grant_type:"refresh_token",refresh_token:e}).slice(1),{tokenApiHost:s,apiKey:i}=r.config,o=await zd(r,s,"/v1/token",`key=${i}`),B=await r._getAdditionalHeaders();B["Content-Type"]="application/x-www-form-urlencoded";const c={method:"POST",headers:B,body:n};return r.emulatorConfig&&Er(r.emulatorConfig.host)&&(c.credentials="include"),jd.fetch()(o,c)});return{accessToken:t.access_token,expiresIn:t.expires_in,refreshToken:t.refresh_token}}async function MD(r,e){return es(r,"POST","/v2/accounts:revokeToken",Ic(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Vr{constructor(){this.refreshToken=null,this.accessToken=null,this.expirationTime=null}get isExpired(){return!this.expirationTime||Date.now()>this.expirationTime-3e5}updateFromServerResponse(e){ne(e.idToken,"internal-error"),ne(typeof e.idToken<"u","internal-error"),ne(typeof e.refreshToken<"u","internal-error");const t="expiresIn"in e&&typeof e.expiresIn<"u"?Number(e.expiresIn):oh(e.idToken);this.updateTokensAndExpiration(e.idToken,e.refreshToken,t)}updateFromIdToken(e){ne(e.length!==0,"internal-error");const t=oh(e);this.updateTokensAndExpiration(e,null,t)}async getToken(e,t=!1){return!t&&this.accessToken&&!this.isExpired?this.accessToken:(ne(this.refreshToken,e,"user-token-expired"),this.refreshToken?(await this.refresh(e,this.refreshToken),this.accessToken):null)}clearRefreshToken(){this.refreshToken=null}async refresh(e,t){const{accessToken:n,refreshToken:s,expiresIn:i}=await VD(e,t);this.updateTokensAndExpiration(n,s,Number(i))}updateTokensAndExpiration(e,t,n){this.refreshToken=t||null,this.accessToken=e||null,this.expirationTime=Date.now()+n*1e3}static fromJSON(e,t){const{refreshToken:n,accessToken:s,expirationTime:i}=t,o=new Vr;return n&&(ne(typeof n=="string","internal-error",{appName:e}),o.refreshToken=n),s&&(ne(typeof s=="string","internal-error",{appName:e}),o.accessToken=s),i&&(ne(typeof i=="number","internal-error",{appName:e}),o.expirationTime=i),o}toJSON(){return{refreshToken:this.refreshToken,accessToken:this.accessToken,expirationTime:this.expirationTime}}_assign(e){this.accessToken=e.accessToken,this.refreshToken=e.refreshToken,this.expirationTime=e.expirationTime}_clone(){return Object.assign(new Vr,this.toJSON())}_performRefresh(){return en("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function _n(r,e){ne(typeof r=="string"||typeof r>"u","internal-error",{appName:e})}class bt{constructor({uid:e,auth:t,stsTokenManager:n,...s}){this.providerId="firebase",this.proactiveRefresh=new LD(this),this.reloadUserInfo=null,this.reloadListener=null,this.uid=e,this.auth=t,this.stsTokenManager=n,this.accessToken=n.accessToken,this.displayName=s.displayName||null,this.email=s.email||null,this.emailVerified=s.emailVerified||!1,this.phoneNumber=s.phoneNumber||null,this.photoURL=s.photoURL||null,this.isAnonymous=s.isAnonymous||!1,this.tenantId=s.tenantId||null,this.providerData=s.providerData?[...s.providerData]:[],this.metadata=new xB(s.createdAt||void 0,s.lastLoginAt||void 0)}async getIdToken(e){const t=await $s(this,this.stsTokenManager.getToken(this.auth,e));if(ne(t,this.auth,"internal-error"),this.accessToken!==t){this.accessToken=t;try{await this.auth._persistUserIfCurrent(this)}catch(n){Fs(`Failed to persist refreshed token: ${n}`)}this.auth._notifyListenersIfCurrent(this)}return t}getIdTokenResult(e){return FD(this,e)}reload(){return xD(this)}_assign(e){this!==e&&(ne(this.uid===e.uid,this.auth,"internal-error"),this.displayName=e.displayName,this.photoURL=e.photoURL,this.email=e.email,this.emailVerified=e.emailVerified,this.phoneNumber=e.phoneNumber,this.isAnonymous=e.isAnonymous,this.tenantId=e.tenantId,this.providerData=e.providerData.map(t=>({...t})),this.metadata._copy(e.metadata),this.stsTokenManager._assign(e.stsTokenManager),this.accessToken=this.stsTokenManager.accessToken)}_clone(e){const t=new bt({...this,auth:e,stsTokenManager:this.stsTokenManager._clone()});return t.metadata._copy(this.metadata),t}_onReload(e){ne(!this.reloadListener,this.auth,"internal-error"),this.reloadListener=e,this.reloadUserInfo&&(this._notifyReloadListener(this.reloadUserInfo),this.reloadUserInfo=null)}_notifyReloadListener(e){this.reloadListener?this.reloadListener(e):this.reloadUserInfo=e}_startProactiveRefresh(){this.proactiveRefresh._start()}_stopProactiveRefresh(){this.proactiveRefresh._stop()}async _updateTokensIfNecessary(e,t=!1){let n=!1;e.idToken&&e.idToken!==this.stsTokenManager.accessToken&&(this.stsTokenManager.updateFromServerResponse(e),n=!0),t&&await bo(this),await this.auth._persistUserIfCurrent(this),n&&this.auth._notifyListenersIfCurrent(this)}async delete(){if(vt(this.auth.app))return Promise.reject(ir(this.auth));const e=await this.getIdToken();return await $s(this,OD(this.auth,{idToken:e})),this.stsTokenManager.clearRefreshToken(),this.auth.signOut()}toJSON(){return{uid:this.uid,email:this.email||void 0,emailVerified:this.emailVerified,displayName:this.displayName||void 0,isAnonymous:this.isAnonymous,photoURL:this.photoURL||void 0,phoneNumber:this.phoneNumber||void 0,tenantId:this.tenantId||void 0,providerData:this.providerData.map(e=>({...e})),stsTokenManager:this.stsTokenManager.toJSON(),_redirectEventId:this._redirectEventId,...this.metadata.toJSON(),apiKey:this.auth.config.apiKey,appName:this.auth.name}}get refreshToken(){return this.stsTokenManager.refreshToken||""}static _fromJSON(e,t){const n=t.displayName??void 0,s=t.email??void 0,i=t.phoneNumber??void 0,o=t.photoURL??void 0,B=t.tenantId??void 0,c=t._redirectEventId??void 0,u=t.createdAt??void 0,h=t.lastLoginAt??void 0,{uid:d,emailVerified:g,isAnonymous:D,providerData:p,stsTokenManager:N}=t;ne(d&&N,e,"internal-error");const L=Vr.fromJSON(this.name,N);ne(typeof d=="string",e,"internal-error"),_n(n,e.name),_n(s,e.name),ne(typeof g=="boolean",e,"internal-error"),ne(typeof D=="boolean",e,"internal-error"),_n(i,e.name),_n(o,e.name),_n(B,e.name),_n(c,e.name),_n(u,e.name),_n(h,e.name);const H=new bt({uid:d,auth:e,email:s,emailVerified:g,displayName:n,isAnonymous:D,photoURL:o,phoneNumber:i,tenantId:B,stsTokenManager:L,createdAt:u,lastLoginAt:h});return p&&Array.isArray(p)&&(H.providerData=p.map(W=>({...W}))),c&&(H._redirectEventId=c),H}static async _fromIdTokenResponse(e,t,n=!1){const s=new Vr;s.updateFromServerResponse(t);const i=new bt({uid:t.localId,auth:e,stsTokenManager:s,isAnonymous:n});return await bo(i),i}static async _fromGetAccountInfoResponse(e,t,n){const s=t.users[0];ne(s.localId!==void 0,"internal-error");const i=s.providerUserInfo!==void 0?$d(s.providerUserInfo):[],o=!(s.email&&s.passwordHash)&&!i?.length,B=new Vr;B.updateFromIdToken(n);const c=new bt({uid:s.localId,auth:e,stsTokenManager:B,isAnonymous:o}),u={uid:s.localId,displayName:s.displayName||null,photoURL:s.photoUrl||null,email:s.email||null,emailVerified:s.emailVerified||!1,phoneNumber:s.phoneNumber||null,tenantId:s.tenantId||null,providerData:i,metadata:new xB(s.createdAt,s.lastLoginAt),isAnonymous:!(s.email&&s.passwordHash)&&!i?.length};return Object.assign(c,u),c}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ah=new Map;function tn(r){hr(r instanceof Function,"Expected a class definition");let e=ah.get(r);return e?(hr(e instanceof r,"Instance stored in cache mismatched with class"),e):(e=new r,ah.set(r,e),e)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Wd{constructor(){this.type="NONE",this.storage={}}async _isAvailable(){return!0}async _set(e,t){this.storage[e]=t}async _get(e){const t=this.storage[e];return t===void 0?null:t}async _remove(e){delete this.storage[e]}_addListener(e,t){}_removeListener(e,t){}}Wd.type="NONE";const Bh=Wd;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function lo(r,e,t){return`firebase:${r}:${e}:${t}`}class or{constructor(e,t,n,s=null){this.persistence=e,this.auth=t,this.userKey=n;const{config:i,name:o}=this.auth;this.fullUserKey=lo(this.userKey,i.apiKey,o),this.fullPersistenceKey=lo("persistence",i.apiKey,o),this.initialUser=s,this.boundEventHandler=()=>{Promise.resolve(t._onStorageEvent()).catch(()=>{})};try{this.persistence._addListener(this.fullUserKey,this.boundEventHandler)}catch{}}clearInitialUser(){this.initialUser=null}_consumeInitialUser(){const e=this.initialUser;return this.clearInitialUser(),e}setCurrentUser(e){return this.clearInitialUser(),this.persistence._set(this.fullUserKey,e.toJSON())}async setCurrentUserIfSameUid(e){if(this.clearInitialUser(),!this.persistence._setIf)return await this.persistence._set(this.fullUserKey,e.toJSON()),{persisted:!0};const t=await this.persistence._setIf(this.fullUserKey,e.toJSON(),s=>typeof s=="object"&&s!==null&&s.uid===e.uid);if(t.persisted)return{persisted:!0};const n=t.existingValue??null;if(!n||typeof n!="object")return{persisted:!1,storedUser:null};try{return{persisted:!1,storedUser:bt._fromJSON(this.auth,n)}}catch{return{persisted:!1,storedUser:null}}}async getCurrentUser(){this.clearInitialUser();const e=await this.persistence._get(this.fullUserKey);if(!e)return null;if(typeof e=="string"){const t=await vo(this.auth,{idToken:e}).catch(()=>{});return t?bt._fromGetAccountInfoResponse(this.auth,t,e):null}return bt._fromJSON(this.auth,e)}removeCurrentUser(){return this.clearInitialUser(),this.persistence._remove(this.fullUserKey)}savePersistenceForRedirect(){return this.persistence._set(this.fullPersistenceKey,this.persistence.type)}async setPersistence(e){if(this.persistence===e)return;this.clearInitialUser();const t=await this.getCurrentUser();if(await this.removeCurrentUser(),this.persistence=e,t)return this.setCurrentUser(t)}delete(){this.clearInitialUser();try{this.persistence._removeListener(this.fullUserKey,this.boundEventHandler)}catch{}}static async create(e,t,n="authUser"){if(!t.length)return new or(tn(Bh),e,n);const s=lo(n,e.config.apiKey,e.name);let i=null,o=null;const B=new Set;for(const p of t){let N=null;try{N=await p._get(s)}catch{B.add(p);continue}if(N)try{let L;if(typeof N=="string"){const H=await vo(e,{idToken:N}).catch(()=>{});if(!H)break;L=await bt._fromGetAccountInfoResponse(e,H,N)}else L=bt._fromJSON(e,N);i=L,o=p;break}catch{}}const c=new Set,u=(await Promise.all(t.map(async p=>{try{if(p._probeAvailability){const{available:N,timedOut:L}=await p._probeAvailability();if(N)return p;L&&(B.add(p),c.add(p));return}if(await p._isAvailable())return p}catch{return}}))).filter(p=>p);let h=u[0]||tn(Bh),d=null;o&&i&&(o!==h&&(d=i),h=o);const g=c.has(h)?i:null,D=u.filter(p=>p._shouldAllowMigration);return!h._shouldAllowMigration||!D.length&&!c.has(h)?new or(h,e,n,g):(c.has(h)||(h=D[0],d&&await h._set(s,d.toJSON())),await Promise.all(t.map(async p=>{if(p!==h&&!B.has(p))try{await p._remove(s)}catch{}})),new or(h,e,n,g))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function ch(r){const e=r.toLowerCase();if(e.includes("opera/")||e.includes("opr/")||e.includes("opios/"))return"Opera";if(Zd(e))return"IEMobile";if(e.includes("msie")||e.includes("trident/"))return"IE";if(e.includes("edge/"))return"Edge";if(Qd(e))return"Firefox";if(e.includes("silk/"))return"Silk";if(tC(e))return"Blackberry";if(nC(e))return"Webos";if(Yd(e))return"Safari";if((e.includes("chrome/")||Xd(e))&&!e.includes("edge/"))return"Chrome";if(eC(e))return"Android";{const t=/([a-zA-Z\d\.]+)\/[a-zA-Z\d\.]*$/,n=r.match(t);if(n?.length===2)return n[1]}return"Other"}function Qd(r=tt()){return/firefox\//i.test(r)}function Yd(r=tt()){const e=r.toLowerCase();return e.includes("safari/")&&!e.includes("chrome/")&&!e.includes("crios/")&&!e.includes("android")}function Xd(r=tt()){return/crios\//i.test(r)}function Zd(r=tt()){return/iemobile/i.test(r)}function eC(r=tt()){return/android/i.test(r)}function tC(r=tt()){return/blackberry/i.test(r)}function nC(r=tt()){return/webos/i.test(r)}function vc(r=tt()){return/iphone|ipad|ipod/i.test(r)||/macintosh/i.test(r)&&/mobile/i.test(r)}function GD(r=tt()){return vc(r)&&!!window.navigator?.standalone}function UD(){return Rm()&&document.documentMode===10}function rC(r=tt()){return vc(r)||eC(r)||nC(r)||tC(r)||/windows phone/i.test(r)||Zd(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function sC(r,e=[]){let t;switch(r){case"Browser":t=ch(tt());break;case"Worker":t=`${ch(tt())}-${r}`;break;default:t=r}const n=e.length?e.join(","):"FirebaseCore-web";return`${t}/JsCore/${Zr}/${n}`}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class HD{constructor(e){this.auth=e,this.queue=[]}pushCallback(e,t){const n=i=>new Promise((o,B)=>{try{const c=e(i);o(c)}catch(c){B(c)}});n.onAbort=t,this.queue.push(n);const s=this.queue.length-1;return()=>{this.queue[s]=()=>Promise.resolve()}}async runMiddleware(e){if(this.auth.currentUser===e)return;const t=[];try{for(const n of this.queue)await n(e),n.onAbort&&t.push(n.onAbort)}catch(n){t.reverse();for(const s of t)try{s()}catch{}throw this.auth._errorFactory.create("login-blocked",{originalMessage:n?.message})}}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function JD(r,e={}){return es(r,"GET","/v2/passwordPolicy",Ic(r,e))}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jD=6;class KD{constructor(e){const t=e.customStrengthOptions;this.customStrengthOptions={},this.customStrengthOptions.minPasswordLength=t.minPasswordLength??jD,t.maxPasswordLength&&(this.customStrengthOptions.maxPasswordLength=t.maxPasswordLength),t.containsLowercaseCharacter!==void 0&&(this.customStrengthOptions.containsLowercaseLetter=t.containsLowercaseCharacter),t.containsUppercaseCharacter!==void 0&&(this.customStrengthOptions.containsUppercaseLetter=t.containsUppercaseCharacter),t.containsNumericCharacter!==void 0&&(this.customStrengthOptions.containsNumericCharacter=t.containsNumericCharacter),t.containsNonAlphanumericCharacter!==void 0&&(this.customStrengthOptions.containsNonAlphanumericCharacter=t.containsNonAlphanumericCharacter),this.enforcementState=e.enforcementState,this.enforcementState==="ENFORCEMENT_STATE_UNSPECIFIED"&&(this.enforcementState="OFF"),this.allowedNonAlphanumericCharacters=e.allowedNonAlphanumericCharacters?.join("")??"",this.forceUpgradeOnSignin=e.forceUpgradeOnSignin??!1,this.schemaVersion=e.schemaVersion}validatePassword(e){const t={isValid:!0,passwordPolicy:this};return this.validatePasswordLengthOptions(e,t),this.validatePasswordCharacterOptions(e,t),t.isValid&&(t.isValid=t.meetsMinPasswordLength??!0),t.isValid&&(t.isValid=t.meetsMaxPasswordLength??!0),t.isValid&&(t.isValid=t.containsLowercaseLetter??!0),t.isValid&&(t.isValid=t.containsUppercaseLetter??!0),t.isValid&&(t.isValid=t.containsNumericCharacter??!0),t.isValid&&(t.isValid=t.containsNonAlphanumericCharacter??!0),t}validatePasswordLengthOptions(e,t){const n=this.customStrengthOptions.minPasswordLength,s=this.customStrengthOptions.maxPasswordLength;n&&(t.meetsMinPasswordLength=e.length>=n),s&&(t.meetsMaxPasswordLength=e.length<=s)}validatePasswordCharacterOptions(e,t){this.updatePasswordCharacterOptionsStatuses(t,!1,!1,!1,!1);let n;for(let s=0;s<e.length;s++)n=e.charAt(s),this.updatePasswordCharacterOptionsStatuses(t,n>="a"&&n<="z",n>="A"&&n<="Z",n>="0"&&n<="9",this.allowedNonAlphanumericCharacters.includes(n))}updatePasswordCharacterOptionsStatuses(e,t,n,s,i){this.customStrengthOptions.containsLowercaseLetter&&(e.containsLowercaseLetter||(e.containsLowercaseLetter=t)),this.customStrengthOptions.containsUppercaseLetter&&(e.containsUppercaseLetter||(e.containsUppercaseLetter=n)),this.customStrengthOptions.containsNumericCharacter&&(e.containsNumericCharacter||(e.containsNumericCharacter=s)),this.customStrengthOptions.containsNonAlphanumericCharacter&&(e.containsNonAlphanumericCharacter||(e.containsNonAlphanumericCharacter=i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qD{constructor(e,t,n,s){this.app=e,this.heartbeatServiceProvider=t,this.appCheckServiceProvider=n,this.config=s,this.currentUser=null,this.emulatorConfig=null,this.operations=Promise.resolve(),this.authStateSubscription=new uh(this),this.idTokenSubscription=new uh(this),this.beforeStateQueue=new HD(this),this.redirectUser=null,this.isProactiveRefreshEnabled=!1,this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION=1,this._canInitEmulator=!0,this._isInitialized=!1,this._deleted=!1,this._initializationPromise=null,this._popupRedirectResolver=null,this._errorFactory=Jd,this._agentRecaptchaConfig=null,this._tenantRecaptchaConfigs={},this._projectPasswordPolicy=null,this._tenantPasswordPolicies={},this._resolvePersistenceManagerAvailable=void 0,this.lastNotifiedUid=void 0,this.languageCode=null,this.tenantId=null,this.settings={appVerificationDisabledForTesting:!1},this.frameworks=[],this.name=e.name,this.clientVersion=s.sdkClientVersion,this._persistenceManagerAvailable=new Promise(i=>this._resolvePersistenceManagerAvailable=i)}_initializeWithPersistence(e,t){return t&&(this._popupRedirectResolver=tn(t)),this._initializationPromise=this.queue(async()=>{if(!this._deleted){try{this.persistenceManager=await or.create(this,e)}catch(n){Fs(`Failed to initialize persistence: ${n}`),this.persistenceManager=await or.create(this,[])}finally{this._resolvePersistenceManagerAvailable?.()}if(!this._deleted){if(this._popupRedirectResolver?._shouldInitProactively)try{await this._popupRedirectResolver._initialize(this)}catch{}try{await this.initializeCurrentUser(t)}catch(n){Fs(`Failed to initialize current user: ${n}`)}this.lastNotifiedUid=this.currentUser?.uid||null,!this._deleted&&(this._isInitialized=!0)}}}),this._initializationPromise}async _onStorageEvent(){if(this._deleted)return;let e=null;await this.queue(async()=>{if(this._deleted)return;const t=await this.assertedPersistence.getCurrentUser();if(!this._deleted&&!(!this.currentUser&&!t)){if(this.currentUser&&t&&this.currentUser.uid===t.uid){const n=this._currentUser.stsTokenManager.accessToken;if(this._currentUser._assign(t),this._currentUser.stsTokenManager.accessToken&&!this._currentUser.stsTokenManager.isExpired){n!==this._currentUser.stsTokenManager.accessToken&&this.notifyAuthListeners();return}e=this._currentUser;return}t&&ne(this.tenantId===t.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(t,!1,!0),this.notifyAuthListeners()}}),e&&!this._deleted&&await e.getIdToken()}async initializeCurrentUserFromIdToken(e){try{const t=await vo(this,{idToken:e}),n=await bt._fromGetAccountInfoResponse(this,t,e);await this.directlySetCurrentUser(n)}catch(t){console.warn("FirebaseServerApp could not login user with provided authIdToken: ",t),await this.directlySetCurrentUser(null)}}async initializeCurrentUser(e){if(vt(this.app)){const o=this.app.settings.authIdToken;return o?new Promise(B=>{setTimeout(()=>this.initializeCurrentUserFromIdToken(o).then(B,B))}):this.directlySetCurrentUser(null)}const t=this.assertedPersistence._consumeInitialUser()??await this.assertedPersistence.getCurrentUser(),n=t?JSON.stringify(t.toJSON()):null;let s=t,i=!1;if(e&&this.config.authDomain){await this.getOrInitRedirectPersistenceManager();const o=this.redirectUser?._redirectEventId,B=s?._redirectEventId,c=await this.tryRedirectSignIn(e);(!o||o===B)&&c?.user&&(s=c.user,i=!0)}if(!s)return this.directlySetCurrentUser(null);if(!s._redirectEventId){if(i)try{await this.beforeStateQueue.runMiddleware(s)}catch(o){s=t,this._popupRedirectResolver._overrideRedirectResult(this,()=>Promise.reject(o))}return s?this.reloadAndSetCurrentUserOrClear(s,s===t?n:null):this.directlySetCurrentUser(null)}return ne(this._popupRedirectResolver,this,"argument-error"),await this.getOrInitRedirectPersistenceManager(),this.redirectUser&&this.redirectUser._redirectEventId===s._redirectEventId?this.directlySetCurrentUser(s,!1,s===t):this.reloadAndSetCurrentUserOrClear(s,s===t?n:null)}async tryRedirectSignIn(e){let t=null;try{t=await this._popupRedirectResolver._completeRedirectFn(this,e,!0)}catch{await this._setRedirectUser(null)}return t}async reloadAndSetCurrentUserOrClear(e,t=null){try{await bo(e)}catch(i){if(Ac(i))return this.directlySetCurrentUser(null)}const n=t!==null,s=n&&JSON.stringify(e.toJSON())===t;return!n||s?this.directlySetCurrentUser(e,!1,s):(await this.directlySetCurrentUser(e,!1,!0),this.directlyPersistUserIfSameUid(e))}useDeviceLanguage(){this.languageCode=AD()}async _delete(){this._deleted=!0}async updateCurrentUser(e){if(vt(this.app))return Promise.reject(ir(this));const t=e?Ne(e):null;return t&&ne(t.auth.config.apiKey===this.config.apiKey,this,"invalid-user-token"),this._updateCurrentUser(t&&t._clone(this))}async _updateCurrentUser(e,t=!1){if(!this._deleted)return e&&ne(this.tenantId===e.tenantId,this,"tenant-id-mismatch"),t||await this.beforeStateQueue.runMiddleware(e),this.queue(async()=>{this._deleted||(await this.directlySetCurrentUser(e,!0),this.notifyAuthListeners())})}async signOut(){return vt(this.app)?Promise.reject(ir(this)):(await this.beforeStateQueue.runMiddleware(null),(this.redirectPersistenceManager||this._popupRedirectResolver)&&await this._setRedirectUser(null),this._updateCurrentUser(null,!0))}setPersistence(e){return vt(this.app)?Promise.reject(ir(this)):this.queue(async()=>{await this.assertedPersistence.setPersistence(tn(e))})}_getRecaptchaConfig(){return this.tenantId==null?this._agentRecaptchaConfig:this._tenantRecaptchaConfigs[this.tenantId]}async validatePassword(e){this._getPasswordPolicyInternal()||await this._updatePasswordPolicy();const t=this._getPasswordPolicyInternal();return t.schemaVersion!==this.EXPECTED_PASSWORD_POLICY_SCHEMA_VERSION?Promise.reject(this._errorFactory.create("unsupported-password-policy-schema-version",{})):t.validatePassword(e)}_getPasswordPolicyInternal(){return this.tenantId===null?this._projectPasswordPolicy:this._tenantPasswordPolicies[this.tenantId]}async _updatePasswordPolicy(){const e=await JD(this),t=new KD(e);this.tenantId===null?this._projectPasswordPolicy=t:this._tenantPasswordPolicies[this.tenantId]=t}_getPersistenceType(){return this.assertedPersistence.persistence.type}_getPersistence(){return this.assertedPersistence.persistence}_updateErrorMap(e){this._errorFactory=new mr("auth","Firebase",e())}onAuthStateChanged(e,t,n){return this.registerStateListener(this.authStateSubscription,e,t,n)}beforeAuthStateChanged(e,t){return this.beforeStateQueue.pushCallback(e,t)}onIdTokenChanged(e,t,n){return this.registerStateListener(this.idTokenSubscription,e,t,n)}authStateReady(){return new Promise((e,t)=>{if(this.currentUser)e();else{const n=this.onAuthStateChanged(()=>{n(),e()},t)}})}async revokeAccessToken(e){if(this.currentUser){const t=await this.currentUser.getIdToken(),n={providerId:"apple.com",tokenType:"ACCESS_TOKEN",token:e,idToken:t};this.tenantId!=null&&(n.tenantId=this.tenantId),await MD(this,n)}}toJSON(){return{apiKey:this.config.apiKey,authDomain:this.config.authDomain,appName:this.name,currentUser:this._currentUser?.toJSON()}}async _setRedirectUser(e,t){const n=await this.getOrInitRedirectPersistenceManager(t);return e===null?n.removeCurrentUser():n.setCurrentUser(e)}async getOrInitRedirectPersistenceManager(e){if(!this.redirectPersistenceManager){const t=e&&tn(e)||this._popupRedirectResolver;ne(t,this,"argument-error"),this.redirectPersistenceManager=await or.create(this,[tn(t._redirectPersistence)],"redirectUser"),this.redirectUser=await this.redirectPersistenceManager.getCurrentUser()}return this.redirectPersistenceManager}async _redirectUserForId(e){return this._isInitialized&&await this.queue(async()=>{}),this._currentUser?._redirectEventId===e?this._currentUser:this.redirectUser?._redirectEventId===e?this.redirectUser:null}async directlyPersistUserIfSameUid(e){if(e!==this.currentUser||this._deleted||!this.persistenceManager)return;let t;try{t=await this.persistenceManager.setCurrentUserIfSameUid(e)}catch(n){const s=n?.message||String(n),i=zs(this,"internal-error",`An internal AuthError has occurred: ${s}`);throw i.customData={originalError:n},i}if(!(this._deleted||e!==this.currentUser)&&!t.persisted){const n=t.storedUser??null;n&&ne(this.tenantId===n.tenantId,this,"tenant-id-mismatch"),await this.directlySetCurrentUser(n,!1,!0),this.notifyAuthListeners()}}async _persistUserIfCurrent(e){if(e===this.currentUser)return this.queue(()=>this.directlyPersistUserIfSameUid(e))}_notifyListenersIfCurrent(e){e===this.currentUser&&this.notifyAuthListeners()}_key(){return`${this.config.authDomain}:${this.config.apiKey}:${this.name}`}_startProactiveRefresh(){this.isProactiveRefreshEnabled=!0,this.currentUser&&this._currentUser._startProactiveRefresh()}_stopProactiveRefresh(){this.isProactiveRefreshEnabled=!1,this.currentUser&&this._currentUser._stopProactiveRefresh()}get _currentUser(){return this.currentUser}notifyAuthListeners(){if(!this._isInitialized||this._deleted)return;this.idTokenSubscription.next(this.currentUser);const e=this.currentUser?.uid??null;this.lastNotifiedUid!==e&&(this.lastNotifiedUid=e,this.authStateSubscription.next(this.currentUser))}registerStateListener(e,t,n,s){if(this._deleted)return()=>{};const i=typeof t=="function"?t:t.next.bind(t);let o=!1;const B=this._isInitialized?Promise.resolve():this._initializationPromise;if(ne(B,this,"internal-error"),B.then(()=>{o||i(this.currentUser)}).catch(c=>{if(!o)if(typeof t!="function"&&t.error)t.error(c);else if(n)n(c);else throw c}),typeof t=="function"){const c=e.addObserver(t,n,s);return()=>{o=!0,c()}}else{const c=e.addObserver(t);return()=>{o=!0,c()}}}async directlySetCurrentUser(e,t=!1,n=!1){const s=()=>{this.currentUser&&this.currentUser!==e&&this._currentUser._stopProactiveRefresh(),e&&this.isProactiveRefreshEnabled&&!this._deleted&&e._startProactiveRefresh(),this.currentUser=e};if((!t||n)&&s(),this.persistenceManager&&!n)try{e?await this.persistenceManager.setCurrentUser(e):await this.persistenceManager.removeCurrentUser()}catch(i){const o=i?.message||String(i),B=zs(this,"internal-error",`An internal AuthError has occurred: ${o}`);throw B.customData={originalError:i},B}if(t&&!n){if(this._deleted){this.currentUser&&this._currentUser._stopProactiveRefresh();return}s()}}queue(e){return this.operations=this.operations.then(e,e),this.operations}get assertedPersistence(){return ne(this.persistenceManager,this,"internal-error"),this.persistenceManager}_logFramework(e){!e||this.frameworks.includes(e)||(this.frameworks.push(e),this.frameworks.sort(),this.clientVersion=sC(this.config.clientPlatform,this._getFrameworks()))}_getFrameworks(){return this.frameworks}async _getAdditionalHeaders(){const e={"X-Client-Version":this.clientVersion};this.app.options.appId&&(e["X-Firebase-gmpid"]=this.app.options.appId);const t=await this.heartbeatServiceProvider.getImmediate({optional:!0})?.getHeartbeatsHeader();t&&(e["X-Firebase-Client"]=t);const n=await this._getAppCheckToken();return n&&(e["X-Firebase-AppCheck"]=n),e}async _getAppCheckToken(){if(vt(this.app)&&this.app.settings.appCheckToken)return this.app.settings.appCheckToken;const e=await this.appCheckServiceProvider.getImmediate({optional:!0})?.getToken();return e?.error&&Fs(`Error while retrieving App Check token: ${e.error}`),e?.token}}function ia(r){return Ne(r)}class uh{constructor(e){this.auth=e,this.observer=null,this.addObserver=Fm(t=>this.observer=t)}get next(){return ne(this.observer,this.auth,"internal-error"),this.observer.next.bind(this.observer)}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let bc={async loadJS(){throw new Error("Unable to load external scripts")},recaptchaV2Script:"",recaptchaEnterpriseScript:"",gapiScript:""};function zD(r){bc=r}function $D(r){return bc.loadJS(r)}function WD(){return bc.gapiScript}function QD(r){return`__${r}${Math.floor(Math.random()*1e6)}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function YD(r,e){const t=Jn(r,"auth");if(t.isInitialized()){const s=t.getImmediate(),i=t.getOptions();if(On(i,e??{}))return s;hn(s,"already-initialized")}return t.initialize({options:e})}function XD(r,e){const t=e?.persistence||[],n=(Array.isArray(t)?t:[t]).map(tn);e?.errorMap&&r._updateErrorMap(e.errorMap),r._initializeWithPersistence(n,e?.popupRedirectResolver)}function ZD(r,e,t){const n=ia(r);ne(/^https?:\/\//.test(e),n,"invalid-emulator-scheme");const s=!1,i=iC(e),{host:o,port:B}=ey(e),c=B===null?"":`:${B}`,u={url:`${i}//${o}${c}/`},h=Object.freeze({host:o,port:B,protocol:i.replace(":",""),options:Object.freeze({disableWarnings:s})});if(!n._canInitEmulator){ne(n.config.emulator&&n.emulatorConfig,n,"emulator-config-failed"),ne(On(u,n.config.emulator)&&On(h,n.emulatorConfig),n,"emulator-config-failed");return}n.config.emulator=u,n.emulatorConfig=h,n.settings.appVerificationDisabledForTesting=!0,Er(o)?Cc(`${i}//${o}${c}`):ty()}function iC(r){const e=r.indexOf(":");return e<0?"":r.substr(0,e+1)}function ey(r){const e=iC(r),t=/(\/\/)?([^?#/]+)/.exec(r.substr(e.length));if(!t)return{host:"",port:null};const n=t[2].split("@").pop()||"",s=/^(\[[^\]]+\])(:|$)/.exec(n);if(s){const i=s[1];return{host:i,port:lh(n.substr(i.length+1))}}else{const[i,o]=n.split(":");return{host:i,port:lh(o)}}}function lh(r){if(!r)return null;const e=Number(r);return isNaN(e)?null:e}function ty(){function r(){const e=document.createElement("p"),t=e.style;e.innerText="Running in emulator mode. Do not use with production credentials.",t.position="fixed",t.width="100%",t.backgroundColor="#ffffff",t.border=".1em solid #000000",t.color="#b50000",t.bottom="0px",t.left="0px",t.margin="0px",t.zIndex="10000",t.textAlign="center",e.classList.add("firebase-emulator-warning"),document.body.appendChild(e)}typeof console<"u"&&typeof console.info=="function"&&console.info("WARNING: You are using the Auth Emulator, which is intended for local testing only.  Do not use with production credentials."),typeof window<"u"&&typeof document<"u"&&(document.readyState==="loading"?window.addEventListener("DOMContentLoaded",r):r())}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oC{constructor(e,t){this.providerId=e,this.signInMethod=t}toJSON(){return en("not implemented")}_getIdTokenResponse(e){return en("not implemented")}_linkToIdToken(e,t){return en("not implemented")}_getReauthenticationResolver(e){return en("not implemented")}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Mr(r,e){return PD(r,"POST","/v1/accounts:signInWithIdp",Ic(r,e))}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ny="http://localhost";class Bn extends oC{constructor(){super(...arguments),this.pendingToken=null}static _fromParams(e){const t=new Bn(e.providerId,e.signInMethod);return e.idToken||e.accessToken?(e.idToken&&(t.idToken=e.idToken),e.accessToken&&(t.accessToken=e.accessToken),e.nonce&&!e.pendingToken&&(t.nonce=e.nonce),e.pendingToken&&(t.pendingToken=e.pendingToken)):e.oauthToken&&e.oauthTokenSecret?(t.accessToken=e.oauthToken,t.secret=e.oauthTokenSecret):hn("argument-error"),t}toJSON(){return{idToken:this.idToken,accessToken:this.accessToken,secret:this.secret,nonce:this.nonce,pendingToken:this.pendingToken,providerId:this.providerId,signInMethod:this.signInMethod}}static fromJSON(e){const t=typeof e=="string"?JSON.parse(e):e,{providerId:n,signInMethod:s,...i}=t;if(!n||!s)return null;const o=new Bn(n,s);return o.idToken=i.idToken||void 0,o.accessToken=i.accessToken||void 0,o.secret=i.secret,o.nonce=i.nonce,o.pendingToken=i.pendingToken||null,o}_getIdTokenResponse(e){const t=this.buildRequest();return Mr(e,t)}_linkToIdToken(e,t){const n=this.buildRequest();return n.idToken=t,Mr(e,n)}_getReauthenticationResolver(e){const t=this.buildRequest();return t.autoCreate=!1,Mr(e,t)}buildRequest(){const e={requestUri:ny,returnSecureToken:!0};if(this.pendingToken)e.pendingToken=this.pendingToken;else{const t={};this.idToken&&(t.id_token=this.idToken),this.accessToken&&(t.access_token=this.accessToken),this.secret&&(t.oauth_token_secret=this.secret),t.providerId=this.providerId,this.nonce&&!this.pendingToken&&(t.nonce=this.nonce),e.postBody=gi(t)}return e}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rc{constructor(e){this.providerId=e,this.defaultLanguageCode=null,this.customParameters={}}setDefaultLanguage(e){this.defaultLanguageCode=e}setCustomParameters(e){return this.customParameters=e,this}getCustomParameters(){return this.customParameters}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ts extends Rc{constructor(){super(...arguments),this.scopes=[]}addScope(e){return this.scopes.includes(e)||this.scopes.push(e),this}getScopes(){return[...this.scopes]}}class xs extends ts{static credentialFromJSON(e){const t=typeof e=="string"?JSON.parse(e):e;return ne("providerId"in t&&"signInMethod"in t,"argument-error"),Bn._fromParams(t)}credential(e){return this._credential({...e,nonce:e.rawNonce})}_credential(e){return ne(e.idToken||e.accessToken,"argument-error"),Bn._fromParams({...e,providerId:this.providerId,signInMethod:this.providerId})}static credentialFromResult(e){return xs.oauthCredentialFromTaggedObject(e)}static credentialFromError(e){return xs.oauthCredentialFromTaggedObject(e.customData||{})}static oauthCredentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:n,oauthTokenSecret:s,pendingToken:i,nonce:o,providerId:B}=e;if(!n&&!s&&!t&&!i||!B)return null;try{return new xs(B)._credential({idToken:t,accessToken:n,nonce:o,pendingToken:i})}catch{return null}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dn extends ts{constructor(){super("facebook.com")}static credential(e){return Bn._fromParams({providerId:Dn.PROVIDER_ID,signInMethod:Dn.FACEBOOK_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return Dn.credentialFromTaggedObject(e)}static credentialFromError(e){return Dn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return Dn.credential(e.oauthAccessToken)}catch{return null}}}Dn.FACEBOOK_SIGN_IN_METHOD="facebook.com";Dn.PROVIDER_ID="facebook.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xt extends ts{constructor(){super("google.com"),this.addScope("profile")}static credential(e,t){return Bn._fromParams({providerId:Xt.PROVIDER_ID,signInMethod:Xt.GOOGLE_SIGN_IN_METHOD,idToken:e,accessToken:t})}static credentialFromResult(e){return Xt.credentialFromTaggedObject(e)}static credentialFromError(e){return Xt.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthIdToken:t,oauthAccessToken:n}=e;if(!t&&!n)return null;try{return Xt.credential(t,n)}catch{return null}}}Xt.GOOGLE_SIGN_IN_METHOD="google.com";Xt.PROVIDER_ID="google.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class yn extends ts{constructor(){super("github.com")}static credential(e){return Bn._fromParams({providerId:yn.PROVIDER_ID,signInMethod:yn.GITHUB_SIGN_IN_METHOD,accessToken:e})}static credentialFromResult(e){return yn.credentialFromTaggedObject(e)}static credentialFromError(e){return yn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e||!("oauthAccessToken"in e)||!e.oauthAccessToken)return null;try{return yn.credential(e.oauthAccessToken)}catch{return null}}}yn.GITHUB_SIGN_IN_METHOD="github.com";yn.PROVIDER_ID="github.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wn extends ts{constructor(){super("twitter.com")}static credential(e,t){return Bn._fromParams({providerId:wn.PROVIDER_ID,signInMethod:wn.TWITTER_SIGN_IN_METHOD,oauthToken:e,oauthTokenSecret:t})}static credentialFromResult(e){return wn.credentialFromTaggedObject(e)}static credentialFromError(e){return wn.credentialFromTaggedObject(e.customData||{})}static credentialFromTaggedObject({_tokenResponse:e}){if(!e)return null;const{oauthAccessToken:t,oauthTokenSecret:n}=e;if(!t||!n)return null;try{return wn.credential(t,n)}catch{return null}}}wn.TWITTER_SIGN_IN_METHOD="twitter.com";wn.PROVIDER_ID="twitter.com";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jr{constructor(e){this.user=e.user,this.providerId=e.providerId,this._tokenResponse=e._tokenResponse,this.operationType=e.operationType}static async _fromIdTokenResponse(e,t,n,s=!1){const i=await bt._fromIdTokenResponse(e,n,s),o=hh(n);return new Jr({user:i,providerId:o,_tokenResponse:n,operationType:t})}static async _forOperation(e,t,n){await e._updateTokensIfNecessary(n,!0);const s=hh(n);return new Jr({user:e,providerId:s,_tokenResponse:n,operationType:t})}}function hh(r){return r.providerId?r.providerId:"phoneNumber"in r?"phone":null}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ro extends yt{constructor(e,t,n,s){super(t.code,t.message),this.operationType=n,this.user=s,Object.setPrototypeOf(this,Ro.prototype),this.customData={appName:e.name,tenantId:e.tenantId??void 0,_serverResponse:t.customData._serverResponse,operationType:n}}static _fromErrorAndOperation(e,t,n,s){return new Ro(e,t,n,s)}}function aC(r,e,t,n){return(e==="reauthenticate"?t._getReauthenticationResolver(r):t._getIdTokenResponse(r)).catch(i=>{throw i.code==="auth/multi-factor-auth-required"?Ro._fromErrorAndOperation(r,i,e,n):i})}async function ry(r,e,t=!1){const n=await $s(r,e._linkToIdToken(r.auth,await r.getIdToken()),t);return Jr._forOperation(r,"link",n)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function sy(r,e,t=!1){const{auth:n}=r;if(vt(n.app))return Promise.reject(ir(n));const s="reauthenticate";try{const i=await $s(r,aC(n,s,e,r),t);ne(i.idToken,n,"internal-error");const o=Tc(i.idToken);ne(o,n,"internal-error");const{sub:B}=o;return ne(r.uid===B,n,"user-mismatch"),Jr._forOperation(r,s,i)}catch(i){throw i?.code==="auth/user-not-found"&&hn(n,"user-mismatch"),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function iy(r,e,t=!1){if(vt(r.app))return Promise.reject(ir(r));const n="signIn",s=await aC(r,n,e),i=await Jr._fromIdTokenResponse(r,n,s);return t||await r._updateCurrentUser(i.user),i}function oy(r,e,t,n){return Ne(r).onIdTokenChanged(e,t,n)}function ay(r,e,t){return Ne(r).beforeAuthStateChanged(e,t)}function By(r,e,t,n){return Ne(r).onAuthStateChanged(e,t,n)}function cy(r){return Ne(r).signOut()}const So="__sak";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class BC{constructor(e,t){this.storageRetriever=e,this.type=t}_isAvailable(){try{return this.storage?(this.storage.setItem(So,"1"),this.storage.removeItem(So),Promise.resolve(!0)):Promise.resolve(!1)}catch{return Promise.resolve(!1)}}_set(e,t){return this.storage.setItem(e,JSON.stringify(t)),Promise.resolve()}_get(e){const t=this.storage.getItem(e);return Promise.resolve(t?JSON.parse(t):null)}_remove(e){return this.storage.removeItem(e),Promise.resolve()}get storage(){return this.storageRetriever()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uy=1e3,ly=10;class cC extends BC{constructor(){super(()=>window.localStorage,"LOCAL"),this.boundEventHandler=(e,t)=>this.onStorageEvent(e,t),this.listeners={},this.localCache={},this.pollTimer=null,this.fallbackToPolling=rC(),this._shouldAllowMigration=!0}forAllChangedKeys(e){for(const t of Object.keys(this.listeners)){const n=this.storage.getItem(t),s=this.localCache[t];n!==s&&e(t,s,n)}}onStorageEvent(e,t=!1){if(!e.key){this.forAllChangedKeys((o,B,c)=>{this.notifyListeners(o,c)});return}const n=e.key;t?this.detachListener():this.stopPolling();const s=()=>{const o=this.storage.getItem(n);!t&&this.localCache[n]===o||this.notifyListeners(n,o)},i=this.storage.getItem(n);UD()&&i!==e.newValue&&e.newValue!==e.oldValue?setTimeout(s,ly):s()}notifyListeners(e,t){this.localCache[e]=t;const n=this.listeners[e];if(n)for(const s of Array.from(n))s(t&&JSON.parse(t))}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.forAllChangedKeys((e,t,n)=>{this.onStorageEvent(new StorageEvent("storage",{key:e,oldValue:t,newValue:n}),!0)})},uy)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}attachListener(){window.addEventListener("storage",this.boundEventHandler)}detachListener(){window.removeEventListener("storage",this.boundEventHandler)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.fallbackToPolling?this.startPolling():this.attachListener()),this.listeners[e]||(this.listeners[e]=new Set,this.localCache[e]=this.storage.getItem(e)),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.detachListener(),this.stopPolling())}async _set(e,t){await super._set(e,t),this.localCache[e]=JSON.stringify(t)}async _get(e){const t=await super._get(e);return this.localCache[e]=JSON.stringify(t),t}async _remove(e){await super._remove(e),delete this.localCache[e]}}cC.type="LOCAL";const hy=cC;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class uC extends BC{constructor(){super(()=>window.sessionStorage,"SESSION")}_addListener(e,t){}_removeListener(e,t){}}uC.type="SESSION";const lC=uC;/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function fy(r){return Promise.all(r.map(async e=>{try{return{fulfilled:!0,value:await e}}catch(t){return{fulfilled:!1,reason:t}}}))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class oa{constructor(e){this.eventTarget=e,this.handlersMap={},this.boundEventHandler=this.handleEvent.bind(this)}static _getInstance(e){const t=this.receivers.find(s=>s.isListeningto(e));if(t)return t;const n=new oa(e);return this.receivers.push(n),n}isListeningto(e){return this.eventTarget===e}async handleEvent(e){const t=e,{eventId:n,eventType:s,data:i}=t.data,o=this.handlersMap[s];if(!o?.size)return;t.ports[0].postMessage({status:"ack",eventId:n,eventType:s});const B=Array.from(o).map(async u=>u(t.origin,i)),c=await fy(B);t.ports[0].postMessage({status:"done",eventId:n,eventType:s,response:c})}_subscribe(e,t){Object.keys(this.handlersMap).length===0&&this.eventTarget.addEventListener("message",this.boundEventHandler),this.handlersMap[e]||(this.handlersMap[e]=new Set),this.handlersMap[e].add(t)}_unsubscribe(e,t){this.handlersMap[e]&&t&&this.handlersMap[e].delete(t),(!t||this.handlersMap[e].size===0)&&delete this.handlersMap[e],Object.keys(this.handlersMap).length===0&&this.eventTarget.removeEventListener("message",this.boundEventHandler)}}oa.receivers=[];/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Sc(r="",e=10){let t="";for(let n=0;n<e;n++)t+=Math.floor(Math.random()*10);return r+t}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dy{constructor(e){this.target=e,this.handlers=new Set}removeMessageHandler(e){e.messageChannel&&(e.messageChannel.port1.removeEventListener("message",e.onMessage),e.messageChannel.port1.close()),this.handlers.delete(e)}async _send(e,t,n=50){const s=typeof MessageChannel<"u"?new MessageChannel:null;if(!s)throw new Error("connection_unavailable");let i,o;return new Promise((B,c)=>{const u=Sc("",20);s.port1.start();const h=setTimeout(()=>{c(new Error("unsupported_event"))},n);o={messageChannel:s,onMessage(d){const g=d;if(g.data.eventId===u)switch(g.data.status){case"ack":clearTimeout(h),i=setTimeout(()=>{c(new Error("timeout"))},3e3);break;case"done":clearTimeout(i),B(g.data.response);break;default:clearTimeout(h),clearTimeout(i),c(new Error("invalid_response"));break}}},this.handlers.add(o),s.port1.addEventListener("message",o.onMessage),this.target.postMessage({eventType:e,eventId:u,data:t},[s.port2])}).finally(()=>{o&&this.removeMessageHandler(o)})}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Jt(){return window}function Cy(r){Jt().location.href=r}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function hC(){return typeof Jt().WorkerGlobalScope<"u"&&typeof Jt().importScripts=="function"}async function py(){if(!navigator?.serviceWorker)return null;try{return(await navigator.serviceWorker.ready).active}catch{return null}}function gy(){return navigator?.serviceWorker?.controller||null}function my(){return hC()?self:null}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const fC="firebaseLocalStorageDb",Ey=1,jr="firebaseLocalStorage",Po="fbase_key",fh="firebase:auth:idb",_y=800,Dy=3,dh=800,_i=2500,Gr="DB_TIMEOUT";class Di{constructor(e){this.request=e}toPromise(e=_i){return new Promise((t,n)=>{let s=!1;const i=setTimeout(()=>{if(!s){s=!0;try{this.request.transaction?.abort()}catch{}n(new Error(Gr))}},e);this.request.addEventListener("success",()=>{s||(s=!0,clearTimeout(i),t(this.request.result))}),this.request.addEventListener("error",()=>{s||(s=!0,clearTimeout(i),n(this.request.error))})})}}function aa(r,e){return r.transaction([jr],e?"readwrite":"readonly").objectStore(jr)}function yy(){const r=indexedDB.deleteDatabase(fC);return new Di(r).toPromise()}function dC(){const r=indexedDB.open(fC,Ey);return new Promise((e,t)=>{let n=!1;const s=setTimeout(()=>{n||(n=!0,t(new Error(Gr)))},_i);r.addEventListener("error",()=>{n||(n=!0,clearTimeout(s),t(r.error))}),r.addEventListener("upgradeneeded",()=>{const i=r.result;try{i.createObjectStore(jr,{keyPath:Po})}catch(o){n||(n=!0,clearTimeout(s),t(o))}}),r.addEventListener("success",async()=>{const i=r.result;if(n){i.close();return}if(clearTimeout(s),i.objectStoreNames.contains(jr))n=!0,e(i);else{i.close();try{await yy();const o=await dC();n=!0,e(o)}catch(o){n||(n=!0,t(o))}}})})}async function wy(r,e,t,n=_i){const s=aa(r,!0).put({[Po]:e,value:t});return new Di(s).toPromise(n)}async function Iy(r,e){const t=aa(r,!1).get(e),n=await new Di(t).toPromise();return n===void 0?null:n.value}function Ty(r,e,t=_i){const n=aa(r,!0).delete(e);return new Di(n).toPromise(t)}function Ay(r){return r.error?r.error:typeof DOMException=="function"?new DOMException("Transaction aborted","AbortError"):new Error("Transaction aborted")}function Ch(r,e){if(r===void 0)return!0;try{return JSON.stringify(r.value)!==JSON.stringify(e)}catch{return!0}}function cB(r,e,t,n=_i){const s=r.transaction([jr],"readwrite"),i=s.objectStore(jr);return new Promise((o,B)=>{let c=!1,u=!1,h={changed:!0,skipped:!1,existingValue:null};const d=setTimeout(()=>{if(!c){c=!0;try{s.abort()}catch{}B(new Error(Gr))}},n),g=p=>{c||(c=!0,clearTimeout(d),o(p))},D=p=>{c||(c=!0,clearTimeout(d),B(p))};try{s.addEventListener("complete",()=>{u&&g(h)}),s.addEventListener("error",()=>D(s.error??new Error("IndexedDB transaction error"))),s.addEventListener("abort",()=>D(Ay(s)));const p=i.get(e);p.addEventListener("error",()=>D(p.error)),p.addEventListener("success",()=>{if(!c)try{const N=p.result,L=N?.value??null,{request:H,changed:W}=t(i,N);if(!H){h={changed:!1,skipped:!0,existingValue:L},u=!0;return}h={changed:W,skipped:!1,existingValue:L},H.addEventListener("error",()=>D(H.error)),H.addEventListener("success",()=>{u=!0})}catch(N){try{s.abort()}catch{}D(N)}})}catch(p){D(p)}})}class CC{resumeSync(){this.isClosing=!1,Object.keys(this.listeners).length>0&&(this.startSync(),this.schedulePoll())}registerLifecycleListeners(){typeof window<"u"&&typeof window.addEventListener=="function"&&(window.addEventListener("pagehide",this.onPageHide),window.addEventListener("pageshow",this.onPageShow),window.addEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.addEventListener=="function"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}unregisterLifecycleListeners(){typeof window<"u"&&typeof window.removeEventListener=="function"&&(window.removeEventListener("pagehide",this.onPageHide),window.removeEventListener("pageshow",this.onPageShow),window.removeEventListener("focus",this.onFocus)),typeof document<"u"&&typeof document.removeEventListener=="function"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}constructor(){this.type="LOCAL",this.dbPromise=null,this._shouldAllowMigration=!0,this.listeners={},this.localCache={},this.pollTimer=null,this.broadcastChannel=null,this.activePollPromise=null,this.pollQueued=!1,this.pollPendingAfterWrite=!1,this.pollGeneration=0,this.isClosing=!1,this.pendingWrites=0,this.receiver=null,this.sender=null,this.serviceWorkerReceiverAvailable=!1,this.activeServiceWorker=null,this.onPageHide=()=>{this.isClosing=!0,this.stopSync(),this.dbPromise&&(this.dbPromise.then(e=>e.close()).catch(()=>{}),this.dbPromise=null)},this.onPageShow=()=>{this.isClosing&&this.resumeSync()},this.onVisibilityChange=()=>{typeof document<"u"&&document.visibilityState==="visible"&&Object.keys(this.listeners).length>0&&(this.isClosing?this.resumeSync():this.broadcastChannel&&this.schedulePoll())},this.onFocus=()=>{!this.isClosing&&this.broadcastChannel&&!this.activePollPromise&&Object.keys(this.listeners).length>0&&this.schedulePoll()},this._workerInitializationPromise=this.initializeServiceWorkerMessaging().then(()=>{},()=>{})}async _openDb(){if(this.dbPromise)return this.dbPromise;const e=dC();return this.dbPromise=e,e.catch(()=>{this.dbPromise===e&&(this.dbPromise=null)}),e}async _withRetries(e,t=()=>!0){let n=0;for(;;){if(!t())return;let s,i=null;try{const o=this._openDb();return i=this.dbPromise,s=await o,t()?await e(s):void 0}catch(o){if(s)s.close(),i&&this.dbPromise===i&&(this.dbPromise=null);else if(this.dbPromise&&this.dbPromise===i){const c=this.dbPromise;this.dbPromise=null;try{(await c).close()}catch{}}if(o instanceof Error&&o.message===Gr||!t()||n++>Dy)throw o}}}async initializeServiceWorkerMessaging(){return hC()?this.initializeReceiver():this.initializeSender()}async initializeReceiver(){this.receiver=oa._getInstance(my()),this.receiver._subscribe("keyChanged",async(e,t)=>({keyProcessed:(await this._poll()).includes(t.key)})),this.receiver._subscribe("ping",async(e,t)=>["keyChanged"])}async initializeSender(){if(this.activeServiceWorker=await py(),!this.activeServiceWorker)return;this.sender=new dy(this.activeServiceWorker);const e=await this.sender._send("ping",{},800);e&&e[0]?.fulfilled&&e[0]?.value.includes("keyChanged")&&(this.serviceWorkerReceiverAvailable=!0)}async notifyServiceWorker(e){if(!(!this.sender||!this.activeServiceWorker||gy()!==this.activeServiceWorker))try{await this.sender._send("keyChanged",{key:e},this.serviceWorkerReceiverAvailable?800:50)}catch{}}async _probeAvailability(){try{return typeof indexedDB>"u"||!indexedDB?{available:!1,timedOut:!1}:(await this._withRetries(async e=>{await wy(e,So,"1",dh),await Ty(e,So,dh)}),{available:!0,timedOut:!1})}catch(e){return{available:!1,timedOut:e instanceof Error&&e.message===Gr}}}async _isAvailable(){const{available:e}=await this._probeAvailability();return e}async _withPendingWrite(e){this.pendingWrites++;try{return await e()}finally{this.pendingWrites--,this.pendingWrites===0&&this.pollPendingAfterWrite&&(this.pollPendingAfterWrite=!1,!this.isClosing&&Object.keys(this.listeners).length>0&&this.schedulePoll())}}async _set(e,t){return(await this._withPendingWrite(async()=>{const s=await this._withRetries(i=>cB(i,e,(o,B)=>({changed:Ch(B,t),request:o.put({[Po]:e,value:t})})));return this.localCache[e]=t,s})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _setIf(e,t,n){const s=await this._withPendingWrite(async()=>{const i=await this._withRetries(o=>cB(o,e,(B,c)=>{const u=c?.value??null;return n(u)?{changed:Ch(c,t),request:B.put({[Po]:e,value:t})}:{request:null,changed:!1}}));return this.localCache[e]=i.skipped?i.existingValue:t,i});return s.skipped?{persisted:!1,existingValue:s.existingValue}:(s.changed&&this.notifyBroadcastChannel(e),await this.notifyServiceWorker(e),{persisted:!0})}async _get(e){try{const t=await this._withRetries(n=>Iy(n,e));return this.localCache[e]=t,t}catch(t){if(t instanceof Error&&t.message===Gr&&Object.prototype.hasOwnProperty.call(this.localCache,e))return this.localCache[e];throw t}}async _remove(e){return(await this._withPendingWrite(async()=>{const n=await this._withRetries(s=>cB(s,e,(i,o)=>({changed:o!==void 0,request:i.delete(e)})));return delete this.localCache[e],n})).changed&&this.notifyBroadcastChannel(e),this.notifyServiceWorker(e)}async _poll(){if(this.isClosing)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];const e=this.pollGeneration;try{const t=await this._withRetries(i=>{const o=aa(i,!1).getAll();return new Di(o).toPromise()},()=>!this.isClosing&&e===this.pollGeneration);if(this.isClosing||e!==this.pollGeneration)return[];if(!t)return[];if(this.pendingWrites!==0)return this.pollPendingAfterWrite=!0,[];const n=[],s=new Set;if(t.length!==0)for(const{fbase_key:i,value:o}of t)s.add(i),JSON.stringify(this.localCache[i])!==JSON.stringify(o)&&(this.notifyListeners(i,o),n.push(i));for(const i of Object.keys(this.localCache))this.localCache[i]&&!s.has(i)&&(this.notifyListeners(i,null),n.push(i));return n}catch(t){return!this.isClosing&&e===this.pollGeneration&&Fs(`Firebase Auth cross-tab polling failed with error: ${t}`),[]}}notifyListeners(e,t){this.localCache[e]=t;const n=this.listeners[e];if(n)for(const s of Array.from(n))s(t)}schedulePoll(){if(!(this.isClosing||Object.keys(this.listeners).length===0)){if(this.activePollPromise){this.pollQueued=!0;return}this.activePollPromise=this._poll().then(()=>{}).finally(()=>{this.activePollPromise=null,this.pollQueued&&!this.isClosing&&Object.keys(this.listeners).length>0&&(this.pollQueued=!1,this.schedulePoll())})}}startBroadcastChannel(){if(typeof BroadcastChannel!="function")return!1;try{const e=new BroadcastChannel(fh);return e.onmessage=t=>{const n=t.data?.key;typeof n=="string"&&!Object.prototype.hasOwnProperty.call(this.listeners,n)||this.schedulePoll()},this.broadcastChannel=e,!0}catch{return!1}}stopBroadcastChannel(){this.broadcastChannel&&(this.broadcastChannel.onmessage=null,this.broadcastChannel.close(),this.broadcastChannel=null)}notifyBroadcastChannel(e){if(typeof BroadcastChannel=="function")try{if(this.broadcastChannel)this.broadcastChannel.postMessage({key:e});else{const t=new BroadcastChannel(fh);try{t.postMessage({key:e})}finally{t.close()}}}catch{}}startSync(){this.stopSync(),!this.startBroadcastChannel()&&this.startPolling()}stopSync(){this.pollGeneration++,this.stopBroadcastChannel(),this.stopPolling(),this.pollQueued=!1,this.pollPendingAfterWrite=!1}startPolling(){this.stopPolling(),this.pollTimer=setInterval(()=>{this.activePollPromise||this.schedulePoll()},_y)}stopPolling(){this.pollTimer&&(clearInterval(this.pollTimer),this.pollTimer=null)}_addListener(e,t){Object.keys(this.listeners).length===0&&(this.isClosing=!1,this.startSync(),this.registerLifecycleListeners()),this.listeners[e]||(this.listeners[e]=new Set,e in this.localCache||this._get(e).catch(()=>{})),this.listeners[e].add(t)}_removeListener(e,t){this.listeners[e]&&(this.listeners[e].delete(t),this.listeners[e].size===0&&delete this.listeners[e]),Object.keys(this.listeners).length===0&&(this.stopSync(),this.unregisterLifecycleListeners())}}CC.type="LOCAL";const vy=CC;new Ei(3e4,6e4);/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function pC(r,e){return e?tn(e):(ne(r._popupRedirectResolver,r,"argument-error"),r._popupRedirectResolver)}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pc extends oC{constructor(e){super("custom","custom"),this.params=e}_getIdTokenResponse(e){return Mr(e,this._buildIdpRequest())}_linkToIdToken(e,t){return Mr(e,this._buildIdpRequest(t))}_getReauthenticationResolver(e){return Mr(e,this._buildIdpRequest())}_buildIdpRequest(e){const t={requestUri:this.params.requestUri,sessionId:this.params.sessionId,postBody:this.params.postBody,tenantId:this.params.tenantId,pendingToken:this.params.pendingToken,returnSecureToken:!0,returnIdpCredential:!0};return e&&(t.idToken=e),t}}function by(r){return iy(r.auth,new Pc(r),r.bypassAuthState)}function Ry(r){const{auth:e,user:t}=r;return ne(t,e,"internal-error"),sy(t,new Pc(r),r.bypassAuthState)}async function Sy(r){const{auth:e,user:t}=r;return ne(t,e,"internal-error"),ry(t,new Pc(r),r.bypassAuthState)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class gC{constructor(e,t,n,s,i=!1){this.auth=e,this.resolver=n,this.user=s,this.bypassAuthState=i,this.pendingPromise=null,this.eventManager=null,this.isProcessingEvent=!1,this.filter=Array.isArray(t)?t:[t]}execute(){return new Promise(async(e,t)=>{this.pendingPromise={resolve:e,reject:t};try{if(this.eventManager=await this.resolver._initialize(this.auth),!this.pendingPromise||(await this.onExecution(),!this.pendingPromise))return;this.eventManager.registerConsumer(this)}catch(n){this.reject(n)}})}async onAuthEvent(e){if(!this.pendingPromise||this.isProcessingEvent)return;this.isProcessingEvent=!0,this.unregisterConsumer();const{urlResponse:t,sessionId:n,postBody:s,tenantId:i,error:o,type:B}=e;if(o){this.reject(o);return}const c={auth:this.auth,requestUri:t,sessionId:n,tenantId:i||void 0,postBody:s||void 0,user:this.user,bypassAuthState:this.bypassAuthState};let u;try{u=await this.getIdpTask(B)(c)}catch(h){this.reject(h);return}this.resolve(u)}onError(e){this.isProcessingEvent||this.reject(e)}getIdpTask(e){switch(e){case"signInViaPopup":case"signInViaRedirect":return by;case"linkViaPopup":case"linkViaRedirect":return Sy;case"reauthViaPopup":case"reauthViaRedirect":return Ry;default:hn(this.auth,"internal-error")}}resolve(e){if(!this.pendingPromise)return;const{resolve:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}reject(e){if(!this.pendingPromise)return;const{reject:t}=this.pendingPromise;this.pendingPromise=null,t(e),this.unregisterAndCleanUp()}unregisterConsumer(){this.eventManager&&(this.eventManager.unregisterConsumer(this),this.eventManager=null)}unregisterAndCleanUp(){this.unregisterConsumer(),this.pendingPromise=null,this.cleanUp()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Py=new Ei(2e3,1e4);async function mC(r,e,t){if(vt(r.app))return Promise.reject(St(r,"operation-not-supported-in-this-environment"));const n=ia(r);wD(r,e,Rc);const s=pC(n,t);return new In(n,"signInViaPopup",e,s).executeNotNull()}class In extends gC{constructor(e,t,n,s,i){super(e,t,s,i),this.provider=n,this.authWindow=null,this.pollId=null,this.pollStopped=!1,In.currentPopupAction&&In.currentPopupAction.cancel(),In.currentPopupAction=this}async executeNotNull(){const e=await this.execute();return ne(e,this.auth,"internal-error"),e}async onExecution(){hr(this.filter.length===1,"Popup operations only handle one event");const e=Sc();if(this.authWindow=await this.resolver._openPopup(this.auth,this.provider,this.filter[0],e),this.pollStopped){this.authWindow.close(),this.authWindow=null;return}this.authWindow.associatedEvent=e,this.resolver._originValidation(this.auth).catch(t=>{this.reject(t)}),this.resolver._isIframeWebStorageSupported(this.auth,t=>{t||this.reject(St(this.auth,"web-storage-unsupported"))}),this.pollUserCancellation()}onAuthEvent(e){return this.stopPolling(),super.onAuthEvent(e)}get eventId(){return this.authWindow?.associatedEvent||null}cancel(){this.reject(St(this.auth,"cancelled-popup-request"))}cleanUp(){this.authWindow&&this.authWindow.close(),this.stopPolling(),this.authWindow=null,In.currentPopupAction===this&&(In.currentPopupAction=null)}stopPolling(){this.pollStopped=!0,this.pollId!==null&&(window.clearTimeout(this.pollId),this.pollId=null)}pollUserCancellation(){const e=()=>{if(!this.pollStopped){if(this.authWindow?.window?.closed){this.pollId=window.setTimeout(()=>{this.pollId=null,!this.pollStopped&&this.reject(St(this.auth,"popup-closed-by-user"))},2e3);return}this.pollId=window.setTimeout(e,Py.get())}};e()}}In.currentPopupAction=null;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Ny="pendingRedirect",ho=new Map;class Oy extends gC{constructor(e,t,n=!1){super(e,["signInViaRedirect","linkViaRedirect","reauthViaRedirect","unknown"],t,void 0,n),this.eventId=null}async execute(){let e=ho.get(this.auth._key());if(!e){try{const n=await Fy(this.resolver,this.auth)?await super.execute():null;e=()=>Promise.resolve(n)}catch(t){e=()=>Promise.reject(t)}ho.set(this.auth._key(),e)}return this.bypassAuthState||ho.set(this.auth._key(),()=>Promise.resolve(null)),e()}async onAuthEvent(e){if(e.type==="signInViaRedirect")return super.onAuthEvent(e);if(e.type==="unknown"){this.resolve(null);return}if(e.eventId){const t=await this.auth._redirectUserForId(e.eventId);if(t)return this.user=t,super.onAuthEvent(e);this.resolve(null)}}async onExecution(){}cleanUp(){}}async function Fy(r,e){const t=ky(e),n=xy(r);if(!await n._isAvailable())return!1;const s=await n._get(t)==="true";return await n._remove(t),s}function Ly(r,e){ho.set(r._key(),e)}function xy(r){return tn(r._redirectPersistence)}function ky(r){return lo(Ny,r.config.apiKey,r.name)}async function Vy(r,e,t=!1){if(vt(r.app))return Promise.reject(ir(r));const n=ia(r),s=pC(n,e),o=await new Oy(n,s,t).execute();return o&&!t&&(delete o.user._redirectEventId,await n._persistUserIfCurrent(o.user),await n._setRedirectUser(null,e)),o}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const My=600*1e3;class Gy{constructor(e){this.auth=e,this.cachedEventUids=new Set,this.consumers=new Set,this.queuedRedirectEvent=null,this.hasHandledPotentialRedirect=!1,this.lastProcessedEventTime=Date.now()}registerConsumer(e){this.consumers.add(e),this.queuedRedirectEvent&&this.isEventForConsumer(this.queuedRedirectEvent,e)&&(this.sendToConsumer(this.queuedRedirectEvent,e),this.saveEventToCache(this.queuedRedirectEvent),this.queuedRedirectEvent=null)}unregisterConsumer(e){this.consumers.delete(e)}onEvent(e){if(this.hasEventBeenHandled(e))return!1;let t=!1;return this.consumers.forEach(n=>{this.isEventForConsumer(e,n)&&(t=!0,this.sendToConsumer(e,n),this.saveEventToCache(e))}),this.hasHandledPotentialRedirect||!Uy(e)||(this.hasHandledPotentialRedirect=!0,t||(this.queuedRedirectEvent=e,t=!0)),t}sendToConsumer(e,t){if(e.error&&!EC(e)){const n=e.error.code?.split("auth/")[1]||"internal-error";t.onError(St(this.auth,n))}else t.onAuthEvent(e)}isEventForConsumer(e,t){const n=t.eventId===null||!!e.eventId&&e.eventId===t.eventId;return t.filter.includes(e.type)&&n}hasEventBeenHandled(e){return Date.now()-this.lastProcessedEventTime>=My&&this.cachedEventUids.clear(),this.cachedEventUids.has(ph(e))}saveEventToCache(e){this.cachedEventUids.add(ph(e)),this.lastProcessedEventTime=Date.now()}}function ph(r){return[r.type,r.eventId,r.sessionId,r.tenantId].filter(e=>e).join("-")}function EC({type:r,error:e}){return r==="unknown"&&e?.code==="auth/no-auth-event"}function Uy(r){switch(r.type){case"signInViaRedirect":case"linkViaRedirect":case"reauthViaRedirect":return!0;case"unknown":return EC(r);default:return!1}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function Hy(r,e={}){return es(r,"GET","/v1/projects",e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Jy=/^\d{1,3}\.\d{1,3}\.\d{1,3}\.\d{1,3}$/,jy=/^https?/;async function Ky(r){if(r.config.emulator)return;const{authorizedDomains:e}=await Hy(r);for(const t of e)try{if(qy(t))return}catch{}hn(r,"unauthorized-domain")}function qy(r){const e=LB(),{protocol:t,hostname:n}=new URL(e);if(r.startsWith("chrome-extension://")){const o=new URL(r);return o.hostname===""&&n===""?t==="chrome-extension:"&&r.replace("chrome-extension://","")===e.replace("chrome-extension://",""):t==="chrome-extension:"&&o.hostname===n}if(!jy.test(t))return!1;if(Jy.test(r))return n===r;const s=r.replace(/\./g,"\\.");return new RegExp("^(.+\\."+s+"|"+s+")$","i").test(n)}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const zy=new Ei(3e4,6e4);function gh(){const r=Jt().___jsl;if(r?.H){for(const e of Object.keys(r.H))if(r.H[e].r=r.H[e].r||[],r.H[e].L=r.H[e].L||[],r.H[e].r=[...r.H[e].L],r.CP)for(let t=0;t<r.CP.length;t++)r.CP[t]=null}}function $y(r){return new Promise((e,t)=>{function n(){gh(),gapi.load("gapi.iframes",{callback:()=>{e(gapi.iframes.getContext())},ontimeout:()=>{gh(),t(St(r,"network-request-failed"))},timeout:zy.get()})}if(Jt().gapi?.iframes?.Iframe)e(gapi.iframes.getContext());else if(Jt().gapi?.load)n();else{const s=QD("iframefcb");return Jt()[s]=()=>{gapi.load?n():t(St(r,"network-request-failed"))},$D(`${WD()}?onload=${s}`).catch(i=>t(i))}}).catch(e=>{throw fo=null,e})}let fo=null;function Wy(r){return fo=fo||$y(r),fo}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qy=new Ei(5e3,15e3),Yy="__/auth/iframe",Xy="emulator/auth/iframe",Zy={style:{position:"absolute",top:"-100px",width:"1px",height:"1px"},"aria-hidden":"true",tabindex:"-1"},ew=new Map([["identitytoolkit.googleapis.com","p"],["staging-identitytoolkit.sandbox.googleapis.com","s"],["test-identitytoolkit.sandbox.googleapis.com","t"]]);function tw(r){const e=r.config;ne(e.authDomain,r,"auth-domain-config-required");const t=e.emulator?wc(e,Xy):`https://${r.config.authDomain}/${Yy}`,n={apiKey:e.apiKey,appName:r.name,v:Zr},s=ew.get(r.config.apiHost);s&&(n.eid=s);const i=r._getFrameworks();return i.length&&(n.fw=i.join(",")),`${t}?${gi(n).slice(1)}`}async function nw(r){const e=await Wy(r),t=Jt().gapi;return ne(t,r,"internal-error"),e.open({where:document.body,url:tw(r),messageHandlersFilter:t.iframes.CROSS_ORIGIN_IFRAMES_FILTER,attributes:Zy,dontclear:!0},n=>new Promise(async(s,i)=>{await n.restyle({setHideOnLeave:!1});const o=St(r,"network-request-failed"),B=Jt().setTimeout(()=>{i(o)},Qy.get());function c(){Jt().clearTimeout(B),s(n)}n.ping(c).then(c,()=>{i(o)})}))}/**
 * @license
 * Copyright 2020 Google LLC.
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rw={location:"yes",resizable:"yes",statusbar:"yes",toolbar:"no"},sw=500,iw=600,ow="_blank",aw="http://localhost";class mh{constructor(e){this.window=e,this.associatedEvent=null}close(){if(this.window)try{this.window.close()}catch{}}}function Bw(r,e,t,n=sw,s=iw){const i=Math.max((window.screen.availHeight-s)/2,0).toString(),o=Math.max((window.screen.availWidth-n)/2,0).toString();let B="";const c={...rw,width:n.toString(),height:s.toString(),top:i,left:o},u=tt().toLowerCase();t&&(B=Xd(u)?ow:t),Qd(u)&&(e=e||aw,c.scrollbars="yes");const h=Object.entries(c).reduce((g,[D,p])=>`${g}${D}=${p},`,"");if(GD(u)&&B!=="_self")return cw(e||"",B),new mh(null);const d=window.open(e||"",B,h);ne(d,r,"popup-blocked");try{d.focus()}catch{}return new mh(d)}function cw(r,e){const t=document.createElement("a");t.href=r,t.target=e;const n=document.createEvent("MouseEvent");n.initMouseEvent("click",!0,!0,window,1,0,0,0,0,!1,!1,!1,!1,1,null),t.dispatchEvent(n)}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uw="__/auth/handler",lw="emulator/auth/handler",hw=encodeURIComponent("fac");async function Eh(r,e,t,n,s,i){ne(r.config.authDomain,r,"auth-domain-config-required"),ne(r.config.apiKey,r,"invalid-api-key");const o={apiKey:r.config.apiKey,appName:r.name,authType:t,redirectUrl:n,v:Zr,eventId:s};if(e instanceof Rc){e.setDefaultLanguage(r.languageCode),o.providerId=e.providerId||"",Om(e.getCustomParameters())||(o.customParameters=JSON.stringify(e.getCustomParameters()));for(const[h,d]of Object.entries({}))o[h]=d}if(e instanceof ts){const h=e.getScopes().filter(d=>d!=="");h.length>0&&(o.scopes=h.join(","))}r.tenantId&&(o.tid=r.tenantId);const B=o;for(const h of Object.keys(B))B[h]===void 0&&delete B[h];const c=await r._getAppCheckToken(),u=c?`#${hw}=${encodeURIComponent(c)}`:"";return`${fw(r)}?${gi(B).slice(1)}${u}`}function fw({config:r}){return r.emulator?wc(r,lw):`https://${r.authDomain}/${uw}`}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uB="webStorageSupport";class dw{constructor(){this.eventManagers={},this.iframes={},this.originValidationPromises={},this._redirectPersistence=lC,this._completeRedirectFn=Vy,this._overrideRedirectResult=Ly}async _openPopup(e,t,n,s){hr(this.eventManagers[e._key()]?.manager,"_initialize() not called before _openPopup()");const i=await Eh(e,t,n,LB(),s);return Bw(e,i,Sc())}async _openRedirect(e,t,n,s){await this._originValidation(e);const i=await Eh(e,t,n,LB(),s);return Cy(i),new Promise(()=>{})}_initialize(e){const t=e._key();if(this.eventManagers[t]){const{manager:s,promise:i}=this.eventManagers[t];return s?Promise.resolve(s):(hr(i,"If manager is not set, promise should be"),i)}const n=this.initAndGetManager(e);return this.eventManagers[t]={promise:n},n.catch(()=>{delete this.eventManagers[t]}),n}async initAndGetManager(e){const t=await nw(e),n=new Gy(e);return t.register("authEvent",s=>(ne(s?.authEvent,e,"invalid-auth-event"),{status:n.onEvent(s.authEvent)?"ACK":"ERROR"}),gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER),this.eventManagers[e._key()]={manager:n},this.iframes[e._key()]=t,n}_isIframeWebStorageSupported(e,t){this.iframes[e._key()].send(uB,{type:uB},s=>{const i=s?.[0]?.[uB];i!==void 0&&t(!!i),hn(e,"internal-error")},gapi.iframes.CROSS_ORIGIN_IFRAMES_FILTER)}_originValidation(e){const t=e._key();return this.originValidationPromises[t]||(this.originValidationPromises[t]=Ky(e)),this.originValidationPromises[t]}get _shouldInitProactively(){return rC()||Yd()||vc()}}const Cw=dw;var _h="@firebase/auth",Dh="1.13.13";/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pw{constructor(e){this.auth=e,this.internalListeners=new Map}getUid(){return this.assertAuthConfigured(),this.auth.currentUser?.uid||null}async getToken(e){return this.assertAuthConfigured(),await this.auth._initializationPromise,this.auth.currentUser?{accessToken:await this.auth.currentUser.getIdToken(e)}:null}addAuthTokenListener(e){if(this.assertAuthConfigured(),this.internalListeners.has(e))return;const t=this.auth.onIdTokenChanged(n=>{e(n?.stsTokenManager.accessToken||null)});this.internalListeners.set(e,t),this.updateProactiveRefresh()}removeAuthTokenListener(e){this.assertAuthConfigured();const t=this.internalListeners.get(e);t&&(this.internalListeners.delete(e),t(),this.updateProactiveRefresh())}assertAuthConfigured(){ne(this.auth._initializationPromise,"dependent-sdk-initialized-before-auth")}updateProactiveRefresh(){this.internalListeners.size>0?this.auth._startProactiveRefresh():this.auth._stopProactiveRefresh()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function gw(r){switch(r){case"Node":return"node";case"ReactNative":return"rn";case"Worker":return"webworker";case"Cordova":return"cordova";case"WebExtension":return"web-extension";default:return}}function mw(r){Lt(new Pt("auth",(e,{options:t})=>{const n=e.getProvider("app").getImmediate(),s=e.getProvider("heartbeat"),i=e.getProvider("app-check-internal"),{apiKey:o,authDomain:B}=n.options;ne(o&&!o.includes(":"),"invalid-api-key",{appName:n.name});const c={apiKey:o,authDomain:B,clientPlatform:r,apiHost:"identitytoolkit.googleapis.com",tokenApiHost:"securetoken.googleapis.com",apiScheme:"https",sdkClientVersion:sC(r)},u=new qD(n,s,i,c);return XD(u,t),u},"PUBLIC").setInstantiationMode("EXPLICIT").setInstanceCreatedCallback((e,t,n)=>{e.getProvider("auth-internal").initialize()})),Lt(new Pt("auth-internal",e=>{const t=ia(e.getProvider("auth").getImmediate());return(n=>new pw(n))(t)},"PRIVATE").setInstantiationMode("EXPLICIT")),ht(_h,Dh,gw(r)),ht(_h,Dh,"esm2020")}/**
 * @license
 * Copyright 2026 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ew(){return document.getElementsByTagName("head")?.[0]??document}function _w(r){return new Promise((e,t)=>{const n=document.createElement("script");try{md(n,r)}catch(s){t(s);return}n.onload=e,n.onerror=s=>{const i=St("internal-error");i.customData=s,t(i)},n.type="text/javascript",n.charset="UTF-8",Ew().appendChild(n)})}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Dw=300,yw=Bd("authIdTokenMaxAge")||Dw;let yh=null;const ww=r=>async e=>{const t=e&&await e.getIdTokenResult(),n=t&&(new Date().getTime()-Date.parse(t.issuedAtTime))/1e3;if(n&&n>yw)return;const s=t?.token;yh!==s&&(yh=s,await fetch(r,{method:s?"POST":"DELETE",headers:s?{Authorization:`Bearer ${s}`}:{}}))};function Iw(r=mi()){const e=Jn(r,"auth");if(e.isInitialized())return e.getImmediate();const t=YD(r,{popupRedirectResolver:Cw,persistence:[vy,hy,lC]}),n=Bd("authTokenSyncURL");if(n&&typeof isSecureContext=="boolean"&&isSecureContext){const i=new URL(n,location.origin);if(location.origin===i.origin){const o=ww(i.toString());ay(t,o,()=>o(t.currentUser)),oy(t,B=>o(B))}}const s=id("auth");return s&&ZD(t,`http://${s}`),t}zD({loadJS:_w,gapiScript:"https://apis.google.com/js/api.js",recaptchaV2Script:"https://www.google.com/recaptcha/api.js",recaptchaEnterpriseScript:"https://www.google.com/recaptcha/enterprise.js?render="});mw("Browser");var wh=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var Rn,_C;(function(){var r;/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/function e(v,_){function w(){}w.prototype=_.prototype,v.F=_.prototype,v.prototype=new w,v.prototype.constructor=v,v.D=function(b,A,S){for(var y=Array(arguments.length-2),at=2;at<arguments.length;at++)y[at-2]=arguments[at];return _.prototype[A].apply(b,y)}}function t(){this.blockSize=-1}function n(){this.blockSize=-1,this.blockSize=64,this.g=Array(4),this.C=Array(this.blockSize),this.o=this.h=0,this.u()}e(n,t),n.prototype.u=function(){this.g[0]=1732584193,this.g[1]=4023233417,this.g[2]=2562383102,this.g[3]=271733878,this.o=this.h=0};function s(v,_,w){w||(w=0);const b=Array(16);if(typeof _=="string")for(var A=0;A<16;++A)b[A]=_.charCodeAt(w++)|_.charCodeAt(w++)<<8|_.charCodeAt(w++)<<16|_.charCodeAt(w++)<<24;else for(A=0;A<16;++A)b[A]=_[w++]|_[w++]<<8|_[w++]<<16|_[w++]<<24;_=v.g[0],w=v.g[1],A=v.g[2];let S=v.g[3],y;y=_+(S^w&(A^S))+b[0]+3614090360&4294967295,_=w+(y<<7&4294967295|y>>>25),y=S+(A^_&(w^A))+b[1]+3905402710&4294967295,S=_+(y<<12&4294967295|y>>>20),y=A+(w^S&(_^w))+b[2]+606105819&4294967295,A=S+(y<<17&4294967295|y>>>15),y=w+(_^A&(S^_))+b[3]+3250441966&4294967295,w=A+(y<<22&4294967295|y>>>10),y=_+(S^w&(A^S))+b[4]+4118548399&4294967295,_=w+(y<<7&4294967295|y>>>25),y=S+(A^_&(w^A))+b[5]+1200080426&4294967295,S=_+(y<<12&4294967295|y>>>20),y=A+(w^S&(_^w))+b[6]+2821735955&4294967295,A=S+(y<<17&4294967295|y>>>15),y=w+(_^A&(S^_))+b[7]+4249261313&4294967295,w=A+(y<<22&4294967295|y>>>10),y=_+(S^w&(A^S))+b[8]+1770035416&4294967295,_=w+(y<<7&4294967295|y>>>25),y=S+(A^_&(w^A))+b[9]+2336552879&4294967295,S=_+(y<<12&4294967295|y>>>20),y=A+(w^S&(_^w))+b[10]+4294925233&4294967295,A=S+(y<<17&4294967295|y>>>15),y=w+(_^A&(S^_))+b[11]+2304563134&4294967295,w=A+(y<<22&4294967295|y>>>10),y=_+(S^w&(A^S))+b[12]+1804603682&4294967295,_=w+(y<<7&4294967295|y>>>25),y=S+(A^_&(w^A))+b[13]+4254626195&4294967295,S=_+(y<<12&4294967295|y>>>20),y=A+(w^S&(_^w))+b[14]+2792965006&4294967295,A=S+(y<<17&4294967295|y>>>15),y=w+(_^A&(S^_))+b[15]+1236535329&4294967295,w=A+(y<<22&4294967295|y>>>10),y=_+(A^S&(w^A))+b[1]+4129170786&4294967295,_=w+(y<<5&4294967295|y>>>27),y=S+(w^A&(_^w))+b[6]+3225465664&4294967295,S=_+(y<<9&4294967295|y>>>23),y=A+(_^w&(S^_))+b[11]+643717713&4294967295,A=S+(y<<14&4294967295|y>>>18),y=w+(S^_&(A^S))+b[0]+3921069994&4294967295,w=A+(y<<20&4294967295|y>>>12),y=_+(A^S&(w^A))+b[5]+3593408605&4294967295,_=w+(y<<5&4294967295|y>>>27),y=S+(w^A&(_^w))+b[10]+38016083&4294967295,S=_+(y<<9&4294967295|y>>>23),y=A+(_^w&(S^_))+b[15]+3634488961&4294967295,A=S+(y<<14&4294967295|y>>>18),y=w+(S^_&(A^S))+b[4]+3889429448&4294967295,w=A+(y<<20&4294967295|y>>>12),y=_+(A^S&(w^A))+b[9]+568446438&4294967295,_=w+(y<<5&4294967295|y>>>27),y=S+(w^A&(_^w))+b[14]+3275163606&4294967295,S=_+(y<<9&4294967295|y>>>23),y=A+(_^w&(S^_))+b[3]+4107603335&4294967295,A=S+(y<<14&4294967295|y>>>18),y=w+(S^_&(A^S))+b[8]+1163531501&4294967295,w=A+(y<<20&4294967295|y>>>12),y=_+(A^S&(w^A))+b[13]+2850285829&4294967295,_=w+(y<<5&4294967295|y>>>27),y=S+(w^A&(_^w))+b[2]+4243563512&4294967295,S=_+(y<<9&4294967295|y>>>23),y=A+(_^w&(S^_))+b[7]+1735328473&4294967295,A=S+(y<<14&4294967295|y>>>18),y=w+(S^_&(A^S))+b[12]+2368359562&4294967295,w=A+(y<<20&4294967295|y>>>12),y=_+(w^A^S)+b[5]+4294588738&4294967295,_=w+(y<<4&4294967295|y>>>28),y=S+(_^w^A)+b[8]+2272392833&4294967295,S=_+(y<<11&4294967295|y>>>21),y=A+(S^_^w)+b[11]+1839030562&4294967295,A=S+(y<<16&4294967295|y>>>16),y=w+(A^S^_)+b[14]+4259657740&4294967295,w=A+(y<<23&4294967295|y>>>9),y=_+(w^A^S)+b[1]+2763975236&4294967295,_=w+(y<<4&4294967295|y>>>28),y=S+(_^w^A)+b[4]+1272893353&4294967295,S=_+(y<<11&4294967295|y>>>21),y=A+(S^_^w)+b[7]+4139469664&4294967295,A=S+(y<<16&4294967295|y>>>16),y=w+(A^S^_)+b[10]+3200236656&4294967295,w=A+(y<<23&4294967295|y>>>9),y=_+(w^A^S)+b[13]+681279174&4294967295,_=w+(y<<4&4294967295|y>>>28),y=S+(_^w^A)+b[0]+3936430074&4294967295,S=_+(y<<11&4294967295|y>>>21),y=A+(S^_^w)+b[3]+3572445317&4294967295,A=S+(y<<16&4294967295|y>>>16),y=w+(A^S^_)+b[6]+76029189&4294967295,w=A+(y<<23&4294967295|y>>>9),y=_+(w^A^S)+b[9]+3654602809&4294967295,_=w+(y<<4&4294967295|y>>>28),y=S+(_^w^A)+b[12]+3873151461&4294967295,S=_+(y<<11&4294967295|y>>>21),y=A+(S^_^w)+b[15]+530742520&4294967295,A=S+(y<<16&4294967295|y>>>16),y=w+(A^S^_)+b[2]+3299628645&4294967295,w=A+(y<<23&4294967295|y>>>9),y=_+(A^(w|~S))+b[0]+4096336452&4294967295,_=w+(y<<6&4294967295|y>>>26),y=S+(w^(_|~A))+b[7]+1126891415&4294967295,S=_+(y<<10&4294967295|y>>>22),y=A+(_^(S|~w))+b[14]+2878612391&4294967295,A=S+(y<<15&4294967295|y>>>17),y=w+(S^(A|~_))+b[5]+4237533241&4294967295,w=A+(y<<21&4294967295|y>>>11),y=_+(A^(w|~S))+b[12]+1700485571&4294967295,_=w+(y<<6&4294967295|y>>>26),y=S+(w^(_|~A))+b[3]+2399980690&4294967295,S=_+(y<<10&4294967295|y>>>22),y=A+(_^(S|~w))+b[10]+4293915773&4294967295,A=S+(y<<15&4294967295|y>>>17),y=w+(S^(A|~_))+b[1]+2240044497&4294967295,w=A+(y<<21&4294967295|y>>>11),y=_+(A^(w|~S))+b[8]+1873313359&4294967295,_=w+(y<<6&4294967295|y>>>26),y=S+(w^(_|~A))+b[15]+4264355552&4294967295,S=_+(y<<10&4294967295|y>>>22),y=A+(_^(S|~w))+b[6]+2734768916&4294967295,A=S+(y<<15&4294967295|y>>>17),y=w+(S^(A|~_))+b[13]+1309151649&4294967295,w=A+(y<<21&4294967295|y>>>11),y=_+(A^(w|~S))+b[4]+4149444226&4294967295,_=w+(y<<6&4294967295|y>>>26),y=S+(w^(_|~A))+b[11]+3174756917&4294967295,S=_+(y<<10&4294967295|y>>>22),y=A+(_^(S|~w))+b[2]+718787259&4294967295,A=S+(y<<15&4294967295|y>>>17),y=w+(S^(A|~_))+b[9]+3951481745&4294967295,v.g[0]=v.g[0]+_&4294967295,v.g[1]=v.g[1]+(A+(y<<21&4294967295|y>>>11))&4294967295,v.g[2]=v.g[2]+A&4294967295,v.g[3]=v.g[3]+S&4294967295}n.prototype.v=function(v,_){_===void 0&&(_=v.length);const w=_-this.blockSize,b=this.C;let A=this.h,S=0;for(;S<_;){if(A==0)for(;S<=w;)s(this,v,S),S+=this.blockSize;if(typeof v=="string"){for(;S<_;)if(b[A++]=v.charCodeAt(S++),A==this.blockSize){s(this,b),A=0;break}}else for(;S<_;)if(b[A++]=v[S++],A==this.blockSize){s(this,b),A=0;break}}this.h=A,this.o+=_},n.prototype.A=function(){var v=Array((this.h<56?this.blockSize:this.blockSize*2)-this.h);v[0]=128;for(var _=1;_<v.length-8;++_)v[_]=0;_=this.o*8;for(var w=v.length-8;w<v.length;++w)v[w]=_&255,_/=256;for(this.v(v),v=Array(16),_=0,w=0;w<4;++w)for(let b=0;b<32;b+=8)v[_++]=this.g[w]>>>b&255;return v};function i(v,_){var w=B;return Object.prototype.hasOwnProperty.call(w,v)?w[v]:w[v]=_(v)}function o(v,_){this.h=_;const w=[];let b=!0;for(let A=v.length-1;A>=0;A--){const S=v[A]|0;b&&S==_||(w[A]=S,b=!1)}this.g=w}var B={};function c(v){return-128<=v&&v<128?i(v,function(_){return new o([_|0],_<0?-1:0)}):new o([v|0],v<0?-1:0)}function u(v){if(isNaN(v)||!isFinite(v))return d;if(v<0)return L(u(-v));const _=[];let w=1;for(let b=0;v>=w;b++)_[b]=v/w|0,w*=4294967296;return new o(_,0)}function h(v,_){if(v.length==0)throw Error("number format error: empty string");if(_=_||10,_<2||36<_)throw Error("radix out of range: "+_);if(v.charAt(0)=="-")return L(h(v.substring(1),_));if(v.indexOf("-")>=0)throw Error('number format error: interior "-" character');const w=u(Math.pow(_,8));let b=d;for(let S=0;S<v.length;S+=8){var A=Math.min(8,v.length-S);const y=parseInt(v.substring(S,S+A),_);A<8?(A=u(Math.pow(_,A)),b=b.j(A).add(u(y))):(b=b.j(w),b=b.add(u(y)))}return b}var d=c(0),g=c(1),D=c(16777216);r=o.prototype,r.m=function(){if(N(this))return-L(this).m();let v=0,_=1;for(let w=0;w<this.g.length;w++){const b=this.i(w);v+=(b>=0?b:4294967296+b)*_,_*=4294967296}return v},r.toString=function(v){if(v=v||10,v<2||36<v)throw Error("radix out of range: "+v);if(p(this))return"0";if(N(this))return"-"+L(this).toString(v);const _=u(Math.pow(v,6));var w=this;let b="";for(;;){const A=ie(w,_).g;w=H(w,A.j(_));let S=((w.g.length>0?w.g[0]:w.h)>>>0).toString(v);if(w=A,p(w))return S+b;for(;S.length<6;)S="0"+S;b=S+b}},r.i=function(v){return v<0?0:v<this.g.length?this.g[v]:this.h};function p(v){if(v.h!=0)return!1;for(let _=0;_<v.g.length;_++)if(v.g[_]!=0)return!1;return!0}function N(v){return v.h==-1}r.l=function(v){return v=H(this,v),N(v)?-1:p(v)?0:1};function L(v){const _=v.g.length,w=[];for(let b=0;b<_;b++)w[b]=~v.g[b];return new o(w,~v.h).add(g)}r.abs=function(){return N(this)?L(this):this},r.add=function(v){const _=Math.max(this.g.length,v.g.length),w=[];let b=0;for(let A=0;A<=_;A++){let S=b+(this.i(A)&65535)+(v.i(A)&65535),y=(S>>>16)+(this.i(A)>>>16)+(v.i(A)>>>16);b=y>>>16,S&=65535,y&=65535,w[A]=y<<16|S}return new o(w,w[w.length-1]&-2147483648?-1:0)};function H(v,_){return v.add(L(_))}r.j=function(v){if(p(this)||p(v))return d;if(N(this))return N(v)?L(this).j(L(v)):L(L(this).j(v));if(N(v))return L(this.j(L(v)));if(this.l(D)<0&&v.l(D)<0)return u(this.m()*v.m());const _=this.g.length+v.g.length,w=[];for(var b=0;b<2*_;b++)w[b]=0;for(b=0;b<this.g.length;b++)for(let A=0;A<v.g.length;A++){const S=this.i(b)>>>16,y=this.i(b)&65535,at=v.i(A)>>>16,Kn=v.i(A)&65535;w[2*b+2*A]+=y*Kn,W(w,2*b+2*A),w[2*b+2*A+1]+=S*Kn,W(w,2*b+2*A+1),w[2*b+2*A+1]+=y*at,W(w,2*b+2*A+1),w[2*b+2*A+2]+=S*at,W(w,2*b+2*A+2)}for(v=0;v<_;v++)w[v]=w[2*v+1]<<16|w[2*v];for(v=_;v<2*_;v++)w[v]=0;return new o(w,0)};function W(v,_){for(;(v[_]&65535)!=v[_];)v[_+1]+=v[_]>>>16,v[_]&=65535,_++}function $(v,_){this.g=v,this.h=_}function ie(v,_){if(p(_))throw Error("division by zero");if(p(v))return new $(d,d);if(N(v))return _=ie(L(v),_),new $(L(_.g),L(_.h));if(N(_))return _=ie(v,L(_)),new $(L(_.g),_.h);if(v.g.length>30){if(N(v)||N(_))throw Error("slowDivide_ only works with positive integers.");for(var w=g,b=_;b.l(v)<=0;)w=Te(w),b=Te(b);var A=pe(w,1),S=pe(b,1);for(b=pe(b,2),w=pe(w,2);!p(b);){var y=S.add(b);y.l(v)<=0&&(A=A.add(w),S=y),b=pe(b,1),w=pe(w,1)}return _=H(v,A.j(_)),new $(A,_)}for(A=d;v.l(_)>=0;){for(w=Math.max(1,Math.floor(v.m()/_.m())),b=Math.ceil(Math.log(w)/Math.LN2),b=b<=48?1:Math.pow(2,b-48),S=u(w),y=S.j(_);N(y)||y.l(v)>0;)w-=b,S=u(w),y=S.j(_);p(S)&&(S=g),A=A.add(S),v=H(v,y)}return new $(A,v)}r.B=function(v){return ie(this,v).h},r.and=function(v){const _=Math.max(this.g.length,v.g.length),w=[];for(let b=0;b<_;b++)w[b]=this.i(b)&v.i(b);return new o(w,this.h&v.h)},r.or=function(v){const _=Math.max(this.g.length,v.g.length),w=[];for(let b=0;b<_;b++)w[b]=this.i(b)|v.i(b);return new o(w,this.h|v.h)},r.xor=function(v){const _=Math.max(this.g.length,v.g.length),w=[];for(let b=0;b<_;b++)w[b]=this.i(b)^v.i(b);return new o(w,this.h^v.h)};function Te(v){const _=v.g.length+1,w=[];for(let b=0;b<_;b++)w[b]=v.i(b)<<1|v.i(b-1)>>>31;return new o(w,v.h)}function pe(v,_){const w=_>>5;_%=32;const b=v.g.length-w,A=[];for(let S=0;S<b;S++)A[S]=_>0?v.i(S+w)>>>_|v.i(S+w+1)<<32-_:v.i(S+w);return new o(A,v.h)}n.prototype.digest=n.prototype.A,n.prototype.reset=n.prototype.u,n.prototype.update=n.prototype.v,_C=n,o.prototype.add=o.prototype.add,o.prototype.multiply=o.prototype.j,o.prototype.modulo=o.prototype.B,o.prototype.compare=o.prototype.l,o.prototype.toNumber=o.prototype.m,o.prototype.toString=o.prototype.toString,o.prototype.getBits=o.prototype.i,o.fromNumber=u,o.fromString=h,Rn=o}).apply(typeof wh<"u"?wh:typeof self<"u"?self:typeof window<"u"?window:{});function Ke(r,e,t,n){if(t==="a"&&!n)throw new TypeError("Private accessor was defined without a getter");if(typeof e=="function"?r!==e||!n:!e.has(r))throw new TypeError("Cannot read private member from an object whose class did not declare it");return t==="m"?n:t==="a"?n.call(r):n?n.value:e.get(r)}var Qi=typeof globalThis<"u"?globalThis:typeof window<"u"?window:typeof global<"u"?global:typeof self<"u"?self:{};/** @license
Copyright The Closure Library Authors.
SPDX-License-Identifier: Apache-2.0
*/var DC,bs,yC,Co,kB,wC,IC,TC;(function(){var r,e=Object.defineProperty;function t(a){a=[typeof globalThis=="object"&&globalThis,a,typeof window=="object"&&window,typeof self=="object"&&self,typeof Qi=="object"&&Qi];for(var l=0;l<a.length;++l){var f=a[l];if(f&&f.Math==Math)return f}throw Error("Cannot find global object")}var n=t(this);function s(a,l){if(l)e:{var f=n;a=a.split(".");for(var C=0;C<a.length-1;C++){var R=a[C];if(!(R in f))break e;f=f[R]}a=a[a.length-1],C=f[a],l=l(C),l!=C&&l!=null&&e(f,a,{configurable:!0,writable:!0,value:l})}}s("Symbol.dispose",function(a){return a||Symbol("Symbol.dispose")}),s("Array.prototype.values",function(a){return a||function(){return this[Symbol.iterator]()}}),s("Object.entries",function(a){return a||function(l){var f=[],C;for(C in l)Object.prototype.hasOwnProperty.call(l,C)&&f.push([C,l[C]]);return f}});/** @license

 Copyright The Closure Library Authors.
 SPDX-License-Identifier: Apache-2.0
*/var i=i||{},o=this||self;function B(a){var l=typeof a;return l=="object"&&a!=null||l=="function"}function c(a,l,f){return a.call.apply(a.bind,arguments)}function u(a,l,f){return u=c,u.apply(null,arguments)}function h(a,l){var f=Array.prototype.slice.call(arguments,1);return function(){var C=f.slice();return C.push.apply(C,arguments),a.apply(this,C)}}function d(a,l){function f(){}f.prototype=l.prototype,a.Z=l.prototype,a.prototype=new f,a.prototype.constructor=a,a.Ob=function(C,R,O){for(var J=Array(arguments.length-2),Be=2;Be<arguments.length;Be++)J[Be-2]=arguments[Be];return l.prototype[R].apply(C,J)}}var g=typeof AsyncContext<"u"&&typeof AsyncContext.Snapshot=="function"?a=>a&&AsyncContext.Snapshot.wrap(a):a=>a;function D(a){const l=a.length;if(l>0){const f=Array(l);for(let C=0;C<l;C++)f[C]=a[C];return f}return[]}function p(a,l){for(let C=1;C<arguments.length;C++){const R=arguments[C];var f=typeof R;if(f=f!="object"?f:R?Array.isArray(R)?"array":f:"null",f=="array"||f=="object"&&typeof R.length=="number"){f=a.length||0;const O=R.length||0;a.length=f+O;for(let J=0;J<O;J++)a[f+J]=R[J]}else a.push(R)}}class N{constructor(l,f){this.i=l,this.j=f,this.h=0,this.g=null}get(){let l;return this.h>0?(this.h--,l=this.g,this.g=l.next,l.next=null):l=this.i(),l}}function L(a){o.setTimeout(()=>{throw a},0)}function H(){var a=v;let l=null;return a.g&&(l=a.g,a.g=a.g.next,a.g||(a.h=null),l.next=null),l}class W{constructor(){this.h=this.g=null}add(l,f){const C=$.get();C.set(l,f),this.h?this.h.next=C:this.g=C,this.h=C}}var $=new N(()=>new ie,a=>a.reset());class ie{constructor(){this.next=this.g=this.h=null}set(l,f){this.h=l,this.g=f,this.next=null}reset(){this.next=this.g=this.h=null}}let Te,pe=!1,v=new W,_=()=>{const a=Promise.resolve(void 0);Te=()=>{a.then(w)}};function w(){for(var a;a=H();){try{a.h.call(a.g)}catch(f){L(f)}var l=$;l.j(a),l.h<100&&(l.h++,a.next=l.g,l.g=a)}pe=!1}function b(){this.u=this.u,this.C=this.C}b.prototype.u=!1,b.prototype.dispose=function(){this.u||(this.u=!0,this.N())},b.prototype[Symbol.dispose]=function(){this.dispose()},b.prototype.N=function(){if(this.C)for(;this.C.length;)this.C.shift()()};function A(a,l){this.type=a,this.g=this.target=l,this.defaultPrevented=!1}A.prototype.h=function(){this.defaultPrevented=!0};var S=(function(){if(!o.addEventListener||!Object.defineProperty)return!1;var a=!1,l=Object.defineProperty({},"passive",{get:function(){a=!0}});try{const f=()=>{};o.addEventListener("test",f,l),o.removeEventListener("test",f,l)}catch{}return a})();function y(a){return/^[\s\xa0]*$/.test(a)}function at(a,l){A.call(this,a?a.type:""),this.relatedTarget=this.g=this.target=null,this.button=this.screenY=this.screenX=this.clientY=this.clientX=0,this.key="",this.metaKey=this.shiftKey=this.altKey=this.ctrlKey=!1,this.state=null,this.pointerId=0,this.pointerType="",this.i=null,a&&this.init(a,l)}d(at,A),at.prototype.init=function(a,l){const f=this.type=a.type,C=a.changedTouches&&a.changedTouches.length?a.changedTouches[0]:null;this.target=a.target||a.srcElement,this.g=l,l=a.relatedTarget,l||(f=="mouseover"?l=a.fromElement:f=="mouseout"&&(l=a.toElement)),this.relatedTarget=l,C?(this.clientX=C.clientX!==void 0?C.clientX:C.pageX,this.clientY=C.clientY!==void 0?C.clientY:C.pageY,this.screenX=C.screenX||0,this.screenY=C.screenY||0):(this.clientX=a.clientX!==void 0?a.clientX:a.pageX,this.clientY=a.clientY!==void 0?a.clientY:a.pageY,this.screenX=a.screenX||0,this.screenY=a.screenY||0),this.button=a.button,this.key=a.key||"",this.ctrlKey=a.ctrlKey,this.altKey=a.altKey,this.shiftKey=a.shiftKey,this.metaKey=a.metaKey,this.pointerId=a.pointerId||0,this.pointerType=a.pointerType,this.state=a.state,this.i=a,a.defaultPrevented&&at.Z.h.call(this)},at.prototype.h=function(){at.Z.h.call(this);const a=this.i;a.preventDefault?a.preventDefault():a.returnValue=!1};var Kn="closure_listenable_"+(Math.random()*1e6|0),Og=0;function Fg(a,l,f,C,R){this.listener=a,this.proxy=null,this.src=l,this.type=f,this.capture=!!C,this.ha=R,this.key=++Og,this.da=this.fa=!1}function Oi(a){a.da=!0,a.listener=null,a.proxy=null,a.src=null,a.ha=null}function Fi(a,l,f){for(const C in a)l.call(f,a[C],C,a)}function Lg(a,l){for(const f in a)l.call(void 0,a[f],f,a)}function xu(a){const l={};for(const f in a)l[f]=a[f];return l}const ku="constructor hasOwnProperty isPrototypeOf propertyIsEnumerable toLocaleString toString valueOf".split(" ");function Vu(a,l){let f,C;for(let R=1;R<arguments.length;R++){C=arguments[R];for(f in C)a[f]=C[f];for(let O=0;O<ku.length;O++)f=ku[O],Object.prototype.hasOwnProperty.call(C,f)&&(a[f]=C[f])}}function Li(a){this.src=a,this.g={},this.h=0}Li.prototype.add=function(a,l,f,C,R){const O=a.toString();a=this.g[O],a||(a=this.g[O]=[],this.h++);const J=Sa(a,l,C,R);return J>-1?(l=a[J],f||(l.fa=!1)):(l=new Fg(l,this.src,O,!!C,R),l.fa=f,a.push(l)),l};function Ra(a,l){const f=l.type;if(f in a.g){var C=a.g[f],R=Array.prototype.indexOf.call(C,l,void 0),O;(O=R>=0)&&Array.prototype.splice.call(C,R,1),O&&(Oi(l),a.g[f].length==0&&(delete a.g[f],a.h--))}}function Sa(a,l,f,C){for(let R=0;R<a.length;++R){const O=a[R];if(!O.da&&O.listener==l&&O.capture==!!f&&O.ha==C)return R}return-1}var Pa="closure_lm_"+(Math.random()*1e6|0),Na={};function Mu(a,l,f,C,R){if(Array.isArray(l)){for(let O=0;O<l.length;O++)Mu(a,l[O],f,C,R);return null}return f=Hu(f),a&&a[Kn]?a.J(l,f,B(C)?!!C.capture:!1,R):xg(a,l,f,!1,C,R)}function xg(a,l,f,C,R,O){if(!l)throw Error("Invalid event type");const J=B(R)?!!R.capture:!!R;let Be=Fa(a);if(Be||(a[Pa]=Be=new Li(a)),f=Be.add(l,f,C,J,O),f.proxy)return f;if(C=kg(),f.proxy=C,C.src=a,C.listener=f,a.addEventListener)S||(R=J),R===void 0&&(R=!1),a.addEventListener(l.toString(),C,R);else if(a.attachEvent)a.attachEvent(Uu(l.toString()),C);else if(a.addListener&&a.removeListener)a.addListener(C);else throw Error("addEventListener and attachEvent are unavailable.");return f}function kg(){function a(f){return l.call(a.src,a.listener,f)}const l=Vg;return a}function Gu(a,l,f,C,R){if(Array.isArray(l))for(var O=0;O<l.length;O++)Gu(a,l[O],f,C,R);else C=B(C)?!!C.capture:!!C,f=Hu(f),a&&a[Kn]?(a=a.i,O=String(l).toString(),O in a.g&&(l=a.g[O],f=Sa(l,f,C,R),f>-1&&(Oi(l[f]),Array.prototype.splice.call(l,f,1),l.length==0&&(delete a.g[O],a.h--)))):a&&(a=Fa(a))&&(l=a.g[l.toString()],a=-1,l&&(a=Sa(l,f,C,R)),(f=a>-1?l[a]:null)&&Oa(f))}function Oa(a){if(typeof a!="number"&&a&&!a.da){var l=a.src;if(l&&l[Kn])Ra(l.i,a);else{var f=a.type,C=a.proxy;l.removeEventListener?l.removeEventListener(f,C,a.capture):l.detachEvent?l.detachEvent(Uu(f),C):l.addListener&&l.removeListener&&l.removeListener(C),(f=Fa(l))?(Ra(f,a),f.h==0&&(f.src=null,l[Pa]=null)):Oi(a)}}}function Uu(a){return a in Na?Na[a]:Na[a]="on"+a}function Vg(a,l){if(a.da)a=!0;else{l=new at(l,this);const f=a.listener,C=a.ha||a.src;a.fa&&Oa(a),a=f.call(C,l)}return a}function Fa(a){return a=a[Pa],a instanceof Li?a:null}var La="__closure_events_fn_"+(Math.random()*1e9>>>0);function Hu(a){return typeof a=="function"?a:(a[La]||(a[La]=function(l){return a.handleEvent(l)}),a[La])}function $e(){b.call(this),this.i=new Li(this),this.M=this,this.G=null}d($e,b),$e.prototype[Kn]=!0,$e.prototype.removeEventListener=function(a,l,f,C){Gu(this,a,l,f,C)};function rt(a,l){var f,C=a.G;if(C)for(f=[];C;C=C.G)f.push(C);if(a=a.M,C=l.type||l,typeof l=="string")l=new A(l,a);else if(l instanceof A)l.target=l.target||a;else{var R=l;l=new A(C,a),Vu(l,R)}R=!0;let O,J;if(f)for(J=f.length-1;J>=0;J--)O=l.g=f[J],R=xi(O,C,!0,l)&&R;if(O=l.g=a,R=xi(O,C,!0,l)&&R,R=xi(O,C,!1,l)&&R,f)for(J=0;J<f.length;J++)O=l.g=f[J],R=xi(O,C,!1,l)&&R}$e.prototype.N=function(){if($e.Z.N.call(this),this.i){var a=this.i;for(const l in a.g){const f=a.g[l];for(let C=0;C<f.length;C++)Oi(f[C]);delete a.g[l],a.h--}}this.G=null},$e.prototype.J=function(a,l,f,C){return this.i.add(String(a),l,!1,f,C)},$e.prototype.K=function(a,l,f,C){return this.i.add(String(a),l,!0,f,C)};function xi(a,l,f,C){if(l=a.i.g[String(l)],!l)return!0;l=l.concat();let R=!0;for(let O=0;O<l.length;++O){const J=l[O];if(J&&!J.da&&J.capture==f){const Be=J.listener,Fe=J.ha||J.src;J.fa&&Ra(a.i,J),R=Be.call(Fe,C)!==!1&&R}}return R&&!C.defaultPrevented}function Mg(a,l){if(typeof a!="function")if(a&&typeof a.handleEvent=="function")a=u(a.handleEvent,a);else throw Error("Invalid listener argument");return Number(l)>2147483647?-1:o.setTimeout(a,l||0)}function Ju(a){a.g=Mg(()=>{a.g=null,a.i&&(a.i=!1,Ju(a))},a.l);const l=a.h;a.h=null,a.m.apply(null,l)}class Gg extends b{constructor(l,f){super(),this.m=l,this.l=f,this.h=null,this.i=!1,this.g=null}j(l){this.h=arguments,this.g?this.i=!0:Ju(this)}N(){super.N(),this.g&&(o.clearTimeout(this.g),this.g=null,this.i=!1,this.h=null)}}function cs(a){b.call(this),this.h=a,this.g={}}d(cs,b);var ju=[];function Ku(a){Fi(a.g,function(l,f){this.g.hasOwnProperty(f)&&Oa(l)},a),a.g={}}cs.prototype.N=function(){cs.Z.N.call(this),Ku(this)},cs.prototype.handleEvent=function(){throw Error("EventHandler.handleEvent not implemented")};var xa=o.JSON.stringify,Ug=o.JSON.parse,Hg=class{stringify(a){return o.JSON.stringify(a,void 0)}parse(a){return o.JSON.parse(a,void 0)}};function qu(){}function zu(){}var us={OPEN:"a",hb:"b",ERROR:"c",tb:"d"};function ka(){A.call(this,"d")}d(ka,A);function Va(){A.call(this,"c")}d(Va,A);var qn={},$u=null;function ki(){return $u=$u||new $e}qn.Ia="serverreachability";function Wu(a){A.call(this,qn.Ia,a)}d(Wu,A);function ls(a){const l=ki();rt(l,new Wu(l))}qn.STAT_EVENT="statevent";function Qu(a,l){A.call(this,qn.STAT_EVENT,a),this.stat=l}d(Qu,A);function st(a){const l=ki();rt(l,new Qu(l,a))}qn.Ja="timingevent";function Yu(a,l){A.call(this,qn.Ja,a),this.size=l}d(Yu,A);function hs(a,l){if(typeof a!="function")throw Error("Fn must not be null and must be a function");return o.setTimeout(function(){a()},l)}function fs(){this.g=!0}fs.prototype.ua=function(){this.g=!1};function Jg(a,l,f,C,R,O){a.info(function(){if(a.g)if(O){var J="",Be=O.split("&");for(let Ee=0;Ee<Be.length;Ee++){var Fe=Be[Ee].split("=");if(Fe.length>1){const ke=Fe[0];Fe=Fe[1];const Vt=ke.split("_");J=Vt.length>=2&&Vt[1]=="type"?J+(ke+"="+Fe+"&"):J+(ke+"=redacted&")}}}else J=null;else J=O;return"XMLHTTP REQ ("+C+") [attempt "+R+"]: "+l+`
`+f+`
`+J})}function jg(a,l,f,C,R,O,J){a.info(function(){return"XMLHTTP RESP ("+C+") [ attempt "+R+"]: "+l+`
`+f+`
`+O+" "+J})}function Tr(a,l,f,C){a.info(function(){return"XMLHTTP TEXT ("+l+"): "+qg(a,f)+(C?" "+C:"")})}function Kg(a,l){a.info(function(){return"TIMEOUT: "+l})}fs.prototype.info=function(){};function qg(a,l){if(!a.g)return l;if(!l)return null;try{const O=JSON.parse(l);if(O){for(a=0;a<O.length;a++)if(Array.isArray(O[a])){var f=O[a];if(!(f.length<2)){var C=f[1];if(Array.isArray(C)&&!(C.length<1)){var R=C[0];if(R!="noop"&&R!="stop"&&R!="close")for(let J=1;J<C.length;J++)C[J]=""}}}}return xa(O)}catch{return l}}var Vi={NO_ERROR:0,cb:1,qb:2,pb:3,kb:4,ob:5,rb:6,Ga:7,TIMEOUT:8,ub:9},Xu={ib:"complete",Fb:"success",ERROR:"error",Ga:"abort",xb:"ready",yb:"readystatechange",TIMEOUT:"timeout",sb:"incrementaldata",wb:"progress",lb:"downloadprogress",Nb:"uploadprogress"},Zu;function Ma(){}d(Ma,qu),Ma.prototype.g=function(){return new XMLHttpRequest},Zu=new Ma;function ds(a){return encodeURIComponent(String(a))}function zg(a){var l=1;a=a.split(":");const f=[];for(;l>0&&a.length;)f.push(a.shift()),l--;return a.length&&f.push(a.join(":")),f}function dn(a,l,f,C){this.j=a,this.i=l,this.l=f,this.S=C||1,this.V=new cs(this),this.H=45e3,this.J=null,this.o=!1,this.u=this.B=this.A=this.M=this.F=this.T=this.D=null,this.G=[],this.g=null,this.C=0,this.m=this.v=null,this.X=-1,this.K=!1,this.P=0,this.O=null,this.W=this.L=this.U=this.R=!1,this.h=new el}function el(){this.i=null,this.g="",this.h=!1}var tl={},Ga={};function Ua(a,l,f){a.M=1,a.A=Gi(kt(l)),a.u=f,a.R=!0,nl(a,null)}function nl(a,l){a.F=Date.now(),Mi(a),a.B=kt(a.A);var f=a.B,C=a.S;Array.isArray(C)||(C=[String(C)]),Cl(f.i,"t",C),a.C=0,f=a.j.L,a.h=new el,a.g=Ol(a.j,f?l:null,!a.u),a.P>0&&(a.O=new Gg(u(a.Y,a,a.g),a.P)),l=a.V,f=a.g,C=a.ba;var R="readystatechange";Array.isArray(R)||(R&&(ju[0]=R.toString()),R=ju);for(let O=0;O<R.length;O++){const J=Mu(f,R[O],C||l.handleEvent,!1,l.h||l);if(!J)break;l.g[J.key]=J}l=a.J?xu(a.J):{},a.u?(a.v||(a.v="POST"),l["Content-Type"]="application/x-www-form-urlencoded",a.g.ea(a.B,a.v,a.u,l)):(a.v="GET",a.g.ea(a.B,a.v,null,l)),ls(),Jg(a.i,a.v,a.B,a.l,a.S,a.u)}dn.prototype.ba=function(a){a=a.target;const l=this.O;l&&gn(a)==3?l.j():this.Y(a)},dn.prototype.Y=function(a){try{if(a==this.g)e:{const Be=gn(this.g),Fe=this.g.ya(),Ee=this.g.ca();if(!(Be<3)&&(Be!=3||this.g&&(this.h.h||this.g.la()||yl(this.g)))){this.K||Be!=4||Fe==7||(Fe==8||Ee<=0?ls(3):ls(2)),Ha(this);var l=this.g.ca();this.X=l;var f=$g(this);if(this.o=l==200,jg(this.i,this.v,this.B,this.l,this.S,Be,l),this.o){if(this.U&&!this.L){t:{if(this.g){var C,R=this.g;if((C=R.g?R.g.getResponseHeader("X-HTTP-Initial-Response"):null)&&!y(C)){var O=C;break t}}O=null}if(a=O)Tr(this.i,this.l,a,"Initial handshake response via X-HTTP-Initial-Response"),this.L=!0,Ja(this,a);else{this.o=!1,this.m=3,st(12),zn(this),Cs(this);break e}}if(this.R){a=!0;let ke;for(;!this.K&&this.C<f.length;)if(ke=Wg(this,f),ke==Ga){Be==4&&(this.m=4,st(14),a=!1),Tr(this.i,this.l,null,"[Incomplete Response]");break}else if(ke==tl){this.m=4,st(15),Tr(this.i,this.l,f,"[Invalid Chunk]"),a=!1;break}else Tr(this.i,this.l,ke,null),Ja(this,ke);if(rl(this)&&this.C!=0&&(this.h.g=this.h.g.slice(this.C),this.C=0),Be!=4||f.length!=0||this.h.h||(this.m=1,st(16),a=!1),this.o=this.o&&a,!a)Tr(this.i,this.l,f,"[Invalid Chunked Response]"),zn(this),Cs(this);else if(f.length>0&&!this.W){this.W=!0;var J=this.j;J.g==this&&J.aa&&!J.P&&(J.j.info("Great, no buffering proxy detected. Bytes received: "+f.length),Ya(J),J.P=!0,st(11))}}else Tr(this.i,this.l,f,null),Ja(this,f);Be==4&&zn(this),this.o&&!this.K&&(Be==4?Rl(this.j,this):(this.o=!1,Mi(this)))}else cm(this.g),l==400&&f.indexOf("Unknown SID")>0?(this.m=3,st(12)):(this.m=0,st(13)),zn(this),Cs(this)}}}catch{}finally{}};function $g(a){if(!rl(a))return a.g.la();const l=yl(a.g);if(l==="")return"";let f="";const C=l.length,R=gn(a.g)==4;if(!a.h.i){if(typeof TextDecoder>"u")return zn(a),Cs(a),"";a.h.i=new o.TextDecoder}for(let O=0;O<C;O++)a.h.h=!0,f+=a.h.i.decode(l[O],{stream:!(R&&O==C-1)});return l.length=0,a.h.g+=f,a.C=0,a.h.g}function rl(a){return a.g?a.v=="GET"&&a.M!=2&&a.j.Aa:!1}function Wg(a,l){var f=a.C,C=l.indexOf(`
`,f);return C==-1?Ga:(f=Number(l.substring(f,C)),isNaN(f)?tl:(C+=1,C+f>l.length?Ga:(l=l.slice(C,C+f),a.C=C+f,l)))}dn.prototype.cancel=function(){this.K=!0,zn(this)};function Mi(a){a.T=Date.now()+a.H,sl(a,a.H)}function sl(a,l){if(a.D!=null)throw Error("WatchDog timer not null");a.D=hs(u(a.aa,a),l)}function Ha(a){a.D&&(o.clearTimeout(a.D),a.D=null)}dn.prototype.aa=function(){this.D=null;const a=Date.now();a-this.T>=0?(Kg(this.i,this.B),this.M!=2&&(ls(),st(17)),zn(this),this.m=2,Cs(this)):sl(this,this.T-a)};function Cs(a){a.j.I==0||a.K||Rl(a.j,a)}function zn(a){Ha(a);var l=a.O;l&&typeof l.dispose=="function"&&l.dispose(),a.O=null,Ku(a.V),a.g&&(l=a.g,a.g=null,l.abort(),l.dispose())}function Ja(a,l){try{var f=a.j;if(f.I!=0&&(f.g==a||ja(f.h,a))){if(!a.L&&ja(f.h,a)&&f.I==3){try{var C=f.Ba.g.parse(l)}catch{C=null}if(Array.isArray(C)&&C.length==3){var R=C;if(R[0]==0){e:if(!f.v){if(f.g)if(f.g.F+3e3<a.F)Ki(f),Ji(f);else break e;Qa(f),st(18)}}else f.xa=R[1],0<f.xa-f.K&&R[2]<37500&&f.F&&f.A==0&&!f.C&&(f.C=hs(u(f.Va,f),6e3));al(f.h)<=1&&f.ta&&(f.ta=void 0)}else Wn(f,11)}else if((a.L||f.g==a)&&Ki(f),!y(l))for(R=f.Ba.g.parse(l),l=0;l<R.length;l++){let Ee=R[l];const ke=Ee[0];if(!(ke<=f.K))if(f.K=ke,Ee=Ee[1],f.I==2)if(Ee[0]=="c"){f.M=Ee[1],f.ba=Ee[2];const Vt=Ee[3];Vt!=null&&(f.ka=Vt,f.j.info("VER="+f.ka));const Qn=Ee[4];Qn!=null&&(f.za=Qn,f.j.info("SVER="+f.za));const mn=Ee[5];mn!=null&&typeof mn=="number"&&mn>0&&(C=1.5*mn,f.O=C,f.j.info("backChannelRequestTimeoutMs_="+C)),C=f;const En=a.g;if(En){const zi=En.g?En.g.getResponseHeader("X-Client-Wire-Protocol"):null;if(zi){var O=C.h;O.g||zi.indexOf("spdy")==-1&&zi.indexOf("quic")==-1&&zi.indexOf("h2")==-1||(O.j=O.l,O.g=new Set,O.h&&(Ka(O,O.h),O.h=null))}if(C.G){const Xa=En.g?En.g.getResponseHeader("X-HTTP-Session-Id"):null;Xa&&(C.wa=Xa,ye(C.J,C.G,Xa))}}f.I=3,f.l&&f.l.ra(),f.aa&&(f.T=Date.now()-a.F,f.j.info("Handshake RTT: "+f.T+"ms")),C=f;var J=a;if(C.na=Nl(C,C.L?C.ba:null,C.W),J.L){Bl(C.h,J);var Be=J,Fe=C.O;Fe&&(Be.H=Fe),Be.D&&(Ha(Be),Mi(Be)),C.g=J}else vl(C);f.i.length>0&&ji(f)}else Ee[0]!="stop"&&Ee[0]!="close"||Wn(f,7);else f.I==3&&(Ee[0]=="stop"||Ee[0]=="close"?Ee[0]=="stop"?Wn(f,7):Wa(f):Ee[0]!="noop"&&f.l&&f.l.qa(Ee),f.A=0)}}ls(4)}catch{}}var Qg=class{constructor(a,l){this.g=a,this.map=l}};function il(a){this.l=a||10,o.PerformanceNavigationTiming?(a=o.performance.getEntriesByType("navigation"),a=a.length>0&&(a[0].nextHopProtocol=="hq"||a[0].nextHopProtocol=="h2")):a=!!(o.chrome&&o.chrome.loadTimes&&o.chrome.loadTimes()&&o.chrome.loadTimes().wasFetchedViaSpdy),this.j=a?this.l:1,this.g=null,this.j>1&&(this.g=new Set),this.h=null,this.i=[]}function ol(a){return a.h?!0:a.g?a.g.size>=a.j:!1}function al(a){return a.h?1:a.g?a.g.size:0}function ja(a,l){return a.h?a.h==l:a.g?a.g.has(l):!1}function Ka(a,l){a.g?a.g.add(l):a.h=l}function Bl(a,l){a.h&&a.h==l?a.h=null:a.g&&a.g.has(l)&&a.g.delete(l)}il.prototype.cancel=function(){if(this.i=cl(this),this.h)this.h.cancel(),this.h=null;else if(this.g&&this.g.size!==0){for(const a of this.g.values())a.cancel();this.g.clear()}};function cl(a){if(a.h!=null)return a.i.concat(a.h.G);if(a.g!=null&&a.g.size!==0){let l=a.i;for(const f of a.g.values())l=l.concat(f.G);return l}return D(a.i)}var ul=RegExp("^(?:([^:/?#.]+):)?(?://(?:([^\\\\/?#]*)@)?([^\\\\/?#]*?)(?::([0-9]+))?(?=[\\\\/?#]|$))?([^?#]+)?(?:\\?([^#]*))?(?:#([\\s\\S]*))?$");function Yg(a,l){if(a){a=a.split("&");for(let f=0;f<a.length;f++){const C=a[f].indexOf("=");let R,O=null;C>=0?(R=a[f].substring(0,C),O=a[f].substring(C+1)):R=a[f],l(R,O?decodeURIComponent(O.replace(/\+/g," ")):"")}}}function Cn(a){this.g=this.o=this.j="",this.u=null,this.m=this.h="",this.l=!1;let l;a instanceof Cn?(this.l=a.l,ps(this,a.j),this.o=a.o,this.g=a.g,gs(this,a.u),this.h=a.h,qa(this,pl(a.i)),this.m=a.m):a&&(l=String(a).match(ul))?(this.l=!1,ps(this,l[1]||"",!0),this.o=ms(l[2]||""),this.g=ms(l[3]||"",!0),gs(this,l[4]),this.h=ms(l[5]||"",!0),qa(this,l[6]||"",!0),this.m=ms(l[7]||"")):(this.l=!1,this.i=new _s(null,this.l))}Cn.prototype.toString=function(){const a=[];var l=this.j;l&&a.push(Es(l,ll,!0),":");var f=this.g;return(f||l=="file")&&(a.push("//"),(l=this.o)&&a.push(Es(l,ll,!0),"@"),a.push(ds(f).replace(/%25([0-9a-fA-F]{2})/g,"%$1")),f=this.u,f!=null&&a.push(":",String(f))),(f=this.h)&&(this.g&&f.charAt(0)!="/"&&a.push("/"),a.push(Es(f,f.charAt(0)=="/"?em:Zg,!0))),(f=this.i.toString())&&a.push("?",f),(f=this.m)&&a.push("#",Es(f,nm)),a.join("")},Cn.prototype.resolve=function(a){const l=kt(this);let f=!!a.j;f?ps(l,a.j):f=!!a.o,f?l.o=a.o:f=!!a.g,f?l.g=a.g:f=a.u!=null;var C=a.h;if(f)gs(l,a.u);else if(f=!!a.h){if(C.charAt(0)!="/")if(this.g&&!this.h)C="/"+C;else{var R=l.h.lastIndexOf("/");R!=-1&&(C=l.h.slice(0,R+1)+C)}if(R=C,R==".."||R==".")C="";else if(R.indexOf("./")!=-1||R.indexOf("/.")!=-1){C=R.lastIndexOf("/",0)==0,R=R.split("/");const O=[];for(let J=0;J<R.length;){const Be=R[J++];Be=="."?C&&J==R.length&&O.push(""):Be==".."?((O.length>1||O.length==1&&O[0]!="")&&O.pop(),C&&J==R.length&&O.push("")):(O.push(Be),C=!0)}C=O.join("/")}else C=R}return f?l.h=C:f=a.i.toString()!=="",f?qa(l,pl(a.i)):f=!!a.m,f&&(l.m=a.m),l};function kt(a){return new Cn(a)}function ps(a,l,f){a.j=f?ms(l,!0):l,a.j&&(a.j=a.j.replace(/:$/,""))}function gs(a,l){if(l){if(l=Number(l),isNaN(l)||l<0)throw Error("Bad port number "+l);a.u=l}else a.u=null}function qa(a,l,f){l instanceof _s?(a.i=l,rm(a.i,a.l)):(f||(l=Es(l,tm)),a.i=new _s(l,a.l))}function ye(a,l,f){a.i.set(l,f)}function Gi(a){return ye(a,"zx",Math.floor(Math.random()*2147483648).toString(36)+Math.abs(Math.floor(Math.random()*2147483648)^Date.now()).toString(36)),a}function ms(a,l){return a?l?decodeURI(a.replace(/%25/g,"%2525")):decodeURIComponent(a):""}function Es(a,l,f){return typeof a=="string"?(a=encodeURI(a).replace(l,Xg),f&&(a=a.replace(/%25([0-9a-fA-F]{2})/g,"%$1")),a):null}function Xg(a){return a=a.charCodeAt(0),"%"+(a>>4&15).toString(16)+(a&15).toString(16)}var ll=/[#\/\?@]/g,Zg=/[#\?:]/g,em=/[#\?]/g,tm=/[#\?@]/g,nm=/#/g;function _s(a,l){this.h=this.g=null,this.i=a||null,this.j=!!l}function $n(a){a.g||(a.g=new Map,a.h=0,a.i&&Yg(a.i,function(l,f){a.add(decodeURIComponent(l.replace(/\+/g," ")),f)}))}r=_s.prototype,r.add=function(a,l){$n(this),this.i=null,a=Ar(this,a);let f=this.g.get(a);return f||this.g.set(a,f=[]),f.push(l),this.h+=1,this};function hl(a,l){$n(a),l=Ar(a,l),a.g.has(l)&&(a.i=null,a.h-=a.g.get(l).length,a.g.delete(l))}function fl(a,l){return $n(a),l=Ar(a,l),a.g.has(l)}r.forEach=function(a,l){$n(this),this.g.forEach(function(f,C){f.forEach(function(R){a.call(l,R,C,this)},this)},this)};function dl(a,l){$n(a);let f=[];if(typeof l=="string")fl(a,l)&&(f=f.concat(a.g.get(Ar(a,l))));else for(a=Array.from(a.g.values()),l=0;l<a.length;l++)f=f.concat(a[l]);return f}r.set=function(a,l){return $n(this),this.i=null,a=Ar(this,a),fl(this,a)&&(this.h-=this.g.get(a).length),this.g.set(a,[l]),this.h+=1,this},r.get=function(a,l){return a?(a=dl(this,a),a.length>0?String(a[0]):l):l};function Cl(a,l,f){hl(a,l),f.length>0&&(a.i=null,a.g.set(Ar(a,l),D(f)),a.h+=f.length)}r.toString=function(){if(this.i)return this.i;if(!this.g)return"";const a=[],l=Array.from(this.g.keys());for(let C=0;C<l.length;C++){var f=l[C];const R=ds(f);f=dl(this,f);for(let O=0;O<f.length;O++){let J=R;f[O]!==""&&(J+="="+ds(f[O])),a.push(J)}}return this.i=a.join("&")};function pl(a){const l=new _s;return l.i=a.i,a.g&&(l.g=new Map(a.g),l.h=a.h),l}function Ar(a,l){return l=String(l),a.j&&(l=l.toLowerCase()),l}function rm(a,l){l&&!a.j&&($n(a),a.i=null,a.g.forEach(function(f,C){const R=C.toLowerCase();C!=R&&(hl(this,C),Cl(this,R,f))},a)),a.j=l}function sm(a,l){const f=new fs;if(o.Image){const C=new Image;C.onload=h(pn,f,"TestLoadImage: loaded",!0,l,C),C.onerror=h(pn,f,"TestLoadImage: error",!1,l,C),C.onabort=h(pn,f,"TestLoadImage: abort",!1,l,C),C.ontimeout=h(pn,f,"TestLoadImage: timeout",!1,l,C),o.setTimeout(function(){C.ontimeout&&C.ontimeout()},1e4),C.src=a}else l(!1)}function im(a,l){const f=new fs,C=new AbortController,R=setTimeout(()=>{C.abort(),pn(f,"TestPingServer: timeout",!1,l)},1e4);fetch(a,{signal:C.signal}).then(O=>{clearTimeout(R),O.ok?pn(f,"TestPingServer: ok",!0,l):pn(f,"TestPingServer: server error",!1,l)}).catch(()=>{clearTimeout(R),pn(f,"TestPingServer: error",!1,l)})}function pn(a,l,f,C,R){try{R&&(R.onload=null,R.onerror=null,R.onabort=null,R.ontimeout=null),C(f)}catch{}}function om(){this.g=new Hg}function za(a){this.i=a.Sb||null,this.h=a.ab||!1}d(za,qu),za.prototype.g=function(){return new Ui(this.i,this.h)};function Ui(a,l){$e.call(this),this.H=a,this.o=l,this.m=void 0,this.status=this.readyState=0,this.responseType=this.responseText=this.response=this.statusText="",this.onreadystatechange=null,this.A=new Headers,this.h=null,this.F="GET",this.D="",this.g=!1,this.B=this.j=this.l=null,this.v=new AbortController}d(Ui,$e),r=Ui.prototype,r.open=function(a,l){if(this.readyState!=0)throw this.abort(),Error("Error reopening a connection");this.F=a,this.D=l,this.readyState=1,ys(this)},r.send=function(a){if(this.readyState!=1)throw this.abort(),Error("need to call open() first. ");if(this.v.signal.aborted)throw this.abort(),Error("Request was aborted.");this.g=!0;const l={headers:this.A,method:this.F,credentials:this.m,cache:void 0,signal:this.v.signal};a&&(l.body=a),(this.H||o).fetch(new Request(this.D,l)).then(this.Pa.bind(this),this.ga.bind(this))},r.abort=function(){this.response=this.responseText="",this.A=new Headers,this.status=0,this.v.abort(),this.j&&this.j.cancel("Request was aborted.").catch(()=>{}),this.readyState>=1&&this.g&&this.readyState!=4&&(this.g=!1,Ds(this)),this.readyState=0},r.Pa=function(a){if(this.g&&(this.l=a,this.h||(this.status=this.l.status,this.statusText=this.l.statusText,this.h=a.headers,this.readyState=2,ys(this)),this.g&&(this.readyState=3,ys(this),this.g)))if(this.responseType==="arraybuffer")a.arrayBuffer().then(this.Na.bind(this),this.ga.bind(this));else if(typeof o.ReadableStream<"u"&&"body"in a){if(this.j=a.body.getReader(),this.o){if(this.responseType)throw Error('responseType must be empty for "streamBinaryChunks" mode responses.');this.response=[]}else this.response=this.responseText="",this.B=new TextDecoder;gl(this)}else a.text().then(this.Oa.bind(this),this.ga.bind(this))};function gl(a){a.j.read().then(a.Ma.bind(a)).catch(a.ga.bind(a))}r.Ma=function(a){if(this.g){if(this.o&&a.value)this.response.push(a.value);else if(!this.o){var l=a.value?a.value:new Uint8Array(0);(l=this.B.decode(l,{stream:!a.done}))&&(this.response=this.responseText+=l)}a.done?Ds(this):ys(this),this.readyState==3&&gl(this)}},r.Oa=function(a){this.g&&(this.response=this.responseText=a,Ds(this))},r.Na=function(a){this.g&&(this.response=a,Ds(this))},r.ga=function(){this.g&&Ds(this)};function Ds(a){a.readyState=4,a.l=null,a.j=null,a.B=null,ys(a)}r.setRequestHeader=function(a,l){this.A.append(a,l)},r.getResponseHeader=function(a){return this.h&&this.h.get(a.toLowerCase())||""},r.getAllResponseHeaders=function(){if(!this.h)return"";const a=[],l=this.h.entries();for(var f=l.next();!f.done;)f=f.value,a.push(f[0]+": "+f[1]),f=l.next();return a.join(`\r
`)};function ys(a){a.onreadystatechange&&a.onreadystatechange.call(a)}Object.defineProperty(Ui.prototype,"withCredentials",{get:function(){return this.m==="include"},set:function(a){this.m=a?"include":"same-origin"}});function ml(a){let l="";return Fi(a,function(f,C){l+=C,l+=":",l+=f,l+=`\r
`}),l}function $a(a,l,f){e:{for(C in f){var C=!1;break e}C=!0}C||(f=ml(f),typeof a=="string"?f!=null&&ds(f):ye(a,l,f))}function Ae(a){$e.call(this),this.headers=new Map,this.L=a||null,this.h=!1,this.g=null,this.D="",this.o=0,this.l="",this.j=this.B=this.v=this.A=!1,this.m=null,this.F="",this.H=!1}d(Ae,$e);var am=/^https?$/i,Bm=["POST","PUT"];r=Ae.prototype,r.Fa=function(a){this.H=a},r.ea=function(a,l,f,C){if(this.g)throw Error("[goog.net.XhrIo] Object is active with another request="+this.D+"; newUri="+a);l=l?l.toUpperCase():"GET",this.D=a,this.l="",this.o=0,this.A=!1,this.h=!0,this.g=this.L?this.L.g():Zu.g(),this.g.onreadystatechange=g(u(this.Ca,this));try{this.B=!0,this.g.open(l,String(a),!0),this.B=!1}catch(O){El(this,O);return}if(a=f||"",f=new Map(this.headers),C)if(Object.getPrototypeOf(C)===Object.prototype)for(var R in C)f.set(R,C[R]);else if(typeof C.keys=="function"&&typeof C.get=="function")for(const O of C.keys())f.set(O,C.get(O));else throw Error("Unknown input type for opt_headers: "+String(C));C=Array.from(f.keys()).find(O=>O.toLowerCase()=="content-type"),R=o.FormData&&a instanceof o.FormData,!(Array.prototype.indexOf.call(Bm,l,void 0)>=0)||C||R||f.set("Content-Type","application/x-www-form-urlencoded;charset=utf-8");for(const[O,J]of f)this.g.setRequestHeader(O,J);this.F&&(this.g.responseType=this.F),"withCredentials"in this.g&&this.g.withCredentials!==this.H&&(this.g.withCredentials=this.H);try{this.m&&(clearTimeout(this.m),this.m=null),this.v=!0,this.g.send(a),this.v=!1}catch(O){El(this,O)}};function El(a,l){a.h=!1,a.g&&(a.j=!0,a.g.abort(),a.j=!1),a.l=l,a.o=5,_l(a),Hi(a)}function _l(a){a.A||(a.A=!0,rt(a,"complete"),rt(a,"error"))}r.abort=function(a){this.g&&this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1,this.o=a||7,rt(this,"complete"),rt(this,"abort"),Hi(this))},r.N=function(){this.g&&(this.h&&(this.h=!1,this.j=!0,this.g.abort(),this.j=!1),Hi(this,!0)),Ae.Z.N.call(this)},r.Ca=function(){this.u||(this.B||this.v||this.j?Dl(this):this.Xa())},r.Xa=function(){Dl(this)};function Dl(a){if(a.h&&typeof i<"u"){if(a.v&&gn(a)==4)setTimeout(a.Ca.bind(a),0);else if(rt(a,"readystatechange"),gn(a)==4){a.h=!1;try{const O=a.ca();e:switch(O){case 200:case 201:case 202:case 204:case 206:case 304:case 1223:var l=!0;break e;default:l=!1}var f;if(!(f=l)){var C;if(C=O===0){let J=String(a.D).match(ul)[1]||null;!J&&o.self&&o.self.location&&(J=o.self.location.protocol.slice(0,-1)),C=!am.test(J?J.toLowerCase():"")}f=C}if(f)rt(a,"complete"),rt(a,"success");else{a.o=6;try{var R=gn(a)>2?a.g.statusText:""}catch{R=""}a.l=R+" ["+a.ca()+"]",_l(a)}}finally{Hi(a)}}}}function Hi(a,l){if(a.g){a.m&&(clearTimeout(a.m),a.m=null);const f=a.g;a.g=null,l||rt(a,"ready");try{f.onreadystatechange=null}catch{}}}r.isActive=function(){return!!this.g};function gn(a){return a.g?a.g.readyState:0}r.ca=function(){try{return gn(this)>2?this.g.status:-1}catch{return-1}},r.la=function(){try{return this.g?this.g.responseText:""}catch{return""}},r.La=function(a){if(this.g){var l=this.g.responseText;return a&&l.indexOf(a)==0&&(l=l.substring(a.length)),Ug(l)}};function yl(a){try{if(!a.g)return null;if("response"in a.g)return a.g.response;switch(a.F){case"":case"text":return a.g.responseText;case"arraybuffer":if("mozResponseArrayBuffer"in a.g)return a.g.mozResponseArrayBuffer}return null}catch{return null}}function cm(a){const l={};a=(a.g&&gn(a)>=2&&a.g.getAllResponseHeaders()||"").split(`\r
`);for(let C=0;C<a.length;C++){if(y(a[C]))continue;var f=zg(a[C]);const R=f[0];if(f=f[1],typeof f!="string")continue;f=f.trim();const O=l[R]||[];l[R]=O,O.push(f)}Lg(l,function(C){return C.join(", ")})}r.ya=function(){return this.o},r.Ha=function(){return typeof this.l=="string"?this.l:String(this.l)};function ws(a,l,f){return f&&f.internalChannelParams&&f.internalChannelParams[a]||l}function wl(a){this.za=0,this.i=[],this.j=new fs,this.ba=this.na=this.J=this.W=this.g=this.wa=this.G=this.H=this.u=this.U=this.o=null,this.Ya=this.V=0,this.Sa=ws("failFast",!1,a),this.F=this.C=this.v=this.m=this.l=null,this.X=!0,this.xa=this.K=-1,this.Y=this.A=this.D=0,this.Qa=ws("baseRetryDelayMs",5e3,a),this.Za=ws("retryDelaySeedMs",1e4,a),this.Ta=ws("forwardChannelMaxRetries",2,a),this.va=ws("forwardChannelRequestTimeoutMs",2e4,a),this.ma=a&&a.xmlHttpFactory||void 0,this.Ua=a&&a.Rb||void 0,this.Aa=a&&a.useFetchStreams||!1,this.O=void 0,this.L=a&&a.supportsCrossDomainXhr||!1,this.M="",this.h=new il(a&&a.concurrentRequestLimit),this.Ba=new om,this.S=a&&a.fastHandshake||!1,this.R=a&&a.encodeInitMessageHeaders||!1,this.S&&this.R&&(this.R=!1),this.Ra=a&&a.Pb||!1,a&&a.ua&&this.j.ua(),a&&a.forceLongPolling&&(this.X=!1),this.aa=!this.S&&this.X&&a&&a.detectBufferingProxy||!1,this.ia=void 0,a&&a.longPollingTimeout&&a.longPollingTimeout>0&&(this.ia=a.longPollingTimeout),this.ta=void 0,this.T=0,this.P=!1,this.ja=this.B=null}r=wl.prototype,r.ka=8,r.I=1,r.connect=function(a,l,f,C){st(0),this.W=a,this.H=l||{},f&&C!==void 0&&(this.H.OSID=f,this.H.OAID=C),this.F=this.X,this.J=Nl(this,null,this.W),ji(this)};function Wa(a){if(Il(a),a.I==3){var l=a.V++,f=kt(a.J);if(ye(f,"SID",a.M),ye(f,"RID",l),ye(f,"TYPE","terminate"),Is(a,f),l=new dn(a,a.j,l),l.M=2,l.A=Gi(kt(f)),f=!1,o.navigator&&o.navigator.sendBeacon)try{f=o.navigator.sendBeacon(l.A.toString(),"")}catch{}!f&&o.Image&&(new Image().src=l.A,f=!0),f||(l.g=Ol(l.j,null),l.g.ea(l.A)),l.F=Date.now(),Mi(l)}Pl(a)}function Ji(a){a.g&&(Ya(a),a.g.cancel(),a.g=null)}function Il(a){Ji(a),a.v&&(o.clearTimeout(a.v),a.v=null),Ki(a),a.h.cancel(),a.m&&(typeof a.m=="number"&&o.clearTimeout(a.m),a.m=null)}function ji(a){if(!ol(a.h)&&!a.m){a.m=!0;var l=a.Ea;Te||_(),pe||(Te(),pe=!0),v.add(l,a),a.D=0}}function um(a,l){return al(a.h)>=a.h.j-(a.m?1:0)?!1:a.m?(a.i=l.G.concat(a.i),!0):a.I==1||a.I==2||a.D>=(a.Sa?0:a.Ta)?!1:(a.m=hs(u(a.Ea,a,l),Sl(a,a.D)),a.D++,!0)}r.Ea=function(a){if(this.m)if(this.m=null,this.I==1){if(!a){this.V=Math.floor(Math.random()*1e5),a=this.V++;const R=new dn(this,this.j,a);let O=this.o;if(this.U&&(O?(O=xu(O),Vu(O,this.U)):O=this.U),this.u!==null||this.R||(R.J=O,O=null),this.S)e:{for(var l=0,f=0;f<this.i.length;f++){t:{var C=this.i[f];if("__data__"in C.map&&(C=C.map.__data__,typeof C=="string")){C=C.length;break t}C=void 0}if(C===void 0)break;if(l+=C,l>4096){l=f;break e}if(l===4096||f===this.i.length-1){l=f+1;break e}}l=1e3}else l=1e3;l=Al(this,R,l),f=kt(this.J),ye(f,"RID",a),ye(f,"CVER",22),this.G&&ye(f,"X-HTTP-Session-Id",this.G),Is(this,f),O&&(this.R?l="headers="+ds(ml(O))+"&"+l:this.u&&$a(f,this.u,O)),Ka(this.h,R),this.Ra&&ye(f,"TYPE","init"),this.S?(ye(f,"$req",l),ye(f,"SID","null"),R.U=!0,Ua(R,f,null)):Ua(R,f,l),this.I=2}}else this.I==3&&(a?Tl(this,a):this.i.length==0||ol(this.h)||Tl(this))};function Tl(a,l){var f;l?f=l.l:f=a.V++;const C=kt(a.J);ye(C,"SID",a.M),ye(C,"RID",f),ye(C,"AID",a.K),Is(a,C),a.u&&a.o&&$a(C,a.u,a.o),f=new dn(a,a.j,f,a.D+1),a.u===null&&(f.J=a.o),l&&(a.i=l.G.concat(a.i)),l=Al(a,f,1e3),f.H=Math.round(a.va*.5)+Math.round(a.va*.5*Math.random()),Ka(a.h,f),Ua(f,C,l)}function Is(a,l){a.H&&Fi(a.H,function(f,C){ye(l,C,f)}),a.l&&Fi({},function(f,C){ye(l,C,f)})}function Al(a,l,f){f=Math.min(a.i.length,f);const C=a.l?u(a.l.Ka,a.l,a):null;e:{var R=a.i;let Be=-1;for(;;){const Fe=["count="+f];Be==-1?f>0?(Be=R[0].g,Fe.push("ofs="+Be)):Be=0:Fe.push("ofs="+Be);let Ee=!0;for(let ke=0;ke<f;ke++){var O=R[ke].g;const Vt=R[ke].map;if(O-=Be,O<0)Be=Math.max(0,R[ke].g-100),Ee=!1;else try{O="req"+O+"_"||"";try{var J=Vt instanceof Map?Vt:Object.entries(Vt);for(const[Qn,mn]of J){let En=mn;B(mn)&&(En=xa(mn)),Fe.push(O+Qn+"="+encodeURIComponent(En))}}catch(Qn){throw Fe.push(O+"type="+encodeURIComponent("_badmap")),Qn}}catch{C&&C(Vt)}}if(Ee){J=Fe.join("&");break e}}J=void 0}return a=a.i.splice(0,f),l.G=a,J}function vl(a){if(!a.g&&!a.v){a.Y=1;var l=a.Da;Te||_(),pe||(Te(),pe=!0),v.add(l,a),a.A=0}}function Qa(a){return a.g||a.v||a.A>=3?!1:(a.Y++,a.v=hs(u(a.Da,a),Sl(a,a.A)),a.A++,!0)}r.Da=function(){if(this.v=null,bl(this),this.aa&&!(this.P||this.g==null||this.T<=0)){var a=4*this.T;this.j.info("BP detection timer enabled: "+a),this.B=hs(u(this.Wa,this),a)}},r.Wa=function(){this.B&&(this.B=null,this.j.info("BP detection timeout reached."),this.j.info("Buffering proxy detected and switch to long-polling!"),this.F=!1,this.P=!0,st(10),Ji(this),bl(this))};function Ya(a){a.B!=null&&(o.clearTimeout(a.B),a.B=null)}function bl(a){a.g=new dn(a,a.j,"rpc",a.Y),a.u===null&&(a.g.J=a.o),a.g.P=0;var l=kt(a.na);ye(l,"RID","rpc"),ye(l,"SID",a.M),ye(l,"AID",a.K),ye(l,"CI",a.F?"0":"1"),!a.F&&a.ia&&ye(l,"TO",a.ia),ye(l,"TYPE","xmlhttp"),Is(a,l),a.u&&a.o&&$a(l,a.u,a.o),a.O&&(a.g.H=a.O);var f=a.g;a=a.ba,f.M=1,f.A=Gi(kt(l)),f.u=null,f.R=!0,nl(f,a)}r.Va=function(){this.C!=null&&(this.C=null,Ji(this),Qa(this),st(19))};function Ki(a){a.C!=null&&(o.clearTimeout(a.C),a.C=null)}function Rl(a,l){var f=null;if(a.g==l){Ki(a),Ya(a),a.g=null;var C=2}else if(ja(a.h,l))f=l.G,Bl(a.h,l),C=1;else return;if(a.I!=0){if(l.o)if(C==1){f=l.u?l.u.length:0,l=Date.now()-l.F;var R=a.D;C=ki(),rt(C,new Yu(C,f)),ji(a)}else vl(a);else if(R=l.m,R==3||R==0&&l.X>0||!(C==1&&um(a,l)||C==2&&Qa(a)))switch(f&&f.length>0&&(l=a.h,l.i=l.i.concat(f)),R){case 1:Wn(a,5);break;case 4:Wn(a,10);break;case 3:Wn(a,6);break;default:Wn(a,2)}}}function Sl(a,l){let f=a.Qa+Math.floor(Math.random()*a.Za);return a.isActive()||(f*=2),f*l}function Wn(a,l){if(a.j.info("Error code "+l),l==2){var f=u(a.bb,a),C=a.Ua;const R=!C;C=new Cn(C||"//www.google.com/images/cleardot.gif"),o.location&&o.location.protocol=="http"||ps(C,"https"),Gi(C),R?sm(C.toString(),f):im(C.toString(),f)}else st(2);a.I=0,a.l&&a.l.pa(l),Pl(a),Il(a)}r.bb=function(a){a?(this.j.info("Successfully pinged google.com"),st(2)):(this.j.info("Failed to ping google.com"),st(1))};function Pl(a){if(a.I=0,a.ja=[],a.l){const l=cl(a.h);(l.length!=0||a.i.length!=0)&&(p(a.ja,l),p(a.ja,a.i),a.h.i.length=0,D(a.i),a.i.length=0),a.l.oa()}}function Nl(a,l,f){var C=f instanceof Cn?kt(f):new Cn(f);if(C.g!="")l&&(C.g=l+"."+C.g),gs(C,C.u);else{var R=o.location;C=R.protocol,l=l?l+"."+R.hostname:R.hostname,R=+R.port;const O=new Cn(null);C&&ps(O,C),l&&(O.g=l),R&&gs(O,R),f&&(O.h=f),C=O}return f=a.G,l=a.wa,f&&l&&ye(C,f,l),ye(C,"VER",a.ka),Is(a,C),C}function Ol(a,l,f){if(l&&!a.L)throw Error("Can't create secondary domain capable XhrIo object.");return l=a.Aa&&!a.ma?new Ae(new za({ab:f})):new Ae(a.ma),l.Fa(a.L),l}r.isActive=function(){return!!this.l&&this.l.isActive(this)};function Fl(){}r=Fl.prototype,r.ra=function(){},r.qa=function(){},r.pa=function(){},r.oa=function(){},r.isActive=function(){return!0},r.Ka=function(){};function qi(){}qi.prototype.g=function(a,l){return new pt(a,l)};function pt(a,l){$e.call(this),this.g=new wl(l),this.l=a,this.h=l&&l.messageUrlParams||null,a=l&&l.messageHeaders||null,l&&l.clientProtocolHeaderRequired&&(a?a["X-Client-Protocol"]="webchannel":a={"X-Client-Protocol":"webchannel"}),this.g.o=a,a=l&&l.initMessageHeaders||null,l&&l.messageContentType&&(a?a["X-WebChannel-Content-Type"]=l.messageContentType:a={"X-WebChannel-Content-Type":l.messageContentType}),l&&l.sa&&(a?a["X-WebChannel-Client-Profile"]=l.sa:a={"X-WebChannel-Client-Profile":l.sa}),this.g.U=a,(a=l&&l.Qb)&&!y(a)&&(this.g.u=a),this.A=l&&l.supportsCrossDomainXhr||!1,this.v=l&&l.sendRawJson||!1,(l=l&&l.httpSessionIdParam)&&!y(l)&&(this.g.G=l,a=this.h,a!==null&&l in a&&(a=this.h,l in a&&delete a[l])),this.j=new vr(this)}d(pt,$e),pt.prototype.m=function(){this.g.l=this.j,this.A&&(this.g.L=!0),this.g.connect(this.l,this.h||void 0)},pt.prototype.close=function(){Wa(this.g)},pt.prototype.o=function(a){var l=this.g;if(typeof a=="string"){var f={};f.__data__=a,a=f}else this.v&&(f={},f.__data__=xa(a),a=f);l.i.push(new Qg(l.Ya++,a)),l.I==3&&ji(l)},pt.prototype.N=function(){this.g.l=null,delete this.j,Wa(this.g),delete this.g,pt.Z.N.call(this)};function Ll(a){ka.call(this),a.__headers__&&(this.headers=a.__headers__,this.statusCode=a.__status__,delete a.__headers__,delete a.__status__);var l=a.__sm__;if(l){e:{for(const f in l){a=f;break e}a=void 0}(this.i=a)&&(a=this.i,l=l!==null&&a in l?l[a]:void 0),this.data=l}else this.data=a}d(Ll,ka);function xl(){Va.call(this),this.status=1}d(xl,Va);function vr(a){this.g=a}d(vr,Fl),vr.prototype.ra=function(){rt(this.g,"a")},vr.prototype.qa=function(a){rt(this.g,new Ll(a))},vr.prototype.pa=function(a){rt(this.g,new xl)},vr.prototype.oa=function(){rt(this.g,"b")},qi.prototype.createWebChannel=qi.prototype.g,pt.prototype.send=pt.prototype.o,pt.prototype.open=pt.prototype.m,pt.prototype.close=pt.prototype.close,TC=function(){return new qi},IC=function(){return ki()},wC=qn,kB={jb:0,mb:1,nb:2,Hb:3,Mb:4,Jb:5,Kb:6,Ib:7,Gb:8,Lb:9,PROXY:10,NOPROXY:11,Eb:12,Ab:13,Bb:14,zb:15,Cb:16,Db:17,fb:18,eb:19,gb:20},Vi.NO_ERROR=0,Vi.TIMEOUT=8,Vi.HTTP_ERROR=6,Co=Vi,Xu.COMPLETE="complete",yC=Xu,zu.EventType=us,us.OPEN="a",us.CLOSE="b",us.ERROR="c",us.MESSAGE="d",$e.prototype.listen=$e.prototype.J,bs=zu,Ae.prototype.listenOnce=Ae.prototype.K,Ae.prototype.getLastError=Ae.prototype.Ha,Ae.prototype.getLastErrorCode=Ae.prototype.ya,Ae.prototype.getStatus=Ae.prototype.ca,Ae.prototype.getResponseJson=Ae.prototype.La,Ae.prototype.getResponseText=Ae.prototype.la,Ae.prototype.send=Ae.prototype.ea,Ae.prototype.setWithCredentials=Ae.prototype.Fa,DC=Ae}).apply(typeof Qi<"u"?Qi:typeof self<"u"?self:typeof window<"u"?window:{});/*!
* re2js
* RE2JS is the JavaScript port of RE2, a regular expression engine that provides linear time matching
*
* @version v2.13.0
* @author Oleksii Vasyliev
* @homepage https://github.com/le0pard/re2js#readme
* @repository git+https://github.com/le0pard/re2js.git
* @license MIT
*/var V=class Zn{static FOLD_CASE=1;static LITERAL=2;static CLASS_NL=4;static DOT_NL=8;static ONE_LINE=16;static NON_GREEDY=32;static PERL_X=64;static UNICODE_GROUPS=128;static WAS_DOLLAR=256;static LOOKBEHIND=512;static MATCH_NL=Zn.CLASS_NL|Zn.DOT_NL;static PERL=Zn.CLASS_NL|Zn.ONE_LINE|Zn.PERL_X|Zn.UNICODE_GROUPS;static POSIX=0;static UNANCHORED=0;static ANCHOR_START=1;static ANCHOR_BOTH=2;static ANCHOR_POS=3};const At={CASE_INSENSITIVE:1,DOTALL:2,MULTILINE:4,DISABLE_UNICODE_GROUPS:8,LONGEST_MATCH:16,LOOKBEHINDS:512},Ws=128,VB=new Int32Array(Ws),MB=new Int32Array(Ws),Yi=65535;for(let r=0;r<Ws;r++)r>=97&&r<=122?VB[r]=r-32:VB[r]=r,r>=65&&r<=90?MB[r]=r+32:MB[r]=r;var x=class{static CODES=Object.freeze({"\x07":7,"\b":8,"	":9,"\n":10,"\v":11,"\f":12,"\r":13," ":32,'"':34,$:36,"&":38,"'":39,"(":40,")":41,"*":42,"+":43,"-":45,".":46,0:48,1:49,2:50,3:51,4:52,5:53,6:54,7:55,8:56,9:57,":":58,"<":60,">":62,"?":63,A:65,B:66,C:67,F:70,P:80,Q:81,U:85,Z:90,"[":91,"\\":92,"]":93,"^":94,_:95,"`":96,a:97,b:98,f:102,i:105,m:109,n:110,r:114,s:115,t:116,v:118,x:120,z:122,"{":123,"|":124,"}":125});static toUpperCase(r){if(r<Ws)return VB[r];const e=String.fromCodePoint(r).toUpperCase(),t=e.codePointAt(0)>Yi?2:1;if(e.length>t)return r;const n=String.fromCodePoint(e.codePointAt(0)).toLowerCase(),s=n.codePointAt(0)>Yi?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}static toLowerCase(r){if(r<Ws)return MB[r];const e=String.fromCodePoint(r).toLowerCase(),t=e.codePointAt(0)>Yi?2:1;if(e.length>t)return r;const n=String.fromCodePoint(e.codePointAt(0)).toUpperCase(),s=n.codePointAt(0)>Yi?2:1;return n.length>s||n.codePointAt(0)!==r?r:e.codePointAt(0)}},m=class{constructor(r,e=!1){this.data=r,this.isStride1=e,this.SIZE=e?2:3}getLo(r){return this.data[r*this.SIZE]}getHi(r){return this.data[r*this.SIZE+1]}getStride(r){return this.isStride1?1:this.data[r*this.SIZE+2]}get length(){return this.data.length/this.SIZE}};const Tw="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+-",AC=new Uint8Array(256);for(let r=0;r<64;r++)AC[Tw.charCodeAt(r)]=r;const vC=r=>{const e=[];let t=0,n=0;for(let s=0;s<r.length;s++){const i=AC[r.charCodeAt(s)];t|=(i&31)<<n,(i&32)===0?(e.push(t),t=0,n=0):n+=5}return e},E=(r,e)=>{const t=vC(r),n=e?t.length/2:t.length/3,s=new Uint32Array(n*3);let i=0,o=0;for(let B=0;B<n;B++)i+=t[o++],s[B*3]=i,i+=t[o++],s[B*3+1]=i,s[B*3+2]=e?1:t[o++];return s},Aw=r=>{const e=vC(r),t=new Map;let n=0;for(let s=0;s<e.length;s+=2){n+=e[s];const i=e[s+1],o=i>>>1^-(i&1);t.set(n,n+o)}return t};var Xi=class{constructor(r){this.initializer=r,this.cache=new Map}has(r){return Object.hasOwn(this.initializer,r)}get(r){if(this.cache.has(r))return this.cache.get(r);const e=this.has(r)?this.initializer[r]():null;return this.cache.set(r,e),e}},it=class{static _CASE_ORBIT=null;static get CASE_ORBIT(){return this._CASE_ORBIT||(this._CASE_ORBIT=Aw("rCgCIgCY+rQI4QiCuuBLgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCCgCBgCBgCBgCBgCBgCBgCB+7OB-BB-BB-BB-BB-BBskQB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BC-BB-BB-BB-BB-BB-BB-BByHBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBxHBCBBBCBBBCBBB3SBmMBkNBCBBBCBBB8MBCBBB6MB6MBCBBC+EB0MB2MBCBBB6MB+MBiGBmNBiNBCBBBmKBikzCBmNBqNBkIBsNBCBBBCBBBCBBB0NBCBBB0NDCBBB0NBCBBByNByNBCBBBCBBB2NBCBBDCBBCwDFCBCBDBCBCBDBCBCBDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB9EBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCCBCBDBCBBBhGBvDBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBjICCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBH2iVBCBBBlKBwiVB+jVB+jVBCBBBlMBqEBuEBCBBBCBBBCBBBCBBBCBBB+hVB4hVB8hVBjNB7MC5MB5MCzMC1MB+0yCE5MB20yCC9MBu2yCBwyyCBo0yCChNBlNBo0yCBu-UBi0yCDlNC6-UBpNDrNIu+UDzNCm0yCBzNE0yyCBzNBpEBxNBxNBtEG1NLqxyCBkxyCnFoFrBCBBBCBBDCBBEkIBkIBkICoHHsCCqCBqCBqCCgEC+DB+DBmkOBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCC+BBgCBgCBgCBgCBgCBgCBgCBgCBrCBpCBpCBpCBmjOB-BB8BB-BB-BBgEB-BB-BByBBqgOBsDB-BBtwBB-BB-BB-BBsBBgDBCB-BB-BB-BBeB-BB-BB61OB-BB-BB-DB9DB9DBQB7DBmCE9CBrDBPBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBrFB-EBOBnHB3FB-FCCBBBNBCBBCjIBjIBjIBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgFBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB8kMB-BB6kMB-BB-BB-BB-BB-BB-BB-BB-BB-BBokMB-BB-BBkkMBkkMB-BB-BB-BB-BB-BB-BB-BB4jMB-BB-BB-BB-BB-BB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EB-EBCBBBCBoiMBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBJCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBeBCBBBCBBBCBBBCBBBCBBBCBBBCBBBdBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBCgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDL-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-C64CgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOBgmOCgmOGgmODg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FBg8FDg8FBg8FBg8FhVg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBg9rCBQBQBQBQBQBQDPBPBPBPBPBPjkC7mMB5mMBnmMBjmMBCBlmMB3lMBpiMBk8kCBCBBG-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FB-7FD-7FB-7FB-7F6FoglCEsuHRwjlCyDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCB0DBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBG1DD97OCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQDPBPBPBPBPBPEQCQCQCQCPCPCPCPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPB0EB0EBsFBsFBsFBsFBoGBoGBgIBgIBgHBgHB8HB8HDQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQBQBQBQBQBQBQBPBPBPBPBPBPBPBPBQBQCSFPBPBzEBzEBRCxnOFSFrFBrFBrFBrFBREQBQClkOFPBPBnGBnGFQBQCljOCODPBPB-GB-GBNHSF-HB-HB7HB7HBRqJ53OE9tQBrmQH4Bc3BSgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBgBBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfBfECBByZ0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BB0BBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzBBzB34BgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDBgDB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CB-CBCBBBt-UBruHBt+UB1iVBviVBCBBBCBBBCBBB3hVB5-UB9hVB7hVCCBBCCBBI9jVB9jVBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBICBBBCBBECBBN-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOB-lOC-lOG-lOzoeCBBBCBBBCBBBCBBBCBBBCBl8kCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBTCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBnECBBBCBBBCBBBCBBBCBBBCBBBCBBDCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBKCBBBCBBBnglCBCBBBCBBBCBBBCBBBCBBECBBBvyyCDCBBBCBBBgDCCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBn0yCB90yCB10yCBh0yCBn0yCCjxyCBzyyCBpxyCBg6BBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBB-CBl0yCBvjlCBCBBBCBBBt2yCBCBBBCBBBCBBBCBBBCBBBCBBBCBBBCBBBhkzCZCBB9a-5Bd-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCB-8rCm6TCBB7gBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCH-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BmlBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvChDwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCBwCFvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvCBvC1DuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCBuCCuCBuCBuCBuCBuCBuCBuCCuCBuCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCBtCCtCBtCBtCBtCBtCBtCBtCCtCBtCk2BgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEBgEO-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-DB-D+CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCL-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-B74CgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhrVgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCBgCB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BB-BhB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BB2BD1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BB1BtxekCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBkCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjCBjC")),this._CASE_ORBIT}static _Print=null;static get Print(){return this._Print||(this._Print=new m(E("hB9CBjBLBCpWBDFBFGBCCCBSBCsMBClBBDxBBDCBC2BBJaBFFBSVBC-FBCvBBD6BBDkDBP6BBDwBBDOBCbBDCCBJBGfBIqCBCgFBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYBDCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPBLCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGBCCBCHBDBBDVBCGBCBBCEBDIBDBBDCBICBFBBCEBDRBLBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBGMBCCBCWBCPBDIBCCBCDBIBBCCBCBBDDBDJBIVBCCBCWBCJBCEBDIBCCBCDBIBBGCBCDBDJBCCBNMBCCBCyBBCCBCFBFPBDZBCCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBN5BBFcBmBBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDBhBnCBCjBBFmBBCjBBCOBCMBmBlGBCGGD4LBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBH1CBDFBD-TBCbBE4CBIVBKXBKTBNMBCCBCBBN9CBDJBHJBHNBCKBH4CBIqBBGlCBLeBCLBFLBFEEBoBBDEBMrBBFZBHKBE9BBDgCBCcBDKBHJBHNBDtBBDLBVsCBClFBJ7BBEOBE9BBGqBBDKBJqBBG1QBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBSXBJuBBSBBDaBCMBEhBBPgBBQrEBF5UBXKBWz4BBD9LBGsBBCGGD3BBIBBPXBKGBCGBCGBCGBCGBCGBCGBCGBC9DBjBZBC4CBN1GBbPBC+BBC1CBDmDBGqBBC9CBC1CBKvBBCszcBE2BBK7KBV3FBJ8GBV7BBEJBH3BBJlCBJLBHzDBMdBEtCBCKBFgBBC2BBKNBDJBDmDBZbBLFBDFBDFBKGBCGBC7BBF9DBDJBHj9KBNWBFwBBloItLBDpDBnBGBNEBGZBCEBCCCBCCBCCBoUBhBpBBHyBBCSBCDBFEBCmEBF9FBEFBDFBDFBDCBEGBCGBOBBDLBCZBCSBCBBCOBDNBjB6DBGCBFsBBE3CBCMBEwBwBBsBBjEcBEwBBQbBFjBBKdBGqBBGdBCkBBFNBrB9EBDJBHjBBFjBBFnBBJzBBMLBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBCnCBJIBxBSBCBBGgBBEaBGaBnB3BBFTBDxBBCBBGHBCCBCcBDCBFJBIIBI-BBhBmBBFLBK1BBEcBDaBGZBIDBNGBxCoCB4ByBBOyBBItBBJJBHlBBEcBJBBxGeBCpBBCCBDBBRFBJIBiBtBBJpBBXZBnBbBVWBKtCBFjBBK9BBCEBOYBIJBH0BBCRBJmBBK-CBCTBMRBCuBB-BGBCCCBCBCOBCKBH6BBGJBHDBCHBDBBDVBCGBCBBCEBCJBDBBDCBDHHGGBDGBEEBMJBCDDClBBCJBCDDCDBCJBCBBJBBe7CBCEBfnCBJJBnF1BBDlBBjBkCBMJBHMBU5BBHJBHTBdaBDOBFWB6F7BBlDyCBNHBDDDBGBCBBCdBCBBDLBKJBnCHBDtBBDKBcnCBJyCBOoCBIJB3CHB5ChBBPJBHIBCsBBCNBLcBEfBDVBCNBqCGBCBBCrBBECCBCCBHBJJBHFBCBBCkBBCBBCFBIJBHrBBFJB3HYBIQBCoBBEcB2CQQBwBBO6cBnDuDBCEBMjGBtyCiDBOvhBBRVBL68DBGmSB61G5BBn2B4RBIeBCJBFwCBCJBHdBDFBLlCBLJBCGBCUBGSBxN5BBnG6CBGYBDYBtBqCBF4BBIQBhCEBMGBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBDDBh7D8HBEzNBHWBQQBQtBBDWBKzDB9B1HBLmBBDpCBJvDBWlCB7DTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBD9VBQEBCOBxiBeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBENBDJBFBBhKeBS5BBGxOxOBoBB3GqBBFhGhGBdBCVBJBBhHGBCDBCBBCOBCkGBDPBqBrCBFJBFBByYjCBtC8BBjGDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBBvIrBBFjDBNOBDOBCOBCkBBLtFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBmgB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIBnkzVvHB",!1))),this._Print}static CATEGORIES=new Xi({C:()=>new m(E("AfBgDgBBOrWrWBHHBCBICCVuMuMnBBBzBBBE4B4BBGBcDBHQBXhGhGxBBB8BBBmDNB8BBByBBBQddBCCMEBhBGBsCiFiFJBBDBBXIICCBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBPMMBEB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKMMBDBbEByBPBDBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCB-FCBHBBHBBHBBECBIIIBLBDBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIB-BGGBLBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMBxhBPBXJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBF-6DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBrCHBxDUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIlkzVBxHvw-FB",!1)),Cc:()=>new m(E("AfgDgB",!0)),Cf:()=>new m(E("tFzqBzqBBEBXhGhGyBhMhMBxCxCs5D9-B9-BBDBbEByBEBCJBw03B6H6HBBBimEQQj7IPBhjiBDBwmFHBn0rYffB+CB",!1)),Cn:()=>new m(E("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBDBvzIBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-BB---BBB---BBB",!1)),Co:()=>new m(E("gg4B-nGh4hc9--BD9--B",!0)),Cs:()=>new m(E("gg2B--B",!0)),L:()=>new m(E("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICCiEEBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoCaBFDBuBqBBkBBBCiDBCQQBIIBLLBBBDRRCdBe4CBMZZBfBKBBFGGBUBFKKEYYBXBIKBGXBCGBRpBB7B1BBETTIJBQPBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNGB7BBBCCCBDBCXBCCCBIBCBBKDDBDBCWWBCBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNSSBkBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBkBFFkC4CBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBzC+C+CBtBBSHB3BdBOBBLrBBbjBBqBCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBhC1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBF1B1BB8zC8zCBjHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBxC2O2OBrBrBBDBGBBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBReBDlCByBIBDmDBDxCBVQBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBdRRBDBCJBLEBCoBBYCBCHBVWBEEEBwBBCEEBDDBDBDCCZCBDKBICBNFBDFBDFBKGBCGBCqBBCNBHyDBej9KBNWBFwBBloItLBDpDBnBGBNEBGCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBxB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOjBBnBbBKWB7HpBBHBBRFB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB1D-BBgBHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBqBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBGjCjCBLBhCBBCPPBNNB0mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBn7F0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFBmI9BBzEsBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCCBCBBCGBDEBKBBhHGBCDBCBBCOBCkGB8BjCBI1lB1lBBCBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),LC:()=>new m(E("hCZBHZB7BLLBVBCeBCiGBCDBFvGBDZBhGDBDBBECBCHHCCBCCCBSBCyCBCqEBJlFBClBBKoBB44ClBBCGGDqBBDCBhV1CBDFBjkCKBGqBBDCBhCrBBgCMBChBBmD1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGBmIFFDJBCEEBDBHGCBCBCFBFDDBCBGEBF1B1BB8zC8zCB6DBDmDBHDBEBBNlBBCGGzoetBBTbBnEtCBCWBEDBCsCBZBBE2Z2ZBpBBGIBIvCBh6TGBNEBqgBZBHZBmlBvCBhDjBBFjBB1DKBCOBCGBCBBCKBCOBCGBCBBk2ByBBOyBB+CVBLVB74C-BBhrV-BBhBYBDYBtpZ0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BJBCTBHFB2uCjCB",!1)),Ll:()=>new m(E("hDZB7BqBqBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDZBiGCCEEEBBBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBDCB5XFBjkCIBC2D2DBqBBgCMBChBBnD0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBBzIEEBEEcKFDBBJDBF2B2Bs1CvBBCEEBGCFCCBCCBEBGiDCBIICFFNlBBCGG0oesBCUaCoEMCBBBC+BCBGBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCbEE2ZqBBGIBIvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFB4vChBB",!1)),Lm:()=>new m(E("wVRBFLBPEBICCmEGG-OnHnHlFBBuIBBFgBgBKEEhFoFoF1mBgEgE2R72B72BsDkTkTxOFBvF+BBOjBjBBjBByVOORMBg-CBByHgGgG2OsBsBBDBGiDiDB+C+CBBB34bjnBjnBBEBvIzDzDdBB6DIBxCYYpDDBEBB2OXXqEtDtDWBBoDDBKngVngVuBBBh-BFBCpBBCIB0sBhBhB2K04D04DnrTDB9PCBpBBBnRMBhCBBCPPB9-P9-PBCBCGBCBByhM9BBqGGBud0Q0QsSAB",!1)),Lo:()=>new m(E("qFQQhIFFBCBxGBB7ZaBFDBuBfBCJBkBBBCiDBCZZBLLBBBDRRCdBe4CBMZZBfBWVBrBYBIKBGXBCGBRoBB8B1BBETTIJBROBFHBDBBDVBCGBCEEBCBERROBBCCBPBBLJJBEBFBBDVBCGBCBBCBBCBBgBDBCUUBBBRIBCCBCVBCGBCBBCEBETTQBBYMMBGBDBBDVBCGBCBBCEBEffBCCBBBQSSCFBECBCDBEBBCCCBEEBEEBBBELBX1B1BBGBCCBCWBCPBEbbBBBCBBDBBfFFBGBCCBCWBCJBCEBEffBBBCBBQBBSIBCCBCoBBDRRGCBJCBZFBGRBEXBCIBCDDBFB7BvBBCBBNFB8BBBCCCBDBCXBCCCBIBCBBKDDBDBYDBhBgCgCBGBCjBBcEB0DqBBVRRBEBFDBEEEBIIBBBFMBNyDyDBnKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPByDrTBDQBCZBGqCBHHBIRBOSBPRBPMBCCBQzBBpBkCkCBhBBC0BBIEBDhBBCGGBkCBLeByBdBDEBMrBBFZB3BWBK0BBxFuBBSHB3BdBOBBLrBBbjBBqBCBLdByDDBCFBCBBE7hB7hBBCB4-C3BBZWBKGBCGBCGBCGBCGBCGBCGBCGBoR2B2BF1CBJCCB4CBFGGBpBBC9CBSfBxBPBhQ-tGBhC0wUBC2jBBkCnBBJrIBFPBLBBjCyByBBkCBqFoDoDEGBCCBCDBCWBezBBPxBB-BFBECCBMMBaBLWBacBIuBBuBEBDIBLEBCoBBYCBCHBVPBCFBEEEBwBBCEEBDDBDBDCCZBBEKBIPPBEBDFBDFBKGBCGByEiBBej9KBNWBFwBBloItLBDpDBkCCCBIBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBqDJBCsBBDeBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmMcBEwBBwBfBOTBCHBHlBBLdBDjBBFHBhEtCBjDnBBJzBB9CzBBN2JBKVBLHB5EFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCQQBCBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4FjBBnBDBCxJxJBoBBHBBRCBCBB5BcBLJJBUBrBRBvBUBcWBN0BB6BBBDOOBrBBhBYBbjBBeDDJiBBENNBuBBPDBWCCkBRBCYBUBBgCGBCCCBCBCOBCJBIuBBnBHBDBBDVBCGBCBBCEBETTNEBfJBCDDClBBCaaCtBtBBzBBTDBVCBfvBBVBBC5F5FBtBBqBDBlBvBBV8B8BBpBBOoCoCBZBmBGB6FrBB0GHBDDDBGBCBBCXBQCC-CHBDmBBRCCdLLBmBBIWWMtBBUTTBnCBoGgBBgBIBCkBBSyByBBcBxDGBCBBClBBWaaBEBCBBCfBPYYBnBBCBBlISBQCCBLBChBB9DwCwCB4cBnHjGBtyCgDBQvhBBSFBa68DBGmSB61GdBj3B4RBIeBSuCBSdBTvBB0BUBGSB0NnBB2MqCBGwFwFB0mHBqBfBiDyDBuwIiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBxzI2P2PBrBBiBiKiKBcBTrBBlPaBmHdBDwGwGBdBCCBCBBCGBDEBKiHiHBFBCDBCBBCOBCkGB8pBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQBlqE-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Lt:()=>new m(E("lOGDnB2sH2sHBGBJHBJHBNQQwBAB",!1)),Lu:()=>new m(E("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBG+B+B9zCvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBB",!1)),M:()=>new m(E("gYvDB0IGBoIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCgBB3BCBCRBCGBLBBeCB5BCCBFBDBBDCBKLLBbbDCB5BCCBDBFBBDCBEffBEEMCB5BCCBGBCCBCCBVBBXFBCCB5BCCBFBDBBDCBICBLBBf8B8BBDBECBCDBKpBpBBDB4BCCBFBCCBCDBIBBMBBeCB5BCCBFBCCBCDBIBBMBBQNNBCB4BBBCGBCCBCDBKLLBeeBBBnCFFBEBCCCBGBTBB+BDDBFBNHBjDDDBHBMGBqCBBcECFBByBTBCBBGKBCjBBKlDlDBSBYDBFCBCCBDGBEDBOLBCLLBCBgWCBzdDBdCBeBBfBBhCfBKuBuBBBBC2D2DBjBjB3DLBFLB8GEB6BJBCcBDxBxBBsBBDLBVEBwBQBnBIBNCBfMB5BNBxBTB5ECBCUBFHHDCBnG-BBxWgBB--CCBuEhDhDBeBrRFBqDBB1udDBCJBhBBBxCBBxIEEFYYBDBF0C0CBzBzBBQBbRBOnBnBBGBaMBtBDBwBNBlBkCkCBMBNJJBuBuBBBBzBCCBBBDBBGBBCqBqBBDBGBBtHHBCBBx5TiXiXBOBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB7DCB2BOBqBDDBLLBCBuBKBI+B+BBBBlBNBRBBtBNNBBBxBNBJDBCBB9CLBHDD+ELBWDB4BBBCGBDBBDCBKLLBDDBFBEEBkCIBCDDCDBCEBCPPBzCzCBQBYyCyCBSBsHGBDIBcBBzCQBrDMBmDOBhIOB2HFBCBBDDBCCCBuEuEBFBDGBEddBIBpBGBCDBJKKBJBvBPBnGHBoGHBCHBzCVBCNB7DFBECCBCCBFBCjCjCBDBCBBCEB8KDBKBBCxBxBBFBEEBYmnFmnFHOBpmLRBhuCEB8BGB5gBCCB1BBIDByCMMBslTslTBizEizEBsBBDWB-QEBEFBJHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),Mc:()=>new m(E("joC4B4BDCBJDBCBBzBBB7BCBHBBDBBLsBsB7BCBjC7B7BBBBJCCB2B2BB7B7BCHHBDDBLLnDBBCBBECBCCBLqBqBBBB+BDB+BBB7BCCBDBDBBCBBKBBdPPB7B7BBBBGCBCCBLrBrBBsCsCBBBHHBTBBrKBBgCsFsFBFFHDDBaaBLLBBBDGBWBBDFBDLLBBB5zBffiEIIBGBCBB7KDBDCBFBBCFBhHBB7BCCKCCBJJBEByExBxBGCCBDBCBB+BffFBBD9B9BDCBCEEBxBxBBGBJBBsFWW35EBB0-dBBD5C5CBzBzBBOBvEBBwBxBxBBFFBDDBBBvDBBDBBZuBuBCuDuDDBBGuHuHBCCBCCBCC0gZCCgEuBuBBBBFBB0DZZB8B8BxBCBKBBO+C+CBBBEBBCrFrFBBBgBBB7BBBCDBDBBDCBKLLB1C1CBBBIDDCDBCBBCmDmDBBBJBBErDrDBBBHCCBCBDuHuHBBBHDBDyDyDBBBJBBCuDuDCBBHoDoDCBBFmImIBBBK4H4HBEBCBBFDDCvEvEBBBJDBF1C1CeBB-BqGqGECCoGPPrDIID2G2GBDBFBBC-K-KBNNxBBBJBBCpvQpvQBBBlxD2BBpDBB0rYBBHFB",!1)),Me:()=>new m(E("okBBB1xF-wB-wBBCBCCBsshBCB",!1)),Mn:()=>new m(E("gYvDB0IEBqIsBBCCCBCCBCCpCKBxBUBRmDmDBFBDFBDBBCDBkBffBZB8CKB7BIBKZZBCBCIBCCBCEBsBCB8BIBrBXBCfB4BCCFHBFEEBFBLBBe7B7BFDBJVVBbbDBB6BFFBFFBDDBBBEffBEEMBB6BFFBDBCBBFVVBXXBEBC7B7BDCCBCBJIIBMMBff+BNNzBEE4BCCBBBGCBCDBIBBMBBe7B7BDHHGBBVBBdBB6BBBFDBJVVBeepCIIBBBC7C7CDGBNHBjDDDBHBMGBqCBBcEC4BNBCEBCBBGKBCjBBKnDnDBCBCFBCBBDBBaBBFCBRDBODDBHHQgWgWBBBzdCBeBBfBBfBBhCBBCGBJDDBJBKuBuBBBBC2D2DBjBjB3DCBFBBKHHBBB8GBBD7B7BCGBCCCDHBHJBDxBxBBMBCeBDLBVDBxBCCBDBCGGpBIBNBBhBDBDBBCCB5BCCBEECCB7BHBDBB5ECBCMBCGBFHHEBBnG-BBxWMBFEEBKB--CCBuEhDhDBeBrRDBsDBB1udFFBIBhBBBxCBBxIEEFaaBGG4EBBbRBOnBnBBGBaKBvBCBxBDDBCBDBBoBkCkCBEBDBBDBBNJJwB0B0BCCBDBBGBBCrBrBBJJvHDDFx5Tx5TiXPBRPBuejHjH2EEBn0BCBCBBGDBpBCBFmFmFB+R+RBCBiCEB+JBBuCFBnCKByBDB8D3B3BBNBqBDDBLLBBByBDBDBBI+B+BBBBlBEBCHB-BNNB1B1BBHBLDBDgDgDBBBDCCBHHD+E+EEHBWBB6BBBEmBmBBFBEEBnCFBOECPBB2CHBDCBCYY1CFBCFFBCCBvHvHBCBHBBCBBcBB2CHBDCCBrDrDCDDBEBCmDmDCDDBCBCEBkIIBCBBhIBBCFFxEDBDBBFhBhBBIBpBFBDDBJKKBEBDCBvBMBCBBnGCCBBBCqGqGBFBCFBCzCzCBUBDGBCBBCBB7DFBECCBCCBFBCpCpCBEEC8K8KBMMB1B1BBDBGCCYmnFmnFHOBpmLLBECBhuCEB8BGB5gBgCgCBCByC5lT5lTBizEizEBsBBDWBhRCBSHBDGBfDB1ECB89B2BBFxBBJPPXEBCOBxqBGBCQBDGBCBBCEBlDhFhFBFB4L+B+BBCB9PDB-HBB0HDDIBBG7O7OBFBuDGB29lYvHB",!1)),N:()=>new m(E("wBJB5DBBGDDBBBitBJBnEJBnGJB9MJB3DJBFFBtDJB3DJB3DJBDFBvDMB0DJBJGBoDJBpDGBISBuDJBhDJB3DJBnCTBtIJBnCJBwWTBybCBwHJBHJBXJBtJJBhEKBmFJBHJB3FJB3CJBnEJBHJB3gBEEBEBHJBnGyBBDEB3W7BBvCVB3TdBqrBqYqYaIBPCB4KDBrEJBfHBCOBhBJBoBOBh7cJB9FJBhKFB7EJBnBJBnGJBXJB3CJB3MJB34UJBuPsBBN4BBSBB2KaBlBDBeJJnEEBrGJBvdHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBxBJBHJB3IeB-EJBrBDBxDGBnEdBhEJB9BJBxEJBITB8HJB3KJB3DJB3LJBnDJBHTBtCLBlNSB+CJB3UJB3CcBkHJBnCJB3BJBnLJBnDUBshBuDBimPJBnpCJB3CJBnEJBCGBvQJBnIWB+KCB6nXJBnuBTBNTBtDYB2iBxBBhqCJBnNJB3PJB4HJBtWIBhEJB4Y6BBCCBCDBtCsBBCOBjeMBk3CJB",!1)),Nd:()=>new m(E("wBJnxBJnEJnGJ9MJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJ3DJhDJ3DJnCJ3IJnCJn6BJnBJtJJhEJnFJHJ3FJ3CJnEJHJnuiBJnVJnBJnGJXJ3CJ3MJ34UJnsBJnkCJHJ9YJhEJ9BJxEJ3IJ3KJ3DJ3LJnDJHTtCJnNJnDJ3UJ3CJ3HJnCJ3BJnLJ3uQJnpCJ3CJnEJ3QJ37XJ12CxBhqCJnNJ3PJ4HJ2aJ30EJ",!0)),Nl:()=>new m(E("u3FCBwzCiBBDDB-zDaaBHBPCBs1dJBxyW0BBtOJJnEEBrhIuDBm8SCB",!1)),No:()=>new m(E("yFBBGDDBBB2pCFB5LFB5DCBmEGB6GGBSIByNJB2hBTB0jBJBhP20B20BEFBHJBnGPBqB3W3WB6BBvCVB3TdBqrB1kB1kBBCBrEJBfHBCOBhBJBoBOBxrdFBymWsBBiCDBSBB2KaBlBDB1pBHBaGBoBIBsCEBXFBhFBBDPBDtBBhCIB1BBBfCBsCEBpDHBZHBqBGBrKFBhLeB-EJBrBDBxDGBnETB8LTBmqBBBvNIBobSB0aUBn8SGB-YWBqhZTBNTBtDYBvqFIBid6BBCCBCDBtCsBBCOBjeMB",!1)),P:()=>new m(E("hBCBCFBCDBLBBEBBbCBCccCkBkBGEELBBEEE-VJJzOFBqBBB0BCCDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCmBmBBCBoCrCrCBDBFBBwDFBsFlTlTBHB4EuTuTtBBBvCCBoCBB+ECBCCBmBKB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBM9Z9ZBWBJTBCMBCLBfBBPBB6TDBeBB+hBNBwCBBgBJB0MVBgCDBhBBB8XDBCBBxDwEwEBtBBCfBDLBkNCBFJBDLBRNNjD7C7CjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HzqUzqUBxGxGBIBXiBBCNBCFFCBB2ECBCFBCDBLBBEBBbCBCccCCCBFB7MCB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDByO-J-JjBlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Pc:()=>new m(E("-Cg-Hg-HBUU-u3BBBZCBwHAB",!1)),Pd:()=>new m(E("tB9qB9qB0BiyDiyDmgBqgCqgCBEBiwDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Pe:()=>new m(E("pB0B0BgB+1D+1DC-6B-6BqtC4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECtBGCtNICEGCDBB-ozB6G6GeOCESSCCCrF0B0BgBGD",!1)),Pf:()=>new m(E("7F+6H+6HEddpuDCCFDDQEE",!1)),Pi:()=>new m(E("rFt7Ht7HDBBDaapuDCCFDDQEE",!1)),Po:()=>new m(E("hBCBCCBDECBLLBEEBcclCGGPBBI-V-VJzOzOBEBqB3B3BDDDtBBBVBBCBBOCCBBBrCDBnDsBsBBMBqHCB3BOBgBmImIBLLtE5D5D6DnMnMNwLwL7CLLBpFpFBNBCxDxDrCEBFBBwDFBsFlTlTBHBmY9D9DBBBoCBB+ECBCCBmBFBCDB6JBB5GBBhEGBCFBhFBBLGBdCB9DDB8BEB-BBBhCHBMjajaBJJBGBJIBDDBDCBEKBCCCBIB7kDDBCBBxDwEwEBFFBBBDDDBHBCBBCDDBLLBDBCJBDDBCCCBLBDCBtNCB6B+F+FjgdBBuICBkDLL0DFB9LDB3CBBpBCBCyByBBwBwBiDMBRBB9DDB-DBBRBB6HlxUlxUBFBDXXVBBDDBECBCDBICBHCCB2E2EBBBCCBDECBLLBEEBcclBDDB7M7MBBB9UxBxB-MoXoXoGgBgBxIIBnBxDxDBFBjCGB6CDB0ZlElEBDBtBDB+FGBuDBBCDB-DDBxBBBwCDBFOOCCB5CFBsDrJrJBCCBzDzDBDBLBBCpDpD7HWBqDCBdMBtCjEjEBBB9HpIpIBBB8E9C9CBGB0CCBCEB+CJB4GgDgDBDBrBBBmUBBrCMBwFxjBxjBBDB97CBB8zOBBmEiCiCBDBJpRpRBBBoJDBoK9lT9lTovHEB07C-a-aBAB",!1)),Ps:()=>new m(E("oBzBzBgB-1D-1DC-6B-6B-rCEEnB4B4BQ7T7TCff-hBMCxChBhBCGC1MUChCCCiBmhBmhBCECaTTCECtNICEGCDipzBipzB4GeeCMCESSCCCrFzBzBgBEEDAB",!1)),S:()=>new m(E("kBHHRCBgBCCcCCkBEBCBBDCCBCBDEEfgBgBrODBNNBGGBCCCBPB2DPPBxDxDsErIrIBBB3DCBDDDBvGvGLUUB4H4HIBBpEqLqLBHHB2H2H-DjEjEBGBlEwGwGqBmGmGiGCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WuLuLlL+E+EBgBBiLJBKIBhiBCCBBBMCBOCBOCBOBBmCOOoBCBOCBUhBB-BBBCDBCBBLCCBBBGFBCECFMMBFFBDBGDBC7B7BBFFB2LBFcBD+HBXKByCtCBXnTBtBwBBDeBLyMBX+BBFfBD1LBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBB8CBB0HBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BB6RWBKBBoDBB+EDBLDB+RCBiHPPB+9T+9TpEgBBuLPBhCBB3BHBtBDBjDCCBBBD7E7EHRRBBBgBCCcCCiEGBCGBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSmWmWBiKiKBGBnjC2kC2kCBbBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQQBgDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBrbaagBaagBaagBaagBaa9B-PB4BDBzBHBCNBCBBp2BwNwNttCEE+DiOiOBvIvIBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Sc:()=>new m(E("kB+D+DBCBqnB8D8DzPBBzPBBI2H2HoImSmS8sClmClmCBgBB37hBkuVkuVtD7E7E8GBBEBB3-HDB-4wBxtCxtC",!1)),Sk:()=>new m(E("+CCCoCHHFEEqQDBNNBGGBCCCBPB2DPPBjoBjoB15FCCBBBMCBOCBOCBOBB9kEBBkzdWBKBBoDBBxePPBniUniUBPB8bCCjF4g9B4g9BBDB",!1)),Sm:()=>new m(E("rBRRBBB+BCCuBFFmBgBgB-XwQwQBBB8xGOOoBCBOCBsEoBoBBDBHlClCBDBGBBFGDIgBgBBDDCgBgBBqIBhBBB7CffBXBpBFB2OKK3BHBwDxKxKBDBDeBLPBhIiEBX+BBFfBDhIBxBUBDFB9+zB5Z5ZCCBlFRRBBB+BCCkEHHBCBitDBBhrwBx+Bx+BagBgBagBgBagBgBagBgBat5Ft5FB-uC-uCBHB",!1)),So:()=>new m(E("mFDDFCCyerIrIBgEgEBvGvGLUUB4H4HkQ2L2LjEFBClElEwGqBqBoMCBQCCBBBDFBVECmEHBCFBCBBGDBmGBBxXJB0WzWzW+EhBBiLJBKIBksBBBCDBCBBLCCBHHBEBCECFMMBPPCBBC7B7BBKKBDBDDBCBBCBBCGBCeBDBBCCCBdBtIHBFTBDGBDwCBCdBanBBHnCBXKByCtCBX2FBCIBC1BBJuDBC3HBtBrBBhC-HBhQvBBWBBHmBBDpEBmHFBmLBBvBZBC4CBN1GBbPBFOOBNNWBBHBBxKBBFJBhBlBBKRRBdBMdBJQQBeBLmBBQ-JBhuG-BBx0V2BBibDBLBBC+R+RBBBqqUPBuLPBhCBB3BHBuBCBlPEEFBBOBB6JIB6BQBDCBCMBEwBwBBrBB7zBBBwSpgBpgBBGBnjC2kC2kCBGBFQBr6SDBG3qU3qUk7DvHBLCBEzNBHWBQPBhDzDB9B1HBLmBBD7BBGCBXBBIdBF8BBWhCBE7F7FB1CBqlB-PB4BDBzBHBCNBCBBp2B96C96CiEyWyWBqBBFjDBNOBDOBCOBCkBBYgFB5BcBOrBBFIBIBBPFB7E6HBG4WBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBB-B3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBC7CBLAB",!1)),Z:()=>new m(E("gBgEgEgvFgsCgsCBJBeBBGwBwBh9DAB",!1)),Zl:()=>new m(E("ohIA",!0)),Zp:()=>new m(E("phIA",!0)),Zs:()=>new m(E("gBgEgEgvFgsCgsCBJBlBwBwBh9DAB",!1)),ASCII_Hex_Digit:()=>new m(E("wBJIFbF",!0)),Alphabetic:()=>new m(E("hCZBHZBwBLLFGGBVBCeBCpOBFLBPEBICC3CeeBQBCBBDDBCHHCCBCCCBSBCyCBCqEBJlFBClBBDHHBnBBoBNBCCCBCCBCCJaBFDBeKBG3BBCGBPlDBCHBFHBFCBLCBDRRBuBBOkDBZgBBKBBFGGBWBDSBUYBIKBGXBCGBIJJBoBBLLBEGBHrCBCPBCCBFOBOSBCHBDBBDVBCGBCEEBCBEHBDBBDBBCJJFBBCEBNBBLFFBBBCFBFBBDVBCGBCBBCBBCBBFEBFBBDBBFIIBCBCSSBEBMCBCIBCCBCVBCGBCBBCEBEIBCCBCBBEQQBCBWDBFCBCHBDBBDVBCGBCBBCEBEHBDBBDBBKBBFBBCEBORRBCCBEBECBCDBEBBCCCBEEBEEBBBELBFEBECBCCBEHHpBMBCCBCWBCPBEHBCCBCCBJBBCCBCBBDDBdDBCHBCCBCWBCJBCEBEHBCCBCCBJBBGCBCDBOCBNMBCCBCoBBDHBCCBCCBCGGBCBIEBXFBCCBCRBEXBCIBCDDBFBJFBCCCBGBTBBO5BBGGBH0B0BBECBDBCXBCCCBRBCCBDEBCHHPDBhBgCgCBGBCjBBFSBFPBCjBBkC2BBCDDBDBR-BBLDBDlBBCGGDqBBCsKBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBmBPBR1CBDFBErTBDQBCZBGqCBEKBITBMUBNTBNMBCCBCBBNzBBDSBPFFkC4CBIqBBGlCBLeBCLBFIBYdBDEBMrBBFZB3BbBF+BBDTBzBYYBMMBBByBzBBCOBCHB0BpBBDDBLrBBCKBP2BBXCBLjBBDKBGqBBDCBqBDBCFBCBBEGGB+FBUhBBM1IBDFBDlBBDFBDHBCGCBdBD0BBCGBCEEBBBCGBEDBDFBFMBGCBCGB1DOORMBmDFFDJBCEEBDBHGCBCBCKBDDBGEBFSSBnBBuZzBB34BkHBHDBEBBNlBBCGGD3BBIRRBVBKGBCGBCGBCGBCGBCGBCGBCGBCfBwB2O2OBBBaIBIEBDEBF1CBHCBC5CBCDBGqBBC9CBSfBxBPBhQ-tGBhCs0VBkCtBBDsIBEPBLBBVuBBGHBEwDBoBIBDmDBDxCBVUBCgBBZzBBNjCBCtBtBBEBECCBBBLgBBGiBBOcBEyBBCLBQRRBOBLEBC2BBKNBTWBEkCBCCCZCBDPBDDBMFBDFBDFBKGBCGBCqBBCNBH6DBWj9KBNWBFwBBloItLBDpDBnBGBNEBGLBCMBCEBCCCBCCBCCBqDBiBqLBT-BBD1BBpBLB1DEBCmEBlBZBHZBM4CBEFBDFBDFBDCBkBLBCZBCSBCBBCOBDNBjB6DBmC0BBsIcBEwBBwBfBOdBGqBBGdBDjBBFHBCEBrB9EBTjBBFjBBFnBBJzBBNKBCOBCGBCBBCKBCOBCGBCBBEzBBN2JBKVBLHBZFBCpBBCIBmCFBDCCBqBBCBBEDDBVBLWBKeBiCSBCBBLVBLZBHZBnB3BBHBBhCDBCBBGHBCCBCcBrBcBEcBkBHBCbBc1BBLVBLSBORBvDoCB4ByBBOyBBOnBBjBbBEGGBVB7HpBBCBBEBBRFBzBCBEcBLJJBUBrBRBvBUBcWBKlCBsBEBL4BBKOOBXBYyBBSDBJiBBEKKB+BBCDBKBBLCCkBRBChBBDHHBCB-BGBCCCBCBCOBCJBI4BBYDBCHBDBBDVBCGBCBBCEBEHBDBBDBBEHHGGBdJBCDDClBBCJBCDDCDBCBBECCtBhCBCCBCDBVCBfhCBDBBC5F5FB0BBDGBaFBjB+BBCEE8B1BBDoCoCBZBDNBWGB6F4BBoD-BBgBHBDDDBGBCBBCdBCBBDBBDDB+CHBDtBBDFBCCCBccBxBBDJBSnCBGTTBnCBoDHB5CgBBgBIBCsBBCGBCyByBBcBDVBCNBqCGBCBBCrBBECCBCCBBBCDDBZZBEBCBBCkBBCBBCDBCYYBqBBlIWBKQBCoBBECBwDwCwCB4cBnDuDBSjGBtyCgDBQvhBBSFBa68DBGmSB61GuBBy2B4RBIeBSuCBSdBTvBBRDBgBUBGSBxNsBB0G-BBhBYBDYBtBqCBF4BBIQBhCBBCNNBFBK1mHBqBfBiDyDB+vIDBCGBCBBCiJBQeeBBBDPPBCBJrMBloCqDBGMBEIBIJBFi7Fi7FBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDYBCYBCeBCYBCeBCYBCeBCYBCeBCYBCHB15BeBHFB2GGBCQBDGBCBBCEBG9BBiBxDxDBrBBLGBRiKiKBcBTrBBlPbBlHdBDwGwGBdBCVBJBBhHGBCDBCBBCOBCkGB8BjCBEEE1lBDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1TZBHZBHZB3zD-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Dash:()=>new m(E("tB9qB9qB0BiyDiyDmgBqgCqgCBEB+BoBoBQnMnMlgDDDgBBBFdd-NUUwDxszBxszBBmBmBLqFqFhzD-J-J",!1)),Emoji:()=>new m(E("jBHHGJBwDFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDrGrGhFBBNBBPDDBIBsCZBCBBYVVDIBWBBvFhBBDvDBDBBCCBDyCBDCBCmIBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDDBEJBECCBEEDJBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Emoji_Component:()=>new m(E("jBHHGJB0+H2G2Gsp3B3+8B3+8BBYB8PEBxtBDBtzhY-CB",!1)),Emoji_Modifier:()=>new m(E("7-8DE",!0)),Emoji_Modifier_Base:()=>new m(E("9wJ8G8GRDB4jzD9B9BBBBDDDBBB2DBBDKBWSBEFFBBBCCBICCZqGqGBFFWFFBvFvFBBBEEB0CRRBBBKMMgSDDJHBHKKBIBDCB5B+B+BBCCBCCSCBCMBmHCBrBIB",!1)),Emoji_Presentation:()=>new m(E("64IBBuGDBEDDqQBBWBBzBLBsBUUOJJBSSBGGBJJGWWIBBCFFDIIFBBdkBkBCFFBBBC+B+BBBBZPP8aBB0BFFvlxDrGrG-FDDBIBsCZBCZZVDDBDBCCBWBBvFgBBNIBClCBCVBNqBBFEBNQBEEEBlCBCCCB5FBD+BBODBCXBTbbBOO3C0CBxBlCBHEEBBBDDBEDBMBBIIBkHLBF8I8IBtBBCJBC4FBxDMBEKBE4BBCFFBOBDLBFJB",!1)),Extended_Pictographic:()=>new m(E("pFFFu8HNN5GXX7CFBQBBwLBBNnFnFaKBFCBoGoHoHBLLK7B7BBCBCEBKGDBDDFDDCBBDIEBJJBBBGCCGLBMBBDCCBCCTDDBTTBEBCCCBEEBGGDBBFBBMBBGBBDGGBECBVVBGGBEBCDBDFFDDDBEBCDDCCCHEEHLLBQQDFFCFFBBBCMMBxBxBBBBKeP1LBBwOCBUBB0BFF7mBNN6SCCrrvDoBoBBCBlDLBQBBQPPBmBmBBIBxDBBNBBPDDBIBU3BBcOBLVVDIBCDBKWBH7FBDvDBDBBCCBDyCBDCBCDBG9HBC+BBMFBCXBIBBDHBNDDBCBDFFBOOBDDJBBKGGBBBNCBJCBDCCFHHEHHB0CBxBlCBGHBDQBECCBEBDMB7GlBBNDB5BHBLFBpBHBfBBNDBDNBKmBBNuBBCJBC4FB5CHBPxEBhI9fB",!1)),Hex_Digit:()=>new m(E("wBJIFbFq1-BJIFbF",!0)),Lowercase:()=>new m(E("hDZBwBLLFlBlBBWBCHBC2BCBQCBuBCDECBBBDCCDEEBFFDEEBBBDDDCCCDCCBCCDEECDDBDDBBBHGDCOCBSCBDDCEEC4BCBFBDDDBCCFICBjCBDiBBIBBfEBhDsBsBCEEDDBTccBhBBCBBECBCWCBDBCGDB0B0BBuBBCgBCK0BCDMCBgDCxBoBBo6CqBBCDB5XFBjkCIBC2D2DB+FBiC0ECBHBCgDCBHBJFBLHBJHBJFBLHBJHBJNBDHBJHBJHBJEBCBBHEEBBBCBBJDBDBBJHBLCBCBB6DOORMBuDEEBEEcKFDBBJDBFiBiBBOBFsasaBYBn6BvBBCEEBGCFCCBCCBGBEiDCBIICFFNlBBCGG0oesBCUaCBBBmEMCBBBC8BCBIBCCCDICFCCDCCBBBCSCGGGCMCFCCDOCWDBCCCBBB2ZqBBCNBHvCBh6TGBNEBqhBZBumBnBBpEjBB8EKBCOBCGBCBBkODDBBBCpBBCIBmoByBB+DVB75CfBhsVfB8BYBnqZZBbGBCRBbZBbDBCCCBFBCKBbZBbZBbZBbZBbZBbZBbZBbZBbbBdYBCFBbYBCFBbYBCFBbYBCFBbYBCFBC15B15BBIBCTBHFBmI9BB1lChBB",!1)),Math:()=>new m(E("rBRRBBBgBeeCuBuBFmBmBgB5W5WBBBDbbBDDBBBwQCBuwGccBBBMEEOPPBCBWEBMEBiCMBFEEBFFBDBTFFDJBCDDBEBHEEBDDBCCBBBCFBENBClClCBWBCFBCBBFBBFfBCHHBPPBqIBJDBVBB7CffBZBCZZMGB+NBBNJBFFBFBBDBBEEBPCCDFBMHBGBB6BCCeDBKCBxK-BBhI-PBxBUBDFB9+zB4Z4ZBEBCjFjFRCBeCCeCCkEHHBCBitDBBhrwBwoBwoBBzCBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBBhwFDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB-uCIB",!1)),Quotation_Mark:()=>new m(E("iBFFkEQQ96HHBaBBowDqOqOBCBOCBixzBDB+FFF7CBB",!1)),Terminal_Punctuation:()=>new m(E("hBLLCMMBEE-ZJJiQ6B6BpCPPCCB1FsBsBBJBCsHsHB3B3BBEBCHBgBmImIB1nB1nBBtFtFFFB4JBB2YHBmY9D9DBBBoCBB+ECBEoBoBBCBDBB7JBBjLDBjFBBLBBCCBeCB8FEB-BBBldYYBKKBBBwlDCBzJOOFLLCBBEBBtNBB8ndBBuICBkHEB-LBB3CBBgD4E4EBBB0ECBgERRB6H6HnxUDDB6B6BBBBCDBqFLLCMMBEEiCDD7hBxBxBnkBoGoG3JBB5EFBlCFB6CDB5dEBtBDB+FGBxDDBgECBiEBBHRRB5C5CBDBtDrJrJB2D2DBBBNBBnLDBEOBqDBB6HCBmQCC8HBB4CBBFBB-MCBuBmUmUBrCrCBspBspBBDB6vRBBmEiCiCBBBLqRqRBoJoJBnwTnwTovHDB",!1)),Uppercase:()=>new m(E("hCZBmDWBCGBiB2BCDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIJDCMCDQCDDDCCBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBDDBBBEWCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBpCDBNDBNDBNEBMDBnIFFECBDCBDEEBDBHGCBCBDDBLBBGbbBOBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoqZZBbZBbZBbCCBGDBDDBCBCHBbZBbBBCDBDHBCGBcBBCDBCEBCEEBFBcZBbZBbZBbZBbZBbZBfYBiBYBiBYBiBYBiBYBiB2pE2pEBgBBvgCZBHZBHZB",!1)),White_Space:()=>new m(E("JEBTlDlDbgvFgvFgsCKBeBBGwBwBh9DAB",!1))});static SCRIPTS=new Xi({Adlam:()=>new m(E("go6DrCFJFB",!0)),Ahom:()=>new m(E("g4lCaDOFW",!0)),Anatolian_Hieroglyphs:()=>new m(E("ggxCmS",!0)),Arabic:()=>new m(E("gwBEBCFBCNBCCBCfBCJBMZBCrDBChBBxCvBBxHhBBGqCBCcBxy8BtPBDvEBhBPBxDEBCmEBk7DeBkCFBJIBiBFBh43BDBCaBCBBCDDCJBCDBCCCHFFCECBBBCBBCDDCICBCCDDBCGBCDBCDBCCCBIBCQBGCBCEBCQB1BBB",!1)),Armenian:()=>new m(E("xpBlBDxBDCks9BE",!0)),Avestan:()=>new m(E("g4iC1BEG",!0)),Balinese:()=>new m(E("g4GsCCxB",!0)),Bamum:()=>new m(E("g1pB3CpowB4R",!0)),Bassa_Vah:()=>new m(E("w26CdDF",!0)),Batak:()=>new m(E("g+GzBJD",!0)),Bengali:()=>new m(E("gsCDBCHBDBBDVBCGBCEEBCBDIBDBBDDBJFFBCCBDBDYB",!1)),Beria_Erfe:()=>new m(E("g17CYDY",!0)),Bhaiksuki:()=>new m(E("ggnCICsBCNLc",!0)),Bopomofo:()=>new m(E("qXB6wLqBxDf",!0)),Brahmi:()=>new m(E("ggkCtCFjBKA",!0)),Braille:()=>new m(E("ggK-H",!0)),Buginese:()=>new m(E("gwGbDB",!0)),Buhid:()=>new m(E("g6FT",!0)),Canadian_Aboriginal:()=>new m(E("ggF-TxRlC7tgCP",!0)),Carian:()=>new m(E("g1gCwB",!0)),Caucasian_Albanian:()=>new m(E("wphCzBMA",!0)),Chakma:()=>new m(E("gokC0BCR",!0)),Cham:()=>new m(E("gwqB2BKNDJDD",!0)),Cherokee:()=>new m(E("g9E1CDFz7lBvC",!0)),Chorasmian:()=>new m(E("w9jCb",!0)),Common:()=>new m(E("AgCBbFBbuBBCOBCEBYgBgBiOmBBGEBDTB1DKKHCC+THHPEEhB9E9ElQiEiEB6mB6mB2MDBjJwvBwvBBBBoCBBsGBBCumBumBOIIBCBCFBCCBDmYmYBKBD2CBCKBEKBCOBShBB-BlBBCCBDFBCaBCQBqBCBF5UBXKBW-cBhIzTBDpEBhQ9CBzMUBCCCBXBQHBFDB8CBBE7C7CB0E0EBOBhBlBBKxBxBB+BBgBwCBwB5C5CBmFBhuG-BBhoWhBBnDCBmFJB1HhFhFsMPPBzuUzuUBxGxGBIBXiBBCSBCDB0ECCBeBbFBbKBLuBuBBhChCBFBCGBLEBjICBFsBBEIBxCMB0BsBBlHaBltuBDB96D8HBEzNBHWBQQBgDzDB9B1HBLmBBD9BBEQBJBBIdBF8BB2GTBNTBN2CBKYBoE0CBCmCBCBBDDDBDDBCBCLBCCCBFBCgCBCDBDHBCGBCbBCDBCEBCEEBFBCzKBDjJBDxBByjFjCBtC8BBjWrBBFjDBNOBDOBCOBCkBBLtFB5BZBCBBOrBBFIBIBBPFB7E4eBEQBEMBE5GBHLBFQQBKBF3BBJJBHnBBJdBDLBFBBPIBoB3KBJNBDMBEKBE4BBCFFBOBDLBFJBIyEBCmDBnghYffB+CB",!1)),Coptic:()=>new m(E("ifNxkKzDGG",!0)),Cuneiform:()=>new m(E("ggoC5cnDuDCEMjG",!0)),Cypriot:()=>new m(E("ggiCFBDCCBqBBCBBEDD",!1)),Cypro_Minoan:()=>new m(E("w8rCiD",!0)),Cyrillic:()=>new m(E("ggBkEBDoFBx6FKBhFtCtCojEfBhie-CBv8VBBhw4B9BBiBAB",!1)),Deseret:()=>new m(E("gghCvC",!0)),Devanagari:()=>new m(E("goCwCFODZh7nBfhwcJ",!0)),Dives_Akuru:()=>new m(E("gomCGBDDDBGBCBBCdBCBBDLBKJB",!1)),Dogra:()=>new m(E("ggmC7B",!0)),Duployan:()=>new m(E("ggvDqDGMEIIJDD",!0)),Egyptian_Hieroglyphs:()=>new m(E("ggsC1iBL68D",!0)),Elbasan:()=>new m(E("gohCnB",!0)),Elymaic:()=>new m(E("g-jCW",!0)),Ethiopic:()=>new m(E("gwEoCBCDBDGBCCCBCBDoBBCDBDgBBCDBDGBCCCBCBDOBC4BBCDBDiCBDfBEZBnvGWBKGBCGBCGBCGBCGBCGBCGBCGBjpfFBDFBDFBKGBCGBylvCGBCDBCBBCOB",!1)),Garay:()=>new m(E("gqjClBEcJB",!0)),Georgian:()=>new m(E("glElBBCGGDqBBCDBx8CqBBDCBhiElBBCGG",!1)),Glagolitic:()=>new m(E("ggL-Ch9sDGCQDGCBCE",!0)),Gothic:()=>new m(E("w5gCa",!0)),Grantha:()=>new m(E("g4kCDBCHBDBBDVBCGBCBBCEBDIBDBBDCBDHHGGBDGBEEB",!1)),Greek:()=>new m(E("wbDBCCBDDBCFFCCCBBBCCCBSBC+BBPPBnpGEBzBEBFEB1ChKhKBUBDFBDlBBDFBDHBCGCBdBD0BBCOBCNBDFBCSBDCBCIBoJ-xiB-xiB7uVuCBSgj0Bgj0BBkCB",!1)),Gujarati:()=>new m(E("h0CCBCIBCCBCVBCGBCBBCEBDJBCCBCCBDQQBCBDLBIGB",!1)),Gunjala_Gondi:()=>new m(E("grnCFCBCkBCBCFIJ",!0)),Gurmukhi:()=>new m(E("hwCCBCFBFBBDVBCGBCBBCBBCBBDCCBDBFBBDCBEIIBCBCIIBPB",!1)),Gurung_Khema:()=>new m(E("go4C5B",!0)),Han:()=>new m(E("g0LZBC4CBN1GBwBCCaIBPDBle-tGBhC-vUBhoWtLBDpDBpodBBNGBqgkB-2pBBhB9oEBDt0FBDwpHBQtTBjtC9QBjvBq6EBGppIB",!1)),Hangul:()=>new m(E("goE-HvxHBiI9CyDeiCei3dckUj9KNWFwBl9JeEFDFDFDC",!0)),Hanifi_Rohingya:()=>new m(E("gojCnBJJ",!0)),Hanunoo:()=>new m(E("g5FU",!0)),Hatran:()=>new m(E("gniCSCBGE",!0)),Hebrew:()=>new m(E("xsB2BBJaBFFBpp9BZBCEBCCCBCCBCCBIB",!1)),Hiragana:()=>new m(E("hiM1CBHCBi7-C+IBTeeBBBulQAB",!1)),Imperial_Aramaic:()=>new m(E("giiCVCI",!0)),Inherited:()=>new m(E("gYvDB2IBBlOKBbhXhXBCB8qEtBBDLBlPCBCMBCGBFHHEBBnG-BBtQBBjGgBB65DDBsDBBmrzBPBRNBwejHjH7iEl+uBl+uBBsBBDWBhRCBSHBDGBfDBz6rYvHB",!1)),Inscriptional_Pahlavi:()=>new m(E("g7iCSGH",!0)),Inscriptional_Parthian:()=>new m(E("g6iCVDH",!0)),Javanese:()=>new m(E("gsqBtCDJFB",!0)),Kaithi:()=>new m(E("gkkCiCLA",!0)),Kannada:()=>new m(E("gkDMCCCWCJCEDICCCDIBGCCDDJCC",!0)),Katakana:()=>new m(E("hlM5CBDCBxHPBxGuBBC3CBvgzBJBCsBBzisBDBCGBCBBCgJgJBBBzBPPBCB",!1)),Kawi:()=>new m(E("g4nCQCoBEc",!0)),Kayah_Li:()=>new m(E("goqBtBCA",!0)),Kharoshthi:()=>new m(E("gwiCDCBGHCCCcDCFJII",!0)),Khitan_Small_Script:()=>new m(E("k-7C84G84GB0OBqBAB",!1)),Khmer:()=>new m(E("g8F9CDJHJnPf",!0)),Khojki:()=>new m(E("gwkCRCuB",!0)),Khudawadi:()=>new m(E("w1kC6BGJ",!0)),Kirat_Rai:()=>new m(E("gq7C5B",!0)),Lao:()=>new m(E("h0DBBCCCBDBCXBCCCBVBDEBCCCBFBCJBDDB",!1)),Latin:()=>new m(E("hCZBHZBwBQQGWBCeBCgOBoBEB8wGlBBHwBBGDBGMBClCBiC-HByLOORMBuEBBHccSoBB42CfBj1elDBExCBVOBxZqBBCIBCDB38TGB7gBZBHZBmhCFBCpBBCIBm61BeBHFB",!1)),Lepcha:()=>new m(E("ggH3BEOEC",!0)),Limbu:()=>new m(E("goGeBCLBFLBFEEBKB",!1)),Linear_A:()=>new m(E("gwhC2JKVLH",!0)),Linear_B:()=>new m(E("gggCLCZCSCBCODNjB6D",!0)),Lisu:()=>new m(E("wmpBvBx1eA",!0)),Lycian:()=>new m(E("g0gCc",!0)),Lydian:()=>new m(E("gpiCZGA",!0)),Mahajani:()=>new m(E("wqkCmB",!0)),Makasar:()=>new m(E("g3nCY",!0)),Malayalam:()=>new m(E("goDMCCCyBCCCFFPDZ",!0)),Mandaic:()=>new m(E("giCbDA",!0)),Manichaean:()=>new m(E("g2iCmBFL",!0)),Marchen:()=>new m(E("wjnCfDVCN",!0)),Masaram_Gondi:()=>new m(E("gonCGBCBBCrBBECCBCCBHBJJB",!1)),Medefaidrin:()=>new m(E("gy7C6C",!0)),Meetei_Mayek:()=>new m(E("g3qBWqGtBDJ",!0)),Mende_Kikakui:()=>new m(E("gg6DkGDP",!0)),Meroitic_Cursive:()=>new m(E("gtiCXFTDtB",!0)),Meroitic_Hieroglyphs:()=>new m(E("gsiCf",!0)),Miao:()=>new m(E("g47CqCF4BIQ",!0)),Modi:()=>new m(E("gwlCkCMJ",!0)),Mongolian:()=>new m(E("ggGBBDCCBSBH4CBIqBB2t-BMB",!1)),Mro:()=>new m(E("gy6CeCJFB",!0)),Multani:()=>new m(E("g0kCGBCCCBCBCOBCKB",!1)),Myanmar:()=>new m(E("ggE-EhqmBeiDfxibT",!0)),Nabataean:()=>new m(E("gkiCeJI",!0)),Nag_Mundari:()=>new m(E("wm5DpB",!0)),Nandinagari:()=>new m(E("gtmCHDtBDK",!0)),New_Tai_Lue:()=>new m(E("gsGrBFZHKEB",!0)),Newa:()=>new m(E("gglC7CCE",!0)),Nko:()=>new m(E("g+B6BDC",!0)),Nushu:()=>new m(E("h-7CvsQvsQBqMB",!1)),Nyiakeng_Puachue_Hmong:()=>new m(E("go4DsBENDJFB",!0)),Ogham:()=>new m(E("g0Fc",!0)),Ol_Chiki:()=>new m(E("wiHvB",!0)),Ol_Onal:()=>new m(E("wu5DqBFA",!0)),Old_Hungarian:()=>new m(E("gkjCyBOyBIF",!0)),Old_Italic:()=>new m(E("g4gCjBKC",!0)),Old_North_Arabian:()=>new m(E("g0iCf",!0)),Old_Permic:()=>new m(E("w6gCqB",!0)),Old_Persian:()=>new m(E("g9gCjBFN",!0)),Old_Sogdian:()=>new m(E("g4jCnB",!0)),Old_South_Arabian:()=>new m(E("gziCf",!0)),Old_Turkic:()=>new m(E("ggjCoC",!0)),Old_Uyghur:()=>new m(E("w7jCZ",!0)),Oriya:()=>new m(E("h4CCCHDBDVCGCBCEDIDBDCICFBCEDR",!0)),Osage:()=>new m(E("wlhCjBFjB",!0)),Osmanya:()=>new m(E("gkhCdDJ",!0)),Pahawh_Hmong:()=>new m(E("g46ClCLJCGCUGS",!0)),Palmyrene:()=>new m(E("gjiCf",!0)),Pau_Cin_Hau:()=>new m(E("g2mC4B",!0)),Phags_Pa:()=>new m(E("giqB3B",!0)),Phoenician:()=>new m(E("goiCbEA",!0)),Psalter_Pahlavi:()=>new m(E("g8iCRIDNG",!0)),Rejang:()=>new m(E("wpqBjBMA",!0)),Runic:()=>new m(E("g1FqCEK",!0)),Samaritan:()=>new m(E("ggCtBDO",!0)),Saurashtra:()=>new m(E("gkqBlCJL",!0)),Sharada:()=>new m(E("gskC-ChsCH",!0)),Shavian:()=>new m(E("wihCvB",!0)),Siddham:()=>new m(E("gslC1BDlB",!0)),Sidetic:()=>new m(E("gqiCZ",!0)),SignWriting:()=>new m(E("gg2DrUQECO",!0)),Sinhala:()=>new m(E("hsDCBCRBEXBCIBCDDBFBEFFBEBCCCBGBHJBDCBt-gCTB",!1)),Sogdian:()=>new m(E("w5jCpB",!0)),Sora_Sompeng:()=>new m(E("wmkCYIJ",!0)),Soyombo:()=>new m(E("wymCyC",!0)),Sundanese:()=>new m(E("g8G-BhIH",!0)),Sunuwar:()=>new m(E("g+mChBPJ",!0)),Syloti_Nagri:()=>new m(E("ggqBsB",!0)),Syriac:()=>new m(E("g4BNC7BDCxIK",!0)),Tagalog:()=>new m(E("g4FVKA",!0)),Tagbanwa:()=>new m(E("g7FMCCCB",!0)),Tai_Le:()=>new m(E("wqGdDE",!0)),Tai_Tham:()=>new m(E("gxG+BCcDKHJHN",!0)),Tai_Viet:()=>new m(E("g0qBiCZE",!0)),Tai_Yo:()=>new m(E("g25DeCVJB",!0)),Takri:()=>new m(E("g0lC5BHJ",!0)),Tamil:()=>new m(E("i8CBBCFBECBCDBEBBCCCBEEBEEBBBELBFEBECBCDBDHHPUBm+kCxBBOAB",!1)),Tangsa:()=>new m(E("wz6CuCCJ",!0)),Tangut:()=>new m(E("g-7CgBgBB+3GBhQeBiDyDB",!1)),Telugu:()=>new m(E("ggDMCCCWCPDICCCDIBCCCBDDDJII",!0)),Thaana:()=>new m(E("g8BxB",!0)),Thai:()=>new m(E("hwD5BGb",!0)),Tibetan:()=>new m(E("g4DnCCjBFmBCjBCOCGFB",!0)),Tifinagh:()=>new m(E("wpL3BIBPA",!0)),Tirhuta:()=>new m(E("gklCnCJJ",!0)),Todhri:()=>new m(E("guhCzB",!0)),Tolong_Siki:()=>new m(E("wtnCrBFJ",!0)),Toto:()=>new m(E("w04De",!0)),Tulu_Tigalari:()=>new m(E("g8kCJBCDDClBBCJBCDDCDBCJBCBBJBB",!1)),Ugaritic:()=>new m(E("g8gCdCA",!0)),Unknown:()=>new m(E("4bBBHDBICCVuMuMnBBBzBBBE4B4BBGBcDBHKBvI9B9BBmDmDBMB8BBByBBBQddBCCMEBjBEBuHJJBDDBXXICCBBBFBBKBBDBBFHBCDBDGGBaaBEEHDBDBBXIIDGDBCCGDBDBBECBCGBFCCBFBSJBEKKEXXIDDGBBLIEBCCBNBFBBNGBIEEJBBDBBXIIDGGBKKBDDBEEBFBEDBDGGBTTBIBDHHBBBEFFBBBDCCDCBDCBECBNDBGCBEFFBCCBEBCNBWEBOEEYRRBKKEFFBFBDEEDBBFBBLGBXEEYLLGBBKEEFGBDEBEFFBLLELBOEE0BEEHDBRBBbEETCBZKKCBBICBCDBHCCJFBLBBELB7BDBekBBDCCGZZCYYBGGCIILBBFfBpClBlBBCBoBlBlBQOOBjBBnGCCBDBCBB6LFFBIICFFBqBqBFBBiBFFBIICFFBQQ6BFFBkCkCBhBhBBBBbFB3CBBHBB+UCB6CGBXIBZIBVLBOEEDLB-CBBLFBLFBbFB6CGBsBEBnCJBgBNNBCBNDBCCBrBBBGKBtBDBbFBMCB-BBBiCeeBMMBEBLFBPBBvBBBNTBuCnFnFBGB9BCBQCB-BEBsBBBMHBsBEB3QBBHBBnBBBHBBJGCgBBB2BQQPBBHUUBEEKmDmDNBBcOOBBBjBNBiBOBtEDB7UVBMUB14BBB-LEBuBCCBDBCBB5BGBDNBZIBI4BI-DhBBb6C6CBKB3GZBxC3C3CBoDoDBDBsB-C-C3CIBxBuzcuzcBBB4BIB9KTB5FHB+GTB9BCBLFB5BHBnCHBNFB1DKBfCBvCMMBCBiB4B4BBHBPBBLBBoDXBdJBHBBHBBHIBIII9BDB-DBBLFBl9KLBYDByBjoIBvLBBrDlBBILBGEBbGGCGDrUfBrBFB0BUUFDBGoEoEBCC-FCBHBBHBBHBBECBIIIBIBGBBNbbUDDQBBPhBB8DEBEDBuBCB5COOBBBCuBBvBhEBeCByBOBdDBlBIBfEBsBEBfmBmBBCBPpBB-EBBLFBlBDBlBDBpBHB1BKBNQQIDDMQQIDDBBB1BLB4JIBXJBJXBHrBrBKkCBHBBCtBtBDCBCBBYpCpCBGBKvBBUDDBDBiBCBcEBclBB5BDBVBBzBDDBDBJEEeBBEDBLGBKGBhCfBoBDBNIB3BCBeBBcEBbGBFLBIvCBqC2BB0BMB0BGBvBHBLFBnBCBeHBDvGBgBrBrBEBBDPBHHBKgBBvBHBrBVBblBBdTBYIBvCDBlBIBlCJBCBBaGBLFB2BTTBGBoBIBhDVVBJBTwBwBB8BBICCFQQMFB8BEBLFBFJJBDDBXXIDDGLLBDDBEEBCCBEBCEBIBBICBGKBLCCBCCnBLLCBBCFFLDDBGBDcB9CGGBcBpCHBLlFB3BBBnBhBBmCKBLFBOSB7BFBLFBVbBcBBQDBY4FB9BjDB0CLBJBBCBBJDDfDDBNNBHBLlCBJBBvBBBMaBpCHB0CMBqCGBL1CBJ3CBjBNBLFBKuBuBPJBeCBhBBBXPPBnCBIDDtBCBCDDKHBLFBHDDmBDDHGBLFBtBDBL1HBaGBSqBqBBBBe0CBCOBzBMB8clDBwDGGBJBlGryCBkDMB3iBJB88DEBoS41GB7Bl2BB6RGBgBLLBCByCLLBEBfBBHJBnCJBLIIWEBUvNB7BlGB8CEBaBBarBBsCDB6BGBS-BBGKBIIB3mHoBBhBgDB0D8vIBFIIDkJkJBNBCcBEBBCNBFHBtMjoCBsDEBOCBKGBLBBJ76DB+HCB1NFBYOBSOBvBBBYIB1D7BB3HJBoBBBjGUBnC5DBVLBVLB4CIBamEB2CoCoCDBBCBBDBBFNNCIIiCFFBJJIddFGGCCBI1K1KBlJlJB-V-VBNBGQQBuiBBgBFBH0GBISSBIIDGGBDB-BgBBCvDBuBCBPBBLDBD-JBgBQB7BEBCvOBrB1GBsBDBC-FBgBXXBGBD-GBIFFDQQmGBBRoBBtCDBLDBDwYBlCrCB+BhGBFccDCCBCCLFFCCCBEBCDBCECEDDCBBCICDCCBFFIKFCLLSEBEGGSzBBDtIBtBDBlDLBQBBQQQmBJBvF3BBeMBtBDBKGBDNBH5EB6eCBSCBOCB7GFBNDBCOBNDB5BHBLFBpBHBfBBNDBDNBKmBB5KHBPBBOCBMCB6BCCBCBRBBNDBLGB0EoDoDBjgBBh3pBfB-oEBBv0FBBypHOBvThtCB-QhvBBs6EEBrpIm8yVBCdBhD-DBxHvw-FB",!1)),Vai:()=>new m(E("gopBrJ",!0)),Vithkuqi:()=>new m(E("wrhCKCOCGCBCKCOCGCB",!0)),Wancho:()=>new m(E("g24D5BGA",!0)),Warang_Citi:()=>new m(E("glmCyCNA",!0)),Yezidi:()=>new m(E("g0jCpBCCDB",!0)),Yi:()=>new m(E("ggoBskBE2B",!0)),Zanabazar_Square:()=>new m(E("gwmCnC",!0))});static FOLD_CATEGORIES=new Xi({L:()=>new m(E("laA",!0)),LC:()=>new m(E("laA",!0)),Ll:()=>new m(E("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGC3HrBrBCEEJHHCCBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHxC9zC9zCBuBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Lt:()=>new m(E("kOCCBCCBCClBCCtsHHBJHBJHBMQQwBAB",!1)),Lu:()=>new m(E("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpL2B2Bs1CvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1)),M:()=>new m(E("5cgBgBlgHAB",!1)),Mn:()=>new m(E("5cgBgBlgHAB",!1)),Emoji:()=>new m(E("8mJA",!0)),Extended_Pictographic:()=>new m(E("8mJA",!0)),Lowercase:()=>new m(E("hCZBmDWBCGBiBuBCEECDOCDuBCBECEBBCCCBCCBBBDDBCBBCCBEBBCBBCECBCCDCCBCCBBBCCCBEEIBBCBBCBBCOCDQCDBBCCCBBBC4BCIBBCBBDCCBCBCGCiJCCEJJHCCBBBCCCBCCBPBCIBkBJJCUCGDDCBBDyBBxBgBCK2BCBMCD+CCDlBBq6ClBBCGGzW1CB0kCHHBpBBDCBhK0ECKgDCKHBJFBLHBJHBJFBMGCJHBZHBJHBJHBJEBMEBMDBNEBMEBqJEEBHHuBPBUzZzZBYBx5BvBBxBCCBBBDGCBCBCDDJCBCgDCJCCFuqeuqeCqBCUaCoEMCE8BCLECBICFCCDCCEUCBDBCEBCOCBCBCCCBQCZs5Vs5VBYBmmBnBBpEjBB9EKBCOBCGBCBBr3ByBB+EVB75CfBhsVfBhCYBoyehBB",!1)),Math:()=>new m(E("ycGDCHHFMMDDDCHHFAB",!1)),Uppercase:()=>new m(E("hDZB7BqBqBBWBCHBCuBCEECDOCDsBCDECBBBDCCDEEGDDECBDDDCCCDFFDEECDDECCGBBCBBCBBCOCBSCDBBCEECkBCEQCJDDBCCFICBEBCBBCCCBEEBCCBCBCEBDCCBDDIDDCBBEFBGLLBnFnFsBCCEEEBBBvBDBCdBCBBECBCWCBDBCGD1BvBBCgBCK0BCDMCBgDCyBlBBq6CqBBDCB5XFBjkCIBCvHvHERRzD0ECGGGC8CCBHBJFBLHBJHBJFBMGCJHBJNBzBBBNSSBPPBEEpLiBiBBOBFsasaBYBn6BvBBCEEBGCHDDLiDCJCCFNNBkBBCGG0oesBCUaCoEMCE8BCLCCDICFFFCBBDSCMOCFCCDOCb9a9advCBi8UZBumBnBBpEjBB8EKBCOBCGBCBBk4ByBB+DVB75CfBhsVfB8BYBvyehBB",!1))});static FOLD_SCRIPT=new Xi({Common:()=>new m(E("8cgBgB",!1)),Greek:()=>new m(E("1FwUwU",!1)),Inherited:()=>new m(E("5cgBgBlgHAB",!1))})};let lB=null;var j=class Ve{static MAX_RUNE=1114111;static RUNE_ERROR=65533;static isUnsearchable(e){return e===Ve.RUNE_ERROR||e>=Ve.MIN_HIGH_SURROGATE&&e<=Ve.MAX_LOW_SURROGATE}static MAX_ASCII=127;static MAX_LATIN1=255;static MAX_BMP=65535;static MIN_FOLD=65;static MAX_FOLD=125251;static MIN_HIGH_SURROGATE=55296;static MAX_HIGH_SURROGATE=56319;static MIN_LOW_SURROGATE=56320;static MAX_LOW_SURROGATE=57343;static MIN_SUPPLEMENTARY_CODE_POINT=65536;static is32(e,t){let n=0,s=e.length;for(;n<s;){const i=n+Math.floor((s-n)/2),o=e.getLo(i),B=e.getHi(i);if(o<=t&&t<=B){const c=e.getStride(i);return(t-o)%c===0}t<o?s=i:n=i+1}return!1}static is(e,t){if(t<=Ve.MAX_LATIN1){for(let n=0;n<e.length;n++){if(t>e.getHi(n))continue;const s=e.getLo(n);if(t<s)return!1;const i=e.getStride(n);return(t-s)%i===0}return!1}return e.length>0&&t>=e.getLo(0)&&Ve.is32(e,t)}static isPrint(e){return e<=Ve.MAX_LATIN1?e>=32&&e<Ve.MAX_ASCII||e>=161&&e!==173:Ve.is(it.Print,e)}static simpleFold(e){if(it.CASE_ORBIT.has(e))return it.CASE_ORBIT.get(e);if(e<=Ve.MAX_ASCII){const t=x.toLowerCase(e);return t!==e?t:x.toUpperCase(e)}return e}static foldOrbits(){if(lB===null){const e=Array.from(it.CASE_ORBIT.keys());for(let i=0;i<=Ve.MAX_ASCII;i++)it.CASE_ORBIT.has(i)||e.push(i);const t=e.filter(i=>Ve.simpleFold(i)!==i).sort((i,o)=>i-o),n=new Int32Array(t.length+1),s=[];for(let i=0;i<t.length;i++){n[i]=s.length;for(let o=Ve.simpleFold(t[i]);o!==t[i];o=Ve.simpleFold(o))s.push(o)}n[t.length]=s.length,lB={runes:Int32Array.from(t),start:n,partners:Int32Array.from(s)}}return lB}static equalsIgnoreCase(e,t){if(e===t)return!0;if(e<0||t<0)return!1;if(e<=Ve.MAX_ASCII&&t<=Ve.MAX_ASCII)return 65<=e&&e<=90&&(e|=32),65<=t&&t<=90&&(t|=32),e===t;for(let n=Ve.simpleFold(e);n!==e;n=Ve.simpleFold(n))if(n===t)return!0;return!1}},yi=class extends Error{constructor(r){super(r),this.name="RE2JSException"}},Ce=class extends yi{constructor(r,e=null){let t=`error parsing regexp: ${r}`;e&&(t+=`: \`${e}\``),super(t),this.name="RE2JSSyntaxException",this.message=t,this.error=r,this.input=e}getDescription(){return this.error}getPattern(){return this.input}},Zi=class extends yi{constructor(r){super(r),this.name="RE2JSCompileException"}},Bt=class extends yi{constructor(r){super(r),this.name="RE2JSGroupException"}},vw=class extends yi{constructor(r){super(r),this.name="RE2JSFlagsException"}},No=class extends yi{constructor(r){super(r),this.name="RE2JSInternalException"}};const Nc=256,bC=new Uint8Array(Nc);for(let r=0;r<Nc;r++)bC[r]=97<=r&&r<=122||65<=r&&r<=90||48<=r&&r<=57||r===95?1:0;let hB=null,fB=null;var G=class de{static METACHARACTERS="\\.+*?()|[]{}^$";static EMPTY_BEGIN_LINE=1;static EMPTY_END_LINE=2;static EMPTY_BEGIN_TEXT=4;static EMPTY_END_TEXT=8;static EMPTY_WORD_BOUNDARY=16;static EMPTY_NO_WORD_BOUNDARY=32;static EMPTY_ALL=-1;static emptyInts(){return[]}static isString(e){if(typeof e=="string")return!0;if(typeof e!="object"||e===null||Object.prototype.toString.call(e)!=="[object String]")return!1;try{return String.prototype.valueOf.call(e),!0}catch{return!1}}static typeName(e){return e===null||typeof e!="object"&&typeof e!="function"?e===null?"null":typeof e:Object.prototype.toString.call(e).slice(8,-1)}static describe(e){return typeof e=="number"||typeof e=="string"?`${e}`:de.typeName(e)}static checkPattern(e){if(!de.isString(e))throw new TypeError(`The pattern must be a string, not ${de.typeName(e)} (RE2JS.translateRegExp() converts a RegExp)`)}static checkStringInput(e){if(de.checkInput(e),!de.isString(e))throw new TypeError("The input must be a string here, not a byte array (bytes are UTF-8)")}static checkInput(e){if(!de.isString(e)&&!de.isByteArray(e))throw new TypeError(`The input must be a string or a byte array (Uint8Array or number[]), not ${de.typeName(e)}`)}static toBytes(e){if(!Array.isArray(e))return e;de.checkLength(e.length);const t=new Uint8Array(e.length);for(let n=0;n<e.length;n++){const s=e[n];t[n]=typeof s=="number"?s:de.toByte(s,n)}return t}static toByte(e,t){try{return Number(e)}catch{throw new TypeError(`A byte array holds numbers: the element at ${t} is ${de.typeName(e)}`)}}static toText(e){return typeof e=="string"?e:String.prototype.valueOf.call(e)}static MAX_INPUT_LENGTH=2147483647;static checkLength(e){if(e>de.MAX_INPUT_LENGTH)throw new RangeError(`The input is too long: ${e} bytes, and at most ${de.MAX_INPUT_LENGTH} can be searched`)}static checkString(e,t){if(!de.isString(e))throw new TypeError(`${t} must be a string, not ${de.typeName(e)}`)}static checkReplacement(e){if(typeof e!="function"&&!de.isString(e))throw new TypeError(`The replacement must be a string or a function, not ${de.typeName(e)}`)}static checkFlags(e){const t=At.MULTILINE|At.DOTALL|At.CASE_INSENSITIVE|At.DISABLE_UNICODE_GROUPS|At.LONGEST_MATCH|At.LOOKBEHINDS;if(!Number.isInteger(e)||(e&t)!==e)throw new vw("Flags should only be a combination of MULTILINE, DOTALL, CASE_INSENSITIVE, DISABLE_UNICODE_GROUPS, LONGEST_MATCH, LOOKBEHINDS")}static isByteArray(e){return Array.isArray(e)||ArrayBuffer.isView(e)&&Object.prototype.toString.call(e)==="[object Uint8Array]"}static isalnum(e){return x.CODES[0]<=e&&e<=x.CODES[9]||x.CODES.a<=e&&e<=x.CODES.z||x.CODES.A<=e&&e<=x.CODES.Z}static unhex(e){return x.CODES[0]<=e&&e<=x.CODES[9]?e-x.CODES[0]:x.CODES.a<=e&&e<=x.CODES.f?e-x.CODES.a+10:x.CODES.A<=e&&e<=x.CODES.F?e-x.CODES.A+10:-1}static escapeRune(e){let t="";if(j.isPrint(e))de.METACHARACTERS.indexOf(String.fromCodePoint(e))>=0&&(t+="\\"),t+=String.fromCodePoint(e);else switch(e){case x.CODES['"']:t+='\\"';break;case x.CODES["\\"]:t+="\\\\";break;case x.CODES["	"]:t+="\\t";break;case x.CODES[`
`]:t+="\\n";break;case x.CODES["\r"]:t+="\\r";break;case x.CODES["\b"]:t+="\\b";break;case x.CODES["\f"]:t+="\\f";break;default:{let n=e.toString(16);e<256?(t+="\\x",n.length===1&&(t+="0"),t+=n):t+=`\\x{${n}}`;break}}return t}static stringToRunes(e){const t=String(e),n=[];let s=0;for(;s<t.length;){const i=t.codePointAt(s);n.push(i),s+=i>j.MAX_BMP?2:1}return new Int32Array(n)}static runeToString(e){return String.fromCodePoint(e)}static isWordRune(e){return e<Nc?bC[e]===1:!1}static emptyOpContext(e,t){let n=0;return e<0&&(n|=de.EMPTY_BEGIN_TEXT|de.EMPTY_BEGIN_LINE),e===10&&(n|=de.EMPTY_BEGIN_LINE),t<0&&(n|=de.EMPTY_END_TEXT|de.EMPTY_END_LINE),t===10&&(n|=de.EMPTY_END_LINE),de.isWordRune(e)!==de.isWordRune(t)?n|=de.EMPTY_WORD_BOUNDARY:n|=de.EMPTY_NO_WORD_BOUNDARY,n}static quoteMeta(e){return de.checkString(e,"The text to quote"),de.toText(e).split("").map(t=>de.METACHARACTERS.indexOf(t)>=0?`\\${t}`:t).join("")}static charCount(e){return e>j.MAX_BMP?2:1}static toArray(e){const t=e.length,n=new Array(t);for(let s=0;s<t;s++)n[s]=e[s];return n}static stringToUtf8ByteArray(e){if(globalThis.TextEncoder)return hB||(hB=new TextEncoder),hB.encode(e);{let t=[],n=0;for(let s=0;s<e.length;s++){let i=e.charCodeAt(s);i<128?t[n++]=i:i<2048?(t[n++]=i>>6|192,t[n++]=i&63|128):(i&64512)===j.MIN_HIGH_SURROGATE&&s+1<e.length&&(e.charCodeAt(s+1)&64512)===j.MIN_LOW_SURROGATE?(i=j.MIN_SUPPLEMENTARY_CODE_POINT+((i&1023)<<10)+(e.charCodeAt(++s)&1023),t[n++]=i>>18|240,t[n++]=i>>12&63|128,t[n++]=i>>6&63|128,t[n++]=i&63|128):(t[n++]=i>>12|224,t[n++]=i>>6&63|128,t[n++]=i&63|128)}return t}}static utf8ByteArrayToString(e){if(globalThis.TextDecoder){fB||(fB=new TextDecoder("utf-8"));const t=e instanceof Uint8Array?e:new Uint8Array(e);return fB.decode(t)}else{let t=[],n=0,s=0;for(;n<e.length;){let i=e[n++];if(i<128)t[s++]=String.fromCharCode(i);else if(i>191&&i<224){let o=e[n++];t[s++]=String.fromCharCode((i&31)<<6|o&63)}else if(i>239&&i<365){let o=e[n++],B=e[n++],c=e[n++],u=((i&7)<<18|(o&63)<<12|(B&63)<<6|c&63)-j.MIN_SUPPLEMENTARY_CODE_POINT;t[s++]=String.fromCharCode(j.MIN_HIGH_SURROGATE+(u>>10)),t[s++]=String.fromCharCode(j.MIN_LOW_SURROGATE+(u&1023))}else{let o=e[n++],B=e[n++];t[s++]=String.fromCharCode((i&15)<<12|(o&63)<<6|B&63)}}return t.join("")}}};const RC=(r=[],e=0)=>{const t=Object.create(null);for(let n=0;n<r.length;n++){const s=r[n],i=e+n;t[s]=i,t[i]=s}return Object.freeze(t)};var fr=class GB{static Encoding=RC(["UTF_16","UTF_8"]);getEncoding(){throw Error("not implemented")}asCharSequence(){throw Error("not implemented")}asBytes(){throw Error("not implemented")}asGiven(){throw Error("not implemented")}length(){throw Error("not implemented")}isUTF8Encoding(){return this.getEncoding()===GB.Encoding.UTF_8}isUTF16Encoding(){return this.getEncoding()===GB.Encoding.UTF_16}},Ih=class extends fr{constructor(r=null){super(),this.given=r,this.bytes=G.toBytes(r),this.bytes!==null&&G.checkLength(this.bytes.length)}asGiven(){return this.given}getEncoding(){return fr.Encoding.UTF_8}asCharSequence(){return G.utf8ByteArrayToString(this.bytes)}asBytes(){return this.bytes}length(){return this.bytes.length}},bw=class extends fr{constructor(r=null){super(),this.charSequence=r}asGiven(){return this.charSequence}getEncoding(){return fr.Encoding.UTF_16}asCharSequence(){return this.charSequence}asBytes(){return G.stringToUtf8ByteArray(this.charSequence.toString())}length(){return this.charSequence.length}},rr=class{static utf16(r){return G.checkStringInput(r),new bw(G.toText(r))}static utf8(r){return G.checkInput(r),G.isByteArray(r)?new Ih(r):new Ih(G.stringToUtf8ByteArray(G.toText(r)))}},ot=class{static EOF(){return-8}constructor(){this.start=0,this.end=0,this.contextEnd=0}canCheckPrefix(){return!0}endPos(){return this.end-this.start}indexOfString(){return-1}indexOfAnyString(){return-1}prefixLength(){return 0}},Rw=class br extends ot{static RUNE_ERROR_STEP=j.RUNE_ERROR<<3|1;constructor(e,t=0,n=e.length,s=n){super(),G.checkLength(n),this.bytes=e,this.start=t,this.end=n,this.contextEnd=s}indexOfString(e,t){const n=e.bytes;if(n.length===0)return t;const s=this.indexOf(this.bytes,n,this.start+t);return s!==-1&&s<=this.end-n.length?s-this.start:-1}indexOfAnyString(e,t){const n=e.automaton8(),s=n.searchUTF8(this.bytes,this.start+t,this.end);return s<0?-1:Math.max(t,s-n.maxLength-this.start)}step(e){if(e+=this.start,e>=this.end)return ot.EOF();const t=this.bytes[e]&255;if(t<128)return t<<3|1;let n,s,i=128,o=191;if(t>=194&&t<=223)n=2,s=t&31;else if(t>=224&&t<=239)n=3,s=t&15,t===224?i=160:t===237&&(o=159);else if(t>=240&&t<=244)n=4,s=t&7,t===240?i=144:t===244&&(o=143);else return br.RUNE_ERROR_STEP;if(e+n>this.end)return br.RUNE_ERROR_STEP;const B=this.bytes[e+1]&255;if(B<i||B>o)return br.RUNE_ERROR_STEP;if(s=s<<6|B&63,n>2){const c=this.bytes[e+2]&255;if((c&192)!==128)return br.RUNE_ERROR_STEP;if(s=s<<6|c&63,n>3){const u=this.bytes[e+3]&255;if((u&192)!==128)return br.RUNE_ERROR_STEP;s=s<<6|u&63}}return s<<3|n}index(e,t){t+=this.start;const n=this.indexOf(this.bytes,e.prefixUTF8,t);return n<0?n:n-t}context(e){e+=this.start;let t=-1;if(e>this.start&&e<=this.end){let s=e-1;if(t=this.bytes[s--]&255,t>=128){let i=e-4;for(i<this.start&&(i=this.start);s>=i&&(this.bytes[s]&192)===128;)s--;s<this.start&&(s=this.start);const o=this.step(s-this.start);t=s+(o&7)===e?o>>3:j.RUNE_ERROR}}let n=-1;if(e<this.end)n=this.step(e-this.start)>>3;else if(e<this.contextEnd){const s=this.bytes[e]&255;n=s<128?s:j.RUNE_ERROR}return G.emptyOpContext(t,n)}indexOf(e,t,n=0){let s=t.length;if(s===0)return n<=this.end?n:-1;const i=t[0];let o=this.end-s;const B=typeof e.indexOf=="function";let c=n;for(;c<=o;){if(B){if(c=e.indexOf(i,c),c===-1||c>o)return-1}else{for(;c<=o&&e[c]!==i;)c++;if(c>o)return-1}let u=!0;for(let h=1;h<s;h++)if(e[c+h]!==t[h]){u=!1;break}if(u)return c;c++}return-1}prefixLength(e){return e.prefixUTF8.length}},Sw=class extends ot{constructor(r,e=0,t=r.length,n=t){super(),this.charSequence=r,this.start=e,this.end=t,this.contextEnd=n}indexOfString(r,e){const t=this.charSequence.indexOf(r.str,this.start+e);return t!==-1&&t<=this.end-r.str.length?t-this.start:-1}indexOfAnyString(r,e){const t=r.automaton16(),n=t.searchUTF16(this.charSequence,this.start+e,this.end);return n<0?-1:Math.max(e,n-t.maxLength-this.start)}step(r){if(r+=this.start,r>=this.end)return ot.EOF();const e=this.charSequence.charCodeAt(r);if(e<j.MIN_HIGH_SURROGATE||e>j.MAX_HIGH_SURROGATE||r+1>=this.end)return e<<3|1;const t=this.charSequence.charCodeAt(r+1);return t>=j.MIN_LOW_SURROGATE&&t<=j.MAX_LOW_SURROGATE?(e-j.MIN_HIGH_SURROGATE)*1024+(t-j.MIN_LOW_SURROGATE)+j.MIN_SUPPLEMENTARY_CODE_POINT<<3|2:e<<3|1}index(r,e){e+=this.start;const t=this.charSequence.indexOf(r.prefix,e);return t<0||t>this.end-r.prefix.length?-1:t-e}context(r){r+=this.start;const e=r>this.start&&r<=this.end?this.charSequence.charCodeAt(r-1):-1,t=r<this.contextEnd?this.charSequence.charCodeAt(r):-1;return G.emptyOpContext(e,t)}prefixLength(r){return r.prefix.length}},_e=class{static fromUTF8(r,e=0,t=r.length,n=t){return new Rw(G.toBytes(r),e,t,n)}static fromUTF16(r,e=0,t=void 0,n=void 0){return G.checkStringInput(r),r=G.toText(r),t=t??r.length,new Sw(r,e,t,n??t)}},Th=class SC{static MAX_REPLACER_ARGS=65535;static quoteReplacement(e,t=!1){return G.checkString(e,"The text to quote"),e=G.toText(e),t?e.indexOf("\\")<0&&e.indexOf("$")<0?e:e.split("").map(n=>{const s=n.codePointAt(0);return s===x.CODES["\\"]||s===x.CODES.$?`\\${n}`:n}).join(""):e.indexOf("$")<0?e:e.split("").map(n=>n.codePointAt(0)===x.CODES.$?"$$":n).join("")}constructor(e,t){if(e===null)throw new Error("pattern is null");this.patternInput=e;const n=this.patternInput.re2();this.patternGroupCount=n.numberOfCapturingGroups(),this.groups=[],this.namedGroups=n.namedGroups,this.hasNamedGroups=Object.keys(this.namedGroups).length>0,this.numberOfInstructions=n.numberOfInstructions(),this.lookbehindState=null,this.prefilterState=null,t instanceof fr?this.resetMatcherInput(t):G.isByteArray(t)?this.resetMatcherInput(rr.utf8(t)):this.resetMatcherInput(rr.utf16(t))}pattern(){return this.patternInput}reset(){return this.prefilterState!==null&&this.prefilterState.reset(),this.rewind()}rewind(){return this.matcherInputLength=this.matcherInput.length(),this.appendPos=0,this.hasMatch=!1,this.hasGroups=!1,this.anchorFlag=V.UNANCHORED,this}resetMatcherInput(e){if(e===null)throw new Error("input is null");return e instanceof fr||(G.isByteArray(e)?e=rr.utf8(e):e=rr.utf16(e)),this.matcherInput=e,this.lookbehindState!==null?this.lookbehindState.reset():this.lookbehindState=this.patternInput.re2().createLookbehindState(),this.prefilterState!==null&&this.prefilterState.reset(),this.rewind(),this}start(e=0){if(G.isString(e)){e=G.toText(e);const t=this.namedGroups[e];if(!Number.isFinite(t))throw new Bt(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e]}end(e=0){if(G.isString(e)){e=G.toText(e);const t=this.namedGroups[e];if(!Number.isFinite(t))throw new Bt(`group '${e}' not found`);e=t}return this.loadGroup(e),this.groups[2*e+1]}programSize(){return this.numberOfInstructions}group(e=0){if(G.isString(e)){e=G.toText(e);const s=this.namedGroups[e];if(!Number.isFinite(s))throw new Bt(`group '${e}' not found`);e=s}const t=this.start(e),n=this.end(e);return t<0&&n<0?null:this.substring(t,n)}getNamedGroups(){if(!this.hasMatch)throw new Bt("perhaps no match attempted");const e=Object.create(null);for(const t of Object.keys(this.namedGroups))e[t]=this.group(t);return e}groupCount(){return this.patternGroupCount}loadGroup(e){if(!Number.isInteger(e)||e<0||e>this.patternGroupCount)throw new Bt(`Group index out of bounds: ${G.describe(e)}`);if(!this.hasMatch)throw new Bt("perhaps no match attempted");if(e===0||this.hasGroups)return;const t=this.patternInput.re2().submatches(this.matcherInput,this.groups[0],this.groups[1],this.matcherInputLength,this.anchorFlag,1+this.patternGroupCount,this.lookbehindState);if(t===null)throw new Bt("inconsistency in matching group data");this.groups=t,this.hasGroups=!0}matches(){return this.genMatch(0,V.ANCHOR_BOTH)}lookingAt(){return this.genMatch(0,V.ANCHOR_START)}find(e=null){if(e!==null){if(!Number.isInteger(e)||e<0||e>this.matcherInputLength)throw new Bt(`start index out of bounds: ${G.describe(e)}`);return this.rewind(),this.genMatch(e,0)}if(e=0,this.hasMatch&&(e=this.groups[1],this.groups[0]===this.groups[1])){const t=(this.matcherInput.isUTF16Encoding()?_e.fromUTF16(this.matcherInput.asCharSequence(),0,this.matcherInputLength):_e.fromUTF8(this.matcherInput.asBytes(),0,this.matcherInputLength)).step(e);t<0?e++:e+=t&7}return this.genMatch(e,V.UNANCHORED)}genMatch(e,t){e>0&&this.prefilterState===null&&(this.prefilterState=this.patternInput.re2().createPrefilterState());const n=this.patternInput.re2().matchMachineInput(this.matcherInput,e,this.matcherInputLength,t,1,this.lookbehindState,this.prefilterState);return n[0]?(this.groups=n[1],this.hasMatch=!0,this.hasGroups=this.patternGroupCount===0,this.anchorFlag=t,!0):(this.hasMatch=!1,!1)}substring(e,t){return this.matcherInput.isUTF8Encoding()?G.utf8ByteArrayToString(this.matcherInput.asBytes().slice(e,t)):this.matcherInput.asCharSequence().substring(e,t).toString()}inputLength(){return this.matcherInputLength}appendReplacement(e,t=!1){typeof e!="string"&&(G.checkString(e,"The replacement"),e=G.toText(e));let n="";const s=this.start(),i=this.end();return this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i,n+=t?this.appendReplacementInternalJava(e):this.appendReplacementInternalJs(e),n}appendReplacementInternalJava(e){let t="",n=0;const s=e.length;let i=0;for(;i<s;){const o=e.codePointAt(i);if(o===x.CODES["\\"]){if(n<i&&(t+=e.substring(n,i)),i++,i>=s)throw new Bt("character to be escaped is missing");n=i,i++;continue}if(o===x.CODES.$){if(n<i&&(t+=e.substring(n,i)),i+1>=s)throw new Bt("Illegal group reference: group index is missing");const B=e.codePointAt(i+1);if(x.CODES[0]<=B&&B<=x.CODES[9]){let c=B-x.CODES[0],u=i+2;for(;u<s;u++){const d=e.codePointAt(u);if(d<x.CODES[0]||d>x.CODES[9]||c*10+d-x.CODES[0]>this.patternGroupCount)break;c=c*10+d-x.CODES[0]}if(c>this.patternGroupCount)throw new Bt(`n > number of groups: ${c}`);const h=this.group(c);h!==null&&(t+=h),i=u,n=i}else if(B===x.CODES["{"]){let c=i+2;for(;c<s&&e.codePointAt(c)!==x.CODES["}"];)c++;if(c>=s)throw new Bt("named capture group is missing trailing '}'");const u=e.substring(i+2,c),h=this.group(u);h!==null&&(t+=h),i=c+1,n=i}else throw new Bt("Illegal group reference");continue}i++}return n<s&&(t+=e.substring(n,s)),t}appendReplacementInternalJs(e){const t=B=>B>=48&&B<=57,n=this.patternGroupCount;let s="",i=0,o=!1;for(;i<e.length;){const B=e.indexOf("$",i);if(B<0)break;s+=e.substring(i,B),i=B;const c=e.charCodeAt(i+1);if(c===x.CODES.$)s+="$",i+=2;else if(c===x.CODES["&"])s+=this.group(0),i+=2;else if(c===x.CODES["`"])s+=this.substring(0,this.start(0)),i+=2;else if(c===x.CODES["'"])s+=this.substring(this.end(0),this.matcherInputLength),i+=2;else if(t(c)){let u=1,h=c-48;const d=e.charCodeAt(i+2);if(t(d)&&h*10+d-48<=n&&(u=2,h=h*10+d-48),h>=1&&h<=n){const g=this.group(h);g!==null&&(s+=g)}else s+=e.substring(i,i+1+u);i+=1+u}else if(c===x.CODES["<"]&&this.hasNamedGroups){const u=o?-1:e.indexOf(">",i+2);if(u<0)o=!0,s+="$<",i+=2;else{const h=e.substring(i+2,u);if(Object.hasOwn(this.namedGroups,h)){const d=this.group(h);d!==null&&(s+=d)}i=u+1}}else s+="$",i+=1}return s+e.substring(i)}appendTail(){return this.substring(this.appendPos,this.matcherInputLength)}replaceAll(e,t=!1){return this.replace(e,!0,t)}replaceFirst(e,t=!1){return this.replace(e,!1,t)}replace(e,t=!0,n=!1){G.checkReplacement(e);let s="";this.reset();const i=typeof e=="function",o=i?"":G.toText(e);let B=null;if(i){if(this.groupCount()>=SC.MAX_REPLACER_ARGS)throw new Bt("Too many capture groups to safely invoke replacer function");B=this.matcherInput.isUTF8Encoding()?this.matcherInput.asGiven():this.matcherInput.asCharSequence()}for(;this.find()&&(s+=i?this.appendReplacementFunc(e,B):this.appendReplacement(o,n),!!t););return s+=this.appendTail(),s}appendReplacementFunc(e,t){let n="";const s=this.start(),i=this.end();this.appendPos<s&&(n+=this.substring(this.appendPos,s)),this.appendPos=i;const o=this.matchArray();return o.push(s,t),this.hasNamedGroups&&o.push(this.namedGroupsObject()),n+=String(e(...o)),n}matchArray(){const e=[this.group(0)];for(let t=1;t<=this.patternGroupCount;t++){const n=this.group(t);e.push(n===null?void 0:n)}return e}namedGroupsObject(){if(!this.hasNamedGroups)return;const e=this.getNamedGroups();for(const t in e)e[t]===null&&(e[t]=void 0);return e}},P=class Me{static ALT=1;static ALT_MATCH=2;static CAPTURE=3;static EMPTY_WIDTH=4;static FAIL=5;static MATCH=6;static NOP=7;static RUNE=8;static RUNE1=9;static RUNE_ANY=10;static RUNE_ANY_NOT_NL=11;static LB_WRITE=12;static LB_CHECK=13;static isRuneOp(e){return Me.RUNE<=e&&e<=Me.RUNE_ANY_NOT_NL}static escapeRunes(e){let t='"';for(let n of e)t+=G.escapeRune(n);return t+='"',t}constructor(e){this.op=e,this.out=0,this.arg=0,this.runes=new Int32Array(0),this.next=null}matchRune(e){if(this.runes.length===1){const o=this.runes[0];return(this.arg&V.FOLD_CASE)!==0?j.equalsIgnoreCase(o,e):e===o}const t=this.runes.length;if(t===0)return!1;if(t===2||t===4||t===6||t===8){for(let o=0;o<t;o+=2){if(e<this.runes[o])return!1;if(e<=this.runes[o+1])return!0}return!1}let n=0,s=t>>1;for(;s>1;){const o=s>>1;n+=this.runes[n+o<<1]<=e?o:0,s-=o}n+=this.runes[n<<1]<=e?1:0;const i=n-1;return i>=0&&e<=this.runes[i<<1|1]}matchRunePos(e){if(this.runes.length===1){const o=this.runes[0];return(this.arg&V.FOLD_CASE)!==0?j.equalsIgnoreCase(o,e)?0:-1:e===o?0:-1}const t=this.runes.length;if(t===0)return-1;if(t===2||t===4||t===6||t===8){for(let o=0;o<t;o+=2){if(e<this.runes[o])return-1;if(e<=this.runes[o+1])return Math.floor(o/2)}return-1}let n=0,s=t>>1;for(;s>1;){const o=s>>1;n+=this.runes[n+o<<1]<=e?o:0,s-=o}n+=this.runes[n<<1]<=e?1:0;const i=n-1;return i>=0&&e<=this.runes[i<<1|1]?i:-1}toString(){switch(this.op){case Me.ALT:return`alt -> ${this.out}, ${this.arg}`;case Me.ALT_MATCH:return`altmatch -> ${this.out}, ${this.arg}`;case Me.CAPTURE:return`cap ${this.arg} -> ${this.out}`;case Me.EMPTY_WIDTH:return`empty ${this.arg} -> ${this.out}`;case Me.MATCH:return`match${this.arg!==0?` ${this.arg}`:""}`;case Me.FAIL:return"fail";case Me.NOP:return`nop -> ${this.out}`;case Me.LB_WRITE:return`lbwrite ${this.arg} -> ${this.out}`;case Me.LB_CHECK:return`lbcheck ${this.arg} -> ${this.out}`;case Me.RUNE:return this.runes===null?"rune <null>":["rune ",Me.escapeRunes(this.runes),(this.arg&V.FOLD_CASE)!==0?"/i":""," -> ",this.out].join("");case Me.RUNE1:return`rune1 ${Me.escapeRunes(this.runes)} -> ${this.out}`;case Me.RUNE_ANY:return`any -> ${this.out}`;case Me.RUNE_ANY_NOT_NL:return`anynotnl -> ${this.out}`;default:throw new Error("unhandled case in Inst.toString")}}},Ah=class PC{constructor(e){this.sparse=new Int32Array(e),this.densePcs=new Int32Array(e),this.denseCaps=null,this.threadOf=new Int32Array(e),this.threads=0,this.size=0,this.ncap=0,this.mainThreads=0}static INITIAL_THREADS=32;init(e){this.ncap=e;const t=Math.min(this.densePcs.length,PC.INITIAL_THREADS)*e;(!this.denseCaps||this.denseCaps.length<t)&&(this.denseCaps=new Int32Array(t))}growCaps(e){const t=this.densePcs.length*this.ncap,n=new Int32Array(Math.min(t,Math.max(e,2*this.denseCaps.length)));n.set(this.denseCaps),this.denseCaps=n}contains(e){const t=this.sparse[e];return t<this.size&&this.densePcs[t]===e}isEmpty(){return this.size===0}add(e){const t=this.size++;return this.sparse[e]=t,this.densePcs[t]=e,t}clear(){this.size=0,this.threads=0,this.mainThreads=0}toString(){let e="{";for(let t=0;t<this.size;t++)t!==0&&(e+=", "),e+=this.densePcs[t];return e+="}",e}},Pw=class{constructor(r){this.pos=-1,this.pcs=new Int32Array(r.numInst()),this.size=0,this.lbTable=new Int32Array(r.numLb+1)}reset(){this.pos=-1,this.size=0}},Nw=class UB{static MAX_LOOP_COPY=32;static fromRE2(e){const t=new UB;return t.prog=e.prog,t.re2=e,t.q0=new Ah(t.prog.numInst()),t.q1=new Ah(t.prog.numInst()),t.addStack=new Int32Array(2*(t.prog.numInst()+1)),t.matched=!1,t.matchcap=new Int32Array(t.prog.numCap<2?2:t.prog.numCap),t.ncap=0,t}constructor(){this.prog=null,this.re2=null,this.q0=null,this.q1=null,this.addStack=null,this.matched=!1,this.matchcap=null,this.ncap=0,this.lbTable=null}init(e){this.ncap=e,e>this.matchcap.length?this.matchcap=new Int32Array(e).fill(-1):this.matchcap.fill(-1),this.q0.init(e),this.q1.init(e),this.prog.numLb>0&&((!this.lbTable||this.lbTable.length<this.prog.numLb+1)&&(this.lbTable=new Int32Array(this.prog.numLb+1)),this.lbTable.fill(-1))}submatches(){return this.ncap===0?G.emptyInts():G.toArray(this.matchcap.subarray(0,this.ncap))}match(e,t,n,s=null){const i=this.re2.cond;if(i===G.EMPTY_ALL||(n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return!1;this.matched=!1,this.matchcap.fill(-1);const o=this.prog.numLb>0,B=t;let c=t,u=!1;o&&(s!==null&&s.pos>=0&&s.pos<=t?(c=s.pos,u=!0):c=0);let h=o&&s!==null,d=this.q0,g=this.q1,D=e.step(c),p=D>>3,N=D&7,L=-1,H=0;D!==ot.EOF()&&(D=e.step(c+N),L=D>>3,H=D&7);let W=e.context(c);for(o&&(u?this.restoreLookbehinds(s,d,W):this.spawnLookbehinds(d,c,W));;){if(d.mainThreads===0){if((i&G.EMPTY_BEGIN_TEXT)!==0&&c!==0||n!==V.UNANCHORED&&c>B||this.matched)break;if(this.prog.numLb===0&&d.isEmpty()&&this.re2.prefix.length!==0&&L!==this.re2.prefixRune&&e.canCheckPrefix()){const Te=e.index(this.re2,c);if(Te<0)break;c+=Te,D=e.step(c),p=D>>3,N=D&7,D=e.step(c+N),L=D>>3,H=D&7,W=e.context(c)}}c>=B&&(h&&(this.saveLookbehinds(s,d,c),h=!1),!this.matched&&(c===B||n===V.UNANCHORED)&&(this.ncap>0&&(this.matchcap[0]=c),this.add(d,this.prog.start,c,this.matchcap,0,W)));const $=c+N;if(W=e.context($),this.step(d,g,c,$,p,W,n,c===e.endPos()),N===0||this.ncap===0&&this.matched)break;c+=N,p=L,N=H,p!==-1&&(D=e.step(c+N),L=D>>3,H=D&7);const ie=d;d=g,g=ie}return d.clear(),g.clear(),this.matched}matchSet(e,t,n){const s=this.re2.cond;if(s===G.EMPTY_ALL)return[];if((n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return[];let i=this.prog.numLb>0?0:t,o=t,B=this.q0,c=this.q1,u=e.step(i),h=u>>3,d=u&7,g=-1,D=0;u!==ot.EOF()&&(u=e.step(i+d),g=u>>3,D=u&7);let p=i===0?G.emptyOpContext(-1,h):e.context(i);const N=new Set;for(this.prog.numLb>0&&this.spawnLookbehinds(B,i,p);!(B.mainThreads===0&&((s&G.EMPTY_BEGIN_TEXT)!==0&&i!==0||(n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&i!==0));){(i===0||n===V.UNANCHORED)&&i>=o&&this.add(B,this.prog.start,i,this.matchcap,0,p);const L=i+d;p=e.context(L);for(let W=0;W<B.size;W++){const $=B.densePcs[W],ie=this.prog.inst[$];if(ie.op!==P.MATCH&&!P.isRuneOp(ie.op))continue;const Te=B.threadOf[W]*this.ncap;let pe=!1;switch(ie.op){case P.MATCH:if(n===V.ANCHOR_BOTH&&i!==e.endPos())break;N.add(ie.arg);break;case P.RUNE:pe=ie.matchRune(h);break;case P.RUNE1:pe=h===ie.runes[0];break;case P.RUNE_ANY:pe=!0;break;case P.RUNE_ANY_NOT_NL:pe=h!==10;break;default:continue}pe&&this.add(c,ie.out,L,B.denseCaps,Te,p)}if(B.clear(),d===0)break;i+=d,h=g,d=D,h!==-1&&(u=e.step(i+d),g=u>>3,D=u&7);const H=B;B=c,c=H}return c.clear(),Array.from(N).sort((L,H)=>L-H)}step(e,t,n,s,i,o,B,c){const u=this.re2.longest;for(let h=0;h<e.size;h++){const d=e.densePcs[h],g=this.prog.inst[d];if(g.op!==P.MATCH&&!P.isRuneOp(g.op))continue;const D=e.threadOf[h]*this.ncap;if(u&&this.matched&&this.ncap>0&&this.matchcap[0]<e.denseCaps[D])continue;let p=!1;switch(g.op){case P.MATCH:if(B===V.ANCHOR_BOTH&&!c)break;this.ncap>0&&(!u||!this.matched||this.matchcap[1]<n)&&(e.denseCaps[D+1]=n,this.copyCaps(this.matchcap,0,e.denseCaps,D)),u||(e.size=0),this.matched=!0;break;case P.RUNE:p=g.matchRune(i);break;case P.RUNE1:p=i===g.runes[0];break;case P.RUNE_ANY:p=!0;break;case P.RUNE_ANY_NOT_NL:p=i!==10;break;default:continue}p&&this.add(t,g.out,s,e.denseCaps,D,o)}e.clear()}spawnLookbehinds(e,t,n){for(let s=0;s<this.prog.lbStarts.length;s++)this.add(e,this.prog.lbStarts[s],t,this.matchcap,0,n)}restoreLookbehinds(e,t,n){this.lbTable.set(e.lbTable);for(let s=0;s<e.size;s++)this.add(t,e.pcs[s],e.pos,this.matchcap,0,n)}saveLookbehinds(e,t,n){let s=0;for(let i=0;i<t.size;i++){const o=t.densePcs[i];this.prog.lbInst[o]===1&&P.isRuneOp(this.prog.inst[o].op)&&(e.pcs[s++]=o)}e.size=s,e.pos=n,e.lbTable.set(this.lbTable)}copyCaps(e,t,n,s){const i=this.ncap;if(i>UB.MAX_LOOP_COPY){e.set(n.subarray(s,s+i),t);return}for(let o=0;o<i;o++)e[t+o]=n[s+o]}add(e,t,n,s,i,o){const B=this.addStack;let c=0;for(;;){for(;t!==0&&!e.contains(t);){const h=e.add(t),d=this.prog.inst[t];switch(d.op){case P.FAIL:t=0;break;case P.ALT:case P.ALT_MATCH:B[c++]=d.arg,B[c++]=0,t=d.out;break;case P.EMPTY_WIDTH:t=(d.arg&~o)===0?d.out:0;break;case P.NOP:t=d.out;break;case P.CAPTURE:d.arg<this.ncap&&(B[c++]=-d.arg-1,B[c++]=s[i+d.arg],s[i+d.arg]=n),t=d.out;break;case P.LB_WRITE:this.lbTable[Math.abs(d.arg)]=n,t=d.out;break;case P.LB_CHECK:d.arg>0?t=this.lbTable[d.arg]===n?d.out:0:t=this.lbTable[-d.arg]!==n?d.out:0;break;case P.MATCH:case P.RUNE:case P.RUNE1:case P.RUNE_ANY:case P.RUNE_ANY_NOT_NL:if(this.prog.lbInst[t]===0&&e.mainThreads++,this.ncap>0){const g=e.threads*this.ncap;e.threadOf[h]=e.threads++,g+this.ncap>e.denseCaps.length&&e.growCaps(g+this.ncap),this.copyCaps(e.denseCaps,g,s,i)}t=0;break;default:throw new No("unhandled")}}if(c===0)return;c-=2;const u=B[c];u<0?(s[i-u-1]=B[c+1],t=0):t=u}}};const Ow=(r,e,t)=>{let n=-2128831035;for(let s=0;s<r.length;s++)n^=r[s],n=Math.imul(n,16777619);n^=e,n=Math.imul(n,16777619);for(let s=0;s<t.length;s++)n^=t[s],n=Math.imul(n,16777619);return n},vh=(r,e)=>{if(r.length!==e.length)return!1;for(let t=0;t<r.length;t++)if(r[t]!==e[t])return!1;return!0},bh=(r,e,t,n)=>r.flag===t&&vh(r.nfaStates,e)&&vh(r.matchIDs,n),dB=[],Ts=-1;var eo=class{constructor(r,e,t){this.nfaStates=r,this.flag=e,this.isMatch=(e&NC.FLAG_MATCH)!==0,this.matchIDs=t,this.next=null,this.nextAnchored=null}},NC=class Ge{static FLAG_EMPTY_MASK=255;static FLAG_MATCH=256;static FLAG_LAST_WORD=512;static FLAG_NEED_SHIFT=16;static STATE_OVERHEAD=150;static ARRAY_OVERHEAD=40;static ELEMENT_SIZE=8;static TABLE_OVERHEAD=48;static PROGRESS_PER_STATE=10;constructor(e,t=8388608){this.prog=e,this.maxMem=t,this.stateCache=new Map,this.stateCount=0,this.startStates=new Map,this.failed=!1;for(let n=0;n<e.numInst();n++){const s=e.getInst(n).op;if(s===P.LB_WRITE||s===P.LB_CHECK){this.failed=!0;break}}this.computeRuneClasses(),this.stateBudget=t,this.memBudget=t}computeRuneClasses(){const e=new Set,t=(s,i)=>{e.add(s),e.add(i+1)};for(let s=0;s<this.prog.numInst();s++){const i=this.prog.getInst(s);switch(i.op){case P.RUNE:case P.RUNE1:if(i.runes.length===1){if(t(i.runes[0],i.runes[0]),(i.arg&V.FOLD_CASE)!==0)for(let o=j.simpleFold(i.runes[0]);o!==i.runes[0];o=j.simpleFold(o))t(o,o)}else for(let o=0;o<i.runes.length;o+=2)t(i.runes[o],i.runes[o+1]);break;case P.RUNE_ANY_NOT_NL:t(10,10);break;case P.EMPTY_WIDTH:(i.arg&(G.EMPTY_BEGIN_LINE|G.EMPTY_END_LINE))!==0&&t(10,10),(i.arg&(G.EMPTY_WORD_BOUNDARY|G.EMPTY_NO_WORD_BOUNDARY))!==0&&(t(48,57),t(65,90),t(95,95),t(97,122))}}e.delete(0),this.classBounds=Int32Array.from(e).sort(),this.numClasses=this.classBounds.length+1;const n=new Int32Array(j.MAX_LATIN1+1);for(let s=0;s<=j.MAX_LATIN1;s++)n[s]=this.searchClass(s);this.latin1Class=n}runeClass(e){return e<=j.MAX_LATIN1?this.latin1Class[e]:this.searchClass(e)}searchClass(e){const t=this.classBounds;let n=0,s=t.length;for(;n<s;){const i=n+s>>1;t[i]<=e?n=i+1:s=i}return n}closure(e,t){const n=new Set,s=Array.from(e);let i=0;for(;s.length>0;){const o=s.pop();if(o===0||n.has(o))continue;n.add(o);const B=this.prog.getInst(o);switch(B.op){case P.ALT:case P.ALT_MATCH:s.push(B.out),s.push(B.arg);break;case P.NOP:case P.CAPTURE:s.push(B.out);break;case P.EMPTY_WIDTH:i|=B.arg,(B.arg&~t)===0&&s.push(B.out)}}return{pcs:Array.from(n).sort((o,B)=>o-B),needflags:i}}getState(e,t,n){const s=Ow(e,t,n),i=this.stateCache.get(s);if(i instanceof eo){if(bh(i,e,t,n))return i}else if(i!==void 0){for(let c=0;c<i.length;c++)if(bh(i[c],e,t,n))return i[c]}const o=Ge.stateCost(e,n);if(this.memBudget<o)return null;this.memBudget-=o;const B=new eo(e,t,n);return i===void 0?this.stateCache.set(s,B):i instanceof eo?this.stateCache.set(s,[i,B]):i.push(B),this.stateCount++,B}static stateCost(e,t){const n=t.length===0?0:Ge.ARRAY_OVERHEAD+Ge.ELEMENT_SIZE*t.length;return Ge.STATE_OVERHEAD+Ge.ELEMENT_SIZE*e.length+n}*cachedStates(){for(const e of this.stateCache.values())e instanceof eo?yield e:yield*e}makeState(e,t,n){const s=this.closure(e,t&Ge.FLAG_EMPTY_MASK);let i=t;return s.needflags===0&&(i&=Ge.FLAG_MATCH),i|=s.needflags<<Ge.FLAG_NEED_SHIFT,this.getState(s.pcs,i,n)}allocTable(e,t){const n=this.numClasses+1,s=Ge.TABLE_OVERHEAD+Ge.ELEMENT_SIZE*n;if(this.memBudget<s)return null;this.memBudget-=s;const i=new Array(n).fill(null);return t===V.UNANCHORED?e.next=i:e.nextAnchored=i,i}clearCache(){this.stateCache.clear(),this.stateCount=0,this.startStates.clear(),this.memBudget=this.stateBudget}resetCache(e){return this.clearCache(),this.getState(e.nfaStates,e.flag,e.matchIDs)}step(e,t,n,s){let i=s===V.UNANCHORED?e.next:e.nextAnchored;if(i!==null){const W=i[t];if(W!==null)return W}else if(i=this.allocTable(e,s),i===null)return null;const o=e.flag>>>Ge.FLAG_NEED_SHIFT,B=e.flag&Ge.FLAG_EMPTY_MASK;let c=B,u=0;n===10&&(c|=G.EMPTY_END_LINE,u|=G.EMPTY_BEGIN_LINE),n===Ts&&(c|=G.EMPTY_END_LINE|G.EMPTY_END_TEXT);const h=(e.flag&Ge.FLAG_LAST_WORD)!==0,d=n!==Ts&&G.isWordRune(n);c|=d===h?G.EMPTY_NO_WORD_BOUNDARY:G.EMPTY_WORD_BOUNDARY;let g=e.nfaStates;(c&~B&o)!==0&&(g=this.closure(g,c).pcs);const D=[];let p=!1,N=dB;for(let W=0;W<g.length;W++){const $=this.prog.getInst(g[W]);$.op===P.MATCH?(p||(p=!0,N=[]),N.push($.arg)):n!==Ts&&P.isRuneOp($.op)&&$.matchRune(n)&&D.push($.out)}N.length>1&&N.sort((W,$)=>W-$),s===V.UNANCHORED&&n!==Ts&&D.push(this.prog.start);let L=u;p&&(L|=Ge.FLAG_MATCH),d&&(L|=Ge.FLAG_LAST_WORD);const H=this.makeState(D,L,N);return H===null?null:(i[t]=H,H)}start(e,t){const n=e.context(t);let s;if((n&G.EMPTY_BEGIN_TEXT)!==0)s=G.EMPTY_BEGIN_TEXT|G.EMPTY_BEGIN_LINE;else if((n&G.EMPTY_BEGIN_LINE)!==0)s=G.EMPTY_BEGIN_LINE;else{const o=e.step(t),B=o>=0&&G.isWordRune(o>>3);s=(n&G.EMPTY_WORD_BOUNDARY)!==0!==B?Ge.FLAG_LAST_WORD:0}let i=this.startStates.get(s);if(i===void 0){if(i=this.makeState([this.prog.start],s,dB),i===null&&(this.clearCache(),i=this.makeState([this.prog.start],s,dB),i===null))return null;this.startStates.set(s,i)}return i}stepOrReset(e,t,n,s,i,o){let B=this.step(e,t,n,s);if(B!==null)return B;if(o.resetPos>=0&&i-o.resetPos<Ge.PROGRESS_PER_STATE*this.stateCount)return null;o.resetPos=i;const c=this.resetCache(e);return c===null?null:(B=this.step(c,t,n,s),B)}run(e,t,n,s,i){const o=e.endPos(),B=this.latin1Class,c=n===V.UNANCHORED,u={resetPos:-1};let h=t;for(;h<o;){const d=e.step(h),g=d>>3,D=d&7;if(D===0)break;const p=g<=j.MAX_LATIN1?B[g]:this.runeClass(g);let N=c&&s.next!==null?s.next[p]:null;if(N===null&&(N=this.stepOrReset(s,p,g,n,h,u),N===null))return null;if(s=N,s.isMatch&&i(s,!1))return!0;if(!c&&s.nfaStates.length===0)return!1;h+=D}return s=this.stepOrReset(s,this.numClasses,Ts,n,h,u),s===null?null:s.isMatch&&i(s,!0)}match(e,t,n){if(this.failed)return null;if((n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return!1;const s=this.start(e,t);return s===null?null:this.run(e,t,n,s,(i,o)=>n!==V.ANCHOR_BOTH||o)}matchSet(e,t,n){if(this.failed)return null;if((n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return[];const s=this.start(e,t);if(s===null)return null;const i=new Set,o=(B,c)=>{if(n!==V.ANCHOR_BOTH||c)for(let u=0;u<B.matchIDs.length;u++)i.add(B.matchIDs[u]);return!1};return this.run(e,t,n,s,o)===null?null:Array.from(i).sort((B,c)=>B-c)}};const Fw=32,Lw=500,CB=256,xw=262144;var kw=class{constructor(){this.end=0,this.cap=new Int32Array(0),this.matchcap=new Int32Array(0),this.ncap=0,this.jobPc=new Int32Array(CB),this.jobArg=new Uint8Array(CB),this.jobPos=new Int32Array(CB),this.jobLen=0,this.visited=new Uint32Array(0)}reset(r,e,t){this.end=e,this.jobLen=0,this.ncap=t;const n=r.numInst()*(e+1)+Fw-1>>>5;this.visited.length<n?this.visited=new Uint32Array(n):this.visited.fill(0,0,n),this.cap.length<t?this.cap=new Int32Array(t).fill(-1):this.cap.fill(-1,0,t),this.matchcap.length<t?this.matchcap=new Int32Array(t).fill(-1):this.matchcap.fill(-1,0,t)}shouldVisit(r,e){const t=r*(this.end+1)+e,n=t>>>5,s=1<<(t&31);return(this.visited[n]&s)!==0?!1:(this.visited[n]|=s,!0)}push(r,e,t,n){if(r.prog.getInst(e).op!==P.FAIL&&(n||this.shouldVisit(e,t))){if(this.jobLen>=this.jobPc.length){const s=this.jobPc.length*2,i=new Int32Array(s);i.set(this.jobPc),this.jobPc=i;const o=new Uint8Array(s);o.set(this.jobArg),this.jobArg=o;const B=new Int32Array(s);B.set(this.jobPos),this.jobPos=B}this.jobPc[this.jobLen]=e,this.jobArg[this.jobLen]=n?1:0,this.jobPos[this.jobLen]=t,this.jobLen++}}tryBacktrack(r,e,t,n,s){const i=r.longest;for(this.push(r,t,n,!1);this.jobLen>0;){this.jobLen--;let o=this.jobPc[this.jobLen],B=this.jobArg[this.jobLen]===1,c=this.jobPos[this.jobLen],u=!0;for(;!(!u&&!this.shouldVisit(o,c));){u=!1;const h=r.prog.getInst(o);switch(h.op){case P.FAIL:break;case P.ALT:if(B){B=!1,o=h.arg;continue}else{this.push(r,o,c,!0),o=h.out;continue}case P.ALT_MATCH:{const d=r.prog.getInst(h.out);if(P.isRuneOp(d.op)){this.push(r,h.arg,c,!1),o=h.arg,c=this.end;continue}this.push(r,h.out,this.end,!1),o=h.out;continue}case P.RUNE:{const d=e.step(c);if(d===ot.EOF()||!h.matchRune(d>>3))break;c+=d&7,o=h.out;continue}case P.RUNE1:{const d=e.step(c);if(d===ot.EOF()||d>>3!==h.runes[0])break;c+=d&7,o=h.out;continue}case P.RUNE_ANY_NOT_NL:{const d=e.step(c);if(d===ot.EOF()||d>>3===10)break;c+=d&7,o=h.out;continue}case P.RUNE_ANY:{const d=e.step(c);if(d===ot.EOF())break;c+=d&7,o=h.out;continue}case P.CAPTURE:if(B){this.cap[h.arg]=c;break}else{h.arg<this.ncap&&(this.push(r,o,this.cap[h.arg],!0),this.cap[h.arg]=c),o=h.out;continue}case P.EMPTY_WIDTH:{const d=e.context(c);if((h.arg&~d)!==0)break;o=h.out;continue}case P.NOP:o=h.out;continue;case P.MATCH:{if(s===V.ANCHOR_BOTH&&c!==this.end)break;if(this.ncap===0)return!0;this.ncap>1&&(this.cap[1]=c);const d=this.matchcap[1];if((d===-1||i&&c>0&&c>d)&&this.matchcap.set(this.cap),!i||c===this.end)return!0;break}case P.LB_WRITE:case P.LB_CHECK:throw new No("Backtracker cannot evaluate Lookbehind instructions");default:throw new No("bad inst")}break}}return i&&this.matchcap.length>1&&this.matchcap[1]>=0}};const to=[];var no=class OC{static shouldBacktrack(e){return e.numInst()<=Lw}static maxBitStateLen(e){return OC.shouldBacktrack(e)?Math.floor(xw/e.numInst()):0}static execute(e,t,n,s,i){const o=e.cond;if(o===G.EMPTY_ALL||(s===V.ANCHOR_START||s===V.ANCHOR_BOTH)&&n!==0||(o&G.EMPTY_BEGIN_TEXT)!==0&&n!==0)return null;const B=to.length>0?to.pop():new kw,c=t.endPos();B.reset(e.prog,c,i);let u=!1;if((o&G.EMPTY_BEGIN_TEXT)!==0||s!==V.UNANCHORED)B.ncap>0&&(B.cap[0]=n),B.tryBacktrack(e,t,e.prog.start,n,s)&&(u=!0);else{let d=-1;for(;n<=c&&d!==0;n+=d){if(e.prefix.length>0){const D=t.index(e,n);if(D<0)break;n+=D}if(B.ncap>0&&(B.cap[0]=n),B.tryBacktrack(e,t,e.prog.start,n,s)){u=!0;break}const g=t.step(n);d=g===ot.EOF()?0:g&7}}if(!u)return to.push(B),null;const h=i===0?[]:G.toArray(B.matchcap.subarray(0,i));return to.push(B),h}},Rh=class{constructor(r){this.sparse=new Uint32Array(r),this.dense=new Uint32Array(r),this.size=0,this.nextIndex=0}empty(){return this.nextIndex>=this.size}next(){return this.dense[this.nextIndex++]}clear(){this.size=0,this.nextIndex=0}contains(r){return r<this.sparse.length&&this.sparse[r]<this.size&&this.dense[this.sparse[r]]===r}insert(r){this.contains(r)||this.insertNew(r)}insertNew(r){r>=this.sparse.length||(this.sparse[r]=this.size,this.dense[this.size]=r,this.size++)}};const Vw=(r,e,t,n)=>{const s=r.length,i=e.length;let o=0,B=0;const c=[],u=[];let h=!0,d=-1;const g=D=>{const p=D?r:e,N=D?o:B,L=D?t:n;return d>0&&p[N]<=c[d]?!1:(c.push(p[N],p[N+1]),D?o+=2:B+=2,d+=2,u.push(L),!0)};for(;o<s||B<i;)if(B>=i?h=g(!0):o>=s||e[B]<r[o]?h=g(!1):h=g(!0),!h)return null;return{merged:c,next:u}};var Mw=class{constructor(r){this.start=r.start,this.numCap=r.numCap,this.inst=new Array(r.inst.length);for(let e=0;e<r.inst.length;e++){const t=r.inst[e],n=new P(t.op);n.out=t.out,n.arg=t.arg,n.runes=t.runes?t.runes:new Int32Array(0),n.next=null,this.inst[e]=n}}};const Gw=r=>{const e=new Mw(r);for(let t=0;t<e.inst.length;t++){const n=e.inst[t];if(n.op!==P.ALT&&n.op!==P.ALT_MATCH)continue;let s="out",i="arg",o=e.inst[n[i]];if(o.op!==P.ALT&&o.op!==P.ALT_MATCH&&(s="arg",i="out",o=e.inst[n[i]],o.op!==P.ALT&&o.op!==P.ALT_MATCH))continue;const B=e.inst[n[s]];if(B.op===P.ALT||B.op===P.ALT_MATCH)continue;let c="out",u="arg",h=!1;o.out===t?h=!0:o.arg===t&&(h=!0,c="arg",u="out"),h&&(o[c]=n[s]),n[s]===o[c]&&(n[i]=o[u])}return e},Uw=r=>{const e=new Rh(r.inst.length),t=new Rh(r.inst.length),n=new Array(r.inst.length),s=new Array(r.inst.length).fill(!1);let i=0;const o=u=>(i+=4*(u+(u>>1)+1),i<=HB.MAX_TABLE_BYTES),B=u=>{const h=r.inst[u];switch(h.op){case P.ALT:case P.ALT_MATCH:{let d=s[h.out],g=s[h.arg];if(d&&g)return!1;if(g){const L=h.out;h.out=h.arg,h.arg=L;const H=d;d=g,g=H}d&&(s[u]=!0,h.op=P.ALT_MATCH);const D=n[h.out]||[],p=n[h.arg]||[];if(!o(D.length+p.length))return!1;const N=Vw(D,p,h.out,h.arg);if(!N)return!1;n[u]=new Int32Array(N.merged),h.next=new Uint32Array(N.next);break}case P.CAPTURE:case P.EMPTY_WIDTH:case P.NOP:if(s[u]=s[h.out],!o(n[h.out]?n[h.out].length:0))return!1;n[u]=n[h.out]?new Int32Array(n[h.out]):new Int32Array(0),h.next=new Uint32Array(Math.floor(n[u].length/2)+1).fill(h.out);break;case P.MATCH:case P.FAIL:s[u]=h.op===P.MATCH;break;case P.RUNE:{if(s[u]=!1,h.next&&h.next.length>0)break;if(e.insert(h.out),!h.runes||h.runes.length===0){if(!o(0))return!1;n[u]=new Int32Array(0),h.next=new Uint32Array([h.out]);break}let d=[];if(h.runes.length===1&&(h.arg&V.FOLD_CASE)!==0){const g=h.runes[0];d.push(g,g);for(let D=j.simpleFold(g);D!==g;D=j.simpleFold(D))d.push(D,D);if(d.sort((D,p)=>D-p),!o(d.length))return!1}else{if(!o(h.runes.length))return!1;for(let g=0;g<h.runes.length;g++)d.push(h.runes[g])}n[u]=new Int32Array(d),h.next=new Uint32Array(Math.floor(d.length/2)+1).fill(h.out),h.op=P.RUNE;break}case P.RUNE1:{if(s[u]=!1,h.next&&h.next.length>0)break;e.insert(h.out);let d=[];if((h.arg&V.FOLD_CASE)!==0){const g=h.runes[0];d.push(g,g);for(let D=j.simpleFold(g);D!==g;D=j.simpleFold(D))d.push(D,D);d.sort((D,p)=>D-p)}else d.push(h.runes[0],h.runes[0]);if(!o(d.length))return!1;n[u]=new Int32Array(d),h.next=new Uint32Array(Math.floor(d.length/2)+1).fill(h.out),h.op=P.RUNE;break}case P.RUNE_ANY:if(s[u]=!1,h.next&&h.next.length>0)break;if(e.insert(h.out),!o(2))return!1;n[u]=new Int32Array([0,j.MAX_RUNE]),h.next=new Uint32Array([h.out]);break;case P.RUNE_ANY_NOT_NL:if(s[u]=!1,h.next&&h.next.length>0)break;if(e.insert(h.out),!o(4))return!1;n[u]=new Int32Array([0,9,11,j.MAX_RUNE]),h.next=new Uint32Array(Math.floor(n[u].length/2)+1).fill(h.out)}return!0},c=u=>{const h=[u],d=[0];for(;h.length>0;){const g=h.length-1,D=h[g],p=r.inst[D];if(d[g]===0){if(t.contains(D)){h.pop(),d.pop();continue}t.insert(D)}let N=0;switch(p.op){case P.ALT:case P.ALT_MATCH:N=2;break;case P.CAPTURE:case P.EMPTY_WIDTH:case P.NOP:N=1}if(d[g]<N){h.push(d[g]===0?p.out:p.arg),d[g]++,d.push(0);continue}if(h.pop(),d.pop(),!B(D))return!1}return!0};for(e.clear(),e.insert(r.start);!e.empty();)if(t.clear(),!c(e.next()))return null;for(let u=0;u<r.inst.length;u++)n[u]&&(r.inst[u].runes=n[u]);return r},Hw=(r,e)=>{for(let t=0;t<e.inst.length;t++){const n=e.inst[t];switch(n.op){case P.ALT:case P.ALT_MATCH:case P.RUNE:break;case P.CAPTURE:case P.EMPTY_WIDTH:case P.NOP:case P.MATCH:case P.FAIL:r.inst[t].next=null;break;case P.RUNE1:case P.RUNE_ANY:case P.RUNE_ANY_NOT_NL:r.inst[t].next=null,r.inst[t].op=n.op,r.inst[t].runes=n.runes?n.runes:new Int32Array(0)}}};var HB=class JB{static MAX_INST=1e3;static MAX_TABLE_BYTES=8<<20;static compile(e){if(e.start===0||e.inst.length>=JB.MAX_INST||e.numLb>0)return null;const t=e.inst[e.start];if(t.op!==P.EMPTY_WIDTH||(t.arg&G.EMPTY_BEGIN_TEXT)===0)return null;let n=!1;for(let i=0;i<e.inst.length;i++)if(e.inst[i].op===P.ALT||e.inst[i].op===P.ALT_MATCH){n=!0;break}for(let i=0;i<e.inst.length;i++){const o=e.inst[i],B=e.inst[o.out].op;switch(o.op){case P.ALT:case P.ALT_MATCH:if(B===P.MATCH||e.inst[o.arg].op===P.MATCH)return null;break;case P.EMPTY_WIDTH:if(B===P.MATCH){if((o.arg&G.EMPTY_END_TEXT)===G.EMPTY_END_TEXT)continue;return null}break;default:if(B===P.MATCH&&n)return null}}let s=Gw(e);return s=Uw(s),s!==null&&Hw(s,e),s}static next(e,t){const n=e.matchRunePos(t);return n>=0?e.next[n]:e.op===P.ALT_MATCH?e.out:0}static execute(e,t,n,s,i){const o=e.onepass;if(!o)return null;const B=new Int32Array(i).fill(-1);let c=!1,u=t.step(n),h=u>>3,d=u&7,g=ot.EOF(),D=-1,p=0;u!==ot.EOF()&&(g=t.step(n+d),g!==ot.EOF()&&(D=g>>3,p=g&7));let N=t.context(n),L=o.start,H;for(;;){switch(H=o.inst[L],L=H.out,H.op){case P.MATCH:return s===V.ANCHOR_BOTH&&n!==t.endPos()?null:(c=!0,B.length>0&&(B[0]=0,B[1]=n),i===0?[]:G.toArray(B));case P.RUNE:if(!H.matchRune(h))return null;break;case P.RUNE1:if(h!==H.runes[0])return null;break;case P.RUNE_ANY:break;case P.RUNE_ANY_NOT_NL:if(h===10)return null;break;case P.ALT:case P.ALT_MATCH:L=JB.next(H,h);continue;case P.FAIL:return null;case P.NOP:continue;case P.EMPTY_WIDTH:if((H.arg&~N)!==0)return null;continue;case P.CAPTURE:H.arg<B.length&&(B[H.arg]=n);continue;default:throw new No("bad inst")}if(d===0)break;n+=d,N=D===-1?t.context(n):G.emptyOpContext(h,D),h=D,d=p,h!==-1&&(g=t.step(n+d),g!==ot.EOF()?(D=g>>3,p=g&7):(D=-1,p=0))}return c?i===0?[]:G.toArray(B):null}},I=class Q{static Op=RC(["NO_MATCH","EMPTY_MATCH","LITERAL","CHAR_CLASS","ANY_CHAR_NOT_NL","ANY_CHAR","BEGIN_LINE","END_LINE","BEGIN_TEXT","END_TEXT","WORD_BOUNDARY","NO_WORD_BOUNDARY","CAPTURE","STAR","PLUS","QUEST","REPEAT","CONCAT","ALTERNATE","PLB","NLB","LEFT_PAREN","VERTICAL_BAR"]);static isPseudoOp(e){return e>=Q.Op.LEFT_PAREN}static emptySubs(){return[]}static quoteIfHyphen(e){return e===x.CODES["-"]?"\\":""}static fromRegexp(e){const t=new Q(e.op);return t.flags=e.flags,t.subs=e.subs,t.runes=e.runes,t.cap=e.cap,t.min=e.min,t.max=e.max,t.name=e.name,t.namedGroups=e.namedGroups,t.lb=e.lb,t}constructor(e){this.op=e,this.flags=0,this.subs=Q.emptySubs(),this.runes=new Int32Array(0),this.min=0,this.max=0,this.cap=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}reinit(){this.flags=0,this.subs=Q.emptySubs(),this.runes=new Int32Array(0),this.cap=0,this.min=0,this.max=0,this.name=null,this.namedGroups=Object.create(null),this.lb=0}toString(){return this.appendTo()}appendTo(){let e="";switch(this.op){case Q.Op.NO_MATCH:e+="[^\\x00-\\x{10FFFF}]";break;case Q.Op.EMPTY_MATCH:e+="(?:)";break;case Q.Op.STAR:case Q.Op.PLUS:case Q.Op.QUEST:case Q.Op.REPEAT:{const t=this.subs[0];switch(t.op>Q.Op.CAPTURE||t.op===Q.Op.LITERAL&&t.runes.length>1?e+=`(?:${t.appendTo()})`:e+=t.appendTo(),this.op){case Q.Op.STAR:e+="*";break;case Q.Op.PLUS:e+="+";break;case Q.Op.QUEST:e+="?";break;case Q.Op.REPEAT:e+=`{${this.min}`,this.min!==this.max&&(e+=",",this.max>=0&&(e+=this.max)),e+="}"}(this.flags&V.NON_GREEDY)!==0&&(e+="?");break}case Q.Op.CONCAT:for(let t of this.subs)t.op===Q.Op.ALTERNATE?e+=`(?:${t.appendTo()})`:e+=t.appendTo();break;case Q.Op.ALTERNATE:{let t="";for(let n of this.subs)e+=t,t="|",e+=n.appendTo();break}case Q.Op.LITERAL:(this.flags&V.FOLD_CASE)!==0&&(e+="(?i:");for(let t of this.runes)e+=G.escapeRune(t);(this.flags&V.FOLD_CASE)!==0&&(e+=")");break;case Q.Op.ANY_CHAR_NOT_NL:e+="(?-s:.)";break;case Q.Op.ANY_CHAR:e+="(?s:.)";break;case Q.Op.PLB:e+=`(?<=${this.subs[0].appendTo()})`;break;case Q.Op.NLB:e+=`(?<!${this.subs[0].appendTo()})`;break;case Q.Op.CAPTURE:this.name===null||this.name.length===0?e+="(":e+=`(?P<${this.name}>`,this.subs[0].op!==Q.Op.EMPTY_MATCH&&(e+=this.subs[0].appendTo()),e+=")";break;case Q.Op.BEGIN_TEXT:e+="\\A";break;case Q.Op.END_TEXT:(this.flags&V.WAS_DOLLAR)!==0?e+="(?-m:$)":e+="\\z";break;case Q.Op.BEGIN_LINE:e+="^";break;case Q.Op.END_LINE:e+="$";break;case Q.Op.WORD_BOUNDARY:e+="\\b";break;case Q.Op.NO_WORD_BOUNDARY:e+="\\B";break;case Q.Op.CHAR_CLASS:if(this.runes.length%2!==0){e+="[invalid char class]";break}if(e+="[",this.runes.length===0)e+="^\\x00-\\x{10FFFF}";else if(this.runes[0]===0&&this.runes[this.runes.length-1]===j.MAX_RUNE){e+="^";for(let t=1;t<this.runes.length-1;t+=2){const n=this.runes[t]+1,s=this.runes[t+1]-1;e+=Q.quoteIfHyphen(n),e+=G.escapeRune(n),n!==s&&(e+="-",e+=Q.quoteIfHyphen(s),e+=G.escapeRune(s))}}else for(let t=0;t<this.runes.length;t+=2){const n=this.runes[t],s=this.runes[t+1];e+=Q.quoteIfHyphen(n),e+=G.escapeRune(n),n!==s&&(e+="-",e+=Q.quoteIfHyphen(s),e+=G.escapeRune(s))}e+="]";break;default:e+=this.op}return e}maxCap(){let e=0;const t=[this];for(;t.length>0;){const n=t.pop();if(n.op===Q.Op.CAPTURE&&e<n.cap&&(e=n.cap),n.subs!==null)for(let s=0;s<n.subs.length;s++)t.push(n.subs[s])}return e}equals(e){const t=[this],n=[e],s=[-1];for(;t.length>0;){const i=t.length-1,o=t[i],B=n[i];if(s[i]<0){if(!Q.sameNode(o,B))return!1;s[i]=0}const c=s[i];if(c<Q.comparedSubs(o)){s[i]=c+1,t.push(o.subs[c]),n.push(B.subs[c]),s.push(-1);continue}t.pop(),n.pop(),s.pop()}return!0}static comparedSubs(e){switch(e.op){case Q.Op.ALTERNATE:case Q.Op.CONCAT:return e.subs.length;case Q.Op.STAR:case Q.Op.PLUS:case Q.Op.QUEST:case Q.Op.REPEAT:case Q.Op.CAPTURE:case Q.Op.PLB:case Q.Op.NLB:return 1}return 0}static sameNode(e,t){if(!(t!==null&&t instanceof Q)||e.op!==t.op)return!1;switch(e.op){case Q.Op.END_TEXT:if((e.flags&V.WAS_DOLLAR)!==(t.flags&V.WAS_DOLLAR))return!1;break;case Q.Op.LITERAL:case Q.Op.CHAR_CLASS:if((e.flags&V.FOLD_CASE)!==(t.flags&V.FOLD_CASE))return!1;if(e.runes===null&&t.runes===null)break;if(e.runes===null||t.runes===null||e.runes.length!==t.runes.length)return!1;for(let n=0;n<e.runes.length;n++)if(e.runes[n]!==t.runes[n])return!1;break;case Q.Op.ALTERNATE:case Q.Op.CONCAT:if(e.subs.length!==t.subs.length)return!1;break;case Q.Op.STAR:case Q.Op.PLUS:case Q.Op.QUEST:if((e.flags&V.NON_GREEDY)!==(t.flags&V.NON_GREEDY))return!1;break;case Q.Op.REPEAT:if((e.flags&V.NON_GREEDY)!==(t.flags&V.NON_GREEDY)||e.min!==t.min||e.max!==t.max)return!1;break;case Q.Op.CAPTURE:if(e.cap!==t.cap||(e.name===null?t.name!==null:e.name!==t.name))return!1;break;case Q.Op.PLB:case Q.Op.NLB:if(e.lb!==t.lb)return!1}return!0}},Oc=class{static walk(r,e){const t=[];let n=r,s;for(;;){if(n.subs.length===0)s=e.leaf(n);else{const i=e.enter(n);if(i.result===void 0){t.push({re:n,state:i,i:0}),n=n.subs[0];continue}s=i.result}for(;;){if(t.length===0)return s;const i=t[t.length-1];if(e.child(i.re,i.state,s,i.i),i.i++,i.state.result===void 0&&i.i<i.re.subs.length){n=i.re.subs[i.i];break}t.pop(),s=i.state.result!==void 0?i.state.result:e.leave(i.re,i.state)}}}},Sh=class{constructor(r,e){const t=new Map,n=[0],s=[0],i=[0],o=[0];for(const p of r){let N=0;for(let L=0;L<p.length;L++){const H=N*e+p[L];let W=t.get(H);W===void 0&&(W=n.length,t.set(H,W),n.push(N),s.push(p[L]),i.push(i[N]+1),o.push(0)),N=W}o[N]=1}const B=n.length,c=new Int32Array(B-1);for(let p=1;p<B;p++)c[p-1]=p;c.sort((p,N)=>n[p]-n[N]||s[p]-s[N]);const u=new Int32Array(B+1);for(let p=1;p<B;p++)u[n[p]+1]++;for(let p=0;p<B;p++)u[p+1]+=u[p];const h=new Int32Array(B-1);for(let p=0;p<c.length;p++)h[p]=s[c[p]];this.childStart=u,this.childUnit=h,this.childNode=c;const d=new Int32Array(B);for(let p=0;p<B;p++)d[p]=p;d.sort((p,N)=>i[p]-i[N]);const g=new Int32Array(B),D=Uint8Array.from(o);for(let p=1;p<B;p++){const N=d[p],L=n[N];if(L!==0){let H=g[L],W=this.next(H,s[N]);for(;W<0&&H!==0;)H=g[H],W=this.next(H,s[N]);g[N]=W>=0?W:0}D[N]|=D[g[N]]}this.fail=g,this.match=D,this.maxLength=i.reduce((p,N)=>Math.max(p,N),0)}next(r,e){let t=this.childStart[r],n=this.childStart[r+1];const s=this.childUnit;for(;t<n;){const i=t+n>>1,o=s[i];if(o===e)return this.childNode[i];o<e?t=i+1:n=i}return-1}advance(r,e){for(;;){const t=this.next(r,e);if(t>=0)return t;if(r===0)return 0;r=this.fail[r]}}searchUTF16(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r.charCodeAt(s)),this.match[n]===1)return s+1;return-1}searchUTF8(r,e,t){let n=0;for(let s=e;s<t;s++)if(n=this.advance(n,r[s]),this.match[n]===1)return s+1;return-1}},Jw=class{constructor(r){this.from=new Int32Array(r).fill(-1),this.at=new Int32Array(r)}reset(){this.from.fill(-1)}},ae=class Rr{static Type={NONE:0,EXACT:1,AND:2,OR:3};static MAX_SCANS=32;static MAX_AC_UNITS=1<<18;constructor(e){this.type=e,this.subs=[],this.str="",this.bytes=null,this.cost=e===Rr.Type.EXACT?1:0,this.allExact=!1,this.ac16=null,this.ac8=null,this.slot=-1,this.slots=0}automaton16(){if(this.ac16===null){const e=this.subs.map(t=>{const n=new Array(t.str.length);for(let s=0;s<t.str.length;s++)n[s]=t.str.charCodeAt(s);return n});this.ac16=new Sh(e,65536)}return this.ac16}automaton8(){return this.ac8===null&&(this.ac8=new Sh(this.subs.map(e=>e.bytes),256)),this.ac8}eval(e,t,n=null){switch(this.type){case Rr.Type.NONE:return!0;case Rr.Type.EXACT:return this.occursFrom(e,t,n);case Rr.Type.AND:for(let s=0;s<this.subs.length;s++)if(!this.subs[s].eval(e,t,n))return!1;return!0;case Rr.Type.OR:if(this.allExact)return this.occursFrom(e,t,n);for(let s=0;s<this.subs.length;s++)if(this.subs[s].eval(e,t,n))return!0;return!1;default:return!0}}occursFrom(e,t,n){if(n===null)return(this.allExact?e.indexOfAnyString(this,t):e.indexOfString(this,t))>=0;const s=n.from[this.slot];if(s>=0&&t>=s){const o=n.at[this.slot];if(o<0||t<=o)return o>=0}const i=this.allExact?e.indexOfAnyString(this,t):e.indexOfString(this,t);return n.from[this.slot]=t,n.at[this.slot]=i,i>=0}},jw=class Sr{static build(e){if(!e)return new ae(ae.Type.NONE);const t=Oc.walk(e,Sr.WALKER);let n=0;const s=[t];for(;s.length>0;){const i=s.pop();if(i.type===ae.Type.EXACT||i.allExact)i.slot=n++;else for(const o of i.subs)s.push(o)}return t.slots=n,t}static WALKER={leaf:e=>Sr.leaf(e),enter:e=>Sr.enter(e),child:(e,t,n)=>Sr.child(e,t,n),leave:(e,t)=>Sr.leave(e,t)};static leaf(e){if(e.op!==I.Op.LITERAL)return new ae(ae.Type.NONE);if(e.runes.length===0||(e.flags&V.FOLD_CASE)!==0)return new ae(ae.Type.NONE);let t="";for(let s=0;s<e.runes.length;s++){if(j.isUnsearchable(e.runes[s]))return new ae(ae.Type.NONE);t+=String.fromCodePoint(e.runes[s])}const n=new ae(ae.Type.EXACT);return n.str=t,n.bytes=G.stringToUtf8ByteArray(n.str),n}static enter(e){switch(e.op){case I.Op.CAPTURE:case I.Op.PLUS:return{result:void 0,subs:null,sub:null};case I.Op.REPEAT:return e.min>=1?{result:void 0,subs:null,sub:null}:{result:new ae(ae.Type.NONE)};case I.Op.CONCAT:return{result:void 0,pf:new ae(ae.Type.AND),subs:[]};case I.Op.ALTERNATE:return{result:void 0,pf:new ae(ae.Type.OR),subs:[]};default:return{result:new ae(ae.Type.NONE)}}}static child(e,t,n){if(t.subs===null){t.sub=n;return}if(t.pf.type===ae.Type.AND){if(n.type===ae.Type.NONE)return;if(n.type===ae.Type.AND){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n);return}if(n.type===ae.Type.NONE){t.result=new ae(ae.Type.NONE);return}if(n.type===ae.Type.OR){for(let s=0;s<n.subs.length;s++)t.subs.push(n.subs[s]);return}t.subs.push(n)}static leave(e,t){if(t.subs===null)return t.sub;const n=t.pf,s=new Set,i=[];for(const u of t.subs){if(u.type===ae.Type.EXACT){if(s.has(u.str))continue;s.add(u.str)}i.push(u)}if(n.type===ae.Type.AND){const u=[];let h=0;for(const d of i)h+d.cost>ae.MAX_SCANS||(u.push(d),h+=d.cost);return u.length===0?new ae(ae.Type.NONE):u.length===1?u[0]:(n.subs=u,n.cost=h,n)}if(i.length===0)return new ae(ae.Type.NONE);if(i.length===1)return i[0];n.subs=i;let o=!0,B=0,c=0;for(const u of i)u.type!==ae.Type.EXACT?o=!1:c+=u.bytes.length,B+=u.cost;return o?c>ae.MAX_AC_UNITS?new ae(ae.Type.NONE):(n.allExact=!0,n.cost=1,n):B>ae.MAX_SCANS?new ae(ae.Type.NONE):(n.cost=B,n)}},Tt=class{constructor(r=0,e=0){this.head=r,this.tail=e}},Kw=class{constructor(){this.inst=[],this.start=0,this.numCap=2,this.lbStarts=[],this.numLb=0,this.lbInst=null}getInst(r){return this.inst[r]}numInst(){return this.inst.length}addInst(r){this.inst.push(new P(r))}markLookbehindInsts(){const r=new Uint8Array(this.inst.length),e=this.lbStarts.slice();for(;e.length>0;){const t=e.pop();if(t===0||r[t]===1)continue;r[t]=1;const n=this.inst[t];switch(n.op){case P.ALT:case P.ALT_MATCH:e.push(n.out,n.arg);break;case P.MATCH:case P.FAIL:break;default:e.push(n.out)}}this.lbInst=r}skipNop(r){let e=this.inst[r];for(;e.op===P.NOP||e.op===P.CAPTURE;)e=this.inst[r],r=e.out;return e}prefix(){let r="",e=this.skipNop(this.start);if(!P.isRuneOp(e.op)||e.runes.length!==1)return[e.op===P.MATCH,r];for(;P.isRuneOp(e.op)&&e.runes.length===1&&(e.arg&V.FOLD_CASE)===0&&!j.isUnsearchable(e.runes[0]);)r+=String.fromCodePoint(e.runes[0]),e=this.skipNop(e.out);return[e.op===P.MATCH,r]}startCond(){let r=0,e=this.start;e:for(;;){const t=this.inst[e];switch(t.op){case P.EMPTY_WIDTH:r|=t.arg;break;case P.FAIL:return-1;case P.CAPTURE:case P.NOP:break;default:break e}e=t.out}return r}patch(r,e){let t=r.head;for(;t!==0;){const n=this.inst[t>>1];(t&1)===0?(t=n.out,n.out=e):(t=n.arg,n.arg=e)}}append(r,e){if(r.head===0)return e;if(e.head===0)return r;const t=this.inst[r.tail>>1];return(r.tail&1)===0?t.out=e.head:t.arg=e.head,new Tt(r.head,e.tail)}toString(){let r="";for(let e=0;e<this.inst.length;e++){const t=r.length;r+=e,e===this.start&&(r+="*"),r+="        ".substring(r.length-t),r+=this.inst[e],r+=`
`}return r}},fe=class{constructor(r,e){this.sign=r,this.cls=e}};const Ph=[48,57],Nh=[9,10,12,13,32,32],Oh=[48,57,65,90,95,95,97,122],Fh=new Map([["\\d",new fe(1,Ph)],["\\D",new fe(-1,Ph)],["\\s",new fe(1,Nh)],["\\S",new fe(-1,Nh)],["\\w",new fe(1,Oh)],["\\W",new fe(-1,Oh)]]),Lh=[48,57,65,90,97,122],xh=[65,90,97,122],kh=[0,127],Vh=[9,9,32,32],Mh=[0,31,127,127],Gh=[48,57],Uh=[33,126],Hh=[97,122],Jh=[32,126],jh=[33,47,58,64,91,96,123,126],Kh=[9,13,32,32],qh=[65,90],zh=[48,57,65,90,95,95,97,122],$h=[48,57,65,70,97,102],Wh=new Map([["[:alnum:]",new fe(1,Lh)],["[:^alnum:]",new fe(-1,Lh)],["[:alpha:]",new fe(1,xh)],["[:^alpha:]",new fe(-1,xh)],["[:ascii:]",new fe(1,kh)],["[:^ascii:]",new fe(-1,kh)],["[:blank:]",new fe(1,Vh)],["[:^blank:]",new fe(-1,Vh)],["[:cntrl:]",new fe(1,Mh)],["[:^cntrl:]",new fe(-1,Mh)],["[:digit:]",new fe(1,Gh)],["[:^digit:]",new fe(-1,Gh)],["[:graph:]",new fe(1,Uh)],["[:^graph:]",new fe(-1,Uh)],["[:lower:]",new fe(1,Hh)],["[:^lower:]",new fe(-1,Hh)],["[:print:]",new fe(1,Jh)],["[:^print:]",new fe(-1,Jh)],["[:punct:]",new fe(1,jh)],["[:^punct:]",new fe(-1,jh)],["[:space:]",new fe(1,Kh)],["[:^space:]",new fe(-1,Kh)],["[:upper:]",new fe(1,qh)],["[:^upper:]",new fe(-1,qh)],["[:word:]",new fe(1,zh)],["[:^word:]",new fe(-1,zh)],["[:xdigit:]",new fe(1,$h)],["[:^xdigit:]",new fe(-1,$h)]]),Qh=new WeakMap;var Yn=class Pr{static MIN_CLEAN_LENGTH=4096;static charClassToString(e,t){let n="[";for(let s=0;s<t;s+=2){s>0&&(n+=" ");const i=e[s],o=e[s+1];i===o?n+=`0x${i.toString(16)}`:n+=`0x${i.toString(16)}-0x${o.toString(16)}`}return n+="]",n}static sortRanges(e,t){const n=t>>1,s=new Array(n);for(let o=0;o<n;o++)s[o]=o;s.sort((o,B)=>e[2*o]-e[2*B]||e[2*B+1]-e[2*o+1]);const i=e.slice(0,t);for(let o=0;o<n;o++)e[2*o]=i[2*s[o]],e[2*o+1]=i[2*s[o]+1]}constructor(e=G.emptyInts()){this.r=e,this.len=e.length,this.cleanAt=Qh.get(e)??Math.max(Pr.MIN_CLEAN_LENGTH,2*this.len)}toArray(){return this.r instanceof Int32Array?this.len===this.r.length?this.r:this.r.subarray(0,this.len):new Int32Array(this.len===this.r.length?this.r:this.r.slice(0,this.len))}toGrowableArray(){let e=this.r;return Array.isArray(e)?e.length=this.len:e=Array.from(e.subarray(0,this.len)),Qh.set(e,this.cleanAt),e}cleanClass(){if(this.len<4)return this;Pr.sortRanges(this.r,this.len);let e=2;for(let t=2;t<this.len;t+=2){const n=this.r[t],s=this.r[t+1];if(n<=this.r[e-1]+1){s>this.r[e-1]&&(this.r[e-1]=s);continue}this.r[e]=n,this.r[e+1]=s,e+=2}return this.len=e,this}appendLiteral(e,t){return(t&V.FOLD_CASE)!==0?this.appendFoldedRange(e,e):this.appendRange(e,e)}appendRange(e,t){if(this.len>0){for(let n=2;n<=4;n+=2)if(this.len>=n){const s=this.r[this.len-n],i=this.r[this.len-n+1];if(e<=i+1&&s<=t+1)return e<s&&(this.r[this.len-n]=e),t>i&&(this.r[this.len-n+1]=t),this}}return this.len>=this.cleanAt&&(this.cleanClass(),this.cleanAt=Math.max(Pr.MIN_CLEAN_LENGTH,2*this.len)),this.r[this.len++]=e,this.r[this.len++]=t,this}appendFoldedRange(e,t){if(e<=j.MIN_FOLD&&t>=j.MAX_FOLD)return this.appendRange(e,t);if(t<j.MIN_FOLD||e>j.MAX_FOLD)return this.appendRange(e,t);e<j.MIN_FOLD&&(this.appendRange(e,j.MIN_FOLD-1),e=j.MIN_FOLD),t>j.MAX_FOLD&&(this.appendRange(j.MAX_FOLD+1,t),t=j.MAX_FOLD),this.appendRange(e,t);const{runes:n,start:s,partners:i}=j.foldOrbits();let o=0,B=n.length;for(;o<B;){const c=o+B>>>1;n[c]<e?o=c+1:B=c}for(;o<n.length&&n[o]<=t;o++)for(let c=s[o];c<s[o+1];c++){const u=i[c];(u<e||u>t)&&this.appendRange(u,u)}return this}appendClass(e){for(let t=0;t<e.length;t+=2)this.appendRange(e[t],e[t+1]);return this}appendFoldedClass(e){for(let t=0;t<e.length;t+=2)this.appendFoldedRange(e[t],e[t+1]);return this}appendNegatedClass(e){let t=0;for(let n=0;n<e.length;n+=2){const s=e[n],i=e[n+1];t<=s-1&&this.appendRange(t,s-1),t=i+1}return t<=j.MAX_RUNE&&this.appendRange(t,j.MAX_RUNE),this}appendTable(e){for(let t=0;t<e.length;++t){const n=e.getLo(t),s=e.getHi(t),i=e.getStride(t);if(i===1){this.appendRange(n,s);continue}for(let o=n;o<=s;o+=i)this.appendRange(o,o)}return this}appendNegatedTable(e){let t=0;for(let n=0;n<e.length;++n){const s=e.getLo(n),i=e.getHi(n),o=e.getStride(n);if(o===1){t<=s-1&&this.appendRange(t,s-1),t=i+1;continue}for(let B=s;B<=i;B+=o)t<=B-1&&this.appendRange(t,B-1),t=B+1}return t<=j.MAX_RUNE&&this.appendRange(t,j.MAX_RUNE),this}appendTableWithSign(e,t){return t<0?this.appendNegatedTable(e):this.appendTable(e)}negateClass(){let e=0,t=0;for(let n=0;n<this.len;n+=2){const s=this.r[n],i=this.r[n+1];e<=s-1&&(this.r[t]=e,this.r[t+1]=s-1,t+=2),e=i+1}return this.len=t,e<=j.MAX_RUNE&&(this.r[this.len++]=e,this.r[this.len++]=j.MAX_RUNE),this}appendClassWithSign(e,t){return t<0?this.appendNegatedClass(e):this.appendClass(e)}appendGroup(e,t){let n=e.cls;return t&&(n=new Pr().appendFoldedClass(n).cleanClass().toArray()),this.appendClassWithSign(n,e.sign)}toString(){return Pr.charClassToString(this.r,this.len)}},qw=class{constructor(r){this.str=r,this.position=0}pos(){return this.position}rewindTo(r){this.position=r}more(){return this.position<this.str.length}peek(){return this.str.codePointAt(this.position)}skip(r){this.position+=r}skipString(r){this.position+=r.length}pop(){const r=this.str.codePointAt(this.position);return this.position+=G.charCount(r),r}lookingAt(r){return this.str.startsWith(r,this.position)}rest(){return this.str.substring(this.position)}from(r){return this.str.substring(r,this.position)}toString(){return this.rest()}},jB=class q{static ERR_INTERNAL_ERROR="regexp/syntax: internal error";static ERR_INVALID_CHAR_RANGE="invalid character class range";static ERR_INVALID_ESCAPE="invalid escape sequence";static ERR_INVALID_NAMED_CAPTURE="invalid named capture";static ERR_INVALID_PERL_OP="invalid or unsupported Perl syntax";static ERR_INVALID_REPEAT_OP="invalid nested repetition operator";static ERR_INVALID_REPEAT_SIZE="invalid repeat count";static ERR_MISSING_BRACKET="missing closing ]";static ERR_MISSING_PAREN="missing closing )";static ERR_MISSING_REPEAT_ARGUMENT="missing argument to repetition operator";static ERR_TRAILING_BACKSLASH="trailing backslash at end of expression";static ERR_DUPLICATE_NAMED_CAPTURE="duplicate capture group name";static ERR_UNEXPECTED_PAREN="unexpected )";static ERR_NESTING_DEPTH="expression nests too deeply";static ERR_LARGE="expression too large";static ERR_INVALID_CAPTURE_IN_LOOKBEHIND="invalid capture in lookbehind";static MAX_HEIGHT=1e3;static MAX_GROUP_DEPTH=250;static MAX_SIZE=1398101;static MAX_RUNES=33554432;static ANY_TABLE=new m(new Uint32Array([0,j.MAX_RUNE,1]));static ASCII_TABLE=new m(new Uint32Array([0,127,1]));static ASCII_FOLD_TABLE=new m(new Uint32Array([0,127,1,383,383,1,8490,8490,1]));static unicodeTable(e){return e==="Any"?{tab:q.ANY_TABLE,fold:q.ANY_TABLE,sign:1}:e==="Ascii"?{tab:q.ASCII_TABLE,fold:q.ASCII_FOLD_TABLE,sign:1}:e==="Assigned"?{tab:it.CATEGORIES.get("Cn"),fold:it.CATEGORIES.get("Cn"),sign:-1}:e==="Lc"?{tab:it.CATEGORIES.get("LC"),fold:it.FOLD_CATEGORIES.get("LC"),sign:1}:it.CATEGORIES.has(e)?{tab:it.CATEGORIES.get(e),fold:it.FOLD_CATEGORIES.get(e),sign:1}:it.SCRIPTS.has(e)?{tab:it.SCRIPTS.get(e),fold:it.FOLD_SCRIPT.get(e),sign:1}:null}static minFoldRune(e){if(e<j.MIN_FOLD||e>j.MAX_FOLD)return e;let t=e;const n=e;for(e=j.simpleFold(e);e!==n;e=j.simpleFold(e))t>e&&(t=e);return t}static leadingRegexp(e){if(e.op===I.Op.EMPTY_MATCH)return null;if(e.op===I.Op.CONCAT&&e.subs.length>0){const t=e.subs[0];return t.op===I.Op.EMPTY_MATCH?null:t}return e}static literalRegexp(e,t){const n=new I(I.Op.LITERAL);return n.flags=t,n.runes=G.stringToRunes(e),n}static parse(e,t){return new q(e,t).parseInternal()}static parseRepeat(e){const t=e.pos();if(!e.more()||!e.lookingAt("{"))return-1;e.skip(1);const n=q.parseInt(e);if(n===-1||!e.more())return-1;let s;if(!e.lookingAt(","))s=n;else{if(e.skip(1),!e.more())return-1;if(e.lookingAt("}"))s=-1;else if((s=q.parseInt(e))===-1)return-1}if(!e.more()||!e.lookingAt("}"))return-1;if(e.skip(1),n<0||n>1e3||s===-2||s>1e3||s>=0&&n>s)throw new Ce(q.ERR_INVALID_REPEAT_SIZE,e.from(t));return n<<16|s&j.MAX_BMP}static isValidCaptureName(e){if(e.length===0)return!1;for(let t=0;t<e.length;t++){const n=e.codePointAt(t);if(n!==x.CODES._&&!G.isalnum(n))return!1}return!0}static parseInt(e){const t=e.pos();for(;e.more()&&e.peek()>=x.CODES[0]&&e.peek()<=x.CODES[9];)e.skip(1);const n=e.from(t);return n.length===0||n.length>1&&n.codePointAt(0)===x.CODES[0]?-1:n.length>8?-2:parseInt(n,10)}static isCharClass(e){return e.op===I.Op.LITERAL&&e.runes.length===1||e.op===I.Op.CHAR_CLASS||e.op===I.Op.ANY_CHAR_NOT_NL||e.op===I.Op.ANY_CHAR}static matchRune(e,t){switch(e.op){case I.Op.LITERAL:return e.runes.length===1&&e.runes[0]===t;case I.Op.CHAR_CLASS:for(let n=0;n<e.runes.length;n+=2)if(e.runes[n]<=t&&t<=e.runes[n+1])return!0;return!1;case I.Op.ANY_CHAR_NOT_NL:return t!==x.CODES[`
`];case I.Op.ANY_CHAR:return!0}return!1}static mergeCharClass(e,t){switch(e.op){case I.Op.ANY_CHAR:break;case I.Op.ANY_CHAR_NOT_NL:q.matchRune(t,x.CODES[`
`])&&(e.op=I.Op.ANY_CHAR);break;case I.Op.CHAR_CLASS:{const n=new Yn(Array.isArray(e.runes)?e.runes:Array.from(e.runes));t.op===I.Op.LITERAL?n.appendLiteral(t.runes[0],t.flags):n.appendClass(t.runes),e.runes=n.toGrowableArray();break}case I.Op.LITERAL:if(t.runes[0]===e.runes[0]&&t.flags===e.flags)break;e.op=I.Op.CHAR_CLASS,e.runes=new Yn().appendLiteral(e.runes[0],e.flags).appendLiteral(t.runes[0],t.flags).toGrowableArray()}}static parseEscape(e){const t=e.pos();if(e.skip(1),!e.more())throw new Ce(q.ERR_TRAILING_BACKSLASH);let n=e.pop();e:switch(n){case x.CODES[1]:case x.CODES[2]:case x.CODES[3]:case x.CODES[4]:case x.CODES[5]:case x.CODES[6]:case x.CODES[7]:if(!e.more()||e.peek()<x.CODES[0]||e.peek()>x.CODES[7])break;case x.CODES[0]:{let s=n-x.CODES[0];for(let i=1;i<3&&!(!e.more()||e.peek()<x.CODES[0]||e.peek()>x.CODES[7]);i++)s=s*8+e.peek()-x.CODES[0],e.skip(1);return s}case x.CODES.x:{if(!e.more())break;if(n=e.pop(),n===x.CODES["{"]){let o=0,B=0;for(;;){if(!e.more())break e;if(n=e.pop(),n===x.CODES["}"])break;const c=G.unhex(n);if(c<0||(B=B*16+c,B>j.MAX_RUNE))break e;o++}if(o===0)break e;return B}const s=G.unhex(n);if(!e.more())break;n=e.pop();const i=G.unhex(n);if(s<0||i<0)break;return s*16+i}case x.CODES.a:return x.CODES["\x07"];case x.CODES.f:return x.CODES["\f"];case x.CODES.n:return x.CODES[`
`];case x.CODES.r:return x.CODES["\r"];case x.CODES.t:return x.CODES["	"];case x.CODES.v:return x.CODES["\v"];default:if(n<=j.MAX_ASCII&&!G.isalnum(n))return n}throw new Ce(q.ERR_INVALID_ESCAPE,e.from(t))}static parseClassChar(e,t){if(!e.more())throw new Ce(q.ERR_MISSING_BRACKET,e.from(t));return e.lookingAt("\\")?q.parseEscape(e):e.pop()}static hasCapture(e){if(e===null)return!1;const t=[e];for(;t.length>0;){const n=t.pop();if(n.op===I.Op.CAPTURE)return!0;for(let s=0;s<n.subs.length;s++)t.push(n.subs[s])}return!1}constructor(e,t=0){this.wholeRegexp=e,this.flags=t,this.numCap=0,this.namedGroups=Object.create(null),this.stack=[],this.free=null,this.numRegexp=0,this.numRunes=0,this.repeats=0,this.height=null,this.size=null,this.nlb=0,this.groupDepth=0,this.posixFrom=-1,this.posixEnd=-1}newRegexp(e){let t=this.free;return t!==null&&t.subs!==null&&t.subs.length>0?(this.free=t.subs[0],t.reinit(),t.op=e):(t=new I(e),this.numRegexp+=1),t}forget(e){this.height!==null&&this.height.delete(e),this.size!==null&&this.size.delete(e)}reuse(e){this.forget(e),e.subs!==null&&e.subs.length>0&&(e.subs[0]=this.free),this.free=e}checkLimits(e){if(this.numRunes>q.MAX_RUNES)throw new Ce(q.ERR_LARGE);this.checkSize(e),this.checkHeight(e)}forgetLimits(e){this.tracksSize(e),this.tracksHeight(),this.forget(e)}checkSize(e){if(this.tracksSize(e)&&this.calcSize(e)>q.MAX_SIZE)throw new Ce(q.ERR_LARGE)}tracksSize(e){if(this.size===null){if(this.repeats===0&&(this.repeats=1),e.op===I.Op.REPEAT){let t=e.max;t===-1&&(t=e.min),t<=0&&(t=1),t>Math.floor(q.MAX_SIZE/this.repeats)?this.repeats=q.MAX_SIZE:this.repeats*=t}if(this.numRegexp<Math.floor(q.MAX_SIZE/this.repeats))return!1;this.size=new Map;for(let t of this.stack)this.checkSize(t)}return!0}calcSize(e){if(this.size===null)this.size=new Map;else if(this.size.has(e))return this.size.get(e);const t=this.size,n=[e];for(;n.length>0;){const s=n[n.length-1],i=s.subs;let o=!1;for(let B=0;B<i.length;B++)t.has(i[B])||(n.push(i[B]),o=!0);o||(n.pop(),t.set(s,q.sizeOf(s,t)))}return t.get(e)}static sizeOf(e,t){let n=0;switch(e.op){case I.Op.LITERAL:n=e.runes.length;break;case I.Op.PLB:case I.Op.NLB:n=4+t.get(e.subs[0]);break;case I.Op.CAPTURE:case I.Op.STAR:n=2+t.get(e.subs[0]);break;case I.Op.PLUS:case I.Op.QUEST:n=1+t.get(e.subs[0]);break;case I.Op.CONCAT:for(let s=0;s<e.subs.length;s++)n=n+t.get(e.subs[s]);break;case I.Op.ALTERNATE:for(let s=0;s<e.subs.length;s++)n=n+t.get(e.subs[s]);e.subs.length>1&&(n=n+e.subs.length-1);break;case I.Op.REPEAT:{const s=t.get(e.subs[0]);if(e.max===-1){e.min===0?n=2+s:n=1+e.min*s;break}n=e.max*s+(e.max-e.min);break}}return Math.max(1,n)}checkHeight(e){if(this.tracksHeight()&&this.calcHeight(e)>q.MAX_HEIGHT)throw new Ce(q.ERR_NESTING_DEPTH)}tracksHeight(){if(this.numRegexp<q.MAX_HEIGHT)return!1;if(this.height===null){this.height=new Map;for(let e of this.stack)this.checkHeight(e)}return!0}calcHeight(e){if(this.height===null)this.height=new Map;else if(this.height.has(e))return this.height.get(e);const t=this.height,n=[e];for(;n.length>0;){const s=n[n.length-1],i=s.subs;let o=1,B=!1;for(let c=0;c<i.length;c++){const u=t.get(i[c]);u===void 0?(n.push(i[c]),B=!0):o<1+u&&(o=1+u)}B||(n.pop(),t.set(s,o))}return t.get(e)}pop(){return this.stack.pop()}popToPseudo(){const e=this.stack.length;let t=e;for(;t>0&&!I.isPseudoOp(this.stack[t-1].op);)t--;return this.stack.splice(t,e-t)}push(e){return this.numRunes+=e.runes.length,this.repush(e)}repush(e){if(e.op===I.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]===e.runes[1]){if(this.maybeConcat(e.runes[0],this.flags&-2))return null;e.op=I.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags&-2}else if(e.op===I.Op.CHAR_CLASS&&e.runes.length===4&&e.runes[0]===e.runes[1]&&e.runes[2]===e.runes[3]&&j.simpleFold(e.runes[0])===e.runes[2]&&j.simpleFold(e.runes[2])===e.runes[0]||e.op===I.Op.CHAR_CLASS&&e.runes.length===2&&e.runes[0]+1===e.runes[1]&&j.simpleFold(e.runes[0])===e.runes[1]&&j.simpleFold(e.runes[1])===e.runes[0]){if(this.maybeConcat(e.runes[0],this.flags|V.FOLD_CASE))return null;e.op=I.Op.LITERAL,e.runes=[e.runes[0]],e.flags=this.flags|V.FOLD_CASE}else this.maybeConcat(-1,0);return this.stack.push(e),this.checkLimits(e),e}maybeConcat(e,t){const n=this.stack.length;if(n<2)return!1;const s=this.stack[n-1],i=this.stack[n-2];if(s.op!==I.Op.LITERAL||i.op!==I.Op.LITERAL||(s.flags&V.FOLD_CASE)!==(i.flags&V.FOLD_CASE))return!1;Array.isArray(i.runes)||(i.runes=Array.from(i.runes));for(let o=0;o<s.runes.length;o++)i.runes.push(s.runes[o]);return this.forget(i),e>=0?(s.runes=[e],s.flags=t,this.forget(s),!0):(this.pop(),this.reuse(s),!1)}newLiteral(e,t){const n=this.newRegexp(I.Op.LITERAL);return n.flags=t,(t&V.FOLD_CASE)!==0&&(e=q.minFoldRune(e)),n.runes=[e],n}literal(e){this.push(this.newLiteral(e,this.flags))}op(e){const t=this.newRegexp(e);return t.flags=this.flags,this.push(t)}leftParen(){if(this.groupDepth>=q.MAX_GROUP_DEPTH)throw new Ce(q.ERR_NESTING_DEPTH);return this.groupDepth++,this.op(I.Op.LEFT_PAREN)}repeat(e,t,n,s,i,o){let B=this.flags;if((B&V.PERL_X)!==0&&(i.more()&&i.lookingAt("?")&&(i.skip(1),B^=V.NON_GREEDY),o!==-1))throw new Ce(q.ERR_INVALID_REPEAT_OP,i.from(o));const c=this.stack.length;if(c===0)throw new Ce(q.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));const u=this.stack[c-1];if(I.isPseudoOp(u.op))throw new Ce(q.ERR_MISSING_REPEAT_ARGUMENT,i.from(s));const h=this.newRegexp(e);if(h.min=t,h.max=n,h.flags=B,h.subs=[u],this.stack[c-1]=h,this.checkLimits(h),e===I.Op.REPEAT&&(t>=2||n>=2)&&!this.repeatIsValid(h,1e3))throw new Ce(q.ERR_INVALID_REPEAT_SIZE,i.from(s))}repeatIsValid(e,t){const n=[e],s=[t];for(;n.length>0;){const i=n.pop();let o=s.pop();if(i.op===I.Op.REPEAT){let B=i.max;if(B===0)continue;if(B<0&&(B=i.min),B>o)return!1;B>0&&(o=Math.trunc(o/B))}for(let B=0;B<i.subs.length;B++)n.push(i.subs[B]),s.push(o)}return!0}concat(){this.maybeConcat(-1,0);const e=this.popToPseudo();return e.length===0?this.push(this.newRegexp(I.Op.EMPTY_MATCH)):this.repush(this.collapse(e,I.Op.CONCAT))}alternate(){const e=this.popToPseudo();return e.length>0&&this.cleanAlt(e[e.length-1]),e.length===0?this.push(this.newRegexp(I.Op.NO_MATCH)):this.repush(this.collapse(e,I.Op.ALTERNATE))}cleanAlt(e){e.op===I.Op.CHAR_CLASS&&(e.runes=new Yn(Array.from(e.runes)).cleanClass().toArray(),e.runes.length===2&&e.runes[0]===0&&e.runes[1]===j.MAX_RUNE?(e.runes=new Int32Array(0),e.op=I.Op.ANY_CHAR):e.runes.length===4&&e.runes[0]===0&&e.runes[1]===x.CODES[`
`]-1&&e.runes[2]===x.CODES[`
`]+1&&e.runes[3]===j.MAX_RUNE&&(e.runes=new Int32Array(0),e.op=I.Op.ANY_CHAR_NOT_NL))}collapse(e,t){if(e.length===1)return e[0];const n=this.hoist(e,t);return t===I.Op.ALTERNATE?this.alternation(n,this.factor(n.subs)):n}hoist(e,t){const n=t===I.Op.CONCAT&&this.size!==null,s=t===I.Op.CONCAT&&this.height!==null;let i=0,o=0,B=0;for(let d of e)B+=d.op===t?d.subs.length:1;let c=new Array(B).fill(null),u=0;for(let d of e)if(d.op===t){d.subs.length>0&&(n&&(i+=this.calcSize(d)),s&&(o=Math.max(o,this.calcHeight(d)-1)));for(let g=0;g<d.subs.length;g++)c[u++]=d.subs[g];this.reuse(d)}else n&&(i+=this.calcSize(d)),s&&(o=Math.max(o,this.calcHeight(d))),c[u++]=d;const h=this.newRegexp(t);return h.subs=c,n&&this.size.set(h,Math.max(1,i)),s&&this.height.set(h,1+o),h}alternation(e,t){if(e.subs=t,e.subs.length===1){const n=e;e=e.subs[0],this.reuse(n)}return e}factor(e){if(e.length<2)return e;const t=[];let n=q.factorFrame(e,null);for(;;){const s=n.round===1?this.factorRound1(n):this.factorRound2(n);if(s!==null){if(t.push(n),t.length>=q.MAX_HEIGHT)throw new Ce(q.ERR_NESTING_DEPTH);const u=this.hoist(s,I.Op.ALTERNATE);n=q.factorFrame(u.subs,u);continue}if(n.round===1){n.round=2,n.lensub=n.lenout,n.lenout=0,n.start=0,n.i=0;continue}let i=this.factorRound3(n.array,n.lenout);i=q.factorRound4(n.array,i);const o=n.array.slice(0,i);if(t.length===0)return o;const B=this.alternation(n.alt,o);n=t.pop();const c=this.newRegexp(I.Op.CONCAT);c.subs=[n.prefix,B],n.prefix=null,n.array[n.lenout++]=c}}static factorFrame(e,t){return{array:e,alt:t,round:1,lensub:e.length,lenout:0,i:0,start:0,str:null,strlen:0,strflags:0,first:null,prefix:null}}factorRound1(e){const t=e.array;for(;e.i<=e.lensub;e.i++){const n=e.i;let s=null,i=0,o=0;if(n<e.lensub){let c=t[n];if(c.op===I.Op.CONCAT&&c.subs.length>0&&(c=c.subs[0]),c.op===I.Op.LITERAL&&(s=c.runes,i=c.runes.length,o=c.flags&V.FOLD_CASE),o===e.strflags){let u=0;for(;u<e.strlen&&u<i&&e.str[u]===s[u];)u++;if(u>0){e.strlen=u;continue}}}let B=null;if(n!==e.start)if(n===e.start+1)t[e.lenout++]=t[e.start];else{const c=this.newRegexp(I.Op.LITERAL);c.flags=e.strflags,c.runes=e.str.slice(0,e.strlen);for(let u=e.start;u<n;u++)t[u]=this.removeLeadingString(t[u],e.strlen),this.forgetLimits(t[u]);e.prefix=c,B=t.slice(e.start,n)}if(e.start=n,e.str=s,e.strlen=i,e.strflags=o,B!==null)return e.i++,B}return null}factorRound2(e){const t=e.array;for(;e.i<=e.lensub;e.i++){const n=e.i;let s=null;if(n<e.lensub&&(s=q.leadingRegexp(t[n]),e.first!==null&&e.first.equals(s)&&(q.isCharClass(e.first)||e.first.op===I.Op.REPEAT&&e.first.min===e.first.max&&q.isCharClass(e.first.subs[0]))))continue;let i=null;if(n!==e.start)if(n===e.start+1)t[e.lenout++]=t[e.start];else{for(let o=e.start;o<n;o++){const B=o!==e.start;t[o]=this.removeLeadingRegexp(t[o],B),this.forgetLimits(t[o])}e.prefix=e.first,i=t.slice(e.start,n)}if(e.start=n,e.first=s,i!==null)return e.i++,i}return null}factorRound3(e,t){let n=0,s=0;for(let i=0;i<=t;i++)if(!(i<t&&q.isCharClass(e[i]))){if(i!==n)if(i===n+1)e[s++]=e[n];else{let o=n;for(let c=n+1;c<i;c++){const u=e[o],h=e[c];(u.op<h.op||u.op===h.op&&(u.runes!==null?u.runes.length:0)<(h.runes!==null?h.runes.length:0))&&(o=c)}const B=e[n];e[n]=e[o],e[o]=B;for(let c=n+1;c<i;c++)q.mergeCharClass(e[n],e[c]),this.reuse(e[c]);this.cleanAlt(e[n]),e[s++]=e[n]}i<t&&(e[s++]=e[i]),n=i+1}return s}static factorRound4(e,t){let n=0;for(let s=0;s<t;++s)s+1<t&&e[s].op===I.Op.EMPTY_MATCH&&e[s+1].op===I.Op.EMPTY_MATCH||(e[n++]=e[s]);return n}removeLeadingString(e,t){if(e.op===I.Op.CONCAT&&e.subs.length>0){const n=this.removeLeadingString(e.subs[0],t);if(e.subs[0]=n,n.op===I.Op.EMPTY_MATCH)switch(this.reuse(n),e.subs.length){case 0:case 1:e.op=I.Op.EMPTY_MATCH,e.subs=I.emptySubs();break;case 2:{const s=e;e=e.subs[1],this.reuse(s);break}default:e.subs=e.subs.slice(1,e.subs.length)}return e}return e.op===I.Op.LITERAL&&(e.runes instanceof Int32Array||(e.runes=new Int32Array(e.runes)),e.runes=e.runes.subarray(t),this.forget(e),e.runes.length===0&&(e.op=I.Op.EMPTY_MATCH)),e}removeLeadingRegexp(e,t){if(e.op===I.Op.CONCAT&&e.subs.length>0){switch(t&&this.reuse(e.subs[0]),e.subs=e.subs.slice(1,e.subs.length),e.subs.length){case 0:e.op=I.Op.EMPTY_MATCH,e.subs=I.emptySubs();break;case 1:{const n=e;e=e.subs[0],this.reuse(n);break}}return e}return t&&this.reuse(e),this.newRegexp(I.Op.EMPTY_MATCH)}parseInternal(){if((this.flags&V.LITERAL)!==0)return q.literalRegexp(this.wholeRegexp,this.flags);let e=-1,t=-1,n=-1;const s=new qw(this.wholeRegexp);for(;s.more();){let i=-1;e:switch(s.peek()){case x.CODES["("]:if((this.flags&V.LOOKBEHIND)!==0){if(s.lookingAt("(?<=")){this.parsePosLookBehind(),s.skip(4);break}if(s.lookingAt("(?<!")){this.parseNegLookBehind(),s.skip(4);break}}if((this.flags&V.PERL_X)!==0&&s.lookingAt("(?")){this.parsePerlFlags(s);break}this.leftParen().cap=++this.numCap,s.skip(1);break;case x.CODES["|"]:this.parseVerticalBar(),s.skip(1);break;case x.CODES[")"]:this.parseRightParen(),s.skip(1);break;case x.CODES["^"]:(this.flags&V.ONE_LINE)!==0?this.op(I.Op.BEGIN_TEXT):this.op(I.Op.BEGIN_LINE),s.skip(1);break;case x.CODES.$:(this.flags&V.ONE_LINE)!==0?this.op(I.Op.END_TEXT).flags|=V.WAS_DOLLAR:this.op(I.Op.END_LINE),s.skip(1);break;case x.CODES["."]:(this.flags&V.DOT_NL)!==0?this.op(I.Op.ANY_CHAR):this.op(I.Op.ANY_CHAR_NOT_NL),s.skip(1);break;case x.CODES["["]:this.parseClass(s);break;case x.CODES["*"]:case x.CODES["+"]:case x.CODES["?"]:{i=s.pos();let o=null;switch(s.pop()){case x.CODES["*"]:o=I.Op.STAR;break;case x.CODES["+"]:o=I.Op.PLUS;break;case x.CODES["?"]:o=I.Op.QUEST}this.repeat(o,t,n,i,s,e);break}case x.CODES["{"]:{const o=s.pos(),B=q.parseRepeat(s);if(B<0){s.rewindTo(o),this.literal(s.pop());break}i=o,t=B>>16,n=(B&j.MAX_BMP)<<16>>16,this.repeat(I.Op.REPEAT,t,n,i,s,e);break}case x.CODES["\\"]:{const o=s.pos();if(s.skip(1),(this.flags&V.PERL_X)!==0&&s.more())switch(s.pop()){case x.CODES.A:this.op(I.Op.BEGIN_TEXT);break e;case x.CODES.b:this.op(I.Op.WORD_BOUNDARY);break e;case x.CODES.B:this.op(I.Op.NO_WORD_BOUNDARY);break e;case x.CODES.C:throw new Ce(q.ERR_INVALID_ESCAPE,"\\C");case x.CODES.Q:{let u=s.rest();const h=u.indexOf("\\E");h>=0?(u=u.substring(0,h),s.skipString(u),s.skipString("\\E")):s.skipString(u);let d=0;for(;d<u.length;){const g=u.codePointAt(d);this.literal(g),d+=G.charCount(g)}break e}case x.CODES.z:this.op(I.Op.END_TEXT);break e;default:s.rewindTo(o)}else s.rewindTo(o);const B=this.newRegexp(I.Op.CHAR_CLASS);if(B.flags=this.flags,s.lookingAt("\\p")||s.lookingAt("\\P")){const u=new Yn;if(this.parseUnicodeClass(s,u)){B.runes=u.toArray(),this.push(B);break e}}const c=new Yn;if(this.parsePerlClassEscape(s,c)){B.runes=c.toArray(),this.push(B);break e}s.rewindTo(o),this.reuse(B),this.literal(q.parseEscape(s));break}default:this.literal(s.pop())}e=i}if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length!==1)throw new Ce(q.ERR_MISSING_PAREN,this.wholeRegexp);return this.stack[0].namedGroups=this.namedGroups,this.stack[0]}parsePerlFlags(e){const t=e.pos(),n=e.rest();if(n.startsWith("(?P<")||n.startsWith("(?<")){const B=n.charAt(2)==="P"?4:3,c=n.indexOf(">");if(c<0)throw new Ce(q.ERR_INVALID_NAMED_CAPTURE,n);const u=n.substring(B,c);if(e.skipString(u),e.skip(B+1),!q.isValidCaptureName(u))throw new Ce(q.ERR_INVALID_NAMED_CAPTURE,n.substring(0,c+1));const h=this.leftParen();if(h.cap=++this.numCap,this.namedGroups[u])throw new Ce(q.ERR_DUPLICATE_NAMED_CAPTURE,u);this.namedGroups[u]=this.numCap,h.name=u;return}e.skip(2);let s=this.flags,i=1,o=!1;e:for(;e.more();){const B=e.pop();switch(B){case x.CODES.i:s|=V.FOLD_CASE,o=!0;break;case x.CODES.m:s&=-17,o=!0;break;case x.CODES.s:s|=V.DOT_NL,o=!0;break;case x.CODES.U:s|=V.NON_GREEDY,o=!0;break;case x.CODES["-"]:if(i<0)break e;i=-1,s=~s,o=!1;break;case x.CODES[":"]:case x.CODES[")"]:if(i<0){if(!o)break e;s=~s}B===x.CODES[":"]&&this.leftParen(),this.flags=s;return;default:break e}}throw new Ce(q.ERR_INVALID_PERL_OP,e.from(t))}parsePosLookBehind(){const e=this.leftParen();return e.lb=++this.nlb,e}parseNegLookBehind(){const e=this.leftParen();return e.lb=-++this.nlb,e}parseVerticalBar(){this.concat(),this.swapVerticalBar()||this.op(I.Op.VERTICAL_BAR)}swapVerticalBar(){const e=this.stack.length;if(e>=3&&this.stack[e-2].op===I.Op.VERTICAL_BAR&&q.isCharClass(this.stack[e-1])&&q.isCharClass(this.stack[e-3])){let t=this.stack[e-1],n=this.stack[e-3];if(t.op>n.op){const s=n;n=t,t=s,this.stack[e-3]=n}return q.mergeCharClass(n,t),this.reuse(t),this.pop(),!0}if(e>=2){const t=this.stack[e-1],n=this.stack[e-2];if(n.op===I.Op.VERTICAL_BAR)return e>=3&&this.cleanAlt(this.stack[e-3]),this.stack[e-2]=t,this.stack[e-1]=n,!0}return!1}parseRightParen(){if(this.concat(),this.swapVerticalBar()&&this.pop(),this.alternate(),this.stack.length<2)throw new Ce(q.ERR_UNEXPECTED_PAREN,this.wholeRegexp);const e=this.pop(),t=this.pop();if(t.op!==I.Op.LEFT_PAREN)throw new Ce(q.ERR_UNEXPECTED_PAREN,this.wholeRegexp);if(this.groupDepth--,this.flags=t.flags,t.lb!==0){if(q.hasCapture(e))throw new Ce(q.ERR_INVALID_CAPTURE_IN_LOOKBEHIND,this.wholeRegexp);t.lb>0?t.op=I.Op.PLB:t.op=I.Op.NLB,t.subs=[e],this.forget(t),this.repush(t);return}t.cap===0?this.repush(e):(t.op=I.Op.CAPTURE,t.subs=[e],this.forget(t),this.repush(t))}parsePerlClassEscape(e,t){const n=e.pos();if((this.flags&V.PERL_X)===0||!e.more()||e.pop()!==x.CODES["\\"]||!e.more())return!1;e.pop();const s=e.from(n),i=Fh.has(s)?Fh.get(s):null;return i===null?!1:(t.appendGroup(i,(this.flags&V.FOLD_CASE)!==0),!0)}posixClassEnd(e){const t=this.wholeRegexp;if(this.posixFrom<0||this.posixEnd>=0&&e>this.posixEnd)this.posixEnd=t.indexOf(":]",e);else if(e<this.posixFrom){const n=t.substring(e,this.posixFrom+1).indexOf(":]");n>=0&&(this.posixEnd=e+n)}else return this.posixEnd;return this.posixFrom=e,this.posixEnd}parseNamedClass(e,t){const n=e.pos(),s=this.posixClassEnd(n+2);if(s<0)return!1;const i=this.wholeRegexp.substring(n,s+2);e.skipString(i);const o=Wh.has(i)?Wh.get(i):null;if(o===null)throw new Ce(q.ERR_INVALID_CHAR_RANGE,i);return t.appendGroup(o,(this.flags&V.FOLD_CASE)!==0),!0}parseUnicodeClass(e,t){const n=e.pos();if((this.flags&V.UNICODE_GROUPS)===0||!e.lookingAt("\\p")&&!e.lookingAt("\\P"))return!1;e.skip(1);let s=1,i=e.pop();if(i===x.CODES.P&&(s=-1),!e.more())throw e.rewindTo(n),new Ce(q.ERR_INVALID_CHAR_RANGE,e.rest());i=e.pop();let o;if(i!==x.CODES["{"])o=G.runeToString(i);else{const h=e.rest(),d=h.indexOf("}");if(d<0)throw e.rewindTo(n),new Ce(q.ERR_INVALID_CHAR_RANGE,e.rest());o=h.substring(0,d),e.skipString(o),e.skip(1)}o.length!==0&&o.codePointAt(0)===x.CODES["^"]&&(s=0-s,o=o.substring(1));const B=q.unicodeTable(o);if(B===null)throw new Ce(q.ERR_INVALID_CHAR_RANGE,e.from(n));B.sign<0&&(s=0-s);const c=B.tab,u=B.fold;if((this.flags&V.FOLD_CASE)===0||u===null)t.appendTableWithSign(c,s);else{const h=new Yn().appendTable(c).appendTable(u).cleanClass().toArray();t.appendClassWithSign(Array.from(h),s)}return!0}parseClass(e){const t=e.pos();e.skip(1);const n=this.newRegexp(I.Op.CHAR_CLASS);n.flags=this.flags;const s=new Yn;let i=1;e.more()&&e.lookingAt("^")&&(i=-1,e.skip(1),(this.flags&V.CLASS_NL)===0&&s.appendRange(x.CODES[`
`],x.CODES[`
`]));let o=!0;for(;!e.more()||e.peek()!==x.CODES["]"]||o;){if(e.more()&&e.lookingAt("-")&&(this.flags&V.PERL_X)===0&&!o){const h=e.rest();if(h==="-"||!h.startsWith("-]"))throw e.rewindTo(t),new Ce(q.ERR_INVALID_CHAR_RANGE,e.rest())}o=!1;const B=e.pos();if(e.lookingAt("[:")){if(this.parseNamedClass(e,s))continue;e.rewindTo(B)}if(this.parseUnicodeClass(e,s)||this.parsePerlClassEscape(e,s))continue;e.rewindTo(B);const c=q.parseClassChar(e,t);let u=c;if(e.more()&&e.lookingAt("-")){if(e.skip(1),e.more()&&e.lookingAt("]"))e.skip(-1);else if(u=q.parseClassChar(e,t),u<c)throw new Ce(q.ERR_INVALID_CHAR_RANGE,e.from(B))}(this.flags&V.FOLD_CASE)===0?s.appendRange(c,u):s.appendFoldedRange(c,u)}e.skip(1),s.cleanClass(),i<0&&s.negateClass(),n.runes=s.toArray(),this.push(n)}};const zw=new Int32Array([0,x.CODES[`
`]-1,x.CODES[`
`]+1,j.MAX_RUNE]),Yh=new Int32Array([0,j.MAX_RUNE]);var ro=class{constructor(r=0,e=new Tt,t=!1){this.i=r,this.out=e,this.nullable=t}},$w=class Rs{static FIXED_INSTS=2;static compileRegexp(e){const t=new Rs,n=t.compile(e);return t.prog.patch(n.out,t.newInst(P.MATCH).i),t.prog.start=n.i,t.prog.markLookbehindInsts(),t.prog}static compileSet(e){const t=new Rs;if(e.length===0)return t.prog.start=t.newInst(P.FAIL).i,t.prog.markLookbehindInsts(),t.prog;let n=[];for(let i=0;i<e.length;i++){t.lbOffset=t.prog.numLb;const o=t.compile(e[i]),B=t.newInst(P.MATCH);t.prog.getInst(B.i).arg=i,t.prog.patch(o.out,B.i),n.push(o.i)}let s=n[0];for(let i=1;i<n.length;i++){const o=t.newInst(P.ALT),B=t.prog.getInst(o.i);B.out=s,B.arg=n[i],s=o.i}return t.prog.start=s,t.prog.markLookbehindInsts(),t.prog}constructor(){this.prog=new Kw,this.maxInst=jB.MAX_SIZE+Rs.FIXED_INSTS,this.newInst(P.FAIL),this.lbOffset=0,this.runeCache=new Map,this.walker={leaf:e=>this.leaf(e),enter:e=>this.enter(e),child:(e,t,n)=>this.child(e,t,n),leave:(e,t)=>this.leave(e,t)}}newInst(e){if(this.prog.numInst()>=this.maxInst)throw new Zi(`${jB.ERR_LARGE}: the program needs more than ${this.maxInst-Rs.FIXED_INSTS} instructions`);return this.prog.addInst(e),new ro(this.prog.numInst()-1,new Tt,!0)}nop(){const e=this.newInst(P.NOP);return e.out=new Tt(e.i<<1,e.i<<1),e}fail(){return new ro}cap(e){const t=this.newInst(P.CAPTURE);return t.out=new Tt(t.i<<1,t.i<<1),this.prog.getInst(t.i).arg=e,this.prog.numCap<e+1&&(this.prog.numCap=e+1),t}cat(e,t){return e.i===0||t.i===0?(this.prog.patch(e.out,0),this.prog.patch(t.out,0),this.fail()):(this.prog.patch(e.out,t.i),new ro(e.i,t.out,e.nullable&&t.nullable))}alt(e,t){if(e.i===0)return t;if(t.i===0)return e;const n=this.newInst(P.ALT),s=this.prog.getInst(n.i);return s.out=e.i,s.arg=t.i,n.out=this.prog.append(e.out,t.out),n.nullable=e.nullable||t.nullable,n}loop(e,t){const n=this.newInst(P.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new Tt(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new Tt(n.i<<1|1,n.i<<1|1)),this.prog.patch(e.out,n.i),n}quest(e,t){if(e.i===0)return this.nop();const n=this.newInst(P.ALT),s=this.prog.getInst(n.i);return t?(s.arg=e.i,n.out=new Tt(n.i<<1,n.i<<1)):(s.out=e.i,n.out=new Tt(n.i<<1|1,n.i<<1|1)),n.out=this.prog.append(n.out,e.out),n}star(e,t){return e.i===0?this.nop():e.nullable?this.quest(this.plus(e,t),t):this.loop(e,t)}plus(e,t){return e.i===0?this.fail():new ro(e.i,this.loop(e,t).out,e.nullable)}empty(e){const t=this.newInst(P.EMPTY_WIDTH);return this.prog.getInst(t.i).arg=e,t.out=new Tt(t.i<<1,t.i<<1),t}rune(e,t){const n=this.newInst(P.RUNE);n.nullable=!1;const s=this.prog.getInst(n.i);return s.runes=e,t&=V.FOLD_CASE,(e.length!==1||j.simpleFold(e[0])===e[0])&&(t&=-2),s.arg=t,n.out=new Tt(n.i<<1,n.i<<1),(t&V.FOLD_CASE)===0&&e.length===1||e.length===2&&e[0]===e[1]?s.op=P.RUNE1:e.length===2&&e[0]===0&&e[1]===j.MAX_RUNE?s.op=P.RUNE_ANY:e.length===4&&e[0]===0&&e[1]===x.CODES[`
`]-1&&e[2]===x.CODES[`
`]+1&&e[3]===j.MAX_RUNE&&(s.op=P.RUNE_ANY_NOT_NL),n}lookBehind(e,t){const n=Math.sign(t)*(Math.abs(t)+this.lbOffset),s=this.newInst(P.LB_WRITE);this.prog.getInst(s.i).arg=n;const i=this.rune(Yh,0),o=this.star(i,!0),B=this.cat(o,e);this.prog.patch(B.out,s.i);const c=this.newInst(P.LB_CHECK);return this.prog.getInst(c.i).arg=n,this.prog.lbStarts.push(B.i),Math.abs(n)>this.prog.numLb&&(this.prog.numLb=Math.abs(n)),c.out=new Tt(c.i<<1,c.i<<1),c}compile(e){return Oc.walk(e,this.walker)}leaf(e){switch(e.op){case I.Op.NO_MATCH:return this.fail();case I.Op.EMPTY_MATCH:return this.nop();case I.Op.LITERAL:{if(e.runes.length===0)return this.nop();let t=null;for(let n of e.runes){let s=this.runeCache.get(n);s===void 0&&(s=new Int32Array([n]),this.runeCache.set(n,s));const i=this.rune(s,e.flags);t=t===null?i:this.cat(t,i)}return t}case I.Op.CHAR_CLASS:return this.rune(e.runes,e.flags);case I.Op.ANY_CHAR_NOT_NL:return this.rune(zw,0);case I.Op.ANY_CHAR:return this.rune(Yh,0);case I.Op.BEGIN_LINE:return this.empty(G.EMPTY_BEGIN_LINE);case I.Op.END_LINE:return this.empty(G.EMPTY_END_LINE);case I.Op.BEGIN_TEXT:return this.empty(G.EMPTY_BEGIN_TEXT);case I.Op.END_TEXT:return this.empty(G.EMPTY_END_TEXT);case I.Op.WORD_BOUNDARY:return this.empty(G.EMPTY_WORD_BOUNDARY);case I.Op.NO_WORD_BOUNDARY:return this.empty(G.EMPTY_NO_WORD_BOUNDARY);case I.Op.CONCAT:case I.Op.ALTERNATE:return this.nop();default:throw new Zi("regexp: unhandled case in compile")}}enter(e){switch(e.op){case I.Op.PLB:case I.Op.NLB:case I.Op.STAR:case I.Op.PLUS:case I.Op.QUEST:return{result:void 0,sub:null};case I.Op.CAPTURE:return{result:void 0,bra:this.cap(e.cap<<1),sub:null};case I.Op.CONCAT:case I.Op.ALTERNATE:return{result:void 0,f:null};default:throw new Zi("regexp: unhandled case in compile")}}child(e,t,n){e.op===I.Op.CONCAT?t.f=t.f===null?n:this.cat(t.f,n):e.op===I.Op.ALTERNATE?t.f=t.f===null?n:this.alt(t.f,n):t.sub=n}leave(e,t){switch(e.op){case I.Op.PLB:case I.Op.NLB:return this.lookBehind(t.sub,e.lb);case I.Op.CAPTURE:{const n=this.cap(e.cap<<1|1);return this.cat(this.cat(t.bra,t.sub),n)}case I.Op.STAR:return this.star(t.sub,(e.flags&V.NON_GREEDY)!==0);case I.Op.PLUS:return this.plus(t.sub,(e.flags&V.NON_GREEDY)!==0);case I.Op.QUEST:return this.quest(t.sub,(e.flags&V.NON_GREEDY)!==0);case I.Op.CONCAT:case I.Op.ALTERNATE:return t.f;default:throw new Zi("regexp: unhandled case in compile")}}},Ww=class Qe{static simplify(e){return e===null?null:Oc.walk(e,Qe.WALKER)}static WALKER={leaf:e=>Qe.leaf(e),enter:e=>Qe.enter(e),child:(e,t,n,s)=>Qe.child(e,t,n,s),leave:(e,t)=>Qe.leave(e,t)};static leaf(e){if(e.op===I.Op.CHAR_CLASS){if(e.runes===null)return e;if(e.runes.length===0)return new I(I.Op.NO_MATCH);if(e.runes.length===2&&e.runes[0]===0&&e.runes[1]===j.MAX_RUNE)return new I(I.Op.ANY_CHAR);if(e.runes.length===4&&e.runes[0]===0&&e.runes[1]===x.CODES[`
`]-1&&e.runes[2]===x.CODES[`
`]+1&&e.runes[3]===j.MAX_RUNE)return new I(I.Op.ANY_CHAR_NOT_NL)}return e}static enter(e){switch(e.op){case I.Op.PLB:case I.Op.NLB:case I.Op.CAPTURE:case I.Op.STAR:case I.Op.PLUS:case I.Op.QUEST:return{result:void 0,subs:null,sub:null};case I.Op.CONCAT:case I.Op.ALTERNATE:return{result:void 0,subs:[],changed:!1};case I.Op.REPEAT:return e.min===0&&e.max===0?{result:new I(I.Op.EMPTY_MATCH)}:{result:void 0,subs:null,sub:null};default:return{result:e}}}static child(e,t,n,s){if(t.subs===null){t.sub=n;return}if(n!==e.subs[s]&&(t.changed=!0),e.op===I.Op.CONCAT){if(n.op===I.Op.NO_MATCH){t.result=new I(I.Op.NO_MATCH);return}if(n.op===I.Op.EMPTY_MATCH){t.changed=!0;return}if(n.op===I.Op.CONCAT){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}else{if(n.op===I.Op.NO_MATCH){t.changed=!0;return}if(n.op===I.Op.ALTERNATE){t.changed=!0;for(let i=0;i<n.subs.length;i++)t.subs.push(n.subs[i]);return}}t.subs.push(n)}static leave(e,t){switch(e.op){case I.Op.PLB:case I.Op.NLB:case I.Op.CAPTURE:{const n=t.sub;if(n!==e.subs[0]){const s=I.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=[n],s}return e}case I.Op.CONCAT:case I.Op.ALTERNATE:if(t.changed){const n=t.subs;if(n.length===0)return new I(e.op===I.Op.CONCAT?I.Op.EMPTY_MATCH:I.Op.NO_MATCH);if(n.length===1)return n[0];const s=I.fromRegexp(e);return s.runes=new Int32Array(0),s.subs=n,s}return e;case I.Op.STAR:case I.Op.PLUS:case I.Op.QUEST:return Qe.simplify1(e.op,e.flags,t.sub,e);case I.Op.REPEAT:return Qe.simplifyRepeat(e,t.sub);default:return e}}static simplifyRepeat(e,t){if(e.max===-1){if(e.min===0)return Qe.simplify1(I.Op.STAR,e.flags,t,null);if(e.min===1)return Qe.simplify1(I.Op.PLUS,e.flags,t,null);const s=[];for(let i=0;i<e.min-1;i++)s.push(t);return s.push(Qe.simplify1(I.Op.PLUS,e.flags,t,null)),Qe.concat(s)}if(e.min===1&&e.max===1)return t;let n=null;if(e.min>0){n=[];for(let s=0;s<e.min;s++)n.push(t)}if(e.max>e.min){let s=Qe.simplify1(I.Op.QUEST,e.flags,t,null);for(let i=e.min+1;i<e.max;i++)s=Qe.simplify1(I.Op.QUEST,e.flags,Qe.concat([t,s]),null);if(n===null)return s;n.push(s)}return n!==null?Qe.concat(n):new I(I.Op.NO_MATCH)}static concat(e){const t=[];for(let s=0;s<e.length;s++){const i=e[s];if(i.op===I.Op.NO_MATCH)return new I(I.Op.NO_MATCH);if(i.op!==I.Op.EMPTY_MATCH){if(i.op===I.Op.CONCAT){for(let o=0;o<i.subs.length;o++)t.push(i.subs[o]);continue}t.push(i)}}if(t.length===0)return new I(I.Op.EMPTY_MATCH);if(t.length===1)return t[0];const n=new I(I.Op.CONCAT);return n.subs=t,n}static simplify1(e,t,n,s){if(n.op===I.Op.EMPTY_MATCH)return n;if(n.op===I.Op.NO_MATCH)return e===I.Op.PLUS?n:new I(I.Op.EMPTY_MATCH);if(e===n.op&&(t&V.NON_GREEDY)===(n.flags&V.NON_GREEDY))return n;if(s!==null&&s.op===e&&(s.flags&V.NON_GREEDY)===(t&V.NON_GREEDY)&&n===s.subs[0])return s;const i=new I(e);return i.flags=t,i.subs=[n],i}},Qw=class er{static initTest(e){const t=er.compile(e),n=new er(t.expr,t.prog,t.numSubexp,t.longest);return n.cond=t.cond,n.prefix=t.prefix,n.prefixUTF8=t.prefixUTF8,n.prefixComplete=t.prefixComplete,n.prefixRune=t.prefixRune,n.prefilter=t.prefilter,n.namedGroups=t.namedGroups,n}static compile(e){return er.compileImpl(e,V.PERL,!1)}static compilePOSIX(e){return er.compileImpl(e,V.POSIX,!0)}static compileImpl(e,t,n){let s=jB.parse(e,t);const i=s.maxCap(),o=s.namedGroups,B=jw.build(s);s=Ww.simplify(s);const c=$w.compileRegexp(s),u=new er(e,c,i,n);u.prefilter=B.type===ae.Type.NONE?null:B;const[h,d]=c.prefix();return u.prefixComplete=h,u.prefix=d,u.prefixUTF8=G.stringToUtf8ByteArray(u.prefix),u.prefix.length>0&&(u.prefixRune=u.prefix.codePointAt(0)),u.namedGroups=o,u}static match(e,t){return er.compile(e).match(t)}constructor(e,t,n=0,s=0){this.expr=e,this.prog=t,this.numSubexp=n,this.longest=s,this.cond=t.startCond(),this.prefix=null,this.prefixUTF8=null,this.prefixComplete=!1,this.prefixRune=0,this.namedGroups=Object.create(null),this.machinePool=[],this.lazyDFA=null,this.onepass=HB.compile(this.prog),this.prefilter=null}get dfa(){return this.lazyDFA===null&&(this.lazyDFA=new NC(this.prog)),this.lazyDFA}matchPrefixComplete(e,t,n,s){if((n===V.ANCHOR_START||n===V.ANCHOR_BOTH)&&t!==0)return null;let i=-1,o=-1;const B=e.prefixLength(this);if(n===V.UNANCHORED){const c=e.index(this,t);if(c<0)return null;i=t+c,o=i+B}else if(n===V.ANCHOR_BOTH){if(e.endPos()!==B||e.index(this,0)!==0)return null;i=0,o=B}else if(n===V.ANCHOR_START){if(e.index(this,0)!==0)return null;i=0,o=B}else if(n===V.ANCHOR_POS){if(e.index(this,t)!==0)return null;i=t,o=t+B}if(i<0)return null;if(s>0){const c=new Int32Array(s).fill(-1);return c[0]=i,c[1]=o,Array.from(c)}return[]}createLookbehindState(){return this.prog.numLb>0?new Pw(this.prog):null}createPrefilterState(){return this.prefilter!==null?new Jw(this.prefilter.slots):null}executeEngine(e,t,n,s,i=null,o=null){if(this.prefixComplete&&(s===0||this.numSubexp===0))return this.matchPrefixComplete(e,t,n,s);if(this.prefilter!==null&&n===V.UNANCHORED&&(t===0||o!==null)&&!this.prefilter.eval(e,t,o))return null;if(this.onepass!==null)return HB.execute(this,e,t,n,s);if(s>0)return this.prog.numLb===0&&e.endPos()<=no.maxBitStateLen(this.prog)?no.execute(this,e,t,n,s):this.doExecuteNFA(e,t,n,s,i);if(this.prog.numLb===0){const B=this.dfa.match(e,t,n);if(B!==null)return B?[]:null;if(e.endPos()<=no.maxBitStateLen(this.prog))return no.execute(this,e,t,n,s)}return this.doExecuteNFA(e,t,n,s,i)}numberOfCapturingGroups(){return this.numSubexp}numberOfInstructions(){return this.prog.numInst()}get(){return this.machinePool.length>0?this.machinePool.pop():null}reset(){this.machinePool.length=0}put(e){this.machinePool.push(e)}toString(){return this.expr}doExecuteNFA(e,t,n,s,i=null){let o=this.get();o||(o=Nw.fromRE2(this)),o.init(s);const B=o.match(e,t,n,i)?o.submatches():null;return this.put(o),B}match(e){return this.executeEngine(_e.fromUTF16(e),0,V.UNANCHORED,0)!==null}matchWithGroup(e,t,n,s,i,o=null){return e instanceof fr||(G.isByteArray(e)?e=rr.utf8(e):e=rr.utf16(e)),this.matchMachineInput(e,t,n,s,i,o)}submatches(e,t,n,s,i,o,B=null){const c=e.isUTF16Encoding()?_e.fromUTF16(e.asCharSequence(),0,n,s):_e.fromUTF8(e.asBytes(),0,n,s),u=i===V.ANCHOR_BOTH?i:V.ANCHOR_POS;return this.executeEngine(c,t,u,2*o,B)}matchMachineInput(e,t,n,s,i,o=null,B=null){if(t>n)return[!1,null];const c=e.isUTF16Encoding()?_e.fromUTF16(e.asCharSequence(),0,n):_e.fromUTF8(e.asBytes(),0,n),u=this.executeEngine(c,t,s,2*i,o,B);return u===null?[!1,null]:[!0,u]}matchUTF8(e){return this.executeEngine(_e.fromUTF8(e),0,V.UNANCHORED,0)!==null}replaceAll(e,t){return this.replaceAllFunc(e,()=>t,2*e.length+1)}replaceFirst(e,t){return this.replaceAllFunc(e,()=>t,1)}replaceAllFunc(e,t,n){let s=0,i=0,o="";const B=_e.fromUTF16(e),c=this.createLookbehindState(),u=this.createPrefilterState();let h=0;for(;i<=e.length;){const d=this.executeEngine(B,i,V.UNANCHORED,2,c,u);if(d===null||d.length===0)break;o+=e.substring(s,d[0]),(d[1]>s||d[0]===0)&&(o+=t(e.substring(d[0],d[1])),h++),s=d[1];const g=B.step(i)&7;if(i+g>d[1]?i+=g:i+1>d[1]?i++:i=d[1],h>=n)break}return o+=e.substring(s),o}pad(e){if(e===null)return null;let t=(1+this.numSubexp)*2;if(e.length<t){let n=new Array(t).fill(-1);for(let s=0;s<e.length;s++)n[s]=e[s];e=n}return e}allMatches(e,t,n=s=>s){let s=[];const i=e.endPos();t<0&&(t=i+1);let o=0,B=0,c=-1;const u=this.createLookbehindState(),h=this.createPrefilterState();for(;B<t&&o<=i;){const d=this.executeEngine(e,o,V.UNANCHORED,this.prog.numCap,u,h);if(d===null||d.length===0)break;let g=!0;if(d[1]===o){d[0]===c&&(g=!1);const D=e.step(o);D<0?o=i+1:o+=D&7}else o=d[1];c=d[1],g&&(s.push(n(this.pad(d))),B++)}return s}findUTF8(e){const t=this.executeEngine(_e.fromUTF8(e),0,V.UNANCHORED,2);return t===null?null:e.slice(t[0],t[1])}findUTF8Index(e){const t=this.executeEngine(_e.fromUTF8(e),0,V.UNANCHORED,2);return t===null?null:t.slice(0,2)}find(e){const t=this.executeEngine(_e.fromUTF16(e),0,V.UNANCHORED,2);return t===null?"":e.substring(t[0],t[1])}findIndex(e){return this.executeEngine(_e.fromUTF16(e),0,V.UNANCHORED,2)}findUTF8Submatch(e){const t=this.executeEngine(_e.fromUTF8(e),0,V.UNANCHORED,this.prog.numCap);if(t===null)return null;const n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.slice(t[2*s],t[2*s+1]));return n}findUTF8SubmatchIndex(e){return this.pad(this.executeEngine(_e.fromUTF8(e),0,V.UNANCHORED,this.prog.numCap))}findSubmatch(e){const t=this.executeEngine(_e.fromUTF16(e),0,V.UNANCHORED,this.prog.numCap);if(t===null)return null;const n=new Array(1+this.numSubexp).fill(null);for(let s=0;s<n.length;s++)2*s<t.length&&t[2*s]>=0&&(n[s]=e.substring(t[2*s],t[2*s+1]));return n}findSubmatchIndex(e){return this.pad(this.executeEngine(_e.fromUTF16(e),0,V.UNANCHORED,this.prog.numCap))}findAllUTF8(e,t){const n=this.allMatches(_e.fromUTF8(e),t,s=>e.slice(s[0],s[1]));return n.length===0?null:n}findAllUTF8Index(e,t){const n=this.allMatches(_e.fromUTF8(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAll(e,t){const n=this.allMatches(_e.fromUTF16(e),t,s=>e.substring(s[0],s[1]));return n.length===0?null:n}findAllIndex(e,t){const n=this.allMatches(_e.fromUTF16(e),t,s=>s.slice(0,2));return n.length===0?null:n}findAllUTF8Submatch(e,t){const n=this.allMatches(_e.fromUTF8(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let o=0;o<i.length;o++)s[2*o]>=0&&(i[o]=e.slice(s[2*o],s[2*o+1]));return i});return n.length===0?null:n}findAllUTF8SubmatchIndex(e,t){const n=this.allMatches(_e.fromUTF8(e),t);return n.length===0?null:n}findAllSubmatch(e,t){const n=this.allMatches(_e.fromUTF16(e),t,s=>{let i=new Array(s.length/2|0).fill(null);for(let o=0;o<i.length;o++)s[2*o]>=0&&(i[o]=e.substring(s[2*o],s[2*o+1]));return i});return n.length===0?null:n}findAllSubmatchIndex(e,t){const n=this.allMatches(_e.fromUTF16(e),t);return n.length===0?null:n}};const FC=[[9,13],[32,32],[160,160],[5760,5760],[8192,8202],[8232,8233],[8239,8239],[8287,8287],[12288,12288],[65279,65279]],Yw=r=>{const e=[];let t=0;for(const[n,s]of r)n>t&&e.push([t,n-1]),t=s+1;return t<=j.MAX_RUNE&&e.push([t,j.MAX_RUNE]),e},po=r=>`\\x{${r.toString(16).toUpperCase()}}`,LC=r=>r.map(([e,t])=>e===t?po(e):`${po(e)}-${po(t)}`).join(""),Xh=LC(FC),Xw=LC(Yw(FC)),Zw="[^\\n\\r\\x{2028}\\x{2029}]",eI="unsupported named backreference",Zh="unsupported class set syntax of the v flag";var tI=class Yt{static isHexadecimal(e){return"0"<=e&&e<="9"||"A"<=e&&e<="F"||"a"<=e&&e<="f"}static unicodeEscapeAt(e,t){if(e[t]!=="\\"||e[t+1]!=="u"||t+5>=e.length)return-1;for(let n=t+2;n<t+6;n++)if(!Yt.isHexadecimal(e[n]))return-1;return parseInt(e.substring(t+2,t+6),16)}static dotAllInGroup(e,t,n){let s=n,i=!0;for(let o=t;o<e.length;o++){const B=e[o];if(B===":")return s;if(B==="-"&&i)i=!1;else if(B==="s")s=i;else if(B!=="i"&&B!=="m")break}return n}static translate(e){let t="",n=!1,s=!1,i=!1;if(Object.prototype.toString.call(e)==="[object RegExp]"&&(e.ignoreCase&&(t+="i"),e.multiline&&(t+="m"),e.dotAll&&(t+="s"),n=!0,s=e.dotAll===!0,i=e.unicodeSets===!0,e=e.source),!G.isString(e))return e;e=G.toText(e);let o="",B=!1,c=e.length;c===0&&(o="(?:)",B=!0);let u=!1,h=0;const d=[];let g=!1,D=null,p=0;for(;p<c;){let L=e[p];if(L==="\\"){if(p+1<c)switch(L=e[p+1],L){case"\\":o+="\\\\",p+=2;continue;case"c":if(p+2<c){let $=e[p+2].charCodeAt(0);if($>=65&&$<=90||$>=97&&$<=122){let ie=$%32;o+="\\x",o+=(ie>>4).toString(16).toUpperCase(),o+=(ie&15).toString(16).toUpperCase(),p+=3,B=!0;continue}}o+="c",p+=2,B=!0;continue;case"u":if(p+2<c)if(e[p+2]==="{"){let $=p+3,ie=!1,Te=!1;for(;$<c;){const pe=e[$];if(pe==="}"){Te=!0;break}if(!Yt.isHexadecimal(pe))break;ie=!0,$++}if(Te&&ie){o+="\\x",p+=2,B=!0;continue}}else{const $=Yt.unicodeEscapeAt(e,p);if($>=0){const ie=$>=55296&&$<=56319?Yt.unicodeEscapeAt(e,p+6):-1;ie>=56320&&ie<=57343?(o+=po(($-55296<<10)+(ie-56320)+65536),p+=12):(o+="\\x{"+e.substring(p+2,p+6)+"}",p+=6),B=!0;continue}}o+="u",p+=2,B=!0;continue;case"x":{let $=!1;if(p+2<c&&e[p+2]==="{"){let ie=p+3,Te=!1,pe=!1;for(;ie<c;){const v=e[ie];if(v==="}"){pe=!0;break}if(!Yt.isHexadecimal(v))break;Te=!0,ie++}pe&&Te&&($=!0)}else p+3<c&&Yt.isHexadecimal(e[p+2])&&Yt.isHexadecimal(e[p+3])&&($=!0);$?(o+="\\x",p+=2):(o+="x",p+=2,B=!0);continue}case"s":case"S":{u?(o+=L==="s"?Xh:Xw,p+=2,e[p]==="-"&&!i&&(o+="\\-",p+=1)):(o+=(L==="s"?"[":"[^")+Xh+"]",p+=2),B=!0;continue}case"k":if(!u&&D===null){const $=e[p+2]==="<"?e.indexOf(">",p+3):-1;D=$<0?"\\k":e.substring(p,$+1)}o+="k",p+=2,B=!0;continue;case"n":case"r":case"t":case"a":case"f":case"v":case"d":case"D":case"w":case"W":case"b":case"B":case"p":case"P":case"A":case"z":case"Q":case"E":case"0":case"1":case"2":case"3":case"4":case"5":case"6":case"7":o+="\\"+L,p+=2;continue;default:{if(L==="q"&&u&&i)throw new Ce(Zh,e.substring(h));let $=e.codePointAt(p+1);if($>=48&&$<=57||$>=65&&$<=90||$>=97&&$<=122){let ie=G.charCount($);o+=e.substring(p+1,p+1+ie),p+=ie+1,B=!0}else{o+="\\";let ie=G.charCount($);o+=e.substring(p+1,p+1+ie),p+=ie+1}continue}}}else if(L==="/"){o+="\\/",p+=1,B=!0;continue}else if(L==="."&&!u&&n&&!s){o+=Zw,p+=1,B=!0;continue}else{if(u&&i&&(L==="["||(L==="-"||L==="&")&&e[p+1]===L))throw new Ce(Zh,e.substring(h));if(u&&L==="-"&&e[p+1]==="\\"&&(e[p+2]==="s"||e[p+2]==="S")){o+="\\-",p+=1,B=!0;continue}else if(L==="["){if(!u&&e[p+1]==="]"){o+="[^\\x00-\\x{10FFFF}]",p+=2,B=!0;continue}if(!u&&e[p+1]==="^"&&e[p+2]==="]"){o+="[\\x00-\\x{10FFFF}]",p+=3,B=!0;continue}u||(h=p),u=!0}else if(L==="]")u=!1;else if(!u&&L==="("){if(d.push(s),e[p+1]==="?"){if(e[p+2]==="<"&&p+3<c&&!"=!>)".includes(e[p+3])){g=!0,o+="(?P<",p+=3,B=!0;continue}s=Yt.dotAllInGroup(e,p+2,s)}}else!u&&L===")"&&d.length>0&&(s=d.pop())}let H=e.codePointAt(p),W=G.charCount(H);o+=e.substring(p,p+W),p+=W}if(g&&D!==null)throw new Ce(eI,D);const N=B?o:e;return t.length>0?`(?${t})${N}`:N}};const ef=(r,e)=>{const t=r.matchArray();return t.index=r.start(0),t.input=e,t.groups=r.namedGroupsObject(),t};var Fc=class Mt{static CASE_INSENSITIVE=At.CASE_INSENSITIVE;static DOTALL=At.DOTALL;static MULTILINE=At.MULTILINE;static DISABLE_UNICODE_GROUPS=At.DISABLE_UNICODE_GROUPS;static LONGEST_MATCH=At.LONGEST_MATCH;static LOOKBEHINDS=At.LOOKBEHINDS;static quote(e){return G.quoteMeta(e)}static quoteReplacement(e,t=!1){return Th.quoteReplacement(e,t)}static translateRegExp(e){return tI.translate(e)}static compile(e,t=0){G.checkPattern(e),G.checkFlags(t),e=G.toText(e);let n=e;(t&Mt.CASE_INSENSITIVE)!==0&&(n=`(?i)${n}`),(t&Mt.DOTALL)!==0&&(n=`(?s)${n}`),(t&Mt.MULTILINE)!==0&&(n=`(?m)${n}`);let s=V.PERL;(t&Mt.DISABLE_UNICODE_GROUPS)!==0&&(s&=-129),(t&Mt.LOOKBEHINDS)!==0&&(s|=V.LOOKBEHIND);const i=new Mt(e,t);return i.re2Input=Qw.compileImpl(n,s,(t&Mt.LONGEST_MATCH)!==0),i}static matches(e,t){return Mt.compile(e).testExact(t)}static initTest(e,t,n){if(e==null)throw new Error("pattern is null");if(n==null)throw new Error("re2 is null");const s=new Mt(e,t);return s.re2Input=n,s}constructor(e,t){this.patternInput=e,this.flagsInput=t,this.re2Input=null}reset(){this.re2Input.reset()}flags(){return this.flagsInput}pattern(){return this.patternInput}re2(){return this.re2Input}matches(e){return this.testExact(e)}matcher(e){return G.isByteArray(e)&&(e=rr.utf8(e)),new Th(this,e)}test(e){return G.isByteArray(e)?this.re2Input.matchUTF8(e):this.re2Input.match(e)}testExact(e){const t=G.isByteArray(e)?_e.fromUTF8(e):_e.fromUTF16(e);return this.re2Input.executeEngine(t,0,V.ANCHOR_BOTH,0)!==null}exec(e){const t=this.matcher(e);return t.find()?ef(t,e):null}split(e,t=0){if(!Number.isInteger(t))throw new TypeError(`The limit must be an integer, not ${typeof t=="number"?t:G.typeName(t)}`);const n=this.matcher(e),s=[];let i=0,o=0;for(;n.find();){if(o===0&&n.end()===0){o=n.end();continue}if(t>0&&s.length===t-1)break;if(o===n.start()){if(t===0){i+=1,o=n.end();continue}}else for(;i>0;)s.push(""),i-=1;s.push(n.substring(o,n.start())),o=n.end()}if(t===0&&o!==n.inputLength()){for(;i>0;)s.push(""),i-=1;s.push(n.substring(o,n.inputLength()))}return(t!==0||s.length===0&&!(o===n.inputLength()&&o>0))&&s.push(n.substring(o,n.inputLength())),s}*matchAll(e){const t=this.matcher(e);for(;t.find();)yield ef(t,e)}toString(){return this.patternInput}programSize(){return this.re2Input.numberOfInstructions()}groupCount(){return this.re2Input.numberOfCapturingGroups()}namedGroups(){return this.re2Input.namedGroups}equals(e){return this===e?!0:e===null||this.constructor!==e.constructor?!1:this.flagsInput===e.flagsInput&&this.patternInput===e.patternInput}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ns="13.5.0";function nI(r){ns=r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const dr=new ta("@firebase/firestore");function Nr(){return dr.logLevel}function K(r,...e){if(dr.logLevel<=le.DEBUG){const t=e.map(Lc);dr.debug(`Firestore (${ns}): ${r}`,...t)}}function cn(r,...e){if(dr.logLevel<=le.ERROR){const t=e.map(Lc);dr.error(`Firestore (${ns}): ${r}`,...t)}}function xt(r,...e){if(dr.logLevel<=le.WARN){const t=e.map(Lc);dr.warn(`Firestore (${ns}): ${r}`,...t)}}function Lc(r){if(typeof r=="string")return r;try{return(function(t){return JSON.stringify(t)})(r)}catch{return r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Z(r,e,t){let n="Unexpected state";typeof e=="string"?n=e:t=e,xC(r,n,t)}function xC(r,e,t){let n=`FIRESTORE (${ns}) INTERNAL ASSERTION FAILED: ${e} (ID: ${r.toString(16)})`;if(t!==void 0)try{n+=" CONTEXT: "+JSON.stringify(t)}catch{n+=" CONTEXT: "+t}throw cn(n),new Error(n)}function Y(r,e,t,n){let s="Unexpected state";typeof t=="string"?s=t:n=t,r||xC(e,s,n)}function oe(r,e){return r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function rI(r){const e=typeof self<"u"&&(self.crypto||self.msCrypto),t=new Uint8Array(r);if(e&&typeof e.getRandomValues=="function")e.getRandomValues(t);else for(let n=0;n<r;n++)t[n]=Math.floor(256*Math.random());return t}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class xc{static newId(){const e="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",t=62*Math.floor(4.129032258064516);let n="";for(;n.length<20;){const s=rI(40);for(let i=0;i<s.length;++i)n.length<20&&s[i]<t&&(n+=e.charAt(s[i]%62))}return n}}function ce(r,e){return r<e?-1:r>e?1:0}function Qs(r,e){const t=Math.min(r.length,e.length);for(let n=0;n<t;n++){const s=r.charAt(n),i=e.charAt(n);if(s!==i)return pB(s)===pB(i)?ce(s,i):pB(s)?1:-1}return ce(r.length,e.length)}const sI=55296,iI=57343;function pB(r){const e=r.charCodeAt(0);return e>=sI&&e<=iI}function Kr(r,e,t){return r.length===e.length&&r.every((n,s)=>t(n,e[s]))}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class we{constructor(e,t){this.comparator=e,this.root=t||qe.EMPTY}insert(e,t){return new we(this.comparator,this.root.insert(e,t,this.comparator).copy(null,null,qe.BLACK,null,null))}remove(e){return new we(this.comparator,this.root.remove(e,this.comparator).copy(null,null,qe.BLACK,null,null))}get(e){let t=this.root;for(;!t.isEmpty();){const n=this.comparator(e,t.key);if(n===0)return t.value;n<0?t=t.left:n>0&&(t=t.right)}return null}indexOf(e){let t=0,n=this.root;for(;!n.isEmpty();){const s=this.comparator(e,n.key);if(s===0)return t+n.left.size;s<0?n=n.left:(t+=n.left.size+1,n=n.right)}return-1}isEmpty(){return this.root.isEmpty()}get size(){return this.root.size}minKey(){return this.root.minKey()}maxKey(){return this.root.maxKey()}inorderTraversal(e){return this.root.inorderTraversal(e)}forEach(e){this.inorderTraversal((t,n)=>(e(t,n),!1))}toString(){const e=[];return this.inorderTraversal((t,n)=>(e.push(`${t}:${n}`),!1)),`{${e.join(", ")}}`}reverseTraversal(e){return this.root.reverseTraversal(e)}getIterator(){return new so(this.root,null,this.comparator,!1)}getIteratorFrom(e){return new so(this.root,e,this.comparator,!1)}getReverseIterator(){return new so(this.root,null,this.comparator,!0)}getReverseIteratorFrom(e){return new so(this.root,e,this.comparator,!0)}}class so{constructor(e,t,n,s){this.isReverse=s,this.nodeStack=[];let i=1;for(;!e.isEmpty();)if(i=t?n(e.key,t):1,t&&s&&(i*=-1),i<0)e=this.isReverse?e.left:e.right;else{if(i===0){this.nodeStack.push(e);break}this.nodeStack.push(e),e=this.isReverse?e.right:e.left}}getNext(){let e=this.nodeStack.pop();const t={key:e.key,value:e.value};if(this.isReverse)for(e=e.left;!e.isEmpty();)this.nodeStack.push(e),e=e.right;else for(e=e.right;!e.isEmpty();)this.nodeStack.push(e),e=e.left;return t}hasNext(){return this.nodeStack.length>0}peek(){if(this.nodeStack.length===0)return null;const e=this.nodeStack[this.nodeStack.length-1];return{key:e.key,value:e.value}}}class qe{constructor(e,t,n,s,i){this.key=e,this.value=t,this.color=n??qe.RED,this.left=s??qe.EMPTY,this.right=i??qe.EMPTY,this.size=this.left.size+1+this.right.size}copy(e,t,n,s,i){return new qe(e??this.key,t??this.value,n??this.color,s??this.left,i??this.right)}isEmpty(){return!1}inorderTraversal(e){return this.left.inorderTraversal(e)||e(this.key,this.value)||this.right.inorderTraversal(e)}reverseTraversal(e){return this.right.reverseTraversal(e)||e(this.key,this.value)||this.left.reverseTraversal(e)}min(){return this.left.isEmpty()?this:this.left.min()}minKey(){return this.min().key}maxKey(){return this.right.isEmpty()?this.key:this.right.maxKey()}insert(e,t,n){let s=this;const i=n(e,s.key);return s=i<0?s.copy(null,null,null,s.left.insert(e,t,n),null):i===0?s.copy(null,t,null,null,null):s.copy(null,null,null,null,s.right.insert(e,t,n)),s.fixUp()}removeMin(){if(this.left.isEmpty())return qe.EMPTY;let e=this;return e.left.isRed()||e.left.left.isRed()||(e=e.moveRedLeft()),e=e.copy(null,null,null,e.left.removeMin(),null),e.fixUp()}remove(e,t){let n,s=this;if(t(e,s.key)<0)s.left.isEmpty()||s.left.isRed()||s.left.left.isRed()||(s=s.moveRedLeft()),s=s.copy(null,null,null,s.left.remove(e,t),null);else{if(s.left.isRed()&&(s=s.rotateRight()),s.right.isEmpty()||s.right.isRed()||s.right.left.isRed()||(s=s.moveRedRight()),t(e,s.key)===0){if(s.right.isEmpty())return qe.EMPTY;n=s.right.min(),s=s.copy(n.key,n.value,null,null,s.right.removeMin())}s=s.copy(null,null,null,null,s.right.remove(e,t))}return s.fixUp()}isRed(){return this.color}fixUp(){let e=this;return e.right.isRed()&&!e.left.isRed()&&(e=e.rotateLeft()),e.left.isRed()&&e.left.left.isRed()&&(e=e.rotateRight()),e.left.isRed()&&e.right.isRed()&&(e=e.colorFlip()),e}moveRedLeft(){let e=this.colorFlip();return e.right.left.isRed()&&(e=e.copy(null,null,null,null,e.right.rotateRight()),e=e.rotateLeft(),e=e.colorFlip()),e}moveRedRight(){let e=this.colorFlip();return e.left.left.isRed()&&(e=e.rotateRight(),e=e.colorFlip()),e}rotateLeft(){const e=this.copy(null,null,qe.RED,null,this.right.left);return this.right.copy(null,null,this.color,e,null)}rotateRight(){const e=this.copy(null,null,qe.RED,this.left.right,null);return this.left.copy(null,null,this.color,null,e)}colorFlip(){const e=this.left.copy(null,null,!this.left.color,null,null),t=this.right.copy(null,null,!this.right.color,null,null);return this.copy(null,null,!this.color,e,t)}checkMaxDepth(){const e=this.check();return Math.pow(2,e)<=this.size+1}check(){if(this.isRed()&&this.left.isRed())throw Z(43730,{key:this.key,value:this.value});if(this.right.isRed())throw Z(14113,{key:this.key,value:this.value});const e=this.left.check();if(e!==this.right.check())throw Z(27949);return e+(this.isRed()?0:1)}}qe.EMPTY=null,qe.RED=!0,qe.BLACK=!1;qe.EMPTY=new class{constructor(){this.size=0}get key(){throw Z(57766)}get value(){throw Z(16141)}get color(){throw Z(16727)}get left(){throw Z(29726)}get right(){throw Z(36894)}copy(e,t,n,s,i){return this}insert(e,t,n){return new qe(e,t)}remove(e,t){return this}isEmpty(){return!0}inorderTraversal(e){return!1}reverseTraversal(e){return!1}minKey(){return null}maxKey(){return null}isRed(){return!1}checkMaxDepth(){return!0}check(){return 0}};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Pe{constructor(e){this.comparator=e,this.data=new we(this.comparator)}has(e){return this.data.get(e)!==null}first(){return this.data.minKey()}last(){return this.data.maxKey()}get size(){return this.data.size}indexOf(e){return this.data.indexOf(e)}forEach(e){this.data.inorderTraversal((t,n)=>(e(t),!1))}forEachInRange(e,t){const n=this.data.getIteratorFrom(e[0]);for(;n.hasNext();){const s=n.getNext();if(this.comparator(s.key,e[1])>=0)return;t(s.key)}}forEachWhile(e,t){let n;for(n=t!==void 0?this.data.getIteratorFrom(t):this.data.getIterator();n.hasNext();)if(!e(n.getNext().key))return}firstAfterOrEqual(e){const t=this.data.getIteratorFrom(e);return t.hasNext()?t.getNext().key:null}getIterator(){return new tf(this.data.getIterator())}getIteratorFrom(e){return new tf(this.data.getIteratorFrom(e))}add(e){return this.copy(this.data.remove(e).insert(e,!0))}delete(e){return this.has(e)?this.copy(this.data.remove(e)):this}isEmpty(){return this.data.isEmpty()}unionWith(e){let t=this;return t.size<e.size&&(t=e,e=this),e.forEach(n=>{t=t.add(n)}),t}isEqual(e){if(!(e instanceof Pe)||this.size!==e.size)return!1;const t=this.data.getIterator(),n=e.data.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=n.getNext().key;if(this.comparator(s,i)!==0)return!1}return!0}toArray(){const e=[];return this.forEach(t=>{e.push(t)}),e}toString(){const e=[];return this.forEach(t=>e.push(t)),"SortedSet("+e.toString()+")"}copy(e){const t=new Pe(this.comparator);return t.data=e,t}}class tf{constructor(e){this.iter=e}getNext(){return this.iter.getNext().key}hasNext(){return this.iter.hasNext()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const M={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class z extends yt{constructor(e,t){super(e,t),this.code=e,this.message=t,this.toString=()=>`${this.name}: [code=${this.code}]: ${this.message}`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qr="__name__";class Gt{constructor(e,t,n){t===void 0?t=0:t>e.length&&Z(637,{offset:t,range:e.length}),n===void 0?n=e.length-t:n>e.length-t&&Z(1746,{length:n,range:e.length-t}),this.segments=e,this.offset=t,this.len=n}get length(){return this.len}isEqual(e){return Gt.comparator(this,e)===0}child(e){const t=this.segments.slice(this.offset,this.limit());return e instanceof Gt?e.forEach(n=>{t.push(n)}):t.push(e),this.construct(t)}limit(){return this.offset+this.length}popFirst(e){return e=e===void 0?1:e,this.construct(this.segments,this.offset+e,this.length-e)}popLast(){return this.construct(this.segments,this.offset,this.length-1)}firstSegment(){return this.segments[this.offset]}lastSegment(){return this.get(this.length-1)}get(e){return this.segments[this.offset+e]}isEmpty(){return this.length===0}isPrefixOf(e){if(e.length<this.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}isImmediateParentOf(e){if(this.length+1!==e.length)return!1;for(let t=0;t<this.length;t++)if(this.get(t)!==e.get(t))return!1;return!0}forEach(e){for(let t=this.offset,n=this.limit();t<n;t++)e(this.segments[t])}toArray(){return this.segments.slice(this.offset,this.limit())}static comparator(e,t){const n=Math.min(e.length,t.length);for(let s=0;s<n;s++){const i=Gt.compareSegments(e.get(s),t.get(s));if(i!==0)return i}return ce(e.length,t.length)}static compareSegments(e,t){const n=Gt.isNumericId(e),s=Gt.isNumericId(t);return n&&!s?-1:!n&&s?1:n&&s?Gt.extractNumericId(e).compare(Gt.extractNumericId(t)):Qs(e,t)}static isNumericId(e){return e.startsWith("__id")&&e.endsWith("__")}static extractNumericId(e){return Rn.fromString(e.substring(4,e.length-2))}}class me extends Gt{construct(e,t,n){return new me(e,t,n)}canonicalString(){return this.toArray().join("/")}toString(){return this.canonicalString()}toStringWithLeadingSlash(){return`/${this.canonicalString()}`}toUriEncodedString(){return this.toArray().map(encodeURIComponent).join("/")}static fromString(...e){const t=[];for(const n of e){if(n.indexOf("//")>=0)throw new z(M.INVALID_ARGUMENT,`Invalid segment (${n}). Paths must not contain // in them.`);t.push(...n.split("/").filter(s=>s.length>0))}return new me(t)}static emptyPath(){return new me([])}}const oI=/^[_a-zA-Z][_a-zA-Z0-9]*$/;let Dt=class Or extends Gt{construct(e,t,n){return new Or(e,t,n)}static isValidIdentifier(e){return oI.test(e)}canonicalString(){return this.toArray().map(e=>(e=e.replace(/\\/g,"\\\\").replace(/`/g,"\\`"),Or.isValidIdentifier(e)||(e="`"+e+"`"),e)).join(".")}toString(){return this.canonicalString()}isKeyField(){return this.length===1&&this.get(0)===qr}static keyField(){return new Or([qr])}static fromServerFormat(e){const t=[];let n="",s=0;const i=()=>{if(n.length===0)throw new z(M.INVALID_ARGUMENT,`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`);t.push(n),n=""};let o=!1;for(;s<e.length;){const B=e[s];if(B==="\\"){if(s+1===e.length)throw new z(M.INVALID_ARGUMENT,"Path has trailing escape character: "+e);const c=e[s+1];if(c!=="\\"&&c!=="."&&c!=="`")throw new z(M.INVALID_ARGUMENT,"Path has invalid escape sequence: "+e);n+=c,s+=2}else B==="`"?(o=!o,s++):B!=="."||o?(n+=B,s++):(i(),s++)}if(i(),o)throw new z(M.INVALID_ARGUMENT,"Unterminated ` in path: "+e);return new Or(t)}static emptyPath(){return new Or([])}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ft{constructor(e){this.fields=e,e.sort(Dt.comparator)}static empty(){return new Ft([])}unionWith(e){let t=new Pe(Dt.comparator);for(const n of this.fields)t=t.add(n);for(const n of e)t=t.add(n);return new Ft(t.toArray())}covers(e){for(const t of this.fields)if(t.isPrefixOf(e))return!0;return!1}isEqual(e){return Kr(this.fields,e.fields,(t,n)=>t.isEqual(n))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Cr(r){let e=0;for(const t in r)Object.prototype.hasOwnProperty.call(r,t)&&e++;return e}function _r(r,e){for(const t in r)Object.prototype.hasOwnProperty.call(r,t)&&e(t,r[t])}function aI(r,e){const t=[];for(const n in r)Object.prototype.hasOwnProperty.call(r,n)&&t.push(e(r[n],n,r));return t}function kC(r){for(const e in r)if(Object.prototype.hasOwnProperty.call(r,e))return!1;return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ee{constructor(e){this.path=e}static fromPath(e){return new ee(me.fromString(e))}static fromName(e){return new ee(me.fromString(e).popFirst(5))}static empty(){return new ee(me.emptyPath())}get collectionGroup(){return this.path.popLast().lastSegment()}hasCollectionId(e){return this.path.length>=2&&this.path.get(this.path.length-2)===e}getCollectionGroup(){return this.path.get(this.path.length-2)}getCollectionPath(){return this.path.popLast()}isEqual(e){return e!==null&&me.comparator(this.path,e.path)===0}toString(){return this.path.toString()}static comparator(e,t){return me.comparator(e.path,t.path)}static isDocumentKey(e){return e.length%2==0}static fromSegments(e){return new ee(new me(e.slice()))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function BI(r,e,t){if(!t)throw new z(M.INVALID_ARGUMENT,`Function ${r}() cannot be called with an empty ${e}.`)}function cI(r,e,t,n){if(e===!0&&n===!0)throw new z(M.INVALID_ARGUMENT,`${r} and ${t} cannot be used together.`)}function nf(r){if(!ee.isDocumentKey(r))throw new z(M.INVALID_ARGUMENT,`Invalid document reference. Document references must have an even number of segments, but ${r} has ${r.length}.`)}function wi(r){return typeof r=="object"&&r!==null&&(Object.getPrototypeOf(r)===Object.prototype||Object.getPrototypeOf(r)===null)}function kc(r){if(r===void 0)return"undefined";if(r===null)return"null";if(typeof r=="string")return r.length>20&&(r=`${r.substring(0,20)}...`),JSON.stringify(r);if(typeof r=="number"||typeof r=="boolean")return""+r;if(typeof r=="object"){if(r instanceof Array)return"an array";{const e=(function(n){return n.constructor?n.constructor.name:null})(r);return e?`a custom ${e} object`:"an object"}}return typeof r=="function"?"a function":Z(12329,{type:typeof r})}function pr(r,e){if("_delegate"in r&&(r=r._delegate),!(r instanceof e)){if(e.name===r.constructor.name)throw new z(M.INVALID_ARGUMENT,"Type does not match the expected instance. Did you pass a reference from a different Firestore SDK?");{const t=kc(r);throw new z(M.INVALID_ARGUMENT,`Expected type '${e.name}', but it was: ${t}`)}}return r}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function be(r,e){const t={typeString:r};return e&&(t.value=e),t}function Ii(r,e){if(!wi(r))throw new z(M.INVALID_ARGUMENT,"JSON must be an object");let t;for(const n in e)if(e[n]){const s=e[n].typeString,i="value"in e[n]?{value:e[n].value}:void 0,o=e[n].optional;if(!(n in r)){if(o)continue;t=`JSON missing required field: '${n}'`;break}const B=r[n];if(s&&typeof B!==s){t=`JSON field '${n}' must be a ${s}.`;break}if(i!==void 0&&B!==i.value){t=`Expected '${n}' field to equal '${i.value}'`;break}}if(t)throw new z(M.INVALID_ARGUMENT,t);return!0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rf=-62135596800,sf=1e6;class ge{static now(){return ge.fromMillis(Date.now())}static fromDate(e){return ge.fromMillis(e.getTime())}static fromMillis(e){const t=Math.floor(e/1e3),n=Math.floor((e-1e3*t)*sf);return new ge(t,n)}static fromInstant(e){if(!e||typeof e.i!="bigint")throw new z(M.INVALID_ARGUMENT,"Invalid Temporal.Instant object provided.");return ge._fromEpochNanoseconds(e.i)}static _fromEpochNanoseconds(e){let t,n;if(e>=0n)t=Number(e/1000000000n),n=Number(e%1000000000n);else{const s=e%1000000000n;s===0n?(t=Number(e/1000000000n),n=0):(t=Number(e/1000000000n-1n),n=Number(s+1000000000n))}return new ge(t,n)}constructor(e,t){if(this.seconds=e,this.nanoseconds=t,t<0)throw new z(M.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(t>=1e9)throw new z(M.INVALID_ARGUMENT,"Timestamp nanoseconds out of range: "+t);if(e<rf)throw new z(M.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e);if(e>=253402300800)throw new z(M.INVALID_ARGUMENT,"Timestamp seconds out of range: "+e)}toDate(){return new Date(this.toMillis())}toMillis(){return 1e3*this.seconds+this.nanoseconds/sf}toInstant(){if(typeof Temporal>"u"||!Temporal.Instant)throw new z(M.FAILED_PRECONDITION,"The Temporal object is not available in the current environment.");const e=1000000000n*BigInt(this.seconds)+BigInt(this.nanoseconds);return Temporal.Instant.__PRIVATE_fromEpochNanoseconds(e)}_compareTo(e){return this.seconds===e.seconds?ce(this.nanoseconds,e.nanoseconds):ce(this.seconds,e.seconds)}isEqual(e){return e.seconds===this.seconds&&e.nanoseconds===this.nanoseconds}toString(){return"Timestamp(seconds="+this.seconds+", nanoseconds="+this.nanoseconds+")"}toJSON(){return{type:ge._jsonSchemaVersion,seconds:this.seconds,nanoseconds:this.nanoseconds}}static fromJSON(e){if(Ii(e,ge._jsonSchema))return new ge(e.seconds,e.nanoseconds)}valueOf(){const e=this.seconds-rf;return String(e).padStart(12,"0")+"."+String(this.nanoseconds).padStart(9,"0")}}ge._jsonSchemaVersion="firestore/timestamp/1.0",ge._jsonSchema={type:be("string",ge._jsonSchemaVersion),seconds:be("number"),nanoseconds:be("number")};/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class VC extends Error{constructor(){super(...arguments),this.name="Base64DecodeError"}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ie{constructor(e){this.binaryString=e}static fromBase64String(e){const t=(function(s){try{return atob(s)}catch(i){throw typeof DOMException<"u"&&i instanceof DOMException?new VC("Invalid base64 string: "+i):i}})(e);return new Ie(t)}static fromUint8Array(e){const t=(function(s){let i="";for(let o=0;o<s.length;++o)i+=String.fromCharCode(s[o]);return i})(e);return new Ie(t)}[Symbol.iterator](){let e=0;return{next:()=>e<this.binaryString.length?{value:this.binaryString.charCodeAt(e++),done:!1}:{value:void 0,done:!0}}}toBase64(){return(function(t){return btoa(t)})(this.binaryString)}toUint8Array(){return(function(t){const n=new Uint8Array(t.length);for(let s=0;s<t.length;s++)n[s]=t.charCodeAt(s);return n})(this.binaryString)}approximateByteSize(){return 2*this.binaryString.length}compareTo(e){return ce(this.binaryString,e.binaryString)}isEqual(e){return this.binaryString===e.binaryString}}Ie.EMPTY_BYTE_STRING=new Ie("");const uI=new RegExp(/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d(?:\.(\d+))?Z$/);function Fn(r){if(Y(!!r,39018),typeof r=="string"){let e=0;const t=uI.exec(r);if(Y(!!t,46558,{timestamp:r}),t[1]){let s=t[1];s=(s+"000000000").substr(0,9),e=Number(s)}const n=new Date(r);return{seconds:Math.floor(n.getTime()/1e3),nanos:e}}return{seconds:ve(r.seconds),nanos:ve(r.nanos)}}function ve(r){return typeof r=="number"?r:typeof r=="string"?Number(r):0}function gr(r){return typeof r=="string"?Ie.fromBase64String(r):Ie.fromUint8Array(r)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const MC="server_timestamp",GC="__type__",UC="__previous_value__",HC="__local_write_time__";function Vc(r){return(r?.mapValue?.fields||{})[GC]?.stringValue===MC}function Ti(r){const e=r.mapValue.fields[UC];return Vc(e)?Ti(e):e}function zr(r){const e=Fn(r.mapValue.fields[HC].timestampValue);return new ge(e.seconds,e.nanos)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lI{constructor(e,t,n,s,i,o,B,c,u,h,d,g,D){this.databaseId=e,this.appId=t,this.persistenceKey=n,this.host=s,this.ssl=i,this.forceLongPolling=o,this.autoDetectLongPolling=B,this.longPollingOptions=c,this.useFetchStreams=u,this.isUsingEmulator=h,this.apiKey=d,this._customHeaders=g,this.grpcFlowControlWindow=D}}const Oo="(default)";class Ys{constructor(e,t){this.projectId=e,this.database=t||Oo}static empty(){return new Ys("","")}get isDefaultDatabase(){return this.database===Oo}isEqual(e){return e instanceof Ys&&e.projectId===this.projectId&&e.database===this.database}}function hI(r,e){if(!Object.prototype.hasOwnProperty.apply(r.options,["projectId"]))throw new z(M.INVALID_ARGUMENT,'"projectId" not provided in firebase.initializeApp.');return new Ys(r.options.projectId,e)}/**
 * Copyright 2021 M.Vokhmentsev
 *
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class te{constructor(){this.exponent=0,this.u=0n,this.l=0n,this.h=new Array(4).fill(0n),this.T=new Array(6).fill(0n),this.P=new Array(6).fill(0n),this.I=new Array(6).fill(0n),this.R=new Array(12).fill(0n)}static A(e,t){let n=new te;return n.parse(e,t),n}parse(e,t){t+=e.length-1,this.exponent=0,this.u=0n,this.l=0n;let n=this.I,s=this.V(e,n);if(s==0&&this.isEmpty(n)||(t+=s)<te.m)return;if(t>te.p)return void(this.exponent=Number(te.S));let i=this.v(t,n);this.D(t,i,n)}V(e,t){for(let i=0;i<6;i++)t[i]=0n;let n=0;for(;n<e.length&&e[n]==0;)n+=1;if(n==e.length)return 0;let s=-n;if(e.length-n>te.C){let i=e[te.C]>=5,o=new Array(te.C).fill(0);for(let B=0;B<te.C;B++)o[B]=e[B+n];i&&(s+=this.F(o)),e=o,n=0}for(let i=e.length-1;i>=n;i--)t[0]|=BigInt(e[i])<<32n,this.O(t);return s}O(e){let t=e.length;for(let n=0;n<t;n++){let s=e[n]%10n;e[n]=e[n]/10n,n+1<t&&(e[n+1]+=s<<32n)}}isEmpty(e){for(let t=0;t<e.length;t++)if(e[t]!=0n)return!1;return!0}F(e){for(let t=e.length-1;t>=0;t--){if(e[t]!=9)return e[t]=e[t]+1,0;e[t]=0}return e[0]=1,1}v(e,t){let n=t[0]<<31n|t[1]>>1n,s=Number(n)/te.M;return Math.floor(Number(e)*te.N+this.log2(s))}log2(e){return te.B*Math.log(e)}D(e,t,n){let s=this.h;this.L(-t,s);let i=this.R;this.$(n,s,i),this.U(i),BigInt(s[0])!=BigInt(-e)&&this.U(i),t+=this.k(i),(t+=te.q)<=0||(t+=this.K(i),BigInt(t)>=te.S?this.exponent=Number(te.S):(this.exponent=Number(t),this.u=(i[0]<<32n)+i[1]&0xffffffffffffffffn,this.l=(i[2]<<32n)+i[3]&0xffffffffffffffffn))}L(e,t){if(e==0)return void this.W(te.G[0],t);let n=te.G;e<0&&(e=-e,n=te.j);let s=te.H,i=32,o=!0;for(;e>0;)e>=s&&(o?(this.W(n[i],t),o=!1):this.J(t,n[i],t),e-=s),i-=1,s*=.5}W(e,t){for(let n=0;n<t.length;n++)t[n]=e[n]}J(e,t,n){this.Y(e,t,this.R);let s=this.Z(this.R);this.X(this.R,n),n[0]=e[0]+t[0]+BigInt(s)}Y(e,t,n){for(let s=0;s<n.length;s++)n[s]=0n;this.ee(e,this.T),this.ee(t,this.P);for(let s=5;s>=0;s--)for(let i=5;i>=0;i--){let o=this.T[s]*this.P[i];n[i+s+1]=n[i+s+1]+(o&te.te)&0xffffffffffffffffn,n[i+s]=n[i+s]+(o>>32n)&0xffffffffffffffffn}for(let s=11;s>=1;s--)n[s-1]=n[s-1]+(n[s]>>32n)&0xffffffffffffffffn,n[s]&=te.te}Z(e){let t=0;for(;this.ne(e);)this.U(e),t-=1;return t}ne(e){if(e[0]<0x19999999n)return!0;if(e[0]>0x19999999n)return!1;for(let t=1;t<e.length;t++){if(e[t]<0x99999999n)return!0;if(e[t]>0x99999999n)return!1}return!1}$(e,t,n){for(let o=0;o<n.length;o++)n[o]=0n;let s=this.P;this.ee(t,s);let i=e.length;for(let o=i-1;o>=0;o--)for(let B=i-1;B>=0;B--){let c=e[o]*s[B];n[B+o+1]=n[B+o+1]+(c&te.te)&0xffffffffffffffffn,n[B+o]=n[B+o]+(c>>32n)&0xffffffffffffffffn}for(let o=11;o>=1;o--)n[o-1]=n[o-1]+(n[o]>>32n)&0xffffffffffffffffn,n[o]&=te.te}U(e){let t=e.length-1;e[0]&=te.te,e[t]*=10n;for(let n=t-1;n>=0;n--)e[n]=10n*e[n]+(e[n+1]>>32n)&0xffffffffffffffffn,e[n+1]&=te.te}k(e){let t=31-te.re(e[0]);return t!=0&&this.ie(e,t),t}K(e){return this.se(e,5,100n),this.se(e,4,0x80000000n),(e[0]&te._e<<1n)!=0n?(this.ie(e,1),1):0}X(e,t){t[1]=(e[0]<<32n)+e[1],t[2]=(e[2]<<32n)+e[3],t[3]=(e[4]<<32n)+e[5]}ee(e,t){t[0]=e[1]>>32n,t[1]=e[1]&te.te,t[2]=e[2]>>32n,t[3]=e[2]&te.te,t[4]=e[3]>>32n,t[5]=e[3]&te.te}ie(e,t){let n=e.length-1,s=BigInt(32-Math.abs(t));if(t>0){let i=BigInt(t);for(let o=n+1-1;o>=1;o--)e[o]=e[o]>>i|e[o-1]<<s&te.te;e[0]=e[0]>>i}else if(t<0){let i=BigInt(-t);e[0]=0xffffffffffffffffn&(e[0]<<i|e[1]>>s);for(let o=1;o<n;o++)e[o]=0xffffffffffffffffn&(e[o]<<i&te.te|e[o+1]>>s);e[n]=e[n]<<i&te.te}}se(e,t,n){let s=t;e[s]=e[s]+n&0xffffffffffffffffn;for(let i=s+1-1;i>=1&&(e[i]&te._e)!=0n;i--)e[i]&=te.te,e[i-1]+=1n}static re(e){let t=Number(e>>32n);return t==0?32+Math.clz32(Number(BigInt.asUintN(32,e))):Math.clz32(t)}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Ue,kr,KB,go,mo,Ss;te.C=59,te.p=646456993,te.m=-646457032,te.M=0xccccccccccccd00,te.oe=0x8000000000000000n,te.H=2147483648,te.te=0x00000000ffffffffn,te._e=0xffffffff00000000n,te.N=Math.log(10)/Math.log(2),te.B=1/Math.log(2),te.q=2147483647,te.S=0xffffffffn,te.G=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[1n,0x3333333333333333n,0x3333333333333333n,0x3333333333333334n],[1n,0x6666666666666666n,0x6666666666666666n,0x6666666666666667n],[2n,0x28f5c28f5c28f5c2n,0x8f5c28f5c28f5c28n,0xf5c28f5c28f5c290n],[3n,0x4189374bc6a7ef9dn,0xb22d0e5604189374n,0xbc6a7ef9db22d0e6n],[5n,0xa7c5ac471b478423n,0x0fcf80dc33721d53n,0xcddd6e04c0592104n],[10n,0x6df37f675ef6eadfn,0x5ab9a2072d44268dn,0x97df837e6748956en],[20n,0x2f394219248446ban,0xa23d2ec729af3d61n,0x0607aa0167dd94cbn],[39n,0x571cbec554b60dbbn,0xd5f64baf0506840dn,0x451db70d5904029bn],[78n,0x1da48ce468e7c702n,0x6520247d3556476dn,0x1469caf6db224cfan],[155n,0x2252f0e5b39769dcn,0x9ae2eea30ca3ade0n,0xeeaa3c08dfe84e30n],[309n,0x2e055c9a3f6ba793n,0x16583a816eb60a59n,0x22c4b0826cf1ebf7n],[617n,0x52bb45e9cf23f17fn,0x7688c07606e50364n,0xb34479aa9d449a57n],[1234n,0x1abc81c8ff5f846cn,0x8f5e3c9853e38c97n,0x45060097f3bf9296n],[2467n,0x1bec53b510daa7b4n,0x48369ed77dbb0eb1n,0x3b05587b2187b41en],[4933n,0x1e75063a5ba91326n,0x8abfb8e460016ae3n,0x28008702d29e8a3cn],[9865n,0x243c5d8bb5c5fa55n,0x40c6d248c5881915n,0x4c0fd99fd5befc22n],[19729n,0x334a5570c3f4ef3cn,0xa13c36c43f979c90n,0xda7ac473555fb7a8n],[39457n,0x66c304445dd98f3bn,0xa8c293a20e47a41bn,0x4c5b03dc12604964n],[78914n,0x293ffbf5fb028cc4n,0x89d3e5ff44238406n,0x369a339e1bfe8c9bn],[157827n,0x427792fbb68e5d20n,0x7b297cd9fc154b62n,0xf09142114aa9a20cn],[315653n,0xac92bc65ad5c08fcn,0x00beeb115a566c19n,0x4ba882d8a4622437n],[631306n,0x745581440f92e80en,0x4da822cf7f896f41n,0x509d598678164ecdn],[1262612n,0x34dd99b4c69523a5n,0x64bc2e8f0d8b1044n,0xb03b1c96da5dd349n],[2525223n,0x6d2bbea9d6d25a08n,0xa0a4606a88e96b70n,0x182063bbc2fe8520n],[5050446n,0x2e8e47d63bfdd6e3n,0x2b55fa8976eaa3e9n,0x1a6b9d3086412a73n],[10100891n,0x54aa68efa1d719dfn,0xd8505806612c5c8fn,0xad068837fee8b43an],[20201782n,0x1c00464ccb7bae77n,0x9e3877784c77982cn,0xd94af3b61717404fn],[40403563n,0x1ea099c8be2b6cd0n,0x8bfb6d539fa50466n,0x6d3bc37e69a84218n],[80807125n,0x24a457f466ce8d18n,0xf2c8f3b81bc6bb59n,0xa78c757692e02d49n],[161614249n,0x347256677aba6b53n,0x3fbf90d30611a67cn,0x1e039d87e0bdb32bn],[323228497n,0x6b727daf0fd3432an,0x71f71121f9e4200fn,0x8fcd9942d486c10cn],[646456994n,0x2d18e84484d91f78n,0x4079bfe7829dec6fn,0x21551643e365abc6n]],te.j=[[1n,0x1999999999999999n,0x9999999999999999n,0x999999999999999an],[0n,0x8000000000000000n,0x0000000000000000n,0x0000000000000000n],[0n,0x4000000000000000n,0x0000000000000000n,0x0000000000000001n],[-1n,0xa000000000000000n,0x0000000000000000n,0x0000000000000000n],[-2n,0x6400000000000000n,0x0000000000000000n,0x0000000000000000n],[-4n,0x2710000000000000n,0x0000000000000000n,0x0000000000000001n],[-9n,0x3b9aca0000000000n,0x0000000000000000n,0x0000000000000001n],[-19n,0x8ac7230489e80000n,0x0000000000000000n,0x0000000000000000n],[-38n,0x4b3b4ca85a86c47an,0x098a224000000000n,0x0000000000000001n],[-77n,0xdd15fe86affad912n,0x49ef0eb713f39eben,0xaa987b6e6fd2a002n],[-154n,0xbeeefb584aff8603n,0xaafb550ffacfd8fan,0x5ca47e4f88d45371n],[-308n,0x8e679c2f5e44ff8fn,0x570f09eaa7ea7648n,0x5961db50c6d2b888n],[-616n,0x4f371b3399fc2ab0n,0x8170041c9feb05aan,0xc7c343447c75bcf6n],[-1233n,0xf51e928179013fd3n,0xde4bd12cde4d985cn,0x4a573ca6f94bff14n],[-2466n,0xeab388127bccaff7n,0x1667639142b9fbaen,0x775ec9995e1039fbn],[-4932n,0xd72cb2a95c7ef6ccn,0xe81bf1e825ba7515n,0xc2feb521d6cb5dcdn],[-9864n,0xb4dc1be6604502dcn,0xd491079b8eef6535n,0x578d3965d24de84dn],[-19728n,0x7fc6447bee60ea43n,0x2548da5c8b125b27n,0x5f42d1142f41d349n],[-39456n,0x3fc65180f88af8fbn,0x6a6915f383349413n,0x063c3708b6ceb291n],[-78913n,0x9ee0197c8dcd55bfn,0x2b2b9b942c38f4a2n,0x0f8ba634e9c706aen],[-157826n,0x629963a25b8b2d79n,0xd00b9d2286f70876n,0xe97004700c3644fcn],[-315652n,0x25f9cc308ceef4f3n,0x40f19543911a4546n,0xa2cd389452cfc366n],[-631305n,0x385597b0d47e76b8n,0x1b9f67e103bf2329n,0xc3119848595985f7n],[-1262611n,0x7bf795d276c12f66n,0x66a61d62a446659an,0xa1a4d73bebf093d5n],[-2525222n,0x3c07d96ab1ed7799n,0xcb7355c22cc05ac0n,0x4ffc0ab73b1f6a49n],[-5050445n,0x8cc4cd8c3edefb9an,0x6c8ff86a90a97e0cn,0x166cfddbf98b71bfn],[-10100890n,0x4d67d81cc88e1228n,0x1d7cfb06666b79b3n,0x7b916728aaa4e70dn],[-20201781n,0xea0c55494e7a552dn,0xb88cb9484bb86c61n,0x8d44893c610bb7dfn],[-40403562n,0xd5fa8c821ec0c24an,0xa80e46e764e0f8b0n,0xa7276bfa432fac7en],[-80807124n,0xb2dae307426f6791n,0xc970b82f58b12918n,0x0472592f7f39190en],[-161614248n,0x7cf51edd8a15f1c9n,0x656dab3498f8e697n,0x12daa2a80e53c807n],[-323228496n,0x3cfe609ab5883c50n,0xbec8b5d22b198871n,0xe18477703b4622b4n],[-646456993n,0x9152447b9d7cda9an,0x3b4d3f6110d77aadn,0xfa81bad1c394adb4n]];class X{constructor(e,t,n,s){this.negative=e,this.ae=t,this.u=n,this.l=s}exponent(){return this.ae-te.q}ue(){return this.ae===0&&this.u===0n&&this.l===0n}ce(){return this.ae===Ke(X,Ue,"f",kr)&&this.u===0n&&this.l===0n}isNaN(){return this.ae===Ke(X,Ue,"f",kr)&&!(this.u===0n&&this.l===0n)}compareTo(e){if(this.isNaN())return e.isNaN()?0:1;if(e.isNaN())return-1;let t,n;if(this.negative){if(!e.negative)return-1;t=1,n=-1}else{if(e.negative)return 1;t=-1,n=1}return this.ae<e.ae?t:this.ae>e.ae?n:this.u<e.u?t:this.u>e.u?n:this.l<e.l?t:this.l>e.l?n:0}debug(){return(this.negative?"+":"-")+Ke(X,Ue,"m",KB).call(X,this.u)+Ke(X,Ue,"m",KB).call(X,this.l)+"*2^"+this.exponent()}static fromNumber(e){if(isNaN(e))return X.NaN;if(!isFinite(e))return e<0?X.le:X.Ee;if(e===0)return Math.sign(1/e)>0?X.he:X.Te;const t=new DataView(new ArrayBuffer(8));t.setFloat64(0,e);const n=t.getBigUint64(0);let s=BigInt.asUintN(64,n<<12n),i=2047&Number(n>>52n);if(i===0){const o=te.re(s);s=o<63?s<<BigInt(o+1):0n,i=-o}return new X(e<0,Ke(X,Ue,"m",Ss).call(X,i-1023),s,0n)}static fromString(e){if(e==="NaN")return X.NaN;if(e==="-Infinity")return X.le;if(e==="Infinity"||e==="+Infinity")return X.Ee;const t=new Array(e.length).fill(0);let n=0,s=0,i=0,o=!1;for(e[n]==="-"?(o=!0,n++):e[n]==="+"&&n++;Ke(X,Ue,"m",go).call(X,e,n);)t[s++]=Ke(X,Ue,"m",mo).call(X,e,n++);if(e[n]==="."){const c=++n;for(;Ke(X,Ue,"m",go).call(X,e,n);)t[s++]=Ke(X,Ue,"m",mo).call(X,e,n++);i=c-n}if(e[n]==="e"||e[n]==="E"){let c=0;n++;let u=1;e[n]==="-"?(u=-1,n++):e[n]==="+"&&n++;const h=n;for(;Ke(X,Ue,"m",go).call(X,e,n);)if(c=10*c+Ke(X,Ue,"m",mo).call(X,e,n++),n-h>9)throw new Error("Exponent too large "+e);if(n===h)throw new Error("Invalid number "+e);i+=c*u}if(s===0||n!==e.length)throw new Error("Invalid number "+e);const B=te.A(t.slice(0,s),i);return new X(o,B.exponent,B.u,B.l)}}Ue=X,KB=function(e){return e.toString(16).padStart(16,"0")},go=function(e,t){const n=e.codePointAt(t);return n!==void 0&&n>=48&&n<=57},mo=function(e,t){return e.codePointAt(t)-48},Ss=function(e){return e+te.q},kr={value:Number(te.S)},X.he=new X(!1,0,0n,0n),X.Te=new X(!0,0,0n,0n),X.NaN=new X(!1,Ke(X,Ue,"f",kr),1n<<63n,0n),X.le=new X(!0,Ke(X,Ue,"f",kr),0n,0n),X.Ee=new X(!1,Ke(X,Ue,"f",kr),0n,0n),new X(!0,Ke(X,Ue,"m",Ss).call(X,63),0n,0n),new X(!1,Ke(X,Ue,"m",Ss).call(X,0),0n,0n),new X(!0,Ke(X,Ue,"m",Ss).call(X,0),0n,0n);/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Mc=-1;function Ba(r){return r==null}function Xs(r){return r===0&&1/r==-1/0}function fI(r){return typeof r=="number"&&Number.isInteger(r)&&!Xs(r)&&r<=Number.MAX_SAFE_INTEGER&&r>=Number.MIN_SAFE_INTEGER}function JC(r){return typeof r=="string"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Gc="__type__",Uc="__vector__",Zs="value",dI="server_timestamp",jC="__min__",Hc="__max__",An="__regex__",Fo="pattern",Lo="options",ei="__oid__",Dr="__int__",Ln="__decimal128__",sr="__request_timestamp__",xo="seconds",ko="increment",ca="__binary__",$r={nullValue:"NULL_VALUE"},io={mapValue:{}};var De,It;(It=De||(De={})).Pe="regexValue",It.Ie="bsonObjectIdValue",It.Re="int32Value",It.Ae="decimal128Value",It.Ve="bsonTimestampValue",It.de="bsonBinaryValue",It.fe="minKeyValue",It.me="maxKeyValue",It.pe="maxValue",It.ge="vectorValue",It.ye="serverTimestampValue",It.we="regularMapValue";const of={[Uc]:De.ge,[Hc]:De.pe,[dI]:De.ye},KC={[An]:De.Pe,[ei]:De.Ie,[Dr]:De.Re,[Ln]:De.Ae,[sr]:De.Ve,[ca]:De.de,[jC]:De.fe,[Hc]:De.me},CI=new Set(Object.values(KC)),dt={booleanValue:!0},Je={booleanValue:!1};function Oe(r){if("nullValue"in r)return 0;if("booleanValue"in r)return 2;if("integerValue"in r||"doubleValue"in r)return 3;if("timestampValue"in r)return 4;if("stringValue"in r)return 7;if("bytesValue"in r)return 8;if("referenceValue"in r)return 9;if("geoPointValue"in r)return 11;if("arrayValue"in r)return 13;if(!("mapValue"in r))return Z(28295,{value:r});switch(XC(r)){case De.ye:return 6;case De.pe:return 9007199254740991;case De.ge:return 14;case De.Pe:return 12;case De.Ie:return 10;case De.Re:case De.Ae:return 3;case De.Ve:return 5;case De.de:return 8;case De.fe:return 1;case De.me:return 16;default:return 15}}function Nt(r,e,t){if(r===e)return!0;const n=Oe(r);if(n!==Oe(e))return!1;switch(n){case 0:case 9007199254740991:case 16:case 1:return!0;case 2:return r.booleanValue===e.booleanValue;case 6:return zr(r).isEqual(zr(e));case 4:return(function(i,o){if(typeof i.timestampValue=="string"&&typeof o.timestampValue=="string"&&i.timestampValue.length===o.timestampValue.length)return i.timestampValue===o.timestampValue;const B=Fn(i.timestampValue),c=Fn(o.timestampValue);return B.seconds===c.seconds&&B.nanos===c.nanos})(r,e);case 7:return r.stringValue===e.stringValue;case 8:return(function(i,o){return WC(i,o)===0})(r,e);case 9:return r.referenceValue===e.referenceValue;case 11:return(function(i,o){return ve(i.geoPointValue.latitude)===ve(o.geoPointValue.latitude)&&ve(i.geoPointValue.longitude)===ve(o.geoPointValue.longitude)})(r,e);case 3:return(function(i,o,B){if(Ot(i)&&Ot(o))return zC(i,o)===0;if("integerValue"in i&&"integerValue"in o||xn(i)&&xn(o))return ni(i)===ni(o);let c,u;if("doubleValue"in i&&"doubleValue"in o)c=ve(i.doubleValue),u=ve(o.doubleValue);else{if(!B?.be)return!1;c=ve(i.integerValue??i.doubleValue),u=ve(o.integerValue??o.doubleValue)}return c===u?!!B?.Se||Xs(c)===Xs(u):!!(B===void 0||B.xe)&&isNaN(c)&&isNaN(u)})(r,e,t);case 13:return Kr(r.arrayValue.values||[],e.arrayValue.values||[],(s,i)=>Nt(s,i,t));case 14:case 15:return(function(i,o,B){const c=i.mapValue.fields||{},u=o.mapValue.fields||{};if(Cr(c)!==Cr(u))return!1;for(const h in c)if(c.hasOwnProperty(h)&&(u[h]===void 0||!Nt(c[h],u[h],B)))return!1;return!0})(r,e,t);case 5:return $C(r,e)===0;case 12:return QC(r,e)===0;case 10:return YC(r,e)===0;default:return Z(52216,{left:r})}}function ti(r,e){return(r.values||[]).find(t=>Nt(t,e))!==void 0}function Ct(r,e){if(r===e)return 0;const t=Oe(r),n=Oe(e);if(t!==n)return ce(t,n);switch(t){case 0:case 1:case 16:case 9007199254740991:return 0;case 2:return ce(r.booleanValue,e.booleanValue);case 3:return ri(r,e);case 4:return Bf(r.timestampValue,e.timestampValue);case 6:return Bf(zr(r),zr(e));case 7:return Qs(r.stringValue,e.stringValue);case 8:return WC(r,e);case 9:return(function(i,o){const B=i.split("/"),c=o.split("/");for(let u=0;u<B.length&&u<c.length;u++){const h=ce(B[u],c[u]);if(h!==0)return h}return ce(B.length,c.length)})(r.referenceValue,e.referenceValue);case 11:return(function(i,o){const B=ce(ve(i.latitude),ve(o.latitude));return B!==0?B:ce(ve(i.longitude),ve(o.longitude))})(r.geoPointValue,e.geoPointValue);case 13:return cf(r.arrayValue,e.arrayValue);case 14:return(function(i,o){const B=i.fields||{},c=o.fields||{},u=B[Zs]?.arrayValue,h=c[Zs]?.arrayValue,d=ce(u?.values?.length||0,h?.values?.length||0);return d!==0?d:cf(u,h)})(r.mapValue,e.mapValue);case 15:return(function(i,o){if(i===io.mapValue&&o===io.mapValue)return 0;if(i===io.mapValue)return 1;if(o===io.mapValue)return-1;const B=i.fields||{},c=Object.keys(B),u=o.fields||{},h=Object.keys(u);c.sort(),h.sort();for(let d=0;d<c.length&&d<h.length;++d){const g=Qs(c[d],h[d]);if(g!==0)return g;const D=Ct(B[c[d]],u[h[d]]);if(D!==0)return D}return ce(c.length,h.length)})(r.mapValue,e.mapValue);case 5:return $C(r,e);case 12:return QC(r,e);case 10:return YC(r,e);default:throw Z(23264,{ve:t})}}function ni(r){let e;return e=xn(r)?r.mapValue.fields[Dr].integerValue:r.integerValue||r.doubleValue,ve(e)}function qC(r){return r.mapValue.fields[Ln].stringValue}function ri(r,e){if(Ot(r)||Ot(e))return zC(r,e);const t=ni(r),n=ni(e);return isNaN(t)?isNaN(n)?0:-1:isNaN(n)?1:ce(t,n)}function zC(r,e){const t=af(r),n=af(e);return t.ue()&&n.ue()?0:t.isNaN()?n.isNaN()?0:-1:n.isNaN()?1:t.compareTo(n)}function af(r){return Ot(r)?X.fromString(qC(r)):X.fromNumber(ni(r))}function Bf(r,e){if(typeof r=="string"&&typeof e=="string"&&r.length===e.length)return ce(r,e);const t=Fn(r),n=Fn(e),s=ce(t.seconds,n.seconds);return s!==0?s:ce(t.nanos,n.nanos)}function cf(r,e){const t=r.values||[],n=e.values||[];for(let s=0;s<t.length&&s<n.length;++s){const i=Ct(t[s],n[s]);if(i!==void 0&&i!==0)return i}return ce(t.length,n.length)}function $C(r,e){const t=r.mapValue.fields?.[sr].mapValue?.fields?.[xo],n=e.mapValue.fields?.[sr].mapValue?.fields?.[xo],s=r.mapValue.fields?.[sr].mapValue?.fields?.[ko],i=e.mapValue.fields?.[sr].mapValue?.fields?.[ko],o=ri(t,n);return o!==0?o:ri(s,i)}function uf(r){if("bytesValue"in r)return{subtype:0,bytes:gr(r.bytesValue)};const e=r.mapValue?.fields,t=e?.[ca],n=t?.bytesValue;if(!n)throw new Error("Received incorrect value for BsonBinaryData");const s=gr(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for BsonBinaryData");const i=s[0],o=s.slice(1);return{subtype:i,bytes:Ie.fromUint8Array(o)}}function WC(r,e){const t=uf(r),n=uf(e);return t.subtype!==n.subtype?t.subtype<n.subtype?-1:1:t.bytes.compareTo(n.bytes)}function QC(r,e){const t=r.mapValue.fields,n=t?.[An]?.mapValue?.fields?.[Fo]?.stringValue??"",s=t?.[An]?.mapValue?.fields?.[Lo]?.stringValue??"",i=e.mapValue.fields,o=i?.[An]?.mapValue?.fields?.[Fo]?.stringValue??"",B=i?.[An]?.mapValue?.fields?.[Lo]?.stringValue??"",c=Qs(n,o);return c!==0?c:ce(s,B)}function YC(r,e){return Qs(r.mapValue.fields?.[ei]?.stringValue??"",e.mapValue.fields?.[ei]?.stringValue??"")}function Wr(r){return qB(r)}function qB(r){return"nullValue"in r?"null":"booleanValue"in r?""+r.booleanValue:"integerValue"in r?""+r.integerValue:"doubleValue"in r?""+r.doubleValue:"timestampValue"in r?(function(t){const n=Fn(t);return`time(${n.seconds},${n.nanos})`})(r.timestampValue):"stringValue"in r?r.stringValue:"bytesValue"in r?(function(t){return gr(t).toBase64()})(r.bytesValue):"referenceValue"in r?(function(t){return ee.fromName(t).toString()})(r.referenceValue):"geoPointValue"in r?(function(t){return`geo(${t.latitude},${t.longitude})`})(r.geoPointValue):"arrayValue"in r?(function(t){let n="[",s=!0;for(const i of t.values||[])s?s=!1:n+=",",n+=qB(i);return n+"]"})(r.arrayValue):"mapValue"in r?(function(t){const n=Object.keys(t.fields||{}).sort();let s="{",i=!0;for(const o of n)i?i=!1:s+=",",s+=`${o}:${qB(t.fields[o])}`;return s+"}"})(r.mapValue):Z(61005,{value:r})}function Vo(r){switch(Oe(r)){case 0:case 2:return 4;case 3:return Ot(r)?16:8;case 4:case 11:return 16;case 6:const e=Ti(r);return e?16+Vo(e):16;case 7:return 2*r.stringValue.length;case 8:return"bytesValue"in r?gr(r.bytesValue).approximateByteSize():lf(r.mapValue);case 9:return r.referenceValue.length;case 13:return(function(n){return(n.values||[]).reduce((s,i)=>s+Vo(i),0)})(r.arrayValue);case 14:case 15:case 12:case 10:case 5:case 1:case 16:return lf(r.mapValue);default:throw Z(13486,{value:r})}}function lf(r){let e=0;return _r(r.fields,(t,n)=>{e+=t.length+Vo(n)}),e}function Ut(r){return!!r&&"integerValue"in r}function Ht(r){return!!r&&"doubleValue"in r}function Ot(r){if(!r.mapValue?.fields)return!1;const e=r.mapValue.fields;return Cr(e)===1&&e[Ln]&&!!e[Ln].stringValue}function xn(r){if(!r.mapValue?.fields)return!1;const e=r.mapValue.fields;return Cr(e)===1&&e[Dr]?.integerValue!==void 0}function un(r){return Ut(r)||Ht(r)||!!r&&xn(r)||!!r&&Ot(r)}function Qr(r){return!!r&&"arrayValue"in r}function _t(r){return!!r&&"nullValue"in r}function je(r){return!(!Ht(r)||!isNaN(Number(r.doubleValue)))||!(!Ot(r)||qC(r)!=="NaN")}function ar(r){return!!r&&"mapValue"in r}function XC(r){if(!r.mapValue?.fields)return De.we;const e=r.mapValue.fields,t=e[Gc]?.stringValue;if(t&&of[t])return of[t];if(Cr(e)===1){const n=Object.keys(e);return KC[n[0]]??De.we}return De.we}function zB(r){return(r?.mapValue?.fields||{})[Gc]?.stringValue===Uc}function $B(r){return(r?.mapValue?.fields||{})[Zs]?.arrayValue}function ks(r){if(r.geoPointValue)return{geoPointValue:{...r.geoPointValue}};if(r.timestampValue&&typeof r.timestampValue=="object")return{timestampValue:{...r.timestampValue}};if(r.mapValue){const e={mapValue:{fields:{}}};return _r(r.mapValue.fields,(t,n)=>e.mapValue.fields[t]=ks(n)),e}if(r.arrayValue){const e={arrayValue:{values:[]}};for(let t=0;t<(r.arrayValue.values||[]).length;++t)e.arrayValue.values[t]=ks(r.arrayValue.values[t]);return e}return{...r}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mt{constructor(e){this.value=e}static empty(){return new mt({mapValue:{}})}field(e){if(e.isEmpty())return this.value;{let t=this.value;for(let n=0;n<e.length-1;++n)if(t=(t.mapValue.fields||{})[e.get(n)],!ar(t))return null;return t=(t.mapValue.fields||{})[e.lastSegment()],t||null}}set(e,t){this.getFieldsMap(e.popLast())[e.lastSegment()]=ks(t)}setAll(e){let t=Dt.emptyPath(),n={},s=[];e.forEach((o,B)=>{if(!t.isImmediateParentOf(B)){const c=this.getFieldsMap(t);this.applyChanges(c,n,s),n={},s=[],t=B.popLast()}o?n[B.lastSegment()]=ks(o):s.push(B.lastSegment())});const i=this.getFieldsMap(t);this.applyChanges(i,n,s)}delete(e){const t=this.field(e.popLast());ar(t)&&t.mapValue.fields&&delete t.mapValue.fields[e.lastSegment()]}isEqual(e){return Nt(this.value,e.value)}getFieldsMap(e){let t=this.value;t.mapValue.fields||(t.mapValue={fields:{}});for(let n=0;n<e.length;++n){let s=t.mapValue.fields[e.get(n)];ar(s)&&s.mapValue.fields||(s={mapValue:{fields:{}}},t.mapValue.fields[e.get(n)]=s),t=s}return t.mapValue.fields}applyChanges(e,t,n){_r(t,(s,i)=>e[s]=i);for(const s of n)delete e[s]}clone(){return new mt(ks(this.value))}}function ZC(r){const e=[];return _r(r.fields,(t,n)=>{const s=new Dt([t]);if(ar(n)&&!(function(o){return CI.has(XC(o))})(n)){const i=ZC(n.mapValue).fields;if(i.length===0)e.push(s);else for(const o of i)e.push(s.child(o))}else e.push(s)}),new Ft(e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Jc(r,e){if(r.useProto3Json){if(isNaN(e))return{doubleValue:"NaN"};if(e===1/0)return{doubleValue:"Infinity"};if(e===-1/0)return{doubleValue:"-Infinity"}}return{doubleValue:Xs(e)?"-0":e}}function Ur(r){return{integerValue:""+r}}function ua(r,e,t){return fI(e)?Ur(e):Jc(r,e)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class la{constructor(){this._=void 0}}function pI(r,e,t){return r instanceof Mo?(function(s,i){const o={fields:{[GC]:{stringValue:MC},[HC]:{timestampValue:{seconds:s.seconds,nanos:s.nanoseconds}}}};return i&&Vc(i)&&(i=Ti(i)),i&&(o.fields[UC]=i),{mapValue:o}})(t,e):r instanceof si?tp(r,e):r instanceof ii?np(r,e):r instanceof oi?(function(s,i){const o=ep(s,i),B=hf(o)+hf(s.De);return Ot(o)||Ot(s.De)?{mapValue:{fields:{[Ln]:{stringValue:B.toString()}}}}:xn(o)?Ht(s.De)?{doubleValue:B}:Ut(s.De)?{integerValue:B.toString()}:{mapValue:{fields:{[Dr]:Ur(B)}}}:Ut(o)&&(Ut(s.De)||xn(s.De))?Ur(B):Jc(s.serializer,B)})(r,e):r instanceof Go?(function(s,i){return!un(i)||je(s.De)?s.De:je(i)?i:ri(s.De,i)<0?s.De:i})(r,e):r instanceof Uo?(function(s,i){return!un(i)||je(s.De)?s.De:je(i)?i:ri(s.De,i)>0?s.De:i})(r,e):void 0}function gI(r,e,t){return r instanceof si?tp(r,e):r instanceof ii?np(r,e):t}function ep(r,e){return r instanceof oi?un(e)?e:{integerValue:0}:null}class Mo extends la{}class si extends la{constructor(e){super(),this.elements=e}}function tp(r,e){const t=rp(e);for(const n of r.elements)t.some(s=>Nt(s,n))||t.push(n);return{arrayValue:{values:t}}}class ii extends la{constructor(e){super(),this.elements=e}}function np(r,e){let t=rp(e);for(const n of r.elements)t=t.filter(s=>!Nt(s,n));return{arrayValue:{values:t}}}class jc extends la{constructor(e,t){super(),this.serializer=e,this.De=t}}class oi extends jc{}class Go extends jc{}class Uo extends jc{}function hf(r){return Ut(r)?ve(r.integerValue):Ht(r)?ve(r.doubleValue):xn(r)?ve(r.mapValue.fields[Dr].integerValue):Ot(r)?parseFloat(r.mapValue.fields[Ln].stringValue):0}function rp(r){return Qr(r)&&r.arrayValue.values?r.arrayValue.values.slice():[]}function mI(r,e){return r.field.isEqual(e.field)&&(function(n,s){return n instanceof si&&s instanceof si||n instanceof ii&&s instanceof ii?Kr(n.elements,s.elements,Nt):n instanceof oi&&s instanceof oi||n instanceof Go&&s instanceof Go||n instanceof Uo&&s instanceof Uo?Nt(n.De,s.De):n instanceof Mo&&s instanceof Mo})(r.transform,e.transform)}class EI{constructor(e,t){this.version=e,this.transformResults=t}}class on{constructor(e,t){this.updateTime=e,this.exists=t}static none(){return new on}static exists(e){return new on(void 0,e)}static updateTime(e){return new on(e)}get isNone(){return this.updateTime===void 0&&this.exists===void 0}isEqual(e){return this.exists===e.exists&&(this.updateTime?!!e.updateTime&&this.updateTime.isEqual(e.updateTime):!e.updateTime)}}function Eo(r,e){return r.updateTime!==void 0?e.isFoundDocument()&&e.version.isEqual(r.updateTime):r.exists===void 0||r.exists===e.isFoundDocument()}class ha{}function sp(r,e){if(!r.hasLocalMutations||e&&e.fields.length===0)return null;if(e===null)return r.isNoDocument()?new op(r.key,on.none()):new Ai(r.key,r.data,on.none());{const t=r.data,n=mt.empty();let s=new Pe(Dt.comparator);for(let i of e.fields)if(!s.has(i)){let o=t.field(i);o===null&&i.length>1&&(i=i.popLast(),o=t.field(i)),o===null?n.delete(i):n.set(i,o),s=s.add(i)}return new yr(r.key,n,new Ft(s.toArray()),on.none())}}function _I(r,e,t){r instanceof Ai?(function(s,i,o){const B=s.value.clone(),c=df(s.fieldTransforms,i,o.transformResults);B.setAll(c),i.convertToFoundDocument(o.version,B).setHasCommittedMutations()})(r,e,t):r instanceof yr?(function(s,i,o){if(!Eo(s.precondition,i))return void i.convertToUnknownDocument(o.version);const B=df(s.fieldTransforms,i,o.transformResults),c=i.data;c.setAll(ip(s)),c.setAll(B),i.convertToFoundDocument(o.version,c).setHasCommittedMutations()})(r,e,t):(function(s,i,o){i.convertToNoDocument(o.version).setHasCommittedMutations()})(0,e,t)}function Vs(r,e,t,n){return r instanceof Ai?(function(i,o,B,c){if(!Eo(i.precondition,o))return B;const u=i.value.clone(),h=Cf(i.fieldTransforms,c,o);return u.setAll(h),o.convertToFoundDocument(o.version,u).setHasLocalMutations(),null})(r,e,t,n):r instanceof yr?(function(i,o,B,c){if(!Eo(i.precondition,o))return B;const u=Cf(i.fieldTransforms,c,o),h=o.data;return h.setAll(ip(i)),h.setAll(u),o.convertToFoundDocument(o.version,h).setHasLocalMutations(),B===null?null:B.unionWith(i.fieldMask.fields).unionWith(i.fieldTransforms.map(d=>d.field))})(r,e,t,n):(function(i,o,B){return Eo(i.precondition,o)?(o.convertToNoDocument(o.version).setHasLocalMutations(),null):B})(r,e,t)}function DI(r,e){let t=null;for(const n of r.fieldTransforms){const s=e.data.field(n.field),i=ep(n.transform,s||null);i!=null&&(t===null&&(t=mt.empty()),t.set(n.field,i))}return t||null}function ff(r,e){return r.type===e.type&&!!r.key.isEqual(e.key)&&!!r.precondition.isEqual(e.precondition)&&!!(function(n,s){return n===void 0&&s===void 0||!(!n||!s)&&Kr(n,s,(i,o)=>mI(i,o))})(r.fieldTransforms,e.fieldTransforms)&&(r.type===0?r.value.isEqual(e.value):r.type!==1||r.data.isEqual(e.data)&&r.fieldMask.isEqual(e.fieldMask))}class Ai extends ha{constructor(e,t,n,s=[]){super(),this.key=e,this.value=t,this.precondition=n,this.fieldTransforms=s,this.type=0}getFieldMask(){return null}}class yr extends ha{constructor(e,t,n,s,i=[]){super(),this.key=e,this.data=t,this.fieldMask=n,this.precondition=s,this.fieldTransforms=i,this.type=1}getFieldMask(){return this.fieldMask}}function ip(r){const e=new Map;return r.fieldMask.fields.forEach(t=>{if(!t.isEmpty()){const n=r.data.field(t);e.set(t,n)}}),e}function df(r,e,t){const n=new Map;Y(r.length===t.length,32656,{Ce:t.length,Fe:r.length});for(let s=0;s<t.length;s++){const i=r[s],o=i.transform,B=e.data.field(i.field);n.set(i.field,gI(o,B,t[s]))}return n}function Cf(r,e,t){const n=new Map;for(const s of r){const i=s.transform,o=t.data.field(s.field);n.set(s.field,pI(i,o,e))}return n}class op extends ha{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=2,this.fieldTransforms=[]}getFieldMask(){return null}}class yI extends ha{constructor(e,t){super(),this.key=e,this.precondition=t,this.type=3,this.fieldTransforms=[]}getFieldMask(){return null}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ho{constructor(e,t){this.position=e,this.inclusive=t}}function pf(r,e,t){let n=0;for(let s=0;s<r.position.length;s++){const i=e[s],o=r.position[s];if(i.field.isKeyField()?n=ee.comparator(ee.fromName(o.referenceValue),t.key):n=Ct(o,t.data.field(i.field)),i.dir==="desc"&&(n*=-1),n!==0)break}return n}function gf(r,e){if(r===null)return e===null;if(e===null||r.inclusive!==e.inclusive||r.position.length!==e.position.length)return!1;for(let t=0;t<r.position.length;t++)if(!Nt(r.position[t],e.position[t]))return!1;return!0}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ap{}class Le extends ap{constructor(e,t,n){super(),this.field=e,this.op=t,this.value=n}static create(e,t,n){return e.isKeyField()?t==="in"||t==="not-in"?this.createKeyFieldInFilter(e,t,n):new II(e,t,n):t==="array-contains"?new vI(e,n):t==="in"?new bI(e,n):t==="not-in"?new RI(e,n):t==="array-contains-any"?new SI(e,n):new Le(e,t,n)}static createKeyFieldInFilter(e,t,n){return t==="in"?new TI(e,n):new AI(e,n)}matches(e){const t=e.data.field(this.field);return this.op==="!="?t!==null&&t.nullValue===void 0&&this.matchesComparison(Ct(t,this.value)):t!==null&&Oe(this.value)===Oe(t)&&this.matchesComparison(Ct(t,this.value))}matchesComparison(e){switch(this.op){case"<":return e<0;case"<=":return e<=0;case"==":return e===0;case"!=":return e!==0;case">":return e>0;case">=":return e>=0;default:return Z(47266,{operator:this.op})}}isInequality(){return["<","<=",">",">=","!=","not-in"].indexOf(this.op)>=0}getFlattenedFilters(){return[this]}getFilters(){return[this]}}class $t extends ap{constructor(e,t){super(),this.filters=e,this.op=t,this.Oe=null}static create(e,t){return new $t(e,t)}matches(e){return Bp(this)?this.filters.find(t=>!t.matches(e))===void 0:this.filters.find(t=>t.matches(e))!==void 0}getFlattenedFilters(){return this.Oe!==null||(this.Oe=this.filters.reduce((e,t)=>e.concat(t.getFlattenedFilters()),[])),this.Oe}getFilters(){return Object.assign([],this.filters)}}function Bp(r){return r.op==="and"}function cp(r){return wI(r)&&Bp(r)}function wI(r){for(const e of r.filters)if(e instanceof $t)return!1;return!0}function WB(r){if(r instanceof Le)return r.field.canonicalString()+r.op.toString()+Wr(r.value);if(cp(r))return r.filters.map(e=>WB(e)).join(",");{const e=r.filters.map(t=>WB(t)).join(",");return`${r.op}(${e})`}}function up(r,e){return r instanceof Le?(function(n,s){return s instanceof Le&&n.op===s.op&&n.field.isEqual(s.field)&&Nt(n.value,s.value)})(r,e):r instanceof $t?(function(n,s){return s instanceof $t&&n.op===s.op&&n.filters.length===s.filters.length?n.filters.reduce((i,o,B)=>i&&up(o,s.filters[B]),!0):!1})(r,e):void Z(19439)}function lp(r){return r instanceof Le?(function(t){return`${t.field.canonicalString()} ${t.op} ${Wr(t.value)}`})(r):r instanceof $t?(function(t){return t.op.toString()+" {"+t.getFilters().map(lp).join(" ,")+"}"})(r):"Filter"}class II extends Le{constructor(e,t,n){super(e,t,n),this.key=ee.fromName(n.referenceValue)}matches(e){const t=ee.comparator(e.key,this.key);return this.matchesComparison(t)}}class TI extends Le{constructor(e,t){super(e,"in",t),this.keys=hp("in",t)}matches(e){return this.keys.some(t=>t.isEqual(e.key))}}class AI extends Le{constructor(e,t){super(e,"not-in",t),this.keys=hp("not-in",t)}matches(e){return!this.keys.some(t=>t.isEqual(e.key))}}function hp(r,e){return(e.arrayValue?.values||[]).map(t=>ee.fromName(t.referenceValue))}class vI extends Le{constructor(e,t){super(e,"array-contains",t)}matches(e){const t=e.data.field(this.field);return Qr(t)&&ti(t.arrayValue,this.value)}}class bI extends Le{constructor(e,t){super(e,"in",t)}matches(e){const t=e.data.field(this.field);return t!==null&&ti(this.value.arrayValue,t)}}class RI extends Le{constructor(e,t){super(e,"not-in",t)}matches(e){if(ti(this.value.arrayValue,{nullValue:"NULL_VALUE"}))return!1;const t=e.data.field(this.field);return t!==null&&t.nullValue===void 0&&!ti(this.value.arrayValue,t)}}class SI extends Le{constructor(e,t){super(e,"array-contains-any",t)}matches(e){const t=e.data.field(this.field);return!(!Qr(t)||!t.arrayValue.values)&&t.arrayValue.values.some(n=>ti(this.value.arrayValue,n))}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Jo{constructor(e,t="asc"){this.field=e,this.dir=t}}function PI(r,e){return r.dir===e.dir&&r.field.isEqual(e.field)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class se{static fromTimestamp(e){return new se(e)}static min(){return new se(new ge(0,0))}static max(){return new se(new ge(253402300799,999999999))}constructor(e){this.timestamp=e}compareTo(e){return this.timestamp._compareTo(e.timestamp)}isEqual(e){return this.timestamp.isEqual(e.timestamp)}toMicroseconds(){return 1e6*this.timestamp.seconds+this.timestamp.nanoseconds/1e3}toString(){return"SnapshotVersion("+this.timestamp.toString()+")"}toTimestamp(){return this.timestamp}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xe{constructor(e,t,n,s,i,o,B){this.key=e,this.documentType=t,this.version=n,this.readTime=s,this.createTime=i,this.data=o,this.documentState=B}static newInvalidDocument(e){return new Xe(e,0,se.min(),se.min(),se.min(),mt.empty(),0)}static newFoundDocument(e,t,n,s){return new Xe(e,1,t,se.min(),n,s,0)}static newNoDocument(e,t){return new Xe(e,2,t,se.min(),se.min(),mt.empty(),0)}static newUnknownDocument(e,t){return new Xe(e,3,t,se.min(),se.min(),mt.empty(),2)}convertToFoundDocument(e,t){return!this.createTime.isEqual(se.min())||this.documentType!==2&&this.documentType!==0||(this.createTime=e),this.version=e,this.documentType=1,this.data=t,this.documentState=0,this}convertToNoDocument(e){return this.version=e,this.documentType=2,this.data=mt.empty(),this.documentState=0,this}convertToUnknownDocument(e){return this.version=e,this.documentType=3,this.data=mt.empty(),this.documentState=2,this}setHasCommittedMutations(){return this.documentState=2,this}setHasLocalMutations(){return this.documentState=1,this.version=se.min(),this}setReadTime(e){return this.readTime=e,this}get hasLocalMutations(){return this.documentState===1}get hasCommittedMutations(){return this.documentState===2}get hasPendingWrites(){return this.hasLocalMutations||this.hasCommittedMutations}isValidDocument(){return this.documentType!==0}isFoundDocument(){return this.documentType===1}isNoDocument(){return this.documentType===2}isUnknownDocument(){return this.documentType===3}isEqual(e){return e instanceof Xe&&this.key.isEqual(e.key)&&this.version.isEqual(e.version)&&this.documentType===e.documentType&&this.documentState===e.documentState&&this.data.isEqual(e.data)}mutableCopy(){return new Xe(this.key,this.documentType,this.version,this.readTime,this.createTime,this.data.clone(),this.documentState)}toString(){return`Document(${this.key}, ${this.version}, ${JSON.stringify(this.data.value)}, {createTime: ${this.createTime}}), {documentType: ${this.documentType}}), {documentState: ${this.documentState}})`}}/**
 * @license
 * Copyright 2021 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const ai=-1;function NI(r,e){const t=r.toTimestamp().seconds,n=r.toTimestamp().nanoseconds+1,s=se.fromTimestamp(n===1e9?new ge(t+1,0):new ge(t,n));return new kn(s,ee.empty(),e)}function OI(r){return new kn(r.readTime,r.key,ai)}class kn{constructor(e,t,n){this.readTime=e,this.documentKey=t,this.largestBatchId=n}static min(){return new kn(se.min(),ee.empty(),ai)}static max(){return new kn(se.max(),ee.empty(),ai)}}function FI(r,e){let t=r.readTime.compareTo(e.readTime);return t!==0?t:(t=ee.comparator(r.documentKey,e.documentKey),t!==0?t:ce(r.largestBatchId,e.largestBatchId))}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class LI{constructor(e,t=null,n=[],s=[],i=null,o=null,B=null){this.path=e,this.collectionGroup=t,this.orderBy=n,this.filters=s,this.limit=i,this.startAt=o,this.endAt=B,this.Me=null}}function mf(r,e=null,t=[],n=[],s=null,i=null,o=null){return new LI(r,e,t,n,s,i,o)}function fp(r){const e=oe(r);if(e.Me===null){let t=e.path.canonicalString();e.collectionGroup!==null&&(t+="|cg:"+e.collectionGroup),t+="|f:",t+=e.filters.map(n=>WB(n)).join(","),t+="|ob:",t+=e.orderBy.map(n=>(function(i){return i.field.canonicalString()+i.dir})(n)).join(","),Ba(e.limit)||(t+="|l:",t+=e.limit),e.startAt&&(t+="|lb:",t+=e.startAt.inclusive?"b:":"a:",t+=e.startAt.position.map(n=>Wr(n)).join(",")),e.endAt&&(t+="|ub:",t+=e.endAt.inclusive?"a:":"b:",t+=e.endAt.position.map(n=>Wr(n)).join(",")),e.Me=t}return e.Me}function dp(r,e){if(r.limit!==e.limit||r.orderBy.length!==e.orderBy.length)return!1;for(let t=0;t<r.orderBy.length;t++)if(!PI(r.orderBy[t],e.orderBy[t]))return!1;if(r.filters.length!==e.filters.length)return!1;for(let t=0;t<r.filters.length;t++)if(!up(r.filters[t],e.filters[t]))return!1;return r.collectionGroup===e.collectionGroup&&!!r.path.isEqual(e.path)&&!!gf(r.startAt,e.startAt)&&gf(r.endAt,e.endAt)}function tr(r){return!!r.isCorePipeline}function Cp(r){return!!r.path&&ee.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class fa{constructor(e,t=null,n=[],s=[],i=null,o="F",B=null,c=null){this.path=e,this.collectionGroup=t,this.explicitOrderBy=n,this.filters=s,this.limit=i,this.limitType=o,this.startAt=B,this.endAt=c,this.Ne=null,this.Be=null,this.Le=null,this.startAt,this.endAt}}function xI(r,e,t,n,s,i,o,B){return new fa(r,e,t,n,s,i,o,B)}function Kc(r){return new fa(r)}function Ef(r){return r.filters.length===0&&r.limit===null&&r.startAt==null&&r.endAt==null&&(r.explicitOrderBy.length===0||r.explicitOrderBy.length===1&&r.explicitOrderBy[0].field.isKeyField())}function kI(r){return ee.isDocumentKey(r.path)&&r.collectionGroup===null&&r.filters.length===0}function VI(r){return r.collectionGroup!==null}function Ms(r){const e=oe(r);if(e.Ne===null){e.Ne=[];const t=new Set;for(const i of e.explicitOrderBy)e.Ne.push(i),t.add(i.field.canonicalString());const n=e.explicitOrderBy.length>0?e.explicitOrderBy[e.explicitOrderBy.length-1].dir:"asc";(function(o){let B=new Pe(Dt.comparator);return o.filters.forEach(c=>{c.getFlattenedFilters().forEach(u=>{u.isInequality()&&(B=B.add(u.field))})}),B})(e).forEach(i=>{t.has(i.canonicalString())||i.isKeyField()||e.Ne.push(new Jo(i,n))}),t.has(Dt.keyField().canonicalString())||e.Ne.push(new Jo(Dt.keyField(),n))}return e.Ne}function jt(r){const e=oe(r);return e.Be||(e.Be=MI(e,Ms(r))),e.Be}function MI(r,e){if(r.limitType==="F")return mf(r.path,r.collectionGroup,e,r.filters,r.limit,r.startAt,r.endAt);{e=e.map(s=>{const i=s.dir==="desc"?"asc":"desc";return new Jo(s.field,i)});const t=r.endAt?new Ho(r.endAt.position,r.endAt.inclusive):null,n=r.startAt?new Ho(r.startAt.position,r.startAt.inclusive):null;return mf(r.path,r.collectionGroup,e,r.filters,r.limit,t,n)}}function QB(r,e,t){return new fa(r.path,r.collectionGroup,r.explicitOrderBy.slice(),r.filters.slice(),e,t,r.startAt,r.endAt)}function GI(r,e){return dp(jt(r),jt(e))&&r.limitType===e.limitType}function Gs(r){return`Query(target=${(function(t){let n=t.path.canonicalString();return t.collectionGroup!==null&&(n+=" collectionGroup="+t.collectionGroup),t.filters.length>0&&(n+=`, filters: [${t.filters.map(s=>lp(s)).join(", ")}]`),Ba(t.limit)||(n+=", limit: "+t.limit),t.orderBy.length>0&&(n+=`, orderBy: [${t.orderBy.map(s=>(function(o){return`${o.field.canonicalString()} (${o.dir})`})(s)).join(", ")}]`),t.startAt&&(n+=", startAt: ",n+=t.startAt.inclusive?"b:":"a:",n+=t.startAt.position.map(s=>Wr(s)).join(",")),t.endAt&&(n+=", endAt: ",n+=t.endAt.inclusive?"a:":"b:",n+=t.endAt.position.map(s=>Wr(s)).join(",")),`Target(${n})`})(jt(r))}; limitType=${r.limitType})`}function da(r,e){return e.isFoundDocument()&&(function(n,s){const i=s.key.path;return n.collectionGroup!==null?s.key.hasCollectionId(n.collectionGroup)&&n.path.isPrefixOf(i):ee.isDocumentKey(n.path)?n.path.isEqual(i):n.path.isImmediateParentOf(i)})(r,e)&&(function(n,s){for(const i of Ms(n))if(!i.field.isKeyField()&&s.data.field(i.field)===null)return!1;return!0})(r,e)&&(function(n,s){for(const i of n.filters)if(!i.matches(s))return!1;return!0})(r,e)&&(function(n,s){return!(n.startAt&&!(function(o,B,c){const u=pf(o,B,c);return o.inclusive?u<=0:u<0})(n.startAt,Ms(n),s)||n.endAt&&!(function(o,B,c){const u=pf(o,B,c);return o.inclusive?u>=0:u>0})(n.endAt,Ms(n),s))})(r,e)}function qc(r){return(e,t)=>{let n=!1;for(const s of Ms(r)){const i=UI(s,e,t);if(i!==0)return i;n=n||s.field.isKeyField()}return 0}}function UI(r,e,t){const n=r.field.isKeyField()?ee.comparator(e.key,t.key):(function(i,o,B){const c=o.data.field(i),u=B.data.field(i);return c!==null&&u!==null?Ct(c,u):Z(42886)})(r.field,e,t);switch(r.dir){case"asc":return n;case"desc":return-1*n;default:return Z(19790,{direction:r.dir})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class HI{constructor(e,t){this.count=e,this.unchangedNames=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */var Re,he;function JI(r){switch(r){case M.OK:return Z(64938);case M.CANCELLED:case M.UNKNOWN:case M.DEADLINE_EXCEEDED:case M.RESOURCE_EXHAUSTED:case M.INTERNAL:case M.UNAVAILABLE:case M.UNAUTHENTICATED:return!1;case M.INVALID_ARGUMENT:case M.NOT_FOUND:case M.ALREADY_EXISTS:case M.PERMISSION_DENIED:case M.FAILED_PRECONDITION:case M.ABORTED:case M.OUT_OF_RANGE:case M.UNIMPLEMENTED:case M.DATA_LOSS:return!0;default:return Z(15467,{code:r})}}function pp(r){if(r===void 0)return cn("GRPC error has no .code"),M.UNKNOWN;switch(r){case Re.OK:return M.OK;case Re.CANCELLED:return M.CANCELLED;case Re.UNKNOWN:return M.UNKNOWN;case Re.DEADLINE_EXCEEDED:return M.DEADLINE_EXCEEDED;case Re.RESOURCE_EXHAUSTED:return M.RESOURCE_EXHAUSTED;case Re.INTERNAL:return M.INTERNAL;case Re.UNAVAILABLE:return M.UNAVAILABLE;case Re.UNAUTHENTICATED:return M.UNAUTHENTICATED;case Re.INVALID_ARGUMENT:return M.INVALID_ARGUMENT;case Re.NOT_FOUND:return M.NOT_FOUND;case Re.ALREADY_EXISTS:return M.ALREADY_EXISTS;case Re.PERMISSION_DENIED:return M.PERMISSION_DENIED;case Re.FAILED_PRECONDITION:return M.FAILED_PRECONDITION;case Re.ABORTED:return M.ABORTED;case Re.OUT_OF_RANGE:return M.OUT_OF_RANGE;case Re.UNIMPLEMENTED:return M.UNIMPLEMENTED;case Re.DATA_LOSS:return M.DATA_LOSS;default:return Z(39323,{code:r})}}(he=Re||(Re={}))[he.OK=0]="OK",he[he.CANCELLED=1]="CANCELLED",he[he.UNKNOWN=2]="UNKNOWN",he[he.INVALID_ARGUMENT=3]="INVALID_ARGUMENT",he[he.DEADLINE_EXCEEDED=4]="DEADLINE_EXCEEDED",he[he.NOT_FOUND=5]="NOT_FOUND",he[he.ALREADY_EXISTS=6]="ALREADY_EXISTS",he[he.PERMISSION_DENIED=7]="PERMISSION_DENIED",he[he.UNAUTHENTICATED=16]="UNAUTHENTICATED",he[he.RESOURCE_EXHAUSTED=8]="RESOURCE_EXHAUSTED",he[he.FAILED_PRECONDITION=9]="FAILED_PRECONDITION",he[he.ABORTED=10]="ABORTED",he[he.OUT_OF_RANGE=11]="OUT_OF_RANGE",he[he.UNIMPLEMENTED=12]="UNIMPLEMENTED",he[he.INTERNAL=13]="INTERNAL",he[he.UNAVAILABLE=14]="UNAVAILABLE",he[he.DATA_LOSS=15]="DATA_LOSS";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wr{constructor(e,t){this.mapKeyFn=e,this.equalsFn=t,this.inner={},this.innerSize=0}get(e){const t=this.mapKeyFn(e),n=this.inner[t];if(n!==void 0){for(const[s,i]of n)if(this.equalsFn(s,e))return i}}has(e){return this.get(e)!==void 0}set(e,t){const n=this.mapKeyFn(e),s=this.inner[n];if(s===void 0)return this.inner[n]=[[e,t]],void this.innerSize++;for(let i=0;i<s.length;i++)if(this.equalsFn(s[i][0],e))return void(s[i]=[e,t]);s.push([e,t]),this.innerSize++}delete(e){const t=this.mapKeyFn(e),n=this.inner[t];if(n===void 0)return!1;for(let s=0;s<n.length;s++)if(this.equalsFn(n[s][0],e))return n.length===1?delete this.inner[t]:n.splice(s,1),this.innerSize--,!0;return!1}forEach(e){_r(this.inner,(t,n)=>{for(const[s,i]of n)e(s,i)})}isEmpty(){return kC(this.inner)}size(){return this.innerSize}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const jI=new we(ee.comparator);function lt(){return jI}const gp=new we(ee.comparator);function Fr(...r){let e=gp;for(const t of r)e=e.insert(t.key,t);return e}function mp(r){let e=gp;return r.forEach((t,n)=>e=e.insert(t,n.overlayedDocument)),e}function Tn(){return Us()}function Ep(){return Us()}function Us(){return new wr(r=>r.toString(),(r,e)=>r.isEqual(e))}const KI=new we(ee.comparator),qI=new Pe(ee.comparator);function ue(...r){let e=qI;for(const t of r)e=e.add(t);return e}const zI=new Pe(ce);function $I(){return zI}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function WI(){return new TextEncoder}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const QI=new Rn([4294967295,4294967295],0);function _f(r){const e=WI().encode(r),t=new _C;return t.update(e),new Uint8Array(t.digest())}function Df(r){const e=new DataView(r.buffer),t=e.getUint32(0,!0),n=e.getUint32(4,!0),s=e.getUint32(8,!0),i=e.getUint32(12,!0);return[new Rn([t,n],0),new Rn([s,i],0)]}class zc{constructor(e,t,n){if(this.bitmap=e,this.padding=t,this.hashCount=n,t<0||t>=8)throw new Ps(`Invalid padding: ${t}`);if(n<0)throw new Ps(`Invalid hash count: ${n}`);if(e.length>0&&this.hashCount===0)throw new Ps(`Invalid hash count: ${n}`);if(e.length===0&&t!==0)throw new Ps(`Invalid padding when bitmap length is 0: ${t}`);this.$e=8*e.length-t,this.Ue=Rn.fromNumber(this.$e)}ke(e,t,n){let s=e.add(t.multiply(Rn.fromNumber(n)));return s.compare(QI)===1&&(s=new Rn([s.getBits(0),s.getBits(1)],0)),s.modulo(this.Ue).toNumber()}Qe(e){return!!(this.bitmap[Math.floor(e/8)]&1<<e%8)}mightContain(e){if(this.$e===0)return!1;const t=_f(e),[n,s]=Df(t);for(let i=0;i<this.hashCount;i++){const o=this.ke(n,s,i);if(!this.Qe(o))return!1}return!0}static create(e,t,n){const s=e%8==0?0:8-e%8,i=new Uint8Array(Math.ceil(e/8)),o=new zc(i,s,t);return n.forEach(B=>o.insert(B)),o}insert(e){if(this.$e===0)return;const t=_f(e),[n,s]=Df(t);for(let i=0;i<this.hashCount;i++){const o=this.ke(n,s,i);this.qe(o)}}qe(e){const t=Math.floor(e/8),n=e%8;this.bitmap[t]|=1<<n}}class Ps extends Error{constructor(){super(...arguments),this.name="BloomFilterError"}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class vi{constructor(e,t,n,s,i,o){this.snapshotVersion=e,this.targetChanges=t,this.targetMismatches=n,this.documentUpdates=s,this.augmentedDocumentUpdates=i,this.resolvedLimboDocuments=o}static createSynthesizedRemoteEventForCurrentChange(e,t,n){const s=new Map;return s.set(e,bi.createSynthesizedTargetChangeForCurrentChange(e,t,n)),new vi(se.min(),s,new we(ce),lt(),lt(),ue())}}class bi{constructor(e,t,n,s,i){this.resumeToken=e,this.current=t,this.addedDocuments=n,this.modifiedDocuments=s,this.removedDocuments=i}static createSynthesizedTargetChangeForCurrentChange(e,t,n){return new bi(n,t,ue(),ue(),ue())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _o{constructor(e,t,n,s){this.Ke=e,this.removedTargetIds=t,this.key=n,this.We=s}}class _p{constructor(e,t){this.targetId=e,this.Ge=t}}class Dp{constructor(e,t,n=Ie.EMPTY_BYTE_STRING,s=null){this.state=e,this.targetIds=t,this.resumeToken=n,this.cause=s}}class yf{constructor(e){this.targetId=e,this.je=0,this.ze=wf(),this.He=Ie.EMPTY_BYTE_STRING,this.Je=!1,this.Ye=!0}get current(){return this.Je}get resumeToken(){return this.He}get Ze(){return this.je!==0}get Xe(){return this.Ye}et(e){e.approximateByteSize()>0&&(this.Ye=!0,this.He=e)}tt(){let e=ue(),t=ue(),n=ue();return this.ze.forEach((s,i)=>{switch(i){case 0:e=e.add(s);break;case 2:t=t.add(s);break;case 1:n=n.add(s);break;default:Z(38017,{changeType:i})}}),new bi(this.He,this.Je,e,t,n)}nt(){this.Ye=!1,this.ze=wf()}rt(e,t){this.Ye=!0,this.ze=this.ze.insert(e,t)}it(e){this.Ye=!0,this.ze=this.ze.remove(e)}st(){this.je+=1}_t(){this.je-=1,Y(this.je>=0,3241,{je:this.je,targetId:this.targetId})}ot(){this.Ye=!0,this.Je=!0}}const As="WatchChangeAggregator";class YI{constructor(e){this.ut=e,this.ct=new Map,this.lt=lt(),this.Et=oo(),this.ht=lt(),this.Tt=oo(),this.Pt=new we(ce)}It(e){for(const t of e.Ke)e.We&&e.We.isFoundDocument()?this.Rt(t,e.We):this.At(t,e.key,e.We);for(const t of e.removedTargetIds)this.At(t,e.key,e.We)}Vt(e){this.forEachTarget(e,t=>{const n=this.ct.get(t);if(n)switch(e.state){case 0:this.dt(t)&&n.et(e.resumeToken);break;case 1:n._t(),n.Ze||n.nt(),n.et(e.resumeToken);break;case 2:n._t(),n.Ze||this.removeTarget(t);break;case 3:this.dt(t)&&(n.ot(),n.et(e.resumeToken));break;case 4:this.dt(t)&&(this.ft(t),n.et(e.resumeToken));break;default:Z(56790,{state:e.state})}else K(As,`handleTargetChange received targetChange for untracked target ID (${t}) with state (${e.state})`)})}forEachTarget(e,t){e.targetIds.length>0?e.targetIds.forEach(t):this.ct.forEach((n,s)=>{this.dt(s)&&t(s)})}gt(e){return tr(e)?e.getPipelineSourceType()==="documents"&&e.getPipelineDocuments()?.length===1:Cp(e)}yt(e){const t=e.targetId,n=e.Ge.count,s=this.wt(t);if(s){const i=s.target;if(this.gt(i))if(n===0){const o=new ee(tr(i)?me.fromString(i.getPipelineDocuments()[0]):i.path);this.At(t,o,Xe.newNoDocument(o,se.min()))}else Y(n===1,20013,"Single document existence filter with count: "+n);else{const o=this.bt(t);if(o!==n){const B=this.St(e),c=B?this.xt(B,e,o):1;if(c!==0){this.ft(t);const u=c===2?"TargetPurposeExistenceFilterMismatchBloom":"TargetPurposeExistenceFilterMismatch";this.Pt=this.Pt.insert(t,u)}}}}}St(e){const t=e.Ge.unchangedNames;if(!t||!t.bits)return null;const{bits:{bitmap:n="",padding:s=0},hashCount:i=0}=t;let o,B;try{o=gr(n).toUint8Array()}catch(c){if(c instanceof VC)return xt("Decoding the base64 bloom filter in existence filter failed ("+c.message+"); ignoring the bloom filter and falling back to full re-query."),null;throw c}try{B=new zc(o,s,i)}catch(c){return xt(c instanceof Ps?"BloomFilter error: ":"Applying bloom filter failed: ",c),null}return B.$e===0?null:B}xt(e,t,n){return t.Ge.count===n-this.Dt(e,t.targetId)?0:2}Dt(e,t){const n=this.ut.getRemoteKeysForTarget(t);let s=0;return n.forEach(i=>{const o=this.ut.vt(),B=`projects/${o.projectId}/databases/${o.database}/documents/${i.path.canonicalString()}`;e.mightContain(B)||(this.At(t,i,null),s++)}),s}Ct(e){const t=new Map;this.ct.forEach((i,o)=>{const B=this.wt(o);if(B){if(i.current&&this.gt(B.target)){const c=tr(B.target)?me.fromString(B.target.getPipelineDocuments()[0]):B.target.path,u=new ee(c);this.Ft(u).has(o)||this.Ot(o,u)||this.At(o,u,Xe.newNoDocument(u,e))}i.Xe&&(t.set(o,i.tt()),i.nt())}});let n=ue();this.Tt.forEach((i,o)=>{let B=!0;o.forEachWhile(c=>{const u=this.wt(c);return!u||u.purpose==="TargetPurposeLimboResolution"||(B=!1,!1)}),B&&(n=n.add(i))}),this.lt.forEach((i,o)=>o.setReadTime(e)),this.ht.forEach((i,o)=>o.setReadTime(e));const s=new vi(e,t,this.Pt,this.lt,this.ht,n);return this.lt=lt(),this.Et=oo(),this.ht=lt(),this.Tt=oo(),this.Pt=new we(ce),s}Rt(e,t){const n=this.ct.get(e);if(!n||!this.dt(e))return void K(As,`addDocumentToTarget received document for unknown inactive target (${e})`);const s=this.Ot(e,t.key)?2:0;n.rt(t.key,s),tr(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t.key,t):this.lt=this.lt.insert(t.key,t),this.Et=this.Et.insert(t.key,this.Ft(t.key).add(e)),this.Tt=this.Tt.insert(t.key,this.Mt(t.key).add(e))}At(e,t,n){const s=this.ct.get(e);s&&this.dt(e)?(this.Ot(e,t)?s.rt(t,1):s.it(t),this.Tt=this.Tt.insert(t,this.Mt(t).delete(e)),this.Tt=this.Tt.insert(t,this.Mt(t).add(e)),n&&(tr(this.wt(e).target)&&this.wt(e).target.getPipelineFlavor()!=="exact"?this.ht=this.ht.insert(t,n):this.lt=this.lt.insert(t,n))):K(As,`removeDocumentFromTarget received document for unknown or inactive target (${e})`)}removeTarget(e){this.ct.delete(e)}bt(e){const t=this.ct.get(e);if(!t)return 0;const n=t.tt();return this.ut.getRemoteKeysForTarget(e).size+n.addedDocuments.size-n.removedDocuments.size}st(e){let t=this.ct.get(e);t||(K(As,`recordPendingTargetRequest set up tracking for target ID ${e}`),t=new yf(e),this.ct.set(e,t)),t.st()}Mt(e){let t=this.Tt.get(e);return t||(t=new Pe(ce),this.Tt=this.Tt.insert(e,t)),t}Ft(e){let t=this.Et.get(e);return t||(t=new Pe(ce),this.Et=this.Et.insert(e,t)),t}dt(e){const t=this.wt(e)!==null;return t||K(As,"Detected inactive target",e),t}wt(e){const t=this.ct.get(e);return t===void 0||t.Ze?null:this.ut.Nt(e)}ft(e){this.ct.set(e,new yf(e)),this.ut.getRemoteKeysForTarget(e).forEach(t=>{this.At(e,t,null)})}Ot(e,t){return this.ut.getRemoteKeysForTarget(e).has(t)}}function oo(){return new we(ee.comparator)}function wf(){return new we(ee.comparator)}const XI={asc:"ASCENDING",desc:"DESCENDING"},ZI={"<":"LESS_THAN","<=":"LESS_THAN_OR_EQUAL",">":"GREATER_THAN",">=":"GREATER_THAN_OR_EQUAL","==":"EQUAL","!=":"NOT_EQUAL","array-contains":"ARRAY_CONTAINS",in:"IN","not-in":"NOT_IN","array-contains-any":"ARRAY_CONTAINS_ANY"},e0={and:"AND",or:"OR"};class t0{constructor(e,t){this.databaseId=e,this.useProto3Json=t}}function YB(r,e){return r.useProto3Json||Ba(e)?e:{value:e}}function Hs(r,e){return r.useProto3Json?`${new Date(1e3*e.seconds).toISOString().replace(/\.\d*/,"").replace("Z","")}.${("000000000"+e.nanoseconds).slice(-9)}Z`:{seconds:""+e.seconds,nanos:e.nanoseconds}}function $c(r){const e=Fn(r);return new ge(e.seconds,e.nanos)}function XB(r,e){return r.useProto3Json?e.toBase64():e.toUint8Array()}function Do(r,e){return Hs(r,e.toTimestamp())}function Kt(r){return Y(!!r,49232),se.fromTimestamp($c(r))}function Wc(r,e){return ZB(r,e).canonicalString()}function ZB(r,e){const t=(function(s){return new me(["projects",s.projectId,"databases",s.database])})(r).child("documents");return e===void 0?t:t.child(e)}function yp(r){const e=me.fromString(r);return Y(vp(e),10190,{key:e.toString()}),e}function jo(r,e){return Wc(r.databaseId,e.path)}function gB(r,e){const t=yp(e);if(t.get(1)!==r.databaseId.projectId)throw new z(M.INVALID_ARGUMENT,"Tried to deserialize key from different project: "+t.get(1)+" vs "+r.databaseId.projectId);if(t.get(3)!==r.databaseId.database)throw new z(M.INVALID_ARGUMENT,"Tried to deserialize key from different database: "+t.get(3)+" vs "+r.databaseId.database);return new ee(Ip(t))}function wp(r,e){return Wc(r.databaseId,e)}function n0(r){const e=yp(r);return e.length===4?me.emptyPath():Ip(e)}function ec(r){return new me(["projects",r.databaseId.projectId,"databases",r.databaseId.database]).canonicalString()}function Ip(r){return Y(r.length>4&&r.get(4)==="documents",29091,{key:r.toString()}),r.popFirst(5)}function If(r,e,t){return{name:jo(r,e),fields:t.value.mapValue.fields}}function r0(r,e){let t;if("targetChange"in e){e.targetChange;const n=(function(u){return u==="NO_CHANGE"?0:u==="ADD"?1:u==="REMOVE"?2:u==="CURRENT"?3:u==="RESET"?4:Z(39313,{state:u})})(e.targetChange.targetChangeType||"NO_CHANGE"),s=e.targetChange.targetIds||[],i=(function(u,h){return u.useProto3Json?(Y(h===void 0||typeof h=="string",58123),Ie.fromBase64String(h||"")):(Y(h===void 0||h instanceof Buffer||h instanceof Uint8Array,16193),Ie.fromUint8Array(h||new Uint8Array))})(r,e.targetChange.resumeToken),o=e.targetChange.cause,B=o&&(function(u){const h=u.code===void 0?M.UNKNOWN:pp(u.code);return new z(h,u.message||"")})(o);t=new Dp(n,s,i,B||null)}else if("documentChange"in e){e.documentChange;const n=e.documentChange;n.document,n.document.name,n.document.updateTime;const s=gB(r,n.document.name),i=Kt(n.document.updateTime),o=n.document.createTime?Kt(n.document.createTime):se.min(),B=new mt({mapValue:{fields:n.document.fields}}),c=Xe.newFoundDocument(s,i,o,B),u=n.targetIds||[],h=n.removedTargetIds||[];t=new _o(u,h,c.key,c)}else if("documentDelete"in e){e.documentDelete;const n=e.documentDelete;n.document;const s=gB(r,n.document),i=n.readTime?Kt(n.readTime):se.min(),o=Xe.newNoDocument(s,i),B=n.removedTargetIds||[];t=new _o([],B,o.key,o)}else if("documentRemove"in e){e.documentRemove;const n=e.documentRemove;n.document;const s=gB(r,n.document),i=n.removedTargetIds||[];t=new _o([],i,s,null)}else{if(!("filter"in e))return Z(11601,{Bt:e});{e.filter;const n=e.filter;n.targetId;const{count:s=0,unchangedNames:i}=n,o=new HI(s,i),B=n.targetId;t=new _p(B,o)}}return t}function s0(r,e){let t;if(e instanceof Ai)t={update:If(r,e.key,e.value)};else if(e instanceof op)t={delete:jo(r,e.key)};else if(e instanceof yr)t={update:If(r,e.key,e.data),updateMask:d0(e.fieldMask)};else{if(!(e instanceof yI))return Z(16599,{Lt:e.type});t={verify:jo(r,e.key)}}return e.fieldTransforms.length>0&&(t.updateTransforms=e.fieldTransforms.map(n=>(function(i,o){const B=o.transform;if(B instanceof Mo)return{fieldPath:o.field.canonicalString(),setToServerValue:"REQUEST_TIME"};if(B instanceof si)return{fieldPath:o.field.canonicalString(),appendMissingElements:{values:B.elements}};if(B instanceof ii)return{fieldPath:o.field.canonicalString(),removeAllFromArray:{values:B.elements}};if(B instanceof oi)return{fieldPath:o.field.canonicalString(),increment:B.De};if(B instanceof Go)return{fieldPath:o.field.canonicalString(),minimum:B.De};if(B instanceof Uo)return{fieldPath:o.field.canonicalString(),maximum:B.De};throw Z(20930,{transform:o.transform})})(0,n))),e.precondition.isNone||(t.currentDocument=(function(s,i){return i.updateTime!==void 0?{updateTime:Do(s,i.updateTime)}:i.exists!==void 0?{exists:i.exists}:Z(27497)})(r,e.precondition)),t}function i0(r,e){return r&&r.length>0?(Y(e!==void 0,14353),r.map(t=>(function(s,i){let o=s.updateTime?Kt(s.updateTime):Kt(i);return o.isEqual(se.min())&&(o=Kt(i)),new EI(o,s.transformResults||[])})(t,e))):[]}function o0(r,e){return{documents:[wp(r,e.path)]}}function a0(r,e){const t={structuredQuery:{}},n=e.path;let s;e.collectionGroup!==null?(s=n,t.structuredQuery.from=[{collectionId:e.collectionGroup,allDescendants:!0}]):(s=n.popLast(),t.structuredQuery.from=[{collectionId:n.lastSegment()}]),t.parent=wp(r,s);const i=(function(u){if(u.length!==0)return Ap($t.create(u,"and"))})(e.filters);i&&(t.structuredQuery.where=i);const o=(function(u){if(u.length!==0)return u.map(h=>(function(g){return{field:Lr(g.field),direction:l0(g.dir)}})(h))})(e.orderBy);o&&(t.structuredQuery.orderBy=o);const B=YB(r,e.limit);return B!==null&&(t.structuredQuery.limit=B),e.startAt&&(t.structuredQuery.startAt=(function(u){return{before:u.inclusive,values:u.position}})(e.startAt)),e.endAt&&(t.structuredQuery.endAt=(function(u){return{before:!u.inclusive,values:u.position}})(e.endAt)),{$t:t,parent:s}}function B0(r){let e=n0(r.parent);const t=r.structuredQuery,n=t.from?t.from.length:0;let s=null;if(n>0){Y(n===1,65062);const h=t.from[0];h.allDescendants?s=h.collectionId:e=e.child(h.collectionId)}let i=[];t.where&&(i=(function(d){const g=Tp(d);return g instanceof $t&&cp(g)?g.getFilters():[g]})(t.where));let o=[];t.orderBy&&(o=(function(d){return d.map(g=>(function(p){return new Jo(xr(p.field),(function(L){switch(L){case"ASCENDING":return"asc";case"DESCENDING":return"desc";default:return}})(p.direction))})(g))})(t.orderBy));let B=null;t.limit&&(B=(function(d){let g;return g=typeof d=="object"?d.value:d,Ba(g)?null:g})(t.limit));let c=null;t.startAt&&(c=(function(d){const g=!!d.before,D=d.values||[];return new Ho(D,g)})(t.startAt));let u=null;return t.endAt&&(u=(function(d){const g=!d.before,D=d.values||[];return new Ho(D,g)})(t.endAt)),xI(e,s,o,i,B,"F",c,u)}function c0(r,e){const t=(function(s){switch(s){case"TargetPurposeListen":return null;case"TargetPurposeExistenceFilterMismatch":return"existence-filter-mismatch";case"TargetPurposeExistenceFilterMismatchBloom":return"existence-filter-mismatch-bloom";case"TargetPurposeLimboResolution":return"limbo-document";default:return Z(28987,{purpose:s})}})(e.purpose);return t==null?null:{"goog-listen-tags":t}}function u0(r,e){return{structuredPipeline:{pipeline:{stages:e.stages.map(t=>t._toProto(r))}}}}function Tp(r){return r.unaryFilter!==void 0?(function(t){switch(t.unaryFilter.op){case"IS_NAN":const n=xr(t.unaryFilter.field);return Le.create(n,"==",{doubleValue:NaN});case"IS_NULL":const s=xr(t.unaryFilter.field);return Le.create(s,"==",{nullValue:"NULL_VALUE"});case"IS_NOT_NAN":const i=xr(t.unaryFilter.field);return Le.create(i,"!=",{doubleValue:NaN});case"IS_NOT_NULL":const o=xr(t.unaryFilter.field);return Le.create(o,"!=",{nullValue:"NULL_VALUE"});case"OPERATOR_UNSPECIFIED":return Z(61313);default:return Z(60726)}})(r):r.fieldFilter!==void 0?(function(t){return Le.create(xr(t.fieldFilter.field),(function(s){switch(s){case"EQUAL":return"==";case"NOT_EQUAL":return"!=";case"GREATER_THAN":return">";case"GREATER_THAN_OR_EQUAL":return">=";case"LESS_THAN":return"<";case"LESS_THAN_OR_EQUAL":return"<=";case"ARRAY_CONTAINS":return"array-contains";case"IN":return"in";case"NOT_IN":return"not-in";case"ARRAY_CONTAINS_ANY":return"array-contains-any";case"OPERATOR_UNSPECIFIED":return Z(58110);default:return Z(50506)}})(t.fieldFilter.op),t.fieldFilter.value)})(r):r.compositeFilter!==void 0?(function(t){return $t.create(t.compositeFilter.filters.map(n=>Tp(n)),(function(s){switch(s){case"AND":return"and";case"OR":return"or";default:return Z(1026)}})(t.compositeFilter.op))})(r):Z(30097,{filter:r})}function l0(r){return XI[r]}function h0(r){return ZI[r]}function f0(r){return e0[r]}function Lr(r){return{fieldPath:r.canonicalString()}}function xr(r){return Dt.fromServerFormat(r.fieldPath)}function Ap(r){return r instanceof Le?(function(t){if(t.op==="=="){if(je(t.value))return{unaryFilter:{field:Lr(t.field),op:"IS_NAN"}};if(_t(t.value))return{unaryFilter:{field:Lr(t.field),op:"IS_NULL"}}}else if(t.op==="!="){if(je(t.value))return{unaryFilter:{field:Lr(t.field),op:"IS_NOT_NAN"}};if(_t(t.value))return{unaryFilter:{field:Lr(t.field),op:"IS_NOT_NULL"}}}return{fieldFilter:{field:Lr(t.field),op:h0(t.op),value:t.value}}})(r):r instanceof $t?(function(t){const n=t.getFilters().map(s=>Ap(s));return n.length===1?n[0]:{compositeFilter:{op:f0(t.op),filters:n}}})(r):Z(54877,{filter:r})}function d0(r){const e=[];return r.fields.forEach(t=>e.push(t.canonicalString())),{fieldPaths:e}}function vp(r){return r.length>=4&&r.get(0)==="projects"&&r.get(2)==="databases"}function bp(r){return!!r&&typeof r._toProto=="function"&&r._protoValueType==="ProtoValue"}function Bi(r,e){const t={fields:{}};return e.forEach((n,s)=>{if(typeof s!="string")throw new Error(`Cannot encode map with non-string key: ${s}`);t.fields[s]=n._toProto(r)}),{mapValue:t}}function Ko(r){return{stringValue:r}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Ca(r){return new t0(r,!0)}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Qc{constructor(e){this.value=e}isEqual(e){return this.value===e.value}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Yc{constructor(e,t){if(this.seconds=e,this.increment=t,!Number.isInteger(e)||e<0||e>4294967295)throw new Error("BsonTimestamp 'seconds' must be in the range of a 32-bit unsigned integer (0-4294967295).");if(!Number.isInteger(t)||t<0||t>4294967295)throw new Error("BsonTimestamp 'increment' must be in the range of a 32-bit unsigned integer (0-4294967295).")}isEqual(e){return this.seconds===e.seconds&&this.increment===e.increment}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Et{constructor(e,t=0){if(this.subtype=t,!Number.isInteger(t)||t<0||t>255)throw new z(M.INVALID_ARGUMENT,"The subtype for Bytes must be a value in the inclusive [0, 255] range.");this._byteString=e}static fromBase64String(e,t=0){try{return new Et(Ie.fromBase64String(e),t)}catch(n){throw new z(M.INVALID_ARGUMENT,"Failed to construct data from Base64 string: "+n)}}static fromUint8Array(e,t=0){return new Et(Ie.fromUint8Array(e),t)}toBase64(){return this._byteString.toBase64()}toUint8Array(){return this._byteString.toUint8Array()}get data(){return this.toUint8Array()}toString(){return"Bytes(base64: "+this.toBase64()+", subtype: "+this.subtype+")"}isEqual(e){return this.subtype===e.subtype&&this._byteString.isEqual(e._byteString)}toJSON(){const e={type:Et._jsonSchemaVersion,bytes:this.toBase64()};return this.subtype!==0&&(e.subtype=this.subtype),e}static fromJSON(e){if(Ii(e,Et._jsonSchema)){const t=e.subtype??0;return Et.fromBase64String(e.bytes,t)}}}Et._jsonSchemaVersion="firestore/bytes/1.0",Et._jsonSchema={type:be("string",Et._jsonSchemaVersion),bytes:be("string"),subtype:{...be("number"),optional:!0}};/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Xc{constructor(e){this.stringValue=e,this.value=X.fromString(e)}isEqual(e){return!(!this.value.ue()||!e.value.ue())||this.value.compareTo(e.value)===0}toJSON(){return{kt:{stringValue:this.stringValue}}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Zc{constructor(...e){for(let t=0;t<e.length;++t)if(e[t].length===0)throw new z(M.INVALID_ARGUMENT,"Invalid field name at argument $(i + 1). Field names must not be empty.");this._internalPath=new Dt(e)}isEqual(e){return this._internalPath.isEqual(e._internalPath)}}function C0(){return new Zc(qr)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Rp{constructor(e){this._methodName=e}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qt{constructor(e,t){if(!isFinite(e)||e<-90||e>90)throw new z(M.INVALID_ARGUMENT,"Latitude must be a number between -90 and 90, but was: "+e);if(!isFinite(t)||t<-180||t>180)throw new z(M.INVALID_ARGUMENT,"Longitude must be a number between -180 and 180, but was: "+t);this._lat=e,this._long=t}get latitude(){return this._lat}get longitude(){return this._long}isEqual(e){return this._lat===e._lat&&this._long===e._long}_compareTo(e){return ce(this._lat,e._lat)||ce(this._long,e._long)}toJSON(){return{latitude:this._lat,longitude:this._long,type:qt._jsonSchemaVersion}}static fromJSON(e){if(Ii(e,qt._jsonSchema))return new qt(e.latitude,e.longitude)}}qt._jsonSchemaVersion="firestore/geoPoint/1.0",qt._jsonSchema={type:be("string",qt._jsonSchemaVersion),latitude:be("number"),longitude:be("number")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eu{constructor(e){this.value=e}isEqual(e){return this.value===e.value}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nn{constructor(){this.type="MaxKey"}static instance(){return nn.MAX_KEY_VALUE_INSTANCE||(nn.MAX_KEY_VALUE_INSTANCE=new nn),nn.MAX_KEY_VALUE_INSTANCE}}nn.MAX_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class rn{constructor(){this.type="MinKey"}static instance(){return rn.MIN_KEY_VALUE_INSTANCE||(rn.MIN_KEY_VALUE_INSTANCE=new rn),rn.MIN_KEY_VALUE_INSTANCE}}rn.MIN_KEY_VALUE_INSTANCE=null;/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Ye{constructor(e){this.uid=e}isAuthenticated(){return this.uid!=null}toKey(){return this.isAuthenticated()?"uid:"+this.uid:"anonymous-user"}isEqual(e){return e.uid===this.uid}}Ye.UNAUTHENTICATED=new Ye(null),Ye.GOOGLE_CREDENTIALS=new Ye("google-credentials-uid"),Ye.FIRST_PARTY=new Ye("first-party-uid"),Ye.MOCK_USER=new Ye("mock-user");/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sn{constructor(){this.promise=new Promise((e,t)=>{this.resolve=e,this.reject=t})}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Sp{constructor(e,t){this.user=t,this.type="OAuth",this.headers=new Map,this.headers.set("Authorization",`Bearer ${e}`)}}class p0{getToken(){return Promise.resolve(null)}invalidateToken(){}start(e,t){e.enqueueRetryable(()=>t(Ye.UNAUTHENTICATED))}shutdown(){}}class g0{constructor(e){this.token=e,this.changeListener=null}getToken(){return Promise.resolve(this.token)}invalidateToken(){}start(e,t){this.changeListener=t,e.enqueueRetryable(()=>t(this.token.user))}shutdown(){this.changeListener=null}}class m0{constructor(e){this.Qt=e,this.currentUser=Ye.UNAUTHENTICATED,this.qt=0,this.forceRefresh=!1,this.auth=null}start(e,t){Y(this.Kt===void 0,42304);let n=this.qt;const s=c=>this.qt!==n?(n=this.qt,t(c)):Promise.resolve();let i=new Sn;this.Kt=()=>{this.qt++,this.currentUser=this.Wt(),i.resolve(),i=new Sn,e.enqueueRetryable(()=>s(this.currentUser))};const o=()=>{const c=i;e.enqueueRetryable(async()=>{await c.promise,await s(this.currentUser)})},B=c=>{K("FirebaseAuthCredentialsProvider","Auth detected"),this.auth=c,this.Kt&&(this.auth.addAuthTokenListener(this.Kt),o())};this.Qt.onInit(c=>B(c)),setTimeout(()=>{if(!this.auth){const c=this.Qt.getImmediate({optional:!0});c?B(c):(K("FirebaseAuthCredentialsProvider","Auth not yet detected"),i.resolve(),i=new Sn)}},0),o()}getToken(){const e=this.qt,t=this.forceRefresh;return this.forceRefresh=!1,this.auth?this.auth.getToken(t).then(n=>this.qt!==e?(K("FirebaseAuthCredentialsProvider","getToken aborted due to token change."),this.getToken()):n?(Y(typeof n.accessToken=="string",31837,{Gt:n}),new Sp(n.accessToken,this.currentUser)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.auth&&this.Kt&&this.auth.removeAuthTokenListener(this.Kt),this.Kt=void 0}Wt(){const e=this.auth&&this.auth.getUid();return Y(e===null||typeof e=="string",2055,{jt:e}),new Ye(e)}}class E0{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n,this.type="FirstParty",this.user=Ye.FIRST_PARTY,this.Yt=new Map}Zt(){return this.Jt?this.Jt():null}get headers(){this.Yt.set("X-Goog-AuthUser",this.zt);const e=this.Zt();return e&&this.Yt.set("Authorization",e),this.Ht&&this.Yt.set("X-Goog-Iam-Authorization-Token",this.Ht),this.Yt}}class _0{constructor(e,t,n){this.zt=e,this.Ht=t,this.Jt=n}getToken(){return Promise.resolve(new E0(this.zt,this.Ht,this.Jt))}start(e,t){e.enqueueRetryable(()=>t(Ye.FIRST_PARTY))}shutdown(){}invalidateToken(){}}class Tf{constructor(e){this.value=e,this.type="AppCheck",this.headers=new Map,e&&e.length>0&&this.headers.set("x-firebase-appcheck",this.value)}}class D0{constructor(e,t){this.Xt=t,this.forceRefresh=!1,this.appCheck=null,this.en=null,this.tn=null,vt(e)&&e.settings.appCheckToken&&(this.tn=e.settings.appCheckToken)}start(e,t){Y(this.Kt===void 0,3512);const n=i=>{if(i.error!=null)return K("FirebaseAppCheckTokenProvider",`Error getting App Check token; keeping existing streams until App Check provides a valid token. Error: ${i.error.message}`),Promise.resolve();const o=i.token!==this.en;return this.en=i.token,K("FirebaseAppCheckTokenProvider",`Received ${o?"new":"existing"} token.`),o?t(i.token):Promise.resolve()};this.Kt=i=>{e.enqueueRetryable(()=>n(i))};const s=i=>{K("FirebaseAppCheckTokenProvider","AppCheck detected"),this.appCheck=i,this.Kt&&this.appCheck.addTokenListener(this.Kt)};this.Xt.onInit(i=>s(i)),setTimeout(()=>{if(!this.appCheck){const i=this.Xt.getImmediate({optional:!0});i?s(i):K("FirebaseAppCheckTokenProvider","AppCheck not yet detected")}},0)}getToken(){if(this.tn)return Promise.resolve(new Tf(this.tn));const e=this.forceRefresh;return this.forceRefresh=!1,this.appCheck?this.appCheck.getToken(e).then(t=>t?(Y(typeof t.token=="string",44558,{tokenResult:t}),t.error==null&&(this.en=t.token),new Tf(t.token)):null):Promise.resolve(null)}invalidateToken(){this.forceRefresh=!0}shutdown(){this.appCheck&&this.Kt&&this.appCheck.removeTokenListener(this.Kt),this.Kt=void 0}}function Pp(r){const e={};return r.timeoutSeconds!==void 0&&(e.timeoutSeconds=r.timeoutSeconds),e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class y0{nn(e){}shutdown(){}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Af="ConnectivityMonitor";class vf{constructor(){this.rn=()=>this.sn(),this._n=()=>this.an(),this.un=[],this.cn()}nn(e){this.un.push(e)}shutdown(){window.removeEventListener("online",this.rn),window.removeEventListener("offline",this._n)}cn(){window.addEventListener("online",this.rn),window.addEventListener("offline",this._n)}sn(){K(Af,"Network connectivity changed: AVAILABLE");for(const e of this.un)e(0)}an(){K(Af,"Network connectivity changed: UNAVAILABLE");for(const e of this.un)e(1)}static En(){return typeof window<"u"&&window.addEventListener!==void 0&&window.removeEventListener!==void 0}}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let ao=null;function tc(){return ao===null?ao=(function(){return 268435456+Math.round(2147483648*Math.random())})():ao++,"0x"+ao.toString(16)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const mB="RestConnection",w0={BatchGetDocuments:"batchGet",Commit:"commit",RunQuery:"runQuery",RunAggregationQuery:"runAggregationQuery",ExecutePipeline:"executePipeline"};class I0{get hn(){return!1}constructor(e){this.databaseInfo=e,this.databaseId=e.databaseId;const t=e.ssl?"https":"http",n=encodeURIComponent(this.databaseId.projectId),s=encodeURIComponent(this.databaseId.database);this.Tn=t+"://"+e.host,this.Pn=`projects/${n}/databases/${s}`,this.In=this.databaseId.database===Oo?`project_id=${n}`:`project_id=${n}&database_id=${s}`}Rn(e,t,n,s,i){const o=tc(),B=this.An(e,t.toUriEncodedString());K(mB,`Sending RPC '${e}' ${o}:`,B,n);const c={"google-cloud-resource-prefix":this.Pn,"x-goog-request-params":this.In};this.Vn(c,s,i);const{host:u}=new URL(B),h=Er(u);return this.dn(e,B,c,n,h).then(d=>(K(mB,`Received RPC '${e}' ${o}: `,d),d),d=>{throw xt(mB,`RPC '${e}' ${o} failed with error: `,d,"url: ",B,"request:",n),d})}fn(e,t,n,s,i,o){return this.Rn(e,t,n,s,i)}Vn(e,t,n){if(e["X-Goog-Api-Client"]=(function(){return"gl-js/ fire/"+ns})(),e["Content-Type"]="text/plain",this.databaseInfo.appId&&(e["X-Firebase-GMPID"]=this.databaseInfo.appId),t&&t.headers.forEach((s,i)=>e[i]=s),n&&n.headers.forEach((s,i)=>e[i]=s),this.databaseInfo._customHeaders)for(const s of Object.keys(this.databaseInfo._customHeaders))e[s]=this.databaseInfo._customHeaders[s]}An(e,t){const n=w0[e];let s=`${this.Tn}/v1/${t}:${n}`;return this.databaseInfo.apiKey&&(s=`${s}?key=${encodeURIComponent(this.databaseInfo.apiKey)}`),s}terminate(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class T0{constructor(e){this.mn=e.mn,this.pn=e.pn}gn(e){this.yn=e}wn(e){this.bn=e}Sn(e){this.xn=e}onMessage(e){this.vn=e}close(){this.pn()}send(e){this.mn(e)}Dn(){this.yn()}Cn(){this.bn()}Fn(e){this.xn(e)}On(e){this.vn(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const We="WebChannelConnection",vs=(r,e,t)=>{r.listen(e,n=>{try{t(n)}catch(s){setTimeout(()=>{throw s},0)}})};class Hr extends I0{constructor(e){super(e),this.Mn=[],this.forceLongPolling=e.forceLongPolling,this.autoDetectLongPolling=e.autoDetectLongPolling,this.useFetchStreams=e.useFetchStreams,this.longPollingOptions=e.longPollingOptions}static Nn(){if(!Hr.Bn){const e=IC();vs(e,wC.STAT_EVENT,t=>{t.stat===kB.PROXY?K(We,"STAT_EVENT: detected buffering proxy"):t.stat===kB.NOPROXY&&K(We,"STAT_EVENT: detected no buffering proxy")}),Hr.Bn=!0}}dn(e,t,n,s,i){const o=tc();return new Promise((B,c)=>{const u=new DC;u.setWithCredentials(!0),u.listenOnce(yC.COMPLETE,()=>{try{switch(u.getLastErrorCode()){case Co.NO_ERROR:const d=u.getResponseJson();K(We,`XHR for RPC '${e}' ${o} received:`,JSON.stringify(d)),B(d);break;case Co.TIMEOUT:K(We,`RPC '${e}' ${o} timed out`),c(new z(M.DEADLINE_EXCEEDED,"Request time out"));break;case Co.HTTP_ERROR:const g=u.getStatus();if(K(We,`RPC '${e}' ${o} failed with status:`,g,"response text:",u.getResponseText()),g>0){let D=u.getResponseJson();Array.isArray(D)&&(D=D[0]);const p=D?.error;if(p&&p.status&&p.message){const N=(function(H){const W=H.toLowerCase().replace(/_/g,"-");return Object.values(M).indexOf(W)>=0?W:M.UNKNOWN})(p.status);c(new z(N,p.message))}else c(new z(M.UNKNOWN,"Server responded with status "+u.getStatus()))}else c(new z(M.UNAVAILABLE,"Connection failed."));break;default:Z(9055,{Ln:e,streamId:o,$n:u.getLastErrorCode(),Un:u.getLastError()})}}finally{K(We,`RPC '${e}' ${o} completed.`)}});const h=JSON.stringify(s);K(We,`RPC '${e}' ${o} sending request:`,s),u.send(t,"POST",h,n,15)})}kn(e,t,n){const s=tc(),i=[this.Tn,"/","google.firestore.v1.Firestore","/",e,"/channel"],o=this.createWebChannelTransport(),B={httpSessionIdParam:"gsessionid",initMessageHeaders:{},messageUrlParams:{database:`projects/${this.databaseId.projectId}/databases/${this.databaseId.database}`},sendRawJson:!0,supportsCrossDomainXhr:!0,internalChannelParams:{forwardChannelRequestTimeoutMs:6e5},forceLongPolling:this.forceLongPolling,detectBufferingProxy:this.autoDetectLongPolling},c=this.longPollingOptions.timeoutSeconds;c!==void 0&&(B.longPollingTimeout=Math.round(1e3*c)),this.useFetchStreams&&(B.useFetchStreams=!0),this.Vn(B.initMessageHeaders,t,n),B.encodeInitMessageHeaders=!0;const u=i.join("");K(We,`Creating RPC '${e}' stream ${s}: ${u}`,B);const h=o.createWebChannel(u,B);this.Qn(h);let d=!1,g=!1;const D=new T0({mn:p=>{g?K(We,`Not sending because RPC '${e}' stream ${s} is closed:`,p):(d||(K(We,`Opening RPC '${e}' stream ${s} transport.`),h.open(),d=!0),K(We,`RPC '${e}' stream ${s} sending:`,p),h.send(p))},pn:()=>h.close()});return vs(h,bs.EventType.OPEN,()=>{g||(K(We,`RPC '${e}' stream ${s} transport opened.`),D.Dn())}),vs(h,bs.EventType.CLOSE,()=>{g||(g=!0,K(We,`RPC '${e}' stream ${s} transport closed`),D.Fn(),this.qn(h))}),vs(h,bs.EventType.ERROR,p=>{g||(g=!0,xt(We,`RPC '${e}' stream ${s} transport errored. Name:`,p.name,"Message:",p.message),D.Fn(new z(M.UNAVAILABLE,"The operation could not be completed")))}),vs(h,bs.EventType.MESSAGE,p=>{if(!g){const N=p.data[0];Y(!!N,16349);const L=N,H=L?.error||L[0]?.error;if(H){K(We,`RPC '${e}' stream ${s} received error:`,H);const W=H.status;let $=(function(pe){const v=Re[pe];if(v!==void 0)return pp(v)})(W),ie=H.message;W==="NOT_FOUND"&&ie.includes("database")&&ie.includes("does not exist")&&ie.includes(this.databaseId.database)&&xt(`Database '${this.databaseId.database}' not found. Please check your project configuration.`),$===void 0&&($=M.INTERNAL,ie="Unknown error status: "+W+" with message "+H.message),g=!0,D.Fn(new z($,ie)),h.close()}else K(We,`RPC '${e}' stream ${s} received:`,N),D.On(N)}}),Hr.Nn(),setTimeout(()=>{D.Cn()},0),D}terminate(){this.Mn.forEach(e=>e.close()),this.Mn=[]}Qn(e){this.Mn.push(e)}qn(e){this.Mn=this.Mn.filter(t=>t===e)}Vn(e,t,n){super.Vn(e,t,n),this.databaseInfo.apiKey&&(e["x-goog-api-key"]=this.databaseInfo.apiKey)}createWebChannelTransport(){return TC()}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function A0(r){return new Hr(r)}Hr.Bn=!1;class Np{constructor(e,t,n=1e3,s=1.5,i=6e4){this.Kn=e,this.timerId=t,this.Wn=n,this.Gn=s,this.jn=i,this.zn=0,this.Hn=null,this.Jn=Date.now(),this.reset()}reset(){this.zn=0}Yn(){this.zn=this.jn}Zn(e){this.cancel();const t=Math.floor(this.zn+this.Xn()),n=Math.max(0,Date.now()-this.Jn),s=Math.max(0,t-n);s>0&&K("ExponentialBackoff",`Backing off for ${s} ms (base delay: ${this.zn} ms, delay with jitter: ${t} ms, last attempt: ${n} ms ago)`),this.Hn=this.Kn.enqueueAfterDelay(this.timerId,s,()=>(this.Jn=Date.now(),e())),this.zn*=this.Gn,this.zn<this.Wn&&(this.zn=this.Wn),this.zn>this.jn&&(this.zn=this.jn)}er(){this.Hn!==null&&(this.Hn.skipDelay(),this.Hn=null)}cancel(){this.Hn!==null&&(this.Hn.cancel(),this.Hn=null)}Xn(){return(Math.random()-.5)*this.zn}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const bf="PersistentStream";class Op{constructor(e,t,n,s,i,o,B,c){this.Kn=e,this.tr=n,this.nr=s,this.connection=i,this.authCredentialsProvider=o,this.appCheckCredentialsProvider=B,this.listener=c,this.state=0,this.rr=0,this.ir=null,this.sr=null,this.stream=null,this._r=0,this.ar=new Np(e,t)}ur(){return this.state===1||this.state===5||this.cr()}cr(){return this.state===2||this.state===3}start(){this._r=0,this.state!==4?this.auth():this.lr()}async stop(){this.ur()&&await this.close(0)}Er(){this.state=0,this.ar.reset()}hr(){this.cr()&&this.ir===null&&(this.ir=this.Kn.enqueueAfterDelay(this.tr,6e4,()=>this.Tr()))}Pr(e){this.Ir(),this.stream.send(e)}async Tr(){if(this.cr())return this.close(0)}Ir(){this.ir&&(this.ir.cancel(),this.ir=null)}Rr(){this.sr&&(this.sr.cancel(),this.sr=null)}async close(e,t){this.Ir(),this.Rr(),this.ar.cancel(),this.rr++,e!==4?this.ar.reset():t&&t.code===M.RESOURCE_EXHAUSTED?(cn(t.toString()),cn("Using maximum backoff delay to prevent overloading the backend."),this.ar.Yn()):t&&t.code===M.UNAUTHENTICATED&&this.state!==3&&(this.authCredentialsProvider.invalidateToken(),this.appCheckCredentialsProvider.invalidateToken()),this.stream!==null&&(this.Ar(),this.stream.close(),this.stream=null),this.state=e,await this.listener.Sn(t)}Ar(){}auth(){this.state=1;const e=this.Vr(this.rr),t=this.rr;Promise.all([this.authCredentialsProvider.getToken(),this.appCheckCredentialsProvider.getToken()]).then(([n,s])=>{this.rr===t&&this.dr(n,s)},n=>{e(()=>{const s=new z(M.UNKNOWN,"Fetching auth token failed: "+n.message);return this.mr(s)})})}dr(e,t){const n=this.Vr(this.rr);this.stream=this.pr(e,t),this.stream.gn(()=>{n(()=>this.listener.gn())}),this.stream.wn(()=>{n(()=>(this.state=2,this.sr=this.Kn.enqueueAfterDelay(this.nr,1e4,()=>(this.cr()&&(this.state=3),Promise.resolve())),this.listener.wn()))}),this.stream.Sn(s=>{n(()=>this.mr(s))}),this.stream.onMessage(s=>{n(()=>++this._r===1?this.gr(s):this.onNext(s))})}lr(){this.state=5,this.ar.Zn(async()=>{this.state=0,this.start()})}mr(e){return K(bf,`close with error: ${e}`),this.stream=null,this.close(4,e)}Vr(e){return t=>{this.Kn.enqueueAndForget(()=>this.rr===e?t():(K(bf,"stream callback skipped by getCloseGuardedDispatcher."),Promise.resolve()))}}}class v0 extends Op{constructor(e,t,n,s,i,o){super(e,"listen_stream_connection_backoff","listen_stream_idle","health_check_timeout",t,n,s,o),this.serializer=i}pr(e,t){return this.connection.kn("Listen",e,t)}gr(e){return this.onNext(e)}onNext(e){this.ar.reset();const t=r0(this.serializer,e),n=(function(i){if(!("targetChange"in i))return se.min();const o=i.targetChange;return o.targetIds&&o.targetIds.length?se.min():o.readTime?Kt(o.readTime):se.min()})(e);return this.listener.yr(t,n)}wr(e){const t={};t.database=ec(this.serializer),t.addTarget=(function(i,o){let B;const c=o.target;if(B=tr(c)?{pipelineQuery:u0(i,c)}:Cp(c)?{documents:o0(i,c)}:{query:a0(i,c).$t},B.targetId=o.targetId,o.resumeToken.approximateByteSize()>0){B.resumeToken=XB(i,o.resumeToken);const u=YB(i,o.expectedCount);u!==null&&(B.expectedCount=u)}else if(o.snapshotVersion.compareTo(se.min())>0){B.readTime=Hs(i,o.snapshotVersion.toTimestamp());const u=YB(i,o.expectedCount);u!==null&&(B.expectedCount=u)}return B})(this.serializer,e);const n=c0(this.serializer,e);n&&(t.labels=n),this.Pr(t)}br(e){const t={};t.database=ec(this.serializer),t.removeTarget=e,this.Pr(t)}}class b0 extends Op{constructor(e,t,n,s,i,o){super(e,"write_stream_connection_backoff","write_stream_idle","health_check_timeout",t,n,s,o),this.serializer=i}get Sr(){return this._r>0}start(){this.lastStreamToken=void 0,super.start()}Ar(){this.Sr&&this.vr([])}pr(e,t){return this.connection.kn("Write",e,t)}gr(e){return Y(!!e.streamToken,31322),this.lastStreamToken=e.streamToken,Y(!e.writeResults||e.writeResults.length===0,55816),this.listener.Dr()}onNext(e){Y(!!e.streamToken,12678),this.lastStreamToken=e.streamToken,this.ar.reset();const t=i0(e.writeResults,e.commitTime),n=Kt(e.commitTime);return this.listener.Cr(n,t)}Fr(){const e={};e.database=ec(this.serializer),this.Pr(e)}vr(e){const t={streamToken:this.lastStreamToken,writes:e.map(n=>s0(this.serializer,n))};this.Pr(t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class R0{}class S0 extends R0{constructor(e,t,n,s){super(),this.authCredentials=e,this.appCheckCredentials=t,this.connection=n,this.serializer=s,this.Or=!1}Mr(){if(this.Or)throw new z(M.FAILED_PRECONDITION,"The client has already been terminated.")}Rn(e,t,n,s){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([i,o])=>this.connection.Rn(e,ZB(t,n),s,i,o)).catch(i=>{throw i.name==="FirebaseError"?(i.code===M.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),i):new z(M.UNKNOWN,i.toString())})}fn(e,t,n,s,i){return this.Mr(),Promise.all([this.authCredentials.getToken(),this.appCheckCredentials.getToken()]).then(([o,B])=>this.connection.fn(e,ZB(t,n),s,o,B,i)).catch(o=>{throw o.name==="FirebaseError"?(o.code===M.UNAUTHENTICATED&&(this.authCredentials.invalidateToken(),this.appCheckCredentials.invalidateToken()),o):new z(M.UNKNOWN,o.toString())})}terminate(){this.Or=!0,this.connection.terminate()}}function P0(r,e,t,n){return new S0(r,e,t,n)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const N0="ComponentProvider",Rf=new Map;function O0(r,e,t,n,s){return new lI(r,e,t,s.host,s.ssl,s.experimentalForceLongPolling,s.experimentalAutoDetectLongPolling,Pp(s.experimentalLongPollingOptions),s.useFetchStreams,s.isUsingEmulator,n,s._customHeaders,s.grpcFlowControlWindow)}/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Sf={didRun:!1,sequenceNumbersCollected:0,targetsRemoved:0,documentsRemoved:0},Fp=41943040;class ct{static withCacheSize(e){return new ct(e,ct.DEFAULT_COLLECTION_PERCENTILE,ct.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT)}constructor(e,t,n){this.cacheSizeCollectionThreshold=e,this.percentileToCollect=t,this.maximumSequenceNumbersToCollect=n}}ct.DEFAULT_COLLECTION_PERCENTILE=10,ct.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT=1e3,ct.DEFAULT=new ct(Fp,ct.DEFAULT_COLLECTION_PERCENTILE,ct.DEFAULT_MAX_SEQUENCE_NUMBERS_TO_COLLECT),ct.DISABLED=new ct(-1,0,0);/**
 * @license
 * Copyright 2018 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class pa{constructor(e,t){this.previousValue=e,t&&(t.sequenceNumberHandler=n=>this.Nr(n),this.Br=n=>t.writeSequenceNumber(n))}Nr(e){return this.previousValue=Math.max(e,this.previousValue),this.previousValue}next(){const e=++this.previousValue;return this.Br&&this.Br(e),e}}pa.Lr=-1;/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const F0="The current tab is not in the required state to perform this operation. It might be necessary to refresh the browser tab.";class L0{constructor(){this.onCommittedListeners=[]}addOnCommittedListener(e){this.onCommittedListeners.push(e)}raiseOnCommittedEvent(){this.onCommittedListeners.forEach(e=>e())}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */async function rs(r){if(r.code!==M.FAILED_PRECONDITION||r.message!==F0)throw r;K("LocalStore","Unexpectedly lost primary lease")}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class k{constructor(e){this.nextCallback=null,this.catchCallback=null,this.result=void 0,this.error=void 0,this.isDone=!1,this.callbackAttached=!1,e(t=>{this.isDone=!0,this.result=t,this.nextCallback&&this.nextCallback(t)},t=>{this.isDone=!0,this.error=t,this.catchCallback&&this.catchCallback(t)})}catch(e){return this.next(void 0,e)}next(e,t){return this.callbackAttached&&Z(59440),this.callbackAttached=!0,this.isDone?this.error?this.wrapFailure(t,this.error):this.wrapSuccess(e,this.result):new k((n,s)=>{this.nextCallback=i=>{this.wrapSuccess(e,i).next(n,s)},this.catchCallback=i=>{this.wrapFailure(t,i).next(n,s)}})}toPromise(){return new Promise((e,t)=>{this.next(e,t)})}wrapUserFunction(e){try{const t=e();return t instanceof k?t:k.resolve(t)}catch(t){return k.reject(t)}}wrapSuccess(e,t){return e?this.wrapUserFunction(()=>e(t)):k.resolve(t)}wrapFailure(e,t){return e?this.wrapUserFunction(()=>e(t)):k.reject(t)}static resolve(e){return new k((t,n)=>{t(e)})}static reject(e){return new k((t,n)=>{n(e)})}static waitFor(e){return new k((t,n)=>{let s=0,i=0,o=!1;e.forEach(B=>{++s,B.next(()=>{++i,o&&i===s&&t()},c=>n(c))}),o=!0,i===s&&t()})}static or(e){let t=k.resolve(!1);for(const n of e)t=t.next(s=>s?k.resolve(s):n());return t}static forEach(e,t){const n=[];return e.forEach((s,i)=>{n.push(t.call(this,s,i))}),this.waitFor(n)}static mapArray(e,t){return new k((n,s)=>{const i=e.length,o=new Array(i);let B=0;for(let c=0;c<i;c++){const u=c;t(e[u]).next(h=>{o[u]=h,++B,B===i&&n(o)},h=>s(h))}})}static doWhile(e,t){return new k((n,s)=>{const i=()=>{e()===!0?t().next(()=>{i()},s):n()};i()})}}function x0(r){const e=r.match(/Android ([\d.]+)/i),t=e?e[1].split(".").slice(0,2).join("."):"-1";return Number(t)}function ss(r){return r.name==="IndexedDbTransactionError"}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Pf="LruGarbageCollector",k0=1048576;function Nf([r,e],[t,n]){const s=ce(r,t);return s===0?ce(e,n):s}class V0{constructor(e){this.ui=e,this.buffer=new Pe(Nf),this.ci=0}li(){return++this.ci}Ei(e){const t=[e,this.li()];if(this.buffer.size<this.ui)this.buffer=this.buffer.add(t);else{const n=this.buffer.last();Nf(t,n)<0&&(this.buffer=this.buffer.delete(n).add(t))}}get maxValue(){return this.buffer.last()[0]}}class M0{constructor(e,t,n){this.garbageCollector=e,this.asyncQueue=t,this.localStore=n,this.hi=null}start(){this.garbageCollector.params.cacheSizeCollectionThreshold!==-1&&this.Ti(6e4)}stop(){this.hi&&(this.hi.cancel(),this.hi=null)}get started(){return this.hi!==null}Ti(e){K(Pf,`Garbage collection scheduled in ${e}ms`),this.hi=this.asyncQueue.enqueueAfterDelay("lru_garbage_collection",e,async()=>{this.hi=null;try{await this.localStore.collectGarbage(this.garbageCollector)}catch(t){ss(t)?K(Pf,"Ignoring IndexedDB error during garbage collection: ",t):await rs(t)}await this.Ti(3e5)})}}class G0{constructor(e,t){this.Pi=e,this.params=t}calculateTargetCount(e,t){return this.Pi.Ii(e).next(n=>Math.floor(t/100*n))}nthSequenceNumber(e,t){if(t===0)return k.resolve(pa.Lr);const n=new V0(t);return this.Pi.forEachTarget(e,s=>n.Ei(s.sequenceNumber)).next(()=>this.Pi.Ri(e,s=>n.Ei(s))).next(()=>n.maxValue)}removeTargets(e,t,n){return this.Pi.removeTargets(e,t,n)}removeOrphanedDocuments(e,t){return this.Pi.removeOrphanedDocuments(e,t)}collect(e,t){return this.params.cacheSizeCollectionThreshold===-1?(K("LruGarbageCollector","Garbage collection skipped; disabled"),k.resolve(Sf)):this.getCacheSize(e).next(n=>n<this.params.cacheSizeCollectionThreshold?(K("LruGarbageCollector",`Garbage collection skipped; Cache size ${n} is lower than threshold ${this.params.cacheSizeCollectionThreshold}`),Sf):this.Ai(e,t))}getCacheSize(e){return this.Pi.getCacheSize(e)}Ai(e,t){let n,s,i,o,B,c,u;const h=Date.now();return this.calculateTargetCount(e,this.params.percentileToCollect).next(d=>(d>this.params.maximumSequenceNumbersToCollect?(K("LruGarbageCollector",`Capping sequence numbers to collect down to the maximum of ${this.params.maximumSequenceNumbersToCollect} from ${d}`),s=this.params.maximumSequenceNumbersToCollect):s=d,o=Date.now(),this.nthSequenceNumber(e,s))).next(d=>(n=d,B=Date.now(),this.removeTargets(e,n,t))).next(d=>(i=d,c=Date.now(),this.removeOrphanedDocuments(e,n))).next(d=>(u=Date.now(),Nr()<=le.DEBUG&&K("LruGarbageCollector",`LRU Garbage Collection
	Counted targets in ${o-h}ms
	Determined least recently used ${s} in `+(B-o)+`ms
	Removed ${i} targets in `+(c-B)+`ms
	Removed ${d} documents in `+(u-c)+`ms
Total Duration: ${u-h}ms`),k.resolve({didRun:!0,sequenceNumbersCollected:s,targetsRemoved:i,documentsRemoved:d})))}}function U0(r,e){return new G0(r,e)}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Lp="firestore.googleapis.com",Of=!0;class Ff{constructor(e){if(e.host===void 0){if(e.ssl!==void 0)throw new z(M.INVALID_ARGUMENT,"Can't provide ssl option if host option is not set");this.host=Lp,this.ssl=Of}else this.host=e.host,this.ssl=e.ssl??Of;if(this.isUsingEmulator=e.emulatorOptions!==void 0,this.credentials=e.credentials,this.ignoreUndefinedProperties=!!e.ignoreUndefinedProperties,this.localCache=e.localCache,e._customHeaders&&(this._customHeaders={...e._customHeaders}),e.cacheSizeBytes===void 0)this.cacheSizeBytes=Fp;else{if(e.cacheSizeBytes!==-1&&e.cacheSizeBytes<k0)throw new z(M.INVALID_ARGUMENT,"cacheSizeBytes must be at least 1048576");this.cacheSizeBytes=e.cacheSizeBytes}if(cI("experimentalForceLongPolling",e.experimentalForceLongPolling,"experimentalAutoDetectLongPolling",e.experimentalAutoDetectLongPolling),this.experimentalForceLongPolling=!!e.experimentalForceLongPolling,this.experimentalForceLongPolling?this.experimentalAutoDetectLongPolling=!1:e.experimentalAutoDetectLongPolling===void 0?this.experimentalAutoDetectLongPolling=!0:this.experimentalAutoDetectLongPolling=!!e.experimentalAutoDetectLongPolling,this.experimentalLongPollingOptions=Pp(e.experimentalLongPollingOptions??{}),(function(n){if(n.timeoutSeconds!==void 0){if(isNaN(n.timeoutSeconds))throw new z(M.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (must not be NaN)`);if(n.timeoutSeconds<5)throw new z(M.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (minimum allowed value is 5)`);if(n.timeoutSeconds>30)throw new z(M.INVALID_ARGUMENT,`invalid long polling timeout: ${n.timeoutSeconds} (maximum allowed value is 30)`)}})(this.experimentalLongPollingOptions),this.useFetchStreams=!!e.useFetchStreams,e.grpcFlowControlWindow!==void 0){if(typeof e.grpcFlowControlWindow!="number"||e.grpcFlowControlWindow<=0||e.grpcFlowControlWindow>2147483647||!Number.isInteger(e.grpcFlowControlWindow))throw new z(M.INVALID_ARGUMENT,"grpcFlowControlWindow must be a positive integer and cannot exceed 2147483647");this.grpcFlowControlWindow=e.grpcFlowControlWindow}}isEqual(e){return this.host===e.host&&this.ssl===e.ssl&&this.credentials===e.credentials&&this.cacheSizeBytes===e.cacheSizeBytes&&this.experimentalForceLongPolling===e.experimentalForceLongPolling&&this.experimentalAutoDetectLongPolling===e.experimentalAutoDetectLongPolling&&(function(n,s){return n.timeoutSeconds===s.timeoutSeconds})(this.experimentalLongPollingOptions,e.experimentalLongPollingOptions)&&this.ignoreUndefinedProperties===e.ignoreUndefinedProperties&&this.useFetchStreams===e.useFetchStreams&&this.grpcFlowControlWindow===e.grpcFlowControlWindow&&(function(n,s){if(n===s)return!0;if(!n||!s)return!1;const i=Object.keys(n),o=Object.keys(s);if(i.length!==o.length)return!1;for(const B of i)if(n[B]!==s[B])return!1;return!0})(this._customHeaders,e._customHeaders)}}let tu=class{constructor(e,t,n,s){this._authCredentials=e,this._appCheckCredentials=t,this._databaseId=n,this._app=s,this.type="firestore-lite",this._persistenceKey="(lite)",this._settings=new Ff({}),this._settingsFrozen=!1,this._emulatorOptions={},this._terminateTask="notTerminated"}get app(){if(!this._app)throw new z(M.FAILED_PRECONDITION,"Firestore was not initialized using the Firebase SDK. 'app' is not available");return this._app}get _initialized(){return this._settingsFrozen}get _terminated(){return this._terminateTask!=="notTerminated"}_setSettings(e){if(this._settingsFrozen)throw new z(M.FAILED_PRECONDITION,"Firestore has already been started and its settings can no longer be changed. You can only modify settings before calling any other methods on a Firestore object.");this._settings=new Ff(e),this._emulatorOptions=e.emulatorOptions||{},e.credentials!==void 0&&(this._authCredentials=(function(n){if(!n)return new p0;switch(n.type){case"firstParty":return new _0(n.sessionIndex||"0",n.iamToken||null,n.authTokenFactory||null);case"provider":return n.client;default:throw new z(M.INVALID_ARGUMENT,"makeAuthCredentialsProvider failed due to invalid credential type")}})(e.credentials))}_getSettings(){return this._settings}_getEmulatorOptions(){return this._emulatorOptions}_freezeSettings(){return this._settingsFrozen=!0,this._settings}_delete(){return this._terminateTask==="notTerminated"&&(this._terminateTask=this._terminate()),this._terminateTask}async _restart(){this._terminateTask==="notTerminated"?await this._terminate():this._terminateTask="notTerminated"}toJSON(){return{app:this._app,databaseId:this._databaseId,settings:this._settings}}_terminate(){return(function(t){const n=Rf.get(t);n&&(K(N0,"Removing Datastore"),Rf.delete(t),n.terminate())})(this),Promise.resolve()}};function H0(r,e,t,n={}){r=pr(r,tu);const s=Er(e),i=r._getSettings(),o={...i,emulatorOptions:r._getEmulatorOptions()},B=`${e}:${t}`;s&&Cc(`https://${B}`),i.host!==Lp&&i.host!==B&&xt("Host has been set in both settings() and connectFirestoreEmulator(), emulator host will be used.");const c={...i,host:B,ssl:s,emulatorOptions:n};if(!On(c,o)&&(r._setSettings(c),n.mockUserToken)){let u,h;if(typeof n.mockUserToken=="string")u=n.mockUserToken,h=Ye.MOCK_USER;else{u=Im(n.mockUserToken,r._app?.options.projectId);const d=n.mockUserToken.sub||n.mockUserToken.user_id;if(!d)throw new z(M.INVALID_ARGUMENT,"mockUserToken must contain 'sub' or 'user_id' field!");h=new Ye(d)}r._authCredentials=new g0(new Sp(u,h))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nu{constructor(e,t,n){this.converter=t,this._query=n,this.type="query",this.firestore=e}withConverter(e){return new nu(this.firestore,e,this._query)}}class Se{constructor(e,t,n){this.converter=t,this._key=n,this.type="document",this.firestore=e}get _path(){return this._key.path}get id(){return this._key.path.lastSegment()}get path(){return this._key.path.canonicalString()}get parent(){return new ci(this.firestore,this.converter,this._key.path.popLast())}withConverter(e){return new Se(this.firestore,e,this._key)}toJSON(){return{type:Se._jsonSchemaVersion,referencePath:this._key.toString()}}static fromJSON(e,t,n){if(Ii(t,Se._jsonSchema))return new Se(e,n||null,new ee(me.fromString(t.referencePath)))}}Se._jsonSchemaVersion="firestore/documentReference/1.0",Se._jsonSchema={type:be("string",Se._jsonSchemaVersion),referencePath:be("string")};class ci extends nu{constructor(e,t,n){super(e,t,Kc(n)),this._path=n,this.type="collection"}get id(){return this._query.path.lastSegment()}get path(){return this._query.path.canonicalString()}get parent(){const e=this._path.popLast();return e.isEmpty()?null:new Se(this.firestore,null,new ee(e))}withConverter(e){return new ci(this.firestore,e,this._path)}}function ga(r,e,...t){if(r=Ne(r),arguments.length===1&&(e=xc.newId()),BI("doc","path",e),r instanceof tu){const n=me.fromString(e,...t);return nf(n),new Se(r,null,new ee(n))}{if(!(r instanceof Se||r instanceof ci))throw new z(M.INVALID_ARGUMENT,"Expected first argument to doc() to be a CollectionReference, a DocumentReference or FirebaseFirestore");const n=r._path.child(me.fromString(e,...t));return nf(n),new Se(r.firestore,r instanceof ci?r.converter:null,new ee(n))}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ru{constructor(e,t){this.pattern=e,this.options=t}isEqual(e){return this.pattern===e.pattern&&this.options===e.options}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ft{constructor(e){this._values=(e||[]).map(t=>t)}toArray(){return this._values.map(e=>e)}isEqual(e){return(function(n,s){if(n.length!==s.length)return!1;for(let i=0;i<n.length;++i)if(n[i]!==s[i])return!1;return!0})(this._values,e._values)}toJSON(){return{type:ft._jsonSchemaVersion,vectorValues:this._values}}static fromJSON(e){if(Ii(e,ft._jsonSchema)){if(Array.isArray(e.vectorValues)&&e.vectorValues.every(t=>typeof t=="number"))return new ft(e.vectorValues);throw new z(M.INVALID_ARGUMENT,"Expected 'vectorValues' field to be a number array")}}}ft._jsonSchemaVersion="firestore/vectorValue/1.0",ft._jsonSchema={type:be("string",ft._jsonSchemaVersion),vectorValues:be("object")};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const J0=/^__.*__$/;class j0{constructor(e,t,n){this.data=e,this.fieldMask=t,this.fieldTransforms=n}toMutation(e,t){return this.fieldMask!==null?new yr(e,this.data,this.fieldMask,t,this.fieldTransforms):new Ai(e,this.data,t,this.fieldTransforms)}}function xp(r){switch(r){case 0:case 2:case 1:return!0;case 3:case 4:return!1;default:throw Z(40011,{dataSource:r})}}class su{constructor(e,t,n,s,i,o){this.settings=e,this.databaseId=t,this.serializer=n,this.ignoreUndefinedProperties=s,i===void 0&&this.validatePath(),this.fieldTransforms=i||[],this.fieldMask=o||[]}get path(){return this.settings.path}get dataSource(){return this.settings.dataSource}contextWith(e){return new su({...this.settings,...e},this.databaseId,this.serializer,this.ignoreUndefinedProperties,this.fieldTransforms,this.fieldMask)}childContextForField(e){const t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePathSegment(e),n}childContextForFieldPath(e){const t=this.path?.child(e),n=this.contextWith({path:t,arrayElement:!1});return n.validatePath(),n}childContextForArray(e){return this.contextWith({path:void 0,arrayElement:!0})}createError(e){return qo(e,this.settings.methodName,this.settings.hasConverter||!1,this.path,this.settings.targetDoc)}contains(e){return this.fieldMask.find(t=>e.isPrefixOf(t))!==void 0||this.fieldTransforms.find(t=>e.isPrefixOf(t.field))!==void 0}validatePath(){if(this.path)for(let e=0;e<this.path.length;e++)this.validatePathSegment(this.path.get(e))}validatePathSegment(e){if(e.length===0)throw this.createError("Document fields must not be empty");if(xp(this.dataSource)&&J0.test(e))throw this.createError('Document fields cannot begin and end with "__"')}}class K0{constructor(e,t,n){this.databaseId=e,this.ignoreUndefinedProperties=t,this.serializer=n||Ca(e)}createContext(e,t,n,s=!1){return new su({dataSource:e,methodName:t,targetDoc:n,path:Dt.emptyPath(),arrayElement:!1,hasConverter:s},this.databaseId,this.serializer,this.ignoreUndefinedProperties)}}function q0(r){const e=r._freezeSettings(),t=Ca(r._databaseId);return new K0(r._databaseId,!!e.ignoreUndefinedProperties,t)}function z0(r,e,t,n,s,i={}){const o=r.createContext(i.merge||i.mergeFields?2:0,e,t,s);Gp("Data must be an object, but it was:",o,n);const B=kp(n,o);let c,u;if(i.merge)c=new Ft(o.fieldMask),u=o.fieldTransforms;else if(i.mergeFields){const h=[];for(const d of i.mergeFields){const g=ma(e,d,t);if(!o.contains(g))throw new z(M.INVALID_ARGUMENT,`Field '${g}' is specified in your field mask but missing from your input data.`);Q0(h,g)||h.push(g)}c=new Ft(h),u=o.fieldTransforms.filter(d=>c.covers(d.field))}else c=null,u=o.fieldTransforms;return new j0(new mt(B),c,u)}function ui(r,e,t){if(Mp(r=Ne(r)))return Gp("Unsupported field value:",e,r),kp(r,e);if(r instanceof Rp)return(function(s,i){if(!xp(i.dataSource))throw i.createError(`${s._methodName}() can only be used with update() and set()`);if(!i.path)throw i.createError(`${s._methodName}() is not currently supported inside arrays`);const o=s._toFieldTransform(i);o&&i.fieldTransforms.push(o)})(r,e),null;if(r===void 0&&e.ignoreUndefinedProperties)return null;if(e.path&&e.fieldMask.push(e.path),r instanceof Array){if(e.settings.arrayElement&&e.dataSource!==4)throw e.createError("Nested arrays are not supported");return(function(s,i){const o=[];let B=0;for(const c of s){let u=ui(c,i.childContextForArray(B));u==null&&(u={nullValue:"NULL_VALUE"}),o.push(u),B++}return{arrayValue:{values:o}}})(r,e)}return(function(s,i,o){if((s=Ne(s))===null)return{nullValue:"NULL_VALUE"};if(typeof s=="number")return ua(i.serializer,s);if(typeof s=="boolean")return{booleanValue:s};if(typeof s=="string")return{stringValue:s};if(s instanceof Date){const B=ge.fromDate(s);return{timestampValue:Hs(i.serializer,B)}}if(s instanceof ge){const B=new ge(s.seconds,1e3*Math.floor(s.nanoseconds/1e3));return{timestampValue:Hs(i.serializer,B)}}if(Vp(s)){const B=ge.fromInstant(s),c=new ge(B.seconds,1e3*Math.floor(B.nanoseconds/1e3));return{timestampValue:Hs(i.serializer,c)}}if(s instanceof qt)return{geoPointValue:{latitude:s.latitude,longitude:s.longitude}};if(s instanceof Et)return s.subtype===0?{bytesValue:XB(i.serializer,s._byteString)}:(function(c,u){const h=u.toUint8Array(),d=new Uint8Array(h.length+1);return d[0]=u.subtype,d.set(h,1),{mapValue:{fields:{[ca]:{bytesValue:XB(c,Ie.fromUint8Array(d))}}}}})(i.serializer,s);if(s instanceof Se){const B=i.databaseId,c=s.firestore._databaseId;if(!c.isEqual(B))throw i.createError(`Document reference is for database ${c.projectId}/${c.database} but should be for database ${B.projectId}/${B.database}`);return{referenceValue:Wc(s.firestore._databaseId||i.databaseId,s._key.path)}}if(s instanceof ft)return(function(c,u){const h=c instanceof ft?c.toArray():c;return{mapValue:{fields:{[Gc]:{stringValue:Uc},[Zs]:{arrayValue:{values:h.map(g=>{if(typeof g!="number")throw u.createError("VectorValues must only contain numeric values.");return Jc(u.serializer,g)})}}}}}})(s,i);if(s instanceof ru)return(function(c){return{mapValue:{fields:{[An]:{mapValue:{fields:{[Fo]:{stringValue:c.pattern},[Lo]:{stringValue:c.options}}}}}}}})(s);if(s instanceof Qc)return(function(c){return{mapValue:{fields:{[ei]:{stringValue:c.value}}}}})(s);if(s instanceof eu)return(function(c){return{mapValue:{fields:{[Dr]:Ur(c.value)}}}})(s);if(s instanceof Xc)return(function(c){return{mapValue:{fields:{[Ln]:{stringValue:c.stringValue}}}}})(s);if(s instanceof Yc)return(function(c){return{mapValue:{fields:{[sr]:{mapValue:{fields:{[xo]:Ur(c.seconds),[ko]:Ur(c.increment)}}}}}}})(s);if(s instanceof rn)return(function(){return{mapValue:{fields:{[jC]:{nullValue:"NULL_VALUE"}}}}})();if(s instanceof nn)return(function(){return{mapValue:{fields:{[Hc]:{nullValue:"NULL_VALUE"}}}}})();if(bp(s))return s._toProto(i.serializer);throw i.createError(`Unsupported field value: ${kc(s)}`)})(r,e)}function kp(r,e){const t={};return kC(r)?e.path&&e.path.length>0&&e.fieldMask.push(e.path):_r(r,(n,s)=>{const i=ui(s,e.childContextForField(n));i!=null&&(t[n]=i)}),{mapValue:{fields:t}}}function Vp(r){if(typeof r!="object"||r===null)return!1;if(typeof Temporal<"u"&&typeof Temporal.Instant=="function"&&r instanceof Temporal.Instant)return!0;const e=r;return e[Symbol.toStringTag]==="Temporal.Instant"&&typeof e.i=="bigint"}function Mp(r){return!(typeof r!="object"||r===null||r instanceof Array||r instanceof Date||r instanceof ge||r instanceof qt||r instanceof Et||r instanceof Se||r instanceof Rp||r instanceof ft||r instanceof rn||r instanceof nn||r instanceof eu||r instanceof Xc||r instanceof ru||r instanceof Qc||r instanceof Yc||Vp(r)||bp(r))}function Gp(r,e,t){if(!Mp(t)||!wi(t)){const n=kc(t);throw n==="an object"?e.createError(r+" a custom object"):e.createError(r+" "+n)}}function ma(r,e,t){if((e=Ne(e))instanceof Zc)return e._internalPath;if(typeof e=="string")return W0(r,e);throw qo("Field path arguments must be of type string or ",r,!1,void 0,t)}const $0=new RegExp("[~\\*/\\[\\]]");function W0(r,e,t){if(e.search($0)>=0)throw qo(`Invalid field path (${e}). Paths must not contain '~', '*', '/', '[', or ']'`,r,!1,void 0,t);try{return new Zc(...e.split("."))._internalPath}catch{throw qo(`Invalid field path (${e}). Paths must not be empty, begin with '.', end with '.', or contain '..'`,r,!1,void 0,t)}}function qo(r,e,t,n,s){const i=n&&!n.isEmpty(),o=s!==void 0;let B=`Function ${e}() called with invalid data`;t&&(B+=" (via `toFirestore()`)"),B+=". ";let c="";return(i||o)&&(c+=" (found",i&&(c+=` in field ${n}`),o&&(c+=` in document ${s}`),c+=")"),new z(M.INVALID_ARGUMENT,B+r+c)}function Q0(r,e){return r.some(t=>t.isEqual(e))}function Y0(r){return typeof r._readUserData=="function"}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class nt{constructor(e){this.optionDefinitions=e}_getKnownOptions(e,t){const n=mt.empty();for(const s in this.optionDefinitions)if(this.optionDefinitions.hasOwnProperty(s)){const i=this.optionDefinitions[s];if(s in e){const o=e[s];let B;i.nestedOptions&&wi(o)?B={mapValue:{fields:new nt(i.nestedOptions).getOptionsProto(t,o)}}:o&&(B=ui(o,t)??void 0),B&&n.set(Dt.fromServerFormat(i.serverName),B)}}return n}getOptionsProto(e,t,n){const s=this._getKnownOptions(t,e);if(n){const i=new Map(aI(n,(o,B)=>[Dt.fromServerFormat(B),o!==void 0?ui(o,e):null]));s.setAll(i)}return s.value.mapValue.fields??{}}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function X0(r){return typeof r=="object"&&r!==null&&!!("nullValue"in r&&(r.nullValue===null||r.nullValue==="NULL_VALUE")||"booleanValue"in r&&(r.booleanValue===null||typeof r.booleanValue=="boolean")||"integerValue"in r&&(r.integerValue===null||typeof r.integerValue=="number"||typeof r.integerValue=="string")||"doubleValue"in r&&(r.doubleValue===null||typeof r.doubleValue=="number")||"timestampValue"in r&&(r.timestampValue===null||(function(t){return typeof t=="object"&&t!==null&&"seconds"in t&&(t.seconds===null||typeof t.seconds=="number"||typeof t.seconds=="string")&&"nanos"in t&&(t.nanos===null||typeof t.nanos=="number")})(r.timestampValue))||"stringValue"in r&&(r.stringValue===null||typeof r.stringValue=="string")||"bytesValue"in r&&(r.bytesValue===null||r.bytesValue instanceof Uint8Array)||"referenceValue"in r&&(r.referenceValue===null||typeof r.referenceValue=="string")||"geoPointValue"in r&&(r.geoPointValue===null||(function(t){return typeof t=="object"&&t!==null&&"latitude"in t&&(t.latitude===null||typeof t.latitude=="number")&&"longitude"in t&&(t.longitude===null||typeof t.longitude=="number")})(r.geoPointValue))||"arrayValue"in r&&(r.arrayValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("values"in t)||t.values!==null&&!Array.isArray(t.values))})(r.arrayValue))||"mapValue"in r&&(r.mapValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("fields"in t)||t.fields!==null&&!wi(t.fields))})(r.mapValue))||"fieldReferenceValue"in r&&(r.fieldReferenceValue===null||typeof r.fieldReferenceValue=="string")||"functionValue"in r&&(r.functionValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("name"in t)||t.name!==null&&typeof t.name!="string"||!("args"in t)||t.args!==null&&!Array.isArray(t.args))})(r.functionValue))||"pipelineValue"in r&&(r.pipelineValue===null||(function(t){return typeof t=="object"&&t!==null&&!(!("stages"in t)||t.stages!==null&&!Array.isArray(t.stages))})(r.pipelineValue)))}function Z0(r){return new ft(r)}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function U(r){let e;return r instanceof jn?r:(e=wi(r)?iT(r):r instanceof Array?oT(r):Up(r,void 0),e)}function EB(r){if(r instanceof jn)return r;if(r instanceof ft)return li(r);if(Array.isArray(r))return li(Z0(r));throw new Error("Unsupported value: "+typeof r)}function Ea(r){return JC(r)?nT(r):U(r)}class jn{constructor(){this._protoValueType="ProtoValue"}add(e){return new F("add",[this,U(e)],"add")}asBoolean(){if(this instanceof Vn)return this;if(this instanceof is)return new Jp(this);if(this instanceof Ri)return new sT(this);if(this instanceof F)return new Hp(this);throw new z("invalid-argument",`Conversion of type ${typeof this} to BooleanExpression not supported.`)}subtract(e){return new F("subtract",[this,U(e)],"subtract")}multiply(e){return new F("multiply",[this,U(e)],"multiply")}divide(e){return new F("divide",[this,U(e)],"divide")}mod(e){return new F("mod",[this,U(e)],"mod")}equal(e){return new F("equal",[this,U(e)],"equal").asBoolean()}notEqual(e){return new F("not_equal",[this,U(e)],"notEqual").asBoolean()}lessThan(e){return new F("less_than",[this,U(e)],"lessThan").asBoolean()}lessThanOrEqual(e){return new F("less_than_or_equal",[this,U(e)],"lessThanOrEqual").asBoolean()}greaterThan(e){return new F("greater_than",[this,U(e)],"greaterThan").asBoolean()}greaterThanOrEqual(e){return new F("greater_than_or_equal",[this,U(e)],"greaterThanOrEqual").asBoolean()}arrayConcat(e,...t){const n=[e,...t].map(s=>U(s));return new F("array_concat",[this,...n],"arrayConcat")}arrayContains(e){return new F("array_contains",[this,U(e)],"arrayContains").asBoolean()}arrayContainsAll(e){const t=Array.isArray(e)?new Ns(e.map(U),"arrayContainsAll"):e;return new F("array_contains_all",[this,t],"arrayContainsAll").asBoolean()}arrayContainsAny(e){const t=Array.isArray(e)?new Ns(e.map(U),"arrayContainsAny"):e;return new F("array_contains_any",[this,t],"arrayContainsAny").asBoolean()}arrayReverse(){return new F("array_reverse",[this])}arrayLength(){return new F("array_length",[this],"arrayLength")}equalAny(e){const t=Array.isArray(e)?new Ns(e.map(U),"equalAny"):e;return new F("equal_any",[this,t],"equalAny").asBoolean()}notEqualAny(e){const t=Array.isArray(e)?new Ns(e.map(U),"notEqualAny"):e;return new F("not_equal_any",[this,t],"notEqualAny").asBoolean()}exists(){return new F("exists",[this],"exists").asBoolean()}charLength(){return new F("char_length",[this],"charLength")}like(e){return new F("like",[this,U(e)],"like").asBoolean()}regexContains(e){return new F("regex_contains",[this,U(e)],"regexContains").asBoolean()}regexFind(e){return new F("regex_find",[this,U(e)],"regexFind")}regexFindAll(e){return new F("regex_find_all",[this,U(e)],"regexFindAll")}regexMatch(e){return new F("regex_match",[this,U(e)],"regexMatch").asBoolean()}stringContains(e){return new F("string_contains",[this,U(e)],"stringContains").asBoolean()}startsWith(e){return new F("starts_with",[this,U(e)],"startsWith").asBoolean()}endsWith(e){return new F("ends_with",[this,U(e)],"endsWith").asBoolean()}toLower(){return new F("to_lower",[this],"toLower")}toUpper(){return new F("to_upper",[this],"toUpper")}trim(e){const t=[this];return e&&t.push(U(e)),new F("trim",t,"trim")}ltrim(e){const t=[this];return e&&t.push(U(e)),new F("ltrim",t,"ltrim")}rtrim(e){const t=[this];return e&&t.push(U(e)),new F("rtrim",t,"rtrim")}type(){return new F("type",[this])}isType(e){return new F("is_type",[this,li(e)],"isType").asBoolean()}stringConcat(e,...t){const n=[e,...t].map(U);return new F("string_concat",[this,...n],"stringConcat")}stringIndexOf(e){return new F("string_index_of",[this,U(e)],"stringIndexOf")}stringRepeat(e){return new F("string_repeat",[this,U(e)],"stringRepeat")}stringReplaceAll(e,t){return new F("string_replace_all",[this,U(e),U(t)],"stringReplaceAll")}stringReplaceOne(e,t){return new F("string_replace_one",[this,U(e),U(t)],"stringReplaceOne")}concat(e,...t){const n=[e,...t].map(U);return new F("concat",[this,...n],"concat")}reverse(){return new F("reverse",[this],"reverse")}arrayFilter(e,t){return new F("array_filter",[this,U(e),t],"arrayFilter")}arrayTransform(e,t){return new F("array_transform",[this,U(e),t],"arrayTransform")}arrayTransformWithIndex(e,t,n){return new F("array_transform",[this,U(e),U(t),n],"arrayTransformWithIndex")}arraySlice(e,t){const n=[this,U(e)];return t!==void 0&&n.push(U(t)),new F("array_slice",n,"arraySlice")}arrayFirst(){return new F("array_first",[this],"arrayFirst")}arrayFirstN(e){return new F("array_first_n",[this,U(e)],"arrayFirstN")}arrayLast(){return new F("array_last",[this],"arrayLast")}arrayLastN(e){return new F("array_last_n",[this,U(e)],"arrayLastN")}arrayMaximum(){return new F("maximum",[this],"arrayMaximum")}arrayMaximumN(e){return new F("maximum_n",[this,U(e)],"arrayMaximumN")}arrayMinimum(){return new F("minimum",[this],"arrayMinimum")}arrayMinimumN(e){return new F("minimum_n",[this,U(e)],"arrayMinimumN")}arrayIndexOf(e){return new F("array_index_of",[this,U(e),U("first")],"arrayIndexOf")}arrayLastIndexOf(e){return new F("array_index_of",[this,U(e),U("last")],"arrayLastIndexOf")}arrayIndexOfAll(e){return new F("array_index_of_all",[this,U(e)],"arrayIndexOfAll")}byteLength(){return new F("byte_length",[this],"byteLength")}ceil(){return new F("ceil",[this])}floor(){return new F("floor",[this])}abs(){return new F("abs",[this])}exp(){return new F("exp",[this])}mapGet(e){return new F("map_get",[this,li(e)],"mapGet")}mapSet(e,t,...n){const s=[this,U(e),U(t),...n.map(U)];return new F("map_set",s,"mapSet")}mapKeys(){return new F("map_keys",[this],"mapKeys")}mapValues(){return new F("map_values",[this],"mapValues")}mapEntries(){return new F("map_entries",[this],"mapEntries")}getField(e){return new F("get_field",[this,U(e)],"get_field")}count(){return gt._create("count",[this],"count")}sum(){return gt._create("sum",[this],"sum")}average(){return gt._create("average",[this],"average")}minimum(){return gt._create("minimum",[this],"minimum")}maximum(){return gt._create("maximum",[this],"maximum")}first(){return gt._create("first",[this],"first")}last(){return gt._create("last",[this],"last")}arrayAgg(){return gt._create("array_agg",[this],"arrayAgg")}arrayAggDistinct(){return gt._create("array_agg_distinct",[this],"arrayAggDistinct")}countDistinct(){return gt._create("count_distinct",[this],"countDistinct")}logicalMaximum(e,...t){const n=[e,...t];return new F("maximum",[this,...n.map(U)],"logicalMaximum")}logicalMinimum(e,...t){const n=[e,...t];return new F("minimum",[this,...n.map(U)],"minimum")}vectorLength(){return new F("vector_length",[this],"vectorLength")}cosineDistance(e){return new F("cosine_distance",[this,EB(e)],"cosineDistance")}dotProduct(e){return new F("dot_product",[this,EB(e)],"dotProduct")}euclideanDistance(e){return new F("euclidean_distance",[this,EB(e)],"euclideanDistance")}unixMicrosToTimestamp(){return new F("unix_micros_to_timestamp",[this],"unixMicrosToTimestamp")}timestampToUnixMicros(){return new F("timestamp_to_unix_micros",[this],"timestampToUnixMicros")}unixMillisToTimestamp(){return new F("unix_millis_to_timestamp",[this],"unixMillisToTimestamp")}timestampToUnixMillis(){return new F("timestamp_to_unix_millis",[this],"timestampToUnixMillis")}unixSecondsToTimestamp(){return new F("unix_seconds_to_timestamp",[this],"unixSecondsToTimestamp")}timestampToUnixSeconds(){return new F("timestamp_to_unix_seconds",[this],"timestampToUnixSeconds")}timestampAdd(e,t){return new F("timestamp_add",[this,U(e),U(t)],"timestampAdd")}timestampSubtract(e,t){return new F("timestamp_subtract",[this,U(e),U(t)],"timestampSubtract")}timestampDiff(e,t){return new F("timestamp_diff",[this,Ea(e),U(t)],"timestampDiff")}timestampExtract(e,t){const n=[this,U(e)];return t&&n.push(U(t)),new F("timestamp_extract",n,"timestampExtract")}documentId(){return new F("document_id",[this],"documentId")}parent(){return new F("parent",[this],"parent")}substring(e,t){const n=U(e);return new F("substring",t===void 0?[this,n]:[this,n,U(t)],"substring")}arrayGet(e){return new F("array_get",[this,U(e)],"arrayGet")}isError(){return new F("is_error",[this],"isError").asBoolean()}ifError(e){const t=new F("if_error",[this,U(e)],"ifError");return e instanceof Vn?t.asBoolean():t}isAbsent(){return new F("is_absent",[this],"isAbsent").asBoolean()}mapRemove(e){return new F("map_remove",[this,U(e)],"mapRemove")}mapMerge(e,...t){const n=U(e),s=t.map(U);return new F("map_merge",[this,n,...s],"mapMerge")}pow(e){return new F("pow",[this,U(e)])}trunc(e){return e===void 0?new F("trunc",[this]):new F("trunc",[this,U(e)],"trunc")}round(e){return e===void 0?new F("round",[this]):new F("round",[this,U(e)],"round")}collectionId(){return new F("collection_id",[this])}length(){return new F("length",[this])}ln(){return new F("ln",[this])}sqrt(){return new F("sqrt",[this])}stringReverse(){return new F("string_reverse",[this])}ifAbsent(e){return new F("if_absent",[this,U(e)],"ifAbsent")}ifNull(e){return new F("if_null",[this,U(e)],"ifNull")}coalesce(e,...t){return new F("coalesce",[this,U(e),...t.map(U)],"coalesce")}join(e){return new F("join",[this,U(e)],"join")}log10(){return new F("log10",[this])}arraySum(){return new F("sum",[this])}split(e){return new F("split",[this,U(e)])}timestampTruncate(e,t){const n=[this,U(e)];return t&&n.push(U(t)),new F("timestamp_trunc",n)}ascending(){return aT(this)}descending(){return BT(this)}as(e){return new tT(this,e,"as")}}class gt{constructor(e,t){this.name=e,this.params=t,this.exprType="AggregateFunction",this._protoValueType="ProtoValue"}static _create(e,t,n){const s=new gt(e,t);return s._methodName=n,s}as(e){return new eT(this,e,"as")}over(e){return new uT(this.name,this.params,new cT(e),"over")}_toProto(e){return{functionValue:{name:this.name,args:this.params.map(t=>t._toProto(e))}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e))}}class eT{constructor(e,t,n){this.aggregate=e,this.alias=t,this._methodName=n}_readUserData(e){this.aggregate._readUserData(e)}}class tT{constructor(e,t,n){this.expr=e,this.alias=t,this._methodName=n,this.exprType="AliasedExpression",this.selectable=!0}_readUserData(e){this.expr._readUserData(e)}}class Ns extends jn{constructor(e,t){super(),this.fi=e,this._methodName=t,this.expressionType="ListOfExpressions"}_toProto(e){return{arrayValue:{values:this.fi.map(t=>t._toProto(e))}}}_readUserData(e){this.fi.forEach(t=>t._readUserData(e))}}class Ri extends jn{constructor(e,t){super(),this.fieldPath=e,this._methodName=t,this.expressionType="Field",this.selectable=!0}get _fieldPath(){return this.fieldPath}get fieldName(){return this.fieldPath.canonicalString()}get alias(){return this.fieldName}get expr(){return this}geoDistance(e){return new F("geo_distance",[this,U(e)],"geoDistance")}_toProto(e){return{fieldReferenceValue:this.fieldPath.canonicalString()}}_readUserData(e){}}function nT(r){return rT(r,"field")}function rT(r,e){return new Ri(typeof r=="string"?qr===r?C0()._internalPath:ma("field",r):r._internalPath,e)}class is extends jn{constructor(e,t){super(),this.value=e,this._methodName=t,this.expressionType="Constant"}static _fromProto(e){const t=new is(e,void 0);return t._protoValue=e,t}_toProto(e){return Y(this._protoValue!==void 0,237),this._protoValue}_getValue(){return this._protoValue}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,X0(this._protoValue)||(this._protoValue=ui(this.value,e))}}function li(r,e){return Up(r,"constant")}function Up(r,e){const t=new is(r,e);return typeof r=="boolean"?new Jp(t):t}class F extends jn{constructor(e,t,n,s){super(),this.name=e,this.params=t,this.expressionType="Function",this._optionsProto=void 0,n!==void 0&&(this._methodName=n),s!==void 0&&(this._options=s)}get _optionsUtil(){return new nt({})}_toProto(e){const t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this._optionsProto&&(t.functionValue.options=this._optionsProto),t}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this._options&&(this._optionsProto=this._optionsUtil.getOptionsProto(e,this._options))}}class Vn extends jn{get _methodName(){return this._expr._methodName}countIf(){return gt._create("count_if",[this],"countIf")}not(){return new F("not",[this],"not").asBoolean()}conditional(e,t){return new F("conditional",[this,e,t],"conditional")}ifError(e){const t=U(e),n=new F("if_error",[this,t],"ifError");return t instanceof Vn?n.asBoolean():n}_toProto(e){return this._expr._toProto(e)}_readUserData(e){this._expr._readUserData(e)}}class Hp extends Vn{constructor(e){super(),this._expr=e,this.expressionType="Function"}}class Jp extends Vn{constructor(e){super(),this._expr=e,this.expressionType="Constant"}_getValue(){return this._expr._getValue()}}class sT extends Vn{constructor(e){super(),this._expr=e,this.expressionType="Field"}}function iT(r,e){const t=[];for(const n in r)if(Object.prototype.hasOwnProperty.call(r,n)){const s=r[n];t.push(li(n)),t.push(U(s))}return new F("map",t,"map")}function oT(r){return(function(t,n){return new F("array",t.map(s=>U(s)),n)})(r,"array")}function aT(r){return new jp(Ea(r),"ascending","ascending")}function BT(r){return new jp(Ea(r),"descending","descending")}class jp{constructor(e,t,n){this.expr=e,this.direction=t,this._methodName=n,this._protoValueType="ProtoValue"}_toProto(e){return{mapValue:{fields:{direction:Ko(this.direction),expression:this.expr._toProto(e)}}}}_readUserData(e){this.expr._readUserData(e)}}function _B(r){return r instanceof jn}class cT{constructor(e){this._protoValueType="ProtoValue";const t=e.sort;this.partition=(e.partition??[]).map(Ea),this.sort=t===void 0?[]:Array.isArray(t)?t:[t],this.documents=e.documents,this.range=e.range}_toProto(e){const t={};return this.partition.length>0&&(t.partition={arrayValue:{values:this.partition.map(n=>n._toProto(e))}}),this.sort.length>0&&(t.sort={arrayValue:{values:this.sort.map(n=>n._toProto(e))}}),this.documents!==void 0&&(t.documents=this.frameToProto(e,this.documents)),this.range!==void 0&&(t.range=this.frameToProto(e,this.range)),{mapValue:{fields:t}}}_readUserData(e){this.partition.forEach(t=>t._readUserData(e)),this.sort.forEach(t=>t._readUserData(e));for(const t of[this.documents,this.range])t!==void 0&&(_B(t.preceding)&&t.preceding._readUserData(e),_B(t.following)&&t.following._readUserData(e))}frameToProto(e,t){const n={};t.preceding!==void 0&&(n.preceding=this.frameBoundToProto(e,t.preceding,"preceding")),t.following!==void 0&&(n.following=this.frameBoundToProto(e,t.following,"following"));const s=t.unit;return s!==void 0&&(n.unit=Ko(s)),{mapValue:{fields:n}}}frameBoundToProto(e,t,n){if(typeof t=="number")return ua(e,t);if(JC(t))return Ko(t);if(_B(t))return t._toProto(e);throw new z("invalid-argument",`Invalid window frame bound: '${n}'. Expected a number, 'current', 'unbounded', or an Expression.`)}}class uT{constructor(e,t=[],n,s){this.name=e,this.params=t,this.window=n,this._methodName=s,this.exprType="WindowFunction",this._protoValueType="ProtoValue"}as(e){return new lT(this,e,"as")}_toProto(e){const t={functionValue:{name:this.name,args:this.params.map(n=>n._toProto(e))}};return this.window===void 0?t:{functionValue:{name:"over",args:[t,this.window._toProto(e)]}}}_readUserData(e){e=this._methodName?e.contextWith({methodName:this._methodName}):e,this.params.forEach(t=>t._readUserData(e)),this.window?._readUserData(e)}}class lT{constructor(e,t,n){this.windowFunction=e,this.alias=t,this._methodName=n}_readUserData(e){this.windowFunction._readUserData(e)}}class wt{constructor(e){this.optionsProto=void 0,{rawOptions:this.rawOptions,...this.knownOptions}=e}_readUserData(e){this.optionsProto=this._optionsUtil.getOptionsProto(e,this.knownOptions,this.rawOptions)}_toProto(e){return{name:this._name,options:this.optionsProto}}}class Kp extends wt{get _name(){return"add_fields"}get _optionsUtil(){return new nt({})}constructor(e,t){super(t),this.fields=e}_toProto(e){return{...super._toProto(e),args:[Bi(e,this.fields)]}}_readUserData(e){super._readUserData(e),Mn(this.fields,e)}}class qp extends wt{get _name(){return"aggregate"}get _optionsUtil(){return new nt({})}constructor(e,t,n){super(n),this.groups=e,this.accumulators=t}_toProto(e){return{...super._toProto(e),args:[Bi(e,this.accumulators),Bi(e,this.groups)]}}_readUserData(e){super._readUserData(e),Mn(this.groups,e),Mn(this.accumulators,e)}}class zp extends wt{get _name(){return"distinct"}get _optionsUtil(){return new nt({})}constructor(e,t){super(t),this.groups=e}_toProto(e){return{...super._toProto(e),args:[Bi(e,this.groups)]}}_readUserData(e){super._readUserData(e),Mn(this.groups,e)}}class _a extends wt{get _name(){return"collection"}get _optionsUtil(){return new nt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.gi=fT(e)}_toProto(e){return{...super._toProto(e),args:[{referenceValue:this.gi}]}}_readUserData(e){super._readUserData(e)}}class Da extends wt{get _name(){return"collection_group"}get _optionsUtil(){return new nt({forceIndex:{serverName:"force_index"}})}constructor(e,t){super(t),this.collectionId=e}_toProto(e){return{...super._toProto(e),args:[{referenceValue:""},{stringValue:this.collectionId}]}}_readUserData(e){super._readUserData(e)}}class iu extends wt{get _name(){return"database"}get _optionsUtil(){return new nt({})}_toProto(e){return{...super._toProto(e)}}_readUserData(e){super._readUserData(e)}}class ou extends wt{get _name(){return"documents"}get _optionsUtil(){return new nt({})}constructor(e,t){if(super(t),!e||e.length===0)throw new z(M.INVALID_ARGUMENT,"Empty document paths are not allowed in DocumentsSource");const n=e.map(i=>i.startsWith("/")?i:"/"+i),s=new Set(n);if(s.size!==n.length)throw new z(M.INVALID_ARGUMENT,"Duplicate document paths are not allowed in DocumentsSource");this.yi=n,this.wi=s}_toProto(e){return{...super._toProto(e),args:this.yi.map(t=>({referenceValue:t}))}}_readUserData(e){super._readUserData(e)}}class au extends wt{get _name(){return"where"}get _optionsUtil(){return new nt({})}constructor(e,t){super(t),this.condition=e}_toProto(e){return{...super._toProto(e),args:[this.condition._toProto(e)]}}_readUserData(e){super._readUserData(e),Mn(this.condition,e)}}class hi extends wt{get _name(){return"limit"}get _optionsUtil(){return new nt({})}constructor(e,t){Y(!isNaN(e)&&e!==1/0&&e!==-1/0,34860),super(t),this.limit=e}_toProto(e){return{...super._toProto(e),args:[ua(e,this.limit)]}}}class Lf extends wt{get _name(){return"offset"}get _optionsUtil(){return new nt({})}constructor(e,t){super(t),this.offset=e}_toProto(e){return{...super._toProto(e),args:[ua(e,this.offset)]}}}class hT extends wt{get _name(){return"select"}get _optionsUtil(){return new nt({})}constructor(e,t){super(t),this.selections=e}_toProto(e){return{...super._toProto(e),args:[Bi(e,this.selections)]}}_readUserData(e){super._readUserData(e),Mn(this.selections,e)}}class Bu extends wt{get _name(){return"sort"}get _optionsUtil(){return new nt({})}constructor(e,t){super(t),this.orderings=e}_toProto(e){return{...super._toProto(e),args:this.orderings.map(t=>t._toProto(e))}}_readUserData(e){super._readUserData(e),Mn(this.orderings,e)}}class cu extends wt{get _name(){return"replace_with"}get _optionsUtil(){return new nt({})}constructor(e,t){super(t),this.map=e}_toProto(e){return{...super._toProto(e),args:[this.map._toProto(e),Ko(cu.Si)]}}_readUserData(e){super._readUserData(e),Mn(this.map,e)}}cu.Si="full_replace";function fT(r){const e=typeof r=="string"?r:r.path;return e.startsWith("/")?e:"/"+e}function Mn(r,e){return Y0(r)?r._readUserData(e):Array.isArray(r)?r.forEach(t=>t._readUserData(e)):r instanceof Map?r.forEach(t=>t._readUserData(e)):Object.values(r).forEach(t=>t._readUserData(e)),r}// Copyright 2024 Google LLC* @license
class ut{constructor(e,t,n){this.serializer=e,this.stages=t,this.listenOptions=n,this.isCorePipeline=!0}getPipelineCollection(){return ya(this)}getPipelineCollectionGroup(){return uu(this)}getPipelineCollectionId(){return dT(this)}getPipelineDocuments(){return nc(this)}getPipelineFlavor(){return(function(t){let n="exact";return t.stages.forEach((s,i)=>{s._name!==zp.name&&s._name!==qp.name||(n="keyless"),s._name===hT.name&&n==="exact"&&(n="augmented"),s._name===Kp.name&&i<t.stages.length-1&&n==="exact"&&(n="augmented")}),n})(this)}getPipelineSourceType(){return Pn(this)}}function Pn(r){const e=r.stages[0];return e instanceof _a||e instanceof Da||e instanceof iu||e instanceof ou?e._name:"unknown"}function ya(r){if(Pn(r)==="collection")return r.stages[0].gi}function uu(r){if(Pn(r)==="collection_group")return r.stages[0].collectionId}function dT(r){switch(Pn(r)){case"collection":return me.fromString(ya(r)).lastSegment();case"collection_group":return uu(r);default:return}}function nc(r){if(Pn(r)==="documents")return r.stages[0].yi}class T{constructor(e,t){this.type=e,this.value=t}static Mi(){return new T("ERROR",void 0)}static Ni(){return new T("UNSET",void 0)}static Bi(){return new T("NULL",$r)}static newValue(e){return _t(e)?new T("NULL",$r):(function(n){return!!n&&"booleanValue"in n})(e)?new T("BOOLEAN",e):Ut(e)?new T("INT",e):Ht(e)?new T("DOUBLE",e):(function(n){return!!n&&"timestampValue"in n&&!!n.timestampValue})(e)?new T("TIMESTAMP",e):(function(n){return!!n&&"stringValue"in n})(e)?new T("STRING",e):(function(n){return!!n&&"bytesValue"in n})(e)?new T("BYTES",e):e.referenceValue?new T("REFERENCE",e):e.geoPointValue?new T("GEO_POINT",e):Qr(e)?new T("ARRAY",e):zB(e)?new T("VECTOR",e):ar(e)?new T("MAP",e):new T("ERROR",void 0)}Li(){return this.type==="ERROR"||this.type==="UNSET"}$i(){return this.type==="NULL"}}function Js(r){if(!r.Li())return r.value}function $p(r){return r instanceof Vn?r._expr:r}function re(r){if((r=$p(r))instanceof Ri)return new CT(r);if(r instanceof is)return new pT(r);if(r instanceof Ns)return new gT(r);if(r instanceof F){if(r.name==="add")return new _T(r);if(r.name==="subtract")return new DT(r);if(r.name==="multiply")return new yT(r);if(r.name==="divide")return new wT(r);if(r.name==="mod")return new IT(r);if(r.name==="and")return new TT(r);if(r.name==="equal")return new kT(r);if(r.name==="not_equal")return new VT(r);if(r.name==="less_than")return new MT(r);if(r.name==="less_than_or_equal")return new GT(r);if(r.name==="greater_than")return new UT(r);if(r.name==="greater_than_or_equal")return new HT(r);if(r.name==="array_concat")return new JT(r);if(r.name==="array_reverse")return new jT(r);if(r.name==="array_contains")return new KT(r);if(r.name==="array_contains_all")return new qT(r);if(r.name==="array_contains_any")return new zT(r);if(r.name==="array_length")return new $T(r);if(r.name==="array_element")return new WT(r);if(r.name==="equal_any")return new Wp(r);if(r.name==="not_equal_any")return new vT(r);if(r.name==="is_nan")return new bT(r);if(r.name==="is_not_nan")return new RT(r);if(r.name==="is_null")return new ST(r);if(r.name==="is_not_null")return new PT(r);if(r.name==="is_error")return new NT(r);if(r.name==="exists")return new OT(r);if(r.name==="not")return new wa(r);if(r.name==="or")return new AT(r);if(r.name==="xor")return new lu(r);if(r.name==="conditional")return new FT(r);if(r.name==="maximum")return new LT(r);if(r.name==="minimum")return new xT(r);if(r.name==="reverse")return new QT(r);if(r.name==="replace_first")return new YT(r);if(r.name==="replace_all")return new XT(r);if(r.name==="char_length")return new ZT(r);if(r.name==="byte_length")return new eA(r);if(r.name==="like")return new tA(r);if(r.name==="regex_contains")return new nA(r);if(r.name==="regex_match")return new rA(r);if(r.name==="string_contains")return new sA(r);if(r.name==="starts_with")return new iA(r);if(r.name==="ends_with")return new oA(r);if(r.name==="to_lower")return new aA(r);if(r.name==="to_upper")return new BA(r);if(r.name==="trim")return new cA(r);if(r.name==="string_concat")return new uA(r);if(r.name==="map_get")return new lA(r);if(r.name==="cosine_distance")return new hA(r);if(r.name==="dot_product")return new fA(r);if(r.name==="euclidean_distance")return new dA(r);if(r.name==="vector_length")return new CA(r);if(r.name==="unix_micros_to_timestamp")return new _A(r);if(r.name==="timestamp_to_unix_micros")return new wA(r);if(r.name==="unix_millis_to_timestamp")return new DA(r);if(r.name==="timestamp_to_unix_millis")return new IA(r);if(r.name==="unix_seconds_to_timestamp")return new yA(r);if(r.name==="timestamp_to_unix_seconds")return new TA(r);if(r.name==="timestamp_add")return new AA(r);if(r.name==="timestamp_subtract")return new vA(r)}throw new Error(`Unknown Expr : ${r}`)}class CT{constructor(e){this.expr=e}evaluate(e,t){if(this.expr.fieldName===qr)return T.newValue({referenceValue:jo(e.serializer,t.key)});if(this.expr.fieldName==="__update_time__")return T.newValue({timestampValue:Do(e.serializer,t.version)});if(this.expr.fieldName==="__create_time__")return T.newValue({timestampValue:Do(e.serializer,t.createTime)});const n=t.data.field(this.expr._fieldPath);return n?Vc(n)?T.newValue((function(i,o){if(i.serverTimestampBehavior==="estimate")return{timestampValue:Do(i.serializer,se.fromTimestamp(zr(o)))};if(i.serverTimestampBehavior==="previous"){const B=Ti(o);if(B)return B}return{nullValue:"NULL_VALUE"}})(e,n)):T.newValue(n):T.Ni()}}class pT{constructor(e){this.expr=e}evaluate(e,t){return T.newValue(this.expr._getValue())}}class gT{constructor(e){this.expr=e}evaluate(e,t){const n=this.expr.fi.map(s=>re(s).evaluate(e,t));return n.some(s=>s.Li())?T.Mi():T.newValue({arrayValue:{values:n.map(s=>s.value)}})}}function ze(r){return Ht(r)?Number(r.doubleValue):Number(r.integerValue)}function Wt(r){return BigInt(r.integerValue)}const mT=BigInt("0x7fffffffffffffff"),ET=-BigInt("0x8000000000000000");class Si{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length>=2,24778);const n=re(this.expr.params[0]).evaluate(e,t),s=re(this.expr.params[1]).evaluate(e,t);let i=this.Ui(n,s);for(const o of this.expr.params.slice(2)){const B=re(o).evaluate(e,t);i=this.Ui(i,B)}return i}Ui(e,t){if(e.Li()||t.Li())return T.Mi();if(e.$i()||t.$i())return T.Bi();const n=e.value,s=t.value;if(!Ht(n)&&!Ut(n)||!Ht(s)&&!Ut(s))return T.Mi();if(Ht(n)||Ht(s)){const i=this.ki(n,s);return i?T.newValue(i):T.Mi()}if(Ut(n)&&Ut(s)){const i=this.Qi(n,s);return i===void 0?T.Mi():typeof i=="number"?T.newValue({doubleValue:i}):i<ET||i>mT?T.Mi():T.newValue({integerValue:`${i}`})}return T.Mi()}}function ln(r,e){return Oe(r)!==Oe(e)?"TYPE_MISMATCH":je(r)||je(e)?"NOT_EQ":_t(r)&&_t(e)?"EQ":_t(r)||_t(e)?"NULL":Qr(r)&&Qr(e)?(function(n,s){if(n.values?.length!==s.values?.length)return"NOT_EQ";let i=!1;for(let o=0;o<(n.values?.length??0);o++){const B=n.values[o],c=s.values[o];switch(ln(B,c)){case"EQ":break;case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":i=!0;break;default:Z(44609,{qi:B,Ki:c})}}return i?"NULL":"EQ"})(r.arrayValue,e.arrayValue):zB(r)&&zB(e)||ar(r)&&ar(e)?(function(n,s){const i=n.fields||{},o=s.fields||{};if(Cr(i)!==Cr(o))return"NOT_EQ";let B=!1;for(const c in i)if(i.hasOwnProperty(c)){if(o[c]===void 0)return"NOT_EQ";switch(ln(i[c],o[c])){case"NOT_EQ":case"TYPE_MISMATCH":return"NOT_EQ";case"NULL":B=!0}}return B?"NULL":"EQ"})(r.mapValue,e.mapValue):(function(n,s){return Nt(n,s,{xe:!1,be:!0,Se:!0})})(r,e)?"EQ":"NOT_EQ"}class _T extends Si{Qi(e,t){return Wt(e)+Wt(t)}ki(e,t){return{doubleValue:ze(e)+ze(t)}}}class DT extends Si{constructor(e){super(e),this.expr=e}Qi(e,t){return Wt(e)-Wt(t)}ki(e,t){return{doubleValue:ze(e)-ze(t)}}}class yT extends Si{constructor(e){super(e),this.expr=e}Qi(e,t){return Wt(e)*Wt(t)}ki(e,t){return{doubleValue:ze(e)*ze(t)}}}class wT extends Si{constructor(e){super(e),this.expr=e}Qi(e,t){const n=Wt(t);if(n!==BigInt(0))return Wt(e)/n}ki(e,t){const n=ze(t);return n===0?{doubleValue:Xs(n)?Number.NEGATIVE_INFINITY:Number.POSITIVE_INFINITY}:{doubleValue:ze(e)/n}}}class IT extends Si{constructor(e){super(e),this.expr=e}Qi(e,t){const n=Wt(t);if(n!==BigInt(0))return Wt(e)%n}ki(e,t){const n=ze(t);if(n!==0)return{doubleValue:ze(e)%n}}}class TT{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(const i of this.expr.params){const o=re(i).evaluate(e,t);switch(o.type){case"BOOLEAN":if(!o.value?.booleanValue)return T.newValue(Je);break;case"NULL":s=!0;break;default:n=!0}}return n?T.Mi():s?T.Bi():T.newValue(dt)}}class wa{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,9634);const n=re(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return T.newValue({booleanValue:!n.value?.booleanValue});case"NULL":return T.Bi();default:return T.Mi()}}}class AT{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(const i of this.expr.params){const o=re(i).evaluate(e,t);switch(o.type){case"BOOLEAN":if(o.value?.booleanValue)return T.newValue(dt);break;case"NULL":s=!0;break;default:n=!0}}return n?T.Mi():s?T.Bi():T.newValue(Je)}}class lu{constructor(e){this.expr=e}evaluate(e,t){let n=!1,s=!1;for(const i of this.expr.params){const o=re(i).evaluate(e,t);switch(o.type){case"BOOLEAN":n=lu.xor(n,!!o.value?.booleanValue);break;case"NULL":s=!0;break;default:return T.Mi()}}return s?T.Bi():T.newValue({booleanValue:n})}static xor(e,t){return(e||t)&&!(e&&t)}}class Wp{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,55094);let n=!1;const s=re(this.expr.params[0]).evaluate(e,t);switch(s.type){case"NULL":n=!0;break;case"ERROR":case"UNSET":return T.Mi()}const i=re(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return T.Mi()}if(n)return T.Bi();for(const o of i.value?.arrayValue?.values??[])switch(_t(s.value)&&_t(o)?"EQ":ln(s.value,o)){case"EQ":return T.newValue(dt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:Z(44608,{value:s.value,candidate:o})}return n?T.Bi():T.newValue(Je)}}class vT{constructor(e){this.expr=e}evaluate(e,t){return new wa(new F("not",[new F("equal_any",this.expr.params)])).evaluate(e,t)}}class bT{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,23322);const n=re(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return T.newValue(Je);case"DOUBLE":return T.newValue({booleanValue:isNaN(ze(n.value))});case"NULL":return T.Bi();default:return T.Mi()}}}class RT{constructor(e){this.expr=e}evaluate(e,t){return Y(this.expr.params.length===1,50406),new wa(new F("not",[new F("is_nan",this.expr.params)])).evaluate(e,t)}}class ST{constructor(e){this.expr=e}evaluate(e,t){switch(Y(this.expr.params.length===1,23123),re(this.expr.params[0]).evaluate(e,t).type){case"NULL":return T.newValue(dt);case"UNSET":case"ERROR":return T.Mi();default:return T.newValue(Je)}}}class PT{constructor(e){this.expr=e}evaluate(e,t){return Y(this.expr.params.length===1,23167),new wa(new F("not",[new F("is_null",this.expr.params)])).evaluate(e,t)}}class NT{constructor(e){this.expr=e}evaluate(e,t){return Y(this.expr.params.length===1,5228),re(this.expr.params[0]).evaluate(e,t).type==="ERROR"?T.newValue(dt):T.newValue(Je)}}class OT{constructor(e){this.expr=e}evaluate(e,t){switch(Y(this.expr.params.length===1,6877),re(this.expr.params[0]).evaluate(e,t).type){case"ERROR":return T.Mi();case"UNSET":return T.newValue(Je);default:return T.newValue(dt)}}}class FT{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===3,11706);const n=re(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BOOLEAN":return n.value?.booleanValue?re(this.expr.params[1]).evaluate(e,t):re(this.expr.params[2]).evaluate(e,t);case"NULL":return re(this.expr.params[2]).evaluate(e,t);default:return T.Mi()}}}class LT{constructor(e){this.expr=e}evaluate(e,t){const n=this.expr.params.map(i=>re(i).evaluate(e,t));let s;for(const i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||Ct(i.value,s.value)>0?i:s}return s===void 0?T.Bi():s}}class xT{constructor(e){this.expr=e}evaluate(e,t){const n=this.expr.params.map(i=>re(i).evaluate(e,t));let s;for(const i of n)switch(i.type){case"ERROR":case"UNSET":case"NULL":continue;default:s=s===void 0||Ct(i.value,s.value)<0?i:s}return s===void 0?T.Bi():s}}class os{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,31033,`${this.expr.name}() function should have exactly 2 params`);const n=re(this.expr.params[0]).evaluate(e,t);switch(n.type){case"ERROR":case"UNSET":return T.Mi()}const s=re(this.expr.params[1]).evaluate(e,t);switch(s.type){case"ERROR":case"UNSET":return T.Mi()}return this.Wi(n,s)}}class kT extends os{constructor(e){super(e),this.expr=e}Wi(e,t){if(e.$i()&&t.$i())return T.newValue(dt);if(e.$i()||t.$i()||je(e.value)||je(t.value)||Oe(e.value)!==Oe(t.value))return T.newValue(Je);switch(ln(e.value,t.value)){case"EQ":return T.newValue(dt);case"NOT_EQ":return T.newValue(Je);case"NULL":return T.Bi();default:Z(44615,{left:e,right:t})}}}class VT extends os{constructor(e){super(e),this.expr=e}Wi(e,t){switch(ln(e.value,t.value)){case"EQ":return T.newValue(Je);case"NOT_EQ":case"TYPE_MISMATCH":return T.newValue(dt);case"NULL":return T.Bi();default:Z(44614,{left:e,right:t})}}}class MT extends os{constructor(e){super(e),this.expr=e}Wi(e,t){return Oe(e.value)!==Oe(t.value)||je(e.value)||je(t.value)?T.newValue(Je):T.newValue({booleanValue:Ct(e.value,t.value)<0})}}class GT extends os{constructor(e){super(e),this.expr=e}Wi(e,t){return Oe(e.value)!==Oe(t.value)||je(e.value)||je(t.value)?T.newValue(Je):ln(e.value,t.value)==="EQ"?T.newValue(dt):T.newValue({booleanValue:Ct(e.value,t.value)<0})}}class UT extends os{constructor(e){super(e),this.expr=e}Wi(e,t){return Oe(e.value)!==Oe(t.value)||je(e.value)||je(t.value)?T.newValue(Je):T.newValue({booleanValue:Ct(e.value,t.value)>0})}}class HT extends os{constructor(e){super(e),this.expr=e}Wi(e,t){return Oe(e.value)!==Oe(t.value)||je(e.value)||je(t.value)?T.newValue(Je):ln(e.value,t.value)==="EQ"?T.newValue(dt):T.newValue({booleanValue:Ct(e.value,t.value)>0})}}class JT{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}}class jT{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,216);const n=re(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return T.Bi();case"ARRAY":{const s=n.value.arrayValue?.values??[];return T.newValue({arrayValue:{values:[...s].reverse()}})}default:return T.Mi()}}}class KT{constructor(e){this.expr=e}evaluate(e,t){return Y(this.expr.params.length===2,52884),new Wp(new F("eq_any",[this.expr.params[1],this.expr.params[0]])).evaluate(e,t)}}class qT{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,1392);let n=!1;const s=re(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return T.Mi()}const i=re(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return T.Mi()}if(n)return T.Bi();const o=i.value?.arrayValue?.values??[],B=s.value?.arrayValue?.values??[];for(const c of o){let u=!1;n=!1;for(const h of B){switch(_t(c)&&_t(h)?"EQ":ln(c,h)){case"EQ":u=!0;break;case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:Z(44613,{value:h,search:c})}if(u)break}if(!u)return T.newValue(Je)}return T.newValue(dt)}}class zT{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,2680);let n=!1;const s=re(this.expr.params[0]).evaluate(e,t);switch(s.type){case"ARRAY":break;case"NULL":n=!0;break;default:return T.Mi()}const i=re(this.expr.params[1]).evaluate(e,t);switch(i.type){case"ARRAY":break;case"NULL":n=!0;break;default:return T.Mi()}if(n)return T.Bi();const o=i.value?.arrayValue?.values??[],B=s.value?.arrayValue?.values??[];for(const c of B)for(const u of o)switch(_t(c)&&_t(u)?"EQ":ln(c,u)){case"EQ":return T.newValue(dt);case"NOT_EQ":case"TYPE_MISMATCH":break;case"NULL":n=!0;break;default:Z(60403,{value:c,search:u})}return n?T.Bi():T.newValue(Je)}}class $T{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,38605);const n=re(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return T.Bi();case"ARRAY":return T.newValue({integerValue:`${n.value?.arrayValue?.values?.length??0}`});default:return T.Mi()}}}class WT{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}}class QT{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,1508);const n=re(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return T.Bi();case"BYTES":{const s=n.value?.bytesValue;if(typeof s=="string"){const i=Ie.fromBase64String(s).toUint8Array();return i.reverse(),T.newValue({bytesValue:Ie.fromUint8Array(i).toBase64()})}return T.newValue({bytesValue:new Uint8Array(s).reverse()})}case"STRING":{const s=n.value?.stringValue,i=new Intl.__PRIVATE_Segmenter(void 0,{granularity:"grapheme"}).segment(s),o=Array.from(i,B=>B.segment).reverse();return T.newValue({stringValue:o.join("")})}default:return T.Mi()}}}class YT{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}}class XT{constructor(e){this.expr=e}evaluate(e,t){throw new Error("Unimplemented")}}class ZT{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,19400);const n=re(this.expr.params[0]).evaluate(e,t);switch(n.type){case"NULL":return T.Bi();case"STRING":{const s=(function(o){let B=0;for(let c=0;c<o.length;c++){const u=o.codePointAt(c);if(u===void 0)return;if(u<=65535)if(u>=55296&&u<=57343)if(u<=56319){const h=o.codePointAt(c+1);h!==void 0&&h>=56320&&h<=57343?(B+=1,c++):B+=1}else B+=1;else B+=1;else{if(!(u<=1114111))return;B+=1,c++}}return B})(n.value.stringValue);return s===void 0?T.Mi():T.newValue({integerValue:s})}default:return T.Mi()}}}class eA{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,8486);const n=re(this.expr.params[0]).evaluate(e,t);switch(n.type){case"BYTES":{const s=n.value?.bytesValue;return typeof s=="string"?T.newValue({integerValue:Ie.fromBase64String(s).toUint8Array().length}):T.newValue({integerValue:new Uint8Array(s).length})}case"STRING":{const s=(function(o){let B=0;for(let c=0;c<o.length;c++){const u=o.codePointAt(c);if(u===void 0)return;if(u>=55296&&u<=57343){if(!(u<=56319))return;{const h=o.codePointAt(c+1);if(h===void 0||!(h>=56320&&h<=57343))return;B+=4,c++}}else if(u<=127)B+=1;else if(u<=2047)B+=2;else if(u<=65535)B+=3;else{if(!(u<=1114111))return;B+=4,c++}}return B})(n.value?.stringValue);return s===void 0?T.Mi():T.newValue({integerValue:s})}case"NULL":return T.Bi();default:return T.Mi()}}}class as{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,39773,`${this.expr.name}() function should have exactly two parameters`);let n=!1;const s=re(this.expr.params[0]).evaluate(e,t);switch(s.type){case"STRING":break;case"NULL":n=!0;break;default:return T.Mi()}const i=re(this.expr.params[1]).evaluate(e,t);switch(i.type){case"STRING":break;case"NULL":n=!0;break;default:return T.Mi()}return n?T.Bi():this.Gi(s.value?.stringValue,i.value?.stringValue)}}class tA extends as{Gi(e,t){try{const n=(function(o){let B="";for(let c=0;c<o.length;c++){const u=o.charAt(c);switch(u){case"_":B+=".";break;case"%":B+=".*";break;case"\\":case".":case"*":case"?":case"+":case"^":case"$":case"|":case"(":case")":case"[":case"]":case"{":case"}":B+="\\"+u;break;default:B+=u}}return"^"+B+"$"})(t),s=Fc.compile(n);return T.newValue({booleanValue:s.matches(e)})}catch(n){return xt(`Invalid LIKE pattern converted to regex: ${t}, returning error. Error: ${n}`),T.Mi()}}}class nA extends as{Gi(e,t){try{const n=Fc.compile(t);return T.newValue({booleanValue:n.test(e)})}catch{return xt(`Invalid regex pattern found in regex_contains: ${t}, returning error`),T.Mi()}}}class rA extends as{Gi(e,t){try{return T.newValue({booleanValue:Fc.compile(t).matches(e)})}catch{return xt(`Invalid regex pattern found in regex_match: ${t}, returning error`),T.Mi()}}}class sA extends as{Gi(e,t){return T.newValue({booleanValue:e.includes(t)})}}class iA extends as{Gi(e,t){return T.newValue({booleanValue:e.startsWith(t)})}}class oA extends as{Gi(e,t){return T.newValue({booleanValue:e.endsWith(t)})}}class aA{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,29079);const n=re(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return T.newValue({stringValue:n.value?.stringValue?.toLowerCase()});case"NULL":return T.Bi();default:return T.Mi()}}}class BA{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,60487);const n=re(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return T.newValue({stringValue:n.value?.stringValue?.toUpperCase()});case"NULL":return T.Bi();default:return T.Mi()}}}class cA{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,28544);const n=re(this.expr.params[0]).evaluate(e,t);switch(n.type){case"STRING":return T.newValue({stringValue:n.value?.stringValue?.trim()});case"NULL":return T.Bi();default:return T.Mi()}}}class uA{constructor(e){this.expr=e}evaluate(e,t){const n=this.expr.params.map(o=>re(o).evaluate(e,t));let s="",i=!1;for(const o of n)switch(o.type){case"STRING":s+=o.value.stringValue;break;case"NULL":i=!0;break;default:return T.Mi()}return i?T.Bi():T.newValue({stringValue:s})}}class lA{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,4483);const n=re(this.expr.params[0]).evaluate(e,t);switch(n.type){case"UNSET":return T.Ni();case"MAP":break;default:return T.Mi()}const s=re(this.expr.params[1]).evaluate(e,t);if(s.type!=="STRING")return T.Mi();const i=n.value?.mapValue?.fields?.[s.value?.stringValue];return i===void 0?T.Ni():T.newValue(i)}}class hu{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===2,25231,`${this.expr.name}() function should have exactly 2 params`);let n=!1;const s=re(this.expr.params[0]).evaluate(e,t);switch(s.type){case"VECTOR":break;case"NULL":n=!0;break;default:return T.Mi()}const i=re(this.expr.params[1]).evaluate(e,t);switch(i.type){case"VECTOR":break;case"NULL":n=!0;break;default:return T.Mi()}if(n)return T.Bi();const o=$B(s.value),B=$B(i.value);if(o===void 0||B===void 0||o.values?.length!==B.values?.length)return T.Mi();const c=this.ji(o,B);return c===void 0||isNaN(c)?T.Mi():T.newValue({doubleValue:c})}}class hA extends hu{ji(e,t){const n=e?.values??[],s=t?.values??[];if(n.length===0)return;let i=0,o=0,B=0;for(let u=0;u<n.length;u++){if(!un(n[u])||!un(s[u]))return;const h=ze(n[u]),d=ze(s[u]);i+=h*d,o+=h*h,B+=d*d}const c=Math.sqrt(o)*Math.sqrt(B);if(c!==0)return 1-Math.max(-1,Math.min(1,i/c))}}class fA extends hu{ji(e,t){const n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let o=0;o<n.length;o++){if(!un(n[o])||!un(s[o]))return;i+=ze(n[o])*ze(s[o])}return i}}class dA extends hu{ji(e,t){const n=e?.values??[],s=t?.values??[];if(n.length===0)return 0;let i=0;for(let o=0;o<n.length;o++){if(!un(n[o])||!un(s[o]))return;const B=ze(n[o]),c=ze(s[o]);i+=Math.pow(B-c,2)}return Math.sqrt(i)}}class CA{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,39044);const n=re(this.expr.params[0]).evaluate(e,t);switch(n.type){case"VECTOR":{const s=$B(n.value);return T.newValue({integerValue:s?.values?.length??0})}case"NULL":return T.Bi();default:return T.Mi()}}}const fi=BigInt(-62135596800),di=BigInt(253402300799),zo=BigInt(1e3),Nn=BigInt(1e6),pA=fi*zo,gA=di*zo+BigInt(999),mA=fi*Nn,EA=di*Nn+BigInt(999999);function fu(r){return r>=mA&&r<=EA}function Qp(r){return r>=fi&&r<=di}function Ci(r,e){const t=BigInt(r);return!(t<fi||t>di)&&!(e<0||e>=1e9)&&(t!==fi||e===0)&&!(t===di&&e>999999999)}function Yp(r,e){return e<0?{seconds:r-1,nanos:e+1e9}:{seconds:r,nanos:e}}function du(r){return BigInt(r.seconds)*Nn+BigInt(Math.trunc(r.nanoseconds/1e3))}class Cu{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,49262,`${this.expr.name}() function should have exactly one parameter`);const n=re(this.expr.params[0]).evaluate(e,t);switch(n.type){case"INT":return this.toTimestamp(BigInt(n.value.integerValue));case"NULL":return T.Bi();default:return T.Mi()}}}class _A extends Cu{toTimestamp(e){if(!fu(e))return T.Mi();let t=Number(e/Nn),n=Number(e%Nn*BigInt(1e3));const s=Yp(t,n);return t=s.seconds,n=s.nanos,Ci(t,n)?T.newValue({timestampValue:{seconds:t,nanos:n}}):T.Mi()}}class DA extends Cu{toTimestamp(e){if(!(function(o){return o>=pA&&o<=gA})(e))return T.Mi();let t=Number(e/zo),n=Number(e%zo*BigInt(1e6));const s=Yp(t,n);return t=s.seconds,n=s.nanos,Ci(t,n)?T.newValue({timestampValue:{seconds:t,nanos:n}}):T.Mi()}}class yA extends Cu{toTimestamp(e){if(!Qp(e))return T.Mi();const t=Number(e);return T.newValue({timestampValue:{seconds:t,nanos:0}})}}class pu{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===1,1265,`${this.expr.name}() function should have exactly one parameter`);const n=re(this.expr.params[0]).evaluate(e,t);switch(n.type){case"TIMESTAMP":break;case"NULL":return T.Bi();default:return T.Mi()}const s=$c(n.value.timestampValue);return Ci(s.seconds,s.nanoseconds)?this.zi(s):T.Mi()}}class wA extends pu{zi(e){const t=du(e);return fu(t)?T.newValue({integerValue:`${t.toString()}`}):T.Mi()}}class IA extends pu{zi(e){const t=du(e),n=t/BigInt(1e3),s=t%BigInt(1e3);return n>BigInt(0)||s===BigInt(0)?T.newValue({integerValue:n.toString()}):T.newValue({integerValue:(n-BigInt(1)).toString()})}}class TA extends pu{zi(e){const t=BigInt(e.seconds);return Qp(t)?T.newValue({integerValue:t.toString()}):T.Mi()}}class Xp{constructor(e){this.expr=e}evaluate(e,t){Y(this.expr.params.length===3,2775,`${this.expr.name}() function should have exactly 3 parameters`);let n=!1;const s=re(this.expr.params[0]).evaluate(e,t);switch(s.type){case"TIMESTAMP":break;case"NULL":n=!0;break;default:return T.Mi()}const i=re(this.expr.params[1]).evaluate(e,t);let o;switch(i.type){case"STRING":if(o=(function(W){switch(W){case"microsecond":return"microsecond";case"millisecond":return"millisecond";case"second":return"second";case"minute":return"minute";case"hour":return"hour";case"day":return"day";default:return}})(i.value.stringValue),o===void 0)return T.Mi();break;case"NULL":n=!0;break;default:return T.Mi()}const B=re(this.expr.params[2]).evaluate(e,t);switch(B.type){case"INT":break;case"NULL":n=!0;break;default:return T.Mi()}if(n)return T.Bi();const c=BigInt(B.value.integerValue);let u;try{switch(o){case"microsecond":u=c;break;case"millisecond":u=c*BigInt(1e3);break;case"second":u=c*BigInt(1e6);break;case"minute":u=c*BigInt(6e7);break;case"hour":u=c*BigInt(36e8);break;case"day":u=c*BigInt(864e8);break;default:return T.Mi()}if(o!=="microsecond"&&c!==BigInt(0)&&u/c!==BigInt(this.Hi(o)))return T.Mi()}catch(H){return xt(`Error during timestamp arithmetic: ${H}`),T.Mi()}const h=$c(s.value.timestampValue);if(!Ci(h.seconds,h.nanoseconds))return T.Mi();const d=du(h),g=this.Ji(d,u);if(!fu(g))return T.Mi();const D=Number(g/Nn),p=g%Nn,N=Number((p<0?p+Nn:p)*BigInt(1e3)),L=p<0?D-1:D;return Ci(L,N)?T.newValue({timestampValue:{seconds:L,nanos:N}}):T.Mi()}Hi(e){switch(e){case"millisecond":return 1e3;case"second":return 1e6;case"minute":return 6e7;case"hour":return 36e8;case"day":return 864e8;default:return 1}}}class AA extends Xp{Ji(e,t){return e+t}}class vA extends Xp{Ji(e,t){return e-t}}function pi(r){if((r=$p(r))instanceof Ri)return`fld(${r.fieldName})`;if(r instanceof is)return`cst(${(function(t){return t===null?"null":typeof t=="number"?t.toString():typeof t=="string"?`"${t}"`:t instanceof Se?`ref(${t.path})`:t instanceof ft?`vec(${JSON.stringify(t)})`:JSON.stringify(t)})(r.value)})`;if(r instanceof F)return`fn(${r.name},[${r.params.map(pi).join(",")}])`;if(r.expressionType==="ListOfExpressions")return`list([${r.fi.map(pi).join(",")}])`;throw new Error(`Unrecognized expr ${JSON.stringify(r,null,2)}`)}function bA(r){if(r instanceof Kp)return`${r._name}(${Bo(r.fields)})`;if(r instanceof qp){let e=`${r._name}(${Bo(r.accumulators)})`;return r.groups.size>0&&(e+=`grouping(${Bo(r.groups)})`),e}if(r instanceof zp)return`${r._name}(${Bo(r.groups)})`;if(r instanceof _a)return`${r._name}(${r.gi})`;if(r instanceof Da)return`${r._name}(${r.collectionId})`;if(r instanceof iu)return`${r._name}()`;if(r instanceof ou)return`${r._name}(${r.yi.sort()})`;if(r instanceof au)return`${r._name}(${pi(r.condition)})`;if(r instanceof hi)return`${r._name}(${r.limit})`;if(r instanceof Bu)return`${r._name}(${(function(t){return t.map(n=>`${pi(n.expr)}${n.direction}`).join(",")})(r.orderings)})`;throw new Error(`Unrecognized stage ${r._name}`)}function Bo(r){return`${Array.from(r.entries()).sort().map(([e,t])=>`${e}=${pi(t)}`).join(",")}`}function an(r){return r.stages.map(e=>bA(e)).join("|")}function Zp(r,e){return an(r)===an(e)}function xe(r){return r instanceof ut}function xf(r){return xe(r)?an(r):Gs(r)}function eg(r){return xe(r)?an(r):(function(t){return`${fp(jt(t))}|lt:${t.limitType}`})(r)}function Ia(r,e){return r instanceof ut&&e instanceof ut?Zp(r,e):!(r instanceof ut&&!(e instanceof ut)||!(r instanceof ut)&&e instanceof ut)&&GI(r,e)}function tg(r){return tr(r)?an(r):fp(r)}function ng(r,e){return r instanceof ut&&e instanceof ut?Zp(r,e):!(r instanceof ut&&!(e instanceof ut)||!(r instanceof ut)&&e instanceof ut)&&dp(r,e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class RA{constructor(e,t,n,s){this.batchId=e,this.localWriteTime=t,this.baseMutations=n,this.mutations=s}applyToRemoteDocument(e,t){const n=t.mutationResults;for(let s=0;s<this.mutations.length;s++){const i=this.mutations[s];i.key.isEqual(e.key)&&_I(i,e,n[s])}}applyToLocalView(e,t){for(const n of this.baseMutations)n.key.isEqual(e.key)&&(t=Vs(n,e,t,this.localWriteTime));for(const n of this.mutations)n.key.isEqual(e.key)&&(t=Vs(n,e,t,this.localWriteTime));return t}applyToLocalDocumentSet(e,t){const n=Ep();return this.mutations.forEach(s=>{const i=e.get(s.key),o=i.overlayedDocument;let B=this.applyToLocalView(o,i.mutatedFields);B=t.has(s.key)?null:B;const c=sp(o,B);c!==null&&n.set(s.key,c),o.isValidDocument()||o.convertToNoDocument(se.min())}),n}keys(){return this.mutations.reduce((e,t)=>e.add(t.key),ue())}isEqual(e){return this.batchId===e.batchId&&Kr(this.mutations,e.mutations,(t,n)=>ff(t,n))&&Kr(this.baseMutations,e.baseMutations,(t,n)=>ff(t,n))}}class gu{constructor(e,t,n,s){this.batch=e,this.commitVersion=t,this.mutationResults=n,this.docVersions=s}static from(e,t,n){Y(e.mutations.length===n.length,58842,{Yi:e.mutations.length,Zi:n.length});let s=(function(){return KI})();const i=e.mutations;for(let o=0;o<i.length;o++)s=s.insert(i[o].key,n[o].version);return new gu(e,t,n,s)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const rg="";function SA(r){let e="";for(let t=0;t<r.length;t++)e.length>0&&(e=kf(e)),e=PA(r.get(t),e);return kf(e)}function PA(r,e){let t=e;const n=r.length;for(let s=0;s<n;s++){const i=r.charAt(s);switch(i){case"\0":t+="";break;case rg:t+="";break;default:t+=i}}return t}function kf(r){return r+rg+""}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class NA{constructor(e,t){this.largestBatchId=e,this.mutation=t}getKey(){return this.mutation.key}isEqual(e){return e!==null&&this.mutation===e.mutation}toString(){return`Overlay{
      largestBatchId: ${this.largestBatchId},
      mutation: ${this.mutation.toString()}
    }`}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sn{constructor(e,t,n,s,i=se.min(),o=se.min(),B=Ie.EMPTY_BYTE_STRING,c=null){this.target=e,this.targetId=t,this.purpose=n,this.sequenceNumber=s,this.snapshotVersion=i,this.lastLimboFreeSnapshotVersion=o,this.resumeToken=B,this.expectedCount=c}withSequenceNumber(e){return new sn(this.target,this.targetId,this.purpose,e,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,this.expectedCount)}withResumeToken(e,t){return new sn(this.target,this.targetId,this.purpose,this.sequenceNumber,t,this.lastLimboFreeSnapshotVersion,e,null)}withExpectedCount(e){return new sn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,this.lastLimboFreeSnapshotVersion,this.resumeToken,e)}withLastLimboFreeSnapshotVersion(e){return new sn(this.target,this.targetId,this.purpose,this.sequenceNumber,this.snapshotVersion,e,this.resumeToken,this.expectedCount)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class OA{constructor(e){this.es=e}}function FA(r){const e=B0({parent:r.parent,structuredQuery:r.structuredQuery});return r.limitType==="LAST"?QB(e,e.limit,"L"):e}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class LA{constructor(){this.f_=new xA}addToCollectionParentIndex(e,t){return this.f_.add(t),k.resolve()}getCollectionParents(e,t){return k.resolve(this.f_.getEntries(t))}addFieldIndex(e,t){return k.resolve()}deleteFieldIndex(e,t){return k.resolve()}deleteAllFieldIndexes(e){return k.resolve()}createTargetIndexes(e,t){return k.resolve()}getDocumentsMatchingTarget(e,t){return k.resolve(null)}getIndexType(e,t){return k.resolve(0)}getFieldIndexes(e,t){return k.resolve([])}getNextCollectionGroupToUpdate(e){return k.resolve(null)}getMinOffset(e,t){return k.resolve(kn.min())}getMinOffsetFromCollectionGroup(e,t){return k.resolve(kn.min())}updateCollectionGroup(e,t,n){return k.resolve()}updateIndexEntries(e,t){return k.resolve()}}class xA{constructor(){this.index={}}add(e){const t=e.lastSegment(),n=e.popLast(),s=this.index[t]||new Pe(me.comparator),i=!s.has(n);return this.index[t]=s.add(n),i}has(e){const t=e.lastSegment(),n=e.popLast(),s=this.index[t];return s&&s.has(n)}getEntries(e){return(this.index[e]||new Pe(me.comparator)).toArray()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Gn{constructor(e){this.W_=e}next(){return this.W_+=2,this.W_}static G_(){return new Gn(0)}static j_(){return new Gn(-1)}}// Copyright 2024 Google LLC* @license
function sg(r,e){let t=e;for(const n of r.stages)t=VA({serializer:r.serializer,serverTimestampBehavior:r.listenOptions?.serverTimestampBehavior},n,t);return t}function Ta(r,e){return sg(r,[e]).length>0}function kA(r,e){return xe(r)?Ta(r,e):da(r,e)}function VA(r,e,t){if(e instanceof _a)return(function(s,i,o){return o.filter(B=>B.isFoundDocument()&&`/${B.key.getCollectionPath().canonicalString()}`===i.gi)})(0,e,t);if(e instanceof au)return(function(s,i,o){return o.filter(B=>{const c=Js(re(i.condition).evaluate(s,B));return c!==void 0&&Nt(c,dt)})})(r,e,t);if(e instanceof Da)return(function(s,i,o){return o.filter(B=>B.isFoundDocument()&&B.key.getCollectionPath().lastSegment()===i.collectionId)})(0,e,t);if(e instanceof iu)return(function(s,i,o){return o.filter(B=>B.isFoundDocument())})(0,0,t);if(e instanceof ou)return(function(s,i,o){return o.filter(B=>B.isFoundDocument()&&i.wi.has(B.key.path.toStringWithLeadingSlash()))})(0,e,t);if(e instanceof hi)return(function(s,i,o){return o.slice(0,i.limit)})(0,e,t);if(e instanceof Bu)return(function(s,i,o){const B=i.orderings.map(c=>({no:re(c.expr),direction:c.direction}));return[...o].sort((c,u)=>{for(const{no:h,direction:d}of B){const g=Js(h.evaluate(s,c)),D=Js(h.evaluate(s,u)),p=Ct(g??$r,D??$r);if(p!==0)return d==="ascending"?p:-p}return 0})})(r,e,t);throw new Error(`Unknown stage: ${e._name}`)}function rc(r){const e=(function(n){for(let s=n.stages.length-1;s>=0;s--){const i=n.stages[s];if(i instanceof Bu)return i.orderings}throw new Error("Pipeline must contain at least one Sort stage")})(r);return(t,n)=>{for(const s of e){const i=Js(re(s.expr).evaluate({serializer:r.serializer},t)),o=Js(re(s.expr).evaluate({serializer:r.serializer},n)),B=Ct(i||$r,o||$r);if(B!==0)return s.direction==="ascending"?B:-B}return 0}}function DB(r){for(let e=r.stages.length-1;e>=0;e--){const t=r.stages[e];if(t instanceof hi)return{limit:t.limit}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class MA{constructor(){this.changes=new wr(e=>e.toString(),(e,t)=>e.isEqual(t)),this.changesApplied=!1}addEntry(e){this.assertNotApplied(),this.changes.set(e.key,e)}removeEntry(e,t){this.assertNotApplied(),this.changes.set(e,Xe.newInvalidDocument(e).setReadTime(t))}getEntry(e,t){this.assertNotApplied();const n=this.changes.get(t);return n!==void 0?k.resolve(n):this.getFromCache(e,t)}getEntries(e,t){return this.getAllFromCache(e,t)}apply(e){return this.assertNotApplied(),this.changesApplied=!0,this.applyChanges(e)}assertNotApplied(){}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 *//**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class GA{constructor(e,t){this.overlayedDocument=e,this.mutatedFields=t}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class UA{constructor(e,t,n,s){this.remoteDocumentCache=e,this.mutationQueue=t,this.documentOverlayCache=n,this.indexManager=s}getDocument(e,t){let n=null;return this.documentOverlayCache.getOverlay(e,t).next(s=>(n=s,this.remoteDocumentCache.getEntry(e,t))).next(s=>(n!==null&&Vs(n.mutation,s,Ft.empty(),ge.now()),s))}getDocuments(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.getLocalViewOfDocuments(e,n,ue()).next(()=>n))}getLocalViewOfDocuments(e,t,n=ue()){const s=Tn();return this.populateOverlays(e,s,t).next(()=>this.computeViews(e,t,s,n).next(i=>{let o=Fr();return i.forEach((B,c)=>{o=o.insert(B,c.overlayedDocument)}),o}))}getOverlayedDocuments(e,t){const n=Tn();return this.populateOverlays(e,n,t).next(()=>this.computeViews(e,t,n,ue()))}populateOverlays(e,t,n){const s=[];return n.forEach(i=>{t.has(i)||s.push(i)}),this.documentOverlayCache.getOverlays(e,s).next(i=>{i.forEach((o,B)=>{t.set(o,B)})})}computeViews(e,t,n,s){let i=lt();const o=Us(),B=(function(){return Us()})();return t.forEach((c,u)=>{const h=n.get(u.key);s.has(u.key)&&(h===void 0||h.mutation instanceof yr)?i=i.insert(u.key,u):h!==void 0?(o.set(u.key,h.mutation.getFieldMask()),Vs(h.mutation,u,h.mutation.getFieldMask(),ge.now())):o.set(u.key,Ft.empty())}),this.recalculateAndSaveOverlays(e,i).next(c=>(c.forEach((u,h)=>o.set(u,h)),t.forEach((u,h)=>B.set(u,new GA(h,o.get(u)??null))),B))}recalculateAndSaveOverlays(e,t){const n=Us();let s=new we((o,B)=>o-B),i=ue();return this.mutationQueue.getAllMutationBatchesAffectingDocumentKeys(e,t).next(o=>{for(const B of o)B.keys().forEach(c=>{const u=t.get(c);if(u===null)return;let h=n.get(c)||Ft.empty();h=B.applyToLocalView(u,h),n.set(c,h);const d=(s.get(B.batchId)||ue()).add(c);s=s.insert(B.batchId,d)})}).next(()=>{const o=[],B=s.getReverseIterator();for(;B.hasNext();){const c=B.getNext(),u=c.key,h=c.value,d=Ep();h.forEach(g=>{if(!i.has(g)){const D=sp(t.get(g),n.get(g));D!==null&&d.set(g,D),i=i.add(g)}}),o.push(this.documentOverlayCache.saveOverlays(e,u,d))}return k.waitFor(o)}).next(()=>n)}recalculateAndSaveOverlaysForDocumentKeys(e,t){return this.remoteDocumentCache.getEntries(e,t).next(n=>this.recalculateAndSaveOverlays(e,n))}getDocumentsMatchingQuery(e,t,n,s){return xe(t)?this.getDocumentsMatchingPipeline(e,t,n,s):kI(t)?this.getDocumentsMatchingDocumentQuery(e,t.path):VI(t)?this.getDocumentsMatchingCollectionGroupQuery(e,t,n,s):this.getDocumentsMatchingCollectionQuery(e,t,n,s)}getNextDocuments(e,t,n,s){return this.remoteDocumentCache.getAllFromCollectionGroup(e,t,n,s).next(i=>{const o=s-i.size>0?this.documentOverlayCache.getOverlaysForCollectionGroup(e,t,n.largestBatchId,s-i.size):k.resolve(Tn());let B=ai,c=i;return o.next(u=>k.forEach(u,(h,d)=>(B<d.largestBatchId&&(B=d.largestBatchId),i.get(h)?k.resolve():this.remoteDocumentCache.getEntry(e,h).next(g=>{c=c.insert(h,g)}))).next(()=>this.populateOverlays(e,u,i)).next(()=>this.computeViews(e,c,u,ue())).next(h=>({batchId:B,changes:mp(h)})))})}getDocumentsMatchingDocumentQuery(e,t){return this.getDocument(e,new ee(t)).next(n=>{let s=Fr();return n.isFoundDocument()&&(s=s.insert(n.key,n)),s})}getDocumentsMatchingCollectionGroupQuery(e,t,n,s){const i=t.collectionGroup;let o=Fr();return this.indexManager.getCollectionParents(e,i).next(B=>k.forEach(B,c=>{const u=(function(d,g){return new fa(g,null,d.explicitOrderBy.slice(),d.filters.slice(),d.limit,d.limitType,d.startAt,d.endAt)})(t,c.child(i));return this.getDocumentsMatchingCollectionQuery(e,u,n,s).next(h=>{h.forEach((d,g)=>{o=o.insert(d,g)})})}).next(()=>o))}getDocumentsMatchingCollectionQuery(e,t,n,s){let i;return this.documentOverlayCache.getOverlaysForCollection(e,t.path,n.largestBatchId).next(o=>(i=o,this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s))).next(o=>this.retrieveMatchingLocalDocuments(i,o,B=>da(t,B)))}getDocumentsMatchingPipeline(e,t,n,s){if(Pn(t)==="collection_group"){const i=uu(t);let o=Fr();return this.indexManager.getCollectionParents(e,i).next(B=>k.forEach(B,c=>{const u=(function(d,g){const D=d.stages.map(p=>p instanceof Da?new _a(g.canonicalString(),{}):p);return new ut(d.serializer,D)})(t,c.child(i));return this.getDocumentsMatchingPipeline(e,u,n,s).next(h=>{h.forEach((d,g)=>{o=o.insert(d,g)})})}).next(()=>o))}{let i;return this.getOverlaysForPipeline(e,t,n.largestBatchId).next(o=>{switch(i=o,Pn(t)){case"collection":return this.remoteDocumentCache.getDocumentsMatchingQuery(e,t,n,i,s);case"documents":let B=ue();for(const c of nc(t))B=B.add(ee.fromPath(c));return this.remoteDocumentCache.getEntries(e,B);case"database":return this.remoteDocumentCache.getAllEntries(e);default:throw new z("invalid-argument",`Invalid pipeline source to execute offline: ${an(t)}`)}}).next(o=>this.retrieveMatchingLocalDocuments(i,o,B=>Ta(t,B)))}}retrieveMatchingLocalDocuments(e,t,n){e.forEach((i,o)=>{const B=o.getKey();t.get(B)===null&&(t=t.insert(B,Xe.newInvalidDocument(B)))});let s=Fr();return t.forEach((i,o)=>{const B=e.get(i);B!==void 0&&Vs(B.mutation,o,Ft.empty(),ge.now()),n(o)&&(s=s.insert(i,o))}),s}getOverlaysForPipeline(e,t,n){switch(Pn(t)){case"collection":return this.documentOverlayCache.getOverlaysForCollection(e,me.fromString(ya(t)),n);case"collection_group":throw new z("invalid-argument",`Unexpected collection group pipeline: ${an(t)}`);case"documents":return this.documentOverlayCache.getOverlays(e,nc(t).map(s=>ee.fromPath(s)));case"database":return this.documentOverlayCache.getAllOverlays(e,n);default:throw new z("invalid-argument",`Failed to get overlays for pipeline: ${an(t)}`)}}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class HA{constructor(e){this.serializer=e,this.lo=new Map,this.Eo=new Map}getBundleMetadata(e,t){return k.resolve(this.lo.get(t))}saveBundleMetadata(e,t){return this.lo.set(t.id,(function(s){return{id:s.id,version:s.version,createTime:Kt(s.createTime)}})(t)),k.resolve()}getNamedQuery(e,t){return k.resolve(this.Eo.get(t))}saveNamedQuery(e,t){return this.Eo.set(t.name,(function(s){return{name:s.name,query:FA(s.bundledQuery),readTime:Kt(s.readTime)}})(t)),k.resolve()}}/**
 * @license
 * Copyright 2022 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class JA{constructor(){this.overlays=new we(ee.comparator),this.ho=new Map}getOverlay(e,t){return k.resolve(this.overlays.get(t))}getOverlays(e,t){const n=Tn();return k.forEach(t,s=>this.getOverlay(e,s).next(i=>{i!==null&&n.set(s,i)})).next(()=>n)}getAllOverlays(e,t){const n=Tn();return this.overlays.forEach((s,i)=>{i.largestBatchId>t&&n.set(s,i)}),k.resolve(n)}saveOverlays(e,t,n){return n.forEach((s,i)=>{this.hs(e,t,i)}),k.resolve()}removeOverlaysForBatchId(e,t,n){const s=this.ho.get(n);return s!==void 0&&(s.forEach(i=>this.overlays=this.overlays.remove(i)),this.ho.delete(n)),k.resolve()}getOverlaysForCollection(e,t,n){const s=Tn(),i=t.length+1,o=new ee(t.child("")),B=this.overlays.getIteratorFrom(o);for(;B.hasNext();){const c=B.getNext().value,u=c.getKey();if(!t.isPrefixOf(u.path))break;u.path.length===i&&c.largestBatchId>n&&s.set(c.getKey(),c)}return k.resolve(s)}getOverlaysForCollectionGroup(e,t,n,s){let i=new we((u,h)=>u-h);const o=this.overlays.getIterator();for(;o.hasNext();){const u=o.getNext().value;if(u.getKey().getCollectionGroup()===t&&u.largestBatchId>n){let h=i.get(u.largestBatchId);h===null&&(h=Tn(),i=i.insert(u.largestBatchId,h)),h.set(u.getKey(),u)}}const B=Tn(),c=i.getIterator();for(;c.hasNext()&&(c.getNext().value.forEach((u,h)=>B.set(u,h)),!(B.size()>=s)););return k.resolve(B)}hs(e,t,n){const s=this.overlays.get(n.key);if(s!==null){const o=this.ho.get(s.largestBatchId).delete(n.key);this.ho.set(s.largestBatchId,o)}this.overlays=this.overlays.insert(n.key,new NA(t,n));let i=this.ho.get(t);i===void 0&&(i=ue(),this.ho.set(t,i)),this.ho.set(t,i.add(n.key))}}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class jA{constructor(){this.sessionToken=Ie.EMPTY_BYTE_STRING}getSessionToken(e){return k.resolve(this.sessionToken)}setSessionToken(e,t){return this.sessionToken=t,k.resolve()}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class mu{constructor(){this.To=new Pe(He.Po),this.Io=new Pe(He.Ro)}isEmpty(){return this.To.isEmpty()}addReference(e,t){const n=new He(e,t);this.To=this.To.add(n),this.Io=this.Io.add(n)}Ao(e,t){e.forEach(n=>this.addReference(n,t))}removeReference(e,t){this.Vo(new He(e,t))}fo(e,t){e.forEach(n=>this.removeReference(n,t))}mo(e){const t=new ee(new me([])),n=new He(t,e),s=new He(t,e+1),i=[];return this.Io.forEachInRange([n,s],o=>{this.Vo(o),i.push(o.key)}),i}po(){this.To.forEach(e=>this.Vo(e))}Vo(e){this.To=this.To.delete(e),this.Io=this.Io.delete(e)}yo(e){const t=new ee(new me([])),n=new He(t,e),s=new He(t,e+1);let i=ue();return this.Io.forEachInRange([n,s],o=>{i=i.add(o.key)}),i}containsKey(e){const t=new He(e,0),n=this.To.firstAfterOrEqual(t);return n!==null&&e.isEqual(n.key)}}class He{constructor(e,t){this.key=e,this.wo=t}static Po(e,t){return ee.comparator(e.key,t.key)||ce(e.wo,t.wo)}static Ro(e,t){return ce(e.wo,t.wo)||ee.comparator(e.key,t.key)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class KA{constructor(e,t){this.indexManager=e,this.referenceDelegate=t,this.mutationQueue=[],this.ss=1,this.bo=new Pe(He.Po)}checkEmpty(e){return k.resolve(this.mutationQueue.length===0)}addMutationBatch(e,t,n,s){const i=this.ss;this.ss++,this.mutationQueue.length>0&&this.mutationQueue[this.mutationQueue.length-1];const o=new RA(i,t,n,s);this.mutationQueue.push(o);for(const B of s)this.bo=this.bo.add(new He(B.key,i)),this.indexManager.addToCollectionParentIndex(e,B.key.path.popLast());return k.resolve(o)}lookupMutationBatch(e,t){return k.resolve(this.So(t))}getNextMutationBatchAfterBatchId(e,t){const n=t+1,s=this.xo(n),i=s<0?0:s;return k.resolve(this.mutationQueue.length>i?this.mutationQueue[i]:null)}getHighestUnacknowledgedBatchId(){return k.resolve(this.mutationQueue.length===0?Mc:this.ss-1)}getAllMutationBatches(e){return k.resolve(this.mutationQueue.slice())}getAllMutationBatchesAffectingDocumentKey(e,t){const n=new He(t,0),s=new He(t,Number.POSITIVE_INFINITY),i=[];return this.bo.forEachInRange([n,s],o=>{const B=this.So(o.wo);i.push(B)}),k.resolve(i)}getAllMutationBatchesAffectingDocumentKeys(e,t){let n=new Pe(ce);return t.forEach(s=>{const i=new He(s,0),o=new He(s,Number.POSITIVE_INFINITY);this.bo.forEachInRange([i,o],B=>{n=n.add(B.wo)})}),k.resolve(this.vo(n))}getAllMutationBatchesAffectingQuery(e,t){const n=t.path,s=n.length+1;let i=n;ee.isDocumentKey(i)||(i=i.child(""));const o=new He(new ee(i),0);let B=new Pe(ce);return this.bo.forEachWhile(c=>{const u=c.key.path;return!!n.isPrefixOf(u)&&(u.length===s&&(B=B.add(c.wo)),!0)},o),k.resolve(this.vo(B))}vo(e){const t=[];return e.forEach(n=>{const s=this.So(n);s!==null&&t.push(s)}),t}removeMutationBatch(e,t){Y(this.Do(t.batchId,"removed")===0,55003),this.mutationQueue.shift();let n=this.bo;return k.forEach(t.mutations,s=>{const i=new He(s.key,t.batchId);return n=n.delete(i),this.referenceDelegate.markPotentiallyOrphaned(e,s.key)}).next(()=>{this.bo=n})}cs(e){}containsKey(e,t){const n=new He(t,0),s=this.bo.firstAfterOrEqual(n);return k.resolve(t.isEqual(s&&s.key))}performConsistencyCheck(e){return this.mutationQueue.length,k.resolve()}Do(e,t){return this.xo(e)}xo(e){return this.mutationQueue.length===0?0:e-this.mutationQueue[0].batchId}So(e){const t=this.xo(e);return t<0||t>=this.mutationQueue.length?null:this.mutationQueue[t]}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class qA{constructor(e){this.Co=e,this.docs=(function(){return new we(ee.comparator)})(),this.size=0}setIndexManager(e){this.indexManager=e}addEntry(e,t){const n=t.key,s=this.docs.get(n),i=s?s.size:0,o=this.Co(t);return this.docs=this.docs.insert(n,{document:t.mutableCopy(),size:o}),this.size+=o-i,this.indexManager.addToCollectionParentIndex(e,n.path.popLast())}removeEntry(e){const t=this.docs.get(e);t&&(this.docs=this.docs.remove(e),this.size-=t.size)}getEntry(e,t){const n=this.docs.get(t);return k.resolve(n?n.document.mutableCopy():Xe.newInvalidDocument(t))}getEntries(e,t){let n=lt();return t.forEach(s=>{const i=this.docs.get(s);n=n.insert(s,i?i.document.mutableCopy():Xe.newInvalidDocument(s))}),k.resolve(n)}getAllEntries(e){let t=lt();return this.docs.forEach((n,s)=>{t=t.insert(n,s.document)}),k.resolve(t)}getDocumentsMatchingQuery(e,t,n,s){let i,o;xe(t)?(i=me.fromString(ya(t)),o=h=>Ta(t,h)):(i=t.path,o=h=>da(t,h));let B=lt();const c=new ee(i.child("__id-9223372036854775808__")),u=this.docs.getIteratorFrom(c);for(;u.hasNext();){const{key:h,value:{document:d}}=u.getNext();if(!i.isPrefixOf(h.path))break;h.path.length>i.length+1||FI(OI(d),n)<=0||(s.has(d.key)||o(d))&&(B=B.insert(d.key,d.mutableCopy()))}return k.resolve(B)}getAllFromCollectionGroup(e,t,n,s){Z(9500)}Fo(e,t){return k.forEach(this.docs,n=>t(n))}newChangeBuffer(e){return new zA(this)}getSize(e){return k.resolve(this.size)}}class zA extends MA{constructor(e){super(),this.uo=e}applyChanges(e){const t=[];return this.changes.forEach((n,s)=>{s.isValidDocument()?t.push(this.uo.addEntry(e,s)):this.uo.removeEntry(n)}),k.waitFor(t)}getFromCache(e,t){return this.uo.getEntry(e,t)}getAllFromCache(e,t){return this.uo.getEntries(e,t)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class $A{constructor(e){this.persistence=e,this.Oo=new wr(t=>tg(t),ng),this.lastRemoteSnapshotVersion=se.min(),this.highestTargetId=0,this.Mo=0,this.No=new mu,this.targetCount=0,this.Bo=Gn.G_()}forEachTarget(e,t){return this.Oo.forEach((n,s)=>t(s)),k.resolve()}getLastRemoteSnapshotVersion(e){return k.resolve(this.lastRemoteSnapshotVersion)}getHighestSequenceNumber(e){return k.resolve(this.Mo)}allocateTargetId(e){return this.highestTargetId=this.Bo.next(),k.resolve(this.highestTargetId)}setTargetsMetadata(e,t,n){return n&&(this.lastRemoteSnapshotVersion=n),t>this.Mo&&(this.Mo=t),k.resolve()}J_(e){this.Oo.set(e.target,e);const t=e.targetId;t>this.highestTargetId&&(this.Bo=new Gn(t),this.highestTargetId=t),e.sequenceNumber>this.Mo&&(this.Mo=e.sequenceNumber)}addTargetData(e,t){return this.J_(t),this.targetCount+=1,k.resolve()}updateTargetData(e,t){return this.J_(t),k.resolve()}removeTargetData(e,t){return this.Oo.delete(t.target),this.No.mo(t.targetId),this.targetCount-=1,k.resolve()}removeTargets(e,t,n){let s=0;const i=[];return this.Oo.forEach((o,B)=>{B.sequenceNumber<=t&&n.get(B.targetId)===null&&(this.Oo.delete(o),i.push(this.removeMatchingKeysForTargetId(e,B.targetId)),s++)}),k.waitFor(i).next(()=>s)}getTargetCount(e){return k.resolve(this.targetCount)}getTargetData(e,t){const n=this.Oo.get(t)||null;return k.resolve(n)}addMatchingKeys(e,t,n){return this.No.Ao(t,n),k.resolve()}removeMatchingKeys(e,t,n){this.No.fo(t,n);const s=this.persistence.referenceDelegate,i=[];return s&&t.forEach(o=>{i.push(s.markPotentiallyOrphaned(e,o))}),k.waitFor(i)}removeMatchingKeysForTargetId(e,t){return this.No.mo(t),k.resolve()}getMatchingKeysForTargetId(e,t){const n=this.No.yo(t);return k.resolve(n)}containsKey(e,t){return k.resolve(this.No.containsKey(t))}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class ig{constructor(e,t){this.Lo={},this.overlays={},this.$o=new pa(0),this.Uo=!1,this.Uo=!0,this.ko=new jA,this.referenceDelegate=e(this),this.Qo=new $A(this),this.indexManager=new LA,this.remoteDocumentCache=(function(s){return new qA(s)})(n=>this.referenceDelegate.qo(n)),this.serializer=new OA(t),this.Ko=new HA(this.serializer)}start(){return Promise.resolve()}shutdown(){return this.Uo=!1,Promise.resolve()}get started(){return this.Uo}setDatabaseDeletedListener(){}setNetworkEnabled(){}getIndexManager(e){return this.indexManager}getDocumentOverlayCache(e){let t=this.overlays[e.toKey()];return t||(t=new JA,this.overlays[e.toKey()]=t),t}getMutationQueue(e,t){let n=this.Lo[e.toKey()];return n||(n=new KA(t,this.referenceDelegate),this.Lo[e.toKey()]=n),n}getGlobalsCache(){return this.ko}getTargetCache(){return this.Qo}getRemoteDocumentCache(){return this.remoteDocumentCache}getBundleCache(){return this.Ko}runTransaction(e,t,n){K("MemoryPersistence","Starting transaction:",e);const s=new WA(this.$o.next());return this.referenceDelegate.Wo(),n(s).next(i=>this.referenceDelegate.Go(s).next(()=>i)).toPromise().then(i=>(s.raiseOnCommittedEvent(),i))}jo(e,t){return k.or(Object.values(this.Lo).map(n=>()=>n.containsKey(e,t)))}}class WA extends L0{constructor(e){super(),this.currentSequenceNumber=e}}class Eu{constructor(e){this.persistence=e,this.zo=new mu,this.Ho=null}static Jo(e){return new Eu(e)}get Yo(){if(this.Ho)return this.Ho;throw Z(60996)}addReference(e,t,n){return this.zo.addReference(n,t),this.Yo.delete(n.toString()),k.resolve()}removeReference(e,t,n){return this.zo.removeReference(n,t),this.Yo.add(n.toString()),k.resolve()}markPotentiallyOrphaned(e,t){return this.Yo.add(t.toString()),k.resolve()}removeTarget(e,t){this.zo.mo(t.targetId).forEach(s=>this.Yo.add(s.toString()));const n=this.persistence.getTargetCache();return n.getMatchingKeysForTargetId(e,t.targetId).next(s=>{s.forEach(i=>this.Yo.add(i.toString()))}).next(()=>n.removeTargetData(e,t))}Wo(){this.Ho=new Set}Go(e){const t=this.persistence.getRemoteDocumentCache().newChangeBuffer();return k.forEach(this.Yo,n=>{const s=ee.fromPath(n);return this.Zo(e,s).next(i=>{i||t.removeEntry(s,se.min())})}).next(()=>(this.Ho=null,t.apply(e)))}updateLimboDocument(e,t){return this.Zo(e,t).next(n=>{n?this.Yo.delete(t.toString()):this.Yo.add(t.toString())})}qo(e){return 0}Zo(e,t){return k.or([()=>k.resolve(this.zo.containsKey(t)),()=>this.persistence.getTargetCache().containsKey(e,t),()=>this.persistence.jo(e,t)])}}class $o{constructor(e,t){this.persistence=e,this.Xo=new wr(n=>SA(n.path),(n,s)=>n.isEqual(s)),this.garbageCollector=U0(this,t)}static Jo(e,t){return new $o(e,t)}Wo(){}Go(e){return k.resolve()}forEachTarget(e,t){return this.persistence.getTargetCache().forEachTarget(e,t)}Ii(e){const t=this.Z_(e);return this.persistence.getTargetCache().getTargetCount(e).next(n=>t.next(s=>n+s))}Z_(e){let t=0;return this.Ri(e,n=>{t++}).next(()=>t)}Ri(e,t){return k.forEach(this.Xo,(n,s)=>this.eo(e,n,s).next(i=>i?k.resolve():t(s)))}removeTargets(e,t,n){return this.persistence.getTargetCache().removeTargets(e,t,n)}removeOrphanedDocuments(e,t){let n=0;const s=this.persistence.getRemoteDocumentCache(),i=s.newChangeBuffer();return s.Fo(e,o=>this.eo(e,o,t).next(B=>{B||(n++,i.removeEntry(o,se.min()))})).next(()=>i.apply(e)).next(()=>n)}markPotentiallyOrphaned(e,t){return this.Xo.set(t,e.currentSequenceNumber),k.resolve()}removeTarget(e,t){const n=t.withSequenceNumber(e.currentSequenceNumber);return this.persistence.getTargetCache().updateTargetData(e,n)}addReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),k.resolve()}removeReference(e,t,n){return this.Xo.set(n,e.currentSequenceNumber),k.resolve()}updateLimboDocument(e,t){return this.Xo.set(t,e.currentSequenceNumber),k.resolve()}qo(e){let t=e.key.toString().length;return e.isFoundDocument()&&(t+=Vo(e.data.value)),t}eo(e,t,n){return k.or([()=>this.persistence.jo(e,t),()=>this.persistence.getTargetCache().containsKey(e,t),()=>{const s=this.Xo.get(t);return k.resolve(s!==void 0&&s>n)}])}getCacheSize(e){return this.persistence.getRemoteDocumentCache().getSize(e)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class _u{constructor(e,t,n,s){this.targetId=e,this.fromCache=t,this.Ua=n,this.ka=s}static Qa(e,t){let n=ue(),s=ue();for(const i of t.docChanges)switch(i.type){case 0:n=n.add(i.doc.key);break;case 1:s=s.add(i.doc.key)}return new _u(e,t.fromCache,n,s)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function QA(r,e){return ee.comparator(r.key,e.key)}/**
 * @license
 * Copyright 2023 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class YA{constructor(){this._documentReadCount=0}get documentReadCount(){return this._documentReadCount}incrementDocumentReadCount(e){this._documentReadCount+=e}}/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class XA{constructor(){this.qa=!1,this.Ka=!1,this.Wa=100,this.Ga=(function(){return Sm()?8:x0(tt())>0?6:4})()}initialize(e,t){this.ja=e,this.indexManager=t,this.qa=!0}getDocumentsMatchingQuery(e,t,n,s){const i={result:null};return this.za(e,t).next(o=>{i.result=o}).next(()=>{if(!i.result)return this.Ha(e,t,s,n).next(o=>{i.result=o})}).next(()=>{if(i.result)return;const o=new YA;return this.Ja(e,t,o).next(B=>{if(i.result=B,this.Ka)return this.Ya(e,t,o,B.size)})}).next(()=>i.result)}Ya(e,t,n,s){return xe(t)?k.resolve():n.documentReadCount<this.Wa?(Nr()<=le.DEBUG&&K("QueryEngine","SDK will not create cache indexes for query:",Gs(t),"since it only creates cache indexes for collection contains","more than or equal to",this.Wa,"documents"),k.resolve()):(Nr()<=le.DEBUG&&K("QueryEngine","Query:",Gs(t),"scans",n.documentReadCount,"local documents and returns",s,"documents as results."),n.documentReadCount>this.Ga*s?(Nr()<=le.DEBUG&&K("QueryEngine","The SDK decides to create cache indexes for query:",Gs(t),"as using cache indexes may help improve performance."),this.indexManager.createTargetIndexes(e,jt(t))):k.resolve())}za(e,t){if(xe(t))return k.resolve(null);let n=t;if(Ef(n))return k.resolve(null);let s=jt(n);return this.indexManager.getIndexType(e,s).next(i=>i===0?null:(n.limit!==null&&i===1&&(n=QB(n,null,"F"),s=jt(n)),this.indexManager.getDocumentsMatchingTarget(e,s).next(o=>{const B=ue(...o);return this.ja.getDocuments(e,B).next(c=>this.indexManager.getMinOffset(e,s).next(u=>{const h=this.Za(n,c);return this.Xa(n,h,B,u.readTime)?this.za(e,QB(n,null,"F")):this.eu(e,h,n,u)}))})))}Ha(e,t,n,s){return(xe(t)?(function(o){for(const B of o.stages){if(B instanceof hi||B instanceof Lf)return!1;if(B instanceof au){if(B.condition instanceof Hp&&B.condition._expr.name==="exists"&&B.condition._expr.params[0]instanceof Ri&&B.condition._expr.params[0].fieldName===qr)continue;return!1}}return!0})(t):Ef(t))||s.isEqual(se.min())?k.resolve(null):this.ja.getDocuments(e,n).next(i=>{const o=this.Za(t,i);return this.Xa(t,o,n,s)?k.resolve(null):(Nr()<=le.DEBUG&&K("QueryEngine","Re-using previous result from %s to execute query: %s",s.toString(),xf(t)),this.eu(e,o,t,NI(s,ai)).next(B=>B))})}Za(e,t){let n,s;return xe(e)?(n=new Pe(QA),s=i=>Ta(e,i)):(n=new Pe(qc(e)),s=i=>da(e,i)),t.forEach((i,o)=>{s(o)&&(n=n.add(o))}),n}Xa(e,t,n,s){if(xe(e))return(function(B){return B.stages.some(c=>c instanceof hi||c instanceof Lf)})(e);if(e.limit===null)return!1;if(n.size!==t.size)return!0;const i=e.limitType==="F"?t.last():t.first();return!!i&&(i.hasPendingWrites||i.version.compareTo(s)>0)}Ja(e,t,n){return Nr()<=le.DEBUG&&K("QueryEngine","Using full collection scan to execute query:",xf(t)),this.ja.getDocumentsMatchingQuery(e,t,kn.min(),n)}eu(e,t,n,s){return this.ja.getDocumentsMatchingQuery(e,n,s).next(i=>(t.forEach(o=>{i=i.insert(o.key,o)}),i))}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Du="LocalStore",ZA=3e8;class ev{constructor(e,t,n,s){this.persistence=e,this.tu=t,this.serializer=s,this.nu=new we(ce),this.ru=new wr(i=>tg(i),ng),this.iu=new Map,this.su=e.getRemoteDocumentCache(),this.Qo=e.getTargetCache(),this.Ko=e.getBundleCache(),this._u(n)}_u(e){this.documentOverlayCache=this.persistence.getDocumentOverlayCache(e),this.indexManager=this.persistence.getIndexManager(e),this.mutationQueue=this.persistence.getMutationQueue(e,this.indexManager),this.localDocuments=new UA(this.su,this.mutationQueue,this.documentOverlayCache,this.indexManager),this.su.setIndexManager(this.indexManager),this.tu.initialize(this.localDocuments,this.indexManager)}collectGarbage(e){return this.persistence.runTransaction("Collect garbage","readwrite-primary",t=>e.collect(t,this.nu))}}function tv(r,e,t,n){return new ev(r,e,t,n)}async function og(r,e){const t=oe(r);return await t.persistence.runTransaction("Handle user change","readonly",n=>{let s;return t.mutationQueue.getAllMutationBatches(n).next(i=>(s=i,t._u(e),t.mutationQueue.getAllMutationBatches(n))).next(i=>{const o=[],B=[];let c=ue();for(const u of s){o.push(u.batchId);for(const h of u.mutations)c=c.add(h.key)}for(const u of i){B.push(u.batchId);for(const h of u.mutations)c=c.add(h.key)}return t.localDocuments.getDocuments(n,c).next(u=>({ou:u,removedBatchIds:o,addedBatchIds:B}))})})}function nv(r,e){const t=oe(r);return t.persistence.runTransaction("Acknowledge batch","readwrite-primary",n=>{const s=e.batch.keys(),i=t.su.newChangeBuffer({trackRemovals:!0});return(function(B,c,u,h){const d=u.batch,g=d.keys();let D=k.resolve();return g.forEach(p=>{D=D.next(()=>h.getEntry(c,p)).next(N=>{const L=u.docVersions.get(p);Y(L!==null,48541),N.version.compareTo(L)<0&&(d.applyToRemoteDocument(N,u),N.isValidDocument()&&(N.setReadTime(u.commitVersion),h.addEntry(N)))})}),D.next(()=>B.mutationQueue.removeMutationBatch(c,d))})(t,n,e,i).next(()=>i.apply(n)).next(()=>t.mutationQueue.performConsistencyCheck(n)).next(()=>t.documentOverlayCache.removeOverlaysForBatchId(n,s,e.batch.batchId)).next(()=>t.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(n,(function(B){let c=ue();for(let u=0;u<B.mutationResults.length;++u)B.mutationResults[u].transformResults.length>0&&(c=c.add(B.batch.mutations[u].key));return c})(e))).next(()=>t.localDocuments.getDocuments(n,s))})}function ag(r){const e=oe(r);return e.persistence.runTransaction("Get last remote snapshot version","readonly",t=>e.Qo.getLastRemoteSnapshotVersion(t))}function rv(r,e){const t=oe(r),n=e.snapshotVersion;let s=t.nu;return t.persistence.runTransaction("Apply remote event","readwrite-primary",i=>{const o=t.su.newChangeBuffer({trackRemovals:!0});s=t.nu;const B=[];e.targetChanges.forEach((h,d)=>{const g=s.get(d);if(!g)return;B.push(t.Qo.removeMatchingKeys(i,h.removedDocuments,d).next(()=>t.Qo.addMatchingKeys(i,h.addedDocuments,d)));let D=g.withSequenceNumber(i.currentSequenceNumber);e.targetMismatches.get(d)!==null?D=D.withResumeToken(Ie.EMPTY_BYTE_STRING,se.min()).withLastLimboFreeSnapshotVersion(se.min()):h.resumeToken.approximateByteSize()>0&&(D=D.withResumeToken(h.resumeToken,n)),s=s.insert(d,D),(function(N,L,H){return N.resumeToken.approximateByteSize()===0||L.snapshotVersion.toMicroseconds()-N.snapshotVersion.toMicroseconds()>=ZA?!0:H.addedDocuments.size+H.modifiedDocuments.size+H.removedDocuments.size>0})(g,D,h)&&B.push(t.Qo.updateTargetData(i,D))});let c=lt(),u=ue();if(e.documentUpdates.forEach(h=>{e.resolvedLimboDocuments.has(h)&&B.push(t.persistence.referenceDelegate.updateLimboDocument(i,h))}),B.push(sv(i,o,e.documentUpdates).next(h=>{c=h.au,u=h.uu})),!n.isEqual(se.min())){const h=t.Qo.getLastRemoteSnapshotVersion(i).next(d=>t.Qo.setTargetsMetadata(i,i.currentSequenceNumber,n));B.push(h)}return k.waitFor(B).next(()=>o.apply(i)).next(()=>t.localDocuments.getLocalViewOfDocuments(i,c,u)).next(()=>c)}).then(i=>(t.nu=s,i))}function sv(r,e,t){let n=ue(),s=ue();return t.forEach(i=>n=n.add(i)),e.getEntries(r,n).next(i=>{let o=lt();return t.forEach((B,c)=>{const u=i.get(B);c.isFoundDocument()!==u.isFoundDocument()&&(s=s.add(B)),c.isNoDocument()&&c.version.isEqual(se.min())?(e.removeEntry(B,c.readTime),o=o.insert(B,c)):!u.isValidDocument()||c.version.compareTo(u.version)>0||c.version.compareTo(u.version)===0&&u.hasPendingWrites?(e.addEntry(c),o=o.insert(B,c)):K(Du,"Ignoring outdated watch update for ",B,". Current version:",u.version," Watch version:",c.version)}),{au:o,uu:s}})}function iv(r,e){const t=oe(r);return t.persistence.runTransaction("Get next mutation batch","readonly",n=>(e===void 0&&(e=Mc),t.mutationQueue.getNextMutationBatchAfterBatchId(n,e)))}function ov(r,e){const t=oe(r);return t.persistence.runTransaction("Allocate target","readwrite",n=>{let s;return t.Qo.getTargetData(n,e).next(i=>i?(s=i,k.resolve(s)):t.Qo.allocateTargetId(n).next(o=>(s=new sn(e,o,"TargetPurposeListen",n.currentSequenceNumber),t.Qo.addTargetData(n,s).next(()=>s))))}).then(n=>{const s=t.nu.get(n.targetId);return(s===null||n.snapshotVersion.compareTo(s.snapshotVersion)>0)&&(t.nu=t.nu.insert(n.targetId,n),t.ru.set(e,n.targetId)),n})}async function sc(r,e,t){const n=oe(r),s=n.nu.get(e),i=t?"readwrite":"readwrite-primary";try{t||await n.persistence.runTransaction("Release target",i,o=>n.persistence.referenceDelegate.removeTarget(o,s))}catch(o){if(!ss(o))throw o;K(Du,`Failed to update sequence numbers for target ${e}: ${o}`)}n.nu=n.nu.remove(e),n.ru.delete(s.target)}function Vf(r,e,t){const n=oe(r);let s=se.min(),i=ue();return n.persistence.runTransaction("Execute query","readwrite",o=>(function(c,u,h){const d=oe(c),g=d.ru.get(h);return g!==void 0?k.resolve(d.nu.get(g)):d.Qo.getTargetData(u,h)})(n,o,xe(e)?e:jt(e)).next(B=>{if(B)return s=B.lastLimboFreeSnapshotVersion,n.Qo.getMatchingKeysForTargetId(o,B.targetId).next(c=>{i=c})}).next(()=>n.tu.getDocumentsMatchingQuery(o,e,t?s:se.min(),t?i:ue())).next(B=>(av(n,B),{documents:B,cu:i})))}function av(r,e){e.forEach((t,n)=>{const s=n.key.getCollectionGroup(),i=r.iu.get(s)||se.min();n.readTime.compareTo(i)>0&&r.iu.set(s,n.readTime)})}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Bv{constructor(e,t){this.asyncQueue=e,this.onlineStateHandler=t,this.state="Unknown",this.Iu=0,this.Ru=null,this.Au=!0}Vu(){this.Iu===0&&(this.du("Unknown"),this.Ru=this.asyncQueue.enqueueAfterDelay("online_state_timeout",1e4,()=>(this.Ru=null,this.fu("Backend didn't respond within 10 seconds."),this.du("Offline"),Promise.resolve())))}mu(e){this.state==="Online"?this.du("Unknown"):(this.Iu++,this.Iu>=1&&(this.pu(),this.fu(`Connection failed 1 times. Most recent error: ${e.toString()}`),this.du("Offline")))}set(e){this.pu(),this.Iu=0,e==="Online"&&(this.Au=!1),this.du(e)}du(e){e!==this.state&&(this.state=e,this.onlineStateHandler(e))}fu(e){const t=`Could not reach Cloud Firestore backend. ${e}
This typically indicates that your device does not have a healthy Internet connection at the moment. The client will operate in offline mode until it is able to successfully connect to the backend.`;this.Au?(cn(t),this.Au=!1):K("OnlineStateTracker",t)}pu(){this.Ru!==null&&(this.Ru.cancel(),this.Ru=null)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Qt="RemoteStore";class cv{constructor(e,t,n,s,i){this.localStore=e,this.datastore=t,this.asyncQueue=n,this.remoteSyncer={},this.gu=[],this.yu=new Map,this.wu=new Map,this.bu=new Map,this.Su=new Gn(1e3),this.xu=new Gn(1001),this.vu=new Set,this.Du=[],this.Cu=i,this.Cu.nn(o=>{n.enqueueAndForget(async()=>{Ir(this)&&(K(Qt,"Restarting streams for network reachability change."),await(async function(c){const u=oe(c);u.vu.add(4),await Pi(u),u.Fu.set("Unknown"),u.vu.delete(4),await Aa(u)})(this))})}),this.Fu=new Bv(n,s)}}async function Aa(r){if(Ir(r))for(const e of r.Du)await e(!0)}async function Pi(r){for(const e of r.Du)await e(!1)}function ic(r,e){return r.wu.get(e)||void 0}function Bg(r,e){const t=oe(r),n=ic(t,e.targetId);if(n!==void 0&&t.yu.has(n))return;const s=(function(B,c){const u=ic(B,c);u!==void 0&&B.bu.delete(u);const h=(function(g,D){return D%2!=0?g.xu.next():g.Su.next()})(B,c);return B.wu.set(c,h),B.bu.set(h,c),h})(t,e.targetId);K(Qt,"remoteStoreListen mapping SDK target ID to remote",e.targetId,s);const i=new sn(e.target,s,e.purpose,e.sequenceNumber,e.snapshotVersion,e.lastLimboFreeSnapshotVersion,e.resumeToken);t.yu.set(s,i),Tu(t)?Iu(t):Bs(t).cr()&&wu(t,i)}function yu(r,e){const t=oe(r),n=Bs(t),s=ic(t,e);K(Qt,"remoteStoreUnlisten removing mapping of SDK target ID to remote",e,s),t.yu.delete(s),t.wu.delete(e),t.bu.delete(s),n.cr()&&cg(t,s),t.yu.size===0&&(n.cr()?n.hr():Ir(t)&&t.Fu.set("Unknown"))}function wu(r,e){if(r.Ou.st(e.targetId),e.resumeToken.approximateByteSize()>0||e.snapshotVersion.compareTo(se.min())>0){const t=r.bu.get(e.targetId);if(t===void 0)return void K(Qt,"SDK target ID not found for remote ID: "+e.targetId);const n=r.remoteSyncer.getRemoteKeysForTarget(t).size;e=e.withExpectedCount(n)}Bs(r).wr(e)}function cg(r,e){r.Ou.st(e),Bs(r).br(e)}function Iu(r){r.Ou=new YI({getRemoteKeysForTarget:e=>{const t=r.bu.get(e);return t!==void 0?r.remoteSyncer.getRemoteKeysForTarget(t):ue()},Nt:e=>r.yu.get(e)||null,vt:()=>r.datastore.serializer.databaseId}),Bs(r).start(),r.Fu.Vu()}function Tu(r){return Ir(r)&&!Bs(r).ur()&&r.yu.size>0}function Ir(r){return oe(r).vu.size===0}function ug(r){r.Ou=void 0}async function uv(r){r.Fu.set("Online")}async function lv(r){r.yu.forEach((e,t)=>{wu(r,e)})}async function hv(r,e){ug(r),Tu(r)?(r.Fu.mu(e),Iu(r)):r.Fu.set("Unknown")}async function fv(r,e,t){if(r.Fu.set("Online"),e instanceof Dp&&e.state===2&&e.cause)try{await(async function(s,i){const o=i.cause;for(const B of i.targetIds){if(s.yu.has(B)){const c=s.bu.get(B);c!==void 0&&(await s.remoteSyncer.rejectListen(c,o),s.wu.delete(c),s.bu.delete(B)),s.yu.delete(B)}s.Ou.removeTarget(B)}})(r,e)}catch(n){K(Qt,"Failed to remove targets %s: %s ",e.targetIds.join(","),n),await Wo(r,n)}else if(e instanceof _o?r.Ou.It(e):e instanceof _p?r.Ou.yt(e):r.Ou.Vt(e),!t.isEqual(se.min()))try{const n=await ag(r.localStore);t.compareTo(n)>=0&&await(function(i,o){const B=i.Ou.Ct(o);B.targetChanges.forEach((u,h)=>{if(u.resumeToken.approximateByteSize()>0){const d=i.yu.get(h);d&&i.yu.set(h,d.withResumeToken(u.resumeToken,o))}}),B.targetMismatches.forEach((u,h)=>{const d=i.yu.get(u);if(!d)return;i.yu.set(u,d.withResumeToken(Ie.EMPTY_BYTE_STRING,d.snapshotVersion)),cg(i,u);const g=new sn(d.target,u,h,d.sequenceNumber);wu(i,g)});const c=(function(h,d){const g=new Map;d.targetChanges.forEach((p,N)=>{const L=h.bu.get(N);L!==void 0&&g.set(L,p)});let D=new we(ce);return d.targetMismatches.forEach((p,N)=>{const L=h.bu.get(p);L!==void 0&&(D=D.insert(L,N))}),new vi(d.snapshotVersion,g,D,d.documentUpdates,d.augmentedDocumentUpdates,d.resolvedLimboDocuments)})(i,B);return i.remoteSyncer.applyRemoteEvent(c)})(r,t)}catch(n){K(Qt,"Failed to raise snapshot:",n),await Wo(r,n)}}async function Wo(r,e,t){if(!ss(e))throw e;r.vu.add(1),await Pi(r),r.Fu.set("Offline"),t||(t=()=>ag(r.localStore)),r.asyncQueue.enqueueRetryable(async()=>{K(Qt,"Retrying IndexedDB access"),await t(),r.vu.delete(1),await Aa(r)})}function lg(r,e){return e().catch(t=>Wo(r,t,e))}async function va(r){const e=oe(r),t=Un(e);let n=e.gu.length>0?e.gu[e.gu.length-1].batchId:Mc;for(;dv(e);)try{const s=await iv(e.localStore,n);if(s===null){e.gu.length===0&&t.hr();break}n=s.batchId,Cv(e,s)}catch(s){await Wo(e,s)}hg(e)&&fg(e)}function dv(r){return Ir(r)&&r.gu.length<10}function Cv(r,e){r.gu.push(e);const t=Un(r);t.cr()&&t.Sr&&t.vr(e.mutations)}function hg(r){return Ir(r)&&!Un(r).ur()&&r.gu.length>0}function fg(r){Un(r).start()}async function pv(r){Un(r).Fr()}async function gv(r){const e=Un(r);for(const t of r.gu)e.vr(t.mutations)}async function mv(r,e,t){const n=r.gu.shift(),s=gu.from(n,e,t);await lg(r,()=>r.remoteSyncer.applySuccessfulWrite(s)),await va(r)}async function Ev(r,e){e&&Un(r).Sr&&await(async function(n,s){if((function(o){return JI(o)&&o!==M.ABORTED})(s.code)){const i=n.gu.shift();Un(n).Er(),await lg(n,()=>n.remoteSyncer.rejectFailedWrite(i.batchId,s)),await va(n)}})(r,e),hg(r)&&fg(r)}async function Mf(r,e){const t=oe(r);t.asyncQueue.verifyOperationInProgress(),K(Qt,"RemoteStore received new credentials");const n=Ir(t);t.vu.add(3),await Pi(t),n&&t.Fu.set("Unknown"),await t.remoteSyncer.handleCredentialChange(e),t.vu.delete(3),await Aa(t)}async function _v(r,e){const t=oe(r);e?(t.vu.delete(2),await Aa(t)):e||(t.vu.add(2),await Pi(t),t.Fu.set("Unknown"))}function Bs(r){return r.Mu||(r.Mu=(function(t,n,s){const i=oe(t);return i.Mr(),new v0(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{gn:uv.bind(null,r),wn:lv.bind(null,r),Sn:hv.bind(null,r),yr:fv.bind(null,r)}),r.Du.push(async e=>{e?(r.Mu.Er(),Tu(r)?Iu(r):r.Fu.set("Unknown")):(await r.Mu.stop(),ug(r))})),r.Mu}function Un(r){return r.Nu||(r.Nu=(function(t,n,s){const i=oe(t);return i.Mr(),new b0(n,i.connection,i.authCredentials,i.appCheckCredentials,i.serializer,s)})(r.datastore,r.asyncQueue,{gn:()=>Promise.resolve(),wn:pv.bind(null,r),Sn:Ev.bind(null,r),Dr:gv.bind(null,r),Cr:mv.bind(null,r)}),r.Du.push(async e=>{e?(r.Nu.Er(),await va(r)):(await r.Nu.stop(),r.gu.length>0&&(K(Qt,`Stopping write stream with ${r.gu.length} pending writes`),r.gu=[]))})),r.Nu}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Dv{constructor(e){this.observer=e,this.muted=!1}next(e){this.muted||this.observer.next&&this.Bu(this.observer.next,e)}error(e){this.muted||(this.observer.error?this.Bu(this.observer.error,e):cn("Uncaught Error in snapshot listener:",e.toString()))}Lu(){this.muted=!0}Bu(e,t){setTimeout(()=>{this.muted||e(t)},0)}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Au{constructor(e,t,n,s,i){this.asyncQueue=e,this.timerId=t,this.targetTimeMs=n,this.op=s,this.removalCallback=i,this.deferred=new Sn,this.then=this.deferred.promise.then.bind(this.deferred.promise),this.deferred.promise.catch(o=>{})}get promise(){return this.deferred.promise}static createAndSchedule(e,t,n,s,i){const o=Date.now()+n,B=new Au(e,t,o,s,i);return B.start(n),B}start(e){this.timerHandle=setTimeout(()=>this.handleDelayElapsed(),e)}skipDelay(){return this.handleDelayElapsed()}cancel(e){this.timerHandle!==null&&(this.clearTimeout(),this.deferred.reject(new z(M.CANCELLED,"Operation cancelled"+(e?": "+e:""))))}handleDelayElapsed(){this.asyncQueue.enqueueAndForget(()=>this.timerHandle!==null?(this.clearTimeout(),this.op().then(e=>this.deferred.resolve(e))):Promise.resolve())}clearTimeout(){this.timerHandle!==null&&(this.removalCallback(this),clearTimeout(this.timerHandle),this.timerHandle=null)}}function vu(r,e){if(cn("AsyncQueue",`${e}: ${r}`),ss(r))return new z(M.UNAVAILABLE,`${e}: ${r}`);throw r}class Gf{constructor(){this.activeTargetIds=$I()}rc(e){this.activeTargetIds=this.activeTargetIds.add(e)}sc(e){this.activeTargetIds=this.activeTargetIds.delete(e)}nc(){const e={activeTargetIds:this.activeTargetIds.toArray(),updateTimeMs:Date.now()};return JSON.stringify(e)}}class yv{constructor(){this.Qc=new Gf,this.qc={},this.onlineStateHandler=null,this.sequenceNumberHandler=null}addPendingMutation(e){}updateMutationState(e,t,n){}addLocalQueryTarget(e,t=!0){return t&&this.Qc.rc(e),this.qc[e]||"not-current"}updateQueryState(e,t,n){this.qc[e]=t}removeLocalQueryTarget(e){this.Qc.sc(e)}isLocalQueryTarget(e){return this.Qc.activeTargetIds.has(e)}clearQueryState(e){delete this.qc[e]}getAllActiveQueryTargets(){return this.Qc.activeTargetIds}isActiveQueryTarget(e){return this.Qc.activeTargetIds.has(e)}start(){return this.Qc=new Gf,Promise.resolve()}handleUserChange(e,t,n){}setOnlineState(e){}shutdown(){}writeSequenceNumber(e){}notifyBundleLoaded(e){}}function yB(){return typeof document<"u"?document:null}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Br{static emptySet(e){return new Br(e.comparator)}constructor(e){this.comparator=e?(t,n)=>e(t,n)||ee.comparator(t.key,n.key):(t,n)=>ee.comparator(t.key,n.key),this.keyedMap=Fr(),this.sortedSet=new we(this.comparator)}has(e){return this.keyedMap.get(e)!=null}get(e){return this.keyedMap.get(e)}first(){return this.sortedSet.minKey()}last(){return this.sortedSet.maxKey()}isEmpty(){return this.sortedSet.isEmpty()}indexOf(e){const t=this.keyedMap.get(e);return t?this.sortedSet.indexOf(t):-1}get size(){return this.sortedSet.size}forEach(e){this.sortedSet.inorderTraversal((t,n)=>(e(t),!1))}add(e){const t=this.delete(e.key);return t.copy(t.keyedMap.insert(e.key,e),t.sortedSet.insert(e,null))}delete(e){const t=this.get(e);return t?this.copy(this.keyedMap.remove(e),this.sortedSet.remove(t)):this}isEqual(e){if(!(e instanceof Br)||this.size!==e.size)return!1;const t=this.sortedSet.getIterator(),n=e.sortedSet.getIterator();for(;t.hasNext();){const s=t.getNext().key,i=n.getNext().key;if(!s.isEqual(i))return!1}return!0}toString(){const e=[];return this.forEach(t=>{e.push(t.toString())}),e.length===0?"DocumentSet ()":`DocumentSet (
  `+e.join(`  
`)+`
)`}copy(e,t){const n=new Br;return n.comparator=this.comparator,n.keyedMap=e,n.sortedSet=t,n}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class Uf{constructor(){this.Kc=new we(ee.comparator)}track(e){const t=e.doc.key,n=this.Kc.get(t);n?e.type!==0&&n.type===3?this.Kc=this.Kc.insert(t,e):e.type===3&&n.type!==1?this.Kc=this.Kc.insert(t,{type:n.type,doc:e.doc}):e.type===2&&n.type===2?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):e.type===2&&n.type===0?this.Kc=this.Kc.insert(t,{type:0,doc:e.doc}):e.type===1&&n.type===0?this.Kc=this.Kc.remove(t):e.type===1&&n.type===2?this.Kc=this.Kc.insert(t,{type:1,doc:n.doc}):e.type===0&&n.type===1?this.Kc=this.Kc.insert(t,{type:2,doc:e.doc}):Z(63341,{Bt:e,Wc:n}):this.Kc=this.Kc.insert(t,e)}Gc(){const e=[];return this.Kc.inorderTraversal((t,n)=>{e.push(n)}),e}}class Yr{constructor(e,t,n,s,i,o,B,c,u){this.query=e,this.docs=t,this.oldDocs=n,this.docChanges=s,this.mutatedKeys=i,this.fromCache=o,this.syncStateChanged=B,this.excludesMetadataChanges=c,this.hasCachedResults=u}static fromInitialDocuments(e,t,n,s,i){const o=[];return t.forEach(B=>{o.push({type:0,doc:B})}),new Yr(e,t,Br.emptySet(t),o,n,s,!0,!1,i)}get hasPendingWrites(){return!this.mutatedKeys.isEmpty()}isEqual(e){if(!(this.fromCache===e.fromCache&&this.hasCachedResults===e.hasCachedResults&&this.syncStateChanged===e.syncStateChanged&&this.mutatedKeys.isEqual(e.mutatedKeys)&&Ia(this.query,e.query)&&this.docs.isEqual(e.docs)&&this.oldDocs.isEqual(e.oldDocs)))return!1;const t=this.docChanges,n=e.docChanges;if(t.length!==n.length)return!1;for(let s=0;s<t.length;s++)if(t[s].type!==n[s].type||!t[s].doc.isEqual(n[s].doc))return!1;return!0}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class wv{constructor(){this.jc=void 0,this.zc=[]}Hc(){return this.zc.some(e=>e.Jc())}}class Iv{constructor(){this.queries=Hf(),this.onlineState="Unknown",this.Yc=new Set}terminate(){(function(t,n){const s=oe(t),i=s.queries;s.queries=Hf(),i.forEach((o,B)=>{for(const c of B.zc)c.onError(n)})})(this,new z(M.ABORTED,"Firestore shutting down"))}}function Hf(){return new wr(r=>eg(r),Ia)}async function Tv(r,e){const t=oe(r);let n=3;const s=e.query;let i=t.queries.get(s);i?!i.Hc()&&e.Jc()&&(n=2):(i=new wv,n=e.Jc()?0:1);try{switch(n){case 0:i.jc=await t.onListen(s,!0);break;case 1:i.jc=await t.onListen(s,!1);break;case 2:await t.onFirstRemoteStoreListen(s)}}catch(o){const B=vu(o,`Initialization of query '${xe(e.query)?an(e.query):Gs(e.query)}' failed`);return void e.onError(B)}t.queries.set(s,i),i.zc.push(e),e.Zc(t.onlineState),i.jc&&e.Xc(i.jc)&&bu(t)}async function Av(r,e){const t=oe(r),n=e.query;let s=3;const i=t.queries.get(n);if(i){const o=i.zc.indexOf(e);o>=0&&(i.zc.splice(o,1),i.zc.length===0?s=e.Jc()?0:1:!i.Hc()&&e.Jc()&&(s=2))}switch(s){case 0:return t.queries.delete(n),t.onUnlisten(n,!0);case 1:return t.queries.delete(n),t.onUnlisten(n,!1);case 2:return t.onLastRemoteStoreUnlisten(n);default:return}}function vv(r,e){const t=oe(r);let n=!1;for(const s of e){const i=s.query,o=t.queries.get(i);if(o){for(const B of o.zc)B.Xc(s)&&(n=!0);o.jc=s}}n&&bu(t)}function bv(r,e,t){const n=oe(r),s=n.queries.get(e);if(s)for(const i of s.zc)i.onError(t);n.queries.delete(e)}function bu(r){r.Yc.forEach(e=>{e.next()})}var oc;(function(r){r.Default="default",r.Cache="cache"})(oc||(oc={}));class Rv{constructor(e,t,n){this.query=e,this.el=t,this.tl=!1,this.nl=null,this.onlineState="Unknown",this.options=n||{}}Xc(e){if(!this.options.includeMetadataChanges){const n=[];for(const s of e.docChanges)s.type!==3&&n.push(s);e=new Yr(e.query,e.docs,e.oldDocs,n,e.mutatedKeys,e.fromCache,e.syncStateChanged,!0,e.hasCachedResults)}let t=!1;return this.tl?this.rl(e)&&(this.el.next(e),t=!0):this.il(e,this.onlineState)&&(this.sl(e),t=!0),this.nl=e,t}onError(e){this.el.error(e)}Zc(e){this.onlineState=e;let t=!1;return this.nl&&!this.tl&&this.il(this.nl,e)&&(this.sl(this.nl),t=!0),t}il(e,t){if(!e.fromCache||!this.Jc())return!0;const n=t!=="Offline";return(!this.options.waitForSyncWhenOnline||!n)&&(!e.docs.isEmpty()||e.hasCachedResults||t==="Offline")}rl(e){if(e.docChanges.length>0)return!0;const t=this.nl&&this.nl.hasPendingWrites!==e.hasPendingWrites;return!(!e.syncStateChanged&&!t)&&this.options.includeMetadataChanges===!0}sl(e){e=Yr.fromInitialDocuments(e.query,e.docs,e.mutatedKeys,e.fromCache,e.hasCachedResults),this.tl=!0,this.el.next(e)}Jc(){return this.options.source!==oc.Cache}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class dg{constructor(e){this.key=e}}class Cg{constructor(e){this.key=e}}class Sv{constructor(e,t){this.query=e,this.Tl=t,this.Pl=null,this.hasCachedResults=!1,this.current=!1,this.Il=ue(),this.mutatedKeys=ue(),this.Rl=xe(e)?rc(e):qc(e),this.Al=new Br(this.Rl)}get Vl(){return this.Tl}dl(e,t){const n=t?t.fl:new Uf,s=t?t.Al:this.Al;let i=t?t.mutatedKeys:this.mutatedKeys,o=s,B=!1;const[c,u]=this.ml(this.query,s);e.inorderTraversal((d,g)=>{const D=s.get(d),p=kA(this.query,g)?g:null,N=!!D&&this.mutatedKeys.has(D.key),L=!!p&&(p.hasLocalMutations||this.mutatedKeys.has(p.key)&&p.hasCommittedMutations);let H=!1;D&&p?D.data.isEqual(p.data)?N!==L&&(n.track({type:3,doc:p}),H=!0):this.pl(D,p)||(n.track({type:2,doc:p}),H=!0,(c&&this.Rl(p,c)>0||u&&this.Rl(p,u)<0)&&(B=!0)):!D&&p?(n.track({type:0,doc:p}),H=!0):D&&!p&&(n.track({type:1,doc:D}),H=!0,(c||u)&&(B=!0)),H&&(p?(o=o.add(p),i=L?i.add(d):i.delete(d)):(o=o.delete(d),i=i.delete(d)))});const h=this.gl(this.query);if(h)if(xe(this.query)){const d=[];o.forEach(p=>d.push(p));const g=sg(this.query,d);let D=new Br(rc(this.query));for(const p of g)D=D.add(p);o.forEach(p=>{D.has(p.key)||(i=i.delete(p.key),n.track({type:1,doc:p}))}),o=D}else{const d=this.yl(this.query);for(;o.size>h;){const g=d==="F"?o.last():o.first();o=o.delete(g.key),i=i.delete(g.key),n.track({type:1,doc:g})}}return{Al:o,fl:n,Xa:B,mutatedKeys:i}}gl(e){return xe(e)?DB(e)?.limit:e.limit||void 0}yl(e){if(xe(e)){const t=DB(e);return t&&t.limit<0?"L":"F"}return e.limitType}ml(e,t){if(xe(e)){const n=DB(e)?.limit;return[t.size===n?t.last():null,null]}return[e.limitType==="F"&&t.size===this.gl(this.query)?t.last():null,e.limitType==="L"&&t.size===this.gl(this.query)?t.first():null]}pl(e,t){return e.hasLocalMutations&&t.hasCommittedMutations&&!t.hasLocalMutations}applyChanges(e,t,n,s){const i=this.Al;this.Al=e.Al,this.mutatedKeys=e.mutatedKeys;const o=e.fl.Gc();o.sort((h,d)=>(function(D,p){const N=L=>{switch(L){case 0:return 1;case 2:case 3:return 2;case 1:return 0;default:return Z(20277,{Bt:L})}};return N(D)-N(p)})(h.type,d.type)||this.Rl(h.doc,d.doc)),this.wl(n),s=s??!1;const B=t&&!s?this.bl():[],c=this.Il.size===0&&this.current&&!s?1:0,u=c!==this.Pl;return this.Pl=c,o.length!==0||u?{snapshot:new Yr(this.query,e.Al,i,o,e.mutatedKeys,c===0,u,!1,!!n&&n.resumeToken.approximateByteSize()>0),Sl:B}:{Sl:B}}Zc(e){return this.current&&e==="Offline"?(this.current=!1,this.applyChanges({Al:this.Al,fl:new Uf,mutatedKeys:this.mutatedKeys,Xa:!1},!1)):{Sl:[]}}xl(e){return!this.Tl.has(e)&&!!this.Al.has(e)&&!this.Al.get(e).hasLocalMutations}wl(e){e&&(e.addedDocuments.forEach(t=>this.Tl=this.Tl.add(t)),e.modifiedDocuments.forEach(t=>{}),e.removedDocuments.forEach(t=>this.Tl=this.Tl.delete(t)),this.current=e.current)}bl(){if(!this.current)return[];const e=this.Il;this.Il=ue(),this.Al.forEach(n=>{this.xl(n.key)&&(this.Il=this.Il.add(n.key))});const t=[];return e.forEach(n=>{this.Il.has(n)||t.push(new Cg(n))}),this.Il.forEach(n=>{e.has(n)||t.push(new dg(n))}),t}vl(e){this.Tl=e.cu,this.Il=ue();const t=this.dl(e.documents);return this.applyChanges(t,!0)}Dl(){return Yr.fromInitialDocuments(this.query,this.Al,this.mutatedKeys,this.Pl===0,this.hasCachedResults)}}const Ru="SyncEngine";class Pv{constructor(e,t,n){this.query=e,this.targetId=t,this.view=n}}class Nv{constructor(e){this.key=e,this.Cl=!1}}class Ov{constructor(e,t,n,s,i,o){this.localStore=e,this.remoteStore=t,this.eventManager=n,this.sharedClientState=s,this.currentUser=i,this.maxConcurrentLimboResolutions=o,this.Fl={},this.Ol=new wr(B=>eg(B),Ia),this.Ml=new Map,this.Nl=new Set,this.Bl=new we(ee.comparator),this.Ll=new Map,this.$l=new mu,this.Ul={},this.kl=new Map,this.Ql=Gn.j_(),this.onlineState="Unknown",this.ql=void 0}get isPrimaryClient(){return this.ql===!0}}async function Fv(r,e,t=!0){const n=Dg(r);let s;const i=n.Ol.get(e);return i?(n.sharedClientState.addLocalQueryTarget(i.targetId),s=i.view.Dl()):s=await pg(n,e,t,!0),s}async function Lv(r,e){const t=Dg(r);await pg(t,e,!0,!1)}async function pg(r,e,t,n){const s=await ov(r.localStore,xe(e)?e:jt(e)),i=s.targetId,o=r.sharedClientState.addLocalQueryTarget(i,t);let B;return n&&(B=await xv(r,e,i,o==="current",s.resumeToken)),r.isPrimaryClient&&t&&Bg(r.remoteStore,s),B}async function xv(r,e,t,n,s){r.Kl=(d,g,D)=>(async function(N,L,H,W){let $=L.view.dl(H);$.Xa&&($=await Vf(N.localStore,L.query,!1).then(({documents:v})=>L.view.dl(v,$)));const ie=W&&W.targetChanges.get(L.targetId),Te=W&&W.targetMismatches.get(L.targetId)!=null,pe=L.view.applyChanges($,N.isPrimaryClient,ie,Te);return jf(N,L.targetId,pe.Sl),pe.snapshot})(r,d,g,D);const i=await Vf(r.localStore,e,!0),o=new Sv(e,i.cu),B=o.dl(i.documents),c=bi.createSynthesizedTargetChangeForCurrentChange(t,n&&r.onlineState!=="Offline",s),u=o.applyChanges(B,r.isPrimaryClient,c);jf(r,t,u.Sl);const h=new Pv(e,t,o);return r.Ol.set(e,h),r.Ml.has(t)?r.Ml.get(t).push(e):r.Ml.set(t,[e]),u.snapshot}async function kv(r,e,t){const n=oe(r),s=n.Ol.get(e),i=n.Ml.get(s.targetId);if(i.length>1)return n.Ml.set(s.targetId,i.filter(o=>!Ia(o,e))),void n.Ol.delete(e);n.isPrimaryClient?(n.sharedClientState.removeLocalQueryTarget(s.targetId),n.sharedClientState.isActiveQueryTarget(s.targetId)||await sc(n.localStore,s.targetId,!1).then(()=>{n.sharedClientState.clearQueryState(s.targetId),t&&yu(n.remoteStore,s.targetId),ac(n,s.targetId)}).catch(rs)):(ac(n,s.targetId),await sc(n.localStore,s.targetId,!0))}async function Vv(r,e){const t=oe(r),n=t.Ol.get(e),s=t.Ml.get(n.targetId);t.isPrimaryClient&&s.length===1&&(t.sharedClientState.removeLocalQueryTarget(n.targetId),yu(t.remoteStore,n.targetId))}async function Mv(r,e,t){const n=qv(r);try{const s=await(function(o,B){const c=oe(o),u=ge.now(),h=B.reduce((D,p)=>D.add(p.key),ue());let d,g;return c.persistence.runTransaction("Locally write mutations","readwrite",D=>{let p=lt(),N=ue();return c.su.getEntries(D,h).next(L=>{p=L,p.forEach((H,W)=>{W.isValidDocument()||(N=N.add(H))})}).next(()=>c.localDocuments.getOverlayedDocuments(D,p)).next(L=>{d=L;const H=[];for(const W of B){const $=DI(W,d.get(W.key).overlayedDocument);$!=null&&H.push(new yr(W.key,$,ZC($.value.mapValue),on.exists(!0)))}return c.mutationQueue.addMutationBatch(D,u,H,B)}).next(L=>{g=L;const H=L.applyToLocalDocumentSet(d,N);return c.documentOverlayCache.saveOverlays(D,L.batchId,H)})}).then(()=>({batchId:g.batchId,changes:mp(d)}))})(n.localStore,e);n.sharedClientState.addPendingMutation(s.batchId),(function(o,B,c){let u=o.Ul[o.currentUser.toKey()];u||(u=new we(ce)),u=u.insert(B,c),o.Ul[o.currentUser.toKey()]=u})(n,s.batchId,t),await Ni(n,s.changes),await va(n.remoteStore)}catch(s){const i=vu(s,"Failed to persist write");t.reject(i)}}async function gg(r,e){const t=oe(r);try{const n=await rv(t.localStore,e);e.targetChanges.forEach((s,i)=>{const o=t.Ll.get(i);o&&(Y(s.addedDocuments.size+s.modifiedDocuments.size+s.removedDocuments.size<=1,22616),s.addedDocuments.size>0?o.Cl=!0:s.modifiedDocuments.size>0?Y(o.Cl,14607):s.removedDocuments.size>0&&(Y(o.Cl,42227),o.Cl=!1))}),await Ni(t,n,e)}catch(n){await rs(n)}}function Jf(r,e,t){const n=oe(r);if(n.isPrimaryClient&&t===0||!n.isPrimaryClient&&t===1){const s=[];n.Ol.forEach((i,o)=>{const B=o.view.Zc(e);B.snapshot&&s.push(B.snapshot)}),(function(o,B){const c=oe(o);c.onlineState=B;let u=!1;c.queries.forEach((h,d)=>{for(const g of d.zc)g.Zc(B)&&(u=!0)}),u&&bu(c)})(n.eventManager,e),s.length&&n.Fl.yr(s),n.onlineState=e,n.isPrimaryClient&&n.sharedClientState.setOnlineState(e)}}async function Gv(r,e,t){const n=oe(r);n.sharedClientState.updateQueryState(e,"rejected",t);const s=n.Ll.get(e),i=s&&s.key;if(i){let o=new we(ee.comparator);o=o.insert(i,Xe.newNoDocument(i,se.min()));const B=ue().add(i),c=new vi(se.min(),new Map,new we(ce),o,lt(),B);await gg(n,c),n.Bl=n.Bl.remove(i),n.Ll.delete(e),Su(n)}else await sc(n.localStore,e,!1).then(()=>ac(n,e,t)).catch(rs)}async function Uv(r,e){const t=oe(r),n=e.batch.batchId;try{const s=await nv(t.localStore,e);Eg(t,n,null),mg(t,n),t.sharedClientState.updateMutationState(n,"acknowledged"),await Ni(t,s)}catch(s){await rs(s)}}async function Hv(r,e,t){const n=oe(r);try{const s=await(function(o,B){const c=oe(o);return c.persistence.runTransaction("Reject batch","readwrite-primary",u=>{let h;return c.mutationQueue.lookupMutationBatch(u,B).next(d=>(Y(d!==null,37113),h=d.keys(),c.mutationQueue.removeMutationBatch(u,d))).next(()=>c.mutationQueue.performConsistencyCheck(u)).next(()=>c.documentOverlayCache.removeOverlaysForBatchId(u,h,B)).next(()=>c.localDocuments.recalculateAndSaveOverlaysForDocumentKeys(u,h)).next(()=>c.localDocuments.getDocuments(u,h))})})(n.localStore,e);Eg(n,e,t),mg(n,e),n.sharedClientState.updateMutationState(e,"rejected",t),await Ni(n,s)}catch(s){await rs(s)}}function mg(r,e){(r.kl.get(e)||[]).forEach(t=>{t.resolve()}),r.kl.delete(e)}function Eg(r,e,t){const n=oe(r);let s=n.Ul[n.currentUser.toKey()];if(s){const i=s.get(e);i&&(t?i.reject(t):i.resolve(),s=s.remove(e)),n.Ul[n.currentUser.toKey()]=s}}function ac(r,e,t=null){r.sharedClientState.removeLocalQueryTarget(e);for(const n of r.Ml.get(e))r.Ol.delete(n),t&&r.Fl.Wl(n,t);r.Ml.delete(e),r.isPrimaryClient&&r.$l.mo(e).forEach(n=>{r.$l.containsKey(n)||_g(r,n)})}function _g(r,e){r.Nl.delete(e.path.canonicalString());const t=r.Bl.get(e);t!==null&&(yu(r.remoteStore,t),r.Bl=r.Bl.remove(e),r.Ll.delete(t),Su(r))}function jf(r,e,t){for(const n of t)n instanceof dg?(r.$l.addReference(n.key,e),Jv(r,n)):n instanceof Cg?(K(Ru,"Document no longer in limbo: "+n.key),r.$l.removeReference(n.key,e),r.$l.containsKey(n.key)||_g(r,n.key)):Z(19791,{Gl:n})}function Jv(r,e){const t=e.key,n=t.path.canonicalString();r.Bl.get(t)||r.Nl.has(n)||(K(Ru,"New document in limbo: "+t),r.Nl.add(n),Su(r))}function Su(r){for(;r.Nl.size>0&&r.Bl.size<r.maxConcurrentLimboResolutions;){const e=r.Nl.values().next().value;r.Nl.delete(e);const t=new ee(me.fromString(e)),n=r.Ql.next();r.Ll.set(n,new Nv(t)),r.Bl=r.Bl.insert(t,n),Bg(r.remoteStore,new sn(jt(Kc(t.path)),n,"TargetPurposeLimboResolution",pa.Lr))}}async function Ni(r,e,t){const n=oe(r),s=[],i=[],o=[];n.Ol.isEmpty()||(n.Ol.forEach((B,c)=>{o.push(n.Kl(c,e,t).then(u=>{if((u||t)&&n.isPrimaryClient){const h=u?!u.fromCache:t?.targetChanges.get(c.targetId)?.current;n.sharedClientState.updateQueryState(c.targetId,h?"current":"not-current")}if(u){s.push(u);const h=_u.Qa(c.targetId,u);i.push(h)}}))}),await Promise.all(o),n.Fl.yr(s),await(async function(c,u){const h=oe(c);try{await h.persistence.runTransaction("notifyLocalViewChanges","readwrite",d=>k.forEach(u,g=>k.forEach(g.Ua,D=>h.persistence.referenceDelegate.addReference(d,g.targetId,D)).next(()=>k.forEach(g.ka,D=>h.persistence.referenceDelegate.removeReference(d,g.targetId,D)))))}catch(d){if(!ss(d))throw d;K(Du,"Failed to update sequence numbers: "+d)}for(const d of u){const g=d.targetId;if(!d.fromCache){const D=h.nu.get(g),p=D.snapshotVersion,N=D.withLastLimboFreeSnapshotVersion(p);h.nu=h.nu.insert(g,N)}}})(n.localStore,i))}async function jv(r,e){const t=oe(r);if(!t.currentUser.isEqual(e)){K(Ru,"User change. New user:",e.toKey());const n=await og(t.localStore,e);t.currentUser=e,(function(i,o){i.kl.forEach(B=>{B.forEach(c=>{c.reject(new z(M.CANCELLED,o))})}),i.kl.clear()})(t,"'waitForPendingWrites' promise is rejected due to a user change."),t.sharedClientState.handleUserChange(e,n.removedBatchIds,n.addedBatchIds),await Ni(t,n.ou)}}function Kv(r,e){const t=oe(r),n=t.Ll.get(e);if(n&&n.Cl)return ue().add(n.key);{let s=ue();const i=t.Ml.get(e);if(!i)return s;for(const o of i??[]){const B=t.Ol.get(o);s=s.unionWith(B.view.Vl)}return s}}function Dg(r){const e=oe(r);return e.remoteStore.remoteSyncer.applyRemoteEvent=gg.bind(null,e),e.remoteStore.remoteSyncer.getRemoteKeysForTarget=Kv.bind(null,e),e.remoteStore.remoteSyncer.rejectListen=Gv.bind(null,e),e.Fl.yr=vv.bind(null,e.eventManager),e.Fl.Wl=bv.bind(null,e.eventManager),e}function qv(r){const e=oe(r);return e.remoteStore.remoteSyncer.applySuccessfulWrite=Uv.bind(null,e),e.remoteStore.remoteSyncer.rejectFailedWrite=Hv.bind(null,e),e}class Qo{constructor(){this.kind="memory",this.synchronizeTabs=!1}async initialize(e){this.serializer=Ca(e.databaseInfo.databaseId),this.sharedClientState=this.zl(e),this.persistence=this.Hl(e),await this.persistence.start(),this.localStore=this.Jl(e),this.gcScheduler=this.Yl(e,this.localStore),this.indexBackfillerScheduler=this.Zl(e,this.localStore)}Yl(e,t){return null}Zl(e,t){return null}Jl(e){return tv(this.persistence,new XA,e.initialUser,this.serializer)}Hl(e){return new ig(Eu.Jo,this.serializer)}zl(e){return new yv}async terminate(){this.gcScheduler?.stop(),this.indexBackfillerScheduler?.stop(),this.sharedClientState.shutdown(),await this.persistence.shutdown()}}Qo.provider={build:()=>new Qo};class zv extends Qo{constructor(e){super(),this.cacheSizeBytes=e}Yl(e,t){Y(this.persistence.referenceDelegate instanceof $o,46915);const n=this.persistence.referenceDelegate.garbageCollector;return new M0(n,e.asyncQueue,t)}Hl(e){const t=this.cacheSizeBytes!==void 0?ct.withCacheSize(this.cacheSizeBytes):ct.DEFAULT;return new ig(n=>$o.Jo(n,t),this.serializer)}}class Bc{async initialize(e,t){this.localStore||(this.localStore=e.localStore,this.sharedClientState=e.sharedClientState,this.datastore=this.createDatastore(t),this.remoteStore=this.createRemoteStore(t),this.eventManager=this.createEventManager(t),this.syncEngine=this.createSyncEngine(t,!e.synchronizeTabs),this.sharedClientState.onlineStateHandler=n=>Jf(this.syncEngine,n,1),this.remoteStore.remoteSyncer.handleCredentialChange=jv.bind(null,this.syncEngine),await _v(this.remoteStore,this.syncEngine.isPrimaryClient))}createEventManager(e){return(function(){return new Iv})()}createDatastore(e){const t=Ca(e.databaseInfo.databaseId),n=A0(e.databaseInfo);return P0(e.authCredentials,e.appCheckCredentials,n,t)}createRemoteStore(e){return(function(n,s,i,o,B){return new cv(n,s,i,o,B)})(this.localStore,this.datastore,e.asyncQueue,t=>Jf(this.syncEngine,t,0),(function(){return vf.En()?new vf:new y0})())}createSyncEngine(e,t){return(function(s,i,o,B,c,u,h){const d=new Ov(s,i,o,B,c,u);return h&&(d.ql=!0),d})(this.localStore,this.remoteStore,this.eventManager,this.sharedClientState,e.initialUser,e.maxConcurrentLimboResolutions,t)}async terminate(){await(async function(t){const n=oe(t);K(Qt,"RemoteStore shutting down."),n.vu.add(5),await Pi(n),n.Cu.shutdown(),n.Fu.set("Unknown")})(this.remoteStore),this.datastore?.terminate(),this.eventManager?.terminate()}}Bc.provider={build:()=>new Bc};/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Hn="FirestoreClient";class $v{constructor(e,t,n,s,i){this.authCredentials=e,this.appCheckCredentials=t,this.asyncQueue=n,this._databaseInfo=s,this.user=Ye.UNAUTHENTICATED,this.clientId=xc.newId(),this.authCredentialListener=()=>Promise.resolve(),this.appCheckCredentialListener=()=>Promise.resolve(),this._uninitializedComponentsProvider=i,this.authCredentials.start(n,async o=>{K(Hn,"Received user=",o.uid),await this.authCredentialListener(o),this.user=o}),this.appCheckCredentials.start(n,o=>(K(Hn,"Received new app check token=",o),this.appCheckCredentialListener(o,this.user)))}get configuration(){return{asyncQueue:this.asyncQueue,databaseInfo:this._databaseInfo,clientId:this.clientId,authCredentials:this.authCredentials,appCheckCredentials:this.appCheckCredentials,initialUser:this.user,maxConcurrentLimboResolutions:100}}setCredentialChangeListener(e){this.authCredentialListener=e}setAppCheckTokenChangeListener(e){this.appCheckCredentialListener=e}terminate(){this.asyncQueue.enterRestrictedMode();const e=new Sn;return this.asyncQueue.enqueueAndForgetEvenWhileRestricted(async()=>{try{this._onlineComponents&&await this._onlineComponents.terminate(),this._offlineComponents&&await this._offlineComponents.terminate(),this.authCredentials.shutdown(),this.appCheckCredentials.shutdown(),e.resolve()}catch(t){const n=vu(t,"Failed to shutdown persistence");e.reject(n)}}),e.promise}}async function wB(r,e){r.asyncQueue.verifyOperationInProgress(),K(Hn,"Initializing OfflineComponentProvider");const t=r.configuration;await e.initialize(t);let n=t.initialUser;r.setCredentialChangeListener(async s=>{n.isEqual(s)||(await og(e.localStore,s),n=s)}),e.persistence.setDatabaseDeletedListener(()=>r.terminate()),r._offlineComponents=e}async function Kf(r,e){r.asyncQueue.verifyOperationInProgress();const t=await Wv(r);K(Hn,"Initializing OnlineComponentProvider"),await e.initialize(t,r.configuration),r.setCredentialChangeListener(n=>Mf(e.remoteStore,n)),r.setAppCheckTokenChangeListener((n,s)=>Mf(e.remoteStore,s)),r._onlineComponents=e}async function Wv(r){if(!r._offlineComponents)if(r._uninitializedComponentsProvider){K(Hn,"Using user provided OfflineComponentProvider");try{await wB(r,r._uninitializedComponentsProvider._offline)}catch(e){const t=e;if(!(function(s){return s.name==="FirebaseError"?s.code===M.FAILED_PRECONDITION||s.code===M.UNIMPLEMENTED:!(typeof DOMException<"u"&&s instanceof DOMException)||s.code===22||s.code===20||s.code===11})(t))throw t;xt("Error using user provided cache. Falling back to memory cache: "+t),await wB(r,new Qo)}}else K(Hn,"Using default OfflineComponentProvider"),await wB(r,new zv(void 0));return r._offlineComponents}async function yg(r){return r._onlineComponents||(r._uninitializedComponentsProvider?(K(Hn,"Using user provided OnlineComponentProvider"),await Kf(r,r._uninitializedComponentsProvider._online)):(K(Hn,"Using default OnlineComponentProvider"),await Kf(r,new Bc))),r._onlineComponents}function Qv(r){return yg(r).then(e=>e.syncEngine)}async function Yv(r){const e=await yg(r),t=e.eventManager;return t.onListen=Fv.bind(null,e.syncEngine),t.onUnlisten=kv.bind(null,e.syncEngine),t.onFirstRemoteStoreListen=Lv.bind(null,e.syncEngine),t.onLastRemoteStoreUnlisten=Vv.bind(null,e.syncEngine),t}function wg(r,e,t={}){const n=new Sn;return r.asyncQueue.enqueueAndForget(async()=>(function(i,o,B,c,u){const h=new Dv({next:g=>{h.Lu(),o.enqueueAndForget(()=>Av(i,d));const D=g.docs.has(B);!D&&g.fromCache?u.reject(new z(M.UNAVAILABLE,"Failed to get document because the client is offline.")):D&&g.fromCache&&c&&c.source==="server"?u.reject(new z(M.UNAVAILABLE,'Failed to get document from server. (However, this document does exist in the local cache. Run again without setting source to "server" to retrieve the cached document.)')):u.resolve(g)},error:g=>u.reject(g)}),d=new Rv(Kc(B.path),h,{includeMetadataChanges:!0,waitForSyncWhenOnline:!0});return Tv(i,d)})(await Yv(r),r.asyncQueue,e,t,n)),n.promise}function Xv(r,e){const t=new Sn;return r.asyncQueue.enqueueAndForget(async()=>Mv(await Qv(r),e,t)),t.promise}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */let Ig=class{constructor(e,t,n,s,i){this._firestore=e,this._userDataWriter=t,this._key=n,this._document=s,this._converter=i}get id(){return this._key.path.lastSegment()}get ref(){return new Se(this._firestore,this._converter,this._key)}exists(){return this._document!==null}data(){if(this._document){if(this._converter){const e=new Zv(this._firestore,this._userDataWriter,this._key,this._document,null);return this._converter.fromFirestore(e)}return this._userDataWriter.convertValue(this._document.data.value)}}_fieldsProto(){return this._document?.data.clone().value.mapValue.fields??void 0}get(e){if(this._document){const t=this._document.data.field(ma("DocumentSnapshot.get",e));if(t!==null)return this._userDataWriter.convertValue(t)}}},Zv=class extends Ig{data(){return super.data()}};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class eb{convertValue(e,t="none"){switch(Oe(e)){case 0:return null;case 2:return e.booleanValue;case 3:if("mapValue"in e){if(xn(e))return this.convertToInt32Value(e.mapValue);if(Ot(e))return this.convertToDecimal128Value(e.mapValue)}return ve(e.integerValue||e.doubleValue);case 4:return this.convertTimestamp(e.timestampValue);case 6:return this.convertServerTimestamp(e,t);case 7:return e.stringValue;case 8:return"bytesValue"in e?this.convertBytes(gr(e.bytesValue)):this.convertToBytesWithSubtype(e.mapValue);case 9:return this.convertReference(e.referenceValue);case 11:return this.convertGeoPoint(e.geoPointValue);case 13:return this.convertArray(e.arrayValue,t);case 15:return this.convertObject(e.mapValue,t);case 14:return this.convertVectorValue(e.mapValue);case 12:return this.convertToRegexValue(e.mapValue);case 10:return this.convertToBsonObjectId(e.mapValue);case 5:return this.convertToBsonTimestamp(e.mapValue);case 16:return nn.instance();case 1:return rn.instance();default:throw Z(62114,{value:e})}}convertObject(e,t){return this.convertObjectMap(e.fields,t)}convertObjectMap(e,t="none"){const n={};return _r(e,(s,i)=>{n[s]=this.convertValue(i,t)}),n}convertVectorValue(e){const t=e.fields?.[Zs].arrayValue?.values?.map(n=>ve(n.doubleValue));return new ft(t)}convertToBsonObjectId(e){const t=e.fields?.[ei]?.stringValue??"";return new Qc(t)}convertToBytesWithSubtype(e){const t=e.fields?.[ca],n=t?.bytesValue;if(!n)throw new Error("Received incorrect bytesValue for Bytes with subtype");const s=gr(n).toUint8Array();if(s.length===0)throw new Error("Received empty bytesValue for Bytes with subtype");const i=s[0],o=s.slice(1);return new Et(Ie.fromUint8Array(o),i)}convertToBsonTimestamp(e){const t=e.fields?.[sr],n=Number(t?.mapValue?.fields?.[xo]?.integerValue),s=Number(t?.mapValue?.fields?.[ko]?.integerValue);return new Yc(n,s)}convertToRegexValue(e){const t=e.fields?.[An]?.mapValue?.fields?.[Fo]?.stringValue??"",n=e.fields?.[An]?.mapValue?.fields?.[Lo]?.stringValue??"";return new ru(t,n)}convertToInt32Value(e){const t=Number(e.fields?.[Dr]?.integerValue);return new eu(t)}convertToDecimal128Value(e){const t=e.fields?.[Ln]?.stringValue??"";return new Xc(t)}convertGeoPoint(e){return new qt(ve(e.latitude),ve(e.longitude))}convertArray(e,t){return(e.values||[]).map(n=>this.convertValue(n,t))}convertServerTimestamp(e,t){switch(t){case"previous":const n=Ti(e);return n==null?null:this.convertValue(n,t);case"estimate":return this.convertTimestamp(zr(e));default:return null}}convertTimestamp(e){const t=Fn(e);return new ge(t.seconds,t.nanos)}convertDocumentKey(e,t){const n=me.fromString(e);Y(vp(n),9688,{name:e});const s=new Ys(n.get(1),n.get(3)),i=new ee(n.popFirst(5));return s.isEqual(t)||cn(`A document reference to ${i} refers to a different database (${s.projectId}/${s.database}), which is not supported. It will be treated as a reference in the current database (${t.projectId}/${t.database}) instead.`),i}}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function tb(r,e,t){let n;return n=r?t&&(t.merge||t.mergeFields)?r.toFirestore(e,t):r.toFirestore(e):e,n}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const qf="AsyncQueue";class zf{constructor(e=Promise.resolve()){this.oE=[],this.aE=!1,this.uE=[],this.cE=null,this.lE=!1,this.EE=!1,this.hE=[],this.ar=new Np(this,"async_queue_retry"),this.TE=()=>{const n=yB();n&&K(qf,"Visibility state changed to "+n.visibilityState),this.ar.er()},this.PE=e;const t=yB();t&&typeof t.addEventListener=="function"&&t.addEventListener("visibilitychange",this.TE)}get isShuttingDown(){return this.aE}enqueueAndForget(e){this.enqueue(e)}enqueueAndForgetEvenWhileRestricted(e){this.IE(),this.RE(e)}enterRestrictedMode(e){if(!this.aE){this.aE=!0,this.EE=e||!1;const t=yB();t&&typeof t.removeEventListener=="function"&&t.removeEventListener("visibilitychange",this.TE)}}enqueue(e){if(this.IE(),this.aE)return new Promise(()=>{});const t=new Sn;return this.RE(()=>this.aE&&this.EE?Promise.resolve():(e().then(t.resolve,t.reject),t.promise)).then(()=>t.promise)}enqueueRetryable(e){this.enqueueAndForget(()=>(this.oE.push(e),this.AE()))}async AE(){if(this.oE.length!==0){try{await this.oE[0](),this.oE.shift(),this.ar.reset()}catch(e){if(!ss(e))throw e;K(qf,"Operation failed with retryable error: "+e)}this.oE.length>0&&this.ar.Zn(()=>this.AE())}}RE(e){const t=this.PE.then(()=>(this.lE=!0,e().catch(n=>{throw this.cE=n,this.lE=!1,cn("INTERNAL UNHANDLED ERROR: ",$f(n)),n}).then(n=>(this.lE=!1,n))));return this.PE=t,t}enqueueAfterDelay(e,t,n){this.IE(),this.hE.indexOf(e)>-1&&(t=0);const s=Au.createAndSchedule(this,e,t,n,i=>this.VE(i));return this.uE.push(s),s}IE(){this.cE&&Z(47125,{dE:$f(this.cE)})}verifyOperationInProgress(){}async fE(){let e;do e=this.PE,await e;while(e!==this.PE)}mE(e){for(const t of this.uE)if(t.timerId===e)return!0;return!1}pE(e){return this.fE().then(()=>{this.uE.sort((t,n)=>t.targetTimeMs-n.targetTimeMs);for(const t of this.uE)if(t.skipDelay(),e!=="all"&&t.timerId===e)break;return this.fE()})}gE(e){this.hE.push(e)}VE(e){const t=this.uE.indexOf(e);this.uE.splice(t,1)}}function $f(r){let e=r.message||"";return r.stack&&(e=r.stack.includes(r.message)?r.stack:r.message+`
`+r.stack),e}class ba extends tu{constructor(e,t,n,s){super(e,t,n,s),this.type="firestore",this._queue=new zf,this._persistenceKey=s?.name||"[DEFAULT]"}async _terminate(){if(this._firestoreClient){const e=this._firestoreClient.terminate();this._queue=new zf(e),this._firestoreClient=void 0,await e}}}function nb(r,e){const t=typeof r=="object"?r:mi(),n=typeof r=="string"?r:Oo,s=Jn(t,"firestore").getImmediate({identifier:n});if(!s._initialized){const i=od("firestore");i&&H0(s,...i)}return s}function Pu(r){if(r._terminated)throw new z(M.FAILED_PRECONDITION,"The client has already been terminated.");return r._firestoreClient||rb(r),r._firestoreClient}function rb(r){const e=r._freezeSettings(),t=O0(r._databaseId,r._app?.options.appId||"",r._persistenceKey,r._app?.options.apiKey,e);r._componentsProvider||e.localCache?._offlineComponentProvider&&e.localCache?._onlineComponentProvider&&(r._componentsProvider={_offline:e.localCache._offlineComponentProvider,_online:e.localCache._onlineComponentProvider}),r._firestoreClient=new $v(r._authCredentials,r._appCheckCredentials,r._queue,t,r._componentsProvider&&(function(s){const i=s?._online.build();return{_offline:s?._offline.build(i),_online:i}})(r._componentsProvider))}/**
 * @license
 * Copyright 2024 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class sb extends eb{constructor(e){super(),this.firestore=e}convertBytes(e){return new Et(e)}convertReference(e){const t=this.convertDocumentKey(e,this.firestore._databaseId);return new Se(this.firestore,null,t)}}class Os{constructor(e,t){this.hasPendingWrites=e,this.fromCache=t}isEqual(e){return this.hasPendingWrites===e.hasPendingWrites&&this.fromCache===e.fromCache}}class cr extends Ig{constructor(e,t,n,s,i,o){super(e,t,n,s,o),this._firestore=e,this._firestoreImpl=e,this.metadata=i}exists(){return super.exists()}data(e={}){if(this._document){if(this._converter){const t=new yo(this._firestore,this._userDataWriter,this._key,this._document,this.metadata,null);return this._converter.fromFirestore(t,e)}return this._userDataWriter.convertValue(this._document.data.value,e.serverTimestamps)}}get(e,t={}){if(this._document){const n=this._document.data.field(ma("DocumentSnapshot.get",e));if(n!==null)return this._userDataWriter.convertValue(n,t.serverTimestamps)}}toJSON(){if(this.metadata.hasPendingWrites)throw new z(M.FAILED_PRECONDITION,"DocumentSnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e=this._document,t={};return t.type=cr._jsonSchemaVersion,t.bundle="",t.bundleSource="DocumentSnapshot",t.bundleName=this._key.toString(),!e||!e.isValidDocument()||!e.isFoundDocument()?t:(this._userDataWriter.convertObjectMap(e.data.value.mapValue.fields,"previous"),t.bundle=(this._firestore,this.ref.path,"NOT SUPPORTED"),t)}}cr._jsonSchemaVersion="firestore/documentSnapshot/1.0",cr._jsonSchema={type:be("string",cr._jsonSchemaVersion),bundleSource:be("string","DocumentSnapshot"),bundleName:be("string"),bundle:be("string")};class yo extends cr{data(e={}){return super.data(e)}}class js{constructor(e,t,n,s){this._firestore=e,this._userDataWriter=t,this._snapshot=s,this.metadata=new Os(s.hasPendingWrites,s.fromCache),this.query=n}get docs(){const e=[];return this.forEach(t=>e.push(t)),e}get size(){return this._snapshot.docs.size}get empty(){return this.size===0}forEach(e,t){this._snapshot.docs.forEach(n=>{e.call(t,new yo(this._firestore,this._userDataWriter,n.key,n,new Os(this._snapshot.mutatedKeys.has(n.key),this._snapshot.fromCache),this.query.converter))})}docChanges(e={}){const t=!!e.includeMetadataChanges;if(t&&this._snapshot.excludesMetadataChanges)throw new z(M.INVALID_ARGUMENT,"To include metadata changes with your document changes, you must also pass { includeMetadataChanges:true } to onSnapshot().");return this._cachedChanges&&this._cachedChangesIncludeMetadataChanges===t||(this._cachedChanges=(function(s,i){if(s._snapshot.oldDocs.isEmpty()){let o=0;return s._snapshot.docChanges.map(B=>{xe(s._snapshot.query)?rc(s._snapshot.query):qc(s.query._query);const c=new yo(s._firestore,s._userDataWriter,B.doc.key,B.doc,new Os(s._snapshot.mutatedKeys.has(B.doc.key),s._snapshot.fromCache),s.query.converter);return B.doc,{type:"added",doc:c,oldIndex:-1,newIndex:o++}})}{let o=s._snapshot.oldDocs;return s._snapshot.docChanges.filter(B=>i||B.type!==3).map(B=>{const c=new yo(s._firestore,s._userDataWriter,B.doc.key,B.doc,new Os(s._snapshot.mutatedKeys.has(B.doc.key),s._snapshot.fromCache),s.query.converter);let u=-1,h=-1;return B.type!==0&&(u=o.indexOf(B.doc.key),o=o.delete(B.doc.key)),B.type!==1&&(o=o.add(B.doc),h=o.indexOf(B.doc.key)),{type:ib(B.type),doc:c,oldIndex:u,newIndex:h}})}})(this,t),this._cachedChangesIncludeMetadataChanges=t),this._cachedChanges}toJSON(){if(this.metadata.hasPendingWrites)throw new z(M.FAILED_PRECONDITION,"QuerySnapshot.toJSON() attempted to serialize a document with pending writes. Await waitForPendingWrites() before invoking toJSON().");const e={};e.type=js._jsonSchemaVersion,e.bundleSource="QuerySnapshot",e.bundleName=xc.newId(),this._firestore._databaseId.database,this._firestore._databaseId.projectId;const t=[],n=[],s=[];return this.docs.forEach(i=>{i._document!==null&&(t.push(i._document),n.push(this._userDataWriter.convertObjectMap(i._document.data.value.mapValue.fields,"previous")),s.push(i.ref.path))}),e.bundle=(this._firestore,this.query._query,e.bundleName,"NOT SUPPORTED"),e}}function ib(r){switch(r){case 0:return"added";case 2:case 3:return"modified";case 1:return"removed";default:return Z(61501,{type:r})}}/**
 * @license
 * Copyright 2025 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */js._jsonSchemaVersion="firestore/querySnapshot/1.0",js._jsonSchema={type:be("string",js._jsonSchemaVersion),bundleSource:be("string","QuerySnapshot"),bundleName:be("string"),bundle:be("string")};/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function Yo(r){r=pr(r,Se);const e=pr(r.firestore,ba),t=Pu(e);return wg(t,r._key).then(n=>Tg(e,r,n))}function ob(r){r=pr(r,Se);const e=pr(r.firestore,ba),t=Pu(e);return wg(t,r._key,{source:"server"}).then(n=>Tg(e,r,n))}function cc(r,e,t){r=pr(r,Se);const n=pr(r.firestore,ba),s=tb(r.converter,e,t),i=q0(n);return ab(n,[z0(i,"setDoc",r._key,s,r.converter!==null,t).toMutation(r._key,on.none())])}function ab(r,e){const t=Pu(r);return Xv(t,e)}function Tg(r,e,t){const n=t.docs.get(e._key),s=new sb(r);return new cr(r,s,e._key,n,new Os(t.hasPendingWrites,t.fromCache),e.converter)}const Wf="@firebase/firestore",Qf="4.21.0";(function(e,t=!0){nI(Zr),Lt(new Pt("firestore",(n,{instanceIdentifier:s,options:i})=>{const o=n.getProvider("app").getImmediate(),B=new ba(new m0(n.getProvider("auth-internal")),new D0(o,n.getProvider("app-check-internal")),hI(o,s),o);return i={useFetchStreams:t,...i},B._setSettings(i),B},"PUBLIC").setMultipleInstances(!0)),ht(Wf,Qf,e),ht(Wf,Qf,"esm2020")})();/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Bb="type.googleapis.com/google.protobuf.Int64Value",cb="type.googleapis.com/google.protobuf.UInt64Value";function Ag(r,e){const t={};for(const n in r)r.hasOwnProperty(n)&&(t[n]=e(r[n]));return t}function Xo(r){if(r==null)return null;if(r instanceof Number&&(r=r.valueOf()),typeof r=="number"&&isFinite(r)||r===!0||r===!1||Object.prototype.toString.call(r)==="[object String]")return r;if(r instanceof Date)return r.toISOString();if(Array.isArray(r))return r.map(e=>Xo(e));if(typeof r=="function"||typeof r=="object")return Ag(r,e=>Xo(e));throw new Error("Data cannot be encoded in JSON: "+r)}function Xr(r){if(r==null)return r;if(r["@type"])switch(r["@type"]){case Bb:case cb:{const e=Number(r.value);if(isNaN(e))throw new Error("Data cannot be decoded from JSON: "+r);return e}default:throw new Error("Data cannot be decoded from JSON: "+r)}return Array.isArray(r)?r.map(e=>Xr(e)):typeof r=="function"||typeof r=="object"?Ag(r,e=>Xr(e)):r}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Nu="functions";/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const Yf={OK:"ok",CANCELLED:"cancelled",UNKNOWN:"unknown",INVALID_ARGUMENT:"invalid-argument",DEADLINE_EXCEEDED:"deadline-exceeded",NOT_FOUND:"not-found",ALREADY_EXISTS:"already-exists",PERMISSION_DENIED:"permission-denied",UNAUTHENTICATED:"unauthenticated",RESOURCE_EXHAUSTED:"resource-exhausted",FAILED_PRECONDITION:"failed-precondition",ABORTED:"aborted",OUT_OF_RANGE:"out-of-range",UNIMPLEMENTED:"unimplemented",INTERNAL:"internal",UNAVAILABLE:"unavailable",DATA_LOSS:"data-loss"};class Ze extends yt{constructor(e,t,n,s,i){super(`${Nu}/${e}`,t||"",s!=null?{url:s}:void 0),this.details=n,this.cause=i,Object.setPrototypeOf(this,Ze.prototype)}}function ub(r){if(r>=200&&r<300)return"ok";switch(r){case 0:return"internal";case 400:return"invalid-argument";case 401:return"unauthenticated";case 403:return"permission-denied";case 404:return"not-found";case 409:return"aborted";case 429:return"resource-exhausted";case 499:return"cancelled";case 500:return"internal";case 501:return"unimplemented";case 503:return"unavailable";case 504:return"deadline-exceeded"}return"unknown"}function Zo(r,e,t,n){let s=ub(r),i=s,o;try{const B=e&&e.error;if(B){const c=B.status;if(typeof c=="string"){if(!Yf[c])return new Ze("internal",`Unknown backend error status: ${c} [${r}]`,void 0,t,n);s=Yf[c],i=`Backend error status: ${c}`}const u=B.message;typeof u=="string"&&(i=u),o=B.details,o!==void 0&&(o=Xr(o))}}catch{}return s==="ok"?null:new Ze(s,`${i} [${r}]`,o,t,n)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */class lb{constructor(e,t,n,s){this.app=e,this.auth=null,this.messaging=null,this.appCheck=null,this.serverAppAppCheckToken=null,vt(e)&&e.settings.appCheckToken&&(this.serverAppAppCheckToken=e.settings.appCheckToken),this.auth=t.getImmediate({optional:!0}),this.messaging=n.getImmediate({optional:!0}),this.auth||t.get().then(i=>this.auth=i,()=>{}),this.messaging||n.get().then(i=>this.messaging=i,()=>{}),this.appCheck||s?.get().then(i=>this.appCheck=i,()=>{})}async getAuthToken(){if(this.auth)try{return(await this.auth.getToken())?.accessToken}catch{return}}async getMessagingToken(){if(!(!this.messaging||!("Notification"in self)||Notification.permission!=="granted"))try{return await this.messaging.getToken()}catch{return}}async getAppCheckToken(e){if(this.serverAppAppCheckToken)return this.serverAppAppCheckToken;if(this.appCheck){const t=e?await this.appCheck.getLimitedUseToken():await this.appCheck.getToken();return t.error?null:t.token}return null}async getContext(e){const t=await this.getAuthToken(),n=await this.getMessagingToken(),s=await this.getAppCheckToken(e);return{authToken:t,messagingToken:n,appCheckToken:s}}}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const uc="us-central1",hb=/^data: (.*?)(?:\n|$)/;function fb(r){let e=null;return{promise:new Promise((t,n)=>{e=setTimeout(()=>{n(new Ze("deadline-exceeded","deadline-exceeded"))},r)}),cancel:()=>{e&&clearTimeout(e)}}}class db{constructor(e,t,n,s,i=uc,o=(...B)=>fetch(...B)){this.app=e,this.fetchImpl=o,this.emulatorOrigin=null,this.contextProvider=new lb(e,t,n,s),this.cancelAllRequests=new Promise(B=>{this.deleteService=()=>Promise.resolve(B())});try{const B=new URL(i);this.customDomain=B.origin+(B.pathname==="/"?"":B.pathname),this.region=uc}catch{this.customDomain=null,this.region=i}}_delete(){return this.deleteService()}_url(e){const t=this.app.options.projectId;return this.emulatorOrigin!==null?`${this.emulatorOrigin}/${t}/${this.region}/${e}`:this.customDomain!==null?`${this.customDomain}/${e}`:`https://${this.region}-${t}.cloudfunctions.net/${e}`}}function Cb(r,e,t){const n=Er(e);r.emulatorOrigin=`http${n?"s":""}://${e}:${t}`,n&&Cc(r.emulatorOrigin+"/backends")}function pb(r,e,t){const n=s=>mb(r,e,s,{});return n.stream=(s,i)=>_b(r,e,s,i),n}function vg(r){return r.emulatorOrigin&&Er(r.emulatorOrigin)?"include":void 0}function lc(r,e){return r!=null&&typeof r=="object"&&"name"in r&&r.name==="AbortError"||!!e?.aborted}async function gb(r,e,t,n,s,i){t["Content-Type"]="application/json";let o;try{o=await n(r,{method:"POST",body:JSON.stringify(e),headers:t,signal:i,credentials:vg(s)})}catch(u){if(lc(u,i))throw new Ze("cancelled","Request was cancelled.",void 0,r,u);return{status:0,json:null,error:u}}let B=null,c;try{B=await o.json()}catch(u){if(lc(u,i))throw new Ze("cancelled","Request was cancelled.",void 0,r,u);c=u}return{status:o.status,json:B,error:c}}async function bg(r,e){const t={},n=await r.contextProvider.getContext(e.limitedUseAppCheckTokens);return n.authToken&&(t.Authorization="Bearer "+n.authToken),n.messagingToken&&(t["Firebase-Instance-ID-Token"]=n.messagingToken),n.appCheckToken!==null&&(t["X-Firebase-AppCheck"]=n.appCheckToken),t}function mb(r,e,t,n){const s=r._url(e);return Eb(r,s,t,n)}async function Eb(r,e,t,n){t=Xo(t);const s={data:t},i=await bg(r,n),o=n.timeout||7e4,B=fb(o);let c;try{c=await Promise.race([gb(e,s,i,r.fetchImpl,r,n.signal),B.promise,r.cancelAllRequests])}finally{B.cancel()}if(!c)throw new Ze("cancelled","Firebase Functions instance was deleted.");const u=Zo(c.status,c.json,e,c.error);if(u)throw u;if(!c.json)throw new Ze("internal","Response is not valid JSON object.",void 0,e,c.error);let h=c.json.data;if(typeof h>"u"&&(h=c.json.result),typeof h>"u")throw new Ze("internal","Response is missing data field.",void 0,e);return{data:Xr(h)}}function _b(r,e,t,n){const s=r._url(e);return Db(r,s,t,n||{})}async function Db(r,e,t,n){t=Xo(t);const s={data:t},i=await bg(r,n);i["Content-Type"]="application/json",i.Accept="text/event-stream";let o;try{o=await r.fetchImpl(e,{method:"POST",body:JSON.stringify(s),headers:i,signal:n?.signal,credentials:vg(r)})}catch(D){if(lc(D,n?.signal)){const N=new Ze("cancelled","Request was cancelled.",void 0,e,D);return{data:Promise.reject(N),stream:{[Symbol.asyncIterator](){return{next(){return Promise.reject(N)}}}}}}const p=Zo(0,null,e,D);return{data:Promise.reject(p),stream:{[Symbol.asyncIterator](){return{next(){return Promise.reject(p)}}}}}}let B,c;const u=()=>{const D=new Ze("cancelled","Request was cancelled.",void 0,e,n?.signal?.reason);c(D)},h=new Promise((D,p)=>{B=N=>{n?.signal?.removeEventListener("abort",u),D(N)},c=N=>{n?.signal?.removeEventListener("abort",u),p(N)}});n?.signal?.addEventListener("abort",u,{once:!0});const d=o.body.getReader(),g=yb(d,B,c,n?.signal,e);return{stream:{[Symbol.asyncIterator](){const D=g.getReader();return{async next(){const{value:p,done:N}=await D.read();return{value:p,done:N}},async return(){return await D.cancel(),{done:!0,value:void 0}}}}},data:h}}function yb(r,e,t,n,s){const i=(B,c)=>{const u=B.match(hb);if(!u)return;const h=u[1];try{const d=JSON.parse(h);if("result"in d){e(Xr(d.result));return}if("message"in d){c.enqueue(Xr(d.message));return}if("error"in d){const g=Zo(0,d,s);c.error(g),t(g);return}}catch(d){if(d instanceof Ze){c.error(d),t(d);return}}},o=new TextDecoder;return new ReadableStream({start(B){let c="";return u();async function u(){if(n?.aborted){const h=new Ze("cancelled","Request was cancelled",void 0,s,n.reason);return B.error(h),t(h),Promise.resolve()}try{const{value:h,done:d}=await r.read();if(d){c.trim()&&i(c.trim(),B),B.close();return}if(n?.aborted){const D=new Ze("cancelled","Request was cancelled",void 0,s,n.reason);B.error(D),t(D),await r.cancel();return}c+=o.decode(h,{stream:!0});const g=c.split(`
`);c=g.pop()||"";for(const D of g)D.trim()&&i(D.trim(),B);return u()}catch(h){const d=h instanceof Ze?h:Zo(0,null,s,h);B.error(d),t(d)}}},cancel(){return r.cancel()}})}const Xf="@firebase/functions",Zf="0.15.0";/**
 * @license
 * Copyright 2019 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */const wb="auth-internal",Ib="app-check-internal",Tb="messaging-internal";function Ab(r){const e=(t,{instanceIdentifier:n})=>{const s=t.getProvider("app").getImmediate(),i=t.getProvider(wb),o=t.getProvider(Tb),B=t.getProvider(Ib);return new db(s,i,o,B,n)};Lt(new Pt(Nu,e,"PUBLIC").setMultipleInstances(!0)),ht(Xf,Zf,r),ht(Xf,Zf,"esm2020")}/**
 * @license
 * Copyright 2020 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */function vb(r=mi(),e=uc){const n=Jn(Ne(r),Nu).getImmediate({identifier:e}),s=od("functions");return s&&bb(n,...s),n}function bb(r,e,t){Cb(Ne(r),e,t)}function Rb(r,e,t){return pb(Ne(r),e)}/**
 * @license
 * Copyright 2017 Google LLC
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *   http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */Ab();const Rg="America/New_York";function zb(r=new Date){const e=new Intl.DateTimeFormat("en-US",{timeZone:Rg,year:"numeric",month:"2-digit",day:"2-digit"}).formatToParts(r),t=e.find(i=>i.type==="year")?.value??"2026",n=e.find(i=>i.type==="month")?.value??"01",s=e.find(i=>i.type==="day")?.value??"01";return`${t}-${n}-${s}`}function $b(r,e="2026-12-01"){const[t,n,s]=r.split("-").map(Number),[i,o,B]=e.split("-").map(Number),c=Date.UTC(t,n-1,s),u=Date.UTC(i,o-1,B);return Math.max(1,Math.floor((c-u)/864e5)+1)}function Wb(r){const[e,t,n]=r.split("-").map(Number),s=new Date(Date.UTC(e,t-1,n-1)),i=s.getUTCFullYear(),o=String(s.getUTCMonth()+1).padStart(2,"0"),B=String(s.getUTCDate()).padStart(2,"0");return`${i}-${o}-${B}`}function Qb(r=new Date){const e=new Intl.DateTimeFormat("en-US",{timeZone:Rg,hour12:!1,hour:"2-digit",minute:"2-digit",second:"2-digit"}).formatToParts(r),t=Number(e.find(B=>B.type==="hour")?.value??"0")%24,n=Number(e.find(B=>B.type==="minute")?.value??"0"),s=Number(e.find(B=>B.type==="second")?.value??"0"),i=t*3600+n*60+s;return Math.max(1,86400-i)*1e3}function Yb(r){const e=Math.max(0,Math.floor(r/1e3)),t=Math.floor(e/3600),n=Math.floor(e%3600/60),s=e%60;return`${String(t).padStart(2,"0")}:${String(n).padStart(2,"0")}:${String(s).padStart(2,"0")}`}function ed(r){const e=Math.max(0,Math.floor(r)),t=Math.floor(e/60),n=e%60;return`${t}:${String(n).padStart(2,"0")}`}const Xb=["robohash","monsterid","wavatar","retro"],Sb="robohash",Zb={robohash:"Robot",monsterid:"Monster",wavatar:"Wavatar",retro:"Retro"},IB=["Amber","Brisk","Calm","Clever","Cobalt","Crisp","Daring","Deft","Eager","Frost","Gilded","Grand","Keen","Lively","Lucky","Maple","Misty","Nimble","Noble","North","Quiet","Rapid","Ruby","Sharp","Silver","Sleek","Solar","Steady","Stout","Sunny","Swift","Velvet","Vivid","Warm","Wild","Witty"],TB=["Badger","Beacon","Cedar","Comet","Condor","Coyote","Crane","Drift","Falcon","Finch","Fjord","Fox","Glacier","Harbor","Hawk","Heron","Kestrel","Lantern","Lynx","Marten","Moose","Osprey","Otter","Owl","Puffin","Quartz","Raven","Ridge","Robin","Salmon","Signal","Spruce","Summit","Timber","Tundra","Wren"],Pb=["arsehole","asshole","bastard","bitch","blowjob","bollocks","bullshit","chink","dildo","faggot","fuck","handjob","hitler","nigga","nigger","orgasm","penis","pussy","rapist","retard","scrotum","shit","vagina","whore"],Nb=new Set(["anal","anus","boner","clit","cock","coon","cunt","dick","dyke","fag","jizz","kike","nazi","piss","porn","prick","rape","slut","spic","tits","twat","wank"]);async function Ob(r){const e=new TextEncoder().encode(r.trim()),t=await globalThis.crypto.subtle.digest("SHA-256",e);return Array.from(new Uint8Array(t),n=>n.toString(16).padStart(2,"0")).join("")}async function AB(r,e=Sb){return`https://gravatar.com/avatar/${await Ob(r)}?d=${e}&s=200`}function eR(r){return r.includes("monsterid")?"monsterid":r.includes("wavatar")?"wavatar":r.includes("retro")?"retro":"robohash"}function vB(r=Math.random){const e=IB[Math.floor(r()*IB.length)%IB.length],t=TB[Math.floor(r()*TB.length)%TB.length],n=Math.floor(r()*90)+10;return`${e}${t}${n}`}function Fb(r){const e=r.trim().replace(/\s+/g," ");if(e.length<3)return{ok:!1,error:"Handle must be at least 3 characters."};if(e.length>25)return{ok:!1,error:"Handle must be 25 characters or fewer."};if(!/^[a-zA-Z0-9 _.-]+$/.test(e))return{ok:!1,error:"Use letters, numbers, spaces, hyphens, periods, or underscores."};const t=e.toLowerCase().replace(/[^a-z0-9]/g,""),n=e.replace(/([a-z])([A-Z])/g,"$1 $2").toLowerCase().split(/[^a-z]+/).filter(Boolean);return Pb.some(s=>t.includes(s))||n.some(s=>Nb.has(s))?{ok:!1,error:"Please pick a different display name."}:{ok:!0,value:e}}function Lb(r){return{uid:r.uid,email:r.email,name:r.generatedName,nameIsGenerated:!0,photoUrl:r.photoUrl,photoIsGenerated:!0,svgString:"{}"}}function xb(r){const e={};return r.nextName!==r.currentName&&(e.name=r.nextName,e.nameIsGenerated=!1),r.nextPhotoUrl!==r.currentPhotoUrl&&(e.photoUrl=r.nextPhotoUrl,e.photoIsGenerated=!1),e}function tR(r){return r.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}const kb={apiKey:"AIzaSyCMECCylwiyBCnbsYvr7NPQwtFOTaxup20",appId:"1:209262180728:web:50f05d0b854a31e072708d",messagingSenderId:"209262180728",projectId:"yass-solitaire-prod",authDomain:"yass-solitaire-prod.firebaseapp.com",storageBucket:"yass-solitaire-prod.firebasestorage.app",measurementId:"G-DSVKHVZMT8"},Vb={apiKey:"AIzaSyBKgeBTgqqAnW8g7lDu0hn0z0a9Cia6clo",appId:"1:738312330924:web:1452740104da3a72c0c909",messagingSenderId:"738312330924",projectId:"spidersolitare-a75be",authDomain:"spidersolitare-a75be.firebaseapp.com",storageBucket:"spidersolitare-a75be.appspot.com",measurementId:"G-5VEP9FN03Y"};function Ou(){if(typeof window>"u")return"prod";const e=new URLSearchParams(window.location.search).get("fb");if(e==="prod"||e==="nonprod")return e;const t=window.location.hostname;return t==="yetanother.games"||t==="www.yetanother.games"||t==="www.threetenlabs.com"||t==="threetenlabs.com"?"prod":"nonprod"}function Sg(){const e=Ou()==="prod"?kb:Vb;return ME().length>0?mi():fd(e)}function fn(){const r=Ou(),e=Sg();return{env:r,app:e,auth:Iw(e),db:nb(e),functions:vb(e,"us-central1")}}function Mb(r){const e=r.providerData.map(t=>t.providerId);return e.includes("apple.com")?"apple":e.includes("google.com")?"google":"other"}function Gb(r){if(r.email)return r.email;for(const e of r.providerData)if(e.email)return e.email;return""}async function Fu(r){const{db:e}=fn(),t=ga(e,"users",r.uid),n=Mb(r),s=Gb(r);try{const i=await Yo(t);if(i.exists()){const u=i.data(),h={};let d=typeof u.name=="string"?u.name.trim():"",g=!!u.nameIsGenerated;d||(d=vB(),g=!0,h.name=d,h.nameIsGenerated=!0);let D=typeof u.photoUrl=="string"?u.photoUrl.trim():"",p=!!u.photoIsGenerated;D||(D=await AB(r.uid),p=!0,h.photoUrl=D,h.photoIsGenerated=!0);const N=typeof u.email=="string"?u.email:"",L=N||s;return!N&&s&&(h.email=s),Object.keys(h).length>0&&await cc(t,h,{merge:!0}),{uid:r.uid,email:L,name:d,photoUrl:D,nameIsGenerated:g,photoIsGenerated:p,provider:n}}const o=vB(),B=await AB(r.uid),c=Lb({uid:r.uid,email:s,generatedName:o,photoUrl:B});return await cc(t,c,{merge:!0}),{uid:r.uid,email:c.email,name:c.name,photoUrl:c.photoUrl,nameIsGenerated:!0,photoIsGenerated:!0,provider:n}}catch{const i=await AB(r.uid).catch(()=>"");return{uid:r.uid,email:s,name:vB(),photoUrl:i,nameIsGenerated:!0,photoIsGenerated:!0,provider:n}}}async function nR(r,e){const t=Fb(e.name);if(!t.ok)throw new Error(t.error);const n=xb({currentName:r.name,currentPhotoUrl:r.photoUrl,nextName:t.value,nextPhotoUrl:e.photoUrl});if(Object.keys(n).length>0){const{db:s}=fn();await cc(ga(s,"users",r.uid),n,{merge:!0})}return{...r,name:t.value,photoUrl:e.photoUrl,nameIsGenerated:"name"in n?!1:r.nameIsGenerated,photoIsGenerated:"photoUrl"in n?!1:r.photoIsGenerated}}function rR(r){const{auth:e}=fn();return By(e,async t=>{if(!t||t.isAnonymous){r(null,!0);return}const n=await Fu(t);r(n,!0)})}async function sR(){const{auth:r}=fn(),e=new xs("apple.com");e.addScope("email"),e.addScope("name");const t=await mC(r,e);return Fu(t.user)}async function iR(){const{auth:r}=fn(),e=new Xt,t=await mC(r,e);return Fu(t.user)}async function oR(){const{auth:r}=fn();await cy(r)}async function aR(r,e,t){const{db:n}=fn();try{const s=await Yo(ga(n,"users",r,"puzzleDaily",`${e}_${t}`));if(!s.exists())return{};const i=s.data(),o={};for(const B of["easy","medium","hard"]){const c=i[B];c&&typeof c.score=="number"&&typeof c.moves=="number"&&(o[B]={dateKey:t,tier:B,moves:c.moves,optimal:c.optimal??c.moves,elapsedSec:c.elapsedSec??0,resets:c.resets??0,score:c.score,completedAt:c.completedAt??""})}return o}catch{return{}}}async function BR(r){const{db:e}=fn();try{const t=`${r.gameId}_${r.dateKey}_${r.tier}`,n=ga(e,"puzzleLeaderboards",t),s=r.forceServer?await ob(n).catch(()=>Yo(n)):await Yo(n);if(!s.exists())return{entries:[],live:!0,stats:null};const i=s.data(),B=(Array.isArray(i.top)?i.top:[]).map((h,d)=>{const g=h.moves-h.optimal,D=r.gameId==="yapp",p=D?`${ed(h.elapsedSec)}${h.moves===0?" · Flawless":` · ${h.moves} ${h.moves===1?"trim":"trims"}`}`:`${h.moves} moves · ${ed(h.elapsedSec)}${g===0?" · Optimal":""}`;return{rank:d+1,displayName:h.displayName||"Player",avatar:h.avatar||"",score:h.score,detail:p,isCurrentUser:!!(r.currentUid&&h.uid===r.currentUid),isCreator:!!h.isCreator,perfect:D?h.moves===0:g===0}}),c=i.stats;let u=null;if(c&&typeof c.totalSolves=="number"&&c.totalSolves>0){const h=c.totalSolves;u={totalSolves:h,perfectSolves:typeof c.perfectSolves=="number"?c.perfectSolves:0,avgMoves:typeof c.sumMoves=="number"?c.sumMoves/h:0,avgElapsedSec:typeof c.sumElapsedSec=="number"?c.sumElapsedSec/h:0,avgScore:typeof c.sumScore=="number"?c.sumScore/h:0}}return{entries:B,live:!0,stats:u}}catch(t){const n=t instanceof Error?t.message:String(t);return{entries:[],live:!1,stats:null,errorHint:n}}}async function cR(r){const{functions:e}=fn();try{return(await Rb(e,"submitPuzzleScore")(r)).data}catch(t){return{ok:!1,error:t instanceof Error?t.message:"Unable to submit score"}}}function Ub(r){const e={};for(const[t,n]of Object.entries(r)){if(n==null)continue;const s=t.slice(0,40);typeof n=="boolean"?e[s]=n?"true":"false":typeof n=="number"?Number.isFinite(n)&&(e[s]=n):typeof n=="string"&&(e[s]=n.slice(0,100))}return e}function Pg(){return typeof window>"u"?!1:!!window.navigator.standalone||!!window.matchMedia?.("(display-mode: standalone)").matches}function Lu(){return typeof window>"u"?!1:new URLSearchParams(window.location.search).get("analytics_debug")==="1"}function Hb(){return typeof window>"u"?!1:Lu()?!0:Ou()==="prod"}let co=null,td=!1;async function Ng(){return typeof window>"u"||!Hb()?null:co||(co=(async()=>{try{if(!await pD())return null;const e=Sg(),t=dD(e);return mD(t,!0),td||(td=!0,Dc(t,{surface:"web",site:window.location.hostname||"yetanother.games",is_pwa:Pg()?"true":"false"})),t}catch{return null}})(),co)}function uR(r,e){typeof window>"u"||(Lu()&&console.info("[analytics] identify",{uid:r?`${r.slice(0,6)}...`:null,...e}),Ng().then(t=>{if(t)try{gD(t,r),e?.provider&&Dc(t,{auth_provider:e.provider})}catch{}}))}function lR(r,e={}){if(typeof window>"u")return;const t=Ub({surface:"web",site:window.location.hostname||"yetanother.games",is_pwa:Pg(),...e});Lu()&&console.info(`[analytics] ${r}`,t),Ng().then(n=>{if(n)try{Ud(n,r,t)}catch{}})}export{Xb as G,$b as a,Yb as b,Qb as c,sR as d,iR as e,ed as f,zb as g,oR as h,vB as i,cR as j,BR as k,uR as l,aR as m,tR as n,Zb as o,AB as p,eR as q,Ou as r,rR as s,lR as t,nR as u,Fb as v,Wb as w};
