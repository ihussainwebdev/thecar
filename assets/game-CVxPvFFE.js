(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n).catch(()=>{})}})();var e,t,n,r,i,a,o,s,c,l=`attached`,u=1e3,d=1001,f=1002,p=1003,m=1004,h=1005,g=1006,_=1007,v=1008,y=1009,b=1010,x=1011,S=1012,C=1013,w=1014,T=1015,E=1016,D=1017,O=1018,k=1020,A=35902,j=35899,M=1021,N=1022,P=1023,F=1026,ee=1027,I=1028,te=1029,ne=1030,re=1031,ie=1033,L=33776,ae=33777,oe=33778,se=33779,ce=35840,le=35841,ue=35842,de=35843,fe=36196,pe=37492,me=37496,he=37488,ge=37489,_e=37490,ve=37491,ye=37808,be=37809,xe=37810,Se=37811,Ce=37812,we=37813,Te=37814,Ee=37815,et=37816,tt=37817,nt=37818,rt=37819,it=37820,at=37821,ot=36492,R=36494,st=36495,ct=36283,lt=36284,z=36285,ut=36286,B=2300,dt=2301,ft=2302,pt=2303,mt=2400,ht=2401,gt=2402,_t=2500,vt=3200,yt=`srgb`,bt=`srgb-linear`,xt=`linear`,St=`srgb`,Ct=7680,wt=35044,Tt=2e3;function Et(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var en={};function tn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function nn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function V(...e){e=nn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function H(...e){e=nn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function rn(...e){let t=e.join(` `);t in en||(en[t]=!0,V(...e))}var an={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3},on=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},sn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),cn=1234567,ln=Math.PI/180,un=180/Math.PI;function dn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(sn[e&255]+sn[e>>8&255]+sn[e>>16&255]+sn[e>>24&255]+`-`+sn[t&255]+sn[t>>8&255]+`-`+sn[t>>16&15|64]+sn[t>>24&255]+`-`+sn[n&63|128]+sn[n>>8&255]+`-`+sn[n>>16&255]+sn[n>>24&255]+sn[r&255]+sn[r>>8&255]+sn[r>>16&255]+sn[r>>24&255]).toLowerCase()}function fn(e,t,n){return Math.max(t,Math.min(n,e))}function pn(e,t){return(e%t+t)%t}function mn(e,t,n){return(1-n)*e+n*t}function hn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return e/0xffffffff;case Uint16Array:return e/65535;case Uint8Array:case Uint8ClampedArray:return e/255;case Int32Array:return Math.max(e/0x7fffffff,-1);case Int16Array:return Math.max(e/32767,-1);case Int8Array:return Math.max(e/127,-1);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}function gn(e,t){switch(t.constructor){case Float32Array:return e;case Uint32Array:return Math.round(e*0xffffffff);case Uint16Array:return Math.round(e*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(e*255);case Int32Array:return Math.round(e*0x7fffffff);case Int16Array:return Math.round(e*32767);case Int8Array:return Math.round(e*127);default:throw Error(`THREE.MathUtils: Invalid component type.`)}}var _n={DEG2RAD:ln,RAD2DEG:un,generateUUID:dn,clamp:fn,euclideanModulo:pn,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:mn,damp:function(e,t,n,r){return mn(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(pn(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(cn=e);let t=cn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ln},radToDeg:function(e){return e*un},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:function(e){return 2**Math.floor(Math.log(e)/Math.LN2)},setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:V(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:gn,denormalize:hn};o=Symbol.iterator;var U=class{constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=fn(this.x,e.x,t.x),this.y=fn(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=fn(this.x,e,t),this.y=fn(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[o](){yield this.x,yield this.y}};e=U,e.prototype.isVector2=!0;var vn=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:V(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(fn(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}};s=Symbol.iterator;var W=class{constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bn.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bn.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=fn(this.x,e.x,t.x),this.y=fn(this.y,e.y,t.y),this.z=fn(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=fn(this.x,e,t),this.y=fn(this.y,e,t),this.z=fn(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return yn.copy(this).projectOnVector(e),this.sub(yn)}reflect(e){return this.sub(yn.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(fn(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[s](){yield this.x,yield this.y,yield this.z}};t=W,t.prototype.isVector3=!0;var yn=new W,bn=new vn,xn=class{constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return rn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Sn.makeScale(e,t)),this}rotate(e){return rn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Sn.makeRotation(-e)),this}translate(e,t){return rn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Sn.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}};n=xn,n.prototype.isMatrix3=!0;var Sn=new xn,Cn=new xn().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wn=new xn().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),Tn=function(){let e={enabled:!0,workingColorSpace:bt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=En(e.r),e.g=En(e.g),e.b=En(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=er(e.r),e.g=er(e.g),e.b=er(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?xt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[t].toXYZ).multiply(this.spaces[n].fromXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(t,n){return rn(`ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace().`),e.workingToColorSpace(t,n)},toWorkingColorSpace:function(t,n){return rn(`ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking().`),e.colorSpaceToWorking(t,n)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[bt]:{primaries:t,whitePoint:r,transfer:xt,toXYZ:Cn,fromXYZ:wn,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:t,whitePoint:r,transfer:St,toXYZ:Cn,fromXYZ:wn,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),e}();function En(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function er(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var tr,nr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{tr===void 0&&(tr=Et(`canvas`)),tr.width=e.width,tr.height=e.height;let t=tr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=tr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Et(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=En(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(En(t[e]/255)*255):t[e]=En(t[e]);return{data:t,width:e.width,height:e.height}}return V(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},rr=0,ir=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:rr++}),this.uuid=dn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width,t.height,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ar(r[t].image)):e.push(ar(r[t]))}else e=ar(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ar(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?nr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(V(`Texture: Unable to serialize Texture.`),{})}var or=0,sr=new W,cr=class e extends on{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=d,i=d,a=g,o=v,s=P,c=y,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:or++}),this.uuid=dn(),this.name=``,this.source=new ir(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new xn,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(sr).x}get height(){return this.source.getSize(sr).y}get depth(){return this.source.getSize(sr).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){V(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case u:e.x-=Math.floor(e.x);break;case d:e.x=e.x<0?0:1;break;case f:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case u:e.y-=Math.floor(e.y);break;case d:e.y=e.y<0?0:1;break;case f:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};cr.DEFAULT_IMAGE=null,cr.DEFAULT_MAPPING=300,cr.DEFAULT_ANISOTROPY=1,c=Symbol.iterator;var lr=class{constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=fn(this.x,e.x,t.x),this.y=fn(this.y,e.y,t.y),this.z=fn(this.z,e.z,t.z),this.w=fn(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=fn(this.x,e,t),this.y=fn(this.y,e,t),this.z=fn(this.z,e,t),this.w=fn(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(fn(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[c](){yield this.x,yield this.y,yield this.z,yield this.w}};r=lr,r.prototype.isVector4=!0;var ur=class extends on{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:g,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new lr(0,0,e,t),this.scissorTest=!1,this.viewport=new lr(0,0,e,t),this.textures=[];let r=new cr({width:e,height:t,depth:n.depth}),i=n.count;for(let e=0;e<i;e++)this.textures[e]=r.clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:g,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new ir(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},dr=class extends ur{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},fr=class extends cr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=p,this.minFilter=p,this.wrapR=d,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},pr=class extends cr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=p,this.minFilter=p,this.wrapR=d,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},G=class e{constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/mr.setFromMatrixColumn(e,0).length(),i=1/mr.setFromMatrixColumn(e,1).length(),a=1/mr.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gr,e,_r)}lookAt(e,t,n){let r=this.elements;return br.subVectors(e,t),br.lengthSq()===0&&(br.z=1),br.normalize(),vr.crossVectors(n,br),vr.lengthSq()===0&&(Math.abs(n.z)===1?br.x+=1e-4:br.z+=1e-4,br.normalize(),vr.crossVectors(n,br)),vr.normalize(),yr.crossVectors(br,vr),r[0]=vr.x,r[4]=yr.x,r[8]=br.x,r[1]=vr.y,r[5]=yr.y,r[9]=br.y,r[2]=vr.z,r[6]=yr.z,r[10]=br.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],ee=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*ee,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*ee,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*ee,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*ee,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=mr.set(r[0],r[1],r[2]).length(),o=mr.set(r[4],r[5],r[6]).length(),s=mr.set(r[8],r[9],r[10]).length();i<0&&(a=-a),hr.copy(this);let c=1/a,l=1/o,u=1/s;return hr.elements[0]*=c,hr.elements[1]*=c,hr.elements[2]*=c,hr.elements[4]*=l,hr.elements[5]*=l,hr.elements[6]*=l,hr.elements[8]*=u,hr.elements[9]*=u,hr.elements[10]*=u,t.setFromRotationMatrix(hr),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Tt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Tt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}};i=G,i.prototype.isMatrix4=!0;var mr=new W,hr=new G,gr=new W(0,0,0),_r=new W(1,1,1),vr=new W,yr=new W,br=new W,xr=new G,Sr=new vn,Cr=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-fn(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(fn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-fn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(fn(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:V(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return xr.makeRotationFromQuaternion(e),this.setFromRotationMatrix(xr,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Sr.setFromEuler(this),this.setFromQuaternion(Sr,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cr.DEFAULT_ORDER=`XYZ`;var wr=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},Tr=0,Er=new W,ei=new vn,ti=new G,ni=new W,ri=new W,ii=new W,ai=new vn,oi=new W(1,0,0),si=new W(0,1,0),ci=new W(0,0,1),li={type:`added`},ui={type:`removed`},di={type:`childadded`,child:null},fi={type:`childremoved`,child:null},pi=class e extends on{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Tr++}),this.uuid=dn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new Cr,r=new vn,i=new W(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new G},normalMatrix:{value:new xn}}),this.matrix=new G,this.matrixWorld=new G,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ei.setFromAxisAngle(e,t),this.quaternion.multiply(ei),this}rotateOnWorldAxis(e,t){return ei.setFromAxisAngle(e,t),this.quaternion.premultiply(ei),this}rotateX(e){return this.rotateOnAxis(oi,e)}rotateY(e){return this.rotateOnAxis(si,e)}rotateZ(e){return this.rotateOnAxis(ci,e)}translateOnAxis(e,t){return Er.copy(e).applyQuaternion(this.quaternion),this.position.add(Er.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(oi,e)}translateY(e){return this.translateOnAxis(si,e)}translateZ(e){return this.translateOnAxis(ci,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(ti.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?ni.copy(e):ni.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ri.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ti.lookAt(ri,ni,this.up):ti.lookAt(ni,ri,this.up),this.quaternion.setFromRotationMatrix(ti),r&&(ti.extractRotation(r.matrixWorld),ei.setFromRotationMatrix(ti),this.quaternion.premultiply(ei.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?H(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(li),di.child=e,this.dispatchEvent(di),di.child=null):H(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(ui),fi.child=e,this.dispatchEvent(fi),fi.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(li),di.child=e,this.dispatchEvent(di),di.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ri,e,ii),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ri,ai,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};pi.DEFAULT_UP=new W(0,1,0),pi.DEFAULT_MATRIX_AUTO_UPDATE=!0,pi.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var mi=class extends pi{constructor(){super(),this.isGroup=!0,this.type=`Group`}},hi={type:`move`},gi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new mi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new mi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new mi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.rotation,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.rotation,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(hi)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new mi;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},_i={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},vi={h:0,s:0,l:0},yi={h:0,s:0,l:0};function bi(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var K=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Tn.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=Tn.workingColorSpace){return this.r=e,this.g=t,this.b=n,Tn.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=Tn.workingColorSpace){if(e=pn(e,1),t=fn(t,0,1),n=fn(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=bi(i,r,e+1/3),this.g=bi(i,r,e),this.b=bi(i,r,e-1/3)}return Tn.colorSpaceToWorking(this,r),this}setStyle(e,t=yt){function n(t){t!==void 0&&parseFloat(t)<1&&V(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseInt(i[1],10))/100,Math.min(100,parseInt(i[2],10))/100,Math.min(100,parseInt(i[3],10))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:V(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);V(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=_i[e.toLowerCase()];return n===void 0?V(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=En(e.r),this.g=En(e.g),this.b=En(e.b),this}copyLinearToSRGB(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return Tn.workingToColorSpace(xi.copy(this),e),Math.round(fn(xi.r*255,0,255))*65536+Math.round(fn(xi.g*255,0,255))*256+Math.round(fn(xi.b*255,0,255))}getHexString(e=yt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Tn.workingColorSpace){Tn.workingToColorSpace(xi.copy(this),t);let n=xi.r,r=xi.g,i=xi.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=Tn.workingColorSpace){return Tn.workingToColorSpace(xi.copy(this),t),e.r=xi.r,e.g=xi.g,e.b=xi.b,e}getStyle(e=yt){Tn.workingToColorSpace(xi.copy(this),e);let t=xi.r,n=xi.g,r=xi.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(vi),this.setHSL(vi.h+e,vi.s+t,vi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(vi),e.getHSL(yi);let n=mn(vi.h,yi.h,t),r=mn(vi.s,yi.s,t),i=mn(vi.l,yi.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},xi=new K;K.NAMES=_i;var Si=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new K(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},Ci=class extends pi{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cr,this.environmentIntensity=1,this.environmentRotation=new Cr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},wi=new W,Ti=new W,Ei=new W,ea=new W,ta=new W,na=new W,ra=new W,ia=new W,aa=new W,oa=new W,sa=new lr,ca=new lr,la=new lr,ua=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wi.subVectors(e,t),r.cross(wi);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){wi.subVectors(r,t),Ti.subVectors(n,t),Ei.subVectors(e,t);let a=wi.dot(wi),o=wi.dot(Ti),s=wi.dot(Ei),c=Ti.dot(Ti),l=Ti.dot(Ei),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ea)!==null&&ea.x>=0&&ea.y>=0&&ea.x+ea.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ea)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ea.x),s.addScaledVector(a,ea.y),s.addScaledVector(o,ea.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return sa.setScalar(0),ca.setScalar(0),la.setScalar(0),sa.fromBufferAttribute(e,t),ca.fromBufferAttribute(e,n),la.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(sa,i.x),a.addScaledVector(ca,i.y),a.addScaledVector(la,i.z),a}static isFrontFacing(e,t,n,r){return wi.subVectors(n,t),Ti.subVectors(e,t),wi.cross(Ti).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),Ti.subVectors(this.a,this.b),wi.cross(Ti).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ta.subVectors(r,n),na.subVectors(i,n),ia.subVectors(e,n);let s=ta.dot(ia),c=na.dot(ia);if(s<=0&&c<=0)return t.copy(n);aa.subVectors(e,r);let l=ta.dot(aa),u=na.dot(aa);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0)return a=s/(s-l),t.copy(n).addScaledVector(ta,a);oa.subVectors(e,i);let f=ta.dot(oa),p=na.dot(oa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(na,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return ra.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(ra,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ta,a).addScaledVector(na,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},da=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(pa.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(pa.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=pa.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,pa):pa.fromBufferAttribute(r,t),pa.applyMatrix4(e.matrixWorld),this.expandByPoint(pa);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),ma.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),ma.copy(e.boundingBox)),ma.applyMatrix4(e.matrixWorld),this.union(ma)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,pa),pa.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xa),Sa.subVectors(this.max,xa),ha.subVectors(e.a,xa),ga.subVectors(e.b,xa),_a.subVectors(e.c,xa),va.subVectors(ga,ha),ya.subVectors(_a,ga),ba.subVectors(ha,_a);let t=[0,-va.z,va.y,0,-ya.z,ya.y,0,-ba.z,ba.y,va.z,0,-va.x,ya.z,0,-ya.x,ba.z,0,-ba.x,-va.y,va.x,0,-ya.y,ya.x,0,-ba.y,ba.x,0];return!Ta(t,ha,ga,_a,Sa)||(t=[1,0,0,0,1,0,0,0,1],!Ta(t,ha,ga,_a,Sa))?!1:(Ca.crossVectors(va,ya),t=[Ca.x,Ca.y,Ca.z],Ta(t,ha,ga,_a,Sa))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,pa).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(pa).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(fa[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),fa[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),fa[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),fa[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),fa[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),fa[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),fa[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),fa[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(fa)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},fa=[new W,new W,new W,new W,new W,new W,new W,new W],pa=new W,ma=new da,ha=new W,ga=new W,_a=new W,va=new W,ya=new W,ba=new W,xa=new W,Sa=new W,Ca=new W,wa=new W;function Ta(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){wa.fromArray(e,a);let o=i.x*Math.abs(wa.x)+i.y*Math.abs(wa.y)+i.z*Math.abs(wa.z),s=t.dot(wa),c=n.dot(wa),l=r.dot(wa);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Ea=new W,eo=new U,to=0,no=class extends on{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:to++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=wt,this.updateRanges=[],this.gpuType=T,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)eo.fromBufferAttribute(this,t),eo.applyMatrix3(e),this.setXY(t,eo.x,eo.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix3(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyMatrix4(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.applyNormalMatrix(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Ea.fromBufferAttribute(this,t),Ea.transformDirection(e),this.setXYZ(t,Ea.x,Ea.y,Ea.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gn(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=hn(t,this.array)),t}setX(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=hn(t,this.array)),t}setY(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=hn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=hn(t,this.array)),t}setW(e,t){return this.normalized&&(t=gn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array),r=gn(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array),r=gn(r,this.array),i=gn(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}},ro=class extends no{constructor(e,t,n){super(new Uint16Array(e),t,n)}},io=class extends no{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ao=class extends no{constructor(e,t,n){super(new Float32Array(e),t,n)}},oo=new da,so=new W,co=new W,lo=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?oo.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;so.subVectors(e,this.center);let t=so.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(so,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(co.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(so.copy(e.center).add(co)),this.expandByPoint(so.copy(e.center).sub(co)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},uo=0,fo=new G,po=new pi,mo=new W,ho=new da,go=new da,_o=new W,vo=class e extends on{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:uo++}),this.uuid=dn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?io:ro)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new xn().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return fo.makeRotationFromQuaternion(e),this.applyMatrix4(fo),this}rotateX(e){return fo.makeRotationX(e),this.applyMatrix4(fo),this}rotateY(e){return fo.makeRotationY(e),this.applyMatrix4(fo),this}rotateZ(e){return fo.makeRotationZ(e),this.applyMatrix4(fo),this}translate(e,t,n){return fo.makeTranslation(e,t,n),this.applyMatrix4(fo),this}scale(e,t,n){return fo.makeScale(e,t,n),this.applyMatrix4(fo),this}lookAt(e){return po.lookAt(e),po.updateMatrix(),this.applyMatrix4(po.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(mo).negate(),this.translate(mo.x,mo.y,mo.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ao(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&V(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new da);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ho.setFromBufferAttribute(n),this.morphTargetsRelative?(_o.addVectors(this.boundingBox.min,ho.min),this.boundingBox.expandByPoint(_o),_o.addVectors(this.boundingBox.max,ho.max),this.boundingBox.expandByPoint(_o)):(this.boundingBox.expandByPoint(ho.min),this.boundingBox.expandByPoint(ho.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&H(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new lo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)H(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(ho.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];go.setFromBufferAttribute(n),this.morphTargetsRelative?(_o.addVectors(ho.min,go.min),ho.expandByPoint(_o),_o.addVectors(ho.max,go.max),ho.expandByPoint(_o)):(ho.expandByPoint(go.min),ho.expandByPoint(go.max))}ho.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)_o.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(_o));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)_o.fromBufferAttribute(a,t),o&&(mo.fromBufferAttribute(e,t),_o.add(mo)),r=Math.max(r,n.distanceToSquared(_o))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&H(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){H(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new no(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[];for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let c=new W,l=new W,u=new W,d=new U,f=new U,p=new U,m=new W,h=new W;function g(e,t,r){c.fromBufferAttribute(n,e),l.fromBufferAttribute(n,t),u.fromBufferAttribute(n,r),d.fromBufferAttribute(i,e),f.fromBufferAttribute(i,t),p.fromBufferAttribute(i,r),l.sub(c),u.sub(c),f.sub(d),p.sub(d);let a=1/(f.x*p.y-p.x*f.y);isFinite(a)&&(m.copy(l).multiplyScalar(p.y).addScaledVector(u,-f.y).multiplyScalar(a),h.copy(u).multiplyScalar(f.x).addScaledVector(l,-p.x).multiplyScalar(a),o[e].add(m),o[t].add(m),o[r].add(m),s[e].add(h),s[t].add(h),s[r].add(h))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)g(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let v=new W,y=new W,b=new W,x=new W;function S(e){b.fromBufferAttribute(r,e),x.copy(b);let t=o[e];v.copy(t),v.sub(b.multiplyScalar(b.dot(t))).normalize(),y.crossVectors(x,t);let n=y.dot(s[e])<0?-1:1;a.setXYZW(e,v.x,v.y,v.z,n)}for(let t=0,n=_.length;t<n;++t){let n=_[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)S(e.getX(t+0)),S(e.getX(t+1)),S(e.getX(t+2))}this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new no(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)_o.fromBufferAttribute(e,t),_o.normalize(),e.setXYZ(t,_o.x,_o.y,_o.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new no(a,r,i)}if(this.index===null)return V(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},yo=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=wt,this.updateRanges=[],this.version=0,this.uuid=dn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=dn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer)));let t={uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride};return t.usage=this.usage,t}},bo=new W,xo=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyMatrix4(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.applyNormalMatrix(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)bo.fromBufferAttribute(this,t),bo.transformDirection(e),this.setXYZ(t,bo.x,bo.y,bo.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=hn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gn(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=gn(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gn(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gn(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gn(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=hn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=hn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=hn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=hn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array),r=gn(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=gn(t,this.array),n=gn(n,this.array),r=gn(r,this.array),i=gn(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){tn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new no(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){tn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},So=new W,Co=new W,wo=new xn,To=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=So.subVectors(n,t).cross(Co.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(So),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||wo.getNormalMatrix(e),r=this.coplanarPoint(So).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},Eo=0,es=class extends on{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Eo++}),this.uuid=dn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new K(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ct,this.stencilZFail=Ct,this.stencilZPass=Ct,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){V(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?V(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new K().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new To().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ts=class extends es{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},ns,rs=new W,is=new W,as=new W,os=new U,ss=new U,cs=new G,ls=new W,us=new W,ds=new W,fs=new U,ps=new U,ms=new U,hs=class extends pi{constructor(e=new ts){if(super(),this.isSprite=!0,this.type=`Sprite`,ns===void 0){ns=new vo;let e=new yo(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);ns.setIndex([0,1,2,0,2,3]),ns.setAttribute(`position`,new xo(e,3,0,!1)),ns.setAttribute(`uv`,new xo(e,2,3,!1))}this.geometry=ns,this.material=e,this.center=new U(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&H(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),is.setFromMatrixScale(this.matrixWorld),cs.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),as.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&is.multiplyScalar(-as.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;gs(ls.set(-.5,-.5,0),as,a,is,r,i),gs(us.set(.5,-.5,0),as,a,is,r,i),gs(ds.set(.5,.5,0),as,a,is,r,i),fs.set(0,0),ps.set(1,0),ms.set(1,1);let o=e.ray.intersectTriangle(ls,us,ds,!1,rs);if(o===null&&(gs(us.set(-.5,.5,0),as,a,is,r,i),ps.set(0,1),(o=e.ray.intersectTriangle(ls,ds,us,!1,rs))===null))return;let s=e.ray.origin.distanceTo(rs);s<e.near||s>e.far||t.push({distance:s,point:rs.clone(),uv:ua.getInterpolation(rs,ls,us,ds,fs,ps,ms,new U),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function gs(e,t,n,r,i,a){os.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?ss.copy(os):(ss.x=a*os.x-i*os.y,ss.y=i*os.x+a*os.y),e.copy(t),e.x+=ss.x,e.y+=ss.y,e.applyMatrix4(cs)}var _s=new W,vs=new W,ys=new W,bs=new W,xs=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,_s)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=_s.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(_s.copy(this.origin).addScaledVector(this.direction,t),_s.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){vs.copy(e).add(t).multiplyScalar(.5),ys.copy(t).sub(e).normalize(),bs.copy(this.origin).sub(vs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(ys),o=bs.dot(this.direction),s=-bs.dot(ys),c=bs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(vs).addScaledVector(ys,d),f}intersectSphere(e,t){if(e.radius<0)return null;_s.subVectors(e.center,this.origin);let n=_s.dot(this.direction),r=_s.dot(_s)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,_s)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,ee=1/w,I=T-P*D,te=E-F*D,ne=O-P*A,re=k-F*A,ie=j-P*N,L=M-F*N,ae=ie*re-L*ne,oe=I*L-te*ie,se=ne*te-re*I;if(r){if(ae<0||oe<0||se<0)return null}else if((ae<0||oe<0||se<0)&&(ae>0||oe>0||se>0))return null;let ce=ae+oe+se;if(ce===0)return null;let le=ee*(ae*D+oe*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ss=class extends es{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cr,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Cs=new G,ws=new xs,Ts=new lo,Es=new W,ec=new W,tc=new W,nc=new W,rc=new W,ic=new W,ac=new W,oc=new W,q=class extends pi{constructor(e=new vo,t=new Ss){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){ic.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(rc.fromBufferAttribute(s,e),a?ic.addScaledVector(rc,r):ic.addScaledVector(rc.sub(t),r))}t.add(ic)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Ts.copy(n.boundingSphere),Ts.applyMatrix4(i),ws.copy(e.ray).recast(e.near),Ts.containsPoint(ws.origin)===!1&&(ws.intersectSphere(Ts,Es)===null||ws.origin.distanceToSquared(Es)>(e.far-e.near)**2)||(Cs.copy(i).invert(),ws.copy(e.ray).applyMatrix4(Cs),(n.boundingBox===null||ws.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ws)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=sc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=sc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=sc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=sc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function sc(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,ec),e.getVertexPosition(c,tc),e.getVertexPosition(l,nc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;oc.copy(s),oc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(oc);return c<n.near||c>n.far?null:{distance:c,point:oc.clone(),object:e}}(e,t,n,r,ec,tc,nc,ac);if(u){let e=new W;ua.getBarycoord(ac,ec,tc,nc,e),i&&(u.uv=ua.getInterpolatedAttribute(i,s,c,l,e,new U)),a&&(u.uv1=ua.getInterpolatedAttribute(a,s,c,l,e,new U)),o&&(u.normal=ua.getInterpolatedAttribute(o,s,c,l,e,new W),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new W,materialIndex:0};ua.getNormal(ec,tc,nc,t.normal),u.face=t,u.barycoord=e}return u}var cc=new lr,lc=new lr,uc=new lr,dc=new lr,fc=new G,pc=new W,mc=new lo,hc=new G,gc=new xs,_c=class extends q{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=l,this.bindMatrix=new G,this.bindMatrixInverse=new G,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new da),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,pc),this.boundingBox.expandByPoint(pc)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new lo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,pc),this.boundingSphere.expandByPoint(pc)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),mc.copy(this.boundingSphere),mc.applyMatrix4(r),e.ray.intersectsSphere(mc)!==!1&&(hc.copy(r).invert(),gc.copy(e.ray).applyMatrix4(hc),this.boundingBox===null||gc.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,gc))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new lr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():V(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;lc.fromBufferAttribute(r.attributes.skinIndex,e),uc.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(cc.copy(t),t.set(0,0,0,0)):(cc.set(...t,1),t.set(0,0,0)),cc.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=uc.getComponent(e);if(r!==0){let i=lc.getComponent(e);fc.multiplyMatrices(n.bones[i].matrixWorld,n.boneInverses[i]),t.addScaledVector(dc.copy(cc).applyMatrix4(fc),r)}}return t.isVector4&&(t.w=cc.w),t.applyMatrix4(this.bindMatrixInverse)}},vc=class extends pi{constructor(){super(),this.isBone=!0,this.type=`Bone`}},yc=class extends cr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=p,l=p,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},bc=new G,xc=new G,Sc=class e{constructor(e=[],t=[]){this.uuid=dn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){V(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new G)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new G;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:xc;bc.multiplyMatrices(i,t[r]),bc.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new yc(t,e,e,P,T);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(V(`Skeleton: No bone found with UUID:`,r),i=new vc),this.bones.push(i),this.boneInverses.push(new G().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Cc=class extends no{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},wc=new G,Tc=new G,Ec=[],el=new da,tl=new G,nl=new q,rl=new lo,il=class extends q{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Cc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,tl)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new da),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wc),el.copy(e.boundingBox).applyMatrix4(wc),this.boundingBox.union(el)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new lo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,wc),rl.copy(e.boundingSphere).applyMatrix4(wc),this.boundingSphere.union(rl)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(nl.geometry=this.geometry,nl.material=this.material,nl.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),rl.copy(this.boundingSphere),rl.applyMatrix4(n),e.ray.intersectsSphere(rl)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,wc),Tc.multiplyMatrices(n,wc),nl.matrixWorld=Tc,nl.raycast(e,Ec);for(let e=0,n=Ec.length;e<n;e++){let n=Ec[e];n.instanceId=i,n.object=this,t.push(n)}Ec.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Cc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new yc(new Float32Array(r*this.count),r,this.count,I,T));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},al=new lo,ol=new U(.5,.5),sl=new W,cl=class{constructor(e=new To,t=new To,n=new To,r=new To,i=new To,a=new To){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),al.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),al.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(al)}intersectsSprite(e){return al.center.set(0,0,0),al.radius=.7071067811865476+ol.distanceTo(e.center),al.applyMatrix4(e.matrixWorld),this.intersectsSphere(al)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(sl.x=r.normal.x>0?e.max.x:e.min.x,sl.y=r.normal.y>0?e.max.y:e.min.y,sl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(sl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ll=class extends es{constructor(e){super(),this.isLineBasicMaterial=!0,this.type=`LineBasicMaterial`,this.color=new K(0xffffff),this.map=null,this.linewidth=1,this.linecap=`round`,this.linejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ul=new W,dl=new W,fl=new G,pl=new xs,ml=new lo,hl=new W,gl=new W,_l=class extends pi{constructor(e=new vo,t=new ll){super(),this.isLine=!0,this.type=`Line`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let e=1,r=t.count;e<r;e++)ul.fromBufferAttribute(t,e-1),dl.fromBufferAttribute(t,e),n[e]=n[e-1],n[e]+=ul.distanceTo(dl);e.setAttribute(`lineDistance`,new ao(n,1))}else V(`Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Line.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ml.copy(n.boundingSphere),ml.applyMatrix4(r),ml.radius+=i,e.ray.intersectsSphere(ml)===!1)return;fl.copy(r).invert(),pl.copy(e.ray).applyMatrix4(fl);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=this.isLineSegments?2:1,l=n.index,u=n.attributes.position;if(l!==null){let n=Math.max(0,a.start),r=Math.min(l.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=l.getX(i),r=l.getX(i+1),a=vl(this,e,pl,s,n,r,i);a&&t.push(a)}if(this.isLineLoop){let i=l.getX(r-1),a=l.getX(n),o=vl(this,e,pl,s,i,a,r-1);o&&t.push(o)}}else{let n=Math.max(0,a.start),r=Math.min(u.count,a.start+a.count);for(let i=n,a=r-1;i<a;i+=c){let n=vl(this,e,pl,s,i,i+1,i);n&&t.push(n)}if(this.isLineLoop){let i=vl(this,e,pl,s,r-1,n,r-1);i&&t.push(i)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function vl(e,t,n,r,i,a,o){let s=e.geometry.attributes.position;if(ul.fromBufferAttribute(s,i),dl.fromBufferAttribute(s,a),n.distanceSqToSegment(ul,dl,hl,gl)>r)return;hl.applyMatrix4(e.matrixWorld);let c=t.ray.origin.distanceTo(hl);if(!(c<t.near||c>t.far))return{distance:c,point:gl.clone().applyMatrix4(e.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:e}}var yl=new W,bl=new W,xl=class extends _l{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type=`LineSegments`}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let e=0,r=t.count;e<r;e+=2)yl.fromBufferAttribute(t,e),bl.fromBufferAttribute(t,e+1),n[e]=e===0?0:n[e-1],n[e+1]=n[e]+yl.distanceTo(bl);e.setAttribute(`lineDistance`,new ao(n,1))}else V(`LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.`);return this}},Sl=class extends _l{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type=`LineLoop`}},Cl=class extends es{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new K(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},wl=new G,Tl=new xs,El=new lo,eu=new W,tu=class extends pi{constructor(e=new vo,t=new Cl){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),El.copy(n.boundingSphere),El.applyMatrix4(r),El.radius+=i,e.ray.intersectsSphere(El)===!1)return;wl.copy(r).invert(),Tl.copy(e.ray).applyMatrix4(wl);let o=i/((this.scale.x+this.scale.y+this.scale.z)/3),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);eu.fromBufferAttribute(l,n),nu(eu,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)eu.fromBufferAttribute(l,a),nu(eu,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function nu(e,t,n,r,i,a,o){let s=Tl.distanceSqToPoint(e);if(s<n){let n=new W;Tl.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ru=class extends cr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},iu=class extends cr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},au=class extends cr{constructor(e,t,n=w,r,i,a,o=p,s=p,c,l=F,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ir(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},ou=class extends au{constructor(e,t=w,n=301,r,i,a=p,o=p,s,c=F){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},su=class extends cr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},cu=class e extends vo{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ao(c,3)),this.setAttribute(`normal`,new ao(l,3)),this.setAttribute(`uv`,new ao(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},lu=class e extends vo{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ao(u,3)),this.setAttribute(`normal`,new ao(d,3)),this.setAttribute(`uv`,new ao(f,2));function _(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},uu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){V(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new U:new W);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],i=[],a=[],o=new W,s=new G;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new W)}i[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(fn(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(fn(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},du=class extends uu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new U){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},fu=class extends du{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function pu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var mu=new W,hu=new W,gu=new pu,_u=new pu,vu=new pu,yu=class extends uu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(hu.subVectors(n[0],n[1]).add(n[0]),s=hu);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(mu.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=mu),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),gu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),_u.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),vu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(gu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),_u.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),vu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(gu.calc(o),_u.calc(o),vu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function bu(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function xu(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function Su(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var Cu=class extends uu{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Su(e,n.x,r.x,i.x,a.x),Su(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},wu=class extends uu{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(Su(e,n.x,r.x,i.x,a.x),Su(e,n.y,r.y,i.y,a.y),Su(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Tu=class extends uu{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Eu=class extends uu{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new W){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ed=class extends uu{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2;return t.set(xu(e,n.x,r.x,i.x),xu(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},td=class extends uu{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=this.v0,r=this.v1,i=this.v2;return t.set(xu(e,n.x,r.x,i.x),xu(e,n.y,r.y,i.y),xu(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},nd=class extends uu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(bu(a,o.x,s.x,c.x,l.x),bu(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}},rd=Object.freeze({__proto__:null,ArcCurve:fu,CatmullRomCurve3:yu,CubicBezierCurve:Cu,CubicBezierCurve3:wu,EllipseCurve:du,LineCurve:Tu,LineCurve3:Eu,QuadraticBezierCurve:ed,QuadraticBezierCurve3:td,SplineCurve:nd}),id=class extends uu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new rd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new rd[n.type]().fromJSON(n))}return this}},ad=class extends id{constructor(e){super(),this.type=`Path`,this.currentPoint=new U,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Tu(this.currentPoint.clone(),new U(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new ed(this.currentPoint.clone(),new U(e,t),new U(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Cu(this.currentPoint.clone(),new U(e,t),new U(n,r),new U(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new nd([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new du(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},od=class extends ad{constructor(e){super(e),this.uuid=dn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ad().fromJSON(n))}return this}};function sd(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=cd(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=cd(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(yd(o))}i.sort(hd);for(let e=0;e<i.length;e++)n=gd(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return ud(a,o,n,s,c,l,0),o}function cd(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=rf(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=rf(i/r|0,e[i],e[i+1],a);return a&&wd(a,a.next)&&(af(a),a=a.next),a}function ld(e,t){if(!e)return e;t||(t=e);let n=e,r;do if(r=!1,!n.steiner&&(wd(n,n.next)||Cd(n.prev,n,n.next)===0)){if(af(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function ud(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=vd(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?fd(e,r,i,a):dd(e))t.push(c.i,e.i,l.i),af(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=pd(ld(e),t),ud(e,t,n,r,i,a,2)):o===2&&md(e,t,n,r,i,a):ud(ld(e),t,n,r,i,a,1);break}}}function dd(e){let t=e.prev,n=e.next;if(Cd(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&xd(r,o,i,s,a,c,p.x,p.y)&&Cd(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function fd(e,t,n,r){let i=e.prev,a=e.next;if(Cd(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=vd(f,p,t,n,r),_=vd(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&xd(o,l,s,u,c,d,v.x,v.y)&&Cd(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&xd(o,l,s,u,c,d,y.x,y.y)&&Cd(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&xd(o,l,s,u,c,d,v.x,v.y)&&Cd(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&xd(o,l,s,u,c,d,y.x,y.y)&&Cd(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function pd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!wd(r,i)&&Td(r,n,n.next,i)&&tf(r,i)&&tf(i,r)&&(t.push(r.i,n.i,i.i),af(n),af(n.next),n=e=i),n=n.next}while(n!==e);return ld(n)}function md(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Sd(o,e)){let s=nf(o,e);o=ld(o,o.next),s=ld(s,s.next),ud(o,t,n,r,i,a,0),ud(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function hd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function gd(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(wd(e,n))return n;do{if(wd(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&bd(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);tf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&_d(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=nf(n,e);return ld(r,r.next),ld(n,n.next)}function _d(e,t){return Cd(e.prev,e,t.prev)<0&&Cd(t.next,e,e.next)<0}function vd(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function yd(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function bd(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function xd(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&bd(e,t,n,r,i,a,o,s)}function Sd(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Td(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(tf(e,t)&&tf(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(Cd(e.prev,e,t.prev)||Cd(e,t.prev,t))||wd(e,t)&&Cd(e.prev,e,e.next)>0&&Cd(t.prev,t,t.next)>0)}function Cd(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function wd(e,t){return e.x===t.x&&e.y===t.y}function Td(e,t,n,r){let i=ef(Cd(e,t,n)),a=ef(Cd(e,t,r)),o=ef(Cd(n,r,e)),s=ef(Cd(n,r,t));return!!(i!==a&&o!==s||i===0&&Ed(e,n,t)||a===0&&Ed(e,r,t)||o===0&&Ed(n,e,r)||s===0&&Ed(n,t,r))}function Ed(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function ef(e){return e>0?1:e<0?-1:0}function tf(e,t){return Cd(e.prev,e,e.next)<0?Cd(e,t,e.next)>=0&&Cd(e,e.prev,t)>=0:Cd(e,t,e.prev)<0||Cd(e,e.next,t)<0}function nf(e,t){let n=of(e.i,e.x,e.y),r=of(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function rf(e,t,n,r){let i=of(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function af(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function of(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var sf=class{static triangulate(e,t,n=2){return sd(e,t,n)}},cf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];lf(e),uf(n,e);let a=e.length;t.forEach(lf);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,uf(n,t[e]);let o=sf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function lf(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function uf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var df=class e extends vo{constructor(e=new od([new U(.5,.5),new U(-.5,.5),new U(-.5,-.5),new U(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new ao(r,3)),this.setAttribute(`uv`,new ao(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?ff:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new W,b=new W,x=new W}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!cf.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];cf.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||H(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new U(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new U(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=cf.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ne(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ne(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=cf.triangulateShape(e,t)}let ee=F.length,I=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],I):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ne(x.x,x.y,x.z)):ne(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],I):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ne(x.x,x.y,x.z)):ne(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ne(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ne(i.x,i.y+g[s-1].y,g[s-1].x+n):ne(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ee;e++){let n=F[e];re(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ee;e++){let n=F[e];re(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ee;e++){let t=F[e];re(t[2],t[1],t[0])}for(let e=0;e<ee;e++){let t=F[e];re(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;te(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];te(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function te(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ie(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ne(e,t,n){a.push(e),a.push(t),a.push(n)}function re(e,t,i){L(e),L(t),L(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ae(o[0]),ae(o[1]),ae(o[2])}function ie(e,t,i,a){L(e),L(t),L(a),L(t),L(i),L(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ae(s[0]),ae(s[1]),ae(s[3]),ae(s[1]),ae(s[2]),ae(s[3])}function L(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ae(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new rd[i.type]().fromJSON(i)),new e(r,t.options)}},ff={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new U(a,o),new U(s,c),new U(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new U(o,1-c),new U(l,1-d),new U(f,1-m),new U(h,1-_)]:[new U(s,1-c),new U(u,1-d),new U(p,1-m),new U(g,1-_)]}},pf=class e extends vo{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ao(p,3)),this.setAttribute(`normal`,new ao(m,3)),this.setAttribute(`uv`,new ao(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},mf=class e extends vo{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ao(p,3)),this.setAttribute(`normal`,new ao(m,3)),this.setAttribute(`uv`,new ao(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},hf=class e extends vo{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new W,f=new W,p=new W;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ao(c,3)),this.setAttribute(`normal`,new ao(l,3)),this.setAttribute(`uv`,new ao(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function gf(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(vf(i))i.isRenderTargetTexture?(V(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(vf(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function _f(e){let t={};for(let n=0;n<e.length;n++){let r=gf(e[n]);for(let e in r)t[e]=r[e]}return t}function vf(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function yf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Tn.workingColorSpace}var bf={clone:gf,merge:_f},xf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Cf=class extends es{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xf,this.fragmentShader=Sf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=gf(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new K().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new lr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new xn().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new G().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},wf=class extends Cf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},Tf=class extends es{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new K(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new K(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cr,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ef=class extends Tf{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:``,PHYSICAL:``},this.type=`MeshPhysicalMaterial`,this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new U(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return fn(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new K(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new K(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new K(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get dispersion(){return this._dispersion}set dispersion(e){this._dispersion>0!=e>0&&this.version++,this._dispersion=e}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(e){this._retroreflectivity>0!=e>0&&this.version++,this._retroreflectivity=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:``,PHYSICAL:``},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.dispersion=e.dispersion,this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.retroreflectivity=e.retroreflectivity,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}},ep=class extends es{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=vt,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},tp=class extends es{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function np(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function rp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}function ip(e){let t=e.length,n=Array(t);for(let e=0;e!==t;++e)n[e]=e;return n.sort(function(t,n){return e[t]-e[n]}),n}function ap(e,t,n){let r=e.length,i=new e.constructor(r);for(let a=0,o=0;o!==r;++a){let r=n[a]*t;for(let n=0;n!==t;++n)i[o++]=e[r+n]}return i}var op=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},sp=class extends op{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mt,endingEnd:mt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ht:i=e,o=2*t-n;break;case gt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ht:a=e,s=2*n-t;break;case gt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},cp=class extends op{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},lp=class extends op{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},up=class extends op{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=pp(n,t,g,y,r);i[p]=dp(x,o,_,b,m)}return i}};function dp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function fp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function pp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=dp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=fp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var mp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=np(t,this.TimeBufferType),this.values=np(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:np(e.times,Array),values:np(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),rp(e.settings)&&(n.settings={inTangents:np(e.settings.inTangents,Array),outTangents:np(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new lp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new cp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new sp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new up(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case B:t=this.InterpolantFactoryMethodDiscrete;break;case dt:t=this.InterpolantFactoryMethodLinear;break;case ft:t=this.InterpolantFactoryMethodSmooth;break;case pt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return V(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return B;case this.InterpolantFactoryMethodLinear:return dt;case this.InterpolantFactoryMethodSmooth:return ft;case this.InterpolantFactoryMethodBezier:return pt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;rp(this.settings)&&(hp(this.settings.inTangents,e),hp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(H(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(H(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){H(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){H(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){H(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ft,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,rp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function hp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}mp.prototype.ValueTypeName=``,mp.prototype.TimeBufferType=Float32Array,mp.prototype.ValueBufferType=Float32Array,mp.prototype.DefaultInterpolation=dt;var gp=class extends mp{constructor(e,t,n){super(e,t,n)}};gp.prototype.ValueTypeName=`bool`,gp.prototype.ValueBufferType=Array,gp.prototype.DefaultInterpolation=B,gp.prototype.InterpolantFactoryMethodLinear=void 0,gp.prototype.InterpolantFactoryMethodSmooth=void 0;var _p=class extends mp{constructor(e,t,n,r){super(e,t,n,r)}};_p.prototype.ValueTypeName=`color`;var vp=class extends mp{constructor(e,t,n,r){super(e,t,n,r)}};vp.prototype.ValueTypeName=`number`;var yp=class extends op{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)vn.slerpFlat(i,0,a,c-o,a,c,s);return i}},bp=class extends mp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new yp(this.times,this.values,this.getValueSize(),e)}};bp.prototype.ValueTypeName=`quaternion`,bp.prototype.InterpolantFactoryMethodSmooth=void 0;var xp=class extends mp{constructor(e,t,n){super(e,t,n)}};xp.prototype.ValueTypeName=`string`,xp.prototype.ValueBufferType=Array,xp.prototype.DefaultInterpolation=B,xp.prototype.InterpolantFactoryMethodLinear=void 0,xp.prototype.InterpolantFactoryMethodSmooth=void 0;var Sp=class extends mp{constructor(e,t,n,r){super(e,t,n,r)}};Sp.prototype.ValueTypeName=`vector`;var Cp=class{constructor(e=``,t=-1,n=[],r=_t){this.name=e,this.tracks=n,this.duration=t,this.blendMode=r,this.uuid=dn(),this.userData={},this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,r=1/(e.fps||1);for(let e=0,i=n.length;e!==i;++e)t.push(wp(n[e]).scale(r));let i=new this(e.name,e.duration,t,e.blendMode);return i.uuid=e.uuid,i.userData=JSON.parse(e.userData||`{}`),i}static toJSON(e){let t=[],n=e.tracks,r={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode,userData:JSON.stringify(e.userData)};for(let e=0,r=n.length;e!==r;++e)t.push(mp.toJSON(n[e]));return r}static CreateFromMorphTargetSequence(e,t,n,r){let i=t.length,a=[];for(let e=0;e<i;e++){let o=[],s=[];o.push((e+i-1)%i,e,(e+1)%i),s.push(0,1,0);let c=ip(o);o=ap(o,1,c),s=ap(s,1,c),!r&&o[0]===0&&(o.push(i),s.push(s[0])),a.push(new vp(`.morphTargetInfluences[`+t[e].name+`]`,o,s).scale(1/n))}return new this(e,-1,a)}static findByName(e,t){let n=e;Array.isArray(e)||(n=e.geometry&&e.geometry.animations||e.animations);for(let e=0;e<n.length;e++)if(n[e].name===t)return n[e];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let r={},i=/^([\w-]*?)([\d]+)$/;for(let t=0,n=e.length;t<n;t++){let n=e[t],a=n.name.match(i);if(a&&a.length>1){let e=a[1],t=r[e];t||(r[e]=t=[]),t.push(n)}}let a=[];for(let e in r)a.push(this.CreateFromMorphTargetSequence(e,r[e],t,n));return a}resetDuration(){let e=this.tracks,t=0;for(let n=0,r=e.length;n!==r;++n){let e=this.tracks[n];t=Math.max(t,e.times[e.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());let t=new this.constructor(this.name,this.duration,e,this.blendMode);return t.userData=JSON.parse(JSON.stringify(this.userData)),t}toJSON(){return this.constructor.toJSON(this)}};function wp(e){if(e.type===void 0)throw Error(`THREE.KeyframeTrack: track type undefined, can not parse`);let t=function(e){switch(e.toLowerCase()){case`scalar`:case`double`:case`float`:case`number`:case`integer`:return vp;case`vector`:case`vector2`:case`vector3`:case`vector4`:return Sp;case`color`:return _p;case`quaternion`:return bp;case`bool`:case`boolean`:return gp;case`string`:return xp}throw Error(`THREE.KeyframeTrack: Unsupported typeName: `+e)}(e.type),n;if(e.times===void 0){let t=[],n=[];(function(e,t,n,r){let i=1,a=e[0];for(;a!==void 0&&a[r]===void 0;)a=e[i++];if(a===void 0)return;let o=a[r];if(o!==void 0){if(Array.isArray(o))do(o=a[r])!==void 0&&(t.push(a.time),n.push(...o)),a=e[i++];while(a!==void 0);else if(o.toArray!==void 0)do(o=a[r])!==void 0&&(t.push(a.time),o.toArray(n,n.length)),a=e[i++];while(a!==void 0);else do(o=a[r])!==void 0&&(t.push(a.time),n.push(o)),a=e[i++];while(a!==void 0)}})(e.keys,t,n,`value`),e.times=t,e.values=n}return n=t.parse===void 0?new t(e.name,e.times,e.values,e.interpolation):t.parse(e),rp(e.settings)&&(n.settings={inTangents:np(e.settings.inTangents,Float32Array),outTangents:np(e.settings.outTangents,Float32Array)}),n}var Tp={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(Ep(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!Ep(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function Ep(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var em=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}},tm=class{constructor(e){this.manager=e===void 0?em:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};tm.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var nm={},rm=class extends Error{constructor(e,t){super(e),this.response=t}},im=class extends tm{constructor(e){super(e),this.mimeType=``,this.responseType=``,this._abortController=new AbortController}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=Tp.get(`file:${e}`);if(i!==void 0){this.manager.itemStart(e),setTimeout(()=>{t&&t(i),this.manager.itemEnd(e)},0);return}if(nm[e]!==void 0){nm[e].push({onLoad:t,onProgress:n,onError:r});return}nm[e]=[],nm[e].push({onLoad:t,onProgress:n,onError:r});let a=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?`include`:`same-origin`,signal:typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal}),o=this.mimeType,s=this.responseType;fetch(a).then(t=>{if(t.status===200||t.status===0){if(t.status===0&&V(`FileLoader: HTTP Status 0 received.`),typeof ReadableStream>`u`||t.body===void 0||t.body.getReader===void 0)return t;let n=nm[e],r=t.body.getReader(),i=t.headers.get(`X-File-Size`)||t.headers.get(`Content-Length`),a=i?parseInt(i):0,o=a!==0,s=0,c=new ReadableStream({start(e){t();function t(){r.read().then(({done:r,value:i})=>{if(r)e.close();else{s+=i.byteLength;let r=new ProgressEvent(`progress`,{lengthComputable:o,loaded:s,total:a});for(let e=0,t=n.length;e<t;e++){let t=n[e];t.onProgress&&t.onProgress(r)}e.enqueue(i),t()}},t=>{e.error(t)})}}});return new Response(c)}throw new rm(`fetch for "${t.url}" responded with ${t.status}: ${t.statusText}`,t)}).then(e=>{switch(s){case`arraybuffer`:return e.arrayBuffer();case`blob`:return e.blob();case`document`:return e.text().then(e=>new DOMParser().parseFromString(e,o));case`json`:return e.json();default:if(o===``)return e.text();{let t=/charset="?([^;"\s]*)"?/i.exec(o),n=t&&t[1]?t[1].toLowerCase():void 0,r=new TextDecoder(n);return e.arrayBuffer().then(e=>r.decode(e))}}}).then(t=>{Tp.add(`file:${e}`,t);let n=nm[e];delete nm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onLoad&&r.onLoad(t)}}).catch(t=>{let n=nm[e];if(n===void 0)throw this.manager.itemError(e),t;delete nm[e];for(let e=0,r=n.length;e<r;e++){let r=n[e];r.onError&&r.onError(t)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},am=new WeakMap,om=class extends tm{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Tp.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=am.get(a);e===void 0&&(e=[],am.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=Et(`img`);function s(){l(),t&&t(this);let n=am.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}am.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),Tp.remove(`image:${e}`);let n=am.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}am.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),Tp.add(`image:${e}`,o),i.manager.itemStart(e),o.src=e,o}},sm=class extends tm{constructor(e){super(e)}load(e,t,n,r){let i=new cr,a=new om(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},cm=class extends pi{constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new K(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},lm=class extends cm{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.groundColor=new K(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},um=new G,dm=new W,fm=new W,pm=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=y,this.map=null,this.mapPass=null,this.matrix=new G,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new cl,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new lr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;dm.setFromMatrixPosition(e.matrixWorld),t.position.copy(dm),fm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(fm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){um.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(um,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(um)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},mm=new W,hm=new vn,gm=new W,_m=class extends pi{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new G,this.projectionMatrix=new G,this.projectionMatrixInverse=new G,this.coordinateSystem=Tt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(mm,hm,gm),gm.x===1&&gm.y===1&&gm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mm,hm,gm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(mm,hm,gm),gm.x===1&&gm.y===1&&gm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(mm,hm,gm.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},vm=new W,ym=new U,bm=new U,xm=class extends _m{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=un*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ln*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return un*2*Math.atan(Math.tan(ln*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){vm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(vm.x,vm.y).multiplyScalar(-e/vm.z),vm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(vm.x,vm.y).multiplyScalar(-e/vm.z)}getViewSize(e,t){return this.getViewBounds(e,ym,bm),t.subVectors(bm,ym)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ln*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Sm=class extends pm{constructor(){super(new xm(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=un*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},Cm=class extends cm{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.target=new pi,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Sm}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},wm=class extends pm{constructor(){super(new xm(90,1,.5,500)),this.isPointLightShadow=!0}},Tm=class extends cm{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new wm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Em=class extends _m{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},eh=class extends pm{constructor(){super(new Em(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},th=class extends cm{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(pi.DEFAULT_UP),this.updateMatrix(),this.target=new pi,this.shadow=new eh}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},nh=class{static extractUrlBase(e){let t=e.lastIndexOf(`/`);return t===-1?`./`:e.slice(0,t+1)}static resolveURL(e,t){return typeof e!=`string`||e===``?``:(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,`$1`)),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},rh=new WeakMap,ih=class extends tm{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>`u`&&V(`ImageBitmapLoader: createImageBitmap() not supported.`),typeof fetch>`u`&&V(`ImageBitmapLoader: fetch() not supported.`),this.options={premultiplyAlpha:`none`},this._abortController=new AbortController}setOptions(e){return this.options=e,this}load(e,t,n,r){e===void 0&&(e=``),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=Tp.get(`image-bitmap:${e}`);if(a!==void 0){if(i.manager.itemStart(e),a.then){a.then(n=>{rh.has(a)===!0?(r&&r(rh.get(a)),i.manager.itemError(e)):t&&t(n),i.manager.itemEnd(e)});return}setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);return}let o={};o.credentials=this.crossOrigin===`anonymous`?`same-origin`:`include`,o.headers=this.requestHeader,o.signal=typeof AbortSignal.any==`function`?AbortSignal.any([this._abortController.signal,this.manager.abortController.signal]):this._abortController.signal;let s=fetch(e,o).then(function(e){return e.blob()}).then(function(e){return createImageBitmap(e,Object.assign({},i.options,{colorSpaceConversion:`none`}))}).then(function(n){return Tp.add(`image-bitmap:${e}`,n),t&&t(n),i.manager.itemEnd(e),n}).catch(function(t){r&&r(t),rh.set(s,t),Tp.remove(`image-bitmap:${e}`),i.manager.itemError(e),i.manager.itemEnd(e)});Tp.add(`image-bitmap:${e}`,s),i.manager.itemStart(e)}abort(){return this._abortController.abort(),this._abortController=new AbortController,this}},ah=-90,oh=1,sh=class extends pi{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new xm(ah,oh,e,t);r.layers=this.layers,this.add(r);let i=new xm(ah,oh,e,t);i.layers=this.layers,this.add(i);let a=new xm(ah,oh,e,t);a.layers=this.layers,this.add(a);let o=new xm(ah,oh,e,t);o.layers=this.layers,this.add(o);let s=new xm(ah,oh,e,t);s.layers=this.layers,this.add(s);let c=new xm(ah,oh,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.generateMipmaps;n.texture.generateMipmaps=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.generateMipmaps=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},ch=class extends xm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}},lh=RegExp(`[\\[\\]\\.:\\/]`,`g`),uh=`[^\\[\\]\\.:\\/]`,dh=`((?:WC+[\\/:])*)`.replace(`WC`,uh),fh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,uh),ph=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,uh),mh=RegExp(`^`+dh+`([^\\[\\]:\\/]+)?`+fh+ph+`$`),hh=[`material`,`materials`,`bones`,`map`],gh=class{constructor(e,t,n){let r=n||_h.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},_h=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(lh,``)}static parseTrackName(e){let t=mh.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);hh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){V(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){H(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){H(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){H(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){H(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){H(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){H(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){H(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){H(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};function vh(e,t,n,r){let i=function(e){switch(e){case y:case b:return{byteLength:1,components:1};case S:case x:case E:return{byteLength:2,components:1};case D:case O:return{byteLength:2,components:4};case w:case C:case T:return{byteLength:4,components:1};case A:case j:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case M:return e*t;case I:case te:return e*t/i.components*i.byteLength;case ne:case re:return e*t*2/i.components*i.byteLength;case N:return e*t*3/i.components*i.byteLength;case P:case ie:return e*t*4/i.components*i.byteLength;case L:case ae:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case oe:case se:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case le:case de:return Math.max(e,16)*Math.max(t,8)/4;case ce:case ue:return Math.max(e,8)*Math.max(t,8)/2;case fe:case pe:case he:case ge:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case me:case _e:case ve:case ye:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case be:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case xe:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Se:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case Ce:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case we:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Te:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Ee:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case tt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case nt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case rt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case it:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case at:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case ot:case R:case st:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ct:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*8;case z:case ut:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}_h.Composite=gh,_h.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},_h.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},_h.prototype.GetterByBindingType=[_h.prototype._getValue_direct,_h.prototype._getValue_array,_h.prototype._getValue_arrayElement,_h.prototype._getValue_toArray],_h.prototype.SetterByBindingTypeAndVersioning=[[_h.prototype._setValue_direct,_h.prototype._setValue_direct_setNeedsUpdate,_h.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[_h.prototype._setValue_array,_h.prototype._setValue_array_setNeedsUpdate,_h.prototype._setValue_array_setMatrixWorldNeedsUpdate],[_h.prototype._setValue_arrayElement,_h.prototype._setValue_arrayElement_setNeedsUpdate,_h.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[_h.prototype._setValue_fromArray,_h.prototype._setValue_fromArray_setNeedsUpdate,_h.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]],a=class{constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}},a.prototype.isMatrix2=!0,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`186`}})),typeof window<`u`&&(window.__THREE__?V(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`186`);function yh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function bh(e){let t=new WeakMap;return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(n,r){if(n.isInterleavedBufferAttribute&&(n=n.data),n.isGLBufferAttribute){let e=t.get(n);(!e||e.version<n.version)&&t.set(n,{buffer:n.buffer,type:n.type,bytesPerElement:n.elementSize,version:n.version});return}let i=t.get(n);if(i===void 0)t.set(n,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(n,r));else if(i.version<n.version){if(i.size!==n.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()})(i.buffer,n,r),i.version=n.version}}}}var xh={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,cube_uv_reflection_fragment:`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},J={common:{diffuse:{value:new K(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new xn},alphaMap:{value:null},alphaMapTransform:{value:new xn},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new xn}},envmap:{envMap:{value:null},envMapRotation:{value:new xn},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new xn}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new xn}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new xn},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new xn},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new xn},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new xn}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new xn}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new xn}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new K(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new W},probesMax:{value:new W},probesResolution:{value:new W}},points:{diffuse:{value:new K(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new xn},alphaTest:{value:0},uvTransform:{value:new xn}},sprite:{diffuse:{value:new K(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new xn},alphaMap:{value:null},alphaMapTransform:{value:new xn},alphaTest:{value:0}}},Sh={basic:{uniforms:_f([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.fog]),vertexShader:xh.meshbasic_vert,fragmentShader:xh.meshbasic_frag},lambert:{uniforms:_f([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},envMapIntensity:{value:1}}]),vertexShader:xh.meshlambert_vert,fragmentShader:xh.meshlambert_frag},phong:{uniforms:_f([J.common,J.specularmap,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.fog,J.lights,{emissive:{value:new K(0)},specular:{value:new K(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:xh.meshphong_vert,fragmentShader:xh.meshphong_frag},standard:{uniforms:_f([J.common,J.envmap,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.roughnessmap,J.metalnessmap,J.fog,J.lights,{emissive:{value:new K(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:xh.meshphysical_vert,fragmentShader:xh.meshphysical_frag},toon:{uniforms:_f([J.common,J.aomap,J.lightmap,J.emissivemap,J.bumpmap,J.normalmap,J.displacementmap,J.gradientmap,J.fog,J.lights,{emissive:{value:new K(0)}}]),vertexShader:xh.meshtoon_vert,fragmentShader:xh.meshtoon_frag},matcap:{uniforms:_f([J.common,J.bumpmap,J.normalmap,J.displacementmap,J.fog,{matcap:{value:null}}]),vertexShader:xh.meshmatcap_vert,fragmentShader:xh.meshmatcap_frag},points:{uniforms:_f([J.points,J.fog]),vertexShader:xh.points_vert,fragmentShader:xh.points_frag},dashed:{uniforms:_f([J.common,J.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:xh.linedashed_vert,fragmentShader:xh.linedashed_frag},depth:{uniforms:_f([J.common,J.displacementmap]),vertexShader:xh.depth_vert,fragmentShader:xh.depth_frag},normal:{uniforms:_f([J.common,J.bumpmap,J.normalmap,J.displacementmap,{opacity:{value:1}}]),vertexShader:xh.meshnormal_vert,fragmentShader:xh.meshnormal_frag},sprite:{uniforms:_f([J.sprite,J.fog]),vertexShader:xh.sprite_vert,fragmentShader:xh.sprite_frag},background:{uniforms:{uvTransform:{value:new xn},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:xh.background_vert,fragmentShader:xh.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new xn}},vertexShader:xh.backgroundCube_vert,fragmentShader:xh.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:xh.cube_vert,fragmentShader:xh.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:xh.equirect_vert,fragmentShader:xh.equirect_frag},distance:{uniforms:_f([J.common,J.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:xh.distance_vert,fragmentShader:xh.distance_frag},shadow:{uniforms:_f([J.lights,J.fog,{color:{value:new K(0)},opacity:{value:1}}]),vertexShader:xh.shadow_vert,fragmentShader:xh.shadow_frag}};Sh.physical={uniforms:_f([Sh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new xn},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new xn},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new xn},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new xn},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new xn},sheen:{value:0},sheenColor:{value:new K(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new xn},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new xn},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new xn},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new xn},attenuationDistance:{value:0},attenuationColor:{value:new K(0)},specularColor:{value:new K(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new xn},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new xn},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new xn}}]),vertexShader:xh.meshphysical_vert,fragmentShader:xh.meshphysical_frag};var Ch={r:0,b:0,g:0},wh=new G,Th=new xn;Th.set(-1,0,0,0,1,0,0,0,1);function Eh(e,t,n,r,i,a){let o=new K(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(Ch,yf(e)),n.buffers.color.setClear(Ch.r,Ch.g,Ch.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&(i.isCubeTexture||i.mapping===306)?(l===void 0&&(l=new q(new cu(1,1,1),new Cf({name:`BackgroundCubeMaterial`,uniforms:gf(Sh.backgroundCube.uniforms),vertexShader:Sh.backgroundCube.vertexShader,fragmentShader:Sh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(wh.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isCubeTexture&&i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Th),l.material.toneMapped=Tn.getTransfer(i.colorSpace)!==St,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new q(new pf(2,2),new Cf({name:`BackgroundMaterial`,uniforms:gf(Sh.background.uniforms),vertexShader:Sh.background.vertexShader,fragmentShader:Sh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=Tn.getTransfer(i.colorSpace)!==St,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function eg(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.stride,g=s.offset;if(t.isInstancedInterleavedBuffer){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function tg(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function ng(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(V(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.logarithmicDepthBuffer===!0,l=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`);n.reversedDepthBuffer===!0&&l===!1&&V(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:c,reversedDepthBuffer:l,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function rg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new To,s=new xn,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var ig=4,ag=6,og=20,sg=256,cg=new Em,lg=new K,ug=null,dg=0,fg=0,pg=!1,mg=new W,hg=new W,gg=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=mg}=i;ug=this._renderer.getRenderTarget(),dg=this._renderer.getActiveCubeFace(),fg=this._renderer.getActiveMipmapLevel(),pg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);let s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,n,r,s,o),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=bg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=yg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=2**this._lodMax}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ug,dg,fg),this._renderer.xr.enabled=pg,e.scissorTest=!1,vg(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ug=this._renderer.getRenderTarget(),dg=this._renderer.getActiveCubeFace(),fg=this._renderer.getActiveMipmapLevel(),pg=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:g,minFilter:g,generateMipmaps:!1,type:E,format:P,colorSpace:bt,depthBuffer:!1},r=_g(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=_g(e,t,n);let{_lodMax:r}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=function(e){let t=[],n=[],r=e,i=e-ig+1+ag;for(let e=0;e<i;e++){let e=2**r;t.push(e);let i=1/(e-2),a=-i,o=1+i,s=[a,a,o,a,o,o,a,a,o,o,a,o],c=new Float32Array(108),l=new Float32Array(108);for(let e=0;e<6;e++){let t=e%3*2/3-1,n=e>2?0:-1,r=[t,n,0,t+2/3,n,0,t+2/3,n+1,0,t,n,0,t+2/3,n+1,0,t,n+1,0];c.set(r,18*e);for(let t=0;t<6;t++){let n=s[t*2]*2-1,r=s[t*2+1]*2-1;e===0?hg.set(1,r,n):e===1?hg.set(-n,1,-r):e===2?hg.set(-n,r,1):e===3?hg.set(-1,r,-n):e===4?hg.set(-n,-1,r):hg.set(n,r,-1),hg.toArray(l,(e*6+t)*3)}}let u=new vo;u.setAttribute(`position`,new no(c,3)),u.setAttribute(`outputDirection`,new no(l,3)),n.push(new q(u,null)),r>ig&&r--}return{lodMeshes:n,sizeLods:t}}(r)),this._blurMaterial=function(e,t,n){return new Cf({name:`SphericalGaussianBlur`,defines:{SAMPLES:og,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:xg(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t),this._ggxMaterial=function(e,t,n){return new Cf({name:`PMREMGGXConvolution`,defines:{GGX_SAMPLES:sg,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${e}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:xg(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:0,depthTest:!1,depthWrite:!1})}(r,e,t)}return r}_compileMaterial(e){let t=new q(new vo,e);this._renderer.compile(t,cg)}_sceneToCubeUV(e,t,n,r,i){let a=new xm(90,1,t,n),o=[1,-1,1,1,1,1],s=[1,1,1,-1,-1,-1],c=this._renderer,l=c.autoClear,u=c.toneMapping;c.getClearColor(lg),c.toneMapping=0,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(r),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new q(new cu,new Ss({name:`PMREM.Background`,side:1,depthWrite:!1,depthTest:!1})));let d=this._backgroundBox,f=d.material,p=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,p=!0):(f.color.copy(lg),p=!0);for(let t=0;t<6;t++){let n=t%3;n===0?(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x+s[t],i.y,i.z)):n===1?(a.up.set(0,0,o[t]),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y+s[t],i.z)):(a.up.set(0,o[t],0),a.position.set(i.x,i.y,i.z),a.lookAt(i.x,i.y,i.z+s[t]));let l=this._cubeSize;vg(r,n*l,t>2?l:0,l,l),c.setRenderTarget(r),p&&c.render(d,a),c.render(e,a)}c.toneMapping=u,c.autoClear=l,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=bg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=yg());let i=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=i;let o=i.uniforms;o.envMap.value=e;let s=this._cubeSize;vg(t,0,0,3*s,2*s),n.setRenderTarget(t),n.render(a,cg)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodMeshes.length;for(let t=1;t<r;t++)this._applyGGXFilter(e,t-1,t);t.autoClear=n}_applyGGXFilter(e,t,n){let r=this._renderer,i=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[n];o.material=a;let s=a.uniforms,c=n/(this._lodMeshes.length-1),l=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-l*l)*(c*1.25),{_lodMax:d}=this,f=this._sizeLods[n],p=3*f*(n>d-ig?n-d+ig:0),m=4*(this._cubeSize-f);s.envMap.value=e.texture,s.roughness.value=u,s.mipInt.value=d-t,vg(i,p,m,3*f,2*f),r.setRenderTarget(i),r.render(o,cg),s.envMap.value=i.texture,s.roughness.value=0,s.mipInt.value=d-n,vg(e,p,m,3*f,2*f),r.setRenderTarget(e),r.render(o,cg)}_blur(e,t,n,r){let i=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,i,t,n,a),this._blurPass(i,e,n,n,a)}_blurPass(e,t,n,r,i){let a=this._renderer,o=this._blurMaterial,s=this._lodMeshes[r];s.material=o;let c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=i,c.mipInt.value=this._lodMax-n;let l=this._sizeLods[r];vg(t,3*l*(r>this._lodMax-ig?r-this._lodMax+ig:0),4*(this._cubeSize-l),3*l,2*l),a.setRenderTarget(t),a.render(s,cg)}};function _g(e,t,n){let r=new dr(e,t,n);return r.texture.mapping=306,r.texture.name=`PMREM.cubeUv`,r.scissorTest=!0,r}function vg(e,t,n,r,i){e.viewport.set(t,n,r,i),e.scissor.set(t,n,r,i)}function yg(){return new Cf({name:`EquirectangularToCubeUV`,uniforms:{envMap:{value:null}},vertexShader:xg(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function bg(){return new Cf({name:`CubemapToCubeUV`,uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xg(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function xg(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}var Sg=class extends dr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ru(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new cu(5,5,5),i=new Cf({name:`CubemapFromEquirect`,uniforms:gf(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new q(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=g),new sh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}};function Cg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new gg(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new gg(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new Sg(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function wg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&rn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function Tg(e,t,n,r){let i={},a=new WeakMap;function o(e){let s=e.target;s.index!==null&&t.remove(s.index);for(let e in s.attributes)t.remove(s.attributes[e]);s.removeEventListener(`dispose`,o),delete i[s.id];let c=a.get(s);c&&(t.remove(c),a.delete(s)),r.releaseStatesOfGeometry(s),s.isInstancedBufferGeometry===!0&&delete s._maxInstanceCount,n.memory.geometries--}function s(e){let n=[],r=e.index,i=e.attributes.position,o=0;if(i===void 0)return;if(r!==null){let e=r.array;o=r.version;for(let t=0,r=e.length;t<r;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];n.push(r,i,i,a,a,r)}}else{let e=i.array;o=i.version;for(let t=0,r=e.length/3-1;t<r;t+=3){let e=t+0,r=t+1,i=t+2;n.push(e,r,r,i,i,e)}}let s=new(i.count>=65535?io:ro)(n,1);s.version=o;let c=a.get(e);c&&t.remove(c),a.set(e,s)}return{get:function(e,t){return i[t.id]===!0||(t.addEventListener(`dispose`,o),i[t.id]=!0,n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&s(e)}else s(e);return a.get(e)}}}function Eg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function e_(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:H(`WebGLInfo: Unknown draw mode:`,r)}}}}function t_(e,t,n){let r=new WeakMap,i=new lr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new fr(h,p,m,u);g.type=T,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new U(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function n_(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var r_={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function i_(e,t,n,r,i,a){let o=new dr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=new vo;l.setAttribute(`position`,new ao([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute(`uv`,new ao([0,2,0,0,2,0],2));let u=new wf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),d=new q(l,u),f=new Em(-1,1,1,-1,0,1),p=null,m=null,h=!1,g,_=null,v=[],y=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<v.length;n++){let r=v[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){v=e,y=v.length>0&&v[0].isRenderPass===!0;let t=o.width,n=o.height;v.length>0&&s===null&&(s=new dr(t,n,{type:E,depthBuffer:!1,stencilBuffer:!1}),c=new dr(t,n,{type:E,depthBuffer:!1,stencilBuffer:!1}));for(let e=0;e<v.length;e++){let r=v[e];r.setSize&&r.setSize(t,n)}},this.begin=function(e,t){if(h||e.toneMapping===0&&v.length===0)return!1;if(_=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return y===!1&&e.setRenderTarget(o),g=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return y},this.end=function(e,t){e.toneMapping=g,h=!0;let n=o,r=s;for(let i=0;i<v.length;i++){let a=v[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(p!==e.outputColorSpace||m!==e.toneMapping){p=e.outputColorSpace,m=e.toneMapping,u.defines={},Tn.getTransfer(p)===`srgb`&&(u.defines.SRGB_TRANSFER=``);let t=r_[m];t&&(u.defines[t]=``),u.needsUpdate=!0}u.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(_),e.render(d,f),_=null,h=!1},this.isCompositing=function(){return h},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l.dispose(),u.dispose()}}var a_=new cr,o_=new au(1,1),s_=new fr,c_=new pr,l_=new ru,u_=[],d_=[],f_=new Float32Array(16),p_=new Float32Array(9),m_=new Float32Array(4);function h_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=u_[i];if(a===void 0&&(a=new Float32Array(i),u_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function g_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function __(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function v_(e,t){let n=d_[t];n===void 0&&(n=new Int32Array(t),d_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function y_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function b_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(g_(n,t))return;e.uniform2fv(this.addr,t),__(n,t)}}function x_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(g_(n,t))return;e.uniform3fv(this.addr,t),__(n,t)}}function S_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(g_(n,t))return;e.uniform4fv(this.addr,t),__(n,t)}}function C_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(g_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),__(n,t)}else{if(g_(n,r))return;m_.set(r),e.uniformMatrix2fv(this.addr,!1,m_),__(n,r)}}function w_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(g_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),__(n,t)}else{if(g_(n,r))return;p_.set(r),e.uniformMatrix3fv(this.addr,!1,p_),__(n,r)}}function T_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(g_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),__(n,t)}else{if(g_(n,r))return;f_.set(r),e.uniformMatrix4fv(this.addr,!1,f_),__(n,r)}}function E_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function e1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(g_(n,t))return;e.uniform2iv(this.addr,t),__(n,t)}}function t1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(g_(n,t))return;e.uniform3iv(this.addr,t),__(n,t)}}function n1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(g_(n,t))return;e.uniform4iv(this.addr,t),__(n,t)}}function r1(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function i1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(g_(n,t))return;e.uniform2uiv(this.addr,t),__(n,t)}}function a1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(g_(n,t))return;e.uniform3uiv(this.addr,t),__(n,t)}}function o1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(g_(n,t))return;e.uniform4uiv(this.addr,t),__(n,t)}}function s1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),this.type===e.SAMPLER_2D_SHADOW?(o_.compareFunction=n.isReversedDepthBuffer()?518:515,a=o_):a=a_,n.setTexture2D(t||a,i)}function c1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||c_,i)}function l1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTextureCube(t||l_,i)}function u1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||s_,i)}function d1(e,t){e.uniform1fv(this.addr,t)}function f1(e,t){let n=h_(t,this.size,2);e.uniform2fv(this.addr,n)}function p1(e,t){let n=h_(t,this.size,3);e.uniform3fv(this.addr,n)}function m1(e,t){let n=h_(t,this.size,4);e.uniform4fv(this.addr,n)}function h1(e,t){let n=h_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function g1(e,t){let n=h_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function _1(e,t){let n=h_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function v1(e,t){e.uniform1iv(this.addr,t)}function y1(e,t){e.uniform2iv(this.addr,t)}function b1(e,t){e.uniform3iv(this.addr,t)}function x1(e,t){e.uniform4iv(this.addr,t)}function S1(e,t){e.uniform1uiv(this.addr,t)}function C1(e,t){e.uniform2uiv(this.addr,t)}function w1(e,t){e.uniform3uiv(this.addr,t)}function T1(e,t){e.uniform4uiv(this.addr,t)}function E1(e,t,n){let r=this.cache,i=t.length,a=v_(n,i),o;g_(r,a)||(e.uniform1iv(this.addr,a),__(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?o_:a_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function e0(e,t,n){let r=this.cache,i=t.length,a=v_(n,i);g_(r,a)||(e.uniform1iv(this.addr,a),__(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||c_,a[e])}function t0(e,t,n){let r=this.cache,i=t.length,a=v_(n,i);g_(r,a)||(e.uniform1iv(this.addr,a),__(r,a));for(let e=0;e!==i;++e)n.setTextureCube(t[e]||l_,a[e])}function n0(e,t,n){let r=this.cache,i=t.length,a=v_(n,i);g_(r,a)||(e.uniform1iv(this.addr,a),__(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||s_,a[e])}var r0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return y_;case 35664:return b_;case 35665:return x_;case 35666:return S_;case 35674:return C_;case 35675:return w_;case 35676:return T_;case 5124:case 35670:return E_;case 35667:case 35671:return e1;case 35668:case 35672:return t1;case 35669:case 35673:return n1;case 5125:return r1;case 36294:return i1;case 36295:return a1;case 36296:return o1;case 35678:case 36198:case 36298:case 36306:case 35682:return s1;case 35679:case 36299:case 36307:return c1;case 35680:case 36300:case 36308:case 36293:return l1;case 36289:case 36303:case 36311:case 36292:return u1}}(t.type)}},i0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return d1;case 35664:return f1;case 35665:return p1;case 35666:return m1;case 35674:return h1;case 35675:return g1;case 35676:return _1;case 5124:case 35670:return v1;case 35667:case 35671:return y1;case 35668:case 35672:return b1;case 35669:case 35673:return x1;case 5125:return S1;case 36294:return C1;case 36295:return w1;case 36296:return T1;case 35678:case 36198:case 36298:case 36306:case 35682:return E1;case 35679:case 36299:case 36307:return e0;case 35680:case 36300:case 36308:case 36293:return t0;case 36289:case 36303:case 36311:case 36292:return n0}}(t.type)}},a0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},o0=/(\w+)(\])?(\[|\.)?/g;function s0(e,t){e.seq.push(t),e.map[t.id]=t}function c0(e,t,n){let r=e.name,i=r.length;for(o0.lastIndex=0;;){let a=o0.exec(r),o=o0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){s0(n,l===void 0?new r0(s,e,t):new i0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new a0(s),s0(n,e)),n=e}}}var l0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);c0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function u0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var d0=37297,f0=0,p0=new xn;function m0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var h0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},g0=new W;function _0(e){return e!==``}function v0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function y0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var b0=/^[ \t]*#include +<([\w\d./]+)>/gm;function x0(e){return e.replace(b0,C0)}var S0=new Map;function C0(e,t){let n=xh[t];if(n===void 0){let e=S0.get(t);if(e!==void 0)n=xh[e],V(`WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.`,t,e);else throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`)}return x0(n)}var w0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function T0(e){return e.replace(w0,E0)}function E0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function ev(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var tv={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},nv={301:`ENVMAP_TYPE_CUBE`,302:`ENVMAP_TYPE_CUBE`,306:`ENVMAP_TYPE_CUBE_UV`},rv={302:`ENVMAP_MODE_REFRACTION`},iv={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function av(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return tv[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMap===!1?`ENVMAP_TYPE_CUBE`:nv[n.envMapMode]||`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:rv[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:iv[n.combine]||`ENVMAP_BLENDING_NONE`,f=function(e){let t=e.envMapCubeUVHeight;if(t===null)return null;let n=Math.log2(t)-2,r=1/t;return{texelWidth:1/(3*Math.max(2**n,112)),texelHeight:r,maxMip:n}}(n),p=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(_0).join(`
`),m=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),h=i.createProgram(),g,_,v=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(_0).join(`
`)).length>0&&(g+=`
`),(_=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m].filter(_0).join(`
`)).length>0&&(_+=`
`)):(g=[ev(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(_0).join(`
`),_=[ev(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,m,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,f?`#define CUBEUV_TEXEL_WIDTH `+f.texelWidth:``,f?`#define CUBEUV_TEXEL_HEIGHT `+f.texelHeight:``,f?`#define CUBEUV_MAX_MIP `+f.maxMip+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.numLightProbeGrids>0?`#define USE_LIGHT_PROBES_GRID`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:xh.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=h0[t];return n===void 0?(V(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,xh.colorspace_pars_fragment,function(e,t){let n=function(e){Tn._getMatrix(p0,Tn.workingColorSpace,e);let t=`mat3( ${p0.elements.map(e=>e.toFixed(4))} )`;switch(Tn.getTransfer(e)){case xt:return[t,`LinearTransferOETF`];case St:return[t,`sRGBTransferOETF`];default:return V(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(Tn.getLuminanceCoefficients(g0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${g0.x.toFixed(4)}, ${g0.y.toFixed(4)}, ${g0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(_0).join(`
`)),o=x0(o),o=v0(o,n),o=y0(o,n),s=x0(s),s=v0(s,n),s=y0(s,n),o=T0(o),s=T0(s),n.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+g,_=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+_);let y=v+g+o,b=v+_+s,x=u0(i,i.VERTEX_SHADER,y),S=u0(i,i.FRAGMENT_SHADER,b);i.attachShader(h,x),i.attachShader(h,S),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(h,0,`position`):i.bindAttribLocation(h,0,n.index0AttributeName),i.linkProgram(h);function C(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(h)||``,r=i.getShaderInfoLog(x)||``,a=i.getShaderInfoLog(S)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(h,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,h,x,S);else{let e=m0(i,x,`vertex`),n=m0(i,S,`fragment`);H(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(h,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):V(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:g},fragmentShader:{log:c,prefix:_}})}i.deleteShader(x),i.deleteShader(S),w=new l0(i,h),T=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,h)}let w;this.getUniforms=function(){return w===void 0&&C(this),w};let T;this.getAttributes=function(){return T===void 0&&C(this),T};let E=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return E===!1&&(E=i.getProgramParameter(h,d0)),E},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(h),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=f0++,this.cacheKey=t,this.usedTimes=1,this.program=h,this.vertexShader=x,this.fragmentShader=S,this}var ov=0,sv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new cv(e),t.set(e,n)),n}},cv=class{constructor(e){this.id=ov++,this.code=e,this.usedTimes=0}};function lv(e,t,n,r,i,a){let o=new wr,s=new sv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f=r.precision,p={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function m(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,h,g){var _;let v=u.fog,y=h.geometry,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,x=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,S=t.get(i.envMap||b,x),C=S&&S.mapping===306?S.image.height:null,w=p[i.type];i.precision!==null&&(f=r.getMaxPrecision(i.precision))!==i.precision&&V(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,f,`instead.`);let T=y.morphAttributes.position||y.morphAttributes.normal||y.morphAttributes.color,E=T===void 0?0:T.length,D=0,O,k,A,j;if(y.morphAttributes.position!==void 0&&(D=1),y.morphAttributes.normal!==void 0&&(D=2),y.morphAttributes.color!==void 0&&(D=3),w){let e=Sh[w];O=e.vertexShader,k=e.fragmentShader}else{O=i.vertexShader,k=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),A=e.id,j=t.id}let M=e.getRenderTarget(),N=e.state.buffers.depth.getReversed(),P=h.isInstancedMesh===!0,F=h.isBatchedMesh===!0,ee=!!i.map,I=!!i.matcap,te=!!S,ne=!!i.aoMap,re=!!i.lightMap,ie=!!i.bumpMap&&i.wireframe===!1,L=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.dispersion>0,fe=i.retroreflectivity>0,pe=i.iridescence>0,me=i.sheen>0,he=i.transmission>0,ge=le&&!!i.anisotropyMap,_e=ue&&!!i.clearcoatMap,ve=ue&&!!i.clearcoatNormalMap,ye=ue&&!!i.clearcoatRoughnessMap,be=pe&&!!i.iridescenceMap,xe=pe&&!!i.iridescenceThicknessMap,Se=me&&!!i.sheenColorMap,Ce=me&&!!i.sheenRoughnessMap,we=!!i.specularMap,Te=!!i.specularColorMap,Ee=!!i.specularIntensityMap,et=he&&!!i.transmissionMap,tt=he&&!!i.thicknessMap,nt=!!i.gradientMap,rt=!!i.alphaMap,it=i.alphaTest>0,at=!!i.alphaHash,ot=!!i.extensions,R=0;i.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(R=e.toneMapping);let st={shaderID:w,shaderType:i.type,shaderName:i.name,vertexShader:O,fragmentShader:k,defines:i.defines,customVertexShaderID:A,customFragmentShaderID:j,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:f,batching:F,batchingColor:F&&h._colorsTexture!==null,instancing:P,instancingColor:P&&h.instanceColor!==null,instancingMorph:P&&h.morphTexture!==null,outputColorSpace:M===null?e.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:Tn.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:ee,matcap:I,envMap:te,envMapMode:te&&S.mapping,envMapCubeUVHeight:C,aoMap:ne,lightMap:re,bumpMap:ie,normalMap:L,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:L&&i.normalMapType===1,normalMapTangentSpace:L&&i.normalMapType===0,packedNormalMap:L&&i.normalMapType===0&&((_=i.normalMap.format)===1030||_===37490||_===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:ge,clearcoat:ue,clearcoatMap:_e,clearcoatNormalMap:ve,clearcoatRoughnessMap:ye,dispersion:de,retroreflection:fe,iridescence:pe,iridescenceMap:be,iridescenceThicknessMap:xe,sheen:me,sheenColorMap:Se,sheenRoughnessMap:Ce,specularMap:we,specularColorMap:Te,specularIntensityMap:Ee,transmission:he,transmissionMap:et,thicknessMap:tt,gradientMap:nt,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:rt,alphaTest:it,alphaHash:at,combine:i.combine,mapUv:ee&&m(i.map.channel),aoMapUv:ne&&m(i.aoMap.channel),lightMapUv:re&&m(i.lightMap.channel),bumpMapUv:ie&&m(i.bumpMap.channel),normalMapUv:L&&m(i.normalMap.channel),displacementMapUv:ae&&m(i.displacementMap.channel),emissiveMapUv:oe&&m(i.emissiveMap.channel),metalnessMapUv:se&&m(i.metalnessMap.channel),roughnessMapUv:ce&&m(i.roughnessMap.channel),anisotropyMapUv:ge&&m(i.anisotropyMap.channel),clearcoatMapUv:_e&&m(i.clearcoatMap.channel),clearcoatNormalMapUv:ve&&m(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ye&&m(i.clearcoatRoughnessMap.channel),iridescenceMapUv:be&&m(i.iridescenceMap.channel),iridescenceThicknessMapUv:xe&&m(i.iridescenceThicknessMap.channel),sheenColorMapUv:Se&&m(i.sheenColorMap.channel),sheenRoughnessMapUv:Ce&&m(i.sheenRoughnessMap.channel),specularMapUv:we&&m(i.specularMap.channel),specularColorMapUv:Te&&m(i.specularColorMap.channel),specularIntensityMapUv:Ee&&m(i.specularIntensityMap.channel),transmissionMapUv:et&&m(i.transmissionMap.channel),thicknessMapUv:tt&&m(i.thicknessMap.channel),alphaMapUv:rt&&m(i.alphaMap.channel),vertexTangents:!!y.attributes.tangent&&(L||le),vertexNormals:!!y.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!y.attributes.color&&y.attributes.color.itemSize===4,pointsUvs:h.isPoints===!0&&!!y.attributes.uv&&(ee||rt),fog:!!v,useFog:i.fog===!0,fogExp2:!!v&&v.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||y.attributes.normal===void 0&&L===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:N,skinning:h.isSkinnedMesh===!0,hasPositionAttribute:y.attributes.position!==void 0,morphTargets:y.morphAttributes.position!==void 0,morphNormals:y.morphAttributes.normal!==void 0,morphColors:y.morphAttributes.color!==void 0,morphTargetsCount:E,morphTextureStride:D,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:g.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:R,decodeVideoTexture:ee&&i.map.isVideoTexture===!0&&Tn.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&Tn.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:ot&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(ot&&i.extensions.multiDraw===!0||F)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return st.vertexUv1s=c.has(1),st.vertexUv2s=c.has(2),st.vertexUv3s=c.has(3),c.clear(),st},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(n.push(t.precision),n.push(t.outputColorSpace),n.push(t.envMapMode),n.push(t.envMapCubeUVHeight),n.push(t.mapUv),n.push(t.alphaMapUv),n.push(t.lightMapUv),n.push(t.aoMapUv),n.push(t.bumpMapUv),n.push(t.normalMapUv),n.push(t.displacementMapUv),n.push(t.emissiveMapUv),n.push(t.metalnessMapUv),n.push(t.roughnessMapUv),n.push(t.anisotropyMapUv),n.push(t.clearcoatMapUv),n.push(t.clearcoatNormalMapUv),n.push(t.clearcoatRoughnessMapUv),n.push(t.iridescenceMapUv),n.push(t.iridescenceThicknessMapUv),n.push(t.sheenColorMapUv),n.push(t.sheenRoughnessMapUv),n.push(t.specularMapUv),n.push(t.specularColorMapUv),n.push(t.specularIntensityMapUv),n.push(t.transmissionMapUv),n.push(t.thicknessMapUv),n.push(t.combine),n.push(t.fogExp2),n.push(t.sizeAttenuation),n.push(t.morphTargetsCount),n.push(t.morphAttributeCount),n.push(t.numSunLights),n.push(t.numDirLights),n.push(t.numPointLights),n.push(t.numSpotLights),n.push(t.numSpotLightMaps),n.push(t.numHemiLights),n.push(t.numRectAreaLights),n.push(t.numSunLightShadows),n.push(t.numDirLightShadows),n.push(t.numPointLightShadows),n.push(t.numSpotLightShadows),n.push(t.numSpotLightShadowsWithMaps),n.push(t.numLightProbes),n.push(t.shadowMapType),n.push(t.toneMapping),n.push(t.numClippingPlanes),n.push(t.numClipIntersection),n.push(t.depthPacking),o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),n.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),n.push(o.mask),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=p[e.type],n;if(t){let e=Sh[t];n=bf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new av(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function uv(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function dv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function fv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function pv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||dv),r.length>1&&r.sort(t||fv),i.length>1&&i.sort(t||fv)}}}function mv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new pv,e.set(t,[i])):n>=r.length?(i=new pv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function hv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new K};break;case`SpotLight`:n={position:new W,direction:new W,color:new K,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new K,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new K,groundColor:new K};break;case`RectAreaLight`:n={color:new K,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}var gv=0;function _v(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function vv(e){let t=new hv,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new W);let i=new W,a=new G,o=new G;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(_v);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=J.LTC_FLOAT_1,r.rectAreaLTC2=J.LTC_FLOAT_2):(r.rectAreaLTC1=J.LTC_HALF_1,r.rectAreaLTC2=J.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=gv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function yv(e){let t=new vv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){n.push(e)},pushShadow:function(e){r.push(e)},pushLightProbeGrid:function(e){i.push(e)}}}function bv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new yv(e),t.set(n,[a])):r>=i.length?(a=new yv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var xv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Cv=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],wv=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Tv=new G,Ev=new W,ey=new W;function ty(e,t,n){let r=new cl,i=new U,a=new U,o=new lr,s=new ep,c=new tp,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new Cf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:xv,fragmentShader:Sv}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let h=new vo;h.setAttribute(`position`,new no(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new q(h,f),v=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let y=this.type;this.render=function(t,n,s){if(v.enabled===!1||v.autoUpdate===!1&&v.needsUpdate===!1||t.length===0)return;this.type===2&&(V(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let m=y!==this.type;m&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){V(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let h=d.getFrameExtents();i.multiply(h),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/h.x),i.x=a.x*h.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/h.y),i.y=a.y*h.y,d.mapSize.y=a.y));let _=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=_,d.map===null||m===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){V(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new dr(i.x,i.y,{format:ne,type:E,minFilter:g,magFilter:g,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new au(i.x,i.y,T),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=F,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=p,d.map.depthTexture.magFilter=p}else l.isPointLight?(d.map=new Sg(i.x),d.map.depthTexture=new ou(i.x,w)):(d.map=new dr(i.x,i.y),d.map.depthTexture=new au(i.x,i.y,w)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=F,this.type===1?(d.map.depthTexture.compareFunction=_?518:515,d.map.depthTexture.minFilter=g,d.map.depthTexture.magFilter=g):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=p,d.map.depthTexture.magFilter=p);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let v=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);for(let t=0;t<v;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),Ev.setFromMatrixPosition(l.matrixWorld),e.position.copy(Ev),ey.copy(e.position),ey.add(Cv[t]),e.up.copy(wv[t]),e.lookAt(ey),e.updateMatrixWorld(),n.makeTranslation(-Ev.x,-Ev.y,-Ev.z),Tv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Tv,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),S(n,s,i,l,this.type)}d.isPointLightShadow!==!0&&this.type===3&&b(d,s),d.needsUpdate=!1}y=this.type,v.needsUpdate=!1,e.setRenderTarget(c,l,d)};function b(n,r){let a=t.update(_);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,m.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),n.mapPass===null?n.mapPass=new dr(i.x,i.y,{format:ne,type:E}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,_,null),m.uniforms.shadow_pass.value=n.mapPass.texture,m.uniforms.resolution.value.set(n.map.width,n.map.height),m.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,m,_,null)}function x(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,C)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function S(n,i,a,o,s){if(n.visible===!1)return;if(n.layers.test(i.layers)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&s===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),c=n.material;if(Array.isArray(c)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=c[u.materialIndex];if(d&&d.visible){let t=x(n,d,o,s);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(c.visible){let t=x(n,c,o,s);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let c=n.children;for(let e=0,t=c.length;e<t;e++)S(c[e],i,a,o,s)}function C(e){e.target.removeEventListener(`dispose`,C);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function ny(e,t){let n=new function(){let t=!1,n=new lr,r=null,i=new lr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?ie(e.DEPTH_TEST):L(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=an[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?ie(e.STENCIL_TEST):L(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a=new WeakMap,o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),ee=e.getParameter(e.VIEWPORT),I=new lr().fromArray(F),te=new lr().fromArray(ee);function ne(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let re={};re[e.TEXTURE_2D]=ne(e.TEXTURE_2D,e.TEXTURE_2D,1),re[e.TEXTURE_CUBE_MAP]=ne(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[e.TEXTURE_2D_ARRAY]=ne(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),re[e.TEXTURE_3D]=ne(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),ie(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),ie(e.CULL_FACE),se(0);function ie(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function L(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(L(e.BLEND),p=!1);else if(p===!1&&(ie(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:H(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:H(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:H(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:H(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a=a||n,o=o||r,s=s||i,(n!==h||a!==v)&&(e.blendEquationSeparate(ae[n],ae[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?L(e.CULL_FACE):(ie(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(ie(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n),e.polygonOffset(n,i))):L(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:ie,disable:L,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?L(e.CULL_FACE):ie(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?ie(e.SAMPLE_ALPHA_TO_COVERAGE):L(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?ie(e.SCISSOR_TEST):L(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||re[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),r.set(t,i))},uniformBlockBinding:function(t,n){let r=o.get(n).get(t);a.get(n)!==r&&(e.uniformBlockBinding(n,r,t.__bindingPointIndex),a.set(n,r))},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){H(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){H(`WebGLState:`,e)}},scissor:function(t){I.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),I.copy(t))},viewport:function(t){te.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),te.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new K(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,I.set(0,0,e.canvas.width,e.canvas.height),te.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function ry(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new U,y=new WeakMap,b=new Set,x,S=new WeakMap,C=!1;try{C=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function w(e,t){return C?new OffscreenCanvas(e,t):Et(`canvas`)}function T(e,t,n){let r=1,i=ge(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);x===void 0&&(x=w(n,a));let o=t?w(n,a):x;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),V(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&V(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function E(e){return e.generateMipmaps}function D(t){e.generateMipmap(t)}function O(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function k(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];V(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||V(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?xt:Tn.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function A(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,V(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function j(e,t){return E(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps!==void 0&&e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function M(e){let t=e.target;t.removeEventListener(`dispose`,M),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=S.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&P(e),Object.keys(i).length===0&&S.delete(n)}r.remove(e)}(t),t.isVideoTexture&&y.delete(t),t.isHTMLTexture&&b.delete(t)}function N(t){let n=t.target;n.removeEventListener(`dispose`,N),function(t){let n=r.get(t);if(t.depthTexture&&(t.depthTexture.dispose(),r.remove(t.depthTexture)),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let i=t.textures;for(let t=0,n=i.length;t<n;t++){let n=r.get(i[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(i[t])}r.remove(t)}(n)}function P(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=S.get(i);delete a[n.__cacheKey],o.memory.textures--}let F=0;function I(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;y.get(e)!==t&&(y.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)V(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)V(`WebGLRenderer: Texture marked for update but image is incomplete`);else{oe(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}let te={[u]:e.REPEAT,[d]:e.CLAMP_TO_EDGE,[f]:e.MIRRORED_REPEAT},ne={[p]:e.NEAREST,[m]:e.NEAREST_MIPMAP_NEAREST,[h]:e.NEAREST_MIPMAP_LINEAR,[g]:e.LINEAR,[_]:e.LINEAR_MIPMAP_NEAREST,[v]:e.LINEAR_MIPMAP_LINEAR},re={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function ie(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&V(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,te[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,te[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,te[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ne[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ne[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,re[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function L(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,M));let i=n.source,a=S.get(i);a===void 0&&(a={},S.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&P(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ae(e,t,n){return Math.floor(Math.floor(e/n)/t)}function oe(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=L(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let d=r.get(u);if(u.version!==d.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=Tn.getPrimaries(Tn.workingColorSpace),r=o.colorSpace===``?null:Tn.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=T(o.image,!1,i.maxTextureSize);t=he(o,t);let r=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=k(o.internalFormat,r,f,o.normalized,o.colorSpace,o.isVideoTexture);ie(c,o);let m,h=o.mipmaps,g=o.isVideoTexture!==!0,_=d.__version===void 0||l===!0,v=u.dataReady,y=j(o,t);if(o.isDepthTexture)p=A(o.format===ee,o.type),_&&(g?n.texStorage2D(e.TEXTURE_2D,1,p,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,null));else if(o.isDataTexture){if(h.length>0){g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data);o.generateMipmaps=!1}else g?(_&&n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height),v&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ae(n.start,r.width,4),c=ae(t.start,r.width,4);n.start<=i+1&&a===c&&ae(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,t,r,f)):n.texImage2D(e.TEXTURE_2D,0,p,t.width,t.height,0,r,f,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){g&&_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,h[0].width,h[0].height,t.depth);for(let i=0,a=h.length;i<a;i++)if(m=h[i],o.format!==1023){if(r!==null){if(g){if(v){if(o.layerUpdates.size>0){let t=vh(m.width,m.height,o.format,o.type);for(let a of o.layerUpdates){let o=m.data.subarray(a*t/m.data.BYTES_PER_ELEMENT,(a+1)*t/m.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,m.width,m.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,m.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,m.data,0,0)}else V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else g?v&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,m.width,m.height,t.depth,r,f,m.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,p,m.width,m.height,t.depth,0,r,f,m.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{g&&_&&n.texStorage2D(e.TEXTURE_2D,y,p,h[0].width,h[0].height);for(let t=0,i=h.length;t<i;t++)m=h[t],o.format===1023?g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,f,m.data):n.texImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,r,f,m.data):r===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):g?v&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,m.width,m.height,r,m.data):n.compressedTexImage2D(e.TEXTURE_2D,t,p,m.width,m.height,0,m.data)}}else if(o.isDataArrayTexture){if(g){if(_&&n.texStorage3D(e.TEXTURE_2D_ARRAY,y,p,t.width,t.height,t.depth),v){if(o.layerUpdates.size>0){let i=vh(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,f,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,p,t.width,t.height,t.depth,0,r,f,t.data)}else if(o.isData3DTexture)g?(_&&n.texStorage3D(e.TEXTURE_3D,y,p,t.width,t.height,t.depth),v&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,f,t.data)):n.texImage3D(e.TEXTURE_3D,0,p,t.width,t.height,t.depth,0,r,f,t.data);else if(o.isFramebufferTexture){if(_){if(g)n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<y;t++)n.texImage2D(e.TEXTURE_2D,t,p,i,a,0,r,f,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),b.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of b)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(h.length>0){if(g&&_){let t=ge(h[0]);n.texStorage2D(e.TEXTURE_2D,y,p,t.width,t.height)}for(let t=0,i=h.length;t<i;t++)m=h[t],g?v&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,f,m):n.texImage2D(e.TEXTURE_2D,t,p,r,f,m);o.generateMipmaps=!1}else if(g){if(_){let r=ge(t);n.texStorage2D(e.TEXTURE_2D,y,p,r.width,r.height)}v&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,f,t)}else n.texImage2D(e.TEXTURE_2D,0,p,r,f,t);E(o)&&D(c),d.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function se(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=k(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,pe(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ce(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=A(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=k(o.internalFormat,c,l,o.normalized,o.colorSpace);me(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,pe(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,pe(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function le(t,i,o){let c=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let l=r.get(i.depthTexture);if(l.__renderTarget=i,l.__webglTexture&&i.depthTexture.image.width===i.width&&i.depthTexture.image.height===i.height||(i.depthTexture.image.width=i.width,i.depthTexture.image.height=i.height,i.depthTexture.needsUpdate=!0),c){if(l.__webglInit===void 0&&(l.__webglInit=!0,i.depthTexture.addEventListener(`dispose`,M)),l.__webglTexture===void 0){l.__webglTexture=e.createTexture(),n.bindTexture(e.TEXTURE_CUBE_MAP,l.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i.depthTexture);let t=a.convert(i.depthTexture.format),r=a.convert(i.depthTexture.type),o;i.depthTexture.format===1026?o=e.DEPTH_COMPONENT24:i.depthTexture.format===1027&&(o=e.DEPTH24_STENCIL8);for(let n=0;n<6;n++)e.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0,o,i.width,i.height,0,t,r,null)}}else I(i.depthTexture,0);let u=l.__webglTexture,d=pe(i),f=c?e.TEXTURE_CUBE_MAP_POSITIVE_X+o:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)me(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function ue(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)le(i.__webglFramebuffer[e],t,e);else{let e=t.texture.mipmaps;e&&e.length>0?le(i.__webglFramebuffer[0],t,0):le(i.__webglFramebuffer,t,0)}}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ce(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else{let r=t.texture.mipmaps;if(r&&r.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ce(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}}n.bindFramebuffer(e.FRAMEBUFFER,null)}let de=[],fe=[];function pe(e){return Math.min(i.maxSamples,e.samples)}function me(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function he(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(Tn.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&V(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):H(`WebGLTextures: Unsupported texture color space:`,n)),t}function ge(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=F;return e>=i.maxTextures&&V(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),F+=1,e},this.resetTextureUnits=function(){F=0},this.getTextureUnits=function(){return F},this.setTextureUnits=function(e){F=e},this.setTexture2D=I,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?oe(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=function(t,o){let s=r.get(t);t.isCubeDepthTexture!==!0&&t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=L(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=Tn.getPrimaries(Tn.workingColorSpace),r=o.colorSpace===``?null:Tn.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=T(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=he(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),v=k(o.internalFormat,g,_,o.normalized,o.colorSpace),y=o.isVideoTexture!==!0,b=u.__version===void 0||c===!0,x=l.dataReady,S=j(o,h),C;if(ie(e.TEXTURE_CUBE_MAP,o),f){y&&b&&n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,h.width,h.height);for(let t=0;t<6;t++){C=m[t].mipmaps;for(let r=0;r<C.length;r++){let i=C[r];o.format===1023?y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,g,_,i.data):g===null?V(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):y?x&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,v,i.width,i.height,0,i.data)}}}else{if(C=o.mipmaps,y&&b){C.length>0&&S++;let t=ge(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,S,v,t.width,t.height)}for(let t=0;t<6;t++)if(p){y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<C.length;r++){let i=C[r].image[t].image;y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,i.width,i.height,0,g,_,i.data)}}else{y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,v,g,_,m[t]);for(let r=0;r<C.length;r++){let i=C[r];y?x&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,v,g,_,i.image[t])}}}E(o)&&D(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)},this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&se(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&ue(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,N);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps&&i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&me(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=k(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=pe(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ce(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),ie(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps&&i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)se(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);E(i)&&D(e.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),ie(c,a),se(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),E(a)&&D(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),ie(r,i),i.mipmaps&&i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)se(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else se(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);E(i)&&D(r),n.unbindTexture()}t.depthBuffer&&ue(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(E(a)){let t=O(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),D(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(me(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer);let f=t.texture.mipmaps;f&&f.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(de.length=0,fe.length=0,de.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&(de.push(l),fe.push(l),e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,fe)),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,de))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=ue,this.setupFrameBufferTexture=se,this.useMultisampledRTT=me,this.isReversedDepthBuffer=function(){return n.buffers.depth.getReversed()}}function iy(e,t){return{convert:function(n,r=``){let i,a=Tn.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ay=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oy=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,sy=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new su(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Cf({vertexShader:ay,fragmentShader:oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new q(new pf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},cy=class extends on{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new sy,g={},_=t.getContextAttributes(),v=null,b=null,x=[],S=[],C=new U,T=null,E=null,D=new xm;D.viewport=new lr;let O=new xm;O.viewport=new lr;let A=[D,O],j=new ch,M=null,N=null;function I(e){let t=S.indexOf(e.inputSource);if(t===-1)return;let n=x[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function te(){r.removeEventListener(`select`,I),r.removeEventListener(`selectstart`,I),r.removeEventListener(`selectend`,I),r.removeEventListener(`squeeze`,I),r.removeEventListener(`squeezestart`,I),r.removeEventListener(`squeezeend`,I),r.removeEventListener(`end`,te),r.removeEventListener(`inputsourceschange`,ne);for(let e=0;e<x.length;e++){let t=S[e];t!==null&&(S[e]=null,x[e].disconnect(t))}M=null,N=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,b=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(C.width,C.height,!1),E!==null){let e=E.camera;e.fov=E.fov,e.zoom=E.zoom,e.updateProjectionMatrix(),E=null}n.dispatchEvent({type:`sessionend`})}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=x[e];return t===void 0&&(t=new gi,x[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=x[e];return t===void 0&&(t=new gi,x[e]=t),t.getGripSpace()},this.getHand=function(e){let t=x[e];return t===void 0&&(t=new gi,x[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&V(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,I),r.addEventListener(`selectstart`,I),r.addEventListener(`selectend`,I),r.addEventListener(`squeeze`,I),r.addEventListener(`squeezestart`,I),r.addEventListener(`squeezeend`,I),r.addEventListener(`end`,te),r.addEventListener(`inputsourceschange`,ne),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(C),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ee:F,a=_.stencil?k:w);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),b=new dr(d.textureWidth,d.textureHeight,{format:P,type:y,depthTexture:new au(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new dr(f.framebufferWidth,f.framebufferHeight,{format:P,type:y,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function ne(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=S.indexOf(n);r>=0&&(S[r]=null,x[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=S.indexOf(n);if(r===-1){for(let e=0;e<x.length;e++)if(e>=S.length){S.push(n),r=e;break}else if(S[e]===null){S[e]=n,r=e;break}if(r===-1)break}let i=x[r];i&&i.connect(n)}}let re=new W,ie=new W;function L(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),j.near=O.near=D.near=t,j.far=O.far=D.far=n,(M!==j.near||N!==j.far)&&(r.updateRenderState({depthNear:j.near,depthFar:j.far}),M=j.near,N=j.far),j.layers.mask=e.layers.mask|6,D.layers.mask=j.layers.mask&-5,O.layers.mask=j.layers.mask&-3;let i=e.parent,a=j.cameras;L(j,i);for(let e=0;e<a.length;e++)L(a[e],i);a.length===2?function(e,t,n){re.setFromMatrixPosition(t.matrixWorld),ie.setFromMatrixPosition(n.matrixWorld);let r=re.distanceTo(ie),i=t.projectionMatrix.elements,a=n.projectionMatrix.elements,o=i[14]/(i[10]-1),s=i[14]/(i[10]+1),c=(i[9]+1)/i[5],l=(i[9]-1)/i[5],u=(i[8]-1)/i[0],d=(a[8]+1)/a[0],f=o*u,p=o*d,m=r/(-u+d),h=m*-u;if(t.matrixWorld.decompose(e.position,e.quaternion,e.scale),e.translateX(h),e.translateZ(m),e.matrixWorld.compose(e.position,e.quaternion,e.scale),e.matrixWorldInverse.copy(e.matrixWorld).invert(),i[10]===-1)e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse);else{let t=o+m,n=s+m,i=f-h,a=p+(r-h),u=c*s/n*t,d=l*s/n*t;e.projectionMatrix.makePerspective(i,a,u,d,t,n),e.projectionMatrixInverse.copy(e.projectionMatrix).invert()}}(j,D,O):j.projectionMatrix.copy(D.projectionMatrix),E===null&&e.isPerspectiveCamera&&(E={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=un*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,j,i)},this.getCamera=function(){return j},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(j)},this.getCameraTexture=function(e){return g[e]};let ae=null,oe=new yh;oe.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(b,f.framebuffer),e.setRenderTarget(b));let i=!1;t.length!==j.cameras.length&&(j.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(b,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(b))}let o=A[n];o===void 0&&(o=new xm,o.layers.enable(n),o.viewport=new lr,A[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(j.matrix.copy(o.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale)),i===!0&&j.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new su,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<x.length;e++){let t=S[e],n=x[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ae&&ae(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ae=e},this.dispose=function(){}}},ly=new G,uy=new xn;uy.set(-1,0,0,0,1,0,0,0,1);function dy(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(ly.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(uy),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,yf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessRange[0],e.iridescenceThicknessMaximum.value=t.iridescenceThicknessRange[1],t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function fy(e,t,n,r){let i={},a={},o=[],s=e.getParameter(e.MAX_UNIFORM_BUFFER_BINDINGS);function c(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(r[a]===void 0)return r[a]=typeof i==`number`||typeof i==`boolean`?i:ArrayBuffer.isView(i)?i.slice():i.clone(),!0;{let e=r[a];if(typeof i==`number`||typeof i==`boolean`){if(e!==i)return r[a]=i,!0}else if(ArrayBuffer.isView(i))return!0;else if(e.equals(i)===!1)return e.copy(i),!0}return!1}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=u(i);l(i,t.__data,e),typeof i!=`number`&&typeof i!=`boolean`&&!i.isMatrix3&&!ArrayBuffer.isView(i)&&(e+=a.storage/Float32Array.BYTES_PER_ELEMENT)}}else l(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function l(e,t,n){typeof e==`number`||typeof e==`boolean`?t[0]=e:e.isMatrix3?(t[0]=e.elements[0],t[1]=e.elements[1],t[2]=e.elements[2],t[3]=0,t[4]=e.elements[3],t[5]=e.elements[4],t[6]=e.elements[5],t[7]=0,t[8]=e.elements[6],t[9]=e.elements[7],t[10]=e.elements[8],t[11]=0):ArrayBuffer.isView(e)?t.set(new e.constructor(e.buffer,e.byteOffset,t.length)):e.toArray(t,n)}function u(e){let t={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(t.boundary=4,t.storage=4):e.isVector2?(t.boundary=8,t.storage=8):e.isVector3||e.isColor?(t.boundary=16,t.storage=12):e.isVector4?(t.boundary=16,t.storage=16):e.isMatrix3?(t.boundary=48,t.storage=48):e.isMatrix4?(t.boundary=64,t.storage=64):e.isTexture?V(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(t.boundary=16,t.storage=e.byteLength):V(`WebGLRenderer: Unsupported uniform value type.`,e),t}function d(t){let n=t.target;n.removeEventListener(`dispose`,d);let r=o.indexOf(n.__bindingPointIndex);o.splice(r,1),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n)},update:function(n,l){let f=i[n.id];f===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let e=0,t=r.length;e<t;e++){let t=r[e],i=Array.isArray(t.value)?t.value:[t.value];for(let e=0,r=i.length;e<r;e++){let r=u(i[e]),a=n%16,o=a%r.boundary,s=a+o;n+=o,s!==0&&16-s<r.storage&&(n+=16-s),t.__data=new Float32Array(r.storage/Float32Array.BYTES_PER_ELEMENT),t.__offset=n,n+=r.storage}}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),f=function(t){let n=function(){for(let e=0;e<s;e++)if(o.indexOf(e)===-1)return o.push(e),e;return H(`WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached.`),0}();t.__bindingPointIndex=n;let r=e.createBuffer(),i=t.__size,a=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,r),e.bufferData(e.UNIFORM_BUFFER,i,a),e.bindBuffer(e.UNIFORM_BUFFER,null),e.bindBufferBase(e.UNIFORM_BUFFER,n,r),r}(n),i[n.id]=f,n.addEventListener(`dispose`,d));let p=l.program;r.updateUBOMapping(n,p);let m=t.render.frame;a[n.id]!==m&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)c(t[n],e,n,a);else c(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=m)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);o=[],i={},a={}}}}var py=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),my=null,hy=class{constructor(e={}){let{canvas:t=function(){let e=Et(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:f=!1,outputBufferType:p=y}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);m=n.getContextAttributes().alpha}else m=a;let h=p,_=new Set([ie,re,te]),b=new Set([y,w,S,k,D,O]),x=new Uint32Array(4),C=new Int32Array(4),T=new W,A=null,j=null,M=[],N=[],P=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let F=this,ee=!1,I=null,L=null,ae=null,oe=null;this._outputColorSpace=yt;let se=0,ce=0,le=null,ue=-1,de=null,fe=new lr,pe=new lr,me=null,he=new K(0),ge=0,_e=t.width,ve=t.height,ye=1,be=null,xe=null,Se=new lr(0,0,_e,ve),Ce=new lr(0,0,_e,ve),we=!1,Te=new cl,Ee=!1,et=!1,tt=new G,nt=new W,rt=new lr,it={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},at=!1;function ot(){return le===null?ye:1}let R=n;function st(e,n){return t.getContext(e,n)}let ct,lt,z,ut,B,dt,ft,pt,mt,ht,gt,_t,vt,bt,xt,St,Ct,wt,en,nn,rn,an,on;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r186`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),R===null){let t=`webgl2`;if((R=st(t,e))===null)throw st(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}sn()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),H(`WebGLRenderer: `+e.message),e}function sn(){ct=new wg(R),ct.init(),rn=new iy(R,ct),lt=new ng(R,ct,e,rn),z=new ny(R,ct),lt.reversedDepthBuffer&&f&&z.buffers.depth.setReversed(!0),L=R.createFramebuffer(),ae=R.createFramebuffer(),oe=R.createFramebuffer(),ut=new e_(R),B=new uv,dt=new ry(R,ct,z,B,lt,rn,ut),ft=new Cg(F),pt=new bh(R),an=new eg(R,pt),mt=new Tg(R,pt,ut,an),ht=new n_(R,mt,pt,an,ut),wt=new t_(R,lt,dt),xt=new rg(B),gt=new lv(F,ft,ct,lt,an,xt),_t=new dy(F,B),vt=new mv,bt=new bv(ct),Ct=new Eh(F,ft,z,ht,m,s),St=new ty(F,ht,lt),on=new fy(R,ut,lt,z),en=new tg(R,ct,ut),nn=new Eg(R,ct,ut),ut.programs=gt.programs,F.capabilities=lt,F.extensions=ct,F.properties=B,F.renderLists=vt,F.shadowMap=St,F.state=z,F.info=ut}h!==1009&&(P=new i_(h,t.width,t.height,o,r,i));let cn=new cy(F,R);function ln(e){e.preventDefault(),tn(`WebGLRenderer: Context Lost.`),ee=!0}function un(){tn(`WebGLRenderer: Context Restored.`),ee=!1;let e=ut.autoReset,t=St.enabled,n=St.autoUpdate,r=St.needsUpdate,i=St.type;sn(),ut.autoReset=e,St.enabled=t,St.autoUpdate=n,St.needsUpdate=r,St.type=i}function dn(e){H(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){gt.releaseProgram(e)}),e.isShaderMaterial&&gt.releaseShaderCache(e))})(e),B.remove(e)}(t)}function pn(e,t,n,r){I!==null&&e.isNodeMaterial&&I.setObject(r,e),Ee===!0&&xt.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,Sn(e,t,r),e.side=0,e.needsUpdate=!0,Sn(e,t,r),e.side=2):Sn(e,t,r)}this.xr=cn,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ct.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ye},this.setPixelRatio=function(e){e!==void 0&&(ye=e,this.setSize(_e,ve,!1))},this.getSize=function(e){return e.set(_e,ve)},this.setSize=function(e,n,r=!0){cn.isPresenting?V(`WebGLRenderer: Can't change size while VR device is presenting.`):(_e=e,ve=n,t.width=Math.floor(e*ye),t.height=Math.floor(n*ye),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),P!==null&&P.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(_e*ye,ve*ye).floor()},this.setDrawingBufferSize=function(e,n,r){_e=e,ve=n,ye=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(h===1009)H(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){V(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}P.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(fe)},this.getViewport=function(e){return e.copy(Se)},this.setViewport=function(e,t,n,r){e.isVector4?Se.set(e.x,e.y,e.z,e.w):Se.set(e,t,n,r),z.viewport(fe.copy(Se).multiplyScalar(ye).round())},this.getScissor=function(e){return e.copy(Ce)},this.setScissor=function(e,t,n,r){e.isVector4?Ce.set(e.x,e.y,e.z,e.w):Ce.set(e,t,n,r),z.scissor(pe.copy(Ce).multiplyScalar(ye).round())},this.getScissorTest=function(){return we},this.setScissorTest=function(e){z.setScissorTest(we=e)},this.setOpaqueSort=function(e){be=e},this.setTransparentSort=function(e){xe=e},this.getClearColor=function(e){return e.copy(Ct.getClearColor())},this.setClearColor=function(){Ct.setClearColor(...arguments)},this.getClearAlpha=function(){return Ct.getClearAlpha()},this.setClearAlpha=function(){Ct.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(le!==null){let t=le.texture.format;e=_.has(t)}if(e){let e=le.texture.type,t=b.has(e),n=Ct.getClearColor(),r=Ct.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(x[0]=i,x[1]=a,x[2]=o,x[3]=r,R.clearBufferuiv(R.COLOR,0,x)):(C[0]=i,C[1]=a,C[2]=o,C[3]=r,R.clearBufferiv(R.COLOR,0,C))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),I=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),Ct.dispose(),vt.dispose(),bt.dispose(),B.dispose(),ft.dispose(),ht.dispose(),an.dispose(),on.dispose(),gt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,hn),cn.removeEventListener(`sessionend`,gn),_n.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=it);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=it),dt.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=le===null?F.outputColorSpace:le.isXRRenderTarget===!0?le.texture.colorSpace:Tn.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ft.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,f=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),p=!!n.morphAttributes.position,m=!!n.morphAttributes.normal,h=!!n.morphAttributes.color,_=0;r.toneMapped&&(le===null||le.isXRRenderTarget===!0)&&(_=F.toneMapping);let v=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,y=v===void 0?0:v.length,b=B.get(r),x=j.state.lights;if(Ee===!0&&(et===!0||e!==de)){let t=e===de&&r.id===ue;xt.setState(r,e,t)}let S=!1;r.version===b.__version?b.needsLights&&b.lightsStateVersion!==x.state.version?S=!0:b.outputColorSpace===s?i.isBatchedMesh&&b.batching===!1||!i.isBatchedMesh&&b.batching===!0||i.isBatchedMesh&&b.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&b.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&b.instancing===!1||!i.isInstancedMesh&&b.instancing===!0||i.isSkinnedMesh&&b.skinning===!1||!i.isSkinnedMesh&&b.skinning===!0||i.isInstancedMesh&&b.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&b.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&b.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&b.instancingMorph===!1&&i.morphTexture!==null?S=!0:b.envMap===l?r.fog===!0&&b.fog!==a||b.numClippingPlanes!==void 0&&(b.numClippingPlanes!==xt.numPlanes||b.numIntersection!==xt.numIntersection)?S=!0:b.vertexAlphas===u&&b.vertexTangents===f&&b.morphTargets===p&&b.morphNormals===m&&b.morphColors===h&&b.toneMapping===_&&b.morphTargetsCount===y?!!b.lightProbeGrid!=j.state.lightProbeGridArray.length>0&&(S=!0):S=!0:S=!0:S=!0:(S=!0,b.__version=r.version);let C=b.currentProgram;S===!0&&(C=Sn(r,t,i),I&&r.isNodeMaterial&&I.onUpdateProgram(r,C,b));let w=!1,D=!1,O=!1,k=C.getUniforms(),A=b.uniforms;if(z.useProgram(C.program)&&(O=D=w=!0),r.id!==ue&&(ue=r.id,D=!0),b.needsLights){let e=function(e,t){if(e.length===0)return null;if(e.length===1)return e[0].texture===null?null:e[0];T.setFromMatrixPosition(t.matrixWorld);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n.texture!==null&&n.boundingBox.containsPoint(T))return n}return null}(j.state.lightProbeGridArray,i);b.lightProbeGrid!==e&&(b.lightProbeGrid=e,D=!0)}if(w||de!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),k.setValue(R,`projectionMatrix`,e.projectionMatrix),k.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=k.map.cameraPosition;t!==void 0&&t.setValue(R,nt.setFromMatrixPosition(e.matrixWorld)),lt.logarithmicDepthBuffer&&k.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&k.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),de!==e&&(de=e,O=D=!0)}if(b.needsLights&&(x.state.sunShadowMap.length>0&&k.setValue(R,`sunShadowMap`,x.state.sunShadowMap,dt),x.state.directionalShadowMap.length>0&&k.setValue(R,`directionalShadowMap`,x.state.directionalShadowMap,dt),x.state.spotShadowMap.length>0&&k.setValue(R,`spotShadowMap`,x.state.spotShadowMap,dt),x.state.pointShadowMap.length>0&&k.setValue(R,`pointShadowMap`,x.state.pointShadowMap,dt)),i.isSkinnedMesh){k.setOptional(R,i,`bindMatrix`),k.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),k.setValue(R,`boneTexture`,e.boneTexture,dt))}i.isBatchedMesh&&(k.setOptional(R,i,`batchingTexture`),k.setValue(R,`batchingTexture`,i._matricesTexture,dt),k.setOptional(R,i,`batchingIdTexture`),k.setValue(R,`batchingIdTexture`,i._indirectTexture,dt),k.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&k.setValue(R,`batchingColorTexture`,i._colorsTexture,dt));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&wt.update(i,n,C),(D||b.receiveShadow!==i.receiveShadow)&&(b.receiveShadow=i.receiveShadow,k.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(A.envMapIntensity.value=t.environmentIntensity),A.dfgLUT!==void 0&&(A.dfgLUT.value=(my===null&&(my=new yc(py,16,16,ne,E),my.name=`DFG_LUT`,my.minFilter=g,my.magFilter=g,my.wrapS=d,my.wrapT=d,my.generateMipmaps=!1,my.needsUpdate=!0),my)),D){if(k.setValue(R,`toneMappingExposure`,F.toneMappingExposure),b.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(A,O),a&&r.fog===!0&&_t.refreshFogUniforms(A,a),_t.refreshMaterialUniforms(A,r,ye,ve,j.state.transmissionRenderTarget[e.id]),b.needsLights&&b.lightProbeGrid){let e=b.lightProbeGrid;A.probesSH.value=e.texture,A.probesMin.value.copy(e.boundingBox.min),A.probesMax.value.copy(e.boundingBox.max),A.probesResolution.value.copy(e.resolution)}l0.upload(R,Cn(b),A,dt)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(l0.upload(R,Cn(b),A,dt),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&k.setValue(R,`center`,i.center),k.setValue(R,`modelViewMatrix`,i.modelViewMatrix),k.setValue(R,`normalMatrix`,i.normalMatrix),k.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];on.update(n,C),on.bind(n,C)}}return C}(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=mt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,f=n.attributes.position,p=u.start*l,m=(u.start+u.count)*l;a!==null&&(p=Math.max(p,a.start*l),m=Math.min(m,(a.start+a.count)*l)),c===null?f!=null&&(p=Math.max(p,0),m=Math.min(m,f.count)):(p=Math.max(p,0),m=Math.min(m,c.count));let h=m-p;if(h<0||h===1/0)return;an.setup(i,r,s,n,c);let _,v=en;if(c!==null&&(_=pt.get(c),(v=nn).setIndex(_)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*ot()),v.setMode(R.LINES)):v.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*ot()),i.isLineSegments?v.setMode(R.LINES):i.isLineLoop?v.setMode(R.LINE_LOOP):v.setMode(R.LINE_STRIP)}else i.isPoints?v.setMode(R.POINTS):i.isSprite&&v.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(ct.get(`WEBGL_multi_draw`))v.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?pt.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),v.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)v.renderInstances(p,h,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);v.renderInstances(p,h,t)}else v.render(p,h)},this.compile=function(e,t,n=null){n===null&&(n=e),I!==null&&I.renderStart(e,t,n),j=bt.get(n),j.init(t),N.push(j),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(j.pushLight(e),e.castShadow&&j.pushShadow(e))}),j.setupLights(),I!==null&&I.updateLights(j.state.lightsArray),et=this.localClippingEnabled,(Ee=xt.init(this.clippingPlanes,et))===!0&&xt.setGlobalState(this.clippingPlanes,t),I!==null&&St.render(j.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];pn(o,n,t,e),r.add(o)}else pn(i,n,t,e),r.add(i)}}),j=N.pop(),I!==null&&I.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ct.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let mn=null;function hn(){_n.stop()}function gn(){_n.start()}let _n=new yh;function U(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLightProbeGrid)j.pushLightProbeGrid(e);else if(e.isLight)j.pushLight(e),e.castShadow&&j.pushShadow(e);else if(e.isSprite){if(!e.frustumCulled||e.intersectsFrustum(Te)){r&&rt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(tt);let i=ht.update(e),a=e.material;a.visible&&A.push(e,i,a,n,rt.z,null,t)}}else if((e.isMesh||e.isLine||e.isPoints)&&(!e.frustumCulled||e.intersectsFrustum(Te))){let i=ht.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),rt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),rt.copy(e.boundingSphere.center)),rt.applyMatrix4(e.matrixWorld).applyMatrix4(tt)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&A.push(e,i,c,n,rt.z,s,t)}}else a.visible&&A.push(e,i,a,n,rt.z,null,t)}}let i=e.children;for(let e=0,a=i.length;e<a;e++)U(i[e],t,n,r)}function vn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;j.setupLightsView(n),Ee===!0&&xt.setGlobalState(F.clippingPlanes,n),r&&z.viewport(fe.copy(r)),i.length>0&&bn(i,t,n),a.length>0&&bn(a,t,n),o.length>0&&bn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function yn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(j.state.transmissionRenderTarget[r.id]===void 0){let e=ct.has(`EXT_color_buffer_half_float`)||ct.has(`EXT_color_buffer_float`);j.state.transmissionRenderTarget[r.id]=new dr(1,1,{generateMipmaps:!0,type:e?E:y,minFilter:v,samples:Math.max(4,lt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Tn.workingColorSpace})}let a=j.state.transmissionRenderTarget[r.id],o=r.viewport||fe;a.setSize(o.z*F.transmissionResolutionScale,o.w*F.transmissionResolutionScale);let s=F.getRenderTarget(),c=F.getActiveCubeFace(),l=F.getActiveMipmapLevel();F.setRenderTarget(a),F.getClearColor(he),(ge=F.getClearAlpha())<1&&F.setClearColor(0xffffff,.5),F.clear(),at&&Ct.render(n);let u=F.toneMapping;F.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),j.setupLightsView(r),Ee===!0&&xt.setGlobalState(F.clippingPlanes,r),bn(e,n,r),dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a),ct.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,xn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(dt.updateMultisampleRenderTarget(a),dt.updateRenderTargetMipmap(a))}F.setRenderTarget(s,c,l),F.setClearColor(he,ge),d!==void 0&&(r.viewport=d),F.toneMapping=u}function bn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&xn(o,t,n,s,l,c)}}function xn(e,t,n,r,i,a){I!==null&&i.isNodeMaterial&&I.setObject(e,i),e.onBeforeRender(F,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(F,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,F.renderBufferDirect(n,t,r,i,e,a),i.side=2):F.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(F,t,n,r,i,a)}function Sn(e,t,n){t.isScene!==!0&&(t=it);let r=B.get(e),i=j.state.lights,a=j.state.shadowsArray,o=i.state.version,s=gt.getParameters(e,i.state,a,t,n,j.state.lightProbeGridArray),c=gt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ft.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return wn(e,s),d}else s.uniforms=gt.getUniforms(e),I!==null&&e.isNodeMaterial&&I.build(e,n,s),e.onBeforeCompile(s,F),d=gt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=xt.uniform),wn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.lightProbeGrid=j.state.lightProbeGridArray.length>0,r.currentProgram=d,r.uniformsList=null,d}function Cn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=l0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function wn(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function En(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=lt.textureFormatReadable(e.format),t.__typeReadable=lt.textureTypeReadable(e.type)),t}_n.setAnimationLoop(function(e){mn&&mn(e)}),typeof self<`u`&&_n.setContext(self),this.setAnimationLoop=function(e){mn=e,cn.setAnimationLoop(e),e===null?_n.stop():_n.start()},cn.addEventListener(`sessionstart`,hn),cn.addEventListener(`sessionend`,gn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){H(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(ee===!0)return;I!==null&&I.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=P!==null&&(le===null||n)&&P.begin(F,le);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(P===null||P.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(F,e,t,le),j=bt.get(e,N.length),j.init(t),j.state.textureUnits=dt.getTextureUnits(),N.push(j),tt.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),Te.setFromProjectionMatrix(tt,Tt,t.reversedDepth),et=this.localClippingEnabled,Ee=xt.init(this.clippingPlanes,et),A=vt.get(e,M.length),A.init(),M.push(A),cn.enabled===!0&&cn.isPresenting===!0){let e=F.xr.getDepthSensingMesh();e!==null&&U(e,t,-1/0,F.sortObjects)}U(e,t,0,F.sortObjects),A.finish(),I!==null&&I.updateLights(j.state.lightsArray),F.sortObjects===!0&&A.sort(be,xe),(at=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&Ct.addToRenderList(A,e),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ee===!0&&xt.beginShadows();let i=j.state.shadowsArray;if(St.render(i,e,t),Ee===!0&&xt.endShadows(),(r&&P.hasRenderPass())===!1){let n=A.opaque,r=A.transmissive;if(j.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)yn(n,r,e,i[t]);at&&Ct.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];vn(A,e,n,n.viewport)}}else r.length>0&&yn(n,r,e,t),at&&Ct.render(e),vn(A,e,t)}le!==null&&ce===0&&(dt.updateMultisampleRenderTarget(le),dt.updateRenderTargetMipmap(le)),r&&P.end(F),e.isScene===!0&&e.onAfterRender(F,e,t),an.resetDefaultState(),ue=-1,de=null,N.pop(),N.length>0?(j=N[N.length-1],dt.setTextureUnits(j.state.textureUnits),Ee===!0&&xt.setGlobalState(F.clippingPlanes,j.state.camera)):j=null,M.pop(),A=M.length>0?M[M.length-1]:null,I!==null&&I.renderEnd()},this.getActiveCubeFace=function(){return se},this.getActiveMipmapLevel=function(){return ce},this.getRenderTarget=function(){return le},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){le=e,se=t,ce=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest,z.viewport(fe),z.scissor(pe),z.setScissorTest(me),ue=-1;return}if(o.__webglFramebuffer===void 0)dt.setupRenderTarget(e);else if(o.__hasExternalTextures)dt.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);dt.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&dt.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,fe.copy(e.viewport),pe.copy(e.scissor),me=e.scissorTest}else fe.copy(Se).multiplyScalar(ye).floor(),pe.copy(Ce).multiplyScalar(ye).floor(),me=we;if(n!==0&&(r=L),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(fe),z.scissor(pe),z.setScissorTest(me),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=B.get(e.textures[r]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}ue=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=En(o);if(u.__formatReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){H(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,rn.convert(c),rn.convert(l),a)}finally{let e=le===null?null:B.get(le).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=En(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,rn.convert(l),rn.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=le===null?null:B.get(le).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;dt.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=rn.convert(t.format),_=rn.convert(t.type),v;t.isData3DTexture?(dt.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(dt.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(dt.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,o,s,f,p,o,s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,ae),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,oe);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,o,s,f,p,o,s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&dt.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?dt.setTextureCube(e,0):e.isData3DTexture?dt.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?dt.setTexture2DArray(e,0):dt.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){se=0,ce=0,le=null,z.reset(),an.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Tt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=Tn._getDrawingBufferColorSpace(e),t.unpackColorSpace=Tn._getUnpackColorSpace()}};function gy(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new vo,l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let e in d.morphAttributes){if(!i.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;o[e]===void 0&&(o[e]=[]),o[e].push(d.morphAttributes[e])}if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=_y(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=_y(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function _y(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;if(i===-1&&(i=s.gpuType),i!==s.gpuType)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new no(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}function vy(e,t){if(t===0)return console.warn(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles.`),e;if(t===2||t===1){let n=e.getIndex();if(n===null){let t=[],r=e.getAttribute(`position`);if(r!==void 0){for(let e=0;e<r.count;e++)t.push(e);e.setIndex(t),n=e.getIndex()}else return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible.`),e}let r=n.count-2,i=[];if(t===2)for(let e=1;e<=r;e++)i.push(n.getX(0)),i.push(n.getX(e)),i.push(n.getX(e+1));else for(let e=0;e<r;e++)e%2==0?(i.push(n.getX(e)),i.push(n.getX(e+1)),i.push(n.getX(e+2))):(i.push(n.getX(e+2)),i.push(n.getX(e+1)),i.push(n.getX(e)));return i.length/3!==r&&console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.`),e.setIndex(i),e.clearGroups(),e}return console.error(`THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:`,t),e}function yy(e){let t=new Map,n=new Map,r=e.clone();return by(e,r,function(e,r){t.set(r,e),n.set(e,r)}),r.traverse(function(e){if(!e.isSkinnedMesh)return;let r=t.get(e),i=r.skeleton.bones;e.skeleton=r.skeleton.clone(),e.bindMatrix.copy(r.bindMatrix),e.skeleton.bones=i.map(function(e){return n.get(e)}),e.bind(e.skeleton,e.bindMatrix)}),r}function by(e,t,n){n(e,t);for(let r=0;r<e.children.length;r++)by(e.children[r],t.children[r],n)}var xy=class extends tm{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new t2(e)}),this.register(function(e){return new n2(e)}),this.register(function(e){return new d2(e)}),this.register(function(e){return new f2(e)}),this.register(function(e){return new p2(e)}),this.register(function(e){return new i2(e)}),this.register(function(e){return new a2(e)}),this.register(function(e){return new o2(e)}),this.register(function(e){return new s2(e)}),this.register(function(e){return new e2(e)}),this.register(function(e){return new c2(e)}),this.register(function(e){return new r2(e)}),this.register(function(e){return new u2(e)}),this.register(function(e){return new l2(e)}),this.register(function(e){return new Ty(e)}),this.register(function(e){return new m2(e,wy.EXT_MESHOPT_COMPRESSION)}),this.register(function(e){return new m2(e,wy.KHR_MESHOPT_COMPRESSION)}),this.register(function(e){return new h2(e)})}load(e,t,n,r){let i=this,a;if(this.resourcePath!==``)a=this.resourcePath;else if(this.path!==``){let t=nh.extractUrlBase(e);a=nh.resolveURL(t,this.path)}else a=nh.extractUrlBase(e);this.manager.itemStart(e);let o=function(t){r?r(t):console.error(t),i.manager.itemError(e),i.manager.itemEnd(e)},s=new im(this.manager);s.setPath(this.path),s.setResponseType(`arraybuffer`),s.setRequestHeader(this.requestHeader),s.setWithCredentials(this.withCredentials),s.load(e,function(n){try{i.parse(n,a,function(n){t(n),i.manager.itemEnd(e)},o)}catch(e){o(e)}},n,o)}setDRACOLoader(e){return this.dracoLoader=e,this}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,r){let i,a={},o={},s=new TextDecoder;if(typeof e==`string`)i=JSON.parse(e);else if(e instanceof ArrayBuffer){if(s.decode(new Uint8Array(e,0,4))===g2){try{a[wy.KHR_BINARY_GLTF]=new y2(e)}catch(e){r&&r(e);return}i=JSON.parse(a[wy.KHR_BINARY_GLTF].content)}else i=JSON.parse(s.decode(e))}else i=e;if(i.asset===void 0||i.asset.version[0]<2){r&&r(Error(`THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported.`));return}let c=new g4(i,{path:t||this.resourcePath||``,crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let e=0;e<this.pluginCallbacks.length;e++){let t=this.pluginCallbacks[e](c);t.name||console.error(`THREE.GLTFLoader: Invalid plugin found: missing name`),o[t.name]=t,a[t.name]=!0}if(i.extensionsUsed)for(let e=0;e<i.extensionsUsed.length;++e){let t=i.extensionsUsed[e],n=i.extensionsRequired||[];switch(t){case wy.KHR_MATERIALS_UNLIT:a[t]=new Ey;break;case wy.KHR_DRACO_MESH_COMPRESSION:a[t]=new b2(i,this.dracoLoader);break;case wy.KHR_TEXTURE_TRANSFORM:a[t]=new x2;break;case wy.KHR_MESH_QUANTIZATION:a[t]=new S2;break;default:n.indexOf(t)>=0&&o[t]===void 0&&console.warn(`THREE.GLTFLoader: Unknown extension "`+t+`".`)}}c.setExtensions(a),c.setPlugins(o),c.parse(n,r)}parseAsync(e,t){let n=this;return new Promise(function(r,i){n.parse(e,t,r,i)})}};function Sy(){let e={};return{get:function(t){return e[t]},add:function(t,n){e[t]=n},remove:function(t){delete e[t]},removeAll:function(){e={}}}}function Cy(e,t,n){let r=e.json.materials[t];return r.extensions&&r.extensions[n]?r.extensions[n]:null}var wy={KHR_BINARY_GLTF:`KHR_binary_glTF`,KHR_DRACO_MESH_COMPRESSION:`KHR_draco_mesh_compression`,KHR_LIGHTS_PUNCTUAL:`KHR_lights_punctual`,KHR_MATERIALS_CLEARCOAT:`KHR_materials_clearcoat`,KHR_MATERIALS_DISPERSION:`KHR_materials_dispersion`,KHR_MATERIALS_IOR:`KHR_materials_ior`,KHR_MATERIALS_SHEEN:`KHR_materials_sheen`,KHR_MATERIALS_SPECULAR:`KHR_materials_specular`,KHR_MATERIALS_TRANSMISSION:`KHR_materials_transmission`,KHR_MATERIALS_IRIDESCENCE:`KHR_materials_iridescence`,KHR_MATERIALS_ANISOTROPY:`KHR_materials_anisotropy`,KHR_MATERIALS_UNLIT:`KHR_materials_unlit`,KHR_MATERIALS_VOLUME:`KHR_materials_volume`,KHR_TEXTURE_BASISU:`KHR_texture_basisu`,KHR_TEXTURE_TRANSFORM:`KHR_texture_transform`,KHR_MESH_QUANTIZATION:`KHR_mesh_quantization`,KHR_MATERIALS_EMISSIVE_STRENGTH:`KHR_materials_emissive_strength`,EXT_MATERIALS_BUMP:`EXT_materials_bump`,EXT_TEXTURE_WEBP:`EXT_texture_webp`,EXT_TEXTURE_AVIF:`EXT_texture_avif`,EXT_MESHOPT_COMPRESSION:`EXT_meshopt_compression`,KHR_MESHOPT_COMPRESSION:`KHR_meshopt_compression`,EXT_MESH_GPU_INSTANCING:`EXT_mesh_gpu_instancing`},Ty=class{constructor(e){this.parser=e,this.name=wy.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n=`light:`+e,r=t.cache.get(n);if(r)return r;let i=t.json,a=((i.extensions&&i.extensions[this.name]||{}).lights||[])[e],o,s=new K(0xffffff);a.color!==void 0&&s.setRGB(a.color[0],a.color[1],a.color[2],bt);let c=a.range===void 0?0:a.range;switch(a.type){case`directional`:(o=new th(s)).target.position.set(0,0,-1),o.add(o.target);break;case`point`:o=new Tm(s),o.distance=c;break;case`spot`:o=new Cm(s),o.distance=c,a.spot=a.spot||{},a.spot.innerConeAngle=a.spot.innerConeAngle===void 0?0:a.spot.innerConeAngle,a.spot.outerConeAngle=a.spot.outerConeAngle===void 0?Math.PI/4:a.spot.outerConeAngle,o.angle=a.spot.outerConeAngle,o.penumbra=1-a.spot.innerConeAngle/a.spot.outerConeAngle,o.target.position.set(0,0,-1),o.add(o.target);break;default:throw Error(`THREE.GLTFLoader: Unexpected light type: `+a.type)}return o.position.set(0,0,0),u4(o,a),a.intensity!==void 0&&(o.intensity=a.intensity),o.name=t.createUniqueName(a.name||`light_`+e),r=Promise.resolve(o),t.cache.add(n,r),r}getDependency(e,t){if(e===`light`)return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],i=(r.extensions&&r.extensions[this.name]||{}).light;return i===void 0?null:this._loadLight(i).then(function(e){return n._getNodeRef(t.cache,i,e)})}},Ey=class{constructor(){this.name=wy.KHR_MATERIALS_UNLIT}getMaterialType(){return Ss}extendParams(e,t,n){let r=[];e.color=new K(1,1,1),e.opacity=1;let i=t.pbrMetallicRoughness;if(i){if(Array.isArray(i.baseColorFactor)){let t=i.baseColorFactor;e.color.setRGB(t[0],t[1],t[2],bt),e.opacity=t[3]}i.baseColorTexture!==void 0&&r.push(n.assignTexture(e,`map`,i.baseColorTexture,yt))}return Promise.all(r)}},e2=class{constructor(e){this.parser=e,this.name=wy.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let n=Cy(this.parser,e,this.name);return n===null||n.emissiveStrength!==void 0&&(t.emissiveIntensity=n.emissiveStrength),Promise.resolve()}},t2=class{constructor(e){this.parser=e,this.name=wy.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){return Cy(this.parser,e,this.name)===null?null:Ef}extendMaterialParams(e,t){let n=Cy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(n.clearcoatFactor!==void 0&&(t.clearcoat=n.clearcoatFactor),n.clearcoatTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatMap`,n.clearcoatTexture)),n.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=n.clearcoatRoughnessFactor),n.clearcoatRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`clearcoatRoughnessMap`,n.clearcoatRoughnessTexture)),n.clearcoatNormalTexture!==void 0&&(r.push(this.parser.assignTexture(t,`clearcoatNormalMap`,n.clearcoatNormalTexture)),n.clearcoatNormalTexture.scale!==void 0)){let e=n.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new U(e,e)}return Promise.all(r)}},n2=class{constructor(e){this.parser=e,this.name=wy.KHR_MATERIALS_DISPERSION}getMaterialType(e){return Cy(this.parser,e,this.name)===null?null:Ef}extendMaterialParams(e,t){let n=Cy(this.parser,e,this.name);return n===null||(t.dispersion=n.dispersion===void 0?0:n.dispersion),Promise.resolve()}},r2=class{constructor(e){this.parser=e,this.name=wy.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){return Cy(this.parser,e,this.name)===null?null:Ef}extendMaterialParams(e,t){let n=Cy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.iridescenceFactor!==void 0&&(t.iridescence=n.iridescenceFactor),n.iridescenceTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceMap`,n.iridescenceTexture)),n.iridescenceIor!==void 0&&(t.iridescenceIOR=n.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),n.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=n.iridescenceThicknessMinimum),n.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=n.iridescenceThicknessMaximum),n.iridescenceThicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`iridescenceThicknessMap`,n.iridescenceThicknessTexture)),Promise.all(r)}},i2=class{constructor(e){this.parser=e,this.name=wy.KHR_MATERIALS_SHEEN}getMaterialType(e){return Cy(this.parser,e,this.name)===null?null:Ef}extendMaterialParams(e,t){let n=Cy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];if(t.sheenColor=new K(0,0,0),t.sheenRoughness=0,t.sheen=1,n.sheenColorFactor!==void 0){let e=n.sheenColorFactor;t.sheenColor.setRGB(e[0],e[1],e[2],bt)}return n.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=n.sheenRoughnessFactor),n.sheenColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenColorMap`,n.sheenColorTexture,yt)),n.sheenRoughnessTexture!==void 0&&r.push(this.parser.assignTexture(t,`sheenRoughnessMap`,n.sheenRoughnessTexture)),Promise.all(r)}},a2=class{constructor(e){this.parser=e,this.name=wy.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){return Cy(this.parser,e,this.name)===null?null:Ef}extendMaterialParams(e,t){let n=Cy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.transmissionFactor!==void 0&&(t.transmission=n.transmissionFactor),n.transmissionTexture!==void 0&&r.push(this.parser.assignTexture(t,`transmissionMap`,n.transmissionTexture)),Promise.all(r)}},o2=class{constructor(e){this.parser=e,this.name=wy.KHR_MATERIALS_VOLUME}getMaterialType(e){return Cy(this.parser,e,this.name)===null?null:Ef}extendMaterialParams(e,t){let n=Cy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.thickness=n.thicknessFactor===void 0?0:n.thicknessFactor,n.thicknessTexture!==void 0&&r.push(this.parser.assignTexture(t,`thicknessMap`,n.thicknessTexture)),t.attenuationDistance=n.attenuationDistance||1/0;let i=n.attenuationColor||[1,1,1];return t.attenuationColor=new K().setRGB(i[0],i[1],i[2],bt),Promise.all(r)}},s2=class{constructor(e){this.parser=e,this.name=wy.KHR_MATERIALS_IOR}getMaterialType(e){return Cy(this.parser,e,this.name)===null?null:Ef}extendMaterialParams(e,t){let n=Cy(this.parser,e,this.name);return n===null||(t.ior=n.ior===void 0?1.5:n.ior,t.ior===0&&(t.ior=1e3)),Promise.resolve()}},c2=class{constructor(e){this.parser=e,this.name=wy.KHR_MATERIALS_SPECULAR}getMaterialType(e){return Cy(this.parser,e,this.name)===null?null:Ef}extendMaterialParams(e,t){let n=Cy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];t.specularIntensity=n.specularFactor===void 0?1:n.specularFactor,n.specularTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularIntensityMap`,n.specularTexture));let i=n.specularColorFactor||[1,1,1];return t.specularColor=new K().setRGB(i[0],i[1],i[2],bt),n.specularColorTexture!==void 0&&r.push(this.parser.assignTexture(t,`specularColorMap`,n.specularColorTexture,yt)),Promise.all(r)}},l2=class{constructor(e){this.parser=e,this.name=wy.EXT_MATERIALS_BUMP}getMaterialType(e){return Cy(this.parser,e,this.name)===null?null:Ef}extendMaterialParams(e,t){let n=Cy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return t.bumpScale=n.bumpFactor===void 0?1:n.bumpFactor,n.bumpTexture!==void 0&&r.push(this.parser.assignTexture(t,`bumpMap`,n.bumpTexture)),Promise.all(r)}},u2=class{constructor(e){this.parser=e,this.name=wy.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){return Cy(this.parser,e,this.name)===null?null:Ef}extendMaterialParams(e,t){let n=Cy(this.parser,e,this.name);if(n===null)return Promise.resolve();let r=[];return n.anisotropyStrength!==void 0&&(t.anisotropy=n.anisotropyStrength),n.anisotropyRotation!==void 0&&(t.anisotropyRotation=n.anisotropyRotation),n.anisotropyTexture!==void 0&&r.push(this.parser.assignTexture(t,`anisotropyMap`,n.anisotropyTexture)),Promise.all(r)}},d2=class{constructor(e){this.parser=e,this.name=wy.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,r=n.textures[e];if(!r.extensions||!r.extensions[this.name])return null;let i=r.extensions[this.name],a=t.options.ktx2Loader;if(!a){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures`);return null}return t.loadTextureImage(e,i.source,a)}},f2=class{constructor(e){this.parser=e,this.name=wy.EXT_TEXTURE_WEBP}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},p2=class{constructor(e){this.parser=e,this.name=wy.EXT_TEXTURE_AVIF}loadTexture(e){let t=this.name,n=this.parser,r=n.json,i=r.textures[e];if(!i.extensions||!i.extensions[t])return null;let a=i.extensions[t],o=r.images[a.source],s=n.textureLoader;if(o.uri){let e=n.options.manager.getHandler(o.uri);e!==null&&(s=e)}return n.loadTextureImage(e,a.source,s)}},m2=class{constructor(e,t){this.name=t,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let e=n.extensions[this.name],r=this.parser.getDependency(`buffer`,e.buffer),i=this.parser.options.meshoptDecoder;if(!i||!i.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw Error(`THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files`);return null}return r.then(function(t){let n=e.byteOffset||0,r=e.byteLength||0,a=e.count,o=e.byteStride,s=new Uint8Array(t,n,r);return i.decodeGltfBufferAsync?i.decodeGltfBufferAsync(a,o,s,e.mode,e.filter).then(function(e){return e.buffer}):i.ready.then(function(){let t=new ArrayBuffer(a*o);return i.decodeGltfBuffer(new Uint8Array(t),a,o,s,e.mode,e.filter),t})})}return null}},h2=class{constructor(e){this.name=wy.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let r=t.meshes[n.mesh];for(let e of r.primitives)if(e.mode!==E2.TRIANGLES&&e.mode!==E2.TRIANGLE_STRIP&&e.mode!==E2.TRIANGLE_FAN&&e.mode!==void 0)return null;let i=n.extensions[this.name].attributes,a=[],o={};for(let e in i)a.push(this.parser.getDependency(`accessor`,i[e]).then(t=>(o[e]=t,o[e])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(e=>{let t=e.pop(),n=t.isGroup?t.children:[t],r=e[0].count,i=[];for(let e of n){let t=new G,n=new W,a=new vn,s=new W(1,1,1),c=new il(e.geometry,e.material,r);for(let e=0;e<r;e++)o.TRANSLATION&&n.fromBufferAttribute(o.TRANSLATION,e),o.ROTATION&&a.fromBufferAttribute(o.ROTATION,e),o.SCALE&&s.fromBufferAttribute(o.SCALE,e),c.setMatrixAt(e,t.compose(n,a,s));let l=null;for(let e in o)if(e===`_COLOR_0`){let t=o[e];c.instanceColor=new Cc(t.array,t.itemSize,t.normalized)}else if(e!==`TRANSLATION`&&e!==`ROTATION`&&e!==`SCALE`){if(l===null){let e=c.geometry;l=new vo,l.name=e.name;for(let t in e.attributes)l.setAttribute(t,e.attributes[t]);for(let t in e.morphAttributes)l.morphAttributes[t]=e.morphAttributes[t];e.index!==null&&l.setIndex(e.index),l.morphTargetsRelative=e.morphTargetsRelative;for(let t of e.groups)l.addGroup(t.start,t.count,t.materialIndex);e.boundingBox!==null&&(l.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(l.boundingSphere=e.boundingSphere.clone()),l.drawRange.start=e.drawRange.start,l.drawRange.count=e.drawRange.count,l.userData=Object.assign({},e.userData),c.geometry=l}let t=o[e];l.setAttribute(e,new Cc(t.array,t.itemSize,t.normalized))}pi.prototype.copy.call(c,e),this.parser.assignFinalMaterial(c),i.push(c)}return t.isGroup?(t.clear(),t.add(...i),t):i[0]}))}},g2=`glTF`,_2=12,v2={JSON:0x4e4f534a,BIN:5130562},y2=class{constructor(e){this.name=wy.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,_2),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==g2)throw Error(`THREE.GLTFLoader: Unsupported glTF-Binary header.`);if(this.header.version<2)throw Error(`THREE.GLTFLoader: Legacy binary file detected.`);let r=this.header.length-_2,i=new DataView(e,_2),a=0;for(;a<r;){let t=i.getUint32(a,!0);a+=4;let r=i.getUint32(a,!0);if(a+=4,r===v2.JSON){let r=new Uint8Array(e,_2+a,t);this.content=n.decode(r)}else if(r===v2.BIN){let n=_2+a;this.body=e.slice(n,n+t)}a+=t}if(this.content===null)throw Error(`THREE.GLTFLoader: JSON content not found.`)}},b2=class{constructor(e,t){if(!t)throw Error(`THREE.GLTFLoader: No DRACOLoader instance provided.`);this.name=wy.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,r=this.dracoLoader,i=e.extensions[this.name].bufferView,a=e.extensions[this.name].attributes,o={},s={},c={};for(let e in a){let t=i4[e]||e.toLowerCase();o[t]=a[e]}for(let t in e.attributes){let r=i4[t]||t.toLowerCase();if(a[t]!==void 0){let i=n.accessors[e.attributes[t]];c[r]=e4[i.componentType].name,s[r]=i.normalized===!0}}return t.getDependency(`bufferView`,i).then(function(e){return new Promise(function(t,n){r.decodeDracoFile(e,function(e){for(let t in e.attributes){let n=e.attributes[t],r=s[t];r!==void 0&&(n.normalized=r)}t(e)},o,c,bt,n)})})}},x2=class{constructor(){this.name=wy.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){if((t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0)return e;if(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),t.rotation!==void 0){let t=Math.cos(e.rotation),n=Math.sin(e.rotation);e.matrix.set(e.repeat.x*t,e.repeat.y*n,e.offset.x,-e.repeat.x*n,e.repeat.y*t,e.offset.y,0,0,1),e.matrixAutoUpdate=!1}return e.needsUpdate=!0,e}},S2=class{constructor(){this.name=wy.KHR_MESH_QUANTIZATION}},C2=class extends op{constructor(e,t,n,r){super(e,t,n,r)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r*3+r;for(let e=0;e!==r;e++)t[e]=n[i+e];return t}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=o*2,c=o*3,l=r-t,u=(n-t)/l,d=u*u,f=d*u,p=e*c,m=p-c,h=-2*f+3*d,g=f-d,_=1-h,v=g-d+u;for(let e=0;e!==o;e++){let t=a[m+e+o],n=a[m+e+s]*l,r=a[p+e+o],c=a[p+e]*l;i[e]=_*t+v*n+h*r+g*c}return i}},w2=new vn,T2=class extends C2{interpolate_(e,t,n,r){let i=super.interpolate_(e,t,n,r);return w2.fromArray(i).normalize().toArray(i),i}},E2={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},e4={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},t4={9728:p,9729:g,9984:m,9985:_,9986:h,9987:v},n4={33071:d,33648:f,10497:u},r4={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},i4={POSITION:`position`,NORMAL:`normal`,TANGENT:`tangent`,TEXCOORD_0:`uv`,TEXCOORD_1:`uv1`,TEXCOORD_2:`uv2`,TEXCOORD_3:`uv3`,COLOR_0:`color`,WEIGHTS_0:`skinWeight`,JOINTS_0:`skinIndex`},a4={scale:`scale`,translation:`position`,rotation:`quaternion`,weights:`morphTargetInfluences`},o4={CUBICSPLINE:void 0,LINEAR:dt,STEP:B},s4={OPAQUE:`OPAQUE`,MASK:`MASK`,BLEND:`BLEND`};function c4(e){return e.DefaultMaterial===void 0&&(e.DefaultMaterial=new Tf({color:0xffffff,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:0})),e.DefaultMaterial}function l4(e,t,n){for(let r in n.extensions)e[r]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[r]=n.extensions[r])}function u4(e,t){t.extras!==void 0&&(typeof t.extras==`object`?Object.assign(e.userData,t.extras):console.warn(`THREE.GLTFLoader: Ignoring primitive type .extras, `+t.extras))}function d4(e,t){if(e.updateMorphTargets(),t.weights!==void 0)for(let n=0,r=t.weights.length;n<r;n++)e.morphTargetInfluences[n]=t.weights[n];if(t.extras&&Array.isArray(t.extras.targetNames)){let n=t.extras.targetNames;if(e.morphTargetInfluences.length===n.length){e.morphTargetDictionary={};for(let t=0,r=n.length;t<r;t++)e.morphTargetDictionary[n[t]]=t}else console.warn(`THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.`)}}function f4(e){let t,n=e.extensions&&e.extensions[wy.KHR_DRACO_MESH_COMPRESSION];if(t=n?`draco:`+n.bufferView+`:`+n.indices+`:`+p4(n.attributes):e.indices+`:`+p4(e.attributes)+`:`+e.mode,e.targets!==void 0)for(let n=0,r=e.targets.length;n<r;n++)t+=`:`+p4(e.targets[n]);return t}function p4(e){let t=``,n=Object.keys(e).sort();for(let r=0,i=n.length;r<i;r++)t+=n[r]+`:`+e[n[r]]+`;`;return t}function m4(e){switch(e){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw Error(`THREE.GLTFLoader: Unsupported normalized accessor component type.`)}}var h4=new G,g4=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new Sy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,r=-1,i=!1,a=-1;if(typeof navigator<`u`&&navigator.userAgent!==void 0){let e=navigator.userAgent;n=/^((?!chrome|android).)*safari/i.test(e)===!0;let t=e.match(/Version\/(\d+)/);r=n&&t?parseInt(t[1],10):-1,i=e.indexOf(`Firefox`)>-1,a=i?e.match(/Firefox\/([0-9]+)\./)[1]:-1}this.textureLoader=typeof createImageBitmap>`u`||n&&r<17||i&&a<98?new sm(this.options.manager):new ih(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new im(this.options.manager),this.fileLoader.setResponseType(`arraybuffer`),this.options.crossOrigin===`use-credentials`&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,r=this.json,i=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(e){return e._markDefs&&e._markDefs()}),Promise.all(this._invokeAll(function(e){return e.beforeRoot&&e.beforeRoot()})).then(function(){return Promise.all([n.getDependencies(`scene`),n.getDependencies(`animation`),n.getDependencies(`camera`)])}).then(function(t){let a={scene:t[0][r.scene||0],scenes:t[0],animations:t[1],cameras:t[2],asset:r.asset,parser:n,userData:{}};return l4(i,a,r),u4(a,r),Promise.all(n._invokeAll(function(e){return e.afterRoot&&e.afterRoot(a)})).then(function(){for(let e of a.scenes)e.updateMatrixWorld();e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let n=0,r=t.length;n<r;n++){let r=t[n].joints;for(let t=0,n=r.length;t<n;t++)e[r[t]].isBone=!0}for(let t=0,r=e.length;t<r;t++){let r=e[t];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(n[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let r=n.clone(),i=(e,t)=>{let n=this.associations.get(e);n!=null&&this.associations.set(t,n);for(let[n,r]of e.children.entries())i(r,t.children[n])};return i(n,r),r.name+=`_instance_`+e.uses[t]++,r}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let r=e(t[n]);if(r)return r}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let r=0;r<t.length;r++){let i=e(t[r]);i&&n.push(i)}return n}getDependency(e,t){let n=e+`:`+t,r=this.cache.get(n);if(!r){switch(e){case`scene`:r=this.loadScene(t);break;case`node`:r=this._invokeOne(function(e){return e.loadNode&&e.loadNode(t)});break;case`mesh`:r=this._invokeOne(function(e){return e.loadMesh&&e.loadMesh(t)});break;case`accessor`:r=this.loadAccessor(t);break;case`bufferView`:r=this._invokeOne(function(e){return e.loadBufferView&&e.loadBufferView(t)});break;case`buffer`:r=this.loadBuffer(t);break;case`material`:r=this._invokeOne(function(e){return e.loadMaterial&&e.loadMaterial(t)});break;case`texture`:r=this._invokeOne(function(e){return e.loadTexture&&e.loadTexture(t)});break;case`skin`:r=this.loadSkin(t);break;case`animation`:r=this._invokeOne(function(e){return e.loadAnimation&&e.loadAnimation(t)});break;case`camera`:r=this.loadCamera(t);break;default:if(!(r=this._invokeOne(function(n){return n!=this&&n.getDependency&&n.getDependency(e,t)})))throw Error(`Unknown type: `+e)}this.cache.add(n,r)}return r}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,r=this.json[e+(e===`mesh`?`es`:`s`)]||[];t=Promise.all(r.map(function(t,r){return n.getDependency(e,r)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!==`arraybuffer`)throw Error(`THREE.GLTFLoader: `+t.type+` buffer type is not supported.`);if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[wy.KHR_BINARY_GLTF].body);let r=this.options;return new Promise(function(e,i){n.load(nh.resolveURL(t.uri,r.path),e,void 0,function(){i(Error(`THREE.GLTFLoader: Failed to load buffer "`+t.uri+`".`))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency(`buffer`,t.buffer).then(function(e){let n=t.byteLength||0,r=t.byteOffset||0;return e.slice(r,r+n)})}loadAccessor(e){let t=this,n=this.json,r=this.json.accessors[e];if(r.bufferView===void 0&&r.sparse===void 0){let e=r4[r.type],t=e4[r.componentType],n=r.normalized===!0,i=new t(r.count*e);return Promise.resolve(new no(i,e,n))}let i=[];return r.bufferView===void 0?i.push(null):i.push(this.getDependency(`bufferView`,r.bufferView)),r.sparse!==void 0&&(i.push(this.getDependency(`bufferView`,r.sparse.indices.bufferView)),i.push(this.getDependency(`bufferView`,r.sparse.values.bufferView))),Promise.all(i).then(function(e){let i=e[0],a=r4[r.type],o=e4[r.componentType],s=o.BYTES_PER_ELEMENT,c=s*a,l=r.byteOffset||0,u=r.bufferView===void 0?void 0:n.bufferViews[r.bufferView].byteStride,d=r.normalized===!0,f,p;if(u&&u!==c){let e=Math.floor(l/u),n=`InterleavedBuffer:`+r.bufferView+`:`+r.componentType+`:`+e+`:`+r.count,c=t.cache.get(n);c||(f=new o(i,e*u,r.count*u/s),c=new yo(f,u/s),t.cache.add(n,c)),p=new xo(c,a,l%u/s,d)}else f=i===null?new o(r.count*a):new o(i,l,r.count*a),p=new no(f,a,d);if(r.sparse!==void 0){let t=r4.SCALAR,n=e4[r.sparse.indices.componentType],s=r.sparse.indices.byteOffset||0,c=r.sparse.values.byteOffset||0,l=new n(e[1],s,r.sparse.count*t),u=new o(e[2],c,r.sparse.count*a);i!==null&&(p=new no(p.array.slice(),p.itemSize,p.normalized)),p.normalized=!1;for(let e=0,t=l.length;e<t;e++){let t=l[e];if(p.setX(t,u[e*a]),a>=2&&p.setY(t,u[e*a+1]),a>=3&&p.setZ(t,u[e*a+2]),a>=4&&p.setW(t,u[e*a+3]),a>=5)throw Error(`THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.`)}p.normalized=d}return p})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,i=t.images[r],a=this.textureLoader;if(i.uri){let e=n.manager.getHandler(i.uri);e!==null&&(a=e)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let r=this,i=this.json,a=i.textures[e],o=i.images[t],s=(o.uri||o.bufferView)+`:`+a.sampler;if(this.textureCache[s])return this.textureCache[s];let c=this.loadImageSource(t,n).then(function(t){t.flipY=!1,t.name=a.name||o.name||``,t.name===``&&typeof o.uri==`string`&&o.uri.startsWith(`data:image/`)===!1&&(t.name=o.uri);let n=(i.samplers||{})[a.sampler]||{};return t.magFilter=t4[n.magFilter]||1006,t.minFilter=t4[n.minFilter]||1008,t.wrapS=n4[n.wrapS]||1e3,t.wrapT=n4[n.wrapT]||1e3,t.generateMipmaps=!t.isCompressedTexture&&t.minFilter!==1003&&t.minFilter!==1006,r.associations.set(t,{textures:e}),t}).catch(function(){return null});return this.textureCache[s]=c,c}loadImageSource(e,t){let n=this,r=this.json,i=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(e=>e.clone());let a=r.images[e],o=self.URL||self.webkitURL,s=a.uri||``,c=!1;if(a.bufferView!==void 0)s=n.getDependency(`bufferView`,a.bufferView).then(function(e){c=!0;let t=new Blob([e],{type:a.mimeType});return s=o.createObjectURL(t)});else if(a.uri===void 0)throw Error(`THREE.GLTFLoader: Image `+e+` is missing URI and bufferView`);let l=Promise.resolve(s).then(function(e){return new Promise(function(n,r){let a=n;t.isImageBitmapLoader===!0&&(a=function(e){let t=new cr(e);t.needsUpdate=!0,n(t)}),t.load(nh.resolveURL(e,i.path),a,void 0,r)})}).then(function(e){var t;return c===!0&&o.revokeObjectURL(s),u4(e,a),e.userData.mimeType=a.mimeType||((t=a.uri).search(/\.jpe?g($|\?)/i)>0||t.search(/^data\:image\/jpeg/)===0?`image/jpeg`:t.search(/\.webp($|\?)/i)>0||t.search(/^data\:image\/webp/)===0?`image/webp`:t.search(/\.ktx2($|\?)/i)>0||t.search(/^data\:image\/ktx2/)===0?`image/ktx2`:`image/png`),e}).catch(function(e){throw console.error(`THREE.GLTFLoader: Couldn't load texture`,s),e});return this.sourceCache[e]=l,l}assignTexture(e,t,n,r){let i=this;return this.getDependency(`texture`,n.index).then(function(a){if(!a)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(a=a.clone(),a.channel=n.texCoord),i.extensions[wy.KHR_TEXTURE_TRANSFORM]){let e=n.extensions===void 0?void 0:n.extensions[wy.KHR_TEXTURE_TRANSFORM];if(e){let t=i.associations.get(a);a=i.extensions[wy.KHR_TEXTURE_TRANSFORM].extendTexture(a,e),i.associations.set(a,t)}}return r!==void 0&&(a.colorSpace=r),e[t]=a,a})}assignFinalMaterial(e){let t=e.geometry,n=e.material,r=t.attributes.tangent===void 0,i=t.attributes.color!==void 0,a=t.attributes.normal===void 0;if(e.isPoints){let e=`PointsMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new Cl,es.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,t.sizeAttenuation=!1,this.cache.add(e,t)),n=t}else if(e.isLine){let e=`LineBasicMaterial:`+n.uuid,t=this.cache.get(e);t||(t=new ll,es.prototype.copy.call(t,n),t.color.copy(n.color),t.map=n.map,this.cache.add(e,t)),n=t}if(r||i||a){let e=`ClonedMaterial:`+n.uuid+`:`;r&&(e+=`derivative-tangents:`),i&&(e+=`vertex-colors:`),a&&(e+=`flat-shading:`);let t=this.cache.get(e);t||(t=n.clone(),i&&(t.vertexColors=!0),a&&(t.flatShading=!0),r&&(t.normalScale&&(t.normalScale.y*=-1),t.clearcoatNormalScale&&(t.clearcoatNormalScale.y*=-1)),this.cache.add(e,t),this.associations.set(t,this.associations.get(n))),n=t}e.material=n}getMaterialType(){return Tf}loadMaterial(e){let t=this,n=this.json,r=this.extensions,i=n.materials[e],a,o={},s=i.extensions||{},c=[];if(s[wy.KHR_MATERIALS_UNLIT]){let e=r[wy.KHR_MATERIALS_UNLIT];a=e.getMaterialType(),c.push(e.extendParams(o,i,t))}else{let n=i.pbrMetallicRoughness||{};if(o.color=new K(1,1,1),o.opacity=1,Array.isArray(n.baseColorFactor)){let e=n.baseColorFactor;o.color.setRGB(e[0],e[1],e[2],bt),o.opacity=e[3]}n.baseColorTexture!==void 0&&c.push(t.assignTexture(o,`map`,n.baseColorTexture,yt)),o.metalness=n.metallicFactor===void 0?1:n.metallicFactor,o.roughness=n.roughnessFactor===void 0?1:n.roughnessFactor,n.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(o,`metalnessMap`,n.metallicRoughnessTexture)),c.push(t.assignTexture(o,`roughnessMap`,n.metallicRoughnessTexture))),a=this._invokeOne(function(t){return t.getMaterialType&&t.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(t){return t.extendMaterialParams&&t.extendMaterialParams(e,o)})))}i.doubleSided===!0&&(o.side=2);let l=i.alphaMode||s4.OPAQUE;if(l===s4.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,l===s4.MASK&&(o.alphaTest=i.alphaCutoff===void 0?.5:i.alphaCutoff)),i.normalTexture!==void 0&&a!==Ss&&(c.push(t.assignTexture(o,`normalMap`,i.normalTexture)),o.normalScale=new U(1,1),i.normalTexture.scale!==void 0)){let e=i.normalTexture.scale;o.normalScale.set(e,e)}if(i.occlusionTexture!==void 0&&a!==Ss&&(c.push(t.assignTexture(o,`aoMap`,i.occlusionTexture)),i.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=i.occlusionTexture.strength)),i.emissiveFactor!==void 0&&a!==Ss){let e=i.emissiveFactor;o.emissive=new K().setRGB(e[0],e[1],e[2],bt)}return i.emissiveTexture!==void 0&&a!==Ss&&c.push(t.assignTexture(o,`emissiveMap`,i.emissiveTexture,yt)),Promise.all(c).then(function(){let n=new a(o);return i.name&&(n.name=i.name),u4(n,i),t.associations.set(n,{materials:e}),i.extensions&&l4(r,n,i),n})}createUniqueName(e){let t=_h.sanitizeNodeName(e||``);return t in this.nodeNamesUsed?t+`_`+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,r=this.primitiveCache;function i(e){return n[wy.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(e,t).then(function(n){return _4(n,e,t)})}let a=[];for(let n=0,o=e.length;n<o;n++){let o=e[n],s=f4(o),c=r[s];if(c)a.push(c.promise);else{let e;e=o.extensions&&o.extensions[wy.KHR_DRACO_MESH_COMPRESSION]?i(o):_4(new vo,o,t),o.mode===E2.TRIANGLE_STRIP?e=e.then(e=>vy(e,1)):o.mode===E2.TRIANGLE_FAN&&(e=e.then(e=>vy(e,2))),r[s]={primitive:o,promise:e},a.push(e)}}return Promise.all(a)}loadMesh(e){let t=this,n=this.json,r=this.extensions,i=n.meshes[e],a=i.primitives,o=[];for(let e=0,t=a.length;e<t;e++){let t=a[e].material===void 0?c4(this.cache):this.getDependency(`material`,a[e].material);o.push(t)}return o.push(t.loadGeometries(a)),Promise.all(o).then(async function(n){let o=n.slice(0,n.length-1),s=n[n.length-1],c=[];for(let n=0,l=s.length;n<l;n++){let l=s[n],u=a[n],d,f=o[n];if(u.mode===E2.TRIANGLES||u.mode===E2.TRIANGLE_STRIP||u.mode===E2.TRIANGLE_FAN||u.mode===void 0){let e=i.isSkinnedMesh===!0,t=l.hasAttribute(`skinIndex`)&&l.hasAttribute(`skinWeight`);e&&t===!1&&console.warn(`THREE.GLTFLoader: Missing skinIndex or skinWeight attributes. Skinning disabled.`),d=e&&t?new _c(l,f):new q(l,f),d.isSkinnedMesh===!0&&d.normalizeSkinWeights()}else if(u.mode===E2.LINES)d=new xl(l,f);else if(u.mode===E2.LINE_STRIP)d=new _l(l,f);else if(u.mode===E2.LINE_LOOP)d=new Sl(l,f);else if(u.mode===E2.POINTS)d=new tu(l,f);else throw Error(`THREE.GLTFLoader: Primitive mode unsupported: `+u.mode);Object.keys(d.geometry.morphAttributes).length>0&&d4(d,i),d.name=t.createUniqueName(i.name||`mesh_`+e),u4(d,i),u.extensions&&l4(r,d,u),t.assignFinalMaterial(d),c.push(d)}for(let n=0,r=c.length;n<r;n++)t.associations.set(c[n],{meshes:e,primitives:n});if(c.length===1)return i.extensions&&l4(r,c[0],i),c[0];let l=new mi;i.extensions&&l4(r,l,i),t.associations.set(l,{meshes:e});for(let e=0,t=c.length;e<t;e++)l.add(c[e]);return l})}loadCamera(e){let t,n=this.json.cameras[e],r=n[n.type];if(!r)console.warn(`THREE.GLTFLoader: Missing camera parameters.`);else return n.type===`perspective`?t=new xm(_n.radToDeg(r.yfov),r.aspectRatio||1,r.znear||1,r.zfar||2e6):n.type===`orthographic`&&(t=new Em(-r.xmag,r.xmag,r.ymag,-r.ymag,r.znear,r.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),u4(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let e=0,r=t.joints.length;e<r;e++)n.push(this._loadNodeShallow(t.joints[e]));return t.inverseBindMatrices===void 0?n.push(null):n.push(this.getDependency(`accessor`,t.inverseBindMatrices)),Promise.all(n).then(function(e){let n=e.pop(),r=[],i=[];for(let a=0,o=e.length;a<o;a++){let o=e[a];if(o){r.push(o);let e=new G;n!==null&&e.fromArray(n.array,a*16),i.push(e)}else console.warn(`THREE.GLTFLoader: Joint "%s" could not be found.`,t.joints[a])}return new Sc(r,i)})}loadAnimation(e){let t=this.json,n=this,r=t.animations[e],i=r.name?r.name:`animation_`+e,a=[],o=[],s=[],c=[],l=[];for(let e=0,t=r.channels.length;e<t;e++){let t=r.channels[e],n=r.samplers[t.sampler],i=t.target,u=i.node,d=r.parameters===void 0?n.input:r.parameters[n.input],f=r.parameters===void 0?n.output:r.parameters[n.output];i.node!==void 0&&(a.push(this.getDependency(`node`,u)),o.push(this.getDependency(`accessor`,d)),s.push(this.getDependency(`accessor`,f)),c.push(n),l.push(i))}return Promise.all([Promise.all(a),Promise.all(o),Promise.all(s),Promise.all(c),Promise.all(l)]).then(function(e){let t=e[0],a=e[1],o=e[2],s=e[3],c=e[4],l=[];for(let e=0,r=t.length;e<r;e++){let r=t[e],i=a[e],u=o[e],d=s[e],f=c[e];if(r===void 0)continue;r.updateMatrix&&r.updateMatrix();let p=n._createAnimationTracks(r,i,u,d,f);if(p)for(let e=0;e<p.length;e++)l.push(p[e])}let u=new Cp(i,void 0,l);return u4(u,r),u})}createNodeMesh(e){let t=this.json,n=this,r=t.nodes[e];return r.mesh===void 0?null:n.getDependency(`mesh`,r.mesh).then(function(e){let t=n._getNodeRef(n.meshCache,r.mesh,e);return r.weights!==void 0&&t.traverse(function(e){if(e.isMesh)for(let t=0,n=r.weights.length;t<n;t++)e.morphTargetInfluences[t]=r.weights[t]}),t})}loadNode(e){let t=this.json,n=this,r=t.nodes[e],i=n._loadNodeShallow(e),a=[],o=r.children||[];for(let e=0,t=o.length;e<t;e++)a.push(n.getDependency(`node`,o[e]));let s=r.skin===void 0?Promise.resolve(null):n.getDependency(`skin`,r.skin);return Promise.all([i,Promise.all(a),s]).then(function(e){let t=e[0],n=e[1],r=e[2];r!==null&&t.traverse(function(e){e.isSkinnedMesh&&e.bind(r,h4)});for(let e=0,r=n.length;e<r;e++)t.add(n[e]);if(t.userData.pivot!==void 0&&n.length>0){let e=t.userData.pivot,r=n[0];t.pivot=new W().fromArray(e),t.position.x-=e[0],t.position.y-=e[1],t.position.z-=e[2],r.position.set(0,0,0),delete t.userData.pivot}return t})}_loadNodeShallow(e){let t=this.json,n=this.extensions,r=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let i=t.nodes[e],a=i.name?r.createUniqueName(i.name):``,o=[],s=r._invokeOne(function(t){return t.createNodeMesh&&t.createNodeMesh(e)});return s&&o.push(s),i.camera!==void 0&&o.push(r.getDependency(`camera`,i.camera).then(function(e){return r._getNodeRef(r.cameraCache,i.camera,e)})),r._invokeAll(function(t){return t.createNodeAttachment&&t.createNodeAttachment(e)}).forEach(function(e){o.push(e)}),this.nodeCache[e]=Promise.all(o).then(function(t){let o;if((o=i.isBone===!0?new vc:t.length>1?new mi:t.length===1?t[0]:new pi)!==t[0])for(let e=0,n=t.length;e<n;e++)o.add(t[e]);if(i.name&&(o.userData.name=i.name,o.name=a),u4(o,i),i.extensions&&l4(n,o,i),i.matrix!==void 0){let e=new G;e.fromArray(i.matrix),o.applyMatrix4(e)}else i.translation!==void 0&&o.position.fromArray(i.translation),i.rotation!==void 0&&o.quaternion.fromArray(i.rotation),i.scale!==void 0&&o.scale.fromArray(i.scale);if(!r.associations.has(o))r.associations.set(o,{});else if(i.mesh!==void 0&&r.meshCache.refs[i.mesh]>1){let e=r.associations.get(o);r.associations.set(o,{...e})}return r.associations.get(o).nodes=e,o}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],r=this,i=new mi;n.name&&(i.name=r.createUniqueName(n.name)),u4(i,n),n.extensions&&l4(t,i,n);let a=n.nodes||[],o=[];for(let e=0,t=a.length;e<t;e++)o.push(r.getDependency(`node`,a[e]));return Promise.all(o).then(function(e){for(let t=0,n=e.length;t<n;t++){let n=e[t];n.parent===null?i.add(n):i.add(yy(n))}return r.associations=(e=>{let t=new Map;for(let[e,n]of r.associations)(e instanceof es||e instanceof cr)&&t.set(e,n);return e.traverse(e=>{let n=r.associations.get(e);n!=null&&t.set(e,n)}),t})(i),i})}_createAnimationTracks(e,t,n,r,i){let a=[],o=e.name?e.name:e.uuid,s=[],c;function l(e){e.morphTargetInfluences&&s.push(e.name?e.name:e.uuid)}switch(a4[i.path]===a4.weights?(l(e),e.isGroup&&e.children.forEach(l)):s.push(o),a4[i.path]){case a4.weights:c=vp;break;case a4.rotation:c=bp;break;case a4.translation:case a4.scale:c=Sp;break;default:c=n.itemSize===1?vp:Sp}let u=r.interpolation===void 0?dt:o4[r.interpolation],d=this._getArrayFromAccessor(n);for(let e=0,n=s.length;e<n;e++){let n=new c(s[e]+`.`+a4[i.path],t.array,d,u);r.interpolation===`CUBICSPLINE`&&this._createCubicSplineTrackInterpolant(n),a.push(n)}return a}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let e=m4(t.constructor),n=new Float32Array(t.length);for(let r=0,i=t.length;r<i;r++)n[r]=t[r]*e;t=n}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(e){return new(this instanceof bp?T2:C2)(this.times,this.values,this.getValueSize()/3,e)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function _4(e,t,n){let r=t.attributes,i=[];function a(t,r){return n.getDependency(`accessor`,t).then(function(t){e.setAttribute(r,t)})}for(let t in r){let n=i4[t]||t.toLowerCase();n in e.attributes||i.push(a(r[t],n))}if(t.indices!==void 0&&!e.index){let r=n.getDependency(`accessor`,t.indices).then(function(t){e.setIndex(t)});i.push(r)}return Tn.workingColorSpace!==`srgb-linear`&&`COLOR_0`in r&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Tn.workingColorSpace}" not supported.`),u4(e,t),function(e,t,n){let r=t.attributes,i=new da;if(r.POSITION!==void 0){let e=n.json.accessors[r.POSITION],t=e.min,a=e.max;if(t!==void 0&&a!==void 0){if(i.set(new W(t[0],t[1],t[2]),new W(a[0],a[1],a[2])),e.normalized){let t=m4(e4[e.componentType]);i.min.multiplyScalar(t),i.max.multiplyScalar(t)}}else{console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`);return}}else return;let a=t.targets;if(a!==void 0){let e=new W,t=new W;for(let r=0,i=a.length;r<i;r++){let i=a[r];if(i.POSITION!==void 0){let r=n.json.accessors[i.POSITION],a=r.min,o=r.max;if(a!==void 0&&o!==void 0){if(t.setX(Math.max(Math.abs(a[0]),Math.abs(o[0]))),t.setY(Math.max(Math.abs(a[1]),Math.abs(o[1]))),t.setZ(Math.max(Math.abs(a[2]),Math.abs(o[2]))),r.normalized){let e=m4(e4[r.componentType]);t.multiplyScalar(e)}e.max(t)}else console.warn(`THREE.GLTFLoader: Missing min/max properties for accessor POSITION.`)}}i.expandByVector(e)}e.boundingBox=i;let o=new lo;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,e.boundingSphere=o}(e,t,n),Promise.all(i).then(function(){return t.targets===void 0?e:function(e,t,n){let r=!1,i=!1,a=!1;for(let e=0,n=t.length;e<n;e++){let n=t[e];if(n.POSITION!==void 0&&(r=!0),n.NORMAL!==void 0&&(i=!0),n.COLOR_0!==void 0&&(a=!0),r&&i&&a)break}if(!r&&!i&&!a)return Promise.resolve(e);let o=[],s=[],c=[];for(let l=0,u=t.length;l<u;l++){let u=t[l];if(r){let t=u.POSITION===void 0?e.attributes.position:n.getDependency(`accessor`,u.POSITION);o.push(t)}if(i){let t=u.NORMAL===void 0?e.attributes.normal:n.getDependency(`accessor`,u.NORMAL);s.push(t)}if(a){let t=u.COLOR_0===void 0?e.attributes.color:n.getDependency(`accessor`,u.COLOR_0);c.push(t)}}return Promise.all([Promise.all(o),Promise.all(s),Promise.all(c)]).then(function(t){let n=t[0],o=t[1],s=t[2];return r&&(e.morphAttributes.position=n),i&&(e.morphAttributes.normal=o),a&&(e.morphAttributes.color=s),e.morphTargetsRelative=!0,e})}(e,t.targets,n)})}var v4=Math.PI,y4=18.2,b4=-.9000000000000004,x4=[-6.7,-3.26,.13,4.1],S4=-.585,C4=.132,Y=typeof window<`u`&&(/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||matchMedia(`(pointer:coarse)`).matches&&!matchMedia(`(pointer:fine)`).matches),w4=(()=>{if(typeof document>`u`)return{isSoftwareGl:!1,isLowEndGpu:!1};try{let e=document.createElement(`canvas`).getContext(`webgl2`);if(!e)return{isSoftwareGl:!0,isLowEndGpu:!0};let t=e.getExtension(`WEBGL_debug_renderer_info`),n=t?t.UNMASKED_RENDERER_WEBGL:e.RENDERER,r=String(e.getParameter(n)??``);e.getExtension(`WEBGL_lose_context`)?.loseContext();let i=/SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(r),a=typeof navigator<`u`&&typeof navigator.hardwareConcurrency==`number`&&navigator.hardwareConcurrency<=4;return{isSoftwareGl:i,isLowEndGpu:i||/Intel.*(HD|UHD|Graphics 4\d\d|Graphics 5\d\d|Graphics 6\d\d|Celeron|Pentium)|Mali-[GT][0-6]|Adreno.*(3\d\d|4\d\d|5\d\d|61\d|62\d|63\d)|PowerVR|GT 7\d0|GT 1030|MX1\d0|MX2\d0/i.test(r)||!Y&&a}}catch{return{isSoftwareGl:!1,isLowEndGpu:!1}}})(),T4=w4.isSoftwareGl,E4=w4.isLowEndGpu,e3=[{yaw:0,pitch:.155,dist:5.72,label:`Chase`},{yaw:0,pitch:.088,dist:5.7,label:`Cockpit`}],X=(e,t)=>e+Math.random()*(t-e),Z=(e,t,n)=>Math.max(t,Math.min(n,e)),t3={idle:`./audio/idle.mp3`,high:`./audio/high.mp3`,revBurst:`./audio/rev_burst.mp3`,flutter:`./audio/flutter.mp3`,pop1:`./audio/pop1.mp3`,pop2:`./audio/pop2.mp3`,pop3:`./audio/pop3.mp3`,pop4:`./audio/pop4.mp3`},n3=8200,r3=850,i3=.62;function a3(e,t,n,r=0,i=0){let a=t.sampleRate,o=t.numberOfChannels,s=Z(Math.floor(r*a),0,Math.max(0,t.length-1)),c=(i>r+.4&&i*a<=t.length?Math.floor(i*a):t.length)-s,l=Math.min(Math.floor(n*a),Math.floor(c*.18)),u=c-l;if(u<=l||c<a*.35)return t;let d=e.createBuffer(o,u,a);for(let e=0;e<o;e++){let n=t.getChannelData(e),r=d.getChannelData(e);for(let e=0;e<u-l;e++)r[e]=n[s+l+e];let i=Math.max(1,l-1);for(let e=0;e<l;e++){let t=e/i,a=Math.cos(t*Math.PI*.5),o=Math.sin(t*Math.PI*.5),c=n[s+u+e],d=n[s+e];r[u-l+e]=c*a+d*o}}return d}function o3(e,t,n,r=.01){let i=t.sampleRate,a=t.numberOfChannels,o=t.getChannelData(0),s=0,c=Math.min(o.length-1,Math.floor(i*.08));for(;s<c&&Math.abs(o[s])<r;)s++;s=Math.max(0,s-Math.floor(i*.004));let l=Math.max(1,t.length-s),u=Math.min(Math.floor(n*i),Math.floor(l*.35)),d=e.createBuffer(a,l,i);for(let e=0;e<a;e++){let n=t.getChannelData(e),r=d.getChannelData(e);for(let e=0;e<l;e++)r[e]=n[s+e];for(let e=0;e<u;e++){let t=l-1-e,n=e/Math.max(1,u);r[t]*=n}}return d}var s3=class{constructor(){this.ac=null,this.masterGain=null,this.masterLp=null,this.compressor=null,this.pop4Limiter=null,this.tunnelSendGain=null,this.tunnelFilter=null,this.tunnelConvolver=null,this.tunnelWetGain=null,this.pop4ReverbSend=null,this.tunnelConnected=!1,this.tunnelTailTimer=0,this.audioParamTimer=0,this.lastHorn=!1,this.paramCache=new Float64Array(16).fill(NaN),this.engineFilter=null,this.engineGain=null,this.idleGain=null,this.highGain=null,this.idleSrc=null,this.highSrc=null,this.oneShotGain=null,this.samples={pops:[]},this.rawBuffers={},this.preloadStarted=!1,this.samplesLoading=!1,this.samplesReady=!1,this.thudOsc=null,this.thudGain=null,this.crunchGain=null,this.rpm=r3,this.gear=1,this.shiftTimer=0,this.crashAmt=0,this.wasThrottleOn=!1,this.lastPopIdx=-1,this.popCooldown=0,this.pop4Cooldown=0,this.burstShotsLeft=0,this.burstShotTimer=0,this.burstInside=!1,this.burstDuckTimer=0,this.activePop4Src=null,this.activePop4Gain=null,this.twoStepTimer=0,this.flutterCooldown=0,this.revBurstCooldown=0,this.throttleLoad=0,this.muted=!1,this.masterVolume=i3,this.disposed=!1,this.onVisibility=()=>{this.ac&&(document.hidden?this.ac.suspend():this.muted||this.ac.resume())},document.addEventListener(`visibilitychange`,this.onVisibility)}get currentGear(){return this.gear}get currentRpm(){return this.rpm}get isMuted(){return this.muted}get volume(){return this.masterVolume}setMuted(e){this.muted=e,this.syncMasterGain()}toggleMute(){return this.muted=!this.muted,this.syncMasterGain(),this.muted}setVolume(e){this.masterVolume=Z(e,0,1),this.masterVolume>.001&&this.muted&&(this.muted=!1),this.syncMasterGain()}syncMasterGain(){if(!this.ac||!this.masterGain)return;let e=this.muted?0:this.masterVolume;this.masterGain.gain.setTargetAtTime(e,this.ac.currentTime,.025),!this.muted&&this.ac.state===`suspended`&&!document.hidden&&this.ac.resume()}preload(){if(this.preloadStarted||this.disposed)return;this.preloadStarted=!0;let e=Object.entries(t3);for(let[t,n]of e)fetch(n).then(e=>{if(!e.ok)throw Error(`HTTP ${e.status} for ${n}`);return e.arrayBuffer()}).then(e=>{this.disposed||(this.rawBuffers[t]=e,this.ac&&!this.samplesReady&&!this.samplesLoading&&this.decodeAndStartSamples())}).catch(e=>{console.warn(`Audio preload warning (${n}):`,e)})}unlock(){if(this.disposed)return;if(this.ac){this.ac.state===`suspended`&&!document.hidden&&this.ac.resume(),!this.samplesReady&&!this.samplesLoading&&this.decodeAndStartSamples();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;let t=new e,n=t.sampleRate,r=t.createBiquadFilter();r.type=`lowpass`,r.frequency.value=9500,r.Q.value=.55;let i=t.createDynamicsCompressor();i.threshold.value=-12,i.knee.value=18,i.ratio.value=4,i.attack.value=.004,i.release.value=.18;let a=t.createGain();a.gain.value=this.muted?0:this.masterVolume,r.connect(i),i.connect(a);let o=t.createWaveShaper();o.curve=Float32Array.from({length:512},(e,t)=>{let n=t/255.5-1;return Math.tanh(n*1.15)/Math.tanh(1.15)}),o.connect(a);let s=t.createGain();s.gain.value=1;let c=t.createBiquadFilter();c.type=`lowpass`,c.frequency.value=3400,c.Q.value=.55;let l=t.createConvolver(),u=Math.floor(n*1.15),d=t.createBuffer(2,u,n),f=[[.021,.72],[.044,.56],[.072,.44],[.106,.34],[.148,.25],[.198,.18]];for(let e=0;e<2;e++){let t=d.getChannelData(e);for(let e=0;e<u;e++){let r=e/n,i=Math.exp(-r*3.1)*Math.min(1,r/.014);t[e]=(Math.random()*2-1)*i*.42}for(let[r,i]of f){let a=Math.floor((r+(e===0?0:.0045))*n);a<u&&(t[a]+=i,a+1<u&&(t[a+1]+=i*.45))}}l.buffer=d;let p=t.createGain();p.gain.value=0;let m=t.createGain();m.gain.value=.85,c.connect(l),l.connect(p),p.connect(a),o.connect(m),m.connect(s),a.connect(t.destination);let h=t.createBiquadFilter();h.type=`lowpass`,h.frequency.value=2600,h.Q.value=.72;let g=t.createGain();g.gain.value=.72;let _=t.createGain();_.gain.value=0;let v=t.createGain();v.gain.value=0,_.connect(h),v.connect(h),h.connect(g),g.connect(r),g.connect(s);let y=t.createGain();y.gain.value=.92,y.connect(r),y.connect(s);let b=(e,r)=>{let i=t.createBuffer(1,n*e|0,n);return r(i.getChannelData(0)),i},x=(e,n)=>{let r=t.createBufferSource();return r.buffer=e,r.loop=!0,r.connect(n),r.start(),r},S=(...e)=>{e.reduce((e,t)=>(e.connect(t),t))},C=e=>{let n=t.createGain();return n.gain.value=e,n},w=(e,n,r=.7)=>{let i=t.createBiquadFilter();return i.type=e,i.frequency.value=n,i.Q.value=r,i},T=b(2,e=>{for(let t=0;t<e.length;t++)e[t]=X(-1,1)}),E=b(2,e=>{let t=0;for(let n=0;n<e.length;n++){let r=X(-1,1);t=(t+.04*r)/1.04,e[n]=t*3.5}}),D=b(2,e=>{let t=0,n=0,r=0;for(let i=0;i<e.length;i++){let a=X(-1,1);t=.997*t+a*.029,n=.985*n+a*.032,r=.95*r+a*.048,e[i]=(t+n+r+a*.14)*2.2}}),O=C(0),k=w(`bandpass`,820,1.9),A=w(`bandpass`,1480,1.6),j=C(.85),M=C(.55);x(D,k),x(D,A),S(k,j,O),S(A,M,O);let N=w(`lowpass`,2600,.7);S(O,N,i),N.connect(s);let P=C(0),F=w(`bandpass`,420,1);x(E,F),S(F,P,i);let ee=(e,t,n)=>{let i=C(0),a=w(e,t,n);return S(a,i,r),x(T,a),i.gain},I=C(0);I.connect(r);for(let e of[405,510]){let n=t.createOscillator();n.type=`square`,n.frequency.value=e,n.connect(I),n.start()}this.ac=t,this.masterLp=r,this.compressor=i,this.pop4Limiter=o,this.tunnelSendGain=s,this.tunnelFilter=c,this.tunnelConvolver=l,this.tunnelWetGain=p,this.pop4ReverbSend=m,this.masterGain=a,this.engineFilter=h,this.engineGain=g,this.idleGain=_,this.highGain=v,this.oneShotGain=y,this.driftF1=k.frequency,this.driftF2=A.frequency,this.brake=P.gain,this.hg=I,this.wind=ee(`lowpass`,500,.5),this.road=ee(`bandpass`,900,.6),this.skid=O.gain,this.pass=ee(`bandpass`,420,1),this.hit=ee(`lowpass`,260,1);let te=C(0),ne=w(`bandpass`,2100,2.2);x(T,ne),S(ne,te,i),this.scrape=te.gain;let re=t.createOscillator();re.type=`triangle`,re.frequency.value=68;let ie=C(0);re.connect(ie),ie.connect(i),re.start(),this.thudOsc=re,this.thudGain=ie;let L=C(0),ae=w(`bandpass`,1150,.9);x(T,ae),S(ae,L,i),this.crunchGain=L,t.state===`suspended`&&!document.hidden&&t.resume(),this.preload(),this.decodeAndStartSamples()}async fetchArrayBuffer(e){let t=this.rawBuffers[e];if(t)return t;try{let t=await fetch(t3[e]);if(!t.ok)throw Error(`HTTP ${t.status}`);let n=await t.arrayBuffer();return this.rawBuffers[e]=n,n}catch(t){return console.warn(`Could not load audio sample "${e}":`,t),null}}async decodeSample(e,t){let n=await this.fetchArrayBuffer(t);if(!n||this.disposed)return null;try{return await e.decodeAudioData(n.slice(0))}catch(e){return console.warn(`Could not decode audio sample "${t}":`,e),null}}async decodeAndStartSamples(){let e=this.ac;if(!(!e||this.samplesLoading||this.samplesReady||this.disposed)){this.samplesLoading=!0;try{let[t,n,r,i,a,o,s,c]=await Promise.all([this.decodeSample(e,`idle`),this.decodeSample(e,`high`),this.decodeSample(e,`revBurst`),this.decodeSample(e,`flutter`),this.decodeSample(e,`pop1`),this.decodeSample(e,`pop2`),this.decodeSample(e,`pop3`),this.decodeSample(e,`pop4`)]);if(this.disposed||this.ac!==e)return;if(t&&(this.samples.idle=a3(e,t,.06,.03,Math.max(.5,t.duration-.03))),n){let t=n.duration>2.2?1.72:Math.max(.5,n.duration-.04);this.samples.high=a3(e,n,.085,.06,t)}if(r&&(this.samples.revBurst=o3(e,r,.05)),i&&(this.samples.flutter=o3(e,i,.06)),this.samples.pops=[a,o,s].filter(e=>!!e).map(t=>o3(e,t,.03)),c&&(this.samples.pop4=o3(e,c,.025,.008)),this.samples.idle&&this.idleGain){let t=e.createBufferSource();t.buffer=this.samples.idle,t.loop=!0,t.playbackRate.value=1,t.connect(this.idleGain),t.start(),this.idleSrc=t}if(this.samples.high&&this.highGain){let t=e.createBufferSource();t.buffer=this.samples.high,t.loop=!0,t.playbackRate.value=.85,t.connect(this.highGain),t.start(),this.highSrc=t}this.rawBuffers={},this.samplesReady=!0}finally{this.samplesLoading=!1}}}playOneShot(e,t,n=1,r){let i=this.ac,a=this.oneShotGain;if(!i||!a||!e||this.muted||i.state!==`running`)return;let o=i.createBufferSource();o.buffer=e,o.playbackRate.value=n;let s=i.createGain();if(s.gain.value=t,r&&r>0){let e=i.createBiquadFilter();e.type=`lowpass`,e.frequency.value=r,e.Q.value=.6,o.connect(e),e.connect(s)}else o.connect(s);s.connect(a),o.onended=()=>{o.disconnect(),s.disconnect()},o.start()}triggerRandomPop(e,t){if(this.popCooldown>0)return;this.onPop?.(Z(e/.45,.65,1.3)),this.popCooldown=X(.28,.44);let n=this.samples.pops;if(!n.length)return;let r=Math.floor(Math.random()*n.length);n.length>1&&r===this.lastPopIdx&&(r=(r+1+Math.floor(Math.random()*(n.length-1)))%n.length),this.lastPopIdx=r;let i=X(.95,1.05),a=e*(t?.62:1);this.playOneShot(n[r],a,i,t?3800:7500)}triggerHeavyBang(e,t,n=!1,r=!1){if(!r&&this.pop4Cooldown>0)return;this.onPop?.(Z(1.18+(e-.8)*.45,1.12,1.35)),this.pop4Cooldown=n?.08:X(.24,.34),this.popCooldown=Math.max(this.popCooldown,n?.12:.22);let i=this.ac,a=this.pop4Limiter??this.masterGain??this.oneShotGain;if(!i||!a||this.muted||i.state!==`running`)return;let o=this.samples.pop4??this.samples.pops[0];if(!o)return;let s=i.currentTime;if(this.activePop4Src&&this.activePop4Gain){let e=this.activePop4Src,t=this.activePop4Gain;try{t.gain.cancelScheduledValues(s),t.gain.setValueAtTime(Math.max(.001,t.gain.value),s),t.gain.exponentialRampToValueAtTime(.001,s+.015),e.stop(s+.02)}catch{}this.activePop4Src=null,this.activePop4Gain=null}let c=i.createBufferSource();c.buffer=o,c.playbackRate.value=X(.95,1.05);let l=i.createBiquadFilter();l.type=`lowpass`,l.frequency.value=t?5800:12e3,l.Q.value=.6;let u=i.createGain();u.gain.value=(this.samples.pop4?e:e*.45)*(t?.72:1),c.connect(l),l.connect(u),u.connect(a),this.activePop4Src=c,this.activePop4Gain=u,c.onended=()=>{c.disconnect(),l.disconnect(),u.disconnect(),this.activePop4Src===c&&(this.activePop4Src=null,this.activePop4Gain=null)},c.start()}triggerFlutter(e){if(!this.samples.flutter||this.flutterCooldown>0)return;let t=X(.96,1.04),n=e?.36:.56;this.playOneShot(this.samples.flutter,n,t,e?4200:8800),this.flutterCooldown=.8}triggerCrashSound(e,t){let n=this.ac;if(!n||this.muted||n.state!==`running`)return;let r=n.currentTime,i=Z(t/55,.35,1.35);this.thudOsc&&this.thudGain&&(this.thudOsc.frequency.cancelScheduledValues(r),this.thudOsc.frequency.setValueAtTime(e===3?98:e===2?115:140,r),this.thudOsc.frequency.exponentialRampToValueAtTime(34,r+(e===3?.38:.22)),this.thudGain.gain.cancelScheduledValues(r),this.thudGain.gain.setValueAtTime(.001,r),this.thudGain.gain.linearRampToValueAtTime((e===3?.62:e===2?.44:.2)*i,r+.01),this.thudGain.gain.exponentialRampToValueAtTime(.001,r+(e===3?.46:e===2?.28:.14))),this.crunchGain&&(this.crunchGain.gain.cancelScheduledValues(r),this.crunchGain.gain.setValueAtTime(.001,r),this.crunchGain.gain.linearRampToValueAtTime((e===3?.46:e===2?.28:.16)*i,r+.008),this.crunchGain.gain.exponentialRampToValueAtTime(.001,r+(e===3?.42:e===2?.24:.11)))}triggerRevBurst(e){if(!this.samples.revBurst||this.revBurstCooldown>0)return;let t=X(.96,1.04),n=e?.24:.38;this.playOneShot(this.samples.revBurst,n,t,e?3600:7e3),this.revBurstCooldown=1.4}update(e){let t=e.dt,n=Math.abs(e.v),r=[0,19,35,52,70,89,110],i=1;for(;i<6&&n>r[i];)i++;let a=Z((n-r[i-1])/(r[i]-r[i-1]),0,1),o=n<.5?e.up?5600:r3:i===1?r3+a*6950:4100+a*3950;this.popCooldown=Math.max(0,this.popCooldown-t),this.pop4Cooldown=Math.max(0,this.pop4Cooldown-t),this.burstShotTimer=Math.max(0,this.burstShotTimer-t),this.burstDuckTimer=Math.max(0,this.burstDuckTimer-t),this.twoStepTimer=Math.max(0,this.twoStepTimer-t),this.flutterCooldown=Math.max(0,this.flutterCooldown-t),this.revBurstCooldown=Math.max(0,this.revBurstCooldown-t),this.shiftTimer=Math.max(0,this.shiftTimer-t),i>this.gear&&e.up&&(this.shiftTimer=.12,this.rpm>6e3?this.triggerHeavyBang(2.56,e.inside):this.rpm>4200&&this.triggerRandomPop(.48,e.inside));let s=e.up,c=this.wasThrottleOn&&!s,l=!this.wasThrottleOn&&s;if((s||e.hb)&&(this.burstShotsLeft=0),c&&!e.hb?(i>4&&this.rpm>3800&&this.triggerFlutter(e.inside),i>=5&&this.rpm>3900?(this.triggerHeavyBang(3.1,e.inside,!0,!0),this.burstShotsLeft=5,this.burstShotTimer=X(.115,.155),this.burstDuckTimer=.28,this.burstInside=e.inside):this.rpm>5600?this.triggerHeavyBang(2.48,e.inside):this.rpm>3500&&this.triggerRandomPop(.42,e.inside)):l&&!e.hb&&n<4.5&&this.triggerRevBurst(e.inside),this.burstShotsLeft>0&&this.burstShotTimer<=0&&(this.triggerHeavyBang(X(2.84,3.16),this.burstInside,!0,!0),this.burstShotsLeft--,this.burstShotTimer=X(.115,.155),this.burstDuckTimer=.24),s&&!e.hb&&(n<2.2&&this.rpm>4600||this.rpm>7450)&&this.twoStepTimer<=0&&(this.triggerHeavyBang(2.36,e.inside),this.twoStepTimer=X(.26,.42)),this.wasThrottleOn=s,this.gear=i,this.rpm+=(o-this.rpm)*Math.min(1,t*(s?9.5:6.5)),this.rpm=Z(this.rpm,r3,n3),this.throttleLoad+=((s&&!e.hb?1:0)-this.throttleLoad)*Math.min(1,t*11),e.hitImpact>0&&(this.crashAmt=Math.min(1.5,e.hitImpact/15)),this.crashAmt*=Math.exp(-t*6),!this.ac)return;let u=this.ac.currentTime;e.horn!==this.lastHorn&&(this.lastHorn=e.horn,this.hg.gain.setTargetAtTime(e.horn?.07:0,u,.015));let d=Z(e.tunnelAmt??0,0,1);if(d>=.004)this.tunnelTailTimer=1.3,!this.tunnelConnected&&this.tunnelSendGain&&this.tunnelFilter&&(this.tunnelSendGain.connect(this.tunnelFilter),this.tunnelConnected=!0);else if(this.tunnelConnected&&(this.tunnelTailTimer-=t,this.tunnelTailTimer<=0&&this.tunnelSendGain&&this.tunnelFilter)){try{this.tunnelSendGain.disconnect(this.tunnelFilter)}catch{}this.tunnelConnected=!1}if(this.audioParamTimer+=t,this.audioParamTimer<.032&&e.hitImpact<=0)return;this.audioParamTimer=0;let f=this.paramCache,p=(e,t,n,r=.05,i=5e-4)=>{(Math.abs(n-f[e])>i||Number.isNaN(f[e]))&&(f[e]=n,t.setTargetAtTime(n,u,r))},m=Z((this.rpm-2600)/2900,0,1),h=Math.cos(m*Math.PI*.5),g=Math.sin(m*Math.PI*.5),_=Z(.84+(this.rpm-r3)/4650*.54,.78,1.42),v=Z(.76+(this.rpm-2600)/5600*.66,.75,1.45);this.idleSrc&&p(0,this.idleSrc.playbackRate,_,.045,.002),this.highSrc&&p(1,this.highSrc.playbackRate,v,.045,.002),this.idleGain&&p(2,this.idleGain.gain,h*.85,.05,.002),this.highGain&&p(3,this.highGain.gain,g*.92,.05,.002);let y=(this.rpm-r3)/7350,b=1650+y*1650+this.throttleLoad*(2400+y*2200),x=e.inside?.62:1;if(this.tunnelWetGain){let t=d*(e.inside?.56:.98);p(4,this.tunnelWetGain.gain,t,.08,.002)}if(this.engineFilter&&p(5,this.engineFilter.frequency,Z(b*x*(1+d*.14),900,9200),.06,12),this.engineGain){let t=.42+this.throttleLoad*.48+y*.14,n=this.shiftTimer>0?.34:1,r=e.sliding?.84:1,i=this.burstDuckTimer>0?.72:1,a=1+d*.14;p(6,this.engineGain.gain,t*n*r*i*a,.04,.002)}let S=e.sliding||e.hb&&n>6||e.down&&n>28,C=Z(Math.abs(e.beta)*2.2+(e.hb&&n>6?.48:0),0,1),w=Z(n/45,0,1);if(S){let e=Math.sin(u*14)*32+Math.sin(u*23)*18;p(7,this.driftF1,760+C*210+w*140+e,.07,4),p(8,this.driftF2,1380+C*290+w*180+e*1.25,.07,4)}let T=S?Z(.28+C*.3,0,.58)*(e.inside?.7:1):0;p(9,this.skid,T,.06,.002);let E=e.down&&e.v>6||S?Z(.3+C*.24,0,.54)*(e.inside?.75:1):0;p(10,this.brake,E,.06,.002),p(11,this.wind,n*n*12e-6,.1,2e-4),p(12,this.road,n*4e-4,.1,2e-4),p(13,this.pass,e.whoosh*.5,.05,.002),p(14,this.hit,this.crashAmt*1.5,.01,.002),p(15,this.scrape,e.scraping&&n>8?Z(n/65,.1,.24):0,.05,.002)}dispose(){this.disposed=!0,document.removeEventListener(`visibilitychange`,this.onVisibility);try{this.idleSrc?.stop(),this.highSrc?.stop()}catch{}this.idleSrc?.disconnect(),this.highSrc?.disconnect();try{this.thudOsc?.stop()}catch{}this.thudOsc?.disconnect(),this.thudGain?.disconnect(),this.crunchGain?.disconnect(),this.idleGain?.disconnect(),this.highGain?.disconnect(),this.engineFilter?.disconnect(),this.engineGain?.disconnect(),this.oneShotGain?.disconnect(),this.masterLp?.disconnect(),this.compressor?.disconnect(),this.pop4Limiter?.disconnect(),this.pop4ReverbSend?.disconnect(),this.tunnelSendGain?.disconnect(),this.tunnelFilter?.disconnect(),this.tunnelConvolver?.disconnect(),this.tunnelWetGain?.disconnect(),this.masterGain?.disconnect(),this.ac&&(this.ac.close(),this.ac=null)}},c3=class{constructor(e){this.crashFlash=0,this.muteBtn=null,this.volSlider=null,this.dialCache=null,this.mapCtx=null,this.nearTimer=0,this.onOrientChange=()=>{window.setTimeout(()=>this.syncOrientation(),120)},this.onResize=()=>{this.syncOrientation()},this.wrapper=document.createElement(`div`),this.wrapper.id=`bmw-hud-root`;let t=Math.round((e.initialVolume??.62)*100);this.wrapper.innerHTML=`
      <div id="game-vignette"></div>
      <div id="crash-vignette"></div>
      <div id="gfx-ctl"><span class="gfx-lbl">Graphics</span><select id="gfx-select" aria-label="Graphics Quality"><option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option></select></div>
      <div id="audio-ctl">
        <button id="btn-mute" type="button" aria-label="Toggle audio mute" title="Mute / Unmute (M)"></button>        <button id="btn-drift" type="button" aria-label="Toggle drift mode" aria-pressed="false" title="Drift Mode: OFF"></button>
        <input id="vol-slider" type="range" min="0" max="100" value="${t}" aria-label="Master volume" />
      </div>
      <div id="toast"></div>
      <div id="loader">
        <div class="ld-ring"></div>
        <div class="ld-title">BMW Sunset Highway</div>
        <div class="ld-sub">Loading 3D scene…</div>
      </div>
      <div id="rot">
        <div class="rot-card">
          <svg class="rot-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
            <rect x="7" y="2" width="10" height="20" rx="2"/>
            <path d="M12 18h.01"/>
          </svg>
          <div class="rot-t">Rotate Screen</div>
          <div class="rot-s">Full screen khelne ke liye apna phone landscape mode mein rotate karein</div>
        </div>
      </div>
      <div id="mob-ui">
        <button id="btn-horn" class="gbtn side-btn" aria-label="Horn">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M11 5L6 9H2v6h4l5 4V5z"/>
            <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
            <path d="M19.07 4.93a10 10 0 0 1 0 14.14"/>
          </svg>
        </button>
        <button id="btn-cam" class="gbtn side-btn" aria-label="Camera">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/>
            <circle cx="12" cy="13" r="4"/>
          </svg>
        </button>
        <div class="steer-wrap">
          <button id="btn-l" class="gbtn steer-btn" aria-label="Left">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="15 18 9 12 15 6"/>
            </svg>
          </button>
          <button id="btn-r" class="gbtn steer-btn" aria-label="Right">
            <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="9 18 15 12 9 6"/>
            </svg>
          </button>
        </div>
        <div class="pedals-wrap">
          <button id="btn-hb" class="gbtn hb-btn" aria-label="Handbrake">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M7.5 8.5a9.2 9.2 0 0 0 0 11"/>
              <path d="M20.5 8.5a9.2 9.2 0 0 1 0 11"/>
              <circle cx="14" cy="14" r="6"/>
              <circle cx="14" cy="14" r="1.8" fill="currentColor" stroke="none"/>
              <line x1="14" y1="14" x2="18.2" y2="9.8" stroke-width="2.2"/>
            </svg>
          </button>
          <button id="btn-brk" class="gbtn brk-btn" aria-label="Brake">
            <svg width="26" height="18" viewBox="0 0 28 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <rect x="2" y="2" width="24" height="14" rx="3"/>
              <line x1="8" y1="6" x2="8" y2="12"/>
              <line x1="14" y1="6" x2="14" y2="12"/>
              <line x1="20" y1="6" x2="20" y2="12"/>
            </svg>
            <span class="ped-lbl">Brake</span>
          </button>
          <button id="btn-gas" class="gbtn gas-btn" aria-label="Gas">
            <svg width="24" height="36" viewBox="0 0 24 36" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
              <rect x="3" y="2" width="18" height="32" rx="4"/>
              <line x1="8" y1="9" x2="16" y2="9"/>
              <line x1="8" y1="15" x2="16" y2="15"/>
              <line x1="8" y1="21" x2="16" y2="21"/>
              <line x1="8" y1="27" x2="16" y2="27"/>
            </svg>
            <span class="ped-lbl">Gas</span>
          </button>
        </div>
      </div>
      <canvas id="minimap" width="220" height="220"></canvas>
      <canvas id="m" width="440" height="440"></canvas>
      <div id="h"></div>
    `,document.body.appendChild(this.wrapper),this.loaderEl=this.wrapper.querySelector(`#loader`),this.rotEl=this.wrapper.querySelector(`#rot`),this.toastEl=this.wrapper.querySelector(`#toast`),this.hintEl=this.wrapper.querySelector(`#h`),this.crashVigEl=this.wrapper.querySelector(`#crash-vignette`);let n=this.wrapper.querySelector(`#m`);this.meterCtx=n.getContext(`2d`),Y||(this.dialCache=this.buildStaticDialCache());let r=this.wrapper.querySelector(`#minimap`);this.mapCtx=r?r.getContext(`2d`):null,Y&&document.body.classList.add(`mob`),this.syncOrientation(),window.addEventListener(`orientationchange`,this.onOrientChange),window.addEventListener(`resize`,this.onResize);let i=()=>{let e=document.documentElement;!document.fullscreenElement&&e.requestFullscreen&&e.requestFullscreen().catch(()=>{})},a=(t,n)=>{let r=this.wrapper.querySelector(`#${t}`);if(!r)return;let a=new Set,o=t=>{a.delete(t.pointerId),a.size||(e.onKeyChange(n,!1),r.classList.remove(`act`))};r.addEventListener(`pointerdown`,t=>{t.preventDefault(),t.stopPropagation(),r.setPointerCapture(t.pointerId),a.add(t.pointerId),e.onKeyChange(n,!0),r.classList.add(`act`),e.onAudioUnlock(),Y&&window.innerWidth>window.innerHeight&&i()}),r.addEventListener(`pointerup`,o),r.addEventListener(`pointercancel`,o),r.addEventListener(`lostpointercapture`,o)};a(`btn-l`,`arrowleft`),a(`btn-r`,`arrowright`),a(`btn-gas`,`arrowup`),a(`btn-brk`,`arrowdown`),a(`btn-hb`,` `),a(`btn-horn`,`h`);let o=this.wrapper.querySelector(`#btn-cam`);o&&(o.addEventListener(`pointerdown`,t=>{t.preventDefault(),t.stopPropagation(),o.classList.add(`act`),e.onCameraToggle(),e.onAudioUnlock(),Y&&window.innerWidth>window.innerHeight&&i()}),o.addEventListener(`pointerup`,()=>o.classList.remove(`act`)),o.addEventListener(`pointercancel`,()=>o.classList.remove(`act`))),this.muteBtn=this.wrapper.querySelector(`#btn-mute`),this.volSlider=this.wrapper.querySelector(`#vol-slider`),this.setMuted(!1),this.muteBtn&&(this.muteBtn.addEventListener(`click`,t=>{t.stopPropagation();let n=e.onMuteToggle();this.setMuted(n)}),this.muteBtn.addEventListener(`pointerdown`,e=>e.stopPropagation())),this.driftBtn=this.wrapper.querySelector(`#btn-drift`),this.setDriftMode(!!e.initialDriftMode),this.driftBtn&&(this.driftBtn.addEventListener(`click`,t=>{t.stopPropagation();let n=e.onDriftToggle?e.onDriftToggle():!1;this.setDriftMode(!!n),this.driftBtn.blur()}),this.driftBtn.addEventListener(`pointerdown`,e=>e.stopPropagation())),this.gfxSelect=this.wrapper.querySelector(`#gfx-select`),this.gfxSelect&&(this.gfxSelect.value=e.initialQuality||`high`,this.gfxSelect.addEventListener(`pointerdown`,t=>t.stopPropagation()),this.gfxSelect.addEventListener(`mousedown`,t=>t.stopPropagation()),this.gfxSelect.addEventListener(`touchstart`,t=>t.stopPropagation(),{passive:!0}),this.gfxSelect.addEventListener(`keydown`,t=>t.stopPropagation()),this.gfxSelect.addEventListener(`change`,()=>{let val=this.gfxSelect.value;this.gfxSelect.blur(),requestAnimationFrame(()=>{e.onQualityChange&&e.onQualityChange(val)})})),this.volSlider&&(this.volSlider.addEventListener(`pointerdown`,e=>e.stopPropagation()),this.volSlider.addEventListener(`input`,()=>{let t=Number(this.volSlider?.value??62)/100;e.onVolumeChange(t),this.setMuted(t<=.001)}))}syncOrientation(){if(!Y)return;let e=window.innerWidth>window.innerHeight;document.body.classList.toggle(`land`,e),this.rotEl.classList.toggle(`show`,!e)}hideLoader(){this.loaderEl.classList.add(`hide`)}setLoadText(e){let t=this.loaderEl.querySelector(`.ld-sub`);t&&(t.textContent=e)}showError(e){this.loaderEl.classList.remove(`hide`);let t=this.loaderEl.querySelector(`.ld-ring`);t&&(t.style.display=`none`);let n=this.loaderEl.querySelector(`.ld-title`);n&&(n.textContent=`Could not start game`);let r=this.loaderEl.querySelector(`.ld-sub`);r&&(r.textContent=e,r.style.maxWidth=`82vw`,r.style.textAlign=`center`,r.style.lineHeight=`1.5`,r.style.color=`rgba(255,214,196,0.92)`),this.hintEl.textContent=``}showToast(e){this.toastEl.textContent=e,this.toastEl.classList.add(`show`),this.nearTimer=1.25}triggerCrashFlash(e){this.crashFlash=Math.max(this.crashFlash,Z(e,.25,1))}updateToast(e){this.nearTimer>0&&(this.nearTimer-=e,this.nearTimer<=0&&this.toastEl.classList.remove(`show`)),this.crashFlash>.005?(this.crashFlash=Math.max(0,this.crashFlash-e*1.9),this.crashVigEl.style.opacity=this.crashFlash.toFixed(3)):this.crashVigEl.style.opacity!==`0`&&(this.crashVigEl.style.opacity=`0`)}setHint(e){this.hintEl.textContent=e}renderMinimap(e,t,n){if(Y||!this.mapCtx)return;let r=this.mapCtx;r.clearRect(0,0,220,220),r.save(),r.beginPath(),r.arc(110,110,100,0,2*v4),r.fillStyle=`rgba(18, 20, 28, 0.34)`,r.fill(),r.lineWidth=2,r.strokeStyle=`rgba(255, 255, 255, 0.62)`,r.stroke(),r.clip();let i=e*950,a=n*.012,o=(e,t)=>{r.beginPath();for(let e=0;e<=24;e++){let t=e/24,n=220-t*220,o=t-.32,s=110+(i*o*Math.abs(o)*1.1+Math.sin(t*4.2+a)*9);e===0?r.moveTo(s,n):r.lineTo(s,n)}r.lineWidth=e,r.lineCap=`round`,r.strokeStyle=t,r.stroke()};o(22,`rgba(255, 255, 255, 0.42)`),o(14,`rgba(175, 184, 198, 0.42)`),r.beginPath();for(let e=7;e<=24;e++){let t=e/24,n=220-t*220,o=t-.32,s=110+i*o*Math.abs(o)*1.1+Math.sin(t*4.2+a)*9;e===7?r.moveTo(s,n):r.lineTo(s,n)}r.lineWidth=4,r.strokeStyle=`#38d2ff`,r.stroke();let s=110+Z((t+.9)*1.6,-9,9);r.beginPath(),r.moveTo(s,134.60000000000002),r.lineTo(s+11,160.60000000000002),r.lineTo(s,154.60000000000002),r.lineTo(s-11,160.60000000000002),r.closePath(),r.fillStyle=`#25d4ff`,r.fill(),r.lineWidth=2,r.strokeStyle=`#ffffff`,r.stroke(),r.restore(),r.fillStyle=`rgba(255, 255, 255, 0.9)`,r.font=`bold 20px Arial, sans-serif`,r.textAlign=`center`,r.textBaseline=`middle`,r.fillText(`N`,28,110)}setMuted(e){this.muteBtn&&(this.muteBtn.classList.toggle(`muted`,e),this.muteBtn.innerHTML=e?`<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>`:`<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M15.54 8.46a5 5 0 0 1 0 7.07"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14"/></svg>`)}setDriftMode(e){this.driftBtn&&(this.driftBtn.classList.toggle("active",!!e),this.driftBtn.setAttribute("aria-pressed",e?"true":"false"),this.driftBtn.title=e?"Drift Mode: ON (Click for Normal)":"Drift Mode: OFF (Click for Drift Mode)",this.driftBtn.innerHTML='<span class="drift-led"></span><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 20c2.2-2.6 5.2-3.4 7.5-4.4"/><path d="M8.5 21c2.4-2.2 5.4-2.8 7.8-3.8"/><path d="M10.5 7.5l5.5-2.6 3.2 1.8.8 3.2-5.4 2.7-3.2-1.7z"/><path d="M12.2 11.4l1.6 2.2"/><path d="M17.2 8.9l1.6 2.2"/></svg><span class="drift-lbl">DRIFT MODE</span>')}buildStaticDialCache(){let e=document.createElement(`canvas`);e.width=440,e.height=440;let t=e.getContext(`2d`),n=.75*v4,r=1.5*v4;t.fillStyle=`rgba(18, 20, 28, 0.36)`,t.beginPath(),t.arc(220,220,204,0,2*v4),t.fill(),t.lineWidth=3,t.strokeStyle=`rgba(255, 255, 255, 0.52)`,t.stroke(),t.lineWidth=14,t.lineCap=`butt`,t.strokeStyle=`rgba(255, 255, 255, 0.16)`,t.beginPath(),t.arc(220,220,186,n,n+r),t.stroke(),t.strokeStyle=`#ff2854`,t.beginPath(),t.arc(220,220,186,n+r*.77,n+r),t.stroke(),t.textAlign=`center`,t.textBaseline=`middle`;for(let e=0;e<=16;e++){let i=n+r*e/16,a=e%2==0,o=a?162:170;t.strokeStyle=e>=12.5?`#ff5574`:`rgba(255,255,255,0.82)`,t.lineWidth=a?4:2,t.beginPath(),t.moveTo(220+o*Math.cos(i),220+o*Math.sin(i)),t.lineTo(220+176*Math.cos(i),220+176*Math.sin(i)),t.stroke()}t.font=`bold 26px Arial, sans-serif`;for(let e=0;e<=8;e++){let i=n+r*e/8;t.fillStyle=e>=6.5?`#ff5270`:`#f4f7fb`,t.fillText(String(e),220+138*Math.cos(i),220+138*Math.sin(i))}return t.font=`bold 28px Arial, sans-serif`,t.fillStyle=`rgba(255,255,255,0.88)`,t.fillText(`KM/H`,220,300),e}renderMeter(e,t,n){if(Y)return;let r=this.meterCtx,i=.75*v4,a=1.5*v4,o=Z(n/8e3,0,1);r.clearRect(0,0,440,440),this.dialCache&&r.drawImage(this.dialCache,0,0),o>.005&&(r.lineWidth=14,r.lineCap=`butt`,r.strokeStyle=o>.77?`#ff2a55`:`#ffffff`,r.beginPath(),r.arc(220,220,186,i,i+a*o),r.stroke()),r.textAlign=`center`,r.textBaseline=`middle`,r.fillStyle=`#ffffff`,r.font=`italic bold 118px Arial, sans-serif`,r.fillText(String(e),220,224),r.font=`bold 68px Arial, sans-serif`,r.fillStyle=`#ffe033`,r.fillText(String(t),220,376)}dispose(){window.removeEventListener(`orientationchange`,this.onOrientChange),window.removeEventListener(`resize`,this.onResize),this.wrapper.remove()}},l3={value:0},u3={value:0},d3={value:0},f3={value:0},p3={value:0},m3=2400,h3=11.5,g3=[`causeway`,`causeway`,`underpass_approach`,`underpass`,`underpass_exit`,`causeway`,`bridge_approach`,`bridge`,`bridge`,`bridge_exit`,`overpass`,`causeway`];function _3(e){return(e%m3+m3)%m3}function v3(e){return g3[(e%12+12)%12]}function y3(e){let t=e<0?0:e>1?1:e;return t*t*(3-2*t)}function b3(e,t){let n=Math.sin(e*127.1+t*311.7)*43758.5453123;return n-Math.floor(n)}function x3(e,t){return t?(e%t+t)%t:e}function S3(e,t,n,r){let i=Math.floor(e),a=Math.floor(t),o=e-i,s=t-a,c=o*o*(3-2*o),l=s*s*(3-2*s),u=x3(i,n),d=x3(i+1,n),f=x3(a,r),p=x3(a+1,r);return(b3(u,f)*(1-c)+b3(d,f)*c)*(1-l)+(b3(u,p)*(1-c)+b3(d,p)*c)*l}var C3=_n.smoothstep;function w3(e){return Math.sin(e/160)*.7+Math.sin(e/370+1.3)*.5}var T3=`
uniform float uBend;
uniform float uBendS;
uniform float uElev;
uniform float uElevPhase;
uniform float uTravel;
float hwElevAt(float s) {
  float m = mod(mod(s, 2400.0) + 2400.0, 2400.0);
  if (m < 1200.0) return 0.0;
  if (m < 1400.0) {
    float t = (m - 1200.0) / 200.0;
    return 11.5 * t * t * (3.0 - 2.0 * t);
  }
  if (m < 1800.0) return 11.5;
  if (m < 2000.0) {
    float t = (m - 1800.0) / 200.0;
    return 11.5 * (1.0 - t * t * (3.0 - 2.0 * t));
  }
  return 0.0;
}
vec2 hwOffset(float zWorld) {
  float d = clamp(-zWorld, 0.0, 480.0);
  float zElev = clamp(zWorld, -680.0, 140.0);
  return vec2(uBend * d * d, hwElevAt(uTravel - zElev) - uElev);
}
`;function Q(e,t=``,n){let r=e.onBeforeCompile,i=e.customProgramCacheKey?.bind(e);return e.customProgramCacheKey=()=>`${i?i():``}_hwbend3_${t}`,e.onBeforeCompile=(t,i)=>{r&&r.call(e,t,i),n&&n(t,i),t.uniforms.uBend=l3,t.uniforms.uBendS=u3,t.uniforms.uElev=d3,t.uniforms.uElevPhase=f3,t.uniforms.uTravel=p3,t.vertexShader.includes(`vec2 hwOffset(`)||(t.vertexShader=T3+`
`+t.vertexShader),t.vertexShader.includes(`#include <project_vertex>`)?t.vertexShader=t.vertexShader.replace(`#include <project_vertex>`,`
      vec4 mvPosition = vec4( transformed, 1.0 );
      #ifdef USE_BATCHING
        mvPosition = batchingMatrix * mvPosition;
      #endif
      #ifdef USE_INSTANCING
        mvPosition = instanceMatrix * mvPosition;
      #endif
      vec4 hwWorld = modelMatrix * mvPosition;
      vec2 hwOff = hwOffset(hwWorld.z);
      hwWorld.x += hwOff.x;
      hwWorld.y += hwOff.y;
      mvPosition = viewMatrix * hwWorld;
      gl_Position = projectionMatrix * mvPosition;
    `):t.vertexShader.includes(`vec4 mvPosition = modelViewMatrix[ 3 ];`)&&(t.vertexShader=t.vertexShader.replace(`vec4 mvPosition = modelViewMatrix[ 3 ];`,`vec4 hwWorld = modelMatrix[ 3 ];
         vec2 hwOff = hwOffset(hwWorld.z);
         hwWorld.x += hwOff.x;
         hwWorld.y += hwOff.y;
         vec4 mvPosition = viewMatrix * hwWorld;`))},e.needsUpdate=!0,e}function E3(e,t,n){let r=new Set;e.traverse(e=>{if(!e.isMesh)return;let i=Array.isArray(e.material)?e.material:[e.material];for(let e of i)e&&!r.has(e)&&(r.add(e),n&&`envMap`in e&&(e.envMap=n),Q(e,t))})}function e6(){let e=new mi;e.name=`crash_world_fx`;let t=Y?32:56,n=function(){let e=document.createElement(`canvas`);e.width=e.height=32;let t=e.getContext(`2d`),n=t.createRadialGradient(16,16,.5,16,16,16);n.addColorStop(0,`rgba(255,255,248,1.0)`),n.addColorStop(.32,`rgba(255,202,96,0.94)`),n.addColorStop(.68,`rgba(255,102,22,0.38)`),n.addColorStop(1,`rgba(255,40,0,0.0)`),t.fillStyle=n,t.fillRect(0,0,32,32);let r=new iu(e);return r.colorSpace=yt,r.needsUpdate=!0,r}(),r=new Float32Array(t*3),i=new Float32Array(t*3);for(let e=0;e<t;e++)r[e*3+1]=-999;let a=new vo;a.setAttribute(`position`,new no(r,3)),a.setAttribute(`color`,new no(i,3));let o=Q(new Cl({map:n,size:Y?.16:.2,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.96,blending:2,depthWrite:!1,toneMapped:!1}),`crash_sparks`),s=new tu(a,o);s.frustumCulled=!1,e.add(s);let c=Array.from({length:t},()=>({active:!1,x:0,y:-999,z:0,vx:0,vy:0,vz:0,life:0,maxLife:.4,hot:1})),l=0,u=(e,n,r,i,a,o,s)=>{let u=Z(s,.4,2.2);for(let s=0;s<o;s++){let o=c[l++%t];o.active=!0,o.life=0,o.maxLife=X(.24,.56)*(.85+u*.2);let s=X(3.5,11.5)*u;o.x=e+X(-.18,.18),o.y=n+X(-.08,.16),o.z=r+X(-.18,.18),o.vx=i*s+X(-3.2,3.2)*u,o.vy=X(1.2,5.2)*(.7+u*.3),o.vz=a*s+X(-2.2,3.8)*u,o.hot=X(.25,1)}};return{worldGroup:e,spawnSparks:u,triggerCrashVisuals:(e,t,n,r,i,a)=>{e===1?u(t,n,r,i,a,Y?6:10,.78):e===2?u(t,n,r,i,a,Y?12:18,1.15):u(t,n,r,i,a,Y?22:34,1.65)},update:(e,n)=>{let o=!1;for(let a=0;a<t;a++){let t=c[a];if(!t.active)continue;if(o=!0,t.life+=e,t.life>=t.maxLife){t.active=!1,r[a*3+1]=-999,i[a*3]=0,i[a*3+1]=0,i[a*3+2]=0;continue}t.vy-=11.5*e;let s=Math.exp(-e*2.2);t.vx*=s,t.vz*=s,t.x+=t.vx*e,t.y+=t.vy*e,t.z+=(t.vz+n*.52)*e,t.y<.05&&(t.y=.05,t.vy=Math.abs(t.vy)*.42);let l=(1-t.life/t.maxLife)**1.3;r[a*3]=t.x,r[a*3+1]=t.y,r[a*3+2]=t.z,i[a*3]=l,i[a*3+1]=(.55+t.hot*.4)*l*l,i[a*3+2]=(.08+t.hot*.25)*l*l*l}o&&(a.attributes.position.needsUpdate=!0,a.attributes.color.needsUpdate=!0)},dispose:()=>{n.dispose(),a.dispose(),o.dispose()}}}var t6=class e extends q{constructor(t,n={}){super(t),this.isReflector=!0,this.type=`Reflector`,this.forceUpdate=!1,this._reflectionCameras=new WeakMap;let r=this,i=n.color===void 0?new K(8355711):new K(n.color),a=n.textureWidth||512,o=n.textureHeight||512,s=n.clipBias||0,c=n.shader||e.ReflectorShader,l=n.multisample===void 0?4:n.multisample,u=new To,d=new W,f=new W,p=new W,m=new G,h=new W(0,0,-1),g=new lr,_=new W,v=new W,y=new lr,b=new G,x=new dr(a,o,{samples:l,type:E}),S=new Cf({name:c.name===void 0?`unspecified`:c.name,uniforms:bf.clone(c.uniforms),fragmentShader:c.fragmentShader,vertexShader:c.vertexShader});S.uniforms.tDiffuse.value=x.texture,S.uniforms.color.value=i,S.uniforms.textureMatrix.value=b,this.material=S,this.onBeforeRender=function(e,t,n){let i=this.getReflectionCamera(n);if(f.setFromMatrixPosition(r.matrixWorld),p.setFromMatrixPosition(n.matrixWorld),m.extractRotation(r.matrixWorld),d.set(0,0,1),d.applyMatrix4(m),_.subVectors(f,p),_.dot(d)>0&&this.forceUpdate===!1)return;_.reflect(d).negate(),_.add(f),m.extractRotation(n.matrixWorld),h.set(0,0,-1),h.applyMatrix4(m),h.add(p),v.subVectors(f,h),v.reflect(d).negate(),v.add(f),i.position.copy(_),i.up.set(0,1,0),i.up.applyMatrix4(m),i.up.reflect(d),i.lookAt(v),i.far=n.far,i.updateMatrixWorld(),i.projectionMatrix.copy(n.projectionMatrix),b.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),b.multiply(i.projectionMatrix),b.multiply(i.matrixWorldInverse),b.multiply(r.matrixWorld),u.setFromNormalAndCoplanarPoint(d,f),u.applyMatrix4(i.matrixWorldInverse),g.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let a=i.projectionMatrix;i.isOrthographicCamera?(y.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],y.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],y.z=-n.far,y.w=1):(y.x=(Math.sign(g.x)+a.elements[8])/a.elements[0],y.y=(Math.sign(g.y)+a.elements[9])/a.elements[5],y.z=-1,y.w=(1+a.elements[10])/a.elements[14]),g.multiplyScalar(2/g.dot(y)),a.elements[2]=g.x,a.elements[6]=g.y,i.isOrthographicCamera?(a.elements[10]=g.z-s,a.elements[14]=g.w-1):(a.elements[10]=g.z+1-s,a.elements[14]=g.w),r.visible=!1;let o=e.getRenderTarget(),c=e.xr.enabled,l=e.shadowMap.autoUpdate;e.xr.enabled=!1,e.shadowMap.autoUpdate=!1,e.setRenderTarget(x),e.state.buffers.depth.setMask(!0),e.autoClear===!1&&e.clear(),e.render(t,i),e.xr.enabled=c,e.shadowMap.autoUpdate=l,e.setRenderTarget(o);let S=n.viewport;S!==void 0&&e.state.viewport(S),r.visible=!0,this.forceUpdate=!1},this.getRenderTarget=function(){return x},this.dispose=function(){x.dispose(),r.material.dispose()},this.getReflectionCamera=function(e){let t=this._reflectionCameras.get(e);return t===void 0&&(t=e.clone(),this._reflectionCameras.set(e,t)),t}}};t6.ReflectorShader={name:`ReflectorShader`,uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};function n6(e,t,n,r={}){let[i,a]=function(e,t){let n=document.createElement(`canvas`);return n.width=e,n.height=t,[n,n.getContext(`2d`)]}(e,t);n(a,e,t);let o=new iu(i);return o.colorSpace=r.srgb===!1?``:yt,r.repeat!==!1&&(o.wrapS=u,o.wrapT=u,o.repeat.set(r.rx??1,r.ry??1)),o.anisotropy=r.anisotropy??16,o}function r6(e=8){
  let a = 900 / 36.8;
  const loadRoadTex = (url, rx, ry, srgb, fallbackHex) => {
    const cv = document.createElement('canvas');
    cv.width = 4; cv.height = 4;
    const cx = cv.getContext('2d');
    cx.fillStyle = fallbackHex; cx.fillRect(0, 0, 4, 4);
    const tex = new iu(cv);
    tex.wrapS = 1000; tex.wrapT = 1000;
    tex.repeat.set(rx, ry);
    tex.colorSpace = srgb ? yt : '';
    tex.anisotropy = e;
    tex.needsUpdate = true;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      tex.dispose();
      tex.image = img;
      tex.anisotropy = e;
      tex.needsUpdate = true;
    };
    img.src = url;
    return tex;
  };
  return {
    map: loadRoadTex('./textures/road_albedo.jpg', 1, a, true, '#252930'),
    normalMap: loadRoadTex('./textures/road_normal.jpg', 8, a * 16, false, '#8080ff'),
    roughnessMap: loadRoadTex('./textures/road_roughness.jpg', 1, a, false, '#808080'),
    detailMap: loadRoadTex('./textures/road_detail.jpg', 8, a * 16, false, '#808080'),
    wetAlphaMap: loadRoadTex('./textures/road_wetness.jpg', 1, a, false, '#004000')
  };
}function i6(){return n6(128,256,e=>{e.clearRect(0,0,128,256);let t=e.createRadialGradient(64,128,12,64,128,118);t.addColorStop(0,`rgba(0,0,0,0.88)`),t.addColorStop(.55,`rgba(0,0,0,0.62)`),t.addColorStop(.85,`rgba(0,0,0,0.18)`),t.addColorStop(1,`rgba(0,0,0,0)`),e.save(),e.translate(64,128),e.scale(.56,1),e.translate(-64,-128),e.fillStyle=t,e.fillRect(0,0,128,256),e.restore()},{repeat:!1,srgb:!0})}function a6(){return n6(64,8,e=>{e.clearRect(0,0,64,8),[0,.45,.85,.52,.88,.52,.85,.45,0].forEach((t,n)=>{e.fillStyle=`rgba(255,255,255,${t})`,e.fillRect(n*64/9,0,8,8)})},{srgb:!0})}function o6(){return n6(128,128,e=>{e.clearRect(0,0,128,128);for(let t=0;t<45;t++){let t=64+X(-30,30),n=64+X(-30,30),r=X(14,30),i=e.createRadialGradient(t,n,0,t,n,r);i.addColorStop(0,`rgba(255,255,255,0.16)`),i.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=i,e.fillRect(0,0,128,128)}},{repeat:!1,srgb:!0})}function s6(e=`rgba(255,220,165,0.9)`,t=`rgba(255,165,90,0.28)`){return n6(128,128,n=>{let r=n.createRadialGradient(64,64,2,64,64,62);r.addColorStop(0,e),r.addColorStop(.25,t),r.addColorStop(1,`rgba(255,160,80,0)`),n.fillStyle=r,n.fillRect(0,0,128,128)},{repeat:!1,srgb:!0})}var c6=`"Roboto Condensed","Arial Narrow","Helvetica Neue",Arial,sans-serif`;function l6(e,t,n,r,i,a,o=`#f4f6f2`){e.save(),e.fillStyle=o,e.font=`600 ${a}px ${c6}`,e.textAlign=`center`,e.textBaseline=`middle`;let s=e.measureText(t).width||1;e.translate(n,r),e.scale(i/s,1),e.fillText(t,0,0),e.restore()}function u6(e,t,n,r,i,a){e.beginPath(),e.moveTo(t+a,n),e.arcTo(t+r,n,t+r,n+i,a),e.arcTo(t+r,n+i,t,n+i,a),e.arcTo(t,n+i,t,n,a),e.arcTo(t,n,t+r,n,a),e.closePath()}function d6(e,t,n,r,i){e.save(),e.translate(t,n),e.rotate(i),e.fillStyle=`#f4f6f2`;let a=r/2;e.beginPath(),e.moveTo(0,-a),e.lineTo(r*.36,-a+r*.44),e.lineTo(r*.12,-a+r*.4),e.lineTo(r*.12,a),e.lineTo(-r*.12,a),e.lineTo(-r*.12,-a+r*.4),e.lineTo(-r*.36,-a+r*.44),e.closePath(),e.fill(),e.restore()}function f6(e,t,n){u6(e,13,13,t-26,n-26,22),e.lineWidth=9,e.strokeStyle=`#eef1ea`,e.stroke()}var p6=new W(S4,C4,-1).normalize(),m6=new W(-.62,.45,.64).normalize(),h6=new G,g6=new W,_6=new vn,v6=new Cr,y6=new W,b6=new W,x6=new W,S6=new W,C6=new W,w6=new W(0,1,0),T6=`
float cHash(vec2 p) {
  p = fract(p * vec2(127.1, 311.7));
  p += dot(p, p + 34.23);
  return fract(p.x * p.y);
}
float cNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(cHash(i), cHash(i + vec2(1.0, 0.0)), f.x),
    mix(cHash(i + vec2(0.0, 1.0)), cHash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}
float cFbm2(vec2 p) {
  return cNoise(p) * 0.64 + cNoise(p * 2.13 + vec2(7.3, 13.1)) * 0.36;
}
float cFbm3(vec2 p) {
  float s = 0.0, a = 0.55;
  for (int i = 0; i < 3; i++) {
    s += a * cNoise(p);
    p = p * 2.08 + vec2(7.3, 13.1);
    a *= 0.48;
  }
  return s / 1.074;
}
vec3 cFogCol(vec3 dir, float interiorAmt) {
  float s = max(dot(normalize(vec3(dir.x, 0.04, dir.z)), normalize(uSunDir)), 0.0);
  vec3 ext = mix(vec3(0.45, 0.47, 0.60), vec3(0.76, 0.54, 0.46), smoothstep(0.48, 0.94, s));
  ext = mix(ext, vec3(1.10, 0.72, 0.40), pow(s, 36.0));
  vec3 intl = vec3(0.31, 0.31, 0.30);
  return mix(ext, intl, interiorAmt);
}
`;function E6(e,t,n){let r=new Cf({uniforms:{uBend:l3,uBendS:u3,uElev:d3,uElevPhase:f3,uTravel:p3,uMode:{value:e},uColor:{value:new K(t)},uSunDir:{value:p6},uFillDir:{value:m6}},vertexShader:`
      ${T3}
      varying vec3 vLocal;
      varying vec3 vObjP;
      varying vec3 vWP;
      varying vec3 vN;
      void main() {
        vec4 lp = vec4(position, 1.0);
        vec3 n = normal;
        #ifdef USE_INSTANCING
          lp = instanceMatrix * lp;
          n = mat3(instanceMatrix) * n;
        #endif
        vLocal = (modelMatrix * lp).xyz;
        // Stable world-along-road coordinate so concrete seams never swim at high speed
        vObjP = vec3(vLocal.x, vLocal.y, vLocal.z - uTravel);
        vec4 wp = modelMatrix * lp;
        vec2 hwOff = hwOffset(wp.z);
        wp.x += hwOff.x;
        wp.y += hwOff.y;
        vWP = wp.xyz;
        vN = normalize(mat3(modelMatrix) * n);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform int uMode;
      uniform vec3 uColor;
      uniform vec3 uSunDir;
      uniform vec3 uFillDir;
      varying vec3 vLocal;
      varying vec3 vObjP;
      varying vec3 vWP;
      varying vec3 vN;
      ${T6}

      void main() {
        vec3 N = normalize(vN);
        vec3 V = normalize(cameraPosition - vWP);
        vec3 SUN = normalize(uSunDir);
        vec3 FILL = normalize(uFillDir);
        vec3 R = reflect(-V, N);
        float nds = max(dot(N, SUN), 0.0);
        float ndf = max(dot(N, FILL), 0.0);
        vec3 dCam = vWP - cameraPosition;
        float dist = length(dCam);
        vec3 col;

        if (uMode == 0) {
          // === INTERIOR POURED BOARD-FORM CONCRETE TUNNEL WALL ===
          vec2 uv = vec2(vObjP.z, vLocal.y);
          float macro = cFbm3(uv * vec2(0.18, 0.28));
          float med = cFbm2(uv * vec2(0.95, 1.25));
          float fine = cNoise(uv * 11.0);
          // Vertical damp water-drip streaks descending from top joints
          float streak = cFbm2(vec2(uv.x * 2.3, uv.y * 0.22));
          float dripMask = smoothstep(0.54, 0.88, streak) * smoothstep(1.8, 5.8, uv.y);

          vec3 a = mix(vec3(0.32, 0.31, 0.29), vec3(0.59, 0.57, 0.53), macro);
          a *= 0.84 + 0.30 * med;
          a *= 0.94 + 0.14 * fine;
          a *= 1.0 - dripMask * 0.32;

          // Vertical formwork panel seams every 3.8m + horizontal lift seam every 1.95m
          float pZ = fract(uv.x / 3.8);
          float vSeam = smoothstep(0.015, 0.0, min(pZ, 1.0 - pZ));
          float pY = fract(uv.y / 1.95);
          float hSeam = smoothstep(0.018, 0.0, min(pY, 1.0 - pY));
          a *= 1.0 - max(vSeam * 0.45, hSeam * 0.30);

          // Crisp circular form-tie bolt holes grid
          vec2 tieCell = fract(vec2(uv.x / 1.9, uv.y / 0.975)) - 0.5;
          float tieHole = smoothstep(0.044, 0.017, length(tieCell * vec2(1.9, 0.975)));
          a *= 1.0 - tieHole * 0.62;

          // Ceiling & barrier contact AO crevices
          float ceilAO = smoothstep(4.5, 6.1, uv.y);
          float baseAO = 1.0 - smoothstep(0.75, 1.85, uv.y);
          float ao = 1.0 - max(ceilAO * 0.44, baseAO * 0.40);

          // Baked 3-row overhead LED bounce light hitting upper walls
          float zLight = abs(fract(uv.x / 12.5) - 0.5) * 12.5;
          float overheadBounce = exp(-zLight * 0.14) * smoothstep(1.2, 5.9, uv.y);
          vec3 light = vec3(0.32, 0.32, 0.30) * ao;
          light += vec3(0.70, 0.65, 0.54) * overheadBounce * 0.64;

          // Warm glowing amber wall-sconce bulkhead pools aligned to physical fixtures every 12.5m
          float dzSconce = abs(fract(vObjP.z / 12.5) - 0.5) * 12.5;
          float dySconce = uv.y - 1.48;
          float sconceDist = length(vec2(dzSconce * 0.85, dySconce * 1.15));
          float sconceGlow = exp(-sconceDist * 1.15) * 1.5 + exp(-sconceDist * 0.42) * 0.38;
          light += vec3(1.26, 0.68, 0.24) * sconceGlow;
          light += vec3(0.16, 0.16, 0.17) * (0.5 + 0.5 * abs(N.x));

          col = a * light;
          // Subtle wet sheen along vertical water streaks
          col += vec3(0.88, 0.68, 0.42) * dripMask * pow(max(dot(R, normalize(vec3(0.0, 0.55, 1.0))), 1e-4), 20.0) * 0.14;
          float fogAmt = 1.0 - exp(-max(dist - 24.0, 0.0) * 0.0040);
          col = mix(col, cFogCol(dCam / max(dist, 1e-4), 0.88), fogAmt * 0.66);
        } else if (uMode == 1) {
          // === INTERIOR PRECAST CONCRETE TUNNEL CEILING ===
          vec2 uv = vec2(vObjP.x, vObjP.z);
          float macro = cFbm2(uv * 0.28);
          float fine = cNoise(uv * 6.5);
          vec3 a = mix(vec3(0.24, 0.24, 0.23), vec3(0.43, 0.42, 0.39), macro) * (0.88 + 0.22 * fine);

          float zSeam = smoothstep(0.02, 0.0, min(fract(uv.y / 5.0), 1.0 - fract(uv.y / 5.0)));
          float xSeam = smoothstep(0.022, 0.0, min(fract((uv.x + 0.9) / 4.8), 1.0 - fract((uv.x + 0.9) / 4.8)));
          a *= 1.0 - max(zSeam * 0.38, xSeam * 0.28);

          float wallDist = min(abs(vLocal.x - (-9.8)), abs(vLocal.x - 8.0));
          float sideAO = smoothstep(0.0, 2.2, wallDist);

          float dStrip = min(abs(vLocal.x - (-5.8)), min(abs(vLocal.x - (-0.9)), abs(vLocal.x - 4.0)));
          float zPulse = 0.55 + 0.45 * exp(-abs(fract(vObjP.z / 12.5) - 0.5) * 3.8);
          float tubeBounce = exp(-dStrip * 0.85) * zPulse;

          vec3 light = vec3(0.30, 0.30, 0.29) * (0.55 + 0.45 * sideAO);
          light += vec3(0.88, 0.80, 0.64) * tubeBounce * 0.96;

          col = a * light;
          float fogAmt = 1.0 - exp(-max(dist - 24.0, 0.0) * 0.0040);
          col = mix(col, cFogCol(dCam / max(dist, 1e-4), 0.88), fogAmt * 0.66);
        } else if (uMode == 2) {
          // === EXTERIOR ARCHITECTURAL CONCRETE (BRIDGE PYLONS, NJ BARRIERS, PORTAL, OVERPASS) ===
          vec2 uv = abs(N.x) > 0.5 ? vec2(vObjP.z, vLocal.y) : abs(N.y) > 0.5 ? vec2(vLocal.x, vObjP.z) : vec2(vLocal.x, vLocal.y);
          float macro = cFbm2(uv * 0.26);
          float fine = cNoise(uv * 10.5);

          vec3 a = uColor * (0.76 + 0.42 * macro) * (0.91 + 0.16 * fine);

          // Sharp architectural expansion joints every 4m + horizontal formwork lines every 2.2m
          float jX = smoothstep(0.015, 0.0, min(fract(uv.x / 4.0), 1.0 - fract(uv.x / 4.0)));
          float jY = smoothstep(0.018, 0.0, min(fract(uv.y / 2.2), 1.0 - fract(uv.y / 2.2)));
          a *= 1.0 - max(jX * 0.38, jY * 0.24);

          // Dark wet rain grime right along the lower barrier toe meeting the asphalt
          float wetBase = 1.0 - smoothstep(0.0, 0.44, vLocal.y);
          float groundAO = smoothstep(-0.08, 0.58, vLocal.y);
          a *= 0.64 + 0.36 * groundAO;

          // Subtle rain streak weathering
          float streak = smoothstep(0.58, 0.90, cFbm2(vec2(uv.x * 2.4, uv.y * 0.3)));
          a *= 1.0 - streak * 0.18;

          // Balanced golden sunset key + cool alpine sky fill
          vec3 light = vec3(0.40, 0.41, 0.45) + vec3(0.48, 0.54, 0.64) * (ndf * 0.72 + max(N.y, 0.0) * 0.28);
          light += vec3(1.18, 0.74, 0.38) * nds * 0.74;

          // Subtle warm sconce bounce inside tunnel barrier face
          float dWall = abs(fract(vObjP.z / 12.5) - 0.5) * 12.5;
          light += vec3(0.68, 0.38, 0.14) * exp(-dWall * 0.9) * smoothstep(0.4, 1.05, vLocal.y) * 0.26;

          col = a * light;
          // Damp concrete bevel sheen catching golden sunset
          col += vec3(0.95, 0.68, 0.38) * pow(max(dot(R, SUN), 1e-4), 24.0) * (0.06 + 0.18 * wetBase);
          float fogAmt = 1.0 - exp(-max(dist - 40.0, 0.0) * 0.00105);
          col = mix(col, cFogCol(dCam / max(dist, 1e-4), 0.0), fogAmt * 0.88);
        } else {
          // === BRUSHED GALVANIZED STEEL (STAY CABLES, DAMPER BOOTS, BALUSTRADES, TRAYS, DOORS) ===
          float g = cNoise(vec2(vObjP.z * 6.0, vLocal.y * 18.0));
          col = uColor * (0.56 + ndf * 0.68 + 0.16 * g);
          col += vec3(1.06, 0.74, 0.42) * pow(max(dot(R, SUN), 1e-4), 26.0) * 0.64;
          col += vec3(0.56, 0.62, 0.72) * pow(max(1.0 - max(dot(N, V), 0.0), 1e-4), 2.8) * 0.28;
          float fogAmt = 1.0 - exp(-max(dist - 36.0, 0.0) * 0.0015);
          col = mix(col, cFogCol(dCam / max(dist, 1e-4), 0.15), fogAmt * 0.78);
        }

        gl_FragColor = vec4(pow(max(col, vec3(0.0)), vec3(2.2)), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `});return r.customProgramCacheKey=()=>`zc_v2_${n}`,r}function eb(e,t,n){let r=new pf(e,t,2,Math.max(2,Math.ceil(t/10)));r.rotateX(-v4/2);let i=r.attributes.position,a=new Float32Array(i.count*4);for(let t=0;t<i.count;t++){let r=i.getX(t),o=n?(r+e*.5)/e:(e*.5-r)/e,s=Math.max(0,1-o)**1.9*.68;a[t*4]=.02,a[t*4+1]=.02,a[t*4+2]=.03,a[t*4+3]=s}return r.setAttribute(`color`,new no(a,4)),r}function tb(e,t,n,r=8){return new cu(e,t,n,1,1,Math.max(2,Math.ceil(n/r)))}function nb(e){e.frustumCulled=!1,e.updateMatrix(),e.matrixAutoUpdate=!1}var rb={guardrail:`./models/weathered_guardrail_segment-v7.glb`,gantry:`./models/highway_gantry_truss-v5.glb`,rockLedge:`./models/coastal_rock_ledge-v3.glb`,pineCluster:`./models/pine_tree_cluster-v6.glb`,streetlamp:`./models/coastal_streetlamp-v1.glb`},ib=new G,ab=new W,ob=new vn,sb=new Cr,cb=new W;function lb(e){e.frustumCulled=!1,e.updateMatrix(),e.matrixAutoUpdate=!1}function ub(e,t){let n=e.image;if(!n||!n.width||!n.height||n.width<=t&&n.height<=t)return e;let r=t/Math.max(n.width,n.height),i=Math.max(64,Math.round(n.width*r)),a=Math.max(64,Math.round(n.height*r));try{let t=document.createElement(`canvas`);t.width=i,t.height=a;let r=t.getContext(`2d`);if(!r)return e;r.drawImage(n,0,0,i,a),e.image=t,e.needsUpdate=!0}catch{}return e}function db(e,t,n,r,i,a,o){let s=[];return e.updateMatrixWorld(!0),e.traverse(e=>{if(!(e instanceof q))return;let c=e.geometry.clone();c.applyMatrix4(e.matrixWorld),c.computeBoundingSphere();let l=(Array.isArray(e.material)?e.material[0]:e.material).clone(),u=!1,d=!1;if((l instanceof Tf||l instanceof Ef)&&(function(e,t,n,r){let i=[`map`,`normalMap`,`roughnessMap`,`metalnessMap`,`aoMap`,`emissiveMap`],a=Math.min(t,Y||E4?8:16);for(let t of i){let i=e[t];if(!i)continue;let o=i.name?`${t}:${i.name}`:``;if(o&&n.has(o)){let r=n.get(o);r!==i&&(i.dispose(),e[t]=r)}else r>0&&ub(i,r),i.anisotropy=a,i.needsUpdate=!0,o&&n.set(o,i)}}(l,n,i,a),r&&(l.envMap=r),t===`guardrail`?(l.envMapIntensity=1.42,/reflector/i.test(l.name)?(l.color.setHex(8159366),l.emissive=new K(3812632),l.emissiveIntensity=.14):(l.color.setHex(0xd6dce2),l.metalness=Math.min(l.metalness??.5,.46),l.roughness=Math.max(l.roughness??.38,.38),l.emissive=new K(0x363c44),l.emissiveIntensity=.14)):t===`gantry`?(/sign|board|plate|green|blue|yellow/i.test(l.name)?(l.envMapIntensity=.72,l.roughness=Math.max(l.roughness??.42,.42)):(l.envMapIntensity=1.34,l.color.setHex(0xcfd5dc),l.metalness=Math.min(l.metalness??.5,.42),l.roughness=Math.max(l.roughness??.44,.44),l.emissive=new K(0x3c434c),l.emissiveIntensity=.18)):t===`rock`?(l.envMapIntensity=1.02,l.color.setHex(0xebe7e0),l.metalness=Math.min(l.metalness??.1,.05),l.roughness=Math.max(l.roughness??.86,.86),l.emissive=new K(0x202226),l.emissiveIntensity=.09):t===`pine`&&(l.envMapIntensity=1.02)),o){let t=o(l,e.name);if(t.skip){c.dispose(),l.dispose();return}t.castShadow!==void 0&&(u=t.castShadow),t.receiveShadow!==void 0&&(d=t.receiveShadow)}Q(l,`glb_${t}_${s.length}`),s.push({name:e.name||`${t}_${s.length}`,geometry:c,material:l,castShadow:u,receiveShadow:d})}),s}function fb(e,t){return new Promise((n,r)=>{e.load(t,e=>n(e.scene),void 0,e=>r(e))})}async function pb(e,t){let dl=new Z8().setDecoderPath(`./draco/`).setWorkerLimit(2),n=new xy().setDRACOLoader(dl),r,i,a,o,sl=null;try{[r,i,a,o,sl]=await Promise.all([fb(n,rb.guardrail),fb(n,rb.gantry),fb(n,rb.rockLedge),fb(n,rb.pineCluster),fb(n,rb.streetlamp).catch(()=>null)])}finally{dl.dispose()}let s=new Map,c=Y||E4?512:0,l=db(r,`guardrail`,e,t,s,Y||E4?512:0),u=db(i,`gantry`,e,t,s,Y||E4?512:0),d=db(a,`rock`,e,t,s,c,(e)=>{if(e instanceof Tf){e.color.setHex(0xc8c0b4);e.roughness=0.82;e.metalness=0.05;e.envMapIntensity=0.88;e.emissive.setHex(0x141210);e.emissiveIntensity=0.05}return{castShadow:!1,receiveShadow:!1}}),f=db(o,`pine`,e,t,s,Y||E4?512:0,(e,t)=>{let n=/needle|foliage/i.test(t)||/needle/i.test(e.name),r=/ground_patch|forestfloor/i.test(t)||/forestfloor/i.test(e.name);return n&&e instanceof Tf?(e.alphaTest=.34,e.alphaToCoverage=!1,e.side=2,e.transparent=!1,e.roughness=.78,e.color.set(`#54703c`),e.emissive.set(`#5c4824`),e.emissiveMap=e.map??null,e.emissiveIntensity=.38,e.depthWrite=!0,e.needsUpdate=!0,{castShadow:!1,receiveShadow:!1}):r?{skip:!0}:{castShadow:!1,receiveShadow:!1}}),lmps=sl?db(sl,`streetlamp`,e,t,s,0,(e,nm)=>{if(e instanceof Tf){if(/ledlens|warmled/i.test(e.name)||/ledlens/i.test(nm)){e.color.setHex(0xffe8b0);e.emissive.setHex(0xffad42);e.emissiveIntensity=2.2;e.roughness=0.14;e.toneMapped=!0}else if(/steel|cobra/i.test(e.name)){e.color.setHex(0x3a4048);e.metalness=0.72;e.roughness=0.32;e.envMapIntensity=1.35}else{e.color.setHex(0x7c7e82);e.roughness=0.88;e.metalness=0.04}}return{castShadow:!1,receiveShadow:!1}}):[];return{guardrail:l,gantry:u,rockLedge:d,pineCluster:f,streetlamp:lmps,dispose:()=>{for(let e of[l,u,d,f,lmps])for(let t of e)t.geometry.dispose(),t.material.dispose()}}}function mb(e,t,n){let r=new mi;if(r.name=n,t.length===0)return r;for(let i of e){let e=new il(i.geometry,i.material,t.length);e.name=`${n}_${i.name}`,e.castShadow=i.castShadow,e.receiveShadow=i.receiveShadow;for(let n=0;n<t.length;n++)e.setMatrixAt(n,t[n]);e.instanceMatrix.needsUpdate=!0,lb(e),r.add(e)}return r}function hb(e,t){let n=Math.round(t/8),r=[];for(let e=0;e<n;e++){let t=-(e*8+4);ab.set(-9.69,0,t),sb.set(0,v4/2,0),ob.setFromEuler(sb),cb.set(2,1.08,1),ib.compose(ab,ob,cb),r.push(ib.clone()),ab.set(7.89,0,t),sb.set(0,-v4/2,0),ob.setFromEuler(sb),cb.set(2,1.08,1),ib.compose(ab,ob,cb),r.push(ib.clone())}return mb(e,r,`GLB_Guardrails`)}function gb(e){let t=new mi;t.name=`GLB_GantryTruss`,t.position.set(-.89,0,-38.5),t.scale.set(1.34,1.1,1.05);for(let n of e){let e=new q(n.geometry,n.material);e.name=`GLB_Gantry_${n.name}`,e.castShadow=!1,e.receiveShadow=!1,lb(e),t.add(e)}return lb(t),t}function _b(e,t,n,r=5281,i=!0){
  let a=new mi; a.name='GLB_CoastalRightScenery';
  let o=r>>>0, s=(e,t)=>e+(t-e)*((o=Math.imul(o,1664525)+0x3c6ef35f>>>0)/4294967296);
  let c=Y||E4, l=Y?6:c?8:9, u=[], p=[], anchors=[], d=n/l;
  // Near rocky coastal outcrops rising cleanly out of the blue bay water (bottom submerged below sea level -1.18m!)
  for(let k=0;k<l;k++){
    let tz=-(k*d+s(.14,.86)*d);
    let sx=s(1.95,2.85), sz=s(2.05,3.05), sy=s(1.02,1.55);
    let halfW=Math.max(3.62*sx,2.83*sz);
    let gap=k%3==1&&i?s(3.2,9.8):s(.8,3.6);
    let rx=8.45+halfW+gap, ry=s(-1.42,-1.22);
    ab.set(rx,ry,tz); sb.set(s(-.02,.02),s(0,v4*2),s(-.02,.02)); ob.setFromEuler(sb);
    cb.set(sx,sy,sz); ib.compose(ab,ob,cb); u.push(ib.clone());
    anchors.push({x:rx,y:ry,z:tz,sx,sy,sz});
  }
  // Outer scenic rocky bay islets rising from the blue water
  if(i&&!Y){
    let cnt=c?3:4;
    for(let k=0;k<cnt;k++){
      let tz=-((k+.5)*(n/cnt)+s(-12,12));
      let sx=s(2.5,3.6), sz=s(2.6,3.8), sy=s(1.12,1.72);
      let halfW=Math.max(3.62*sx,2.83*sz);
      let rx=22.0+halfW+s(0,14), ry=s(-1.45,-1.22);
      ab.set(rx,ry,tz); sb.set(0,s(0,v4*2),0); ob.setFromEuler(sb);
      cb.set(sx,sy,sz); ib.compose(ab,ob,cb); u.push(ib.clone());
      anchors.push({x:rx,y:ry,z:tz,sx,sy,sz});
    }
  }
  // Plant every pine cluster directly on top of a rock outcrop (deeply rooted into solid rock, ZERO floating trees!)
  let f=Math.min(Y?5:c?7:9,anchors.length);
  for(let k=0;k<f;k++){
    let anc=anchors[Math.floor(k*anchors.length/f)];
    let px=anc.x+s(-anc.sx*.45,anc.sx*.45), pz=anc.z+s(-anc.sz*.4,anc.sz*.4);
    let py=anc.y+anc.sy*1.12;
    let ps=s(.76,1.08), ph=s(.80,1.28);
    ab.set(px,py,pz); sb.set(s(-.02,.02),s(0,v4*2),s(-.02,.02)); ob.setFromEuler(sb);
    cb.set(ps,ph,ps*s(.9,1.1)); ib.compose(ab,ob,cb); p.push(ib.clone());
  }
  const interleave=arr=>{const out=[],used=new Uint8Array(arr.length);for(let step=Math.max(1,Math.floor(arr.length/2));step>=1;step=Math.floor(step/2)){for(let idx=0;idx<arr.length;idx+=step){if(!used[idx]){used[idx]=1;out.push(arr[idx])}}}for(let idx=0;idx<arr.length;idx++){if(!used[idx])out.push(arr[idx])}return out};
  const rg=mb(e,interleave(u),'GLB_CoastalRockLedges'),pg=mb(t,interleave(p),'GLB_PineClusters');
  rg.traverse(o=>{if(o.isInstancedMesh)o.userData.maxCount=o.count});
  pg.traverse(o=>{if(o.isInstancedMesh)o.userData.maxCount=o.count});
  return a.add(rg),a.add(pg),a;
}var vb=new W(S4,C4,-1).normalize(),yb=new W(-.66,.42,.62).normalize(),bb=-1.18,xb=`
float hdHash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float hdNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(
    mix(hdHash(i), hdHash(i + vec2(1.0, 0.0)), f.x),
    mix(hdHash(i + vec2(0.0, 1.0)), hdHash(i + vec2(1.0, 1.0)), f.x),
    f.y
  );
}
float hdFbm(vec2 p) {
  float s = 0.0, a = 0.55;
  for (int i = 0; i < 3; i++) {
    s += a * hdNoise(p);
    p = p * 2.07 + vec2(11.7, 5.3);
    a *= 0.48;
  }
  return s / 1.074;
}
vec3 hdFogColor(vec3 dir) {
  float s = max(dot(normalize(vec3(dir.x, 0.04, dir.z)), normalize(uSunDir)), 0.0);
  vec3 c = mix(vec3(0.58, 0.64, 0.72), vec3(0.86, 0.80, 0.72), smoothstep(0.42, 0.92, s));
  return mix(c, vec3(1.12, 0.94, 0.72), pow(s, 18.0));
}
vec3 hdApplyFog(vec3 col, vec3 wp, vec3 cam) {
  vec3 d = wp - cam;
  float l = length(d);
  float f = 1.0 - exp(-max(l - 118.0, 0.0) * 0.00062);
  return mix(col, hdFogColor(d / max(l, 1e-4)), f * 0.92);
}
`;function Sb(e,t,n){let r=new Cf({uniforms:{uBend:l3,uBendS:u3,uElev:d3,uElevPhase:f3,uTravel:p3,uMat:{value:e},uColor:{value:new K(t)},uSunDir:{value:vb},uFillDir:{value:yb},uWaterY:{value:bb}},vertexShader:`
      ${T3}
      uniform int uMat;
      varying vec3 vP;
      varying vec3 vWP;
      varying vec3 vN;
      void main() {
        vec4 localPos = vec4(position, 1.0);
        vec3 n = normal;
        #ifdef USE_INSTANCING
          localPos = instanceMatrix * localPos;
          n = mat3(instanceMatrix) * n;
        #endif
        vec4 wp = modelMatrix * localPos;
        vP = wp.xyz;
        vec2 hwOff = hwOffset(wp.z);
        wp.x += hwOff.x;
        // Keep distant skyline towers grounded on horizon (subtly lower as player climbs bridge)
        wp.y += (uMat == 4) ? -uElev * 0.45 : hwOff.y;
        vWP = wp.xyz;
        vN = normalize(mat3(modelMatrix) * n);
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform int uMat;
      uniform vec3 uColor;
      uniform vec3 uSunDir;
      uniform vec3 uFillDir;
      uniform float uWaterY;
      varying vec3 vP;
      varying vec3 vWP;
      varying vec3 vN;
      ${xb}
      void main() {
        vec3 N = normalize(vN);
        vec3 V = normalize(cameraPosition - vWP);
        vec3 SUN = normalize(uSunDir);
        vec3 FILL = normalize(uFillDir);
        float ndf = max(dot(N, FILL), 0.0);
        float nds = max(dot(N, SUN), 0.0);
        float toSun = pow(max(dot(-V, SUN), 0.0), 7.0);
        float side = smoothstep(-12.0, 12.0, vP.x);
        vec3 col;

        if (uMat == 0) {
          // Distant coastal rocky hillside / scrub shelf (right side)
          vec2 p = vP.xz;
          float n = hdFbm(p * 0.22);
          float m = hdFbm(p * 1.4);
          vec3 rockC = mix(vec3(0.20, 0.21, 0.25), vec3(0.38, 0.36, 0.38), n);
          vec3 scrubC = mix(vec3(0.08, 0.12, 0.08), vec3(0.18, 0.22, 0.12), m);
          float grassMask = smoothstep(0.55, 0.88, N.y) * smoothstep(uWaterY + 0.5, uWaterY + 2.2, vP.y);
          vec3 a = mix(rockC, scrubC, grassMask * 0.85);
          a *= 0.72 + 0.45 * m;
          float wet = 1.0 - smoothstep(uWaterY, uWaterY + 0.65, vP.y);
          a = mix(a, a * 0.42, wet);
          col = a * (0.38 + ndf * 0.75 + nds * 0.35 + N.y * 0.12);
        } else if (uMat == 1) {
          // Coastal granite riprap boulders with wet dark waterline sheen
          vec3 q = vP;
          float n = hdFbm(q.xy * 1.45 + q.z * 0.72);
          float m = hdFbm(q.xz * 4.4 + q.y * 3.6);
          float cr = abs(hdFbm(vec2(q.x * 1.05 + q.y * 2.2, q.y * 1.4 - q.z * 1.15) * 1.65) - 0.5);
          vec3 darkR = mix(vec3(0.14, 0.14, 0.16), vec3(0.18, 0.17, 0.18), side);
          vec3 litR = mix(vec3(0.44, 0.41, 0.40), vec3(0.50, 0.46, 0.44), side);
          vec3 a = mix(darkR, litR, smoothstep(0.24, 0.78, n));
          a *= 0.62 + 0.72 * m;
          a *= 1.0 - smoothstep(0.055, 0.0, cr) * 0.55;
          float wet = 1.0 - smoothstep(uWaterY + 0.04, uWaterY + 0.95, vP.y);
          a = mix(a, a * 0.42, wet);
          vec3 R = reflect(-V, N);
          float wetSpec = pow(max(dot(R, SUN), 1e-4), mix(24.0, 56.0, wet)) * (0.16 + 0.65 * wet);
          col = a * (0.30 + ndf * 0.55 + max(N.y, 0.0) * 0.14);
          col += a * vec3(1.18, 0.70, 0.36) * (nds * mix(0.62, 0.48, side) + toSun * 0.18);
          col += vec3(0.95, 0.66, 0.38) * wetSpec * mix(0.85, 0.42, side);
          col += vec3(0.38, 0.48, 0.72) * pow(max(1.0 - max(dot(N, V), 0.0), 1e-4), 3.0) * (0.12 + 0.24 * wet);
        } else if (uMat == 2) {
          // Galvanised steel W-beam guardrail with natural sunset sheen
          vec3 R = reflect(-V, N);
          vec3 env = R.y > 0.0
            ? mix(mix(hdFogColor(R), vec3(0.64, 0.66, 0.72), 0.55), vec3(0.36, 0.48, 0.68), smoothstep(0.0, 0.52, R.y))
            : mix(vec3(0.22, 0.22, 0.24), vec3(0.07, 0.075, 0.09), smoothstep(0.0, -0.5, R.y));
          float g = hdNoise(vP.zy * vec2(9.0, 60.0));
          col = env * (0.64 + 0.16 * g) + vec3(0.02) + vec3(0.95, 0.64, 0.32) * pow(max(dot(R, SUN), 1e-4), 34.0) * 1.15;
          col += vec3(0.20) * ndf * 0.42;
        } else if (uMat == 3) {
          // Satin dark powder-coated steel (gantry, posts, unlit streetlamps)
          vec3 R = reflect(-V, N);
          col = uColor * (0.72 + ndf * 0.80) + vec3(0.88, 0.58, 0.30) * pow(max(dot(R, SUN), 1e-4), 22.0) * 0.42 + vec3(0.24, 0.30, 0.42) * pow(max(1.0 - max(dot(N, V), 0.0), 1e-4), 3.2) * 0.16;
        } else if (uMat == 4) {
          // Distant coastal city skyline towers with subtle golden bounce
          vec2 w = abs(N.x) > 0.5 ? vP.zy : vP.xy;
          float win = step(0.45, fract(w.x * 0.28)) * step(0.45, fract(w.y * 0.30));
          col = uColor * (0.78 + 0.34 * max(dot(N, SUN), 0.0) + 0.18 * N.y);
          col = mix(col, vec3(0.82, 0.64, 0.46), win * step(0.74, hdHash(floor(w * vec2(0.28, 0.30)))) * 0.56);
        } else if (uMat == 5) {
          // Weathered concrete/stone coastal retaining curb wall
          float grain = hdFbm(vP.zy * 2.8 + vP.x * 1.7);
          float micro = hdNoise(vP.zy * 22.0);
          // Vertical expansion joints every 4 meters
          float joint = smoothstep(0.025, 0.0, abs(fract(vP.z * 0.25) - 0.5) - 0.475);
          // Subtle horizontal stone course line
          float course = smoothstep(0.02, 0.0, abs(fract(vP.y * 1.8) - 0.5) - 0.47) * step(vP.y, 0.02);
          vec3 a = mix(vec3(0.32, 0.32, 0.34), vec3(0.54, 0.52, 0.50), grain);
          a *= 0.84 + 0.28 * micro;
          a *= 1.0 - max(joint * 0.45, course * 0.22);
          // Damp dark tide staining toward the waterline
          float tide = 1.0 - smoothstep(uWaterY, uWaterY + 0.75, vP.y);
          a = mix(a, a * vec3(0.40, 0.42, 0.40), tide * 0.85);
          vec3 R = reflect(-V, N);
          col = a * (0.34 + ndf * mix(0.50, 0.82, side) + max(N.y, 0.0) * 0.18);
          col += a * vec3(1.02, 0.62, 0.32) * (nds * mix(0.56, 0.18, side) + toSun * 0.20);
          col += vec3(0.84, 0.60, 0.36) * pow(max(dot(R, SUN), 1e-4), 30.0) * (0.10 + 0.30 * tide);
        } else {
          // Distant coastal evergreen pines
          float n = hdNoise(vP.xy * 2.2 + vP.z * 1.9);
          vec3 a = mix(vec3(0.055, 0.088, 0.062), vec3(0.13, 0.19, 0.11), n);
          col = a * (0.50 + ndf * 0.48 + nds * 0.62) + vec3(0.96, 0.62, 0.32) * (pow(max(nds, 0.0), 2.5) * 0.12 + toSun * 0.14);
        }

        col = hdApplyFog(col, vWP, cameraPosition);
        gl_FragColor = vec4(pow(max(col, vec3(0.0)), vec3(2.2)), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `});return r.customProgramCacheKey=()=>`hd_surf_${n}`,r}function Cb(e,t,n){let r=new pf(e,t,2,Math.ceil(t/10));r.rotateX(-v4/2);let i=r.attributes.position,a=new Float32Array(i.count*4);for(let t=0;t<i.count;t++){let r=i.getX(t),o=n?(r+e/2)/e:(e/2-r)/e,s=Math.max(0,1-o)**1.8*.62;a[t*4]=.02,a[t*4+1]=.02,a[t*4+2]=.03,a[t*4+3]=s}return r.setAttribute(`color`,new no(a,4)),r}function wb(e,t,n,skyCubeTex=null){let r=Math.min(t.capabilities.getMaxAnisotropy(),Y||E4?4:12),i=[],a=[],o={value:0},s={value:0},c=r6(r);i.push(c.map,c.normalMap,c.roughnessMap,c.detailMap,c.wetAlphaMap);let l=new pf(y4,900,1,Y?56:96);i.push(l);let u=.01,d=16,f=16,p=16,m=16,qScn=-310,qGrd=-360,qMin=-620,qDens=.78,h=new t6(l,{textureWidth:Math.min(d,Math.max(p,Math.round(window.innerWidth*u))),textureHeight:Math.min(f,Math.max(m,Math.round(window.innerHeight*u))),color:6449007,multisample:0}),g=h.material;g.uniforms.uBend=l3,g.uniforms.uBendS=u3,g.uniforms.uElev=d3,g.uniforms.uElevPhase=f3,g.uniforms.uTravel=p3,g.vertexShader=g.vertexShader.replace(`void main() {`,`${T3}
void main() {`).replace(`gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );`,`vec4 hwWp = modelMatrix * vec4( position, 1.0 );
       vec2 hwOff = hwOffset(hwWp.z);
       hwWp.x += hwOff.x;
       hwWp.y += hwOff.y;
       gl_Position = projectionMatrix * viewMatrix * hwWp;`),g.needsUpdate=!0;let uCarX={value:0},uBrake={value:0},uWetStr={value:1},_=Q(new Tf({map:c.map,normalMap:c.normalMap,normalScale:new U(1.12,1.12),roughnessMap:c.roughnessMap,roughness:1.0,metalness:.05,envMap:n??null,envMapIntensity:.82,transparent:!1,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),`road_fh6_butter60`,e=>{e.uniforms.uSunDir={value:vb},e.uniforms.uTravel=p3,e.uniforms.uDetailTex={value:c.detailMap},e.uniforms.uWetTex={value:c.wetAlphaMap},e.uniforms.uSkyCube={value:skyCubeTex},e.uniforms.uHasSky={value:skyCubeTex?1:0},e.uniforms.uWetStr=uWetStr,e.uniforms.uCarX=uCarX,e.uniforms.uBrake=uBrake,e.vertexShader=e.vertexShader.replace(`void main() {`,`varying vec3 vRoadWP;
void main() {`).replace(`#include <worldpos_vertex>`,`#include <worldpos_vertex>
           vRoadWP = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`void main() {`,`uniform vec3 uSunDir;
uniform float uTravel;
uniform sampler2D uDetailTex;
uniform sampler2D uWetTex;
uniform samplerCube uSkyCube;
uniform float uHasSky;
uniform float uWetStr;
uniform float uCarX;
uniform float uBrake;
varying vec3 vRoadWP;
void main() {`).replace(`#include <map_fragment>`,`#include <map_fragment>
           float rCamD = length(cameraPosition - vRoadWP);
           float rNear = 1.0 - smoothstep(10.0, 62.0, rCamD);
           vec2 detUv  = vMapUv * vec2(8.0, 16.0);
           vec3 wetInfo = texture2D(uWetTex, vMapUv).rgb;
           float puddleM = smoothstep(0.20, 0.80, wetInfo.r) * uWetStr;
           float dampM   = smoothstep(0.14, 0.85, wetInfo.g) * uWetStr;
           float paintAmt = smoothstep(0.34, 0.58, diffuseColor.g);
           float detH  = rNear > 0.02 ? texture2D(uDetailTex, detUv).r : 0.5;
           float stoneC = mix(1.0, 0.76 + detH * 0.44, (0.80 - paintAmt * 0.54) * rNear);
           float wetDark = mix(0.84, 0.46, clamp(dampM * 0.55 + puddleM * 0.45, 0.0, 1.0) * (1.0 - paintAmt * 0.68));
           diffuseColor.rgb *= stoneC * wetDark;`).replace(`#include <roughnessmap_fragment>`,`#include <roughnessmap_fragment>
           roughnessFactor = mix(clamp(roughnessFactor, 0.14, 0.92), 0.06, puddleM * (1.0 - paintAmt * 0.58));`).replace(`#include <normal_fragment_maps>`,`vec3 detN = rNear > 0.02 ? (texture2D(normalMap, detUv).xyz * 2.0 - 1.0) : vec3(0.0, 0.0, 1.0);
           float puddleFlat = mix(1.0, 0.05, puddleM) * (0.25 + 0.75 * rNear);
           vec3 combN = normalize(vec3(detN.x * puddleFlat, detN.y * puddleFlat, 1.0));
           normal = normalize(tbn * combN);`).replace(`#include <tonemapping_fragment>`,`vec3 rV = normalize(cameraPosition - vRoadWP);
           vec3 rL = normalize(uSunDir);
           vec3 rH = normalize(rV + rL);
           vec3 rNw = normalize(vec3(combN.x * 0.62, 1.0, -combN.y * 0.62));
           float sRoad = mod(mod(uTravel - vRoadWP.z, 2400.0) + 2400.0, 2400.0);

           float inUP = smoothstep(598.0, 601.5, sRoad) * (1.0 - smoothstep(918.5, 922.0, sRoad));
           float dxBar = vRoadWP.x - (-9.55);
           float sideRailSh = (1.0 - smoothstep(0.85, 2.45, dxBar)) * 0.72;
           float pilPhase = abs(fract((sRoad - 600.0 + max(dxBar, 0.0) * 1.05) / 11.5) - 0.5);
           float bayLight = smoothstep(0.13, 0.22, pilPhase) * (1.0 - smoothstep(3.8, 7.6, dxBar));
           float upShadow = inUP * (1.0 - bayLight * 0.64);
           float inOV = smoothstep(2068.5, 2070.5, sRoad) * (1.0 - smoothstep(2122.0, 2124.0, sRoad));
           float rightAO = smoothstep(5.4, 7.75, vRoadWP.x) * 0.30;
           float leftAO  = smoothstep(-7.4, -9.55, vRoadWP.x) * 0.26;
           float totalSh = clamp(max(max(sideRailSh * 0.52 * (1.0 - inUP), upShadow * 0.62), max(inOV * 0.52, max(rightAO, leftAO))), 0.0, 0.68);
           gl_FragColor.rgb *= (1.0 - totalSh) * mix(vec3(1.0), vec3(0.80, 0.87, 0.98), totalSh);

           float omv = clamp(1.0 - max(dot(rNw, rV), 0.0), 0.0, 1.0);
           float omv2 = omv * omv;
           float schlickF = 0.04 + 0.96 * (omv2 * omv2);

           // 1. ULTRA-FAST SKY-CUBEMAP PUDDLE MIRROR
           if (uHasSky > 0.5 && puddleM > 0.08) {
             vec3 reflDir = reflect(-rV, rNw);
             reflDir.y = max(reflDir.y, 0.012);
             vec3 sp = textureCube(uSkyCube, reflDir).rgb;
             vec3 sl = sp * sp;
             vec3 skyLin = sl / max(vec3(1.0) - sl, vec3(0.11));
             vec3 skyMir = min(skyLin * skyLin, vec3(1.12, 0.90, 0.70));
             float carOccl = 1.0 - smoothstep(1.95, 0.85, length((vRoadWP.xz - vec2(uCarX, 0.0)) * vec2(1.0, 0.44))) * 0.85;
             float pRefl = mix(0.28, 0.76, schlickF) * puddleM * (1.0 - inUP) * (1.0 - inOV * 0.7) * carOccl * (1.0 - paintAmt * 0.68);
             gl_FragColor.rgb = mix(gl_FragColor.rgb, skyMir * 0.86, clamp(pRefl, 0.0, 0.76));
           }

           // 2. FAST GOLDEN-HOUR SUN SPECULAR ON DAMP & WET ASPHALT
           float sunVis = clamp(1.0 - totalSh * 1.25, 0.0, 1.0);
           float nh = max(dot(rNw, rH), 0.0);
           float nh2 = nh * nh; float nh4 = nh2 * nh2; float nh16 = nh4 * nh4 * nh4 * nh4;
           float sunSpec = mix(nh16, nh16 * nh16 * nh16 * nh16, puddleM);
           float leftBias = smoothstep(5.0, -8.5, vRoadWP.x);
           float wetBoost = 0.24 + dampM * 0.36 + puddleM * 0.82;
           gl_FragColor.rgb += vec3(1.05, 0.70, 0.34) * sunVis * (nh16 * 0.042 + sunSpec * mix(0.08, 0.40, puddleM)) * wetBoost * (0.30 + 0.70 * leftBias);

           // 3. SOFT RED OLED GROUND-BOUNCE GLOW ON WET ROAD RIGHT BEHIND BMW
           float dzBehind = vRoadWP.z - 1.92;
           if (dzBehind > 0.0 && dzBehind < 12.0) {
             float absDx = abs(vRoadWP.x - uCarX);
             float centerCut = smoothstep(0.24, 0.56, absDx);
             float dL = (vRoadWP.x - (uCarX - 0.72));
             float dR = (vRoadWP.x - (uCarX + 0.72));
             float invW = 1.0 / (0.28 + dzBehind * 0.085);
             float streak = (exp(-(dL * dL) * invW * invW) + exp(-(dR * dR) * invW * invW)) * centerCut;
             float softPool = exp(-((absDx * absDx) * 0.45 + dzBehind * 0.52)) * 0.32 * smoothstep(0.0, 0.75, dzBehind);
             float zFade = smoothstep(0.0, 0.40, dzBehind) * exp(-dzBehind * 0.32);
             float wetMaskTail = 0.22 + dampM * 0.65 + puddleM * 1.75;
             float brakeMult = 0.36 + uBrake * 1.75;
             gl_FragColor.rgb += vec3(1.95, 0.05, 0.04) * (streak * zFade + softPool) * wetMaskTail * brakeMult * (0.48 + 0.52 * schlickF);
           }
           #include <tonemapping_fragment>`)});i.push(_);let v=new q(l,_);v.name=`HighwayAsphalt`,h.name=`HighwayMirror`,h.visible=!1;v.rotation.x=-v4/2,v.position.set(b4,.008,-350),v.receiveShadow=!0,e.add(v),a.push(v);let y=new Cf({uniforms:{uBend:l3,uBendS:u3,uElev:d3,uElevPhase:f3,uTime:o,uTravel:p3,uSunDir:{value:vb}},vertexShader:`
      ${T3}
      varying vec3 vWP;
      varying float vRawX;
      varying float vRawZ;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vRawX = wp.x;
        vRawZ = wp.z;
        // Ocean stays flat vertically at sea level while hugging horizontal highway S-curve!
        vec2 hwOff = hwOffset(wp.z);
        wp.x += hwOff.x;
        vWP = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform float uTime;
      uniform float uTravel;
      uniform vec3 uSunDir;
      varying vec3 vWP;
      varying float vRawX;
      varying float vRawZ;
      ${xb}

      // Lean 2-octave FBM for shoreline foam & near cloud reflections (fast on mobile & low-end GPUs)
      float oceanFbm(vec2 p) {
        return hdNoise(p) * 0.64 + hdNoise(p * 2.13 + vec2(9.3, 4.7)) * 0.36;
      }

      void main() {
        vec3 V = normalize(cameraPosition - vWP);
        vec3 SUN = normalize(uSunDir);
        float camDist = length(cameraPosition - vWP);

        // Smooth time-driven coastal swells + single micro-ripple tap (65% less ALU, zero aliasing!)
        vec2 wPos = vec2(vRawX, vRawZ * 0.6 - uTime * 2.1);
        float t = uTime;

        float ph1 = wPos.x * 0.24 + wPos.y * 0.42 + t * 1.15;
        float ph2 = wPos.x * 0.48 - wPos.y * 0.28 + t * 1.55;
        float ph3 = wPos.x * 0.16 + wPos.y * 0.68 - t * 0.92;
        float c1 = cos(ph1) * 0.13;
        float c2 = cos(ph2) * 0.08;
        float c3 = cos(ph3) * 0.055;
        float micro = hdNoise(wPos * 0.44 + vec2(t * 0.14, -t * 0.22)) - 0.5;
        float hc = sin(ph1) * 0.13 + sin(ph2) * 0.08 + micro * 0.26;

        float dHx = c1 * 0.24 + c2 * 0.48 + c3 * 0.16 + micro * 0.09;
        float dHz = c1 * 0.42 - c2 * 0.28 + c3 * 0.68 - micro * 0.09;

        // Subtle fine coastal ripples (no dark horizontal zebra banding!)
        float slopeAtten = mix(0.82, 0.36, smoothstep(45.0, 480.0, camDist));
        vec3 N = normalize(vec3(-dHx * 0.78 * slopeAtten, 1.0, -dHz * 0.78 * slopeAtten));

        // Fresnel reflectance (water looks silky-calm at grazing angles toward horizon)
        float ndv = max(dot(N, V), 0.0);
        float fres = 0.045 + 0.955 * pow(1.0 - ndv, 4.4);

        // Reflected sky direction matching calm golden-hour coastal sea in reference image
        vec3 R = reflect(-V, N);
        R.y = max(R.y, 0.005);
        float rhl = max(length(R.xz), 1e-4);
        float rel = R.y / rhl;
        float rth = atan(R.x, -R.z);
        float rtf = abs(rth) < 1.5707963 ? rth : sign(rth) * (3.1415927 - abs(rth));
        float sunDot = max(dot(R, SUN), 0.0);
        float right = smoothstep(-0.35, 0.45, rtf);

        vec3 skyZen = mix(vec3(0.46, 0.48, 0.54), vec3(0.28, 0.40, 0.56), right);
        vec3 skyMid = mix(vec3(0.72, 0.65, 0.57), vec3(0.46, 0.54, 0.65), right);
        vec3 skyHor = mix(vec3(0.84, 0.70, 0.54), vec3(0.64, 0.68, 0.73), smoothstep(-0.18, 0.52, rtf));
        vec3 skyRefl = mix(skyHor, skyMid, smoothstep(0.015, 0.16, rel));
        skyRefl = mix(skyRefl, skyZen, smoothstep(0.13, 0.42, rel));
        skyRefl = mix(skyRefl, vec3(0.96, 0.78, 0.56), pow(max(sunDot, 1e-4), 14.0) * 0.44);

        float sideMask = smoothstep(-10.0, 12.0, vRawX);
        vec3 deepWater = mix(vec3(0.085, 0.105, 0.145), vec3(0.065, 0.165, 0.295), sideMask);

        // Subtle shallow coastal slate-teal tint right next to riprap boulders
        float shoreDist = vRawX < 0.0 ? max(0.0, -9.95 - vRawX) : max(0.0, vRawX - 8.15);
        float shallow = exp(-shoreDist * 0.22);
        deepWater = mix(deepWater, vec3(0.15, 0.24, 0.34), shallow * 0.32);

        // Keep a bright sky reflection floor even when looking steeply down from the elevated bridge
        float reflMix = clamp(mix(0.10, 0.26, sideMask) + fres * 0.84, 0.10, 0.90);
        vec3 col = mix(deepWater, skyRefl * mix(0.80, 0.90, sideMask), reflMix);

        // Focused glowing golden sun reflection column right beneath the sun on the calm left sea
        vec3 H = normalize(SUN + V);
        float nh = max(dot(N, H), 0.0);
        float wideGlow = pow(max(sunDot, 1e-4), 16.0) * 0.28;
        float midPath = pow(max(nh, 1e-4), 64.0) * 0.85;
        float crispSpark = pow(max(nh, 1e-4), 320.0) * 1.65;
        float microGlint = pow(max(nh, 1e-4), 950.0) * 1.95;
        float ridgeMask = smoothstep(-0.14, 0.16, hc);
        col += vec3(1.12, 0.86, 0.54) * wideGlow * (1.0 - sideMask * 0.72);
        col += vec3(1.36, 1.08, 0.68) * midPath * (0.45 + 0.55 * ridgeMask);
        col += vec3(2.05, 1.72, 1.22) * (crispSpark + microGlint);

        // Subtle cool silver-blue highlight sparkles on right bay ripples
        float coolWave = pow(max(dot(N, normalize(vec3(0.3, 0.45, -1.0) + V)), 1e-4), 36.0);
        col += vec3(0.62, 0.72, 0.86) * coolWave * sideMask * 0.20;

        // Crisp animated white coastal foam hugging the riprap/guardrail shoreline (skipped on open ocean)
        if (shoreDist < 9.5) {
          float foamZ = vRawZ - uTravel * 0.25;
          float fNoise = oceanFbm(vec2(foamZ * 0.34, shoreDist * 0.85 + t * 0.42));
          float fBand1 = smoothstep(6.2, 1.9, shoreDist + (fNoise - 0.5) * 2.6) * smoothstep(0.32, 0.64, fNoise);
          float fEdge = exp(-max(0.0, shoreDist - 1.1) * 0.7) * (0.48 + 0.52 * sin(shoreDist * 2.9 - t * 2.3 + fNoise * 5.2));
          float foam = clamp(fBand1 * 0.62 + fEdge * 0.42, 0.0, 0.86) * smoothstep(0.0, 0.65, shoreDist);
          vec3 foamCol = mix(vec3(0.98, 0.88, 0.76), vec3(0.84, 0.88, 0.94), sideMask);
          col = mix(col, foamCol, foam * 0.78);
        }

        col = max(hdApplyFog(col, vWP, cameraPosition), vec3(0.0));
        gl_FragColor = vec4(col * col, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `});i.push(y);let b=[],x=[[-920,-9.8,`OceanLeftGolden`],[7.6,920,`OceanRightBay`]],S=null;for(let[t,n,r]of x){let o=new pf(n-t,1650,Y?12:24,Y?32:72);o.rotateX(-v4/2);let s=new q(o,y);s.name=r,s.position.set((t+n)/2,bb,-700),s.frustumCulled=!1,r===`OceanRightBay`&&(s.visible=!0,S=s),e.add(s),a.push(s),b.push(s),i.push(o)}let C=function(e){return new Cf({uniforms:{uBend:l3,uBendS:u3,uElev:d3,uElevPhase:f3,uTravel:p3,uWorldTravel:e,uSunDir:{value:vb},uFillDir:{value:yb}},vertexShader:`
      ${T3}
      uniform float uWorldTravel;
      varying vec3 vWP;
      varying float vDistFromEdge;
      varying vec2 vWorldXZ;
      varying vec3 vN;
      void main() {
        vec4 wp = modelMatrix * vec4(position, 1.0);
        float d = max(0.0, wp.x - 7.72);
        vDistFromEdge = d;
        float wz = wp.z - uWorldTravel;
        vWorldXZ = vec2(wp.x, wz);

        // Gentle coastal terrain rise from flush curb height (-0.06m) out into rolling alpine foothills
        float nearSlope = smoothstep(0.0, 26.0, d) * 0.85;
        float farRise = pow(smoothstep(18.0, 320.0, d), 1.35) * 14.5;
        float undul = (sin(wz * 0.032 + wp.x * 0.055) * 0.5 + cos(wz * 0.017 - wp.x * 0.038) * 0.5)
                    * smoothstep(4.0, 45.0, d) * 1.35;
        float relief = nearSlope + farRise + undul;

        // Follow horizontal S-curve while staying grounded at sea level; smoothly submerge below water
        // ONLY along the elevated Bay Bridge span so bright bay water appears cleanly with zero black clipping!
        float zElev = clamp(wp.z, -680.0, 140.0);
        float localElev = hwElevAt(uTravel - zElev);
        float bridgeSubmerge = smoothstep(0.25, 3.4, localElev);
        vec2 hwOff = hwOffset(wp.z);
        wp.x += hwOff.x;
        wp.y += relief * (1.0 - bridgeSubmerge) - uElev - bridgeSubmerge * 2.8;
        vWP = wp.xyz;

        // Approximate analytic terrain normal for realistic warm sunset + cool sky shading
        float dYdx = 0.035 + 0.065 * smoothstep(18.0, 280.0, d);
        float dYdz = cos(wz * 0.032 + wp.x * 0.055) * 0.022 * smoothstep(4.0, 45.0, d);
        vN = normalize(vec3(-dYdx, 1.0, -dYdz));
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      uniform vec3 uSunDir;
      uniform vec3 uFillDir;
      varying vec3 vWP;
      varying float vDistFromEdge;
      varying vec2 vWorldXZ;
      varying vec3 vN;
      ${xb}

      float coastFbm(vec2 p) {
        return hdNoise(p) * 0.65 + hdNoise(p * 2.09 + vec2(11.7, 5.3)) * 0.35;
      }

      void main() {
        vec3 N = normalize(vN);
        vec3 SUN = normalize(uSunDir);
        vec3 FILL = normalize(uFillDir);

        vec2 p = vWorldXZ;
        float broad = coastFbm(p * 0.058);
        float detail = hdNoise(p * 0.32);
        float micro = hdNoise(p * 1.65);

        // Sunlit coastal granite gravel, olive-green alpine grass & mossy conifer earth (never dark black mud!)
        vec3 gravelCol = mix(vec3(0.42, 0.41, 0.39), vec3(0.58, 0.56, 0.53), detail);
        vec3 brushCol  = mix(vec3(0.32, 0.36, 0.25), vec3(0.46, 0.45, 0.32), detail);
        vec3 pineDuff  = mix(vec3(0.24, 0.33, 0.23), vec3(0.34, 0.43, 0.29), detail);
        vec3 base = mix(gravelCol, brushCol, smoothstep(0.34, 0.68, broad));
        base = mix(base, pineDuff, smoothstep(18.0, 95.0, vDistFromEdge) * 0.72);
        base *= 0.88 + 0.24 * micro;

        // Crisp patchy coastal snowdrifts right behind the right guardrail & scattered into foothills
        float nearVerge = 1.0 - smoothstep(2.5, 22.0, vDistFromEdge);
        float snowNoise = hdNoise(p * 0.12 + vec2(3.7, -2.1)) * 0.62 + broad * 0.38;
        float snowNear = smoothstep(0.34, 0.56, snowNoise) * nearVerge * 0.88;
        float snowMid = smoothstep(0.54, 0.76, snowNoise) * smoothstep(10.0, 160.0, vDistFromEdge) * 0.48;
        float snowMask = clamp(max(snowNear, snowMid), 0.0, 0.92);
        vec3 snowCol = mix(vec3(0.76, 0.81, 0.86), vec3(0.92, 0.91, 0.90), detail);

        vec3 albedo = mix(base, snowCol, snowMask);

        // Natural golden-hour sunset bounce + cool alpine sky fill (clean Forza ground brightness)
        float nds = max(dot(N, SUN), 0.0);
        float ndf = max(dot(N, FILL), 0.0);
        vec3 col = albedo * (0.58 + ndf * 0.36 + max(N.y, 0.0) * 0.20);
        col += albedo * vec3(1.08, 0.84, 0.56) * nds * 0.56;

        // Gentle contact AO right along the curb edge (never black!)
        float curbAO = smoothstep(0.0, 1.1, vDistFromEdge);
        col *= mix(0.78, 1.0, curbAO);

        col = hdApplyFog(col, vWP, cameraPosition);
        gl_FragColor = vec4(pow(max(col, vec3(0.0)), vec3(2.2)), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `})}(s),w=new pf(360,1650,Y?12:18,Y?26:44);w.rotateX(-v4/2);let T=new q(w,C);T.name=`RightCoastTerrain`,T.visible=!1,T.position.set(187.72,-.06,-700),T.frustumCulled=!1,i.push(w,C);let E=[],D=[],O=[],k=Y?3:2,A=0,j=[],M=[],N=[],P=[],F=h.onBeforeRender.bind(h);h.onBeforeRender=(e,t,n,r,i,a)=>{let o=A++;if(o>0&&o%k!==0)return;let s=e.shadowMap.autoUpdate;e.shadowMap.autoUpdate=!1,M.length=b.length;for(let e=0;e<b.length;e++)M[e]=b[e].visible,b[e].visible=!1;j.length=E.length;for(let e=0;e<E.length;e++){let t=E[e];j[e]=t.visible,t.visible=!1}N.length=D.length;for(let e=0;e<D.length;e++){let t=D[e];N[e]=t.visible,t.visible=!1}P.length=O.length;for(let e=0;e<O.length;e++){let t=O[e];P[e]=t.visible,(t.parent?.position.z??0)<-135&&(t.visible=!1)}try{F(e,t,n,r,i,a)}finally{e.shadowMap.autoUpdate=s;for(let e=0;e<b.length;e++)b[e].visible=M[e];for(let e=0;e<E.length;e++)E[e].visible=j[e];for(let e=0;e<D.length;e++)D[e].visible=N[e];for(let e=0;e<O.length;e++)O[e].visible=P[e]}};let ee=new mi;ee.name=`CoastalCausewayChunk`;let I=Sb(0,3886386,`hill`),te=Sb(1,7236202,`rock`),ne=Sb(2,0xc0c6ce,`galv`),re=Sb(3,1053208,`dsteel`),ie=Sb(5,8421501,`curb`),L=Sb(6,1781026,`pine`),ae=Q(new Tf({color:0xffaa33,emissive:0xff7700,emissiveIntensity:1.15,roughness:.25}),`refamber`),oe=Q(new Tf({color:0xffffff,emissive:0xdce8ff,emissiveIntensity:.85,roughness:.25}),`refwhite`),se=Q(new Ss({vertexColors:!0,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3,polygonOffsetUnits:-3}),`edgeshadow`);i.push(I,te,ne,re,ie,L,ae,oe,se);let ce=function(e){let t=new od;t.moveTo(0,-1.65),t.lineTo(0,.21),t.lineTo(-.08,.28),t.lineTo(-.56,.28),t.lineTo(-.62,.14),t.lineTo(-.58,-.05),t.lineTo(-.98,-1.65),t.closePath();let n=new df(t,{depth:e,steps:25,bevelEnabled:!1});return n.translate(0,0,-200),n}(200),le=new q(ce,ie);le.position.set(-9.55,-.28,0),ee.add(le);let ue=new q(ce,ie);ue.position.set(7.75,-.28,-200),ue.rotation.y=v4,ee.add(ue),i.push(ce);let de=Cb(1.55,200,!0),fe=new q(de,se);fe.position.set(-8.775,.015,-100),ee.add(fe);let pe=Cb(1.55,200,!1),me=new q(pe,se);me.position.set(6.975,.015,-100),ee.add(me),i.push(de,pe);let he=new pi,ge=new cu(.11,.022,.14),_e=[-1.56,1.82],ve=new il(ge,oe,21*_e.length),ye=0;for(let e=4.6;e<200;e+=9.2)for(let t of _e)he.position.set(t,.016,-e),he.rotation.set(0,0,0),he.scale.set(1,1,1),he.updateMatrix(),ve.setMatrixAt(ye++,he.matrix);ve.count=ye,ve.instanceMatrix.needsUpdate=!0,ve.frustumCulled=!1,ee.add(ve),i.push(ge);let be=new cu(1,1,1);i.push(be);let xe=(e,t,r,a,o)=>{let s=Q(new Tf({map:a,color:0xf4f2ec,roughness:.62,metalness:.06,envMap:n??null,envMapIntensity:.45,emissive:0xffffff,emissiveMap:a,emissiveIntensity:.24,alphaTest:.5,transparent:!1}),`sign_${o}`),c=new pf(t,r),l=new q(c,s);l.position.set(e,6.42,-36.79),ee.add(l),i.push(a,s,c)};xe(-3.92,3.56,3.3,n6(1024,950,e=>{e.scale(2,2);let t=e.createLinearGradient(0,0,512,475);t.addColorStop(0,`#2a5e46`),t.addColorStop(1,`#1c4433`),u6(e,0,0,512,475,30),e.fillStyle=t,e.fill(),f6(e,512,475),l6(e,`DOWNTOWN`,256,170,368,78,`#e6e9e4`),l6(e,`CITY CENTER`,256,262,410,78,`#e6e9e4`),d6(e,110,378,100,0),l6(e,`2 km`,260,381,156,86,`#e6e9e4`),e.beginPath(),e.arc(409,378,34,0,6.283),e.strokeStyle=`#e6e9e4`,e.lineWidth=8,e.stroke(),e.beginPath(),e.arc(409,378,13,0,6.283),e.strokeStyle=`#e6e9e4`,e.lineWidth=6,e.stroke()},{repeat:!1,srgb:!0,anisotropy:16}),`dt`),xe(.08,3.4,3.32,n6(1024,1e3,e=>{e.scale(2,2);let t=e.createLinearGradient(0,0,512,500);t.addColorStop(0,`#26538a`),t.addColorStop(1,`#193b66`),u6(e,0,0,512,500,30),e.fillStyle=t,e.fill(),f6(e,512,500),e.save(),e.translate(256,88);let n=()=>{e.beginPath(),e.moveTo(-46,-40),e.quadraticCurveTo(-23,-32,0,-42),e.quadraticCurveTo(23,-32,46,-40),e.quadraticCurveTo(58,8,0,48),e.quadraticCurveTo(-58,8,-46,-40),e.closePath()};n(),e.fillStyle=`#244d82`,e.fill(),e.save(),e.clip(),e.fillStyle=`#9c3634`,e.fillRect(-60,-48,120,30),e.restore(),n(),e.lineWidth=6,e.strokeStyle=`#e6e9e4`,e.stroke(),e.restore(),l6(e,`95`,256,99,52,48,`#e6e9e4`),l6(e,`AIRPORT`,256,200,286,78,`#e6e9e4`),l6(e,`NORTH HWY`,256,290,382,78,`#e6e9e4`),d6(e,132,405,98,0),l6(e,`15 km`,304,408,196,86,`#e6e9e4`)},{repeat:!1,srgb:!0,anisotropy:16}),`ap`),xe(4.06,3.42,3.32,n6(1024,1e3,e=>{e.scale(2,2);let t=e.createLinearGradient(0,0,512,500);t.addColorStop(0,`#2a5e46`),t.addColorStop(1,`#1c4433`),u6(e,0,0,512,500,30),e.fillStyle=t,e.fill(),l6(e,`EAST`,256,94,170,78,`#e6e9e4`),l6(e,`BOULEVARD`,256,180,386,78,`#e6e9e4`),d6(e,262,296,100,.82),e.save(),u6(e,0,0,512,500,30),e.clip(),e.fillStyle=`#c8a63c`,e.fillRect(0,376,512,124),e.restore(),l6(e,`EXIT ONLY`,256,436,312,76,`#1a1912`),f6(e,512,500)},{repeat:!1,srgb:!0,anisotropy:16}),`eb`);let Se=Q(new Tf({color:3883082,roughness:.32,metalness:.38}),`lamplens_off`);i.push(Se);let Ce=[-32,-72,-112,-152,-192],we=[],Te=[],Ee=[],et=-9.98,tt=new pi,nt=(e,t,n,r,i,a,o,s=0)=>{tt.scale.set(t,n,r),tt.position.set(i,a,o),tt.rotation.set(0,0,s),tt.updateMatrix(),e.push(tt.matrix.clone())};for(let e of Ce){nt(we,.38,.48,.38,et,.24,e),nt(Te,.115,7.65,.115,et,4.05,e);let t=et,n=7.86;for(let r=1;r<=5;r++){let i=r/5,a=et+2.05*i,o=7.92+.56*Math.sin(i*1.75),s=a-t,c=o-n;nt(Te,Math.hypot(s,c)+.03,.085,.085,(t+a)/2,(n+o)/2,e,Math.atan2(c,s)),t=a,n=o}nt(Te,.56,.15,.28,t+.25,n-.03,e),nt(Ee,.42,.08,.22,t+.28,n-.12,e)}let boxLampGrp=new mi;boxLampGrp.name=`BoxLampsFallback`;let rt=(e,t)=>{let n=new il(be,t,e.length);e.forEach((e,t)=>n.setMatrixAt(t,e)),n.instanceMatrix.needsUpdate=!0,n.frustumCulled=!1,boxLampGrp.add(n),i.push(n)};rt(we,ie),rt(Te,re),rt(Ee,Se);ee.add(boxLampGrp);let it=new mi;it.name=`StreamedHighwayWorld`;let at=function(e){let t=[],n=e=>(t.push(e),e),r=n(function(e){let t=document.createElement(`canvas`);t.width=256,t.height=512;let n=t.getContext(`2d`);n.fillStyle=`#1b1d21`,n.fillRect(0,0,256,512),n.fillStyle=`#d99a1e`;for(let e=-256;e<768;e+=72)n.beginPath(),n.moveTo(0,e),n.lineTo(256,e+96),n.lineTo(256,e+132),n.lineTo(0,e+36),n.closePath(),n.fill();for(let e=0;e<650;e++)n.fillStyle=`rgba(30,28,24,${Math.random()*.28})`,n.fillRect(Math.random()*256,Math.random()*512,3,3);let r=new iu(t);return r.colorSpace=yt,r.anisotropy=e,r}(e.maxAniso)),i=n(function(e){let t=document.createElement(`canvas`);t.width=1024,t.height=96;let n=t.getContext(`2d`);n.fillStyle=`#191b1f`,n.fillRect(0,0,1024,96),n.fillStyle=`#d99b1e`;for(let e=-128;e<1152;e+=64)n.beginPath(),n.moveTo(e,96),n.lineTo(e+34,96),n.lineTo(e+76,0),n.lineTo(e+42,0),n.closePath(),n.fill();let r=n.createLinearGradient(0,0,0,96);r.addColorStop(0,`rgba(0,0,0,0.45)`),r.addColorStop(1,`rgba(0,0,0,0.12)`),n.fillStyle=r,n.fillRect(0,0,1024,96);let i=new iu(t);return i.colorSpace=yt,i.anisotropy=e,i}(e.maxAniso)),a=n(function(){let e=document.createElement(`canvas`);e.width=256,e.height=96;let t=e.getContext(`2d`);t.fillStyle=`#128a49`,t.fillRect(0,0,256,96),t.strokeStyle=`#d1fae5`,t.lineWidth=5,t.strokeRect(6,6,244,84),t.fillStyle=`#ffffff`,t.font=`bold 42px system-ui, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(`EXIT  →`,128,50);let n=new iu(e);return n.colorSpace=yt,n}()),o=n(E6(0,9079172,`twall_gi`)),s=n(E6(1,5592660,`tceil_gi`)),c=n(E6(2,0x999892,`extconc_light`)),l=n(E6(2,6448232,`extconc_dark`)),u=n(E6(3,0xd8dfe8,`cable_sheath`)),d=n(E6(3,2764598,`anchor_boot`)),f=n(E6(3,5922920,`tray_steel`)),p=n(E6(3,2303790,`lamp_pole`)),m=n(E6(3,7567228,`door_steel`)),h=n(new lu(.105,.105,1,7)),g=n(new lu(.24,.27,1.95,8)),_=n(new lu(.32,.34,.32,8)),v=n(new cu(.055,.48,.055)),y=n(new cu(.15,1,.15)),b=n(new cu(1.75,.11,.11)),x=n(new cu(.62,.09,.26)),S=n(Q(new Tf({map:r,emissive:0xd98a12,emissiveMap:r,emissiveIntensity:.14,roughness:.55}),`z_chev3`)),C=n(Q(new Tf({map:i,emissive:0xd98a12,emissiveMap:i,emissiveIntensity:.16,roughness:.5}),`z_cbar3`)),w=n(Q(new Ss({map:a}),`z_exit3`)),T=n(Q(new Ss({color:0xfff3d4}),`z_tube3`)),E=n(Q(new Ss({color:0xffb347}),`z_sconce3`)),D=n(Q(new Ss({color:0xff9b28,transparent:!0,opacity:.26,depthWrite:!1,blending:2}),`z_shalo3`)),O=n(Q(new Ss({color:2285678}),`z_lgreen3`)),k=n(Q(new Ss({color:0xff3b28}),`z_lred3`)),A=n(Q(new Ss({color:0xffe4b0,transparent:!0,opacity:.044,depthWrite:!1,blending:2}),`z_rpool3`)),j=n(Q(new Ss({color:0xff2c1a}),`z_beacon3`)),M=(t,n,r,i,a,o,s,c,l=0,u=0,d=0)=>{let f=new q(e.sharedUnitBox,c);return f.scale.set(n,r,i),f.position.set(a,o,s),f.rotation.set(l,u,d),nb(f),t.add(f),f},N=(t,r)=>{if(!r.length)return;let i=r.length,a=n(new il(y,p,i)),o=n(new il(b,p,i)),s=n(new il(x,e.lampLensMat,i));for(let e=0;e<i;e++){let t=r[e];g6.set(t.x,t.yBase+t.height*.5,t.z),v6.set(0,0,0),_6.setFromEuler(v6),y6.set(1,t.height,1),h6.compose(g6,_6,y6),a.setMatrixAt(e,h6),g6.set(t.x+t.armDir*.84,t.yBase+t.height,t.z),y6.set(1,1,1),h6.compose(g6,_6,y6),o.setMatrixAt(e,h6),g6.set(t.x+t.armDir*1.56,t.yBase+t.height-.08,t.z),h6.compose(g6,_6,y6),s.setMatrixAt(e,h6)}a.instanceMatrix.needsUpdate=!0,o.instanceMatrix.needsUpdate=!0,s.instanceMatrix.needsUpdate=!0,nb(a),nb(o),nb(s),t.add(a,o,s)},P=(t,r,i,a=!0,o=!0)=>{let s=Math.abs(i-r),l=(r+i)/2,u=n(function(e){let t=new od;t.moveTo(-.36,-.05),t.lineTo(.34,-.05),t.lineTo(.34,.14),t.lineTo(.17,.36),t.lineTo(.11,.96),t.lineTo(-.11,.96),t.lineTo(-.19,.36),t.lineTo(-.36,.14),t.closePath();let n=new df(t,{depth:e,steps:Math.max(2,Math.ceil(e/8)),bevelEnabled:!1});return n.translate(0,0,-e),n}(s)),d=n(eb(1.35,s,!0)),m=n(eb(1.35,s,!1)),h=new q(d,e.edgeShadowMat);h.position.set(-8.805,.016,l),nb(h);let g=new q(m,e.edgeShadowMat);g.position.set(7.005,.016,l),nb(g),t.add(h,g);let _=[],y=Y?2.1:1.45;for(let[d,p]of[[-9.82,1],[8.02,-1]]){let m=new q(u,c);if(m.position.set(d,0,r),nb(m),t.add(m),a){let e=n(tb(.085,.065,s,8)),a=new q(e,f);a.position.set(d+p*.02,1.44,l),nb(a);let o=new q(e,f);o.position.set(d+p*.02,1.18,l),o.scale.set(.75,.72,1),nb(o),t.add(a,o);for(let e=r-.6;e>i+.4;e-=y)_.push([d+p*.02,1.2,e])}if(o){let i=Math.floor(s/8),a=n(new cu(.06,.12,.05)),o=n(new il(a,e.reflectorAmber,i));for(let e=0;e<i;e++)g6.set(d+p*.17,.62,r-(e+.5)*8),v6.set(0,0,0),_6.setFromEuler(v6),y6.set(1,1,1),h6.compose(g6,_6,y6),o.setMatrixAt(e,h6);o.instanceMatrix.needsUpdate=!0,nb(o),t.add(o)}}if(_.length>0){let e=n(new il(v,p,_.length));v6.set(0,0,0),_6.setFromEuler(v6),y6.set(1,1,1);for(let t=0;t<_.length;t++){let[n,r,i]=_[t];g6.set(n,r,i),h6.compose(g6,_6,y6),e.setMatrixAt(t,h6)}e.instanceMatrix.needsUpdate=!0,nb(e),t.add(e)}},F=(e,t,r)=>{let i=Math.abs(r-t),a=(t+r)/2,o=new q(n(tb(19.6,2,i,10)),l);o.position.set(-.9,-1.04,a),nb(o),e.add(o)},ee=(e,t,n=15.5)=>{for(let r of t){M(e,19.8,1.65,2.6,-.9,-2.65,r,c);for(let t of[-6.8,5])M(e,2.2,n,2.2,t,-3.4-n*.5,r,c),M(e,3,2.4,3,t,-n+.6,r,l)}},I=(t,r,i,a,o,s)=>{for(let n of[-10,8.22])M(t,.42,7.6,.4,n,3.8,r,e.darkSteel);M(t,18.8,.28,.34,-.89,7,r,e.darkSteel),M(t,18.8,.28,.34,-.89,5.55,r,e.darkSteel);let c=n(function(e,t,n,r){let i=document.createElement(`canvas`);i.width=512,i.height=256;let a=i.getContext(`2d`);a.fillStyle=n,a.fillRect(0,0,512,256),a.strokeStyle=`#eef0f2`,a.lineWidth=10,a.strokeRect(12,12,488,232),a.fillStyle=r,a.fillRect(22,22,468,16),a.fillStyle=`#f8fafc`,a.font=`bold 54px system-ui, -apple-system, sans-serif`,a.textAlign=`center`,a.textBaseline=`middle`,a.fillText(e,256,112),a.fillStyle=`#fde68a`,a.font=`bold 34px system-ui, -apple-system, sans-serif`,a.fillText(t,256,182);let o=new iu(i);return o.colorSpace=yt,o}(i,a,o,s)),l=n(Q(new Ss({map:c,color:0xf4f2ee}),`z_sign3_${i.slice(0,6)}`)),u=new q(n(new pf(6.8,3)),l);u.position.set(-.9,6.28,r+.28),nb(u),t.add(u),M(t,6.9,3.1,.12,-.9,6.28,r+.18,e.darkSteel)},te=(t,r=200)=>{let i=n(new cu(.11,.022,.14)),a=[-1.56,1.82],o=Math.floor(r/9.2)*a.length,s=n(new il(i,e.reflectorWhite,o));v6.set(0,0,0),_6.setFromEuler(v6),y6.set(1,1,1);let c=0;for(let e=4.6;e<r;e+=9.2)for(let t of a)g6.set(t,.016,-e),h6.compose(g6,_6,y6),s.setMatrixAt(c++,h6);s.count=c,s.instanceMatrix.needsUpdate=!0,nb(s),t.add(s)},ne=null,re=[],ie=(e,t,n,r,i,a,o,s)=>{let c=Math.abs(i-r),l=Y?5:8,u=Y?3:5,d=s>>>0,f=()=>(d=Math.imul(d,1664525)+0x3c6ef35f>>>0)/4294967296,p=[];for(let e=0;e<l;e++){let t=e/Math.max(1,l-1),i=r-t*c+(f()-.5)*6,s=1.45+f()*.9,u=1.5+f()*.95,d=8.6+Math.max(3.62*s,2.83*u)+.8,m=Math.max(d,n+(f()-.3)*a*.55),h=o*(.45+.55*t);let ryE=-1.35,syE=Math.max(1.05,Math.min(1.85,h/2.7*(.44+f()*.22)));g6.set(m,ryE,i),v6.set((f()-.5)*.04,f()*v4*2,(f()-.5)*.04),_6.setFromEuler(v6),y6.set(s*1.12,syE,u*1.12),h6.compose(g6,_6,y6),p.push(h6.clone()),(p._a=p._a||[]).push({x:m,y:ryE,z:i,sy:syE})}for(let n of t.rockLedge){let t=new il(n.geometry,n.material,p.length);t.castShadow=n.castShadow,t.receiveShadow=n.receiveShadow;for(let e=0;e<p.length;e++)t.setMatrixAt(e,p[e]);t.instanceMatrix.needsUpdate=!0,nb(t),e.add(t)}let m=[];for(let e=0;e<u;e++){let anc=p._a&&p._a.length?p._a[Math.floor(e*p._a.length/u)]:{x:n+2,y:-1.35,z:r-(e+.5)/u*c,sy:1.25};g6.set(anc.x+(f()-.5)*1.6,anc.y+anc.sy*1.1,anc.z+(f()-.5)*1.6),v6.set((f()-.5)*.04,f()*v4*2,(f()-.5)*.04),_6.setFromEuler(v6);let d=.76+f()*.34;y6.set(d,.76+f()*.44,d),h6.compose(g6,_6,y6),m.push(h6.clone())}for(let n of t.pineCluster){let t=new il(n.geometry,n.material,m.length);t.castShadow=n.castShadow,t.receiveShadow=n.receiveShadow;for(let e=0;e<m.length;e++)t.setMatrixAt(e,m[e]);t.instanceMatrix.needsUpdate=!0,nb(t),e.add(t)}},L=9187,ae=(e,t,n,r,i,a)=>{let o=new mi;o.name=`GLB_EmbankmentSlot`;let s=L+=137;e.add(o),re.push({parent:e,xCenter:t,zStart:n,zEnd:r,width:i,height:a,seed:s,node:o}),ne&&ie(o,ne,t,n,r,i,a,s)},oeInit=()=>{
  if(oe._mats)return oe._mats;
  const mkExpTex=()=>{
    const cv=document.createElement('canvas'); cv.width=512; cv.height=64;
    const ctx=cv.getContext('2d');
    ctx.clearRect(0,0,512,64);
    ctx.fillStyle='rgba(36,40,46,0.92)'; ctx.fillRect(0,10,512,44);
    ctx.fillStyle='rgba(125,134,146,0.88)'; ctx.fillRect(0,12,512,10); ctx.fillRect(0,42,512,10);
    ctx.strokeStyle='rgba(16,18,22,0.96)'; ctx.lineWidth=4.5;
    ctx.beginPath();
    for(let x=-16;x<=528;x+=16){
      ctx.moveTo(x,22); ctx.lineTo(x+8,42); ctx.lineTo(x+16,22);
    }
    ctx.stroke();
    ctx.strokeStyle='rgba(195,204,214,0.68)'; ctx.lineWidth=1.8;
    ctx.beginPath();
    for(let x=-16;x<=528;x+=16){
      ctx.moveTo(x+1,21); ctx.lineTo(x+8,40); ctx.lineTo(x+15,21);
    }
    ctx.stroke();
    const tx=new iu(cv); tx.colorSpace=yt; tx.wrapS=1000; tx.repeat.set(6,1); tx.anisotropy=e.maxAniso;
    return tx;
  };
  const expTex=n(mkExpTex());
  return oe._mats={
    redMain: n(Q(new Tf({color:0xb82721,roughness:.48,metalness:.26,envMap:e.envMap??null,envMapIntensity:.68}),'br_red')),
    redDark: n(Q(new Tf({color:0x7e1814,roughness:.58,metalness:.22,envMap:e.envMap??null,envMapIntensity:.52}),'br_red_dk')),
    cableSilver: n(Q(new Tf({color:0xbcc4ce,roughness:.32,metalness:.66,envMap:e.envMap??null,envMapIntensity:1.05}),'br_cab_sil')),
    spireSilver: n(Q(new Tf({color:0xc6cdd6,roughness:.34,metalness:.62,envMap:e.envMap??null,envMapIntensity:1.0}),'br_spire')),
    clampSteel: n(Q(new Tf({color:0x4b535e,roughness:.42,metalness:.58,envMap:e.envMap??null,envMapIntensity:.85}),'br_clamp')),
    railGalv: n(Q(new Tf({color:0xb6bec8,roughness:.36,metalness:.62,envMap:e.envMap??null,envMapIntensity:.98}),'br_galv')),
    picketSteel: n(Q(new Tf({color:0x666e79,roughness:.44,metalness:.56,envMap:e.envMap??null,envMapIntensity:.82}),'br_picket')),
    poleDark: n(Q(new Tf({color:0x2d323a,roughness:.46,metalness:.48,envMap:e.envMap??null,envMapIntensity:.72}),'br_pole')),
    expMat: n(Q(new Tf({map:expTex,roughness:.34,metalness:.72,transparent:!0,envMap:e.envMap??null,envMapIntensity:1.1,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),'br_exp')),
    mainSegGeo: n(new lu(.43,.43,1,10)),
    clampGeo: n(new lu(.55,.55,.62,10)),
    rodGeo: n(new lu(.042,.042,1,6)),
    yokeGeo: n(new cu(.34,.42,.74)),
    picketGeo: n(new cu(.038,1.02,.038)),
    wPostGeo: n(new cu(.09,.78,.11)),
    spireConeGeo: n(new lu(.045,1.02,5.3,8)),
    spireTipGeo: n(new lu(.02,.05,1.3,6)),
    expPlaneGeo: (()=>{const g=n(new pf(18.2,.92)); g.rotateX(-v4/2); return g;})()
  };
},oe=(group,t)=>{
  const mt=oeInit();

  // Tapered crimson-red twin pylon leg geometry (exact suspension tower silhouette from reference image!)
  const legGeo=n(function(){
    const sh=new od();
    sh.moveTo(-1.12,-1.5); sh.lineTo(1.12,-1.5); sh.lineTo(.82,35.6); sh.lineTo(-.82,35.6); sh.closePath();
    const g=new df(sh,{depth:2.45,steps:1,bevelEnabled:!0,bevelThickness:.09,bevelSize:.09,bevelSegments:2});
    return g.translate(0,0,-1.225),g;
  }());

  // Twin crimson-red pylon legs straddling the highway deck (-10.85 left, +9.05 right)
  for(const [lx,tilt] of [[-10.85,-.026],[9.05,.026]]){
    const leg=new q(legGeo,mt.redMain);
    leg.position.set(lx,0,t); leg.rotation.z=tilt; nb(leg); group.add(leg);
    // Deep underwater/pier foundation + dark red structural fascia inset
    M(group,2.85,18,3.6,lx,-9.4,t,mt.redMain);
    M(group,3.7,2.8,4.6,lx,-15.5,t,l);
    M(group,1.15,31,2.68,lx-tilt*15.5,16.5,t,mt.redDark,0,0,tilt);
    // Top tower cable saddle housing (silver-grey metallic collar where thick main cable rides over tower!)
    const topX=lx-tilt*35.6;
    M(group,2.05,1.75,2.95,topX,35.3,t,mt.spireSilver);
    M(group,2.22,.34,3.12,topX,34.3,t,mt.redDark);
    // Iconic pointed silver-grey conical spire finial rising above each red pylon!
    const spire=new q(mt.spireConeGeo,mt.spireSilver);
    spire.position.set(topX,38.75,t); nb(spire); group.add(spire);
    const tip=new q(mt.spireTipGeo,mt.clampSteel);
    tip.position.set(topX,41.8,t); nb(tip); group.add(tip);
  }
  // Bold high crimson-red portal crossbeam framing the highway & distant next tower
  M(group,19.4,3.25,2.35,-.9,29.4,t,mt.redMain);
  M(group,18.2,2.15,2.48,-.9,29.4,t,mt.redDark);
  M(group,19.8,.36,2.62,-.9,31.1,t,mt.redMain);
  M(group,19.8,.36,2.62,-.9,27.7,t,mt.redMain);
  // Subtle lower under-deck crimson cross girder
  M(group,22.4,2.1,3.1,-.9,-2.55,t,mt.redDark);
},oeSpan=(group,z0,z1,y0,yMid,y1)=>{
  // Sweeping thick silver-grey parabolic main suspension cables + dark steel clamps + paired vertical twin hangers!
  const mt=oeInit();
  const segs=16, hangers=16;
  // Fit exact parabola y(u) through (0,y0), (0.5,yMid), (1,y1): y(u) = y0 + b*u + a*u^2
  const a=2*(y0+y1-2*yMid), b=4*yMid-3*y0-y1;
  const evalY=u=>y0+b*u+a*u*u;
  const xSides=[-9.93,8.13]; // aligned cleanly to tower saddle tops (-10.85+0.92, +9.05-0.92)

  // 1. Thick silver-grey tubular main suspension cables (1 InstancedMesh!)
  const cabMesh=n(new il(mt.mainSegGeo,mt.cableSilver,segs*2));
  let ci=0;
  for(const sx of xSides){
    for(let k=0;k<segs;k++){
      const u0=k/segs, u1=(k+1)/segs;
      const za=z0+(z1-z0)*u0, zb=z0+(z1-z0)*u1;
      b6.set(sx,evalY(u0),za); x6.set(sx,evalY(u1),zb);
      S6.subVectors(x6,b6); const len=S6.length(); S6.normalize();
      C6.addVectors(b6,x6).multiplyScalar(.5);
      _6.setFromUnitVectors(w6,S6);
      y6.set(1,len+.16,1);
      h6.compose(C6,_6,y6); cabMesh.setMatrixAt(ci++,h6);
    }
  }
  cabMesh.count=ci; cabMesh.instanceMatrix.needsUpdate=!0; nb(cabMesh); group.add(cabMesh);

  // 2. Dark steel cable clamp bands + hanger yokes + paired vertical twin suspender rods!
  const clampMesh=n(new il(mt.clampGeo,mt.clampSteel,hangers*2));
  const yokeMesh=n(new il(mt.yokeGeo,mt.clampSteel,hangers*2));
  const rodMesh=n(new il(mt.rodGeo,mt.cableSilver,hangers*4));
  let ki=0, ri=0;
  for(const sx of xSides){
    for(let k=1;k<hangers;k++){
      const u=k/hangers;
      const zc=z0+(z1-z0)*u, yc=evalY(u);
      // Tangent direction for clamp collar alignment
      const du=.01;
      b6.set(sx,evalY(Math.max(0,u-du)),z0+(z1-z0)*Math.max(0,u-du));
      x6.set(sx,evalY(Math.min(1,u+du)),z0+(z1-z0)*Math.min(1,u+du));
      S6.subVectors(x6,b6).normalize();
      _6.setFromUnitVectors(w6,S6);
      C6.set(sx,yc,zc); y6.set(1,1,1); h6.compose(C6,_6,y6);
      clampMesh.setMatrixAt(ki,h6);
      // Hanging steel yoke collar just beneath main cable
      v6.set(0,0,0); _6.setFromEuler(v6);
      C6.set(sx,yc-.46,zc); h6.compose(C6,_6,y6);
      yokeMesh.setMatrixAt(ki++,h6);
      // Paired vertical twin suspender cables dropping straight down to deck edge
      const dropH=Math.max(.5,yc-.58);
      for(const dz of [-.22,.22]){
        C6.set(sx,dropH*.5+.12,zc+dz);
        y6.set(1,dropH,1);
        h6.compose(C6,_6,y6);
        rodMesh.setMatrixAt(ri++,h6);
      }
    }
  }
  clampMesh.count=ki; yokeMesh.count=ki; rodMesh.count=ri;
  clampMesh.instanceMatrix.needsUpdate=!0; yokeMesh.instanceMatrix.needsUpdate=!0; rodMesh.instanceMatrix.needsUpdate=!0;
  nb(clampMesh); nb(yokeMesh); nb(rodMesh);
  group.add(clampMesh,yokeMesh,rodMesh);
},oeDeck=(group,zStart,zEnd,expZs)=>{
  // Photo-matched open bridge railings: galvanized W-beam highway guardrail + see-through vertical-picket steel balustrade + slim modern light poles + metallic zig-zag expansion joints!
  const mt=oeInit();
  const sLen=Math.abs(zEnd-zStart), zMid=(zStart+zEnd)/2;

  // Road edge contact shadows
  const eL=new q(n(eb(1.25,sLen,!0)),e.edgeShadowMat); eL.position.set(-8.82,.016,zMid); nb(eL);
  const eR=new q(n(eb(1.25,sLen,!1)),e.edgeShadowMat); eR.position.set(7.02,.016,zMid); nb(eR);
  group.add(eL,eR);

  // Low curb + fluted galvanized silver W-beam highway guardrails + open vertical steel railing on BOTH sides
  const railGeo=n(tb(.07,.16,sLen,10)), curbGeo=n(tb(.65,.26,sLen,10)), barGeo=n(tb(.075,.065,sLen,10));
  const postStep=3.8, picketStep=Y?1.8:1.25;
  const postCount=Math.floor(sLen/postStep)*2, picketCount=Math.floor(sLen/picketStep)*2;
  const wPosts=n(new il(mt.wPostGeo,mt.clampSteel,postCount));
  const pickets=n(new il(mt.picketGeo,mt.picketSteel,picketCount));
  let pi2=0, bi2=0;
  v6.set(0,0,0); _6.setFromEuler(v6); y6.set(1,1,1);

  for(const [cx,side] of [[-9.65,1],[7.85,-1]]){
    // Low concrete/steel deck curb
    const cb=new q(curbGeo,l); cb.position.set(cx,.12,zMid); nb(cb); group.add(cb);
    // Double-fluted galvanized silver W-beam highway guardrail (catches golden sunset reflections!)
    const gx=cx+side*.24;
    const rTop=new q(railGeo,mt.railGalv); rTop.position.set(gx,.68,zMid); nb(rTop);
    const rBot=new q(railGeo,mt.railGalv); rBot.position.set(gx,.48,zMid); nb(rBot);
    const rRec=new q(barGeo,mt.clampSteel); rRec.position.set(gx-side*.03,.58,zMid); nb(rRec);
    group.add(rTop,rBot,rRec);
    for(let z=zStart-1.5;z>zEnd+1;z-=postStep){
      if(pi2<postCount){ g6.set(gx-side*.08,.40,z); h6.compose(g6,_6,y6); wPosts.setMatrixAt(pi2++,h6); }
    }
    // Outer open vertical-picket safety balustrade (100% see-through to ocean & mountains!)
    const bx=cx-side*.55;
    const bTop=new q(barGeo,mt.picketSteel); bTop.position.set(bx,1.26,zMid); nb(bTop);
    const bMid=new q(barGeo,mt.picketSteel); bMid.position.set(bx,.76,zMid); bMid.scale.set(.75,.75,1); nb(bMid);
    const bBot=new q(barGeo,mt.picketSteel); bBot.position.set(bx,.26,zMid); bBot.scale.set(.85,.85,1); nb(bBot);
    group.add(bTop,bMid,bBot);
    for(let z=zStart-.6;z>zEnd+.5;z-=picketStep){
      if(bi2<picketCount){ g6.set(bx,.76,z); h6.compose(g6,_6,y6); pickets.setMatrixAt(bi2++,h6); }
    }
  }
  wPosts.count=pi2; pickets.count=bi2;
  wPosts.instanceMatrix.needsUpdate=!0; pickets.instanceMatrix.needsUpdate=!0;
  nb(wPosts); nb(pickets); group.add(wPosts,pickets);

  // Clean slender modern dark-steel L-shaped bridge light poles (exact silhouette from photo!)
  const lamps=[];
  for(let z=zStart-20;z>zEnd+14;z-=38){
    lamps.push({x:-10.05,yBase:.22,z,armDir:1,height:7.6},{x:8.25,yBase:.22,z,armDir:-1,height:7.6});
  }
  N(group,lamps);

  // Crisp metallic zig-zag bridge deck expansion joints across the asphalt!
  if(expZs&&expZs.length){
    for(const ez of expZs){
      const ej=new q(mt.expPlaneGeo,mt.expMat);
      ej.position.set(-.9,.015,ez);
      ej.renderOrder=2;
      nb(ej); group.add(ej);
    }
  }
},upMats=()=>{
  if(upMats._m)return upMats._m;
  const mkConcTex=(baseHex,streakAlpha)=>{
    const cv=document.createElement('canvas'); cv.width=512; cv.height=256;
    const ctx=cv.getContext('2d');
    ctx.fillStyle=baseHex; ctx.fillRect(0,0,512,256);
    // Subtle organic weathered concrete tonal mottling
    for(let k=0;k<220;k++){
      const gx=Math.random()*512, gy=Math.random()*256, gr=14+Math.random()*42;
      const g=ctx.createRadialGradient(gx,gy,0,gx,gy,gr);
      g.addColorStop(0,k%2===0?'rgba(45,44,40,0.09)':'rgba(218,215,208,0.08)');
      g.addColorStop(1,'rgba(0,0,0,0)');
      ctx.fillStyle=g; ctx.fillRect(gx-gr,gy-gr,gr*2,gr*2);
    }
    // Crisp architectural concrete formwork panel seams (vertical & horizontal)
    ctx.strokeStyle='rgba(36,36,34,0.34)'; ctx.lineWidth=2;
    for(let x=0;x<512;x+=64){ ctx.beginPath(); ctx.moveTo(x,0); ctx.lineTo(x,256); ctx.stroke(); }
    ctx.strokeStyle='rgba(36,36,34,0.22)'; ctx.lineWidth=1.5;
    for(let y=0;y<256;y+=85){ ctx.beginPath(); ctx.moveTo(0,y); ctx.lineTo(512,y); ctx.stroke(); }
    // Subtle formwork tie-rod dimples
    ctx.fillStyle='rgba(30,30,28,0.38)';
    for(let x=32;x<512;x+=64) for(let y=42;y<256;y+=85){ ctx.beginPath(); ctx.arc(x,y,2.2,0,Math.PI*2); ctx.fill(); }
    // Natural rainwater runoff weathering streaks dripping from upper fascia edge
    for(let k=0;k<75;k++){
      const sx=Math.random()*512, sh=35+Math.random()*165, sw=2+Math.random()*6;
      const g=ctx.createLinearGradient(0,0,0,sh);
      g.addColorStop(0,`rgba(32,31,28,${streakAlpha})`);
      g.addColorStop(1,'rgba(32,31,28,0)');
      ctx.fillStyle=g; ctx.fillRect(sx,0,sw,sh);
    }
    const tx=new iu(cv); tx.colorSpace=yt; tx.wrapS=1000; tx.wrapT=1000; tx.anisotropy=e.maxAniso;
    return tx;
  };
  const fasciaTex=n(mkConcTex('#979690',0.24)); fasciaTex.repeat.set(3,1);
  const soffitTex=n(mkConcTex('#6b6a65',0.14)); soffitTex.repeat.set(2,6);
  const pillarTex=n(mkConcTex('#8a8983',0.20)); pillarTex.repeat.set(1,2);
  return upMats._m={
    fasciaMat: n(Q(new Tf({map:fasciaTex,roughness:.88,metalness:.03,envMap:e.envMap??null,envMapIntensity:.28}),'up_fascia')),
    soffitMat: n(Q(new Tf({map:soffitTex,roughness:.92,metalness:.02,envMap:e.envMap??null,envMapIntensity:.20}),'up_soffit')),
    pillarMat: n(Q(new Tf({map:pillarTex,roughness:.86,metalness:.03,envMap:e.envMap??null,envMapIntensity:.28}),'up_pillar')),
    lampBody: n(Q(new Tf({color:0x22252a,roughness:.55,metalness:.4}),'up_lampb')),
    lampGlow: n(Q(new Ss({color:0xfff6e2}),'up_lampg')),
    lampHalo: n(Q(new Ss({color:0xffe9be,transparent:!0,opacity:.26,depthWrite:!1,blending:2}),'up_lamph')),
    pillarGeo: n(new cu(1.65,6.05,1.85)),
    capGeo: n(new cu(1.92,.36,2.15)),
    lampGeo: n(new cu(.44,.14,.42)),
    lensGeo: n(new cu(.34,.08,.30)),
    haloGeo: n(new pf(.95,.65))
  };
},se=(t,r,i)=>{
  // Clean bold cantilevered architectural concrete front/exit fascia beam (exact silhouette from photo — NO roof streetlamps!)
  const um=upMats(), a=i?1:-1;
  // Massive weathered cantilevered concrete slab face
  M(t,26.6,2.72,3.4,-.9,7.48,r-a*1.7,um.fasciaMat);
  // Subtle recessed underside concrete soffit lip
  M(t,22.4,.42,3.6,-.9,5.94,r-a*1.7,um.soffitMat);
  // Crisp top coping drip edge
  M(t,26.9,.20,3.6,-.9,8.90,r-a*1.7,um.pillarMat);
  // Small crisp black-and-yellow diagonal hazard reflector plates near base of entry pillars!
  for(const hx of [-10.35,8.55]){
    M(t,.44,1.25,.12,hx,1.62,r+a*.12,S);
  }
},ce=(t,r,i,a,c)=>{
  // Open-pillar weathered concrete architectural underpass (ocean visible through left bays, trees/mountains through right bays!)
  const um=upMats();
  const u=Math.abs(i-r), p=(r+i)/2;

  // Clean concrete Jersey barrier + 2-bar steel safety rail running straight through the open colonnade!
  P(t,r,i,!0,!0);

  // Massive continuous cantilevered overhead concrete deck slab + recessed soffit
  const slab=new q(n(tb(26.4,2.65,u,10)),um.fasciaMat);
  slab.position.set(-.9,7.45,p); nb(slab); t.add(slab);
  const soffit=new q(n(tb(22.2,.44,u,10)),um.soffitMat);
  soffit.position.set(-.9,5.95,p); nb(soffit); t.add(soffit);

  // Open colonnade of square poured-concrete pillars spaced every 11.5m along BOTH left & right sides (wide open ocean/mountain bays!)
  const step=11.5;
  const pCount=Math.floor(u/step)+1;
  const pilMesh=n(new il(um.pillarGeo,um.pillarMat,pCount*2));
  const capMesh=n(new il(um.capGeo,um.soffitMat,pCount*2));
  let pi3=0;
  v6.set(0,0,0); _6.setFromEuler(v6); y6.set(1,1,1);
  for(let k=0;k<pCount;k++){
    const pz=r-k*step-(a?1.0:0);
    if(pz<i+.4)continue;
    for(const px of [-10.55,8.75]){
      g6.set(px,3.02,pz); h6.compose(g6,_6,y6); pilMesh.setMatrixAt(pi3,h6);
      g6.set(px,5.88,pz); h6.compose(g6,_6,y6); capMesh.setMatrixAt(pi3++,h6);
    }
  }
  pilMesh.count=pi3; capMesh.count=pi3;
  pilMesh.instanceMatrix.needsUpdate=!0; capMesh.instanceMatrix.needsUpdate=!0;
  nb(pilMesh); nb(capMesh); t.add(pilMesh,capMesh);

  // Sleek recessed warm-white angled soffit downlights tucked at upper left & right corners of each bay!
  const bayCount=Math.max(1,Math.floor(u/step));
  const lbMesh=n(new il(um.lampGeo,um.lampBody,bayCount*2));
  const lgMesh=n(new il(um.lensGeo,um.lampGlow,bayCount*2));
  const lhMesh=n(new il(um.haloGeo,um.lampHalo,bayCount*2));
  let li3=0;
  for(let k=0;k<bayCount;k++){
    const lz=r-(k+.5)*step-(a?1.0:0);
    if(lz<i+1.2)continue;
    for(const [lx,tilt] of [[-9.25,-.42],[7.45,.42]]){
      v6.set(0,0,tilt); _6.setFromEuler(v6);
      g6.set(lx,5.70,lz); h6.compose(g6,_6,y6); lbMesh.setMatrixAt(li3,h6);
      g6.set(lx+(tilt<0?.06:-.06),5.65,lz); h6.compose(g6,_6,y6); lgMesh.setMatrixAt(li3,h6);
      v6.set(0,0,0); _6.setFromEuler(v6);
      g6.set(lx+(tilt<0?.16:-.16),5.58,lz); h6.compose(g6,_6,y6); lhMesh.setMatrixAt(li3++,h6);
    }
  }
  lbMesh.count=li3; lgMesh.count=li3; lhMesh.count=li3;
  lbMesh.instanceMatrix.needsUpdate=!0; lgMesh.instanceMatrix.needsUpdate=!0; lhMesh.instanceMatrix.needsUpdate=!0;
  nb(lbMesh); nb(lgMesh); nb(lhMesh); t.add(lbMesh,lgMesh,lhMesh);

  // Subtle architectural crossbeam ribs on ceiling aligned with each pillar pair
  const ribGeo=n(new cu(19.6,.34,.68));
  const ribMesh=n(new il(ribGeo,um.soffitMat,pCount));
  let rbi=0;
  v6.set(0,0,0); _6.setFromEuler(v6);
  for(let k=0;k<pCount;k++){
    const pz=r-k*step-(a?1.0:0);
    if(pz<i+.4)continue;
    g6.set(-.9,5.72,pz); h6.compose(g6,_6,y6); ribMesh.setMatrixAt(rbi++,h6);
  }
  ribMesh.count=rbi; ribMesh.instanceMatrix.needsUpdate=!0; nb(ribMesh); t.add(ribMesh);

  a&&se(t,r,!0);
  c&&se(t,i,!1);
},ovBuild=(t)=>{
  // Authentic Coastal Expressway Concrete Box-Girder Viaduct Overpass (280m horizon-spanning!)
  // - Sculpted concrete hammerhead piers & marine waterline footings across BOTH left ocean & right bay
  // - Exposed prestressed concrete I-girders + recessed under-deck warm soffit downlights
  // - Jersey concrete parapets + galvanized steel anti-throw railings + center viaduct twin-arm streetlights
  // - Sleek bridge-mounted green highway directional sign + yellow 5.4m clearance plate (ZERO clunky blue gantry!)
  const um=upMats();
  const W=28, cx=-.9;

  // Build crisp bridge-mounted highway directional sign + yellow 5.4m clearance plate + red-white clearance strip (cached!)
  if(!ovBuild._mats){
    const mkDirSign=()=>{
      const cv=document.createElement('canvas'); cv.width=1024; cv.height=320;
      const x=cv.getContext('2d');
      x.fillStyle='#0a5236'; x.fillRect(0,0,1024,320);
      // Subtle weathered reflective highway sign sheen
      const g=x.createLinearGradient(0,0,0,320);
      g.addColorStop(0,'rgba(255,255,255,0.08)'); g.addColorStop(1,'rgba(0,0,0,0.12)');
      x.fillStyle=g; x.fillRect(0,0,1024,320);
      x.strokeStyle='#eef2f5'; x.lineWidth=11; x.strokeRect(14,14,996,292);
      // Route shield badge (HWY 1)
      x.fillStyle='#f8fafc'; x.fillRect(48,54,104,110);
      x.fillStyle='#0a5236'; x.fillRect(54,60,92,26);
      x.fillStyle='#f8fafc'; x.font='bold 20px system-ui, -apple-system, sans-serif'; x.textAlign='center'; x.textBaseline='middle';
      x.fillText('HWY',100,73);
      x.fillStyle='#111827'; x.font='bold 58px system-ui, -apple-system, sans-serif';
      x.fillText('1',100,126);
      // Destination text & clean highway arrows
      x.fillStyle='#f8fafc'; x.textAlign='left'; x.font='bold 64px system-ui, -apple-system, sans-serif';
      x.fillText('COASTAL BAY',186,104);
      x.fillStyle='#d1fae5'; x.font='600 42px system-ui, -apple-system, sans-serif';
      x.fillText('DOWNTOWN  •  HARBOR',186,174);
      // Divider bar + lane arrows at bottom
      x.fillStyle='rgba(238,242,245,0.35)'; x.fillRect(48,214,928,4);
      x.fillStyle='#f8fafc'; x.font='bold 42px system-ui, -apple-system, sans-serif'; x.textAlign='center';
      x.fillText('↑          ↑          EXIT 14  ↗',512,264);
      const tx=new iu(cv); tx.colorSpace=yt; tx.anisotropy=e.maxAniso;
      return tx;
    };
    const mkClrSign=()=>{
      const cv=document.createElement('canvas'); cv.width=512; cv.height=192;
      const x=cv.getContext('2d');
      x.fillStyle='#eab308'; x.fillRect(0,0,512,192);
      x.strokeStyle='#111317'; x.lineWidth=14; x.strokeRect(12,12,488,168);
      x.fillStyle='#111317'; x.font='bold 38px system-ui, -apple-system, sans-serif'; x.textAlign='center'; x.textBaseline='middle';
      x.fillText('MAX CLEARANCE',256,64);
      x.font='bold 66px system-ui, -apple-system, sans-serif';
      x.fillText('▼  5.4 m  ▲',256,132);
      const tx=new iu(cv); tx.colorSpace=yt; tx.anisotropy=e.maxAniso;
      return tx;
    };
    const mkHazStrip=()=>{
      const cv=document.createElement('canvas'); cv.width=512; cv.height=32;
      const x=cv.getContext('2d');
      x.fillStyle='#e5e7eb'; x.fillRect(0,0,512,32);
      x.fillStyle='#b91c1c';
      for(let i=-32;i<544;i+=32){
        x.beginPath(); x.moveTo(i,32); x.lineTo(i+16,32); x.lineTo(i+28,0); x.lineTo(i+12,0); x.closePath(); x.fill();
      }
      const tx=new iu(cv); tx.colorSpace=yt; tx.wrapS=1000; tx.repeat.set(4,1); tx.anisotropy=e.maxAniso;
      return tx;
    };
    const ovConcTex=n(um.fasciaMat.map.clone()); ovConcTex.repeat.set(24,1); ovConcTex.needsUpdate=!0;
    ovBuild._mats={
      ovFasciaMat: n(Q(new Tf({map:ovConcTex,roughness:.88,metalness:.03,envMap:e.envMap??null,envMapIntensity:.28}),'ov_fascia')),
      dirMat: n(Q(new Tf({map:n(mkDirSign()),roughness:.42,metalness:.14,envMap:e.envMap??null,envMapIntensity:.55}),'ov_dir')),
      clrMat: n(Q(new Tf({map:n(mkClrSign()),roughness:.46,metalness:.12,envMap:e.envMap??null,envMapIntensity:.50}),'ov_clr')),
      hazMat: n(Q(new Tf({map:n(mkHazStrip()),roughness:.48,metalness:.10,envMap:e.envMap??null,envMapIntensity:.45}),'ov_haz')),
      padMat: n(Q(new Tf({color:0x1b1d22,roughness:.78,metalness:.18}),'ov_pad')),
      colGeo: n(new lu(.86,.98,14.6,10)),
      postGeo: n(new cu(.07,.86,.07)),
      poleGeo: n(new lu(.11,.15,7.8,8)),
      armGeo: n(new cu(3.4,.12,.14)),
      headGeo: n(new cu(.72,.14,.32))
    };
  }
  const om=ovBuild._mats;
  const deckZs=[-80,-112];
  const outerPierXs=[];
  const girderDzs=[-7.6,-3.8,0,3.8,7.6];

  // Shared InstancedMesh collectors for ultra-low draw calls (0.04ms GPU!)
  const postStep=4.0, postsPerEdge=Math.floor(W/postStep);
  const railPosts=n(new il(om.postGeo,e.metalGalv,postsPerEdge*4));
  const marCols=n(new il(om.colGeo,um.pillarMat,outerPierXs.length*4));
  const ldBodies=n(new il(um.lampGeo,um.lampBody,18));
  const ldLenses=n(new il(um.lensGeo,um.lampGlow,18));
  const ldHalos=n(new il(um.haloGeo,um.lampHalo,18));
  let rpi=0, mci=0, ldi=0;
  v6.set(0,0,0); _6.setFromEuler(v6); y6.set(1,1,1);

  for(let di=0;di<deckZs.length;di++){
    const zc=deckZs[di];
    // 1. Weathered board-formed concrete box-girder fascia + top drip coping + recessed lower soffit haunch!
    M(t,W,1.22,21.4,cx,7.10,zc,om.ovFasciaMat);
    M(t,W,.22,21.9,cx,7.78,zc,um.pillarMat);
    M(t,W,.54,19.4,cx,6.24,zc,um.soffitMat);

    // 2. Five exposed prestressed longitudinal concrete I-girders running full 280m width beneath deck!
    for(const dz of girderDzs){
      M(t,W,.66,.54,cx,5.74,zc+dz,um.soffitMat);
    }
    // Cross-diaphragm concrete stiffening ribs over the highway span
    for(const rx of [-5.8,-.9,4.0]){
      M(t,.42,.62,19.2,rx,5.74,zc,um.soffitMat);
    }

    // 3. Top sloped concrete Jersey parapet walls + galvanized 2-bar safety railings along BOTH top edges!
    for(const side of [-1,1]){
      const pz=zc+side*10.42;
      M(t,W,.86,.48,cx,8.24,pz,om.ovFasciaMat);
      M(t,W,.14,.56,cx,8.70,pz,um.pillarMat);
      M(t,W,.09,.09,cx,9.14,pz,e.metalGalv);
      M(t,W,.07,.07,cx,9.46,pz,e.metalGalv);
      for(let k=0;k<postsPerEdge;k++){
        const px=cx-W/2+2+k*postStep;
        if(rpi<postsPerEdge*4){ g6.set(px,9.10,pz); h6.compose(g6,_6,y6); railPosts.setMatrixAt(rpi++,h6); }
      }
      // Vertical architectural concrete expansion seams / drain ribs aligned with piers on front face
      if(side===1){
        for(const jx of [-11.45,9.65]){
          M(t,.22,1.65,.14,jx,6.92,zc+10.74,um.soffitMat);
        }
      }
    }

    // 4. Highway-flanking twin heavy sculpted Hammerhead Concrete Abutment Piers + elastomeric bearing pads!
    for(const px of [-11.45,9.65]){
      // Deep concrete pier shaft down to sea bed + crash base plinth
      M(t,1.88,11.6,18.4,px,-.55,zc,um.pillarMat);
      M(t,2.35,1.15,19.0,px,.42,zc,um.soffitMat);
      // Flared Hammerhead Pier Cap Beam cradling girders cleanly!
      M(t,2.85,.78,19.6,px,5.02,zc,um.fasciaMat);
      M(t,2.35,.32,19.2,px,4.50,zc,um.soffitMat);
      // Elastomeric neoprene bridge bearing pads under all 5 girders
      for(const dz of girderDzs){
        M(t,.82,.16,.72,px,5.44,zc+dz,om.padMat);
      }
      // Crisp black-and-yellow diagonal highway pier hazard chevrons facing oncoming traffic!
      if(di===0){
        M(t,.46,1.45,.12,px+(px<0?.82:-.82),1.75,zc+9.58,S);
      }
    }

    // 5. Eight Marine / Coastal Viaduct Pier Bents across BOTH left ocean & right bay (rooted deep underwater!)
    for(const mx of outerPierXs){
      // Waterline marine concrete pile-cap collar (sits right where waves lap at y=-1.18m!)
      M(t,4.2,1.45,17.2,mx,-1.35,zc,um.soffitMat);
      // Transverse hammerhead pier cap beam under girders
      M(t,2.55,1.12,19.6,mx,4.96,zc,um.fasciaMat);
      // Twin tapered cylindrical marine viaduct columns
      for(const dz of [-5.4,5.4]){
        if(mci<outerPierXs.length*4){ g6.set(mx,-2.2,zc+dz); h6.compose(g6,_6,y6); marCols.setMatrixAt(mci++,h6); }
      }
    }

    // 6. Recessed warm-white under-deck soffit downlights tucked between concrete girders over highway!
    for(const lx of [-6.4,-.9,4.6]){
      for(const dz of [-5.7,0,5.7]){
        if(ldi<18){
          g6.set(lx,5.96,zc+dz); h6.compose(g6,_6,y6); ldBodies.setMatrixAt(ldi,h6);
          g6.set(lx,5.90,zc+dz); h6.compose(g6,_6,y6); ldLenses.setMatrixAt(ldi,h6);
          g6.set(lx,5.84,zc+dz); h6.compose(g6,_6,y6); ldHalos.setMatrixAt(ldi++,h6);
        }
      }
    }
  }

  railPosts.count=rpi; marCols.count=mci;
  ldBodies.count=ldi; ldLenses.count=ldi; ldHalos.count=ldi;
  railPosts.instanceMatrix.needsUpdate=!0; marCols.instanceMatrix.needsUpdate=!0;
  ldBodies.instanceMatrix.needsUpdate=!0; ldLenses.instanceMatrix.needsUpdate=!0; ldHalos.instanceMatrix.needsUpdate=!0;
  nb(railPosts); nb(marCols); nb(ldBodies); nb(ldLenses); nb(ldHalos);
  t.add(railPosts,marCols,ldBodies,ldLenses,ldHalos);

  // 7. Slender twin-arm dark-steel viaduct expressway streetlights along center median (z=-96) across skyline!
  const vLamps=[];
  vLamps.push(-.9);
  const vPoles=n(new il(om.poleGeo,e.darkSteel,vLamps.length));
  const vArms=n(new il(om.armGeo,e.darkSteel,vLamps.length));
  const vHeads=n(new il(om.headGeo,e.darkSteel,vLamps.length*2));
  const vLens=n(new il(um.lensGeo,um.lampGlow,vLamps.length*2));
  let vpi=0, vhi=0;
  for(const lx of vLamps){
    v6.set(0,0,0); _6.setFromEuler(v6); y6.set(1,1,1);
    g6.set(lx,11.4,-96); h6.compose(g6,_6,y6); vPoles.setMatrixAt(vpi,h6);
    v6.set(0,v4/2,0); _6.setFromEuler(v6);
    g6.set(lx,15.25,-96); h6.compose(g6,_6,y6); vArms.setMatrixAt(vpi++,h6);
    for(const dz of [-1.65,1.65]){
      g6.set(lx,15.16,-96+dz); h6.compose(g6,_6,y6); vHeads.setMatrixAt(vhi,h6);
      g6.set(lx,15.07,-96+dz); h6.compose(g6,_6,y6); vLens.setMatrixAt(vhi++,h6);
    }
  }
  vPoles.count=vpi; vArms.count=vpi; vHeads.count=vhi; vLens.count=vhi;
  vPoles.instanceMatrix.needsUpdate=!0; vArms.instanceMatrix.needsUpdate=!0; vHeads.instanceMatrix.needsUpdate=!0; vLens.instanceMatrix.needsUpdate=!0;
  nb(vPoles); nb(vArms); nb(vHeads); nb(vLens);
  t.add(vPoles,vArms,vHeads,vLens);

  // 8. Authentic Bridge-Mounted Expressway Signage bolted cleanly in front of the weathered concrete girder fascia!
  //    (a) Sleek highway-green directional sign + steel mounting brackets
  const dirPlane=new q(n(new pf(6.6,2.08)),om.dirMat);
  dirPlane.position.set(1.1,7.62,-68.86); nb(dirPlane); t.add(dirPlane);
  M(t,6.72,2.20,.14,1.1,7.62,-68.96,e.darkSteel);
  for(const bx of [-1.1,3.3]) M(t,.14,1.55,.42,bx,7.52,-69.18,e.darkSteel);

  //    (b) Crisp yellow-and-black MAX CLEARANCE 5.4 m plate bolted on left fascia
  const clrPlane=new q(n(new pf(2.45,.92)),om.clrMat);
  clrPlane.position.set(-5.65,7.22,-68.90); nb(clrPlane); t.add(clrPlane);
  M(t,2.54,1.00,.10,-5.65,7.22,-68.98,e.darkSteel);

  //    (c) Crisp reflective red-and-white low-clearance hazard strip flush along lower front girder lip over highway lanes!
  const hazPlane=new q(n(new pf(18.6,.26)),om.hazMat);
  hazPlane.position.set(-.9,6.56,-69.26); nb(hazPlane); t.add(hazPlane);
},le=(e,t=.96,n=5.65)=>e.flatMap(e=>[{x:-9.82,yBase:t,z:e,armDir:1,height:n},{x:8.02,yBase:t,z:e,armDir:-1,height:n}]);return{buildZoneChunk:t=>{let n=new mi;if(n.name=`ZoneChunk_${t}`,t===`underpass_approach`){te(n),P(n,0,-200,!0,!0),ae(n,19,0,-200,22,10.5)}else if(t===`underpass`)te(n),ce(n,0,-200,!0,!1),ae(n,28,0,-90,16,12);else if(t===`underpass_exit`)te(n),ce(n,0,-120,!1,!0),P(n,-120,-200,!0,!0),ae(n,26,-85,-200,16,8.5),N(n,le([-148,-184]));else if(t===`bridge_approach`)te(n),F(n,0,-200),ee(n,[-60,-135],14),oe(n,-199),oeDeck(n,0,-200,[-196]),oeSpan(n,-12,-199,2.8,14.2,35.2);else if(t===`bridge`)te(n),F(n,0,-200),oe(n,-199),oeDeck(n,0,-200,[-3,-68,-134]),oeSpan(n,0,-199,35.2,11.6,35.2);else if(t===`bridge_exit`)te(n),F(n,0,-200),ee(n,[-65,-140],14),oeDeck(n,0,-200,[-4]),oeSpan(n,0,-188,35.2,14.2,2.8);else if(t===`overpass`){te(n),P(n,0,-200,!0,!0),N(n,le([-22,-172])),ovBuild(n),ae(n,22,-15,-185,22,9.5)}return n},setHighwayAssets:e=>{if(!ne){ne=e;for(let t of re)t.node.children.length===0&&ie(t.node,e,t.xCenter,t.zStart,t.zEnd,t.width,t.height,t.seed)}},dispose:()=>{for(let e of t)e.dispose()}}}({metalGalv:ne,darkSteel:re,curbConcreteMat:ie,coastalHillMat:I,rockMat:te,reflectorAmber:ae,reflectorWhite:oe,edgeShadowMat:se,pineMat:L,lampLensMat:Se,sharedUnitBox:be,maxAniso:r,envMap:n});i.push(at);let ot={causeway:[],underpass_approach:[],underpass:[],underpass_exit:[],bridge_approach:[],bridge:[],bridge_exit:[],overpass:[]};for(let e=0;e<6;e++){let t=e<5?ee.clone():ee;t.visible=!1,it.add(t),ot.causeway.push(t)}let R=!1,hwDone=!1,hwReady=pb(r,n).then(e=>{if(R)e.dispose();else{i.push(e);for(let t=0;t<ot.causeway.length;t++){let n=ot.causeway[t],r=hb(e.guardrail,200);n.add(r),n.userData.guardrails=r,O.push(r),n.add(gb(e.gantry));if(e.streetlamp&&e.streetlamp.length){let fl=n.getObjectByName(`BoxLampsFallback`);if(fl)fl.visible=!1;let lMats=[];for(let lz of Ce){ab.set(-9.96,0,lz);sb.set(0,0,0);ob.setFromEuler(sb);cb.set(1,1,1);ib.compose(ab,ob,cb);lMats.push(ib.clone())}let lg=mb(e.streetlamp,lMats,`GLB_Streetlamps`);n.add(lg)}let i=_b(e.rockLedge,e.pineCluster,200,5281+t*977,!0);i.traverse(o=>{if(o.isInstancedMesh&&o.userData.maxCount)o.count=Math.max(1,Math.round(o.userData.maxCount*qDens))});n.add(i),n.userData.rightScenery=i,D.push(i)}at.setHighwayAssets(e),ut(0)}hwDone=!0}).catch(e=>{hwDone=!0,console.error(`Failed to load highway GLB assets:`,e)});let st=e=>e===`causeway`?6:e===`bridge`?2:1,ct=(e,t)=>{let n=ot[e];if(t<n.length&&n[t])return n[t];if(e===`causeway`)return null;while(n.length<=t){let r=at.buildZoneChunk(e);r.visible=!1,r.traverse(e=>{e.name===`GLB_EmbankmentSlot`&&D.push(e)}),it.add(r),n.push(r)}return n[t]},lt={causeway:0,underpass_approach:0,underpass:0,underpass_exit:0,bridge_approach:0,bridge:0,bridge_exit:0,overpass:0};it.traverse(e=>{e.frustumCulled=!1}),e.add(it),a.push(it);let z=Object.keys(ot),ut=e=>{let t=Math.floor(e/200);for(let e=0;e<z.length;e++){let t=z[e];lt[t]=0;let n=ot[t];for(let e=0;e<n.length;e++)n[e].visible=!1}let n=!1;for(let r=-1;r<=4;r++){let i=t+r,a=v3(i),o=-(i*200-e);if(o>212||o<qMin)continue;let s=a===`causeway`?(i%6+6)%6:a===`bridge`?(i%2+2)%2:lt[a];if(s>=st(a))continue;let c=ot[a][s]??null;if(!c&&(!n||r<=2)&&(c=ct(a,s),n=!0),c){c.position.set(0,0,o),c.visible=!0;let n=c.userData.rightScenery;n&&(n.visible=o>qScn&&o<194);let r=c.userData.guardrails;r&&(r.visible=o>qGrd),a!==`causeway`&&a!==`bridge`&&(lt[a]=s+1)}}if(!n){let e=v3(t+5);e!==`causeway`&&ot[e].length===0&&ct(e,0)}};return ut(0),{prebuild:()=>{for(const a of z)if(a!==`causeway`)for(let s=0;s<st(a);s++)ct(a,s)},world:it,mirror:h,road:v,assetsReady:hwReady,isAssetsReady:()=>hwDone,oceanMeshes:b,roadMap:c.map,roadNormal:c.normalMap,roadRough:c.roughnessMap,roadWet:c.wetAlphaMap,mirrorScale:u,setMirrorSkipObjects:e=>{E=e},setMirrorFrameSkip:e=>{k=Math.max(1,Math.min(6,Math.floor(e)))},setMirrorEnabled:()=>{h.visible=!1},setCarRoadState:(cx,brk)=>{uCarX.value=cx;uBrake.value=brk},setQuality:cfg=>{qScn=cfg.sceneryDist,qGrd=cfg.guardrailDist,qMin=cfg.chunkMin,qDens=cfg.density,h.visible=!1;uWetStr.value=cfg.wetStr??1;for(let sc of D)sc.traverse(o=>{if(o.isInstancedMesh&&o.userData.maxCount)o.count=Math.max(1,Math.round(o.userData.maxCount*qDens))})},resizeMirror:()=>{},update:(e,t=performance.now()*.001)=>{let n=function(e){let t=_3(e);return t<1200?0:t<1400?h3*y3((t-1200)/200):t<1800?h3:t<2e3?h3*(1-y3((t-1800)/200)):0}(e);d3.value=n,p3.value=_3(e),s.value=e,o.value=t;for(let e of b)e.position.y=bb-n;let r=_3(e);S&&(S.visible=!0),T.visible=!1,T.position.y=-.06,ut(e),it.children.forEach(k=>{let q=k.userData.rightScenery;q&&(q.position.y=-n,n>.5&&(q.visible=!1))}),c.map.offset.y=e/36.8%1,c.normalMap.offset.y=e/2.3%1,c.roughnessMap.offset.y=c.map.offset.y,c.wetAlphaMap.offset.y=c.map.offset.y},dispose:()=>{R=!0;for(let t of a)e.remove(t);for(let e of i)e.dispose()}}}function Tb(e){let t=document.createElement(`canvas`);t.width=128,t.height=256;let n=t.getContext(`2d`);n.clearRect(0,0,128,256);let r=n.createLinearGradient(0,256,0,0);e?(r.addColorStop(0,`rgba(255,255,255,1.0)`),r.addColorStop(.28,`rgba(185,232,255,0.96)`),r.addColorStop(.62,`rgba(95,180,255,0.68)`),r.addColorStop(1,`rgba(255,165,45,0.0)`)):(r.addColorStop(0,`rgba(255,248,200,0.95)`),r.addColorStop(.22,`rgba(255,195,70,0.92)`),r.addColorStop(.58,`rgba(255,105,18,0.68)`),r.addColorStop(.86,`rgba(210,36,5,0.25)`),r.addColorStop(1,`rgba(120,10,0,0.0)`)),n.save(),n.beginPath(),n.moveTo(64,253.44),n.bezierCurveTo(112.64,235.52,122.88,133.12,64,7.68),n.bezierCurveTo(5.12,133.12,15.36,235.52,64,253.44),n.closePath(),n.fillStyle=r,n.filter=e?`blur(3px)`:`blur(7px)`,n.fill(),n.restore(),n.save(),n.globalCompositeOperation=`lighter`;let i=n.createRadialGradient(64,215.04,2,64,166.4,43.52);e?(i.addColorStop(0,`rgba(255,255,255,0.95)`),i.addColorStop(.45,`rgba(140,215,255,0.45)`)):(i.addColorStop(0,`rgba(255,245,195,0.75)`),i.addColorStop(.5,`rgba(255,155,40,0.28)`)),i.addColorStop(1,`rgba(0,0,0,0)`),n.fillStyle=i,n.fillRect(0,0,128,256),n.restore();let a=new iu(t);return a.colorSpace=yt,a.needsUpdate=!0,a}function Eb(e,t){let n=new Float32Array(36),r=new Float32Array(24),i=[],a=e*.5;for(let e=0;e<3;e++){let o=e*Math.PI/3,s=Math.cos(o)*a,c=Math.sin(o)*a,l=e*4,u=l*3,d=l*2;n[u]=-s,n[u+1]=-c,n[u+2]=0,n[u+3]=s,n[u+4]=c,n[u+5]=0,n[u+6]=-s*.85,n[u+7]=-c*.85,n[u+8]=-t,n[u+9]=s*.85,n[u+10]=c*.85,n[u+11]=-t,r[d]=0,r[d+1]=0,r[d+2]=1,r[d+3]=0,r[d+4]=0,r[d+5]=1,r[d+6]=1,r[d+7]=1,i.push(l,l+1,l+2,l+2,l+1,l+3)}let o=new vo;return o.setAttribute(`position`,new no(n,3)),o.setAttribute(`uv`,new no(r,2)),o.setIndex(i.slice(0,18)),o}function e8(e){let t=new mi;t.name=`exhaust_car_fx`;let n=new mi;n.name=`exhaust_world_fx`;let r=[[-.42,.36,-2.46],[-.3,.36,-2.46],[.3,.36,-2.46],[.42,.36,-2.46]],i=Tb(!1),a=Tb(!0),o=function(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,1,32,32,32);n.addColorStop(0,`rgba(255,255,255,1.0)`),n.addColorStop(.28,`rgba(175,225,255,0.85)`),n.addColorStop(.6,`rgba(255,150,45,0.38)`),n.addColorStop(1,`rgba(255,80,0,0.0)`),t.fillStyle=n,t.fillRect(0,0,64,64);let r=new iu(e);return r.colorSpace=yt,r.needsUpdate=!0,r}(),s=function(){let e=document.createElement(`canvas`);e.width=e.height=32;let t=e.getContext(`2d`),n=t.createRadialGradient(16,16,.5,16,16,16);n.addColorStop(0,`rgba(255,255,245,1.0)`),n.addColorStop(.35,`rgba(255,190,85,0.9)`),n.addColorStop(.7,`rgba(255,95,20,0.35)`),n.addColorStop(1,`rgba(255,50,0,0.0)`),t.fillStyle=n,t.fillRect(0,0,32,32);let r=new iu(e);return r.colorSpace=yt,r.needsUpdate=!0,r}(),c=Eb(.21,.72),l=Eb(.105,.42),u=r.map(([e,n,r])=>{let s=new mi;s.position.set(e,n,r),s.visible=!1;let u=new Ss({map:i,transparent:!0,opacity:0,blending:2,depthWrite:!1,side:2,toneMapped:!1}),d=new q(c,u),f=new Ss({map:a,transparent:!0,opacity:0,blending:2,depthWrite:!1,side:2,toneMapped:!1}),p=new q(l,f),m=new hs(new ts({map:o,transparent:!0,opacity:0,blending:2,depthWrite:!1,toneMapped:!1}));return m.position.set(0,0,-.04),m.scale.set(.26,.26,1),s.add(d,p,m),t.add(s),{group:s,outer:d,inner:p,coreSprite:m,localPos:new W(e,n,r),life:0,duration:.12,strength:0,baseScale:1}}),d=new Tm(0xff8c28,0,5.2,2);d.position.set(0,.36,-2.68),(!Y&&!E4&&!T4)&&t.add(d);let f=0,p=.14,m=0,h=Y?20:32,g=new Float32Array(h*3),_=new Float32Array(h*3);for(let e=0;e<h;e++)g[e*3+1]=-999;let v=new vo;v.setAttribute(`position`,new no(g,3)),v.setAttribute(`color`,new no(_,3));let y=Q(new Cl({map:s,size:Y?.14:.17,sizeAttenuation:!0,vertexColors:!0,transparent:!0,opacity:.95,blending:2,depthWrite:!1,toneMapped:!1}),`ex_sparks`),b=new tu(v,y);b.frustumCulled=!1,n.add(b);let x=Array.from({length:h},()=>({active:!1,x:0,y:-999,z:0,vx:0,vy:0,vz:0,life:0,maxLife:.3,r:1,g:.7,b:.2})),S=0,C=Y?22:34,w=[];for(let t=0;t<C;t++){let t=new hs(Q(new ts({map:e,color:0xd8cec6,transparent:!0,depthWrite:!1,opacity:0}),`ex_smoke`));t.visible=!1,t.frustumCulled=!1,n.add(t),w.push({sprite:t,life:0,maxLife:.7,vx:0,vy:0,vz:0,startScale:.18,endScale:.85,peakOpacity:.15,hot:!1})}let T=0,E=0,D=new W,O=new W,k=new W,A=(e,t,n,r,i,a,o)=>{let s=w[T++%C];s.life=0,s.maxLife=a?X(.42,.72):X(.75,1.15),s.vx=r*(a?X(1.2,2.8):X(.15,.45))+X(-.22,.22),s.vy=a?X(.12,.42):X(.32,.56),s.vz=i*(a?X(1.2,2.8):X(.15,.45))+X(-.22,.22),s.startScale=a?X(.16,.25):X(.12,.18),s.endScale=a?X(.72,1.18):X(.45,.72),s.peakOpacity=a?Z(.16+o*.11,.15,.27):X(.08,.13),s.hot=a;let c=s.sprite.material;c.color.setHex(a?0x9b8c84:0xdad1c9),c.rotation=X(0,6.28),c.opacity=0,s.sprite.position.set(e,t,n),s.sprite.scale.setScalar(s.startScale),s.sprite.visible=!0},j=(e,t,n,r,i,a,o,s,c,l)=>{for(let u=0;u<c;u++){let c=x[S++%h];c.active=!0,c.life=0,c.maxLife=X(.18,.42);let u=X(5.5,11.5)*(.8+l*.35),d=X(-1.6,1.6),f=X(-.65,1.55);c.x=e+o*X(-.04,.04),c.y=t+X(-.03,.03),c.z=n+X(-.03,.03),c.vx=r*u+o*d,c.vy=i*u+f,c.vz=a*u+s*d;let p=X(0,1);c.r=1,c.g=.48+p*.44,c.b=.1+p*.25}},M=0;return{carGroup:t,worldGroup:n,triggerPop:(e=1)=>{let t=Z(e,.55,1.35);for(let e of u)e.life=0,e.duration=X(.085,.155),e.strength=t*X(.85,1.15),e.baseScale=X(.82,1.32)*(.82+t*.28),e.outer.rotation.z=X(0,Math.PI*2),e.inner.rotation.z=X(0,Math.PI*2),e.coreSprite.material.rotation=X(0,Math.PI*2),e.group.visible=!0;T4||(f=0,p=X(.095,.155),m=X(2.6,3.8)*t,d.intensity=m),M=Math.max(M,t)},update:({dt:e,speed:t,forwardSpeed:n,rpm:r,throttle:i,carWorldMatrix:a})=>{let o=Math.abs(t),s=Z((r-850)/7350,0,1);if(O.set(0,0,-1).transformDirection(a),k.set(1,0,0).transformDirection(a),M>0){let e=M;M=0;let t=Y?4:6;for(let n of u)D.copy(n.localPos).applyMatrix4(a),j(D.x,D.y,D.z,O.x,O.y,O.z,k.x,k.z,t,e),A(D.x,D.y,D.z,O.x,O.z,!0,e)}for(let t of u){if(!t.group.visible)continue;t.life+=e;let n=t.life/t.duration;if(n>=1){t.group.visible=!1,t.outer.material.opacity=0,t.inner.material.opacity=0,t.coreSprite.material.opacity=0;continue}let r=n<.16?n/.16:(1-(n-.16)/.84)**1.85,i=.88+Math.sin(t.life*160)*.12,a=t.baseScale*(.55+r*.85)*i,o=t.baseScale*(.72+r*.34);t.outer.scale.set(o,o,a),t.outer.material.opacity=Z(r*.92*t.strength,0,1),t.inner.scale.set(o*.9,o*.9,a*.92),t.inner.material.opacity=Z(+r*t.strength,0,1);let s=(.24+r*.18)*t.baseScale;t.coreSprite.scale.set(s,s,1),t.coreSprite.material.opacity=Z(r*.95,0,1)}if(d.intensity>0||m>0){f+=e;let t=f/p;if(t>=1)d.intensity=0,m=0;else{let e=t<.15?t/.15:(1-(t-.15)/.85)**2;d.intensity=m*e}}let c=!1;for(let t=0;t<h;t++){let r=x[t];if(!r.active)continue;if(c=!0,r.life+=e,r.life>=r.maxLife){r.active=!1,g[t*3+1]=-999,_[t*3]=0,_[t*3+1]=0,_[t*3+2]=0;continue}r.vy-=5.8*e;let i=Math.exp(-e*3.4);r.vx*=i,r.vz*=i,r.x+=r.vx*e,r.y=Math.max(.04,r.y+r.vy*e),r.z+=(r.vz+n*.45)*e;let a=(1-r.life/r.maxLife)**1.45;g[t*3]=r.x,g[t*3+1]=r.y,g[t*3+2]=r.z,_[t*3]=r.r*a,_[t*3+1]=r.g*a*a,_[t*3+2]=r.b*a*a*a}c&&(v.attributes.position.needsUpdate=!0,v.attributes.color.needsUpdate=!0);let l=i&&s>.36,y=l?11+s*14:o<4?4.2:2.5+s*3.5;if((E+=e*y)>=1){let e=Math.min(2,Math.floor(E));E-=e;for(let t=0;t<e;t++){let e=u[(T+t)%u.length];D.copy(e.localPos).applyMatrix4(a),A(D.x+X(-.025,.025),D.y+X(-.02,.02),D.z,O.x,O.z,l,l?.35+s*.5:.1)}}for(let t of w){if(!t.sprite.visible)continue;t.life+=e;let r=t.life/t.maxLife;if(r>=1){t.sprite.visible=!1,t.sprite.material.opacity=0;continue}let i=t.sprite.position;i.x+=t.vx*e,i.y+=t.vy*e,i.z+=(t.vz+n*(t.hot?.35:.18))*e;let a=t.startScale+(t.endScale-t.startScale)*r;t.sprite.scale.setScalar(a),t.sprite.material.opacity=t.peakOpacity*Math.min(1,r*6.5)*(1-r)*(1-r)}},dispose:()=>{i.dispose(),a.dispose(),o.dispose(),s.dispose(),c.dispose(),l.dispose(),v.dispose(),y.dispose();for(let e of u)e.outer.material.dispose(),e.inner.material.dispose(),e.coreSprite.material.dispose();for(let e of w)e.sprite.material.dispose()}}}function t8(e,t){e.fog=new Si(0xbecad6,28e-5);let n=function(){let e=[[-600,360],[0,360],[500,360],[720,360],[820,355],[860,344],[910,336],[975,314],[1045,282],[1115,250],[1185,224],[1255,236],[1325,218],[1395,240],[1480,264],[1620,286],[2300,312]],t=[[-600,360],[450,360],[720,358],[790,344],[845,338],[900,346],[980,340],[1100,336],[2300,332]],n=e=>e.map(([e,t])=>{let n=(e-848)/1e3;return[Math.atan(n),(358-t)/1e3/Math.sqrt(1+n*n)]}),r=n(e),i=n(t),a=(e,t)=>{let n=e[0],r=e[e.length-1];if(t<n[0]||t>r[0]){let e=n[0]+2*Math.PI-r[0],i=(t-r[0]+2*Math.PI)%(2*Math.PI)/e;return r[1]+(n[1]-r[1])*i+Math.sin(i*Math.PI)*(.035*(S3(t*4,1,0,0)-.3)+.02*S3(t*11,2,0,0))}for(let n=1;n<e.length;n++)if(t<=e[n][0]){let r=e[n-1],i=e[n];return r[1]+(i[1]-r[1])*(t-r[0])/(i[0]-r[0])}return r[1]},o=2048,s=new Uint8Array(o*4);for(let e=0;e<o;e++){let t=(e/o-.5)*2*Math.PI,n=a(r,t)+(S3(t*55,5,0,0)-.5)*.006,c=a(i,t)+(S3(t*33,8,0,0)-.5)*.006;s[e*4]=Math.round(Math.max(0,Math.min(1,n/.25))*255),s[e*4+1]=Math.round(Math.max(0,Math.min(1,c/.25))*255),s[e*4+2]=0,s[e*4+3]=255}let c=new yc(s,o,1,P,y);return c.colorSpace=``,c.minFilter=g,c.magFilter=g,c.wrapS=u,c.wrapT=d,c.needsUpdate=!0,c}(),r=new mf(1800,Y?28:40,Y?16:24),i=new W(S4,C4,-1).normalize(),a=new Cf({side:1,depthWrite:!1,fog:!1,uniforms:{uSunDir:{value:i},uRidge:{value:n}},vertexShader:`
      varying vec3 vDir;
      void main() {
        vDir = position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      varying vec3 vDir;
      uniform vec3 uSunDir;
      uniform sampler2D uRidge;

      float hash(vec2 p) {
        p = fract(p * vec2(123.34, 456.21));
        p += dot(p, p + 45.32);
        return fract(p.x * p.y);
      }

      float noise(vec2 p) {
        vec2 i = floor(p);
        vec2 f = fract(p);
        f = f * f * (3.0 - 2.0 * f);
        return mix(
          mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
          mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
          f.y
        );
      }

      float fbm(vec2 p) {
        float s = 0.0;
        float a = 0.5;
        for (int i = 0; i < 5; i++) {
          s += a * noise(p);
          p = p * 2.03 + vec2(11.7, 5.3);
          a *= 0.5;
        }
        return s / 0.969;
      }

      float blob(vec2 q, vec2 c, vec2 r) {
        vec2 d = (q - c) / r;
        return exp(-dot(d, d) * 1.3);
      }

      float coverage(vec2 q) {
        float m = 0.0;
        m = max(m, blob(q, vec2(830.0, 100.0), vec2(270.0, 70.0)));
        m = max(m, blob(q, vec2(720.0, 140.0), vec2(230.0, 48.0)) * 0.95);
        m = max(m, blob(q, vec2(540.0, 55.0), vec2(210.0, 36.0)) * 0.85);
        m = max(m, blob(q, vec2(1010.0, 55.0), vec2(150.0, 48.0)) * 0.92);
        m = max(m, blob(q, vec2(600.0, 200.0), vec2(230.0, 36.0)) * 0.85);
        m = max(m, blob(q, vec2(1010.0, 195.0), vec2(280.0, 42.0)) * 0.98);
        m = max(m, blob(q, vec2(850.0, 245.0), vec2(260.0, 28.0)) * 0.62);
        m = max(m, blob(q, vec2(1230.0, 215.0), vec2(170.0, 30.0)) * 0.80);
        m = max(m, blob(q, vec2(250.0, 38.0), vec2(200.0, 30.0)) * 0.55);
        m = max(m, blob(q, vec2(430.0, 125.0), vec2(170.0, 28.0)) * 0.60);
        m = max(m, blob(q, vec2(1170.0, 130.0), vec2(150.0, 22.0)) * 0.68);
        m = max(m, blob(q, vec2(925.0, 14.0), vec2(84.0, 27.0)) * 0.98);
        m = max(m, blob(q, vec2(1295.0, 45.0), vec2(96.0, 30.0)) * 0.97);
        m = max(m, blob(q, vec2(1345.0, 18.0), vec2(75.0, 22.0)) * 0.90);
        m = max(m, blob(q, vec2(1185.0, 88.0), vec2(52.0, 18.0)) * 0.95);
        m = max(m, blob(q, vec2(1065.0, 102.0), vec2(60.0, 18.0)) * 0.92);
        m = max(m, blob(q, vec2(1425.0, 28.0), vec2(66.0, 22.0)) * 0.90);
        m = max(m, blob(q, vec2(700.0, 70.0), vec2(260.0, 50.0)) * 0.82);
        m = max(m, blob(q, vec2(100.0, 70.0), vec2(190.0, 45.0)) * 0.66);
        m = max(m, blob(q, vec2(330.0, 110.0), vec2(200.0, 34.0)) * 0.55);
        m = max(m, blob(q, vec2(930.0, 140.0), vec2(240.0, 55.0)) * 0.88);
        m = max(m, blob(q, vec2(420.0, 30.0), vec2(170.0, 34.0)) * 0.72);
        m = max(m, blob(q, vec2(1150.0, 170.0), vec2(150.0, 34.0)) * 0.82);
        return m;
      }

      float cloudField(vec2 p) {
        vec2 w = vec2(fbm(p * 0.7 + 3.1), fbm(p * 0.7 + 9.4)) - 0.5;
        return fbm(p + w * 1.9) * 0.72 + fbm(p * 3.3 + w * 3.0) * 0.28;
      }

      void main() {
        vec3 r = normalize(vDir);
        vec3 SUN = normalize(uSunDir);
        float hl = max(length(r.xz), 1e-4);
        float el = r.y / hl;
        float th = atan(r.x, -r.z);
        float tf = abs(th) < 1.5707963 ? th : sign(th) * (3.1415927 - abs(th));
        float s = max(dot(r, SUN), 0.0);
        float right = smoothstep(-0.32, 0.48, tf);

        vec3 zen = mix(vec3(0.34, 0.44, 0.66), vec3(0.16, 0.34, 0.62), right);
        vec3 mid = mix(vec3(0.74, 0.58, 0.48), vec3(0.36, 0.54, 0.76), right);
        vec3 hor = mix(vec3(0.94, 0.62, 0.34), vec3(0.66, 0.72, 0.80), smoothstep(-0.20, 0.52, tf));
        float e = max(el, 0.0);

        vec3 col = mix(hor, mid, smoothstep(0.012, 0.18, e));
        col = mix(col, zen, smoothstep(0.14, 0.48, e));
        col = mix(col, vec3(0.98, 0.64, 0.32), pow(max(s, 1e-4), 10.0) * 0.38);
        col += vec3(0.68, 0.40, 0.16) * pow(max(s, 1e-4), 48.0) * 0.22;

        // Bright airy sunlit coastal cumulus & cirrus clouds (clean ivory-white lit tops, soft light silver-blue bases!)
        float front = smoothstep(0.25, 0.55, -r.z);
        vec2 q = vec2(848.0 + 1000.0 * r.x / max(-r.z, 0.2), 358.0 - 1000.0 * r.y / max(-r.z, 0.2));
        float cov = mix(0.34, coverage(q), front);
        if (-r.z > 0.5 && q.y < -30.0) {
          cov = mix(cov, 0.34, smoothstep(-30.0, -250.0, q.y));
        }
        vec2 p = vec2(tf * 9.5, e * 27.0);
        float n = (cloudField(p) - 0.5) * 1.55 + 0.5;
        float dens = smoothstep(0.04, 0.38, n * 1.00 + cov * 0.82 - 0.86);
        float n2 = (cloudField(p + vec2(-0.20, -0.42)) - 0.5) * 1.55 + 0.5;
        float lit = clamp((n - n2) * 2.15 + 0.36, 0.0, 1.0);
        vec3 core = mix(vec3(0.42, 0.38, 0.50), vec3(0.32, 0.42, 0.58), right);
        core *= 0.86 + 0.24 * fbm(p * 2.4);
        vec3 litC = mix(vec3(1.04, 0.76, 0.50), vec3(0.92, 0.91, 0.94), smoothstep(-0.1, 0.55, tf));
        litC = mix(litC, vec3(1.18, 0.78, 0.42), pow(max(s, 1e-4), 7.0));
        float rim = (1.0 - smoothstep(0.0, 0.62, dens)) * (0.46 + 0.44 * pow(max(s, 1e-4), 2.5));
        vec3 cc = mix(core, litC, clamp(lit + rim * 0.54, 0.0, 1.0));
        col = mix(col, cc, dens * smoothstep(0.02, 0.12, el) * 0.82 * (1.0 - pow(max(s, 1e-4), 64.0) * 0.78));

        // Airy high-altitude wispy sunlit cirrus streaks
        float wisp = smoothstep(0.54, 0.82, fbm(vec2(tf * 7.0 + fbm(vec2(tf * 3.0, e * 20.0)), e * 60.0)));
        col = mix(col, litC, wisp * 0.32 * smoothstep(0.02, 0.1, e) * (1.0 - smoothstep(0.24, 0.42, e)));

        // Realistic clearly-visible golden-white sunset sun orb with tight warm amber corona (NO white sky washout!)
        float sunDot = dot(r, SUN);
        float corona = smoothstep(cos(0.070), cos(0.024), sunDot);
        float diskRim = smoothstep(cos(0.036), cos(0.023), sunDot);
        float diskCore = smoothstep(cos(0.027), cos(0.015), sunDot);
        col += vec3(0.52, 0.32, 0.12) * corona * 0.34;
        col += vec3(1.25, 0.88, 0.48) * diskRim * 0.68;
        col += vec3(2.25, 1.92, 1.42) * diskCore * (1.0 - dens * 0.22);

        // Soft atmospheric blue-grey coastal alpine mountains (Image 1 aerial haze — NO high-contrast black/white zebra stripes!)
        if (r.y > -0.06) {
          vec2 ridge = texture2D(uRidge, vec2(th / 6.2831853 + 0.5, 0.5)).rg * 0.25;
          float farH = ridge.g + (fbm(vec2(tf * 40.0, 3.0)) - 0.5) * 0.006;
          if (el < farH && farH > 0.008) {
            vec3 mc = mix(vec3(0.60, 0.66, 0.74), vec3(0.80, 0.80, 0.80), smoothstep(farH, 0.0, el));
            mc = mix(mc, vec3(0.98, 0.86, 0.70), pow(max(s, 1e-4), 12.0) * 0.52);
            col = mix(col, mc, smoothstep(farH, farH - 0.0018, el) * 0.68);
          }
          float H = ridge.r + (fbm(vec2(tf * 56.0, 7.0)) - 0.5) * 0.014;
          if (el < H && H > 0.012) {
            float depth = H - el;
            vec2 mp = vec2(tf * 110.0 + el * 64.0, el * 92.0 - tf * 18.0);
            float rock = fbm(mp);
            float crag = fbm(mp * 2.7 + vec2(4.2, -2.8));
            // Natural forested coastal slate-blue mountain slopes (never pitch black!)
            vec3 mc = mix(vec3(0.24, 0.31, 0.38), vec3(0.38, 0.44, 0.50), rock * 0.70 + crag * 0.30);
            float gully = fbm(vec2(tf * 175.0 - el * 190.0, el * 76.0));
            float ridgeSnow = smoothstep(0.018, 0.003, depth + (gully - 0.5) * 0.052) * smoothstep(0.038, 0.078, H);
            float chuteSnow = smoothstep(0.60, 0.78, gully) * smoothstep(0.068, 0.012, depth) * smoothstep(0.044, 0.082, H);
            float snow = clamp(max(ridgeSnow * 0.82, chuteSnow * 0.58), 0.0, 0.88);
            vec3 snowCol = mix(vec3(0.74, 0.80, 0.86), vec3(0.90, 0.91, 0.93), clamp(crag * 0.5 + (1.0 - right) * 0.3, 0.0, 1.0));
            mc = mix(mc, snowCol, snow);
            // Authentic coastal blue-silver atmospheric perspective mist wrapping distant range!
            vec3 airHaze = mix(vec3(0.78, 0.76, 0.74), vec3(0.58, 0.68, 0.78), right);
            mc = mix(mc, airHaze, 0.24 + smoothstep(0.058, 0.0, el) * 0.42);
            col = mix(col, mc, smoothstep(H, H - 0.0016, el));
          }
        }

        if (r.y < 0.0) {
          col = mix(col, vec3(0.46, 0.49, 0.54), smoothstep(0.0, -0.03, r.y));
        }

        // Pack HDR sunset range into universal UnsignedByteType cubemap via gamma-encoded Reinhard
        vec3 lin = max(col, vec3(1e-4));
        vec3 packed = pow(lin / (lin + vec3(1.0)), vec3(1.0 / 2.2));
        gl_FragColor = vec4(packed, 1.0);
      }
    `}),o=new Sg(T4?384:Y?768:1024,{type:y,generateMipmaps:!0,minFilter:v,magFilter:g});o.texture.colorSpace=``;let s,c=!1,l=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel();try{let e=new Ci,n=new q(r,a);e.add(n),new sh(10,2500,o).update(t,e),e.remove(n),c=!0}catch(e){console.warn(`Sky cubemap bake failed, falling back to direct shader:`,e),o.dispose(),o=null}finally{t.setRenderTarget(l,f,p)}c&&o?(a.dispose(),n.dispose(),s=new Cf({side:1,depthWrite:!1,fog:!1,uniforms:{uSkyCube:{value:o.texture}},vertexShader:`
        varying vec3 vDir;
        void main() {
          vDir = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        varying vec3 vDir;
        uniform samplerCube uSkyCube;
        void main() {
          vec3 s = textureCube(uSkyCube, normalize(vDir)).rgb;
          vec3 p = s * s;
          vec3 col = p / max(vec3(1.0) - p, vec3(0.06));
          gl_FragColor = vec4(col * col, 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }
      `})):(a.fragmentShader=a.fragmentShader.replace(`gl_FragColor = vec4(packed, 1.0);`,`gl_FragColor = vec4(pow(lin, vec3(2.2)), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>`),a.needsUpdate=!0,s=a);let m=new q(r,s);m.name=`SunsetSkyDome`,m.frustumCulled=!1;let h;try{let n=new Ci;n.add(m);let r=new gg(t);h=r.fromScene(n,.008,.3,2200).texture,r.dispose(),e.environment=h}catch(t){console.warn(`PMREM generation failed, continuing without PMREM envMap:`,t),h=o?o.texture:new cr,e.environment=null}e.add(m);let _=s6(`rgba(255,238,196,0.68)`,`rgba(255,190,112,0.16)`),b=new ts({map:_,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,opacity:.09,fog:!1}),x=new hs(b);x.scale.set(175,165,1),x.frustumCulled=!1,x.renderOrder=0,e.add(x);let S=s6(`rgba(255,222,170,0.38)`,`rgba(255,178,104,0.09)`),C=new ts({map:S,transparent:!0,depthWrite:!1,depthTest:!0,blending:2,opacity:.05,fog:!1}),w=new hs(C);w.scale.set(360,24,1),w.frustumCulled=!1,w.renderOrder=0,e.add(w);let T=i.clone().multiplyScalar(1520),E=new lm(0xa6c4e8,0x2e2826,.76);e.add(E);let D=new th(0xffcfa0,2.32);D.castShadow=!T4;let O=Y||E4?512:1024;D.shadow.mapSize.set(O,O),D.shadow.radius=1.6,D.shadow.camera.left=-8.5,D.shadow.camera.right=8.5,D.shadow.camera.top=8.5,D.shadow.camera.bottom=-8.5,D.shadow.camera.near=2,D.shadow.camera.far=68,D.shadow.bias=-5e-4,D.shadow.normalBias=.024,D.position.set(-22,11,-24),e.add(D,D.target);let k=new th(0x88b0de,.66);return k.position.set(14,10,14),e.add(k),{sky:m,sunGlow:x,sunStreak:w,sun:D,fill:k,hemi:E,envMap:h,skyCube:o?o.texture:null,updateSunFlare:e=>{m.position.copy(e),x.position.copy(e).add(T),w.position.copy(x.position)},dispose:()=>{o?.dispose(),c||n.dispose(),r.dispose(),s.dispose(),_.dispose(),b.dispose(),S.dispose(),C.dispose(),h.dispose(),e.remove(m,x,w,E,D,D.target,k)}}}var n8=[`M · BM 482`,`S · PR 911`,`B · X5 204`,`HH · GT 77`,`K · RS 318`,`F · SL 630`,`N · M4 109`,`D · Q8 552`,`M · TR 904`,`S · C6 381`],r8=[0x9a1c22,0xe4e7ed,1588600,0xb99636,1656620,0xc6cbd4,6232093,1909032,5857902,2898770,9720362];function i8(e){let t=0,n=[];for(let r of e){let e=r.index?r.toNonIndexed():r.clone();e.computeVertexNormals(),t+=e.attributes.position.count,n.push(e),r.dispose()}let r=new Float32Array(t*3),i=new Float32Array(t*3),a=0;for(let e of n)r.set(e.attributes.position.array,a),i.set(e.attributes.normal.array,a),a+=e.attributes.position.count*3,e.dispose();let o=new vo;return o.setAttribute(`position`,new no(r,3)),o.setAttribute(`normal`,new no(i,3)),o}function a8(e){let t=0,n=[];for(let r of e){let e=r.geo.index?r.geo.toNonIndexed():r.geo.clone();e.computeVertexNormals(),t+=e.attributes.position.count,n.push({g:e,c:new K(r.color)}),r.geo.dispose()}let r=new Float32Array(t*3),i=new Float32Array(t*3),a=new Float32Array(t*3),o=0;for(let{g:e,c:t}of n){let n=e.attributes.position.count;r.set(e.attributes.position.array,o),i.set(e.attributes.normal.array,o);for(let e=0;e<n;e++){let n=o+e*3;a[n]=t.r,a[n+1]=t.g,a[n+2]=t.b}o+=n*3,e.dispose()}let s=new vo;return s.setAttribute(`position`,new no(r,3)),s.setAttribute(`normal`,new no(i,3)),s.setAttribute(`color`,new no(a,3)),s}function o8(e,t,n,r,i={}){let a=i.bevel??.09,o=i.bevelSeg??(Y?2:3),s=new od;e.forEach(([e,t],n)=>n===0?s.moveTo(e,t):s.lineTo(e,t)),s.closePath();let c=Math.max(.05,t-a*2),l=new df(s,{depth:c,bevelThickness:a,bevelSize:a*.85,bevelSegments:o,curveSegments:6});l.translate(0,0,-c/2),l.rotateY(v4/2);let u=l.attributes.position,d=1/0,f=-1/0;for(let e=0;e<u.count;e++){let t=u.getZ(e);t<d&&(d=t),t>f&&(f=t)}let p=Math.max(.5,(f-d)*.5),m=(d+f)*.5,h=t*.5,g=i.tumblehome??0,_=i.taperBaseY??.8,v=Math.max(.2,i.taperSpanY??.6),y=i.noseTaperZ??0,b=i.crown??0;if(g>0||y>0||b>0)for(let e=0;e<u.count;e++){let t=u.getX(e),n=u.getY(e),r=u.getZ(e);if(g>0&&n>_){let e=Math.min(1,(n-_)/v);t*=1-g*e*e}if(y>0){let e=Math.abs(r-m)/p;if(e>.68){let n=(e-.68)/.32;t*=1-y*n*n}}if(b>0){let e=Math.min(1,Math.abs(t)/Math.max(.2,h));n+=b*(1-e*e)}u.setXYZ(e,t,n,r)}return l.computeVertexNormals(),r.ownedGeos.add(l),new q(l,n)}function s8(e,t,n,r){let i=new mi,a=function(e,t,n,r){let i=`${e.toFixed(2)}_${t.toFixed(2)}_${n}`,a=r.wheelCache.get(i);if(a)return a;let o=Y?16:22,s=new lu(e*.965,e*.965,t*.94,o);s.rotateZ(v4/2);let c=new hf(e*.91,e*.085,8,o);c.rotateY(v4/2),c.translate(t*.38,0,0);let l=c.clone();l.translate(-t*.76,0,0);let u=i8([s,c,l]),d=new lu(e*.67,e*.67,t+.006,o);d.rotateZ(v4/2);let f=new lu(e*.5,e*.5,.036,14);f.rotateZ(v4/2),f.translate(t*.14*n,0,0);let p=new cu(.055,e*.28,e*.19);p.translate(t*.22*n,e*.26,-e*.34);let m=[],h=new hf(e*.65,e*.052,8,o);h.rotateY(v4/2),h.translate(t*.46*n,0,0),m.push(h);let g=e*.57;for(let r=0;r<5;r++){let i=r/5*v4*2;for(let r of[-.11,.11]){let a=i+r,o=new cu(.022,g,e*.068);o.rotateZ(n*.09),o.rotateX(a),o.translate(t*.455*n,g*.44*Math.cos(a),g*.44*Math.sin(a)),m.push(o)}}let _=i8(m),v=new lu(e*.16,e*.18,.045,12);v.rotateZ(v4/2),v.translate(t*.48*n,0,0);let y=a8([{geo:u,color:1316120},{geo:d,color:1119e3},{geo:p,color:0xc4211d}]),b=a8([{geo:_,color:0xcad0da},{geo:f,color:7764868},{geo:v,color:0xe2e6ec}]),x={matte:y,metal:b};return r.ownedGeos.add(y),r.ownedGeos.add(b),r.wheelCache.set(i,x),x}(e,t,r,n);return i.add(new q(a.matte,n.wheelMatteMat)),i.add(new q(a.metal,n.wheelMetalMat)),i}function $(e,t,n,r,i,a,o,s,c,l=0,u=0,d=0){let f=new q(a.unitBox,i);return f.scale.set(t,n,r),f.position.set(o,s,c),f.rotation.set(l,u,d),e.add(f),f}function c8(e,t,n,r,i,a,o,s){let c=new q(i.unitCylZ,r);return c.scale.set(t,t,n),c.position.set(a,o,s),e.add(c),c}function l8(e,t,n,r,i,a){for(let o of[-1,1])$(e,.17,.04,.055,n.darkTrimMat,n,o*(r+.04),i-.025,a,0,o*.2,o*.14),$(e,.21,.105,.125,t,n,o*(r+.135),i+.008,a+.02,0,o*.14,0),$(e,.08,.02,.03,n.amberMat,n,o*(r+.215),i+.008,a+.005)}function u8(e,t,n,r,i,a){for(let o of a)for(let a of[-1,1])$(e,.03,.036,.17,n.chromeMat,n,a*(r+.012),i,o),$(e,.034,.026,.15,t,n,a*(r+.015),i,o)}function d8(e,t,n){let r=function(e,t){let n=new Set,r=new cu(1,1,1),i=new lu(1,1,1,12);i.rotateX(v4/2);let a=new lu(1,1,1,10),o=new lu(1,1,.24,14,1,!1,0,v4);o.rotateZ(v4/2),o.rotateX(v4/2),n.add(r),n.add(i),n.add(a),n.add(o);let s=s6(`rgba(255,32,16,0.88)`,`rgba(220,8,0,0.22)`),c=s6(`rgba(255,246,216,0.88)`,`rgba(255,220,165,0.2)`),l=n6(128,64,(e,t,n)=>{e.fillStyle=`#08090c`,e.fillRect(0,0,t,n),e.strokeStyle=`#2d323c`,e.lineWidth=2;for(let r=0;r<=n+12;r+=12){let n=(r/12&1)*8;for(let i=-16;i<=t+16;i+=16)e.beginPath(),e.moveTo(i+n,r),e.lineTo(i+n+8,r+6),e.lineTo(i+n,r+12),e.lineTo(i+n-8,r+6),e.closePath(),e.stroke()}e.strokeStyle=`#1d2027`,e.lineWidth=4,e.strokeRect(2,2,t-4,n-4)},{rx:2,ry:1,srgb:!0,anisotropy:4}),u=n6(256,96,(e,t,n)=>{e.fillStyle=`#0d1016`,e.fillRect(0,0,t,n);for(let t of[78,168]){let n=e.createRadialGradient(t,50,4,t,50,32);n.addColorStop(0,`#ffffff`),n.addColorStop(.35,`#dceeff`),n.addColorStop(.7,`#3d4c63`),n.addColorStop(1,`#10141c`),e.fillStyle=n,e.beginPath(),e.arc(t,50,30,0,Math.PI*2),e.fill()}e.save(),e.shadowColor=`#d8eaff`,e.shadowBlur=12,e.fillStyle=`#f2f7ff`,e.beginPath(),e.roundRect(12,10,t-24,12,5),e.fill(),e.restore(),e.fillStyle=`#ff991a`,e.fillRect(8,56,18,22),e.strokeStyle=`#07080b`,e.lineWidth=5,e.strokeRect(2,2,t-4,n-4)},{repeat:!1,srgb:!0,anisotropy:4}),d=n6(256,96,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#2a0406`),r.addColorStop(.5,`#190204`),r.addColorStop(1,`#260406`),e.fillStyle=r,e.fillRect(0,0,t,n),e.strokeStyle=`rgba(255,40,30,0.08)`,e.lineWidth=2;for(let r=0;r<t;r+=6)e.beginPath(),e.moveTo(r,0),e.lineTo(r,n),e.stroke();e.save(),e.shadowColor=`#ff1a08`,e.shadowBlur=16;let i=e.createLinearGradient(0,0,t,0);i.addColorStop(0,`#ff1208`),i.addColorStop(.45,`#ff3518`),i.addColorStop(1,`#cc0a05`),e.fillStyle=i,e.beginPath(),e.roundRect(10,14,t-20,22,8),e.fill(),e.beginPath(),e.roundRect(14,46,t-78,16,6),e.fill(),e.beginPath(),e.roundRect(14,24,24,38,6),e.fill(),e.fillStyle=`#ff9a76`,e.beginPath(),e.roundRect(18,21,t-36,7,3),e.fill(),e.restore();let a=e.createLinearGradient(0,46,0,68);a.addColorStop(0,`#eef3f8`),a.addColorStop(1,`#9ca5b2`),e.fillStyle=a,e.beginPath(),e.roundRect(t-58,46,44,18,4),e.fill(),e.fillStyle=`#ff8c12`,e.beginPath(),e.roundRect(18,71,t-82,10,4),e.fill(),e.strokeStyle=`#09090d`,e.lineWidth=6,e.strokeRect(3,3,t-6,n-6)},{repeat:!1,srgb:!0,anisotropy:4}),f=n6(256,256,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#eef0f3`),r.addColorStop(.76,`#dadde2`),r.addColorStop(1,`#afb3ba`),e.fillStyle=r,e.fillRect(0,0,t,n);for(let r=0;r<t;r+=64){e.fillStyle=`rgba(0,0,0,0.12)`,e.fillRect(r,0,2,n),e.fillStyle=`rgba(255,255,255,0.28)`,e.fillRect(r+2,0,2,n),e.fillStyle=`rgba(40,44,52,0.28)`;for(let t=12;t<n;t+=22)e.fillRect(r+6,t,2,2),e.fillRect(r+58,t,2,2)}e.fillStyle=`rgba(24, 58, 112, 0.72)`,e.fillRect(0,Math.round(n*.44),t,12),e.fillStyle=`rgba(205, 58, 42, 0.85)`,e.fillRect(0,Math.round(n*.44)+14,t,5)},{rx:2,ry:1,srgb:!0,anisotropy:4}),p=Q(new Tf({color:0x050910,roughness:.035,metalness:.38,envMap:t,envMapIntensity:1.85}),`t_glass`),m=Q(new Tf({color:855828,roughness:.22,metalness:.35,envMap:t,envMapIntensity:.9}),`t_pillar`),h=Q(new Tf({color:1316120,roughness:.88,metalness:.02}),`t_rubber`),g=Q(new Tf({color:0xcad0da,roughness:.22,metalness:.9,envMap:t,envMapIntensity:1.25}),`t_rim`),_=Q(new Tf({vertexColors:!0,roughness:.78,metalness:.08}),`t_wmatte`),v=Q(new Tf({vertexColors:!0,roughness:.22,metalness:.9,envMap:t,envMapIntensity:1.28}),`t_wmetal`),y=Q(new Tf({color:0xe2e6ec,roughness:.12,metalness:.96,envMap:t,envMapIntensity:1.42}),`t_chrome`),b=Q(new Tf({color:1316380,roughness:.56,metalness:.25}),`t_trim`),x=Q(new Tf({map:l,roughness:.42,metalness:.65}),`t_grille`),S=Q(new Tf({map:u,emissive:0xfff0d0,emissiveMap:u,emissiveIntensity:.55,roughness:.12,metalness:.25}),`t_head`),C=Q(new Tf({color:0xeef3f8,emissive:0xdceeff,emissiveIntensity:.65,roughness:.15}),`t_drl`),w=Q(new Tf({color:0xee9214,emissive:0xff7700,emissiveIntensity:.55,roughness:.22}),`t_amber`),T=Q(new Tf({map:f,roughness:.46,metalness:.26,envMap:t,envMapIntensity:.72}),`t_cargo`),E=Q(new Tf({color:0xb0b6be,roughness:.4,metalness:.48,envMap:t,envMapIntensity:.75}),`t_rib`),D=Q(new ts({map:s,transparent:!0,depthWrite:!1,blending:2,opacity:.22}),`t_rglow`),O=Q(new ts({map:c,transparent:!0,depthWrite:!1,blending:2,opacity:.1}),`t_wglow`),k=n8.map(e=>function(e){return n6(256,64,t=>{t.fillStyle=`#eaedf0`,t.fillRect(0,0,256,64),t.fillStyle=`#184499`,t.fillRect(0,0,34,64),t.strokeStyle=`#22262c`,t.lineWidth=4,t.strokeRect(2,2,252,60),t.fillStyle=`#12151a`,t.font=`bold 34px "Arial Narrow", Arial, sans-serif`,t.textAlign=`center`,t.textBaseline=`middle`,t.fillText(e,144,34)},{repeat:!1,srgb:!0})}(e)),A=k.map(e=>Q(new Tf({map:e,roughness:.36,metalness:.28}),`t_plate`)),j=new pf(3,6.2);return j.rotateX(-v4/2),n.add(j),{unitBox:r,unitCylZ:i,unitCylY:a,archGeo:o,glassMat:p,pillarMat:m,rubberMat:h,rimMat:g,wheelMatteMat:_,wheelMetalMat:v,chromeMat:y,darkTrimMat:b,grilleTex:l,grilleMat:x,headTex:u,headLightMat:S,tailTex:d,drlMat:C,amberMat:w,cargoTex:f,cargoBoxMat:T,cargoRibMat:E,redGlowTex:s,redGlowMat:D,whiteGlowTex:c,whiteGlowMat:O,plateTextures:k,plateMats:A,shadowGeo:j,shadowMat:Q(new Ss({map:e,transparent:!0,depthWrite:!1,opacity:.92}),`t_shadow`),ownedGeos:n,wheelCache:new Map}}(t,n),i=[],a=[[`sedan`,r8[0],x4[2],-42,19,1],[`suv`,r8[1],x4[3],-92,16.5,1],[`truck`,r8[2],x4[3],-325,15,1],[`coupe`,r8[3],x4[1],-142,27,1],[`suv`,r8[4],x4[2],-348,18.5,1],[`coupe`,r8[5],x4[0],-64,31,1],[`sedan`,r8[6],x4[1],-460,26,1],[`truck`,r8[8],x4[0],-388,22,1],[`sedan`,r8[9],x4[1],-255,25,1],[`suv`,r8[10],x4[2],-525,19,1],[`sedan`,r8[1],x4[0],-125,29,1],[`coupe`,r8[4],x4[3],-190,18,1],[`suv`,r8[6],x4[1],-345,27,1],[`sedan`,r8[3],x4[2],-215,22,1],[`coupe`,r8[9],x4[0],-520,32,1],[`sedan`,r8[5],x4[3],-575,17,1]].map(([t,a,o,s,c,l],u)=>{let d=function(e,t,n,r,i,a){let o=new mi,s=[],c=[],l=Q(new Tf({color:t,roughness:.12,metalness:.82,envMap:i,envMapIntensity:1.68}),`tpaint`);a.push(l);let u=Q(new Tf({map:r.tailTex,emissive:0xff1808,emissiveMap:r.tailTex,emissiveIntensity:1.85,roughness:.09,metalness:.22}),`ttail`),d=Q(new Tf({color:0x680604,emissive:0xff1408,emissiveIntensity:1.55,roughness:.09}),`ttailbar`);a.push(u,d),c.push(u,d);let f=r.plateMats[n%r.plateMats.length],p=1.94,m=4.78,h=0,g=.35,_=[-1.42,1.42],v=.26;if(e===`truck`){p=2.48,m=9,h=.65,g=.5,v=.32,_=[-2.95,2.35,3.65],$(o,1.42,.26,8.2,r.darkTrimMat,r,0,.62,.3),o.add(o8([[-5.05,1.02],[-5.05,3.48],[1.35,3.48],[1.35,1.02]],p,r.cargoBoxMat,r,{bevel:.06,bevelSeg:2}));for(let e of[-1,1]){for(let t=-4.6;t<=.9;t+=.92)$(o,.035,2.36,.055,r.cargoRibMat,r,e*(p/2+.01),2.25,-t);$(o,.08,.1,6.42,r.chromeMat,r,e*(p/2+.01),3.47,1.85),$(o,.08,.12,6.42,r.chromeMat,r,e*(p/2+.01),1.04,1.85);for(let t=-1.1;t<=4.7;t+=.64)$(o,.024,.055,.3,Math.round(t*2)%2==0?d:r.drlMat,r,e*(p/2+.025),1.06,t);c8(o,.28,1.25,r.chromeMat,r,e*.95,.72,-.4);let t=new q(r.unitCylY,r.chromeMat);t.scale.set(.065,2.65,.065),t.position.set(e*1.24,2,-1.55),o.add(t),$(o,.44,.56,.04,r.rubberMat,r,e*1.05,.52,4.4)}$(o,p-.18,2.28,.04,r.cargoRibMat,r,0,2.24,5.04);for(let e of[-.55,.55])$(o,.045,2.2,.05,r.chromeMat,r,e,2.24,5.07),$(o,.14,.06,.06,r.darkTrimMat,r,e,1.32,5.1);$(o,2.28,.18,.14,r.darkTrimMat,r,0,.62,5.06),$(o,2.28,.06,.03,r.chromeMat,r,0,.62,5.14),o.add(o8([[1.62,.62],[1.62,2.86],[2.85,2.86],[3.22,2.02],[3.78,1.72],[3.78,.62]],2.36,l,r,{bevel:.09,tumblehome:.08,taperBaseY:1.85,taperSpanY:1.05,noseTaperZ:.06})),o.add(o8([[1.62,2.85],[1.62,3.45],[2.65,2.86]],2.1,l,r,{bevel:.06,bevelSeg:2,tumblehome:.12,taperBaseY:2.8,taperSpanY:.7})),$(o,2.04,.88,.06,r.glassMat,r,0,2.38,-3.12,-.38);for(let e of[-1,1])$(o,.05,.72,1.04,r.glassMat,r,e*1.15,2.35,-2.36),$(o,.24,.05,.05,r.darkTrimMat,r,e*1.29,2.52,-2.92),$(o,.24,.05,.05,r.darkTrimMat,r,e*1.29,2.06,-2.92),$(o,.14,.56,.09,r.darkTrimMat,r,e*1.4,2.29,-2.92);$(o,1.42,.62,.08,r.grilleMat,r,0,1.22,-3.77),$(o,1.48,.05,.09,r.chromeMat,r,0,1.53,-3.78),$(o,1.48,.05,.09,r.chromeMat,r,0,.91,-3.78),$(o,2.36,.34,.22,r.darkTrimMat,r,0,.68,-3.78);for(let e of[-.95,-.32,.32,.95])$(o,.14,.065,.07,r.amberMat,r,e,3.49,5.04),$(o,.14,.065,.07,r.amberMat,r,e,3.42,-1.68);for(let e of[-1,1])$(o,.08,.56,2.2,r.darkTrimMat,r,e*1.15,.68,-.35),$(o,.09,.06,2.22,r.chromeMat,r,e*1.15,.94,-.35),c8(o,.045,.45,r.chromeMat,r,e*.48,2.94,-2.55);$(o,2.08,.14,.24,r.darkTrimMat,r,0,2.86,-2.92,.22);for(let e of[-1,1]){$(o,.5,.22,.07,r.headLightMat,r,e*.82,1.05,-3.8),$(o,.58,.18,.07,u,r,e*.82,.92,5.09);let t=new hs(r.redGlowMat);t.position.set(e*.82,.92,5.22),t.scale.set(.95,.55,1),o.add(t)}$(o,.52,.14,.04,f,r,0,.65,5.14)}else if(e===`suv`){p=2.04,m=4.88,g=.41,v=.29,_=[-1.48,1.48],o.add(o8([[-2.38,.36],[-2.35,.62],[2.32,.58],[2.38,.36]],p+.03,r.darkTrimMat,r,{bevel:.05,bevelSeg:2,noseTaperZ:.08})),o.add(o8([[-2.36,.56],[-2.34,1.18],[-1.7,1.22],[.95,1.15],[2.24,.95],[2.36,.58]],p,l,r,{bevel:.1,tumblehome:.07,taperBaseY:.72,taperSpanY:.55,noseTaperZ:.09})),o.add(o8([[-2.22,1.15],[-1.96,1.76],[.44,1.76],[1.14,1.12]],p-.16,r.glassMat,r,{bevel:.07,tumblehome:.18,taperBaseY:1.12,taperSpanY:.66,noseTaperZ:.06})),o.add(o8([[-2.04,1.71],[-1.94,1.82],[.36,1.82],[.48,1.71]],p-.38,l,r,{bevel:.05,bevelSeg:2,crown:.035})),$(o,1.12,.03,1.45,r.glassMat,r,0,1.845,.65);for(let e of[-1,1]){let t=e*(p/2-.2);$(o,.05,.68,.11,r.pillarMat,r,t,1.46,-.82,.68,0,-e*.2),$(o,.05,.62,.12,r.pillarMat,r,t,1.46,.18,0,0,-e*.2),$(o,.05,.62,.15,r.pillarMat,r,t,1.46,1.15,0,0,-e*.2),$(o,.055,.65,.13,r.pillarMat,r,t,1.46,2,-.36,0,-e*.2),$(o,.025,.025,2.95,r.chromeMat,r,e*(p/2-.11),1.19,.56),$(o,.05,.05,2.22,r.rimMat,r,e*.62,1.87,.85),$(o,.048,.075,.09,r.darkTrimMat,r,e*.62,1.84,-.18),$(o,.048,.075,.09,r.darkTrimMat,r,e*.62,1.84,1.88)}$(o,1.56,.085,.32,l,r,0,1.79,2.04,-.12),$(o,.68,.032,.045,d,r,0,1.78,2.2),$(o,.04,.09,.18,l,r,0,1.87,1.65,-.35),l8(o,l,r,p/2-.04,1.17,-.78),u8(o,l,r,p/2-.03,1.04,[-.15,.88]),$(o,1.12,.38,.1,r.grilleMat,r,0,.86,-2.35),$(o,1.18,.055,.1,r.chromeMat,r,0,1.05,-2.35),$(o,1.18,.055,.1,r.chromeMat,r,0,.67,-2.35),$(o,1.24,.095,.1,r.rimMat,r,0,.42,-2.36),$(o,1.48,.14,.1,r.darkTrimMat,r,0,.45,2.36),$(o,1.4,.06,.1,r.rimMat,r,0,.41,2.38);for(let e of[-.3,-.1,.1,.3])$(o,.025,.12,.08,r.darkTrimMat,r,e,.44,2.41);for(let e of[-1,1])$(o,.035,.045,3.85,r.darkTrimMat,r,e*(p/2+.006),.64,0),$(o,.025,.028,3.65,r.chromeMat,r,e*(p/2+.012),.52,0),$(o,.28,.035,.04,d,r,e*.78,.56,2.38),c8(o,.06,.18,r.chromeMat,r,e*.62,.43,2.42),c8(o,.044,.19,r.darkTrimMat,r,e*.62,.43,2.43),$(o,.5,.19,.08,r.headLightMat,r,e*.72,.93,-2.34),$(o,.66,.22,.10,u,r,e*.65,1.03,2.44);for(let e of[-1,1]){let gs=new hs(r.redGlowMat);gs.position.set(e*.65,1.03,2.54);gs.scale.set(.75,.38,1);o.add(gs)}$(o,1.88,.055,.04,r.darkTrimMat,r,0,1.05,2.45),$(o,1.52,.042,.06,d,r,0,1.05,2.48),$(o,.66,.18,.05,r.darkTrimMat,r,0,.82,2.45),$(o,.52,.13,.04,f,r,0,.82,2.48)}else{let t=e===`coupe`;p=t?2.02:1.94,m=t?4.65:4.78,g=t?.36:.35,v=t?.29:.26,_=[-1.42,1.42];let n=t?1.32:1.43,i=t?.94:.98;o.add(o8([[-2.32,.25],[-2.28,.44],[2.26,.41],[2.32,.24]],p+.03,r.darkTrimMat,r,{bevel:.04,bevelSeg:2,noseTaperZ:.09})),o.add(o8([[-2.32,.38],[-2.29,i-.04],[-1.58,i+.04],[1.08,i-.05],[2.18,.72],[2.32,.42]],p,l,r,{bevel:.1,tumblehome:.08,taperBaseY:.62,taperSpanY:.42,noseTaperZ:.11})),o.add(o8(t?[[-1.78,i-.01],[-.88,n],[.24,n],[1.12,i-.04]]:[[-1.52,i],[-.86,n],[.36,n],[1.16,i-.05]],p-.18,r.glassMat,r,{bevel:.07,tumblehome:.21,taperBaseY:i-.05,taperSpanY:n-i+.08,noseTaperZ:.08})),o.add(o8(t?[[-.94,n-.05],[-.76,n+.04],[.18,n+.04],[.32,n-.05]]:[[-.92,n-.04],[-.78,n+.05],[.3,n+.05],[.44,n-.04]],p-.42,l,r,{bevel:.05,bevelSeg:2,crown:.035})),$(o,.04,.1,.18,l,r,0,n+.08,t?.55:.65,-.35);for(let e of[-1,1]){let n=e*(p/2-.2);$(o,.048,.56,.1,r.pillarMat,r,n,i+.23,-.78,.85,0,-e*.24),$(o,.048,.48,.1,r.pillarMat,r,n,i+.23,.26,0,0,-e*.24),$(o,.048,.54,.13,r.pillarMat,r,n,i+.22,t?1.24:1.18,t?-.96:-.76,0,-e*.24),$(o,.024,.022,2.38,r.chromeMat,r,e*(p/2-.1),i+.015,.22)}l8(o,l,r,p/2-.04,i+.04,-.74),u8(o,l,r,p/2-.03,i-.14,t?[.1]:[-.22,.72]),$(o,p-.44,.055,t?.19:.12,t?r.darkTrimMat:l,r,0,i+.05,2.16,-.24),$(o,1.04,.28,.1,r.grilleMat,r,0,.6,-2.28),$(o,1.08,.038,.1,r.chromeMat,r,0,.74,-2.28),$(o,1.56,.13,.1,r.grilleMat,r,0,.36,-2.29),$(o,1.38,.17,.12,r.darkTrimMat,r,0,.36,2.28);for(let e of[-.32,-.11,.11,.32])$(o,.024,.14,.08,r.darkTrimMat,r,e,.35,2.34);let a=t?[-.62,-.49,.49,.62]:[-.58,.58];for(let e of a)c8(o,.048,.18,r.chromeMat,r,e,.35,2.35),c8(o,.035,.19,r.darkTrimMat,r,e,.35,2.36);for(let e of[-1,1])$(o,.035,.042,2.68,r.darkTrimMat,r,e*(p/2+.015),.34,.02),$(o,.02,.018,2.15,r.chromeMat,r,e*(p/2-.24),n-.045,.14),$(o,.24,.032,.04,d,r,e*.72,.49,2.31),$(o,.48,.15,.08,r.headLightMat,r,e*.66,.68,-2.29),$(o,.68,.19,.10,u,r,e*.59,i-.13,2.40);for(let e of[-1,1]){let gs=new hs(r.redGlowMat);gs.position.set(e*.59,i-.13,2.50);gs.scale.set(.72,.34,1);o.add(gs)}$(o,p-.24,.045,.04,r.darkTrimMat,r,0,i-.11,2.42),$(o,1.38,.038,.06,d,r,0,i-.11,2.44),$(o,.64,.17,.05,r.darkTrimMat,r,0,.68,2.41),$(o,.5,.125,.04,f,r,0,.68,2.44)}{let e=p/2-.08,t=_,n=g,i=g;for(let a of t)for(let t of[-1,1]){let s=new q(r.archGeo,r.darkTrimMat);s.scale.set(1,i*1.16,i*1.16),s.position.set(t*e,n,a),o.add(s)}}for(let e of _)for(let t of[-1,1]){let n=s8(g,v,r,t);n.position.set(t*(p/2-.045),g,e),o.add(n),s.push(n)}let y=new q(r.shadowGeo,r.shadowMat);return y.position.set(0,.024,e===`truck`?.65:0),y.scale.set(p/2.08,1,e===`truck`?1.65:.94),o.add(y),function(e,t,n){e.updateMatrixWorld(!0);let r=new Map;for(let n of e.children){if(t.has(n))continue;let e=n;if(!e.isMesh||Array.isArray(e.material))continue;let i=e.material,a=r.get(i);a||(a=[],r.set(i,a)),a.push(e)}for(let[t,i]of r){if(i.length<2)continue;let r=[];try{let a=i.every(e=>!!e.geometry.attributes.uv),o=0,s=!1;for(let e of i){if(!e.geometry.attributes.position){s=!0;break}let t=e.geometry.index?e.geometry.toNonIndexed():e.geometry.clone();if(e.updateMatrix(),t.applyMatrix4(e.matrix),t.attributes.normal||t.computeVertexNormals(),!t.attributes.position||!t.attributes.normal||t.attributes.position.count!==t.attributes.normal.count||a&&(!t.attributes.uv||t.attributes.uv.count!==t.attributes.position.count)){t.dispose(),s=!0;break}o+=t.attributes.position.count,r.push(t)}if(s||o===0){for(let e of r)e.dispose();continue}let c=new Float32Array(o*3),l=new Float32Array(o*3),u=a?new Float32Array(o*2):null,d=0,f=0;for(let e of r)c.set(e.attributes.position.array,d),l.set(e.attributes.normal.array,d),d+=e.attributes.position.count*3,u&&e.attributes.uv&&(u.set(e.attributes.uv.array,f),f+=e.attributes.uv.count*2),e.dispose();let p=new vo;p.setAttribute(`position`,new no(c,3)),p.setAttribute(`normal`,new no(l,3)),u&&p.setAttribute(`uv`,new no(u,2)),n.add(p);for(let t of i)e.remove(t);e.add(new q(p,t))}catch{for(let e of r)e.dispose()}}}(o,new Set([...s,y]),r.ownedGeos),{group:o,wheels:s,brakeLights:c,len:m,width:p,off:h,wheelRadius:g}}(t,a,u,r,n,i);return d.group.position.set(o,0,s),l<0&&(d.group.rotation.y=v4),e.add(d.group),{group:d.group,wheels:d.wheels,brakeLights:d.brakeLights,type:t,speed:c,baseSpeed:c,dir:l,len:d.len,width:d.width,off:d.off*l,lane:x4.indexOf(o),cooldown:0,wheelRadius:d.wheelRadius}});return{cars:a,update:(e,t,n,r,i,o,s,c,l,u,d=!1)=>{let f=0;for(let p of a){let m=p.group.position,h=m.x-t,g=p.baseSpeed;p.cooldown>0&&(p.cooldown-=e);let _=!1;if(p.dir>0&&m.z>0&&m.z<16&&Math.abs(h)<2.2){let e=Math.min(g,Math.max(r,0));e<g-2&&(_=!0),g=e}let lead=null,gap=1e9;for(let q of a){if(q===p||q.lane!==p.lane)continue;let d=m.z-q.group.position.z;if(d>0){let c=d-(p.len+q.len)*.5;c<gap&&(gap=c,lead=q)}}let safe=5+p.speed*1.3;lead&&gap<safe&&(g=Math.min(g,lead.speed*Math.max(0,Math.min(1,gap/safe*1.15))),_=!0);p.lc=Math.max(0,(p.lc||0)-e);if(lead&&gap<safe*1.6&&lead.speed<p.baseSpeed-2&&p.lc===0&&p.type!==`truck`){for(let k of [p.lane-1,p.lane+1]){if(k<0||k>=x4.length)continue;let busy=Math.abs(x4[k]-t)<3&&m.z>-35&&m.z<45;for(let q of a){if(q===p||q.lane!==k)continue;let d=q.group.position.z-m.z;d>-30&&d<22&&(busy=!0)}if(!busy){p.lane=k,p.lc=5;break}}}m.z>0&&m.z<18&&Math.abs(h)<2.6&&(p.speed=Math.min(p.speed,Math.max(r,0)));m.x+=Math.max(-2.2*e,Math.min(2.2*e,x4[p.lane]-m.x));p.speed+=Math.max(-10*e,Math.min(2.5*e,g-p.speed));lead&&gap<3&&(p.speed=Math.min(p.speed,lead.speed));g=p.speed;let v=Math.abs(n-g*p.dir);if(m.z+=(n-g*p.dir)*e,m.z>48){let e=m.z-650;for(let t of a)t!==p&&t.lane===p.lane&&Math.abs(e-t.group.position.z)<24&&(e=t.group.position.z-32);m.z=e,p.baseSpeed=p.type===`truck`?X(14,21):p.lane<=1?X(24,33):X(16,23)}else m.z<-605&&(m.z+=650);let y=Y||E4?-300:-395,b=m.z<26&&m.z>y;if(p.group.visible=b&&!(m.z>3&&m.z<15&&Math.abs(m.x-t)<3),b){let t=g*p.dir*e/p.wheelRadius;for(let e of p.wheels)e.rotation.x-=t;let n=_?2.6:.85,r=Math.min(1,e*8);for(let e of p.brakeLights)e.emissiveIntensity+=(n-e.emissiveIntensity)*r}let x=m.z+p.off,S=(p.len+5.0)/2,C=(p.width+1.9)/2;if(i&&!d&&Math.abs(h)<C&&Math.abs(x)<S){let e=Math.abs(h)>C*.6,n=!e&&p.dir<0,r=h===0?Math.random()<.5?-1:1:-Math.sign(h),i=t-r*.95;v>6&&o(v,i,e?0:(x<0?-1:1)*Math.min(1.4,v*.05),r,n),e?c(m.x-Math.sign(h||1)*C-t,v>30?.86:.96):p.dir<0?(l(v,!0),m.z=62):x<0?(u(p.speed*(v>35?.65:.82)),m.z=-S-p.off-.5):m.z=S-p.off+.5}else i&&n>=16.7&&v>10&&Math.abs(h)<C+.9&&Math.abs(x)<S+.6&&p.cooldown<=0&&(p.cooldown=2.5,s());b&&(f=Math.max(f,v/60*Math.max(0,1-Math.hypot(h,x)/18)))}return f},dispose:()=>{for(let t of a)e.remove(t.group);for(let e of r.ownedGeos)e.dispose();for(let e of i)e.dispose();r.glassMat.dispose(),r.pillarMat.dispose(),r.rubberMat.dispose(),r.rimMat.dispose(),r.wheelMatteMat.dispose(),r.wheelMetalMat.dispose(),r.chromeMat.dispose(),r.darkTrimMat.dispose(),r.grilleTex.dispose(),r.grilleMat.dispose(),r.headTex.dispose(),r.headLightMat.dispose(),r.tailTex.dispose(),r.drlMat.dispose(),r.amberMat.dispose(),r.cargoTex.dispose(),r.cargoBoxMat.dispose(),r.cargoRibMat.dispose(),r.redGlowTex.dispose(),r.redGlowMat.dispose(),r.whiteGlowTex.dispose(),r.whiteGlowMat.dispose(),r.plateTextures.forEach(e=>e.dispose()),r.plateMats.forEach(e=>e.dispose()),r.shadowMat.dispose()}}}function f8(){
  let e = new mi();
  e.name = 'bmw_taillight_bloom_fx';
  let t = (function(){
    let cv = document.createElement('canvas');
    cv.width = 160; cv.height = 64;
    let ctx = cv.getContext('2d');
    ctx.clearRect(0, 0, 160, 64);
    ctx.save(); ctx.translate(80, 32); ctx.scale(1, 0.34);
    let g1 = ctx.createRadialGradient(0, 0, 2, 0, 0, 76);
    g1.addColorStop(0, 'rgba(255,14,18,0.78)');
    g1.addColorStop(0.28, 'rgba(220,0,8,0.48)');
    g1.addColorStop(0.62, 'rgba(165,0,5,0.14)');
    g1.addColorStop(1, 'rgba(110,0,0,0.0)');
    ctx.fillStyle = g1; ctx.beginPath(); ctx.arc(0, 0, 76, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    ctx.save(); ctx.translate(80, 32); ctx.scale(1, 0.14);
    let g2 = ctx.createRadialGradient(0, 0, 1, 0, 0, 52);
    g2.addColorStop(0, 'rgba(255,48,48,0.72)');
    g2.addColorStop(0.45, 'rgba(225,0,10,0.42)');
    g2.addColorStop(1, 'rgba(180,0,0,0.0)');
    ctx.fillStyle = g2; ctx.beginPath(); ctx.arc(0, 0, 52, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
    let tex = new iu(cv);
    tex.colorSpace = yt; tex.needsUpdate = true;
    return tex;
  })();
  let n = (function(){
    let cv = document.createElement('canvas');
    cv.width = 64; cv.height = 64;
    let tex = new iu(cv);
    tex.colorSpace = yt; tex.needsUpdate = true;
    return tex;
  })();
  let r = [], i = [], a = [], o = [];
  for (let side of [-1, 1]) {
    let sMat = new ts({ map: t, color: 0xe60008, transparent: true, opacity: 0.18, blending: 2, depthWrite: false, toneMapped: false });
    let sSp = new hs(sMat);
    sSp.position.set(side * 0.44, 0.90, -2.46); sSp.scale.set(0.38, 0.09, 1);
    e.add(sSp); r.push(sMat); i.push(sSp);
    let oMat = new ts({ map: t, color: 0xe60008, transparent: true, opacity: 0.22, blending: 2, depthWrite: false, toneMapped: false });
    let oSp = new hs(oMat);
    oSp.position.set(side * 0.74, 0.91, -2.36); oSp.scale.set(0.28, 0.14, 1);
    oSp.material.rotation = side * 0.24;
    e.add(oSp); a.push(oMat); o.push(oSp);
  }
  let s = new ts({ map: n, color: 0xe60008, transparent: true, opacity: 0, blending: 2, depthWrite: false, toneMapped: false });
  let c = new hs(s);
  c.visible = false;
  e.add(c);
  let l = !T4 && !Y && !E4 ? new Tm(0xd80008, 0.04, 2.6, 2) : null;
  l && (l.position.set(0, 0.28, -3.35), e.add(l));
  let u = 0, d = new K(0xff0a0a), f = new K(0xff1412);
  return {
    carGroup: e,
    alignToCar: (li, lo, ri, ro, mid, hideCenter) => {
      i[0].position.set(li.x, li.y - 0.018, li.z - 0.045);
      o[0].position.set(lo.x - 0.015, lo.y - 0.01, lo.z - 0.055);
      i[1].position.set(ri.x, ri.y - 0.018, ri.z - 0.045);
      o[1].position.set(ro.x + 0.015, ro.y - 0.01, ro.z - 0.055);
      c.position.set(mid.x, mid.y, mid.z - 0.05);
      c.visible = !hideCenter;
      l && (l.position.set(0, 0.18, mid.z - 1.35), l.distance = 2.6);
    },
    update: (dt, braking, lampMat) => {
      let target = +!!braking, rate = target > u ? 28 : 11;
      u += (target - u) * (1 - Math.exp(-rate * Math.max(0.001, dt)));
      u = Z(u, 0, 1);
      if (lampMat) {
        lampMat.emissive.copy(d).lerp(f, u);
        lampMat.emissiveIntensity = 3.5 + u * 2.1;
      }
      let opI = 0.06 + u * 0.34, sxI = 0.24 + u * 0.14, syI = 0.05 + u * 0.045;
      let opO = 0.08 + u * 0.40, sxO = 0.22 + u * 0.12, syO = 0.075 + u * 0.055;
      for (let k = 0; k < 2; k++) {
        r[k].opacity = opI; i[k].scale.set(sxI, syI, 1);
        a[k].opacity = opO; o[k].scale.set(sxO, syO, 1);
      }
      l && (l.intensity = 0.02 + u * 0.32);
    },
    dispose: () => {
      t.dispose(); n.dispose(); s.dispose();
      for (let m of r) m.dispose();
      for (let m of a) m.dispose();
    }
  };
}function p8(){let e=new mi;e.name=`bmw_rear_tyre_water_spray`;let t=function(){let e=document.createElement(`canvas`);e.width=128,e.height=128;let t=e.getContext(`2d`);t.clearRect(0,0,128,128);for(let e=0;e<22;e++){let e=64+X(-24,24),n=64+X(-22,22),r=X(16,36),i=t.createRadialGradient(e,n,0,e,n,r);i.addColorStop(0,`rgba(232,238,246,0.14)`),i.addColorStop(.48,`rgba(208,218,230,0.06)`),i.addColorStop(1,`rgba(195,205,218,0.0)`),t.fillStyle=i,t.fillRect(0,0,128,128)}for(let e=0;e<65;e++){let e=X(0,Math.PI*2),n=Math.random()**.7*44,r=64+Math.cos(e)*n,i=64+Math.sin(e)*n,a=X(.7,1.8);t.fillStyle=`rgba(240,245,252,${X(.08,.24).toFixed(3)})`,t.beginPath(),t.arc(r,i,a,0,Math.PI*2),t.fill()}let n=new iu(e);return n.colorSpace=yt,n.needsUpdate=!0,n}(),n=Y?26:48,r=[];for(let i=0;i<n;i++){let n=new hs(Q(new ts({map:t,color:i%2==0?0xe6dfd6:0xd0d9e4,transparent:!0,opacity:0,depthWrite:!1}),`tyre_spray`));n.visible=!1,n.frustumCulled=!1,e.add(n),r.push({sprite:n,age:1,life:.5,vx:0,vy:0,vzScale:.35,baseSize:.4,growSize:1.2,peakOpacity:.2,rotSpeed:0})}let i=0,a=0,o=(e,t,n,a)=>{let o=r[i++%r.length];o.age=0,o.life=X(.32,.56)+n*.16,o.vx=t*X(.22,.72)*(.55+n*.65)+X(-.18,.18),o.vy=X(.38,1.05)*(.5+n*.75),o.vzScale=X(.28,.48),o.baseSize=X(.34,.52)+n*.16,o.growSize=X(1.05,1.85)+n*.65,o.peakOpacity=Z((.11+n*.17+a*.08)*X(.82,1.15),.08,.32),o.rotSpeed=X(-1.4,1.4),o.sprite.visible=!0,o.sprite.material.rotation=X(0,Math.PI*2),o.sprite.material.color.setHex(t<0?0xeae2d6:0xd2dce6),o.sprite.position.set(e.x+t*X(.02,.12)+X(-.08,.08),X(.09,.22),e.z+X(.14,.42)),o.sprite.scale.setScalar(o.baseSize),o.sprite.material.opacity=0};return{worldGroup:e,update:(e,t,n,i,s)=>{let c=Z((Math.abs(t)-2.4)/56,0,1);if(c>.01&&i&&s){let t=(Y?16:30)*(.28+c*.95);a+=e*t;let r=Math.min(3,Math.floor(a));a-=r;let l=Z(n,0,1);for(let e=0;e<r;e++)o(i,-1,c,l),o(s,1,c,l)}for(let n=0;n<r.length;n++){let i=r[n];if(!i.sprite.visible)continue;if(i.age+=e,i.age>=i.life){i.sprite.visible=!1;continue}let a=i.age/i.life,o=i.sprite.position;o.x+=i.vx*e,o.y+=i.vy*(1-a*.72)*e,o.z+=t*i.vzScale*e,i.sprite.material.rotation+=i.rotSpeed*e,i.sprite.scale.setScalar(i.baseSize+i.growSize*a**.78);let s=Math.min(1,a*5.5),c=(1-a)*(1-a);i.sprite.material.opacity=i.peakOpacity*s*c}},dispose:()=>{t.dispose();for(let e of r)e.sprite.material.dispose()}}}
const _dracoTaskCache = new WeakMap();
class Z8 extends tm {
  constructor(manager) {
    super(manager);
    this.decoderPath = '';
    this.decoderConfig = {};
    this.decoderBinary = null;
    this.decoderPending = null;
    this.workerLimit = 4;
    this.workerPool = [];
    this.workerNextTaskID = 1;
    this.workerSourceURL = '';
    this.defaultAttributeIDs = { position: 'POSITION', normal: 'NORMAL', color: 'COLOR', uv: 'TEX_COORD' };
    this.defaultAttributeTypes = { position: 'Float32Array', normal: 'Float32Array', color: 'Float32Array', uv: 'Float32Array' };
  }
  setDecoderPath(path) { this.decoderPath = path; return this; }
  setDecoderConfig(config) { this.decoderConfig = config; return this; }
  setWorkerLimit(limit) { this.workerLimit = limit; return this; }
  decodeDracoFile(buffer, callback, attributeIDs, attributeTypes, vertexColorSpace = bt, onError = () => {}) {
    const taskConfig = {
      attributeIDs: attributeIDs || this.defaultAttributeIDs,
      attributeTypes: attributeTypes || this.defaultAttributeTypes,
      useUniqueIDs: !!attributeIDs,
      vertexColorSpace
    };
    return this.decodeGeometry(buffer, taskConfig).then(callback).catch(onError);
  }
  decodeGeometry(buffer, taskConfig) {
    const taskKey = JSON.stringify(taskConfig);
    if (_dracoTaskCache.has(buffer)) {
      const cached = _dracoTaskCache.get(buffer);
      if (cached.key === taskKey) return cached.promise;
      if (buffer.byteLength === 0) throw new Error('THREE.DRACOLoader: Buffer already transferred.');
    }
    let worker;
    const taskID = this.workerNextTaskID++;
    const taskCost = buffer.byteLength;
    const geometryPending = this._getWorker(taskID, taskCost).then((_worker) => {
      worker = _worker;
      return new Promise((resolve, reject) => {
        worker._callbacks[taskID] = { resolve, reject };
        worker.postMessage({ type: 'decode', id: taskID, taskConfig, buffer }, [buffer]);
      });
    }).then((message) => this._createGeometry(message.geometry));
    geometryPending.catch(() => true).then(() => { if (worker && taskID) this._releaseTask(worker, taskID); });
    _dracoTaskCache.set(buffer, { key: taskKey, promise: geometryPending });
    return geometryPending;
  }
  _createGeometry(geometryData) {
    const geometry = new vo();
    if (geometryData.index) geometry.setIndex(new no(geometryData.index.array, 1));
    for (let i = 0; i < geometryData.attributes.length; i++) {
      const result = geometryData.attributes[i];
      const attribute = new no(result.array, result.itemSize);
      if (result.name === 'color') {
        if (result.vertexColorSpace === yt) {
          const c = new K();
          for (let j = 0; j < attribute.count; j++) {
            c.fromBufferAttribute(attribute, j).convertSRGBToLinear();
            attribute.setXYZ(j, c.r, c.g, c.b);
          }
        }
        attribute.normalized = (result.array instanceof Float32Array) === false;
      }
      geometry.setAttribute(result.name, attribute);
    }
    return geometry;
  }
  _loadLibrary(url, responseType) {
    const loader = new im(this.manager);
    loader.setPath(this.decoderPath);
    loader.setResponseType(responseType);
    loader.setWithCredentials(this.withCredentials);
    return new Promise((resolve, reject) => { loader.load(url, resolve, undefined, reject); });
  }
  preload() { this._initDecoder(); return this; }
  _initDecoder() {
    if (this.decoderPending) return this.decoderPending;
    const useJS = typeof WebAssembly !== 'object' || this.decoderConfig.type === 'js';
    const pending = useJS
      ? [this._loadLibrary('draco_decoder.js', 'text')]
      : [this._loadLibrary('draco_wasm_wrapper.js', 'text'), this._loadLibrary('draco_decoder.wasm', 'arraybuffer')];
    this.decoderPending = Promise.all(pending).then((libs) => {
      if (!useJS) this.decoderConfig.wasmBinary = libs[1];
      const fn = _DRACOWorkerFn.toString();
      const body = ['/* draco */', libs[0], '', '/* worker */', fn.substring(fn.indexOf('{') + 1, fn.lastIndexOf('}'))].join('\n');
      this.workerSourceURL = URL.createObjectURL(new Blob([body]));
    });
    return this.decoderPending;
  }
  _getWorker(taskID, taskCost) {
    return this._initDecoder().then(() => {
      if (this.workerPool.length < this.workerLimit) {
        const worker = new Worker(this.workerSourceURL);
        worker._callbacks = {};
        worker._taskCosts = {};
        worker._taskLoad = 0;
        worker.postMessage({ type: 'init', decoderConfig: this.decoderConfig });
        worker.onmessage = function(e) {
          const msg = e.data;
          if (msg.type === 'decode') worker._callbacks[msg.id].resolve(msg);
          else if (msg.type === 'error') worker._callbacks[msg.id].reject(msg);
        };
        this.workerPool.push(worker);
      } else {
        this.workerPool.sort((a, b) => (a._taskLoad > b._taskLoad ? -1 : 1));
      }
      const worker = this.workerPool[this.workerPool.length - 1];
      worker._taskCosts[taskID] = taskCost;
      worker._taskLoad += taskCost;
      return worker;
    });
  }
  _releaseTask(worker, taskID) {
    worker._taskLoad -= worker._taskCosts[taskID];
    delete worker._callbacks[taskID];
    delete worker._taskCosts[taskID];
  }
  dispose() {
    for (let i = 0; i < this.workerPool.length; ++i) this.workerPool[i].terminate();
    this.workerPool.length = 0;
    if (this.workerSourceURL !== '') URL.revokeObjectURL(this.workerSourceURL);
    return this;
  }
}
function _DRACOWorkerFn() {
  let decoderConfig;
  let decoderPending;
  onmessage = function(e) {
    const message = e.data;
    switch (message.type) {
      case 'init':
        decoderConfig = message.decoderConfig;
        decoderPending = new Promise(function(resolve) {
          decoderConfig.onModuleLoaded = function(draco) { resolve({ draco: draco }); };
          DracoDecoderModule(decoderConfig);
        });
        break;
      case 'decode': {
        const buffer = message.buffer;
        const taskConfig = message.taskConfig;
        decoderPending.then(function(module) {
          const draco = module.draco;
          const decoder = new draco.Decoder();
          try {
            const geometry = decodeGeometry(draco, decoder, new Int8Array(buffer), taskConfig);
            const buffers = geometry.attributes.map(function(attr) { return attr.array.buffer; });
            if (geometry.index) buffers.push(geometry.index.array.buffer);
            self.postMessage({ type: 'decode', id: message.id, geometry: geometry }, buffers);
          } catch (error) {
            console.error(error);
            self.postMessage({ type: 'error', id: message.id, error: error.message });
          } finally {
            draco.destroy(decoder);
          }
        });
        break;
      }
    }
  };
  function decodeGeometry(draco, decoder, array, taskConfig) {
    const attributeIDs = taskConfig.attributeIDs;
    const attributeTypes = taskConfig.attributeTypes;
    let dracoGeometry, decodingStatus;
    const geometryType = decoder.GetEncodedGeometryType(array);
    if (geometryType === draco.TRIANGULAR_MESH) {
      dracoGeometry = new draco.Mesh();
      decodingStatus = decoder.DecodeArrayToMesh(array, array.byteLength, dracoGeometry);
    } else if (geometryType === draco.POINT_CLOUD) {
      dracoGeometry = new draco.PointCloud();
      decodingStatus = decoder.DecodeArrayToPointCloud(array, array.byteLength, dracoGeometry);
    } else {
      throw new Error('THREE.DRACOLoader: Unexpected geometry type.');
    }
    if (!decodingStatus.ok() || dracoGeometry.ptr === 0) {
      throw new Error('THREE.DRACOLoader: Decoding failed: ' + decodingStatus.error_msg());
    }
    const geometry = { index: null, attributes: [] };
    for (const attributeName in attributeIDs) {
      const attributeType = self[attributeTypes[attributeName]];
      let attribute, attributeID;
      if (taskConfig.useUniqueIDs) {
        attributeID = attributeIDs[attributeName];
        attribute = decoder.GetAttributeByUniqueId(dracoGeometry, attributeID);
      } else {
        attributeID = decoder.GetAttributeId(dracoGeometry, draco[attributeIDs[attributeName]]);
        if (attributeID === -1) continue;
        attribute = decoder.GetAttribute(dracoGeometry, attributeID);
      }
      const attributeResult = decodeAttribute(draco, decoder, dracoGeometry, attributeName, attributeType, attribute);
      if (attributeName === 'color') attributeResult.vertexColorSpace = taskConfig.vertexColorSpace;
      geometry.attributes.push(attributeResult);
    }
    if (geometryType === draco.TRIANGULAR_MESH) {
      geometry.index = decodeIndex(draco, decoder, dracoGeometry);
    }
    draco.destroy(dracoGeometry);
    return geometry;
  }
  function decodeIndex(draco, decoder, dracoGeometry) {
    const numFaces = dracoGeometry.num_faces();
    const numIndices = numFaces * 3;
    const byteLength = numIndices * 4;
    const ptr = draco._malloc(byteLength);
    decoder.GetTrianglesUInt32Array(dracoGeometry, byteLength, ptr);
    const index = new Uint32Array(draco.HEAPF32.buffer, ptr, numIndices).slice();
    draco._free(ptr);
    return { array: index, itemSize: 1 };
  }
  function decodeAttribute(draco, decoder, dracoGeometry, attributeName, attributeType, attribute) {
    const numComponents = attribute.num_components();
    const numPoints = dracoGeometry.num_points();
    const numValues = numPoints * numComponents;
    const byteLength = numValues * attributeType.BYTES_PER_ELEMENT;
    const dataType = getDracoDataType(draco, attributeType);
    const ptr = draco._malloc(byteLength);
    decoder.GetAttributeDataArrayForAllPoints(dracoGeometry, attribute, dataType, byteLength, ptr);
    const array = new attributeType(draco.HEAPF32.buffer, ptr, numValues).slice();
    draco._free(ptr);
    return { name: attributeName, array: array, itemSize: numComponents };
  }
  function getDracoDataType(draco, attributeType) {
    switch (attributeType) {
      case Float32Array: return draco.DT_FLOAT32;
      case Int8Array: return draco.DT_INT8;
      case Int16Array: return draco.DT_INT16;
      case Int32Array: return draco.DT_INT32;
      case Uint8Array: return draco.DT_UINT8;
      case Uint16Array: return draco.DT_UINT16;
      case Uint32Array: return draco.DT_UINT32;
    }
  }
}

var m8,h8=class e{constructor(){if(this.rearLeftWp=new W,this.rearRightWp=new W,this.car=new mi,this.wheels=[],this.steeringWheel=null,this.glassMeshes=[],this.cageMeshes=[],this.extOnlyMeshes=[],this.frontOnlyMeshes=[],this.cabinLowMeshes=[],this.shadowCasters=[],this.paintMat=null,this.shadowsActive=!T4,this.shadowEvery=2,this.quality=(()=>{try{let q=localStorage.getItem(`bmw_gfx_quality`);return q===`low`||q===`medium`||q===`high`?q:`high`}catch{return`high`}})(),this.brace=null,this.lampMat=null,this.loaded=!1,this.initialized=!1,this.fogOutsideColor=new K(0xa4b0c0),this.fogTunnelColor=new K(5395023),this.tmpFogColor=new K,this.tunnelLightAmt=0,this.camSlopeLift=0,this.lastZoneLabel=``,this.smokeGroup=new mi,this.smoke=[],this.SEG=600,this.markIdx=0,this.smokeIdx=0,this.scrollZ=0,this.smokeAcc=0,this.lastMarks=[null,null],this.keys={},this.viewIdx=0,this.yaw=0,this.pitch=.15,this.dist=5.7,this.dragPos=null,this.v=0,this.travel=0,this.steer=0,this.frontSpin=0,this.rearSpin=0,this.reverseLockTimer=0,this.weightShiftZ=0,this.mirrorSkipState=Y||E4?4:3,this.shadowHalfRate=!T4,this.governorWarmup=.8,this.frameCount=0,this.px=0,this.hd=0,this.md=0,this.slide=0,this.yawRate=0,this.vLong=0,this.vLat=0,this.rearSlipHeat=0,this.frontWheelAngle=0,this.driftMode=!1,this.driftState=0,this.driftChainTimer=0,this.driftDir=0,this.prevSteer=0,this.flickCharge=0,this.prevV=0,this.prevMd=0,this.prevGear=1,this.shiftKick=0,this.roll=0,this.rollVel=0,this.pitchBody=0,this.pitchVel=0,this.heave=0,this.heaveVel=0,this.camX=0,this.camYaw=0,this.camDistOffset=0,this.camFovOffset=0,this.camRoll=0,this.lean=0,this.dive=0,this.jolt=0,this.nearCount=0,this.hitStopTimer=0,this.slowMoTimer=0,this.crashGhostTimer=0,this.crashCooldown=0,this.crashSpinTimer=0,this.crashYawOffset=0,this.crashYawVel=0,this.crashTilt=0,this.grindSparkAcc=0,this.lastTime=0,this.rafId=0,this.paused=!1,this.maxDpr=1,this.minDpr=1,this.currentDpr=1,this.emaDt=1/60,this.dprCheckTimer=0,this.lastHudKmh=-1,this.lastHudGear=``,this.lastHudRpmBucket=-1,this.lastMapPx=NaN,this.lastMapBend=NaN,this.lastMapTravel=NaN,this.lastCamFov=50,this.lastCamNear=.3,this.wp=new W,this.eyeLocal=new W(.392,1.235,-.075),this.onGlobalError=e=>{if(!this.loaded){let t=e.error instanceof Error?e.error.message:e.message||`Unknown error`;this.hud.showError(t)}},this.onUnhandledRejection=e=>{if(!this.loaded){let t=e.reason instanceof Error?e.reason.message:String(e.reason);this.hud.showError(t)}},this.onVisibilityChange=()=>{this.paused=document.hidden,this.paused||(this.lastTime=performance.now())},this.handleKeyDown=e=>{let t=e.key.toLowerCase();if((e.key.startsWith(`Arrow`)||e.key===` `||t===`w`||t===`a`||t===`s`||t===`d`)&&e.preventDefault(),!e.repeat){if(this.keys[t]=!0,this.sound.unlock(),t===`c`)this.toggleCamera();else if(t===`m`){let e=this.sound.toggleMute();this.hud.setMuted(e)}}},this.onUserGesture=()=>{this.sound.unlock()},this.handleKeyUp=e=>{this.keys[e.key.toLowerCase()]=!1},this.onBlur=()=>{for(let e of Object.keys(this.keys))this.keys[e]=!1},this.onPointerDown=e=>{this.dragPos=[e.clientX,e.clientY],this.renderer.domElement.setPointerCapture(e.pointerId),this.sound.unlock()},this.onPointerMove=e=>{this.dragPos&&(this.yaw-=(e.clientX-this.dragPos[0])*.005,this.pitch=Z(this.pitch+(e.clientY-this.dragPos[1])*.004,this.viewIdx===1?-.35:.03,this.viewIdx===1?.55:1.3),this.dragPos=[e.clientX,e.clientY])},this.onPointerUp=()=>{this.dragPos=null},this.onWheel=e=>{e.preventDefault(),this.dist=Z(this.dist*Math.exp(e.deltaY*.001),3.6,40)},this.onDblClick=()=>{let e=e3[this.viewIdx];this.yaw=e.yaw,this.pitch=e.pitch,this.dist=e.dist},this.onResize=()=>{let e=window.innerWidth,t=window.innerHeight;this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.renderer.setSize(e,t),this.resizePostFX(),this.env.resizeMirror(e,t)},this.loop=()=>{if(this.rafId=requestAnimationFrame(this.loop),this.paused)return;let t=performance.now(),n=Z((t-this.lastTime)/1e3,0,.05);if(this.lastTime=t,this.crashGhostTimer=Math.max(0,this.crashGhostTimer-n),this.crashCooldown=Math.max(0,this.crashCooldown-n),this.hitStopTimer>0){this.hitStopTimer=Math.max(0,this.hitStopTimer-n),this.hud.updateToast(n),this.renderFrame();return}let r=1;if(this.slowMoTimer>0){this.slowMoTimer=Math.max(0,this.slowMoTimer-n);let e=1-this.slowMoTimer/.68;r=.34+e*e*.66}let i=n*r,a=this.loaded&&(this.keys.arrowup||this.keys.w),o=this.loaded&&(this.keys.arrowdown||this.keys.s),s=this.keys.arrowleft||this.keys.a,c=this.keys.arrowright||this.keys.d,l=this.loaded&&!!this.keys[` `],u=e=>1-Math.exp(-e*i),d=function(e){let t=_3(e);if(t>=1200&&t<1400){let e=(t-1200)/200;return h3/200*6*e*(1-e)}if(t>=1800&&t<2e3){let e=(t-1800)/200;return-.0575*6*e*(1-e)}return 0}(this.travel),f=function(e){let t=_3(e),n=y3((t-575)/40),r=1-y3((t-895)/40),i=t>550&&t<960?Math.min(n,r):0,a=y3((t-2050)/22),o=1-y3((t-2118)/24),s=t>2030&&t<2160?Math.min(a,o)*.72:0;return Math.max(i,s)}(this.travel),p=Math.abs(this.v),m=!!s-+!!c,h=e.GEAR_TOP,g=e.GEAR_THRUST,_=1;for(;_<6&&p>h[_];)_++;_>this.prevGear&&a&&this.v>5&&(this.shiftKick=1),this.prevGear=_,this.shiftKick*=Math.exp(-i*9.5);let v=Z((p-h[_-1])/(h[_]-h[_-1]),0,1),x=this.loaded&&p>.25?-9.81*Math.sin(Math.atan(d))*.9:0;this.reverseLockTimer>0&&(this.reverseLockTimer=Math.max(0,this.reverseLockTimer-i));let stRate=m!==0?l?6.5:4.8:9,stT=l||this.driftMode?m:m/(1+Math.max(0,p-14)/65);this.steer+=(stT-this.steer)*u(stRate);let dm=this.driftMode,subN=Math.max(2,Math.ceil(i/.008)),sdt=i/subN,M_CAR=1350,A_CG=1.38,B_CG=1.48,L_WB=2.86,IZ=2750,GG=9.81,latG=0,D=0,O=!1,pck=(a0,b0,c0,f0)=>f0*Math.sin(c0*Math.atan(b0*a0));for(let k0=0;k0<subN;k0++){let vL=this.vLong,vT=this.vLat,r0=this.yawRate,vTot=Math.hypot(vL,vT),vRef=Math.max(Math.abs(vL),3),bt=vTot>1?-Math.atan2(vT,Math.max(Math.abs(vL),.5)):0,aBt=Math.abs(bt),hbS=l&&vL>5,bkS=o&&vL>(dm?18:24)&&Math.abs(this.steer)>(dm?.35:.52),inD=aBt>.11&&Math.sign(this.steer)===Math.sign(bt),ctS=m!==0&&aBt>.12&&Math.sign(m)===-Math.sign(bt),pwD=dm?!l&&a&&vL>12&&(this.rearSlipHeat>.22||aBt>.16)&&Math.abs(this.steer)>.18&&inD:!l&&a&&vL>16&&this.rearSlipHeat>.42&&aBt>.18&&Math.abs(this.steer)>.35&&inD,hiT=dm&&!l&&vL>36&&Math.abs(this.steer)>.82,sDF=Z((vTot-14)/30,0,1),tHt=hbS?dm?_n.lerp(.62,1,sDF):_n.lerp(.54,.84,sDF):bkS?dm?_n.lerp(.3,.68,Z((vL-18)/34,0,1)):_n.lerp(.18,.42,Z((vL-24)/34,0,1)):pwD?dm?_n.lerp(.58,.84,sDF):_n.lerp(.3,.46,sDF):hiT?.14:0,hRt=tHt>this.rearSlipHeat?hbS?7.8:4.4:ctS?dm?2.8:3.2:a&&aBt>.18?dm?1.15:1.65:dm?1.45:1.95;this.rearSlipHeat=Z(this.rearSlipHeat+(tHt-this.rearSlipHeat)*(1-Math.exp(-hRt*sdt)),0,1);let drg=46e-5*vL*Math.abs(vL)+(vL===0?0:Math.sign(vL)*(.82+Math.abs(vL)*.024)),aDr=0,aBF=0,aBR=0;if(l&&vL>.2){aBR=a?_n.lerp(4.2,6.2,Z(vL/45,0,1)):_n.lerp(11.5,16.5,Z(vL/45,0,1)),aBF=a?.4:2.8;if(a&&vL>5.5){let eg=.68+.5*Math.sin(v*Math.PI*.85);aDr=g[_]*eg*.48}}else if(l&&vL<-.05){aBF=15,aBR=15}else if(a){if(vL<-.05)aBF=16,aBR=14;else{let eg=.68+.5*Math.sin(v*Math.PI*.85),lw=vTot<8?.84+vTot/8*.16:1,spL=1-.28*Math.min(1,aBt/.7)*this.rearSlipHeat;aDr=g[_]*eg*lw*spL}}else if(o&&!l){if(vL>.15){let tB=23+Z(vTot/80,0,1)*5;aBF=tB*.64,aBR=tB*.36}else this.reverseLockTimer<=0&&(aDr=-(7.2-Math.abs(vL)*.18))}let nLE=aDr-(vL>=0?aBF+aBR:-(aBF+aBR))-drg+x,tWZ=Z(-nLE/16+(l&&vL>2?.38:0)+this.shiftKick*.24,-1,1.15);this.weightShiftZ+=(tWZ-this.weightShiftZ)*(1-Math.exp(-8.5*sdt));let fLF=Z(B_CG/L_WB+this.weightShiftZ*.16,.34,.68),FzF=M_CAR*GG*fLF,FzR=M_CAR*GG*(1-fLF),spdN=Z((vTot-8)/72,0,1),mxR=dm?_n.lerp(.36,.105,Math.pow(spdN,.58)):_n.lerp(.35,.096,Math.pow(spdN,.56)),dDl=this.steer*mxR,vAF=vL>1.5?Math.atan2(vT+A_CG*r0,vRef):0,mDB=dm?_n.lerp(.48,.84,sDF):_n.lerp(.4,.66,sDF),ini=(hbS||bkS)&&Math.abs(this.steer)>.12&&(Math.sign(this.steer)===Math.sign(bt)||aBt<.12),dl;if(vL>=.4){if(ini){let hZ=Z((aBt-mDB*.46)/(mDB*.5),0,1);dl=_n.lerp(dDl*_n.lerp(.95,1.25,sDF),vAF*1.05,hZ)}else if(pwD&&aBt>.12){let hB=mDB*.78,hZ=Z((aBt-hB*.58)/(hB*.42),0,1);dl=_n.lerp(dDl*1.05+vAF*.35,vAF*1.02,hZ)}else if(aBt>.12||this.rearSlipHeat>.22){let cA=Z((Math.max(aBt,this.rearSlipHeat*.45)-.1)/.14,0,1);dl=vAF*(ctS?1.08:.96)*cA+dDl*(ctS?1.35:.65)}else if(m===0&&!l&&Math.abs(this.hd)>.002){dl=dDl+Z(-this.hd*(dm?.68:.84)-r0*(dm?.12:.16),-mxR*(dm?.95:.98),mxR*(dm?.95:.98))}else dl=dDl;dl=Z(dl,-.92,.92)}else dl=vL<=-.4?Z(this.steer*.34,-.36,.36):dDl*.5;this.frontWheelAngle=dl;if(vL>.4){let alF=dl-Math.atan2(vT+A_CG*r0,vRef),alR=-Math.atan2(vT-B_CG*r0,vRef),muF=(dm?1.46:1.52)*(o?.94:1),muR=dm?_n.lerp(1.52,l?.45:pwD?.56:.76,this.rearSlipHeat):_n.lerp(1.74,l?.52:pwD?.78:.94,this.rearSlipHeat),FxRm=Math.abs(aDr*M_CAR),FmRT=muR*FzR,FmRL=Math.sqrt(Math.max((FmRT*.5)**2,FmRT*FmRT-(FxRm*.44)**2)),FyF=pck(alF,dm?9.5:10.4,1.32,muF*FzF),FyR=pck(alR,_n.lerp(dm?10.5:13.2,dm?5:5.8,this.rearSlipHeat),_n.lerp(1.32,1.15,this.rearSlipHeat),FmRL),kYT=0;hbS&&Math.abs(this.steer)>.12&&aBt<mDB*.94?kYT=this.steer*M_CAR*_n.lerp(dm?.55:.45,dm?3.6:2.55,sDF)*(1-aBt/(mDB*1.02)):pwD&&aBt<mDB*.78&&(kYT=this.steer*M_CAR*_n.lerp(dm?.55:.25,dm?1.55:.65,sDF)*(1-aBt/(mDB*.85)));let cD=Math.cos(dl),sD=Math.sin(dl),lSc=Math.abs(FyR)*Math.sin(Math.min(Math.abs(alR),.85))*(.22+.16*this.rearSlipHeat),FxT=M_CAR*(aDr-aBF-aBR-drg+x)-FyF*sD-lSc,FyT=FyF*cD+FyR,unw=aBt>.04&&Math.sign(r0)===-Math.sign(bt),yDp=((unw?560:320)+vTot*(unw?38:20))*r0,trq=A_CG*FyF*cD-B_CG*FyR+kYT-yDp,exD=0,mxH=dm?_n.lerp(.7,.96,sDF):_n.lerp(.6,.8,sDF);Math.abs(this.hd)>mxH*.82&&Math.sign(this.hd)===Math.sign(r0)&&(exD-=Math.sign(this.hd)*(Math.abs(this.hd)-mxH*.82)*26);vL+=FxT/M_CAR*sdt,vT+=FyT/M_CAR*sdt,r0=Z(r0+(trq/IZ+exD)*sdt,-3.2,3.2);let hO=this.hd,hN=Z(hO+r0*sdt,-mxH,mxH),dH=hN-hO;Math.abs(hN)>=mxH-1e-4&&Math.sign(r0)===Math.sign(hN)&&(r0*=.5);let cH=Math.cos(dH),sH=Math.sin(dH),vLR=vL*cH+vT*sH,vTR=-vL*sH+vT*cH;this.hd=hN,this.yawRate=r0,o&&this.vLong>.15&&vLR<=.02?(this.vLong=0,this.vLat=0,this.reverseLockTimer=.22):(this.vLong=Z(vLR,0,104),this.vLat=Z(vTR,-42,42));let crv=w3(this.travel)*Math.min(vTot,68)**2*(.0012-this.slide*3e-4),vxW=-this.vLong*Math.sin(this.hd)-this.vLat*Math.cos(this.hd)-crv,kN=this.px+vxW*sdt;if(kN<-8||kN>6.1){let isL=kN<-8,imp=Math.abs(vxW);imp>3&&(D=Math.max(D,imp*2),this.rollVel+=(isL?-1:1)*Math.min(1.2,imp*.11)*sdt/i),kN=Z(kN,-8,6.1),this.hd*=Math.exp(-8*sdt),this.yawRate*=Math.exp(-12*sdt),this.vLat*=Math.exp(-10*sdt),this.vLong*=Math.exp(-.8*sdt),vTot>10&&(O=!0)}this.px=kN,latG=FyT/(M_CAR*GG)}else if(vL<-.05||o&&!l&&this.reverseLockTimer<=0&&vL<=.4){let vNext=vL+(aDr+aBF+aBR-drg+x)*sdt;if(vL<0&&vNext>=0){this.vLong=0,this.vLat=0,this.yawRate=0}else{this.vLong=Z(vNext,-12,0),this.vLat*=Math.exp(-12*sdt);let rvR=this.vLong/L_WB*Math.tan(dl);this.yawRate+=(rvR-this.yawRate)*(1-Math.exp(-10*sdt)),this.hd=Z(this.hd+this.yawRate*sdt,-.55,.55),this.px=Z(this.px-this.vLong*Math.sin(this.hd)*sdt,-8,6.1)}}else{this.vLong=l?vL*Math.exp(-18*sdt):a?Math.min(104,Math.max(0,vL)+aDr*sdt):vL*Math.exp(-6*sdt),this.vLat*=Math.exp(-12*sdt),this.yawRate*=Math.exp(-14*sdt),Math.abs(this.vLong)<.05&&!a&&!o&&(this.vLong=0)}}this.v=this.vLong>=0?Math.hypot(this.vLong,this.vLat):-Math.abs(this.vLong);let velA=this.v>.6?Math.atan2(this.vLat,Math.max(this.vLong,.4)):0;this.md=this.hd+velA,this.driftState=this.rearSlipHeat,this.slide=Z(Math.max(this.rearSlipHeat*.9,Z((Math.abs(this.hd-this.md)-.11)/.36,0,1)),0,1),this.prevV=this.v,l3.value+=(w3(this.travel+70)*5e-4-l3.value)*u(2);if(D>16&&this.crashCooldown<=0){this.crashCooldown=.35;let isL=this.px<0,t=D>34?2:1;this.crashFx.triggerCrashVisuals(t,this.car.position.x+(isL?-1.08:1.08),.54,this.car.position.z-.8,isL?.9:-.9,.5),this.sound.triggerCrashSound(t,D),this.hud.triggerCrashFlash(t===2?.45:.24)}if(O){let isL=this.px<0;this.grindSparkAcc+=n*24,this.grindSparkAcc>=1&&(this.grindSparkAcc=0,this.crashFx.spawnSparks(this.car.position.x+(isL?-1.06:1.06),.48,this.car.position.z+X(-.6,.6),isL?.75:-.75,.65,Y?2:3,Z(Math.abs(this.v)/55,.55,1.25)),this.jolt=Math.max(this.jolt,.022))}else this.grindSparkAcc=0;this.crashSpinTimer>0&&(this.crashSpinTimer=Math.max(0,this.crashSpinTimer-i),this.v=Math.max(13,this.v*Math.exp(-i*1.1)),this.vLong*=Math.exp(-i*1.1),this.vLat*=Math.exp(-i*1.5)),this.crashYawOffset+=this.crashYawVel*i,this.crashYawVel*=Math.exp(-i*4.2),this.crashYawOffset*=Math.exp(-i*(this.crashSpinTimer>0?1.8:6.2)),this.crashTilt*=Math.exp(-i*5.2);let M=this.hd-this.md,N=this.vLong>=0?this.vLong*Math.cos(this.hd)-this.vLat*Math.sin(this.hd):this.vLong*Math.cos(this.hd),A=Z(this.hd+this.crashYawOffset,-.98,.98);this.car.position.x=Z(this.px,-8.35,6.45),this.car.position.z=0;let tRoll=Z(latG*.058,-.095,.095),rAcc=(tRoll-this.roll)*82-this.rollVel*11.4;this.rollVel+=rAcc*i,this.roll=Z(this.roll+this.rollVel*i,-.105,.105);let tPit=Z(this.weightShiftZ*.028,-.022,.03),pAcc=(tPit-this.pitchBody)*82-this.pitchVel*16;this.pitchVel+=pAcc*i,this.pitchBody=Z(this.pitchBody+this.pitchVel*i,-.07,.098);let iePre=this.loaded&&(this.v>4.5&&(this.rearSlipHeat>.22||Math.abs(M)>.14)||l&&this.v>5.5||o&&this.v>26&&Math.abs(this.steer)>.25||o&&this.v>32),tHv=-Math.abs(this.pitchBody)*.14-Math.abs(this.roll)*.12+(p>2?Math.sin(this.travel*.55)*.004*Z(p/30,0,1):0)+(iePre?Math.sin(t*.045)*.0045*this.slide:0),hAcc=(tHv-this.heave)*110-this.heaveVel*14;this.heaveVel+=hAcc*i,this.heave=Z(this.heave+this.heaveVel*i,-.034,.02),this.car.position.y=0,this.lean=this.roll,this.dive=this.pitchBody,this.turnYaw=(this.turnYaw||0)+(Z(this.hd*1.3,-.24,.24)*Math.min(p/14,1)-(this.turnYaw||0))*(1-Math.exp(-6*i)),this.car.rotation.set(-Math.atan(d)*.88,v4+A+this.turnYaw,this.crashTilt),this.suspend(i),this.travel+=N*i,this.env.update(this.travel,t*.001);let P=this.loaded?function(e){let t=_3(e);return t>=580&&t<940?"UNDERPASS TUNNEL":t>=1230&&t<1400?"BAY BRIDGE RAMP":t>=1400&&t<1810?"BAY BRIDGE":t>=2050&&t<2140?"HIGHWAY OVERPASS":""}(this.travel):"";P&&P!==this.lastZoneLabel?(this.lastZoneLabel=P,this.hud.showToast(P)):P||(this.lastZoneLabel=""),this.tunnelLightAmt+=(f-this.tunnelLightAmt)*Math.min(1,n*6.5);let F=this.tunnelLightAmt;this.skyRig.sun.intensity=_n.lerp(2.32,1.05,F),this.skyRig.hemi.intensity=_n.lerp(.76,.68,F),this.skyRig.fill.intensity=_n.lerp(.66,.55,F),this.scene.fog instanceof Si&&(this.tmpFogColor.copy(this.fogOutsideColor).lerp(this.fogTunnelColor,F*.25),this.scene.fog.color.copy(this.tmpFogColor),this.scene.fog.density=_n.lerp(26e-5,.00085,F)),this.headlightPoolMesh.material.opacity=F*.26;let ee=this.v*i/.34;this.frontSpin+=ee;let I=l&&this.v>2?a&&this.slide>.2?1.8:.12:a&&p<12&&this.v>=0?1.35:this.slide>.25&&a?1.5:1;this.rearSpin+=ee*I;let fwA=Z(this.frontWheelAngle*(this.slide>.2?1.05:1.38),-.64,.64);for(let e of this.wheels)e.pivot.rotation.x=e.front?this.frontSpin:this.rearSpin,e.pivot.rotation.y=e.front?fwA:0,e.steerPivot&&(e.steerPivot.rotation.y=e.front?fwA:0);if(this.steeringWheel){let e=Z(this.frontWheelAngle*2.4,-1.65,1.65);this.steeringWheel.rotation.z=-e}let te=o||l||a&&this.v<-.15;this.taillightFx.update(n,te,this.lampMat);let ne=te?.26:.10;this.rearGlowMesh.material.opacity+=(ne-this.rearGlowMesh.material.opacity)*(1-Math.exp(-(te?22:10)*Math.max(.001,n)));this.brakeGlowAmt=(this.brakeGlowAmt??0)+((te?1:0)-(this.brakeGlowAmt??0))*(1-Math.exp(-(te?22:10)*Math.max(.001,n)));this.env.setCarRoadState&&this.env.setCarRoadState(this.car.position.x,this.brakeGlowAmt);let re=D,ie=iePre;this.scrollZ+=N*i,this.marksMesh.position.z=this.scrollZ;let L=this.loaded;if(ie){L&&(this.car.updateMatrixWorld(!0),L=!1);let slipInt=Z(Math.abs(M)/.46+(l?.28:0),.36,1.18);this.smokeAcc+=i*(Y?20:28)*slipInt;let e=Math.floor(this.smokeAcc),t=Z(.28+Math.abs(M)*1.5,.28,.82);this.smokeAcc-=e;let n=0;for(let r of this.wheels)if(!r.front){r.pivot.getWorldPosition(this.wp),this.addMark(n++,this.wp.x,this.wp.z,t);for(let t=0;t<e;t++){let e=this.smoke[this.smokeIdx++%this.smoke.length];e.t=0,e.vx=-Math.sin(M)*1.25+X(-.7,.7),e.k=X(.76,1.16)*Z(slipInt,.72,1.12),e.sprite.visible=!0,e.sprite.material.rotation=X(0,6.3),e.sprite.position.set(this.wp.x+X(-.15,.15),.21,this.wp.z+X(.08,.4))}}}else this.lastMarks[0]=null,this.lastMarks[1]=null;for(let e of this.smoke){if(!e.sprite.visible)continue;if(e.t+=i*.95,e.t>=1){e.sprite.visible=!1;continue}let t=e.sprite.position;t.x+=e.vx*i,t.y+=i*.52,t.z+=N*i*.18,e.sprite.scale.setScalar((.56+e.t*2.55)*e.k),e.sprite.material.opacity=.34*Math.min(1,e.t*8)*(1-e.t)*(1-e.t)}let ae=null,oe=null;if(this.loaded&&Math.abs(N)>2.2){L&&(this.car.updateMatrixWorld(!0),L=!1);for(let e of this.wheels)e.front||(e.pivot.getWorldPosition(this.wp),this.wp.x<this.car.position.x?(this.rearLeftWp.copy(this.wp),ae=this.rearLeftWp):(this.rearRightWp.copy(this.wp),oe=this.rearRightWp))}this.tyreSprayFx.update(i,N,this.slide,ae,oe);let se=this.traffic.update(i,this.car.position.x,N,this.v,this.loaded,(e,t,n,r,i)=>{if(re=Math.max(re,e),this.crashCooldown>0||e<4)return;this.crashCooldown=.28;let a=i||e>=50?3:e>=22?2:1;this.crashFx.triggerCrashVisuals(a,t,.58,n,r*.85,i?.9:.35),this.sound.triggerCrashSound(a,e),a===1?(this.jolt=Math.max(this.jolt,.055),this.hud.triggerCrashFlash(.28)):a===2?(this.jolt=Math.max(this.jolt,.13),this.yawRate*=.4,this.crashYawVel=r*X(1.2,2.2),this.crashTilt=r*.07,this.crashGhostTimer=Math.max(this.crashGhostTimer,.85),this.hud.triggerCrashFlash(.62)):(this.hitStopTimer=.085,this.slowMoTimer=.68,this.crashSpinTimer=.95,this.crashGhostTimer=2,this.yawRate*=.25,this.crashYawVel=r*X(3.6,5.2),this.crashTilt=r*.13,this.jolt=.2,this.hud.triggerCrashFlash(.95),this.exhaustFx.triggerPop(1.25))},()=>{},(e,t)=>{this.px=Z(this.px+e,-8,6.1),this.car.position.x=this.px,this.v*=t,this.vLong*=t,this.vLat*=t*.5},e=>{let k=e>=50?Math.max(14,this.v*.28):Math.max(11,this.v*.42),r=this.v>.1?k/this.v:1;this.v=k,this.vLong*=r,this.vLat*=r*.4},e=>{let k=Math.min(this.v,Math.max(10,e)),r=this.v>.1?k/this.v:1;this.v=k,this.vLong*=r,this.vLat*=r*.5},this.crashGhostTimer>0);re>3&&(this.jolt=Math.max(this.jolt,Math.min(.18,re*.008))),this.jolt*=Math.exp(-n*11),this.hud.updateToast(n);let ce=e3[this.viewIdx];this.dragPos||(this.yaw+=(ce.yaw-this.yaw)*u(6),this.pitch+=(ce.pitch-this.pitch)*u(6)),this.camX+=(this.px-this.camX)*u(2.3);let tgtCamY=this.md*.32+M*.09-l3.value*85;this.camYaw+=(tgtCamY-this.camYaw)*u(2.3);let dMag=this.slide*Z(Math.abs(M)/.48,0,1),tDistOff=(o&&this.v>4?.32:a&&this.v>2?-.22:0)+dMag*.48;this.camDistOffset+=(tDistOff-this.camDistOffset)*u(2.4);let tFovOff=(a&&this.v>2?-1.2:o&&this.v>4?2.2:0)+dMag*3.2;this.camFovOffset+=(tFovOff-this.camFovOffset)*u(2.4),this.camRoll+=(Z(-this.roll*.42,-.045,.045)-this.camRoll)*u(3.5);let le=this.car.position.x,ue=Math.cos(this.pitch),de=this.viewIdx===1&&this.loaded;for(let e of this.glassMeshes)e.visible=!de;for(let e of this.cageMeshes)e.visible=!de;let hideRearChase=!de&&Math.abs(this.yaw)<.72;for(let e of this.extOnlyMeshes)e.visible=!de;for(let e of this.frontOnlyMeshes)e.visible=!de&&!hideRearChase;for(let e of this.cabinLowMeshes)e.visible=de||!hideRearChase;if(this.brace&&(this.brace.obj.geometry=de?this.brace.cut:this.brace.full),de){L&&(this.car.updateMatrixWorld(),L=!1);let e=this.car.localToWorld(this.wp.copy(this.eyeLocal)),t=this.car.rotation.y-v4+this.yaw;this.camera.position.copy(e),this.camera.lookAt(e.x-Math.sin(t),e.y-(this.pitch-.03),e.z-Math.cos(t)),this.camera.fov=64+p*.05,this.camera.near=.08,this.cabinLight.position.set(e.x-.2,1.28,e.z)}else{let e=Math.max(0,-d)*8.2,effD=this.dist+this.camDistOffset;this.camSlopeLift+=(e-this.camSlopeLift)*u(3.6);let cPosX=this.camX+effD*Math.sin(this.yaw+this.camYaw)*ue,cPosZ=this.car.position.z+effD*Math.cos(this.yaw+this.camYaw)*ue;f>.05&&(cPosX=Z(cPosX,-9.5,7.8)),this.camera.position.set(cPosX,1+effD*Math.sin(this.pitch)+this.camSlopeLift+dMag*.12,cPosZ),this.camera.position.y=Math.max(this.camera.position.y,function(e,t){let n=e<0?-10.1-e:e-8.3;return n<=0?0:n<4.2?-1.25*C3(0,4.2,n):-1.25}(this.camera.position.x,this.camera.position.z-this.env.world.position.z)+.6),this.camera.fov=49+p*.105+this.camFovOffset,this.camera.near=.3;let t=d>=0?Math.atan(d)*1.1:Math.atan(d)*.45,orbA=Z(Math.abs(this.yaw)/.25,0,1),lkD=_n.lerp(6.8,1.2,orbA),lkY=this.camYaw*.85*(1-orbA),lkX=_n.lerp(le,this.camX,.8)-Math.sin(lkY)*lkD,lkZ=this.car.position.z-Math.cos(lkY)*lkD;this.camera.lookAt(lkX,1.08+t,lkZ),this.camera.rotation.z+=this.camRoll}let fe=this.v/85*(this.v/85)*.022+(ie?.013:0)+this.jolt;if(this.camera.position.x+=X(-fe,fe)*.5,this.camera.position.y+=X(-fe,fe),(Math.abs(this.camera.fov-this.lastCamFov)>.05||Math.abs(this.camera.near-this.lastCamNear)>.01)&&(this.lastCamFov=this.camera.fov,this.lastCamNear=this.camera.near,this.camera.updateProjectionMatrix()),this.cabinLight.intensity=de?.95:0,this.skyRig.updateSunFlare(this.camera.position),this.skyRig.sun.target.position.set(le,0,0),this.skyRig.sun.position.set(le-22,11,-24),this.sound.update({dt:i,v:this.v,up:a,down:o,hb:l,sliding:ie,beta:M,hitImpact:re,whoosh:se,inside:de,horn:!!this.keys.h,scraping:O,tunnelAmt:f}),this.loaded&&(L&&this.car.updateMatrixWorld(),this.exhaustFx.update({dt:i,speed:this.v,forwardSpeed:N,rpm:this.sound.currentRpm,throttle:a&&!l,carWorldMatrix:this.car.matrixWorld}),this.crashFx.update(i,N)),this.loaded){if(this.frameCount%2==0){let e=Math.round(p*3.6),t=this.v<-.5?`R`:this.sound.currentGear,r=this.sound.currentRpm,i=Math.round(r/55);(e!==this.lastHudKmh||t!==this.lastHudGear||i!==this.lastHudRpmBucket)&&(this.lastHudKmh=e,this.lastHudGear=t,this.lastHudRpmBucket=i,this.hud.renderMeter(e,t,r))}this.frameCount%6==0&&(Number.isNaN(this.lastMapPx)||Math.abs(this.px-this.lastMapPx)>.015||Math.abs(l3.value-this.lastMapBend)>2e-5||Math.abs(this.travel-this.lastMapTravel)>.15)&&(this.lastMapPx=this.px,this.lastMapBend=l3.value,this.lastMapTravel=this.travel,this.hud.renderMinimap(l3.value,this.px,this.travel)),this.frameCount++}this.shadowHalfRate&&this.loaded&&this.shadowsActive&&(this.frameCount+1)%(this.shadowEvery||2)==0&&(p>.05||Math.abs(this.steer)>.02||this.frameCount<6)&&(this.renderer.shadowMap.needsUpdate=!0),this.renderFrame()},this.sound=new s3,this.sound.preload(),this.hud=new c3({onKeyChange:(e,t)=>{this.keys[e]=t},onCameraToggle:()=>this.toggleCamera(),onAudioUnlock:()=>this.sound.unlock(),onMuteToggle:()=>(this.sound.unlock(),this.sound.toggleMute()),onVolumeChange:e=>{this.sound.unlock(),this.sound.setVolume(e)},initialVolume:this.sound.volume,initialDriftMode:this.driftMode,onDriftToggle:()=>(this.driftMode=!this.driftMode,this.hud.showToast(this.driftMode?"DRIFT MODE: ON":"NORMAL MODE"),this.driftMode),initialQuality:this.quality,onQualityChange:q=>this.applyGraphicsQuality(q,!0)}),this.hud.setHint(``),window.addEventListener(`error`,this.onGlobalError),window.addEventListener(`unhandledrejection`,this.onUnhandledRejection),window.location.protocol===`file:`){this.hud.showError(`Open this folder using a local HTTP server (for example: python -m http.server 8000, then open http://localhost:8000) because browsers block ES modules and 3D models on file://.`);return}try{this.renderer=new hy({antialias:!T4,powerPreference:`high-performance`,stencil:!1})}catch(e){let t=e instanceof Error?e.message:String(e);this.hud.showError(`WebGL could not start: ${t}`);return}try{this.renderer.outputColorSpace=yt,this.renderer.toneMapping=6,this.renderer.toneMappingExposure=1.00;this.maxDpr=Math.max(1,Math.min(window.devicePixelRatio||1,1.5)),this.minDpr=1,this.currentDpr=this.maxDpr,this.renderer.setPixelRatio(this.currentDpr),this.renderer.setSize(window.innerWidth,window.innerHeight),this.renderer.shadowMap.enabled=!T4,this.renderer.shadowMap.type=1,this.initPostFX(),this.shadowHalfRate&&(this.renderer.shadowMap.autoUpdate=!1,this.renderer.shadowMap.needsUpdate=!0),document.body.appendChild(this.renderer.domElement),this.scene=new Ci,this.camera=new xm(50,window.innerWidth/window.innerHeight,.3,2600),this.skyRig=t8(this.scene,this.renderer),this.env=wb(this.scene,this.renderer,this.skyRig.envMap,this.skyRig.skyCube),this.applyGraphicsQuality(this.quality,!1),this.shadowTex=i6(),this.treadTex=a6(),this.puffTex=o6(),this.traffic=d8(this.scene,this.shadowTex,this.skyRig.envMap),this.cabinLight=new Tm(0xffd8b0,0,2.5),(!Y&&!E4&&!T4)&&this.scene.add(this.cabinLight),this.car.rotation.order=`YXZ`;let n=new pf(3.35,6.55);n.rotateX(-v4/2);let r=new q(n,Q(new Ss({map:this.shadowTex,transparent:!0,depthWrite:!1,opacity:.52,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),`car_shadow_outer`));r.position.y=.018,r.renderOrder=1,this.car.add(r),this.glowTex=s6(`rgba(255,24,20,0.85)`,`rgba(255,10,10,0.22)`);let i=new pf(2.75,3.9);i.rotateX(-v4/2);let a=Q(new Ss({map:this.glowTex,color:0xff0a0a,transparent:!0,depthWrite:!1,blending:2,opacity:.10}),`rear_glow`);this.rearGlowMesh=new q(i,a),this.rearGlowMesh.position.set(0,.024,-3.55),this.car.add(this.rearGlowMesh);let o=new pf(5.6,18);o.rotateX(-v4/2);let s=Q(new Ss({map:this.glowTex,color:0xfff3d8,transparent:!0,depthWrite:!1,blending:2,opacity:0}),`head_pool`);this.headlightPoolMesh=new q(o,s),this.headlightPoolMesh.position.set(0,.045,9.8),this.car.add(this.headlightPoolMesh),this.scene.add(this.car),this.markPos=new Float32Array(this.SEG*2*12),this.markCol=new Float32Array(this.SEG*2*16);let c=new Float32Array(this.SEG*2*8),l=[];for(let e=0;e<this.SEG*2;e++){c.set([0,0,1,0,0,1,1,1],e*8);let t=e*4;l.push(t,t+1,t+2,t+2,t+1,t+3)}this.markGeo=new vo,this.markGeo.setIndex(l),this.markGeo.setAttribute(`position`,new no(this.markPos,3)),this.markGeo.setAttribute(`color`,new no(this.markCol,4)),this.markGeo.setAttribute(`uv`,new no(c,2));let u=Q(new Ss({map:this.treadTex,vertexColors:!0,transparent:!0,depthWrite:!1,side:2,polygonOffset:!0,polygonOffsetFactor:-4,polygonOffsetUnits:-4}),`skid`);this.marksMesh=new q(this.markGeo,u),this.marksMesh.frustumCulled=!1,this.marksMesh.renderOrder=1,this.marksMesh.position.y=.015,this.scene.add(this.marksMesh),this.scene.add(this.smokeGroup);let d=Y?22:36;for(let e=0;e<d;e++){let e=new hs(Q(new ts({map:this.puffTex,color:0xd9c7bc,transparent:!0,depthWrite:!1,opacity:0}),`smoke`));e.visible=!1,e.frustumCulled=!1,this.smokeGroup.add(e),this.smoke.push({sprite:e,t:1,vx:0,k:1})}this.exhaustFx=e8(this.puffTex),this.car.add(this.exhaustFx.carGroup),this.scene.add(this.exhaustFx.worldGroup),this.sound.onPop=e=>{this.exhaustFx.triggerPop(e)},this.crashFx=e6(),this.scene.add(this.crashFx.worldGroup),this.taillightFx=f8(),this.car.add(this.taillightFx.carGroup),this.tyreSprayFx=p8(),this.scene.add(this.tyreSprayFx.worldGroup),this.env.setMirrorSkipObjects([this.marksMesh,this.smokeGroup,this.rearGlowMesh,this.headlightPoolMesh,this.exhaustFx.carGroup,this.exhaustFx.worldGroup,this.crashFx.worldGroup,this.tyreSprayFx.worldGroup]),this.initialized=!0}catch(e){let t=e instanceof Error?e.message:String(e);console.error(`Startup error:`,e),this.hud.showError(t);return}this.loadBMWModel();let t=this.renderer.domElement;window.addEventListener(`keydown`,this.handleKeyDown),window.addEventListener(`keyup`,this.handleKeyUp),window.addEventListener(`blur`,this.onBlur),window.addEventListener(`resize`,this.onResize),window.addEventListener(`click`,this.onUserGesture,{passive:!0}),window.addEventListener(`touchstart`,this.onUserGesture,{passive:!0}),document.addEventListener(`visibilitychange`,this.onVisibilityChange),t.addEventListener(`pointerdown`,this.onPointerDown),t.addEventListener(`pointermove`,this.onPointerMove),t.addEventListener(`pointerup`,this.onPointerUp),t.addEventListener(`pointercancel`,this.onPointerUp),t.addEventListener(`lostpointercapture`,this.onPointerUp),t.addEventListener(`wheel`,this.onWheel,{passive:!1}),t.addEventListener(`dblclick`,this.onDblClick),t.addEventListener(`webglcontextlost`,e=>{e.preventDefault(),this.paused=!0}),t.addEventListener(`webglcontextrestored`,()=>{this.paused=!1,this.lastTime=performance.now()}),this.lastTime=performance.now(),this.loop()}initCarLiveReflections(){
  if (T4 || Y || !this.renderer || !this.scene || this.carCubeCam) return;
  try {
    const rt = new Sg(128, { type: 1016, generateMipmaps: false, minFilter: g, magFilter: g });
    rt.texture.colorSpace = '';
    const cam = new sh(0.5, 1900, rt);
    cam.name = 'BMW_LiveReflectCubeCam';
    const pm = new gg(this.renderer);
    pm.compileCubemapShader();
    this.carCubeRT = rt;
    this.carCubeCam = cam;
    this.carPmremGen = pm;
    this.carLiveEnvRT = null;
    this.carCubeStep = 0;
    this.carCubeWarm = false;
    this.liveReflEnabled = (this.quality !== 'low');
    this.liveReflEvery = (this.quality === 'high') ? 1 : 2;
  } catch (err) {
    console.warn('Live car CubeCamera fallback to static PMREM:', err);
    this.carCubeCam = null;
  }
}
updateCarLiveReflections(){
  if (!this.carCubeCam || !this.liveReflEnabled || !this.loaded) return;
  const stepPeriod = this.liveReflEvery || 1;
  if (this.carCubeWarm && (this.frameCount % stepPeriod !== 0)) return;
  const rnd = this.renderer, scn = this.scene, cam = this.carCubeCam, rt = this.carCubeRT;
  const prevRT = rnd.getRenderTarget(), prevFace = rnd.getActiveCubeFace(), prevMip = rnd.getActiveMipmapLevel();
  const prevTM = rnd.toneMapping, prevSh = rnd.shadowMap.autoUpdate, prevXr = rnd.xr.enabled;
  // Hide car & particles during tiny 128x128 capture so the car reflects sky, highway, gantries & tunnels cleanly!
  const hideList = [this.car, this.marksMesh, this.smokeGroup, this.exhaustFx?.worldGroup, this.crashFx?.worldGroup, this.tyreSprayFx?.worldGroup];
  const prevVis = hideList.map(o => o ? o.visible : false);
  for (let i = 0; i < hideList.length; i++) if (hideList[i]) hideList[i].visible = false;
  cam.position.set(this.car.position.x, this.car.position.y + 1.05, this.car.position.z);
  if (cam.coordinateSystem !== rnd.coordinateSystem) { cam.coordinateSystem = rnd.coordinateSystem; cam.updateCoordinateSystem(); }
  cam.updateMatrixWorld(true);
  rnd.xr.enabled = false;
  rnd.shadowMap.autoUpdate = false;
  rnd.toneMapping = 0; // True linear HDR radiance for PMREMGenerator.fromCubemap!
  try {
    if (!this.carCubeWarm) {
      // Frame 1: capture all 6 faces once + generate initial live PMREM immediately
      for (let f = 0; f < 6; f++) {
        rnd.setRenderTarget(rt, f, 0);
        rnd.render(scn, cam.children[f]);
      }
      this.carLiveEnvRT = this.carPmremGen.fromCubemap(rt.texture, this.carLiveEnvRT);
      const tex = this.carLiveEnvRT.texture;
      if (this.liveEnvMats) {
        for (const m of this.liveEnvMats) { m.envMap = tex; m.needsUpdate = true; }
      }
      this.carCubeWarm = true;
      this.carCubeStep = 0;
    } else {
      // Staggered 4-step cycle (2 faces/frame across 3 frames + in-place PMREM on frame 4 -> ~0.12ms avg, ZERO stutter!)
      const ph = this.carCubeStep++ & 3;
      if (ph === 0) {
        rnd.setRenderTarget(rt, 2, 0); rnd.render(scn, cam.children[2]); // +Y sky/gantry/tunnel roof
        rnd.setRenderTarget(rt, 5, 0); rnd.render(scn, cam.children[5]); // -Z highway ahead
      } else if (ph === 1) {
        rnd.setRenderTarget(rt, 0, 0); rnd.render(scn, cam.children[0]); // +X right coast/mountains
        rnd.setRenderTarget(rt, 1, 0); rnd.render(scn, cam.children[1]); // -X left ocean/sunset/lamps
      } else if (ph === 2) {
        rnd.setRenderTarget(rt, 4, 0); rnd.render(scn, cam.children[4]); // +Z rear sky
        rnd.setRenderTarget(rt, 3, 0); rnd.render(scn, cam.children[3]); // -Y wet tarmac bounce
      } else {
        this.carLiveEnvRT = this.carPmremGen.fromCubemap(rt.texture, this.carLiveEnvRT);
      }
    }
  } catch (err) {
    console.warn('Disabling live car CubeCamera after error:', err);
    this.liveReflEnabled = false;
  } finally {
    for (let i = 0; i < hideList.length; i++) if (hideList[i]) hideList[i].visible = prevVis[i];
    rnd.toneMapping = prevTM;
    rnd.shadowMap.autoUpdate = prevSh;
    rnd.xr.enabled = prevXr;
    rnd.setRenderTarget(prevRT, prevFace, prevMip);
  }
}
initPostFX(){
  this.postRT = null; this.postScene = null; this.postCam = null; this.postMat = null;
  if (T4 || Y || E4 || !this.renderer || !this.renderer.capabilities || !this.renderer.capabilities.isWebGL2) return;
  try {
    const pw = Math.max(1, Math.round(window.innerWidth * this.currentDpr));
    const ph = Math.max(1, Math.round(window.innerHeight * this.currentDpr));
    const rt = new dr(pw, ph, {
      type: 1016,
      depthBuffer: true,
      stencilBuffer: false,
      samples: 4,
      minFilter: 1006,
      magFilter: 1006,
      generateMipmaps: false
    });
    rt.texture.colorSpace = '';
    const pMat = new Cf({
      depthTest: false,
      depthWrite: false,
      toneMapped: true,
      uniforms: {
        tDiffuse: { value: rt.texture },
        uTexel: { value: new U(1 / pw, 1 / ph) },
        uSharp: { value: 0.62 },
        uBloom: { value: 0.26 }
      },
      vertexShader: `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = vec4(position.xy, 0.0, 1.0);
        }
      `,
      fragmentShader: `
        uniform sampler2D tDiffuse;
        uniform vec2 uTexel;
        uniform float uSharp;
        uniform float uBloom;
        varying vec2 vUv;

        // Perceptual AgX Filmic display color (exact built-in Rec.2020 AgX -> sRGB)
        vec3 toDisplay(vec3 hdr) {
          vec3 mapped = max(toneMapping(max(hdr, vec3(0.0))), vec3(0.0));
          return pow(mapped, vec3(1.0 / 2.2));
        }

        // Soft-knee HDR optical bloom extractor (> 1.15 linear HDR only: sun, water glints, LED brake lights!)
        vec3 bloomKnee(vec3 c) {
          vec3 hi = max(c - vec3(1.32), vec3(0.0));
          return hi / (vec3(1.0) + hi * 0.42);
        }

        void main() {
          vec3 hdrC = texture2D(tDiffuse, vUv).rgb;
          vec3 hdrN = texture2D(tDiffuse, vUv + vec2(0.0,  uTexel.y)).rgb;
          vec3 hdrS = texture2D(tDiffuse, vUv + vec2(0.0, -uTexel.y)).rgb;
          vec3 hdrE = texture2D(tDiffuse, vUv + vec2( uTexel.x, 0.0)).rgb;
          vec3 hdrW = texture2D(tDiffuse, vUv + vec2(-uTexel.x, 0.0)).rgb;

          // 1. True HDR Optical Lens Bloom (ForzaTech / RAGE 9 silky sunset & LED glow)
          vec3 bloom = vec3(0.0);
          if (uBloom > 0.001) {
            vec2 o1 = uTexel * 2.5;
            vec2 o2 = uTexel * 6.0;
            vec3 b0 = texture2D(tDiffuse, vUv + vec2( o1.x,  0.0)).rgb;
            vec3 b1 = texture2D(tDiffuse, vUv + vec2(-o1.x,  0.0)).rgb;
            vec3 b2 = texture2D(tDiffuse, vUv + vec2( 0.0,  o1.y)).rgb;
            vec3 b3 = texture2D(tDiffuse, vUv + vec2( 0.0, -o1.y)).rgb;
            vec3 b4 = texture2D(tDiffuse, vUv + vec2( o2.x * 0.707,  o2.y * 0.707)).rgb;
            vec3 b5 = texture2D(tDiffuse, vUv + vec2(-o2.x * 0.707,  o2.y * 0.707)).rgb;
            vec3 b6 = texture2D(tDiffuse, vUv + vec2( o2.x * 0.707, -o2.y * 0.707)).rgb;
            vec3 b7 = texture2D(tDiffuse, vUv + vec2(-o2.x * 0.707, -o2.y * 0.707)).rgb;
            bloom = (bloomKnee(b0) + bloomKnee(b1) + bloomKnee(b2) + bloomKnee(b3)) * 0.165
                  + (bloomKnee(b4) + bloomKnee(b5) + bloomKnee(b6) + bloomKnee(b7)) * 0.085;
            hdrC += bloom * uBloom;
          }

          // 2. Rec.2020 AgX Filmic Tone Mapping
          vec3 c  = toDisplay(hdrC);
          vec3 cn = toDisplay(hdrN + bloom * uBloom);
          vec3 cs = toDisplay(hdrS + bloom * uBloom);
          vec3 ce = toDisplay(hdrE + bloom * uBloom);
          vec3 cw = toDisplay(hdrW + bloom * uBloom);

          // 3. AMD FidelityFX CAS (Contrast-Adaptive Sharpening in perceptual space -> 4K HD edge clarity, ZERO halos!)
          if (uSharp > 0.001) {
            vec3 mn = min(c, min(min(cn, cs), min(ce, cw)));
            vec3 mx = max(c, max(max(cn, cs), max(ce, cw)));
            float lMin = min(mn.r, min(mn.g, mn.b));
            float lMax = max(mx.r, max(mx.g, mx.b));
            float amp = clamp(min(lMin, 1.0 - lMax) / max(lMax, 1e-4), 0.0, 1.0);
            float w = -sqrt(amp) * (0.145 * uSharp);
            vec3 sharp = (c + (cn + cs + ce + cw) * w) / (1.0 + 4.0 * w);
            c = clamp(sharp, mn * 0.94, mx * 1.03);
          }

          // 4. Forza Horizon 6 / GTA 6 Cinematic Color Grading:
          //    (a) Crisp Deep Black Anchor + Delicate Filmic S-Curve Contrast (kills milky WebGL shadows!)
          c = max((c - vec3(0.011)) * 1.045, vec3(0.0));
          vec3 scurve = c * c * (3.0 - 2.0 * c);
          c = mix(c, scurve, 0.22);
          float tone = dot(c, vec3(0.2126, 0.7152, 0.0722));
          c *= mix(vec3(0.95, 0.99, 1.05), vec3(1.05, 1.005, 0.94), smoothstep(0.18, 0.82, tone));

          //    (b) Selective Micro-Vibrance (+10% on muted hues, protects vivid reds/greens from clipping!)
          float luma = dot(c, vec3(0.2126, 0.7152, 0.0722));
          float maxCh = max(c.r, max(c.g, c.b));
          float minCh = min(c.r, min(c.g, c.b));
          float sat = maxCh - minCh;
          c = mix(vec3(luma), c, 1.0 + 0.105 * (1.0 - sat));

          //    (c) Golden-Hour Cinematic Split-Toning (cool clean shadows + sunlit warm ivory highlights!)
          float hiW = smoothstep(0.35, 0.88, luma);
          float shW = 1.0 - smoothstep(0.05, 0.42, luma);
          c *= mix(vec3(1.0), vec3(0.978, 0.994, 1.022), shW * 0.55);
          c *= mix(vec3(1.0), vec3(1.022, 1.006, 0.985), hiW * 0.50);

          //    (d) Subtle 35mm Cinema Optical Lens Vignette
          vec2 vPos = (vUv - 0.5) * vec2(1.42, 1.0);
          float vig = 1.0 - dot(vPos, vPos) * 0.145;
          c *= clamp(vig, 0.82, 1.0);

          //    (e) Interleaved Gradient Noise Dithering (eliminates 8-bit sky gradient banding!)
          float dither = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) - 0.5;
          c += dither / 255.0;

          gl_FragColor = vec4(clamp(c, 0.0, 1.0), 1.0);
        }
      `
    });
    const pScene = new Ci();
    const pCam = new Em(-1, 1, 1, -1, 0, 1);
    const pQuad = new q(new pf(2, 2), pMat);
    pQuad.frustumCulled = false;
    pScene.add(pQuad);
    this.postRT = rt;
    this.postScene = pScene;
    this.postCam = pCam;
    this.postMat = pMat;
  } catch (err) {
    console.warn('PostFX fallback to direct AgX render:', err);
    this.postRT = null;
  }
}
resizePostFX(){
  if (!this.postRT || !this.postMat) return;
  const pw = Math.max(1, Math.round(window.innerWidth * this.currentDpr));
  const ph = Math.max(1, Math.round(window.innerHeight * this.currentDpr));
  this.postRT.setSize(pw, ph);
  this.postMat.uniforms.uTexel.value.set(1 / pw, 1 / ph);
}
renderFrame(){
  // Staggered live 128x128 car reflection update (2 faces/frame -> PMREM every 4 frames!)
  if (this.updateCarLiveReflections) this.updateCarLiveReflections();
  // Smooth live FPS governor on low-end GPUs
  if (E4 && this.loaded && this.renderer) {
    const nowMs = performance.now();
    if (this._rfPrev) {
      const fdt = Math.min(0.1, (nowMs - this._rfPrev) * 0.001);
      this._emaFdt = this._emaFdt ? (this._emaFdt * 0.92 + fdt * 0.08) : fdt;
      this._govT = (this._govT || 0) + fdt;
      if (this._govT > 1.2) {
        this._govT = 0;
        const fps = 1 / Math.max(0.005, this._emaFdt);
        if (false && this.currentDpr > this.minDpr + 0.02) {
          this.currentDpr = Math.max(this.minDpr, +(this.currentDpr - 0.08).toFixed(2));
          this.renderer.setPixelRatio(this.currentDpr);
        } else if (fps > 55 && this.currentDpr < this.maxDpr - 0.02) {
          this.currentDpr = Math.min(this.maxDpr, +(this.currentDpr + 0.05).toFixed(2));
          this.renderer.setPixelRatio(this.currentDpr);
        }
      }
    }
    this._rfPrev = nowMs;
  }
  if (this.postRT && this.postScene && this.postCam) {
    this.renderer.setRenderTarget(this.postRT);
    this.renderer.render(this.scene, this.camera);
    this.renderer.setRenderTarget(null);
    this.renderer.render(this.postScene, this.postCam);
  } else {
    this.renderer.render(this.scene, this.camera);
  }
}
applyGraphicsQuality(level, showNotice = false){
  const q = (level === 'low' || level === 'medium' || level === 'high') ? level : 'high';
  this.quality = q;
  try { localStorage.setItem('bmw_gfx_quality', q); } catch {}
  const devDpr = window.devicePixelRatio || 1;
  const presets = {
    high: {
      dpr: E4 ? 1.0 : Math.max(1, Math.min(devDpr, 1.35)),
      minDpr: E4 ? 0.82 : 1.0,
      shadows: !T4, shadowEvery: E4 ? 3 : 2,
      sceneryDist: E4 ? -245 : -320, guardrailDist: E4 ? -295 : -380, chunkMin: E4 ? -480 : -620, density: E4 ? 0.72 : 0.88,
      clearcoat: 1.0, sharp: 0.60, bloom: 0.15, wetStr: 1.0, liveRefl: true, liveReflEvery: 1
    },
    medium: {
      dpr: E4 ? 0.88 : Math.max(1, Math.min(devDpr, 1.1)),
      minDpr: E4 ? 0.75 : 0.9,
      shadows: !T4, shadowEvery: 4,
      sceneryDist: -200, guardrailDist: -240, chunkMin: -440, density: 0.52,
      clearcoat: 0.68, sharp: 0.46, bloom: 0.08, wetStr: 0.82, liveRefl: true, liveReflEvery: 2
    },
    low: {
      dpr: E4 ? 0.78 : 1.0,
      minDpr: 0.72,
      shadows: false, shadowEvery: 6,
      sceneryDist: -160, guardrailDist: -195, chunkMin: -380, density: 0.35,
      clearcoat: 0.06, sharp: 0.30, bloom: 0.0, wetStr: 0.45, liveRefl: false, liveReflEvery: 4
    }
  };
  const cfg = presets[q];
  this.minDpr = cfg.minDpr ?? cfg.dpr;
  this.maxDpr = cfg.dpr;
  if (this.renderer && this.currentDpr !== cfg.dpr) {
    this.currentDpr = cfg.dpr;
    this.renderer.setPixelRatio(cfg.dpr);
  } else {
    this.currentDpr = cfg.dpr;
  }
  this.resizePostFX();
  if (this.postMat) {
    this.postMat.uniforms.uSharp.value = cfg.sharp;
    this.postMat.uniforms.uBloom.value = cfg.bloom;
  }
  if (this.env && this.env.setQuality) {
    this.env.setQuality(cfg);
    if (this.loaded) this.env.update(this.travel, performance.now() * 0.001);
  }
  this.shadowsActive = cfg.shadows;
  this.shadowEvery = cfg.shadowEvery;
  for (const m of this.shadowCasters) m.castShadow = cfg.shadows;
  if (this.renderer) this.renderer.shadowMap.needsUpdate = true;
  if (this.paintMat && 'clearcoat' in this.paintMat) {
    this.paintMat.clearcoat = T4 ? 0 : cfg.clearcoat;
  }
  this.liveReflEnabled = !!cfg.liveRefl && !T4 && !Y;
  this.liveReflEvery = cfg.liveReflEvery || 1;
  if (this.liveEnvMats && this.skyRig) {
    const targetEnv = (this.liveReflEnabled && this.carLiveEnvRT) ? this.carLiveEnvRT.texture : this.skyRig.envMap;
    for (const m of this.liveEnvMats) {
      if (m.envMap !== targetEnv) { m.envMap = targetEnv; m.needsUpdate = true; }
    }
  }
  if (showNotice && this.hud) {
    this.hud.showToast('GRAPHICS: ' + q.toUpperCase());
  }
}
suspend(dt){
  if(!this.loaded)return;
  const H=0.55;
  if(!this.bodyG){
    const keep=new Set();
    for(const w of this.wheels){keep.add(w.pivot);if(w.steerPivot)keep.add(w.steerPivot);}
    const g=new mi(); g.position.y=H;
    for(const c of [...this.car.children]){
      if(keep.has(c)||c.isLight||(c.geometry&&c.geometry.type==='PlaneGeometry'&&c.geometry.parameters.width>1.5))continue;
      g.add(c); c.position.y-=H; c.updateMatrix();
    }
    this.car.add(g); this.bodyG=g; this.bump=0; this.bumpVel=0;
  }
  dt=Math.min(dt,1/30);
  const k=Math.min(Math.abs(this.v)/30,1), d=this.travel;
  const road=(Math.sin(d*1.7)*0.6+Math.sin(d*4.3)*0.4)*0.008*k;
  this.bumpVel+=((road-this.bump)*130-this.bumpVel*13)*dt;
  this.bump+=this.bumpVel*dt;
  const g=this.bodyG;
  g.position.y=H+Math.max(-0.05,Math.min(0.035,this.heave+this.bump));
  g.rotation.x=this.dive*0.4*Math.cos(v4);
  g.rotation.z=this.lean*1.2;
}
loadBMWModel(){
const dracoLoader = new Z8();
dracoLoader.setDecoderPath('./draco/');
const gltfLoader = new xy();
gltfLoader.setDRACOLoader(dracoLoader);
gltfLoader.load('./models/bmw_m4_isle_of_man_green-v1.glb', (gltf) => {
  dracoLoader.dispose();
  const root = gltf.scene;
  this.car.position.set(0, 0, 0);
  this.car.rotation.set(0, 0, 0);
  this.car.add(root);
  this.car.updateMatrixWorld(true);

  const splitMesh = (mesh, classify, dedup = false) => {
    const geom = mesh.geometry;
    const posAttr = geom.attributes.position;
    if (!posAttr) return {};
    const normAttr = geom.attributes.normal;
    const uvAttr = geom.attributes.uv;
    const idxAttr = geom.index;
    const triCount = idxAttr ? (idxAttr.count / 3) | 0 : (posAttr.count / 3) | 0;
    const matW = mesh.matrixWorld;
    const buckets = new Map();
    const seenFaces = dedup ? new Set() : null;
    const va = new W(), vb = new W(), vc = new W();
    for (let f = 0; f < triCount; f++) {
      const i0 = idxAttr ? idxAttr.getX(f * 3) : f * 3;
      const i1 = idxAttr ? idxAttr.getX(f * 3 + 1) : f * 3 + 1;
      const i2 = idxAttr ? idxAttr.getX(f * 3 + 2) : f * 3 + 2;
      va.fromBufferAttribute(posAttr, i0).applyMatrix4(matW);
      vb.fromBufferAttribute(posAttr, i1).applyMatrix4(matW);
      vc.fromBufferAttribute(posAttr, i2).applyMatrix4(matW);
      const cx = (va.x + vb.x + vc.x) / 3;
      const cy = (va.y + vb.y + vc.y) / 3;
      const cz = (va.z + vb.z + vc.z) / 3;
      const maxAbsX = Math.max(Math.abs(va.x), Math.abs(vb.x), Math.abs(vc.x));
      const u = uvAttr ? (uvAttr.getX(i0) + uvAttr.getX(i1) + uvAttr.getX(i2)) / 3 : 0;
      if (dedup) {
        const ux = vb.x - va.x, uy = vb.y - va.y, uz = vb.z - va.z;
        const vx = vc.x - va.x, vy = vc.y - va.y, vz = vc.z - va.z;
        const crx = uy * vz - uz * vy, cry = uz * vx - ux * vz, crz = ux * vy - uy * vx;
        const area2 = crx * crx + cry * cry + crz * crz;
        if (area2 < 1e-14) continue;
        const fk = Math.round(cx * 500) + '|' + Math.round(cy * 500) + '|' + Math.round(cz * 500) + '|' + Math.round(Math.sqrt(area2) * 5e4) + '|' + Math.round(u * 32);
        if (seenFaces.has(fk)) continue;
        seenFaces.add(fk);
      }
      const key = classify(cx, cy, cz, u, maxAbsX);
      if (!key) continue;
      let arr = buckets.get(key);
      if (!arr) { arr = []; buckets.set(key, arr); }
      arr.push(i0, i1, i2);
    }
    const out = {};
    const vCount = posAttr.count;
    for (const [key, triIdx] of buckets.entries()) {
      const remap = new Int32Array(vCount);
      remap.fill(-1);
      const newIndices = new Uint32Array(triIdx.length);
      let nextV = 0;
      for (let k = 0; k < triIdx.length; k++) {
        const oldI = triIdx[k];
        let ni = remap[oldI];
        if (ni === -1) { ni = nextV++; remap[oldI] = ni; }
        newIndices[k] = ni;
      }
      const pArr = new Float32Array(nextV * 3);
      const nArr = normAttr ? new Float32Array(nextV * 3) : null;
      const uArr = uvAttr ? new Float32Array(nextV * 2) : null;
      for (let oldI = 0; oldI < vCount; oldI++) {
        const ni = remap[oldI];
        if (ni === -1) continue;
        pArr[ni * 3] = posAttr.getX(oldI);
        pArr[ni * 3 + 1] = posAttr.getY(oldI);
        pArr[ni * 3 + 2] = posAttr.getZ(oldI);
        if (nArr) {
          nArr[ni * 3] = normAttr.getX(oldI);
          nArr[ni * 3 + 1] = normAttr.getY(oldI);
          nArr[ni * 3 + 2] = normAttr.getZ(oldI);
        }
        if (uArr) {
          uArr[ni * 2] = uvAttr.getX(oldI);
          uArr[ni * 2 + 1] = uvAttr.getY(oldI);
        }
      }
      const g2 = new vo();
      g2.setAttribute('position', new no(pArr, 3));
      if (nArr) g2.setAttribute('normal', new no(nArr, 3));
      else g2.computeVertexNormals();
      if (uArr) g2.setAttribute('uv', new no(uArr, 2));
      g2.setIndex(new no(newIndices, 1));
      g2.computeBoundingBox();
      g2.computeBoundingSphere();
      const m2 = new q(g2, mesh.material);
      m2.name = mesh.name + '_' + key;
      m2.position.copy(mesh.position);
      m2.quaternion.copy(mesh.quaternion);
      m2.scale.copy(mesh.scale);
      mesh.parent.add(m2);
      m2.updateMatrixWorld(true);
      out[key] = m2;
    }
    mesh.removeFromParent();
    geom.dispose();
    return out;
  };

  const rawMeshes = [];
  root.traverse((obj) => { if (obj.isMesh && !obj.isInstancedMesh) rawMeshes.push(obj); });
  for (const m of rawMeshes) {
    if (/chassis/i.test(m.name)) {
      const cleaned = splitMesh(m, (_cx, _cy, _cz, _u, maxAbsX) => (maxAbsX > 1.8 ? null : 'clean'), true);
      if (cleaned.clean) cleaned.clean.name = m.name;
    }
  }
  this.car.updateMatrixWorld(true);

  const carBox = new da();
  root.traverse((obj) => {
    if (!obj.isMesh || obj.isInstancedMesh) return;
    carBox.expandByObject(obj);
  });
  const carSizeZ = carBox.getSize(new W()).z;
  const normScale = 5 / (carSizeZ || 1);
  root.scale.setScalar(normScale);
  this.car.updateMatrixWorld(true);
  const normBox = new da();
  root.traverse((obj) => {
    if (!obj.isMesh || obj.isInstancedMesh) return;
    normBox.expandByObject(obj);
  });
  const normCenter = normBox.getCenter(new W());
  root.position.set(-normCenter.x, -normBox.min.y, -normCenter.z);
  this.car.updateMatrixWorld(true);

  const maxAniso = Math.min(this.renderer.capabilities.getMaxAnisotropy(), Y || E4 ? 4 : 8);
  const allMeshes = [];
  const fixedPaletteTex = new Set();
  // Procedural seamless metallic micro-flake tangent-space normal map (tiled 100x, normalScale 0.03)
  const flakeNormalTex = (() => {
    const sz = 128, cv = document.createElement('canvas');
    cv.width = sz; cv.height = sz;
    const ctx = cv.getContext('2d');
    const img = ctx.createImageData(sz, sz);
    const data = img.data;
    let seed = 948271;
    const rnd = () => { seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0; return seed / 4294967296; };
    for (let i = 0; i < sz * sz; i++) {
      // Sparse sharp metallic paint flake orientations suspended in basecoat
      const isFlake = rnd() > 0.32;
      const nx = isFlake ? (rnd() * 2 - 1) * 0.42 : (rnd() * 2 - 1) * 0.06;
      const ny = isFlake ? (rnd() * 2 - 1) * 0.42 : (rnd() * 2 - 1) * 0.06;
      const nz = Math.sqrt(Math.max(0.05, 1.0 - nx * nx - ny * ny));
      const p = i * 4;
      data[p]     = Math.round((nx * 0.5 + 0.5) * 255);
      data[p + 1] = Math.round((ny * 0.5 + 0.5) * 255);
      data[p + 2] = Math.round((nz * 0.5 + 0.5) * 255);
      data[p + 3] = 255;
    }
    ctx.putImageData(img, 0, 0);
    const tx = new iu(cv);
    tx.colorSpace = '';
    tx.wrapS = u; tx.wrapT = u;
    tx.repeat.set(100, 100);
    tx.generateMipmaps = true;
    tx.minFilter = v; tx.magFilter = g;
    tx.anisotropy = Math.min(4, maxAniso);
    tx.needsUpdate = true;
    return tx;
  })();

  // Procedural subtle 2x2 diagonal carbon-fiber weave bump map for rear diffuser
  const carbonBumpTex = (() => {
    const sz = 64, cv = document.createElement('canvas');
    cv.width = sz; cv.height = sz;
    const ctx = cv.getContext('2d');
    const cell = 8;
    for (let y = 0; y < sz; y += cell) {
      for (let x = 0; x < sz; x += cell) {
        const phase = ((x / cell) + (y / cell)) & 3;
        const lum = phase < 2 ? 168 : 88;
        ctx.fillStyle = `rgb(${lum},${lum},${lum})`;
        ctx.fillRect(x, y, cell, cell);
        ctx.fillStyle = phase < 2 ? 'rgb(205,205,205)' : 'rgb(64,64,64)';
        ctx.fillRect(x + 1, y + 1, cell - 2, cell / 2);
      }
    }
    const tx = new iu(cv);
    tx.colorSpace = '';
    tx.wrapS = u; tx.wrapT = u;
    tx.repeat.set(28, 28);
    tx.anisotropy = Math.min(4, maxAniso);
    tx.needsUpdate = true;
    return tx;
  })();

  this.liveEnvMats = [];
  const cleanPaintMat = new Ef({
    color: 0x054a34,
    metalness: 0.8,
    roughness: 0.22,
    clearcoat: T4 ? 0 : (this.quality === 'low' ? 0.06 : this.quality === 'medium' ? 0.68 : 1.0),
    clearcoatRoughness: 0.04,
    ior: 1.54,
    normalMap: flakeNormalTex,
    normalScale: new U(0.03, 0.03),
    envMap: this.skyRig.envMap,
    envMapIntensity: 1.35,
    side: 2
  });
  cleanPaintMat.name = 'BMW_IsleOfManGreen_Metallic';
  cleanPaintMat.onBeforeCompile = (sh) => {
    sh.fragmentShader = sh.fragmentShader.replace(
      '#include <color_fragment>',
      `#include <color_fragment>
      {
        // Authentic Isle of Man Green deep forest core -> emerald-gold sunlit metallic flop
        vec3 vwDir = normalize(vViewPosition);
        float flop = pow(1.0 - clamp(abs(dot(normalize(vNormal), vwDir)), 0.0, 1.0), 2.3);
        vec3 deepEmerald = vec3(0.006, 0.072, 0.048);
        vec3 sunlitTeal  = vec3(0.022, 0.245, 0.158);
        diffuseColor.rgb = mix(diffuseColor.rgb * 0.92 + deepEmerald * 0.16, sunlitTeal, flop * 0.40);
      }`
    );
  };
  cleanPaintMat.customProgramCacheKey = () => 'bmw_iomg_forza6_microflake_v1';
  this.liveEnvMats.push(cleanPaintMat);

  // Satin dark-grey / carbon rear diffuser & lower aero trim
  const diffuserCarbonMat = new Tf({
    color: 0x202328,
    roughness: 0.45,
    metalness: 0.2,
    bumpMap: carbonBumpTex,
    bumpScale: 0.008,
    envMap: this.skyRig.envMap,
    envMapIntensity: 1.12,
    side: 2
  });
  diffuserCarbonMat.name = 'BMW_SatinCarbon_Diffuser';
  this.liveEnvMats.push(diffuserCarbonMat);

  // Polished dark chrome quad exhaust tips
  const darkChromeExhaustMat = new Tf({
    color: 0x4e545e,
    metalness: 0.95,
    roughness: 0.15,
    envMap: this.skyRig.envMap,
    envMapIntensity: 1.65,
    side: 2
  });
  darkChromeExhaustMat.name = 'BMW_DarkChrome_Exhaust';
  this.liveEnvMats.push(darkChromeExhaustMat);

  // Satin obsidian exterior trim
  const satinTrimMat = new Tf({
    color: 0x181b20,
    roughness: 0.42,
    metalness: 0.24,
    envMap: this.skyRig.envMap,
    envMapIntensity: 1.05,
    side: 2
  });
  satinTrimMat.name = 'BMW_SatinObsidian_Trim';
  this.paintMat = cleanPaintMat;

  root.traverse((obj) => {
    if (!obj.isMesh) return;
    allMeshes.push(obj);
    const mat = obj.material;
    if (!mat || Array.isArray(mat)) return;

    for (const tex of [mat.map, mat.normalMap, mat.roughnessMap, mat.metalnessMap, mat.aoMap, mat.emissiveMap]) {
      if (!tex) continue;
      const img = tex.image;
      const isTinyPalette = (img && (img.height <= 8 || img.width <= 64)) || /palette/i.test(tex.name || '');
      if (isTinyPalette) {
        if (!fixedPaletteTex.has(tex)) {
          fixedPaletteTex.add(tex);
          tex.generateMipmaps = false;
          tex.minFilter = 1003;
          tex.magFilter = 1003;
          tex.anisotropy = 1;
          tex.needsUpdate = true;
        }
      } else {
        tex.anisotropy = maxAniso;
        tex.needsUpdate = true;
      }
    }

    if (/paint/i.test(obj.name) || mat.name === 'PaletteMaterial003') {
      obj.material = cleanPaintMat;
    } else if (/glass|backlight/i.test(obj.name) || mat.name === 'PaletteMaterial001') {
      mat.envMap = this.skyRig.envMap;
      mat.envMapIntensity = 1.45;
    } else if (/tire|pzero/i.test(obj.name)) {
      mat.envMap = this.skyRig.envMap;
      mat.envMapIntensity = 0.48;
      mat.roughness = 0.88;
      mat.metalness = 0.04;
      mat.side = 0;
    } else {
      mat.envMap = this.skyRig.envMap;
      mat.envMapIntensity = 0.88;
    }
  });

  const tireMesh = allMeshes.find((m) => !m.isInstancedMesh && /tire|pzero/i.test(m.name));
  const wheelMeta = {
    FL: { front: true, min: new W(1e9, 1e9, 1e9), max: new W(-1e9, -1e9, -1e9), cnt: 0, center: new W(0.84, 0.365, 1.595) },
    RL: { front: false, min: new W(1e9, 1e9, 1e9), max: new W(-1e9, -1e9, -1e9), cnt: 0, center: new W(0.84, 0.365, -1.38) },
    FR: { front: true, min: new W(1e9, 1e9, 1e9), max: new W(-1e9, -1e9, -1e9), cnt: 0, center: new W(-0.84, 0.365, 1.62) },
    RR: { front: false, min: new W(1e9, 1e9, 1e9), max: new W(-1e9, -1e9, -1e9), cnt: 0, center: new W(-0.84, 0.365, -1.355) }
  };
  if (tireMesh && tireMesh.geometry.attributes.position) {
    const tp = tireMesh.geometry.attributes.position;
    const tv = new W();
    for (let i = 0; i < tp.count; i++) {
      tv.fromBufferAttribute(tp, i).applyMatrix4(tireMesh.matrixWorld);
      const wk = (tv.z >= 0 ? 'F' : 'R') + (tv.x >= 0 ? 'L' : 'R');
      const wm = wheelMeta[wk];
      wm.min.min(tv); wm.max.max(tv); wm.cnt++;
    }
    for (const wm of Object.values(wheelMeta)) {
      if (wm.cnt > 0) wm.center.addVectors(wm.min, wm.max).multiplyScalar(0.5);
    }
  }

  const wheelPivots = {};
  for (const [wk, wm] of Object.entries(wheelMeta)) {
    const pivot = new mi();
    pivot.name = 'BMW_Wheel_' + wk;
    pivot.position.copy(wm.center);
    pivot.rotation.order = 'YXZ';
    this.car.add(pivot);
    pivot.updateMatrixWorld(true);
    let steerPivot = null;
    if (wm.front) {
      steerPivot = new mi();
      steerPivot.name = 'BMW_SteerOnly_' + wk;
      steerPivot.position.copy(wm.center);
      steerPivot.rotation.order = 'YXZ';
      this.car.add(steerPivot);
      steerPivot.updateMatrixWorld(true);
    }
    wheelPivots[wk] = { pivot, steerPivot, front: wm.front, center: wm.center };
    this.wheels.push({ pivot, steerPivot, front: wm.front });
  }

  const badgeMesh = allMeshes.find((m) => !m.isInstancedMesh && /bumper_F.*badge/i.test(m.name));
  const swCenter = new W(0.394, 0.968, 0.352);
  if (badgeMesh && badgeMesh.geometry.attributes.position) {
    const bp = badgeMesh.geometry.attributes.position;
    const bv = new W(), sum = new W();
    let cnt = 0;
    for (let i = 0; i < bp.count; i++) {
      bv.fromBufferAttribute(bp, i).applyMatrix4(badgeMesh.matrixWorld);
      if (bv.x > 0.22 && bv.x < 0.56 && bv.y > 0.78 && bv.y < 1.15 && bv.z > 0.12 && bv.z < 0.50) {
        sum.add(bv); cnt++;
      }
    }
    if (cnt > 0) {
      sum.divideScalar(cnt);
      swCenter.set(sum.x, sum.y + 0.002, sum.z + 0.036);
    }
  }
  const swTilt = 0.396;
  const swCos = Math.cos(swTilt), swSin = Math.sin(swTilt);
  const isInSteeringWheel = (cx, cy, cz) => {
    const dx = cx - swCenter.x, dy = cy - swCenter.y, dz = cz - swCenter.z;
    if (dx * dx + dy * dy + dz * dz > 0.215 * 0.215) return false;
    const planeDist = dz * swCos - dy * swSin;
    return planeDist > -0.095 && planeDist < 0.088;
  };
  const findWheelKey = (cx, cy, cz, maxR, maxDx = 0.21) => {
    for (const [wk, wp] of Object.entries(wheelPivots)) {
      if (Math.abs(cx - wp.center.x) < maxDx) {
        const r = Math.hypot(cy - wp.center.y, cz - wp.center.z);
        if (r < maxR) return wk;
      }
    }
    return null;
  };

  const swHolder = new mi();
  swHolder.name = 'BMW_SteeringHolder';
  swHolder.position.copy(swCenter);
  swHolder.rotation.x = swTilt;
  const swSpin = new mi();
  swSpin.name = 'BMW_SteeringWheel';
  swHolder.add(swSpin);
  this.car.add(swHolder);
  swHolder.updateMatrixWorld(true);
  this.steeringWheel = swSpin;
  const swParts = [];
  const mirrorHeavySkip = [];

  const wheelRimRadius = 0.302 * normScale;
  const wheelBlackRadius = 0.362 * normScale;

  for (const m of allMeshes) {
    if (m.isInstancedMesh) {
      const mat4 = new G(), posV = new W();
      const isDisc = /brakedisc/i.test(m.name);
      const seen = new Set();
      for (let idx = 0; idx < m.count; idx++) {
        m.getMatrixAt(idx, mat4);
        posV.setFromMatrixPosition(mat4).applyMatrix4(m.matrixWorld);
        let bestK = null, bestD = 1e9;
        for (const [wk, wp] of Object.entries(wheelPivots)) {
          const d = posV.distanceTo(wp.center);
          if (d < bestD) { bestD = d; bestK = wk; }
        }
        if (!bestK || bestD > 0.45) continue;
        const dedupKey = bestK + '_' + (m.name || '');
        if (seen.has(dedupKey)) continue;
        seen.add(dedupKey);
        const single = new q(m.geometry, m.material);
        single.name = (m.name || 'brake') + '_' + bestK;
        const comb = new G().multiplyMatrices(m.matrix, mat4);
        comb.decompose(single.position, single.quaternion, single.scale);
        single.castShadow = false;
        m.parent.add(single);
        single.updateMatrixWorld(true);
        const wp = wheelPivots[bestK];
        if (isDisc) wp.pivot.attach(single);
        else if (wp.steerPivot) wp.steerPivot.attach(single);
        mirrorHeavySkip.push(single);
        this.extOnlyMeshes.push(single);
      }
      m.removeFromParent();
      continue;
    }

    if (/glass|backlight/i.test(m.name)) {
      const parts = splitMesh(m, (_cx, cy, cz, u) => {
        if (u > 0.5 && cz < -1.8) return 'TAIL_RED';
        if (cz > 1.55) return 'HEAD_GLASS';
        if (cz < -1.85 && cy < 1.12) return 'REAR_CLEAR';
        return 'CABIN_GLASS';
      });
      if (parts.CABIN_GLASS) {
        const gm = new Ef({
          color: 0x050708, opacity: 0.62, transparent: true,
          roughness: 0.02, metalness: 0.1,
          clearcoat: T4 ? 0 : 1.0, clearcoatRoughness: 0.02,
          ior: 1.52,
          depthWrite: false, envMap: this.skyRig.envMap, envMapIntensity: 1.8, side: 2
        });
        parts.CABIN_GLASS.material = gm;
        parts.CABIN_GLASS.castShadow = false;
        this.glassMeshes.push(parts.CABIN_GLASS);
        this.liveEnvMats.push(gm);
      }
      if (parts.HEAD_GLASS) {
        const hm = new Ef({
          color: 0xeef5ff, opacity: 0.14, transparent: true,
          roughness: 0.03, metalness: 0.08,
          clearcoat: T4 ? 0 : 1.0, clearcoatRoughness: 0.02,
          depthWrite: false, envMap: this.skyRig.envMap, envMapIntensity: 1.45, side: 2
        });
        parts.HEAD_GLASS.material = hm;
        parts.HEAD_GLASS.castShadow = false;
        this.frontOnlyMeshes.push(parts.HEAD_GLASS);
      }
      if (parts.REAR_CLEAR) {
        const rm = new Ef({
          color: 0x1a0406, opacity: 0.18, transparent: true,
          roughness: 0.04, metalness: 0.1,
          depthWrite: false, envMap: this.skyRig.envMap, envMapIntensity: 1.25, side: 2
        });
        parts.REAR_CLEAR.material = rm;
        parts.REAR_CLEAR.castShadow = false;
        this.extOnlyMeshes.push(parts.REAR_CLEAR);
      }
      if (parts.TAIL_RED) {
        // Photo-matched BMW M4 G82 dark smoked-black upper housing + sharp glowing crimson lower L-blade!
        const tmMat = new Ef({
          color: 0x100204, emissive: 0xff0a0a, emissiveIntensity: 3.5,
          roughness: 0.04, metalness: 0.14,
          clearcoat: T4 ? 0 : 1.0, clearcoatRoughness: 0.025,
          envMap: this.skyRig.envMap, envMapIntensity: 1.65, toneMapped: true, side: 2
        });
        this.liveEnvMats.push(tmMat);
        tmMat.onBeforeCompile = (shader) => {
          shader.vertexShader = shader.vertexShader
            .replace('void main() {', 'varying vec3 vTailLoc;\nvoid main() {')
            .replace('#include <begin_vertex>', '#include <begin_vertex>\nvTailLoc = position;');
          shader.fragmentShader = shader.fragmentShader
            .replace('void main() {', 'varying vec3 vTailLoc;\nvoid main() {')
            .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
            {
              float hNorm = clamp((vTailLoc.z - 0.845) / 0.135, 0.0, 1.0);
              float ax = abs(vTailLoc.x);
              // Iconic BMW M4 G82 lower crimson L-blade wrapping smoothly up the outer corner (dark smoked upper lens!)
              float lCurveY = 0.20 + smoothstep(0.60, 0.82, ax) * 0.42;
              float lowerLBlade = exp(-pow((hNorm - lCurveY) / 0.11, 2.0));
              float outerWrap = exp(-pow((ax - 0.78) / 0.055, 2.0)) * smoothstep(0.18, 0.86, hNorm) * 0.95;
              float ledMask = clamp(0.04 + lowerLBlade * 1.35 + outerWrap, 0.04, 1.45);
              vec3 pureCrimson = vec3(1.0, 0.012, 0.022);
              totalEmissiveRadiance = emissive * pureCrimson * ledMask;
            }`);
        };
        tmMat.customProgramCacheKey = () => 'bmw_m4_g82_smoked_l_blade_v3';
        parts.TAIL_RED.material = tmMat;
        parts.TAIL_RED.castShadow = false;
        this.lampMat = tmMat;

        const tp = parts.TAIL_RED.geometry.attributes.position;
        if (tp) {
          const v = new W(), li = new W(), lo = new W(), ri = new W(), ro = new W();
          let nLI = 0, nLO = 0, nRI = 0, nRO = 0;
          let zLI = 1e9, zLO = 1e9, zRI = 1e9, zRO = 1e9, zMinAll = 1e9;
          parts.TAIL_RED.updateWorldMatrix(true, false);
          for (let g = 0; g < tp.count; g++) {
            v.fromBufferAttribute(tp, g).applyMatrix4(parts.TAIL_RED.matrixWorld);
            if (v.z < zMinAll) zMinAll = v.z;
            if (v.x < -0.58) { lo.add(v); if (v.z < zLO) zLO = v.z; nLO++; }
            else if (v.x < -0.15) { li.add(v); if (v.z < zLI) zLI = v.z; nLI++; }
            else if (v.x > 0.58) { ro.add(v); if (v.z < zRO) zRO = v.z; nRO++; }
            else if (v.x > 0.15) { ri.add(v); if (v.z < zRI) zRI = v.z; nRI++; }
          }
          if (nLI > 0 && nLO > 0 && nRI > 0 && nRO > 0) {
            li.divideScalar(nLI); lo.divideScalar(nLO); ri.divideScalar(nRI); ro.divideScalar(nRO);
            li.z = zLI; lo.z = zLO; ri.z = zRI; ro.z = zRO;
            const mid = new W(0, (li.y + ri.y) * 0.5, zMinAll);
            this.taillightFx.alignToCar(li, lo, ri, ro, mid, true);
          }
        }
      }
      continue;
    }

    if (/tire|pzero/i.test(m.name)) {
      const parts = splitMesh(m, (cx, _cy, cz) => (cz >= 0 ? 'F' : 'R') + (cx >= 0 ? 'L' : 'R'));
      for (const [wk, pm] of Object.entries(parts)) {
        pm.castShadow = this.shadowsActive;
        this.shadowCasters.push(pm);
        wheelPivots[wk].pivot.attach(pm);
        this.extOnlyMeshes.push(pm);
      }
      continue;
    }

    if (/bumper_F.*badge/i.test(m.name)) {
      const parts = splitMesh(m, (cx, cy, cz) => {
        if (Math.abs(cx) > 0.65 && cy < 0.72) return (cz >= 0 ? 'F' : 'R') + (cx >= 0 ? 'L' : 'R');
        if (isInSteeringWheel(cx, cy, cz)) return 'STEER';
        return 'BODY';
      });
      for (const wk of ['FL', 'RL', 'FR', 'RR']) {
        if (parts[wk]) { parts[wk].castShadow = false; wheelPivots[wk].pivot.attach(parts[wk]); mirrorHeavySkip.push(parts[wk]); this.extOnlyMeshes.push(parts[wk]); }
      }
      if (parts.STEER) { parts.STEER.castShadow = false; swParts.push(parts.STEER); }
      if (parts.BODY) { parts.BODY.castShadow = false; mirrorHeavySkip.push(parts.BODY); }
      continue;
    }

    if (/badge_comp/i.test(m.name)) {
      const parts = splitMesh(m, (cx, cy, cz) => (isInSteeringWheel(cx, cy, cz) ? 'STEER' : 'BODY'));
      if (parts.STEER) { parts.STEER.castShadow = false; swParts.push(parts.STEER); }
      if (parts.BODY) { parts.BODY.castShadow = false; mirrorHeavySkip.push(parts.BODY); }
      continue;
    }

    if (/body.*Black/i.test(m.name)) {
      const parts = splitMesh(m, (cx, cy, cz) => {
        const wk = findWheelKey(cx, cy, cz, wheelBlackRadius, 0.22);
        if (wk) return wk;
        if (isInSteeringWheel(cx, cy, cz)) return 'STEER';
        if (cz < -1.82 && cy < 0.62) return 'REAR_DIFFUSER';
        return 'BODY';
      });
      for (const wk of ['FL', 'RL', 'FR', 'RR']) {
        if (parts[wk]) { parts[wk].castShadow = false; wheelPivots[wk].pivot.attach(parts[wk]); this.extOnlyMeshes.push(parts[wk]); }
      }
      if (parts.STEER) { parts.STEER.castShadow = false; swParts.push(parts.STEER); }
      if (parts.REAR_DIFFUSER) { parts.REAR_DIFFUSER.material = diffuserCarbonMat; parts.REAR_DIFFUSER.castShadow = false; this.extOnlyMeshes.push(parts.REAR_DIFFUSER); }
      if (parts.BODY) { parts.BODY.material = satinTrimMat; parts.BODY.castShadow = false; }
      continue;
    }

    if (/chassis/i.test(m.name)) {
      const parts = splitMesh(m, (cx, cy, cz, u) => {
        const wk = findWheelKey(cx, cy, cz, wheelRimRadius, 0.22);
        if (wk) return wk;
        if (isInSteeringWheel(cx, cy, cz)) return 'STEER';
        if (cz > 1.85 && Math.abs(cx) > 0.36 && cy > 0.58 && cy < 0.86 && u > 0.51 && u < 0.58) return 'HEAD_DRL';
        if (cz > 0.52 && cz < 0.72 && cx > 0.20 && cx < 0.58 && cy > 0.90 && cy < 1.10 && u > 0.48 && u < 0.65) return 'DASH_SCREEN';
        if (cz > 1.72) return 'FRONT_ONLY';
        if (cz < -2.14 && cy > 0.20 && cy < 0.48 && Math.abs(cx) > 0.18 && Math.abs(cx) < 0.56) return 'EXHAUST_TIPS';
        if (cz < -1.85 && cy < 0.58) return 'REAR_DIFFUSER';
        if (cz < -1.85) return 'REAR_EXT';
        if (Math.abs(cx) < 0.78 && cz > -1.05 && cz < 0.82 && cy < 1.04) return 'CABIN_LOW';
        return 'BODY';
      });
      for (const wk of ['FL', 'RL', 'FR', 'RR']) {
        if (parts[wk]) {
          parts[wk].castShadow = false;
          wheelPivots[wk].pivot.attach(parts[wk]);
          mirrorHeavySkip.push(parts[wk]);
          this.extOnlyMeshes.push(parts[wk]);
        }
      }
      if (parts.STEER) { parts.STEER.castShadow = false; swParts.push(parts.STEER); }
      if (parts.HEAD_DRL) {
        const hMat = parts.HEAD_DRL.material.clone();
        hMat.emissive.setHex(0xffe9a8);
        hMat.emissiveIntensity = 2.4;
        hMat.toneMapped = false;
        parts.HEAD_DRL.material = hMat;
        parts.HEAD_DRL.castShadow = false;
        this.frontOnlyMeshes.push(parts.HEAD_DRL);
      }
      if (parts.DASH_SCREEN) {
        const dMat = parts.DASH_SCREEN.material.clone();
        dMat.emissive.setHex(0xd8ecff);
        dMat.emissiveIntensity = 0.85;
        parts.DASH_SCREEN.material = dMat;
        parts.DASH_SCREEN.castShadow = false;
        mirrorHeavySkip.push(parts.DASH_SCREEN);
        this.cabinLowMeshes.push(parts.DASH_SCREEN);
      }
      if (parts.FRONT_ONLY) {
        parts.FRONT_ONLY.castShadow = false;
        mirrorHeavySkip.push(parts.FRONT_ONLY);
        this.frontOnlyMeshes.push(parts.FRONT_ONLY);
      }
      if (parts.EXHAUST_TIPS) {
        parts.EXHAUST_TIPS.material = darkChromeExhaustMat;
        parts.EXHAUST_TIPS.castShadow = false;
        this.extOnlyMeshes.push(parts.EXHAUST_TIPS);
      }
      if (parts.REAR_DIFFUSER) {
        parts.REAR_DIFFUSER.material = diffuserCarbonMat;
        parts.REAR_DIFFUSER.castShadow = false;
        this.extOnlyMeshes.push(parts.REAR_DIFFUSER);
      }
      if (parts.REAR_EXT) {
        parts.REAR_EXT.castShadow = false;
        mirrorHeavySkip.push(parts.REAR_EXT);
        this.extOnlyMeshes.push(parts.REAR_EXT);
      }
      if (parts.CABIN_LOW) {
        parts.CABIN_LOW.castShadow = false;
        mirrorHeavySkip.push(parts.CABIN_LOW);
        this.cabinLowMeshes.push(parts.CABIN_LOW);
      }
      if (parts.BODY) {
        parts.BODY.castShadow = false;
        mirrorHeavySkip.push(parts.BODY);
      }
      continue;
    }

    if (/paint/i.test(m.name)) {
      m.castShadow = this.shadowsActive;
      this.shadowCasters.push(m);
      // Auto-measure exact rear trunk license plate recess and mount crisp metallic-framed PROTECT plate (Image 1 match!)
      if (!this.rearPlate && m.geometry && m.geometry.attributes.position) {
        const pp = m.geometry.attributes.position, pv = new W();
        m.updateWorldMatrix(true, false);
        let zRecess = 1e9, cntP = 0;
        for (let g = 0; g < pp.count; g++) {
          pv.fromBufferAttribute(pp, g).applyMatrix4(m.matrixWorld);
          if (Math.abs(pv.x) < 0.12 && pv.y > 0.64 && pv.y < 0.78 && pv.z < -1.8) {
            if (pv.z < zRecess) zRecess = pv.z;
            cntP++;
          }
        }
        if (cntP > 0) {
          const pCv = document.createElement('canvas');
          pCv.width = 512; pCv.height = 256;
          const px = pCv.getContext('2d');
          const bg = px.createLinearGradient(0, 0, 0, 256);
          bg.addColorStop(0, '#eef1f4'); bg.addColorStop(1, '#d8dde3');
          px.fillStyle = bg; px.fillRect(0, 0, 512, 256);
          px.strokeStyle = '#242930'; px.lineWidth = 14; px.strokeRect(10, 10, 492, 236);
          px.strokeStyle = '#9aa3ad'; px.lineWidth = 4; px.strokeRect(22, 22, 468, 212);
          px.fillStyle = '#5c6670';
          for (const [bx, by] of [[112, 42], [400, 42], [112, 214], [400, 214]]) {
            px.beginPath(); px.arc(bx, by, 7, 0, Math.PI * 2); px.fill();
          }
          px.fillStyle = '#182230';
          px.font = '800 106px "Arial Narrow", "Roboto Condensed", system-ui, sans-serif';
          px.textAlign = 'center'; px.textBaseline = 'middle';
          px.fillText('PROTECT', 256, 134);
          const pTex = new iu(pCv); pTex.colorSpace = yt; pTex.anisotropy = maxAniso; pTex.needsUpdate = true;
          const pMat = new Tf({ map: pTex, roughness: 0.3, metalness: 0.22, envMap: this.skyRig.envMap, envMapIntensity: 0.85 });
          const fMat = new Tf({ color: 0x16191e, roughness: 0.42, metalness: 0.55, envMap: this.skyRig.envMap, envMapIntensity: 0.85 });
          const plateGrp = new mi();
          plateGrp.name = 'BMW_RearLicensePlate';
          const frame = new q(new cu(0.355, 0.185, 0.012), fMat);
          const face = new q(new pf(0.338, 0.168), pMat);
          face.position.z = 0.007;
          plateGrp.add(frame, face);
          plateGrp.position.set(0, 0.688, zRecess - 0.016);
          plateGrp.rotation.set(-0.12, Math.PI, 0);
          
          this.extOnlyMeshes.push(plateGrp);
          this.rearPlate = plateGrp;
        }
      }
    } else {
      m.castShadow = false;
    }
  }

  for (const sp of swParts) swSpin.attach(sp);
  if (swParts.length === 0) {
    swHolder.removeFromParent();
    this.steeringWheel = null;
  } else {
    this.cabinLowMeshes.push(swHolder);
  }

  E3(root, 'bmw', this.skyRig.envMap);
  for (const w of this.wheels) {
    E3(w.pivot, 'bmw', this.skyRig.envMap);
    if (w.steerPivot) E3(w.steerPivot, 'bmw', this.skyRig.envMap);
  }
  if (this.steeringWheel) E3(swHolder, 'bmw', this.skyRig.envMap);

  const mirrorSkip = [
    this.marksMesh, this.smokeGroup, this.rearGlowMesh, this.headlightPoolMesh,
    this.exhaustFx.carGroup, this.exhaustFx.worldGroup, this.crashFx.worldGroup,
    this.tyreSprayFx.worldGroup, ...this.cageMeshes, ...mirrorHeavySkip
  ];
  if (this.steeringWheel) mirrorSkip.push(swHolder);
  this.env.setMirrorSkipObjects(mirrorSkip);
  // Forza Horizon 6 / GTA 6 Multi-Layer Ground Contact AO Shadow directly beneath chassis & all 4 tires!
  if (!this.contactShadowMesh) {
    const aoCv = document.createElement('canvas');
    aoCv.width = 256; aoCv.height = 512;
    const ax = aoCv.getContext('2d');
    ax.clearRect(0, 0, 256, 512);
    // Soft outer ambient occlusion penumbra
    ax.save(); ax.translate(128, 256); ax.scale(1, 2.05);
    const gOut = ax.createRadialGradient(0, 0, 32, 0, 0, 118);
    gOut.addColorStop(0, 'rgba(3,4,6,0.74)');
    gOut.addColorStop(0.58, 'rgba(4,5,8,0.44)');
    gOut.addColorStop(0.84, 'rgba(5,6,10,0.12)');
    gOut.addColorStop(1, 'rgba(0,0,0,0.0)');
    ax.fillStyle = gOut; ax.beginPath(); ax.arc(0, 0, 118, 0, Math.PI * 2); ax.fill();
    ax.restore();
    // Deep underbody chassis & rear diffuser dark core
    ax.save(); ax.translate(128, 260); ax.scale(1, 2.15);
    const gCore = ax.createRadialGradient(0, 0, 10, 0, 0, 82);
    gCore.addColorStop(0, 'rgba(2,3,5,0.88)');
    gCore.addColorStop(0.70, 'rgba(2,3,5,0.62)');
    gCore.addColorStop(1, 'rgba(0,0,0,0.0)');
    ax.fillStyle = gCore; ax.beginPath(); ax.arc(0, 0, 82, 0, Math.PI * 2); ax.fill();
    ax.restore();
    // Extra-dark grounded contact pockets right under all 4 tires
    for (const [wx, wy] of [[54, 128], [202, 128], [54, 388], [202, 388]]) {
      const gw = ax.createRadialGradient(wx, wy, 4, wx, wy, 36);
      gw.addColorStop(0, 'rgba(0,0,0,0.72)');
      gw.addColorStop(1, 'rgba(0,0,0,0.0)');
      ax.fillStyle = gw; ax.beginPath(); ax.arc(wx, wy, 36, 0, Math.PI * 2); ax.fill();
    }
    const aoTex = new iu(aoCv); aoTex.colorSpace = yt; aoTex.needsUpdate = true;
    // Upgrade seamlessly to exact Blender Cycles baked BMW M4 G82 ambient occlusion silhouette!
    const bakedAoImg = new Image();
    bakedAoImg.crossOrigin = 'anonymous';
    bakedAoImg.onload = () => {
      aoTex.dispose();
      aoTex.image = bakedAoImg;
      aoTex.anisotropy = Math.min(4, maxAniso);
      aoTex.needsUpdate = true;
    };
    bakedAoImg.src = './textures/bmw_contact_ao.png';
    const aoMat = new Ss({ map: aoTex, transparent: true, opacity: 0.96, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 });
    const aoGeo = new pf(3.2, 6.4); aoGeo.rotateX(-Math.PI / 2);
    const aoMesh = new q(aoGeo, aoMat);
    aoMesh.name = 'BMW_ContactAOShadow';
    aoMesh.position.set(0, 0.02, 0.0);
    aoMesh.renderOrder = 2;
    this.car.add(aoMesh);
    this.contactShadowMesh = aoMesh;
    this.initCarLiveReflections && this.initCarLiveReflections();
  }
  this.car.scale.setScalar(1.15);

  const finishLoad = () => {
    this.applyGraphicsQuality(this.quality, false);
    this.env.update(this.travel, performance.now() * 0.001);
    this.loaded = true;
    this.shadowHalfRate && (this.renderer.shadowMap.needsUpdate = true);
    if (!T4) {
      const hidden = [];
      const reveal = (obj) => { obj && !obj.visible && (obj.visible = true, hidden.push(obj)); };
      reveal(this.smoke[0]?.sprite);
      reveal(this.tyreSprayFx.worldGroup.children[0]);
      reveal(this.exhaustFx.worldGroup.children[0]);
      reveal(this.crashFx.worldGroup.children[0]);
      try {
        if (this.postRT) this.renderer.setRenderTarget(this.postRT);
        this.renderer.compile(this.scene, this.camera);
        if (this.postRT) {
          this.renderer.setRenderTarget(null);
          this.renderer.compile(this.postScene, this.postCam);
        }
      }
      catch (err) { console.warn('Shader pre-compile warning:', err); }
      finally {
        this.renderer.setRenderTarget(null);
        for (const obj of hidden) obj.visible = false;
      }
    }
    this.hud.hideLoader();
  };
  if (this.env.isAssetsReady && this.env.isAssetsReady()) finishLoad();
  else {
    this.hud.setLoadText('Loading highway scenery…');
    let done = false;
    const go = () => { if(!done){done=true;try{this.env.prebuild();this.renderer.compile(this.scene,this.camera)}catch(e){console.warn(e)}finishLoad()} };
    Promise.race([this.env.assetsReady || Promise.resolve(), new Promise((r) => setTimeout(r, 15000))]).then(go, go);
  }
}, (ev) => {
  if (ev.total > 0) {
    const pct = Math.min(99, Math.round(ev.loaded / ev.total * 100));
    this.hud.setLoadText(`Loading car model… ${pct}%`);
  }
}, (err) => {
  const msg = err instanceof Error ? err.message : String(err);
  this.hud.showError(msg);
});
}toggleCamera(){this.viewIdx=(this.viewIdx+1)%e3.length;let e=e3[this.viewIdx];this.yaw=e.yaw,this.pitch=e.pitch,this.dist=e.dist}addMark(e,t,n,r){let i={x:t,z:n-this.scrollZ,str:r},a=this.lastMarks[e];if(this.lastMarks[e]=i,!a)return;let o=i.x-a.x,s=i.z-a.z,c=Math.hypot(o,s);if(c<.01){this.lastMarks[e]=a;return}let l=-s/c*.17,u=o/c*.17,d=this.markIdx++%(this.SEG*2),f=a.nx??l,p=a.nz??u;i.nx=l,i.nz=u;let m=d*12,h=this.markPos;h[m]=a.x-f,h[m+1]=0,h[m+2]=a.z-p,h[m+3]=a.x+f,h[m+4]=0,h[m+5]=a.z+p,h[m+6]=i.x-l,h[m+7]=0,h[m+8]=i.z-u,h[m+9]=i.x+l,h[m+10]=0,h[m+11]=i.z+u;let g=d*16,_=this.markCol;_[g]=.015,_[g+1]=.012,_[g+2]=.012,_[g+3]=a.str,_[g+4]=.015,_[g+5]=.012,_[g+6]=.012,_[g+7]=a.str,_[g+8]=.015,_[g+9]=.012,_[g+10]=.012,_[g+11]=r,_[g+12]=.015,_[g+13]=.012,_[g+14]=.012,_[g+15]=r;let v=this.markGeo.attributes.position,y=this.markGeo.attributes.color;v.addUpdateRange(m,12),y.addUpdateRange(g,16),v.needsUpdate=!0,y.needsUpdate=!0}dispose(){if(cancelAnimationFrame(this.rafId),window.removeEventListener(`error`,this.onGlobalError),window.removeEventListener(`unhandledrejection`,this.onUnhandledRejection),!this.initialized){this.sound.dispose(),this.hud.dispose(),this.renderer?.dispose();return}let e=this.renderer.domElement;window.removeEventListener(`keydown`,this.handleKeyDown),window.removeEventListener(`keyup`,this.handleKeyUp),window.removeEventListener(`blur`,this.onBlur),window.removeEventListener(`resize`,this.onResize),window.removeEventListener(`click`,this.onUserGesture),window.removeEventListener(`touchstart`,this.onUserGesture),document.removeEventListener(`visibilitychange`,this.onVisibilityChange),e.removeEventListener(`pointerdown`,this.onPointerDown),e.removeEventListener(`pointermove`,this.onPointerMove),e.removeEventListener(`pointerup`,this.onPointerUp),e.removeEventListener(`pointercancel`,this.onPointerUp),e.removeEventListener(`lostpointercapture`,this.onPointerUp),e.removeEventListener(`wheel`,this.onWheel),e.removeEventListener(`dblclick`,this.onDblClick),this.sound.dispose(),this.hud.dispose(),this.exhaustFx.dispose(),this.crashFx.dispose(),this.taillightFx.dispose(),this.tyreSprayFx.dispose(),this.traffic.dispose(),this.env.dispose(),this.skyRig.dispose(),this.glowTex.dispose(),this.rearGlowMesh.geometry.dispose(),this.rearGlowMesh.material.dispose(),this.headlightPoolMesh.geometry.dispose(),this.headlightPoolMesh.material.dispose(),this.shadowTex.dispose(),this.treadTex.dispose(),this.puffTex.dispose(),this.markGeo.dispose(),this.marksMesh.material.dispose(),this.scene.remove(this.car,this.marksMesh,this.smokeGroup,this.cabinLight,this.exhaustFx.worldGroup,this.crashFx.worldGroup,this.tyreSprayFx.worldGroup);for(let e of this.smoke)e.sprite.material.dispose();this.renderer.dispose(),e.remove()}};m8=h8,m8.GEAR_TOP=[0,13,23,34,45,56,68],m8.GEAR_THRUST=[0,16,13.5,11,9,7.4,5.8],document.readyState===`loading`?document.addEventListener(`DOMContentLoaded`,()=>{new h8}):new h8;