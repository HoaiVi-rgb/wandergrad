import{D as Er,O as e,_ as o,f as t,g as i,h as a,j as n,w as s,y as c}from"./index-CrPn26FF.js";import{a as l,c as u,g as d,l as f,n as p,o as m,p as h,r as g,s as _,t as v,u as y}from"./mapRoutes-t0X0pZz5.js";import{n as b}from"./schedule-DK8EkVew.js";var x=n(e(),1),S=`attached`,C=1e3,w=1001,T=1002,E=1003,D=1004,O=1005,k=1006,A=1007,j=1008,M=1009,N=1010,ee=1011,te=1012,ne=1013,re=1014,ie=1015,ae=1016,oe=1017,se=1018,ce=1020,P=35902,le=35899,ue=1021,de=1022,fe=1023,pe=1026,me=1027,he=1028,ge=1029,_e=1030,ve=1031,ye=1033,be=33776,xe=33777,Se=33778,Ce=33779,we=35840,Te=35841,Ee=35842,et=35843,tt=36196,nt=37492,rt=37496,it=37488,at=37489,ot=37490,st=37491,ct=37808,lt=37809,ut=37810,F=37811,dt=37812,ft=37813,pt=37814,I=37815,mt=37816,L=37817,R=37818,ht=37819,gt=37820,_t=37821,vt=36492,yt=36494,bt=36495,xt=36283,St=36284,Ct=36285,wt=36286,Tt=2300,Et=2301,en=2302,tn=2303,nn=2400,rn=2401,an=2402,on=3200,sn=`srgb`,cn=`srgb-linear`,ln=`linear`,un=`srgb`,dn=7680,fn=35044,pn=2e3;function mn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}var hn={};function gn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function _n(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function z(...e){e=_n(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function B(...e){e=_n(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function vn(...e){let t=e.join(` `);t in hn||(hn[t]=!0,z(...e))}var yn={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},bn=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},xn=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Sn=1234567,Cn=Math.PI/180,wn=180/Math.PI;function Tn(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(xn[e&255]+xn[e>>8&255]+xn[e>>16&255]+xn[e>>24&255]+`-`+xn[t&255]+xn[t>>8&255]+`-`+xn[t>>16&15|64]+xn[t>>24&255]+`-`+xn[n&63|128]+xn[n>>8&255]+`-`+xn[n>>16&255]+xn[n>>24&255]+xn[r&255]+xn[r>>8&255]+xn[r>>16&255]+xn[r>>24&255]).toLowerCase()}function V(e,t,n){return Math.max(t,Math.min(n,e))}function En(e,t){return(e%t+t)%t}function er(e,t,n){return(1-n)*e+n*t}function tr(e){return 2**Math.floor(Math.log2(e))}function nr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function rr(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=nr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function ir(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=nr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var ar={DEG2RAD:Cn,RAD2DEG:wn,generateUUID:Tn,clamp:V,euclideanModulo:En,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:er,damp:function(e,t,n,r){return er(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(En(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(Sn=e);let t=Sn+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*Cn},radToDeg:function(e){return e*wn},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log2(e))},floorPowerOfTwo:tr,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:z(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:ir,denormalize:rr},H=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},or=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:z(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0):(this._x=0,this._y=-e.z,this._z=e.y)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x),this._w=n,this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(V(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(cr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(cr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sr.copy(this).projectOnVector(e),this.sub(sr)}reflect(e){return this.sub(sr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(V(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sr=new U,cr=new or,W=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return vn(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(lr.makeScale(e,t)),this}rotate(e){return vn(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(lr.makeRotation(-e)),this}translate(e,t){return vn(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(lr.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},lr=new W,ur=new W().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dr=new W().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),G=function(){let e={enabled:!0,workingColorSpace:cn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=fr(e.r),e.g=fr(e.g),e.b=fr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=pr(e.r),e.g=pr(e.g),e.b=pr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?ln:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[cn]:{primaries:t,whitePoint:r,transfer:ln,toXYZ:ur,fromXYZ:dr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:sn},outputColorSpaceConfig:{drawingBufferColorSpace:sn}},[sn]:{primaries:t,whitePoint:r,transfer:un,toXYZ:ur,fromXYZ:dr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:sn}}}),e}();function fr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function pr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var mr,hr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{mr===void 0&&(mr=mn(`canvas`)),mr.width=e.width,mr.height=e.height;let t=mr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=mr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=mn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=fr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(fr(t[e]/255)*255):t[e]=fr(t[e]);return{data:t,width:e.width,height:e.height}}return z(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},gr=0,_r=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:gr++}),this.uuid=Tn(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(vr(r[t].image)):e.push(vr(r[t]))}else e=vr(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function vr(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?hr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(z(`Texture: Unable to serialize Texture.`),{})}var yr=0,br=new U,xr=class e extends bn{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=w,i=w,a=k,o=j,s=fe,c=M,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:yr++}),this.uuid=Tn(),this.name=``,this.source=new _r(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new H(0,0),this.repeat=new H(1,1),this.center=new H(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new W,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(br).x}get height(){return this.source.getSize(br).y}get depth(){return this.source.getSize(br).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){z(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case C:e.x-=Math.floor(e.x);break;case w:e.x=e.x<0?0:1;break;case T:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case C:e.y-=Math.floor(e.y);break;case w:e.y=e.y<0?0:1;break;case T:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};xr.DEFAULT_IMAGE=null,xr.DEFAULT_MAPPING=300,xr.DEFAULT_ANISOTROPY=1;var Sr=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=V(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=e.elements,o=a[0],s=a[4],c=a[8],l=a[1],u=a[5],d=a[9],f=a[2],p=a[6],m=a[10];if(Math.abs(s-l)<.01&&Math.abs(c-f)<.01&&Math.abs(d-p)<.01){if(Math.abs(s+l)<.1&&Math.abs(c+f)<.1&&Math.abs(d+p)<.1&&Math.abs(o+u+m-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let e=(o+1)/2,a=(u+1)/2,h=(m+1)/2,g=(s+l)/4,_=(c+f)/4,v=(d+p)/4;return e>a&&e>h?e<.01?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=g/n,i=_/n):a>h?a<.01?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(a),n=g/r,i=v/r):h<.01?(r=n=.707106781,i=0):(i=Math.sqrt(h),n=_/i,r=v/i),this.set(n,r,i,t),this}let h=Math.sqrt((p-d)*(p-d)+(c-f)*(c-f)+(l-s)*(l-s));return Math.abs(h)<.001&&(h=1),this.x=(p-d)/h,this.y=(c-f)/h,this.z=(l-s)/h,this.w=Math.acos((o+u+m-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=V(this.x,e.x,t.x),this.y=V(this.y,e.y,t.y),this.z=V(this.z,e.z,t.z),this.w=V(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=V(this.x,e,t),this.y=V(this.y,e,t),this.z=V(this.z,e,t),this.w=V(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(V(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Cr=class extends bn{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:k,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Sr(0,0,e,t),this.scissorTest=!1,this.viewport=new Sr(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new xr({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:k,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new _r(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},wr=class extends Cr{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Tr=class extends xr{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=E,this.minFilter=E,this.wrapR=w,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},r=class extends xr{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=E,this.minFilter=E,this.wrapR=w,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},K=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1)):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2)),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ei.setFromMatrixColumn(e,0).length(),i=1/ei.setFromMatrixColumn(e,1).length(),a=1/ei.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(ni,e,ri)}lookAt(e,t,n){let r=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),ii.crossVectors(n,oi),ii.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),ii.crossVectors(n,oi)),ii.normalize(),ai.crossVectors(oi,ii),r[0]=ii.x,r[4]=ai.x,r[8]=oi.x,r[1]=ii.y,r[5]=ai.y,r[9]=oi.y,r[2]=ii.z,r[6]=ai.z,r[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],ee=r[7],te=r[11],ne=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*ee,i[8]=a*C+o*D+s*j+c*te,i[12]=a*w+o*O+s*M+c*ne,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*ee,i[9]=l*C+u*D+d*j+f*te,i[13]=l*w+u*O+d*M+f*ne,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*ee,i[10]=p*C+m*D+h*j+g*te,i[14]=p*w+m*O+h*M+g*ne,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*ee,i[11]=_*C+v*D+y*j+b*te,i[15]=_*w+v*O+y*M+b*ne,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ei.set(r[0],r[1],r[2]).length(),o=ei.set(r[4],r[5],r[6]).length(),s=ei.set(r[8],r[9],r[10]).length();i<0&&(a=-a),ti.copy(this);let c=1/a,l=1/o,u=1/s;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=l,ti.elements[5]*=l,ti.elements[6]*=l,ti.elements[8]*=u,ti.elements[9]*=u,ti.elements[10]*=u,t.setFromRotationMatrix(ti),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=pn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=pn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ei=new U,ti=new K,ni=new U(0,0,0),ri=new U(1,1,1),ii=new U,ai=new U,oi=new U,si=new K,ci=new or,li=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(V(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-V(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(V(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-V(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(V(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-V(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:z(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return si.makeRotationFromQuaternion(e),this.setFromRotationMatrix(si,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ci.setFromEuler(this),this.setFromQuaternion(ci,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};li.DEFAULT_ORDER=`XYZ`;var ui=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},di=0,fi=new U,pi=new or,mi=new K,hi=new U,gi=new U,_i=new U,vi=new or,yi=new U(1,0,0),bi=new U(0,1,0),xi=new U(0,0,1),Si={type:`added`},Ci={type:`removed`},wi={type:`childadded`,child:null},Ti={type:`childremoved`,child:null},Ei=!0,ea=!0,ta=class e extends bn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:di++}),this.uuid=Tn(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new U,n=new li,r=new or,i=new U(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new K},normalMatrix:{value:new W}}),this.matrix=new K,this.matrixWorld=new K,this.matrixAutoUpdate=Ei,this.matrixWorldAutoUpdate=ea,this.matrixWorldNeedsUpdate=!1,this.layers=new ui,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return pi.setFromAxisAngle(e,t),this.quaternion.multiply(pi),this}rotateOnWorldAxis(e,t){return pi.setFromAxisAngle(e,t),this.quaternion.premultiply(pi),this}rotateX(e){return this.rotateOnAxis(yi,e)}rotateY(e){return this.rotateOnAxis(bi,e)}rotateZ(e){return this.rotateOnAxis(xi,e)}translateOnAxis(e,t){return fi.copy(e).applyQuaternion(this.quaternion),this.position.add(fi.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(yi,e)}translateY(e){return this.translateOnAxis(bi,e)}translateZ(e){return this.translateOnAxis(xi,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?hi.copy(e):hi.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),gi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(gi,hi,this.up):mi.lookAt(hi,gi,this.up),this.quaternion.setFromRotationMatrix(mi),r&&(mi.extractRotation(r.matrixWorld),pi.setFromRotationMatrix(mi),this.quaternion.premultiply(pi.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?B(`Object3D.add: object can't be added as a child of itself.`,e):e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Si),wi.child=e,this.dispatchEvent(wi),wi.child=null):B(`Object3D.add: object not an instance of THREE.Object3D.`,e),this}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ci),Ti.child=e,this.dispatchEvent(Ti),Ti.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),mi.multiply(e.parent.matrixWorld)),e.applyMatrix4(mi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Si),wi.child=e,this.dispatchEvent(wi),wi.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gi,e,_i),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gi,vi,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return vn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Ei}static set DEFAULT_MATRIX_AUTO_UPDATE(e){vn(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Ei=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return vn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ea}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){vn(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),ea=e}};ta.DEFAULT_UP=new U(0,1,0);var na=class extends ta{constructor(){super(),this.isGroup=!0,this.type=`Group`}},ra={type:`move`},ia=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new na,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new na,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new na,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ra)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new na;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},aa={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},oa={h:0,s:0,l:0},sa={h:0,s:0,l:0};function ca(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){return t===void 0&&n===void 0?e&&e.isColor?this.copy(e):typeof e==`number`?this.setHex(e):typeof e==`string`&&this.setStyle(e):this.setRGB(e,t,n),this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=sn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,G.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=G.workingColorSpace){return this.r=e,this.g=t,this.b=n,G.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=G.workingColorSpace){if(e=En(e,1),t=V(t,0,1),n=V(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ca(i,r,e+1/3),this.g=ca(i,r,e),this.b=ca(i,r,e-1/3)}return G.colorSpaceToWorking(this,r),this}setStyle(e,t=sn){function n(t){t!==void 0&&parseFloat(t)<1&&z(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:z(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);z(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=sn){let n=aa[e.toLowerCase()];return n===void 0?z(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=fr(e.r),this.g=fr(e.g),this.b=fr(e.b),this}copyLinearToSRGB(e){return this.r=pr(e.r),this.g=pr(e.g),this.b=pr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=sn){return G.workingToColorSpace(la.copy(this),e),Math.round(V(la.r*255,0,255))*65536+Math.round(V(la.g*255,0,255))*256+Math.round(V(la.b*255,0,255))}getHexString(e=sn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=G.workingColorSpace){G.workingToColorSpace(la.copy(this),t);let n=la.r,r=la.g,i=la.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=G.workingColorSpace){return G.workingToColorSpace(la.copy(this),t),e.r=la.r,e.g=la.g,e.b=la.b,e}getStyle(e=sn){G.workingToColorSpace(la.copy(this),e);let t=la.r,n=la.g,r=la.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(oa),this.setHSL(oa.h+e,oa.s+t,oa.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(oa),e.getHSL(sa),oa.s===0&&(oa.h=sa.h),sa.s===0&&(sa.h=oa.h);let n=er(oa.h,sa.h,t),r=er(oa.s,sa.s,t),i=er(oa.l,sa.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},la=new q;q.NAMES=aa;var ua=class e{constructor(e,t=25e-5){this.isFogExp2=!0,this.name=``,this.color=new q(e),this.density=t}clone(){return new e(this.color,this.density)}toJSON(){return{type:`FogExp2`,name:this.name,color:this.color.getHex(),density:this.density}}},da=class extends ta{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new li,this.environmentIntensity=1,this.environmentRotation=new li,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},fa=new U,pa=new U,ma=new U,ha=new U,ga=new U,_a=new U,va=new U,ya=new U,ba=new U,xa=new U,Sa=new Sr,Ca=new Sr,wa=new Sr,Ta=class e{constructor(e=new U,t=new U,n=new U){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),fa.subVectors(e,t),r.cross(fa);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){fa.subVectors(r,t),pa.subVectors(n,t),ma.subVectors(e,t);let a=fa.dot(fa),o=fa.dot(pa),s=fa.dot(ma),c=pa.dot(pa),l=pa.dot(ma),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ha)!==null&&ha.x>=0&&ha.y>=0&&ha.x+ha.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ha)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ha.x),s.addScaledVector(a,ha.y),s.addScaledVector(o,ha.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return Sa.setScalar(0),Ca.setScalar(0),wa.setScalar(0),Sa.fromBufferAttribute(e,t),Ca.fromBufferAttribute(e,n),wa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Sa,i.x),a.addScaledVector(Ca,i.y),a.addScaledVector(wa,i.z),a}static isFrontFacing(e,t,n,r){return fa.subVectors(n,t),pa.subVectors(e,t),fa.cross(pa).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return fa.subVectors(this.c,this.b),pa.subVectors(this.a,this.b),fa.cross(pa).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;ga.subVectors(r,n),_a.subVectors(i,n),ya.subVectors(e,n);let s=ga.dot(ya),c=_a.dot(ya);if(s<=0&&c<=0)return t.copy(n);ba.subVectors(e,r);let l=ga.dot(ba),u=_a.dot(ba);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(ga,a);xa.subVectors(e,i);let f=ga.dot(xa),p=_a.dot(xa);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(_a,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return va.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(va,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(ga,a).addScaledVector(_a,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Ea=class{constructor(e=new U(1/0,1/0,1/0),t=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(to.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(to.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=to.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,to):to.fromBufferAttribute(r,t),to.applyMatrix4(e.matrixWorld),this.expandByPoint(to);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),no.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),no.copy(e.boundingBox)),no.applyMatrix4(e.matrixWorld),this.union(no)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,to),to.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(lo),uo.subVectors(this.max,lo),ro.subVectors(e.a,lo),io.subVectors(e.b,lo),ao.subVectors(e.c,lo),!ho(mo,ro,io,ao,uo)))return!1;oo.subVectors(io,ro),so.subVectors(ao,io),co.subVectors(ro,ao);let t=[0,-oo.z,oo.y,0,-so.z,so.y,0,-co.z,co.y,oo.z,0,-oo.x,so.z,0,-so.x,co.z,0,-co.x,-oo.y,oo.x,0,-so.y,so.x,0,-co.y,co.x,0];return ho(t,ro,io,ao,uo)?(fo.crossVectors(oo,so),t=[fo.x,fo.y,fo.z],ho(t,ro,io,ao,uo)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,to).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(to).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(eo[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),eo[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),eo[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),eo[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),eo[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),eo[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),eo[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),eo[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(eo)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},eo=[new U,new U,new U,new U,new U,new U,new U,new U],to=new U,no=new Ea,ro=new U,io=new U,ao=new U,oo=new U,so=new U,co=new U,lo=new U,uo=new U,fo=new U,po=new U,mo=[1,0,0,0,1,0,0,0,1];function ho(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){po.fromArray(e,a);let o=i.x*Math.abs(po.x)+i.y*Math.abs(po.y)+i.z*Math.abs(po.z),s=t.dot(po),c=n.dot(po),l=r.dot(po);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var go=new U,_o=new H,vo=0,yo=class extends bn{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:vo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=fn,this.updateRanges=[],this.gpuType=ie,this.version=0,this._normalizationScale=e===void 0?void 0:nr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)_o.fromBufferAttribute(this,t),_o.applyMatrix3(e),this.setXY(t,_o.x,_o.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)go.fromBufferAttribute(this,t),go.applyMatrix3(e),this.setXYZ(t,go.x,go.y,go.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)go.fromBufferAttribute(this,t),go.applyMatrix4(e),this.setXYZ(t,go.x,go.y,go.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)go.fromBufferAttribute(this,t),go.applyNormalMatrix(e),this.setXYZ(t,go.x,go.y,go.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)go.fromBufferAttribute(this,t),go.transformDirection(e),this.setXYZ(t,go.x,go.y,go.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?rr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ir(e,this.array):Math.round(e*t)}},bo=class extends yo{constructor(e,t,n){super(new Uint16Array(e),t,n)}},xo=class extends yo{constructor(e,t,n){super(new Uint32Array(e),t,n)}},So=class extends yo{constructor(e,t,n){typeof Float16Array<`u`?super(new Float16Array(e),t,n):(vn(`Float16BufferAttribute: Float16Array is not supported. Falling back to Float32Array.`),super(new Float32Array(e),t,n)),this.isFloat16BufferAttribute=!0}},J=class extends yo{constructor(e,t,n){super(new Float32Array(e),t,n)}},Co=new Ea,wo=new U,To=new U,Eo=class{constructor(e=new U,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Co.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?e.makeEmpty():(e.set(this.center,this.center),e.expandByScalar(this.radius)),e}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;wo.subVectors(e,this.center);let t=wo.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(wo,n/e),this.radius+=n}return this}union(e){return e.isEmpty()||(this.isEmpty()?this.copy(e):this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(To.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(wo.copy(e.center).add(To)),this.expandByPoint(wo.copy(e.center).sub(To)))),this}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},es=0,ts=new K,ns=new ta,rs=new U,is=new Ea,as=new Ea,os=new U,ss=new U,cs=new U,ls=class e extends bn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:es++}),this.uuid=Tn(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(function(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}(e)?xo:bo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new W().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ts.makeRotationFromQuaternion(e),this.applyMatrix4(ts),this}rotateX(e){return ts.makeRotationX(e),this.applyMatrix4(ts),this}rotateY(e){return ts.makeRotationY(e),this.applyMatrix4(ts),this}rotateZ(e){return ts.makeRotationZ(e),this.applyMatrix4(ts),this}translate(e,t,n){return ts.makeTranslation(e,t,n),this.applyMatrix4(ts),this}scale(e,t,n){return ts.makeScale(e,t,n),this.applyMatrix4(ts),this}lookAt(e){return ns.lookAt(e),ns.updateMatrix(),this.applyMatrix4(ns.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rs).negate(),this.translate(rs.x,rs.y,rs.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new J(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&z(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Ea);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];is.setFromBufferAttribute(n),this.morphTargetsRelative?(ss.addVectors(this.boundingBox.min,is.min),cs.addVectors(this.boundingBox.max,is.max),this.boundingBox.expandByPoint(ss),this.boundingBox.expandByPoint(cs)):(this.boundingBox.expandByPoint(is.min),this.boundingBox.expandByPoint(is.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&B(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Eo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)B(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new U,1/0);else if(e){let n=this.boundingSphere.center;if(is.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];as.setFromBufferAttribute(n),this.morphTargetsRelative?(ss.addVectors(is.min,as.min),cs.addVectors(is.max,as.max),is.expandByPoint(ss),is.expandByPoint(cs)):(is.expandByPoint(as.min),is.expandByPoint(as.max))}is.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)os.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(os));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)os.fromBufferAttribute(a,t),o&&(rs.fromBufferAttribute(e,t),os.add(rs)),r=Math.max(r,n.distanceToSquared(os))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&B(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){B(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new yo(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new U,s[e]=new U;let l=new U,u=new U,d=new U,f=new H,p=new H,m=new H,h=new U,g=new U;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new U,b=new U,x=new U,S=new U;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new yo(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new U,i=new U,a=new U,o=new U,s=new U,c=new U,l=new U,u=new U;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)os.fromBufferAttribute(e,t),os.normalize(),e.setXYZ(t,os.x,os.y,os.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new yo(a,r,i)}if(this.index===null)return z(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},us=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=fn,this.updateRanges=[],this.version=0,this.uuid=Tn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ds(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=ds(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function ds(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Tn()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var fs=new U,ps=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:nr(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)fs.fromBufferAttribute(this,t),fs.applyMatrix4(e),this.setXYZ(t,fs.x,fs.y,fs.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)fs.fromBufferAttribute(this,t),fs.applyNormalMatrix(e),this.setXYZ(t,fs.x,fs.y,fs.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)fs.fromBufferAttribute(this,t),fs.transformDirection(e),this.setXYZ(t,fs.x,fs.y,fs.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){gn(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new yo(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){gn(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?rr(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?ir(e,this.data.array):Math.round(e*t)}},ms=new U,hs=new U,gs=new W,_s=class{constructor(e=new U(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ms.subVectors(n,t).cross(hs.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ms),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gs.getNormalMatrix(e),r=this.coplanarPoint(ms).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vs=0,ys=class extends bn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vs++}),this.uuid=Tn(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=dn,this.stencilZFail=dn,this.stencilZPass=dn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){z(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?z(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new _s().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new H().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new H().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},bs=class extends ys{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},xs,Ss=new U,Cs=new U,ws=new U,Ts=new H,Es=new H,ec=new K,tc=new U,nc=new U,rc=new U,ic=new H,ac=new H,oc=new H,sc=class extends ta{constructor(e=new bs){if(super(),this.isSprite=!0,this.type=`Sprite`,xs===void 0){xs=new ls;let e=new us(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);xs.setIndex([0,1,2,0,2,3]),xs.setAttribute(`position`,new ps(e,3,0,!1)),xs.setAttribute(`uv`,new ps(e,2,3,!1))}this.geometry=xs,this.material=e,this.center=new H(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&B(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),Cs.setFromMatrixScale(this.matrixWorld),ec.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ws.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Cs.multiplyScalar(-ws.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;cc(tc.set(-.5,-.5,0),ws,a,Cs,r,i),cc(nc.set(.5,-.5,0),ws,a,Cs,r,i),cc(rc.set(.5,.5,0),ws,a,Cs,r,i),ic.set(0,0),ac.set(1,0),oc.set(1,1);let o=e.ray.intersectTriangle(tc,nc,rc,!1,Ss);if(o===null&&(cc(nc.set(-.5,.5,0),ws,a,Cs,r,i),ac.set(0,1),(o=e.ray.intersectTriangle(tc,rc,nc,!1,Ss))===null))return;let s=e.ray.origin.distanceTo(Ss);s<e.near||s>e.far||t.push({distance:s,point:Ss.clone(),uv:Ta.getInterpolation(Ss,tc,nc,rc,ic,ac,oc,new H),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function cc(e,t,n,r,i,a){Ts.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?Es.copy(Ts):(Es.x=a*Ts.x-i*Ts.y,Es.y=i*Ts.x+a*Ts.y),e.copy(t),e.x+=Es.x,e.y+=Es.y,e.applyMatrix4(ec)}var lc=new U,uc=new U,dc=new U,fc=new U,pc=class{constructor(e=new U,t=new U(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,lc)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=lc.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(lc.copy(this.origin).addScaledVector(this.direction,t),lc.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){uc.copy(e).add(t).multiplyScalar(.5),dc.copy(t).sub(e).normalize(),fc.copy(this.origin).sub(uc);let i=e.distanceTo(t)*.5,a=-this.direction.dot(dc),o=fc.dot(this.direction),s=-fc.dot(dc),c=fc.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(uc).addScaledVector(dc,d),f}intersectSphere(e,t){if(e.radius<0)return null;lc.subVectors(e.center,this.origin);let n=lc.dot(this.direction),r=lc.dot(lc)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,lc)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let ee=S/w,te=C/w,ne=1/w,re=T-ee*D,ie=E-te*D,ae=O-ee*A,oe=k-te*A,se=j-ee*N,ce=M-te*N,P=se*oe-ce*ae,le=re*ce-ie*se,ue=ae*ie-oe*re;if(r){if(P<0||le<0||ue<0)return null}else if((P<0||le<0||ue<0)&&(P>0||le>0||ue>0))return null;let de=P+le+ue;if(de===0)return null;let fe=ne*(P*D+le*A+ue*N);return(de>0?fe<0:fe>0)?null:this.at(fe/de,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mc=class extends ys{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},hc=new K,gc=new pc,_c=new Eo,vc=new U,yc=new U,bc=new U,xc=new U,Sc=new U,Cc=new U,wc=new U,Tc=new H,Ec=new H,el=new H,tl=new Sr,nl=new Sr,rl=new U,il=new U,al=class extends ta{constructor(e=new ls,t=new mc){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){nl.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(tl.fromBufferAttribute(a[e],t),o?nl.addScaledVector(tl,r):nl.addScaledVector(tl.sub(n),r))}n.add(nl)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),_c.copy(n.boundingSphere),_c.applyMatrix4(i),gc.copy(e.ray).recast(e.near),_c.containsPoint(gc.origin)===!1&&(gc.intersectSphere(_c,vc)===null||gc.origin.distanceToSquared(vc)>(e.far-e.near)**2)||(hc.copy(i).invert(),gc.copy(e.ray).applyMatrix4(hc),(n.boundingBox===null||gc.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,gc)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=ol(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=ol(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=ol(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=ol(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function ol(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,yc),e.getVertexAttribute(`position`,c,bc),e.getVertexAttribute(`position`,l,xc);let u=function(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;il.copy(s),il.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(il);return c<n.near||c>n.far?null:{distance:c,point:il.clone(),object:e}}(e,t,n,r,yc,bc,xc,rl);if(u){let t=new U;Ta.getBarycoord(rl,yc,bc,xc,t),i&&(e.getVertexAttribute(`uv`,s,Tc),e.getVertexAttribute(`uv`,c,Ec),e.getVertexAttribute(`uv`,l,el),u.uv=new H().addScaledVector(Tc,t.x).addScaledVector(Ec,t.y).addScaledVector(el,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Tc),e.getVertexAttribute(`uv1`,c,Ec),e.getVertexAttribute(`uv1`,l,el),u.uv1=new H().addScaledVector(Tc,t.x).addScaledVector(Ec,t.y).addScaledVector(el,t.z)),o&&(e.getVertexAttribute(`normal`,s,Sc),e.getVertexAttribute(`normal`,c,Cc),e.getVertexAttribute(`normal`,l,wc),u.normal=new U().addScaledVector(Sc,t.x).addScaledVector(Cc,t.y).addScaledVector(wc,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new U,materialIndex:0};Ta.getNormal(yc,bc,xc,n.normal),u.face=n,u.barycoord=t}return u}var sl=new Sr,cl=new Sr,ll=new Sr,ul=new Sr,dl=new Sr,fl=new U,pl=new Eo,ml=new K,hl=new pc,gl=class extends al{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type=`SkinnedMesh`,this.bindMode=S,this.bindMatrix=new K,this.bindMatrixInverse=new K,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Ea),this.boundingBox.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,fl),this.boundingBox.expandByPoint(fl)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new Eo),this.boundingSphere.makeEmpty();let t=e.getAttribute(`position`);for(let e=0;e<t.count;e++)this.getVertexPosition(e,fl),this.boundingSphere.expandByPoint(fl)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}raycast(e,t){let n=this.material,r=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),pl.copy(this.boundingSphere),pl.applyMatrix4(r),e.ray.intersectsSphere(pl)!==!1&&(ml.copy(r).invert(),hl.copy(e.ray).applyMatrix4(ml),this.boundingBox===null||hl.intersectsBox(this.boundingBox)!==!1)&&this._computeIntersections(e,t,hl))}getVertexAttribute(e,t,n){return super.getVertexAttribute(e,t,n),e===`position`?this.applyBoneTransform(t,n):(e===`normal`||e===`tangent`)&&(dl.set(n.x,n.y,n.z,0),this.applyBoneTransform(t,dl),n.x=dl.x,n.y=dl.y,n.z=dl.z),n}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new Sr,t=this.geometry.attributes.skinWeight;for(let n=0,r=t.count;n<r;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r===1/0?e.set(1,0,0,0):e.multiplyScalar(r),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===`attached`?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===`detached`?this.bindMatrixInverse.copy(this.bindMatrix).invert():z(`SkinnedMesh: Unrecognized bindMode: `+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,r=this.geometry;cl.fromBufferAttribute(r.attributes.skinIndex,e),ll.fromBufferAttribute(r.attributes.skinWeight,e),t.isVector4?(sl.copy(t),t.set(0,0,0,0)):(sl.set(t.x,t.y,t.z,1),t.set(0,0,0)),sl.applyMatrix4(this.bindMatrix);for(let e=0;e<4;e++){let r=ll.getComponent(e);if(r!==0){let i=cl.getComponent(e);ul.copy(sl).applyMatrix4(n.boneInverses[i]).applyMatrix4(n.bones[i].matrixWorld),t.addScaledVector(ul,r)}}return t.isVector4&&(t.w=sl.w),t.applyMatrix4(this.bindMatrixInverse)}},_l=class extends ta{constructor(){super(),this.isBone=!0,this.type=`Bone`}},vl=class extends xr{constructor(e=null,t=1,n=1,r,i,a,o,s,c=E,l=E,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},yl=new K,bl=new K,xl=class e{constructor(e=[],t=[]){this.uuid=Tn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.previousBoneMatrices=null,this.boneTexture=null,this.previousBoneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){z(`Skeleton: Number of inverse bone matrices does not match amount of bones.`),this.boneInverses=[];for(let e=0,t=this.bones.length;e<t;e++)this.boneInverses.push(new K)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let t=new K;this.bones[e]&&t.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(t)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&t.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let t=this.bones[e];t&&(t.parent&&t.parent.isBone?(t.matrix.copy(t.parent.matrixWorld).invert(),t.matrix.multiply(t.matrixWorld)):t.matrix.copy(t.matrixWorld),t.matrix.decompose(t.position,t.quaternion,t.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,r=this.boneTexture;for(let r=0,i=e.length;r<i;r++){let i=e[r]?e[r].matrixWorld:bl;yl.multiplyMatrices(i,t[r]),yl.toArray(n,r*16)}r!==null&&(r.needsUpdate=!0)}clone(){return new e(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new vl(t,e,e,fe,ie);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let n=this.bones[t];if(n.name===e)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null),this.previousBoneTexture!==null&&(this.previousBoneTexture.dispose(),this.previousBoneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,r=e.bones.length;n<r;n++){let r=e.bones[n],i=t[r];i===void 0&&(z(`Skeleton: No bone found with UUID:`,r),i=new _l),this.bones.push(i),this.boneInverses.push(new K().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.7,type:`Skeleton`,generator:`Skeleton.toJSON`},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let r=0,i=t.length;r<i;r++){let i=t[r];e.bones.push(i.uuid);let a=n[r];e.boneInverses.push(a.toArray())}return e}},Sl=class extends yo{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Cl=new K,wl=new K,Tl=[],El=new Ea,eu=new K,tu=new al,nu=new Eo,ru=class extends al{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Sl(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,eu)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Ea),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cl),El.copy(e.boundingBox).applyMatrix4(Cl),this.boundingBox.union(El)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Eo),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Cl),nu.copy(e.boundingSphere).applyMatrix4(Cl),this.boundingSphere.union(nu)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(tu.geometry=this.geometry,tu.material=this.material,tu.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),nu.copy(this.boundingSphere),nu.applyMatrix4(n),e.ray.intersectsSphere(nu)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Cl),wl.multiplyMatrices(n,Cl),tu.matrixWorld=wl,tu.raycast(e,Tl);for(let e=0,n=Tl.length;e<n;e++){let n=Tl[e];n.instanceId=i,n.object=this,t.push(n)}Tl.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Sl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new vl(new Float32Array(r*this.count),r,this.count,he,ie));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},iu=new Eo,au=new H(.5,.5),ou=new U,su=class{constructor(e=new _s,t=new _s,n=new _s,r=new _s,i=new _s,a=new _s){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=pn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),iu.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),iu.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(iu)}intersectsSprite(e){return iu.center.set(0,0,0),iu.radius=.7071067811865476+au.distanceTo(e.center),iu.applyMatrix4(e.matrixWorld),this.intersectsSphere(iu)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ou.x=r.normal.x>0?e.max.x:e.min.x,ou.y=r.normal.y>0?e.max.y:e.min.y,ou.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ou)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},cu=new K,lu=class e{constructor(){this.coordinateSystem=pn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];cu.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new su),n[e].setFromProjectionMatrix(cu,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new su),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},uu=class extends xr{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},du=class extends xr{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},fu=class extends xr{constructor(e,t,n=re,r,i,a,o=E,s=E,c,l=pe,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new _r(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},pu=class extends fu{constructor(e,t=re,n=301,r,i,a=E,o=E,s,c=pe){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},mu=class extends xr{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},hu=class e extends ls{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new U;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},gu=class e extends ls{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new U,_=new U,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new J(u,3)),this.setAttribute(`normal`,new J(d,3)),this.setAttribute(`uv`,new J(f,2));function _(n){let i=p,a=new H,m=new U,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},_u=class e extends gu{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},vu=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){z(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=e-1e-4,r=e+1e-4;n<0&&(n=0),r>1&&(r=1);let i=this.getPoint(n),a=this.getPoint(r),o=t||(i.isVector2?new H:new U);return o.copy(a).sub(i).normalize(),o}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new U,r=[],i=[],a=[],o=new U,s=new K;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new U)}i[0]=new U,a[0]=new U;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(V(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(V(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},yu=class extends vu{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new H){let n=Math.PI*2,r=this.aEndAngle-this.aStartAngle,i=Math.abs(r)<2**-52;for(;r<0;)r+=n;for(;r>n;)r-=n;r<2**-52&&(r=i?0:n),this.aClockwise===!0&&!i&&(r===n?r=-n:r-=n);let a=this.aStartAngle+e*r,o=this.aX+this.xRadius*Math.cos(a),s=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=o-this.aX,r=s-this.aY;o=n*e-r*t+this.aX,s=n*t+r*e+this.aY}return t.set(o,s)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},bu=class extends yu{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function xu(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Su=new U,Cu=new U,wu=new xu,Tu=new xu,Eu=new xu,ed=class extends vu{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new U){let n=this.points,r=n.length,i=(r-+!this.closed)*e,a=Math.floor(i),o=i-a,s,c;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:o===0&&a===r-1&&(a=r-2,o=1),this.closed||a>0?s=n[(a-1)%r]:(Cu.subVectors(n[0],n[1]).add(n[0]),s=Cu);let l=n[a%r],u=n[(a+1)%r];if(this.closed||a+2<r?c=n[(a+2)%r]:(Su.subVectors(n[r-1],n[r-2]).add(n[r-1]),c=Su),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=s.distanceToSquared(l)**+e,n=l.distanceToSquared(u)**+e,r=u.distanceToSquared(c)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),wu.initNonuniformCatmullRom(s.x,l.x,u.x,c.x,t,n,r),Tu.initNonuniformCatmullRom(s.y,l.y,u.y,c.y,t,n,r),Eu.initNonuniformCatmullRom(s.z,l.z,u.z,c.z,t,n,r)}else this.curveType===`catmullrom`&&(wu.initCatmullRom(s.x,l.x,u.x,c.x,this.tension),Tu.initCatmullRom(s.y,l.y,u.y,c.y,this.tension),Eu.initCatmullRom(s.z,l.z,u.z,c.z,this.tension));return t.set(wu.calc(o),Tu.calc(o),Eu.calc(o)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function td(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function nd(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+2*(1-e)*e*n+e*e*r}function rd(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+3*(1-e)*e*e*r+e*e*e*i}var id=class extends vu{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(rd(e,n.x,r.x,i.x,a.x),rd(e,n.y,r.y,i.y,a.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ad=class extends vu{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2,a=this.v3;return t.set(rd(e,n.x,r.x,i.x,a.x),rd(e,n.y,r.y,i.y,a.y),rd(e,n.z,r.z,i.z,a.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},od=class extends vu{constructor(e=new H,t=new H){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new H){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sd=class extends vu{constructor(e=new U,t=new U){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new U){return e===1?t.copy(this.v2):(t.copy(this.v2).sub(this.v1),t.multiplyScalar(e).add(this.v1)),t}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cd=class extends vu{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=this.v0,r=this.v1,i=this.v2;return t.set(nd(e,n.x,r.x,i.x),nd(e,n.y,r.y,i.y)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ld=class extends vu{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=this.v0,r=this.v1,i=this.v2;return t.set(nd(e,n.x,r.x,i.x),nd(e,n.y,r.y,i.y),nd(e,n.z,r.z,i.z)),t}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ud=class extends vu{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new H){let n=this.points,r=(n.length-1)*e,i=Math.floor(r),a=r-i,o=n[i===0?i:i-1],s=n[i],c=n[i>n.length-2?n.length-1:i+1],l=n[i>n.length-3?n.length-1:i+2];return t.set(td(a,o.x,s.x,c.x,l.x),td(a,o.y,s.y,c.y,l.y)),t}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new H().fromArray(n))}return this}},dd=Object.freeze({__proto__:null,ArcCurve:bu,CatmullRomCurve3:ed,CubicBezierCurve:id,CubicBezierCurve3:ad,EllipseCurve:yu,LineCurve:od,LineCurve3:sd,QuadraticBezierCurve:cd,QuadraticBezierCurve3:ld,SplineCurve:ud}),fd=class extends vu{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new dd[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new dd[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},pd=class extends fd{constructor(e){super(),this.type=`Path`,this.currentPoint=new H,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new od(this.currentPoint.clone(),new H(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new cd(this.currentPoint.clone(),new H(e,t),new H(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new id(this.currentPoint.clone(),new H(e,t),new H(n,r),new H(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new ud([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new yu(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},md=class extends pd{constructor(e){super(e),this.uuid=Tn(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new pd().fromJSON(n))}return this}};function hd(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=gd(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=function(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=gd(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(ef(o))}i.sort(Cd);for(let e=0;e<i.length;e++)n=wd(i[e],n);return n}(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return vd(a,o,n,s,c,l,0),o}function gd(e,t,n,r,i){let a;if(i===function(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=ff(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=ff(i/r|0,e[i],e[i+1],a);return a&&of(a,a.next)&&(pf(a),a=a.next),a}function _d(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(of(n,n.next)||af(n.prev,n,n.next)===0)){if(pf(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function vd(e,t,n,r,i,a,o){if(!e)return;!o&&a&&function(e,t,n,r){let i=e;do i.z===0&&(i.z=Ed(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,function(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}(i)}(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?bd(e,r,i,a):yd(e))t.push(c.i,e.i,l.i),pf(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=xd(_d(e),t),vd(e,t,n,r,i,a,2)):o===2&&Sd(e,t,n,r,i,a):vd(_d(e),t,n,r,i,a,1);break}}}function yd(e){let t=e.prev,n=e.next;if(af(t,e,n)>=0)return!1;let r=t.x,i=e.x,a=n.x,o=t.y,s=e.y,c=n.y,l=Math.min(r,i,a),u=Math.min(o,s,c),d=Math.max(r,i,a),f=Math.max(o,s,c),p=n.next;for(;p!==t;){if(p.x>=l&&p.x<=d&&p.y>=u&&p.y<=f&&nf(r,o,i,s,a,c,p.x,p.y)&&af(p.prev,p,p.next)>=0)return!1;p=p.next}return!0}function bd(e,t,n,r){let i=e.prev,a=e.next;if(af(i,e,a)>=0)return!1;let o=i.x,s=e.x,c=a.x,l=i.y,u=e.y,d=a.y,f=Math.min(o,s,c),p=Math.min(l,u,d),m=Math.max(o,s,c),h=Math.max(l,u,d),g=Ed(f,p,t,n,r),_=Ed(m,h,t,n,r),v=e.prevZ,y=e.nextZ;for(;v&&v.z>=g&&y&&y.z<=_;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&nf(o,l,s,u,c,d,v.x,v.y)&&af(v.prev,v,v.next)>=0||(v=v.prevZ,y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&nf(o,l,s,u,c,d,y.x,y.y)&&af(y.prev,y,y.next)>=0))return!1;y=y.nextZ}for(;v&&v.z>=g;){if(v.x>=f&&v.x<=m&&v.y>=p&&v.y<=h&&v!==i&&v!==a&&nf(o,l,s,u,c,d,v.x,v.y)&&af(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;y&&y.z<=_;){if(y.x>=f&&y.x<=m&&y.y>=p&&y.y<=h&&y!==i&&y!==a&&nf(o,l,s,u,c,d,y.x,y.y)&&af(y.prev,y,y.next)>=0)return!1;y=y.nextZ}return!0}function xd(e,t){let n=e;do{let r=n.prev,i=n.next.next;!of(r,i)&&sf(r,n,n.next,i)&&uf(r,i)&&uf(i,r)&&(t.push(r.i,n.i,i.i),pf(n),pf(n.next),n=e=i),n=n.next}while(n!==e);return _d(n)}function Sd(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&rf(o,e)){let s=df(o,e);o=_d(o,o.next),s=_d(s,s.next),vd(o,t,n,r,i,a,0),vd(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function Cd(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function wd(e,t){let n=function(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(of(e,n))return n;do{if(of(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&tf(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);uf(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&Td(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}(e,t);if(!n)return t;let r=df(n,e);return _d(r,r.next),_d(n,n.next)}function Td(e,t){return af(e.prev,e,t.prev)<0&&af(t.next,e,e.next)<0}function Ed(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function ef(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function tf(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function nf(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&tf(e,t,n,r,i,a,o,s)}function rf(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!function(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&sf(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}(e,t)&&(uf(e,t)&&uf(t,e)&&function(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}(e,t)&&(af(e.prev,e,t.prev)||af(e,t.prev,t))||of(e,t)&&af(e.prev,e,e.next)>0&&af(t.prev,t,t.next)>0)}function af(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function of(e,t){return e.x===t.x&&e.y===t.y}function sf(e,t,n,r){let i=lf(af(e,t,n)),a=lf(af(e,t,r)),o=lf(af(n,r,e)),s=lf(af(n,r,t));return!!(i!==a&&o!==s||i===0&&cf(e,n,t)||a===0&&cf(e,r,t)||o===0&&cf(n,e,r)||s===0&&cf(n,t,r))}function cf(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function lf(e){return e>0?1:e<0?-1:0}function uf(e,t){return af(e.prev,e,e.next)<0?af(e,t,e.next)>=0&&af(e,e.prev,t)>=0:af(e,t,e.prev)<0||af(e,e.next,t)<0}function df(e,t){let n=mf(e.i,e.x,e.y),r=mf(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function ff(e,t,n,r){let i=mf(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function pf(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function mf(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}var hf=class{static triangulate(e,t,n=2){return hd(e,t,n)}},gf=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];_f(e),vf(n,e);let a=e.length;t.forEach(_f);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,vf(n,t[e]);let o=hf.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function _f(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function vf(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var yf=class e extends ls{constructor(e=new md([new H(.5,.5),new H(-.5,.5),new H(-.5,-.5),new H(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new J(r,3)),this.setAttribute(`uv`,new J(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?bf:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new U,b=new U,x=new U}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;gf.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];gf.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||B(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new H(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new H(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,ee=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),ee=ee.concat(N)}let te;if(p===0)te=gf.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);ae(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);ae(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}te=gf.triangulateShape(e,t)}let ne=te.length,re=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],ee[e],re):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),ae(x.x,x.y,x.z)):ae(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],ee[t],re):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),ae(x.x,x.y,x.z)):ae(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);ae(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?ae(i.x,i.y+g[s-1].y,g[s-1].x+n):ae(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<ne;e++){let n=te[e];oe(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<ne;e++){let n=te[e];oe(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<ne;e++){let t=te[e];oe(t[2],t[1],t[0])}for(let e=0;e<ne;e++){let t=te[e];oe(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ie(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ie(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ie(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);se(t+r+n,t+i+n,t+i+a,t+r+a)}}}function ae(e,t,n){a.push(e),a.push(t),a.push(n)}function oe(e,t,i){ce(e),ce(t),ce(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);P(o[0]),P(o[1]),P(o[2])}function se(e,t,i,a){ce(e),ce(t),ce(a),ce(t),ce(i),ce(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);P(s[0]),P(s[1]),P(s[3]),P(s[1]),P(s[2]),P(s[3])}function ce(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function P(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new dd[i.type]().fromJSON(i)),new e(r,t.options)}},bf={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new H(a,o),new H(s,c),new H(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new H(o,1-c),new H(l,1-d),new H(f,1-m),new H(h,1-_)]:[new H(s,1-c),new H(u,1-d),new H(p,1-m),new H(g,1-_)]}},xf=class e extends ls{constructor(e=[new H(0,-.5),new H(.5,0),new H(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=V(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new U,d=new H,f=new U,p=new U,m=new U,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r+e.length,o=r+e.length+1,s=r+1;i.push(r,a,s),i.push(o,s,a)}this.setIndex(i),this.setAttribute(`position`,new J(a,3)),this.setAttribute(`uv`,new J(o,2)),this.setAttribute(`normal`,new J(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},Sf=class e extends ls{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Cf=class e extends ls{constructor(e=new md([new H(0,.5),new H(-.5,-.5),new H(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new J(r,3)),this.setAttribute(`normal`,new J(i,3)),this.setAttribute(`uv`,new J(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;gf.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];gf.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=gf.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return function(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}},wf=class e extends ls{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new U,d=new U,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Tf=class e extends ls{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new U,f=new U,p=new U;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},Ef=class e extends ls{constructor(e=new ld(new U(-1,-1,0),new U(-1,1,0),new U(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new U,s=new U,c=new H,l=new U,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),function(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}()})(),this.setIndex(p),this.setAttribute(`position`,new J(u,3)),this.setAttribute(`normal`,new J(d,3)),this.setAttribute(`uv`,new J(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this.tangents=e.tangents,this.normals=e.normals,this.binormals=e.binormals,this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new dd[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function ep(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(np(i))i.isRenderTargetTexture?(z(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(np(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function tp(e){let t={};for(let n=0;n<e.length;n++){let r=ep(e[n]);for(let e in r)t[e]=r[e]}return t}function np(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function rp(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:G.workingColorSpace}var ip={clone:ep,merge:tp},ap=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,op=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sp=class extends ys{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ap,this.fragmentShader=op,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ep(e.uniforms),this.uniformsGroups=function(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new H().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new Sr().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new K().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},cp=class extends sp{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},lp=class extends ys{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},up=class extends ys{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new H(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new li,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},dp=class extends ys{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=on,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fp=class extends ys{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pp(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function mp(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var hp=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},gp=class extends hp{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nn,endingEnd:nn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case rn:i=e,o=2*t-n;break;case an:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case rn:a=e,s=2*n-t;break;case an:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},_p=class extends hp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},vp=class extends hp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yp=class extends hp{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Sp(n,t,g,y,r);i[p]=bp(x,o,_,b,m)}return i}};function bp(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function xp(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Sp(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=bp(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=xp(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Cp=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=pp(t,this.TimeBufferType),this.values=pp(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pp(e.times,Array),values:pp(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),mp(e.settings)&&(n.settings={inTangents:pp(e.settings.inTangents,Array),outTangents:pp(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _p(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gp(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yp(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case Tt:t=this.InterpolantFactoryMethodDiscrete;break;case Et:t=this.InterpolantFactoryMethodLinear;break;case en:t=this.InterpolantFactoryMethodSmooth;break;case tn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return z(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Tt;case this.InterpolantFactoryMethodLinear:return Et;case this.InterpolantFactoryMethodSmooth:return en;case this.InterpolantFactoryMethodBezier:return tn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;mp(this.settings)&&(wp(this.settings.inTangents,e),wp(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;mp(this.settings)&&(Tp(this.settings.inTangents,e),Tp(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(B(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(B(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){B(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){B(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&ArrayBuffer.isView(r)&&!(r instanceof DataView))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){B(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===en,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,mp(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function wp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Tp(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Cp.prototype.ValueTypeName=``,Cp.prototype.TimeBufferType=Float32Array,Cp.prototype.ValueBufferType=Float32Array,Cp.prototype.DefaultInterpolation=Et;var Ep=class extends Cp{constructor(e,t,n){super(e,t,n)}};Ep.prototype.ValueTypeName=`bool`,Ep.prototype.ValueBufferType=Array,Ep.prototype.DefaultInterpolation=Tt,Ep.prototype.InterpolantFactoryMethodLinear=void 0,Ep.prototype.InterpolantFactoryMethodSmooth=void 0;var em=class extends Cp{constructor(e,t,n,r){super(e,t,n,r)}};em.prototype.ValueTypeName=`color`;var tm=class extends Cp{constructor(e,t,n,r){super(e,t,n,r)}};tm.prototype.ValueTypeName=`number`;var nm=class extends hp{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)or.slerpFlat(i,0,a,c-o,a,c,s);return i}},rm=class extends Cp{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new nm(this.times,this.values,this.getValueSize(),e)}};rm.prototype.ValueTypeName=`quaternion`,rm.prototype.InterpolantFactoryMethodSmooth=void 0;var im=class extends Cp{constructor(e,t,n){super(e,t,n)}};im.prototype.ValueTypeName=`string`,im.prototype.ValueBufferType=Array,im.prototype.DefaultInterpolation=Tt,im.prototype.InterpolantFactoryMethodLinear=void 0,im.prototype.InterpolantFactoryMethodSmooth=void 0;var am=class extends Cp{constructor(e,t,n,r){super(e,t,n,r)}};am.prototype.ValueTypeName=`vector`;var om=class extends ta{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},sm=new K,cm=new U,lm=new U,um=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new H(512,512),this.mapType=M,this.map=null,this.mapPass=null,this.matrix=new K,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new su,this._frameExtents=new H(1,1),this._viewportCount=1,this._viewports=[new Sr(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;cm.setFromMatrixPosition(e.matrixWorld),t.position.copy(cm),lm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(lm),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){sm.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(sm,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(sm)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},dm=new U,fm=new or,pm=new U,mm=class extends ta{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new K,this.projectionMatrix=new K,this.projectionMatrixInverse=new K,this.coordinateSystem=pn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(dm,fm,pm),pm.x===1&&pm.y===1&&pm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dm,fm,pm.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(dm,fm,pm),pm.x===1&&pm.y===1&&pm.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(dm,fm,pm.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},hm=new U,gm=new H,_m=new H,vm=class extends mm{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=wn*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Cn*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return wn*2*Math.atan(Math.tan(Cn*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){hm.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hm.x,hm.y).multiplyScalar(-e/hm.z),hm.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(hm.x,hm.y).multiplyScalar(-e/hm.z)}getViewSize(e,t){return this.getViewBounds(e,gm,_m),t.subVectors(_m,gm)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Cn*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ym=class extends um{constructor(){super(new vm(90,1,.5,500)),this.isPointLightShadow=!0}},bm=class extends om{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new ym}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},xm=class extends mm{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Sm=class extends ls{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type=`InstancedBufferGeometry`,this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}},Cm=-90,wm=1,Tm=class extends ta{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new vm(Cm,wm,e,t);r.layers=this.layers,this.add(r);let i=new vm(Cm,wm,e,t);i.layers=this.layers,this.add(i);let a=new vm(Cm,wm,e,t);a.layers=this.layers,this.add(a);let o=new vm(Cm,wm,e,t);o.layers=this.layers,this.add(o);let s=new vm(Cm,wm,e,t);s.layers=this.layers,this.add(s);let c=new vm(Cm,wm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Em=class extends vm{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},eh=RegExp(`[\\[\\]\\.:\\/]`,`g`),th=`[^\\[\\]\\.:\\/]`,nh=`((?:WC+[\\/:])*)`.replace(`WC`,th),rh=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,th),ih=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,th),ah=RegExp(`^`+nh+`([^\\[\\]:\\/]+)?`+rh+ih+`$`),oh=[`material`,`materials`,`bones`,`map`],sh=[`__proto__`,`constructor`,`prototype`],ch=class{constructor(e,t,n){let r=n||lh.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},lh=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(eh,``)}static parseTrackName(e){let t=ah.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);oh.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){z(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(sh.includes(r)||sh.includes(n.objectIndex)||sh.includes(i)||sh.includes(a)){B(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){B(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){B(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){B(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){B(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){B(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){B(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){B(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){B(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){B(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};lh.Composite=ch,lh.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},lh.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},lh.prototype.GetterByBindingType=[lh.prototype._getValue_direct,lh.prototype._getValue_array,lh.prototype._getValue_arrayElement,lh.prototype._getValue_toArray],lh.prototype.SetterByBindingTypeAndVersioning=[[lh.prototype._setValue_direct,lh.prototype._setValue_direct_setNeedsUpdate,lh.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[lh.prototype._setValue_array,lh.prototype._setValue_array_setNeedsUpdate,lh.prototype._setValue_array_setMatrixWorldNeedsUpdate],[lh.prototype._setValue_arrayElement,lh.prototype._setValue_arrayElement_setNeedsUpdate,lh.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[lh.prototype._setValue_fromArray,lh.prototype._setValue_fromArray_setNeedsUpdate,lh.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var uh=new K,dh=class{constructor(e,t,n=0,r=1/0){this.ray=new pc(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new ui,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):B(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return uh.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(uh),this}intersectObject(e,t=!0,n=[]){return ph(e,this,n,t),n.sort(fh),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)ph(e[r],this,n,t);return n.sort(fh),n}};function fh(e,t){return e.distance-t.distance}function ph(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)ph(r[e],t,n,!0)}}function mh(e,t,n,r){let i=function(e){switch(e){case M:case N:return{byteLength:1,components:1};case te:case ee:case ae:return{byteLength:2,components:1};case oe:case se:return{byteLength:2,components:4};case re:case ne:case ie:return{byteLength:4,components:1};case P:case le:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}(r);switch(n){case ue:return e*t;case he:case ge:return e*t/i.components*i.byteLength;case _e:case ve:return e*t*2/i.components*i.byteLength;case de:return e*t*3/i.components*i.byteLength;case fe:case ye:return e*t*4/i.components*i.byteLength;case be:case xe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Se:case Ce:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Te:case et:return Math.max(e,16)*Math.max(t,8)/4;case we:case Ee:return Math.max(e,8)*Math.max(t,8)/2;case tt:case nt:case it:case at:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case rt:case ot:case st:case ct:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case lt:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case ut:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case F:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case dt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case ft:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case pt:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case I:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case mt:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case L:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case R:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case ht:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case gt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case _t:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case vt:case yt:case bt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case xt:case St:return Math.ceil(e/4)*Math.ceil(t/4)*8;case Ct:case wt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}}),typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?z(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function hh(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function gh(e){let t=new WeakMap;function n(e,t){return e.start-t.start}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(r,i){if(r.isInterleavedBufferAttribute&&(r=r.data),r.isGLBufferAttribute){let e=t.get(r);(!e||e.version<r.version)&&t.set(r,{buffer:r.buffer,type:r.type,bytesPerElement:r.elementSize,version:r.version});return}let a=t.get(r);if(a===void 0)t.set(r,function(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}(r,i));else if(a.version<r.version){if(a.size!==r.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);(function(t,r,i){let a=r.array,o=r.updateRanges;if(e.bindBuffer(i,t),o.length===0)e.bufferSubData(i,0,a);else{o.sort(n);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(i,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}r.clearUpdateRanges()}r.onUploadCallback()})(a.buffer,r,i),a.version=r.version}}}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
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
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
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
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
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
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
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
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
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
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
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
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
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
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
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
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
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
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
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
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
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
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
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
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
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
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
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
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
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
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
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
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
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
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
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
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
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
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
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
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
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
}`},_h=class extends wr{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new uu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new hu(5,5,5),i=new sp({name:`CubemapFromEquirect`,uniforms:ep(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new al(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=k),new Tm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},vh=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new Tm(1,10,null),this._boxMesh=new al(new hu(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=xh(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Sh(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=xh(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function yh(e,t,n){return new _h(e,{minFilter:j,generateMipmaps:t,type:ae,colorSpace:cn,depthBuffer:n})}function bh(e,t,n){return new sp({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function xh(e){return bh(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Sh(e){return bh(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var Ch=256,wh=256,Th=512,Eh=class{constructor(e){this._cubeMapGenerator=new vh(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(tr(6/i),16),Ch),o=Math.min(2*a,wh),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=yh(a,!1,!1),n.texture.minFilter=k);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=bh(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`));let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(tr(n),wh),Th);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=yh(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}},X={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new W}},envmap:{envMap:{value:null},envMapRotation:{value:new W},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new W}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new W}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new W},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new W},normalScale:{value:new H(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new W},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new W}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new W}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new W}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0},uvTransform:{value:new W}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new H(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new W},alphaMap:{value:null},alphaMapTransform:{value:new W},alphaTest:{value:0}}},eg={basic:{uniforms:tp([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:tp([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:tp([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:tp([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:tp([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new q(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:tp([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:tp([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:tp([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:tp([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:tp([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:tp([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new W},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new W}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:tp([X.common,X.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:tp([X.lights,X.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};eg.physical={uniforms:tp([eg.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new W},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new W},clearcoatNormalScale:{value:new H(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new W},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new W},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new W},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new W},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new W},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new W},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new W},transmissionSamplerSize:{value:new H},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new W},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new W},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new W},anisotropyVector:{value:new H},anisotropyMap:{value:null},anisotropyMapTransform:{value:new W}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var tg={r:0,b:0,g:0},ng=new K,rg=new W;rg.set(-1,0,0,0,1,0,0,0,1);function ig(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(n){let r=n.isScene===!0?n.background:null;if(r&&r.isTexture){let i=r.mapping;r=(i===301||i===302||i===303||i===304)&&n.backgroundBlurriness>0&&r.isPMREMTexture===!1?function(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Eh(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}(n):t.get(r)}return r}function g(t,r){t.getRGB(tg,rp(e)),n.buffers.color.setClear(tg.r,tg.g,tg.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,g(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,g(o,s)},render:function(t){let r=!1,i=h(t);i===null?g(o,s):i&&i.isColor&&(g(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new al(new hu(1,1,1),new sp({name:`BackgroundCubeMaterial`,uniforms:ep(eg.backgroundCube.uniforms),vertexShader:eg.backgroundCube.vertexShader,fragmentShader:eg.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ng.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(rg),l.material.toneMapped=G.getTransfer(i.colorSpace)!==un,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new al(new Sf(2,2),new sp({name:`BackgroundMaterial`,uniforms:ep(eg.background.uniforms),vertexShader:eg.background.vertexShader,fragmentShader:eg.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=G.getTransfer(i.colorSpace)!==un,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}}}function ag(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=l(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function u(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function d(e){f(e,0)}function f(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function p(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function m(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function h(){g(),o=!0,a!==i&&(a=i,s(a.object))}function g(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,i,c,h,g){let _=!1,v=function(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,u=s[c];u===void 0&&(u={},s[c]=u);let d=u[i.id];d===void 0&&(d={},u[i.id]=d);let f=d[o];return f===void 0&&(f=l(e.createVertexArray()),d[o]=f),f}(n,h,c,i);a!==v&&(a=v,s(a.object)),(_=function(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}(n,h,c,g))&&function(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}(n,h,c,g),g!==null&&t.update(g,e.ELEMENT_ARRAY_BUFFER),(_||o)&&(o=!1,function(n,r,i,a){u();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,p=c.bytesPerElement,h=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,g=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,c*p,(g+o/i.locationSize*e)*p,h)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)f(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)d(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)m(i.location+e,o/i.locationSize,u,r,o*p,o/i.locationSize*e*p,h)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}p()}(n,i,c,h),g!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(g).buffer))},reset:h,resetDefaultState:g,dispose:function(){h();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:u,enableAttribute:d,disableUnusedAttributes:p}}function og(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function sg(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(z(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&z(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&z(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function cg(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _s,s=new W,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var lg=256,ug=3,dg=20,fg=256,pg=16,mg=3,hg=new U,gg=new q,_g=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new vh(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=hg}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(gg));let h=new Tm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(lg,tr(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?lg:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=yh(e,!1,!1),n=Math.log2(e)-ug;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=yh(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=bh(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${fg}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`),this._integrationMaterial=bh(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:pg}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`));let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/pg);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-mg)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(fg*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=bh(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${dg}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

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

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`));let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function vg(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function a(e){let n=e.target;n.removeEventListener(`dispose`,a);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function o(e){let t=e.target;t.removeEventListener(`dispose`,o);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(s,c=!1){return s==null?null:c?function(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,s=i===301||i===302;if(a||s){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new _g(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||s&&c&&function(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}(c)?(r===null&&(r=new _g(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,o),i.texture):null}}}return t}(s):function(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return i(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let o=new _h(r.height);return o.fromEquirectangularTexture(e,n),t.set(n,o),n.addEventListener(`dispose`,a),i(o.texture,n.mapping)}return null}}}return n}(s)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function yg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&vn(`WebGLRenderer: `+e+` extension not supported.`),t}}}function bg(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?xo:bo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function xg(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function Sg(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:B(`WebGLInfo: Unknown draw mode:`,r)}}}}function Cg(e,t,n){let r=new WeakMap,i=new Sr;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new Tr(h,p,m,u);g.type=ie,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}d={count:u,texture:g,size:new H(p,m)},r.set(o,d),o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function wg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var Tg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function Eg(e,t,n,r,i,a){let o=new wr(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ls;u.setAttribute(`position`,new J([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new J([0,2,0,0,2,0],2));let d=new cp({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),f=new al(u,d),p=new xm(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new wr(t,n,{type:ae,depthBuffer:!1,stencilBuffer:!1}),c=new wr(t,n,{type:ae,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new fu(t,n),a===!0&&(l.format=me,l.type=ce)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},G.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=Tg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var e_=new xr,t_=new fu(1,1),n_=new pu(1),r_=new Tr,i_=new r,a_=new uu,o_=[],s_=[],c_=new Float32Array(16),l_=new Float32Array(9),u_=new Float32Array(4);function d_(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=o_[i];if(a===void 0&&(a=new Float32Array(i),o_[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function f_(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function p_(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function m_(e,t){let n=s_[t];n===void 0&&(n=new Int32Array(t),s_[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function h_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function g_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(f_(n,t))return;e.uniform2fv(this.addr,t),p_(n,t)}}function __(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(f_(n,t))return;e.uniform3fv(this.addr,t),p_(n,t)}}function v_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(f_(n,t))return;e.uniform4fv(this.addr,t),p_(n,t)}}function y_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(f_(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),p_(n,t)}else{if(f_(n,r))return;u_.set(r),e.uniformMatrix2fv(this.addr,!1,u_),p_(n,r)}}function b_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(f_(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),p_(n,t)}else{if(f_(n,r))return;l_.set(r),e.uniformMatrix3fv(this.addr,!1,l_),p_(n,r)}}function x_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(f_(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),p_(n,t)}else{if(f_(n,r))return;c_.set(r),e.uniformMatrix4fv(this.addr,!1,c_),p_(n,r)}}function S_(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function C_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(f_(n,t))return;e.uniform2iv(this.addr,t),p_(n,t)}}function w_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(f_(n,t))return;e.uniform3iv(this.addr,t),p_(n,t)}}function T_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(f_(n,t))return;e.uniform4iv(this.addr,t),p_(n,t)}}function E_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function e1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(f_(n,t))return;e.uniform2uiv(this.addr,t),p_(n,t)}}function t1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(f_(n,t))return;e.uniform3uiv(this.addr,t),p_(n,t)}}function n1(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(f_(n,t))return;e.uniform4uiv(this.addr,t),p_(n,t)}}function r1(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function i1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?r1(t_):e_,n.setTexture2D(t||a,i)}function a1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||i_,i)}function o1(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?r1(n_):a_,n.setTextureCube(t||a,i)}function s1(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||r_,i)}function c1(e,t){e.uniform1fv(this.addr,t)}function l1(e,t){let n=d_(t,this.size,2);e.uniform2fv(this.addr,n)}function u1(e,t){let n=d_(t,this.size,3);e.uniform3fv(this.addr,n)}function d1(e,t){let n=d_(t,this.size,4);e.uniform4fv(this.addr,n)}function f1(e,t){let n=d_(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function p1(e,t){let n=d_(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function m1(e,t){let n=d_(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function h1(e,t){e.uniform1iv(this.addr,t)}function g1(e,t){e.uniform2iv(this.addr,t)}function _1(e,t){e.uniform3iv(this.addr,t)}function v1(e,t){e.uniform4iv(this.addr,t)}function y1(e,t){e.uniform1uiv(this.addr,t)}function b1(e,t){e.uniform2uiv(this.addr,t)}function x1(e,t){e.uniform3uiv(this.addr,t)}function S1(e,t){e.uniform4uiv(this.addr,t)}function C1(e,t,n){let r=this.cache,i=t.length,a=m_(n,i),o;f_(r,a)||(e.uniform1iv(this.addr,a),p_(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?r1(t_):e_;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function w1(e,t,n){let r=this.cache,i=t.length,a=m_(n,i);f_(r,a)||(e.uniform1iv(this.addr,a),p_(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||i_,a[e])}function T1(e,t,n){let r=this.cache,i=t.length,a=m_(n,i),o;f_(r,a)||(e.uniform1iv(this.addr,a),p_(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?r1(n_):a_;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function E1(e,t,n){let r=this.cache,i=t.length,a=m_(n,i);f_(r,a)||(e.uniform1iv(this.addr,a),p_(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||r_,a[e])}var e0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=function(e){switch(e){case 5126:return h_;case 35664:return g_;case 35665:return __;case 35666:return v_;case 35674:return y_;case 35675:return b_;case 35676:return x_;case 5124:case 35670:return S_;case 35667:case 35671:return C_;case 35668:case 35672:return w_;case 35669:case 35673:return T_;case 5125:return E_;case 36294:return e1;case 36295:return t1;case 36296:return n1;case 35678:case 36198:case 36298:case 36306:case 35682:return i1;case 35679:case 36299:case 36307:return a1;case 35680:case 36300:case 36308:case 36293:return o1;case 36289:case 36303:case 36311:case 36292:return s1}}(t.type)}},t0=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=function(e){switch(e){case 5126:return c1;case 35664:return l1;case 35665:return u1;case 35666:return d1;case 35674:return f1;case 35675:return p1;case 35676:return m1;case 5124:case 35670:return h1;case 35667:case 35671:return g1;case 35668:case 35672:return _1;case 35669:case 35673:return v1;case 5125:return y1;case 36294:return b1;case 36295:return x1;case 36296:return S1;case 35678:case 36198:case 36298:case 36306:case 35682:return C1;case 35679:case 36299:case 36307:return w1;case 35680:case 36300:case 36308:case 36293:return T1;case 36289:case 36303:case 36311:case 36292:return E1}}(t.type)}},n0=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},r0=/(\w+)(\])?(\[|\.)?/g;function i0(e,t){e.seq.push(t),e.map[t.id]=t}function a0(e,t,n){let r=e.name,i=r.length;for(r0.lastIndex=0;;){let a=r0.exec(r),o=r0.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){i0(n,l===void 0?new e0(s,e,t):new t0(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new n0(s),i0(n,e)),n=e}}}var o0=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);a0(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function s0(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var c0=37297,l0=0,u0=new W;function d0(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+function(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}(e.getShaderSource(t),r)}return i}var f0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},p0=new U;function m0(e){return e!==``}function h0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function g0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var _0=/^[ \t]*#include +<([\w\d./]+)>/gm;function v0(e){return e.replace(_0,y0)}function y0(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return v0(n)}var b0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function x0(e){return e.replace(b0,S0)}function S0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function C0(e){let t=`precision ${e.precision} float;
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
#define LOW_PRECISION`),t}var w0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},T0={302:`ENVMAP_MODE_REFRACTION`},E0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ev(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return w0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:T0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:E0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(m0).join(`
`),p=function(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(m0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(m0).join(`
`)).length>0&&(g+=`
`)):(h=[C0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(m0).join(`
`),g=[C0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=f0[t];return n===void 0?(z(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,function(e,t){let n=function(e){G._getMatrix(u0,G.workingColorSpace,e);let t=`mat3( ${u0.elements.map(e=>e.toFixed(4))} )`;switch(G.getTransfer(e)){case ln:return[t,`LinearTransferOETF`];case un:return[t,`sRGBTransferOETF`];default:return z(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(G.getLuminanceCoefficients(p0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${p0.x.toFixed(4)}, ${p0.y.toFixed(4)}, ${p0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(m0).join(`
`)),o=v0(o),o=h0(o,n),o=g0(o,n),s=v0(s),s=h0(s,n),s=g0(s,n),o=x0(o),s=x0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=s0(i,i.VERTEX_SHADER,v),x=s0(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=d0(i,b,`vertex`),n=d0(i,x,`fragment`);B(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):z(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new o0(i,m),w=function(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,c0)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=l0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var tv=0,nv=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new rv(e),t.set(e,n)),n}},rv=class{constructor(e){this.id=tv++,this.code=e,this.usedTimes=0}};function iv(e,t,n,r,i,a){let o=new ui,s=new nv,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&z(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=eg[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,ee=m.isBatchedMesh===!0,te=!!i.map,ne=!!i.matcap,re=!!x,ie=re&&x.isPMREMTexture===!0,ae=!!i.aoMap,oe=!!i.lightMap,se=!!i.bumpMap&&i.wireframe===!1,ce=!!i.normalMap,P=!!i.displacementMap,le=!!i.emissiveMap,ue=!!i.metalnessMap,de=!!i.roughnessMap,fe=i.anisotropy>0,pe=i.clearcoat>0,me=i.diffuseRoughness>0,he=i.dispersion>0,ge=i.retroreflectivity>0,_e=i.iridescence>0,ve=i.sheen>0,ye=i.transmission>0,be=fe&&!!i.anisotropyMap,xe=pe&&!!i.clearcoatMap,Se=pe&&!!i.clearcoatNormalMap,Ce=pe&&!!i.clearcoatRoughnessMap,we=me&&!!i.diffuseRoughnessMap,Te=_e&&!!i.iridescenceMap,Ee=_e&&!!i.iridescenceThicknessMap,et=ve&&!!i.sheenColorMap,tt=ve&&!!i.sheenRoughnessMap,nt=!!i.specularMap,rt=!!i.specularColorMap,it=!!i.specularIntensityMap,at=ye&&!!i.transmissionMap,ot=ye&&!!i.thicknessMap,st=!!i.gradientMap,ct=!!i.alphaMap,lt=i.alphaTest>0,ut=!!i.alphaHash,F=!!i.extensions,dt=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(dt=e.toneMapping);let ft=ie?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,pt={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:ee,batchingColor:ee&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:G.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:ne,envMap:re,envMapMode:re&&x.mapping,envMapPMREM:ie,envMapMaxLod:ie?ft.length-1:null,envMapSize:ie?ft[0].width:null,aoMap:ae,lightMap:oe,bumpMap:se,normalMap:ce,displacementMap:P,emissiveMap:le,normalMapObjectSpace:ce&&i.normalMapType===1,normalMapTangentSpace:ce&&i.normalMapType===0,packedNormalMap:ce&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:ue,roughnessMap:de,anisotropy:fe,anisotropyMap:be,clearcoat:pe,clearcoatMap:xe,clearcoatNormalMap:Se,clearcoatRoughnessMap:Ce,diffuseRoughness:me,diffuseRoughnessMap:we,dispersion:he,retroreflection:ge,iridescence:_e,iridescenceMap:Te,iridescenceThicknessMap:Ee,sheen:ve,sheenColorMap:et,sheenRoughnessMap:tt,specularMap:nt,specularColorMap:rt,specularIntensityMap:it,transmission:ye,transmissionMap:at,thicknessMap:ot,gradientMap:st,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:ct,alphaTest:lt,alphaHash:ut,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:ae&&p(i.aoMap.channel),lightMapUv:oe&&p(i.lightMap.channel),bumpMapUv:se&&p(i.bumpMap.channel),normalMapUv:ce&&p(i.normalMap.channel),displacementMapUv:P&&p(i.displacementMap.channel),emissiveMapUv:le&&p(i.emissiveMap.channel),metalnessMapUv:ue&&p(i.metalnessMap.channel),roughnessMapUv:de&&p(i.roughnessMap.channel),anisotropyMapUv:be&&p(i.anisotropyMap.channel),clearcoatMapUv:xe&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:Se&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ce&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:we&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Te&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ee&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:et&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:tt&&p(i.sheenRoughnessMap.channel),specularMapUv:nt&&p(i.specularMap.channel),specularColorMapUv:rt&&p(i.specularColorMap.channel),specularIntensityMapUv:it&&p(i.specularIntensityMap.channel),transmissionMapUv:at&&p(i.transmissionMap.channel),thicknessMapUv:ot&&p(i.thicknessMap.channel),alphaMapUv:ct&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ce||fe),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(te||ct),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ce===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:dt,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&G.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:le&&i.emissiveMap.isVideoTexture===!0&&G.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:F&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(F&&i.extensions.multiDraw===!0||ee)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return pt.vertexUv1s=c.has(1),pt.vertexUv2s=c.has(2),pt.vertexUv3s=c.has(3),c.clear(),pt},getProgramCacheKey:function(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(t.push(e.precision),t.push(e.outputColorSpace),t.push(e.envMapMode),t.push(e.envMapPMREM),t.push(e.envMapMaxLod),t.push(e.envMapSize),t.push(e.mapUv),t.push(e.alphaMapUv),t.push(e.lightMapUv),t.push(e.aoMapUv),t.push(e.bumpMapUv),t.push(e.normalMapUv),t.push(e.displacementMapUv),t.push(e.emissiveMapUv),t.push(e.metalnessMapUv),t.push(e.roughnessMapUv),t.push(e.anisotropyMapUv),t.push(e.clearcoatMapUv),t.push(e.clearcoatNormalMapUv),t.push(e.clearcoatRoughnessMapUv),t.push(e.diffuseRoughnessMapUv),t.push(e.iridescenceMapUv),t.push(e.iridescenceThicknessMapUv),t.push(e.sheenColorMapUv),t.push(e.sheenRoughnessMapUv),t.push(e.specularMapUv),t.push(e.specularColorMapUv),t.push(e.specularIntensityMapUv),t.push(e.transmissionMapUv),t.push(e.thicknessMapUv),t.push(e.combine),t.push(e.fogExp2),t.push(e.sizeAttenuation),t.push(e.morphTargetsCount),t.push(e.numSunLights),t.push(e.numDirLights),t.push(e.numPointLights),t.push(e.numSpotLights),t.push(e.numSpotLightMaps),t.push(e.numHemiLights),t.push(e.numRectAreaLights),t.push(e.numSunLightShadows),t.push(e.numDirLightShadows),t.push(e.numPointLightShadows),t.push(e.numSpotLightShadows),t.push(e.numSpotLightShadowsWithMaps),t.push(e.numLightProbeGrids),t.push(e.shadowMapType),t.push(e.toneMapping),t.push(e.numClippingPlanes),t.push(e.numClipIntersection),t.push(e.depthPacking),o.disableAll(),e.instancing&&o.enable(0),e.instancingColor&&o.enable(1),e.instancingMorph&&o.enable(2),e.matcap&&o.enable(3),e.envMap&&o.enable(4),e.normalMapObjectSpace&&o.enable(5),e.normalMapTangentSpace&&o.enable(6),e.clearcoat&&o.enable(7),e.iridescence&&o.enable(8),e.alphaTest&&o.enable(9),e.vertexColors&&o.enable(10),e.vertexAlphas&&o.enable(11),e.vertexUv1s&&o.enable(12),e.vertexUv2s&&o.enable(13),e.vertexUv3s&&o.enable(14),e.vertexTangents&&o.enable(15),e.anisotropy&&o.enable(16),e.alphaHash&&o.enable(17),e.batching&&o.enable(18),e.dispersion&&o.enable(19),e.retroreflection&&o.enable(24),e.diffuseRoughness&&o.enable(25),e.batchingColor&&o.enable(20),e.gradientMap&&o.enable(21),e.packedNormalMap&&o.enable(22),e.vertexNormals&&o.enable(23),t.push(o.mask),o.disableAll(),e.fog&&o.enable(0),e.useFog&&o.enable(1),e.flatShading&&o.enable(2),e.logarithmicDepthBuffer&&o.enable(3),e.reversedDepthBuffer&&o.enable(4),e.skinning&&o.enable(5),e.morphTargets&&o.enable(6),e.morphNormals&&o.enable(7),e.morphColors&&o.enable(8),e.premultipliedAlpha&&o.enable(9),e.shadowMapEnabled&&o.enable(10),e.doubleSided&&o.enable(11),e.flipSided&&o.enable(12),e.useDepthPacking&&o.enable(13),e.dithering&&o.enable(14),e.transmission&&o.enable(15),e.sheen&&o.enable(16),e.opaque&&o.enable(17),e.pointsUvs&&o.enable(18),e.decodeVideoTexture&&o.enable(19),e.decodeVideoTextureEmissive&&o.enable(20),e.alphaToCoverage&&o.enable(21),e.numLightProbeGrids>0&&o.enable(22),e.hasPositionAttribute&&o.enable(23),t.push(o.mask)),t.push(e.customProgramCacheKey),t.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=eg[t];n=ip.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new ev(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function av(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function ov(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function sv(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function cv(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||ov),r.length>1&&r.sort(t||sv),i.length>1&&i.sort(t||sv)}}}function lv(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new cv,e.set(t,[i])):n>=r.length?(i=new cv,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function uv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new U,color:new q};break;case`SpotLight`:n={position:new U,direction:new U,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new U,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new U,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new U,halfWidth:new U,halfHeight:new U}}return e[t.id]=n,n}}}var dv=0;function fv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function pv(e){let t=new uv,n=function(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new H,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new U,a=new K,o=new K;return{setup:function(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(fv);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=dv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function mv(e){let t=new pv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function hv(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new mv(e),t.set(n,[a])):r>=i.length?(a=new mv(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var gv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,_v=`uniform sampler2D shadow_pass;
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
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,vv=[new U(1,0,0),new U(-1,0,0),new U(0,1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1)],yv=[new U(0,-1,0),new U(0,-1,0),new U(0,0,1),new U(0,0,-1),new U(0,-1,0),new U(0,-1,0)],bv=new K,xv=new U,Sv=new U;function Cv(e,t,n){let r=new su,i=new H,a=new H,o=new Sr,s=new dp,c=new fp,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new sp({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new H},radius:{value:4}},vertexShader:gv,fragmentShader:_v}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ls;m.setAttribute(`position`,new yo(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new al(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(z(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){z(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){z(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new wr(i.x,i.y,{format:_e,type:ae,minFilter:k,magFilter:k,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new fu(i.x,i.y,ie),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=pe,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=E,d.map.depthTexture.magFilter=E}else l.isPointLight?(d.map=new _h(i.x),d.map.depthTexture=new pu(i.x,re)):(d.map=new wr(i.x,i.y),d.map.depthTexture=new fu(i.x,i.y,re)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=pe,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=k,d.map.depthTexture.magFilter=k):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=E,d.map.depthTexture.magFilter=E);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),xv.setFromMatrixPosition(l.matrixWorld),e.position.copy(xv),Sv.copy(e.position),Sv.add(vv[t]),e.up.copy(yv[t]),e.lookAt(Sv),e.updateMatrixWorld(),n.makeTranslation(-xv.x,-xv.y,-xv.z),bv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(bv,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new wr(i.x,i.y,{format:_e,type:ae}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function wv(e,t){let n=new function(){let t=!1,n=new Sr,r=null,i=new Sr(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?se(e.DEPTH_TEST):ce(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=yn[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?se(e.STENCIL_TEST):ce(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,ee={},te=e.getParameter(e.SCISSOR_BOX),ne=e.getParameter(e.VIEWPORT),re=new Sr().fromArray(te),ie=new Sr().fromArray(ne);function ae(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let oe={};oe[e.TEXTURE_2D]=ae(e.TEXTURE_2D,e.TEXTURE_2D,1),oe[e.TEXTURE_CUBE_MAP]=ae(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),oe[e.TEXTURE_2D_ARRAY]=ae(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),oe[e.TEXTURE_3D]=ae(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),se(e.DEPTH_TEST),r.setFunc(3),de(!1),fe(1),se(e.CULL_FACE),ue(0);function se(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ce(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let P={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};P[103]=e.MIN,P[104]=e.MAX;let le={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ue(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ce(e.BLEND),p=!1);else if(p===!1&&(se(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:B(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:B(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:B(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:B(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(P[n],P[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(le[r],le[i],le[o],le[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function de(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function fe(t){t===0?ce(e.CULL_FACE):(se(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function pe(t,n,i){t?(se(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ce(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:se,disable:ce,bindFramebuffer:function(t,n){return t===e.FRAMEBUFFER?l[e.DRAW_FRAMEBUFFER]===n&&l[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),l[e.DRAW_FRAMEBUFFER]=n,l[e.READ_FRAMEBUFFER]=n,!0):l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,!0)},getBoundFramebuffer:function(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),l[t]||null},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:ue,setMaterial:function(t,a){t.side===2?ce(e.CULL_FACE):se(e.CULL_FACE);let o=t.side===1;a&&(o=!o),de(o),t.blending===1&&t.transparent===!1?ue(0):ue(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),pe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?se(e.SAMPLE_ALPHA_TO_COVERAGE):ce(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:de,setCullFace:fe,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:pe,setScissorTest:function(t){t?se(e.SCISSOR_TEST):ce(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=ee[r];i===void 0&&(i={type:void 0,texture:void 0},ee[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||oe[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=ee[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){B(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){B(`WebGLState:`,e)}},scissor:function(t){re.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),re.copy(t))},viewport:function(t){ie.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ie.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,ee={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new q(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,re.set(0,0,e.canvas.width,e.canvas.height),ie.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function Tv(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new H,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):mn(`canvas`)}function v(e,t,n){let r=1,i=Te(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),z(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&z(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];z(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||z(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?ln:G.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function M(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,z(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function N(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function ee(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function te(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function ne(e){ie(e.target)}function re(e){ae(e.target)}function ie(e){e.removeEventListener(`dispose`,ne),te(e),function(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&oe(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function ae(t){t.removeEventListener(`dispose`,re),te(t),function(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&ie(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}(t)}function oe(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}let se=0;function ce(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)z(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)z(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function P(t,o){let s=r.get(t);t.version>0&&s.__version!==t.version?function(t,o,s){if(o.image.length!==6)return;let c=pe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=G.getPrimaries(G.workingColorSpace),r=o.colorSpace===``?null:G.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=we(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),C=o.isVideoTexture!==!0,w=u.__version===void 0||c===!0,T=l.dataReady,E=N(o,h),D;if(fe(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=M(o.format===me,o.type),w){if(C)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){C&&w&&n.texStorage2D(e.TEXTURE_CUBE_MAP,E,x,h.width,h.height);for(let t=0;t<6;t++){D=m[t].mipmaps;for(let r=0;r<D.length;r++){let i=D[r];o.format===1023?C?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):C?T&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(D=o.mipmaps,C&&w){D.length>0&&E++;let t=Te(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,E,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){C?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<D.length;r++){let i=D[r].image[t].image;C?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{C?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<D.length;r++){let i=D[r];C?T&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}(s,t,o):n.bindTexture(e.TEXTURE_CUBE_MAP,s.__webglTexture,e.TEXTURE0+o)}let le={[C]:e.REPEAT,[w]:e.CLAMP_TO_EDGE,[T]:e.MIRRORED_REPEAT},ue={[E]:e.NEAREST,[D]:e.NEAREST_MIPMAP_NEAREST,[O]:e.NEAREST_MIPMAP_LINEAR,[k]:e.LINEAR,[A]:e.LINEAR_MIPMAP_NEAREST,[j]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&vn(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=E,s=s!==1003&&s!==1006&&a.mipmaps.length>0?D:E),e.texParameteri(n,e.TEXTURE_WRAP_S,le[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,de[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,ne),ee(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=function(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&oe(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function he(e,t,n){return Math.floor(Math.floor(e/n)/t)}function ge(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=pe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=G.getPrimaries(G.workingColorSpace),r=o.colorSpace===``?null:G.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=we(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);fe(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,C=f.__version===void 0||l===!0,w=u.dataReady,T=N(o,r);if(o.isDepthTexture)h=M(o.format===me,o.type),C&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&C&&n.texStorage2D(e.TEXTURE_2D,T,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?w&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(C&&n.texStorage2D(e.TEXTURE_2D,T,h,r.width,r.height),w&&function(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=he(n.start,r.width,4),c=he(t.start,r.width,4);n.start<=i+1&&a===c&&he(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width);n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,l,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&C&&n.texStorage3D(e.TEXTURE_2D_ARRAY,T,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(w){if(o.layerUpdates.size>0){let r=mh(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?w&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&C&&n.texStorage2D(e.TEXTURE_2D,T,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?w&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?z(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?w&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(C&&n.texStorage3D(e.TEXTURE_2D_ARRAY,T,h,r.width,r.height,r.depth),w){if(o.layerUpdates.size>0){let t=mh(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(C&&n.texStorage3D(e.TEXTURE_3D,T,h,r.width,r.height,r.depth),w&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(C){if(x)n.texStorage2D(e.TEXTURE_2D,T,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<T;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas,a;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(C||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&C){let t=Te(_[0]);n.texStorage2D(e.TEXTURE_2D,T,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?w&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(C){let t=Te(r);n.texStorage2D(e.TEXTURE_2D,T,h,t.width,t.height)}w&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function _e(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Se(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function ve(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=M(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);Ce(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Se(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Se(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function ye(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?P(i.depthTexture,0):ce(i.depthTexture,0);let u=c.__webglTexture,d=Se(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Ce(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function be(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)ye(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?ye(i.__webglFramebuffer[0],t,0):ye(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),ve(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),ve(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let xe=[];function Se(e){return Math.min(i.maxSamples,e.samples)}function Ce(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function we(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(G.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&z(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):B(`WebGLTextures: Unsupported texture color space:`,n)),t}function Te(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=se;return e>=i.maxTextures&&z(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),se+=1,e},this.resetTextureUnits=function(){se=0},this.getTextureUnits=function(){return se},this.setTextureUnits=function(e){se=e},this.setTexture2D=ce,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=P,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&_e(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&be(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,re),ee(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Ce(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Se(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),ve(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),fe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)_e(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else _e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),fe(c,a),_e(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),fe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)_e(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else _e(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&be(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Ce(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(xe.length=0,xe.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&xe.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,xe))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=be,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=Ce,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?ae(t):ie(t))}m.clear(),d.clear()}}function Ev(e,t){return{convert:function(n,r=``){let i,a=G.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ty=`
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

}`,ny=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new mu(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new sp({vertexShader:ey,fragmentShader:ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new al(new Sf(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ry=class extends bn{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new ny,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new H,C=null,w=null,T=new vm;T.viewport=new Sr;let E=new vm;E.viewport=new Sr;let D=[T,E],O=new Em,k=null,A=null;function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function N(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,N),r.removeEventListener(`inputsourceschange`,ee);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,ie.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}function ee(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new ia,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new ia,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new ia,b[e]=t),t.getHandSpace()},this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&z(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,N),r.addEventListener(`inputsourceschange`,ee),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?me:pe,a=_.stencil?ce:re);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new wr(d.textureWidth,d.textureHeight,{format:fe,type:M,depthTexture:new fu(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new wr(f.framebufferWidth,f.framebufferHeight,{format:fe,type:M,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),ie.setContext(r),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()},this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),function(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=wn*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}(e,O,i)},this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let ne=null,ie=new hh;ie.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new vm,o.layers.enable(n),o.viewport=new Sr,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new mu,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}ne&&ne(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){ne=e},this.dispose=function(){}}},iy=new K,ay=new W;ay.set(-1,0,0,0,1,0,0,0,1);function oy(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(ay),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,rp(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,i,a,o,s){i.isNodeMaterial?i.uniformsNeedUpdate=!1:i.isMeshBasicMaterial?r(e,i):i.isMeshLambertMaterial?(r(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshToonMaterial?(r(e,i),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,i)):i.isMeshPhongMaterial?(r(e,i),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,i),i.envMap&&(e.envMapIntensity.value=i.envMapIntensity)):i.isMeshStandardMaterial?(r(e,i),function(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}(e,i),i.isMeshPhysicalMaterial&&function(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}(e,i,s)):i.isMeshMatcapMaterial?(r(e,i),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,i)):i.isMeshDepthMaterial?r(e,i):i.isMeshDistanceMaterial?(r(e,i),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,i)):i.isMeshNormalMaterial?r(e,i):i.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,i),i.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,i)):i.isPointsMaterial?function(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i,a,o):i.isSpriteMaterial?function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}(e,i):i.isShadowMaterial?(e.color.value.copy(i.color),e.opacity.value=i.opacity):i.isShaderMaterial&&(i.uniformsNeedUpdate=!1)}}}function sy(e,t,n,r){let i={},a={};function o(t,n,r,i){if(function(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)c(i[n],e,n)===!0&&(t=!0);return t}return c(i,r,a)}(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=l(i,!0);s(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else s(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function s(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function c(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function l(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?z(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):z(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function u(t){let n=t.target;n.removeEventListener(`dispose`,u),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(function(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=l(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,u));let d=s.program;r.updateUBOMapping(n,d);let f=t.render.frame;a[n.id]!==f&&(function(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)o(t[n],e,n,a);else o(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}(n),a[n.id]=f)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var cy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ly=null,uy=class{constructor(e={}){let{canvas:t=function(){let e=mn(`canvas`);return e.style.display=`block`,e}(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=M}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([ye,ve,ge]),g=new Set([M,re,te,ce,oe,se]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],T=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let E=this,D=!1,O=null,A=null,N=null,ee=null;this._outputColorSpace=sn;let ne=0,ie=0,P=null,le=-1,ue=null,de=new Sr,fe=new Sr,pe=null,me=new q(0),he=0,be=t.width,xe=t.height,Se=1,Ce=null,we=null,Te=new Sr(0,0,be,xe),Ee=new Sr(0,0,be,xe),et=!1,tt=new su,nt=new lu,rt=!1,it=!1,at=new K,ot=new U,st=new Sr,ct={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},lt=!1;function ut(){return P===null?Se:1}let F=n;function dt(e,n){return t.getContext(e,n)}let ft,pt,I,mt,L,R,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt,Et,en,tn,nn,rn,an;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,ln,!1),t.addEventListener(`webglcontextrestored`,un,!1),t.addEventListener(`webglcontextcreationerror`,dn,!1),F===null){let t=`webgl2`;if((F=dt(t,e))===null)throw dt(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}on()}catch(e){throw t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),B(`WebGLRenderer: `+e.message),e}function on(){ft=new yg(F),ft.init(),nn=new Ev(F,ft),pt=new sg(F,ft,e,nn),I=new wv(F,ft),pt.reversedDepthBuffer&&d&&I.buffers.depth.setReversed(!0),A=F.createFramebuffer(),N=F.createFramebuffer(),ee=F.createFramebuffer(),mt=new Sg(F),L=new av,R=new Tv(F,ft,I,L,pt,nn,mt),ht=new vg(E),gt=new gh(F),rn=new ag(F,gt),_t=new bg(F,gt,mt,rn),vt=new wg(F,_t,gt,rn,mt),Et=new Cg(F,pt,R),Ct=new cg(L),yt=new iv(E,ht,ft,pt,rn,Ct),bt=new oy(E,L),xt=new lv,St=new hv(ft),Tt=new ig(E,ht,I,vt,p,s),wt=new Cv(E,vt,pt),an=new sy(F,mt,pt,I),en=new og(F,ft,mt),tn=new xg(F,ft,mt),mt.programs=yt.programs,E.capabilities=pt,E.extensions=ft,E.properties=L,E.renderLists=xt,E.shadowMap=wt,E.state=I,E.info=mt}m!==1009&&(T=new Eg(m,t.width,t.height,o,r,i));let cn=new ry(E,F);function ln(e){e.preventDefault(),gn(`WebGLRenderer: Context Lost.`),D=!0}function un(){gn(`WebGLRenderer: Context Restored.`),D=!1;let e=mt.autoReset,t=wt.enabled,n=wt.autoUpdate,r=wt.needsUpdate,i=wt.type;on(),mt.autoReset=e,wt.enabled=t,wt.autoUpdate=n,wt.needsUpdate=r,wt.type=i}function dn(e){B(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function fn(e){let t=e.target;t.removeEventListener(`dispose`,fn),function(e){(function(e){let t=L.get(e).programs;t!==void 0&&(t.forEach(function(e){yt.releaseProgram(e)}),e.isShaderMaterial||e.isNodeMaterial)&&yt.releaseShaderCache(e)})(e),L.remove(e)}(t)}function hn(e,t,n,r){O!==null&&e.isNodeMaterial&&O.setObject(r,e),rt===!0&&Ct.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,En(e,t,r),e.side=0,e.needsUpdate=!0,En(e,t,r),e.side=2):En(e,t,r)}this.xr=cn,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ft.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return Se},this.setPixelRatio=function(e){e!==void 0&&e!==Se&&(Se=e,this.setSize(be,xe,!1))},this.getSize=function(e){return e.set(be,xe)},this.setSize=function(e,n,r=!0){cn.isPresenting?z(`WebGLRenderer: Can't change size while VR device is presenting.`):(be=e,xe=n,t.width=Math.floor(e*Se),t.height=Math.floor(n*Se),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(be*Se,xe*Se).floor()},this.setDrawingBufferSize=function(e,n,r){be=e,xe=n,Se=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),T!==null&&T.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)B(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){z(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}T.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(de)},this.getViewport=function(e){return e.copy(Te)},this.setViewport=function(e,t,n,r){e.isVector4?Te.set(e.x,e.y,e.z,e.w):Te.set(e,t,n,r),I.viewport(de.copy(Te).multiplyScalar(ut()).round())},this.getScissor=function(e){return e.copy(Ee)},this.setScissor=function(e,t,n,r){e.isVector4?Ee.set(e.x,e.y,e.z,e.w):Ee.set(e,t,n,r),I.scissor(fe.copy(Ee).multiplyScalar(ut()).round())},this.getScissorTest=function(){return et},this.setScissorTest=function(e){I.setScissorTest(et=e)},this.setOpaqueSort=function(e){Ce=e},this.setTransparentSort=function(e){we=e},this.getClearColor=function(e){return e.copy(Tt.getClearColor())},this.setClearColor=function(){Tt.setClearColor(...arguments)},this.getClearAlpha=function(){return Tt.getClearAlpha()},this.setClearAlpha=function(){Tt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(P!==null){let t=P.texture.format;e=h.has(t)}if(e){let e=P.texture.type,t=g.has(e),n=Tt.getClearColor(),r=Tt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,F.clearBufferuiv(F.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,F.clearBufferiv(F.COLOR,0,v))}else r|=F.COLOR_BUFFER_BIT}t&&(r|=F.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&F.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),O=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,ln,!1),t.removeEventListener(`webglcontextrestored`,un,!1),t.removeEventListener(`webglcontextcreationerror`,dn,!1),T!==null&&T.dispose(),Tt.dispose(),xt.dispose(),St.dispose(),R.dispose(),L.dispose(),ht.dispose(),vt.dispose(),_t.dispose(),rn.dispose(),an.dispose(),yt.dispose(),cn.dispose(),cn.removeEventListener(`sessionstart`,vn),cn.removeEventListener(`sessionend`,yn),bn.stop()},this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ct);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=function(e,t,n,r,i){t.isScene!==!0&&(t=ct),R.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=P===null?E.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:G.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=ht.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(h=E.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=L.get(r),b=x.state.lights;if(rt===!0&&(it===!0||e!==ue)){let t=e===ue&&r.id===le;Ct.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ct.numPlanes||v.numIntersection!==Ct.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===V(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let T=v.currentProgram;(S===!0||C===!0)&&(T=C===!0?function(e,t,n,r,i){let a=L.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=En(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}(r,t,i,s,h):En(r,t,i),O&&r.isNodeMaterial&&O.onUpdateProgram(r,T,v));let D=!1,A=!1,j=!1,M=T.getUniforms(),N=v.uniforms;if(I.useProgram(T.program)&&(j=A=D=!0),r.id!==le&&(le=r.id,A=!0),D||ue!==e){I.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),M.setValue(F,`projectionMatrix`,e.projectionMatrix),M.setValue(F,`viewMatrix`,e.matrixWorldInverse);let t=M.map.cameraPosition;t!==void 0&&t.setValue(F,ot.setFromMatrixPosition(e.matrixWorld)),pt.logarithmicDepthBuffer&&M.setValue(F,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&M.setValue(F,`isOrthographic`,e.isOrthographicCamera===!0),ue!==e&&(ue=e,j=A=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&M.setValue(F,`sunShadowMap`,b.state.sunShadowMap,R),b.state.directionalShadowMap.length>0&&M.setValue(F,`directionalShadowMap`,b.state.directionalShadowMap,R),b.state.spotShadowMap.length>0&&M.setValue(F,`spotShadowMap`,b.state.spotShadowMap,R),b.state.pointShadowMap.length>0&&M.setValue(F,`pointShadowMap`,b.state.pointShadowMap,R)),i.isSkinnedMesh){M.setOptional(F,i,`bindMatrix`),M.setOptional(F,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),M.setValue(F,`boneTexture`,e.boneTexture,R))}i.isBatchedMesh&&(M.setOptional(F,i,`batchingTexture`),M.setValue(F,`batchingTexture`,i._matricesTexture,R),M.setOptional(F,i,`batchingIdTexture`),M.setValue(F,`batchingIdTexture`,i._indirectTexture,R),M.setOptional(F,i,`batchingColorTexture`),i._colorsTexture!==null&&M.setValue(F,`batchingColorTexture`,i._colorsTexture,R));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Et.update(i,n,T),(A||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,M.setValue(F,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(N.envMapIntensity.value=t.environmentIntensity),N.dfgLUT!==void 0&&(N.dfgLUT.value=(ly===null&&(ly=new vl(cy,16,16,_e,ae),ly.name=`DFG_LUT`,ly.minFilter=k,ly.magFilter=k,ly.wrapS=w,ly.wrapT=w,ly.generateMipmaps=!1,ly.needsUpdate=!0),ly)),A){if(M.setValue(F,`toneMappingExposure`,E.toneMappingExposure),v.needsLights&&function(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}(N,j),a&&r.fog===!0&&bt.refreshFogUniforms(N,a),bt.refreshMaterialUniforms(N,r,Se,xe,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;N.probesSH.value=e.textures,N.probesMin.value=e.min,N.probesMax.value=e.max,N.probesResolution.value=e.resolution,N.probesIntensity.value=e.intensity}o0.upload(F,er(v),N,R)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(o0.upload(F,er(v),N,R),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&M.setValue(F,`center`,i.center),M.setValue(F,`modelViewMatrix`,i.modelViewMatrix),M.setValue(F,`normalMatrix`,i.normalMatrix),M.setValue(F,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];an.update(n,T),an.bind(n,T)}}return T}(e,t,n,r,i);I.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=_t.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;rn.setup(i,r,s,n,c);let h,g=en;if(c!==null&&(h=gt.get(c),(g=tn).setIndex(h)),i.isMesh)r.wireframe===!0?(I.setLineWidth(r.wireframeLinewidth*ut()),g.setMode(F.LINES)):g.setMode(F.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),I.setLineWidth(e*ut()),i.isLineSegments?g.setMode(F.LINES):i.isLineLoop?g.setMode(F.LINE_LOOP):g.setMode(F.LINE_STRIP)}else i.isPoints?g.setMode(F.POINTS):i.isSprite&&g.setMode(F.TRIANGLES);if(i.isBatchedMesh){if(ft.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?gt.get(c).bytesPerElement:1,o=L.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(F,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)},this.compile=function(e,t,n=null){n===null&&(n=e),O!==null&&O.renderStart(e,t,n),x=St.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),O!==null&&O.updateLights(x.state.lightsArray),it=this.localClippingEnabled,(rt=Ct.init(this.clippingPlanes,it))===!0&&Ct.setGlobalState(this.clippingPlanes,t),O!==null&&wt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];hn(o,n,t,e),r.add(o)}else hn(i,n,t,e),r.add(i)}}),x=C.pop(),O!==null&&O.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=L.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ft.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let _n=null;function vn(){bn.stop()}function yn(){bn.start()}let bn=new hh;function xn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&st.setFromMatrixPosition(e.matrixWorld).applyMatrix4(at);let i=vt.update(e),a=e.material;a.visible&&b.push(e,i,a,n,st.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?nt:tt;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=vt.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),st.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),st.copy(e.boundingSphere.center)),st.applyMatrix4(e.matrixWorld).applyMatrix4(at)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,st.z,s,t)}}else a.visible&&b.push(e,i,a,n,st.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)xn(i[e],t,n,r)}function Sn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),rt===!0&&Ct.setGlobalState(E.clippingPlanes,n),r&&I.viewport(de.copy(r)),i.length>0&&wn(i,t,n),a.length>0&&wn(a,t,n),o.length>0&&wn(o,t,n),I.buffers.depth.setTest(!0),I.buffers.depth.setMask(!0),I.buffers.color.setMask(!0),I.setPolygonOffset(!1)}function Cn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ft.has(`EXT_color_buffer_half_float`)||ft.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new wr(1,1,{generateMipmaps:!0,type:e?ae:M,minFilter:j,samples:Math.max(4,pt.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:G.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||de;a.setSize(o.z*E.transmissionResolutionScale,o.w*E.transmissionResolutionScale);let s=E.getRenderTarget(),c=E.getActiveCubeFace(),l=E.getActiveMipmapLevel();E.setRenderTarget(a),E.getClearColor(me),(he=E.getClearAlpha())<1&&E.setClearColor(0xffffff,.5),E.clear(),lt&&Tt.render(n);let u=E.toneMapping;E.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),rt===!0&&Ct.setGlobalState(E.clippingPlanes,r),wn(e,n,r),R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a),ft.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,Tn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(R.updateMultisampleRenderTarget(a),R.updateRenderTargetMipmap(a))}E.setRenderTarget(s,c,l),E.setClearColor(me,he),d!==void 0&&(r.viewport=d),E.toneMapping=u}function wn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&Tn(o,t,n,s,l,c)}}function Tn(e,t,n,r,i,a){O!==null&&i.isNodeMaterial&&O.setObject(e,i),e.onBeforeRender(E,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(E,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,E.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,E.renderBufferDirect(n,t,r,i,e,a),i.side=2):E.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(E,t,n,r,i,a)}function V(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function En(e,t,n){t.isScene!==!0&&(t=ct);let r=L.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=yt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=yt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=ht.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,fn),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return tr(e,s),d}else s.uniforms=yt.getUniforms(e),O!==null&&e.isNodeMaterial&&O.build(e,n,s),e.onBeforeCompile(s,E),d=yt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ct.uniform),tr(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=V(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function er(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=o0.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function tr(e,t){let n=L.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function nr(e){let t=L.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=pt.textureFormatReadable(e.format),t.__typeReadable=pt.textureTypeReadable(e.type)),t}bn.setAnimationLoop(function(e){_n&&_n(e)}),typeof self<`u`&&bn.setContext(self),this.setAnimationLoop=function(e){_n=e,cn.setAnimationLoop(e),e===null?bn.stop():bn.start()},cn.addEventListener(`sessionstart`,vn),cn.addEventListener(`sessionend`,yn),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){B(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(D===!0)return;O!==null&&O.renderStart(e,t);let n=cn.enabled===!0&&cn.isPresenting===!0,r=T!==null&&(P===null||n)&&T.begin(E,P);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),cn.enabled===!0&&cn.isPresenting===!0&&(T===null||T.isCompositing()===!1)&&(cn.cameraAutoUpdate===!0&&cn.updateCamera(t),t=cn.getCamera()),e.isScene===!0&&e.onBeforeRender(E,e,t,P),x=St.get(e,C.length),x.init(t),x.state.textureUnits=R.getTextureUnits(),C.push(x),at.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?nt.setFromArrayCamera(t):tt.setFromProjectionMatrix(at,pn,t.reversedDepth),it=this.localClippingEnabled,rt=Ct.init(this.clippingPlanes,it),b=xt.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,cn.enabled===!0&&cn.isPresenting===!0){let e=E.xr.getDepthSensingMesh();e!==null&&xn(e,t,-1/0,E.sortObjects)}xn(e,t,0,E.sortObjects),b.finish(),O!==null&&O.updateLights(x.state.lightsArray),E.sortObjects===!0&&b.sort(Ce,we),(lt=cn.enabled===!1||cn.isPresenting===!1||cn.hasDepthSensing()===!1)&&Tt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),rt===!0&&Ct.beginShadows();let i=x.state.shadowsArray;if(wt.render(i,e,t),rt===!0&&Ct.endShadows(),(r&&T.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)Cn(n,r,e,i[t]);lt&&Tt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];Sn(b,e,n,n.viewport)}}else r.length>0&&Cn(n,r,e,t),lt&&Tt.render(e),Sn(b,e,t)}P!==null&&ie===0&&(R.updateMultisampleRenderTarget(P),R.updateRenderTargetMipmap(P)),r&&T.end(E),e.isScene===!0&&e.onAfterRender(E,e,t),rn.resetDefaultState(),le=-1,ue=null,C.pop(),C.length>0?(x=C[C.length-1],R.setTextureUnits(x.state.textureUnits),rt===!0&&Ct.setGlobalState(E.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,O!==null&&O.renderEnd()},this.getActiveCubeFace=function(){return ne},this.getActiveMipmapLevel=function(){return ie},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(e,t,n){let r=L.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),L.get(e.texture).__webglTexture=t,L.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=L.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){P=e,ne=t,ie=n;let r=null,i=!1,a=!1;if(e){let o=L.get(e);if(o.__useDefaultFramebuffer!==void 0){I.bindFramebuffer(F.FRAMEBUFFER,o.__webglFramebuffer),de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest,I.viewport(de),I.scissor(fe),I.setScissorTest(pe),le=-1;return}if(o.__webglFramebuffer===void 0)R.setupRenderTarget(e);else if(o.__hasExternalTextures)R.rebindTextures(e,L.get(e.texture).__webglTexture,L.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&L.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);R.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=L.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&R.useMultisampledRTT(e)===!1?L.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,de.copy(e.viewport),fe.copy(e.scissor),pe=e.scissorTest}else de.copy(Te).multiplyScalar(Se).round(),fe.copy(Ee).multiplyScalar(Se).round(),pe=et;if(n!==0&&(r=A),I.bindFramebuffer(F.FRAMEBUFFER,r)&&I.drawBuffers(e,r),I.viewport(de),I.scissor(fe),I.setScissorTest(pe),i){let r=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a)for(let r=0;r<e.textures.length;r++){let i=L.get(e.textures[r]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+r,i.__webglTexture,n,t)}else if(e!==null&&n!==0){let t=L.get(e.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,t.__webglTexture,n)}le=-1},this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let u=nr(o);if(u.__formatReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){B(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&F.readPixels(t,n,r,i,nn.convert(c),nn.convert(l),a)}finally{I.bindFramebuffer(F.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=L.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=I.getBoundFramebuffer(F.READ_FRAMEBUFFER);I.bindFramebuffer(F.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+s);let f=nr(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.bufferData(F.PIXEL_PACK_BUFFER,a.byteLength,F.STREAM_READ),F.readPixels(t,n,r,i,nn.convert(u),nn.convert(d),0),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),I.bindFramebuffer(F.READ_FRAMEBUFFER,o);let m=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await function(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}(F,m,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,p),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,a),F.bindBuffer(F.PIXEL_PACK_BUFFER,null),F.deleteBuffer(p),F.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;R.setTexture2D(e,0),I.activeTexture(F.TEXTURE0),F.copyTexSubImage2D(F.TEXTURE_2D,n,0,0,o,s,i,a),I.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=nn.convert(t.format),_=nn.convert(t.type),v;t.isData3DTexture?(R.setTexture3D(t,0),v=F.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(R.setTexture2DArray(t,0),v=F.TEXTURE_2D_ARRAY):(R.setTexture2D(t,0),v=F.TEXTURE_2D),I.activeTexture(F.TEXTURE0),I.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,t.flipY),I.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),I.pixelStorei(F.UNPACK_ALIGNMENT,t.unpackAlignment);let y=I.getParameter(F.UNPACK_ROW_LENGTH),b=I.getParameter(F.UNPACK_IMAGE_HEIGHT),x=I.getParameter(F.UNPACK_SKIP_PIXELS),S=I.getParameter(F.UNPACK_SKIP_ROWS),C=I.getParameter(F.UNPACK_SKIP_IMAGES);I.pixelStorei(F.UNPACK_ROW_LENGTH,h.width),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,h.height),I.pixelStorei(F.UNPACK_SKIP_PIXELS,l),I.pixelStorei(F.UNPACK_SKIP_ROWS,u),I.pixelStorei(F.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=L.get(e),r=L.get(t),h=L.get(n.__renderTarget),g=L.get(r.__renderTarget);I.bindFramebuffer(F.READ_FRAMEBUFFER,h.__webglFramebuffer),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(e).__webglTexture,i,d+n),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,L.get(t).__webglTexture,a,m+n)),F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.DEPTH_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||L.has(e)){let n=L.get(e),r=L.get(t);I.bindFramebuffer(F.READ_FRAMEBUFFER,N),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,ee);for(let e=0;e<c;e++)w?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,n.__webglTexture,i),T?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,r.__webglTexture,a),i===0?T?F.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):F.copyTexSubImage2D(v,a,f,p,l,u,o,s):F.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,F.COLOR_BUFFER_BIT,F.NEAREST);I.bindFramebuffer(F.READ_FRAMEBUFFER,null),I.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?F.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):F.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):F.texSubImage2D(F.TEXTURE_2D,a,f,p,o,s,g,_,h);I.pixelStorei(F.UNPACK_ROW_LENGTH,y),I.pixelStorei(F.UNPACK_IMAGE_HEIGHT,b),I.pixelStorei(F.UNPACK_SKIP_PIXELS,x),I.pixelStorei(F.UNPACK_SKIP_ROWS,S),I.pixelStorei(F.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&F.generateMipmap(v),I.unbindTexture()},this.initRenderTarget=function(e){L.get(e).__webglFramebuffer===void 0&&R.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?R.setTextureCube(e,0):e.isData3DTexture?R.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?R.setTexture2DArray(e,0):R.setTexture2D(e,0),I.unbindTexture()},this.resetState=function(){ne=0,ie=0,P=null,I.reset(),rn.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return pn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=G._getDrawingBufferColorSpace(e),t.unpackColorSpace=G._getUnpackColorSpace()}};async function dy(e,t,n){let r=await fetch(e,n?{signal:n}:{});if(!r.ok)throw Error(`Không tải được: ${e}`);let i=await createImageBitmap(await r.blob(),{colorSpaceConversion:`none`,premultiplyAlpha:`none`}),a=new OffscreenCanvas(t,t).getContext(`2d`,{willReadFrequently:!0});if(!a)throw Error(`Trình duyệt không tạo được canvas 2D`);return a.imageSmoothingQuality=`high`,a.drawImage(i,0,0,t,t),i.close(),a.getImageData(0,0,t,t).data}async function fy(e,{size:t,isColor:n,isTiled:r,signal:i,onFile:a}){let o=new Uint8Array(t*t*4*e.length);await Promise.all(e.map(async(e,n)=>{o.set(await dy(e,t,i),n*t*t*4),a?.()}));let s=new Tr(o,t,t,e.length);return s.format=fe,s.colorSpace=n?sn:``,s.wrapS=r?C:w,s.wrapT=s.wrapS,s.magFilter=k,s.minFilter=j,s.generateMipmaps=!0,s.anisotropy=8,s.needsUpdate=!0,s}var py=[11,12],my=[19,20],hy=.4,gy=.09;function _y(e,t,n){let[r,i]=[new U(...t[n===0?`fingerR`:`fingerL`]),new U(...t[n===0?`wristR`:`wristL`])],a=r.clone().sub(i).normalize(),o=e.getAttribute(`position`),[s,c]=[e.getAttribute(`skinIndex`),e.getAttribute(`skinWeight`)],l=new U,u=0;for(let e=0;e<o.count;e+=1)s.getX(e)!==py[n]||c.getX(e)<.5||(u=Math.max(u,l.fromBufferAttribute(o,e).sub(r).dot(a)));return{from:r,direction:a,toMiddle:u*hy}}var vy=2.5,yy=16,by=[`faceBlink`,`faceSmile`,`faceOpen`,`faceBrow`,`faceWorry`];function xy(e,{vertices:t,indices:n,far:r,offset:i,joints:a}){let o=i,s=e=>{let t=o;return o+=e,t},c=new Int16Array(e,s(t*8),t*4),l=new us(new Int8Array(e,s(t*4),t*4),4),u=new Uint16Array(e,s(t*4),t*2),d=new Uint8Array(e,s(t*4),t*4),f=new Uint8Array(e,s(t*4),t*4),p=new us(new Int8Array(e,s(t*yy),t*yy),yy),m=new Uint16Array(e,s(n*2),n),h=new Float32Array(t*3);for(let e=0;e<t;e+=1)for(let t=0;t<3;t+=1)h[e*3+t]=c[e*4+t]/32767*vy;let g=new ls;g.setAttribute(`position`,new yo(h,3)),g.setAttribute(`normal`,new ps(l,3,0,!0)),g.setAttribute(`layer`,new ps(l,1,3,!1)),g.setAttribute(`uv`,new yo(u,2,!0)),g.setAttribute(`skinIndex`,new yo(d,4)),g.setAttribute(`skinWeight`,new yo(f,4,!0)),by.forEach((e,t)=>g.setAttribute(e,new ps(p,3,t*3,!0))),g.setAttribute(`zone`,new ps(p,1,15,!1)),g.setIndex(new yo(m,1));let _=[_y(g,a,0),_y(g,a,1)];{let e=g.getAttribute(`position`),t=Uint8Array.from(g.getAttribute(`skinIndex`).array),n=Uint8Array.from(g.getAttribute(`skinWeight`).array),r=new U;for(let i of[0,1]){let{from:o,direction:s,toMiddle:c}=_y(g,a,i),l=c/hy*gy;for(let a=0;a<e.count;a+=1){let u=[0,1,2,3].map(e=>a*4+e),d=u.find(e=>t[e]===py[i]&&n[e]>0);if(d===void 0)continue;let f=r.fromBufferAttribute(e,a).sub(o).dot(s),p=Math.round(n[d]*ar.smoothstep(f,c-l,c+l)),m=u.find(e=>n[e]===0);p===0||m===void 0&&p<n[d]||(m===void 0?t[d]=my[i]:(n[d]=n[d]-p,[t[m],n[m]]=[my[i],p]))}}g.setAttribute(`skinIndex`,new yo(t,4)),g.setAttribute(`skinWeight`,new yo(n,4,!0))}let v=new ls;for(let[e,t]of Object.entries(g.attributes))v.setAttribute(e,t);return v.setIndex(new yo(new Uint16Array(e,s(r*2),r),1)),{geometry:g,farGeometry:v,fingers:_}}var Sy=class e{pages;normals;normalLayers;meta;buffer;ready=new Map;constructor(e,t,n,r){[this.meta,this.buffer,this.pages,this.normals]=[e,t,n,r];let i=0;this.normalLayers=e.layers.map(({hasNormal:e})=>e?i++:-1)}static async load(t,n,r,i){let a=r?{signal:r}:{},[o,s]=await Promise.all([fetch(`${t}people.json`,a).then(async e=>await e.json()),fetch(`${t}people.mesh`,a).then(async e=>{if(!e.ok||!e.body)throw Error(`Không tải được: people.mesh`);return new Response(e.body.pipeThrough(new DecompressionStream(`gzip`))).arrayBuffer()})]),c=(e,n)=>`${t}${e}${String(n).padStart(2,`0`)}.webp`,l=o.layers.flatMap(({hasNormal:e},t)=>e?[c(`normal`,t)]:[]),[u,d]=await Promise.all([fy(o.layers.map((e,t)=>c(`layer`,t)),{size:n,isColor:!0,isTiled:!1,signal:r,onFile:i}),fy(l,{size:n/2,isColor:!1,isTiled:!1,signal:r,onFile:i})]);return new e(o,s,u,d)}find(e){let t=Object.keys(this.meta.people),n=t.filter(t=>t.startsWith(e.hasLongHair?`woman_`:`man_`)),r=e.figure&&this.meta.people[e.figure]?e.figure:n[(e=>[...JSON.stringify(e)].reduce((e,t)=>(e*31+t.charCodeAt(0))%9973,7))(e)%n.length]??t[0],i=this.ready.get(r);if(i)return i;let a=this.meta.people[r],o={...xy(this.buffer,a),joints:a.joints,skinMean:this.meta.layers[a.skin].mean};return this.ready.set(r,o),o}dispose(){this.pages.dispose(),this.normals.dispose();for(let{geometry:e,farGeometry:t}of this.ready.values())e.dispose(),t.dispose()}},Cy={high:{pixelRatio:1.5,samples:4,hasShade:!0,hasBloom:!0,shadowSize:2048,shadowEvery:2,grass:42e3,foliage:1,personDetail:14,lights:6,isLite:!1,textureSize:1024},medium:{pixelRatio:1,samples:4,hasShade:!0,hasBloom:!0,shadowSize:1024,shadowEvery:2,grass:9e3,foliage:.45,personDetail:8,lights:4,isLite:!1,textureSize:1024},low:{pixelRatio:.6,samples:0,hasShade:!1,hasBloom:!1,shadowSize:1024,shadowEvery:5,grass:0,foliage:.16,personDetail:4.5,lights:2,isLite:!0,textureSize:512}},wy={high:`medium`,medium:`low`,low:`low`};function Ty(e){return/swiftshader|llvmpipe|basic render|software/i.test(e)||/intel(?!.*(arc|iris|xe))|mali|adreno|powervr|videocore/i.test(e)?`low`:/intel|apple m1|radeon\(tm\) graphics/i.test(e)?`medium`:`high`}var Ey={settle:2.5,span:2,slowest:1/38},e2=class{elapsed=0;frames=0;settling=Ey.settle;reset(){this.elapsed=0,this.frames=0,this.settling=Ey.settle}isSlow(e){if(this.settling>0)return this.settling-=e,!1;if(this.elapsed+=e,this.frames+=1,this.elapsed<Ey.span)return!1;let t=this.elapsed/this.frames>Ey.slowest;return this.elapsed=0,this.frames=0,t&&this.reset(),t}},t2=[1,.85,.7],n2={grass:[.2322,.172,.0783],gravel:[.2452,.1949,.1256],paving:[.1851,.1694,.14],cobble:[.2265,.2069,.1746],asphalt:[.0803,.0792,.0708],concrete:[.0887,.0897,.0847],brick:[.213,.1005,.0548],stone:[.3646,.2796,.1708],plaster:[.325,.2505,.1799],slate:[.1185,.1229,.1224],clay:[.2824,.2465,.1443],boards:[.1969,.1067,.0507],wood:[.0474,.0104,.0034],lino:[.1902,.1581,.1446],carpet:[.0234,.0191,.0129],jacquard:[.2913,.001,.0147],fabric:[.0422,.0936,.1739],tiles:[.5872,.5507,.467],soil:[.0766,.0406,.0176],bark:[.083,.0686,.0424],leather:[.072,.024,.0051],panels:[.076,.0165,.0065],terrazzo:[.2534,.1571,.1]},r2=Object.keys(n2),i2={paint:{layer:`plaster`,size:1.3,isTinted:!0,isGrey:!0,rough:.5,dull:.06,bump:.2,mottle:.05,bevel:.008},wood:{layer:`wood`,size:.9,isTinted:!0,isGrey:!0,rough:.9,dull:.28,bump:.7,mottle:.2,bevel:.007},steel:{layer:`plaster`,size:.7,isTinted:!0,isGrey:!0,rough:.3,dull:.16,metal:1,bump:.15,mottle:.22,bevel:.006},brass:{layer:`plaster`,size:.5,isTinted:!0,isGrey:!0,rough:.2,dull:.14,metal:1,bump:.15,mottle:.25,bevel:.006},enamel:{layer:`concrete`,size:1.1,isTinted:!0,isGrey:!0,rough:.5,dull:.1,bump:.15,mottle:.06,bevel:.01},brick:{layer:`brick`,size:1.05,rough:.95,bump:1.1,mottle:.3},stone:{layer:`stone`,size:3,fade:.4,rough:1.1,dull:.2,bump:.9,mottle:.3,bevel:.016},render:{layer:`plaster`,size:2.6,isTinted:!0,isGrey:!0,rough:.6,dull:.45,bump:.9,mottle:.3,bevel:.01},interior:{layer:`plaster`,size:2.2,isTinted:!0,isGrey:!0,rough:.35,dull:.55,bump:.35,mottle:.045},concrete:{layer:`concrete`,size:2.4,isTinted:!0,isGrey:!0,rough:.7,dull:.35,bump:.8,mottle:.3,bevel:.014},slate:{layer:`slate`,size:1.7,rough:.9,dull:.08,bump:1.2,mottle:.35},clay:{layer:`clay`,size:2.3,rough:.9,bump:1.2,mottle:.35},fabric:{layer:`fabric`,size:.34,isTinted:!0,isGrey:!0,rough:.5,dull:.6,bump:1,mottle:.16,bevel:.045},leather:{layer:`leather`,size:.5,isTinted:!0,isGrey:!0,rough:.6,dull:.05,bump:1,mottle:.15,bevel:.04},bark:{layer:`bark`,size:.9,rough:1,bump:1.5,mottle:.3},leaves:{layer:`grass`,size:.7,isTinted:!0,isGrey:!0,rough:.9,bump:1.4,mottle:.4},soil:{layer:`soil`,size:1.6,rough:1,bump:1.4,mottle:.3},boards:{layer:`boards`,size:2,rough:1,dull:.06,bump:.8,mottle:.25},lino:{layer:`lino`,size:3.2,rough:.75,bump:.5,mottle:.18},carpet:{layer:`carpet`,size:.8,isTinted:!0,isGrey:!0,rough:.4,dull:.62,bump:1.3,mottle:.25},jacquard:{layer:`jacquard`,size:1.15,isTinted:!0,isGrey:!0,rough:.4,dull:.58,bump:1,mottle:.3},tiles:{layer:`tiles`,size:1.1,rough:1,bump:.8,mottle:.1},panels:{layer:`panels`,size:2,isTinted:!0,isGrey:!0,rough:.55,dull:.1,bump:1,mottle:.25},terrazzo:{layer:`terrazzo`,size:2,rough:1,bump:.5,mottle:.15},paving:{layer:`paving`,size:2.6,rough:1,bump:1,mottle:.35,bevel:.012},asphalt:{layer:`asphalt`,size:3,rough:1,bump:1,mottle:.35},cobble:{layer:`cobble`,size:1.9,rough:1.05,dull:.1,bump:1.2,mottle:.35},gravel:{layer:`gravel`,size:2.6,rough:1,bump:1.1,mottle:.35},grass:{layer:`grass`,size:2.1,isTinted:!0,isGrey:!0,rough:1,dull:.2,bump:1.3,mottle:.45},ground:{layer:`grass`,size:2,rough:1,bump:1},glass:{layer:`plaster`,size:1,rough:0,dull:.05},shopGlass:{layer:`plaster`,size:1,rough:0,dull:.04},screen:{layer:`plaster`,size:1,rough:.1,dull:.15,isGlowing:!0},lamp:{layer:`plaster`,size:1,rough:.1,dull:.15,isGlowing:!0}},a2=Object.keys(i2),o2=e=>a2.indexOf(e),s2=a2.length,c2={[d.wood]:[`wood`,`#8a5f3c`],[d.woodDark]:[`wood`,`#5b3b25`],[d.woodLight]:[`wood`,`#a97c50`],[d.trunk]:[`wood`,`#4f3324`],[d.trunkDark]:[`wood`,`#3a251a`],[d.steel]:[`steel`,`#a9adb0`],[d.steelDark]:[`steel`,`#6c7176`],[d.steelLight]:[`enamel`,`#cfd2d2`],[d.gold]:[`brass`,`#c79a4b`],[d.ink]:[`enamel`,`#191a1c`],[d.red]:[`enamel`,`#a3211c`],[d.redDark]:[`enamel`,`#741713`],[d.redLight]:[`enamel`,`#b8453b`],[d.green]:[`enamel`,`#2f6242`],[d.navy]:[`enamel`,`#1d2c48`],[d.navyDark]:[`enamel`,`#141e33`],[d.teal]:[`enamel`,`#2c6164`],[d.yellow]:[`enamel`,`#c99a26`],[d.white]:[`enamel`,`#dedbd0`],[d.cream]:[`enamel`,`#d6ccb3`],[d.creamDark]:[`enamel`,`#b3a88e`],[d.paper]:[`paint`,`#e4dfd2`],[d.pub]:[`enamel`,`#1f3830`],[d.pubDark]:[`enamel`,`#152620`],[d.water]:[`enamel`,`#47718a`],[d.waterLight]:[`enamel`,`#8db2c4`],[d.stone]:[`stone`,`#ffffff`],[d.stoneDark]:[`stone`,`#cfc8bb`],[d.stoneLight]:[`stone`,`#ffffff`],[d.brick]:[`brick`,`#ffffff`],[d.brickDark]:[`brick`,`#c9b8b0`],[d.brickLight]:[`brick`,`#ffffff`],[d.slate]:[`slate`,`#ffffff`],[d.slateDark]:[`slate`,`#d0d0d0`],[d.slateLight]:[`slate`,`#ffffff`],[d.clay]:[`concrete`,`#a5583c`],[d.clayDark]:[`concrete`,`#8a4630`],[d.glass]:[`enamel`,`#33474d`],[d.glassLight]:[`enamel`,`#9fb8ba`],[d.glassDark]:[`enamel`,`#24363d`],[d.leaf]:[`leaves`,`#3d5a2c`],[d.leafDark]:[`leaves`,`#2a4223`],[d.leafLight]:[`leaves`,`#587a38`],[d.wallTop]:[`render`,`#3a3b40`],[d.kerb]:[`concrete`,`#a9a59b`],[d.grass]:[`grass`,`#4c6a2a`]},l2=new Map;function u2(e,t){let n=`${e}|${t??``}`,r=l2.get(n);if(r)return r;let[i,a]=c2[e]??[`enamel`,e],o=t??i,{isTinted:s=!1,layer:c,isGrey:l=!1,isGlowing:u=!1}=i2[o],d=new q(s||u||t===void 0?a:`#ffffff`),f=n2[c],p=f[0]*.2126+f[1]*.7152+f[2]*.0722,m=(e,t)=>s?e/(l?p:f[t]):e,h={surface:o,color:[m(d.r,0),m(d.g,1),m(d.b,2)]};return l2.set(n,h),h}var d2=e=>a2.map(t=>new Sr(...e(i2[t]))),f2=r2.length*2;async function p2(e,t,n,r){let i=t=>r2.map(n=>`${e}${n}_${t}.webp`),[a,o]=await Promise.all([fy(i(`c`),{size:t,isColor:!0,isTiled:!0,signal:n,onFile:r}),fy(i(`n`),{size:t,isColor:!1,isTiled:!0,signal:n,onFile:r})]);return{colors:a,details:o,dispose:()=>{a.dispose(),o.dispose()}}}var m2=.1,h2=.3,g2=.7;function _2({yaw:e,pitch:t,distance:n},r){let i=n*Math.cos(Math.max(t,g2)),a=Math.max(i,Math.min(n*Math.cos(t),r));return{x:Math.sin(e)*a,y:Math.sqrt(n**2-a**2),z:Math.cos(e)*a}}function v2({pitch:e,distance:t},n){let r=t*Math.cos(e);return Math.min(1,Math.max(0,1-n/r))}var y2={closest:2.3,farthest:2.6,eyeHeight:1.5,faceHeight:1.6,aimBelowFace:.58,side:.42};function b2(e,t,n=1,r=0){let[i,a]=[e.x-t.x,e.y-t.y],o=Math.hypot(i,a)||1,s={x:i/o,y:a/o},c=Math.min(y2.farthest,Math.max(y2.closest,o));return{eye:{x:t.x+s.x*c-s.y*y2.side,y:y2.eyeHeight-r,z:t.y+s.y*c+s.x*y2.side},target:{x:t.x,y:y2.faceHeight*n-y2.aimBelowFace-r,z:t.y}}}var x2=.2,S2=1e-4,C2=.95,w2=1.25,T2=.5,E2=({x:e,y:t})=>({x:Math.floor(e),y:Math.floor(t)}),e4=({x:e,y:t})=>({x:e+.5,y:t+.5});function t4(e,{x:t,y:n},r){let i=r-S2;for(let r of[t-i,t+i])for(let t of[n-i,n+i])if(e.isBlocked(Math.floor(r),Math.floor(t)))return!1;return!0}function n4(e,t,n,r,i){let a={...t,[n]:t[n]+r};if(r===0||t4(e,a,i))return a;let o=r>0?Math.floor(a[n]+i)-i:Math.floor(a[n]-i)+1+i,s={...t,[n]:o};return t4(e,s,i)?s:t}function r4(e,t,n,r){let i=Math.max(1,Math.ceil(Math.max(Math.abs(n.x),Math.abs(n.y))/x2)),a=t;for(let t=0;t<i;t+=1)a=n4(e,n4(e,a,`x`,n.x/i,r),`y`,n.y/i,r);return a}var i4={walk:2.4,run:7},a4=16,o4=.35;function s4(e,t,n,r){let i=r4(e,t,n,r),[a,o]=Math.abs(n.x)>Math.abs(n.y)?[`x`,`y`]:[`y`,`x`];if(!(Math.abs(i[a]-t[a])<Math.abs(n[a])/4))return i;let s=[0,-.35,o4].map(e=>t[o]+e).find(r=>{let i=E2({...t,[o]:r}),s={...i,[a]:i[a]+Math.sign(n[a])};return!e.isBlocked(i.x,i.y)&&!e.isBlocked(s.x,s.y)});if(s===void 0)return i;let c=Math.floor(s)+.5-t[o],l=Math.sign(c)*Math.min(Math.abs(c),Math.abs(n[a]));return r4(e,t,{x:0,y:0,[o]:l},r)}var c4=[{x:0,y:1},{x:1,y:0},{x:-1,y:0},{x:0,y:-1}],l4=-2,u4=-1,d4=40,f4=({width:e,height:t},{x:n,y:r})=>n<0||r<0||n>=e||r>=t;function p4(e,t,n){let r=[];for(let i=n.y*t+n.x;i>=0;i=e[i]??u4)r.push({x:i%t,y:Math.floor(i/t)});return r.reverse().slice(1)}function m4(e,t,n){let{width:r,height:i}=e,a=({x:e,y:t})=>t*r+e,o=new Set(n.filter(t=>!f4(e,t)).map(a)),s=new Int32Array(r*i).fill(l4);s[a(t)]=u4;let c=[t],l=e=>p4(s,r,e);for(let t of c){if(o.has(a(t)))return{goal:t,visited:c,pathTo:l};for(let n of c4){let r={x:t.x+n.x,y:t.y+n.y};f4(e,r)||s[a(r)]!==l4||e.isBlocked(r.x,r.y)||(!e.isDoor(r.x,r.y)||o.has(a(r)))&&(s[a(r)]=a(t),c.push(r))}}return{goal:null,visited:c,pathTo:l}}function h4(e,t,n){let{goal:r,pathTo:i}=m4(e,t,n);return r&&i(r)}function g4(e,{x:t,y:n}){return{x:Math.min(Math.max(t,e.x),e.x+e.width),y:Math.min(Math.max(n,e.y),e.y+e.height)}}function _4(e,t){let n=E2(t);return m(e,n)||_(e).some(({x:e,y:t})=>e===n.x&&t===n.y)}var v4=(e,t)=>Math.atan2(t.x-e.x,t.y-e.y),y4=(e,t)=>Math.atan2(Math.sin(t-e),Math.cos(t-e)),b4={read:`book`,phone:`phone`,laptop:`laptop`,eat:`sandwich`,drink:`mug`,write:`clipboard`,sweep:`broom`,water:`can`,dig:`spade`,repair:`spanner`,carry:`box`,film:`camera`,photo:`camera`,feed:`peas`,cook:`pan`,fish:`rod`,music:`microphone`,play:`football`},x4=e=>b4[e]??null,S4=new Set([`carry`,`write`,`water`,`sweep`,`film`,`photo`]),Z=(e,t,n)=>({raise:e,spread:t,bend:n}),C4=Z(.5,-.1,1.05),w4={nod:0,turn:0,lean:0,twist:0,kick:0},T4=1.05;function E4(e){let t=(e%T4+T4)%T4/T4;return{height:.28+t*(1-t)*3.2,kick:Math.max(0,Math.cos(t*Math.PI*2))**2}}var e3=(e,t,n)=>{let r=(e%t+t)%t/t;return r<n?Math.sin(r/n*Math.PI):0},t3=new U;function n3(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;t3.copy(t),t3[r]=0,t3.normalize();let l=.5*o/(o+s),u=1-t3.angleTo(e)/c;return Math.sign(t3[n])===1?u*l:s/(o+s)+l+l*(1-u)}var r3=class e extends hu{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new U,c=new U,l=new U(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new U,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=n3(m,c,`z`,`y`,i,n),f[a+1]=1-n3(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-n3(m,c,`z`,`y`,i,n),f[a+1]=1-n3(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-n3(m,c,`x`,`z`,i,e),f[a+1]=n3(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-n3(m,c,`x`,`z`,i,e),f[a+1]=1-n3(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-n3(m,c,`x`,`y`,i,e),f[a+1]=1-n3(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=n3(m,c,`x`,`y`,i,e),f[a+1]=1-n3(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function i3(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new ls;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=a3(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=a3(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function a3(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?ie:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new yo(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var o3=class{parts=[];add(e,t,n){let r=e.index?e.toNonIndexed():e;r!==e&&e.dispose(),r.deleteAttribute(`uv`),r.translate(...t);let i=new q(n),a=r.getAttribute(`position`).count;return r.setAttribute(`color`,new J(Array.from({length:a},()=>[i.r,i.g,i.b]).flat(),3)),this.parts.push(r),this}block(e,t,n,r=.05,i=2){return this.add(new r3(...e,i,Math.min(r,Math.min(...e)/2)),t,n)}ball(e,t,n,r=[1,1,1]){return this.add(new wf(e,12,8).scale(...r),t,n)}build(e,t,n=!0){let r=i3(this.parts);this.parts.forEach(e=>e.dispose());let i=new al(r,e);return i.castShadow=n,t.add(i),i}},s3=.78,c3=[-1,1];function l3(e,t,n,r=0){let i=new na;return i.position.set(t,n,r),e.add(i),i}function u3(e,{kind:t,color:n}){if(t===`police`){e.block([.42,.1,.42],[0,.4,0],n,.05).block([.47,.05,.47],[0,.46,0],n,.025),e.block([.3,.02,.14],[0,.355,.23],d.ink,.01,1).block([.43,.035,.43],[0,.375,0],`#f1efe6`,.015,1).block([.06,.06,.02],[0,.425,.21],d.steelLight,.01,1);return}let r=t===`flat`;e.block([.42,r?.09:.15,.42],[0,r?.4:.39,r?.02:-.01],n,.05),e.block([.3,.025,.16],[0,.35,.24],n,.012,1)}var d3={neutral:{brows:[0,0],browSlant:0,smile:.3,mouthOpen:0,eyesOpen:1},happy:{brows:[.35,.35],browSlant:0,smile:1,mouthOpen:.12,eyesOpen:.8},curious:{brows:[.15,1],browSlant:0,smile:.3,mouthOpen:0,eyesOpen:1.08},worried:{brows:[.3,.3],browSlant:1,smile:-.7,mouthOpen:0,eyesOpen:.95},surprised:{brows:[1,1],browSlant:0,smile:.1,mouthOpen:.55,eyesOpen:1.25}},f3=.16,p3=[3.7,5.3],m3=(e,t,n)=>e+(t-e)*n,h3=.168,g3={x:.082,y:.205},_3=.285,v3={y:.082,halfWidth:.062,columns:9,thickness:.0075},y3={x:.014,y:.012},b3=class{object=new na;eyes;pupils;brows;mouth;paint=new up({vertexColors:!0});lips=new mc({color:`#6b2a2c`,side:2});constructor(e){let t=[-1,1].map(e=>{let t=new na;t.position.set(e*g3.x,g3.y,h3),new o3().ball(.045,[0,0,0],`#fbfaf5`,[.92,1.12,.4]).build(this.paint,t,!1);let n=new o3().ball(.027,[0,0,.012],d.ink,[1,1.15,.45]).ball(.008,[.008,.012,.024],`#ffffff`,[1,1,.5]).build(this.paint,t,!1);return this.object.add(t),{eye:t,pupil:n}});this.eyes=t.map(({eye:e})=>e),this.pupils=t.map(({pupil:e})=>e),this.brows=[-1,1].map(t=>{let n=new o3().block([.085,.02,.02],[0,0,0],e.hair,.008,1).build(this.paint,this.object,!1);return n.position.set(t*g3.x,_3,.17400000000000002),n});let n=new ls;n.setAttribute(`position`,new J(new Float32Array(v3.columns*2*3),3)),n.setIndex(Array.from({length:v3.columns-1},(e,t)=>[t*2,t*2+1,t*2+3,t*2,t*2+3,t*2+2]).flat()),this.mouth=new al(n,this.lips),this.mouth.frustumCulled=!1,this.mouth.position.set(0,v3.y,e.beard?.21300000000000002:.17400000000000002),this.object.add(this.mouth)}show({brows:e,browSlant:t,smile:n,mouthOpen:r,eyesOpen:i},a){this.eyes.forEach(e=>{e.scale.y=Math.max(.08,i)}),this.pupils.forEach(e=>e.position.set(a.x*y3.x,a.y*y3.y,0)),this.brows.forEach((n,r)=>{n.position.y=_3+(e[r]??0)*.026,n.rotation.z=(r===0?1:-1)*t*.38}),this.shapeMouth(n,r)}shapeMouth(e,t){let n=this.mouth.geometry.getAttribute(`position`),r=v3.halfWidth*(1+Math.max(0,e)*.2-t*.25);for(let i=0;i<v3.columns;i+=1){let a=i/(v3.columns-1)*2-1,o=(a*a-.5)*e*.032,s=Math.sqrt(1-a*a*.98);n.setXYZ(i*2,a*r,o+v3.thickness*s+t*.012*s,0),n.setXYZ(i*2+1,a*r,o-v3.thickness*s-t*.062*s,0)}n.needsUpdate=!0}dispose(){this.paint.dispose(),this.lips.dispose()}},x3=[-1,1],S3=1,C3=.21,w3=(e,t)=>[e[0]-t[0],e[1]-t[1],e[2]-t[2]],T3=(e,t,n=1)=>new Ef(new ed(e.map(e=>new U(...e))),e.length*4,t,7).scale(1,n,1);function E3(e,{eyeL:t,eyeR:n,head:r},i){let[a,o]=[w3(t,r),w3(n,r)],s=a[2]+.026;for(let[t,n]of[a,o])e.add(new Tf(.0235,.0016,6,28).scale(1.06,.88,1),[t*1.04,n-.003,s],i),e.add(T3([[Math.sign(t)*.058,n+.004,s-.002],[Math.sign(t)*.073,n+.005,s-.03],[Math.sign(t)*.076,n+.002,s-.085],[Math.sign(t)*.074,n-.012,s-.112]],.0014),[0,0,0],i);e.add(T3([[-.011,a[1],s],[0,a[1]+.004,s+.002],[.011,a[1],s]],.0014),[0,0,0],i)}var e6=(e,t,n,r=.5)=>new wf(1,30,12,0,Math.PI*2,0,Math.PI*r).scale(e,t,n);function t6(e,t,n){let r=new gu(1,1,.006,28,1,!1,-Math.PI/2,Math.PI).scale(e,1,t),i=r.getAttribute(`position`);for(let r=0;r<i.count;r+=1)i.setY(r,i.getY(r)-(i.getX(r)/e)**2*n-i.getZ(r)/t*n*.5);return r.computeVertexNormals(),r}function n6(e,{top:t,head:n,eyeL:r},{kind:i,color:a}){let o=t[1]-n[1],s=r[2]-n[2]-.085,c=o-.062;i===`police`?e.add(new gu(.094,.09,.052,32).scale(.94,1,1.13),[0,c+.02,s],a).add(new gu(.128,.098,.034,32).scale(.95,1,1.1),[0,c+.062,s+.004],a).add(e6(.1215,.014,.1405),[0,c+.079,s+.004],a).add(new gu(.0945,.0925,.02,32).scale(.95,1,1.14),[0,c+.012,s],`#e8e6df`).add(t6(.072,.056,.016),[0,c-.002,s+.086],d.ink).block([.03,.036,.008],[0,c+.05,s+.118],d.steelLight,.004,2):i===`flat`?e.add(e6(.101,.062,.128).rotateX(.16),[0,c+.016,s+.014],a).add(new gu(.1,.092,.026,32).scale(.96,1,1.2),[0,c+.006,s+.004],a).add(t6(.07,.046,.012),[0,c+.004,s+.094],a):e.add(e6(.0935,.098,.112,.52),[0,c-.008,s],a).add(t6(.071,.078,.02),[0,c-.002,s+.088],a).ball(.006,[0,c+.09,s],a,[1,.6,1])}function r6({geometry:e},t,n,r,i){let a=e.getAttribute(`position`),o=e.getAttribute(`zone`),s=r.map(()=>0);for(let e=0;e<a.count;e+=1){if(o.getX(e)!==S3||Math.abs(a.getX(e)-t)>.03)continue;let[i,c]=[a.getY(e)-n.y,a.getZ(e)-n.z],l=Math.hypot(i,c);if(l>.3)continue;let u=Math.atan2(i,c);r.forEach((e,t)=>{Math.abs(u-e)<.2&&(s[t]=Math.max(s[t],l))})}return r.map((e,r)=>[t,n.y+Math.sin(e)*(s[r]+i),n.z+Math.cos(e)*(s[r]+i)])}function i6({geometry:e},t,n,r){let i=e.getAttribute(`position`),a=e.getAttribute(`zone`),o=n.map(()=>0);for(let e=0;e<i.count;e+=1){let[r,s,c]=[i.getX(e),i.getY(e),i.getZ(e)-t];a.getX(e)!==S3||Math.abs(r)>C3||n.forEach((e,t)=>{Math.abs(s-e.y)<.05&&Math.abs(Math.atan2(r,c)-e.angle)<.26&&(o[t]=Math.max(o[t],Math.hypot(r,c)))})}return n.map(({y:e,angle:n},i)=>[Math.sin(n)*(o[i]+r),e,t+Math.cos(n)*(o[i]+r)])}function a6(e,t,n,r){let i=new ed(e.map(e=>new U(...e))),a=new ed(t.map(e=>new U(...e))),[o,s]=[56,12],c=new Ef(i,o,1,s),l=c.getAttribute(`position`);for(let e=0;e<=o;e+=1){let t=i.getPoint(e/o),c=i.getTangent(e/o),u=c.clone().cross(a.getPoint(e/o)).normalize(),d=u.clone().cross(c).normalize();for(let i=0;i<=s;i+=1){let a=i/s*Math.PI*2,o=e=>Math.sign(e)*Math.abs(e)**.4,c=t.clone().addScaledVector(u,o(Math.cos(a))*n/2).addScaledVector(d,o(Math.sin(a))*r/2);l.setXYZ(e*(s+1)+i,c.x,c.y,c.z)}}return c.computeVertexNormals(),c}Y.shadowmap_pars_fragment=`#ifdef LITE
#define SHADOW_TAPS 4
#else
#define SHADOW_TAPS 12
#endif
${Y.shadowmap_pars_fragment.replace(/shadow = \(\s*texture\( shadowMap, vec3\( shadowCoord\.xy \+ vogelDiskSample[\s\S]*?\) \* 0\.2;/,`shadow = 0.0;
				for ( int tap = SHADOW_TAPS - 4; tap < SHADOW_TAPS; tap ++ ) shadow += texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( tap, SHADOW_TAPS, phi ) * radius, shadowCoord.z ) );
				if ( SHADOW_TAPS == 4 || shadow < 0.001 || shadow > 3.999 ) shadow *= 0.25;
				else {
					for ( int tap = 0; tap < SHADOW_TAPS - 4; tap ++ ) shadow += texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( tap, SHADOW_TAPS, phi ) * radius, shadowCoord.z ) );
					shadow /= float( SHADOW_TAPS );
				}`)}`,Y.lights_fragment_begin=Y.lights_fragment_begin.replace(/(#pragma unroll_loop_start\s+for \( int i = 0; i < NUM_POINT_LIGHTS[\s\S]*?)RE_Direct\(/,`$1if ( directLight.visible ) RE_Direct(`);var o6={sunSlope:{value:new U(.6,.5,1)},southWall:{value:0},eveningLight:{value:0}},s6=`
uniform vec3 sunSlope;
uniform float southWall, eveningLight;
float windowBar(float x, float from, float to, float soft) { return smoothstep(from - soft, from + soft, x) * (1.0 - smoothstep(to - soft, to + soft, x)); }
/** Phần nắng tới được một điểm: lần ngược tia nắng về bức tường phía nam xem có trúng ô kính không. */
float throughWindow(vec3 at) {
  if (southWall <= 0.0) return 1.0;
  float way = max(southWall - at.z, 0.0);
  vec2 hit = vec2(at.x + sunSlope.x * way, at.y + sunSlope.y * way);
  float soft = 0.02 + way * 0.016;
  float u = mod(hit.x, 3.2);
  float open = windowBar(u, 0.7, 2.5, soft) * windowBar(hit.y, 0.85, 2.75, soft);
  open *= 1.0 - 0.9 * windowBar(u, 1.57, 1.63, soft) * step(soft, 0.2);
  open *= 1.0 - 0.9 * windowBar(hit.y, 1.97, 2.03, soft) * step(soft, 0.2);
  return mix(0.1 + 1.5 * open, 0.42, eveningLight);
}
`,c6=/getSunLightInfo\( sunLight, directLight \);([\s\S]*?RE_Direct\([^;]*;)/,l6=(e,t=!1)=>Y.lights_fragment_begin.replace(c6,(n,r)=>`getSunLightInfo( sunLight, directLight );
		${t?`if ( dot( geometryNormal, directLight.direction ) > 0.0 ) `:``}{
		directLight.color *= throughWindow(${e});${r}
		}`),u6=`
attribute float layer;
attribute float zone;
attribute vec3 faceBlink, faceSmile, faceOpen, faceBrow, faceWorry;
uniform float faceMood[6];
uniform vec3 mouthAt, chinAt;
uniform float beardSize;
varying vec2 vPage;
varying vec3 vRest;
flat varying int vLayer;
flat varying int vZone;
varying float vBeard;
float beardAt(vec3 p) {
  vec3 d = p - mouthAt;
  float side = smoothstep(0.03, 0.06, abs(d.x));
  // Ria mép dừng dưới mũi; hai bên má râu leo dần lên tới mang tai.
  float below = 1.0 - smoothstep(0.011, 0.021, d.y - side * 0.017);
  float above = smoothstep(chinAt.y - 0.04, chinAt.y - 0.012, p.y);
  float front = smoothstep(-0.105, -0.075, d.z) * (1.0 - smoothstep(0.07, 0.085, abs(d.x)));
  float lip = length(d.xy / vec2(0.029, 0.0095));
  return below * above * front * smoothstep(0.8, 1.3, lip);
}
`,d6=`
#include <begin_vertex>
float browSide = position.x < 0.0 ? faceMood[3] : faceMood[4];
transformed += (faceBlink * faceMood[0] + faceSmile * faceMood[1] + faceOpen * faceMood[2] + faceBrow * browSide + faceWorry * faceMood[5]) * 0.03;
vPage = uv;
vRest = position;
vLayer = int(layer + 0.5);
vZone = int(zone + 0.5);
vBeard = vZone == 0 && beardSize > 0.0 ? beardAt(position) : 0.0;
transformed += normal * vBeard * beardSize;
`,f6=`
precision highp sampler2DArray;
uniform sampler2DArray pages, pageNormals;
uniform int normalLayers[32];
uniform vec3 skinTint, topTint, bottomTint, hairTint, apronTint, beardTint;
uniform vec2 gaze;
varying vec2 vPage;
varying vec3 vRest;
flat varying int vLayer;
flat varying int vZone;
varying float vBeard;
float personHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float personNoise(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(personHash(i), personHash(i + vec2(1, 0)), f.x), mix(personHash(i + vec2(0, 1)), personHash(i + vec2(1, 1)), f.x), f.y);
}
float personRoughness = 0.85;
${s6}
`,p6=`
vec2 page = vZone == 6 ? vPage + gaze * 0.016 : vPage;
vec4 ink = texture(pages, vec3(page, float(vLayer)));
vec3 tone = ink.rgb;
float strand = 1.0;
float weave = personNoise(vRest.xy * vec2(900.0, 700.0)) * personNoise(vRest.zy * 800.0);
if (vZone == 0) {
  tone *= skinTint * 0.9;
  float pores = personNoise(vRest.xy * 1400.0);
  float oily = smoothstep(0.03, 0.0, abs(vRest.x)) * step(mouthAt.y, vRest.y);
  personRoughness = 0.56 - oily * 0.1 + (pores - 0.5) * 0.14;
  float strands = personNoise(vec2(vRest.x * 900.0, vRest.y * 190.0 + vRest.z * 120.0));
  float whisker = smoothstep(0.1, 0.75, vBeard + (strands - 0.5) * 0.3);
  // Sợi râu đậm nhạt xen nhau, chỗ thưa còn thấy da; bỏ sắc lam để không giống một mảng sơn.
  float tuft = personNoise(vec2(vRest.x * 260.0, vRest.y * 60.0 + 7.0));
  tone = mix(tone, beardTint * vec3(1.06, 1.0, 0.92) * (0.3 + strands * 0.62 + tuft * 0.3), whisker * (0.72 + 0.28 * strands));
  personRoughness = mix(personRoughness, 0.8, whisker);
} else if (vZone == 1) { tone *= topTint * 2.1 * (0.82 + weave * 0.5);
} else if (vZone == 2) { tone *= bottomTint * 2.1 * (0.82 + weave * 0.5);
} else if (vZone == 4) { personRoughness = 0.55;
} else if (vZone == 5) {
  // Mép tóc tan theo độ phủ điểm ảnh thay vì cắt răng cưa.
  strand = clamp((ink.a - 0.3) / max(fwidth(ink.a), 0.08) + 0.5, 0.0, 1.0);
  if (strand < 0.05) discard;
  // Sợi sáng tối tách nhau rõ hơn, khe giữa các lọn tối lại.
  tone = hairTint * 2.5 * pow(max(ink.rgb, vec3(0.02)), vec3(1.35)) * (0.55 + 0.45 * smoothstep(0.1, 0.45, ink.r));
  personRoughness = 0.78 - 0.2 * smoothstep(0.35, 0.8, ink.r);
} else if (vZone == 6) { personRoughness = 0.06; tone *= smoothstep(0.0, 0.006, 0.02 - abs(vRest.y - eyeHeight)) * 0.45 + 0.55;
} else if (vZone == 7) { if (ink.a < 0.3) discard; tone = hairTint * 0.35;
} else if (vZone == 8) {
  float hem = smoothstep(0.004, 0.0, abs(fract(vRest.y * 1.9) - 0.5) * 0.02);
  tone = apronTint * (0.8 + weave * 0.5) * (1.0 - hem * 0.12); personRoughness = 0.9;
} else if (vZone == 9) {
  float band = step(abs(vRest.y - bandHeight), 0.026) + step(abs(vRest.y - bandHeight + 0.13), 0.026) + step(abs(abs(vRest.x) - 0.105), 0.02) * step(bandHeight, vRest.y);
  tone = mix(apronTint * (0.9 + weave * 0.3), vec3(0.62), min(band, 1.0)); personRoughness = mix(0.7, 0.28, min(band, 1.0));
}
diffuseColor = vec4(tone, strand);
`,m6=`
#include <normal_fragment_maps>
if (vZone == 5) {
  // Gồ theo sợi tóc trong ảnh, nên nắng vỡ thành từng vệt thay vì một đốm bóng như mũ nhựa.
  vec3 acrossX = dFdx(-vViewPosition), acrossY = dFdy(-vViewPosition);
  vec3 r1 = cross(acrossY, normal), r2 = cross(normal, acrossX);
  float det = dot(acrossX, r1);
  vec2 slope = clamp(vec2(dFdx(ink.r), dFdy(ink.r)), -0.35, 0.35) * 0.0045;
  normal = normalize(abs(det) * normal - sign(det) * (slope.x * r1 + slope.y * r2));
}
if (vZone == 1 || vZone == 2 || vZone == 3) {
  int sheet = normalLayers[vLayer];
  if (sheet >= 0) {
    vec3 bump = texture(pageNormals, vec3(vPage, float(sheet))).xyz * 2.0 - 1.0;
    bump.y = -bump.y;
    vec3 q0 = dFdx(-vViewPosition), q1 = dFdy(-vViewPosition);
    vec2 st0 = dFdx(vPage), st1 = dFdy(vPage);
    vec3 q1perp = cross(q1, normal), q0perp = cross(normal, q0);
    vec3 T = q1perp * st0.x + q0perp * st1.x, B = q1perp * st0.y + q0perp * st1.y;
    float det = max(dot(T, T), dot(B, B));
    if (det > 0.0) normal = normalize(mat3(T * inversesqrt(det), B * inversesqrt(det), normal) * vec3(bump.xy * 1.15, bump.z));
  }
}
`,h6=`
${l6(`cameraPosition - transpose(mat3(viewMatrix)) * vViewPosition`)}
#if NUM_SUN_LIGHTS > 0
if (vZone == 0) {
  float facing = dot(normal, sunLights[0].direction);
  float wrapped = max(0.0, (facing + 0.4) / 1.4) - max(0.0, facing);
  reflectedLight.directDiffuse += directLight.color * RECIPROCAL_PI * 2.2 * wrapped * vec3(0.3, 0.09, 0.045) * material.diffuseColor * (1.0 - vBeard);
}
#endif
`,g6=e=>new q(e),_6=.009,v6=.55,y6=[`R`,`L`],b6=new U(0,-1,0),x6=new or,S6=new Eo(new U(0,.9,0),1.4),C6=-.235,w6=-.24,T6={book:e=>e.block([.2,.025,.26],[-.33999999999999997,.05,0],d.redDark,.006,1).block([.2,.025,.26],[-.13999999999999999,.05,0],d.redDark,.006,1).block([.18,.02,.24],[-.33499999999999996,.068,0],d.paper,.004,1).block([.18,.02,.24],[-.145,.068,0],d.paper,.004,1),phone:e=>e.block([.08,.015,.15],[0,.05,.02],d.ink,.006,1).block([.068,.004,.13],[0,.06,.02],d.glassLight,.001,1),laptop:e=>e.block([.36,.02,.25],[w6,-.03,.05],d.steel,.008,1).block([.36,.24,.015],[w6,.09,.18],d.steelDark,.006,1).block([.32,.2,.004],[w6,.09,.17],d.glassLight,.001,1),sandwich:e=>e.block([.13,.03,.1],[0,.04,.02],d.woodLight,.01,1).block([.135,.015,.105],[0,.062,.02],d.leafLight,.004,1).block([.13,.03,.1],[0,.085,.02],d.woodLight,.01,1),mug:e=>e.add(new gu(.048,.042,.1,12),[0,.06,.02],d.teal).add(new gu(.04,.04,.005,12),[0,.11,.02],d.trunk).add(new Tf(.028,.008,5,10),[.06,.06,.02],d.teal),clipboard:e=>e.block([.24,.015,.32],[w6*.5,.05,.03],d.wood,.006,1).block([.21,.006,.27],[w6*.5,.061,.02],d.paper,.002,1).block([.08,.02,.03],[w6*.5,.065,.17],d.steelDark,.005,1),broom:e=>e.add(new gu(.014,.014,1.35,8),[0,-.24,.02],d.woodLight).block([.34,.06,.07],[0,-.9,.02],d.woodDark,.01,1).block([.33,.07,.06],[0,-.955,.02],d.gold,.01,1),can:e=>e.block([.17,.19,.24],[0,-.12,.04],d.leaf,.03).add(new gu(.018,.026,.3,8).rotateX(1.05),[0,-.08,.27],d.leafDark).add(new gu(.045,.02,.05,10).rotateX(1.05),[0,-0,.41],d.leafLight).add(new Tf(.09,.012,5,12,Math.PI).rotateY(Math.PI/2),[0,-.03,.03],d.leafDark),spade:e=>e.add(new gu(.016,.016,.95,8),[0,-.28,.02],d.woodLight).block([.18,.24,.025],[0,-.83,.02],d.steelDark,.01,1).block([.12,.03,.03],[0,.2,.02],d.woodDark,.008,1),spanner:e=>e.block([.03,.02,.24],[0,.03,.12],d.steelLight,.006,1).block([.08,.022,.06],[0,.03,.25],d.steelLight,.006,1),box:e=>e.block([.44,.3,.32],[w6,.14,.1],d.woodLight,.012,1).block([.07,.305,.325],[w6,.14,.1],d.creamDark,.006,1),camera:e=>e.block([.2,.14,.1],[w6,.08,.02],d.ink,.015,1).add(new gu(.05,.055,.12,12).rotateX(Math.PI/2),[w6,.08,.12],d.steelDark).add(new gu(.04,.04,.006,12).rotateX(Math.PI/2),[w6,.08,.182],d.glass).block([.05,.04,.05],[-.29,.17,.02],d.red,.008,1),peas:e=>{for(let[t,n]of[[0,0],[.03,.03],[-.025,.035],[.01,.06]])e.ball(.016,[t,.045,n],d.leafLight)},pan:e=>e.add(new gu(.15,.12,.05,16),[0,0,.28],d.ink).add(new gu(.13,.13,.01,16),[0,.022,.28],d.gold).block([.03,.02,.2],[0,.01,.08],d.woodDark,.006,1),rod:e=>e.add(new gu(.006,.016,2.2,6).rotateX(1.05),[0,.5,.95],d.woodDark).add(new gu(.003,.003,1.9,4),[0,.1,1.9],d.white).ball(.035,[0,-.86,1.9],d.red),microphone:e=>e.add(new gu(.018,.014,.15,8),[0,.06,.02],d.ink).ball(.034,[0,.15,.02],d.steel),football:e=>{e.ball(.11,[0,0,0],d.white);for(let t of[[0,.075,.05],[.07,-.02,.055],[-.06,.01,.065],[0,-.05,-.075],[-.05,.05,-.06]])e.ball(.034,t,d.ink)}},E6=[[1,{cycle:1.1,duty:.61,ahead:.47,strike:-.2,push:.75,clearance:.1,crouch:.022,bob:.014,track:.11,shift:.022,drop:.045,turn:.07,twist:.06,lean:.02,armRest:0,armSwing:.2,armBend:.26}],[1.7,{cycle:1.46,duty:.57,ahead:.45,strike:-.28,push:.95,clearance:.125,crouch:.034,bob:.022,track:.09,shift:.022,drop:.07,turn:.1,twist:.1,lean:.035,armRest:-.02,armSwing:.32,armBend:.36}],[2.4,{cycle:1.84,duty:.52,ahead:.43,strike:-.28,push:1.05,clearance:.15,crouch:.05,bob:.024,track:.075,shift:.018,drop:.08,turn:.13,twist:.14,lean:.06,armRest:-.05,armSwing:.42,armBend:.65}],[3.4,{cycle:2.45,duty:.38,ahead:.42,strike:-.16,push:1,clearance:.22,crouch:.07,bob:-.028,track:.06,shift:.012,drop:.07,turn:.1,twist:.15,lean:.085,armRest:-.24,armSwing:.38,armBend:1.5}],[4.2,{cycle:2.95,duty:.335,ahead:.42,strike:-.14,push:1.02,clearance:.27,crouch:.075,bob:-.032,track:.05,shift:.01,drop:.07,turn:.12,twist:.17,lean:.1,armRest:-.27,armSwing:.44,armBend:1.6}],[7,{cycle:4.2,duty:.25,ahead:.42,strike:.02,push:1.05,clearance:.43,crouch:.09,bob:-.036,track:.03,shift:.006,drop:.08,turn:.17,twist:.24,lean:.18,armRest:-.26,armSwing:.72,armBend:1.72}]],eb=.13,tb=.095,nb={landed:.16,rising:.5},rb=.68,ib=.15,ab=.3,ob=.998,sb=Math.PI*2,cb=(e,t,n)=>e+(t-e)*n,lb=(e,t,n)=>Math.min(n,Math.max(t,e)),ub=(e,t,n)=>{let r=lb((n-e)/(t-e),0,1);return r*r*(3-2*r)};function db(e){let t=E6.findIndex(([t])=>t>=e);if(t===0)return E6[0][1];let[n,r]=t<0?[E6.at(-1),E6.at(-1)]:[E6[t-1],E6[t]],i=r[0]===n[0]?0:(e-n[0])/(r[0]-n[0]);return Object.fromEntries(Object.entries(n[1]).map(([e,t])=>[e,cb(t,r[1][e],i)]))}function fb(e,t,n){let r=e.duty*e.cycle*(e.ahead-n),i=e.strike*(1-ub(0,nb.landed,n))+e.push*ub(nb.rising,1.08,n),a=i<0?-.05:eb;return{z:r+a+t*Math.sin(i)-a*Math.cos(i),y:t*Math.cos(i)+a*Math.sin(i),pitch:i,free:0}}function pb({thigh:e,shin:t},n,r){let i=lb(Math.hypot(n,r),Math.abs(e-t)+.01,e+t),a=(e,t,n)=>Math.acos(lb((e**2+t**2-n**2)/(2*e*t),-1,1));return{hip:Math.atan2(n,r)+a(e,i,t),knee:Math.PI-a(e,t,i)}}var mb=[`scratch`,`watch`,`hips`,`stretch`],hb=2.6,gb={thigh:.35,shin:.35,ankle:.08},_b=(e,t,n)=>e+(t-e)*n,vb=(e,t,n)=>({raise:_b(e.raise,t.raise,n),spread:_b(e.spread,t.spread,n),bend:_b(e.bend,t.bend,n)}),yb=({raise:e,bend:t},n,r)=>({raise:e+Math.sin(r*.9)*.02,spread:.07+Math.sin(r*1.7)*.012,bend:_b(.14,t,n)}),bb={chair:{hip:1.5,knee:1.5},ground:{hip:2.05,knee:.95}},xb={wave:{nod:0,tilt:.1},scratch:{nod:.12,tilt:.16},watch:{nod:.38,tilt:-.1},hips:{nod:-.05,tilt:0},stretch:{nod:-.3,tilt:0}},Sb=(e,t)=>({raise:.55+Math.sin(e*2.3+t*1.9)*.22+Math.sin(e*5.1+t)*.08,spread:.16+Math.sin(e*1.4+t*2.4)*.1,bend:1.05+Math.sin(e*3.1+t*2.7)*.35});function Cb({phase:e,stride:t,time:n,talk:r,gesture:i,speed:a=0,leg:o=gb,activity:s=null,seat:c={amount:0,isOnGround:!1}}){let l=bb[c.isOnGround?`ground`:`chair`],u=(e,t)=>({...e,hip:_b(e.hip,l.hip-t*.06,c.amount),knee:_b(e.knee,l.knee+t*.1,c.amount)}),d=function(e,t,n,r){let i=ub(0,1,t),a=db(n),o=e/sb,s=r.thigh+r.shin+r.ankle,c=Math.cos(sb*(o-a.duty/2)),l=-a.shift*c*i,u=-a.drop*c*i,d=a.turn*Math.cos(sb*o)*i,f=[0,.5].map(e=>{let{z:t,y:n,pitch:s,free:c}=function(e,t,n){let{duty:r,cycle:i,clearance:a}=e,o=n-Math.floor(n);if(o<r)return fb(e,t,o/r);let s=(o-r)/(1-r),[c,l]=[fb(e,t,1),fb(e,t,0)],u=-i*(1-r)*ab,[d,f]=[s*s,s**3];return{z:c.z*(2*f-3*d+1)+u*(f-2*d+s)+l.z*(3*d-2*f)+u*(f-d),y:cb(c.y,l.y,ub(0,1,s))+a*Math.sin(Math.PI*s**rb)**1.5,pitch:cb(c.pitch,l.pitch,ub(0,.75,s)),free:ub(0,.3,s)*(1-ub(.35,.8,s))}}(a,r.ankle,o+e);return{z:t*i,y:cb(r.ankle,n,i)+i*(1-i)*Math.abs(t)*.35,pitch:s*i,free:c*i}}),p=({z:e,y:t},n)=>({forward:e+n*tb*d,rise:t-n*tb*u}),m=Math.min(...f.map((e,t)=>{let{forward:n,rise:i}=p(e,t*2-1);return e.free>0?1/0:i+Math.sqrt(Math.max(0,((r.thigh+r.shin)*ob)**2-n**2))})),h=s+(a.bob*Math.cos(2*sb*(o-a.duty/2))-a.crouch)*i,g=i>0?Math.min(h,cb(s,m,ub(0,.4,i))):s,_=f.map((e,t)=>{let n=t*2-1,{forward:o,rise:c}=p(e,n),{hip:u,knee:d}=pb(r,o,g-c),f=(n*(a.track/2-tb)*i-l)/s;return{hip:u,knee:d,foot:cb(e.pitch,ib-u+d,e.free),side:f}}),v=[0,.5].map(e=>{let t=-Math.cos(sb*(o+e-.04));return{raise:(a.armRest+a.armSwing*t)*i,bend:a.armBend+t*(.1+a.armSwing*.22)}});return{lift:g-s,pelvis:{shift:l,tilt:u,turn:d},legs:_,arms:v,twist:-a.twist*Math.cos(sb*(o-.03))*i,lean:(a.lean+.018*Math.cos(2*sb*(o-.06)))*i}}(e,t,a,o),f=[u(d.legs[0],0),u(d.legs[1],1)],p=[yb(d.arms[0],t,n),yb(d.arms[1],t,n)],m={turn:Math.sin(n*.31)*.12+Math.sin(n*.83)*.05,nod:Math.sin(n*.57)*.03+Math.sin(n*4.2)*.05*r,tilt:Math.sin(n*.43)*.03+Math.sin(n*1.9)*.05*r},h=1-t,{lean:g,twist:_}=d,v=s&&s.amount>0?function(e,t){let n=x4(e)!==null&&e!==`play`,r=(e,n=0)=>Math.sin(t*e+n),i=(e,t,r={})=>({...w4,...r,arms:[e,t],holdsItem:n});switch(e){case`read`:return i(C4,C4,{nod:.42+r(.6)*.04,turn:r(1.1)*.08});case`phone`:return i(null,Z(.55,-.05,1.45),{nod:.38});case`laptop`:return i(Z(.45,-.12,1.1+r(9)*.05),Z(.45,-.12,1.1+r(9,2)*.05),{nod:.34});case`eat`:{let e=e3(t,3.4,.35);return i(Z(.3,.05,.9),Z(.5+e*.55,-.12,1.1+e*.75),{nod:.16+e*.1})}case`drink`:{let e=e3(t,5.2,.3);return i(null,Z(.45+e*.65,-.08,1.1+e*.8),{nod:-e*.16})}case`write`:return i(Z(.6,-.15,.95+r(7)*.07),C4,{nod:.36+r(.5)*.12});case`sweep`:return i(Z(.85+r(2.6)*.18,-.2,.7),Z(.55+r(2.6)*.22,.05,.85),{nod:.3,lean:.2,twist:r(2.6)*.32});case`water`:return i(null,Z(.75,.05+r(.9)*.18,.7),{nod:.34,lean:.12,twist:r(.9)*.2});case`dig`:return i(Z(.95+r(2.2)*.25,-.18,.5),Z(.7+r(2.2)*.25,0,.75),{nod:.4,lean:.34+r(2.2)*.12});case`repair`:return i(Z(1,-.12,.6),Z(.9,0,.7+r(5.5)*.28),{nod:.3,lean:.26});case`carry`:return i(C4,C4,{lean:-.05});case`film`:return i(Z(.95,-.12,.85),Z(.95,-.1,.85),{nod:.04,twist:r(.35)*.25});case`photo`:{let e=Math.min(1,e3(t,6,.7)*2);return i(Z(.4+e*.55,-.12,1-e*.15),Z(.4+e*.55,-.1,1-e*.15),{nod:(1-e)*.4})}case`feed`:{let e=e3(t,2.8,.3);return i(Z(.35,.05,1.1),Z(.3+e*.8,.1,1.1-e*.7),{nod:.26})}case`cook`:return i(Z(.35,.05,.8),Z(.6+r(4)*.08,.05+Math.cos(t*4)*.1,.95),{nod:.36,lean:.08});case`fish`:return i(Z(.6,-.15,.85),Z(.55+e3(t,9,.12)*.35,-.05,.95),{nod:.14});case`music`:return i(Z(.35+r(2)*.25,.45+r(1.3)*.2,.6),Z(.75,-.12,1.65),{nod:r(4)*.08,twist:r(2)*.12});case`teach`:{let e=Math.min(1,e3(t,7,.55)*2);return i(Z(.35,.1,.9+r(2.4)*.2),Z(.4+e*.8,.15+e*.75,1-e*.8),{turn:e*.35})}case`browse`:{let e=Math.min(1,e3(t,5.6,.5)*1.6);return i(null,Z(.35+e*.85,.05,1.1-e*.6),{nod:.12,turn:r(.7)*.35})}case`stretch`:{let e=(r(.9)+1)/2;return i(Z(.2+e*2.6,.5-e*.2,.2),Z(.2+e*2.6,.5-e*.2,.2),{nod:-e*.16,twist:r(.45)*.15})}case`play`:return i(Z(.2+r(3)*.2,.7,.7),Z(.2-r(3)*.2,.7,.7),{lean:.06,twist:r(3)*.1,nod:.26,kick:E4(t).kick});case`chat`:return i(Z(.4+r(1.7)*.2,.12,.95+r(2.3)*.25),Z(.35+r(1.3,2)*.2,.12,.85+r(1.9,1)*.25),{turn:r(.5)*.3,nod:r(1.6)*.07});case`sit`:return i(Z(.45,.02,.75),Z(.45,.02,.75),{turn:r(.4)*.3});case`stand`:case`walk`:case`jog`:return i(null,null)}}(s.pose,n):null,y=s?.amount??0;if(v){let[e,t]=v.arms;p=[e?vb(p[0],e,y):p[0],t?vb(p[1],t,y):p[1]],m={turn:_b(m.turn,v.turn,y*.8),nod:_b(m.nod,v.nod,y*(1-r*.8)),tilt:m.tilt},g=_b(g,v.lean*(1-c.amount*.7),y*(1-r*.7)),_=_b(_,v.twist,y*(1-r));let n=v.kick*y*h*(1-c.amount);f=[f[0],{...f[1],hip:f[1].hip+n*.72,knee:f[1].knee+n*.3}]}let b=v?.holdsItem?r*(1-y):r;if(p=[vb(p[0],Sb(n,0),r*h*.85),vb(p[1],Sb(n,1),b*h)],i){let e=h*Math.min(1,Math.sin(Math.PI*Math.min(1,Math.max(0,i.progress)))*1.8),[t,r]=function(e,t){switch(e){case`wave`:return[null,{raise:.35,spread:1.95,bend:.95+Math.sin(t*11)*.4}];case`scratch`:return[null,{raise:2.35,spread:.12,bend:1.75+Math.sin(t*14)*.12}];case`watch`:return[{raise:.75,spread:-.12,bend:1.45},null];case`hips`:return[{raise:-.3,spread:.75,bend:1.5},{raise:-.3,spread:.75,bend:1.5}];case`stretch`:return[{raise:2.7,spread:.35,bend:.35},{raise:2.7,spread:.35,bend:.35}]}}(i.kind,n);p=[t?vb(p[0],t,e):p[0],r?vb(p[1],r,e):p[1]];let a=xb[i.kind];m={...m,nod:_b(m.nod,a.nod,e),tilt:_b(m.tilt,a.tilt,e)}}return{lift:d.lift,pelvis:d.pelvis,lean:g,twist:_,sway:Math.sin(n*.47)*.018*h*(1-c.amount),breath:1+Math.sin(n*1.9)*.012,head:m,arms:p,legs:f}}var wb=9,Tb={look:5,greet:3.2},Eb=1.1,e8=11,t8=.05,n8=.78,r8=.1,i8=1.75,a8=5e-4,o8=10,s8={speed:.035,turn:.014,most:.14},c8={up:-.5,down:.95},l8=.02,u8=.075,d8=.1,f8=new or,p8={relaxed:[.24,.42],gripping:[1.05,1.45]},m8={x:.13,z:.5,radius:.11};function h8(e){e.traverse(e=>{e instanceof al&&e.geometry.dispose()})}var g8=class{object=new na;heading;restHeading;paint;skeleton;face=null;figure=null;talk=null;doing=null;item=null;busy=0;seated=0;seatDrop=0;isOnGround=!1;speed=0;surge=0;bank=0;expression=d3.neutral;gesture=null;nextGestureAt;isPlayerClose=!1;lookingAt=null;headTurn=0;phase=0;stride=0;talkAmount=0;time;constructor(e,t,n=0,r=null){this.heading=t,this.restHeading=t,this.time=n*7.3,this.nextGestureAt=this.time+4+n*2.1,this.paint=r?new lp({vertexColors:!0,roughness:.72,side:2}):new up({vertexColors:!0}),r?(this.figure=function(e,t,n){let r=t.find(e),{joints:i}=r,a=e=>new U(...i[e]),o=[],s=[],c=(e,t,n,r)=>{let i=new _l;i.position.copy(t),e?.add(i);let a=r?new or().setFromUnitVectors(b6,r.clone().sub(n).normalize()):x6;return o.push(i),s.push(new K().compose(n,a,new U(1,1,1)).invert()),i},l=(e,t)=>t.clone().sub(e),u=(e,t)=>new U(0,-e.distanceTo(t),0),d={thigh:a(`hipR`).distanceTo(a(`kneeR`)),shin:a(`kneeR`).distanceTo(a(`ankleR`)),ankle:i.ankleR[1]},f=new U(0,d.thigh+d.shin+d.ankle-i.hipR[1],0),p=new na,m=c(p,a(`hips`).add(f),a(`hips`)),h=c(m,new U,a(`hips`)),g=c(h,l(a(`hips`),a(`chest`)),a(`chest`)),_=c(g,l(a(`chest`),a(`neck`)),a(`neck`)),v=c(_,l(a(`neck`),a(`head`)),a(`head`)),y=y6.map(e=>c(g,l(a(`chest`),a(`shoulder${e}`)),a(`shoulder${e}`),a(`elbow${e}`))),b=y6.map((e,t)=>c(y[t],u(a(`shoulder${e}`),a(`elbow${e}`)),a(`elbow${e}`),a(`wrist${e}`))),x=y6.map((e,t)=>c(b[t],u(a(`elbow${e}`),a(`wrist${e}`)),a(`wrist${e}`),a(`finger${e}`))),S=y6.map((e,t)=>c(x[t],u(a(`wrist${e}`),a(`finger${e}`)),a(`finger${e}`),a(`finger${e}`).multiplyScalar(2).sub(a(`wrist${e}`)))),C=y6.map(e=>c(m,l(a(`hips`),a(`hip${e}`)),a(`hip${e}`),a(`knee${e}`))),w=y6.map((e,t)=>c(C[t],u(a(`hip${e}`),a(`knee${e}`)),a(`knee${e}`),a(`ankle${e}`))),T=y6.map((e,t)=>c(w[t],u(a(`knee${e}`),a(`ankle${e}`)),a(`ankle${e}`))),E=r.fingers.map(({from:e,direction:t,toMiddle:n},r)=>{let i=e.clone().addScaledVector(t,n);return c(S[r],new U(0,-n,0),i,i.clone().add(t))}),{material:D,show:O}=function(e,t,n){let{joints:r,skinMean:i}=t,a=g6(e.skin),o=new q(a.r/i[0],a.g/i[1],a.b/i[2]).lerp(new q(1,1,1),.35),s={value:[0,0,0,0,0,0]},c={value:new H},l={pages:{value:n.pages},pageNormals:{value:n.normals},normalLayers:{value:Array.from({length:32},(e,t)=>n.normalLayers[t]??-1)},faceMood:s,gaze:c,mouthAt:{value:new U(0,ar.lerp(r.eyeL[1],r.chin[1],v6),r.eyeL[2])},chinAt:{value:new U(...r.chin)},eyeHeight:{value:r.eyeL[1]},bandHeight:{value:r.hips[1]+.12},beardSize:{value:e.beard?_6:0},beardTint:{value:g6(e.beard??e.hair)},skinTint:{value:o},topTint:{value:g6(e.top)},bottomTint:{value:g6(e.trousers)},hairTint:{value:g6(e.hair)},apronTint:{value:g6(e.apron??e.accent)}},u=new lp({side:2,shadowSide:0,alphaToCoverage:!0});return u.onBeforeCompile=e=>{Object.assign(e.uniforms,l,o6),e.vertexShader=`${u6}${e.vertexShader.replace(`#include <begin_vertex>`,d6)}`,e.fragmentShader=`uniform vec3 mouthAt;
uniform float eyeHeight, bandHeight;
${f6}${e.fragmentShader.replace(`#include <color_fragment>`,p6).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = personRoughness;`).replace(`#include <normal_fragment_maps>`,m6).replace(`#include <lights_fragment_begin>`,h6)}`},u.customProgramCacheKey=()=>`person`,{material:u,show:({brows:e,browSlant:t,smile:n,mouthOpen:r,eyesOpen:i},{x:a,y:o})=>{s.value=[1-Math.min(1,i),n,r,e[0],e[1],t],c.value.set(-a*.5,o*.5)}}}(e,r,t),k=new gl(r.geometry,D);k.castShadow=!0,k.receiveShadow=!0,k.boundingSphere=S6.clone();let A=new xl(o,s);return k.bind(A,new K),p.add(k),function(e,t,n,r,i){let a=new o3;if(e.hasGlasses&&E3(a,t.joints,`#1d1a1a`),e.hat&&n6(a,t.joints,e.hat),(e.hasGlasses||e.hat)&&a.build(n,r),!e.bag)return;let o=new o3;(function(e,t,n){let{chest:r,shoulderL:i,neck:a}=t.joints,o=`#${new q(n).multiplyScalar(.55).getHexString()}`,s={y:i[1]-.09,z:r[2]},c=r6(t,.06,s,[Math.PI,Math.PI-.5,-Math.PI+.5],0).reduce((e,[,,t])=>Math.min(e,t),0),l=(e,t,n)=>w3([e,t,n],r),u=(i[1]+r[1])/2-.045,d=(e,t)=>{let n=new hu(...e,10,12,6),r=n.getAttribute(`position`);for(let n=0;n<r.count;n+=1){let[i,a,o]=[r.getX(n)/e[0]*2,r.getY(n)/e[1]*2,r.getZ(n)/e[2]*2],s=1-t*(Math.max(0,Math.abs(i)**3*Math.abs(o)**3)+Math.max(0,Math.abs(a)**3*Math.abs(o)**3)+Math.abs(i)**4*Math.abs(a)**4),c=1-a*.06-(a>0?a**3*.1:0);r.setXYZ(n,r.getX(n)*s*c,r.getY(n)*(1-t*.5*Math.abs(i)**4),r.getZ(n)*s*(1-a*.16)+Math.sin(i*5+a*7)*.0025)}return n.computeVertexNormals(),n};e.add(d([.285,.41,.15],.3),l(0,u,c-.068),n).add(d([.225,.19,.06],.3),l(0,u-.085,c-.152),n).add(T3([[-.1,0,0],[-.085,.02,-.006],[.085,.02,-.006],[.1,0,0]],.0035),l(0,u-.012,c-.168),o).add(T3([[-.128,-.1,0],[-.122,.1,-.008],[-.07,.163,-.012],[.07,.163,-.012],[.122,.1,-.008],[.128,-.1,0]],.0035),l(0,u,c-.1),o).add(T3([[-.03,0,0],[-.022,.035,-.006],[.022,.035,-.006],[.03,0,0]],.006),l(0,u+.19,c-.035),o).block([.05,.03,.004],l(0,u-.06,c-.186),o,.002,1);let f=Array.from({length:9},(e,t)=>Math.PI-.2-t/8*(Math.PI-.05)),p=Array.from({length:7},(e,t)=>({y:s.y-.17-t*.014,angle:.72+t*.34}));for(let i of x3){let c=r6(t,i*(Math.abs(a[0])+.085),s,f,.006),l=i6(t,r[2],p.map(({y:e,angle:t})=>({y:e,angle:t*i})),.006),u=[...c,...l].map(e=>w3(e,r)),d=[...c.map(([,e,t])=>[0,e-s.y,t-s.z]),...l.map(([e,,t])=>[e,0,t-r[2]])];e.add(a6(u,d,.032,.01),[0,0,0],`#${new q(n).multiplyScalar(.72).getHexString()}`).add(a6(u,d,.005,.0125),[0,0,0],o)}})(o,t,e.bag),o.build(n,i)}(e,r,n,v,g),{skeleton:{root:p,torso:h,head:v,shoulders:y,elbows:b,hips:C,knees:w,parts:{pelvis:m,chest:g,neck:_,hands:x,fingers:S,tips:E,ankles:T,hipHeight:i.hipR[1]+f.y,leg:d,forearm:a(`elbowR`).distanceTo(a(`wristR`))}},show:O,setFar:e=>{k.geometry=e?r.farGeometry:r.geometry},dispose:()=>{A.dispose(),D.dispose()}}}(e,r,this.paint),this.skeleton=this.figure.skeleton):(this.skeleton=function(e,t){let n=new na,r=l3(n,0,s3);{let n=new o3().block([.33,.2,.22],[0,.02,0],e.trousers,.07);if(n.block([.41,.42,.25],[0,.26,0],e.top,.09,3).block([.385,.09,.245],[0,.08,0],e.topDark,.035),n.block([.22,.07,.21],[0,.465,0],e.accent,.03).add(new gu(.065,.07,.12,10),[0,.5,0],e.skin),e.apron){n.block([.3,.52,.03],[0,.16,.125],e.apron,.012,1);for(let t of c3)n.block([.03,.2,.03],[t*.1,.4,.118],e.apron,.01,1);n.block([.425,.03,.262],[0,.12,0],e.apron,.012,1)}if(e.bag){n.block([.31,.38,.16],[0,.26,-.19],e.bag,.06).block([.22,.14,.05],[0,.17,-.275],e.bag,.02);for(let t of c3)n.block([.045,.34,.03],[t*.13,.3,.122],e.bag,.012,1)}n.build(t,r)}let i=l3(r,0,.53);{let n=new o3().block([.35,.36,.33],[0,.19,0],e.skin,.1,3);n.ball(.03,[0,.145,.175],e.skin,[.9,1,1]);for(let t of c3)n.ball(.038,[t*.178,.18,0],e.skin,[.5,1,.8]);n.block([.385,.14,.37],[0,.34,-.012],e.hair,.06,3).block([.35,.05,.06],[0,.325,.155],e.hair,.02,1),n.block([.375,e.hasLongHair?.48:.22,.12],[0,e.hasLongHair?.14:.26,-.135],e.hair,.05);for(let t of c3)n.block([.05,e.hasLongHair?.36:.13,.2],[t*.18,e.hasLongHair?.17:.28,-.05],e.hair,.02,1);if(e.beard){n.block([.33,.13,.12],[0,.045,.14],e.beard,.05).block([.16,.03,.04],[0,.118,.182],e.beard,.012,1);for(let t of c3)n.block([.04,.18,.13],[t*.165,.12,.06],e.beard,.015,1)}if(e.hasGlasses){for(let e of c3)n.add(new Tf(.06,.008,5,16),[e*.082,.205,.196],d.ink),n.block([.01,.012,.2],[e*.176,.215,.1],d.ink,.004,1);n.block([.05,.012,.01],[0,.21,.2],d.ink,.004,1)}e.hat&&u3(n,e.hat),n.build(t,i)}let a=c3.map(e=>l3(r,e*.245,.41999999999999993)),o=a.map(n=>{new o3().block([.125,.29,.14],[0,-.115,0],e.top,.055).build(t,n);let r=l3(n,0,-.24);return new o3().block([.108,.24,.115],[0,-.09,0],e.topDark,.045).ball(.055,[0,-.235,0],e.skin,[.85,1.1,1]).ball(.022,[0,-.215,.05],e.skin).build(t,r),r}),s=c3.map(e=>l3(n,e*.098,s3));return{root:n,torso:r,head:i,shoulders:a,elbows:o,hips:s,knees:s.map(n=>{new o3().block([.158,.4,.18],[0,-.165,0],e.trousers,.065).build(t,n);let r=l3(n,0,-.35);return new o3().block([.135,.37,.15],[0,-.165,0],e.trousers,.055).block([.14,.09,.27],[0,-.385,.045],e.bag?`#f1efe6`:`#3a3230`,.04).build(t,r),r})}}(e,this.paint),this.face=new b3(e),this.skeleton.head.add(this.face.object)),this.object.add(this.skeleton.root),this.object.rotation.y=t;let[i,a]=[e.height??1,e.girth??1];this.object.scale.set(i*a,i,i*a)}setTalk(e){this.talk&&!e&&!this.isSeated&&(this.heading=this.restHeading),this.talk=e,e&&(this.gesture=null)}setFar(e){this.figure?.setFar(e)}get isSeated(){return this.doing!==null&&this.doing.seat!==null}get headHeight(){return(i8-this.seatDrop)*this.object.scale.y}get seatedDrop(){return this.seatDrop*this.object.scale.y}setDoing(e){if(e?.pose!==this.doing?.pose){this.dropItem();let t=e?x4(e.pose):null;if(e&&t){let n=function(e,t){let n=new na;e!==`football`&&(n.position.y=C6,n.rotation.x=Math.PI/2);let r=new o3;return T6[e](r),r.build(t,n),n}(t,this.paint),r=t===`football`;(r?this.object:this.skeleton.elbows[1]).add(n),!r&&this.figure&&(n.position.y=-(this.figure.skeleton.parts.forearm+u8)),this.item={object:n,isBall:r,isCarried:S4.has(e.pose)}}}this.doing=e,e&&(this.gesture=null)}dropItem(){this.item&&=(this.item.object.removeFromParent(),h8(this.item.object),null)}notice(e){let t=Math.hypot(e.x-this.object.position.x,e.y-this.object.position.z);this.lookingAt=t<Tb.look?e:null;let n=t<Tb.greet,r=!this.talk&&!this.doing;n&&!this.isPlayerClose&&r&&Math.abs(this.angleTo(e))<Eb&&this.play(`wave`),(n||t>Tb.look)&&(this.isPlayerClose=n),!this.gesture&&r&&this.time>this.nextGestureAt&&this.play(mb[Math.floor(this.time)%mb.length]??`hips`)}play(e){this.gesture={kind:e,startedAt:this.time},this.nextGestureAt=this.time+e8}angleTo(e){let{x:t,z:n}=this.object.position;return y4(this.object.rotation.y,v4({x:t,y:n},e))}update(e,t){this.time+=e;let n=(t,n,r)=>t+(n-t)*Math.min(1,e*r);this.advanceSteps(e,t/this.object.scale.z,n);let r=this.doing!==null&&t<a8,i=this.talk!==null&&(this.item?.isBall??!1);this.busy=n(this.busy,r&&!i||(this.item?.isCarried??!1)?1:0,5),this.settle(r?this.doing?.seat??null:null,n),this.moveItem(t),this.talkAmount=n(this.talkAmount,+!!this.talk?.isSpeaking,5);let a=y4(this.object.rotation.y,this.heading)*Math.min(1,e*wb);this.object.rotation.y+=a;let o=e>0?-a/e*this.speed*this.stride*s8.turn:0;this.bank=n(this.bank,ar.clamp(o,-s8.most,s8.most),7);let s=this.gesture?(this.time-this.gesture.startedAt)/hb:0;s>=1&&(this.gesture=null),this.applyPose(this.gesture&&{kind:this.gesture.kind,progress:s},n),this.applyFace(e)}advanceSteps(e,t,n){let r=t>a8,i=r&&e>0?t/e:0;r&&(this.stride<.05&&([this.speed,this.phase]=[i,(e=>(db(e).duty/2+.51)*sb)(i)]),this.speed=n(this.speed,i,o8),this.phase+=t*(e=>sb/db(e).cycle)(this.speed));let a=this.stride;this.stride=n(this.stride,+!!r,7);let o=(this.stride-a)*this.speed+(r?(i-this.speed)*Math.min(1,e*o8):0);this.surge=n(this.surge,e>0?ar.clamp(o/e*s8.speed*.2,-s8.most,s8.most):0,9)}moveItem(e){if(!this.item)return;let{object:t,isBall:n,isCarried:r}=this.item;t.visible=n||r||this.busy>.4,n&&(t.position.set(m8.x,m8.radius+E4(this.time).height*this.busy,m8.z),t.rotation.x+=e/m8.radius+this.busy*.05)}settle(e,t){e!==null&&(this.isOnGround=e===0),this.seated=t(this.seated,e===null?0:1,6);let{hipHeight:n=n8}=this.figure?.skeleton.parts??{},r=this.figure?d8:t8;this.seatDrop=t(this.seatDrop,e===null?0:n-r-(e===0?r8-(this.figure?.06:0):e/this.object.scale.y),6)}applyPose(e,t){let{root:n,torso:r,head:i,shoulders:a,elbows:o,hips:s,knees:c}=this.skeleton,l=Cb({phase:this.phase,stride:this.stride,time:this.time,talk:this.talkAmount,gesture:e,speed:this.speed,leg:this.figure?.skeleton.parts.leg??gb,activity:this.doing&&{pose:this.doing.pose,amount:this.busy},seat:{amount:this.seated,isOnGround:this.isOnGround}}),u=this.lookingAt&&(this.busy<.5||this.talk)?this.angleTo(this.lookingAt):0,d=Math.abs(u)<Eb*1.5?Math.min(Eb,Math.max(-1.1,u)):0;this.headTurn=t(this.headTurn,d,5);let f=this.figure?.skeleton.parts;n.position.set(l.pelvis.shift,l.lift-this.seatDrop,0),n.rotation.z=this.bank;let p=l.lean+this.surge;r.rotation.set(p,l.twist,l.sway),r.scale.set(l.breath,1,l.breath),i.rotation.set(l.head.nod-p,this.headTurn+l.head.turn*(this.lookingAt?.3:1)-l.twist,l.head.tilt),l.arms.forEach((e,t)=>{a[t].rotation.set(-e.raise,0,(t===0?-1:1)*e.spread),o[t].rotation.x=-e.bend}),l.legs.forEach((e,t)=>{s[t].rotation.set(-e.hip,0,e.side),c[t].rotation.x=e.knee}),f&&this.poseParts(f,{...l,lean:p})}poseParts({pelvis:e,chest:t,neck:n,hands:r,fingers:i,tips:a,ankles:o},s){let{torso:c,head:l,shoulders:u}=this.skeleton,{tilt:d,turn:f}=s.pelvis;e.rotation.set(0,f,d),c.rotation.set(s.lean*.55,s.twist*.3-f*.6,s.sway-d*.6),c.scale.set(1,1,1),t.rotation.set(s.lean*.45,s.twist*.7-f*.4,-s.sway*.6-d*.55),t.scale.set(1,1,1+(s.breath-1)*1.6),n.scale.z=1/t.scale.z,n.rotation.set(l.rotation.x*.4,l.rotation.y*.4,l.rotation.z*.4),l.rotation.set(l.rotation.x*.6,l.rotation.y*.6,l.rotation.z*.6),s.arms.forEach((e,t)=>{u[t].rotation.z=(t===0?-1:1)*(e.spread+l8*Math.max(0,1-Math.abs(e.raise)));let[n,o]=t===1&&this.item!==null&&!this.item.isBall&&this.busy>.4?p8.gripping:p8.relaxed,s=t===0?1:-1;i[t].rotation.set(-n*.2,0,s*n),a[t].rotation.z=s*o,r[t].rotation.z=(t===0?1:-1)*.1}),s.legs.forEach((t,n)=>{this.skeleton.hips[n].quaternion.premultiply(f8.copy(e.quaternion).invert()),o[n].rotation.set(ar.clamp(t.hip-t.knee+t.foot,c8.up,c8.down),0,-t.side)})}applyFace(e){let t=this.gesture?.kind===`wave`,n=this.talk?.mood??(t||this.isPlayerClose?`happy`:`neutral`);this.expression=((e,t,n)=>({brows:[m3(e.brows[0],t.brows[0],n),m3(e.brows[1],t.brows[1],n)],browSlant:m3(e.browSlant,t.browSlant,n),smile:m3(e.smile,t.smile,n),mouthOpen:m3(e.mouthOpen,t.mouthOpen,n),eyesOpen:m3(e.eyesOpen,t.eyesOpen,n)}))(this.expression,d3[n],Math.min(1,e*7));let r=(e=>Math.max(0,.42+Math.sin(e*15)*.3+Math.sin(e*9.1)*.25+Math.sin(e*23)*.12)*.75)(this.time)*this.talkAmount;(this.figure??this.face)?.show({...this.expression,mouthOpen:Math.max(this.expression.mouthOpen*(1-this.talkAmount),r),eyesOpen:this.expression.eyesOpen*function(e){return Math.min(...p3.map(t=>{let n=(e%t+t)%t;return n<f3?Math.abs(1-2*n/f3):1}))}(this.time)},{x:this.lookingAt?0:Math.sin(this.time*.7)*.8,y:Math.sin(this.time*.53)*.3})}moveTo(e,t,n=0){this.object.position.set(e,n,t)}dispose(){this.figure?(this.object.traverse(e=>{e instanceof al&&!(e instanceof gl)&&e.geometry.dispose()}),this.figure.dispose()):h8(this.object),this.face?.dispose(),this.paint.dispose()}},_8=.8,v8=.05,y8=9,b8=class{object=new na;geometry;material=new mc({color:new q(1.5,.85,.12),side:2,transparent:!0,opacity:.8});constructor(){let e=new md([[0,.17],[.17,-.06],[.14,-.1],[0,.07],[-.14,-.1],[-.17,-.06]].map(([e,t])=>new H(e,t)));this.geometry=new Cf(e).rotateX(Math.PI/2).translate(0,v8,_8),this.object.add(new al(this.geometry,this.material)),this.object.visible=!1}update(e,t,n){let r=this.object.visible;if(this.object.visible=n!==null,!n)return;this.object.position.set(t.x,0,t.y);let i=y4(this.object.rotation.y,v4(t,n));this.object.rotation.y+=i*(r?Math.min(1,e*y8):1)}dispose(){this.geometry.dispose(),this.material.dispose()}},x8={KeyW:[0,1],ArrowUp:[0,1],KeyS:[0,-1],ArrowDown:[0,-1],KeyA:[-1,0],ArrowLeft:[-1,0],KeyD:[1,0],ArrowRight:[1,0]},S8={KeyQ:[-1,0],KeyR:[1,0],Equal:[0,1],NumpadAdd:[0,1],Minus:[0,-1],NumpadSubtract:[0,-1]},C8=[`ShiftLeft`,`ShiftRight`],w8=6,T8=class{canvas;handlers;listeners=new AbortController;held=new Set;pointers=new Map;start={x:0,y:0};isDragging=!1;wasPinching=!1;constructor(e,t){this.canvas=e,this.handlers=t;let{signal:n}=this.listeners;window.addEventListener(`keydown`,e=>this.handleKey(e),{signal:n}),window.addEventListener(`keyup`,({code:e})=>this.held.delete(e),{signal:n}),window.addEventListener(`blur`,()=>this.release(),{signal:n}),e.addEventListener(`pointerdown`,e=>this.handleDown(e),{signal:n}),e.addEventListener(`pointermove`,e=>this.handleMove(e),{signal:n}),e.addEventListener(`pointerup`,e=>this.handleUp(e),{signal:n}),e.addEventListener(`pointercancel`,({pointerId:e})=>this.pointers.delete(e),{signal:n}),e.addEventListener(`wheel`,e=>{e.preventDefault(),t.onZoom(Math.exp(e.deltaY*.001))},{signal:n,passive:!1})}get move(){let[e,t]=[0,0];for(let n of this.held)e+=x8[n]?.[0]??0,t+=x8[n]?.[1]??0;[e,t]=[Math.sign(e),Math.sign(t)];let n=Math.hypot(e,t)||1;return{right:e/n,forward:t/n}}get isRunning(){return C8.some(e=>this.held.has(e))}get camera(){let e=[...this.held].map(e=>S8[e]??[0,0]);return{turn:Math.sign(e.reduce((e,[t])=>e+t,0)),zoom:Math.sign(e.reduce((e,[,t])=>e+t,0))}}release(){this.held.clear(),this.pointers.clear()}dispose(){this.listeners.abort()}handleKey(e){if((e=>e instanceof HTMLElement&&(e.isContentEditable||[`INPUT`,`TEXTAREA`,`SELECT`].includes(e.tagName)))(e.target)||e.ctrlKey||e.altKey||e.metaKey)return;(e.code in x8||e.code in S8||C8.includes(e.code))&&!e.repeat&&this.held.add(e.code);let t=e.code===`Space`&&e.target===document.body;!e.repeat&&(e.code===`KeyE`||t)&&this.handlers.onInteract()}handleDown(e){e.button===0&&(this.pointers.size===0&&(this.start={x:e.clientX,y:e.clientY},this.isDragging=!1,this.wasPinching=!1),this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),this.canvas.setPointerCapture(e.pointerId))}spread(){let[e,t]=[...this.pointers.values()];return e&&t?Math.hypot(e.x-t.x,e.y-t.y):0}handleMove(e){let t=this.pointers.get(e.pointerId);if(!t)return;let n=this.spread(),[r,i]=[e.clientX-t.x,e.clientY-t.y];this.pointers.set(e.pointerId,{x:e.clientX,y:e.clientY}),n>0?(this.wasPinching=!0,this.handlers.onZoom(n/Math.max(1,this.spread()))):(this.isDragging||=Math.hypot(e.clientX-this.start.x,e.clientY-this.start.y)>w8,this.isDragging&&this.handlers.onLook(r,i))}handleUp(e){this.pointers.delete(e.pointerId)&&this.pointers.size===0&&!this.wasPinching&&!this.isDragging&&this.handlers.onTap(e.clientX,e.clientY)}},E8=class{people;activities;spots;posts;constructor(e,t){this.people=[...e.npcs.map(({id:t,look:n})=>({id:t,look:n,week:e.weeks[t]??[],isTalkable:!0})),...e.passersby.map(e=>({...e,isTalkable:!1}))],this.activities=new Map(e.activities.map(e=>[e.id,e])),this.spots=new Map([...t].flatMap(([e,{spots:t}])=>t.map(t=>[t.name,{mapId:e,spot:t}]))),this.posts=new Map([...t].flatMap(([e,{npcs:t}])=>t.map(({npcId:t,facing:n,area:r})=>[t,{mapId:e,station:{facing:n,area:r}}])))}whereabouts({id:e,week:t},n,r){if(r)return this.atPost(e,t);let i=b(t,c(n).day,o(n));if(!i)return this.atPost(e,t);let a=i.activityId===null?void 0:this.activities.get(i.activityId);if(!a)return null;if(i.spots.length===0)return this.atPost(e,t,a);let s=i.spots.flatMap(e=>this.spots.get(e)??[]),[l]=s,u=s.map(({spot:e})=>e);return!l||!(u.length>0)?null:{key:`${a.id}@${i.spots.join()}`,mapId:l.mapId,activity:a,stations:u,postArea:null}}atPost(e,t,n){let r=this.posts.get(e),i=t.flatMap(({stops:e})=>e).find(({activityId:e,spots:t})=>e!==null&&t.length===0)?.activityId,a=n??this.activities.get(i??``)??{id:``,nameEn:``,nameVi:``,pose:`stand`};return r?{key:`${a.id}@post`,mapId:r.mapId,activity:a,stations:[r.station],postArea:r.station.area}:null}},ex=[0,0,16,16],tx=new Set(`bus_stop_top.noticeboard.lecture_sign.menu_board.queue_sign.gap_sign.way_out_sign.platform_sign.silent_sign.aisle_sign.campus_map.campus_sign.road_sign.meal_deal.recycling_bin.ticket_machine.cash_machine.clock_face.chalkboard.quiz_poster.dartboard.cafe_menu.whiteboard_l.whiteboard_r.timetable.deadline_poster.letter_rack.stamp_poster.eye_chart.medicine_cabinet.lockers.scoreboard.canteen_menu.periodic_table.safety_poster.society_banner.wall_board_l.wall_board_r.tube_map.lost_property_l.lost_property_r.loo_door.lift_top.lift_base.train_window_top.train_window_base.train_door_top.train_door_base.doormat.socket`.split(`.`)),nx=y.filter(e=>tx.has(e)),rx=e=>tx.has(e),ix=8,ax={cell:256,gutter:2,columns:ix,rows:Math.ceil((nx.length+1)/ix)},ox=ax.cell+ax.gutter*2,sx={width:ix*ox,height:ax.rows*ox},cx=e=>({x:e%ix*ox+ax.gutter,y:Math.floor(e/ix)*ox+ax.gutter});function lx(e,[t,n,r,i]){let a=nx.indexOf(e),{x:o,y:s}=cx(a<0?nx.length:a),c=ax.cell/16;return{left:(o+t*c)/sx.width,right:(o+r*c)/sx.width,top:1-(s+n*c)/sx.height,bottom:1-(s+i*c)/sx.height}}var ux=`#1f2225`,dx=`#c4c8cc`,fx=`#ddd3b8`,px=(e,t,n,r=1)=>e.map(([e,i])=>[t+e*r,n+i*r]),mx=(e,t,n,r=1,i=20)=>Array.from({length:i},(a,o)=>[e+Math.cos(o/i*Math.PI*2)*n,t+Math.sin(o/i*Math.PI*2)*n*r]),hx=[[.1,0],[.1,-.12],[0,-.2],[.05,-.28],[.11,-.23],[.1,-.55],[.12,-.56],[.36,-.55],[.35,-.23],[.41,-.28],[.46,-.2],[.36,-.12],[.36,0],[.28,-.03],[.18,-.03]],gx=[[0,0],[.28,0],[.3,-.3],[.27,-.7],[.17,-.7],[.145,-.28],[.12,-.7],[.02,-.71],[-.01,-.3]],_x=(e,t)=>[[0,0],[e,0],[e+.01,-t],[e*.66,-t+.012],[e*.33,-t-.01],[-.008,-t+.004]],vx=(e,t)=>n=>{n.cylinder(e,0,.5,.045,1.8,d.woodDark,.035,`wood`).box(e-.18,1.68,.48,.36,.05,.04,d.woodDark),n.pipe([[0,1.66,.5],[.5,1.645,.5],[1,1.66,.5]],.005,d.white,`paint`);for(let[e,r,i]of t){n.slab(px(r,e,1.655),.492,.016,i,`fabric`);let t=Math.max(...r.map(([e])=>e));for(let r of[e+t*.28,e+t*.72])n.box(r,1.625,.482,.012,.055,.036,d.woodLight,`wood`)}},yx=(e,t)=>n=>{n.soft(0,.77,.24,1,.035,.7,d.woodLight,.008,`wood`).box(0,.1,.915,1,.68,.012,`#8e2620`,`fabric`);for(let e=0;e<7;e+=1)n.cylinder(.07+e*.143,.1,.925,.03,.67,`#8e2620`,.016,`fabric`);for(let[t,r]of[[.2,2.24],[.92,1.98]])n.cylinder(e,0,t,.02,r,`#8f969c`,.02,`steel`);for(let e=0;e<4;e+=1){let t=e%2?`#e4dcc8`:`#9c2b25`;n.slab([[.04,2.27],[.3,2.2],[.65,2.09],[1.14,1.94],[1.14,1.925],[.65,2.07],[.3,2.185],[.04,2.255]],e*.25,.25,t,`fabric`,!0),n.slab([[e*.25,1.935],[e*.25+.25,1.935],[e*.25+.25,1.84],[e*.25+.2,1.795],[e*.25+.125,1.775],[e*.25+.05,1.795],[e*.25,1.84]],1.13,.01,t,`fabric`)}t(n)},bx=(e,t,n,r)=>e.cylinder(t,.805,n,.042,.1,r,.042,`enamel`).cylinder(t,.905,n,.046,.022,`#d7c9a8`,.046,`fabric`).box(t-.025,.83,n+.042,.05,.04,.002,d.paper),xx=e=>{e.soft(.12,.805,.36,.36,.03,.36,d.wood,.01,`wood`);for(let t=0;t<6;t+=1)e.ball(.2+t%3*.1,.865,.45+Math.floor(t/3)*.16,.052,[`#9a6231`,`#b47c42`][t%2],.75,`paint`);for(let t=0;t<6;t+=1)bx(e,.62+t%3*.12,.48+Math.floor(t/3)*.16,[`#7c1a1a`,`#b0641c`,`#4c1f3a`][t%3])},Sx=e=>{for(let[t,n]of[[.08,`#a3261e`],[.45,`#c99a24`]]){for(let n of[.36,.76])e.box(t,.805,n,.34,.1,.014,d.wood);for(let n of[t,t+.326])e.box(n,.805,.36,.014,.1,.41,d.wood);for(let r=0;r<12;r+=1)e.ball(t+.06+r%4*.075,.87+e.chance(r)*.03,.44+Math.floor(r/4)*.12,.044,n,.95,`enamel`)}},Cx=e=>{for(let t of[.04,.96])e.pipe([[t,0,.1],[t,2.1,.5]],.03,`#3d5a4a`,`enamel`).pipe([[t,0,.9],[t,2.1,.5]],.03,`#3d5a4a`,`enamel`).pipe([[t,.7,.233],[t,.7,.767]],.02,`#3d5a4a`,`enamel`);e.pipe([[0,2.1,.5],[1,2.1,.5]],.034,`#3d5a4a`,`enamel`);for(let t of[.29,.71]){e.cylinder(t,2.03,.5,.018,.05,dx);for(let n=0;n<16;n+=1)e.box(t-(n%2?.011:.004),.5+n*.096,.5-(n%2?.004:.011),n%2?.022:.008,.105,n%2?.008:.022,dx,`steel`)}e.slab([[.27,.53],[.38,.475],[.62,.475],[.73,.53],[.73,.5],[.62,.445],[.38,.445],[.27,.5]],.41,.18,ux,`leather`)},wx=e=>{let t=[[.24,1.16],[.36,1.13],[.52,.94],[.7,.6],[.84,.36],[.96,.27],[1.06,.26]];e.slab([...t,...[...t].reverse().map(([e,t])=>[e-.008,t-.025])],.3,.4,`#b4babf`,`steel`);for(let n of[.3,.7])e.pipe(t.map(([e,t])=>[e,t+.07,n]),.028,`#b7342b`,`enamel`);for(let t of[.29,.71])e.pipe([[-.02,0,t],[.1,.7,t],[.16,1.16,t],[.17,1.52,t],[.28,1.56,t],[.34,1.2,t]],.022,`#d0a02b`,`enamel`).pipe([[.34,1.12,t],[.4,0,t]],.022,`#d0a02b`,`enamel`).pipe([[.92,.27,t],[.92,0,t]],.02,`#d0a02b`,`enamel`);for(let[t,n]of[[.03,.25],[.065,.48],[.1,.71],[.13,.94]])e.box(t-.03,n,.29,.09,.02,.42,`#8f969c`,`steel`);e.box(.12,1.13,.29,.16,.025,.42,`#8f969c`,`steel`)},Tx=e=>{for(let t=0;t<12;t+=1)e.box(.02,.06+t*.13,.08+t%2*.003,.96,.132,.84-t%2*.006,t%3?d.wood:d.woodDark);e.box(0,0,.06,1,.06,.88,`#4a4640`,`concrete`).slab([[.02,1.62],[.98,1.62],[.5,2.05]],.09,.82,d.woodDark,`wood`);for(let t of[-1,1])e.slab([[.5,2.1],[.5+t*.58,1.58],[.5+t*.58,1.545],[.5,2.06]],-.02,1.02,`#34383a`,`slate`);for(let t of[0,.95])e.box(t,.06,.9,.05,1.57,.035,`#5d4630`);for(let t=0;t<4;t+=1)e.box(.13+t*.1,.08,.925,.096,1.42,.015,`#5b6f5a`);for(let t of[.25,1.2])e.box(.13,t,.94,.396,.07,.014,`#4f624f`).box(.13,t+.02,.954,.2,.026,.006,ux);return e.pipe([[.47,.72,.945],[.47,.74,.975],[.47,.84,.975],[.47,.86,.945]],.008,ux,`enamel`).box(.62,.9,.925,.28,.36,.02,`#d8d2c0`).box(.645,.925,.946,.23,.31,.003,d.glass).box(.753,.925,.948,.014,.31,.006,`#d8d2c0`)},Ex=e=>{e.soft(.04,.5,.1,.92,.36,.05,`#3a2a1e`,.012,`wood`).soft(.04,.5,.85,.92,.36,.05,`#3a2a1e`,.012,`wood`).soft(.04,.5,.1,.05,.36,.8,`#3a2a1e`,.012,`wood`).soft(.91,.5,.1,.05,.36,.8,`#3a2a1e`,.012,`wood`).box(.08,.68,.14,.84,.02,.72,`#2c6b3a`,`enamel`).box(.495,.701,.14,.01,.001,.72,d.white).ball(.56,.718,.52,.017,d.white,1,`enamel`);for(let t of[.09,.84])for(let n of[.14,.79])e.box(t,0,n,.07,.52,.07,`#2c2018`,`wood`);for(let[t,n]of[.17,.3,.43,.57,.7,.83].entries()){let[r,i]=[t%2?`#1f3a66`:`#a8231d`,t%2==1];e.pipe([[n,.81,-.1],[n,.81,1.1]],.008,dx,`steel`).pipe([[n,.81,i?-.16:1.05],[n,.81,i?-.05:1.16]],.02,ux,`enamel`);for(let i of t===0||t===5?[.5]:[.26,.5,.74])e.soft(n-.014,.72,i-.018,.028,.12,.036,r,.01,`enamel`).ball(n,.855,i,.017,`#d8a67e`,1,`enamel`)}},e5=e=>{let t=`#8e1f1a`;e.slab(mx(.5,.32,.29),.4,.34,t,`enamel`).slab(mx(.5,.32,.305),.73,.03,dx,`steel`).slab(mx(.5,.32,.275),.755,.012,`#e6e0d0`,`paint`).slab(mx(.5,.32,.11),.766,.003,ux,`enamel`);let n=(n,r,i,a,o)=>e.cylinder(n,r,i,a,o,t,a,`enamel`).cylinder(n,r+o-.02,i,a+.008,.026,dx).cylinder(n,r,i,a+.006,.02,dx).cylinder(n,r+o+.006,i,a-.008,.003,`#e9e4d6`,a-.008,`paint`);n(.38,.66,.5,.115,.16),n(.63,.66,.5,.125,.18),n(.9,.16,.6,.16,.34),n(.14,.44,.62,.14,.12);for(let[t,n,r]of[[.08,.34,1.02],[.93,.3,1.18]])e.cylinder(t,0,n,.01,r,dx).pipe([[t-.13,.01,n+.06],[t,.22,n],[t+.13,.01,n+.06]],.009,dx,`steel`).lathe(t,r-.01,n,[[.19,0],[.05,.022],[.03,.045],[.001,.05]],`#b98f35`,`brass`,28);for(let t of[0,2.1,4.2])e.pipe([[.14,.44,.62],[.14+Math.cos(t)*.14,.01,.62+Math.sin(t)*.14]],.009,dx,`steel`).pipe([[.9+Math.cos(t)*.16,.34,.6+Math.sin(t)*.16],[.9+Math.cos(t)*.17,0,.6+Math.sin(t)*.17]],.008,dx,`steel`)},t5=e=>{let t=[[0,.3],[.1,.305],[.17,.35],[.195,.43],[.18,.51],[.135,.575],[.125,.62],[.145,.68],[.14,.74],[.1,.785],[.04,.8]],n=[...t.map(([e,t])=>[.5+e,t]),...[...t].reverse().slice(0,-1).map(([e,t])=>[.5-e,t])];e.slab(n,.46,.1,`#6b3518`,`wood`).slab(n,.56,.008,`#c08440`,`wood`).slab(mx(.5,.625,.045),.568,.002,`#140d08`,`paint`).slab(mx(.5,.625,.058),.567,.0015,`#4a2a14`,`wood`).soft(.43,.43,.566,.14,.022,.014,ux,.005,`wood`).soft(.472,.7,.55,.056,.72,.03,`#2a1a10`,.008,`wood`).slab([[.465,1.42],[.535,1.42],[.545,1.58],[.455,1.58]],.545,.022,`#3a2212`,`wood`);for(let t=0;t<12;t+=1)e.box(.473,.8+t*.052,.58,.054,.003,.002,dx,`steel`);for(let t=0;t<6;t+=1)e.box(.4785+t*.0085,.44,.584,.0014,.99,.0014,dx,`steel`).ball(t%2?.56:.44,1.45+Math.floor(t/2)*.045,.555,.012,dx,1,`steel`);for(let t of[.36,.64])e.pipe([[t,.01,.78],[t,.29,.6],[t,.3,.44],[.5,.7,.4]],.011,ux,`enamel`);e.pipe([[.5,.7,.4],[.5,.01,.26]],.011,ux,`enamel`)},n5=e=>{e.soft(0,.64,.1,1,.035,.8,d.woodLight,.01,`wood`);for(let t of[.1,.88])for(let n of[.18,.8])e.cylinder(t,0,n,.018,.64,d.woodDark,.028,`wood`);e.soft(.07,.675,.24,.44,.02,.44,`#3a2416`,.006,`wood`);for(let t=0;t<64;t+=1)e.box(.09+t%8*.05,.695,.26+Math.floor(t/8)*.05,.05,.001,.05,(t+Math.floor(t/8))%2?`#3b2416`:`#d9c39a`,`paint`);for(let t=0;t<12;t+=1)e.lathe(.115+Math.floor(e.chance(t)*8)*.05,.696,.285+t%8*.05,[[.001,0],[.016,0],[.007,.02],[.007,.032],[.012,.04],[.001,.052]],t%2?ux:`#e6dcc4`,`enamel`,8);for(let[t,n]of[`#1f3a66`,`#9c2b25`,`#2f6b45`].entries())e.soft(.6+t*.012,.675+t*.05,.26,.32,.048,.26,n,.006,`enamel`).box(.66+t*.012,.69+t*.05,.521,.16,.018,.001,d.paper)},r5=e=>{e.box(0,0,.04,1,.1,.9,ux,`paint`).box(0,.1,0,1,.78,.97,`#a7adb2`,`steel`).soft(0,.88,0,1,.04,1,`#c3c8cc`,.006,`steel`).box(.004,.14,.97,.992,.7,.008,`#6f4d2f`,`wood`);for(let t of[1.06,1.13,1.2])e.pipe([[0,.84,t],[1,.84,t]],.012,dx,`steel`);return e.pipe([[.5,.74,.97],[.5,.82,1.1],[.5,.828,1.2]],.012,dx,`steel`)},i5=e=>{r5(e);for(let[t,n]of[[`#c08a3a`,`#d8a94e`],[`#3f6d2c`,`#b5541f`],[`#8a2f16`,`#b04a22`]].entries()){let r=.04+t*.315;e.box(r,.92,.28,.29,.012,.46,dx,`steel`).box(r+.015,.93,.295,.26,.012,.43,n[0],`soil`);for(let i=0;i<24;i+=1)e.ball(r+.035+e.chance(i+t*31)*.22,.945,.32+e.chance(i*3+t*17)*.38,.02+e.chance(i*7)*.014,n[i%2],.7,`enamel`);e.pipe([[r+.2,.95,.6],[r+.24,1,.36],[r+.25,1.06,.22]],.007,dx,`steel`)}for(let t of[.02,.98])e.cylinder(t,.92,.24,.012,.48,dx).pipe([[t,1.4,.24],[t,1.4,.6],[t,1.25,.86]],.01,dx,`steel`);e.slab([[.22,1.405],[.6,1.405],[.87,1.25],[.86,1.242],[.6,1.395],[.22,1.395]],0,1,`#9db4b8`,`enamel`,!0).soft(.05,1.36,.34,.9,.03,.08,`#e7a552`,.01,`enamel`)},a5=e=>{r5(e);for(let t=0;t<9;t+=1)e.soft(.06+e.chance(t)*.012,.92+t*.018,.24+e.chance(t+9)*.014,.5,.014,.38,t%4==1?`#6b4a34`:`#58402e`,.006,`enamel`);for(let t of[.68,.8,.92]){e.cylinder(t,.92,.42,.048,.12,`#a7adb2`,.052,`steel`);for(let n=0;n<5;n+=1)e.pipe([[t,.95,.42],[t+Math.cos(n*1.3)*.035,1.12,.42+Math.sin(n*1.3)*.035]],.005,dx,`steel`)}},o5=e=>e.soft(.25,.02,.25,.5,.96,.46,`#d9dad5`,.05,`enamel`).soft(.3,.56,.69,.4,.3,.03,`#2b3034`,.02,`enamel`).box(.33,.55,.7,.34,.02,.1,dx,`steel`).box(.3,.08,.711,.4,.4,.004,`#c9cac4`).pipe([[.42,.78,.7],[.42,.78,.76],[.42,.72,.765]],.014,`#a8231d`,`enamel`).pipe([[.58,.78,.7],[.58,.78,.76],[.58,.72,.765]],.014,`#1f4a86`,`enamel`).lathe(.5,.97,.48,[[.001,0],[.06,0],[.07,.04],[.17,.09],[.18,.14],[.172,.17],[.18,.2],[.18,.28],[.172,.31],[.18,.34],[.17,.42],[.1,.45],[.001,.45]],`#7fb0c4`,`enamel`,24).cylinder(.79,.6,.48,.035,.34,d.paper,.035,`paint`),s5=e=>{e.box(0,0,.14,1,.1,.72,ux,`paint`).box(0,.1,.1,1,.77,.8,d.cream).soft(0,.87,.04,1,.045,.92,`#191b1d`,.006,`enamel`);for(let t of[.9,.088])for(let n of[.008,.504])e.soft(n,.115,t,.488,.52,.012,`#d9d1bd`,.004,`enamel`).soft(n,.65,t,.488,.2,.012,`#d9d1bd`,.004,`enamel`).box(n+.17,.745,t>.5?.912:.07,.15,.014,.018,dx,`steel`);return e},c5=.915,l5={campus_map:e=>e.cylinder(.11,0,.49,.035,1.85,`#565b60`,.035,`steel`).cylinder(.89,0,.49,.035,1.85,`#565b60`,.035,`steel`).soft(0,.7,.45,1,1.05,.085,`#1f2f4d`,.02,`enamel`).panel(`campus_map`,{x:.02,y:.73,z:.537,w:.96,h:.98,crop:[0,1,16,13],backZ:.448}),campus_sign:e=>e.box(0,0,.3,1,.95,.4,d.stoneDark).box(-.03,.95,.26,1.06,.1,.48,d.stoneLight).panel(`campus_sign`,{x:.03,y:.18,z:.71,w:.94,h:.68,crop:[1,5,15,13]}),washing_line_l:vx(.12,[[.24,hx,`#8a3a34`],[.72,_x(.24,.5),`#4c7d99`]]),washing_line_r:vx(.88,[[.02,_x(.4,.72),`#ddd6c6`],[.5,gx,`#2f405e`]]),road_sign:e=>e.cylinder(.5,0,.5,.035,2.25,`#6d7377`,.035,`steel`).soft(-.05,1.7,.47,1.1,.44,.04,`#dcd9cf`,.015,`enamel`).panel(`road_sign`,{x:-.035,y:1.715,z:.513,w:1.07,h:.41,crop:[1,1,15,7],backZ:.467}),stall_l:yx(.04,xx),stall_r:yx(.96,Sx),swing:Cx,slide:wx,garden_shed:Tx,table_football:Ex,stage_drums:e5,stage_guitar:t5,board_games:n5,canteen_counter:r5,hot_food:i5,tray_stack:a5,water_cooler:o5,lab_bench:s5,microscope:e=>s5(e).soft(.38,c5,.34,.24,.035,.32,`#dedfda`,.014,`enamel`).pipe([[.5,.9450000000000001,.38],[.5,1.075,.36],[.5,1.215,.38],[.5,1.275,.48]],.032,`#dedfda`,`enamel`).box(.42,1.045,.43,.16,.014,.16,ux,`enamel`).box(.46,1.06,.48,.08,.003,.03,d.glassLight).cylinder(.5,.9500000000000001,.52,.035,.03,ux,.028,`enamel`).cylinder(.5,1.175,.52,.036,.05,ux,.04,`enamel`).cylinder(.5,1.085,.52,.01,.1,dx,.016).cylinder(.475,1.115,.54,.01,.07,dx,.014).pipe([[.5,1.245,.5],[.5,1.375,.66]],.024,`#dedfda`,`enamel`).pipe([[.5,1.365,.648],[.5,1.405,.697]],.028,ux,`enamel`).pipe([[.44,1.0350000000000001,.37],[.56,1.0350000000000001,.37]],.026,ux,`enamel`).box(.74,c5,.4,.18,.012,.26,`#26385c`,`leather`).box(.75,.927,.41,.16,.002,.24,d.paper),test_tubes:e=>{s5(e);for(let t of[.02,.1])e.soft(.12,c5+t,.44,.52,.014,.1,d.woodLight,.004,`wood`);for(let t of[.12,.625])e.box(t,c5,.44,.015,.13,.1,d.woodLight);for(let[t,n]of[`#a8332b`,`#3f7fa0`,`#5c8f3a`,`#c99a24`,`#7a3f6d`].entries())e.cylinder(.19+t*.095,.9450000000000001,.49,.018,.09+e.chance(t)*.03,n,.018,`enamel`).cylinder(.19+t*.095,1.0350000000000001,.49,.019,.07,`#c3d6d8`,.021,`enamel`);e.lathe(.77,c5,.56,[[.001,0],[.075,0],[.078,.01],[.05,.07],[.001,.07]],`#3f7fa0`,`enamel`).lathe(.77,.9850000000000001,.56,[[.05,0],[.024,.06],[.022,.1],[.028,.108]],`#c3d6d8`,`enamel`).cylinder(.88,c5,.36,.045,.06,`#b9a04a`,.045,`enamel`).cylinder(.88,.9750000000000001,.36,.046,.05,`#c3d6d8`,.048,`enamel`)},skeleton:e=>{let t=(t,n)=>e.pipe(t,n,fx,`paint`);e.lathe(.5,0,.36,[[.001,0],[.24,0],[.24,.02],[.04,.05],[.014,.08],[.014,1.86],[.001,1.86]],ux,`enamel`).pipe([[.5,1.85,.36],[.5,1.9,.44],[.5,1.83,.5]],.01,ux,`enamel`),e.ball(.5,1.72,.48,.088,fx,1.12,`paint`).soft(.453,1.59,.5,.094,.075,.075,fx,.02,`paint`).box(.465,1.628,.576,.07,.006,.002,`#3a3226`).slab([[.492,1.66],[.508,1.66],[.5,1.69]],.563,.006,`#1d1813`,`paint`);for(let t of[.466,.534])e.ball(t,1.71,.548,.023,`#1d1813`,1,`paint`);for(let t=0;t<17;t+=1)e.cylinder(.5,.98+t*.036,.46,.017,.026,fx,.02,`paint`);for(let e=0;e<9;e+=1){let[n,r]=[1.44-e*.038,.1+Math.sin((e+1.5)*.32)*.05];for(let i of[-1,1])t([[.5,n+.02,.455],[.5+i*r,n,.47],[.5+i*r*.85,n-.025,.56],[.5+i*.015,n-.02-e*.003,.6]],.007)}e.soft(.486,1.2,.595,.028,.23,.012,fx,.005,`paint`);for(let n of[-1,1]){let r=e=>.5+n*e;t([[r(.01),1.46,.58],[r(.17),1.48,.49]],.009),t([[r(.01),.97,.45],[r(.1),1.04,.44],[r(.13),.96,.5],[r(.05),.87,.53],[r(.01),.95,.47]],.02),t([[r(.18),1.46,.48],[r(.2),1.17,.47]],.013),t([[r(.2),1.16,.47],[r(.2),.9,.5]],.008),t([[r(.215),1.16,.47],[r(.22),.9,.5]],.007);for(let e=0;e<4;e+=1)t([[r(.2),.89,.5],[r(.19+e*.012),.76,.51+e*.008]],.004);t([[r(.11),.94,.48],[r(.09),.52,.49]],.017),t([[r(.09),.5,.49],[r(.085),.1,.47]],.013),t([[r(.105),.49,.48],[r(.105),.11,.46]],.007),e.ball(r(.09),.51,.495,.028,fx,1,`paint`).ball(r(.18),1.465,.48,.024,fx,1,`paint`).ball(r(.11),.95,.48,.027,fx,1,`paint`).soft(r(.09)-.03,.06,.45,.06,.035,.17,fx,.014,`paint`)}},toolbox:e=>e.soft(.14,0,.36,.72,.26,.34,`#9c231d`,.015,`enamel`).slab([[.3,.26],[.34,.26],[.24,.52],[.2,.51]],.14,.72,`#9c231d`,`enamel`,!0).box(.17,.258,.39,.66,.004,.28,ux).box(.46,.16,.7,.08,.07,.012,dx,`steel`).pipe([[.4,.24,.7],[.41,.3,.74],[.59,.3,.74],[.6,.24,.7]],.01,ux,`enamel`).pipe([[.24,.24,.52],[.28,.52,.5]],.014,d.woodLight,`wood`).soft(.2,.5,.48,.17,.045,.045,`#565b60`,.01,`steel`).cylinder(.56,.24,.52,.006,.2,dx).cylinder(.56,.4,.52,.018,.1,`#d0a02b`,.02,`enamel`).pipe([[.72,.22,.5],[.7,.48,.5]],.01,`#8f969c`,`steel`).ball(.7,.49,.5,.026,`#8f969c`,1,`steel`)},u5=`#1f2225`,d5=`#c4c8cc`,f5=.92,p5=(e,t,n)=>r=>{r.box(0,0,.03,1,.08,.93,u5,`paint`).box(0,.07,0,1,.8,.99,e).box(0,.87,0,1,.05,1.03,t),r.box(0,.07,.99,1,.07,.014,n).box(0,.79,.99,1,.07,.014,n);for(let e of[0,.333,.667])r.box(e,.14,.99,.035,.65,.011,n);return r},m5=(e,t)=>n=>t(e(n)),h5=p5(`#2f6b45`,d.steelLight,`#285c3b`),g5=p5(`#2f6669`,d.cream,`#285659`),_5=p5(`#2a3a5a`,d.woodLight,`#22304b`),v5=p5(`#8f2a25`,d.woodLight,`#7b221e`),y5=e=>{e.box(0,0,.03,1,.1,.9,u5,`paint`).box(0,.1,0,1,.78,.96,d.cream).box(0,.88,0,1,.04,1.02,d.woodLight);for(let t of[.008,.504])e.soft(t,.115,.96,.488,.745,.022,`#ddd5c0`,.006,`enamel`).box(t+.05,.17,.982,.388,.63,.003,`#d2c9b2`);for(let t of[.44,.545])e.pipe([[t,.6,.98],[t,.61,1.005],[t,.73,1.005],[t,.74,.98]],.007,d5,`steel`);return e},b5=(e,t,n,r)=>e.cylinder(t,n,r,.05,.008,d.white,.08,`enamel`).lathe(t,n+.008,r,[[.001,0],[.03,0],[.05,.04],[.054,.085],[.048,.085],[.044,.07],[.001,.068]],d.white,`enamel`,14).pipe([[t+.05,n+.075,r],[t+.085,n+.065,r],[t+.08,n+.035,r],[t+.045,n+.03,r]],.007,d.white,`enamel`).cylinder(t,n+.07,r,.045,.004,`#3a2114`,.045,`enamel`),x5=(e,t,n,r,i,a)=>e.soft(t,n,r,i,a,.035,u5,.012,`enamel`).box(t+.02,n+.02,r+.035,i-.04,a-.04,.003,d.glass),S5=m5(h5,e=>x5(e.soft(.18,f5,.3,.5,.11,.46,u5,.02,`enamel`).box(.2,.9500000000000001,.761,.46,.05,.004,`#33383d`).cylinder(.43,1.02,.46,.03,.12,u5),.2,1.13,.44,.46,.3).soft(.78,f5,.56,.1,.05,.2,u5,.015,`enamel`).soft(.785,.9500000000000001,.56,.09,.1,.03,`#26385c`,.012,`enamel`).soft(.74,f5,.28,.18,.13,.18,`#34393e`,.02,`enamel`).box(.77,1.05,.36,.12,.06,.003,d.paper)),C5=m5(y5,e=>e.cylinder(.5,f5,.5,.13,.025,u5,.13,`enamel`).lathe(.5,.9450000000000001,.5,[[.001,0],[.125,0],[.13,.03],[.1,.2],[.085,.235],[.03,.25],[.001,.25]],`#c9ced2`,`steel`).ball(.5,1.205,.5,.02,u5,1,`enamel`).pipe([[.58,1.1500000000000001,.5],[.7,1.1600000000000001,.5],[.7,1.02,.5],[.63,.98,.5]],.015,u5,`enamel`).pipe([[.4,1.09,.5],[.32,1.1400000000000001,.5]],.022,`#c9ced2`,`steel`).soft(.08,f5,.24,.2,.2,.3,`#a8adb1`,.04,`steel`).box(.12,1.118,.28,.035,.005,.22,u5).box(.2,1.118,.28,.035,.005,.22,u5)),w5=m5(y5,e=>e.box(.14,f5,.22,.72,.008,.6,`#b9bec2`,`steel`).box(.19,.928,.29,.44,.003,.46,`#4d5256`,`steel`).box(.68,.928,.29,.14,.004,.46,`#a2a8ac`,`steel`).cylinder(.41,.931,.52,.03,.002,u5).cylinder(.41,.928,.2,.028,.03,d5,.022,`steel`).pipe([[.41,.9400000000000001,.2],[.41,1.19,.2],[.41,1.25,.28],[.41,1.22,.38],[.41,1.1600000000000001,.39]],.014,d5,`steel`).pipe([[.44,.9700000000000001,.2],[.5,1,.2]],.008,d5,`steel`).lathe(.78,f5,.2,[[.001,0],[.032,0],[.032,.12],[.012,.15],[.012,.18],[.001,.18]],`#6d9a3a`,`enamel`,12)),T5=m5(y5,e=>{e.soft(.06,f5,.1,.88,.012,.8,`#0e1012`,.006,`enamel`);for(let[t,n,r]of[[.3,.32,.12],[.7,.32,.09],[.3,.66,.09],[.7,.66,.12]])e.pipe(Array.from({length:13},(e,i)=>[t+Math.cos(i*Math.PI/6)*r,.932,n+Math.sin(i*Math.PI/6)*r]),.003,`#70767b`);return e.lathe(.3,.934,.32,[[.001,0],[.105,0],[.112,.012],[.112,.12],[.118,.124],[.106,.124],[.104,.02],[.001,.02]],`#a9afb4`,`steel`).pipe([[.4,1.04,.35],[.58,1.0550000000000002,.46]],.012,u5,`enamel`),e.soft(.03,.12,.985,.94,.73,.02,`#15181a`,.01,`enamel`).box(.13,.2,1.005,.74,.38,.003,`#2a2422`).pipe([[.12,.66,1],[.12,.665,1.045],[.88,.665,1.045],[.88,.66,1]],.011,d5,`steel`).box(.42,.75,1.005,.16,.05,.002,`#b7482a`)}),E5=m5(g5,e=>{e.lathe(.5,f5,.5,[[.001,0],[.13,0],[.12,.015],[.03,.04],[.025,.11],[.06,.13],[.33,.14],[.335,.16],[.001,.155]],d.white,`enamel`);for(let[t,n]of[[.3,.45],[.5,.7],[.7,.47],[.5,.33],[.5,.51]])e.lathe(t,1.078,n,[[.001,0],[.05,0],[.072,.055],[.001,.055]],`#8a5a33`,`paint`,12).ball(t,1.1400000000000001,n,.07,`#ead9c0`,.62,`enamel`).ball(t,1.1920000000000002,n,.02,`#a61d1b`,1,`enamel`)}),e7=m5(g5,e=>{e.soft(.08,.9500000000000001,.12,.84,.44,.34,`#b4babf`,.03,`steel`).soft(.08,1.2000000000000002,.4,.84,.19,.24,`#8e1f1a`,.03,`enamel`).soft(.08,f5,.12,.84,.05,.6,u5,.015,`enamel`).box(.12,.9700000000000001,.48,.76,.004,.22,d5,`steel`);for(let t of[.32,.68])e.cylinder(t,1.1400000000000001,.54,.045,.06,d5,.045,`steel`).pipe([[t,1.1400000000000001,.58],[t,1.12,.76]],.016,u5,`enamel`),b5(e,t,.9740000000000001,.56);for(let t of[.13,.87])e.pipe([[t,1.22,.64],[t,1.1600000000000001,.69],[t,1,.67]],.008,d5,`steel`).ball(t,1.3,.655,.025,u5,1,`enamel`);e.cylinder(.5,1.26,.62,.04,.03,d.paper);for(let t=0;t<10;t+=1)e.lathe(.17+t%5*.165,1.3900000000000001,.2+Math.floor(t/5)*.14,[[.001,.07],[.03,.07],[.054,0],[.048,0]],d.white,`enamel`,10)}),t7=m5(g5,e=>{for(let[t,n]of[[.22,5],[.5,3],[.78,4]])for(let r=0;r<n;r+=1)e.cylinder(t,f5+r*.035,.46,.058,.11,r%2?`#e9e2d2`:d.paper,.045,`paint`);e.cylinder(.36,f5,.74,.05,.12,`#a87848`,.06,`paint`).cylinder(.36,1.04,.74,.063,.02,u5,.056,`enamel`).cylinder(.64,f5,.74,.04,.1,d.glassLight,.045,`enamel`);for(let t=0;t<6;t+=1)e.pipe([[.64,.9500000000000001,.74],[.64+Math.cos(t)*.04,1.11,.74+Math.sin(t)*.04]],.004,d.woodLight,`wood`)}),n7=m5(g5,e=>{e.soft(.16,f5,.4,.3,.07,.22,d.woodLight,.01,`wood`);for(let t=0;t<5;t+=1)e.box(.19,.9700000000000001,.43+t*.03,.24,.1-t*.006,.006,t%2?`#e9dfc9`:d.paper);e.box(.24,1.02,.557,.14,.02,.001,`#a8231d`),x5(e.cylinder(.72,f5,.42,.09,.015,u5,.09,`enamel`).cylinder(.72,f5,.42,.015,.14,u5),.56,1.04,.42,.32,.23)}),r7=m5(_5,e=>{for(let[t,n]of[`#5a1f1a`,`#1f3350`,`#2e4a33`].entries())e.box(.14+t*.012,f5+t*.042,.34,.34,.038,.26,n,`leather`).box(.15+t*.012,.925+t*.042,.345,.335,.028,.26,d.paper);e.soft(.62,f5,.5,.2,.025,.14,u5,.008,`enamel`).box(.64,.9450000000000001,.52,.16,.003,.1,`#3a1d2e`).lathe(.72,.9480000000000001,.57,[[.001,0],[.04,0],[.04,.025],[.014,.04],[.012,.09],[.024,.12],[.018,.145],[.001,.15]],d.wood,`wood`,14).box(.58,f5,.22,.26,.004,.18,d.paper)}),i7=m5(v5,e=>x5(e.soft(.2,f5,.3,.6,.07,.46,`#3a3f44`,.02,`enamel`).cylinder(.5,.99,.5,.05,.02,d5,.05,`steel`).soft(.17,1.01,.28,.66,.018,.44,`#b9bec2`,.008,`steel`).box(.38,.9400000000000001,.761,.24,.035,.002,`#9fc07a`).soft(.3,1.028,.36,.32,.14,.24,`#9c7449`,.006,`paint`).box(.44,1.0290000000000001,.359,.045,.141,.243,`#c7ac80`,`enamel`).cylinder(.92,f5,.3,.012,.2,u5),.84,1.1,.3,.16,.12)),a7={counter:y5,kettle:C5,sink:w5,hob:T5,fridge_base:e=>{e.soft(.04,.04,.06,.92,1.84,.72,`#d5d8d8`,.03,`enamel`).box(.08,0,.1,.84,.05,.64,u5),e.soft(.04,.05,.785,.92,1.06,.06,`#dfe2e1`,.025,`enamel`).soft(.04,1.125,.785,.92,.75,.06,`#dfe2e1`,.025,`enamel`);for(let[t,n]of[[.65,1.02],[1.2,1.52]])e.pipe([[.13,t,.845],[.13,t+.02,.885],[.13,n-.02,.885],[.13,n,.845]],.013,d5,`steel`);return e.box(.42,1.36,.846,.2,.26,.002,d.paper).box(.45,1.54,.849,.12,.012,.001,u5).box(.45,1.5,.849,.14,.008,.001,`#70767b`).box(.45,1.46,.849,.1,.008,.001,`#70767b`).box(.68,1.48,.846,.13,.13,.002,`#d8b23c`).box(.67,1.24,.846,.17,.13,.002,d.paper).box(.68,1.25,.849,.15,.11,.001,`#4f7f8f`).ball(.52,1.61,.85,.014,`#a8231d`,1,`enamel`).ball(.745,1.6,.85,.014,`#26385c`,1,`enamel`).ball(.755,1.365,.85,.014,`#2f7a48`,1,`enamel`)},shop_counter:h5,till:S5,bag_rack:m5(h5,e=>{e.pipe([[.24,f5,.3],[.24,1.48,.3],[.76,1.48,.3],[.76,f5,.3]],.01,d5,`steel`);for(let t=0;t<4;t+=1)e.soft(.28,.9500000000000001,.32+t*.05,.44,.4,.035,t%2?`#e7e2d4`:d.paper,.015,`paint`);for(let t of[.38,.55])e.pipe([[t,1.35,.48],[t+.01,1.44,.47],[t+.06,1.44,.47],[t+.07,1.35,.48]],.007,`#c9b48c`,`paint`);e.box(.38,1.06,.506,.24,.16,.002,`#2f7a48`)}),cafe_counter:g5,cake_stand:E5,coffee_machine:e7,takeaway_cups:t7,loyalty_cards:n7,library_desk:_5,due_stamp:r7,post_counter:v5,post_scales:i7},o7=`#1f2225`,s7=`#c4c8cc`,c7=(e,t)=>n=>{for(let e of[.09,.91])for(let r of[.18,.82])n.cylinder(e,0,r,.021,.69,t,.034,`wood`);for(let e of[.155,.82])n.box(.09,.61,e,.82,.08,.022,t,`wood`);for(let e of[.075,.9])n.box(e,.61,.18,.022,.08,.64,t,`wood`);return n.soft(.01,.69,.1,.98,.04,.8,e,.012,`wood`)},l7=.73,u7=(e,t,n,r,i)=>e.lathe(t,n,r,[[.001,0],[.036,0],[.04,.01],[.041,.095],[.036,.095],[.034,.08],[.001,.08]],i,`enamel`,16).pipe([[t+.038,n+.078,r],[t+.072,n+.07,r],[t+.07,n+.03,r],[t+.038,n+.022,r]],.0065,i,`enamel`),d7=(e,t,n,r,i)=>{for(let a=0;a<i;a+=1)e.box(t+e.chance(a+2)*.02,n+a*.003,r+e.chance(a+5)*.02,.21,.0025,.29,d.paper);for(let a=0;a<5;a+=1)e.box(t+.035,n+i*.003,r+.05+a*.04,.15-a%3*.03,6e-4,.006,`#6b7075`);return e},f7=e=>{let t=.34+e.chance(1)*.3;u7(c7(d.woodLight,d.woodDark)(e),t,l7,.42+e.chance(3)*.2,[`#e8e2d2`,`#7d96a3`,`#b0653f`][Math.floor(e.chance(4)*3)]),e.chance(6)>.5&&e.soft(t>.5?.14:.62,l7,.36,.2,.02,.27,`#2e4a5c`,.006,`leather`)},p7=e=>{e.soft(0,.69,.08,1,.04,.84,d.woodLight,.01,`wood`).box(.06,.05,.14,.42,.64,.72,d.wood).box(.09,0,.17,.36,.05,.66,o7,`paint`).box(.48,.45,.16,.52,.24,.018,d.wood);for(let[t,n]of[[.07,.24],[.32,.17],[.5,.17]])e.soft(.075,t,.86,.39,n,.018,d.woodLight,.006,`wood`).pipe([[.21,t+n*.6,.875],[.215,t+n*.6,.9],[.325,t+n*.6,.9],[.33,t+n*.6,.875]],.006,`#9a7b3e`,`brass`);for(let[t,n]of[`#1f3350`,`#5a1f1a`,`#2e4a33`].entries())e.box(.1+t*.014,l7+t*.036,.26+t*.008,.27,.032,.2,n,`leather`).box(.108+t*.014,.734+t*.036,.265+t*.008,.266,.024,.198,d.paper);d7(e,.62,l7,.44,4),e.cylinder(.56,l7,.28,.036,.1,`#33565a`,.038,`enamel`);for(let[t,n]of[`#b8862e`,`#a8231d`,`#1f3a66`,o7].entries())e.pipe([[.56,.75,.28],[.56+Math.cos(t*1.7)*.032,.9,.28+Math.sin(t*1.7)*.032]],.004,n,`enamel`)},m7=e=>{e.soft(0,.69,.08,1,.04,.84,d.woodLight,.01,`wood`).box(0,.45,.16,.92,.24,.018,d.wood);for(let t of[.18,.82])e.cylinder(.92,0,t,.021,.69,d.woodDark,.034,`wood`);e.soft(.36,l7,.28,.26,.012,.18,o7,.006,`enamel`).cylinder(.49,l7,.33,.018,.16,o7,.018,`enamel`).soft(.17,.84,.345,.64,.38,.032,o7,.012,`enamel`).box(.185,.858,.378,.61,.345,.002,`#27455e`,`enamel`).box(.21,.89,.381,.32,.28,.001,d.paper).box(.56,1.02,.381,.2,.15,.001,`#3f7fa0`);for(let t=0;t<6;t+=1)e.box(.235,1.13-t*.036,.3825,.26-t%3*.05,.01,6e-4,`#7b8086`);e.soft(.24,l7,.58,.42,.014,.14,`#2b2e32`,.006,`enamel`);for(let t=0;t<4;t+=1)for(let n=0;n<11;n+=1)e.box(.252+n*.0365,.744,.59+t*.031,.031,.004,.025,`#44484d`,`enamel`);e.soft(.72,l7,.61,.055,.028,.09,`#2b2e32`,.014,`enamel`)},h7=e=>{c7(d.woodLight,d.woodDark)(e).lathe(.5,l7,.5,[[.001,0],[.12,0],[.14,.03],[.145,.14],[.12,.2],[.1,.215],[.001,.215]],`#a9c0bd`,`enamel`).lathe(.5,.945,.5,[[.115,0],[.118,.025],[.06,.045],[.02,.05],[.022,.075],[.001,.085]],`#8e1f1a`,`enamel`).box(.43,.79,.641,.14,.07,.006,d.paper),e.lathe(.2,l7,.66,[[.001,0],[.05,0],[.085,.012],[.09,.016],[.001,.008]],d.white,`enamel`);for(let t=0;t<4;t+=1)e.cylinder(.19+e.chance(t)*.03,.74+t*.011,.65+e.chance(t+4)*.02,.032,.01,t%2?`#9a6a35`:`#a9783f`,.032,`soil`);u7(e,.8,l7,.36,`#d8cfba`)},g7=e=>{c7(d.woodLight,d.wood)(e).soft(.18,l7,.26,.64,.2,.46,`#d3d4cf`,.025,`enamel`).soft(.17,.9299999999999999,.25,.66,.05,.44,`#3a3f44`,.02,`enamel`).box(.27,.79,.721,.46,.07,.003,o7).soft(.29,.775,.7,.42,.012,.16,`#3a3f44`,.005,`enamel`).box(.33,.788,.68,.3,.004,.16,d.paper).slab([[.3,.95],[.19,1.17],[.185,1.167],[.285,.95]],.3,.4,d.paper,`paint`,!0).box(.66,.88,.722,.1,.035,.002,d.glass);for(let[t,n]of[[.24,`#4bb06a`],[.27,`#70767b`]])e.ball(t,.895,.722,.008,n,1,`enamel`)},_7=e=>{for(let t of[.08,.92])e.pipe([[t,0,.2],[t,.69,.2],[t,.69,.8],[t,0,.8]],.016,`#565b60`,`steel`);e.soft(.01,.69,.1,.98,.03,.8,`#cfd0ca`,.01,`enamel`),d7(d7(e,.12,.72,.3,12),.42,.72,.34,7),e.soft(.72,.72,.3,.17,.012,.24,`#8e2620`,.005,`enamel`).pipe([[.74,.738,.6],[.88,.738,.66]],.005,`#1f3a66`,`enamel`)},v7=e=>{e.soft(.01,.7,.1,.98,.035,.8,d.woodLight,.01,`wood`).box(.02,.05,.84,.96,.65,.014,`#22304b`,`fabric`);for(let t of[.06,.94])e.pipe([[t,0,.16],[t,.7,.18]],.016,`#565b60`,`steel`);for(let t=0;t<8;t+=1)e.cylinder(.06+t*.126,.05,.854,.026,.65,`#22304b`,.014,`fabric`);for(let[t,n]of[d.paper,`#3f7fa0`,d.paper].entries())e.box(.12+t*.1,.735,.5,.085,.004,.055,n,`enamel`);d7(e,.12,.735,.2,5),e.soft(.56,.735,.34,.32,.016,.22,`#9aa1a7`,.006,`steel`).slab([[.34,.75],[.27,.96],[.262,.958],[.33,.75]],.56,.32,`#9aa1a7`,`steel`,!0)},y7=e=>e.soft(.16,0,.24,.68,.84,.5,`#2f5f7c`,.05,`enamel`).box(.2,0,.27,.6,.06,.48,o7).soft(.1,.84,.18,.8,.04,.64,`#d3d4cf`,.015,`enamel`).box(.16,.882,.46,.34,.004,.3,`#15181b`).box(.2,.887,.6,.26,.001,.012,`#a8231d`).cylinder(.5,.88,.28,.03,.12,o7,.03,`enamel`).soft(.22,.98,.26,.56,.38,.04,o7,.016,`enamel`).box(.245,1.005,.301,.51,.33,.002,`#27455e`).box(.27,1.2,.304,.3,.05,.001,d.paper).box(.27,1.05,.304,.2,.08,.001,`#2f7a48`).box(.5,1.05,.304,.2,.08,.001,`#3f7fa0`).soft(.6,.88,.5,.22,.09,.2,`#3a3f44`,.02,`enamel`).box(.64,.97,.56,.12,.05,.002,d.paper),b7=e=>{e.box(.04,0,.03,.92,.08,.68,`#4d3320`,`wood`).box(.02,.08,0,.96,1.92,.73,d.woodDark).soft(-.01,2,-.01,1.02,.06,.79,d.woodDark,.015,`wood`);for(let t of[.03,.504])e.soft(t,.1,.73,.466,1.88,.022,d.wood,.006,`wood`).box(t+.07,.2,.752,.326,.72,.004,d.woodDark).box(t+.07,1.06,.752,.326,.82,.004,d.woodDark);for(let t of[.46,.54])e.lathe(t,1,.775,[[.001,-.016],[.014,-.01],[.016,0],[.014,.01],[.001,.016]],`#9a7b3e`,`brass`,10).cylinder(t,.995,.76,.006,.01,`#9a7b3e`)},x7=e=>t=>{let n=e?.16:.84;t.soft(e?.04:-.02,.56,.18,.98,.1,.68,`#3f6f8a`,.035,`leather`).box(e?.07:0,.52,.22,.93,.04,.6,`#8f969c`,`steel`).box(e?.06:0,.661,.24,.94,.003,.56,d.paper);for(let e of[.26,.78])t.cylinder(n,.03,e,.018,.5,s7,.018,`steel`).ball(n,.03,e,.03,o7,1,`enamel`);t.pipe([[n,.18,.26],[n,.18,.78]],.013,s7,`steel`).pipe([[n,.2,.52],[+!!e,.2,.52]],.013,s7,`steel`),e&&t.soft(.07,.65,.27,.36,.11,.5,`#e4e2d8`,.05,`fabric`).cylinder(.02,.6,.52,.05,.02,d.paper)},S7=e=>e.soft(.24,0,.24,.52,.06,.52,`#c9ccc8`,.02,`enamel`).box(.29,.06,.32,.42,.006,.4,o7,`leather`).pipe([[.5,.04,.26],[.5,1.28,.24]],.02,s7,`steel`).soft(.34,1.26,.2,.32,.17,.05,`#d3d4cf`,.02,`enamel`).box(.39,1.3,.251,.22,.08,.002,`#9fb28a`).box(.44,1.32,.254,.12,.035,.001,o7).pipe([[.5,1.4,.22],[.5,1.95,.22]],.009,s7,`steel`).box(.47,1.72,.22,.06,.012,.2,s7,`steel`),C7=e=>e.slab([[.19,.05],[.81,.05],[.86,.86],[.14,.86]],.24,.54,`#2f6b45`,`enamel`).soft(.11,.85,.19,.78,.05,.64,`#28593a`,.02,`enamel`).soft(.15,.89,.24,.7,.035,.54,`#2f6b45`,.016,`enamel`).pipe([[.16,.86,.17],[.84,.86,.17]],.018,`#28593a`,`enamel`).tyre(.22,.09,.22,.09,o7).tyre(.78,.09,.22,.09,o7).panel(`recycling_bin`,{x:.3,y:.28,z:.785,w:.4,h:.4,crop:[4,6,12,13]}),w7=e=>t=>{let n=e?.04:.96,r=+!!e;t.pipe([[n,0,.84],[n,1.37,.84]],.035,`#e6e4dc`,`enamel`).pipe([[+n,1.37,.84],[r,1.37,.84]],.035,`#e6e4dc`,`enamel`).pipe([[n,1.37,.84],[n,1.34,.56],[n,.03,.2]],.016,`#9aa1a7`,`steel`).pipe([[n,.03,.2],[r,.03,.2]],.016,`#9aa1a7`,`steel`);let i=e=>.2+.36*e/1.34;for(let e=0;e<9;e+=1){let a=n+(r-n)*(e+.5)/9;t.pipe([[a,.03,.2],[a,.7,i(.7)-.03],[a,1.34,.56],[a,1.36,.84]],.0035,`#d4d2c8`,`paint`)}for(let e=.15;e<1.3;e+=.14)t.pipe([[n,e,.82],[n,e,i(e)]],.0035,`#d4d2c8`,`paint`).pipe([[n,e,i(e)],[r,e,i(e)-.02]],.0035,`#d4d2c8`,`paint`)},T7={table:f7,desk_l:p7,desk_r:m7,biscuit_jar:h7,printer:g7,handout_desk:_7,id_desk:v7,borrow_machine:y7,wardrobe_base:b7,exam_bed_l:x7(!0),exam_bed_r:x7(!1),body_scales:S7,recycling_bin:C7,goal_l:w7(!0),goal_r:w7(!1)},E7=e=>{for(let[t,n]of[[.235,.75],[.725,.75]])e.cylinder(t+.02,0,n,.016,.44,d.woodDark,.022,`wood`);for(let t of[.255,.745])e.pipe([[t,0,.19],[t,.44,.235],[t,.7,.22],[t,.95,.17]],.02,d.woodDark,`wood`);e.soft(.21,.44,.2,.58,.05,.6,d.woodLight,.02,`wood`);for(let t of[.6,.73,.86])e.box(.255,t,.19-(t-.6)*.12,.49,.07,.02,d.wood);e.box(.255,.2,.74,.49,.025,.02,d.woodDark)},e9=e=>t=>{let[n,r]=[`#3c5a58`,`#33504e`],i=e?0:.84;t.box(.02,.07,.14,.96,.13,.72,`#23201c`,`fabric`).soft(0,.13,.08,1,.17,.82,n,.05).soft(e?.15:.01,.27,.24,.84,.15,.68,r,.06).soft(e?.13:0,.38,.07,.87,.47,.22,n,.09).soft(i,.13,.07,.16,.48,.85,n,.07);for(let n of[.16,.8])t.cylinder(e?.07:.93,0,n,.018,.1,d.woodDark,.024,`wood`);t.soft(e?.2:.5,.42,.24,.34,.32,.12,e?`#b98f3a`:`#a7aaa0`,.06)},t9=(e,t,n,r,i)=>a=>{let o=(t-.1)/n;a.box(0,0,.49,1,t,.02,e,i).box(0,0,.19,1,.09,.62,e,i).box(0,t,.19,1,.03,.62,e,i);for(let n of[0,.975])a.box(n,0,.19,.025,t,.62,e,i);for(let t=0;t<n;t+=1){let n=.09+t*o;t>0&&a.box(.02,n-.02,.2,.96,.02,.6,e,i),r(a,n,.8,!1,o-.03),r(a,n,.2,!0,o-.03)}},n9=[`#5a1f1a`,`#1f3350`,`#2e4a33`,`#7a5a2a`,`#3a2b45`,`#8a8170`,`#20262b`,`#6d3b22`,`#b3a98f`,`#27474b`],r9=(e,t,n,r,i)=>{let a=.035;for(let o=0;a<.93&&o<26;o+=1){let[s,c,l]=[.026+e.chance(o+t*31+n)*.032,i*(.66+e.chance(o*3+t*17+n)*.28),e.chance(o*7+t)*.03];e.chance(o*13+t*7+n*3)>.1&&e.face(a,t,r?n+.02+l:n-.02-l,s,c,n9[Math.floor(e.chance(o*5+t*11+n)*n9.length)],r,`leather`),a+=s+.002}},i9=[`#96201a`,`#b58a22`,`#28595c`,`#2f5a35`,`#c9c4b4`,`#24365a`],a9=(e,t,n,r,i)=>{let a=i9[Math.floor(e.chance(t*9+n)*i9.length)];for(let o=0;o<9;o+=1){if(e.chance(o+t*5+n*2)<.08)continue;let s=.075+o*.106,c=r?n+.07:n-.07;e.cylinder(s,t,c,.044,Math.min(.13,i),o<5?a:i9[(i9.indexOf(a)+2)%i9.length],.044,`enamel`)}},o9=[`#a3352c`,`#1f3a66`,`#2e6b3d`,`#c79a26`,`#7a3f6d`,`#d2cdbf`],s9=(e,t,n,r,i)=>{for(let a=0;a<6;a+=1){let o=o9[Math.floor(e.chance(Math.floor(a/2)+t*5+n)*o9.length)];e.soft(.035+a*.157,t,r?n+.02:n-.12,.145,i*.86,.1,o,.035,`enamel`)}},c9=(e,t,n,r,i)=>{for(let a of[.06,.38,.7]){let o=r?n+.03:n-.2;e.soft(a,t,o,.25,i*.5,.17,`#a87643`,.05,`leather`).face(a+.05,t+.03,r?o-.004:o+.174,.13,.08,`#d9b21f`,r)}},l9=e=>t=>{for(let e of[.04,.2,.36])t.box(0,e,.9,1,.11,.025,d.woodLight).box(0,e,.13,1,.11,.025,d.woodLight);for(let e of[0,.96])t.box(e,0,.14,.04,.5,.78,d.wood);t.box(.04,.3,.155,.92,.1,.745,`#2b2118`,`soil`);for(let n=0;n<5;n+=1)for(let r=0;r<6;r+=1){let i=[.115+r*.155+n%2*.03,.235+n*.145];t.ball(i[0],.43+t.chance(n*7+r)*.04+(n<2?.04:0),i[1],.068+t.chance(r*3+n)*.012,e[Math.floor(t.chance(r+n*11)*e.length)],.92,`enamel`)}},u9=(e,t,n,r,i)=>e.cylinder(t,n,r,.031,.115,i,.04,`enamel`).cylinder(t,n+.115,r,.04,.014,`#e8dfc8`,.041,`paint`),d9={chair:E7,sofa_l:e9(!0),sofa_r:e9(!1),plant:e=>e.lathe(.5,0,.5,[[.001,0],[.13,0],[.18,.3],[.195,.3],[.195,.36],[.165,.36],[.155,.3],[.001,.29]],d.clay).cylinder(.5,.28,.5,.155,.02,d.trunkDark,.155,`soil`).plant(`potted`,1.15,.5,.5,.28),bookshelf:t9(d.woodDark,1.9,5,r9),shelf_tins:t9(`#9a9d9c`,1.55,4,a9),shelf_crisps:t9(`#9a9d9c`,1.55,4,s9),shelf_reduced:t9(`#9a9d9c`,1.55,4,c9),veg_crate_l:l9([`#9c1f16`,`#b33a1f`,`#8a1a14`,`#b5651f`]),veg_crate_r:l9([`#4c6b25`,`#6d8430`,`#8a7a2c`,`#3c5a22`]),bed_top:e=>e.box(.03,0,0,.94,.26,1,d.woodDark).soft(.03,0,-.01,.94,.95,.07,d.woodDark,.02,`wood`).soft(.05,.24,.06,.9,.24,.98,`#dcd8cc`,.06).soft(.15,.46,.12,.7,.15,.4,`#eae7de`,.07).soft(.03,.4,.62,.94,.14,.44,`#8a3a33`,.06).soft(.03,.5,.58,.94,.06,.16,`#e2ddd0`,.03),bed_base:e=>e.box(.03,0,0,.94,.26,.95,d.woodDark).soft(.05,.24,-.06,.9,.24,.98,`#dcd8cc`,.06).soft(.02,.28,-.08,.96,.265,1.04,`#8a3a33`,.07),bar_stool:e=>e.lathe(.5,0,.5,[[.001,0],[.2,0],[.19,.025],[.04,.05],[.028,.08],[.028,.6],[.06,.64]],`#3a3c3e`,`steel`).pipe([[.34,.24,.5],[.5,.24,.66],[.66,.24,.5],[.5,.24,.34],[.34,.24,.5]],.011,`#9a9da0`,`steel`).lathe(.5,.63,.5,[[.001,0],[.17,0],[.185,.03],[.18,.085],[.13,.11],[.001,.115]],`#6b1a17`,`leather`,24),beer_pump:e=>{e.box(0,0,0,1,.84,1,d.trunk).box(-.01,.84,-.02,1.02,.06,1.06,`#4a2d1c`,`wood`).box(0,.06,1,1,.05,.02,d.gold);for(let[t,n]of[[.2,`#1f4a30`],[.45,`#7a1a15`],[.7,`#1d2c48`]])e.lathe(t,.9,.45,[[.045,0],[.04,.02],[.022,.05],[.02,.16],[.03,.18],[.014,.2],[.02,.34],[.026,.42],[.001,.45]],d.gold).pipe([[t,1.02,.46],[t,1.06,.56],[t,.98,.58]],.01,d.gold).soft(t-.042,1.07,.475,.084,.11,.014,n,.007,`enamel`);u9(e,.88,.9,.72,`#8a4a12`)},lemonade:e=>{e.box(0,0,0,1,.84,1,d.trunk).box(-.01,.84,-.02,1.02,.06,1.06,`#4a2d1c`,`wood`).box(0,.06,1,1,.05,.02,d.gold),u9(u9(e,.35,.9,.6,`#d8d49a`),.65,.9,.55,`#c26a62`)},bar_counter:e=>e.box(0,0,0,1,.84,1,d.trunk).box(-.01,.84,-.02,1.02,.06,1.06,`#4a2d1c`,`wood`).box(0,.06,1,1,.05,.02,d.gold).box(.08,.2,1,.84,.52,.02,`#4a2d1c`,`wood`).box(.15,.27,1.02,.7,.38,.012,`#4f3324`,`wood`),pub_table:e=>u9(e.soft(.05,.7,.08,.9,.045,.84,`#5b3b25`,.015,`wood`).lathe(.5,0,.5,[[.001,0],[.26,0],[.25,.03],[.05,.08],[.035,.12],[.045,.4],[.035,.64],[.1,.7]],d.ink),.7,.745,.5,`#8a4a12`).box(.2,.745,.4,.13,.003,.18,`#e4dfd2`,`paint`).cylinder(.42,.745,.62,.05,.004,`#9a7a4a`,.05,`paint`),football:e=>{e.ball(.5,.11,.5,.11,`#e2dfd6`);for(let[t,n,r]of[[.5,.19,.55],[.43,.12,.57],[.57,.1,.57],[.5,.03,.55]])e.ball(t,n,r,.032,d.ink)}},f9=`#1b1c1e`,p9=`#c4c8cc`,m9=(e,t,n)=>{e.box(.17,t,.27,.66,.02,.46,n,`enamel`);for(let r of[.25,.73]){for(let i=0;i<9;i+=1)e.box(.165+i*.08,t+.01,r,.025,.2,.014,n,`enamel`);e.box(.15,t+.1,r,.7,.016,.014,n,`enamel`)}for(let r of[.15,.835])e.box(r,t+.01,.26,.015,.2,.48,n,`enamel`);e.pipe([[.14,t+.215,.24],[.86,t+.215,.24],[.86,t+.215,.76],[.14,t+.215,.76],[.14,t+.215,.24]],.016,n,`enamel`)},h9={basket_stack:e=>{for(let t=0;t<4;t+=1)m9(e,.02+t*.07,t%2?`#a8231d`:`#b22a22`);for(let t of[.4,.6])e.pipe([[.15,.44,t],[.2,.62,t],[.5,.67,t],[.8,.62,t],[.85,.44,t]],.01,p9,`steel`);e.soft(.38,.645,.385,.24,.04,.03,f9,.015,`enamel`).soft(.38,.645,.585,.24,.04,.03,f9,.015,`enamel`)},trolley:e=>{let t=(e,t)=>[[.16,e,.3-t],[.86+t,e,.26-t],[.86+t,e,.74+t],[.16,e,.7+t],[.16,e,.3-t]];for(let n=0;n<4;n+=1)e.pipe(t(.46+n*.133,n*.018),n===3?.013:.006,p9,`steel`);for(let t=0;t<9;t+=1){let n=.18+t*.085;e.pipe([[n,.86,.23],[n,.46,.29],[n,.46,.71],[n,.86,.77]],.004,p9,`steel`)}for(let t of[.25,.75])e.pipe([[.05,.98,t],[.16,.84,t],[.24,.3,t],[.3,.16,t],[.84,.16,t]],.014,p9,`steel`);e.pipe([[.05,.98,.22],[.05,.98,.78]],.02,`#a8231d`,`enamel`);for(let t of[.28,.82])for(let n of[.25,.75])e.tyre(t,.07,n,.07,f9).cylinder(t,.1,n,.012,.08,p9)},self_checkout:e=>{e.soft(.06,0,.24,.88,.8,.58,`#3a3f44`,.04,`enamel`).box(.1,0,.27,.8,.07,.52,f9).soft(.03,.79,.2,.94,.05,.66,`#dfe0dc`,.02,`enamel`).box(.1,.842,.42,.34,.006,.34,p9,`steel`).box(.17,.85,.5,.2,.002,.18,`#0d1214`,`steel`).soft(.1,.12,.81,.36,.52,.02,`#2f7a48`,.01,`enamel`).box(.56,.56,.81,.3,.05,.015,f9).box(.56,.3,.81,.3,.16,.012,`#565b60`,`steel`).cylinder(.28,.82,.3,.028,.34,`#3a3f44`,.028,`enamel`).soft(.06,1.1,.29,.46,.34,.05,`#23272a`,.02,`enamel`).box(.09,1.135,.342,.4,.27,.004,d.glass).box(.11,1.34,.347,.24,.035,.002,`#2f7a48`).box(.11,1.16,.347,.16,.06,.002,d.paper).cylinder(.66,.84,.34,.016,.16,`#3a3f44`).soft(.6,.98,.33,.12,.17,.045,`#1f2937`,.015,`enamel`).box(.62,1.07,.377,.08,.05,.002,d.glassLight).pipe([[.84,.82,.34],[.84,1.2,.34],[.84,1.22,.56]],.011,p9,`steel`).pipe([[.44,1.44,.315],[.44,1.66,.315]],.01,p9,`steel`).cylinder(.44,1.66,.315,.03,.08,`#4bb06a`,.03,`enamel`).soft(.72,.84,.42,.2,.2,.16,d.paper,.03,`paint`)},ticket_barrier:e=>{for(let t of[0,.74])e.soft(t,0,.04,.26,.98,.92,`#8f969c`,.07,`steel`).box(t+.02,0,.07,.22,.08,.86,f9).soft(t+.015,.965,.06,.23,.035,.88,`#25292d`,.016,`enamel`).soft(t+.05,.99,.66,.16,.03,.2,`#d9a51f`,.012,`enamel`).cylinder(t+.13,1.015,.76,.05,.008,`#1c2b4a`,.05,`enamel`).box(t+.07,.72,.955,.12,.12,.01,`#101416`).box(t+.09,.765,.965,.08,.03,.002,`#4bb06a`),e.box(t===0?.255:.735,.3,.44,.01,.6,.12,f9);for(let t of[.265,.505])e.soft(t,.34,.485,.23,.56,.018,`#b8423a`,.06,`enamel`).box(t+.03,.66,.505,.17,.05,.003,d.paper)},card_reader:e=>e.lathe(.5,0,.5,[[.001,0],[.2,0],[.2,.025],[.09,.05],[.075,.1],[.075,.95],[.001,.95]],`#8f969c`,`steel`).soft(.34,.92,.36,.32,.2,.26,`#d9a51f`,.05,`enamel`).soft(.38,1,.61,.24,.1,.014,`#15181b`,.006,`enamel`).cylinder(.5,1.118,.49,.085,.01,`#1c2b4a`,.085,`enamel`).box(.42,1.035,.626,.16,.035,.002,`#4bb06a`),lecture_bench:e=>{e.soft(0,.7,.03,1,.032,.42,d.woodLight,.01,`wood`).box(0,.732,.03,1,.02,.018,d.woodDark).soft(0,.3,.04,1,.4,.02,d.wood,.008,`wood`),e.pipe([[.03,.01,.34],[.03,.04,.2],[.03,.7,.18]],.02,`#3c4146`,`steel`).box(0,.2,.19,1,.03,.03,`#3c4146`);for(let t of[.06,.54])e.soft(t,.385,.56,.4,.04,.36,`#2c4a72`,.02,`fabric`).soft(t+.01,.48,.885,.38,.36,.045,`#2c4a72`,.04,`fabric`).soft(t+.005,.47,.925,.39,.38,.018,`#20262c`,.008,`enamel`).pipe([[t+.2,.01,.84],[t+.2,.2,.86],[t+.2,.39,.84],[t+.2,.56,.93]],.018,`#3c4146`,`steel`);e.box(0,0,.82,1,.02,.07,`#3c4146`,`steel`)},postcard_rack:e=>{e.lathe(.5,0,.5,[[.001,0],[.26,0],[.25,.03],[.05,.06],[.02,.1],[.02,1.66],[.035,1.68],[.001,1.7]],f9,`enamel`);let t=[`#3f6f93`,`#c8983b`,`#4f7f4b`,`#a7483d`,`#d8cfba`,`#6a567f`];for(let n=0;n<4;n+=1){let r=.48+n*.29;e.pipe([[.14,r-.01,.34],[.86,r-.01,.34],[.86,r-.01,.66],[.14,r-.01,.66],[.14,r-.01,.34]],.007,p9,`steel`).box(.14,r-.012,.49,.72,.008,.016,p9);for(let[i,a]of[.17,.4,.63].entries())for(let[o,s]of[.63,.355].entries()){let c=t[Math.floor(e.chance(n*7+i*3+o)*t.length)];e.box(a,r,s,.2,.2,.012,d.paper).face(a+.012,r+.012,o===0?s+.0135:s-.0015,.176,.176,c,o===1,`enamel`).face(a+.012,r+.012,o===0?s+.0145:s-.0025,.176,.06,`#5d7a4c`,o===1,`enamel`)}}},parcel_stack:e=>{let t=(t,n,r,i,a,o,s)=>e.soft(t,n,r,i,a,o,s,.008,`paint`).box(t+i/2-.035,n+a*.7,r-.001,.07,a*.3,o+.002,`#c7ac80`,`enamel`).box(t+i/2-.035,n+a,r,.07,.002,o,`#c7ac80`,`enamel`).box(t+i*.1,n+a*.16,r+o,i*.28,a*.32,.002,d.paper).box(t+i*.13,n+a*.36,r+o+.002,i*.2,a*.03,.001,f9).box(t+i*.13,n+a*.25,r+o+.002,i*.14,a*.03,.001,f9);t(.05,0,.14,.88,.5,.72,`#9c7449`),t(.1,.5,.2,.6,.36,.56,`#a98053`),t(.24,.86,.3,.38,.2,.36,`#8e6a44`),t(.73,.5,.4,.18,.24,.3,`#b8b2a2`)},treadmill:e=>{e.soft(.13,.05,.06,.74,.1,.92,`#2a2d31`,.035,`enamel`).box(.24,.15,.2,.52,.006,.77,`#15171a`).soft(.2,.08,.03,.6,.15,.2,`#35393e`,.06,`enamel`);for(let t of[.17,.83])e.pipe([[t,.1,.2],[t,.7,.15],[t,1.16,.1]],.03,`#9aa1a7`,`steel`).pipe([[t,1.02,.12],[t,1.03,.42],[t,.94,.5]],.022,f9,`enamel`);e.soft(.14,1.1,.05,.72,.3,.07,`#24282c`,.03,`enamel`).box(.3,1.18,.122,.4,.18,.003,d.glass).box(.33,1.3,.126,.16,.03,.002,`#e0813a`).box(.53,1.3,.126,.12,.03,.002,`#4bb06a`).pipe([[.17,1.02,.2],[.83,1.02,.2]],.018,f9,`enamel`).ball(.5,1.14,.125,.022,`#b32820`,1,`enamel`)},weights_rack:e=>{for(let t of[.05,.95])e.pipe([[t,0,.72],[t,.03,.3],[t,1.02,.3]],.026,`#33373b`,`enamel`);for(let[t,n,r]of[[.3,`#1f2937`,.085],[.78,`#8a211c`,.066]]){e.box(.03,t,.3,.94,.02,.06,`#33373b`).box(.03,t-.03,.56,.94,.02,.06,`#33373b`);for(let i of[.17,.39,.61,.83])for(let a of[.33,.55])e.cylinder(i,t+.02,a,r,r*1.5,n,r,`enamel`);for(let n of[.17,.39,.61,.83])e.pipe([[n,t+.02+r*.75,.33],[n,t+.02+r*.75,.55]],.017,p9,`steel`)}}},g9=`#1f2225`,_9=`#565b60`,v9=`#9a7b3e`,y9=e=>t=>t.lathe(.5,0,.5,[[.001,0],[.17,0],[.165,.02],[.04,.045],[.022,.07],[.022,1.12],[.001,1.12]],_9,`steel`).soft(.06,1.1,.475,.88,.62,.05,g9,.018,`enamel`).panel(e,{x:.08,y:1.12,z:.5265,w:.84,h:.58,crop:[1,1,15,11],backZ:.4735}),b9=e=>{for(let t=0;t<11;t+=1)e.box(.345,1.46-t*.036,.573,.07,.008,8e-4,g9).box(.43,1.46-t*.036,.573,.2-t%4*.03,.008,8e-4,`#70767b`)},x9=e=>{for(let t of[.08,.92])e.box(t-.035,0,.465,.07,1.72,.07,d.woodDark).slab([[t-.045,1.72],[t+.045,1.72],[t,1.77]],.455,.09,d.woodDark,`wood`);e.box(.05,.62,.46,.9,.96,.08,d.woodDark).slab([[.36,1.58],[.5,1.68],[.64,1.58]],-.02,1.04,`#3c2a1c`,`wood`,!0).panel(`noticeboard`,{x:.09,y:.66,z:.543,w:.82,h:.88,crop:[0,1,16,12]});for(let t of[.62,1.54])e.box(.05,t,.54,.9,.04,.016,d.wood);for(let t of[.05,.91])e.box(t,.62,.54,.04,.96,.016,d.wood)},S9=e=>e.slab([[.63,0],[.66,0],[.525,1.16],[.495,1.16]],.12,.76,d.wood,`wood`,!0).slab([[.34,0],[.37,0],[.505,1.16],[.475,1.16]],.12,.76,d.wood,`wood`,!0).panel(`menu_board`,{x:.15,y:.09,z:.665,w:.7,h:1.02,crop:[2,1,14,14],backZ:.335}),C9=e=>{for(let t of[.1,.9])e.lathe(t,0,.5,[[.001,0],[.13,0],[.125,.02],[.03,.045],[.02,.07],[.02,.9],[.034,.92],[.034,.95],[.02,.965],[.001,.97]],v9,`brass`);e.pipe([[.1,.86,.5],[.3,.74,.5],[.5,.7,.5],[.7,.74,.5],[.9,.86,.5]],.02,`#7c1f1b`,`fabric`).cylinder(.5,.95,.46,.012,.12,v9,.012,`brass`).soft(.2,1.05,.475,.6,.42,.03,`#d8d3c4`,.012,`enamel`).panel(`queue_sign`,{x:.215,y:1.065,z:.5065,w:.57,h:.39,crop:[3,3,13,10],backZ:.474}).pipe([[.1,.94,.5],[.24,1,.49],[.5,1.03,.48]],.006,v9,`brass`)},w9=(e,t,n,r)=>i=>i.box(.08,0,.16,.84,.08,.6,g9).soft(.04,.06,.12,.92,n,.66,t,.035,`enamel`).panel(e,{x:.08,y:.1,z:.784,w:.84,h:n-.08,crop:r}).box(.06,.09,.775,.02,n-.06,.018,`#8f969c`,`steel`).box(.92,.09,.775,.02,n-.06,.018,`#8f969c`,`steel`).box(.06,n+.02,.775,.88,.02,.018,`#8f969c`,`steel`),T9=e=>{e.soft(.1,.16,.108,.8,1.56,.02,`#2a5b5e`,.008,`enamel`).box(.8,.9,.1,.035,.12,.01,`#9aa1a7`,`steel`);for(let t=0;t<7;t+=1)e.box(.26,1.34+t*.04,.104,.48,.014,.006,g9)},E9=e=>e.lathe(.5,0,.5,[[.001,0],[.17,0],[.165,.02],[.04,.045],[.022,.07],[.022,1.38],[.001,1.38]],_9,`steel`).soft(.08,1.35,.475,.84,.72,.05,`#2f6b45`,.02,`enamel`).panel(`aisle_sign`,{x:.1,y:1.37,z:.5265,w:.8,h:.68,crop:[1,0,15,10],backZ:.4735}),eS=[`#e6e3da`,`#8e2620`,`#c98a1c`,`#2f6b45`,`#1f4a86`,`#d8d3c4`,`#5a2d18`],tS={lecture_sign:y9(`lecture_sign`),gap_sign:y9(`gap_sign`),way_out_sign:y9(`way_out_sign`),platform_sign:y9(`platform_sign`),silent_sign:y9(`silent_sign`),bus_stop_base:e=>{e.cylinder(.5,0,.5,.036,2.78,_9,.036,`steel`).cylinder(.5,0,.5,.06,.1,g9).soft(.15,2,.465,.7,.66,.07,`#8e2620`,.025,`enamel`).panel(`bus_stop_top`,{x:.17,y:2.03,z:.537,w:.66,h:.6,crop:[3,2,13,11],backZ:.463}).soft(.3,1,.535,.4,.62,.035,g9,.012,`enamel`).box(.325,1.03,.57,.35,.56,.002,d.paper).box(.345,1.51,.573,.31,.05,.001,`#8e2620`),b9(e)},noticeboard:x9,menu_board:S9,queue_sign:C9,aisle_sign:E9,meal_deal:w9(`meal_deal`,`#d9d5c8`,1.42,[1,1,15,14]),ticket_machine:w9(`ticket_machine`,`#22304b`,1.72,[1,0,15,15]),cash_machine:e=>{w9(`cash_machine`,`#2f6669`,1.76,[1,0,15,14])(e),T9(e)},chiller_base:e=>{e.box(0,0,0,1,2.1,.12,`#c6cacb`,`enamel`).box(0,0,.12,1,.16,.66,g9).box(0,1.92,.12,1,.18,.66,`#d9dcda`,`enamel`).box(.06,1.96,.78,.88,.09,.004,`#2f5f7c`,`enamel`);for(let t of[0,.975])e.box(t,.16,.12,.025,1.76,.64,`#c6cacb`,`enamel`);for(let t=0;t<5;t+=1){let n=.16+t*.35;t>0&&e.box(.025,n-.014,.12,.95,.014,.56,`#e3e5e2`,`enamel`).box(.025,n-.02,.68,.95,.035,.008,d.paper);for(let r=0;r<9;r+=1){let i=eS[Math.floor(e.chance(t*5+Math.floor(r/3))*eS.length)],a=.085+r*.104;e.chance(r+t*9)<.07||(t===0?e.soft(a-.042,n,.52,.084,.2,.1,`#e9e7de`,.02,`enamel`).cylinder(a,n+.2,.57,.018,.02,i,.018,`enamel`):e.lathe(a,n,.6,[[.001,0],[.038,0],[.04,.02],[.04,.14],[.016,.19],[.016,.22],[.001,.222]],i,`enamel`,10))}}for(let t of[0,.478,.502,.978])e.box(t,.14,.765,.022,1.79,.03,`#9aa1a7`,`steel`);for(let t of[.14,1.9])e.box(0,t,.765,1,.03,.03,`#9aa1a7`,`steel`);for(let t of[.45,.55])e.pipe([[t,.9,.79],[t,.92,.83],[t,1.28,.83],[t,1.3,.79]],.01,`#d6dadd`,`steel`)}},nS=`#17191b`,rS=e=>t=>{for(let[e,n]of[[.3,d.woodLight],[.41,d.wood],[.52,d.woodLight],[.63,d.wood]])t.box(0,.435,e,1,.035,.095,n);for(let[e,n]of[[.56,.262],[.68,.246],[.8,.23]])t.box(0,e,n,1,.095,.03,d.wood);t.pipe([[e,0,.74],[e,.22,.7],[e,.43,.72],[e,.44,.3],[e,.66,.235],[e,.92,.2]],.021,nS,`enamel`).pipe([[e,.44,.3],[e,.2,.26],[e,0,.18]],.021,nS,`enamel`).pipe([[e,.66,.24],[e,.665,.5],[e,.64,.72],[e,.43,.72]],.019,nS,`enamel`)},iS=e=>t=>{let n=(t,n)=>e?t:1-t-n,[r,i]=[`#8a1713`,`#12191c`],a=(e,r,i,a,o,s,c,l=.05)=>t.soft(n(e,a),r,i,a,o,s,c,l,`enamel`),o=e?1:-1,s=t=>e?t:1-t;a(-.32,.25,.06,1.34,.3,.88,r,.12),a(-.28,.42,.1,1.3,.2,.8,r,.09),a(.26,.55,.15,.78,.42,.7,i,.13),a(.42,.925,.19,.62,.06,.62,r,.03);for(let e of[.13,.84])t.pipe([[s(.2),.6,e],[s(.42),.93,e+(e<.5?.06:-.06)],[s(1),.95,e+(e<.5?.06:-.06)]],.022,r,`enamel`).pipe([[s(.86),.58,e],[s(.88),.93,e+(e<.5?.05:-.05)]],.02,r,`enamel`);for(let t of[.14,.68])a(-.335,.43,t,.07,.11,.18,e?`#d9dcd6`:`#8e120d`,.035);a(-.35,.24,.1,.08,.1,.8,nS,.03),a(-.345,.37,.33,.03,.08,.34,e?`#d8d6cc`:`#c9a227`,.008);for(let e of[.035,.915])t.box(n(.97,.03),.3,e,.006,.3,.05,`#3a0a08`);if(e)for(let e of[0,.92])t.soft(.3,.6,e,.07,.07,.1,r,.03,`enamel`);t.box(0,.16,.2,1,.1,.6,nS);for(let e of[.12,.88])t.tyre(.5-o*.34+0,.2,e,.2,`#18191a`)},aS={hedge:e=>e.box(.06,0,.06,.88,.95,.88,d.leafDark).plant(`hedge`,1.1),tree_base:e=>e.plant(`tree`,3.4),oak_base:e=>e.plant(`oak`,5),bush:e=>e.plant(`bush`,.8),rose_bush:e=>e.plant(`rose`,.95),daffodils:e=>e.plant(`daffodils`,.4),flowerbed:e=>e.box(0,0,.14,1,.24,.05,d.woodDark).box(0,0,.84,1,.24,.05,d.woodDark).box(0,0,.19,.05,.24,.65,d.woodDark).box(.95,0,.19,.05,.24,.65,d.woodDark).box(.05,0,.19,.9,.2,.65,d.trunkDark,`soil`).plant(`flowers`,.45,.5,.52,.18),bench_l:rS(.1),bench_r:rS(.9),car_l:iS(!0),car_r:iS(!1),lamp_base:e=>{e.lathe(.5,0,.5,[[.001,0],[.15,0],[.15,.08],[.1,.13],[.085,.5],[.1,.55],[.055,.62],[.042,1.6],[.055,1.64],[.038,1.7],[.034,2.5],[.06,2.55],[.03,2.62],[.001,2.62]],nS,`enamel`,12).pipe([[.3,2.34,.5],[.7,2.34,.5]],.014,nS,`enamel`);for(let[t,n]of[[.385,.385],[.6,.385],[.385,.6],[.6,.6]])e.box(t,2.64,n,.016,.34,.016,nS);e.box(.4,2.63,.4,.2,.02,.2,nS).soft(.445,2.68,.445,.11,.2,.11,`#ffcf8a`,.05,`lamp`).lathe(.5,2.97,.5,[[.19,0],[.18,.03],[.07,.15],[.03,.17],[.028,.22],[.001,.25]],nS,`enamel`,4)},phone_base:e=>{let t=`#9c1712`;e.box(.07,0,.07,.86,.12,.86,nS);for(let[n,r]of[[.09,.09],[.82,.09],[.09,.82],[.82,.82]])e.box(n,.12,r,.09,2.02,.09,t);e.box(.08,2.1,.08,.84,.28,.84,t).box(.05,2.36,.05,.9,.06,.9,t).lathe(.5,2.41,.5,[[.6,0],[.52,.09],[.3,.15],[.001,.17]],t,`enamel`,4),e.box(.17,.12,.13,.66,1.98,.7,`#232b2e`,`enamel`);for(let[n,r]of[[.3,.255]])for(let i=0;i<=7;i+=1){let a=n+i*r;e.box(.18,a,.87,.64,.022,.03,t).box(.18,a,.1,.64,.022,.03,t).box(.87,a,.18,.03,.022,.64,t).box(.1,a,.18,.03,.022,.64,t)}for(let n of[.32,.66])e.box(n,.12,.872,.02,1.98,.026,t).box(n,.12,.102,.02,1.98,.026,t).box(.872,.12,n,.026,1.98,.02,t).box(.102,.12,n,.026,1.98,.02,t);e.box(.2,2.16,.915,.6,.14,.012,`#e9e5da`)},postbox:e=>{let t=`#9c1712`;e.lathe(.5,0,.5,[[.001,0],[.265,0],[.265,.16],[.235,.18],[.235,1.2],[.25,1.22],[.285,1.27],[.285,1.33],[.25,1.38],[.14,1.43],[.001,1.445]],t,`enamel`,30).lathe(.5,0,.5,[[.001,0],[.27,0],[.27,.12],[.236,.13]],nS,`enamel`,30),e.box(.37,1.1,.7,.26,.035,.045,nS).box(.35,1.145,.69,.3,.02,.07,t).box(.41,.82,.715,.18,.16,.025,`#e9e5da`).box(.36,.3,.71,.28,.44,.02,t).ball(.61,.52,.735,.012,d.gold)},bollard:e=>e.lathe(.5,0,.5,[[.001,0],[.11,0],[.11,.08],[.075,.12],[.06,.72],[.08,.75],[.08,.79],[.05,.82],[.065,.88],[.04,.94],[.001,.955]],nS,`enamel`).cylinder(.5,.6,.5,.067,.07,`#d8d4c8`),litter_bin:e=>e.lathe(.5,0,.5,[[.001,0],[.22,0],[.235,.05],[.25,.82],[.265,.84],[.265,.88],[.19,.89],[.18,.6]],`#1f3a29`,`enamel`,24).cylinder(.5,.42,.5,.246,.02,d.gold).cylinder(.5,.1,.5,.24,.02,d.gold),traffic_light:e=>{e.cylinder(.5,0,.5,.055,2.1,`#5a5e61`,.045,`steel`).soft(.38,2.02,.4,.24,.78,.2,nS,.03,`enamel`);for(let[t,n,r]of[[2.66,`#4a0d0a`,!1],[2.41,`#4f3408`,!1],[2.16,`#0f9a48`,!0]])for(let[i,a]of[[.602,1],[.398,-1]]){let o=e=>Array.from({length:11},(n,r)=>[.5+Math.cos(-.35+r*.384)*e,t+Math.sin(-.35+r*.384)*e]);e.slab([...o(.094),...o(.085).reverse()],a>0?i-.002:i-.11,.112,nS,`enamel`),e.slab(Array.from({length:16},(e,n)=>[.5+Math.cos(n*Math.PI/8)*.076,t+Math.sin(n*Math.PI/8)*.076]),a>0?i-.002:i-.01,.012,n,r?`screen`:`enamel`)}},picnic_table:e=>{for(let t=0;t<5;t+=1)e.box(0,.7,.06+t*.178,1,.04,.165,t%2?d.wood:d.woodLight);for(let t of[-.56,-.41,1.28,1.43])e.box(0,.43,t,1,.04,.135,d.wood);for(let t of[.12,.8])e.box(t,.34,-.5,.07,.09,2,d.woodDark).box(t,.61,.08,.07,.09,.84,d.woodDark),e.pipe([[t+.035,0,-.34],[t+.035,.66,.24]],.045,d.woodDark,`wood`).pipe([[t+.035,0,1.34],[t+.035,.66,.76]],.045,d.woodDark,`wood`)},bike_rack:e=>{for(let t of[.1,.5,.9])e.pipe([[t,0,.28],[t,.66,.28],[t,.74,.36],[t,.74,.62],[t,.66,.7],[t,0,.7]],.02,`#8f9396`,`steel`);for(let[t,n]of[[.3,`#7e1b16`],[.7,`#23575a`]]){for(let n of[.14,.86])e.wheel(t,.31,n,.3,`#1a1b1c`);let[r,i,a]=[[t,.72,.36],[t,.74,.72],[t,.3,.46]];e.pipe([r,a],.014,n,`enamel`).pipe([[t,.68,.38],i],.015,n,`enamel`).pipe([a,[t,.66,.74]],.016,n,`enamel`).pipe([[t,.31,.14],a],.01,n,`enamel`).pipe([[t,.31,.14],[t,.66,.38]],.009,n,`enamel`).pipe([[t,.86,.69],[t,.74,.72],[t,.31,.86]],.014,`#a4a8aa`,`steel`).pipe([[t-.2,.9,.58],[t-.15,.89,.69],[t,.87,.7],[t+.15,.89,.69],[t+.2,.9,.58]],.012,nS,`enamel`).soft(t-.055,.79,.24,.11,.05,.24,`#241c18`,.025,`leather`).cylinder(t,.68,.355,.011,.12,`#a4a8aa`,.011,`steel`)}},statue_base:e=>{e.box(.06,0,.06,.88,.16,.88,d.stoneLight).box(.14,.16,.14,.72,.12,.72,d.stoneLight).box(.2,.28,.2,.6,1,.6,d.stoneLight).box(.13,1.28,.13,.74,.1,.74,d.stoneLight).box(.32,.68,.803,.36,.24,.012,d.gold)},gate_pillar:e=>e.box(.06,0,.06,.88,.3,.88,d.stoneLight).box(.1,.3,.1,.8,2.05,.8,d.brick).box(.03,2.35,.03,.94,.1,.94,d.stoneLight).box(.08,2.45,.08,.84,.08,.84,d.stoneLight).lathe(.5,2.53,.5,[[.14,0],[.09,.07],[.2,.17],[.23,.29],[.19,.42],[.06,.5],[.001,.51]],d.stoneLight,`stone`),cafe_table:e=>e.lathe(.5,0,.5,[[.001,.02],[.22,.015],[.2,.035],[.03,.06],[.025,.7],[.07,.72]],nS,`enamel`).lathe(.5,.72,.5,[[.001,0],[.34,0],[.35,.012],[.34,.026],[.001,.026]],`#d6d2c6`,`stone`,32).lathe(.38,.746,.46,[[.07,.008],[.03,0],[.032,.01],[.04,.07],[.035,.07],[.028,.015],[.001,.012]],d.white).lathe(.62,.746,.56,[[.07,.008],[.03,0],[.032,.01],[.04,.07],[.035,.07],[.028,.015],[.001,.012]],d.teal).box(.47,.746,.3,.09,.09,.05,d.ink),...d9,...l5,...a7,...h9,...T7,...tS},oS=.92,sS=e=>t=>{t.box(.05,0,.05,.9,oS,.9,d.stoneDark),e&&t.panel(e,{x:.05,z:.955,w:.9,h:oS})},cS=new Set([`chair`,`sofa_l`,`sofa_r`]),lS=new Set([`desk_l`,`desk_r`,`table`,`pub_table`,`cafe_table`,`lab_bench`,`microscope`,`test_tubes`]),uS=new Set([`wardrobe_top`,`fridge_top`,`chiller_top`]),dS=new Set([`doormat`]),fS=.1,pS=-.2,mS=-1,hS=.5,gS=`#33441d`,_S=.012,vS={width:.15,lift:.014},yS=.14,bS={grass:0,path:1,paving:2,cobble:3,road:4,soil:5,lawn:6,pitch:7},xS={grass:[bS.grass,0],grass_tuft:[bS.grass,0],grass_daisy:[bS.grass,0],path:[bS.path,0],paving:[bS.paving,0],kerb_bottom:[bS.paving,0],kerb_top:[bS.paving,0],cobble:[bS.cobble,0],road:[bS.road,0],road_dash:[bS.road,1],road_yellow_top:[bS.road,2],road_yellow_bottom:[bS.road,3],zebra:[bS.road,4],parking:[bS.road,5],soil:[bS.soil,0],lawn:[bS.lawn,0],pitch:[bS.pitch,0],pitch_line:[bS.pitch,6]},SS={floor_wood:[`boards`,`#ffffff`],floor_lino:[`lino`,`#ffffff`],carpet:[`carpet`,`#56627a`],pub_carpet:[`jacquard`,`#43191b`],station_floor:[`terrazzo`,`#ffffff`],platform_edge:[`paving`,`#ffffff`],paving:[`paving`,`#ffffff`],grass:[`grass`,`#4c6a2a`]},CS=e=>e?.startsWith(`water_`)??!1,wS=e=>(e?xS[e]:void 0)??[CS(e)?bS.soil:bS.grass,0],TS=e=>wS(e)[0]===bS.road;function ES(e,t,n){if(e.kind!==`overworld`)return 0;let r=(r,i)=>TS(e.tileAt(`ground`,Math.floor(t+r),Math.floor(n+i)))?fS:0;return-(r(0,-.14)+r(0,yS)+r(-.14,0)+r(yS,0))/4}var eC=(e,t,n,r,i)=>[[e,i,r],[t,i,r],[t,i,n],[e,i,n]];function tC(e,t,n,r,i){let a=(e,i,a)=>[t[0]+n[0]*e+r[0]*i,a,t[1]+n[1]*e+r[1]*i],o=n[0]*r[1]-n[1]*r[0]>0,s=(e,t,n,r)=>o?[a(0,n,r),a(1,n,r),a(1,e,t),a(0,e,t)]:[a(1,n,r),a(0,n,r),a(0,e,t),a(1,e,t)];if(!i){e.plainQuad(s(0,0,.2,-.06),gS,`grass`),e.plainQuad(s(.2,-.06,hS,mS),`#ffffff`,`soil`);return}let[c,,l]=a(0,0,0),[u,,f]=a(1,.24,0);e.box(Math.min(c,u),mS,Math.min(l,f),Math.abs(u-c),1.16,Math.abs(f-l),d.stoneLight)}function nC(e,t,n,r){e.plainQuad(eC(n,n+1,r,r+1,mS),`#6f6a52`,`concrete`);let i=[[0,-1,[n,r],[1,0],[0,1]],[0,1,[n,r+1],[1,0],[0,-1]],[-1,0,[n,r],[0,1],[1,0]],[1,0,[n+1,r],[0,1],[-1,0]]];for(let[a,o,s,c,l]of i){let i=n+a>=0&&n+a<t.width,u=t.tileAt(`ground`,n+a,r+o);i&&!CS(u)&&tC(e,s,c,l,[bS.cobble,bS.paving].includes(wS(u)[0]))}}function rC(e,t,n,r){let i=r===`kerb_bottom`?n+1-vS.width:n;e.box(t,-.1,i,1,fS+vS.lift,vS.width,d.kerb)}function iC(e,t,n,r){let i=(e,i)=>t.tileAt(`ground`,n+e,r+i),a=e=>e!==null&&!TS(e)&&!e.startsWith(`kerb_`),o=t=>e.plainQuad(t,d.kerb);a(i(0,-1))&&o([[n,-.1,r],[n+1,-.1,r],[n+1,0,r],[n,0,r]]),a(i(0,1))&&o([[n+1,-.1,r+1],[n,-.1,r+1],[n,0,r+1],[n+1,0,r+1]]),a(i(-1,0))&&o([[n,-.1,r+1],[n,-.1,r],[n,0,r],[n,0,r+1]]),a(i(1,0))&&o([[n+1,-.1,r],[n+1,-.1,r+1],[n+1,0,r+1],[n+1,0,r]])}var aC={chair:.49,bench_l:.47,bench_r:.47,sofa_l:.42,sofa_r:.42,bar_stool:.74,lecture_bench:.42},oC=.47,sC=new Set([`read`,`sit`]),cC=/^(grass|lawn)/;function lC(e,{x:t,y:n},r){let i=e.tileAt(`decoration`,t,n),a=i&&i!==`unknown`?aC[i]:void 0;return a===void 0?[-1,1].some(r=>e.tileAt(`decoration`,t,n+r)===`picnic_table`)?oC:sC.has(r)&&i===null&&cC.test(e.tileAt(`ground`,t,n)??``)?0:null:a}var uC=class{position;steps=[];map;constructor(e,t){this.map=e,this.position=e4(t)}get isMoving(){return this.steps.length>0}goTo(e){let t=E2(this.position),n=this.map.isBlocked(e.x,e.y),r=n?_({...e,width:1,height:1}).filter(({x:e,y:t})=>!this.map.isBlocked(e,t)&&!this.map.isDoor(e,t)):[e],i=t.x===e.x&&t.y===e.y,a=i?[]:h4(this.map,t,r)??function(e,t,n){let{width:r,height:i}=e,a=new Set(n.map(({x:e,y:t})=>t*r+e)),o=new Float64Array(r*i).fill(1/0),s=new Int32Array(r*i).fill(u4),c=t.y*r+t.x;o[c]=0;let l=[c];for(;l.length>0;){let t=new Set;for(let n of l){let i={x:n%r,y:Math.floor(n/r)};for(let c of c4){let l={x:i.x+c.x,y:i.y+c.y};if(f4(e,l))continue;let u=l.y*r+l.x;if(e.isDoor(l.x,l.y)&&!a.has(u))continue;let d=o[n]+(e.isBlocked(l.x,l.y)?d4:1);d>=o[u]||(o[u]=d,s[u]=n,t.add(u))}}l=[...t]}let u=n.toSorted((e,t)=>o[e.y*r+e.x]-o[t.y*r+t.x])[0];return u?p4(s,r,u):[]}(this.map,t,r);this.steps=[...a,...n||i?[e]:[]].map(e4)}stop(){this.steps=[]}advance(e,t){let n=t*e,r=null,i=0;for(;n>1e-6&&this.steps[0];){let[e]=this.steps,t=Math.hypot(e.x-this.position.x,e.y-this.position.y);t<=n?(t>.001&&(r=v4(this.position,e)),this.position=e,this.steps=this.steps.slice(1)):(r=v4(this.position,e),this.position={x:this.position.x+(e.x-this.position.x)/t*n,y:this.position.y+(e.y-this.position.y)/t*n});let a=Math.min(t,n);i+=a,n-=a}return{distance:i,heading:r}}},dC={down:0,right:Math.PI/2,up:Math.PI,left:-Math.PI/2},fC={stroll:1.7,commute:2.3,jog:3.5},pC={jog:0,walk:2.5,carry:4},mC=14,hC={distance:.8,seconds:2.5},gC=class{person;character;map;walker;seed;isTaken;placement;stationIndex=0;restLeft=0;yielded=0;isCommuting=!1;isLeaving=!1;constructor(e,t,n,r,i=()=>!1,a=null){this.person=e,this.placement=t,this.map=n,this.seed=r,this.isTaken=i,this.stationIndex=this.freeStation(r),this.character=new g8(e.look,dC[this.station.facing],r+1,a),this.walker=new uC(n,this.station.area),this.arrive(),this.syncCharacter()}get position(){return this.walker.position}get isGone(){return this.isLeaving&&!this.walker.isMoving}get isMoving(){return this.walker.isMoving}get station(){return this.placement.stations[this.stationIndex%this.placement.stations.length]??this.placement.stations[0]}freeStation(e){let{stations:t}=this.placement,n=t.map((n,r)=>(e+r)%t.length);return n.find(e=>!this.isTaken(t[e].area))??n[0]}get claimedTile(){return this.isLeaving?null:{x:this.station.area.x,y:this.station.area.y}}enterFrom(e){this.walker.position={x:e.x+.5,y:e.y+.5},this.commute(this.station)}reassign(e){this.placement=e,this.stationIndex=this.freeStation(this.seed),this.isLeaving=!1,this.commute(this.station)}leaveBy(e){this.isLeaving=!0,this.startWalking(e,!0)}commute({area:e}){this.startWalking(e,!0)}startWalking(e,t){this.isCommuting=t,this.walker.goTo(e),this.character.setDoing({pose:this.placement.activity.pose,seat:null}),this.walker.isMoving||this.arrive()}arrive(){let{area:e,facing:t}=this.station,{pose:n}=this.placement.activity;this.character.setDoing({pose:n,seat:lC(this.map,e,n)}),this.character.restHeading=dC[t],this.character.heading=dC[t],this.restLeft=(pC[n]??mC)*(.7+this.seed*37%10/15)}update(e,t,n,r){let i=0;n||(i=this.walker.isMoving?this.walk(e,t):this.rest(e)),this.syncCharacter(),r&&this.character.update(e,i)}walk(e,t){if(this.isPlayerInTheWay(t)&&this.yielded<hC.seconds)return this.yielded+=e,0;let n=this.placement.activity.pose===`jog`&&!this.isLeaving,{distance:r,heading:i}=this.walker.advance(e,n?fC.jog:this.isCommuting?fC.commute:fC.stroll);return i!==null&&(this.character.heading=i),this.isPlayerInTheWay(t)||(this.yielded=0),!this.walker.isMoving&&!this.isLeaving&&this.arrive(),r}isPlayerInTheWay(e){return Math.hypot(e.x-this.position.x,e.y-this.position.y)<hC.distance&&Math.abs(y4(this.character.heading,v4(this.position,e)))<1}rest(e){return this.restLeft-=e,this.restLeft>0||this.placement.stations.length<2||this.isLeaving||(this.stationIndex=this.freeStation(this.stationIndex+1),this.startWalking(this.station.area,!1)),0}syncCharacter(){this.character.moveTo(this.position.x,this.position.y,ES(this.map,this.position.x,this.position.y))}get area(){return this.placement.postArea&&!this.walker.isMoving&&!this.isLeaving?this.placement.postArea:{...E2(this.position),width:1,height:1}}get interactable(){return{target:{kind:`npc`,id:this.person.id},area:this.area}}get activityId(){return this.placement.activity.id}get standingTile(){return this.walker.isMoving?null:E2(this.position)}faceTowards(e){this.character.isSeated||(this.character.heading=v4(this.position,e))}},_C=46,vC=2.2,yC=.3,bC=class{object=new na;map;directory;people;world;residents=new Map;placements=new Map;heldIds;checkedMinute=-1;solidTiles=new Set;constructor(e,t,n,r,i,a=null){this.map=e,this.people=a,this.directory=t,this.world=n,this.heldIds=i,this.settle(r)}settle(e){[...this.residents.keys()].forEach(e=>this.remove(e)),this.directory.people.forEach((t,n)=>{let r=this.directory.whereabouts(t,e,this.heldIds.has(t.id));this.placements.set(t.id,r),r?.mapId===this.map.id&&this.add(this.createResident(t,r,n))}),this.checkedMinute=Math.floor(e)}setHeld(e){this.heldIds=e,this.checkedMinute=-1}get everyone(){return[...this.residents.values()]}createResident(e,t,n){return new gC(e,t,this.map,n,t=>[...this.residents.values()].some(({person:{id:n},claimedTile:r})=>n!==e.id&&r?.x===t.x&&r.y===t.y),this.people)}add(e){this.residents.set(e.person.id,e),this.object.add(e.character.object)}remove(e){let t=this.residents.get(e);t&&(this.object.remove(t.character.object),t.character.dispose(),this.residents.delete(e))}get(e){return this.residents.get(e)}get talkable(){return[...this.residents.values()].filter(({person:e})=>e.isTalkable)}get interactables(){return this.talkable.map(({interactable:e})=>e)}isOccupied(e,t){return this.solidTiles.has(t*this.map.width+e)}update(e){let t=Math.floor(e.minutes);t!==this.checkedMinute&&(this.checkedMinute=t,this.followSchedule(e.minutes,e.talkingTo));for(let[t,n]of this.residents){let{x:r,y:i}=n.position,a=Math.hypot(r-e.player.x,i-e.player.y)<_C,o=t===e.talkingTo;a&&n.character.notice(e.player),n.update(e.seconds,e.player,o||t===e.awaiting,a),n.character.object.visible=a&&(o||Math.hypot(r-e.camera.x,i-e.camera.z)>vC),n.isGone&&this.remove(t)}this.solidTiles=this.findSolidTiles(e.player)}findSolidTiles(e){let t=({x:t,y:n})=>e.x+yC>t&&e.x-yC<t+1&&e.y+yC>n&&e.y-yC<n+1,n=[...this.residents.values()].flatMap(({standingTile:e})=>e&&!t(e)?[e]:[]);return new Set(n.map(({x:e,y:t})=>t*this.map.width+e))}followSchedule(e,t){this.directory.people.forEach((n,r)=>{if(n.id===t)return;let i=this.placements.get(n.id)??null,a=this.directory.whereabouts(n,e,this.heldIds.has(n.id));i?.key!==a?.key&&(this.placements.set(n.id,a),this.move(n.id,a,i,()=>this.createResident(n,a,r)))})}move(e,t,n,r){let i=this.residents.get(e),a=t?.mapId===this.map.id;if(i&&a)i.reassign(t);else if(i){let n=this.doorTo(t?.mapId??null,i.position);n?i.leaveBy(n):this.remove(e)}else if(a){let e=r(),t=this.doorTo(n?.mapId??null,e.position);t&&e.enterFrom(t),this.add(e)}}doorTo(e,t){let{warps:n}=this.map.objects,r=e===null?null:p(this.map.id,t=>t===e,this.world),i=r===null?void 0:n.find(e=>e.mapId===r),a=({area:e})=>Math.hypot(e.x+.5-t.x,e.y+.5-t.y);return(i??n.toSorted((e,t)=>a(e)-a(t))[0])?.area??null}dispose(){[...this.residents.keys()].forEach(e=>this.remove(e))}},xC={sans:`"Helvetica Neue", Arial, sans-serif`,serif:`Georgia, "Times New Roman", serif`,hand:`"Segoe Print", "Bradley Hand", "Comic Sans MS", cursive`,mono:`Consolas, "Courier New", monospace`},SC=class{context;constructor(e){this.context=e}rect(e,t,n,r,i,a=0){return this.context.fillStyle=i,this.context.beginPath(),this.context.roundRect(e,t,n,r,a),this.context.fill(),this}sheet(e,t,n,r,i,a=i){let o=this.context.createLinearGradient(0,t,0,t+r);return o.addColorStop(0,i),o.addColorStop(1,a),this.context.fillStyle=o,this.context.fillRect(e,t,n,r),this}disc(e,t,n,r,i=1){return this.context.fillStyle=r,this.context.beginPath(),this.context.ellipse(e,t,n,n*i,0,0,Math.PI*2),this.context.fill(),this}line(e,t,n=.12){return this.context.strokeStyle=t,this.context.lineWidth=n,this.context.lineJoin=`round`,this.context.lineCap=`round`,this.context.beginPath(),e.forEach(([e,t],n)=>n===0?this.context.moveTo(e,t):this.context.lineTo(e,t)),this.context.stroke(),this}shape(e,t){return this.context.fillStyle=t,this.context.beginPath(),e.forEach(([e,t],n)=>n===0?this.context.moveTo(e,t):this.context.lineTo(e,t)),this.context.closePath(),this.context.fill(),this}text(e,t,n,r,i,{align:a=`center`,weight:o=`bold`,width:s=16,font:c=xC.sans,italic:l=!1}={}){return this.context.font=`${l?`italic `:``}${o} ${r}px ${c}`,this.context.fillStyle=i,this.context.textAlign=a,this.context.textBaseline=`middle`,this.context.fillText(e,t,n,s),this}rows(e,[t,n,r,i],a,o,s={}){return e.forEach(([e,c],l)=>{let u=r+l*i;this.text(e,t,u,a,o,{weight:400,width:(n-t)*(c?.72:1),...s,align:`left`}),c&&this.text(c,n,u,a,o,{weight:400,...s,align:`right`})}),this}person(e,t,n,r,i=!1){return this.disc(e,t-n*.4,n*.12,r),i?this.shape([[e-n*.09,t-n*.24],[e+n*.09,t-n*.24],[e+n*.23,t+n*.16],[e-n*.23,t+n*.16]],r):this.rect(e-n*.16,t-n*.25,n*.32,n*.42,r,n*.05),this.rect(e-n*.11,t+n*.1,n*.09,n*.38,r).rect(e+n*.02,t+n*.1,n*.09,n*.38,r)}arrow(e,t,n,r,i=0){let[a,o]=[Math.cos(i),Math.sin(i)],s=(r,i)=>[e+(r*a-i*o)*n,t+(r*o+i*a)*n];return this.line([s(-.45,0),s(.4,0)],r,n*.14).line([s(.1,-.32),s(.42,0),s(.1,.32)],r,n*.14)}},CC=`#e9e5da`,wC=`#1b1c1f`,TC=`#1b2c4d`,EC=`#f0a92c`,ew=`rgba(232,232,222,0.88)`,tw=(e,t,n,r,i,a,o)=>s=>{s.rect(e,t,n,r,i).rect(e+.4,t+.4,n-.8,r-.8,a),o(s)},nw=e=>{e.rect(1,0,14,16,`#54585b`).sheet(2,0,5.94,16,`#a4a8aa`,`#8d9194`).sheet(8.06,0,5.94,16,`#a9adaf`,`#909497`).rect(7.94,0,.12,16,`#111`);for(let t=.3;t<16;t+=.34)e.rect(2,t,12,.03,`rgba(255,255,255,0.1)`)},rw=e=>{e.sheet(0,0,16,16,`#dcd9cf`,`#c5c2b8`)},iw=(e,t,n,r,i)=>{e.rect(t-.25,n-.25,r+.5,i+.5,`#1b1d20`,.9).rect(t,n,r,i,`#33434c`,.7).shape([[t+r*.1,n+i],[t+r*.45,n],[t+r*.62,n],[t+r*.27,n+i]],`rgba(200,220,228,0.16)`)},aw=`H,1,1 He,18,1 Li,1,2 Be,2,2 B,13,2 C,14,2 N,15,2 O,16,2 F,17,2 Ne,18,2 Na,1,3 Mg,2,3 Al,13,3 Si,14,3 P,15,3 S,16,3 Cl,17,3 Ar,18,3 K,1,4 Ca,2,4 Sc,3,4 Ti,4,4 V,5,4 Cr,6,4 Mn,7,4 Fe,8,4 Co,9,4 Ni,10,4 Cu,11,4 Zn,12,4 Ga,13,4 Ge,14,4 As,15,4 Se,16,4 Br,17,4 Kr,18,4 Rb,1,5 Sr,2,5 Y,3,5 Zr,4,5 Nb,5,5 Mo,6,5 Tc,7,5 Ru,8,5 Rh,9,5 Pd,10,5 Ag,11,5 Cd,12,5 In,13,5 Sn,14,5 Sb,15,5 Te,16,5 I,17,5 Xe,18,5 Cs,1,6 Ba,2,6 La,3,6 Hf,4,6 Ta,5,6 W,6,6 Re,7,6 Os,8,6 Ir,9,6 Pt,10,6 Au,11,6 Hg,12,6 Tl,13,6 Pb,14,6 Bi,15,6 Po,16,6 At,17,6 Rn,18,6`.split(` `).map(e=>e.split(`,`)).map(([e,t,n])=>[e,Number(t),Number(n)]),ow={clock_face:e=>{e.disc(8,8,7,`#1b1c1f`).disc(8,8,6.3,`#ece8dc`),[`XII`,`I`,`II`,`III`,`IV`,`V`,`VI`,`VII`,`VIII`,`IX`,`X`,`XI`].forEach((t,n)=>{let r=n/12*Math.PI*2;e.text(t,8+Math.sin(r)*5.1,8-Math.cos(r)*5.1,1.25,wC,{font:xC.serif})});for(let t=0;t<60;t+=1){let n=t/60*Math.PI*2;e.disc(8+Math.sin(n)*6.05,8-Math.cos(n)*6.05,t%5?.06:.14,wC)}e.line([[8,8.8],[8,3.4]],wC,.3).line([[7.4,8],[11.1,8]],wC,.42).disc(8,8,.45,`#b08d4c`)},chalkboard:tw(0,0,16,12.4,`#6a4527`,`#25352d`,e=>{for(let t=0;t<9;t+=1)e.disc(2+t*5.3%12,2+t*3.1%8,1.7,`rgba(210,220,210,0.035)`,.5);e.text(`Present perfect`,8,2.1,1.3,ew,{font:xC.hand}).line([[3.2,3.05],[12.8,3]],ew,.07).rows([[`I have lived here for 3 years.`],[`She has just arrived.`],[`Have you ever been to York?`]],[1.4,14.6,4.7,1.7],.95,ew,{font:xC.hand}).text(`have / has + past participle`,8,10.4,.9,`#e7cf78`,{font:xC.hand})}),quiz_poster:tw(2.5,0,11,13,`#2b1b12`,`#7d1d1b`,e=>e.text(`PUB`,8,2.3,2.5,`#efdca8`,{font:xC.serif}).text(`QUIZ`,8,4.8,2.9,`#efdca8`,{font:xC.serif}).text(`Every Tuesday, 8 pm`,8,7.1,.9,CC,{width:9}).text(`£2 a head`,8,8.5,.9,CC).text(`Teams of up to six`,8,9.7,.8,CC,{weight:400}).text(`Win a £50 bar tab!`,8,11.3,.95,`#efdca8`,{italic:!0})),dartboard:e=>{e.disc(8,7,6.6,`#0e0f10`);let t=(t,n,r,i)=>{let a=(e,t)=>[8+Math.sin(e)*t,7-Math.cos(e)*t],[o,s]=[(r-.5)/20*Math.PI*2,(r+.5)/20*Math.PI*2];e.shape([a(o,t),a(o,n),a((o+s)/2,n*1.003),a(s,n),a(s,t)],i)};[20,1,18,4,13,6,10,15,2,17,3,19,7,16,8,11,14,9,12,5].forEach((n,r)=>{let i=r%2==0;t(0,4.7,r,i?`#17181a`:`#d8cba6`);for(let[e,n]of[[2.75,3.1],[4.7,5.05]])t(e,n,r,i?`#a8241c`:`#1f6a3a`);let a=r/20*Math.PI*2;e.text(String(n),8+Math.sin(a)*5.75,7-Math.cos(a)*5.75,.95,`#dedbd0`)}),e.disc(8,7,.6,`#1f6a3a`).disc(8,7,.28,`#a8241c`).line([[9.2,5.8],[10.6,4.3]],`#c9a24a`,.14).line([[6.9,6.1],[5.6,4.6]],`#c9a24a`,.14)},cafe_menu:tw(.5,0,15,12.6,`#6a4527`,`#212326`,e=>e.text(`COFFEE`,4.2,1.6,1.15,`#e0b66a`).rows([[`Espresso`,`2.10`],[`Flat white`,`3.00`],[`Latte`,`3.20`],[`Cappuccino`,`3.20`],[`Mocha`,`3.60`]],[1.4,7.4,3.1,1.35],.82,CC,{font:xC.hand}).text(`TEA & CAKE`,11.8,1.6,1.15,`#e0b66a`,{width:6}).rows([[`Pot of tea`,`2.40`],[`Hot choc`,`3.30`],[`Scone`,`2.80`],[`Carrot cake`,`3.40`],[`Brownie`,`2.90`]],[8.6,14.7,3.1,1.35],.82,CC,{font:xC.hand}).text(`Oat milk 40p extra  •  Bring your own cup, save 25p`,8,11,.62,`#bdb8a8`,{weight:400,width:13})),whiteboard_l:e=>{e.rect(.6,0,15.4,12.6,`#8f9497`).sheet(1,.4,15,11.8,`#eef0ee`,`#e2e5e4`).text(`Group 4: climate project`,2,2,1.15,`#244a8f`,{font:xC.hand,align:`left`,width:13.5}).rows([[`1. Who reads the articles?`],[`2. Maya: slides 1 to 6`],[`3. Sam: graph + sources`],[`4. Draft by Friday!`]],[2,15.4,4.2,1.8],.95,`#a82c22`,{font:xC.hand})},whiteboard_r:e=>{e.rect(0,0,15.4,12.6,`#8f9497`).sheet(0,.4,15,11.8,`#eef0ee`,`#e2e5e4`).line([[2,2],[2,9.4],[12.6,9.4]],wC,.12);for(let[t,n]of[1.8,2.7,3.9,5.4,6.6].entries())e.rect(3+t*1.95,9.3-n,1.2,n,t===4?`#b0372c`:`#3c7f54`);e.line([[3.6,6.6],[5.5,5.8],[7.5,4.6],[9.4,3.1],[11.4,1.9]],`#244a8f`,.13).text(`CO2 →`,11.4,10.6,.9,`#244a8f`,{font:xC.hand}).rect(3,12.1,2.2,.35,`#244a8f`).rect(5.8,12.1,2.2,.35,`#a82c22`)},timetable:tw(1.6,0,12.8,12.6,TC,CC,e=>{e.text(`AUTUMN TERM`,8,1.3,.95,TC),[`Mon`,`Tue`,`Wed`,`Thu`,`Fri`].forEach((t,n)=>e.text(t,4+n*2.15,2.6,.7,wC));for(let t=0;t<=6;t+=1)e.line([[2.3,3.2+t*1.45],[13.7,3.2+t*1.45]],`#aaa69a`,.04);for(let[t,n,r,i,a]of[[0,0,1,`#d8b04a`,`Lecture`],[1,1,2,`#c97d6c`,`Seminar`],[2,0,2,`#6fa3a5`,`Lab`],[3,3,1,`#d8b04a`,`Lecture`],[0,3,2,`#6fa3a5`,`Library`],[4,1,1,`#c97d6c`,`Tutorial`],[4,4,2,`#8fae6c`,`Sport`]])e.rect(2.98+t*2.15,3.25+n*1.45,2.05,r*1.45-.1,i).text(a,4+t*2.15,3.95+n*1.45,.5,wC,{width:1.9})}),deadline_poster:tw(2.6,0,10.8,12.6,`#8d9194`,CC,e=>{e.rect(3,.4,10,2.9,`#a3211c`).text(`OCTOBER`,8,1.9,1.5,CC);for(let t=1;t<=31;t+=1){let[n,r]=[3.9+(t+2)%7*1.37,4.4+Math.floor((t+2)/7)*1.35];t===23&&e.disc(n,r,.72,`#a3211c`),e.text(String(t),n,r,.75,t===23?CC:wC,{weight:t===23?`bold`:400})}e.text(`Essay deadline: 23rd, noon`,8,11.5,.66,`#a3211c`,{width:9.4})}),letter_rack:e=>{e.rect(0,0,16,13.4,`#4a2f1d`);for(let t=0;t<3;t+=1)for(let n=0;n<4;n+=1){let[r,i]=[.5+n*3.85,.5+t*4.25];e.sheet(r,i,3.5,3.8,`#1a100a`,`#2c1b10`);for(let a=0;a<(t*3+n*5)%4;a+=1)e.rect(r+.2+a*.16,i+1.9-a*.28,2.9,1.9,[`#ded8c8`,`#c9b48c`,`#e6e3da`][a]).rect(r+2.4+a*.16,i+2.1-a*.28,.5,.6,`#a3352c`);e.rect(r+1,i+3.65,1.5,.42,`#c9a24a`).text(String(t*4+n+1),r+1.75,i+3.88,.42,wC)}},stamp_poster:tw(1.7,0,12.6,12.6,`#8d9194`,CC,e=>{e.text(`SPECIAL STAMPS`,8,1.5,1.05,`#a3211c`,{width:10.5});for(let[t,n,r,i]of[[3.1,2.7,`#7d2f3b`,`1st`],[8.6,2.7,`#2f4f7d`,`2nd`],[3.1,7.3,`#37653f`,`£1.85`],[8.6,7.3,`#a07a2e`,`£2.50`]])e.rect(t,n,4.3,3.9,`#f6f4ec`).rect(t+.3,n+.3,3.7,3.3,r).disc(t+2.15,n+1.7,.9,`rgba(255,255,255,0.3)`).shape([[t+.6,n+3.4],[t+2,n+2],[t+3.8,n+3.4]],`rgba(0,0,0,0.25)`).text(i,t+3.1,n+.85,.8,CC)}),eye_chart:tw(3,0,10,13,`#8d9194`,`#f0eee6`,e=>{[[`E`,2.6,2.1],[`F P`,1.9,4.6],[`T O Z`,1.35,6.6],[`L P E D`,1,8.2],[`P E C F D`,.75,9.5],[`E D F C Z P`,.55,10.6],[`F E L O P Z D`,.4,11.5]].forEach(([t,n,r])=>e.text(String(t),8,Number(r),Number(n),wC,{font:xC.serif,width:8}))}),lockers:e=>{[[`#4d7188`,21],[`#9a5148`,22]].forEach(([t,n],r)=>{let i=r*8;e.rect(i,0,8,16,`#171c26`).sheet(i+.15,.15,7.7,15.5,String(t)).rect(i+.6,.5,6.8,14.8,`rgba(255,255,255,0.045)`);for(let t=0;t<6;t+=1)e.rect(i+2,1.3+t*.5,4,.16,`rgba(0,0,0,0.6)`).rect(i+2,12.3+t*.5,4,.16,`rgba(0,0,0,0.6)`);e.rect(i+3,4.9,2,1,`#d9d5c8`,.1).text(String(n),i+4,5.42,.75,wC).rect(i+6.2,7.2,.7,1.7,`#b9bdbf`,.2).disc(i+6.55,8.5,.16,wC)})},scoreboard:e=>{e.rect(0,0,16,12.4,`#121417`,.3).text(`SPORTS CENTRE`,8,1.5,1.15,`#dfe3e0`).text(`HOME`,4,3.6,1,`#7fc08f`).text(`AWAY`,12,3.6,1,`#7fc08f`);for(let[t,n]of[[4,`03`],[12,`01`]])e.rect(t-2.6,4.6,5.2,4.3,`#1d1206`).text(n,t,6.9,4,EC,{font:xC.mono});e.text(`72:14`,8,10.7,1.7,EC,{font:xC.mono}).text(`:`,8,6.6,3,EC)},canteen_menu:tw(.6,0,14.8,12.8,`#3a3d40`,`#1d2022`,e=>e.text(`TODAY IN THE CANTEEN`,8,1.7,1,`#e0b66a`,{width:13}).rows([[`Tomato soup (v)`,`£2.20`],[`Chicken curry`,`£4.80`],[`Jacket potato`,`£3.60`],[`Veg lasagne (v)`,`£4.50`],[`Apple crumble`,`£1.90`]],[1.6,14.4,3.6,1.6],1,CC).text(`Student card = 10% off`,8,11.4,.85,`#8fc08f`)),periodic_table:e=>{e.rect(0,0,16,12.6,`#8d9194`).rect(.25,.25,15.5,12.1,`#f0eee6`).text(`THE PERIODIC TABLE OF THE ELEMENTS`,8,1.3,.78,wC,{width:11});let t=.835;for(let[n,r,i]of aw){let a=r<=2?`#d99384`:r<=12?`#a9bfd6`:r===18?`#c8b0d4`:r>=15?`#b4cf9a`:`#e2cf8e`,[o,s]=[.5+(r-1)*t,2.2+(i-1)*1.16];e.rect(o,s,.7649999999999999,1.08,a).text(n,o+t/2-.03,s+.58,.5,wC)}for(let[n,r]of[[0,`#c9d6a9`],[1,`#d8c2a4`]])for(let i=0;i<14;i+=1)e.rect(3.1+i*t,9.9+n*1.1,.7649999999999999,.98,r).text(n===0?`Ce Pr Nd Pm Sm Eu Gd Tb Dy Ho Er Tm Yb Lu`.split(` `)[i]:`Th Pa U Np Pu Am Cm Bk Cf Es Fm Md No Lr`.split(` `)[i],3.1+i*t+.38,10.4+n*1.1,.46,wC)},safety_poster:tw(2.6,0,10.8,12.8,wC,`#dcae2b`,e=>e.shape([[8,1.2],[11.6,7.2],[4.4,7.2]],wC).shape([[8,2.4],[10.6,6.7],[5.4,6.7]],`#dcae2b`).text(`!`,8,5.2,3,wC).text(`SAFETY FIRST`,8,8.4,1.15,wC,{width:9}).rows([[`Wear goggles`],[`Tie back long hair`],[`No food in the lab`]],[3.8,12.4,9.5,.95],.72,wC)),society_banner:e=>e.sheet(1.6,0,12.8,12.6,`#9c2620`,`#861f1a`).shape([[1.6,12.7],[14.4,12.7],[14.4,11],[8,12.6],[1.6,11]],`#861f1a`).text(`JOIN A`,8,2,1.5,CC).text(`SOCIETY`,8,4,2.2,CC,{width:11.6}).rows([[`• Drama`],[`• Hiking`],[`• Chess`],[`• Film`]],[4.6,12,6,1.3],1.05,`#efd58a`,{weight:`bold`}),wall_board_l:e=>{e.rect(.6,0,15.4,11.6,`#101214`).text(`Departures`,1.6,1.4,1.2,CC,{align:`left`}).rows([[`09:12  London`],[`09:27  Oxford`],[`09:41  Bath Spa`],[`10:05  Bristol`]],[1.6,15.8,3.6,1.9],1.35,EC,{font:xC.mono,weight:`bold`})},wall_board_r:e=>{e.rect(0,0,15.4,11.6,`#101214`).text(`Plat`,3,1.4,.95,CC).text(`Expected`,10,1.4,.95,CC);for(let[t,[n,r]]of[[`1`,`On time`],[`2`,`On time`],[`1`,`09:58`],[`2`,`On time`]].entries())e.text(n,3,3.6+t*1.9,1.35,EC,{font:xC.mono}).text(r,6,3.6+t*1.9,1.35,EC,{font:xC.mono,align:`left`,width:9})},tube_map:tw(.6,0,14.8,11.8,`#8d9194`,`#f0eee6`,e=>{e.text(`Alderford & District lines`,8,1.3,.8,TC).line([[2,4],[7,4],[9.5,6.5],[9.5,9.5]],`#b0302a`,.32).line([[1.8,8.4],[14,8.4]],`#274a8c`,.32).line([[4.4,2.6],[4.4,10.3]],`#3b7c4b`,.32).line([[12,2.6],[12,6],[10.2,8.4]],`#d0a02c`,.32);for(let[t,n,r]of[[4.4,4,`Market Cross`],[9.5,8.4,`Alderford`],[4.4,8.4,`Mill Lane`],[12,4.4,`Park Gates`],[13.6,8.4,`East End`]])e.disc(t,n,.42,wC).disc(t,n,.25,`#ffffff`).text(r,t+.3,n-.85,.55,wC,{align:t>12?`right`:`left`,width:3.6})}),lost_property_l:e=>{e.rect(.4,0,15.6,13.4,`#4a2f1d`).rect(.8,0,15.2,2.9,`#23565a`).text(`LOST PRO`,15.9,1.5,1.9,CC,{align:`right`,width:13}).sheet(.9,3.1,15.1,9.6,`#14110d`,`#2a2119`).disc(4.8,10.4,2.3,`#a8453b`,1.05).rect(4.1,7.1,1.4,1,`#7d2f27`,.4).rect(9,7.9,5.2,4.8,`#9c7646`,.3).line([[10.4,7.9],[10.4,6.9],[12.8,6.9],[12.8,7.9]],`#6a4c2a`,.35)},lost_property_r:e=>{e.rect(0,0,15.6,13.4,`#4a2f1d`).rect(0,0,15.2,2.9,`#23565a`).text(`PERTY`,.15,1.5,1.9,CC,{align:`left`,width:8}).sheet(0,3.1,15.1,9.6,`#14110d`,`#2a2119`).line([[3,12.5],[3,5.6],[3.4,5],[4,5.3]],`#c9a24a`,.35).shape([[2.2,7.4],[3.8,7.4],[3.3,12.4],[2.7,12.4]],`#26405f`).rect(6.4,9.6,6.6,3.1,`#28406b`,.6).disc(9.7,9.5,2.1,`#31507f`,.5)},loo_door:e=>{e.rect(1.6,0,12.8,16,`#d3cdbf`).sheet(2.4,.6,11.2,15.4,`#76513a`,`#684531`).rect(3.4,1.4,9.2,5.8,`rgba(0,0,0,0.13)`).rect(3.4,8.4,9.2,6.8,`rgba(0,0,0,0.13)`).rect(4.9,2,6.2,3.9,TC,.25).person(6.5,4,2.9,CC,!0).person(9.5,4,2.9,CC).rect(7.95,2.5,.1,2.9,CC).rect(11.9,8.6,.9,1.9,`#a9adaf`,.15).rect(10.9,9.2,1.6,.3,`#c9cdce`,.12)},lift_top:e=>{nw(e),e.rect(1,0,14,5,`#b9b5a8`).rect(4,1,8,2.6,`#0f1114`,.25).text(`▲  2  ▼`,8,2.35,1.6,EC)},lift_base:e=>{nw(e),e.rect(1,14.9,14,1.1,`#3c3f41`)},train_window_top:e=>{rw(e),e.rect(0,0,16,2.2,`#7b2f34`),iw(e,1.4,4.4,13.2,8.8)},train_window_base:e=>{rw(e),e.rect(0,1,16,5.4,`#7b2f34`).rect(0,6.6,16,.4,`#d9b04a`).text(`alder rail`,8,3.8,2.1,CC,{italic:!0}).rect(0,12.4,16,3.6,`#24262a`)},train_door_top:e=>{rw(e),e.rect(0,0,16,2.2,`#7b2f34`).rect(1,2.6,14,13.4,`#1b1d20`).rect(1.4,3,6.5,13,`#c9a63c`).rect(8.1,3,6.5,13,`#c9a63c`),iw(e,2.6,5,4.1,9),iw(e,9.3,5,4.1,9)},train_door_base:e=>{rw(e),e.rect(1,0,14,12.6,`#1b1d20`).rect(1.4,0,6.5,12.2,`#c9a63c`).rect(8.1,0,6.5,12.2,`#c9a63c`).disc(7,2,.5,`#2f8a4b`).rect(0,12.4,16,3.6,`#24262a`).rect(1,12.4,14,.5,`#d8cb5a`)},doormat:e=>{e.sheet(0,0,16,16,`#4b3a29`).rect(1.6,3.7,12.8,9.6,`#64503a`);for(let t=0;t<900;t+=1)e.rect(t*5.317%16,t*2.713%16,.07,.24,t%3?`rgba(20,12,6,0.35)`:`rgba(190,160,120,0.25)`);e.text(`WELCOME`,8,8.5,2.1,`#211710`,{width:11})}},sw=`#e9e5da`,cw=`#1b1c1f`,lw=`#1b2c4d`,uw=(e,t,n,r,i,a,o)=>s=>{let{context:c}=s;c.save(),c.translate(e+n/2,t+r/2),c.rotate(a),c.translate(-n/2,-r/2),s.rect(.08,.1,n,r,`rgba(0,0,0,0.28)`).rect(0,0,n,r,i),o(s),s.disc(n/2,.2,.13,`#b3261c`),c.restore()},dw={bus_stop_top:e=>{e.sheet(0,0,16,16,`#a8201a`).rect(4,2.6,8,2.1,sw).text(`BUS STOP`,8,3.72,1.45,`#a8201a`,{width:7.4}),e.rect(5.6,5.3,4.8,3.4,sw,.5).rect(6,5.8,1.2,1.1,`#a8201a`).rect(7.4,5.8,1.2,1.1,`#a8201a`).rect(8.8,5.8,1.2,1.1,`#a8201a`).disc(6.9,8.6,.5,`#a8201a`).disc(9.1,8.6,.5,`#a8201a`).disc(6.9,8.6,.24,sw).disc(9.1,8.6,.24,sw),e.text(`7   14   N7`,8,10.1,1.1,sw,{width:8})},noticeboard:((...e)=>t=>e.forEach(e=>e(t)))(e=>{e.sheet(0,0,16,16,`#4a2e1c`).sheet(.5,1.5,15,10,`#a87d4f`,`#9b7245`);for(let t=0;t<260;t+=1)e.disc(.6+t*7.13%14.8,1.6+t*3.71%9.8,.05,t%2?`#8a6238`:`#bd9364`)},uw(1.1,2.3,4.1,5.4,sw,-.03,e=>e.text(`ROOM TO LET`,2.05,.9,.55,lw,{width:3.7}).rows([[`Double room, quiet house`],[`5 min walk to campus`],[`£480 a month, bills inc.`],[`No smokers, please`],[`Call Joan after 6 pm`]],[.3,3.9,1.8,.62],.34,cw).line([[.3,4.9],[3.8,4.9]],`#8a8a8a`,.04)),uw(5.9,2.1,4,3.6,`#dcb53a`,.04,e=>e.text(`OPEN MIC`,2,1,.75,cw,{width:3.6}).text(`Thursday 8 pm`,2,1.9,.48,cw,{weight:400}).text(`The Fox & Crown`,2,2.7,.46,cw,{font:xC.serif,italic:!0})),uw(10.6,2.6,4.3,5.6,`#cfdde0`,.02,e=>e.text(`LOST CAT`,2.15,.85,.7,`#a3211c`).rect(.8,1.5,2.7,2.1,`#6d7b80`).disc(2.15,2.75,.72,`#c9772e`,1.1).shape([[1.5,2.3],[1.55,1.6],[2,2]],`#c9772e`).shape([[2.8,2.3],[2.75,1.6],[2.3,2]],`#c9772e`).disc(1.9,2.6,.1,cw).disc(2.4,2.6,.1,cw).text(`“Marmalade”`,2.15,4.15,.42,cw).text(`Reward! Tel. 01632 960 114`,2.15,4.85,.3,cw,{weight:400,width:3.8})),uw(6.1,6.6,3.7,4.2,`#d98a7c`,-.02,e=>e.text(`YOGA`,1.85,1,.8,cw).text(`Sports Centre`,1.85,1.9,.42,cw,{weight:400}).text(`Tue & Fri 7 am`,1.85,2.5,.42,cw,{weight:400}).text(`first class free`,1.85,3.3,.42,cw,{italic:!0,weight:400}))),menu_board:e=>{e.sheet(0,0,16,16,`#23272a`,`#1d2022`).line([[2.6,1.6],[13.4,1.6],[13.4,13.4],[2.6,13.4],[2.6,1.6]],`rgba(230,226,214,0.25)`,.05),e.text(`Today’s Specials`,8,2.9,1.15,`#ece7d8`,{font:xC.hand,width:10}).line([[4,3.9],[12,3.85]],`#d9b36a`,.08),e.rows([[`Soup of the day`,`£4.50`],[`Fish & chips`,`£9.95`],[`Steak & ale pie`,`£10.50`],[`Veggie burger`,`£8.95`]],[3,13,5.2,1.5],.85,`#e5dfce`,{font:xC.hand}),e.text(`Sunday roast`,8,11.3,1,`#d9b36a`,{font:xC.hand}).text(`served 12 – 4`,8,12.5,.75,`#e5dfce`,{font:xC.hand,weight:400})},queue_sign:e=>{e.sheet(0,0,16,16,sw).text(`PLEASE`,8,2.2,1.25,lw,{width:7}).text(`QUEUE HERE`,8,3.7,1.25,lw,{width:7.2}).arrow(8,5.2,1.2,`#a3211c`,Math.PI/2)},campus_map:e=>{e.sheet(0,0,16,16,lw).text(`CAMPUS MAP`,1,2.05,1.1,sw,{align:`left`}).text(`University of Alderford`,15,2.1,.62,`#b9c4d6`,{align:`right`,weight:400}).rect(.6,3.1,14.8,9.3,`#dfe3d2`),e.rect(.6,10.5,14.8,.8,`#f5f2e8`).rect(7.2,3.1,.7,9.3,`#f5f2e8`).shape([[1,3.5],[6.8,3.5],[6.8,7],[1,7.6]],`#a9c08a`).rect(1.6,8,2.6,2,`#b8735a`).rect(4.8,7.9,2,2.1,`#8f9aa8`).rect(8.5,3.9,3,2.4,`#b8735a`).rect(12.2,3.7,2.6,3.2,`#8f9aa8`).rect(8.6,7.4,6.1,2.4,`#c9a86a`).disc(4,5.4,1,`#7fa8bb`,.6);for(let[t,n,r]of[[`1`,2.9,9],[`2`,5.8,8.95],[`3`,10,5.1],[`4`,13.5,5.3],[`5`,11.6,8.6]])e.disc(n,r,.48,lw).text(t,n,r+.04,.62,sw);e.disc(7.55,10.9,.34,`#c8281e`).text(`You are here`,8.2,10.92,.55,`#a3211c`,{align:`left`}).text(`1 Halls   2 Library   3 Lecture hall   4 Science   5 Student Union`,8,11.9,.43,cw,{weight:400,width:14.2})},campus_sign:e=>{e.sheet(0,0,16,16,`#1c2b46`,`#18253d`).text(`UNIVERSITY OF`,8,7,1.25,`#dcd5c2`,{font:xC.serif,weight:400,width:12}).text(`ALDERFORD`,8,8.95,2.05,`#e9e3d2`,{font:xC.serif,width:12.4}).rect(3,10.3,10,.08,`#b9924a`).text(`Founded 1892`,8,11.3,.95,`#b9924a`,{font:xC.serif,italic:!0,weight:400})},road_sign:e=>{e.sheet(0,0,16,16,`#1e5a35`).line([[1.4,1.4],[14.6,1.4],[14.6,6.6],[1.4,6.6],[1.4,1.4]],`#e6e6dc`,.16).text(`Town centre`,2.1,3,1.45,`#eeeee6`,{align:`left`,width:9}).text(`Station ½`,2.1,5,1.45,`#eeeee6`,{align:`left`,width:9}).arrow(12.8,4,2.4,`#eeeee6`)},meal_deal:e=>{e.sheet(0,0,16,16,`#eeeae0`).sheet(1,1,14,4.6,`#dcae2b`,`#d2a021`).text(`MEAL DEAL`,8,2.7,2.1,`#8f1a15`,{width:13}).text(`any sandwich + snack + drink`,8,4.6,.85,cw,{width:12.6}),e.shape([[1.8,10.6],[5.4,10.6],[5.4,7.2]],`#b98d52`).shape([[2.3,10.3],[5.15,10.3],[5.15,7.7]],`#d9b57c`).line([[2.6,9.9],[5.1,8]],`#5c8a3a`,.3).line([[2.9,10.2],[5.1,8.6]],`#b8392c`,.18),e.rect(6.9,7.1,2.7,3.5,`#a8271f`,.2).text(`CRISPS`,8.25,8.5,.66,`#f1e3b0`).disc(8.25,9.6,.5,`#e3bd5a`).rect(11.4,7.6,1.9,3.1,`#9ec0cb`,.35).rect(11.95,6.9,.8,.8,lw).rect(11.4,8.5,1.9,1,`#e9f0f0`),e.rect(1,11.2,14,2.8,`#8f1a15`).text(`£3.50`,8,12.65,2.4,`#f6e8c0`)},recycling_bin:e=>{e.sheet(0,0,16,16,`#e7e6dc`).rect(4.2,6.2,7.6,6.6,`#2b6b3d`,.3);for(let t=0;t<3;t+=1){let n=-Math.PI/2+t*Math.PI*2/3,r=(e,t)=>[8+Math.cos(e)*t,9+Math.sin(e)*t];e.line([r(n-.45,1.7),r(n+.5,1.7)],`#eef0e6`,.55).shape([r(n+.45,2.3),r(n+1.05,1.55),r(n+.45,1)],`#eef0e6`)}e.text(`MIXED RECYCLING`,8,12.1,.8,`#eef0e6`,{width:6.8})},cash_machine:e=>{e.sheet(0,0,16,16,`#2a5a5e`,`#224a4e`).rect(1,.3,14,1.5,sw).text(`CASH  •  free withdrawals`,8,1.08,.95,`#224a4e`,{width:12.6}).rect(2.6,2.6,8,4.9,cw,.25).sheet(3,3,7.2,4.1,`#2e6ca5`,`#1f4f82`),e.text(`Please insert`,6.6,4.2,.9,`#e7eef4`,{weight:400}).text(`your card`,6.6,5.3,.9,`#e7eef4`,{weight:400}).text(`English  >`,9.9,6.5,.55,`#b9d4ea`,{align:`right`,weight:400});for(let t of[3.4,4.5,5.6,6.7])e.rect(1.5,t,.8,.55,`#9ba1a4`,.1).rect(10.9,t,.8,.55,`#9ba1a4`,.1);e.rect(2.4,8.4,6,4.9,`#767d80`,.25),`123456789*0#`.split(``).forEach((t,n)=>{let[r,i]=[3.4+n%3*1.95,9+Math.floor(n/3)*1.15];e.rect(r-.65,i-.4,1.35,.85,`#c9cdcd`,.12).text(t,r,i,.72,cw)}),e.rect(12,3,2.3,2.9,`#1a3a3d`,.2).rect(12.25,4.3,1.8,.28,`#050607`).text(`CARD`,13.1,3.6,.55,sw).rect(9.3,9.2,5,1,`#0a0b0c`,.15).text(`NOTES`,11.8,10.9,.6,sw)},lecture_sign:e=>{e.sheet(0,0,16,16,lw).text(`Lecture`,2.4,3.3,1.9,sw,{align:`left`,width:8}).text(`Theatre 1`,2.4,5.3,1.9,sw,{align:`left`,width:8}).arrow(12.1,4.2,2.6,`#d3a54a`).text(`Silence during lectures`,8,8.4,.85,`#aab6ca`,{weight:400})},gap_sign:e=>{e.sheet(0,0,16,16,`#d8ab22`).text(`MIND`,8,3.5,3,cw,{width:11}).text(`THE GAP`,8,6.6,3,cw,{width:12}).rect(1.6,9,12.8,.3,cw)},way_out_sign:e=>{e.sheet(0,0,16,16,`#d8ab22`).text(`Way out`,9.3,4.2,2.6,cw,{width:9}).arrow(3.1,4.2,2.5,cw,Math.PI).text(`Station Approach`,8,7.6,1.15,cw,{weight:400})},platform_sign:e=>{e.sheet(0,0,16,16,sw).text(`Platform`,8,2.6,1.9,lw).text(`1`,8,6.6,6,lw)},silent_sign:e=>{e.sheet(0,0,16,16,`#1f5256`).text(`Silent study`,8,3.4,1.9,sw,{width:12}).text(`No phones, no food,`,8,5.8,1.05,`#cfdcd9`,{weight:400}).text(`no talking, please`,8,7.2,1.05,`#cfdcd9`,{weight:400})},aisle_sign:e=>{e.sheet(0,0,16,16,`#2b5c3c`).text(`3`,3.6,4.9,5.2,sw).rows([[`Bread & cakes`],[`Tea & coffee`],[`Biscuits`],[`Jam & honey`]],[6.4,14.4,2,2],1.25,sw,{weight:`bold`})},ticket_machine:e=>{e.sheet(0,0,16,16,`#22365c`,`#1b2c4d`).sheet(1,0,14,2.2,`#a8201a`).text(`TICKETS`,8,1.15,1.5,sw).rect(2.5,2.8,8,5.4,`#0d0e10`,.25).sheet(2.9,3.2,7.2,4.6,`#e4e9ec`,`#c9d5dc`).text(`Where to?`,6.5,4,.8,lw);for(let[t,n,r]of[[`London`,4.7,5.2],[`Oxford`,8.3,5.2],[`Bath`,4.7,6.6],[`Other…`,8.3,6.6]])e.rect(n-1.6,r-.5,3.2,1,`#3c6ea5`,.15).text(t,n,r+.02,.62,`#f3f6f8`);e.rect(11.2,3.2,3,3.4,`#d3a02b`,.2).text(`CARD`,12.7,4,.7,cw).rect(11.6,5,2.2,.28,`#050607`).rect(3.2,9.4,6.6,2.2,`#0a0b0d`,.3).rect(4,9.9,5,1.5,`#e6e2d6`).text(`Collect tickets here`,6.5,12.3,.65,sw,{weight:400}).rect(11.2,8.8,3,3.2,`#8f979a`,.2).rect(12.55,9.4,.3,1.4,`#08090a`)}},fw=.11,Q=({x:e,z:t,along:[n,r]},i,a,o=0)=>[e+n*i-r*o,a,t+r*i+n*o],pw=(e,t,n,r,i,a=0)=>[Q(e,t,n,a),Q(e,r,n,a),Q(e,r,i,a),Q(e,t,i,a)],mw=({along:[e,t]})=>e>0?`north`:e<0?`south`:t>0?`east`:`west`;function $(e,t,[n,r,i,a],o,s,c,l){let[u,d]=[Q(t,n,r,o),Q(t,i,a,s)];e.box(Math.min(u[0],d[0]),r,Math.min(u[2],d[2]),Math.abs(u[0]-d[0]),a-r,Math.abs(u[2]-d[2]),c,l,mw(t))}function hw(e){return e.startsWith(`stone`)||e===`column_stone`?{surface:`stone`,color:`#ffffff`,frame:`#e6e2d8`,trim:d.stoneLight}:e.startsWith(`cream`)?{surface:`render`,color:`#cfc4a8`,frame:`#35565a`,trim:`#dcd5c3`}:e.startsWith(`pub`)?{surface:`paint`,color:d.pub,frame:`#8f6f35`,trim:d.pubDark}:e===`glass_wall`?{surface:`concrete`,color:`#8f9294`,frame:`#3c4145`,trim:`#9a9c9c`}:{surface:`brick`,color:`#ffffff`,frame:`#e6e2d8`,trim:d.stoneLight}}function gw(e,t,[n,r,i,a],[o,s,c,l],{surface:u,color:d},f=fw){let p=(n,r,i,a)=>{i-n>1e-4&&a-r>1e-4&&e.plainQuad(pw(t,n,r,i,a),d,u)};p(n,r,o,r+a),p(c,r,n+i,r+a),p(o,r,c,s),p(o,l,c,r+a),e.plainQuad([Q(t,o,s),Q(t,o,s,-f),Q(t,o,l,-f),Q(t,o,l)],d,u),e.plainQuad([Q(t,c,s,-f),Q(t,c,s),Q(t,c,l),Q(t,c,l,-f)],d,u),e.plainQuad([Q(t,o,l,-f),Q(t,c,l,-f),Q(t,c,l),Q(t,o,l)],d,u)}function _w(e,t,n,r,i){let[a,o,s,c]=n,l=Math.min(.34,s*.36),[u,d]=[a+s/2-l,a+s/2+l],[f,p]=[o+Math.max(.3,c*.2),o+c-Math.max(.2,c*.13)];gw(e,t,n,[u,f,d,p],r);let m=(n,i,a,o,s=-.075)=>e.panelQuad(pw(t,n,i,a,o,s),r.frame,`enamel`);e.glass(pw(t,u,f,d,p,-.11));let[h,g]=[.045,(f+p)/2];m(u,f,u+h,p),m(d-h,f,d,p),m(u,p-h,d,p),m(u,f,d,f+h*1.3),m(u,g-.02,d,g+.02,-.063),i&&m((u+d)/2-.011,f,(u+d)/2+.011,p,-.08299999999999999),$(e,t,[u-.06,f-.07,d+.06,f],-.11,.055,r.trim),i&&$(e,t,[u-.07,p,d+.07,p+.14],0,.022,r.trim)}function vw(e,t,n,r,i){let[a,o,s,c]=n,[l,u,f]=[a+.1,a+s-.1,o+c-.12];gw(e,t,n,[l,o,u,f],r,.16);let p=`#e6e2d8`;$(e,t,[l,o,l+.06,f],-.16,-.04,p),$(e,t,[u-.06,o,u,f],-.16,-.04,p),$(e,t,[l,f-.07,u,f],-.16,-.04,p),$(e,t,[l-.07,f,u+.07,f+.1],-.02,.07,p);let[m,h,g]=[l+.06,u-.06,f-.07];e.panelQuad(pw(t,m,o,h,g,-.12),i,`enamel`);let _=(m+h)/2;for(let[n,r]of[[m+.07,_-.03],[_+.03,h-.07]]){$(e,t,[n,o+.2,r,o+.82],-.12,-.105,i,`enamel`),e.glass(pw(t,n,o+1.2,r,g-.12,-.112));for(let[a,s,c,l]of[[n-.015,o+1.185,r+.015,o+1.2],[n-.015,g-.12,r+.015,g-.105]])$(e,t,[a,s,c,l],-.12,-.1,i,`enamel`)}$(e,t,[_-.11,o+.97,_+.11,o+1.02],-.12,-.108,d.gold),$(e,t,[h-.085,o+.94,h-.045,o+.98],-.12,-.065,d.gold),$(e,t,[l-.06,o,u+.06,o+.045],-.16,.2,d.stoneLight)}function yw(e,t,n,r,i=`hall`){let[a,o,s,c]=n,[l,u,f]=[a+.04,a+s-.04,o+c-.14];gw(e,t,n,[l,o,u,f],r);let p=(l+u)/2;for(let[n,r,a]of[[l,p,1],[p,u,-1]]){e.glass(pw(t,n,o+.05,r,f,-.09),i);for(let[i,a,s,c]of[[n,o,n+.04,f],[r-.04,o,r,f],[n,o,r,o+.09],[n,f-.05,r,f]])$(e,t,[i,a,s,c],-.1,-.06,`#4a4f54`,`steel`);let s=a>0?r-.09:n+.06;$(e,t,[s,o+.85,s+.025,o+1.35],-.06,-.015,d.steel)}}function bw(e,t,[n,r,i,a],o,s,c){let l=r+.5,u=r+a-.12;e.glass(pw(t,n,l,n+i,u,-.14),c),$(e,t,[n,r,n+i,l-.05],-.16,-.02,o,`enamel`),$(e,t,[n+.1,r+.12,n+i-.1,l-.14],-.02,-.004,o,`enamel`),$(e,t,[n,l-.05,n+i,l],-.16,.02,o,`enamel`),$(e,t,[n-.032,l,n+.032,u],-.15,-.03,o,`enamel`),$(e,t,[n,u-.42,n+i,u-.385],-.15,-.07,o,`enamel`),$(e,t,[n,u,n+i,r+a],-.16,0,o,`enamel`);let[d,f,p]=[r+a-.04,r+a-.36,.78];for(let r of[0,.5]){let a=r===0===s?`#d9d4c6`:o,[c,l]=[n+r*i,n+(r+.5)*i];e.plainQuad([Q(t,c,f,p),Q(t,l,f,p),Q(t,l,d,.02),Q(t,c,d,.02)],a,`fabric`),e.plainQuad([Q(t,l,f,p),Q(t,c,f,p),Q(t,c,d,.02),Q(t,l,d,.02)],a,`fabric`),e.plainQuad([Q(t,c,f-.13,p),Q(t,l,f-.13,p),Q(t,l,f,p),Q(t,c,f,p)],a,`fabric`),e.plainQuad([Q(t,l,f-.13,p),Q(t,c,f-.13,p),Q(t,c,f,p),Q(t,l,f,p)],a,`fabric`)}}function xw(e,t,[n,r,i,a]){e.glass(pw(t,n,r+.35,n+i,r+a,-.06)),e.plainQuad(pw(t,n,r,n+i,r+.35,-.03),`#59626a`,`enamel`),$(e,t,[n-.025,r,n+.025,r+a],-.06,.03,`#70757a`,`steel`),$(e,t,[n,r+.33,n+i,r+.37],-.06,.015,`#70757a`,`steel`)}var Sw=(e,t,[n,r,i,a],{surface:o,color:s})=>e.plainQuad(pw(t,n,r,n+i,r+a),s,o),Cw=6,ww=4,Tw=2.25,Ew=3,eT=2,tT=2.2,nT=.3,rT=(e,t)=>e&&e!==`unknown`?e:t,iT=e=>e?.startsWith(`clay`)?`clay`:e===`flat_roof`?`flat`:`slate`,aT=({area:e,storeys:t,hasTower:n})=>({x:e.x,z:e.y-ww,width:e.width,eaves:Ew+eT*(Math.max(2,t)-1),hasTower:n}),oT=({x:e,z:t,width:n},r,i)=>r>=e&&r<e+n&&i>=t&&i<t+Cw,sT=({x:e,z:t,width:n})=>({x:e+n/2,y:2.635,z:t+Cw+.075,width:n,height:.65}),cT={door_red:`#7d1b17`,door_navy:`#1d2c48`,door_pub:`#4d1512`},lT={shop_green:`#2c4f38`,shop_navy:`#1d2c48`,shop_teal:`#285558`,shop_red:`#8a1d18`,shop_bakery:`#6b4128`,shop_charity:`#35486b`,shop_chemist:`#31573a`},uT={shop_green:`groceries`,shop_red:`groceries`,shop_teal:`bakery`,shop_bakery:`bakery`,shop_charity:`books`,shop_chemist:`chemist`},dT={fascia_green:`#25432f`,fascia_navy:`#1a2742`,fascia_pub:`#152620`,fascia_teal:`#234d50`,fascia_red:`#861c17`,fascia_stone:d.stoneLight};function fT(e,{x:t,z:n,width:r,eaves:i}){e.plainQuad([[t,i,n+Cw],[t+r,i,n+Cw],[t+r,i,n],[t,i,n]],`#77766f`,`concrete`);let a=`#b9b8b2`;e.box(t-.1,i-.15,n+Cw-.1,r+.2,.5,.22,a,`concrete`),e.box(t-.1,i-.15,n-.12,r+.2,.5,.22,a,`concrete`),e.box(t-.1,i-.15,n+.1,.22,.5,5.8,a,`concrete`),e.box(t+r-.12,i-.15,n+.1,.22,.5,5.8,a,`concrete`);for(let r of[1.5,3.4])e.box(t+r,i+.1,n+1.5,1.2,.7,1,`#a8abab`,`enamel`),e.shape(new gu(.36,.36,.06,20),t+r+.6,i+.83,n+2,d.ink);e.box(t+r/2-1,i,n+2.2,2,.4,1.6,d.glassLight)}var pT={width:3,depth:3,height:5.2,spire:2.9};function mT(e,{x:t,z:n,width:r,eaves:i},a){let[o,s]=[t+r/2-pT.width/2,t+r/2+pT.width/2],[c,l]=[n+Cw/2-pT.depth/2,n+Cw/2+pT.depth/2],u=i+pT.height,f=hw(a),p=[{x:o,z:l,along:[1,0]},{x:s,z:c,along:[-1,0]},{x:s,z:l,along:[0,-1]},{x:o,z:c,along:[0,1]}];for(let t of p){Sw(e,t,[0,i,pT.width,pT.height],f);for(let n of[0,pT.width-.34])$(e,t,[n,i,n+.34,u],0,.07,d.stoneLight);$(e,t,[0,i+2.55,pT.width,i+2.72],0,.12,d.stoneLight);let n=(e,n)=>[t.x+t.along[0]*e-t.along[1]*.06,n,t.z+t.along[1]*e+t.along[0]*.06],r=[n(.6,u-2.2),n(2.4,u-2.2),n(2.4,u-.4),n(.6,u-.4)];e.artQuad(r,`clock_face`)}e.box(o-.2,u,c-.2,pT.width+.4,.16,pT.depth+.4,d.stoneLight),e.box(o-.1,u+.16,c-.1,pT.width+.2,.14,pT.depth+.2,d.stoneLight);let[m,h,g,_]=[u+.3+pT.spire,(o+s)/2,(c+l)/2,u+.3],v=[h,m,g];for(let[t,n]of[[[o,l],[s,l]],[[s,c],[o,c]],[[s,l],[s,c]],[[o,c],[o,l]]])e.plainQuad([[t[0],_,t[1]],[n[0],_,n[1]],v,v],d.slate);e.shape(new gu(.025,.04,.9,8),h,m+.35,g,d.gold),e.shape(new wf(.1,14,10),h,m+.2,g,d.gold)}function hT(e,t,n,r,i){e.box(t,r,n,.9,i-r,.55,d.brickDark),e.box(t-.05,i-.14,n-.05,1,.14,.65,d.brickDark);for(let r of[.24,.66])e.shape(new gu(.085,.11,.34,14),t+r,i+.17,n+.275,d.clay)}function gT(e,{x:t,z:n,width:r,eaves:i},a,o){let s=i+tT,[c,l,u,f,p]=[t-nT,t+r+nT,n-nT,n+Cw+nT,n+Cw/2],m=i-.12,h=a===`slate`?d.slate:`#ffffff`;e.plainQuad([[c,m,f],[l,m,f],[l,s,p],[c,s,p]],h,a),e.plainQuad([[l,m,u],[c,m,u],[c,s,p],[l,s,p]],h,a),e.shape(new gu(.11,.11,l-c,10).rotateZ(Math.PI/2),(c+l)/2,s-.03,p,a===`slate`?`#6d706f`:d.clay,`concrete`);for(let[t,n]of[[f,1],[u,-1]])e.box(c,m-.17,n>0?t-.05:t,l-c,.16,.05,`#ddd9cd`,`enamel`),e.shape(new gu(.06,.06,l-c,8).rotateZ(Math.PI/2),(c+l)/2,m-.05,t+n*.05,d.ink);e.plainQuad([[c,m-.16,n+Cw],[l,m-.16,n+Cw],[l,m-.16,f],[c,m-.16,f]],`#ddd9cd`,`enamel`);let{surface:g,color:_}=hw(o),v=s-.1;e.plainQuad([[t+r,i,n+Cw],[t+r,i,n],[t+r,v,p],[t+r,v,p]],_,g),e.plainQuad([[t,i,n],[t,i,n+Cw],[t,v,p],[t,v,p]],_,g);for(let t of[c,l-.04])for(let[n,r]of[[f,-1],[u,1]]){let[i,a,o,l]=(e=>[[t+e,m-.17,n],[t+e,s-.17,p],[t+e,s,p],[t+e,m,n]])(t===c?0:.04);e.plainQuad(t===c==r<0?[a,i,l,o]:[i,a,o,l],`#ddd9cd`,`enamel`)}hT(e,t+r-1.5,p-.9,s-1.2,s+.75),r>9&&hT(e,t+.7,p+.2,s-1,s+.7);for(let i of[t+.14,t+r-.14])e.shape(new gu(.04,.04,m-.1,8),i,(m-.1)/2,n+Cw+.05,d.ink)}function _T(e,t,n,r){e.box(t+.2,0,n,.6,.14,.5,d.stoneLight),e.shape(new gu(.235,.25,.09,24),t+.5,.185,n+.25,d.stoneLight),e.shape(new gu(.165,.2,r-.5,24),t+.5,r/2,n+.25,d.stoneLight),e.shape(new gu(.25,.18,.12,24),t+.5,r-.2,n+.25,d.stoneLight),e.box(t+.2,r-.14,n,.6,.14,.52,d.stoneLight)}var vT=e=>e%2==1;function yT(e,t,n,r,i,a){let o=[i,0,1,Tw],s=lT[t],c=cT[t],l=hw(t.startsWith(`door_`)?n:t);s?bw(e,r,o,s,i%2==0,a):t===`door_glass`?yw(e,r,o,l,a):c?vw(e,r,o,l,c):t.endsWith(`_window`)?_w(e,r,o,l,!0):t===`glass_wall`?xw(e,r,o):Sw(e,r,o,l)}function bT(e,t){let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=n.getContext(`2d`);if(!r)throw Error(`Trình duyệt không tạo được canvas 2D`);return{canvas:n,context:r}}var xT={...dw,...ow},ST=e=>e.sheet(0,0,16,16,`#8a5f3c`,`#7a5233`),CT=128,wT=.035;function TT(e){let t=sT(aT(e)),{canvas:n,context:r}=bT(t.width*CT,t.height*CT),i=n.height*.58;r.font=`600 ${i}px ${xC.serif}`,r.letterSpacing=`${i*.06}px`,r.textAlign=`center`,r.textBaseline=`middle`;let a=(t,i)=>{r.fillStyle=t,r.fillText(e.text,n.width/2+i,n.height*.53+i,n.width*.92)};a(`rgba(0,0,0,0.55)`,n.height*wT),a(e.color,0);let o=new du(n);o.colorSpace=sn,o.anisotropy=8;let s=new lp({map:o,transparent:!0,roughness:.45,emissive:`#ffffff`,emissiveMap:o,emissiveIntensity:0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}),c=new al(new Sf(t.width,t.height),s);return c.receiveShadow=!0,c.position.set(t.x,t.y,t.z),c}var ET=536870911;function eE(e,{name:t,data:n}){if(typeof n==`string`)throw Error(`Lớp "${t}" của "${e}" bị nén. Trong Tiled hãy đặt Tile Layer Format = CSV rồi lưu lại.`);return n?[[t,n.map(e=>e&ET)]]:[]}var tE=7,nE={height:2.78,power:26,reach:11},rE={height:1.9,out:1.5,power:9,every:4},iE=5,aE=.25;function oE(e,t,n){let r=[];for(let i=0;i<e.height;i+=1)for(let a=0;a<e.width;a+=1){let o=e.tileAt(t,a,i);o&&n(o)&&r.push({x:a+.5,y:i+.5})}return r}var sE=class{object=new na;paint=new lp({vertexColors:!0,roughness:.8});glowTexture=function(){let e=document.createElement(`canvas`);e.width=64,e.height=64;let t=e.getContext(`2d`);if(t){let e=t.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,`rgba(255,214,150,0.22)`),e.addColorStop(.15,`rgba(255,196,120,0.07)`),e.addColorStop(.45,`rgba(255,186,110,0.018)`),e.addColorStop(1,`rgba(255,180,100,0)`),t.fillStyle=e,t.fillRect(0,0,64,64)}return new du(e)}();glowPaint=new bs({map:this.glowTexture,blending:2,depthWrite:!1,transparent:!0,fog:!1});halos=new na;lights;glows;drifters;constructor(e,t){let n=oE(e,`decoration`,e=>e===`lamp_base`),r=e.objects.labels.flatMap(e=>{let{x:t,z:n,width:r}=sT(aT(e)),i=Math.max(1,Math.floor(r/rE.every));return Array.from({length:i},(e,a)=>({x:t+((a+.5)/i-.5)*r,y:rE.height,z:n+rE.out,power:rE.power}))});this.glows=[...n.map(({x:e,y:t})=>({x:e,y:nE.height,z:t,power:nE.power})),...r],this.lights=Array.from({length:t},()=>new bm(`#ffb765`,0,nE.reach,1.9));for(let{x:e,y:t}of n){let n=new sc(this.glowPaint);n.position.set(e,nE.height,t),n.scale.setScalar(2.2),this.halos.add(n)}this.drifters=[...this.addBirds(e),...this.addDucks(e)],this.object.add(this.halos,...this.lights,...this.drifters.map(({object:e})=>e))}addBirds(e){return Array.from({length:tE},(t,n)=>{let r=new na;new o3().ball(.07,[0,0,0],`#23262b`,[.7,.65,2.3]).ball(.045,[0,.015,.16],`#1b1d21`).ball(.05,[0,0,-.2],`#23262b`,[1,.2,1.6]).build(this.paint,r,!1);let i=[-1,1].map(e=>{let t=new na;return new o3().ball(.16,[e*.15,0,0],`#2b2e34`,[1.15,.07,.62]).ball(.14,[e*.38,0,-.05],`#1d1f23`,[1.2,.05,.42]).build(this.paint,t,!1),r.add(t),t}),[a,o,s]=[14+n*2.6,13+Math.abs(Math.sin(n*127.1+6545.7)*43758.5453%1)*5,n*.35];return{object:r,update:t=>{let c=t*.2-s;r.position.set(e.width/2+Math.cos(c)*a,o+Math.sin(t*.8+n)*.5,e.height/2+Math.sin(c)*a),r.rotation.set(0,-c,.25);let l=Math.sin(t*9+n*2)*Math.max(.12,Math.sin(t*.9+n))*.8;i.forEach((e,t)=>{e.rotation.z=t===0?-l:l})}}})}addDucks(e){return function(e){let t=new Map(e.map(e=>[`${e.x},${e.y}`,e])),n=[];for(let r of e){if(!t.delete(`${r.x},${r.y}`))continue;let e=[r];for(let{x:n,y:r}of e)for(let[i,a]of[[1,0],[-1,0],[0,1],[0,-1]]){let o=`${n+i},${r+a}`,s=t.get(o);s&&(t.delete(o),e.push(s))}n.push(e)}return n}(oE(e,`ground`,e=>e.startsWith(`water_`))).flatMap(e=>this.addDucksTo(e))}addDucksTo(e){let t={x:e.reduce((e,{x:t})=>e+t,0)/e.length,y:e.reduce((e,{y:t})=>e+t,0)/e.length},n={x:Math.min(iE,Math.max(...e.map(({x:e})=>e))-t.x-.6),y:Math.max(...e.map(({y:e})=>e))-t.y-.4};return[0,1,2].map(e=>{let r=new na,i=e===0,[a,o,s]=i?[`#8f8a80`,`#14402c`,`#6f6a62`]:[`#6e563c`,`#77603f`,`#5a452f`];return new o3().ball(.15,[0,.06,0],a,[.82,.62,1.5]).ball(.09,[0,.09,.14],i?`#4b2f22`:a,[1,.95,.9]).ball(.1,[-.075,.1,-.03],s,[.5,.55,1.6]).ball(.1,[.075,.1,-.03],s,[.5,.55,1.6]).ball(.05,[0,.12,-.24],i?`#1d1c1a`:s,[.9,.5,1.5]).ball(.038,[0,.17,.19],i?`#e8e4da`:o,[1,1.1,1]).ball(.042,[0,.21,.195],o,[.9,1.3,.9]).ball(.058,[0,.265,.205],o,[.9,.95,1.15]).ball(.03,[0,.253,.275],i?`#b5a13a`:`#a8702f`,[.85,.35,1.3]).ball(.009,[-.042,.28,.235],`#0b0b0b`).ball(.009,[.042,.28,.235],`#0b0b0b`).build(this.paint,r),{object:r,update:i=>{let a=i*(aE/n.x)+e*.45;r.position.set(t.x+Math.cos(a)*n.x,pS+Math.sin(i*1.7+e)*.008,t.y+Math.sin(a)*n.y),r.rotation.set(Math.sin(i*1.3+e)*.03,Math.atan2(-Math.sin(a)*n.x,Math.cos(a)*n.y),0)}}})}update(e,t,{lamps:n}){this.drifters.forEach(({update:t})=>t(e)),this.glowPaint.opacity=n,this.halos.visible=n>.02;let r=n>.02?this.glows.toSorted((e,n)=>Math.hypot(e.x-t.x,e.z-t.y)-Math.hypot(n.x-t.x,n.z-t.y)):[];this.lights.forEach((e,t)=>{let i=r[t];e.intensity=i?n*i.power:0,i&&e.position.set(i.x,i.y,i.z)})}dispose(){this.object.traverse(e=>{e instanceof al&&e.geometry.dispose()}),[this.paint,this.glowPaint,this.glowTexture].forEach(e=>e.dispose())}},cE=1;function lE(e,t,n){let{boundingSphere:r}=e;r&&e.setDrawRange(0,function(e,t,n){let r=e.userData.spans;if(!r)return(e.index??e.getAttribute(`position`)).count/3;let i=cE*Math.max(0,t)/n,[a,o]=[0,r.length];for(;a<o;){let e=a+o>>1;r[e]>=i?a=e+1:o=e}return a}(e,r.center.distanceTo(t)-r.radius,n)*3)}var uE=.45,dE=9,fE=.07,pE=3.4,mE=.35,hE=class{object=new na;geometry=new xf([[.001,-.15],[.03,-.07],[.055,.01],[.058,.04],[.042,.075],[.001,.09]].map(([e,t])=>new H(e,t)),20);white=new mc({color:new q(.92,.86,.72),transparent:!0,opacity:.7});gold=new mc({color:new q(1.9,1.05,.12),depthTest:!1,transparent:!0});markers;people=[];findNextMap;time=0;discovered=new Set;objectiveKey=null;nextMapId=null;constructor(e,t,n,r){this.findNextMap=r,this.markers=[...e.map(e=>this.add({kind:`item`,item:e},n(e))),...t.map(e=>{let{x:t,y:n,width:r,height:i}=e.area;return this.add({kind:`door`,warp:e},{x:t+r/2,y:2.05,z:n+i/2})})]}add(e,{x:t,y:n,z:r}){let i=new al(this.geometry,this.white);return i.position.set(t,n+uE,r),i.visible=!1,this.object.add(i),{destination:e,mesh:i,baseY:n+uE}}setPeople(e){let t=new Map(this.people.map(e=>[this.keyOf(e.destination),e]));this.people=e.map(({item:e,place:n})=>{let r=t.get(u(e.target));return r?(t.delete(u(e.target)),r.mesh.position.set(n.x,n.y+uE,n.z),{destination:{kind:`item`,item:e},mesh:r.mesh,baseY:n.y+uE}):this.add({kind:`item`,item:e},n)}),t.forEach(({mesh:e})=>this.object.remove(e))}keyOf(e){return e.kind===`item`?u(e.item.target):``}get all(){return[...this.people,...this.markers]}setProgress(e,t){this.discovered=new Set(e),this.objectiveKey=t?u(t):null,this.nextMapId=t?this.findNextMap(t):null}isObjective(e){return e.kind===`item`?u(e.item.target)===this.objectiveKey:e.warp.mapId===this.nextMapId}get objective(){return this.all.find(({destination:e})=>this.isObjective(e))?.destination??null}pick(e){return this.all.flatMap(({mesh:t,destination:n})=>{let r=t.visible?e.intersectSphere(new Eo(t.position,mE*t.scale.x),new U):null;return r?[{distance:t.material===this.gold?0:r.distanceTo(e.origin),picked:n}]:[]})}update(e,t,n){this.time+=e;for(let{mesh:e,baseY:r,destination:i}of this.all){let a=this.isObjective(i),o=i.kind===`item`&&i.item.target.kind===`prop`&&!this.discovered.has(i.item.target.id),s=Math.hypot(e.position.x-t.x,e.position.z-t.y)<dE;e.visible=(a||o&&s)&&e.position.distanceTo(n)>pE,e.material=a?this.gold:this.white,e.renderOrder=a?10:0,e.scale.setScalar(a?1.8:.6),e.position.y=r+Math.sin(this.time*4)*fE,e.rotation.y=this.time*1.5}}dispose(){this.geometry.dispose(),this.white.dispose(),this.gold.dispose()}},gE=[`groceries`,`bakery`,`chemist`,`books`,`hall`],_E=[[0,0],[1,0],[1,1],[0,1]],vE=-1,yE=[[1,0],[0,-1],[-1,0],[0,1]],bE=4,xE=18e3,SE=60,CE=o2(`ground`),wE=0,TE=1,EE=(e,t,n)=>Math.abs(Math.sin(e*12.9898+t*37.719+n*78.233)*43758.5453)%1,eD={position:3,normal:3,color:4,uv:2,skin:4,face:4,cell:4},tD=Object.keys(eD);function nD(e,t,n){return e===`normal`?new yo(Int8Array.from(t,e=>Math.round(e*127)),n,!0):e===`uv`?new yo(Uint16Array.from(t,e=>Math.round(e*65535)),n,!0):e===`cell`?new yo(Uint16Array.from(t),n):e===`position`?new yo(t,n):new So(t,n)}var rD=class{plants=[];facing=0;setFacing(e){this.facing=e===null?0:1+yE.findIndex(([t,n])=>t===e[0]&&n===e[1])}data={position:[],normal:[],color:[],uv:[],skin:[],face:[],cell:[]};triangles=[];spans=[];lengths=[];measure(e){let[t=0,n=0]=e.toSorted((e,t)=>t-e),r=this.facing>0?n:Math.sqrt(t*n);for(;this.spans.length<this.triangles.length/3;)this.spans.push(r),this.lengths.push(t)}get vertexCount(){return this.count}setProp(e,t,{x:n,z:r,wide:i}){for(let a=e;a<this.count;a+=1)this.data.color[a*eD.color+3]=t,this.data.cell[a*eD.cell]=n,this.data.cell[a*eD.cell+1]=r,this.data.cell[a*eD.cell+2]=i}get count(){return this.data.skin.length/eD.skin}pushQuad(e,t,{surface:n,color:r},{isSeamless:i=!1,seed:a=0,grain:o=1,art:s=wE,size:c}={}){let[l,u,d,f]=e,p=new U(u[0]-l[0],u[1]-l[1],u[2]-l[2]),m=new U(f[0]-l[0],f[1]-l[1],f[2]-l[2]),h=p.clone().cross(m);h.lengthSq()<1e-12&&h.copy(p).cross(new U(d[0]-l[0],d[1]-l[1],d[2]-l[2])),h.normalize();let[g,_]=[p.length(),m.length()],v=d[0]===f[0]&&d[1]===f[1]&&d[2]===f[2],{data:y}=this,b=this.count;this.triangles.push(...(v?[0,1,2]:[0,1,2,0,2,3]).map(e=>b+e)),this.measure(c??[g,_]);for(let c of v?[0,1,2]:[0,1,2,3]){let[l,u]=_E[c];y.position.push(...e[c]),y.normal.push(h.x,h.y,h.z),y.color.push(...r,0),y.cell.push(0,0,0,0),y.uv.push(...t[c]),y.skin.push(o2(n),o+this.facing*bE,a,s),i?y.face.push(l*g,u*_,vE,vE):y.face.push(l*g,u*_,g,_)}}plainQuad(e,t,n){this.pushQuad(e,_E,u2(t,n),{isSeamless:!0,seed:.5})}panelQuad(e,t,n){this.pushQuad(e,_E,u2(t,n),{seed:EE(...e[0])})}glass(e,t){let[n,r,i]=e[0];this.pushQuad(e,_E,{surface:t?`shopGlass`:`glass`,color:[1,1,1]},t?{seed:EE(Math.floor(n/8),1,Math.floor(i)),art:gE.indexOf(t)}:{seed:EE(n,r,i)})}artQuad(e,t,n=ex){let{left:r,top:i,right:a,bottom:o}=lx(t,n);this.pushQuad(e,[[r,o],[a,o],[a,i],[r,i]],{surface:`paint`,color:[1,1,1]},{isSeamless:!0,art:TE})}box(e,t,n,r,i,a,o,s,c){let[l,u,d]=[e+r,t+i,n+a],f=u2(o,s),p=EE(e,t,n),m={seed:p,grain:r>=i&&r>=a?0:i>=a?1:2,size:[r,i,a]},h=.93+p*.14,g={surface:f.surface,color:[f.color[0]*h,f.color[1]*h,f.color[2]*h]},_=e=>this.pushQuad(e,_E,g,m);c!==`south`&&_([[e,t,d],[l,t,d],[l,u,d],[e,u,d]]),c!==`north`&&_([[l,t,n],[e,t,n],[e,u,n],[l,u,n]]),c!==`east`&&_([[l,t,d],[l,t,n],[l,u,n],[l,u,d]]),c!==`west`&&_([[e,t,n],[e,t,d],[e,u,d],[e,u,n]]),_([[e,u,d],[l,u,d],[l,u,n],[e,u,n]]),t>.6&&_([[e,t,n],[l,t,n],[l,t,d],[e,t,d]])}shape(e,t,n,r,i,a){let o=e.getAttribute(`position`),s=e.getAttribute(`normal`),c=this.count,l=e.index?.array??Array.from({length:o.count},(e,t)=>t);for(let e of l)this.triangles.push(c+e);e.computeBoundingBox(),this.measure(e.boundingBox.getSize(new U).toArray());let{surface:u,color:d}=u2(i,a),[f,p]=[o2(u),EE(t,n,r)],{data:m}=this;for(let e=0;e<o.count;e+=1)m.position.push(o.getX(e)+t,o.getY(e)+n,o.getZ(e)+r),m.normal.push(s.getX(e),s.getY(e),s.getZ(e)),m.color.push(...d,0),m.cell.push(0,0,0,0),m.uv.push(0,0),m.skin.push(f,1+this.facing*bE,p,wE),m.face.push(0,0,vE,vE);e.dispose()}plant(e,t,n,r=0){this.plants.push({kind:e,x:t,y:r,z:n})}geometryOf(e){let t=new Map,n=new Uint32Array(e.length*3);e.forEach((e,r)=>{for(let i=0;i<3;i+=1){let a=this.triangles[e+i],o=t.get(a)??t.size;o===t.size&&t.set(a,o),n[r*3+i]=o}});let r=new ls;for(let e of tD){let n=eD[e],i=this.data[e],a=new Float32Array(t.size*n);for(let[e,r]of t)for(let t=0;t<n;t+=1)a[r*n+t]=i[e*n+t];r.setAttribute(e,nD(e,a,n))}return r.setIndex(new yo(t.size<65536?Uint16Array.from(n):n,1)),r.userData.spans=Float32Array.from(e,e=>this.spans[e/3]),r}get allTriangles(){return Array.from({length:this.triangles.length/3},(e,t)=>t*3)}build(){return this.geometryOf(this.allTriangles)}buildChunks(e){let t=e=>this.data.skin[this.triangles[e]*eD.skin]===CE,n=e=>this.spans[e/3],r=this.allTriangles.filter(t),i=this.split(this.allTriangles.filter(e=>!t(e)),e).map(e=>this.geometryOf(e.toSorted((e,t)=>n(t)-n(e))));if(r.length===0)return i;let a=this.geometryOf(r);return a.userData={isGround:!0},[...i,a]}split(e,t){let{position:n}=this.data,r=new Map;for(let i of e){let e=this.triangles[i],a=this.lengths[i/3]>SE?`long`:`${Math.floor(n[e*3]/t)},${Math.floor(n[e*3+2]/t)}`,o=r.get(a);o?o.push(i):r.set(a,[i])}return[...r.values()].flatMap(e=>e.length>xE&&t>1?this.split(e,t/2):[e])}},iD=class{mesh;originX;originZ;base;isTurned;top=0;hasPlant=!1;constructor(e,t,n,r=!1,i=0){this.mesh=e,this.originX=t,this.originZ=n,this.isTurned=r,this.base=i}get height(){return this.top}get hidesWhole(){return!this.hasPlant}chance(e){return Math.abs(Math.sin(this.originX*91.7+this.originZ*47.3+e*12.9)*43758.5453)%1}box(e,t,n,r,i,a,o,s){return this.top=Math.max(this.top,t+i),this.mesh.box(this.originX+(this.isTurned?1-e-r:e),this.base+t,this.originZ+(this.isTurned?1-n-a:n),r,i,a,o,s),this}soft(e,t,n,r,i,a,o,s=.05,c=`fabric`){return this.top=Math.max(this.top,t+i),this.place(new r3(r,i,a,(e=>e<.3?1:e<.6?2:3)(Math.max(r,i,a)),Math.min(s,r/2,i/2,a/2)),e+r/2,t+i/2,n+a/2,o,c)}place(e,t,n,r,i,a){return this.isTurned&&e.rotateY(Math.PI),this.mesh.shape(e,this.originX+(this.isTurned?1-t:t),this.base+n,this.originZ+(this.isTurned?1-r:r),i,a),this}cylinder(e,t,n,r,i,a,o=r,s){return this.top=Math.max(this.top,t+i),this.place(new gu(o,r,i,r<.06?10:20),e,t+i/2,n,a,s)}lathe(e,t,n,r,i,a,o=20){return this.top=Math.max(this.top,t+Math.max(...r.map(([,e])=>e))),this.place(new xf(r.map(([e,t])=>new H(e,t)),o),e,t,n,i,a)}pipe(e,t,n,r){this.top=Math.max(this.top,...e.map(([,e])=>e));let i=new ed(e.map(e=>new U(...e)),!1,`catmullrom`,.3);return this.place(new Ef(i,e.length*(e.length<3?1:3),t,t<.02?5:7),0,0,0,n,r)}slab(e,t,n,r,i,a=!1){this.top=Math.max(this.top,...e.map(([,e])=>e));let o=new yf(new md(e.map(([e,t])=>new H(a?-e:e,t))),{depth:n,bevelEnabled:!1,steps:1});return a&&o.rotateY(Math.PI/2),this.place(o.translate(a?t:0,0,a?0:t),0,0,0,r,i)}wheel(e,t,n,r,i){this.top=Math.max(this.top,t+r);for(let i=0;i<7;i+=1)this.place(new hu(.004,r*1.96,.004).rotateX(i/7*Math.PI),e,t,n,`#b9bcbe`,`steel`);return this.place(new Tf(r,.018,5,22).rotateY(Math.PI/2),e,t,n,i,`paint`)}tyre(e,t,n,r,i){this.top=Math.max(this.top,t+r),this.place(new Tf(r*.8,r*.24,8,20),e,t,n,i,`paint`);let a=n>.5?1:-1;return this.place(new gu(r*.62,r*.62,.06,20).rotateX(Math.PI/2),e,t,n+a*.02,`#8d9093`,`steel`),this.place(new gu(r*.18,r*.18,.03,12).rotateX(Math.PI/2),e,t,n+a*.055,`#3a3c3e`,`steel`)}ball(e,t,n,r,i,a=1,o){this.top=Math.max(this.top,t+r*a);let[s,c]=r<.07?[8,6]:r<.13?[12,8]:[20,14];return this.place(new wf(r,s,c).scale(1,a,1),e,t,n,i,o)}plant(e,t,n=.5,r=.5,i=0){return this.top=Math.max(this.top,t),this.hasPlant=!0,this.mesh.plant(e,this.originX+n,this.originZ+r,this.base+i),this}face(e,t,n,r,i,a,o=!1,s){this.top=Math.max(this.top,t+i);let[c,l,u,d]=[this.originX+e,this.originX+e+r,this.base+t,this.originZ+n],f=o?[[l,u,d],[c,u,d],[c,u+i,d],[l,u+i,d]]:[[c,u,d],[l,u,d],[l,u+i,d],[c,u+i,d]];return this.mesh.panelQuad(f,a,s),this}panel(e,{x:t=0,y:n=0,z:r,w:i=1,h:a,crop:o=ex,backZ:s}){this.top=Math.max(this.top,n+a);let[c,l,u,d]=[this.originX+t,this.originX+t+i,this.originZ+r,this.base+n];if(this.mesh.artQuad([[c,d,u],[l,d,u],[l,d+a,u],[c,d+a,u]],e,o),s!==void 0){let t=this.originZ+s;this.mesh.artQuad([[l,d,t],[c,d,t],[c,d+a,t],[l,d+a,t]],e,o)}return this}},aD=({mesh:e,wall:t},n,r,i,a,o,s)=>e.shape(n,t.x+r,i,t.z+a,o,s),oD=e=>new xf([[.001,0],[.036,0],[.037,e*.58],[.014,e*.74],[.013,e],[.001,e]].map(([e,t])=>new H(e,t)),10),sD=e=>{let{mesh:t,wall:n,bottom:r}=e,i=r+.05;for(let[r,a]of[.08,.62].entries()){$(t,n,[0,i+a-.035,1,i+a],0,.24,`#5b3b25`,`wood`);for(let t=0;t<9;t+=1)aD(e,oD(.27+(t*7+r*3+Math.round(n.x))%5*.022),.06+t*.11,i+a,.13,[`#2c4a25`,`#5a3513`,`#b98a35`,`#8fa6a5`,`#3d1512`,`#c7b98a`][(t*5+r+Math.round(n.x)*2)%6],`enamel`)}t.plainQuad([[n.x,i,n.z+.006],[n.x+1,i,n.z+.006],[n.x+1,i+1.1,n.z+.006],[n.x,i+1.1,n.z+.006]],`#87908f`,`steel`)},cD=()=>new xf([[.001,0],[.036,0],[.041,.09],[.036,.09],[.032,.01]].map(([e,t])=>new H(e,t)),12),lD=e=>{let{mesh:t,wall:n}=e;for(let[r,i]of[1.45,1.85].entries()){$(t,n,[0,i-.03,1,i],0,.22,`#7a5233`,`wood`);for(let e of[.12,.88])$(t,n,[e-.01,i-.16,e+.01,i-.03],0,.16,d.ink);for(let t=0;t<6;t+=1)aD(e,cD(),.1+t*.16,i,.11,[d.teal,d.white,d.redLight,d.yellow,d.cream][(t+r*2)%5])}},uD=({mesh:e,wall:t})=>{for(let n=0;n<9;n+=1)$(e,t,[.07+n*.096,.16,.15+n*.096,.78],.035,.11,`#dcd9cf`,`enamel`);$(e,t,[.07,.76,.92,.79],.03,.115,`#dcd9cf`,`enamel`);for(let n of[.05,.93])$(e,t,[n,0,n+.02,.22],.06,.08,`#b48a5a`,`brass`)},dD=e=>({mesh:t,wall:n})=>{let r=(t,n)=>e?[t,n]:[1-n,1-t],i=(e,i,a,o,s,c,l,u)=>{let[d,f]=r(e,a);$(t,n,[d,i,f,o],s,c,l,u)};i(.1,0,.42,1.12,0,.16,d.stoneLight),i(.06,0,.46,.1,0,.2,d.stoneLight),i(.42,.8,1,1.12,0,.16,d.stoneLight),i(0,1.12,1,1.2,0,.26,`#3f2818`,`wood`),i(.42,0,1,.8,0,.015,`#14110f`,`paint`),i(.2,0,1,.045,0,.5,`#3a3936`,`concrete`),i(.6,.05,1,.14,.04,.2,d.ink);for(let[e,t,n,r]of[[.66,.15,.08,`#ff5a14`],[.78,.14,.1,`#ff7a22`],[.9,.15,.07,`#e8470e`]])i(e,t,e+.1,t+n,.07,.17,r,`screen`);let[a]=r(.7,.72);for(let[r,i]of[[0,.26],[.09,.34],[.18,.22]])t.shape(new _u(.045,i,8),n.x+a+(e?r:-r),.22+i/2,n.z+.11,`#ff9a3a`,`screen`)},fD={bottle_shelf:sD,mug_shelf:lD,radiator:uD,fireplace_l:dD(!0),fireplace_r:dD(!1),socket:({mesh:e,wall:t})=>{$(e,t,[.42,.3,.575,.387],0,.012,`#e9e7e0`,`enamel`);for(let n of[.455,.53])$(e,t,[n,.325,n+.012,.345],.012,.0135,d.ink);$(e,t,[.45,.362,.47,.378],.012,.018,`#b3261c`,`enamel`)},medicine_cabinet:({mesh:e,wall:t})=>{$(e,t,[.2,1.25,.8,1.95],0,.16,`#e9e7e0`,`enamel`),$(e,t,[.47,1.45,.53,1.75],.16,.165,`#2b7a4b`,`enamel`),$(e,t,[.35,1.57,.65,1.63],.16,.166,`#2b7a4b`,`enamel`)}},pD=3.4,mD=1.35,hD=2.2,gD=`#f1eee6`,_D=.03,vD=new Set([`front_door`,`door_glass`,`door_red`,`door_navy`,`door_pub`]),yD=new Set([`lift_top`,`lift_base`,`train_window_top`,`train_window_base`,`train_door_top`,`train_door_base`,`loo_door`,`lockers`]),bD={bottom:.98,height:1.12},xD={surface:`interior`,color:`#d9d2c0`,skirting:`#e9e5da`},SD=[[`cafe_wall_base`,{surface:`interior`,color:`#ddd5c2`,dado:[`#2c5f61`,1.02,`enamel`],skirting:`#234c4e`}],[`pub_panel_base`,{surface:`interior`,color:`#56302a`,dado:[`#4a2d1c`,1.3,`panels`],skirting:`#2c1a10`}],[`station_wall_base`,{surface:`tiles`,color:`#ffffff`,dado:[`#1d2c48`,.34,`enamel`],skirting:`#55595d`}]],CD=e=>e!==null&&vD.has(e),wD=e=>e!==null&&!CD(e);function TD(e,t,n){return t>0&&n>2&&t<e.width-1&&n<e.height-1&&wD(e.tileAt(`walls`,t,n))}function ED(e,t,{surface:n,color:r,dado:i,skirting:a}){let o=(e,n,r=0)=>{let i=(e,n)=>[t.x+t.along[0]*e-t.along[1]*r,n,t.z+t.along[1]*e+t.along[0]*r];return[i(0,e),i(1,e),i(1,n),i(0,n)]};if(e.plainQuad(o(i?.[1]??0,pD),r,n),i){let[n,r,s]=i;e.plainQuad(o(0,r),n,s),$(e,t,[0,r-.02,1,r+.035],0,.035,a,`enamel`)}$(e,t,[0,0,1,.13],0,.018,a,`enamel`),$(e,t,[0,3.3,1,pD],0,.06,`#d9d4c7`,`paint`)}function eO(e,t,n,r){let i=fD[n];if(i){i({mesh:e,wall:t,bottom:r?mD:0});return}if(!rx(n))return;let a=yD.has(n),o=a?r?mD:0:r?1.5:bD.bottom,s=a?mD:bD.height,[c,l]=[t.x,t.z+(a?.012:_D)];e.artQuad([[c,o,l],[c+1,o,l],[c+1,o+s,l],[c,o+s,l]],n)}function tO(e,t,n,r,i){let a=(e,n)=>e>=0&&n>=0&&e<t.width&&n<t.height&&t.tileAt(`walls`,e,n)===null;if(a(n,r+1)){let a={x:n,z:r+1,along:[1,0]};e.setFacing(a.along);let o=e=>e!==null&&e!==`unknown`,s=[t.tileAt(`walls`,n,r),t.tileAt(`decoration`,n,r)].filter(o),c=wD(t.tileAt(`walls`,n,r-1))?[t.tileAt(`walls`,n,r-1),t.tileAt(`decoration`,n,r-1)].filter(o):[];c.includes(`wall_window`)?(_w(e,a,[0,.62,1,2],{...hw(`cream`),surface:i.surface,color:i.color,frame:`#e9e5da`,trim:`#e9e5da`},!0),e.plainQuad([[n,0,r+1],[n+1,0,r+1],[n+1,.62,r+1],[n,.62,r+1]],i.color,i.surface),e.plainQuad([[n,2.62,r+1],[n+1,2.62,r+1],[n+1,pD,r+1],[n,pD,r+1]],i.color,i.surface),$(e,a,[0,0,1,.13],0,.018,i.skirting,`enamel`),$(e,a,[0,3.3,1,pD],0,.06,`#d9d4c7`,`paint`)):ED(e,a,i);for(let t of s)uS.has(t)||eO(e,a,t,!1);for(let t of c)!uS.has(t)&&t!==`wall_window`&&eO(e,a,t,!0)}let o=t=>{e.setFacing(t.along),ED(e,t,i)};a(n,r-1)&&o({x:n+1,z:r,along:[-1,0]}),a(n+1,r)&&o({x:n+1,z:r+1,along:[0,-1]}),a(n-1,r)&&o({x:n,z:r,along:[0,1]}),e.setFacing(null),TD(t,n,r)&&e.plainQuad([[n,pD,r+1],[n+1,pD,r+1],[n+1,pD,r],[n,pD,r]],d.wallTop)}function nO(e,t,n,r,{surface:i,color:a}){let o={x:t+1,z:n,along:[-1,0]},s={...hw(`cream`),surface:i,color:a,trim:`#e9e5da`};e.setFacing(o.along),r===`door_glass`?yw(e,o,[0,0,1,hD],s):vw(e,o,[0,0,1,hD],s,`#7d1b17`),e.plainQuad([[t+1,hD,n],[t,hD,n],[t,pD,n],[t+1,pD,n]],a,i),e.setFacing(null)}var rO=2.2,iO=.1,aO=10,oO=3,sO=260;function cO(e,t,n,r){if(t===`unknown`||!cS.has(t))return!1;let i=e.tileAt(`decoration`,n,r-1);return wD(e.tileAt(`walls`,n,r+1))||i!==null&&i!==`unknown`&&lS.has(i)}function lO(e,t,n,r){let i=t?.slice(0,-2);return t?.endsWith(`_l`)&&e.tileAt(`decoration`,n+1,r)===`${i}_r`?{x:n,z:r,wide:2}:t?.endsWith(`_r`)&&e.tileAt(`decoration`,n-1,r)===`${i}_l`?{x:n-1,z:r,wide:2}:{x:n,z:r,wide:1}}var uO=`
float hash21(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise2(vec2 p) {
  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash21(i), hash21(i + vec2(1, 0)), f.x), mix(hash21(i + vec2(0, 1)), hash21(i + vec2(1, 1)), f.x), f.y);
}
float fbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * noise2(p); p = p * 2.03 + 17.1; a *= 0.5; } return s; }
`,dO=`
uniform float windTime;
vec2 windAt(vec2 place) {
  float gust = 0.55 + 0.45 * sin(dot(place, vec2(0.11, 0.07)) - windTime * 0.9) * sin(windTime * 0.23 + place.y * 0.03);
  float flutter = sin(windTime * 2.6 + place.x * 1.3 + place.y * 0.9) * 0.35;
  return vec2(0.86, 0.5) * (gust + flutter * gust);
}
`,fO=`
uniform sampler2D groundMap;
uniform vec2 groundSize;
const int GRASS = 0, PATH = 1, PAVING = 2, COBBLE = 3, ROAD = 4, SOIL = 5, LAWN = 6, PITCH = 7;
ivec2 groundAt(vec2 p) {
  ivec2 tile = ivec2(floor(p));
  if (tile.y < 0 || tile.y >= int(groundSize.y)) return ivec2(GRASS, 0);
  // Đường và vỉa hè chạy tiếp ra ngoài rìa map.
  tile.x = clamp(tile.x, 0, int(groundSize.x) - 1);
  return ivec2(texelFetch(groundMap, tile, 0).rg * 255.0 + 0.5);
}
vec3 grassTint(vec2 p, int kind) {
  float thirst = smoothstep(0.42, 0.72, fbm(p * 0.13)) * 0.5 + smoothstep(0.55, 0.9, noise2(p * 2.7)) * 0.16;
  float mown = 1.0;
  if (kind != GRASS) { thirst *= 0.4; mown = mod(floor(p.x), 2.0) < 0.5 ? 1.14 : 0.88; }
  return mix(vec3(0.052, 0.098, 0.019), vec3(0.135, 0.128, 0.043), thirst) * mown;
}
`,pO=`
float heightAt(vec2 p) {
  float t = windTime;
  return noise2(p * 1.3 + vec2(t * 0.22, t * 0.1)) * 0.55 + noise2(p * 3.1 - vec2(t * 0.3, -t * 0.17)) * 0.28 + noise2(p * 7.7 + vec2(t * 0.55, t * 0.4)) * 0.12 + noise2(p * 17.0 - t * 0.6) * 0.05;
}`,mO=class{object;time={value:0};constructor(e){let t=function(e){let t=[];for(let n=0;n<e.height;n+=1)for(let r=0;r<e.width;r+=1){if(!CS(e.tileAt(`ground`,r,n)))continue;let[i,a]=[r===0?-420:r,r===e.width-1?e.width+420:r+1];t.push(i,0,n,i,0,n+1,a,0,n+1,i,0,n,a,0,n+1,a,0,n)}if(t.length===0)return null;let n=new ls;return n.setAttribute(`position`,new J(t,3)),n.translate(0,pS,0),n}(e);if(!t){this.object=null;return}t.computeVertexNormals();let n=new lp({color:`#232a1a`,roughness:.04,metalness:0,transparent:!0,depthWrite:!1,envMapIntensity:1});n.onBeforeCompile=e=>{e.uniforms.windTime=this.time,e.vertexShader=`varying vec3 vPlace;
${e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
vPlace = position;`)}`,e.fragmentShader=`varying vec3 vPlace;
uniform float windTime;
${uO}${pO}
${e.fragmentShader.replace(`#include <normal_fragment_maps>`,`
          vec2 p = vPlace.xz; float e = 0.03, distanceTo = length(vViewPosition);
          float h = heightAt(p);
          vec2 slope = vec2(heightAt(p + vec2(e, 0.0)) - h, heightAt(p + vec2(0.0, e)) - h) / e;
          vec3 wave = normalize(vec3(-slope.x, 11.0 + distanceTo * 0.5, -slope.y));
          normal = normalize((viewMatrix * vec4(wave, 0.0)).xyz);`).replace(`#include <opaque_fragment>`,`
          float grazing = pow(1.0 - saturate(dot(normalize(vViewPosition), normal)), 4.0);
          diffuseColor.a = mix(0.72, 0.98, grazing);
          // Cây và nhà quanh bờ che chân trời, nên bóng trời ở góc rất chếch tối lại.
          outgoingLight *= mix(1.0, 0.62, smoothstep(0.35, 0.95, grazing));
          #include <opaque_fragment>`)}`},this.object=new al(t,n),this.object.receiveShadow=!0,this.object.renderOrder=2}update(e){this.time.value=e}dispose(){this.object?.geometry.dispose(),this.object?.material.dispose()}},hO={height:2.55,spacing:4.5,reach:7.5,day:2.2,evening:9},gO=class{object=new na;spots;lights;constructor(e,t){let n=Math.max(1,Math.round((e.width-2)/hO.spacing)),r=Math.max(1,Math.round((e.height-4)/hO.spacing));this.spots=Array.from({length:n*r},(t,i)=>({x:1+(i%n+.5)/n*(e.width-2),y:3+(Math.floor(i/n)+.5)/r*(e.height-4)})).filter(({x:t,y:n})=>e.tileAt(`walls`,Math.floor(t),Math.floor(n))===null),this.lights=this.spots.slice(0,t).map(()=>new bm(`#ffbf7d`,1,hO.reach,1.7)),this.lights.length>0&&this.object.add(...this.lights)}update(e,{lamps:t}){let n=this.spots.toSorted((t,n)=>Math.hypot(t.x-e.x,t.y-e.y)-Math.hypot(n.x-e.x,n.y-e.y));this.lights.forEach((e,r)=>{let{x:i,y:a}=n[r];e.position.set(i,hO.height,a),e.intensity=ar.lerp(hO.day,hO.evening,t)})}},_O=1.38,vO={figure:`wilson`,skin:`#ffffff`,hair:`#ffffff`,hasLongHair:!1,top:`#ffffff`,topDark:`#ffffff`,trousers:`#ffffff`,accent:`#ffffff`,bag:null,height:1.16},yO=1.75,bO=2.2,xO=new _s(new U(0,1,0),0),SO=.3,CO=.5,wO=-.9,TO=.9,EO=class{map;studio;object=new na;model;markers;population;scenery=new na;signs;plants;water;roomLamps;statues;ambience;constructor(e,t,n,r,i){this.map=e,this.studio=n,this.model=function(e){let t=new rD,n=e.kind===`overworld`,r=n?e.objects.labels.map(aT):[],i=(e,t)=>r.some(n=>oT(n,e,t)),a=new Map;(function(e,t){t.kind===`overworld`?function(e,t){let{width:n,height:r}=t;for(let i=0;i<r;i+=1){let r=0,a=e=>{let n=t.tileAt(`ground`,e,i);return CS(n)?null:TS(n)?-.1:0};for(let t=1;t<=n;t+=1){let o=a(r);if(t<n&&a(t)===o)continue;let[s,c]=[r===0?-420:r,t===n?n+420:t];o===null?(r===0||t===n)&&e.plainQuad(eC(s,c,i,i+1,mS),`#6f6a52`,`concrete`):e.plainQuad(eC(s,c,i,i+1,o),`#ffffff`,`ground`),r=t}for(let r=0;r<n;r+=1){let n=t.tileAt(`ground`,r,i);CS(n)?nC(e,t,r,i):n===`kerb_bottom`||n===`kerb_top`?rC(e,r,i,n):TS(n)&&iC(e,t,r,i)}for(let[r,a,o]of[[0,-420,0],[n-1,n,n+420]]){let n=t.tileAt(`ground`,r,i);(n===`kerb_bottom`||n===`kerb_top`)&&e.box(a,-.1,n===`kerb_bottom`?i+1-vS.width:i,o-a,fS+vS.lift,vS.width,d.kerb),CS(n)&&(CS(t.tileAt(`ground`,r,i-1))||e.plainQuad([[a,mS,i+hS],[o,mS,i+hS],[o,0,i],[a,0,i]],`#ffffff`,`soil`),CS(t.tileAt(`ground`,r,i+1))||e.plainQuad([[o,mS,i+1-hS],[a,mS,i+1-hS],[a,0,i+1],[o,0,i+1]],`#ffffff`,`soil`))}}e.plainQuad(eC(-420,n+420,-420,0,0),`#ffffff`,`ground`),e.plainQuad(eC(-420,n+420,r,r+420,0),`#ffffff`,`ground`)}(e,t):function(e,t){for(let n=0;n<t.height;n+=1){let r=0;for(let i=1;i<=t.width;i+=1){let a=t.tileAt(`ground`,r,n);if(i<t.width&&t.tileAt(`ground`,i,n)===a)continue;let[o,s]=(a&&SS[a])??[`concrete`,`#8d8a82`];e.plainQuad(eC(r,i,n,n+1,0),s,o),a===`platform_edge`&&(e.box(r,0,n,i-r,.006,.18,`#d8d5cb`,`concrete`),e.box(r,0,n+.38,i-r,.008,.12,d.yellow)),r=i}}}(e,t);for(let n=0;n<t.height;n+=1)for(let r=0;r<t.width;r+=1){let i=t.tileAt(`decoration`,r,n);i&&i!==`unknown`&&dS.has(i)&&rx(i)&&e.artQuad(eC(r+.06,r+.94,n+.16,n+.86,_S),i,[1,3,15,14])}})(t,e),n?(function(e,t){let{width:n,height:r}=t;for(let i=0;i<sO;i+=1){let a=i*2.399963,o=1.1+(i*.618034%1)**1.6*1.9,s=n/2+Math.cos(a)*(n/2+5)*o,c=r/2+Math.sin(a)*(r/2+6)*o,l=s<-3||c<-3||s>n+2||c>r+2,u=t.tileAt(`ground`,s<0?0:n-1,Math.floor(c)),d=(s<0||s>n)&&c>-2&&c<r+2&&u!==null&&!u.startsWith(`grass`);l&&!d&&e.plant(i%9==0?`oak`:`tree`,s,c)}}(t,e),r.forEach(n=>function(e,t,n){let{x:r,z:i,width:a}=n,o=i+Cw,s=rT(t.tileAt(`walls`,r,i+3),`brick`),c={x:r,z:o,along:[1,0]},l=hw(s);e.setFacing(c.along);let u=Array.from({length:a},(e,n)=>rT(t.tileAt(`walls`,r+n,i+5),s)).find(e=>lT[e]),f=(u&&uT[u])??`hall`;for(let n=0;n<a;n+=1){let a=rT(t.tileAt(`walls`,r+n,i+5),s);yT(e,a,s,c,n,f),a===`column_stone`&&_T(e,r+n,o,Tw);let u=rT(t.tileAt(`walls`,r+n,i+3),s),d=[n,Ew,1,eT];u.endsWith(`_window`)?_w(e,c,d,hw(u),!0):u===`glass_wall`?xw(e,c,d):Sw(e,c,d,l)}let p=rT(t.tileAt(`walls`,r+1,i+4),`fascia_stone`),m=p===`fascia_stone`,h=dT[p]??d.stoneLight,g=m?void 0:`enamel`;if($(e,c,[0,Tw,a,Ew],-.05,.06,h,g),$(e,c,[-.05,2.93,a+.05,3.05],0,.16,h,g),!m)for(let t of[0,a-.18])$(e,c,[t,2.19,t+.18,2.95],0,.13,h,g);{let t=e,{x:r,z:i,width:a,eaves:o}=n,c=hw(s),l=s===`glass_wall`,u=[{from:0,to:Ew,isUpper:!1},...Array.from({length:Math.round((o-Ew)/eT)},(e,t)=>({from:Ew+t*eT,to:Ew+(t+1)*eT,isUpper:t>0}))],d=[[{x:r+a,z:i,along:[-1,0]},a,!1],[{x:r+a,z:i+Cw,along:[0,-1]},Cw,!1],[{x:r,z:i,along:[0,1]},Cw,!1],[{x:r,z:i+Cw,along:[1,0]},a,!0]];for(let[e,n,r]of d){t.setFacing(e.along);for(let{from:i,to:a,isUpper:o}of u){if(r&&!o)continue;let s=0,u=n=>{n>s&&Sw(t,e,[s,i,n-s,a-i],c)};for(let o=0;o<n;o+=1)l?(xw(t,e,[o,i,1,a-i]),s=o+1):vT(o)&&(u(o),_w(t,e,[o,i,1,Math.min(a-i,2.25)],c,r),a-i>2.25&&Sw(t,e,[o,i+eT+.25,1,a-i-eT-.25],c),s=o+1);u(n)}}if(!l)for(let[e,n]of d)t.setFacing(e.along),$(t,e,[-.03,2.98,n+.03,3.1],0,.05,c.trim);t.setFacing(null)}let _=iT(t.tileAt(`walls`,r+1,i+1));_===`flat`?fT(e,n):gT(e,n,_,s),n.hasTower&&mT(e,n,s)}(t,e,n))):function(e,t){let n=function(e){for(let[t,n]of SD)for(let r=0;r<e.height;r+=1)for(let i=0;i<e.width;i+=1)if(e.tileAt(`walls`,i,r)===t)return n;return xD}(t),[r,i]=[t.width,t.height];e.plainQuad([[0,pD,0],[r,pD,0],[r,pD,i],[0,pD,i]],gD,`interior`);for(let r=0;r<t.height;r+=1)for(let i=0;i<t.width;i+=1){let a=t.tileAt(`walls`,i,r);a&&a!==`unknown`&&CD(a)?nO(e,i,r,a,n):wD(a)&&tO(e,t,i,r,n)}}(t,e);for(let r=0;r<e.height;r+=1)for(let o=0;o<e.width;o+=1){let s=e.tileAt(`walls`,o,r),c=e.tileAt(`decoration`,o,r),l=n&&s!==null&&!i(o,r);if(!l&&(!c||wD(s)||c!==`unknown`&&dS.has(c)))continue;let u=l?s:c,d=ES(e,o+.5,r+.5),f=new iD(t,o,r,u!==null&&cO(e,u,o,r),d),p=t.vertexCount;(u&&u!==`unknown`?aS[u]??sS(u):sS(null))(f),f.hidesWhole&&t.setProp(p,Math.max(0,d+f.height),lO(e,u,o,r)),a.set(`${o},${r}`,f.height)}return{geometries:t.buildChunks(aO),plants:t.plants,heightOf:t=>{let r=0,o=!1;for(let s=t.y;s<t.y+t.height;s+=1)for(let c=t.x;c<t.x+t.width;c+=1)r=Math.max(r,a.get(`${c},${s}`)??0),o||=i(c,s)||!n&&wD(e.tileAt(`walls`,c,s));return Math.min(r,oO)||(o?rO:iO)},isTall:(t,r)=>n?i(t,r):TD(e,t,r)}}(e),this.population=t;for(let e of this.model.geometries){let t=e.userData.isGround===!0,r=new al(e,t?n.scenery.groundMaterial:n.scenery.material);r.customDepthMaterial=n.scenery.depth,r.renderOrder=t?CO:0,r.castShadow=!t,r.receiveShadow=!0,e.computeBoundingSphere(),this.scenery.add(r)}this.signs=e.kind===`overworld`?e.objects.labels.map(TT):[],this.ambience=e.kind===`overworld`?new sE(e,n.lightCount):null,this.plants=n.foliage.plant(this.model.plants,e),this.roomLamps=e.kind===`overworld`?null:new gO(e,n.lightCount),this.statues=function(e,t){let n=new na,r=new lp({color:`#4c5a47`,metalness:.72,roughness:.42,side:2,shadowSide:0}),i=[];for(let a=0;a<e.height;a+=1)for(let o=0;o<e.width;o+=1){if(e.tileAt(`decoration`,o,a)!==`statue_base`)continue;let s=new g8(vO,0,3,t);s.setDoing({pose:`read`,seat:null});for(let e=0;e<40;e+=1)s.update(.05,0);s.moveTo(o+.5,a+.5,_O),s.object.traverse(e=>{e instanceof al&&(e.material=r,e.castShadow=!0,e.receiveShadow=!0)}),i.push(s),n.add(s.object)}return{object:n,dispose:()=>{i.forEach(e=>e.dispose()),r.dispose()}}}(e,r),this.water=e.kind===`overworld`?new mO(e):null,this.markers=new hE(this.props,e.objects.warps,e=>this.markerPlace(e),i),this.object.add(this.scenery,this.plants.object,this.statues.object,...this.signs,t.object,this.markers.object),this.ambience&&this.object.add(this.ambience.object),this.roomLamps&&this.object.add(this.roomLamps.object),this.water?.object&&this.object.add(this.water.object)}replant(){this.object.remove(this.plants.object),this.plants.dispose(),this.plants=this.studio.foliage.plant(this.model.plants,this.map),this.object.add(this.plants.object)}get props(){return this.map.objects.interactables.filter(({target:e})=>e.kind===`prop`)}get interactables(){return[...this.population.interactables,...this.props]}isBlocked(e,t){return this.map.isBlocked(e,t)||this.population.isOccupied(e,t)}heightOf({target:e,area:t}){return e.kind===`npc`?yO:this.model.heightOf(t)}markerPlace(e){let{x:t,y:n,width:r,height:i}=e.area,a=this.map.tileAt(`walls`,t,n+i-1)!==null;return{x:t+r/2,y:this.heightOf(e),z:a?n+i+.15:n+i/2}}pick(e,t){let{ray:n}=e,r=({x:e,y:t,width:r,height:i},a)=>{let o=new Ea(new U(e,0,t),new U(e+r,a,t+i)),s=n.intersectBox(o,new U);return s?s.distanceTo(n.origin):1/0},i=[...this.markers.pick(n),...this.interactables.map(e=>({distance:r(e.area,this.heightOf(e)),picked:{kind:`item`,item:e}})),...this.map.objects.warps.map(e=>({distance:r(e.area,bO),picked:{kind:`door`,warp:e}}))].filter(({distance:e})=>Number.isFinite(e)).toSorted((e,t)=>e.distance-t.distance)[0],a=e.intersectObject(this.scenery,!0).find(({point:e,face:n,object:r})=>{if(!n)return!0;let{geometry:i}=r,a=i.getAttribute(`cell`);return n.normal.y>wO&&!t(e,{top:i.getAttribute(`color`).getW(n.a),cell:{x:a.getX(n.a),z:a.getY(n.a),wide:a.getZ(n.a)}})});if(i&&i.distance<=(a?.distance??1/0)+SO)return i.picked;let o=a?.point??n.intersectPlane(xO,new U);return o?{kind:`ground`,x:o.x,y:o.z}:null}update(e){this.ambience?.update(e.time,e.player,e.light),this.population.update(e);for(let{character:t}of this.population.everyone)t.setFar(t.object.position.distanceTo(e.camera)>this.studio.personDetail);this.plants.update(e.camera);for(let t of this.model.geometries)lE(t,e.camera,this.studio.pixelsPerTile);this.water?.update(e.time),this.roomLamps?.update(e.player,e.light);for(let{material:t}of this.signs)t.emissiveIntensity=e.light.lamps*TO;this.markers.setPeople(this.population.talkable.map(({interactable:e,position:t,character:n})=>({item:e,place:{x:t.x,y:n.headHeight,z:t.y}}))),this.markers.update(e.seconds,e.player,e.camera)}zoneAt(e,t){return this.map.objects.zones.find(({area:n})=>m(n,{x:e,y:t}))?.zoneId??null}dispose(){this.model.geometries.forEach(e=>e.dispose()),this.markers.dispose(),this.ambience?.dispose(),this.water?.dispose(),this.plants.dispose(),this.statues.dispose(),this.population.dispose();for(let{geometry:e,material:t}of this.signs)e.dispose(),t.map?.dispose(),t.dispose()}},ek=new K,tk=new K,nk=new U,rk=new U,ik=new U,ak=[new U,new U,new U,new U],ok=[new U,new U,new U,new U],sk=[new U,new U,new U,new U,new U,new U,new U,new U],ck=2,lk=.1,uk=class extends um{constructor(){super(new xm(-5,5,5,-5,.5,500)),this.isSunLightShadow=!0,this.mapSize.set(1024,1024),this._cameras=[],this._matrices=[],this._frustums=[],this._cascadeSplits=[,,,].fill(0),this._cascadeData=[],this._viewportCount=ck,this._frameExtents.set(2,1);for(let e=0;e<ck;e++)this._cameras.push(new xm),this._matrices.push(new K),this._frustums.push(new su),this._cascadeData.push(new Sr);for(;this._viewports.length<ck;)this._viewports.push(new Sr)}getCamera(e=0){return this._cameras[e]}getMatrix(e=0){return this._matrices[e]}getFrustum(e=0){return this._frustums[e]}updateMatrices(e,t){if(t===void 0)return;let n=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.x),r=Math.min(.25,(Math.ceil(this.radius)+1)/this.mapSize.y);for(let e=0;e<ck;e++)this._viewports[e].set(e+n,r,1-2*n,1-2*r);let i=this.mapSize.x*(1-2*n),a=this.mapSize.y*(1-2*r),o=Math.min(i,a),s=this.camera,c=t.near,l=Math.max(c+1e-6,Math.min(s.far,t.far)),u=this._cascadeSplits;u[0]=c;for(let e=1;e<ck;e++){let t=e/ck,n=c+(l-c)*t,r=c>0?c*(l/c)**+t:n;u[e]=(n+r)*.5}u[ck]=l,nk.setFromMatrixPosition(e.matrixWorld).negate().normalize(),rk.set(0,1,0),Math.abs(rk.dot(nk))>.99&&rk.set(0,0,1),ek.lookAt(ik.set(0,0,0),nk,rk),tk.copy(ek).transpose().multiply(t.matrixWorld);let d=t.reversedDepth?1:t.coordinateSystem===2001?0:-1,f=t.projectionMatrixInverse,p=-1/0;for(let e=0;e<4;e++){let n=e===0||e===1?1:-1,r=e===0||e===3?1:-1,i=ak[e].set(n,r,d).applyMatrix4(f),a=ok[e];t.isPerspectiveCamera===!0?a.copy(i).multiplyScalar(l/c):a.set(i.x,i.y,-l),i.applyMatrix4(tk),a.applyMatrix4(tk),p=Math.max(p,i.z,a.z)}p+=l;let m=s.near;for(let e=0;e<ck;e++){let t=e===0?u[0]:this._cascadeData[e-1].z,n=u[e+1],r=n-lk*(n-u[e]);this._cascadeData[e].set(e===0?-1e10:t,n,r,0);let d=(t-c)/(l-c),f=(n-c)/(l-c);ik.set(0,0,0);for(let e=0;e<4;e++)sk[e*2].lerpVectors(ak[e],ok[e],d),sk[e*2+1].lerpVectors(ak[e],ok[e],f),ik.add(sk[e*2]).add(sk[e*2+1]);ik.multiplyScalar(1/8);let h=0,g=1/0;for(let e=0;e<8;e++)h=Math.max(h,sk[e].distanceToSquared(ik)),g=Math.min(g,sk[e].z);let _=Math.sqrt(h);if(o>1){_/=1-1/o;let e=2*_/i,t=2*_/a;ik.x=Math.round(ik.x/e)*e,ik.y=Math.round(ik.y/t)*t}ik.z=p+m,ik.applyMatrix4(ek);let v=this._cameras[e];v.position.copy(ik),v.quaternion.setFromRotationMatrix(ek),v.left=-_,v.right=_,v.top=_,v.bottom=-_,v.near=m,v.far=p-g+2*m,v.coordinateSystem=s.coordinateSystem,v._reversedDepth=s.reversedDepth,v.updateProjectionMatrix(),v.updateMatrixWorld(),this._updateMatrix(v,this._matrices[e],this._frustums[e],this._viewports[e])}}},dk=class extends om{constructor(e,t){super(e,t),this.isSunLight=!0,this.type=`SunLight`,this.position.copy(ta.DEFAULT_UP),this.updateMatrix(),this.shadow=new uk}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t}},fk=e=>[1,3,5].map(t=>Number.parseInt(e.slice(t,t+2),16)/255),pk={sky:fk(`#2b3550`),zenith:fk(`#0c1226`),sun:fk(`#a9bbe8`),sunIntensity:.12,ambient:fk(`#8b9cd6`),ambientIntensity:1,lamps:1},mk={sky:fk(`#c6d3dc`),zenith:fk(`#4f7fb4`),sun:fk(`#ffdcae`),sunIntensity:2.3,ambient:fk(`#ffffff`),ambientIntensity:1.05,lamps:0},hk={...mk,sky:fk(`#c3d5e2`),zenith:fk(`#3f74b2`),sun:fk(`#ffecd0`),sunIntensity:2.5},gk=[{hour:0,...pk},{hour:5,...pk},{hour:6.5,sky:fk(`#e8b795`),zenith:fk(`#5d7299`),sun:fk(`#ffae72`),sunIntensity:1.1,ambient:fk(`#e6cfe0`),ambientIntensity:1,lamps:.5},{hour:8.5,...mk},{hour:12,...hk},{hour:15,...hk},{hour:16.5,...mk},{hour:18.7,sky:fk(`#eeb187`),zenith:fk(`#5a759f`),sun:fk(`#ff9f5a`),sunIntensity:1.8,ambient:fk(`#ecc9c0`),ambientIntensity:1,lamps:.3},{hour:20.5,sky:fk(`#675a78`),zenith:fk(`#232c52`),sun:fk(`#b0a0dd`),sunIntensity:.16,ambient:fk(`#a9a3d6`),ambientIntensity:1,lamps:1},{hour:22,...pk},{hour:24,...pk}],_k=(e,t,n)=>e+(t-e)*n,vk=(e,t,n)=>[_k(e[0],t[0],n),_k(e[1],t[1],n),_k(e[2],t[2],n)],yk=800,bk=.12,xk=.006,Sk=`
uniform vec3 zenith, horizon, sunColor, sunDirection;
uniform float night, cloudTime, hasDisc;
varying vec3 vRay;
${uO}
float fbm6(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 6; i++) { s += a * noise2(p); p = mat2(1.62, 1.18, -1.18, 1.62) * p + 3.1; a *= 0.5; } return s; }
float cloudAt(vec2 p) {
  float shape = fbm6(p * 0.55 + vec2(fbm(p * 0.9), fbm(p * 0.9 + 8.0)) * 0.55);
  return smoothstep(0.47, 0.78, shape);
}
const float RIDGE_TOP = 0.1;
/** Sống đồi sau thị trấn: ba lớp rừng, càng xa càng nhạt vào không khí. */
float ridge(float turn, float seed, float high) { return high * (0.35 + 0.65 * fbm(vec2(cos(turn), sin(turn)) * 3.1 + seed)) + high * 0.05 * noise2(vec2(turn * 160.0, seed)); }
vec3 skyAt(vec3 ray) {
  float up = max(ray.y, 0.0), toSun = max(dot(ray, sunDirection), 0.0);
  vec3 color = mix(horizon, zenith, pow(up, 0.42));
  color += horizon * 0.22 * exp(-up * 14.0);
  color += sunColor * (pow(toSun, 6.0) * 0.16 + pow(toSun, 60.0) * 0.28) * (1.0 - night);
  if (hasDisc > 0.5) color += sunColor * smoothstep(0.99972, 0.99988, toSun) * mix(40.0, 3.0, night);
  float stars = step(0.9985, hash21(floor(vec2(atan(ray.z, ray.x) * 260.0, ray.y * 330.0)))) * smoothstep(0.08, 0.35, up);
  color += vec3(0.5, 0.55, 0.62) * stars * smoothstep(0.75, 1.0, night);
  if (ray.y > 0.012) {
    vec2 p = ray.xz / (ray.y + 0.11) * 1.15 + vec2(cloudTime, cloudTime * 0.4);
    float thick = cloudAt(p);
    if (thick > 0.002) {
      float ahead = cloudAt(p + sunDirection.xz * 0.16);
      float lit = exp(-ahead * 1.35) * 0.9 + 0.1;
      vec3 shade = mix(horizon, zenith, 0.35) * 0.72;
      vec3 cloud = shade + sunColor * lit * (0.3 + 0.35 * pow(toSun, 5.0)) * mix(1.0, 0.2, night);
      color = mix(color, cloud, min(thick * 1.25, 0.94) * smoothstep(0.012, 0.16, ray.y));
    }
  }
  // Dãy đồi chỉ cao tới chừng này, phía trên thì khỏi tính.
  if (ray.y < RIDGE_TOP) {
    float turn = atan(ray.z, ray.x), high = ray.y;
    vec3 wood = mix(vec3(0.045, 0.06, 0.03), vec3(0.075, 0.07, 0.03), noise2(vec2(turn * 90.0, high * 900.0))) * (sunColor * 0.9 + zenith);
    color = mix(color, mix(wood, horizon, 0.84), smoothstep(0.0012, 0.0, high - ridge(turn, 1.0, 0.085)));
    color = mix(color, mix(wood, horizon, 0.7), smoothstep(0.0012, 0.0, high - ridge(turn, 9.0, 0.06)));
    color = mix(color, mix(wood, horizon, 0.5), smoothstep(0.0012, 0.0, high - ridge(turn, 23.0, 0.036)));
  }
  // Nửa dưới là đất hắt ngược lên, cho mặt dưới của mọi vật.
  vec3 earth = vec3(0.105, 0.1, 0.06) * (sunColor * max(sunDirection.y, 0.0) * 1.2 + zenith * 1.1 + horizon * 0.5);
  return mix(color, hasDisc > 0.5 ? horizon : earth, smoothstep(0.0, -0.03, ray.y));
}
void main() {
  gl_FragColor = vec4(skyAt(normalize(vRay)), 1.0);
}
`,Ck=`
varying vec3 vRay;
void main() {
  vRay = position;
  gl_Position = projectionMatrix * vec4(mat3(viewMatrix) * position, 1.0);
  gl_Position.z = gl_Position.w * 0.999999;
}
`,wk={day:1.12,night:.16},Tk=([e,t,n],r)=>new q().setRGB(e,t,n,sn).multiplyScalar(r),Ek=class{object;air=new q;uniforms={zenith:{value:new q},horizon:{value:new q},sunColor:{value:new q},sunDirection:{value:new U(0,1,0)},night:{value:0},cloudTime:{value:0},hasDisc:{value:1}};generator;bounce=new da;target=null;capturedAt=NaN;constructor(e){this.generator=new _g(e);let t={vertexShader:Ck,fragmentShader:Sk,side:1,depthWrite:!1,fog:!1,toneMapped:!1};this.object=new al(new wf(yk,32,16),new sp({...t,uniforms:this.uniforms})),this.object.frustumCulled=!1,this.object.renderOrder=1,this.bounce.add(new al(this.object.geometry,new sp({...t,uniforms:{...this.uniforms,hasDisc:{value:0}}})))}get environment(){return this.target?.texture??null}update(e,t,n,r){let{uniforms:i}=this,a=ar.lerp(wk.day,wk.night,n.lamps);if(i.horizon.value.copy(Tk(n.sky,a)),i.zenith.value.copy(Tk(n.zenith,a)),i.sunColor.value.copy(Tk(n.sun,n.sunIntensity)),i.sunDirection.value.set(r.x,r.y,r.z).normalize(),i.night.value=n.lamps,i.cloudTime.value=t*xk,this.air.copy(i.horizon.value).multiplyScalar(.96),Math.abs(e-this.capturedAt)<bk)return;this.capturedAt=e;let o=this.generator.fromScene(this.bounce,0,1,yk*2);this.target?.dispose(),this.target=o}dispose(){this.target?.dispose(),this.generator.dispose(),this.object.geometry.dispose(),this.object.material.dispose();for(let e of this.bounce.children)e.material.dispose()}},eA=4,tA={bias:-3e-4,normalBias:.055,radius:2.6,outdoors:75,indoors:26},nA={sun:new U(5,5.2,9),power:7,glow:.58},rA=new q(`#ffc98f`),iA=.0046,aA=5,oA=`varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,sA=`
uniform sampler2D tDepth;
uniform vec2 clip;
uniform vec2 tangent;
uniform vec2 sharp;
float distanceAt(vec2 uv) { float z = textureLod(tDepth, uv, 0.0).r; return clip.x * clip.y / (clip.y - z * (clip.y - clip.x)); }
vec3 placeAt(vec2 uv) { uv = (floor(uv / sharp + 0.25) + 0.5) * sharp; float d = distanceAt(uv); return vec3((uv * 2.0 - 1.0) * tangent * d, -d); }
`,cA=`
varying vec2 vUv;
uniform vec2 texel;
${sA}
void main() {
  vec3 p = placeAt(vUv);
  if (-p.z > 90.0) { gl_FragColor = vec4(1.0); return; }
  vec3 right = placeAt(vUv + vec2(texel.x, 0.0)) - p, left = p - placeAt(vUv - vec2(texel.x, 0.0));
  vec3 up = placeAt(vUv + vec2(0.0, texel.y)) - p, down = p - placeAt(vUv - vec2(0.0, texel.y));
  vec3 n = normalize(cross(abs(right.z) < abs(left.z) ? right : left, abs(up.z) < abs(down.z) ? up : down));
  // Mẫu xoay lặp mỗi 4x4 điểm, và lượt làm mịn lấy đúng 4x4 điểm, nên không còn vệt ô lưới.
  ivec2 cell = ivec2(gl_FragCoord.xy) & 3;
  float turn = float((cell.x * 5 + cell.y * 7) & 15) / 16.0 * 0.7854;
  float jump = float((cell.x * 3 + cell.y * 9 + (cell.x ^ cell.y) * 5) & 15) / 16.0;
  float closed = 0.0;
  const float REACH = 0.75;
  float size = min(REACH / (-p.z * tangent.y * 2.0), 0.22);
  for (int i = 0; i < 4; i++) {
    float angle = turn + float(i) * 0.7854;
    vec2 way = vec2(cos(angle), sin(angle)) * size * vec2(tangent.y / tangent.x, 1.0);
    for (int side = -1; side <= 1; side += 2) {
      float peak = 0.0;
      for (int j = 0; j < 4; j++) {
        float t = (float(j) + 0.3 + jump * 0.7) / 4.0;
        vec3 v = placeAt(vUv + way * float(side) * t * t) - p;
        float d = length(v);
        float seen = dot(v, n) / (d + 1e-4) - 0.11;
        peak = max(peak, seen * (1.0 - smoothstep(REACH * 0.35, REACH, d)));
      }
      closed += peak;
    }
  }
  gl_FragColor = vec4(mix(clamp(1.0 - closed / 8.0 * 1.7, 0.0, 1.0), 1.0, smoothstep(50.0, 90.0, -p.z)), -p.z, 0.0, 1.0);
}
`,lA=`
varying vec2 vUv;
uniform sampler2D tColor, tShade, tBloom, tSoft;
uniform float exposure, shadeAmount, bloomAmount, focus, blur, grainTime, warmth, crisp;
uniform vec2 texel;
${sA}
#include <tonemapping_pars_fragment>
vec3 sceneAt(vec2 uv) { return min(textureLod(tColor, uv, 0.0).rgb, vec3(60.0)); }
void main() {
  vec3 color = sceneAt(vUv);
  // Cảnh vẽ nhỏ rồi phóng lên thì làm nét lại theo bốn điểm bên cạnh, không vượt quá chúng nên không sinh viền trắng.
  if (crisp > 0.0) {
    vec3 a = sceneAt(vUv + vec2(texel.x, 0.0)), b = sceneAt(vUv - vec2(texel.x, 0.0)), c = sceneAt(vUv + vec2(0.0, texel.y)), d = sceneAt(vUv - vec2(0.0, texel.y));
    vec3 low = min(color, min(min(a, b), min(c, d))), high = max(color, max(max(a, b), max(c, d)));
    color = clamp(color + (color - (a + b + c + d) * 0.25) * crisp, low, high);
  }
  float away = distanceAt(vUv);
  if (blur > 0.001) {
    float coc = clamp(abs(away - focus) / away * 1.5 - 0.1, 0.0, 1.0) * blur;
    vec3 sum = color; float weight = 1.0;
    for (int i = 1; i < 28; i++) {
      float r = sqrt(float(i) / 28.0), a = float(i) * 2.39996;
      vec2 at = vUv + vec2(cos(a), sin(a)) * r * coc * 14.0 * texel;
      float d = distanceAt(at);
      // Người ở tiền cảnh không được lem màu ra hậu cảnh.
      float w = d > focus * 1.12 || coc < 0.02 ? 1.0 : 0.0;
      sum += sceneAt(at) * w; weight += w;
    }
    color = mix(color, sum / weight, smoothstep(0.0, 0.12, coc));
  }
  float shade = mix(1.0, texture2D(tShade, vUv).r, shadeAmount);
  float glare = dot(color, vec3(0.2126, 0.7152, 0.0722));
  // Chỗ đang được nắng rọi thẳng ít bị góc khuất làm tối hơn; bóng khuất hơi ấm chứ không xám.
  shade = mix(shade, 1.0, smoothstep(0.6, 3.0, glare) * 0.6);
  color *= pow(vec3(shade), vec3(0.94, 1.0, 1.05));
  color += texture2D(tBloom, vUv).rgb * bloomAmount;
  vec2 q = vUv - 0.5;
  color *= 1.0 - dot(q, q) * 0.42;
  color = AgXToneMapping(color * exposure);
  float luma = dot(color, vec3(0.2126, 0.7152, 0.0722));
  color = max(mix(vec3(luma), color, 1.14), 0.0);
  // Đường cong phim: nén nhẹ vùng tối, giữ vùng sáng.
  color = pow(color, vec3(1.16)) * 1.1;
  // Vùng tối ngả lam, vùng sáng ngả vàng; màu đen không bao giờ đen kịt.
  color += vec3(-0.002, 0.0, 0.005) * (1.0 - smoothstep(0.0, 0.25, luma));
  color *= mix(vec3(1.0), vec3(1.035, 1.0, 0.94), smoothstep(0.1, 0.9, luma) * warmth);
  color = color * 0.994 + vec3(0.0024, 0.0026, 0.0032);
  vec4 shown = sRGBTransferOETF(vec4(saturate(color), 1.0));
  float grain = fract(sin(dot(gl_FragCoord.xy + grainTime, vec2(12.9898, 78.233))) * 43758.5453) + fract(sin(dot(gl_FragCoord.xy - grainTime * 1.7, vec2(39.346, 11.135))) * 24634.6345) - 1.0;
  gl_FragColor = vec4(shown.rgb + grain * 0.011 * (1.0 - luma * 0.6), 1.0);
}
`,uA={type:ae,depthBuffer:!1,minFilter:k,magFilter:k},dA=(e,t)=>new sp({vertexShader:oA,fragmentShader:e,uniforms:Object.fromEntries(t.map(e=>[e,{value:null}])),depthTest:!1,depthWrite:!1,toneMapped:!1}),fA=[`tDepth`,`clip`,`tangent`,`sharp`],pA=class{renderer;quad=new al(new Sf(2,2));stage=new da;eye=new mm;shadePass=dA(cA,[...fA,`texel`]);smoothPass=dA(`
varying vec2 vUv;
uniform sampler2D tInput;
uniform vec2 texel;
void main() {
  vec2 middle = texture2D(tInput, vUv).rg;
  float sum = 0.0, weight = 0.0;
  for (int x = -2; x <= 1; x++) for (int y = -2; y <= 1; y++) {
    vec2 s = texelFetch(tInput, clamp(ivec2(gl_FragCoord.xy) + ivec2(x, y), ivec2(0), textureSize(tInput, 0) - 1), 0).rg;
    float w = exp(-abs(s.g - middle.g) * 9.0 / (0.4 + middle.g * 0.12));
    sum += s.r * w; weight += w;
  }
  gl_FragColor = vec4(sum / weight, middle.g, 0.0, 1.0);
}
`,[`tInput`,`texel`]);shrinkPass=dA(`
varying vec2 vUv;
uniform sampler2D tInput;
uniform vec2 texel;
uniform float threshold;
vec3 tap(float x, float y) {
  vec3 c = min(texture2D(tInput, vUv + vec2(x, y) * texel).rgb, vec3(24.0));
  if (threshold <= 0.0) return c;
  float light = max(c.r, max(c.g, c.b));
  // Điểm chói đơn lẻ không được nhấp nháy, nên chia bớt theo độ sáng.
  return c * max(light - threshold, 0.0) / max(light, 1e-3) / (1.0 + light * 0.12);
}
void main() {
  vec3 c = tap(0.0, 0.0) * 4.0 + tap(-1.0, -1.0) + tap(1.0, -1.0) + tap(-1.0, 1.0) + tap(1.0, 1.0);
  c += (tap(-2.0, 0.0) + tap(2.0, 0.0) + tap(0.0, -2.0) + tap(0.0, 2.0)) * 2.0;
  gl_FragColor = vec4(c / 16.0, 1.0);
}
`,[`tInput`,`texel`,`threshold`]);growPass=dA(`
varying vec2 vUv;
uniform sampler2D tInput, tBase;
uniform vec2 texel;
void main() {
  vec3 c = vec3(0.0);
  for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) c += texture2D(tInput, vUv + vec2(float(x), float(y)) * texel).rgb * (x == 0 ? 2.0 : 1.0) * (y == 0 ? 2.0 : 1.0);
  gl_FragColor = vec4(texture2D(tBase, vUv).rgb + c / 16.0, 1.0);
}
`,[`tInput`,`tBase`,`texel`]);developPass=dA(lA,[...fA,`tColor`,`tShade`,`tBloom`,`exposure`,`shadeAmount`,`bloomAmount`,`focus`,`blur`,`grainTime`,`warmth`,`texel`,`toneMappingExposure`,`crisp`]);blank=new vl(new Uint8Array([0,0,0,255]),1,1);settings={samples:4,hasShade:!0,hasBloom:!0};scale=1;scene;shade=[];down=[];up=[];constructor(e){this.renderer=e,this.blank.needsUpdate=!0,this.quad.frustumCulled=!1,this.stage.add(this.quad),this.resize()}setScale(e){e!==this.scale&&(this.scale=e,this.resize())}configure(e){this.settings=e,this.resize()}resize(){this.release();let{x:e,y:t}=this.renderer.getDrawingBufferSize(new H),[n,r]=[Math.max(2,Math.round(e*this.scale)),Math.max(2,Math.round(t*this.scale))];this.scene=new wr(n,r,{...uA,depthBuffer:!0,samples:this.settings.samples,depthTexture:new fu(n,r,re)});let i=e=>new wr(Math.max(1,Math.round(n/e)),Math.max(1,Math.round(r/e)),uA);this.settings.hasShade&&(this.shade=[i(2),i(2)]),this.settings.hasBloom&&(this.down=Array.from({length:aA},(e,t)=>i(2**(t+1))),this.up=Array.from({length:4},(e,t)=>i(2**(t+1))))}draw(e,t,n){for(let[n,r]of Object.entries(t)){let t=e.uniforms[n];t&&(t.value=r)}this.quad.material=e,this.renderer.setRenderTarget(n),this.renderer.render(this.stage,this.eye)}texelOf=({width:e,height:t})=>new H(1/e,1/t);bloom(){let e=this.scene;for(let[t,n]of this.down.entries())this.draw(this.shrinkPass,{tInput:e.texture,texel:this.texelOf(e),threshold:t===0?1.6:0},n),e=n;for(let t=this.up.length-1;t>=0;--t){let n=this.up[t];this.draw(this.growPass,{tInput:e.texture,tBase:this.down[t].texture,texel:this.texelOf(e)},n),e=n}return e.texture}render(e,t,{exposure:n,focus:r,blur:i,time:a,warmth:o}){let{renderer:s,scene:c,settings:l}=this;s.setRenderTarget(c),s.render(e,t);let u=Math.tan(ar.degToRad(t.fov)/2),d={tDepth:c.depthTexture,clip:new H(t.near,t.far),tangent:new H(u*t.aspect,u),sharp:this.texelOf(c)},[f,p]=this.shade;f&&p&&(this.draw(this.shadePass,{...d,texel:this.texelOf(c)},f),this.draw(this.smoothPass,{tInput:f.texture,texel:this.texelOf(f)},p));let m=l.hasBloom?this.bloom():this.blank;this.draw(this.developPass,{...d,tColor:c.texture,tShade:p?.texture??this.blank,tBloom:m,texel:this.texelOf(c),toneMappingExposure:1,crisp:this.scale<1?.55:0,exposure:n,shadeAmount:+!!p,bloomAmount:l.hasBloom?.05:0,focus:r,blur:l.hasShade?i:0,grainTime:a*24%97,warmth:o},null)}release(){this.scene?.depthTexture?.dispose(),this.scene?.dispose(),[...this.shade,...this.down,...this.up].forEach(e=>e.dispose()),this.shade=[],this.down=[],this.up=[]}dispose(){this.release(),this.blank.dispose(),this.quad.geometry.dispose(),[this.shadePass,this.smoothPass,this.shrinkPass,this.growPass,this.developPass].forEach(e=>e.dispose())}},mA=512,hA=mA*2,gA={broad:[0,0,mA],oak:[mA,0,mA],hedge:[0,mA,mA],rose:[mA,mA,mA/2],daffodil:[mA*1.5,mA,mA/2],blossom:[mA,mA*1.5,mA/2],single:[mA*1.5,mA*1.5,mA/2]};function _A(e){let t=Math.floor(e*7919)+1;return()=>(t=t*48271%0x7fffffff)/0x7fffffff}var vA=(e,t=84,n=27)=>`hsl(${t+(e()-.5)*22} ${36+e()*18}% ${n+(e()-.5)*11}%)`;function yA(e,t,n,r,i,a,o){e.save(),e.translate(t,n),e.rotate(a);let s=t=>{e.beginPath(),e.moveTo(0,0),e.bezierCurveTo(r*.25,t*i,r*.68,t*i*.85,r,0),e.closePath(),e.fill()};e.fillStyle=o,s(1),s(-1),e.fillStyle=`rgba(0,0,0,0.16)`,s(1),e.strokeStyle=`rgba(214,220,150,0.4)`,e.lineWidth=Math.max(1,r*.022),e.beginPath(),e.moveTo(-r*.16,0),e.lineTo(r*.96,0),e.stroke(),e.lineWidth=Math.max(.6,r*.01);for(let t=.2;t<.85;t+=.16)for(let n of[-1,1])e.beginPath(),e.moveTo(r*t,0),e.lineTo(r*(t+.13),n*i*.55),e.stroke();e.restore()}function bA(e,t,n,r){e.strokeStyle=`#3b2c1c`;for(let n=0;n<7;n+=1){let r=n/7*Math.PI*2+t();e.lineWidth=5,e.beginPath(),e.moveTo(mA/2,mA/2),e.lineTo(mA/2+Math.cos(r)*mA*.33,mA/2+Math.sin(r)*mA*.33),e.stroke()}for(let e=0;e<r;e+=1){let i=e/r,a=t()*Math.PI*2,o=mA*.34*Math.sqrt(1-i*.92)*(.6+t()*.4);n(mA/2+Math.cos(a)*o,mA/2+Math.sin(a)*o,a+(t()-.5)*1.7,i)}}var xA=(e,t,n,r,i,a,o)=>{for(let s=0;s<r;s+=1)e.save(),e.translate(t,n),e.rotate(s/r*Math.PI*2+.2),e.fillStyle=o(s),e.beginPath(),e.ellipse(i*.55,0,i*.5,a,0,0,Math.PI*2),e.fill(),e.restore()},SA={broad:(e,t)=>bA(e,t,(n,r,i,a)=>yA(e,n,r,78+t()*26,25+t()*8,i,vA(t,84,20+a*13)),62),oak:(e,t)=>bA(e,t,(n,r,i,a)=>function(e,t,n,r,i,a){e.save(),e.translate(t,n),e.rotate(i),e.fillStyle=a;for(let[t,n]of[[.2,.13],[.42,.2],[.64,.21],[.84,.14]])for(let i of[-1,1])e.beginPath(),e.ellipse(r*t,i*r*n*.62,r*.14,r*n*.72,i*.5,0,Math.PI*2),e.fill();e.beginPath(),e.ellipse(r*.52,0,r*.47,r*.13,0,0,Math.PI*2),e.fill(),e.strokeStyle=`rgba(205,205,140,0.45)`,e.lineWidth=r*.025,e.beginPath(),e.moveTo(-r*.15,0),e.lineTo(r*.92,0),e.stroke(),e.restore()}(e,n,r,92+t()*24,i,vA(t,74,18+a*13)),50),hedge:(e,t)=>bA(e,t,(n,r,i,a)=>yA(e,n,r,46+t()*16,15+t()*5,i,vA(t,96,15+a*14)),150),rose:(e,t)=>{for(let n=0;n<5;n+=1)xA(e,128,128,7-n,108-n*20,42-n*6,e=>`hsl(${350+t()*8} ${62-n*4}% ${34-n*3+e%2*5}%)`);e.fillStyle=`#4e0c14`,e.beginPath(),e.arc(128,128,10,0,Math.PI*2),e.fill()},daffodil:(e,t)=>{for(let n=0;n<11;n+=1){let n=128+(t()-.5)*90;e.strokeStyle=vA(t,98,30),e.lineWidth=9,e.lineCap=`round`,e.beginPath(),e.moveTo(128+(n-128)*.35,254),e.quadraticCurveTo(n,190,128+(n-128)*2.1,84+t()*50),e.stroke()}for(let[t,n]of[[76,62],[140,42],[190,78]])e.strokeStyle=`#5d7a34`,e.lineWidth=6,e.beginPath(),e.moveTo(128,254),e.quadraticCurveTo(t,150,t,n),e.stroke(),xA(e,t,n,6,38,13,e=>e%2?`#d9b21c`:`#e8c63a`),e.fillStyle=`#cf8413`,e.beginPath(),e.arc(t,n,12,0,Math.PI*2),e.fill()},blossom:(e,t)=>{for(let n=0;n<46;n+=1)yA(e,40+t()*176,130+t()*110,42,17,-Math.PI/2+(t()-.5)*2.6,vA(t,92,26));for(let n=0;n<13;n+=1){let[r,i,a]=[30+t()*196,30+t()*120,[338,8,52,280][n%4]];xA(e,r,i,6,23,8,()=>`hsl(${a} ${58+t()*14}% ${a===52?58:46}%)`),e.fillStyle=`#d9c04a`,e.beginPath(),e.arc(r,i,5,0,Math.PI*2),e.fill()}},single:e=>yA(e,24,128,212,74,0,`hsl(96 40% 27%)`)},CA=[44,58,22],wA=46,TA={tree:2.9,oak:4.6},EA=.085,ej=[`#a8792c`,`#8d5a22`,`#b9952f`,`#6f6a2a`,`#7a4019`,`#94872f`],tj=2.6,nj=`
#include <lights_fragment_end>
{
  vec3 toSun = normalize((viewMatrix * vec4(sunDirection, 0.0)).xyz);
  float through = 0.42 * saturate(-dot(geometryNormal, toSun)) + 0.75 * pow(saturate(-dot(geometryViewDir, toSun)), 3.0);
  reflectedLight.directDiffuse += diffuseColor.rgb * vec3(1.15, 1.2, 0.35) * directLight.color * RECIPROCAL_PI * through * thinness;
}
`;function rj(e,t,n,{head:r,place:i,color:a=``,thinness:o},s={}){e.onBeforeCompile=e=>{t.share(e),Object.assign(e.uniforms,s,{sunDirection:{value:n.direction}}),e.vertexShader=`${dO}
${r}
${e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
${i}`)}`,e.fragmentShader=`uniform vec3 sunDirection;
${r.replace(/^attribute.*$/gm,``)}
${e.fragmentShader.replace(`#include <normal_fragment_begin>`,`vec3 normal = normalize(vNormal);
vec3 nonPerturbedNormal = normal;`).replace(`#include <color_fragment>`,`#include <color_fragment>
${a}`).replace(`#include <lights_fragment_end>`,nj.replace(`thinness`,o))}`}}var ij=2,aj=1.5,oj=class{meshes;near;far;places;flags;checkedAt=new U(1/0,0,0);constructor(e,t,n){[this.near,this.far,this.places]=[e,t,n],this.meshes=[...e,...t],this.flags=n.map(()=>!1),this.share();for(let t of e)t.computeBoundingSphere();for(let n of t)n.boundingSphere=e[0]?.boundingSphere?.clone()??null}share(){let e=(e,t)=>{t.forEach(({matrix:t,color:n},r)=>{e.setMatrixAt(r,t),e.instanceColor&&e.setColorAt(r,n)}),e.count=t.length,e.visible=t.length>0,e.instanceMatrix.needsUpdate=!0,e.instanceColor&&(e.instanceColor.needsUpdate=!0)},[t,n]=[!1,!0].map(e=>this.places.filter((t,n)=>this.flags[n]===e));for(let n of this.near)e(n,t);for(let t of this.far)e(t,n)}update(e,t){if(this.far.length===0||this.checkedAt.distanceTo(e)<aj)return;this.checkedAt.copy(e);let n=((e,t,n,r)=>e.map(({x:e,z:i},a)=>Math.hypot(e-t.x,i-t.z)>n+(r[a]?-2:ij)))(this.places,e,t,this.flags);n.every((e,t)=>e===this.flags[t])||(this.flags=n,this.share())}},sj=e=>{let[t,n]=[e()*Math.PI*2,e()*2-1],r=Math.sqrt(1-n*n);return new U(Math.cos(t)*r,n,Math.sin(t)*r)},cj=class{keep;offered=0;index=[];data={position:[],normal:[],uv:[],color:[],flex:[]};constructor(e=1){this.keep=e}add({at:e,facing:t,normal:n,size:r,spin:i,cell:a,shade:o,flex:s,isRooted:c=!1}){if(this.offered+=this.keep,this.offered<1)return;--this.offered;let l=r/Math.sqrt(this.keep),u=new U(0,1,0).cross(t);u.lengthSq()<1e-4&&u.set(1,0,0),u.normalize();let d=t.clone().cross(u),[f,p]=[Math.cos(i),Math.sin(i)],[m,h]=[u.clone().multiplyScalar(f).addScaledVector(d,p),d.clone().multiplyScalar(f).addScaledVector(u,-p)],[g,_,v]=gA[a],y=this.data.flex.length;this.index.push(y,y+1,y+2,y,y+2,y+3);for(let[t,r]of[[-.5,-.5],[.5,-.5],[.5,.5],[-.5,.5]]){let i=e.clone().addScaledVector(m,t*l).addScaledVector(h,r*l);this.data.position.push(i.x,i.y,i.z),this.data.normal.push(n.x,n.y,n.z),this.data.uv.push((g+(t+.5)*v)/hA,1-(_+(.5-r)*v)/hA),this.data.color.push(o,o,o),this.data.flex.push(c&&r<0?0:s)}}build(){let e=new ls;for(let[t,n]of[[`position`,3],[`normal`,3],[`uv`,2],[`color`,3],[`flex`,1]])e.setAttribute(t,new J(this.data[t],n));return e.setIndex(this.index),e}};function lj(e,t,n,r,i,a=2){let o=new ed([...t]),s=t.length*a,c=new Ef(o,s,1,i),l=c.getAttribute(`position`);for(let e=0;e<=s;e+=1){let t=e/s,a=o.getPointAt(t),c=ar.lerp(n,r,t**.8)*(1+Math.max(0,.16-t)*3.4*(n>.08));for(let t=0;t<=i;t+=1){let n=e*(i+1)+t,r=1+Math.sin(t*2.1+e)*.06;l.setXYZ(n,a.x+(l.getX(n)-a.x)*c*r,a.y+(l.getY(n)-a.y)*c*r,a.z+(l.getZ(n)-a.z)*c*r)}}c.computeVertexNormals(),e.shape(c,0,0,0,`#ffffff`,`bark`)}var uj={tree:{height:6.2,trunk:.13,radius:1.75,crownFrom:2.1,puffs:15,cards:620,size:.72,cell:`broad`,lean:.25},oak:{height:8.4,trunk:.34,radius:3.5,crownFrom:2.5,puffs:24,cards:1150,size:.95,cell:`oak`,lean:.15}};function dj(e,t,{centre:n,radius:r,count:i,size:a,cell:o,flex:s=.018}){for(let c=0;c<i;c+=1){let i=sj(t);i.y<-.35&&(i.y*=-1);let c=n.clone().add(i.clone().multiply(r).multiplyScalar(.72+t()*.3));e.add({at:c,facing:i.clone().addScaledVector(sj(t),.6).normalize(),normal:i.clone().add(new U(0,.25,0)).normalize(),size:a*(.8+t()*.4),spin:t()*6.28,cell:o,shade:(.45+Math.max(0,c.y/(n.y+r.y))*.55)*(.85+t()*.3),flex:s})}}function fj(e,t,n,r,i,a){for(let o=0;o<n;o+=1){let n=t()*6.28,o=r*(.8+t()*.35);e.add({at:new U((t()-.5)*a,o*.48,(t()-.5)*a*.9),facing:new U(Math.cos(n),.12,Math.sin(n)).normalize(),normal:new U(Math.cos(n)*.3,1,Math.sin(n)*.3).normalize(),size:o,spin:0,cell:i,shade:.85+t()*.3,flex:.05,isRooted:!0})}}var pj=40,mj=3,hj=1,gj=.2,_j={high:30,medium:20},vj=.38,yj=(e,t,n)=>Math.abs(Math.sin(e*12.9898+t*78.233+n*37.7)*43758.5453)%1,bj=[[1,1,1],[.9,1,.88],[1.15,1.06,.85],[.84,.95,.9],[1.9,1.32,.6]],xj=({kind:e,x:t,y:n,z:r})=>{let i=e===`tree`||e===`oak`,a=i?.86+yj(t,r,2)*.32:.94+yj(t,r,2)*.12,o=e===`hedge`?Math.floor(yj(t,r,3)*4)*(Math.PI/2):yj(t,r,3)*Math.PI*2,s=e===`hedge`?new U(1,1,1):new U(a,a*(.94+yj(t,r,4)*.14),a),c=i?bj[Math.floor(yj(t,r,5)**1.3*bj.length)]:bj[0],l=.9+yj(t,r,6)*.2;return{x:t,z:r,matrix:new K().compose(new U(t,n,r),new or().setFromAxisAngle(new U(0,1,0),o),s),color:new q(c[0]*l,c[1]*l,c[2]*l)}},Sj=34,Cj=5,wj=`
attribute vec3 spot;
attribute vec2 blade;
varying vec3 vTint;
varying float vTip;
uniform vec2 centre;
uniform float field;
${uO}
${fO}`,Tj=`
vec2 stand = spot.xy + floor((centre - spot.xy) / field + 0.5) * field;
int kind = groundAt(stand).x;
bool isTurf = kind == LAWN || kind == PITCH;
float far = length(stand - centre) / (field * 0.5);
vec4 seen = projectionMatrix * viewMatrix * vec4(stand.x, 0.0, stand.y, 1.0);
vTint = vec3(0.0); vTip = blade.y;
// Ngoài bãi cỏ, quá xa hay ngoài khung hình thì bỏ ngay, khỏi tính phần còn lại.
if (!(kind == GRASS || isTurf) || groundSize.x <= 0.0 || far > 0.98 || seen.w < -0.3 || abs(seen.x) > seen.w + 0.6 || seen.y < -seen.w - 0.9) transformed = vec3(0.0, -50.0, 0.0);
else {
  float patchy = isTurf ? 0.0 : smoothstep(0.3, 0.62, noise2(stand * 0.8));
  float grow = (isTurf ? 0.55 : 0.75 + 0.85 * patchy) * (1.0 - smoothstep(0.72, 0.98, far));
  // Sát mép đường mòn cỏ thấp và thưa dần.
  vec2 edge = vec2(groundAt(stand + vec2(0.3, 0.0)).x == kind && groundAt(stand - vec2(0.3, 0.0)).x == kind ? 1.0 : 0.45, groundAt(stand + vec2(0.0, 0.3)).x == kind && groundAt(stand - vec2(0.0, 0.3)).x == kind ? 1.0 : 0.45);
  grow *= edge.x * edge.y;
  float turn = spot.z * 6.283;
  transformed.xz = mat2(cos(turn), sin(turn), -sin(turn), cos(turn)) * transformed.xz * (0.7 + grow * 0.5);
  transformed.y *= grow * (0.75 + fract(spot.z * 17.0) * 0.5);
  vec2 blow = windAt(stand);
  transformed.xz += blow * blade.y * blade.y * 0.05 * grow;
  transformed.xz += stand;
  if (grow < 0.02) transformed = vec3(0.0, -50.0, 0.0);
  vTint = grassTint(stand, kind) * (0.85 + fract(spot.z * 31.0) * 0.4);
}
`,Ej=class{object;centre={value:new H};constructor(e,t,n){let r=function(){let e=_A(5),[t,n,r]=[[],[],[]],i=[];for(let a=0;a<Cj;a+=1){let o=a/Cj*Math.PI*2+e(),[s,c]=[Math.cos(o),Math.sin(o)],[l,u,d,f]=[.07+e()*.06,.02+e()*.05,.0055+e()*.003,e()*.07],p=(e,t)=>{let n=f+u*t*t,r=e*d*(1-t*.85);return[s*n-c*r,l*t,c*n+s*r]},m=a*5;i.push(m,m+1,m+2,m,m+2,m+3,m+3,m+2,m+4);for(let[e,i]of[[-1,0],[1,0],[1,.55],[-1,.55],[0,1]])t.push(...p(e,i)),n.push(s*.35,1,c*.35),r.push(e,i)}let a=new Sm;return a.setIndex(i),a.setAttribute(`position`,new J(t,3)),a.setAttribute(`normal`,new J(n,3)),a.setAttribute(`blade`,new J(r,2)),a}(),i=_A(11);r.setAttribute(`spot`,new Sl(Float32Array.from({length:n*3},(e,t)=>t%3==2?i():i()*Sj),3));let a=new lp({side:2,roughness:.75,envMapIntensity:.8});rj(a,e,t,{head:wj,place:Tj,color:`diffuseColor.rgb = vTint * mix(0.55, 1.9, vTip);`,thinness:`vTip`},{centre:this.centre,field:{value:Sj}}),this.object=new al(r,a),this.object.frustumCulled=!1,this.object.receiveShadow=!0}setCount(e){this.object.geometry.instanceCount=e,this.object.visible=e>0}follow(e,t){this.centre.value.set(e,t)}dispose(){this.object.geometry.dispose(),this.object.material.dispose()}},eM={open:.75,tight:3},tM=.15,nM=.06,rM=.4,iM=2.2,aM={from:1.1,to:1.9},oM={knee:.35,tallest:2.3,body:.3,near:.55,fade:.12},sM=`
#include <clipping_planes_fragment>
float grain = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715))));
if (length(vViewPosition) < mix(${aM.from.toFixed(2)}, ${aM.to.toFixed(2)}, grain)) discard;
bool isWholeProp = false;
#ifdef HAS_PROPS
isWholeProp = vColor.a > 0.0 && vColor.a < ${oM.tallest.toFixed(1)};
if (isWholeProp && playerDistance > 0.0) {
  vec2 flatLook = -vec2(viewMatrix[0].z, viewMatrix[2].z);
  float reach = playerDistance * length(flatLook);
  flatLook = normalize(flatLook);
  vec2 toCell = vCell.xy + vec2(vCell.z, 1.0) * 0.5 - cameraPosition.xz;
  float cellAhead = max(dot(toCell, flatLook), 0.05);
  float cellSide = abs(dot(toCell, vec2(-flatLook.y, flatLook.x)));
  float sight = mix(cameraPosition.y, ${oM.knee.toFixed(2)}, cellAhead / reach);
  float cellHalf = mix(0.5, vCell.z * 0.5, abs(flatLook.y));
  float beside = (cellSide - cellHalf) * reach / cellAhead - ${oM.body.toFixed(2)} - (holeRadius - ${eM.open.toFixed(2)});
  float hides = smoothstep(-${oM.fade.toFixed(2)}, ${oM.fade.toFixed(2)}, vColor.a - sight) * smoothstep(-${oM.fade.toFixed(2)}, ${oM.fade.toFixed(2)}, reach - ${oM.near.toFixed(2)} - cellAhead) * smoothstep(-${oM.fade.toFixed(2)}, ${oM.fade.toFixed(2)}, -beside);
  // Gần ẩn hết thì ẩn hẳn, để không còn sót vài chấm lơ lửng.
  if (grain < smoothstep(0.08, 0.8, hides) * 1.01) discard;
}
#endif
float worldHeight = cameraPosition.y - dot(vViewPosition, viewMatrix[1].xyz);
// So khoảng cách trên mặt đất chứ không theo tia nhìn: bảng hiệu cao trên tường sau lưng thì không đục, chân vách trước mặt thì có.
vec3 lookAhead = -vec3(viewMatrix[0].z, 0.0, viewMatrix[2].z);
float ahead = dot(-vViewPosition * mat3(viewMatrix), lookAhead) / max(length(lookAhead), 0.001);
if (!isWholeProp && worldHeight > ${nM.toFixed(2)} && ahead < playerDistance * length(lookAhead) - (worldHeight > ${iM.toFixed(1)} ? 0.0 : ${rM.toFixed(2)})) {
  // Phía dưới khoét sâu hơn, để thân cây cột đèn không còn lại một khúc gốc lơ lửng trước chân.
  float drop = vViewPosition.y * (vViewPosition.y > 0.0 ? ${tM.toFixed(2)} : 1.0);
  float offAxis = length(vec2(vViewPosition.x, drop)) * playerDistance / vViewPosition.z;
  if (offAxis < holeRadius + grain * ${.04.toFixed(2)}) discard;
}
`,cM=`
#include <begin_vertex>
vPlace = position;
vSide = normal;
#ifdef USE_INSTANCING
vSide = normalize(mat3(instanceMatrix) * normal);
#endif
vPrint = uv;
vFace = face;
vSkin = skin;
vCell = cell.xyz;
`,lM=`
precision highp sampler2DArray;
uniform sampler2DArray surfaceColors, surfaceDetails;
uniform sampler2D prints;
uniform vec4 surfaceA[${s2}], surfaceB[${s2}], surfaceC[${s2}];
uniform float lampLight, isOutdoors;
uniform vec3 daylightInside;
varying vec3 vPlace;
varying vec3 vSide;
varying vec2 vPrint;
varying vec4 vFace;
flat varying vec4 vSkin;
flat varying vec3 vCell;
${uO}
${s6}
// Mọi đạo hàm tính sẵn ở đầu, ngoài các nhánh if: có đạo hàm nằm trong nhánh thì card phải chạy mọi nhánh cho mọi điểm ảnh.
vec3 placeX, placeY; vec4 faceX, faceY; vec2 printX, printY;
float gRough; float gMetal; vec3 gNormal; vec3 gGlow; float gGlass = 0.0;

// Thảm quán rượu kiểu Anh: bông hoa vàng cũ trong lưới quả trám, xen nụ nhỏ ở mắt lưới.
vec3 pubCarpet(vec2 p, vec3 wool, float pixel) {
  float soft = pixel * 1.2 + 0.006;
  vec2 cell = fract(p) - 0.5, knot = fract(p + 0.5) - 0.5;
  float r = length(cell), turn = atan(cell.y, cell.x);
  float petals = smoothstep(soft, -soft, r - 0.19 * (0.62 + 0.38 * cos(turn * 8.0)));
  float ring = smoothstep(soft, -soft, abs(r - 0.27) - 0.011);
  float heart = smoothstep(soft, -soft, r - 0.05);
  float bud = smoothstep(soft, -soft, length(knot) - 0.075 * (0.7 + 0.3 * cos(atan(knot.y, knot.x) * 4.0)));
  float lattice = smoothstep(soft, -soft, abs(abs(cell.x) + abs(cell.y) - 0.5) - 0.014) * step(0.13, length(knot));
  float light = dot(wool, vec3(0.3333));
  vec3 gold = light * vec3(5.2, 3.3, 1.25), green = light * vec3(0.9, 1.5, 0.95);
  vec3 tone = mix(wool, green, ring * 0.8);
  tone = mix(tone, gold, max(max(petals - heart, lattice), bud) * 0.8);
  // Ở xa, hoa văn nhòe thành một màu trung bình chứ không nhấp nháy.
  return mix(tone, mix(wool, gold, 0.2), smoothstep(0.1, 0.3, soft));
}

/** dx, dy: p đổi bao nhiêu khi sang điểm ảnh bên phải, bên trên. */
void plane(int layer, vec2 p, vec2 dx, vec2 dy, float inv, vec3 across, vec3 along, float weight, inout vec3 color, inout float rough, inout vec3 bend) {
  vec3 at = vec3(p * inv, float(layer));
#ifdef LITE
  // Mức nhẹ: chỉ đọc màu, bỏ lớp gồ ghề.
  color += textureGrad(surfaceColors, at, dx * inv, dy * inv).rgb * weight;
  rough += 0.8 * weight;
  return;
#endif
  dx *= inv; dy *= inv;
  color += textureGrad(surfaceColors, at, dx, dy).rgb * weight;
  vec4 detail = textureGrad(surfaceDetails, at, dx, dy);
  rough += detail.b * weight;
  bend += (across * (detail.r * 2.0 - 1.0) + along * (detail.g * 2.0 - 1.0)) * weight;
}

/** Một lớp ảnh phủ lên đất, trộn hai tỉ lệ khác nhau nên không thấy ô lặp lại. */
void cover(int layer, vec2 p, float inv, inout vec3 color, inout float rough, inout vec3 bend) {
  vec2 dx = vec2(placeX.x, -placeX.z), dy = vec2(placeY.x, -placeY.z);
#ifdef LITE
  color = vec3(0.0); rough = 0.0; bend = vec3(0.0);
  plane(layer, vec2(p.x, -p.y), dx, dy, inv, vec3(1, 0, 0), vec3(0, 0, -1), 1.0, color, rough, bend);
  return;
#endif
  float pick = smoothstep(0.35, 0.65, noise2(p * 0.21 + float(layer) * 7.0));
  const vec3 X = vec3(1, 0, 0), Z = vec3(0, 0, -1);
  color = vec3(0.0); rough = 0.0; bend = vec3(0.0);
  plane(layer, vec2(p.x, -p.y), dx, dy, inv, X, Z, 1.0 - pick, color, rough, bend);
  const mat2 TURN = mat2(0.79, 0.61, -0.61, 0.79);
  plane(layer, TURN * vec2(p.x, -p.y) + 3.7, TURN * dx, TURN * dy, inv * 0.83, X, Z, pick, color, rough, bend);
}

${fO}
bool isSoft(int kind) { return kind <= PATH || kind >= SOIL; }
// Độ nhòe tính từ tọa độ liền mạch: lấy từ phần lẻ của ô thì mép ô nào cũng hiện một hàng chấm.
vec2 paintBlur;
float stripe(float x, float from, float to, float w) { return smoothstep(from - w, from + w, x) * (1.0 - smoothstep(to - w, to + w, x)); }

void paintGround(inout vec3 color) {
  vec2 p = vPlace.xz;
  vec2 warp = vec2(noise2(p * 1.9), noise2(p * 1.9 + 31.0)) - 0.5;
  warp = warp * 0.62 + (vec2(noise2(p * 8.0), noise2(p * 8.0 + 9.0)) - 0.5) * 0.22;
  // Mép cỏ tơi ra thành từng nhúm nhỏ thay vì một đường cắt; ở xa thì thôi để khỏi lấp lánh.
  float close = 1.0 - smoothstep(0.02, 0.07, max(abs(placeX.x) + abs(placeY.x), abs(placeX.z) + abs(placeY.z)));
  warp += (vec2(noise2(p * 27.0), noise2(p * 27.0 + 5.0)) - 0.5) * 0.2 * close + (vec2(hash21(floor(p * 90.0)), hash21(floor(p * 90.0) + 3.0)) - 0.5) * 0.12 * close;
  ivec2 here = groundAt(p);
  ivec2 near = groundAt(p + warp);
  int kind = isSoft(here.x) && isSoft(near.x) ? near.x : here.x;
  float rough; vec3 bend;
  float wide = fbm(p * 0.13), fine = noise2(p * 2.7);
  if (kind == GRASS || kind == LAWN || kind == PITCH) {
    cover(0, p, 0.47, color, rough, bend);
    float shade = dot(color, vec3(0.2126, 0.7152, 0.0722)) / 0.178;
    if (kind != GRASS) shade = mix(shade, 1.0, 0.35);
    color = grassTint(p, kind) * shade;
    // Chân cỏ sát đường mòn bị giẫm trụi.
    if (here.x == PATH || groundAt(p + warp * 1.9).x == PATH) color = mix(color, vec3(0.13, 0.095, 0.055) * shade, 0.45);
    rough = 0.92;
    bend *= 1.3;
  } else if (kind == PATH) {
    cover(1, p, 0.38, color, rough, bend);
    color *= vec3(1.02, 0.94, 0.84) * (0.8 + wide * 0.45);
    // Sát mép: cỏ con và rêu bò ra, đất ẩm sẫm hơn.
    int beyond = groundAt(p + warp * 1.7).x;
    if (beyond == GRASS || beyond == LAWN) color = mix(color * 0.72, grassTint(p, GRASS) * 1.25, 0.3 + 0.25 * fine);
  } else if (kind == PAVING) {
    color = vec3(0.0); rough = 0.0; bend = vec3(0.0);
    plane(2, vec2(p.x, -p.y), vec2(placeX.x, -placeX.z), vec2(placeY.x, -placeY.z), 0.385, vec3(1, 0, 0), vec3(0, 0, -1), 1.0, color, rough, bend);
    color *= 1.25 * (0.78 + wide * 0.42);
    // Bã kẹo cao su và vết ố của vỉa hè lâu năm.
    color *= 1.0 - 0.3 * smoothstep(0.8, 0.86, noise2(p * 5.1)) * step(0.5, noise2(p * 0.9 + 4.0));
  } else if (kind == COBBLE) {
    color = vec3(0.0); rough = 0.0; bend = vec3(0.0);
    plane(3, vec2(p.x, -p.y), vec2(placeX.x, -placeX.z), vec2(placeY.x, -placeY.z), 0.52, vec3(1, 0, 0), vec3(0, 0, -1), 1.0, color, rough, bend);
    color *= 0.72 + wide * 0.42; rough = rough * 0.8 + 0.25;
  } else if (kind == SOIL) {
    cover(18, p, 0.62, color, rough, bend);
  } else {
    cover(4, p, 0.33, color, rough, bend);
    // Miếng vá đậm hơn, và hai vệt lốp bóng chạy dọc đường.
    vec2 patchAt = floor(p / vec2(3.1, 2.3)); vec2 inPatch = fract(p / vec2(3.1, 2.3));
    float mend = step(0.83, hash21(patchAt)) * step(0.12, inPatch.x) * step(inPatch.x, 0.84) * step(0.2, inPatch.y) * step(inPatch.y, 0.8);
    color *= (0.72 + wide * 0.5) * (1.0 - mend * 0.32);
    float polish = noise2(vec2(p.x * 0.14, p.y * 2.2));
    rough = rough * 0.75 + 0.2 - polish * 0.12; color *= 0.9 + polish * 0.16;
  }
  paintBlur = (abs(placeX.xz) + abs(placeY.xz)) * 0.7;
  float paint = 0.0; vec3 ink = vec3(0.62, 0.61, 0.57);
  vec2 f = fract(p);
  if (here.y == 1) paint = stripe(f.x, 0.19, 0.75, paintBlur.x) * stripe(f.y, 0.44, 0.56, paintBlur.y);
  else if (here.y == 2) { paint = stripe(f.y, 0.07, 0.13, paintBlur.y) + stripe(f.y, 0.2, 0.26, paintBlur.y); ink = vec3(0.56, 0.37, 0.045); }
  else if (here.y == 3) { paint = stripe(f.y, 0.74, 0.8, paintBlur.y) + stripe(f.y, 0.87, 0.93, paintBlur.y); ink = vec3(0.56, 0.37, 0.045); }
  else if (here.y == 4) paint = stripe(f.x, 0.06, 0.44, paintBlur.x) + stripe(f.x, 0.56, 0.94, paintBlur.x);
  else if (here.y == 5) paint = stripe(f.x, 0.0, 0.08, paintBlur.x);
  else if (here.y == 6) { paint = stripe(f.y, 0.44, 0.56, paintBlur.y) * 0.75; }
  // Vạch sơn mòn: bong ở chỗ gồ của nhựa đường.
  float stones = dot(color, vec3(0.3333)) / 0.05;
  float trodden = smoothstep(0.35, 0.75, fbm(p * vec2(0.9, 2.1) + 5.0));
  float worn = smoothstep(0.35, 1.0, 2.25 - stones * 0.75 - trodden * 0.85);
  paint *= mix(0.3, 1.0, worn) * (1.0 - trodden * 0.15);
  color = mix(color, ink * (0.8 + fine * 0.25), paint);
  rough = mix(rough, 0.6, paint);
  gRough = rough;
  gNormal = normalize(vec3(0, 1, 0) + bend * (1.0 - paint * 0.5));
}

/** Một món hàng trong ô, tô sáng tối như khối thật. trade: 0 tạp hóa, 1 tiệm bánh, 2 nhà thuốc, 3 tiệm đồ cũ, 4 sảnh không bán gì. Trả về màu và độ phủ. */
vec4 goodsAt(vec2 w, vec2 cell, float seed, float filled, int trade, float blur) {
  vec2 id = floor(w / cell), q = fract(w / cell);
  float a = hash21(id + seed * 17.0), b = hash21(id * 1.9 + seed * 5.0 + 3.0);
  // Hàng bày theo cụm cùng loại, như người ta vẫn xếp kệ.
  float batch = hash21(vec2(floor(id.x / 3.0), id.y) + seed * 31.0);
  float soft = clamp(blur / cell.x, 0.02, 0.4), softY = clamp(blur / cell.y, 0.02, 0.4);
  float isThere = step(hash21(id + 9.0 + seed), filled);
  float x = q.x - 0.5;
  vec4 goods = vec4(0.0);
  if (trade == 1) {
    // Ổ bánh: vòm tròn, vỏ nâu vàng, mấy vết rạch nhạt.
    float wide = 0.4 + 0.07 * b, tall = (0.26 + 0.14 * batch) * (0.9 + 0.2 * a);
    float n = clamp(x / wide, -1.0, 1.0), dome = tall * sqrt(1.0 - n * n * n * n);
    float mask = smoothstep(softY, -softY, q.y - dome) * smoothstep(soft, -soft, abs(x) - wide);
    float up = clamp(q.y / max(dome, 0.01), 0.0, 1.0);
    vec3 crust = mix(vec3(0.24, 0.09, 0.022), vec3(0.46, 0.23, 0.07), fract(batch * 3.0 + a * 0.4)) * (0.4 + 0.75 * up) * (1.0 - 0.45 * n * n);
    float cut = smoothstep(0.08, 0.02, abs(fract((x + q.y * 0.35) * 6.0) - 0.5)) * smoothstep(0.35, 0.75, up);
    goods = vec4(mix(crust, vec3(0.5, 0.33, 0.16), cut * 0.5), mask * isThere);
  } else if (trade == 3) {
    // Sách cũ: gáy dày mỏng cao thấp khác nhau, có nhãn.
    float column = floor(q.x * 5.0), leaf = fract(q.x * 5.0), h = hash21(id * 7.0 + column + seed);
    float mask = smoothstep(softY, -softY, q.y - 0.55 - 0.3 * h);
    vec3 cloth = mix(vec3(0.28, 0.2, 0.14), 0.5 + 0.5 * cos(6.283 * (h * 3.1 + vec3(0.0, 0.33, 0.6))), 0.4) * (0.25 + 0.55 * fract(h * 7.3));
    cloth *= 0.45 + 0.75 * sin(3.14 * clamp(leaf, 0.04, 0.96));
    goods = vec4(mix(cloth, vec3(0.6, 0.5, 0.3), step(abs(q.y - 0.5), 0.03) * 0.6), mask * step(hash21(id * 3.0 + column + 9.0 + seed), filled));
  } else {
    float isBox = step(trade == 2 ? 0.35 : 0.62, batch);
    float tall = mix(0.5 + 0.2 * batch, 0.42 + 0.34 * fract(batch * 5.0), isBox), wide = mix(0.26 + 0.1 * fract(batch * 9.0), 0.42, isBox);
    float shoulder = smoothstep(tall * 0.78, tall, q.y) * (1.0 - isBox) * step(0.3, batch);
    float half_ = wide * (1.0 - 0.62 * shoulder);
    float body = smoothstep(soft, -soft, abs(x) - half_) * smoothstep(softY, -softY, q.y - tall - 0.1 * step(0.3, batch) * (1.0 - isBox));
    float n = clamp(x / half_, -1.0, 1.0);
    float light = mix(0.3 + 0.7 * sqrt(1.0 - n * n), 0.9 - 0.3 * step(0.62, n), isBox);
    vec3 hue = 0.5 + 0.5 * cos(6.283 * (batch * 2.3 + vec3(0.02, 0.3, 0.55)));
    vec3 color = mix(vec3(0.3, 0.22, 0.13), hue, trade == 2 ? 0.25 : 0.5) * (0.3 + 0.5 * fract(batch * 13.0));
    if (trade == 2) color = mix(color, vec3(0.62, 0.64, 0.62), 0.6);
    float label = step(abs(q.y - tall * 0.44), tall * 0.2) * smoothstep(0.03, 0.0, abs(x) - half_ * 0.98);
    color = mix(color, mix(vec3(0.72, 0.68, 0.56), hue * 0.7, step(0.5, fract(batch * 21.0))), label * 0.8);
    color = mix(color, vec3(0.1, 0.09, 0.08), step(tall + 0.01, q.y) * (1.0 - isBox));
    // Vệt bóng dọc thân chai lọ.
    color = color * light + (1.0 - isBox) * vec3(0.3) * smoothstep(0.2, 0.0, abs(n + 0.42)) * step(q.y, tall * 0.9);
    goods = vec4(color, body * isThere);
  }
  return goods;
}/** Gian hàng sau tủ kính: bệ trưng bày sát kính, kệ ở vách trong, đèn thả từ trần. */
vec3 shopBehind(vec2 at, vec3 ray, float seed, int trade) {
  float pixel = max(length(placeX), length(placeY));
  vec3 bulb = vec3(1.0, 0.8, 0.56);
  float night = lampLight;
  vec2 show = at + ray.xy / ray.z * 0.4;
  float low = at.y - vFace.y;
  vec3 inside = daylightInside;
  vec3 front = inside * 1.5 + bulb * (0.12 + night * 0.6);
  vec2 stand = vec2(show.x, show.y - low);
  if (stand.y < 0.1 && trade != 4) return vec3(0.62, 0.58, 0.5) * front * 0.55;
  // Bệ trưng bày sát kính: khay thấp, hàng lớn hơn hàng trên kệ, chân hàng tối lại.
  float rise = trade == 1 ? 0.34 : trade == 3 ? 0.3 : 0.36;
  vec4 item = goodsAt(stand - vec2(0.0, 0.1), vec2(trade == 1 ? 0.34 : 0.2, rise), seed, 0.72, trade, pixel);
  item.a *= step(stand.y, 0.1 + rise) * step(float(trade), 3.5);
  vec3 nearby = item.rgb * front * (0.55 + 0.45 * smoothstep(0.0, 0.1, stand.y - 0.1));
  if (item.a > 0.98) return nearby;
  const float DEEP = 3.8;
  float t = DEEP / ray.z;
  float floorAt = low - 0.5, ceilingAt = floorAt + 2.9;
  vec2 back = at + ray.xy * t;
  vec3 color; float depth = 1.0;
  if (back.y < floorAt) { t = (floorAt - at.y) / ray.y; depth = t * ray.z / DEEP; color = vec3(0.24, 0.16, 0.1); }
  else if (back.y > ceilingAt) { t = (ceilingAt - at.y) / ray.y; depth = t * ray.z / DEEP; color = vec3(0.6, 0.57, 0.5); }
  else if (trade == 4) {
    // Sảnh: tường ốp gạch sáng, chân tường xanh, vài tấm áp phích đóng khung.
    vec2 w = back - vec2(0.0, floorAt);
    vec2 tile = fract(w / vec2(0.3, 0.15));
    color = vec3(0.5, 0.48, 0.42) * (1.0 - 0.18 * max(step(tile.x, 0.03), step(tile.y, 0.06)));
    color = mix(color, vec3(0.03, 0.05, 0.1), step(w.y, 0.9));
    float poster = floor(w.x / 1.9); vec2 on = vec2(mod(w.x, 1.9) - 0.95, w.y - 1.6);
    vec3 print = mix(vec3(0.55, 0.52, 0.44), 0.5 + 0.5 * cos(6.283 * (hash21(vec2(poster, seed)) + vec3(0.0, 0.3, 0.55))), step(on.y, 0.12) * 0.6) * 0.8;
    color = mix(color, vec3(0.03), step(abs(on.x), 0.37) * step(abs(on.y), 0.5));
    // Tựa đề và mấy dòng chữ nhỏ.
    float words = step(abs(on.x), 0.26) * (step(abs(on.y - 0.33), 0.05) + step(abs(on.y + 0.18), 0.16) * step(fract(on.y * 14.0), 0.4) * step(on.x, 0.1 + 0.15 * hash21(vec2(floor(on.y * 14.0), poster))));
    print = mix(print, vec3(0.06, 0.07, 0.1), min(words, 1.0) * 0.85);
    color = mix(color, print, step(abs(on.x), 0.34) * step(abs(on.y), 0.47));
  }
  else {
    vec2 w = back - vec2(0.0, floorAt);
    vec2 slot = vec2(trade == 1 ? 0.3 : 0.15, 0.42);
    vec4 stock = goodsAt(w, slot, seed + 2.0, 0.9, trade, pixel * 1.6);
    // Tấm kệ trên đổ bóng xuống hàng bên dưới.
    float under = 0.45 + 0.55 * smoothstep(1.0, 0.55, fract(w.y / slot.y));
    color = vec3(0.17, 0.11, 0.07) * (0.7 + 0.3 * noise2(w * vec2(3.0, 30.0)));
    if (w.y < 2.1) { color = mix(color * 0.6, stock.rgb * 1.15, stock.a) * under; color = mix(color, vec3(0.24, 0.15, 0.09), step(fract(w.y / 0.42), 0.06)); }
    color = mix(color, vec3(0.2, 0.13, 0.08), step(abs(fract(w.x / 1.35) - 0.5), 0.022));
  }
  vec3 lit = color * (inside * mix(1.3, 0.35, depth) + bulb * (0.14 + night * 0.62));
  vec2 hang = at + ray.xy / ray.z * 1.9;
  vec2 lamp = vec2(mod(hang.x, 1.5) - 0.75, hang.y - floorAt - 2.25);
  float glow = length(lamp * vec2(1.0, 1.5));
  lit = mix(lit, bulb * (0.8 + night * 3.2), smoothstep(0.1, 0.085, glow));
  return mix(lit + bulb * (0.03 + night * 0.12) * exp(-glow * 5.0), nearby, item.a);
}
/** Phòng ở sau ô kính: chiếu tia nhìn vào một căn phòng hộp, mỗi cửa sổ một phòng khác nhau. */
vec3 roomBehind(vec2 size, vec2 at, vec3 ray, float seed) {
  vec3 room = vec3(3.4, 2.6, 3.2);
  vec3 p = vec3(at - vec2(-(room.x - size.x) * (0.25 + seed * 0.5), -0.85), 0.0);
  vec3 inv = 1.0 / (ray + vec3(1e-5));
  vec3 far = max(-p * inv, (room - p) * inv);
  float t = min(far.x, min(far.y, far.z));
  vec3 hit = p + ray * t;
  vec3 hue = 0.5 + 0.5 * cos(6.283 * (seed * 3.7 + vec3(0.0, 0.2, 0.35)));
  vec3 color = mix(vec3(0.6, 0.55, 0.46), hue, 0.22) * 0.8;
  if (t == far.y) color = ray.y > 0.0 ? vec3(0.72) : vec3(0.2, 0.13, 0.08);
  else if (t == far.z) {
    // Tranh treo, tủ sách: vài mảng tối sáng là đủ tin.
    float frame = step(abs(hit.x - room.x * (0.3 + seed * 0.4)), 0.38) * step(abs(hit.y - 1.55), 0.27);
    float shelf = step(hit.x, 0.95) * step(hit.y, 1.85) * step(0.5, seed);
    color = mix(color, hue * 0.35, frame);
    color = mix(color, vec3(0.1, 0.06, 0.04) + 0.2 * hash21(floor(hit.xy * vec2(24.0, 4.0))) * mix(vec3(0.6), hue, 0.4), shelf);
  }
  vec3 bulb = mix(vec3(1.0, 0.66, 0.34), vec3(1.0, 0.85, 0.66), fract(seed * 5.3));
  float isHome = step(0.38, fract(seed * 9.1));
  vec3 fromLamp = hit - vec3(room.x * 0.5, room.y, room.z * 0.5);
  float pool = 0.5 + 0.9 / (1.0 + 1.5 * dot(fromLamp, fromLamp));
  color *= daylightInside * mix(0.6, 0.25, hit.z / room.z) + bulb * lampLight * isHome * 0.42 * pool;
  // Rèm hai bên, có nhà kéo kín nửa dưới bằng rèm mỏng.
  float open = 0.2 + 0.16 * fract(seed * 7.7); float x = at.x / size.x;
  float side = max(step(x, open), step(1.0 - open, x)) * step(0.22, fract(seed * 3.1));
  float fold = 0.62 + 0.38 * sin(at.x * 78.0 + sin(at.y * 3.0) * 0.8);
  vec3 cloth = mix(vec3(0.55, 0.5, 0.42), hue, 0.35) * fold * (daylightInside * 1.3 + bulb * lampLight * isHome * 0.22);
  color = mix(color, cloth, side);
  float net = step(0.72, fract(seed * 12.9)) * step(at.y, size.y * 0.5);
  return mix(color, vec3(0.75) * (daylightInside * 1.6 + bulb * lampLight * isHome * 0.25), net * 0.72);
}
/** Đứng trong nhà nhìn ra: trời sáng, hàng cây và dãy nhà bên kia nhòe đi vì ở xa. */
vec3 streetOutside(vec3 ray, vec3 at) {
  float turn = ray.x / ray.z * 2.0 + at.x * 0.35, up = ray.y / ray.z + (at.y - 1.6) * 0.12;
  vec3 sky = daylightInside * mix(5.2, 3.8, clamp(up, 0.0, 1.0));
  float roofs = 0.1 + 0.12 * step(0.5, noise2(vec2(floor(turn * 1.7), 3.0))) + 0.1 * fbm(vec2(turn * 3.0, 1.0));
  vec3 town = mix(vec3(0.3, 0.17, 0.11), vec3(0.09, 0.13, 0.05), smoothstep(0.4, 0.6, noise2(vec2(turn * 1.3, 8.0)))) * daylightInside * 3.2;
  vec3 color = mix(town * (0.8 + 0.4 * noise2(vec2(turn * 14.0, up * 14.0))), sky, smoothstep(roofs - 0.03, roofs + 0.03, up));
  return mix(color, daylightInside * vec3(0.9, 0.95, 0.75), smoothstep(-0.02, -0.14, up)) + vec3(1.0, 0.6, 0.25) * lampLight * 0.5 * step(0.94, hash21(floor(vec2(turn * 9.0, up * 12.0)))) * step(up, roofs);
}
`,uM=`
int kind = int(vSkin.x + 0.5);
// Camera ở phía sau bức tường này thì bỏ cả gờ, bệ và thành cửa, không để chúng lơ lửng.
int facing = int(vSkin.y + 0.5) / 4;
if (facing > 0) {
  vec2 outward = facing == 1 ? vec2(0, 1) : facing == 2 ? vec2(1, 0) : facing == 3 ? vec2(0, -1) : vec2(-1, 0);
  if (dot(cameraPosition.xz - vPlace.xz, outward) < (isOutdoors > 0.5 ? -0.3 : -0.02)) discard;
}
vec4 tableA = surfaceA[kind], tableB = surfaceB[kind];
vec3 side = normalize(vSide);
vec3 tone = vec3(0.0);
gRough = 1.0; gMetal = tableB.x; gNormal = side; gGlow = vec3(0.0);
placeX = dFdx(vPlace); placeY = dFdy(vPlace); faceX = dFdx(vFace); faceY = dFdy(vFace); printX = dFdx(vPrint); printY = dFdy(vPrint);
#ifdef IS_GROUND
paintGround(tone);
#else
#ifndef IS_BARK
if (kind == ${o2(`glass`)} || kind == ${o2(`shopGlass`)}) {
  vec3 right = normalize(cross(vec3(0, 1, 0), side)), eye = normalize(vPlace - cameraPosition);
  vec3 ray = vec3(dot(eye, right), eye.y, max(0.02, -dot(eye, side)));
  // Đọc ô kính theo kích thước thật của nó; seed riêng cho mỗi cửa.
  gGlow = isOutdoors < 0.5 ? streetOutside(ray, vPlace) : kind == ${o2(`shopGlass`)} ? shopBehind(vec2(dot(vPlace, right), vPlace.y), ray, vSkin.z, int(vSkin.w + 0.5)) : roomBehind(vFace.zw, vFace.xy, ray, vSkin.z);
  float smear = fbm(vPlace.xy * 2.3 + vPlace.z * 2.3);
  gRough = 0.03 + smear * 0.06;
  gGlass = 1.0;
  tone = vec3(0.012);
  // Kính cũ hơi gợn nên bóng trời trong kính không phẳng như gương.
  gNormal = normalize(side + right * (noise2(vFace.xy * 2.1 + vSkin.z * 40.0) - 0.5) * 0.035 + vec3(0, 1, 0) * (noise2(vFace.xy * 1.7 + vSkin.z * 90.0) - 0.5) * 0.035);
} else if (vSkin.w > 0.5) {
  vec4 print = textureGrad(prints, vPrint, printX, printY);
  if (print.a < 0.5) discard;
  tone = print.rgb * vColor.rgb; gRough = 0.62;
} else if (kind == ${o2(`screen`)}) {
  tone = vColor.rgb * 0.1; gGlow = vColor.rgb * 1.1; gRough = 0.2;
} else if (kind == ${o2(`lamp`)}) {
  tone = vColor.rgb * 0.5; gGlow = vColor.rgb * 9.0 * lampLight; gRough = 0.25;
} else
#endif
{
  vec3 blend = pow(abs(side), vec3(6.0)); blend /= blend.x + blend.y + blend.z;
#ifdef LITE
  blend = step(vec3(0.5), blend);
#endif
  int layer = int(tableA.x + 0.5); float inv = tableA.y, rough = 0.0; vec3 bend = vec3(0.0);
  vec3 p = vPlace + (vFace.z > 0.0 ? vSkin.z * 5.3 : 0.0);
  int vein = int(vSkin.y + 0.5) % 4;
  const vec3 X = vec3(1, 0, 0), Y = vec3(0, 1, 0), Z = vec3(0, 0, 1);
  if (blend.x > 0.04) { if (vein == 2) plane(layer, p.yz, placeX.yz, placeY.yz, inv, Y, Z, blend.x, tone, rough, bend); else plane(layer, p.zy, placeX.zy, placeY.zy, inv, Z, Y, blend.x, tone, rough, bend); }
  if (blend.y > 0.04) { if (vein == 0) plane(layer, p.zx, placeX.zx, placeY.zx, inv, Z, X, blend.y, tone, rough, bend); else plane(layer, p.xz, placeX.xz, placeY.xz, inv, X, Z, blend.y, tone, rough, bend); }
  if (blend.z > 0.04) { if (vein == 0) plane(layer, p.yx, placeX.yx, placeY.yx, inv, Y, X, blend.z, tone, rough, bend); else plane(layer, p.xy, placeX.xy, placeY.xy, inv, X, Y, blend.z, tone, rough, bend); }
  tone = mix(tone, vec3(dot(tone, vec3(0.2126, 0.7152, 0.0722))), surfaceC[kind].x);
  tone *= vColor.rgb;
  vec2 q = vPlace.xz * (1.0 - blend.y * 0.0) + vPlace.yy * vec2(0.9, 0.7);
  float loose = noise2(q * 0.55) * 0.6 + noise2(q * 2.9) * 0.4 - 0.5;
  tone *= 1.0 + loose * tableB.z * 1.5;
  if (kind == ${o2(`jacquard`)}) tone = pubCarpet(vPlace.xz * 1.7, tone, 1.7 * max(abs(placeX.x) + abs(placeY.x), abs(placeX.z) + abs(placeY.z)));
  gRough = clamp(rough * tableA.z + tableA.w + loose * 0.24, 0.05, 1.0);
  gNormal = normalize(side + bend * tableB.y);
  // Chân tường ngoài trời bị đất và nước mưa bắn bẩn.
  if (isOutdoors > 0.5 && vFace.z < 0.0 && abs(side.y) < 0.5) {
    float splash = smoothstep(0.55 + loose * 0.5, 0.0, vPlace.y);
    tone *= mix(vec3(1.0), vec3(0.58, 0.55, 0.46), splash * 0.8);
  }
  // Cạnh vát: pháp tuyến nghiêng dần ra mép nên mép nào cũng bắt được một đường sáng mảnh.
#ifndef LITE
  if (vFace.z > 0.0 && tableB.w > 0.0) {
    vec2 size = vFace.zw, at = vFace.xy, px = abs(faceX.xy) + abs(faceY.xy) + 1e-5;
    vec2 bevel = min(vec2(tableB.w), size * 0.3);
    vec2 low = 1.0 - smoothstep(vec2(0.0), bevel, at), high = 1.0 - smoothstep(vec2(0.0), bevel, size - at);
    vec2 seen = clamp(bevel / px * 0.7, 0.0, 1.0);
    vec2 du = vec2(faceX.x, faceY.x), dv = vec2(faceX.y, faceY.y);
    float det = du.x * dv.y - du.y * dv.x;
    if (abs(det) > 1e-12) {
      vec3 T = normalize((placeX * dv.y - placeY * dv.x) * sign(det)), B = normalize((placeY * du.x - placeX * du.y) * sign(det));
      vec2 lean = (high - low) * seen;
      gNormal = normalize(gNormal + (T * lean.x + B * lean.y) * 0.95);
      float rim = max(max(low.x, high.x) * seen.x, max(low.y, high.y) * seen.y);
      // Mép hay bị cọ nên nhạt màu và bóng hơn.
      float rub = rim * smoothstep(0.35, 0.75, noise2(q * 9.0));
      if (tableB.x < 0.5) tone = mix(tone, tone * 1.7 + 0.015, rub * 0.55);
      gRough = mix(gRough, gRough * 0.75, rub);
    }
  }
#endif
}
#endif
// Mặt nhìn từ xa thì gồ ghề gộp lại thành độ nhám, để không lấp lánh như nhiễu.
vec3 spread = fwidth(gNormal);
gRough = clamp(sqrt(gRough * gRough + min(dot(spread, spread) * 0.5, 0.18)), 0.03, 1.0);
diffuseColor.rgb = tone;
`;function dM(e,{top:t,cell:n},r,i){if(r<=0)return!1;let a=e.getWorldDirection(new U).setY(0),o=r*a.length();a.normalize();let s={x:n.x+n.wide/2-e.position.x,z:n.z+.5-e.position.z},c=Math.max(s.x*a.x+s.z*a.z,.05),l=Math.abs(s.z*a.x-s.x*a.z),u=ar.lerp(e.position.y,oM.knee,c/o),d=(l-ar.lerp(.5,n.wide/2,Math.abs(a.z)))*o/c-oM.body-(i-eM.open);return t>u&&c<o-oM.near&&d<0}var fM={day:1.14,night:2,indoors:1.25,dusk:.5},pM=`#3b352e`,mM=class{renderer;scene=new da;camera=new vm(48,1,.1,900);scenery;lighting;foliage;grass;lens;prints;surfaces;ground=null;frameCount=0;level;constructor(e,t){this.level=t,this.surfaces=e,this.renderer=new uy({antialias:!1,powerPreference:`high-performance`}),this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.autoUpdate=!1,this.renderer.info.autoReset=!1;let n=Math.min(8,this.renderer.capabilities.getMaxAnisotropy());this.prints=function(e){let{canvas:t,context:n}=bT(sx.width,sx.height),r=ax.cell/16,i=new SC(n);[...nx,null].forEach((e,t)=>{let{x:a,y:o}=cx(t);n.save(),n.beginPath(),n.rect(a-ax.gutter,o-ax.gutter,ax.cell+ax.gutter*2,ax.cell+ax.gutter*2),n.clip(),n.translate(a,o),n.scale(r,r),((e&&xT[e])??ST)(i),n.restore()});let a=new du(t);return a.colorSpace=sn,a.minFilter=j,a.anisotropy=e,a}(n),this.scenery=function(e,t){let n={value:0},r={value:0},i={value:eM.open},a={value:0},o={value:0},s={value:new q(.1,.1,.1)},c=new vl(new Uint8Array(4),1,1);c.needsUpdate=!0;let l={value:c},u={value:new H(0,0)},d={surfaceA:d2(({layer:e,size:t,rough:n=1,dull:r=0})=>[r2.indexOf(e),1/t,n,r]),surfaceB:d2(({metal:e=0,bump:t=1,mottle:n=.2,bevel:r=0})=>[e,t,n,r]),surfaceC:d2(({isGrey:e=!1,fade:t=0})=>[e?1:t,0,0,0])},f=e=>{let t=new lp({vertexColors:!0,shadowSide:0});return t.defines={...t.defines,...e},t},[p,m,h]=[f({}),f({IS_GROUND:``}),f({IS_BARK:``})],g=[p,m,h],_=new dp({side:0});_.onBeforeCompile=e=>{e.uniforms.isOutdoors=o,e.vertexShader=`attribute vec4 skin;
uniform float isOutdoors;
${e.vertexShader.replace(`#include <begin_vertex>`,`#include <begin_vertex>
if (isOutdoors < 0.5 && skin.y > 3.5) transformed = vec3(0.0, -99.0, 0.0);`)}`};let v={playerDistance:r,holeRadius:i,windTime:n},y={groundMap:l,groundSize:u},b=n=>{Object.assign(n.uniforms,v,o6,{surfaceColors:{value:t.colors},surfaceDetails:{value:t.details},prints:{value:e},...y,lampLight:a,isOutdoors:o,daylightInside:s,surfaceA:{value:d.surfaceA},surfaceB:{value:d.surfaceB},surfaceC:{value:d.surfaceC}}),n.vertexShader=`attribute vec4 face, skin;
attribute vec4 cell;
flat varying vec3 vCell;
varying vec3 vPlace, vSide;
varying vec2 vPrint;
varying vec4 vFace;
flat varying vec4 vSkin;
${n.vertexShader.replace(`#include <begin_vertex>`,cM)}`,n.fragmentShader=`#define HAS_PROPS
uniform float playerDistance;
uniform float holeRadius;
${lM}${n.fragmentShader.replace(`#include <clipping_planes_fragment>`,sM).replace(`#include <color_fragment>`,uM).replace(`#include <roughnessmap_fragment>`,`float roughnessFactor = gRough;`).replace(`#include <metalnessmap_fragment>`,`float metalnessFactor = gMetal;`).replace(`#include <normal_fragment_maps>`,`normal = normalize((viewMatrix * vec4(gNormal, 0.0)).xyz);`).replace(`#include <lights_fragment_begin>`,l6(`vPlace`,!0)).replace(`#include <lights_physical_fragment>`,`#include <lights_physical_fragment>
if (gGlass > 0.5) { material.specularColor = vec3(0.09); material.specularColorBlended = vec3(0.09); }`).replace(`#include <emissivemap_fragment>`,`totalEmissiveRadiance += gGlow;`)}`};for(let e of g)e.onBeforeCompile=b;return{material:p,groundMaterial:m,barkMaterial:h,depth:_,setView:(e,t,n=!1)=>{r.value=n?0:e,i.value=ar.lerp(eM.open,eM.tight,t)},setAir:(e,t,r)=>{n.value=e,a.value=t,s.value.copy(r)},setGround:e=>{l.value=e??c,o.value=+!!e,u.value.set(e?.image.width??0,e?.image.height??0)},setLite:e=>{for(let t of g)t.defines=e?{...t.defines,LITE:``}:Object.fromEntries(Object.entries(t.defines??{}).filter(([e])=>e!==`LITE`)),t.needsUpdate=!0},share:e=>{Object.assign(e.uniforms,v,y),e.fragmentShader=`uniform float playerDistance;
uniform float holeRadius;
${e.fragmentShader.replace(`#include <clipping_planes_fragment>`,sM)}`},isCutAway:(e,t,n)=>{let{x:a,y:o,z:s}=e.clone().applyMatrix4(t.matrixWorldInverse);if(Math.hypot(a,o,s)<aM.from)return!0;let c=t.getWorldDirection(new U).setY(0);if(n&&n.top>0&&n.top<oM.tallest)return dM(t,n,r.value,i.value);let l=e.clone().sub(t.position).dot(c)/Math.max(c.length(),.001);return e.y>nM&&l<r.value*c.length()-(e.y>iM?0:rM)&&Math.hypot(a,o<0?o*tM:o)*r.value/-s<i.value},dispose:()=>{g.forEach(e=>e.dispose()),_.dispose(),c.dispose()}}}(this.prints,e),this.lighting=function(e){let t=new na,n=new Ek(e),r=function(e){let t=new da,n=new hu(12,4,12),r=[[.5,.47,.42],[.5,.47,.42],[.72,.7,.66],[.2,.14,.09],[.62,.66,.72],[.46,.43,.38]].map(([e,t,n])=>new mc({color:new q(e,t,n),side:1}));t.add(new al(n,r));let i=new Sf(1,1),a=new mc({color:new q(5,4.6,4),side:2}),o=new mc({color:new q(3,3.5,4.2),side:2});for(let e of[-3,0,3]){let n=new al(i,a);n.rotation.x=Math.PI/2,n.position.set(e,1.95,0),n.scale.set(.7,4,1);let r=new al(i,o);r.position.set(e,.3,5.9),r.scale.set(1.5,1.8,1),t.add(n,r)}let s=new _g(e),c=s.fromScene(t,.03,.1,30);return s.dispose(),[n,i,a,o,...r].forEach(e=>e.dispose()),c}(e),i=new dk(`#ffffff`,1);i.castShadow=!0,i.shadow.bias=tA.bias,i.shadow.normalBias=tA.normalBias,i.shadow.radius=tA.radius,i.shadow.mapSize.set(2048,2048);let a=new ua(`#ffffff`,iA),o={direction:new U(0,1,0),color:new q},s=new q;return t.add(n.object,i),{object:t,sky:n,sun:o,inside:s,setShadowSize:e=>{i.shadow.mapSize.set(e,e),i.shadow.map?.dispose(),i.shadow.map=null},setTime:(e,t,c,l)=>{let u=function(e){let t=(e%24+24)%24,n=Math.max(1,gk.findIndex(e=>e.hour>t)),[r,i]=[gk[n-1],gk[n]],a=(t-r.hour)/(i.hour-r.hour);return{sky:vk(r.sky,i.sky,a),zenith:vk(r.zenith,i.zenith,a),sun:vk(r.sun,i.sun,a),sunIntensity:_k(r.sunIntensity,i.sunIntensity,a),ambient:vk(r.ambient,i.ambient,a),ambientIntensity:_k(r.ambientIntensity,i.ambientIntensity,a),lamps:_k(r.lamps,i.lamps,a)}}(c),d=t===`overworld`;if(i.color.setRGB(...u.sun,sn),d){let e=function(e){let t=e>=5.5&&e<20.5?(e-5.5)/15:(e-20.5+24)%24/9,n=Math.PI*(.16+.68*t);return{x:Math.cos(n)*17,y:6.1+Math.max(0,Math.sin(n)-.5)*6,z:8}}(c);i.position.set(e.x,e.y,e.z),i.intensity=u.sunIntensity*eA,n.update(c,l,u,e),a.color.copy(n.air)}else i.position.copy(nA.sun),i.color.lerp(rA,u.lamps),i.intensity=nA.power*(1-u.lamps*.55),o6.eveningLight.value=u.lamps,o6.sunSlope.value.copy(nA.sun).divideScalar(nA.sun.z);return n.object.visible=d,e.fog=a,a.density=d?iA:0,e.environment=d?n.environment:r.texture,e.environmentIntensity=d?u.ambientIntensity:nA.glow*(1-u.lamps*.25),i.shadow.camera.far=d?tA.outdoors:tA.indoors,o.direction.copy(i.position).normalize(),o.color.copy(i.color).multiplyScalar(i.intensity),s.copy(Tk(u.sky,ar.lerp(wk.day,wk.night,u.lamps))).multiplyScalar(.2),u},dispose:()=>{i.dispose(),n.dispose(),r.dispose()}}}(this.renderer),this.foliage=function(e,t,n){let r=function(e){let t=new OffscreenCanvas(hA,hA).getContext(`2d`,{willReadFrequently:!0});if(!t)throw Error(`Trình duyệt không tạo được canvas 2D`);Object.keys(gA).forEach((e,n)=>{let[r,i,a]=gA[e];t.save(),t.beginPath(),t.rect(r+2,i+2,a-4,a-4),t.clip(),t.translate(r,i),SA[e](t,_A(n+3)),t.restore()});let{data:n}=t.getImageData(0,0,hA,hA);for(let e=0;e<n.length;e+=4)n[e+3]<24&&n.set(CA,e);let r=new vl(new Uint8Array(n.buffer),hA,hA);return r.flipY=!0,r.colorSpace=sn,r.magFilter=k,r.minFilter=j,r.generateMipmaps=!0,r.anisotropy=e,r.needsUpdate=!0,r}(n),i=new lp({map:r,vertexColors:!0,side:2,alphaTest:.42,alphaToCoverage:!0,roughness:.78,envMapIntensity:.9});rj(i,e,t,{head:`attribute float flex;
`,place:`
      vec3 rootAt = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
      vec2 blow = windAt(rootAt.xz + position.xz * 0.6);
      transformed.xz += blow * flex * 1.6;
      transformed += sin(windTime * 5.0 + position.yzx * 9.0) * flex * 0.16;`,color:`vec2 shrink = fwidth(vMapUv) * 1024.0; diffuseColor.a *= 1.0 + 0.22 * max(0.0, log2(max(shrink.x, shrink.y)));`,thinness:`1.0`});let a=1,o=new Map,s=(e,t,n,r=a)=>{let i=`${e}${t}${n}${r}`,s=o.get(i);if(s)return s;let c=e===`tree`||e===`oak`?function(e,t,n){let r=uj[e],i=_A(t+(e===`oak`?40:0)),a=new rD,o=new cj,s=(r.crownFrom+r.height)/2,c=new U((i()-.5)*r.lean,s,(i()-.5)*r.lean),l=(r.height-r.crownFrom)/2,u=new U(c.x*.5,r.crownFrom*.92,c.z*.5);lj(a,[new U(0,-.12,0),new U((i()-.5)*.1,r.crownFrom*.45,(i()-.5)*.1),u,c,new U(c.x,r.height*.9,c.z)],r.trunk,r.trunk*.2,n<1?6:12);let d=Array.from({length:r.puffs},(e,t)=>{let n=1-(t+.5)/r.puffs*1.75,a=t*2.39996+i()*.7,o=Math.sqrt(Math.max(0,1-n*n)),u=.62+i()*.2;return{at:new U(c.x+Math.cos(a)*o*r.radius*u,s+n*l*(n<0?.72:u),c.z+Math.sin(a)*o*r.radius*u),radius:r.radius*(.36+i()*.16)}});if(n>=.4)for(let{at:e}of d)lj(a,[u.clone().lerp(c,.15+i()*.5),u.clone().lerp(e,.55).add(new U(0,.12,0)),e],r.trunk*.34,.012,n<1?4:6,n<1?1:2);let f=Math.round(r.cards*n),p=r.size/Math.sqrt(Math.max(n,.12))**.9;for(let e=0;e<f;e+=1){let t=d[e%d.length],n=sj(i),a=t.at.clone().addScaledVector(n,t.radius*(.55+i()*.5)),s=a.clone().sub(c).divide(new U(r.radius,l,r.radius)),u=Math.min(1,s.length()),f=s.normalize().multiplyScalar(.75).addScaledVector(n,.75).add(new U(0,.18,0)).normalize(),m=ar.clamp(.42+u**2*.62+n.y*.16,.2,1.05)*(.86+i()*.28);o.add({at:a,facing:f.clone().addScaledVector(sj(i),.85).normalize(),normal:f,size:p*(.75+i()*.5),spin:i()*6.28,cell:r.cell,shade:m,flex:.025+u*.05})}return{leaves:o.build(),wood:a.build()}}(e,t+1,n?gj*Math.max(.5,r):r):function(e,t,n){let r=_A(t+90),i=new cj(e===`daffodils`||e===`flowers`||e===`potted`?1:Math.max(.35,n));return e===`hedge`?function(e,t){let n=[[new U(0,1,0),40],[new U(0,0,1),34],[new U(0,0,-1),34],[new U(1,0,0),34],[new U(-1,0,0),34]];for(let[r,i]of n)for(let n=0;n<i;n+=1){let[n,i]=[t()-.5,t()],a=r.y>0?new U(n*1.02,1.01,i-.5):new U(r.x*.47+r.z*n,.04+i,r.z*.47+r.x*n);a.addScaledVector(r,(t()-.5)*.06),e.add({at:a,facing:r.clone().addScaledVector(sj(t),.55).normalize(),normal:r.clone().addScaledVector(sj(t),.35).add(new U(0,.15,0)).normalize(),size:.3+t()*.1,spin:t()*6.28,cell:`hedge`,shade:(.5+Math.min(1,a.y)*.45)*(.85+t()*.3),flex:.006})}}(i,r):e===`daffodils`?fj(i,r,13,.42,`daffodil`,.8):e===`flowers`?fj(i,r,16,.34,`blossom`,.72):e===`potted`?function(e,t){for(let n=0;n<26;n+=1){let r=n*2.39996,i=.25+n%5*.2,a=new U(Math.cos(r),0,Math.sin(r)),o=a.clone().multiplyScalar(Math.sin(i)).add(new U(0,Math.cos(i),0)),s=.3+t()*.14,c=o.clone().cross(new U(0,1,0).cross(a)).normalize();e.add({at:new U(0,.02,0).addScaledVector(o,.16+s*.5+t()*.18),facing:c,normal:c.clone().multiplyScalar(c.y<0?-1:1).add(new U(0,.6,0)).normalize(),size:s,spin:Math.PI/2*(c.y<0?-1:1),cell:`single`,shade:.75+t()*.45,flex:0})}}(i,r):(dj(i,r,{centre:new U(0,.4,0),radius:new U(.48,.46,.46),count:130,size:.34,cell:`hedge`}),e===`rose`&&dj(i,r,{centre:new U(0,.44,0),radius:new U(.54,.52,.52),count:24,size:.13,cell:`rose`})),{leaves:i.build(),wood:null}}(e,t,r);return o.set(i,c),c};return{plant:(t,n)=>{let{width:o,height:c}=n,l=new na,u=new Map;for(let e of t){let{kind:t,x:n,z:r}=e,i=n<-6||r<-6||n>o+6||r>c+6,l=Math.floor(yj(n,r,1)*(t===`tree`||t===`oak`?mj:hj)),d=i?pj*2.5:pj,f=[t,l,i,Math.floor(n/d),Math.floor(r/d)].join(),p=u.get(f)??{shape:s(t,l,i),light:i||a<=vj?null:s(t,l,!1,a*vj),isFar:i,plants:[]};p.plants.push(e),u.set(f,p)}let d=[];for(let{shape:t,light:n,isFar:r,plants:a}of u.values()){let o=a.map(xj),s=({leaves:t,wood:n})=>[[t,i],[n,e.barkMaterial]].flatMap(([e,t])=>{if(!e)return[];let n=new ru(e,t,a.length);return t===i&&(n.instanceColor=new Sl(new Float32Array(a.length*3),3)),n.castShadow=!r,n.receiveShadow=!0,[n]}),c=new oj(s(t),n?s(n):[],o);d.push(c),l.add(...c.meshes)}let f=function(e,t,n){let r=t.filter(({kind:t,x:n,z:r})=>(t===`tree`||t===`oak`)&&n>-2&&r>-2&&n<e.width+2&&r<e.height+2);if(r.length===0)return null;let i=new Sf(1,.7,2,1).rotateX(-Math.PI/2),a=i.getAttribute(`position`);for(let e=0;e<a.count;e+=1)a.setY(e,Math.abs(a.getZ(e))*.35+(a.getX(e)>.4?.14:0));i.computeVertexNormals();let[o,s,c]=gA.single,l=i.getAttribute(`uv`);for(let e=0;e<l.count;e+=1)l.setXY(e,(o+l.getX(e)*c)/hA,1-(s+(.15+(1-l.getY(e))*.7)*c)/hA);let u=new ru(i,new lp({map:n,alphaTest:.5,side:2,roughness:.85}),r.length*wA),d=_A(17),f=new ta;return r.forEach(({kind:t,x:n,z:r},i)=>{for(let a=0;a<wA;a+=1){let o=d()*Math.PI*2,s=.25+d()**.75*TA[t],[c,l]=[n+Math.cos(o)*s,r+Math.sin(o)*s],p=e.tileAt(`ground`,Math.floor(c),Math.floor(l))?.startsWith(`water_`)??!1;f.position.set(c,ES(e,c,l)+.006+d()*.012,l),f.rotation.set((d()-.5)*.5,d()*6.28,(d()-.5)*.5),f.scale.setScalar(p?0:EA*(.7+d()*.7)),f.updateMatrix();let m=i*wA+a;u.setMatrixAt(m,f.matrix),u.setColorAt(m,new q(ej[Math.floor(d()*ej.length)]).multiplyScalar(tj))}}),u.receiveShadow=!0,u.computeBoundingSphere(),u}(n,t,r);return f&&l.add(f),{object:l,update:e=>d.forEach(t=>t.update(e,a<1?_j.medium:_j.high)),dispose:()=>{d.forEach(({meshes:e})=>e.forEach(e=>e.dispose())),f&&(f.geometry.dispose(),f.material.dispose(),f.dispose())}}},setDetail:e=>{a=e},dispose:()=>{o.forEach(({leaves:e,wood:t})=>{e.dispose(),t?.dispose()}),i.dispose(),r.dispose()}}}(this.scenery,this.lighting.sun,n),this.grass=new Ej(this.scenery,this.lighting.sun,Cy.high.grass),this.lens=new pA(this.renderer),this.scene.add(this.lighting.object,this.grass.object),this.applyQuality()}get quality(){return this.level}get sharpness(){return this.lens.scale}setSharpness(e){this.lens.setScale(e)}get lightCount(){return Cy[this.level].lights}get personDetail(){return Cy[this.level].personDetail}get pixelsPerTile(){return this.renderer.domElement.height*this.lens.scale/(2*Math.tan(ar.degToRad(this.camera.fov)/2))}setQuality(e){e!==this.level&&(this.level=e,this.applyQuality())}applyQuality(){let e=Cy[this.level];this.renderer.setPixelRatio(Math.min(window.devicePixelRatio,e.pixelRatio)*(e.pixelRatio<1?e.pixelRatio/Math.min(window.devicePixelRatio,e.pixelRatio):1)),this.lighting.setShadowSize(e.shadowSize),this.grass.setCount(this.ground?e.grass:0),this.lens.configure(e),this.lens.setScale(1),this.foliage.setDetail(e.foliage),this.scenery.setLite(e.isLite),this.renderer.shadowMap.needsUpdate=!0}async warmUp(){let e=new wr(1,1,{type:ae});this.renderer.setRenderTarget(e);let{bounce:t}=this.lighting.sky,n=[this.renderer.compileAsync(this.scene,this.camera),this.renderer.compileAsync(t,this.camera)];this.renderer.setRenderTarget(null),await Promise.all(n),e.dispose()}enter(e){this.ground?.dispose(),this.ground=e.kind===`overworld`?function(e){let t=new Uint8Array(e.width*e.height*4);for(let n=0;n<e.height;n+=1)for(let r=0;r<e.width;r+=1)t.set([...wS(e.tileAt(`ground`,r,n)),0,255],(n*e.width+r)*4);let n=new vl(t,e.width,e.height);return n.needsUpdate=!0,n}(e):null,this.scenery.setGround(this.ground),o6.southWall.value=this.ground?0:e.height-1,this.grass.setCount(this.ground?Cy[this.level].grass:0),this.scene.background=new q(pM),this.renderer.shadowMap.needsUpdate=!0}setTime(e,t,n){let r=this.lighting.setTime(this.scene,e,t,n);return this.scenery.setAir(n,r.lamps,this.lighting.inside),r}resize(e,t){this.renderer.setSize(e,t),this.camera.aspect=e/t,this.camera.updateProjectionMatrix(),this.lens.resize()}render({seconds:e,light:t,player:n,focus:r,closeUp:i}){let a=this.ground!==null;this.grass.follow(n.x,n.y),this.lighting.sky.object.position.copy(this.camera.position),this.frameCount+=1,this.frameCount%Cy[this.level].shadowEvery===0&&(this.renderer.shadowMap.needsUpdate=!0),this.renderer.info.reset(),this.lens.render(this.scene,this.camera,{exposure:a?ar.lerp(fM.day,fM.night,t.lamps)+4*t.lamps*(1-t.lamps)*fM.dusk:fM.indoors,focus:r,blur:i,time:e,warmth:a?1-t.lamps:.8})}dispose(){this.ground?.dispose(),this.grass.dispose(),this.foliage.dispose(),this.lens.dispose(),this.lighting.dispose(),this.scenery.dispose(),this.prints.dispose(),this.surfaces.dispose(),this.renderer.dispose(),this.renderer.domElement.remove()}},hM=.28,gM=9,_M=8,vM=5,yM=.35,bM=180,xM=1.25,SM={pitch:.34,minPitch:.12,maxPitch:1.35,distance:5.2,minDistance:2.6,maxDistance:11},CM={yaw:.0045,pitch:.0035},wM={most:.7,perTile:.165},TM=2500,EM={turn:1.5,zoom:1.2},eN=.2,tN=.06,nN=.6,rN=2,iN=2.4,aN=10,oN=class{pack;maps;studio;renderer;scene;camera;scenery;speed=new e2;isQualityChosen;player;people;worldObjects;directory;guide=new b8;input;prefersStillCamera=window.matchMedia(`(prefers-reduced-motion: reduce)`);cleanups;stage;position={x:0,y:0};pace=i4.walk;route=null;guideTo=null;guidedFrom=null;nearby=null;nearbyKey=null;zoneId;progress={discoveredVocabIds:[],objective:null,questNpcIds:[]};isModalOpen=!1;isLeaving=!1;angles={yaw:0,pitch:SM.pitch,distance:SM.distance};clearance=SM.distance;lookedAt=-1/0;talkingTo=null;isTalking=!1;closeUp=0;elapsed=0;minutes;shownClock=-1;lastFrame=0;leaveTimer;wakeTimer;constructor(e,t,n,{startMinutes:r,people:i,surfaces:a,quality:o,isQualityChosen:s}){this.pack=t,this.people=i,this.player=new g8(h,Math.PI,0,i),this.maps=n,this.minutes=r,this.worldObjects=new Map([...n].map(([e,{objects:t}])=>[e,t])),this.directory=new E8(t,this.worldObjects),this.isQualityChosen=s,this.studio=new mM(a,o),{renderer:this.renderer,scene:this.scene,camera:this.camera,scenery:this.scenery}=this.studio;let c=this.renderer.domElement;c.style.transition=`opacity ${bM}ms`,e.append(c),this.scene.add(this.player.object,this.guide.object),this.input=new T8(c,{onInteract:()=>this.interact(),onTap:(e,t)=>this.handleTap(e,t),onLook:(e,t)=>this.look(e,t),onZoom:e=>this.zoom(e)});let l=new ResizeObserver(()=>this.resize(e));l.observe(e),this.cleanups=[()=>l.disconnect(),Er.on(`ui:modal`,({open:e})=>this.setModalOpen(e)),Er.on(`ui:talk`,({talk:e})=>this.setTalk(e)),Er.on(`ui:interact`,()=>this.interact()),Er.on(`ui:progress`,e=>{this.progress=e,this.stage.markers.setProgress(e.discoveredVocabIds,e.objective),this.stage.population.setHeld(new Set(e.questNpcIds)),this.guidedFrom=null}),Er.on(`ui:wait`,({until:e})=>this.skipTo(e)),Er.on(`ui:quality`,({level:e})=>this.chooseQuality(e))],this.resize(e);try{this.enter(t.start)}catch(e){throw this.dispose(),e}}async open(){let e=[...this.maps.values()].find(({kind:e})=>e===`overworld`);if(e&&e!==this.stage.map){let t=this.buildStage(e);this.studio.setTime(this.stage.map.kind,o(this.minutes),0),this.scene.remove(this.stage.object).add(t.object);let n=this.studio.warmUp();this.scene.remove(t.object).add(this.stage.object),await n,t.dispose()}Er.emit(`world:quality`,{level:this.studio.quality}),this.announce(),this.renderer.setAnimationLoop(e=>this.frame(e))}dispose(){clearTimeout(this.leaveTimer),clearTimeout(this.wakeTimer),this.renderer.setAnimationLoop(null),this.cleanups.forEach(e=>e()),this.input.dispose(),this.stage?.dispose(),this.player.dispose(),this.people.dispose(),this.guide.dispose(),this.studio.dispose()}screenPointOf(e,t,n){let r=new U(e,t,n).project(this.camera);if(Math.abs(r.x)>1||Math.abs(r.y)>1||r.z>1)return null;let{left:i,top:a,width:o,height:s}=this.renderer.domElement.getBoundingClientRect();return{x:i+(r.x+1)/2*o,y:a+(1-r.y)/2*s}}buildStage(e){return new EO(e,new bC(e,this.directory,this.worldObjects,this.minutes,new Set(this.progress.questNpcIds),this.people),this.studio,this.people,t=>v(e.id,t,this.worldObjects))}enter({mapId:e,spawnId:t}){let n=this.maps.get(e),r=n?.objects.spawns.get(t);if(!n)throw Error(`Không có map "${e}" trong gói "${this.pack.code}"`);if(!r)throw Error(`Map "${e}" không có điểm xuất hiện "${t}"`);let i=this.buildStage(n);this.stage&&(this.scene.remove(this.stage.object),this.stage.dispose()),this.stage=i,this.scene.add(i.object),this.studio.enter(n),this.speed.reset(),this.talkingTo=null,this.isTalking=!1,this.closeUp=0,this.position=e4(r),this.player.heading=n.kind===`overworld`?0:Math.PI,this.player.object.rotation.y=this.player.heading,this.angles={...this.angles,yaw:0,pitch:SM.pitch},this.clearance=this.wantedClearance(),this.route=null,this.guidedFrom=null,this.zoneId=void 0,this.isLeaving=!1,this.isModalOpen=!1,i.markers.setProgress(this.progress.discoveredVocabIds,this.progress.objective),this.placeCamera(),this.renderer.domElement.style.opacity=`1`}announce(){Er.emit(`scene:ready`,{mapId:this.stage.map.id}),this.refreshSurroundings()}leaveTo(e){this.isLeaving=!0,this.route=null,this.input.release(),this.setNearby(null),this.renderer.domElement.style.opacity=`0`,this.leaveTimer=setTimeout(()=>{try{this.enter(e),this.announce()}catch(e){this.reportError(e)}},bM)}reportError(e){console.error(`[World3D]`,e),Er.emit(`world:error`,{message:e instanceof Error?e.message:String(e)})}get isLocked(){return this.isModalOpen||this.isLeaving}frame(e){let t=Math.min((e-this.lastFrame)/1e3,yM),n=this.lastFrame;this.lastFrame=e;let r=this.position;this.isLocked||(this.lookWithKeys(t,e),this.walk(t));let i=Math.hypot(this.position.x-r.x,this.position.y-r.y);i>0&&this.turnCameraWhileWalking(t,e),this.player.moveTo(this.position.x,this.position.y,ES(this.stage.map,this.position.x,this.position.y)),this.player.update(t,i);let a=this.passTime(t),o=this.route?.item?.target.kind===`npc`?this.route.item.target.id:null,s=o!==null&&this.distanceTo(this.stage.population.get(o))<vM;this.stage.update({seconds:t,time:this.elapsed,minutes:this.minutes,player:this.position,camera:this.camera.position,light:a,talkingTo:this.talkingTo,awaiting:s?o:null}),this.refreshGuide(),this.guide.update(t,this.position,this.guideTo);let c=this.wantedClearance();this.clearance+=(c-this.clearance)*Math.min(1,t*(c<this.clearance?14:4)),this.placeCamera(),this.studio.render({seconds:this.elapsed,light:a,player:this.position,focus:this.focusDistance,closeUp:this.closeUp}),this.watchSpeed((e-n)/1e3)}get focusDistance(){let e=this.talkingTo?this.stage.population.get(this.talkingTo):void 0;return e?Math.hypot(e.position.x-this.camera.position.x,e.position.y-this.camera.position.z):this.angles.distance}watchSpeed(e){if(e>.5||!this.speed.isSlow(e))return;let t=function(e,t,n){if(e===`low`)return null;let r=t2.find(e=>e<t);return r===void 0?n?null:{level:wy[e],scale:1}:{level:e,scale:r}}(this.studio.quality,this.studio.sharpness,this.isQualityChosen);t&&(this.setQuality(t.level),this.studio.setSharpness(t.scale))}chooseQuality(e){this.isQualityChosen=e!==null,this.speed.reset(),this.setQuality(e??Ty(``)),this.studio.setSharpness(1)}setQuality(e){e!==this.studio.quality&&(this.studio.setQuality(e),this.stage.replant(),Er.emit(`world:quality`,{level:e}))}distanceTo(e){return e?Math.hypot(e.position.x-this.position.x,e.position.y-this.position.y):1/0}skipTo(e){this.renderer.domElement.style.opacity=`0`,clearTimeout(this.wakeTimer),this.wakeTimer=setTimeout(()=>{this.minutes=e,this.stage.population.settle(e),this.route=null,this.guidedFrom=null,this.isLeaving||(this.renderer.domElement.style.opacity=`1`)},bM)}passTime(e){this.elapsed+=e,this.isModalOpen||(this.minutes=i(this.minutes,e));let t=o(this.minutes),n=this.studio.setTime(this.stage.map.kind,t,this.elapsed),r=Math.floor(this.minutes/aN)*aN;r!==this.shownClock&&(this.shownClock=r,Er.emit(`world:time`,{minutes:r}));let a=+!!this.isTalking;return this.closeUp=this.prefersStillCamera.matches?a:this.closeUp+Math.max(-1,Math.min(1,a-this.closeUp))*Math.min(1,e*iN*1.6),!this.isTalking&&this.closeUp<.01&&(this.talkingTo=null),n}walk(e){let{right:t,forward:n}=this.input.move;if(t!==0||n!==0){this.route=null;let{yaw:r}=this.angles,i={x:Math.cos(r)*t-Math.sin(r)*n,y:-Math.sin(r)*t-Math.cos(r)*n};this.step(i,this.speedUp(this.input.isRunning,e)*e,s4)}else this.route?this.followRoute(this.route,e):this.pace=i4.walk;let r=g(this.stage.map.objects.warps,E2(this.position));r?this.leaveTo({mapId:r.mapId,spawnId:r.spawnId}):this.refreshSurroundings()}speedUp(e,t){return this.pace=function(e,t,n){let r=t?i4.run:i4.walk,i=a4*n;return Math.min(Math.max(r,e-i),e+i)}(this.pace,e,t),this.pace}step(e,t,n=r4){let r=this.position;return this.player.heading=Math.atan2(e.x,e.y),this.position=n(this.stage,r,{x:e.x*t,y:e.y*t},hM),Math.hypot(this.position.x-r.x,this.position.y-r.y)}followRoute(e,t){let n=this.speedUp(e.isRunning,t)*t,{steps:r}=e;for(;n>0&&r[0];){let[i]=r,[a,o]=[i.x-this.position.x,i.y-this.position.y],s=Math.hypot(a,o);if(s<=tN){r=r.slice(1);continue}let c=Math.min(n,s),l=this.step({x:a/s,y:o/s},c);if(n-=c,l<c/4){e={...e,stuckFor:e.stuckFor+t};break}}r.length>0&&e.stuckFor<nN?this.route={...e,steps:r}:(this.route=null,e.item&&this.reach(e.item,e.chases))}reach(e,t){let n=this.stage.interactables.find(({target:t})=>u(t)===u(e.target));n&&(_4(n.area,this.position)?this.activate(n):e.target.kind===`npc`&&t<_M&&this.goTo(this.pathTo(this.goalsOf({kind:`item`,item:n})),n,t+1))}turnCameraWhileWalking(e,t){if(this.prefersStillCamera.matches||t-this.lookedAt<TM)return;let n=Math.sin(y4(this.angles.yaw,this.player.heading+Math.PI));this.angles={...this.angles,yaw:this.angles.yaw+n*Math.min(wM.most,this.pace*wM.perTile)*e}}look(e,t){this.lookedAt=performance.now(),this.angles={...this.angles,yaw:this.angles.yaw-e*CM.yaw,pitch:ar.clamp(this.angles.pitch+t*CM.pitch,SM.minPitch,SM.maxPitch)}}zoom(e){this.angles={...this.angles,distance:ar.clamp(this.angles.distance*e,SM.minDistance,SM.maxDistance)}}lookWithKeys(e,t){let{turn:n,zoom:r}=this.input.camera;r!==0&&this.zoom(Math.exp(-r*EM.zoom*e)),n!==0&&(this.lookedAt=t,this.angles={...this.angles,yaw:this.angles.yaw-n*EM.turn*e})}wantedClearance(){return function(e,t,n,r){for(let i=0;i<r;i+=m2){let r=i+h2;if(e(Math.floor(t.x+Math.sin(n)*r),Math.floor(t.y+Math.cos(n)*r)))return i}return r}(this.stage.model.isTall,this.position,this.angles.yaw,this.angles.distance)}placeCamera(){let{x:e,y:t}=this.position,n=_2(this.angles,this.clearance),r=new U(e+n.x,xM+n.y,t+n.z),i=new U(e,xM,t),a=this.talkingTo?this.stage.population.get(this.talkingTo):void 0;if(a){let e=ar.smoothstep(this.closeUp,0,1),t=b2(this.position,a.position,a.character.object.scale.y,a.character.seatedDrop);r.lerp(new U(t.eye.x,t.eye.y,t.eye.z),e),i.lerp(new U(t.target.x,t.target.y,t.target.z),e)}this.camera.position.copy(r),this.camera.lookAt(i),this.camera.updateMatrixWorld(),this.player.object.visible=this.closeUp<.45,this.scenery.setView(this.angles.distance,v2(this.angles,this.clearance),this.closeUp>.3)}resize({clientWidth:e,clientHeight:t}){e!==0&&t!==0&&this.studio.resize(e,t)}setTalk(e){this.isTalking=e!==null,e&&e.npcId!==this.talkingTo&&(this.talkingTo=e.npcId),(this.talkingTo?this.stage.population.get(this.talkingTo):void 0)?.character.setTalk(e&&{mood:e.mood,isSpeaking:e.isSpeaking})}setModalOpen(e){this.isModalOpen=e,e&&(this.route=null,this.input.release())}pickAt(e,t){let{left:n,top:r,width:i,height:a}=this.renderer.domElement.getBoundingClientRect(),o=new dh;return o.setFromCamera(new H((e-n)/i*2-1,1-(t-r)/a*2),this.camera),this.stage.pick(o,(e,t)=>this.scenery.isCutAway(e,this.camera,t))}handleTap(e,t){let n=this.isLocked?null:this.pickAt(e,t);n&&(n.kind===`item`&&_4(n.item.area,this.position)?this.activate(n.item):n.kind===`ground`?this.goTo(function(e,t,n){let{goal:r,visited:i,pathTo:a}=m4(e,t,[n]),o=({x:e,y:t})=>Math.hypot(e-n.x,t-n.y);return a(r??i.reduce((e,t)=>o(t)<o(e)?t:e))}(this.ground,E2(this.position),E2(n)),null):this.goTo(this.pathTo(this.goalsOf(n)),n.kind===`item`?n.item:null))}goalsOf(e){return e.kind===`door`?[{x:e.warp.area.x,y:e.warp.area.y}]:_(e.item.area).filter(({x:e,y:t})=>!this.stage.map.isDoor(e,t))}get ground(){let{stage:e}=this;return{width:e.map.width,height:e.map.height,isDoor:e.map.isDoor,isBlocked:(t,n)=>e.isBlocked(t,n)}}pathTo(e){return h4(this.ground,E2(this.position),e.filter(({x:e,y:t})=>!this.stage.isBlocked(e,t)))}refreshGuide(){let{x:e,y:t}=E2(this.position),{objective:n}=this.stage.markers,r=n?.kind===`item`?n.item.area:null,i=[e,t,r?.x,r?.y].join();if(this.guidedFrom===i)return;this.guidedFrom=i;let a=n?this.pathTo(this.goalsOf(n)):null,o=a?.[Math.min(rN,a.length)-1];this.guideTo=o?e4(o):null}goTo(e,t,n=0){if(!e)return;let r=e4(E2(this.position)),i=Math.max(Math.abs(r.x-this.position.x),Math.abs(r.y-this.position.y))>eN;this.route={steps:[...i?[r]:[],...e.map(e4)],item:t,stuckFor:0,isRunning:e.length>gM,chases:n}}interact(){!this.isLocked&&this.nearby&&this.activate(this.nearby)}activate(e){this.route=null;let t=g4(e.area,this.position);(t.x!==this.position.x||t.y!==this.position.y)&&(this.player.heading=v4(this.position,t));let n=e.target.kind===`npc`?this.stage.population.get(e.target.id):void 0;n?.faceTowards(this.position),Er.emit(`target:activated`,{target:e.target,...n&&{activityId:n.activityId}})}refreshSurroundings(){this.setNearby(function(e,t,n){return e.flatMap(e=>{if(m(e.area,t))return[{item:e,score:C2}];let r=g4(e.area,t),i=Math.hypot(r.x-t.x,r.y-t.y),a=Math.abs(y4(n,v4(t,r)));return i<=C2&&a<=w2?[{item:e,score:i+a*T2}]:[]}).toSorted((e,t)=>e.score-t.score)[0]?.item}(this.stage.interactables,this.position,this.player.heading)??null);let e=E2(this.position),t=this.stage.zoneAt(e.x,e.y);t!==this.zoneId&&(this.zoneId=t,Er.emit(`area:entered`,{mapId:this.stage.map.id,zoneId:t}))}setNearby(e){let t=e?.target.kind===`npc`?this.stage.population.get(e.target.id):void 0,n=e&&[u(e.target),t?.activityId].join(`|`);this.nearby=e,n!==this.nearbyKey&&(this.nearbyKey=n,Er.emit(`target:nearby`,{target:e?.target??null,...t&&{activityId:t.activityId}}))}},sN=42;async function cN(e,t,{startMinutes:n,quality:r,signal:i,onProgress:a}){let o=r??Ty(function(){let e=document.createElement(`canvas`).getContext(`webgl2`);if(!e)return``;let t=e.getExtension(`WEBGL_debug_renderer_info`),n=t?e.getParameter(t.UNMASKED_RENDERER_WEBGL):``;return e.getExtension(`WEBGL_lose_context`)?.loseContext(),String(n)}()),{textureSize:s}=Cy[o],c=sN+f2+t.maps.length,u=0,d=()=>{u+=1,a(Math.min(1,u/c))},p=async e=>{let t=await fetch(`./assets/maps/${e.file}`,{signal:i});if(!t.ok)throw Error(`Không tải được: ${e.file}`);let n=function(e,t){if(!t.layers||!t.tilesets)throw Error(`File "${e.file}" không phải map Tiled JSON hợp lệ`);let n=t.tilesets.find(({source:e})=>e);if(n)throw Error(`"${e.file}" dùng tileset ngoài (${n.source}). Trong Tiled hãy chọn "Embed Tileset" rồi lưu lại.`);let{width:r,height:i}=t,a=l(t.layers.flatMap(e=>e.objects??[]),t.tilewidth),o=(e,t)=>e>=0&&t>=0&&e<r&&t<i,s=new Set(t.tilesets.flatMap(({firstgid:e,tiles:t=[]})=>t.filter(({properties:e})=>e?.some(({name:e,value:t})=>e===`ge_collide`&&t===!0)).map(({id:t})=>e+t))),c=new Map(t.layers.flatMap(t=>eE(e.file,t))),u=new Set(a.warps.map(({area:e})=>e.y*r+e.x)),d=Uint8Array.from({length:r*i},(e,t)=>+!![...c.values()].some(e=>s.has(e[t]??0))),p=t.tilesets.find(({name:e})=>e===f.name);return{id:e.id,kind:e.kind,width:r,height:i,objects:a,tileAt:(e,t,n)=>{let i=o(t,n)?c.get(e)?.[n*r+t]??0:0;if(i===0)return null;let a=p?i-p.firstgid:-1;return(p&&a<p.tilecount?y[a]:void 0)??`unknown`},isBlocked:(e,t)=>!o(e,t)||d[t*r+e]===1,isDoor:(e,t)=>o(e,t)&&u.has(t*r+e)}}(e,await t.json());return d(),[e.id,n]},m=`./assets/world3d/`,[h,g,_]=await Promise.all([Sy.load(`${m}people/`,s,i,d),p2(`${m}surfaces/`,s,i,d),Promise.all(t.maps.map(p))]);i.throwIfAborted();let v=new oN(e,t,new Map(_),{startMinutes:n,people:h,surfaces:g,quality:o,isQualityChosen:r!==null});try{await v.open(),i.throwIfAborted()}catch(e){throw v.dispose(),e}return navigator.webdriver&&(window.__world3d=v),v}var lN=t();function uN({pack:e}){let t=x.useRef(null),[n,r]=x.useState(0);x.useEffect(()=>{if(!t.current)return;let n=new AbortController,i=null;return r(0),cN(t.current,e,{startMinutes:a.load(),quality:s.load(),signal:n.signal,onProgress:r}).then(e=>{i=e,requestAnimationFrame(()=>requestAnimationFrame(()=>{n.signal.aborted||r(null)}))},e=>{n.signal.aborted||(console.error(`[World3D]`,e),r(null),Er.emit(`world:error`,{message:e instanceof Error?e.message:String(e)}))}),()=>{n.abort(),i?.dispose()}},[e]);let i=n===null?100:Math.round(n*100);return lN.jsxs(lN.Fragment,{children:[lN.jsx(`div`,{ref:t,className:`game`}),n!==null&&lN.jsxs(`div`,{className:`arrival`,children:[lN.jsx(`p`,{className:`arrival__town`,children:e.townName}),lN.jsx(`div`,{className:`arrival__track`,role:`progressbar`,"aria-label":`Đang tải thị trấn`,"aria-valuemin":0,"aria-valuemax":100,"aria-valuenow":i,children:lN.jsx(`div`,{className:`arrival__fill`,style:{transform:`scaleX(${n})`}})}),lN.jsx(`p`,{className:`arrival__note`,children:i<100?`Đang tải ${i}%`:`Đang dựng phố…`})]})]})}export{uN as default};